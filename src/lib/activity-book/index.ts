import { books } from './books';
import type { Activity, Book, BookActivities, Focus, Unit } from './types';
import { a1 } from './activities/a1';
import { a2 } from './activities/a2';
import { a2Plus } from './activities/a2-plus';
import { b1 } from './activities/b1';
import { b1Plus } from './activities/b1-plus';
import { b2 } from './activities/b2';
import { b2Plus } from './activities/b2-plus';
import { c1c2 } from './activities/c1-c2';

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
};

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
    const n = Number(value);
    return Number.isInteger(n) && n >= 1 && n <= 8 ? n : null;
}

/** CSS colour class for a level badge. */
export function levelClass(slug: string): string {
    return ({ 'a1': 'a1', 'a2': 'a2', 'a2-plus': 'a2plus', 'b1': 'b1', 'b1-plus': 'b1plus', 'b2': 'b2', 'b2-plus': 'b2plus', 'c1-c2': 'c1' } as Record<string, string>)[slug] ?? 'none';
}

export function focusClass(focus: Focus): string {
    return ({ 'Grammar': 'grammar', 'Vocabulary': 'vocabulary', 'Phrasal verbs': 'phrasal', 'Functional language': 'function' } as Record<Focus, string>)[focus];
}

/** One row of the search index (kept small: it is sent to the browser). */
export interface SearchEntry {
    key: string;
    bookSlug: string;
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
                    text: [book.level, book.name, `unit ${unit.number}`, unit.title, a.title, a.focus, a.languagePoint, a.format, a.interaction, a.lesson, lessonText]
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
