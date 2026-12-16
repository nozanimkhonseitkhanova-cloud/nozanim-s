'use client';

import { useEffect, useState } from 'react';
import Icons from '@/components/Icons';

interface Comment {
    id: string;
    text: string;
    rating: number | null;
    createdAt: string;
    userId: string;
    user: { fullName: string; username: string };
}

interface Props {
    activityKey: string;
    currentUserId: string;
    isMainManager: boolean;
}

function Stars({ value, onChange }: { value: number; onChange?: (n: number) => void }) {
    return (
        <span className="ab-stars" role={onChange ? 'radiogroup' : undefined} aria-label={onChange ? 'Rating' : `${value} of 5 stars`}>
            {[1, 2, 3, 4, 5].map((n) => onChange ? (
                <button
                    key={n}
                    type="button"
                    className={`ab-star${n <= value ? ' on' : ''}`}
                    onClick={() => onChange(n === value ? 0 : n)}
                    role="radio"
                    aria-checked={n === value}
                    aria-label={`${n} star${n > 1 ? 's' : ''}`}
                >★</button>
            ) : (
                <span key={n} className={`ab-star${n <= value ? ' on' : ''}`}>★</span>
            ))}
        </span>
    );
}

export default function ActivityComments({ activityKey, currentUserId, isMainManager }: Props) {
    const [comments, setComments] = useState<Comment[]>([]);
    const [loading, setLoading] = useState(true);
    const [text, setText] = useState('');
    const [rating, setRating] = useState(0);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        let cancelled = false;
        fetch(`/api/activities/comments?activityKey=${encodeURIComponent(activityKey)}`)
            .then(async (res) => {
                const data = await res.json();
                if (!res.ok) throw new Error(data.error || 'Failed to load comments');
                if (!cancelled) setComments(data.comments);
            })
            .catch((e) => { if (!cancelled) setError(e instanceof Error ? e.message : 'Failed to load comments'); })
            .finally(() => { if (!cancelled) setLoading(false); });
        return () => { cancelled = true; };
    }, [activityKey]);

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!text.trim()) return;
        setSaving(true);
        setError('');
        try {
            const res = await fetch('/api/activities/comments', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ activityKey, text, rating: rating || null }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Failed to save comment');
            setComments((list) => [data.comment, ...list]);
            setText('');
            setRating(0);
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Failed to save comment');
        } finally {
            setSaving(false);
        }
    };

    const remove = async (id: string) => {
        if (!confirm('Delete this comment?')) return;
        const res = await fetch(`/api/activities/comments?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
        if (res.ok) setComments((list) => list.filter((c) => c.id !== id));
        else setError((await res.json()).error || 'Failed to delete comment');
    };

    const rated = comments.filter((c) => c.rating);
    const average = rated.length ? rated.reduce((s, c) => s + (c.rating ?? 0), 0) / rated.length : 0;

    return (
        <section className="ab-comments no-print" aria-label="Teacher comments">
            <div className="ab-comments-head">
                <h4>Teacher feedback {comments.length > 0 && <span className="ab-count">{comments.length}</span>}</h4>
                {rated.length > 0 && (
                    <span className="ab-average"><Stars value={Math.round(average)} /> {average.toFixed(1)} from {rated.length} {rated.length === 1 ? 'rating' : 'ratings'}</span>
                )}
            </div>

            <form onSubmit={submit} className="ab-comment-form">
                <textarea
                    className="form-input"
                    rows={2}
                    maxLength={2000}
                    placeholder="How did it go in class? Tips, changes, timing…"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    aria-label="Your comment"
                />
                <div className="ab-comment-actions">
                    <span className="ab-rate-label">Rate it: <Stars value={rating} onChange={setRating} /></span>
                    <button type="submit" className="btn btn-primary btn-sm" disabled={saving || !text.trim()}>
                        {saving ? <span className="loading-spinner" /> : 'Post comment'}
                    </button>
                </div>
            </form>

            {error && <div className="error-message">{error}</div>}

            {loading ? (
                <p className="ab-muted">Loading comments…</p>
            ) : comments.length === 0 ? (
                <p className="ab-muted">No feedback yet. Be the first teacher to share how it went.</p>
            ) : (
                <ul className="ab-comment-list">
                    {comments.map((c) => (
                        <li key={c.id} className="ab-comment">
                            <div className="ab-comment-meta">
                                <span className="student-avatar ab-avatar">{c.user.fullName.charAt(0)}</span>
                                <strong>{c.user.fullName}</strong>
                                {c.rating ? <Stars value={c.rating} /> : null}
                                <span className="ab-muted">{new Date(c.createdAt).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                                {(c.userId === currentUserId || isMainManager) && (
                                    <button className="ab-delete" onClick={() => remove(c.id)} aria-label="Delete comment"><Icons.Trash size={14} /></button>
                                )}
                            </div>
                            <p className="ab-comment-text">{c.text}</p>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}
