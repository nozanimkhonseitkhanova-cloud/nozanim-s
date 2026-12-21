import { books } from './books';
import type { Activity, Book, BookActivities, Focus, Series, SeriesInfo, Unit } from './types';
import { a1 } from './activities/a1';
import { a2 } from './activities/a2';
import { a2Plus } from './activities/a2-plus';
import { b1 } from './activities/b1';
import { b1Plus } from './activities/b1-plus';
import { b2 } from './activities/b2';
import { b2Plus } from './activities/b2-plus';
import { c1c2 } from './activities/c1-c2';
import { stars1 } from './activities/stars-1';
import { stars2 } from './activities/stars-2';
import { stars3 } from './activities/stars-3';
import { stars4 } from './activities/stars-4';
import { stars5 } from './activities/stars-5';
import { stars6 } from './activities/stars-6';
import { project1 } from './activities/project-1';
import { project2 } from './activities/project-2';
import { project4 } from './activities/project-4';

export * from './types';
export { books };

const activitiesByBook: Record<string, BookActivities> = {
    'a1': a1,
    'a2': a2,
    'a2-plus': a2Plus,
    'b1': b1,
    'b1-plus': b1Plus,
    'b2': b2,
    'b2-plus': b2Plus,
    'c1-c2': c1c2,
    'stars-1': stars1,
    'stars-2': stars2,
    'stars-3': stars3,
    'stars-4': stars4,
    'stars-5': stars5,
    'stars-6': stars6,
    'project-1': project1,
    'project-2': project2,
    'project-4': project4,
};

export const seriesList: SeriesInfo[] = [
    {
        id: 'speakout', name: 'Speakout 3rd Edition', audience: 'Adults',
        description: 'Pearson’s adult course, from Beginner (A1) to Advanced (C1–C2).',
    },
    {
        id: 'academy-stars', name: 'Academy Stars 2nd Edition', audience: 'Young learners',
        description: 'Macmillan’s primary course, levels 1–6. Games, songs, picture cards and movement.',
    },
    {
        id: 'project', name: 'Project 4th Edition', audience: 'Teens',
        description: 'Oxford’s course for teenagers by Tom Hutchinson. Team games, projects and real-life speaking.',
    },
];

export function getSeries(id: Series): SeriesInfo {
    return seriesList.find((s) => s.id === id)!;
}

export function booksInSeries(id: Series): Book[] {
    return books.filter((b) => b.series === id);
}

/** Speakout lesson codes read "Lesson 2A"; other courses name the part of the unit, e.g. "Language in use". */
export function lessonLabel(lesson: string): string {
    return /^\d/.test(lesson) ? `Lesson ${lesson}` : lesson;
}

/** "Introduction" for unit 0, otherwise "Unit 3". */
export function unitLabel(unitNumber: number): string {
    return unitNumber === 0 ? 'Introduction' : `Unit ${unitNumber}`;
}

export function getBook(slug: string): Book | undefined {
    return books.find((b) => b.slug === slug);
}

export function getUnit(book: Book, unitNumber: number): Unit | undefined {
    return book.units.find((u) => u.number === unitNumber);
}

export function getUnitActivities(bookSlug: string, unitNumber: number): Activity[] {
    return activitiesByBook[bookSlug]?.[unitNumber] ?? [];
}

/** The id that comments are stored under, e.g. "b1-3-grammar". */
export function activityKey(bookSlug: string, unitNumber: number, activityId: string): string {
    return `${bookSlug}-${unitNumber}-${activityId}`;
}

export function parseUnitNumber(value: string): number | null {
    if (!/^\d{1,2}$/.test(value)) return null;
    const n = Number(value);
    return n <= 20 ? n : null;
}

/** CSS colour class for a level badge. */
export function levelClass(slug: string): string {
    if (slug.startsWith('stars-')) return 'stars';
    if (slug.startsWith('project-')) return 'teens';
    return ({ 'a1': 'a1', 'a2': 'a2', 'a2-plus': 'a2plus', 'b1': 'b1', 'b1-plus': 'b1plus', 'b2': 'b2', 'b2-plus': 'b2plus', 'c1-c2': 'c1' } as Record<string, string>)[slug] ?? 'none';
}

export function focusClass(focus: Focus): string {
    return ({ 'Grammar': 'grammar', 'Vocabulary': 'vocabulary', 'Phrasal verbs': 'phrasal', 'Functional language': 'function' } as Record<Focus, string>)[focus];
}

/** One row of the search index (kept small: it is sent to the browser). */
export interface SearchEntry {
    key: string;
    bookSlug: string;
    series: Series;
    level: string;
    unit: number;
    unitTitle: string;
    activityId: string;
    title: string;
    focus: Focus;
    languagePoint: string;
    format: string;
    lesson: string;
    minutes: number;
    /** Lower-case text to search in. */
    text: string;
}

export function buildSearchIndex(): SearchEntry[] {
    const entries: SearchEntry[] = [];
    for (const book of books) {
        for (const unit of book.units) {
            const lessonText = unit.lessons.map((l) => `${l.code} ${l.title} ${l.grammar} ${l.vocabulary}`).join(' ');
            for (const a of getUnitActivities(book.slug, unit.number)) {
                entries.push({
                    key: activityKey(book.slug, unit.number, a.id),
                    bookSlug: book.slug,
                    series: book.series,
                    level: book.level,
                    unit: unit.number,
                    unitTitle: unit.title,
                    activityId: a.id,
                    title: a.title,
                    focus: a.focus,
                    languagePoint: a.languagePoint,
                    format: a.format,
                    lesson: a.lesson,
                    minutes: a.minutes,
                    text: [book.level, book.name, getSeries(book.series).name, unitLabel(unit.number), unit.title, a.title, a.focus, a.languagePoint, a.format, a.interaction, a.lesson, lessonText]
                        .join(' ').toLowerCase(),
                });
            }
        }
    }
    return entries;
}

export function countActivities(bookSlug: string): number {
    return Object.values(activitiesByBook[bookSlug] ?? {}).reduce((sum, list) => sum + list.length, 0);
}
