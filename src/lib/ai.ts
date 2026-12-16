import OpenAI from 'openai';

// Which AI service evaluates speaking. Set ONE key in .env:
//   GROQ_API_KEY   — free tier at https://console.groq.com/keys (used first if set)
//   OPENAI_API_KEY — paid, https://platform.openai.com/api-keys
// Both use the same OpenAI-style API, so only the address and model names differ.
// AI_CHAT_MODEL / AI_TRANSCRIBE_MODEL in .env override the default models.
export interface AiConfig {
    client: OpenAI;
    provider: 'Groq' | 'OpenAI';
    chatModel: string;
    transcribeModel: string;
}

export function getAiConfig(): AiConfig | null {
    const groqKey = process.env.GROQ_API_KEY?.trim();
    if (groqKey) {
        return {
            // Extra retries: when the free plan's per-minute limit is hit, the request waits and tries again.
            client: new OpenAI({ apiKey: groqKey, baseURL: 'https://api.groq.com/openai/v1', maxRetries: 4 }),
            provider: 'Groq',
            chatModel: process.env.AI_CHAT_MODEL || 'openai/gpt-oss-120b',
            transcribeModel: process.env.AI_TRANSCRIBE_MODEL || 'whisper-large-v3',
        };
    }
    const openaiKey = process.env.OPENAI_API_KEY?.trim();
    if (openaiKey) {
        return {
            client: new OpenAI({ apiKey: openaiKey }),
            provider: 'OpenAI',
            chatModel: process.env.AI_CHAT_MODEL || 'gpt-4o-mini',
            transcribeModel: process.env.AI_TRANSCRIBE_MODEL || 'whisper-1',
        };
    }
    return null;
}

/** Thrown when the AI service fails, so no level is ever made up from missing results. */
export class AiEvaluationError extends Error {}

/** A clear, actionable message for a failed AI request. */
export function explainAiError(provider: string, error: unknown): string {
    const e = error as { status?: number; code?: string; error?: { code?: string }; message?: string };
    const code = e?.code || e?.error?.code || '';
    if (e?.status === 401) return `${provider} rejected the API key. Check the key in the .env file.`;
    // Groq's free plan limits how much audio can be transcribed per hour.
    if (e?.status === 429 && /seconds of audio|ASPH/i.test(e?.message || '')) {
        return `${provider} free plan: the hourly limit for transcribing audio was reached. The recordings are saved — wait up to an hour and press Evaluate again.`;
    }
    if (/quota|credit|billing/i.test(code) || /quota|credit|billing/i.test(e?.message || '')) {
        return `${provider} account has no credit left. Add credit, or use a free Groq key (GROQ_API_KEY in .env).`;
    }
    if (e?.status === 429) return `${provider} rate limit reached. Wait a minute and evaluate again.`;
    if (e?.status === 404) return `${provider} model not found. Check AI_CHAT_MODEL / AI_TRANSCRIBE_MODEL in .env.`;
    return `${provider} request failed: ${e?.message || 'unknown error'}`;
}
