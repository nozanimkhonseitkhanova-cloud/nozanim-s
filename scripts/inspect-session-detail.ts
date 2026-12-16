// Prints every answer of the latest completed session in full (for debugging).
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
    const s = await prisma.speakingSession.findFirst({ where: { status: 'completed' }, orderBy: { createdAt: 'desc' }, include: { answers: true } });
    if (!s) return;
    console.log(s.id, s.createdAt.toISOString(), 'total', s.totalQuestions, 'skipped', s.skippedCount);
    const qs = JSON.parse(s.customQuestions || '[]');
    qs.forEach((q: { question: string }, i: number) => console.log(`Q${i + 1}: ${q.question}`));
    for (const a of s.answers) console.log(`\nANSWER idx ${a.questionIndex} audio=${!!a.audioPath} created ${a.createdAt.toISOString()} chars=${(a.transcription || '').length}\n${a.transcription}`);
}
main().finally(() => prisma.$disconnect());
