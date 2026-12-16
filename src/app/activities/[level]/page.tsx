import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icons from '@/components/Icons';
import ActivitySearch from '@/components/activity-book/ActivitySearch';
import { books, buildSearchIndex, focusClass, getBook, getUnitActivities, levelClass } from '@/lib/activity-book';
import { requireTeacher } from '@/lib/activity-book/require-teacher';

export function generateStaticParams() {
    return books.map((b) => ({ level: b.slug }));
}

export default async function LevelDashboard({ params }: { params: Promise<{ level: string }> }) {
    await requireTeacher();
    const { level } = await params;
    const book = getBook(level);
    if (!book) notFound();

    const index = buildSearchIndex().filter((e) => e.bookSlug === book.slug);

    return (
        <div className="page-wrapper">
            <Link href="/activities" className="ab-back"><Icons.ArrowLeft size={16} /> All levels</Link>

            <div className="dashboard-header">
                <div>
                    <div className="ab-title-row">
                        <span className={`level-badge ${levelClass(book.slug)}`}>{book.level}</span>
                        <h1 className="dashboard-title">{book.name}</h1>
                    </div>
                    <p className="ab-subtitle">Choose a unit to see its activities, ICQs and worksheets.</p>
                </div>
            </div>

            {!book.verified && (
                <div className="provisional-warning ab-warning">
                    The B2+ unit titles and lessons here could not be checked against Pearson’s contents page (only lesson 1A was
                    confirmed). Check them against your copy of the book before using them.
                </div>
            )}

            <ActivitySearch entries={index} levels={[{ slug: book.slug, level: book.level }]} fixedLevel={book.slug} />

            <div className="ab-unit-grid">
                {book.units.map((unit) => {
                    const activities = getUnitActivities(book.slug, unit.number);
                    return (
                        <Link key={unit.number} href={`/activities/${book.slug}/${unit.number}`} className="ab-unit-card">
                            <div className="ab-unit-number">Unit {unit.number}</div>
                            <h2 className="ab-unit-title">{unit.title}</h2>
                            <ul className="ab-unit-lessons">
                                {unit.lessons.map((l) => (
                                    <li key={l.code}><strong>{l.code}</strong> {l.grammar !== '—' ? l.grammar : l.vocabulary}</li>
                                ))}
                            </ul>
                            <div className="ab-unit-activities">
                                {activities.map((a) => (
                                    <span key={a.id} className={`ab-focus ${focusClass(a.focus)}`} title={a.languagePoint}>{a.title}</span>
                                ))}
                            </div>
                            <span className="ab-open">Open unit <Icons.ArrowRight size={14} /></span>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
