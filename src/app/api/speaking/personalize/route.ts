import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import { getAiConfig } from '@/lib/ai';
import { transcribeRecording } from '@/lib/transcribe';
import { applyRewrittenQuestions, buildPersonalizePrompt, parseRewrittenQuestions, personalizationPlan } from '@/lib/personalize';
import { isStudentTrack } from '@/lib/course-levels';
import { getSessionQuestions, parseCustomQuestions } from '@/lib/speaking-questions';

export const maxDuration = 60;

// Rewrites the later questions so they follow on naturally from what the student has said
// so far (their interests), keeping each question's level and grammar target.
// Any failure leaves the standard questions in place.
export async function POST(request: NextRequest) {
    try {
        const user = await getCurrentUser();
        if (!user) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

        const { sessionId } = await request.json();
        if (typeof sessionId !== 'string' || !sessionId) {
            return NextResponse.json({ error: 'Session ID required' }, { status: 400 });
        }

        const session = await prisma.speakingSession.findUnique({
            where: { id: sessionId },
            select: { status: true, level: true, customQuestions: true, student: { select: { track: true, managerId: true } } },
        });
        if (!session) return NextResponse.json({ error: 'Session not found' }, { status: 404 });
        if (user.role !== 'MAIN_MANAGER' && session.student.managerId !== user.userId) {
            return NextResponse.json({ error: 'Access denied' }, { status: 403 });
        }
        if (session.status !== 'in_progress') return NextResponse.json({ questions: null });
        const track = isStudentTrack(session.student.track) ? session.student.track : 'HIGH';
        const { afterIndex, fromIndex } = personalizationPlan(track);

        const ai = getAiConfig();
        if (!ai) return NextResponse.json({ questions: null });

        const baseQuestions = parseCustomQuestions(session.customQuestions) ?? getSessionQuestions(track, session.level);
        const answers = await prisma.speakingAnswer.findMany({
            where: { sessionId, questionIndex: { lte: afterIndex } },
            orderBy: { questionIndex: 'asc' },
        });
        if (!answers.some((a) => a.questionIndex === afterIndex)) {
            return NextResponse.json({ questions: null });
        }

        // What the student has said so far.
        const said = (await Promise.all(answers.map(async (answer) => {
            // Use the text from the background transcription when it is already there.
            const text = (answer.transcription?.trim() || (answer.audioPath ? await transcribeRecording(ai, answer.audioPath) : '')).slice(0, 600);
            return text ? `Teacher: ${baseQuestions[answer.questionIndex]?.question}\nStudent: ${text}` : null;
        }))).filter(Boolean);
        if (!said.length) return NextResponse.json({ questions: null });

        const toRewrite = baseQuestions.slice(fromIndex);
        if (!toRewrite.length) return NextResponse.json({ questions: null });
        const response = await ai.client.chat.completions.create({
            model: ai.chatModel,
            response_format: { type: 'json_object' },
            // Short thinking is enough here and makes the new questions arrive sooner (Groq models only).
            ...(ai.provider === 'Groq' ? { reasoning_effort: 'low' as const } : {}),
            messages: [
                {
                    role: 'system',
                    content: buildPersonalizePrompt(track, said as string[], toRewrite),
                },
            ],
        });

        const parsed = JSON.parse(response.choices[0].message.content || '{}');
        const rewritten = parseRewrittenQuestions(parsed.questions, toRewrite.length);
        if (!rewritten) return NextResponse.json({ questions: null });

        const questions = applyRewrittenQuestions(baseQuestions, fromIndex, rewritten);
        await prisma.speakingSession.update({
            where: { id: sessionId },
            data: { customQuestions: JSON.stringify(questions) },
        });

        return NextResponse.json({ questions });
    } catch (error) {
        console.error('Personalize questions error:', error);
        return NextResponse.json({ questions: null });
    }
}
