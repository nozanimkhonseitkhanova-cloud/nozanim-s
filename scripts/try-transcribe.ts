// Re-transcribes the answers of the latest completed session with the current settings (read-only).
import { PrismaClient } from '@prisma/client';
import { getAiConfig } from '../src/lib/ai';
import { transcribeRecording } from '../src/lib/transcribe';
const prisma = new PrismaClient();
async function main() {
    const ai = getAiConfig();
    if (!ai) throw new Error('No AI configured');
    const s = await prisma.speakingSession.findFirst({ where: { status: 'completed' }, orderBy: { createdAt: 'desc' }, include: { answers: true } });
    for (const a of s?.answers ?? []) {
        if (a.audioPath) console.log(`Q${a.questionIndex + 1} NEW:\n${await transcribeRecording(ai, a.audioPath)}\n`);
    }
}
main().finally(() => prisma.$disconnect());
