import { readFile } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import { prisma } from '@/lib/prisma';

// Recordings are kept so a teacher can review a student's level later.
// They are stored in the database (Recording table) so the app works on hosting
// without a permanent disk, and are only reachable through the logged-in
// /api/recordings/[answerId] route. SpeakingAnswer.audioPath is "db:<recordingId>".
const DB_PREFIX = 'db:';

// Older recordings were saved as files on disk (storage/ or public/); they still play
// where those files exist, and scripts/move-recordings-to-db.ts copies them into the database.
const DISK_ROOTS = [path.join(process.cwd(), 'storage'), path.join(process.cwd(), 'public')];

export interface LoadedRecording {
    data: Buffer;
    contentType: string;
    extension: string;
}

export const extensionForType = (mimeType: string) => (mimeType.includes('mp4') ? 'mp4' : mimeType.includes('ogg') ? 'ogg' : 'webm');

export function contentTypeForExtension(extension: string): string {
    if (extension === 'mp4') return 'audio/mp4';
    if (extension === 'ogg') return 'audio/ogg';
    return 'audio/webm';
}

/** Saves the audio and returns the value to store in SpeakingAnswer.audioPath. */
export async function saveRecording(audio: Buffer, mimeType = 'audio/webm'): Promise<string> {
    const contentType = contentTypeForExtension(extensionForType(mimeType));
    const recording = await prisma.recording.create({ data: { data: audio, mimeType: contentType }, select: { id: true } });
    return DB_PREFIX + recording.id;
}

/** Deletes a recording stored in the database (files on disk are left alone). */
export async function deleteRecording(audioPath: string): Promise<void> {
    if (audioPath.startsWith(DB_PREFIX)) {
        await prisma.recording.deleteMany({ where: { id: audioPath.slice(DB_PREFIX.length) } });
    }
}

/** Absolute path of an older recording saved on disk, or null if it can't be found. */
export function resolveDiskRecording(audioPath: string): string | null {
    if (!audioPath || audioPath.startsWith(DB_PREFIX)) return null;
    const relative = audioPath.replace(/^\/+/, '');
    for (const root of DISK_ROOTS) {
        const resolved = path.resolve(root, relative);
        if (resolved.startsWith(root + path.sep) && existsSync(resolved)) return resolved;
    }
    return null;
}

/** The audio for a SpeakingAnswer.audioPath, or null if it is missing. */
export async function loadRecording(audioPath: string): Promise<LoadedRecording | null> {
    if (!audioPath) return null;
    if (audioPath.startsWith(DB_PREFIX)) {
        const recording = await prisma.recording.findUnique({ where: { id: audioPath.slice(DB_PREFIX.length) } });
        if (!recording) return null;
        const extension = extensionForType(recording.mimeType);
        return { data: Buffer.from(recording.data), contentType: contentTypeForExtension(extension), extension };
    }
    const file = resolveDiskRecording(audioPath);
    if (!file) return null;
    const extension = extensionForType(path.extname(file));
    return { data: await readFile(file), contentType: contentTypeForExtension(extension), extension };
}
