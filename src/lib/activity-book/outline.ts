import type { Lesson, Unit } from './types';

/** Builds a unit from lesson lines written as "code | title | grammar / function | vocabulary". */
export function unit(number: number, title: string, warmup: string, lessons: string[]): Unit {
    return {
        number,
        title,
        warmup,
        lessons: lessons.map((line): Lesson => {
            const [code, lessonTitle, grammar, vocabulary = ''] = line.split('|').map((s) => s.trim());
            return { code, title: lessonTitle, grammar, vocabulary };
        }),
    };
}
