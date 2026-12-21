import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import Icons from '@/components/Icons';
import LogoutButton from '@/components/activity-book/LogoutButton';
import { getCurrentUser } from '@/lib/auth';

export const metadata = {
    title: 'Activity Book — Speakout, Academy Stars & Project',
    description: 'Classroom activities and worksheets for every unit of Speakout, Academy Stars and Project.',
};

export default function ActivityBookLayout({ children }: { children: React.ReactNode }) {
    return (
        <Suspense fallback={<div className="loading-page"><div className="loading-spinner lg" /><p className="loading-text">Loading Activity Book...</p></div>}>
            <TeacherGate>{children}</TeacherGate>
        </Suspense>
    );
}

/** Only logged-in teachers see the Activity Book. Reads the session cookie, so it sits behind Suspense. */
async function TeacherGate({ children }: { children: React.ReactNode }) {
    const user = await getCurrentUser();
    if (!user) redirect('/');

    return (
        <>
            <nav className="navbar no-print">
                <Link href="/activities" className="navbar-brand">
                    <div className="navbar-logo"><Icons.Book size={22} /></div>
                    <span className="navbar-title">Activity Book</span>
                </Link>
                <div className="navbar-actions">
                    {user.role === 'MAIN_MANAGER' && (
                        <Link href="/activities/feedback" className="btn btn-secondary btn-sm">
                            <Icons.Inbox size={16} /> Teacher feedback
                        </Link>
                    )}
                    <div className="navbar-user">
                        <div className="navbar-user-avatar">{user.username.charAt(0).toUpperCase()}</div>
                        <div>
                            <div className="navbar-user-name">@{user.username}</div>
                            <div className="navbar-user-role">{user.role === 'MAIN_MANAGER' ? 'Main Manager' : 'Teacher'}</div>
                        </div>
                    </div>
                    <LogoutButton />
                </div>
            </nav>
            {children}
        </>
    );
}
