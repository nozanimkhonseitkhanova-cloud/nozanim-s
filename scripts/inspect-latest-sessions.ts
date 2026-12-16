// Prints the most recent completed speaking sessions (for debugging feedback).
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
    const sessions = await prisma.speakingSession.findMany({
        where: { status: 'completed' }, orderBy: { createdAt: 'desc' }, take: Number(process.argv[2] || 3),
        include: { student: { select: { fullName: true, track: true } }, answers: { orderBy: { questionIndex: 'asc' } } },
    });
    for (const s of sessions) {
        console.log('====', s.createdAt.toISOString(), s.student.track, '| level:', s.level, '| score:', s.overallScore, '| skipped:', s.skippedCount, '/', s.totalQuestions, '| custom:', !!s.customQuestions);
        console.log('FEEDBACK:\n' + s.feedback.slice(0, 2500));
        for (const a of s.answers) console.log(`  Q${a.questionIndex + 1} [${a.score}] ${a.questionText.slice(0, 90)}\n     -> ${(a.transcription || '').slice(0, 200)}`);
    }
}
main().finally(() => prisma.$disconnect());
