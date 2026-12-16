// Re-runs the speaking evaluation on recent completed sessions and prints the result.
// Read-only: nothing is saved. Usage: npx tsx scripts/try-evaluation.ts [count]
import { PrismaClient } from '@prisma/client';
import { transcribeAndEvaluateWithAI } from '../src/lib/speaking-evaluation';
import { getSessionQuestions, parseCustomQuestions } from '../src/lib/speaking-questions';

const prisma = new PrismaClient();
async function main() {
    const sessions = await prisma.speakingSession.findMany({
        where: { status: 'completed' }, orderBy: { createdAt: 'desc' }, take: Number(process.argv[2] || 2),
        include: { student: { select: { track: true } }, answers: { select: { questionIndex: true } } },
    });
    for (const session of sessions) {
        const track = session.student.track === 'PRIMARY' || session.student.track === 'TEENS' ? session.student.track : 'HIGH';
        // A completed session's level is its result; High sessions without a test level were placement sessions.
        const startLevel = track === 'HIGH' ? (process.argv[3] || 'High Placement') : session.level;
        const questions = parseCustomQuestions(session.customQuestions) ?? getSessionQuestions(track, startLevel);
        const totalQuestions = session.totalQuestions ?? questions.length;
        const answered = new Set(session.answers.map((a) => a.questionIndex));
        const skippedQuestions = Array.from({ length: totalQuestions }, (_, i) => i).filter((i) => !answered.has(i)).map((i) => questions[i]?.question ?? `Question ${i + 1}`);
        const result = await transcribeAndEvaluateWithAI(session.id, startLevel, 'en', track, { skippedQuestions, totalQuestions }, { retranscribe: process.env.FRESH === '1' });
        console.log(`\n==================== session from ${session.createdAt.toISOString()} (${track})\n${result.feedback}`);
    }
}
main().finally(() => prisma.$disconnect());
