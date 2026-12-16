import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import type { StudentTrack } from '@/lib/course-levels';
import { AiEvaluationError } from '@/lib/ai';
import { getSessionQuestions, parseCustomQuestions } from '@/lib/speaking-questions';
import { transcribeAndEvaluateWithAI } from '@/lib/speaking-evaluation';

// Transcribing and scoring 10–12 answers can take a few minutes on hosting.
export const maxDuration = 300;

export async function POST(request: NextRequest) {
    try {
        const user = await getCurrentUser();
        if (!user) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

        const { sessionId, lang = 'en' } = await request.json();
        if (!sessionId) return NextResponse.json({ error: 'Session ID required' }, { status: 400 });

        const session = await prisma.speakingSession.findUnique({
            where: { id: sessionId },
            include: { student: { select: { track: true, managerId: true } } },
        });
        if (!session) return NextResponse.json({ error: 'Session not found' }, { status: 404 });
        if (user.role !== 'MAIN_MANAGER' && session.student.managerId !== user.userId) {
            return NextResponse.json({ error: 'Access denied' }, { status: 403 });
        }
        const track: StudentTrack = session.student.track === 'PRIMARY' || session.student.track === 'TEENS'
            ? session.student.track
            : 'HIGH';

        // Questions without a recorded answer were skipped.
        const questions = parseCustomQuestions(session.customQuestions) ?? getSessionQuestions(track, session.level);
        const totalQuestions = session.totalQuestions ?? questions.length;
        const answered = new Set((await prisma.speakingAnswer.findMany({ where: { sessionId }, select: { questionIndex: true } })).map((a) => a.questionIndex));
        const skippedQuestions = Array.from({ length: totalQuestions }, (_, i) => i)
            .filter((i) => !answered.has(i))
            .map((i) => (questions[i] ? questions[i].question : `Question ${i + 1}`));

        const { feedback, overallScore, speakingLevel, recommendedUnit, skillScores, skillLevels, answerFeedbacks } = await transcribeAndEvaluateWithAI(
            sessionId,
            session.level,
            lang,
            track,
            { skippedQuestions, totalQuestions },
        );
        const skippedCount = skippedQuestions.length;

        // Update session with results
        await prisma.speakingSession.update({
            where: { id: sessionId },
            data: { feedback, overallScore, feedbackLang: lang, status: 'completed', recommendedUnit, totalQuestions, skippedCount, ...(speakingLevel ? { level: speakingLevel } : {}) },
        });

        // Update individual answers
        for (const af of answerFeedbacks) {
            await prisma.speakingAnswer.update({
                where: { id: af.answerId },
                data: { transcription: af.transcription, score: af.score, feedback: af.feedback },
            });
        }

        return NextResponse.json({ feedback, overallScore, speakingLevel, recommendedUnit, skillScores, skillLevels, answerFeedbacks, totalQuestions, skippedCount });
    } catch (error) {
        if (error instanceof AiEvaluationError) {
            // The session stays unfinished with its recordings kept, so it can be evaluated again later.
            return NextResponse.json({ error: `${error.message} Your recordings are saved; you can evaluate them again from the student page.` }, { status: 502 });
        }
        console.error('Evaluate error:', error);
        return NextResponse.json({ error: 'Evaluation failed' }, { status: 500 });
    }
}
