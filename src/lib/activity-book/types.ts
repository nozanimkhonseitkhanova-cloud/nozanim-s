// Activity Book: classroom activities for every unit of Speakout 3rd Edition.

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
    number: number;
    title: string;
    vlog: string;
    lessons: Lesson[];
}

export interface Book {
    slug: string;
    level: string;
    name: string;
    cefr: string;
    /** False when the unit outline could not be checked against Pearson's contents page. */
    verified: boolean;
    units: Unit[];
}

/** Activities of one book: unit number → activities. */
export type BookActivities = Record<number, Activity[]>;
