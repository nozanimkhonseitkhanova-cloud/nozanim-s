import { NextResponse, type NextRequest } from 'next/server';

const activityBookSite = process.env.NEXT_PUBLIC_APP_MODE === 'activity-book';

/** Paths that belong to the Activity Book website. Everything else belongs to SpeakLevel. */
const ACTIVITY_BOOK_PAGES = /^\/(activities(\/.*)?)?$/;
const ACTIVITY_BOOK_API = /^\/api\/activities(\/.*)?$/;
const SHARED = /^\/(register|api\/auth(\/.*)?)$/;

/** Keeps each website to its own pages: the Activity Book and the speaking test never appear on the same site. */
export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;
    if (SHARED.test(pathname)) return NextResponse.next();

    const isActivityBookPath = ACTIVITY_BOOK_API.test(pathname) || (pathname !== '/' && ACTIVITY_BOOK_PAGES.test(pathname));
    if (pathname === '/' || isActivityBookPath === activityBookSite) return NextResponse.next();

    if (pathname.startsWith('/api/')) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.redirect(new URL(activityBookSite ? '/activities' : '/dashboard', request.url));
}

export const config = {
    // Pages and API routes only: not Next.js assets, icons, splash images, the manifest or the service worker.
    matcher: ['/((?!_next/|icons/|splash/|favicon|manifest|sw\\.js|robots\\.txt).*)'],
};
