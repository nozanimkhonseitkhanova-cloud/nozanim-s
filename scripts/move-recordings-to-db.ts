// Copies recordings that were saved as files on disk (storage/ or public/) into the
// database, so they keep playing after the app moves to hosting.
// Safe to run more than once: answers already stored in the database are skipped,
// and the files on disk are not deleted.
//   npx tsx scripts/move-recordings-to-db.ts
import { readFile } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const roots = [path.join(process.cwd(), 'storage'), path.join(process.cwd(), 'public')];

function findFile(audioPath: string): string | null {
    const relative = audioPath.replace(/^\/+/, '');
    for (const root of roots) {
        const resolved = path.resolve(root, relative);
        if (resolved.startsWith(root + path.sep) && existsSync(resolved)) return resolved;
    }
    return null;
}

const typeFor = (file: string) => (file.endsWith('.mp4') ? 'audio/mp4' : file.endsWith('.ogg') ? 'audio/ogg' : 'audio/webm');

async function main() {
    const answers = await prisma.speakingAnswer.findMany({
        where: { audioPath: { not: '' }, NOT: { audioPath: { startsWith: 'db:' } } },
        select: { id: true, audioPath: true },
    });
    let moved = 0;
    const missing: string[] = [];
    for (const answer of answers) {
        const file = findFile(answer.audioPath);
        if (!file) { missing.push(answer.audioPath); continue; }
        const data = await readFile(file);
        const recording = await prisma.recording.create({ data: { data, mimeType: typeFor(file) }, select: { id: true } });
        await prisma.speakingAnswer.update({ where: { id: answer.id }, data: { audioPath: `db:${recording.id}` } });
        moved++;
    }
    console.log(`Moved ${moved} recording(s) into the database.`);
    if (missing.length) console.log(`${missing.length} file(s) not found on disk:`, missing);
}

main().finally(() => prisma.$disconnect());
