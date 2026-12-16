import { levelDetails } from '@/lib/test-questions';

export const studentTracks = ['PRIMARY', 'TEENS', 'HIGH'] as const;

export type StudentTrack = (typeof studentTracks)[number];

export const trackLabels: Record<StudentTrack, string> = {
    PRIMARY: 'Primary',
    TEENS: 'Teens',
    HIGH: 'High',
};

export const primaryLevels = ['Primary 1', 'Primary 2', 'Primary 3', 'Primary 4', 'Primary 5', 'Primary 6'];
export const teenLevels = ['Teens 1', 'Teens 2', 'Teens 3', 'Teens 4'];
// Ordered by Speakout 3rd Edition book: Starter, Elementary, Pre-Intermediate,
// Intermediate, Intermediate Plus, Upper-Intermediate, Advanced (C2 also uses Advanced).
export const highLevels = ['A1', 'A2', 'A2+', 'B1', 'B1+', 'B2', 'C1', 'C2'];

export const SPEAKOUT_UNITS_PER_BOOK = 8;

// What a student at each level can typically do when SPEAKING.
// The AI compares the student's answers with these descriptors to choose the level.
// High follows Speakout 3rd Edition; Primary follows Academy Stars 1-6;
// Teens 1-4 follow Project 1-4 (Oxford). CEFR equivalents are approximate.
// A descriptor lists what a student CAN do: using a more advanced structure than a
// question invites always counts in the student's favour.
export const levelRubrics: Record<StudentTrack, Record<string, string>> = {
    HIGH: {
        'A1': '(Speakout Starter) Simple phrases and short sentences about self, family, home and daily routine; am/is/are, have, can, there is / are, present simple; answers of 1-2 sentences; basic vocabulary; often needs the question repeated.',
        'A2': '(Speakout Elementary) Connected simple sentences about routines, past events and plans; past simple, present continuous, going to, comparatives; gives a reason with because; frequent mistakes that do not block meaning.',
        'A2+': '(Speakout Pre-Intermediate) Tells a short story with past simple and past continuous; present perfect for experiences; will / going to; first conditional; must / have to / should; gives opinions with simple reasons; links ideas with so, but, because, then.',
        'B1': '(Speakout Intermediate) Talks at length on familiar topics; present perfect with for / since, used to, second conditional, simple passives; justifies opinions; links ideas with although, however; some hesitation but keeps going; mistakes are noticeable but the meaning is clear.',
        'B1+': '(Speakout Intermediate Plus) Long, connected answers with examples; third conditional, past perfect, modals of deduction (must / might / can\'t have), wish; wider vocabulary including phrasal verbs and common idioms; good control of basic tenses; some mistakes in complex structures.',
        'B2': '(Speakout Upper-Intermediate) Clear, detailed, fluent answers that go on naturally for a long time; complex sentences (relative clauses, modals, mixed tenses); passives, reported speech, all conditionals; describes feelings and compares viewpoints; wide, natural vocabulary with idiomatic phrases; occasional slips (articles, an -s), often self-corrected, that do not cause misunderstanding.',
        'C1': '(Speakout Advanced) Fluent, spontaneous, well-organised speech; complex structures (inversion, mixed conditionals, cleft sentences) used naturally; precise, nuanced vocabulary and collocations; rare mistakes.',
        'C2': '(Speakout Advanced, top level) Effortless, precise and natural; full flexibility of grammar and idiom; subtle shades of meaning; virtually no mistakes.',
    },
    PRIMARY: {
        'Primary 1': '(Academy Stars 1, about Pre-A1) Single words and memorised phrases; names familiar things (family, colours, numbers, toys, food); answers mostly yes/no or one word; uses am/is/are, have got, can, sometimes with mistakes; needs a lot of support.',
        'Primary 2': '(Academy Stars 2, Pre-A1 to A1) Short phrases and simple sentences: "I like…", "I have got…", "There is…", "I can…"; starts using present simple for routines; very few linking words; answers are 1-2 short sentences.',
        'Primary 3': '(Academy Stars 3, A1) Several simple sentences joined with and / but; present simple and present continuous mostly correct; describes a routine, a place or a picture; first simple past forms (was / were, a few common verbs) may appear.',
        'Primary 4': '(Academy Stars 4, A1 to A2) Tells a short story in the past simple (regular and common irregular verbs); uses going to for plans; comparatives; gives a simple reason with because; answers of 3-4 connected sentences.',
        'Primary 5': '(Academy Stars 5, A2) Sequences past events (first, then, after that); uses will and going to; comparatives and superlatives; should for advice; gives reasons and simple opinions; short mistakes do not block meaning.',
        'Primary 6': '(Academy Stars 6, A2 to A2+) Talks at length about experiences and plans; starts to use present perfect (ever / never) and past continuous; first conditional (if … will); gives opinions with reasons and examples; mostly accurate with basic tenses.',
    },
    TEENS: {
        'Teens 1': '(Project 1, about A1) Simple sentences about self, family, school, home and hobbies; am/is/are, have got, can, there is / are, present simple and present continuous; very short answers with frequent basic mistakes; links ideas only with and / but.',
        'Teens 2': '(Project 2, A1 to A2) Talks about past events in the past simple (regular and common irregular verbs); comparatives and superlatives; going to for plans; some / any, much / many; gives a simple reason with because; answers of a few connected sentences.',
        'Teens 3': '(Project 3, A2 to A2+) Uses past continuous with past simple; present perfect with ever / never / just / already / yet and for / since; will and going to; first conditional; must / have to / should; tells a short story and explains opinions with reasons.',
        'Teens 4': '(Project 4, A2+ to B1) Second conditional, passive (present and past), used to, past perfect and reported speech appear with reasonable accuracy; develops opinions with reasons and examples; links ideas (so, although, however); keeps talking with little hesitation.',
    },
};

/** How each answer is scored 1-10 (the same bands for grammar, vocabulary and coherence). */
export const answerScoreBands = [
    '9-10: fluent, fully developed answer; wide range of grammar and vocabulary; only occasional slips',
    '7-8: developed answer that links several ideas; good range; mistakes do not affect meaning',
    '5-6: adequate answer in connected sentences; simpler range; noticeable mistakes but the meaning is clear',
    '3-4: very short or very simple; frequent basic mistakes; meaning sometimes unclear',
    '1-2: little or no relevant speech',
];

/** The level descriptors as text for the AI prompt. */
export function describeLevelRubric(track: StudentTrack): string {
    return Object.entries(levelRubrics[track]).map(([level, text]) => `- ${level}: ${text}`).join('\n');
}

export function clampUnit(value: unknown): number | null {
    const unit = Math.round(Number(value));
    return Number.isFinite(unit) && unit >= 1 ? Math.min(unit, SPEAKOUT_UNITS_PER_BOOK) : null;
}

export function isStudentTrack(value: unknown): value is StudentTrack {
    return studentTracks.some((track) => track === value);
}

export function getLevelsForTrack(track: StudentTrack): string[] {
    if (track === 'PRIMARY') return primaryLevels;
    if (track === 'TEENS') return teenLevels;
    return highLevels;
}

export function getBookForLevel(track: StudentTrack, level: string): string {
    if (track === 'PRIMARY') {
        const primaryNumber = primaryLevels.indexOf(level) + 1;
        return `Academy Stars ${primaryNumber > 0 ? primaryNumber : 1} Student's Book`;
    }
    if (track === 'TEENS') {
        const teensNumber = teenLevels.indexOf(level) + 1;
        return `Project ${teensNumber > 0 ? teensNumber : 1}`;
    }
    return levelDetails[level]?.book || levelDetails.A1.book;
}

// Fallback when the AI gives no unit: how securely the student handles the book's level
// (average speaking score 1-10) decides how far into the book they start.
export function getRecommendedUnit(score: number): number {
    if (score <= 4) return 1;
    return Math.min(score - 3, SPEAKOUT_UNITS_PER_BOOK - 1);
}
