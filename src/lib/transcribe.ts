import type { AiConfig } from '@/lib/ai';
import { prisma } from '@/lib/prisma';
import { loadRecording } from '@/lib/recordings';

/** Turns a saved recording into text. Throws if the recording is missing or the AI request fails. */
export async function transcribeRecording(ai: AiConfig, audioPath: string): Promise<string> {
    const recording = await loadRecording(audioPath);
    if (!recording) throw new Error(`Recording missing: ${audioPath}`);
    const result = await ai.client.audio.transcriptions.create({
        file: new File([new Uint8Array(recording.data)], `audio.${recording.extension}`, { type: recording.contentType }),
        model: ai.transcribeModel,
        language: 'en',
        temperature: 0,
        // A short punctuated example of spoken English: helps the model keep punctuation and
        // small words (is, the, I) in long answers instead of running everything together.
        prompt: 'Hello. Okay, so, let me tell you about my day. Um, every day I get up at seven, and then I go to work. It\'s a long day, so I\'m usually exhausted by the evening.',
    });
    return result.text.trim();
}

/**
 * Transcribes one saved answer and stores the text, so the final evaluation doesn't have to.
 * Runs in the background after an answer is saved; failures are only logged (the evaluation
 * transcribes the answer itself if no text was stored).
 */
export async function transcribeAndStoreAnswer(ai: AiConfig, answerId: string, audioPath: string): Promise<void> {
    try {
        const text = await transcribeRecording(ai, audioPath);
        // updateMany: the answer may have been replaced by a re-recording in the meantime.
        if (text) await prisma.speakingAnswer.updateMany({ where: { id: answerId, audioPath }, data: { transcription: text } });
    } catch (error) {
        console.error('Background transcription failed:', error);
    }
}

/** Runs `worker` over `items` with at most `limit` running at once, keeping the order of results. */
export async function mapWithLimit<T, R>(items: T[], limit: number, worker: (item: T, index: number) => Promise<R>): Promise<R[]> {
    const results: R[] = new Array(items.length);
    let next = 0;
    const run = async () => {
        while (next < items.length) {
            const index = next++;
            results[index] = await worker(items[index], index);
        }
    };
    await Promise.all(Array.from({ length: Math.min(limit, items.length) }, run));
    return results;
}
