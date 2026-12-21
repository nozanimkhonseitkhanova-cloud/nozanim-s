// Activity Book: classroom activities for every unit of Speakout 3rd Edition (adults),
// Academy Stars 2nd Edition (young learners) and Project 4th Edition (teens).

export type Focus = 'Grammar' | 'Vocabulary' | 'Phrasal verbs' | 'Functional language';

export const focusList: Focus[] = ['Grammar', 'Vocabulary', 'Phrasal verbs', 'Functional language'];

/** One part of a printable worksheet. */
export type WorksheetSection =
    | { heading: string; kind: 'list'; items: string[] }          // numbered exercise lines
    | { heading: string; kind: 'cards'; items: string[] }         // cut-up cards / posters
    | { heading: string; kind: 'table'; columns: string[]; rows: string[][] }
    | { heading: string; kind: 'box'; items: string[] }           // language box / word bank
    | { heading: string; kind: 'lines'; lines: number };          // space for students to write

export interface Worksheet {
    title: string;
    instructions: string;
    sections: WorksheetSection[];
    answerKey?: string[];
}

export interface Activity {
    /** Unique inside its unit, e.g. "grammar". */
    id: string;
    title: string;
    focus: Focus;
    /** The language students learn, e.g. "Narrative tenses". */
    languagePoint: string;
    /** Classroom format: Gallery walk, Mingle, Running dictation… */
    format: string;
    interaction: string;
    minutes: number;
    /** Speakout lesson it goes with, e.g. "2A". */
    lesson: string;
    aim: string;
    prep: string[];
    /** Key language students should notice and use. */
    language: string[];
    /** Simple teacher instructions, in order. */
    steps: string[];
    /** Instruction-checking questions with the answer the teacher expects. */
    icqs: [question: string, answer: string][];
    extension?: string;
    worksheet: Worksheet;
}

export interface Lesson {
    code: string;
    title: string;
    grammar: string;
    vocabulary: string;
}

export interface Unit {
    /** 0 is an Introduction unit (Project); otherwise 1, 2, 3… */
    number: number;
    title: string;
    /** A question to open the lesson with (Speakout: the unit's VLOGS question). */
    warmup: string;
    lessons: Lesson[];
}

export type Series = 'speakout' | 'academy-stars' | 'project';

export interface SeriesInfo {
    id: Series;
    name: string;
    /** Who the course is for, shown on the home page. */
    audience: string;
    description: string;
}

export interface Book {
    slug: string;
    series: Series;
    /** Short label for the level badge, e.g. "B1", "Stars 3", "Teens 2". */
    level: string;
    name: string;
    cefr: string;
    /** False when the unit outline could not be checked against the publisher's contents page. */
    verified: boolean;
    /** Shown as a warning on the level and unit pages when the outline is incomplete or unchecked. */
    note?: string;
    units: Unit[];
}

/** Activities of one book: unit number → activities. */
export type BookActivities = Record<number, Activity[]>;
