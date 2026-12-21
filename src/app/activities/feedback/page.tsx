import Link from 'next/link';
import { redirect } from 'next/navigation';
import Icons from '@/components/Icons';
import { activityKey, books, getUnitActivities, levelClass, unitLabel } from '@/lib/activity-book';
import { requireTeacher } from '@/lib/activity-book/require-teacher';
import { prisma } from '@/lib/prisma';

export const metadata = { title: 'Teacher feedback — Activity Book' };

interface ActivityRef {
    bookSlug: string;
    level: string;
    unit: number;
    unitTitle: string;
    activityId: string;
    title: string;
}

/** activityKey → where the activity lives. Keys contain hyphenated slugs, so look them up rather than split them. */
function activityLookup(): Map<string, ActivityRef> {
    const map = new Map<string, ActivityRef>();
    for (const b of books) {
        for (const u of b.units) {
            for (const a of getUnitActivities(b.slug, u.number)) {
                map.set(activityKey(b.slug, u.number, a.id), {
                    bookSlug: b.slug, level: b.level, unit: u.number, unitTitle: u.title, activityId: a.id, title: a.title,
                });
            }
        }
    }
    return map;
}

type Search = { level?: string; teacher?: string; rating?: string };

export default async function FeedbackPage({ searchParams }: { searchParams: Promise<Search> }) {
    const user = await requireTeacher();
    if (user.role !== 'MAIN_MANAGER') redirect('/activities');

    const { level = '', teacher = '', rating = '' } = await searchParams;
    const lookup = activityLookup();

    let comments: {
        id: string; activityKey: string; text: string; rating: number | null; createdAt: Date;
        userId: string; user: { fullName: string; username: string };
    }[] = [];
    let loadError = false;
    try {
        comments = await prisma.activityComment.findMany({
            orderBy: { createdAt: 'desc' },
            select: {
                id: true, activityKey: true, text: true, rating: true, createdAt: true, userId: true,
                user: { select: { fullName: true, username: true } },
            },
        });
    } catch (error) {
        console.error('Feedback overview load error:', error);
        loadError = true;
    }

    // Per-teacher summary, from all comments (not filtered).
    const teachers = new Map<string, { name: string; username: string; count: number; ratings: number[]; last: Date }>();
    for (const c of comments) {
        const t = teachers.get(c.userId) ?? { name: c.user.fullName, username: c.user.username, count: 0, ratings: [], last: c.createdAt };
        t.count += 1;
        if (c.rating) t.ratings.push(c.rating);
        if (c.createdAt > t.last) t.last = c.createdAt;
        teachers.set(c.userId, t);
    }
    const teacherRows = [...teachers.entries()].sort((a, b) => b[1].count - a[1].count);

    const filtered = comments.filter((c) => {
        const ref = lookup.get(c.activityKey);
        if (level && ref?.bookSlug !== level) return false;
        if (teacher && c.userId !== teacher) return false;
        if (rating === 'low' && !(c.rating && c.rating <= 2)) return false;
        if (rating === 'high' && !(c.rating && c.rating >= 4)) return false;
        if (rating === 'none' && c.rating) return false;
        return true;
    });

    const rated = comments.filter((c) => c.rating);
    const avg = rated.length ? rated.reduce((s, c) => s + (c.rating ?? 0), 0) / rated.length : null;
    const activitiesWithFeedback = new Set(comments.map((c) => c.activityKey)).size;
    const fmt = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    const avgOf = (r: number[]) => (r.length ? (r.reduce((s, x) => s + x, 0) / r.length).toFixed(1) : '—');

    return (
        <div className="page-wrapper">
            <div className="dashboard-header">
                <div>
                    <Link href="/activities" className="ab-back"><Icons.ArrowLeft size={16} /> All levels</Link>
                    <h1 className="dashboard-title">Teacher feedback</h1>
                    <p className="ab-subtitle">Every comment and rating that teachers have left on the activities, newest first.</p>
                </div>
            </div>

            {loadError ? (
                <div className="provisional-warning ab-warning">Feedback could not be loaded. If this is a new install, the comments table may not exist yet: run <code>npx prisma db push</code>.</div>
            ) : (
                <>
                    <div className="stats-grid">
                        <div className="stat-card"><div className="stat-value">{comments.length}</div><div className="stat-label">Comments</div></div>
                        <div className="stat-card"><div className="stat-value">{teachers.size}</div><div className="stat-label">Teachers who left feedback</div></div>
                        <div className="stat-card"><div className="stat-value">{activitiesWithFeedback}</div><div className="stat-label">Activities with feedback</div></div>
                        <div className="stat-card"><div className="stat-value">{avg ? `${avg.toFixed(1)} ★` : '—'}</div><div className="stat-label">Average rating ({rated.length} ratings)</div></div>
                    </div>

                    {teacherRows.length > 0 && (
                        <section className="ab-feedback-section">
                            <h2 className="ab-section-title">By teacher</h2>
                            <div className="ab-feedback-table">
                                <table className="ab-lesson-table">
                                    <thead><tr><th>Teacher</th><th>Comments</th><th>Average rating</th><th>Last comment</th><th /></tr></thead>
                                    <tbody>
                                        {teacherRows.map(([id, t]) => (
                                            <tr key={id}>
                                                <td><strong>{t.name}</strong> <span className="ab-muted">@{t.username}</span></td>
                                                <td>{t.count}</td>
                                                <td>{avgOf(t.ratings)}</td>
                                                <td>{fmt(t.last)}</td>
                                                <td><Link href={`/activities/feedback?teacher=${id}`} className="ab-feedback-link">Show</Link></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </section>
                    )}

                    <section className="ab-feedback-section">
                        <h2 className="ab-section-title">All feedback</h2>
                        <form className="ab-search-row" method="get" style={{ marginBottom: 16 }}>
                            <select name="level" defaultValue={level} className="form-input" style={{ flex: '1 1 160px' }}>
                                <option value="">All levels</option>
                                {books.map((b) => <option key={b.slug} value={b.slug}>{b.name}</option>)}
                            </select>
                            <select name="teacher" defaultValue={teacher} className="form-input" style={{ flex: '1 1 200px' }}>
                                <option value="">All teachers</option>
                                {teacherRows.map(([id, t]) => <option key={id} value={id}>{t.name} (@{t.username})</option>)}
                            </select>
                            <select name="rating" defaultValue={rating} className="form-input" style={{ flex: '1 1 160px' }}>
                                <option value="">Any rating</option>
                                <option value="high">4–5 stars</option>
                                <option value="low">1–2 stars</option>
                                <option value="none">No rating</option>
                            </select>
                            <button type="submit" className="btn btn-primary btn-sm">Filter</button>
                            {(level || teacher || rating) && <Link href="/activities/feedback" className="btn btn-secondary btn-sm">Clear</Link>}
                        </form>

                        <p className="ab-muted" style={{ marginBottom: 12 }}>Showing {filtered.length} of {comments.length}</p>

                        {filtered.length === 0 ? (
                            <div className="empty-state">
                                <div className="empty-state-icon"><Icons.Inbox size={32} /></div>
                                <div className="empty-state-title">No feedback yet</div>
                                <p className="empty-state-text">Comments that teachers leave under activities will appear here.</p>
                            </div>
                        ) : (
                            <ul className="ab-comment-list">
                                {filtered.map((c) => {
                                    const ref = lookup.get(c.activityKey);
                                    return (
                                        <li key={c.id} className="ab-comment">
                                            <div className="ab-comment-meta">
                                                <strong>{c.user.fullName}</strong>
                                                <span className="ab-muted">@{c.user.username} · {fmt(c.createdAt)}</span>
                                                {c.rating && <span className="ab-stars" aria-label={`${c.rating} out of 5`}>{'★'.repeat(c.rating)}{'☆'.repeat(5 - c.rating)}</span>}
                                            </div>
                                            <div className="ab-comment-meta" style={{ marginTop: 4 }}>
                                                {ref ? (
                                                    <>
                                                        <span className={`level-badge ${levelClass(ref.bookSlug)}`}>{ref.level}</span>
                                                        <Link href={`/activities/${ref.bookSlug}/${ref.unit}#${ref.activityId}`} className="ab-feedback-link">
                                                            {unitLabel(ref.unit)}: {ref.unitTitle} — {ref.title}
                                                        </Link>
                                                    </>
                                                ) : (
                                                    <span className="ab-muted">Activity no longer in the book ({c.activityKey})</span>
                                                )}
                                            </div>
                                            <p className="ab-comment-text">{c.text}</p>
                                        </li>
                                    );
                                })}
                            </ul>
                        )}
                    </section>
                </>
            )}
        </div>
    );
}
