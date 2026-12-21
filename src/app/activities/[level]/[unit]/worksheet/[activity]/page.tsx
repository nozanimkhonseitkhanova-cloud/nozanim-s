import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icons from '@/components/Icons';
import PrintButton from '@/components/activity-book/PrintButton';
import WorksheetView from '@/components/activity-book/WorksheetView';
import { requireTeacher } from '@/lib/activity-book/require-teacher';
import { books, getBook, getUnit, getUnitActivities, parseUnitNumber, unitLabel } from '@/lib/activity-book';

export function generateStaticParams() {
    return books.flatMap((b) => b.units.flatMap((u) =>
        getUnitActivities(b.slug, u.number).map((a) => ({ level: b.slug, unit: String(u.number), activity: a.id })),
    ));
}

export default async function WorksheetPage({ params }: { params: Promise<{ level: string; unit: string; activity: string }> }) {
    await requireTeacher();
    const { level, unit: unitParam, activity: activityId } = await params;
    const book = getBook(level);
    const unitNumber = parseUnitNumber(unitParam);
    const unit = book && unitNumber !== null ? getUnit(book, unitNumber) : undefined;
    const activity = book && unit ? getUnitActivities(book.slug, unit.number).find((a) => a.id === activityId) : undefined;
    if (!book || !unit || !activity) notFound();

    const meta = `${book.name} · ${unit.number === 0 ? unit.title : `${unitLabel(unit.number)}: ${unit.title}`} · ${activity.languagePoint}`;

    return (
        <div className="page-wrapper ws-page">
            <div className="ws-toolbar no-print">
                <Link href={`/activities/${book.slug}/${unit.number}#${activity.id}`} className="ab-back"><Icons.ArrowLeft size={16} /> Back to unit {unit.number}</Link>
                <div className="ws-toolbar-actions">
                    <span className="ab-muted">The answer key prints on a separate page.</span>
                    <PrintButton />
                </div>
            </div>
            <WorksheetView worksheet={{ ...activity.worksheet, answerKey: undefined }} showKey={false} meta={meta} />
            {activity.worksheet.answerKey && (
                <div className="ws-paper ws-key-page">
                    <header className="ws-header"><h2 className="ws-title">Answer key: {activity.worksheet.title}</h2></header>
                    <ol className="ws-list">{activity.worksheet.answerKey.map((a, i) => <li key={i}>{a}</li>)}</ol>
                </div>
            )}
        </div>
    );
}
