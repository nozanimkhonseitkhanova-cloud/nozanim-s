import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icons from '@/components/Icons';
import ActivityComments from '@/components/activity-book/ActivityComments';
import WorksheetView from '@/components/activity-book/WorksheetView';
import { requireTeacher } from '@/lib/activity-book/require-teacher';
import { activityKey, books, focusClass, getBook, getUnit, getUnitActivities, levelClass, parseUnitNumber, unitLabel, lessonLabel } from '@/lib/activity-book';

export function generateStaticParams() {
    return books.flatMap((b) => b.units.map((u) => ({ level: b.slug, unit: String(u.number) })));
}

export default async function UnitDashboard({ params }: { params: Promise<{ level: string; unit: string }> }) {
    const user = await requireTeacher();
    const { level, unit: unitParam } = await params;
    const book = getBook(level);
    const unitNumber = parseUnitNumber(unitParam);
    const unit = book && unitNumber !== null ? getUnit(book, unitNumber) : undefined;
    if (!book || !unit) notFound();

    const activities = getUnitActivities(book.slug, unit.number);
    const prev = getUnit(book, unit.number - 1);
    const next = getUnit(book, unit.number + 1);

    return (
        <div className="page-wrapper">
            <Link href={`/activities/${book.slug}`} className="ab-back"><Icons.ArrowLeft size={16} /> {book.name}</Link>

            <div className="dashboard-header">
                <div>
                    <div className="ab-title-row">
                        <span className={`level-badge ${levelClass(book.slug)}`}>{book.level}</span>
                        <h1 className="dashboard-title">{unit.number === 0 ? unit.title : `${unitLabel(unit.number)}: ${unit.title}`}</h1>
                    </div>
                    <p className="ab-subtitle">{book.series === 'speakout' ? 'Warm-up question (VLOGS)' : 'Warm-up question'}: <em>{unit.warmup}</em></p>
                </div>
                <div className="ab-unit-nav">
                    {prev && <Link className="btn btn-secondary btn-sm" href={`/activities/${book.slug}/${prev.number}`}><Icons.ArrowLeft size={14} /> {unitLabel(prev.number)}</Link>}
                    {next && <Link className="btn btn-secondary btn-sm" href={`/activities/${book.slug}/${next.number}`}>{unitLabel(next.number)} <Icons.ArrowRight size={14} /></Link>}
                </div>
            </div>

            {!book.verified && book.note && <div className="provisional-warning ab-warning">{book.note}</div>}

            <div className="ab-overview">
                <div className="card ab-lessons">
                    <h3 className="ab-section-title">Lessons in the book</h3>
                    <table className="ab-lesson-table">
                        <thead><tr><th>Lesson</th><th>Grammar / function</th><th>Vocabulary</th></tr></thead>
                        <tbody>
                            {unit.lessons.map((l) => (
                                <tr key={l.code}>
                                    <td><strong>{l.code}</strong> {l.title}</td>
                                    <td>{l.grammar}</td>
                                    <td>{l.vocabulary || '—'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="card ab-worksheets">
                    <h3 className="ab-section-title">Worksheets for this unit</h3>
                    {activities.length === 0 ? <p className="ab-muted">No activities yet.</p> : (
                        <ul className="ab-worksheet-list">
                            {activities.map((a) => (
                                <li key={a.id}>
                                    <a href={`#${a.id}`} className="ab-worksheet-link">
                                        <span className={`ab-dot ${focusClass(a.focus)}`} /> {a.worksheet.title}
                                    </a>
                                    <Link href={`/activities/${book.slug}/${unit.number}/worksheet/${a.id}`} className="btn btn-secondary btn-sm">
                                        <Icons.ClipboardCheck size={14} /> Print
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>

            {activities.map((a, i) => (
                <article key={a.id} id={a.id} className="card ab-activity">
                    <header className="ab-activity-head">
                        <div>
                            <div className="ab-activity-tags">
                                <span className={`ab-focus ${focusClass(a.focus)}`}>{a.focus}</span>
                                <span className="ab-tag">{a.format}</span>
                                <span className="ab-tag"><Icons.Clock size={12} /> {a.minutes} min</span>
                                <span className="ab-tag"><Icons.Users size={12} /> {a.interaction}</span>
                                <span className="ab-tag">{lessonLabel(a.lesson)}</span>
                            </div>
                            <h2 className="ab-activity-title">{i + 1}. {a.title}</h2>
                            <p className="ab-language-point">{a.languagePoint}</p>
                        </div>
                        <Link href={`/activities/${book.slug}/${unit.number}/worksheet/${a.id}`} className="btn btn-primary btn-sm">
                            <Icons.ClipboardCheck size={14} /> Print worksheet
                        </Link>
                    </header>

                    <p className="ab-aim"><Icons.Target size={16} /> <span><strong>Aim:</strong> {a.aim}</span></p>

                    <div className="ab-activity-grid">
                        <div>
                            <h4 className="ab-h4">Before class</h4>
                            <ul className="ab-bullets">{a.prep.map((p, k) => <li key={k}>{p}</li>)}</ul>

                            <h4 className="ab-h4">Steps</h4>
                            <ol className="ab-steps">{a.steps.map((s, k) => <li key={k}>{s}</li>)}</ol>

                            {a.extension && <p className="ab-extension"><strong>Fast finishers / extension:</strong> {a.extension}</p>}
                        </div>
                        <div>
                            <h4 className="ab-h4">ICQs: ask before students start</h4>
                            <ul className="ab-icqs">
                                {a.icqs.map(([q, ans], k) => (
                                    <li key={k}><span className="ab-icq-q">{q}</span><span className="ab-icq-a">{ans}</span></li>
                                ))}
                            </ul>

                            <h4 className="ab-h4">Language box</h4>
                            <div className="ab-language">{a.language.map((l, k) => <p key={k}>{l}</p>)}</div>
                        </div>
                    </div>

                    <details className="ab-preview">
                        <summary>Preview worksheet{a.worksheet.answerKey ? ' and answer key' : ''}</summary>
                        <WorksheetView worksheet={a.worksheet} showKey meta={`${book.level} · ${unitLabel(unit.number)} · ${a.languagePoint}`} />
                    </details>

                    <ActivityComments
                        activityKey={activityKey(book.slug, unit.number, a.id)}
                        currentUserId={user.userId}
                        isMainManager={user.role === 'MAIN_MANAGER'}
                    />
                </article>
            ))}
        </div>
    );
}
