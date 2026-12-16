import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import { pickSessionQuestions, HIGH_SPEAKING_PLACEMENT } from '@/lib/speaking-questions';
import { isStudentTrack } from '@/lib/course-levels';

export async function POST(request: NextRequest) {
    try {
        const user = await getCurrentUser();
        if (!user) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

        const { studentId } = await request.json();
        if (typeof studentId !== 'string' || !studentId) {
            return NextResponse.json({ error: 'Student ID required' }, { status: 400 });
        }

        const student = await prisma.student.findUnique({
            where: { id: studentId },
            select: {
                managerId: true,
                fullName: true,
                track: true,
                testResults: {
                    orderBy: { createdAt: 'desc' },
                    take: 1,
                    select: { level: true },
                },
            },
        });
        if (!student) return NextResponse.json({ error: 'Student not found' }, { status: 404 });
        if (user.role !== 'MAIN_MANAGER' && student.managerId !== user.userId) {
            return NextResponse.json({ error: 'Access denied' }, { status: 403 });
        }

        const track = isStudentTrack(student.track) ? student.track : 'HIGH';
        // High students may skip the written test; then the speaking alone decides the level.
        const testLevel = student.testResults[0]?.level;
        const level = track === 'HIGH'
            ? testLevel || HIGH_SPEAKING_PLACEMENT
            : track === 'PRIMARY' ? 'Primary Placement' : 'Teens Placement';
        // Each session gets its own random mix of questions, saved so the evaluation uses the same ones.
        const questions = pickSessionQuestions(track, level);
        const session = await prisma.speakingSession.create({
            data: { studentId, level, feedbackLang: 'en', totalQuestions: questions.length, customQuestions: JSON.stringify(questions) },
        });

        return NextResponse.json({ session, track, questions, studentName: student.fullName });
    } catch (error) {
        console.error('Speaking session error:', error);
        return NextResponse.json({ error: 'Failed to create session' }, { status: 500 });
    }
}
