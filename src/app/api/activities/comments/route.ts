import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

const KEY_PATTERN = /^[a-z0-9-]{3,80}$/;
const MAX_TEXT = 2000;

const select = {
    id: true,
    activityKey: true,
    text: true,
    rating: true,
    createdAt: true,
    userId: true,
    user: { select: { fullName: true, username: true } },
} as const;

/** GET ?activityKey=b1-3-grammar  → comments, newest first. */
export async function GET(request: NextRequest) {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

    const activityKey = request.nextUrl.searchParams.get('activityKey') ?? '';
    if (!KEY_PATTERN.test(activityKey)) return NextResponse.json({ error: 'Invalid activity' }, { status: 400 });

    try {
        const comments = await prisma.activityComment.findMany({
            where: { activityKey },
            orderBy: { createdAt: 'desc' },
            select,
        });
        return NextResponse.json({ comments });
    } catch (error) {
        console.error('Activity comments fetch error:', error);
        return NextResponse.json({ error: 'Failed to load comments' }, { status: 500 });
    }
}

/** POST { activityKey, text, rating? } */
export async function POST(request: NextRequest) {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

    let body: { activityKey?: unknown; text?: unknown; rating?: unknown };
    try {
        body = await request.json();
    } catch {
        return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    const activityKey = typeof body.activityKey === 'string' ? body.activityKey : '';
    const text = typeof body.text === 'string' ? body.text.trim() : '';
    const rating = body.rating == null || body.rating === '' ? null : Math.round(Number(body.rating));

    if (!KEY_PATTERN.test(activityKey)) return NextResponse.json({ error: 'Invalid activity' }, { status: 400 });
    if (!text) return NextResponse.json({ error: 'Please write a comment' }, { status: 400 });
    if (text.length > MAX_TEXT) return NextResponse.json({ error: `Comments can be up to ${MAX_TEXT} characters` }, { status: 400 });
    if (rating !== null && !(rating >= 1 && rating <= 5)) return NextResponse.json({ error: 'Rating must be 1 to 5' }, { status: 400 });

    try {
        const comment = await prisma.activityComment.create({
            data: { activityKey, text, rating, userId: user.userId },
            select,
        });
        return NextResponse.json({ comment }, { status: 201 });
    } catch (error) {
        console.error('Activity comment create error:', error);
        return NextResponse.json({ error: 'Failed to save comment' }, { status: 500 });
    }
}

/** DELETE ?id=…  — the author, or a main manager, can delete a comment. */
export async function DELETE(request: NextRequest) {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

    const id = request.nextUrl.searchParams.get('id') ?? '';
    try {
        const comment = await prisma.activityComment.findUnique({ where: { id }, select: { userId: true } });
        if (!comment) return NextResponse.json({ error: 'Comment not found' }, { status: 404 });
        if (comment.userId !== user.userId && user.role !== 'MAIN_MANAGER') {
            return NextResponse.json({ error: 'You can only delete your own comments' }, { status: 403 });
        }
        await prisma.activityComment.delete({ where: { id } });
        return NextResponse.json({ ok: true });
    } catch (error) {
        console.error('Activity comment delete error:', error);
        return NextResponse.json({ error: 'Failed to delete comment' }, { status: 500 });
    }
}
