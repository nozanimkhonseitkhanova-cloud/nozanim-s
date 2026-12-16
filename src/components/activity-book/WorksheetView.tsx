import type { Worksheet, WorksheetSection } from '@/lib/activity-book';

function Section({ section }: { section: WorksheetSection }) {
    switch (section.kind) {
        case 'list':
            return (
                <ol className="ws-list">
                    {section.items.map((item, i) => <li key={i}>{item}</li>)}
                </ol>
            );
        case 'cards':
            return (
                <div className="ws-cards">
                    {section.items.map((item, i) => <div key={i} className="ws-card">{item}</div>)}
                </div>
            );
        case 'box':
            return (
                <div className="ws-box">
                    {section.items.map((item, i) => <p key={i}>{item}</p>)}
                </div>
            );
        case 'table':
            return (
                <table className="ws-table">
                    {section.columns.some((c) => c) && (
                        <thead><tr>{section.columns.map((c, i) => <th key={i}>{c}</th>)}</tr></thead>
                    )}
                    <tbody>
                        {section.rows.map((row, r) => (
                            <tr key={r}>{row.map((cell, c) => <td key={c}>{cell || ' '}</td>)}</tr>
                        ))}
                    </tbody>
                </table>
            );
        case 'lines':
            return (
                <div className="ws-lines">
                    {Array.from({ length: section.lines }, (_, i) => <div key={i} className="ws-line" />)}
                </div>
            );
    }
}

export default function WorksheetView({ worksheet, showKey, meta }: { worksheet: Worksheet; showKey: boolean; meta?: string }) {
    return (
        <div className="ws-paper">
            <header className="ws-header">
                <div>
                    <h2 className="ws-title">{worksheet.title}</h2>
                    {meta && <div className="ws-meta">{meta}</div>}
                </div>
                <div className="ws-name">Name: ____________________</div>
            </header>
            <p className="ws-instructions">{worksheet.instructions}</p>
            {worksheet.sections.map((section, i) => (
                <section key={i} className="ws-section">
                    <h3 className="ws-heading">{section.heading}</h3>
                    <Section section={section} />
                </section>
            ))}
            {showKey && worksheet.answerKey && (
                <section className="ws-section ws-key">
                    <h3 className="ws-heading">Answer key (teacher)</h3>
                    <ol className="ws-list">
                        {worksheet.answerKey.map((a, i) => <li key={i}>{a}</li>)}
                    </ol>
                </section>
            )}
        </div>
    );
}
