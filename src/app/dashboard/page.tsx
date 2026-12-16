'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Icons from '@/components/Icons';
import { getLevelsForTrack, isStudentTrack, studentTracks, trackLabels, type StudentTrack } from '@/lib/course-levels';

interface User {
    id: string;
    username: string;
    fullName: string;
    role: string;
}

interface Student {
    id: string;
    fullName: string;
    phone: string;
    age: number | null;
    schoolClass: string;
    track: StudentTrack;
    createdAt: string;
    manager: { id: string; fullName: string; username: string };
    testResults: { id: string; level: string; score: number; totalQuestions: number; createdAt: string }[];
    speakingSessions: { id: string; level: string; overallScore: number; status: string; feedback: string; createdAt: string }[];
}

interface Manager {
    id: string;
    fullName: string;
    username: string;
    students: Student[];
}

function getLevelClass(level: string): string {
    const map: Record<string, string> = { 'A1': 'a1', 'A2': 'a2', 'A2+': 'a2plus', 'B1': 'b1', 'B1+': 'b1plus', 'B2': 'b2', 'C1': 'c1', 'C2': 'c1' };
    return map[level] || 'none';
}

export default function DashboardPage() {
    const [user, setUser] = useState<User | null>(null);
    const [students, setStudents] = useState<Student[]>([]);
    const [managers, setManagers] = useState<Manager[]>([]);
    const [loading, setLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);
    const [newStudentName, setNewStudentName] = useState('');
    const [newStudentPhone, setNewStudentPhone] = useState('');
    const [newStudentAge, setNewStudentAge] = useState('');
    const [newStudentClass, setNewStudentClass] = useState('');
    const [newStudentTrack, setNewStudentTrack] = useState<StudentTrack>('HIGH');
    const [addStudentError, setAddStudentError] = useState('');
    const [addingStudent, setAddingStudent] = useState(false);
    const router = useRouter();

    const fetchData = useCallback(async () => {
        try {
            // All three requests run at once (each one checks the login itself).
            const [meRes, studentsRes, managersRes] = await Promise.all([
                fetch('/api/auth/me'),
                fetch('/api/students'),
                fetch('/api/managers'),
            ]);
            if (!meRes.ok) { router.push('/'); return; }
            const meData = await meRes.json();
            setUser(meData.user);

            const studentsData = await studentsRes.json();
            setStudents(studentsData.students || []);

            if (meData.user.role === 'MAIN_MANAGER' && managersRes.ok) {
                const managersData = await managersRes.json();
                setManagers(managersData.managers || []);
            }
        } catch {
            router.push('/');
        } finally {
            setLoading(false);
        }
    }, [router]);

    useEffect(() => { fetchData(); }, [fetchData]);

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/');
    };

    const handleAddStudent = async (e: React.FormEvent) => {
        e.preventDefault();
        setAddStudentError('');
        setAddingStudent(true);
        try {
            const res = await fetch('/api/students', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    fullName: newStudentName,
                    phone: newStudentPhone,
                    age: Number(newStudentAge),
                    schoolClass: newStudentClass,
                    track: newStudentTrack,
                }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Failed to add student');
            if (res.ok) {
                setShowAddModal(false);
                setNewStudentName('');
                setNewStudentPhone('');
                setNewStudentAge('');
                setNewStudentClass('');
                setNewStudentTrack('HIGH');
                fetchData();
            }
        } catch (error) {
            setAddStudentError(error instanceof Error ? error.message : 'Failed to add student');
        } finally {
            setAddingStudent(false);
        }
    };

    if (loading) {
        return <div className="loading-page"><div className="loading-spinner lg" /><p className="loading-text">Loading dashboard...</p></div>;
    }

    if (!user) return null;

    const totalStudents = user.role === 'MAIN_MANAGER'
        ? managers.reduce((sum, m) => sum + m.students.length, 0) + students.filter(s => !managers.some(m => m.students.some(ms => ms.id === s.id))).length
        : students.length;
    const testedStudents = students.filter(s => s.testResults.length > 0).length;
    const assessedStudents = students.filter(s => s.speakingSessions.some(ss => ss.status === 'completed')).length;

    return (
        <>
            <nav className="navbar">
                <a href="/dashboard" className="navbar-brand">
                    <div className="navbar-logo"><Icons.Logo size={22} /></div>
                    <span className="navbar-title">SpeakLevel</span>
                </a>
                <div className="navbar-actions">
                    <div className="navbar-user">
                        <div className="navbar-user-avatar">{user.fullName.charAt(0)}</div>
                        <div>
                            <div className="navbar-user-name">{user.fullName}</div>
                            <div className="navbar-user-role">{user.role === 'MAIN_MANAGER' ? 'Main Manager' : 'Manager'}</div>
                        </div>
                    </div>
                    <button className="btn btn-secondary btn-sm" onClick={handleLogout}>
                        <Icons.LogOut size={16} /> Logout
                    </button>
                </div>
            </nav>

            <div className="page-wrapper">
                <div className="dashboard-header">
                    <div>
                        <h1 className="dashboard-title">
                            {user.role === 'MAIN_MANAGER' ? 'Main Manager Dashboard' : 'My Students'}
                        </h1>
                    </div>
                    <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
                        <Icons.UserPlus size={18} /> Add Student
                    </button>
                </div>

                <StudentSearch students={students} showManager={user.role === 'MAIN_MANAGER'} />

                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-header">
                            <div className="stat-icon blue"><Icons.Users size={20} /></div>
                        </div>
                        <div className="stat-value">{totalStudents}</div>
                        <div className="stat-label">Total Students</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-header">
                            <div className="stat-icon purple"><Icons.ClipboardCheck size={20} /></div>
                        </div>
                        <div className="stat-value">{testedStudents}</div>
                        <div className="stat-label">Tests Completed</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-header">
                            <div className="stat-icon cyan"><Icons.Mic size={20} /></div>
                        </div>
                        <div className="stat-value">{assessedStudents}</div>
                        <div className="stat-label">Speaking Assessed</div>
                    </div>
                    {user.role === 'MAIN_MANAGER' && (
                        <div className="stat-card">
                            <div className="stat-header">
                                <div className="stat-icon pink"><Icons.Award size={20} /></div>
                            </div>
                            <div className="stat-value">{managers.length}</div>
                            <div className="stat-label">Managers</div>
                        </div>
                    )}
                </div>

                {user.role === 'MAIN_MANAGER' && managers.length > 0 ? (
                    <>
                        {managers.map((manager) => (
                            <div key={manager.id} className="manager-section">
                                <div className="manager-header">
                                    <div className="manager-avatar">{manager.fullName.charAt(0)}</div>
                                    <div>
                                        <div className="manager-name">{manager.fullName}</div>
                                        <div className="manager-username">@{manager.username}</div>
                                    </div>
                                    <div className="manager-student-count">{manager.students.length} students</div>
                                </div>
                                <div className="manager-students">
                                    {manager.students.length === 0 ? (
                                        <div className="empty-state" style={{ padding: '32px' }}>
                                            <p className="empty-state-text">No students yet</p>
                                        </div>
                                    ) : (
                                        manager.students.map((student) => (
                                            <StudentItem key={student.id} student={student} showManager={false} />
                                        ))
                                    )}
                                </div>
                            </div>
                        ))}
                    </>
                ) : (
                    <div className="student-list">
                        {students.length === 0 ? (
                            <div className="empty-state">
                                <div className="empty-state-icon"><Icons.Inbox size={48} /></div>
                                <h3 className="empty-state-title">No students yet</h3>
                                <p className="empty-state-text">Click &ldquo;Add Student&rdquo; to register a new student for assessment</p>
                            </div>
                        ) : (
                            students.map((student) => (
                                <StudentItem key={student.id} student={student} showManager={user.role === 'MAIN_MANAGER'} />
                            ))
                        )}
                    </div>
                )}
            </div>

            {showAddModal && (
                <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <h2 className="modal-title">Add New Student</h2>
                        {addStudentError && <div className="error-message">{addStudentError}</div>}
                        <form onSubmit={handleAddStudent}>
                            <div className="form-group">
                                <label className="form-label">Full Name</label>
                                <input type="text" className="form-input" value={newStudentName} onChange={(e) => setNewStudentName(e.target.value)} placeholder="Student's full name" required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Phone (optional)</label>
                                <input type="text" className="form-input" value={newStudentPhone} onChange={(e) => setNewStudentPhone(e.target.value)} placeholder="+7 ..." />
                            </div>
                            <div className="form-group">
                                <label className="form-label" htmlFor="student-age">Age</label>
                                <input id="student-age" type="number" className="form-input" value={newStudentAge} onChange={(e) => setNewStudentAge(e.target.value)} min="3" max="100" required />
                            </div>
                            <div className="form-group">
                                <label className="form-label" htmlFor="student-school-class">Class at school</label>
                                <input id="student-school-class" type="text" className="form-input" value={newStudentClass} onChange={(e) => setNewStudentClass(e.target.value)} placeholder="e.g. Class 5A" required />
                            </div>
                            <div className="form-group">
                                <label className="form-label" htmlFor="student-track">Assessment track</label>
                                <select id="student-track" className="form-input" value={newStudentTrack} onChange={(e) => {
                                    if (isStudentTrack(e.target.value)) setNewStudentTrack(e.target.value);
                                }}>
                                    {studentTracks.map((track) => <option key={track} value={track}>{trackLabels[track]}</option>)}
                                </select>
                            </div>
                            <div className="modal-actions">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowAddModal(false)}>Cancel</button>
                                <button type="submit" className="btn btn-primary" disabled={addingStudent}>
                                    {addingStudent ? <span className="loading-spinner" /> : <><Icons.UserPlus size={16} /> Add Student</>}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}

function getStudentLevel(student: Student): string | undefined {
    const lastTest = student.testResults?.[0];
    const lastSpeaking = student.speakingSessions?.[0];
    const allowedLevels = getLevelsForTrack(student.track);
    const completedSpeakingLevel = lastSpeaking?.status === 'completed' ? lastSpeaking.level : undefined;
    const candidates = student.track === 'HIGH' ? [completedSpeakingLevel, lastTest?.level] : [lastSpeaking?.level];
    return candidates.find((l): l is string => !!l && allowedLevels.includes(l));
}

const normalize = (text: string) => text.toLocaleLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').trim();

/**
 * Match score for a student name, or -1 when it doesn't match.
 * Every typed word must appear in the name ("ali kar" finds "Ali Karimov", "karimov" finds it too).
 * Names whose words start with the typed text are listed first.
 */
function matchScore(fullName: string, query: string): number {
    const nameWords = normalize(fullName).split(/\s+/);
    const name = nameWords.join(' ');
    let score = 0;
    for (const token of normalize(query).split(/\s+/).filter(Boolean)) {
        if (nameWords.some((w) => w.startsWith(token))) score += 2;
        else if (name.includes(token)) score += 1;
        else return -1;
    }
    return score;
}

function StudentSearch({ students, showManager }: { students: Student[]; showManager: boolean }) {
    const [query, setQuery] = useState('');
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(0);
    const boxRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    const results = useMemo(() => {
        if (!query.trim()) return [];
        return students
            .map((student) => ({ student, score: matchScore(student.fullName, query) }))
            .filter((r) => r.score >= 0)
            .sort((a, b) => b.score - a.score || a.student.fullName.localeCompare(b.student.fullName))
            .slice(0, 8)
            .map((r) => r.student);
    }, [students, query]);

    // Close the pop-up when clicking anywhere else on the page.
    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
        };
        document.addEventListener('mousedown', onClick);
        return () => document.removeEventListener('mousedown', onClick);
    }, []);

    const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Escape') { setOpen(false); return; }
        if (!results.length) return;
        if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); setActive((i) => (i + 1) % results.length); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((i) => (i - 1 + results.length) % results.length); }
        else if (e.key === 'Enter') { e.preventDefault(); router.push(`/students/${results[Math.min(active, results.length - 1)].id}`); }
    };

    const showPopup = open && query.trim().length > 0;

    return (
        <div className="student-search" ref={boxRef}>
            <div className="student-search-field">
                <Icons.Search size={18} className="student-search-icon" />
                <input
                    type="search"
                    className="form-input student-search-input"
                    placeholder="Search students by name or surname..."
                    value={query}
                    onChange={(e) => { setQuery(e.target.value); setActive(0); setOpen(true); }}
                    onFocus={() => setOpen(true)}
                    onKeyDown={onKeyDown}
                    aria-label="Search students"
                    autoComplete="off"
                />
            </div>
            {showPopup && (
                <div className="student-search-popup" role="listbox">
                    {results.length === 0 ? (
                        <div className="student-search-empty">No student found for &ldquo;{query.trim()}&rdquo;</div>
                    ) : (
                        results.map((student, i) => {
                            const level = getStudentLevel(student);
                            return (
                                <a
                                    key={student.id}
                                    href={`/students/${student.id}`}
                                    className={`student-search-result${i === active ? ' active' : ''}`}
                                    onMouseEnter={() => setActive(i)}
                                    role="option"
                                    aria-selected={i === active}
                                >
                                    <div className="student-avatar">{student.fullName.charAt(0)}</div>
                                    <div className="student-search-text">
                                        <div className="student-name">{student.fullName}</div>
                                        <div className="student-phone">
                                            {trackLabels[student.track]}{student.schoolClass ? ` · ${student.schoolClass}` : ''}{showManager && student.manager ? ` · ${student.manager.fullName}` : ''}
                                        </div>
                                    </div>
                                    <span className={`level-badge ${level ? getLevelClass(level) : 'none'}`}>{level || 'Not tested'}</span>
                                </a>
                            );
                        })
                    )}
                </div>
            )}
        </div>
    );
}

function StudentItem({ student, showManager }: { student: Student; showManager: boolean }) {
    const lastSpeaking = student.speakingSessions?.[0];
    const level = getStudentLevel(student);

    return (
        <a href={`/students/${student.id}`} className="student-item">
            <div className="student-info">
                <div className="student-avatar">{student.fullName.charAt(0)}</div>
                <div>
                    <div className="student-name">{student.fullName}</div>
                    {student.phone && <div className="student-phone"><Icons.Phone size={12} /> {student.phone}</div>}
                    <div className="student-phone">{trackLabels[student.track]}{student.age ? ` · ${student.age} years` : ''}{student.schoolClass ? ` · ${student.schoolClass}` : ''}</div>
                </div>
            </div>
            <div className="student-meta">
                {showManager && <span className="student-manager">{student.manager?.fullName}</span>}
                {level ? (
                    <span className={`level-badge ${getLevelClass(level)}`}>{level}</span>
                ) : (
                    <span className="level-badge none">Not tested</span>
                )}
                {lastSpeaking?.status === 'completed' ? (
                    <span className="status-badge completed"><span className="status-dot" /> Done</span>
                ) : lastSpeaking?.status === 'in_progress' ? (
                    <span className="status-badge in-progress"><span className="status-dot" /> In Progress</span>
                ) : (
                    <span className="status-badge pending"><span className="status-dot" /> Pending</span>
                )}
            </div>
        </a>
    );
}
