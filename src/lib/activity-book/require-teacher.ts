import { redirect } from 'next/navigation';
import { getCurrentUser, type JWTPayload } from '@/lib/auth';

/**
 * Every Activity Book page calls this before it builds any content.
 * The layout's check alone is not enough: layout and page render in parallel,
 * so a page that doesn't check would stream its content to logged-out visitors.
 */
export async function requireTeacher(): Promise<JWTPayload> {
    const user = await getCurrentUser();
    if (!user) redirect('/');
    return user;
}
