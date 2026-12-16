import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import { loadRecording } from '@/lib/recordings';

// Plays (or downloads with ?download=1) one recorded speaking answer.
// Only the student's manager and the main manager can access it.
export async function GET(request: NextRequest, { params }: { params: Promise<{ answerId: string }> }) {
    try {
        const user = await getCurrentUser();
        if (!user) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

        const { answerId } = await params;
        const answer = await prisma.speakingAnswer.findUnique({
            where: { id: answerId },
            select: {
                audioPath: true,
                questionIndex: true,
                session: { select: { createdAt: true, student: { select: { fullName: true, managerId: true } } } },
            },
        });
        if (!answer) return NextResponse.json({ error: 'Recording not found' }, { status: 404 });
        if (user.role !== 'MAIN_MANAGER' && answer.session.student.managerId !== user.userId) {
            return NextResponse.json({ error: 'Access denied' }, { status: 403 });
        }

        const recording = await loadRecording(answer.audioPath);
        if (!recording) return NextResponse.json({ error: 'Recording file is missing' }, { status: 404 });
        const audio = recording.data;

        const headers: Record<string, string> = {
            'Content-Type': recording.contentType,
            'Accept-Ranges': 'bytes',
            'Cache-Control': 'private, no-store',
        };
        if (request.nextUrl.searchParams.get('download')) {
            const date = answer.session.createdAt.toISOString().slice(0, 10);
            const name = `${answer.session.student.fullName} ${date} Q${answer.questionIndex + 1}`.replace(/[^\p{L}\p{N} _-]/gu, '').trim();
            const ext = recording.extension;
            headers['Content-Disposition'] = `attachment; filename="recording.${ext}"; filename*=UTF-8''${encodeURIComponent(name)}.${ext}`;
        }

        // Safari needs byte ranges to play audio.
        const range = request.headers.get('range')?.match(/^bytes=(\d*)-(\d*)$/);
        if (range && (range[1] || range[2])) {
            const size = audio.length;
            const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
            const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
            if (start >= size || start > end) {
                return new NextResponse(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
            }
            return new NextResponse(new Uint8Array(audio.subarray(start, end + 1)), {
                status: 206,
                headers: { ...headers, 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': String(end - start + 1) },
            });
        }

        return new NextResponse(new Uint8Array(audio), { headers: { ...headers, 'Content-Length': String(audio.length) } });
    } catch (error) {
        console.error('Recording fetch error:', error);
        return NextResponse.json({ error: 'Failed to load recording' }, { status: 500 });
    }
}
