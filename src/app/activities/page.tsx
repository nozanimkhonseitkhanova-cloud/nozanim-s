import Link from 'next/link';
import ActivitySearch from '@/components/activity-book/ActivitySearch';
import { booksInSeries, buildSearchIndex, books, countActivities, levelClass, seriesList, unitLabel } from '@/lib/activity-book';
import { requireTeacher } from '@/lib/activity-book/require-teacher';

export default async function ActivityBookHome() {
    await requireTeacher();
    const index = buildSearchIndex();
    const levels = books.map((b) => ({ slug: b.slug, level: b.level, series: b.series }));

    return (
        <div className="page-wrapper">
            <div className="dashboard-header">
                <div>
                    <h1 className="dashboard-title">Activity Book</h1>
                    <p className="ab-subtitle">
                        Speaking activities and printable worksheets for every unit of Speakout (adults), Academy Stars (young learners)
                        and Project (teens). Each one practises the grammar, vocabulary or functional language of that unit, with clear
                        steps and ICQs.
                    </p>
                </div>
            </div>

            <ActivitySearch entries={index} levels={levels} series={seriesList.map((s) => ({ id: s.id, name: s.name }))} />

            {seriesList.map((series) => {
                const seriesBooks = booksInSeries(series.id);
                if (seriesBooks.length === 0) return null;
                return (
                    <section key={series.id} className="ab-series">
                        <div className="ab-series-head">
                            <h2 className="ab-series-title">{series.name}</h2>
                            <span className="ab-tag">{series.audience}</span>
                        </div>
                        <p className="ab-muted ab-series-text">{series.description}</p>
                        <div className="ab-level-grid">
                            {seriesBooks.map((book) => (
                                <Link key={book.slug} href={`/activities/${book.slug}`} className="ab-level-card">
                                    <div className="ab-level-top">
                                        <span className={`level-badge ${levelClass(book.slug)}`}>{book.level}</span>
                                        {!book.verified && <span className="ab-tag warn">Outline to check</span>}
                                        {book.verified && book.note && <span className="ab-tag warn">More units coming</span>}
                                    </div>
                                    <h3 className="ab-level-name">{book.name}</h3>
                                    <p className="ab-level-units">{book.units.map((u) => (u.number === 0 ? unitLabel(0) : u.title)).join(' · ')}</p>
                                    <div className="ab-level-stats">
                                        <span>{book.units.length} units</span>
                                        <span>{countActivities(book.slug)} activities</span>
                                        <span>{book.cefr}</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                );
            })}
        </div>
    );
}
