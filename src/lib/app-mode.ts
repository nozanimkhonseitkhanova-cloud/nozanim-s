/**
 * One codebase, two websites:
 *  - SpeakLevel (default): placement test and speaking assessment.
 *  - Activity Book: set NEXT_PUBLIC_APP_MODE=activity-book on that Vercel project.
 * The value is fixed at build time, so each deployment is only ever one of the two.
 */
export const isActivityBookSite = process.env.NEXT_PUBLIC_APP_MODE === 'activity-book';

/** Where a teacher lands after signing in. */
export const homePath = isActivityBookSite ? '/activities' : '/dashboard';

export const siteName = isActivityBookSite ? 'Activity Book' : 'SpeakLevel';
