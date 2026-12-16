import { after, NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import { deleteRecording, saveRecording } from '@/lib/recordings';
import { getAiConfig } from '@/lib/ai';
import { transcribeAndStoreAnswer } from '@/lib/transcribe';

// Leaves time for the background transcription that starts after the answer is saved.
export const maxDuration = 60;

export async function POST(request: NextRequest) {
    try {
        const user = await getCurrentUser();
        if (!user) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

        const formData = await request.formData();
        const sessionId = formData.get('sessionId');
        const questionIndexValue = formData.get('questionIndex');
        const questionIndex = Number(questionIndexValue);
        const questionText = formData.get('questionText');
        const audioFile = formData.get('audio') as File;

        if (typeof sessionId !== 'string' || !sessionId || typeof questionIndexValue !== 'string' || !Number.isInteger(questionIndex) || questionIndex < 0 || typeof questionText !== 'string' || !questionText.trim()) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        if (!(audioFile instanceof File) || audioFile.size === 0) {
            return NextResponse.json({ error: 'The recording is empty. Please record the answer again.' }, { status: 400 });
        }

        // The access check, saving the audio and finding an earlier answer run at the same time.
        const [session, audioPath, previous] = await Promise.all([
            prisma.speakingSession.findUnique({ where: { id: sessionId }, select: { student: { select: { managerId: true } } } }),
            audioFile.arrayBuffer().then((buffer) => saveRecording(Buffer.from(buffer), audioFile.type)),
            prisma.speakingAnswer.findMany({ where: { sessionId, questionIndex }, select: { audioPath: true } }),
        ]);
        if (!session || (user.role !== 'MAIN_MANAGER' && session.student.managerId !== user.userId)) {
            await deleteRecording(audioPath);
            return NextResponse.json({ error: session ? 'Access denied' : 'Speaking session not found' }, { status: session ? 403 : 404 });
        }

        // Re-recording a question replaces the earlier answer instead of adding a duplicate.
        const [, answer] = await prisma.$transaction([
            prisma.speakingAnswer.deleteMany({ where: { sessionId, questionIndex } }),
            prisma.speakingAnswer.create({ data: { sessionId, questionIndex, questionText: questionText.trim(), audioPath } }),
        ]);
        // The replaced audio is deleted after the response is sent.
        if (previous.length) after(async () => { for (const old of previous) await deleteRecording(old.audioPath); });

        // Transcribe in the background while the student moves on, so the final evaluation is quick.
        const ai = getAiConfig();
        if (ai) after(() => transcribeAndStoreAnswer(ai, answer.id, audioPath));

        return NextResponse.json({ answer });
    } catch (error) {
        console.error('Save answer error:', error);
        return NextResponse.json({ error: 'Failed to save answer' }, { status: 500 });
    }
}
