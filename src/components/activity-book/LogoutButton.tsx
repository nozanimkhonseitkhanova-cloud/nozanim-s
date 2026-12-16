'use client';

import { useRouter } from 'next/navigation';
import Icons from '@/components/Icons';

export default function LogoutButton() {
    const router = useRouter();
    const logout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/');
    };
    return (
        <button className="btn btn-secondary btn-sm" onClick={logout}>
            <Icons.LogOut size={16} /> Logout
        </button>
    );
}
