'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Icons from '@/components/Icons';
import type { SearchEntry } from '@/lib/activity-book';

interface Props {
    entries: SearchEntry[];
    levels: { slug: string; level: string }[];
    /** When set, the level filter is fixed (level dashboard). */
    fixedLevel?: string;
}

const focusOptions = ['Grammar', 'Vocabulary', 'Phrasal verbs', 'Functional language'];
const focusClass: Record<string, string> = { 'Grammar': 'grammar', 'Vocabulary': 'vocabulary', 'Phrasal verbs': 'phrasal', 'Functional language': 'function' };

export default function ActivitySearch({ entries, levels, fixedLevel }: Props) {
    const [query, setQuery] = useState('');
    const [level, setLevel] = useState(fixedLevel ?? '');
    const [unit, setUnit] = useState('');
    const [focus, setFocus] = useState('');

    const filtering = query.trim() !== '' || (!fixedLevel && level !== '') || unit !== '' || focus !== '';

    const results = useMemo(() => {
        if (!filtering) return [];
        const words = query.toLowerCase().split(/\s+/).filter(Boolean);
        return entries.filter((e) =>
            (!level || e.bookSlug === level)
            && (!unit || e.unit === Number(unit))
            && (!focus || e.focus === focus)
            && words.every((w) => e.text.includes(w)),
        );
    }, [entries, query, level, unit, focus, filtering]);

    const clear = () => { setQuery(''); setUnit(''); setFocus(''); if (!fixedLevel) setLevel(''); };

    return (
        <div className="ab-search">
            <div className="ab-search-row">
                <div className="student-search-field ab-search-field">
                    <Icons.Search size={18} className="student-search-icon" />
                    <input
                        type="search"
                        className="form-input student-search-input"
                        placeholder="Search: past simple, phrasal verbs, gallery walk, unit 3…"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        aria-label="Search activities"
                    />
                </div>
                {!fixedLevel && (
                    <select className="form-input ab-select" value={level} onChange={(e) => setLevel(e.target.value)} aria-label="Level">
                        <option value="">All levels</option>
                        {levels.map((l) => <option key={l.slug} value={l.slug}>{l.level}</option>)}
                    </select>
                )}
                <select className="form-input ab-select" value={unit} onChange={(e) => setUnit(e.target.value)} aria-label="Unit">
                    <option value="">All units</option>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>Unit {n}</option>)}
                </select>
                <select className="form-input ab-select" value={focus} onChange={(e) => setFocus(e.target.value)} aria-label="Focus">
                    <option value="">All focuses</option>
                    {focusOptions.map((f) => <option key={f} value={f}>{f}</option>)}
                </select>
            </div>

            {filtering && (
                <div className="ab-search-results">
                    <div className="ab-search-summary">
                        <span>{results.length} {results.length === 1 ? 'activity' : 'activities'} found</span>
                        <button className="btn btn-secondary btn-sm" onClick={clear}>Clear</button>
                    </div>
                    {results.length === 0 ? (
                        <div className="student-search-empty">No activity matches. Try a grammar point, a unit number or a format.</div>
                    ) : (
                        results.slice(0, 60).map((e) => (
                            <Link key={e.key} href={`/activities/${e.bookSlug}/${e.unit}#${e.activityId}`} className="ab-result">
                                <span className="ab-result-level">{e.level} · U{e.unit}</span>
                                <span className="ab-result-main">
                                    <span className="ab-result-title">{e.title}</span>
                                    <span className="ab-result-sub">{e.languagePoint} · {e.format} · {e.minutes} min · Lesson {e.lesson} · “{e.unitTitle}”</span>
                                </span>
                                <span className={`ab-focus ${focusClass[e.focus]}`}>{e.focus}</span>
                            </Link>
                        ))
                    )}
                </div>
            )}
        </div>
    );
}
