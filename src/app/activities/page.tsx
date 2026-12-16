import Link from 'next/link';
import ActivitySearch from '@/components/activity-book/ActivitySearch';
import { books, buildSearchIndex, countActivities, levelClass } from '@/lib/activity-book';
import { requireTeacher } from '@/lib/activity-book/require-teacher';

export default async function ActivityBookHome() {
    await requireTeacher();
    const index = buildSearchIndex();
    const levels = books.map((b) => ({ slug: b.slug, level: b.level }));

    return (
        <div className="page-wrapper">
            <div className="dashboard-header">
                <div>
                    <h1 className="dashboard-title">Activity Book</h1>
                    <p className="ab-subtitle">
                        Speaking activities and printable worksheets for every unit of Speakout 3rd Edition. Each one practises grammar,
                        vocabulary, phrasal verbs or functional language from that unit and comes with clear steps and ICQs.
                    </p>
                </div>
            </div>

            <ActivitySearch entries={index} levels={levels} />

            <div className="ab-level-grid">
                {books.map((book) => (
                    <Link key={book.slug} href={`/activities/${book.slug}`} className="ab-level-card">
                        <div className="ab-level-top">
                            <span className={`level-badge ${levelClass(book.slug)}`}>{book.level}</span>
                            {!book.verified && <span className="ab-tag warn">Outline to check</span>}
                        </div>
                        <h2 className="ab-level-name">{book.name}</h2>
                        <p className="ab-level-units">{book.units.map((u) => u.title).join(' · ')}</p>
                        <div className="ab-level-stats">
                            <span>{book.units.length} units</span>
                            <span>{countActivities(book.slug)} activities</span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
