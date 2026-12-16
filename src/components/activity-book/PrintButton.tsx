'use client';

import Icons from '@/components/Icons';

export default function PrintButton({ label = 'Print worksheet' }: { label?: string }) {
    return (
        <button className="btn btn-primary btn-sm no-print" onClick={() => window.print()}>
            <Icons.ClipboardCheck size={16} /> {label}
        </button>
    );
}
