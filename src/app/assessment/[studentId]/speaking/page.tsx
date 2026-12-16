'use client';

import { Suspense, useState, useEffect, useRef, use, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { getBookForLevel, type StudentTrack } from '@/lib/course-levels';
import { answerQuestionText, type SpeakingQuestion, PROVISIONAL_SKIP_COUNT } from '@/lib/speaking-questions';
import { personalizationPlan } from '@/lib/personalize';
import RecordedAudio from '@/components/RecordedAudio';

// Chrome/Firefox record WebM; Safari records MP4. Use whichever the browser supports.
function pickAudioMimeType(): string {
    const options = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];
    if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') return '';
    return options.find((type) => MediaRecorder.isTypeSupported(type)) || '';
}


interface SpeakingEvaluation {
    feedback: string;
    overallScore: number;
    speakingLevel?: string;
    recommendedUnit?: number | null;
    totalQuestions?: number;
    skippedCount?: number;
    skillScores?: { grammar: number; vocabulary: number; coherence: number };
    skillLevels?: Partial<Record<'grammar' | 'vocabulary' | 'coherence', { level: string; evidence: string }>>;
    answerFeedbacks?: { answerId: string; questionText: string; hasAudio?: boolean; transcription: string; score: number; feedback: string }[];
}

type Language = 'en' | 'ru' | 'kz';

const translations: Record<Language, {
    language: string;
    loading: string;
    evaluating: string;
    evaluatingWait: string;
    assessmentComplete: string;
    levelEstimate: string;
    overallScore: string;
    feedback: string;
    answerCoaching: string;
    transcript: string;
    fullResults: string;
    dashboard: string;
    question: string;
    of: string;
    grammar: string;
    vocabulary: string;
    coherence: string;
    speaking: string;
    listenQuestion: string;
    followUp: string;
    needIdeas: string;
    savingInBackground: string;
    uploadRetry: string;
    ideasLabel: string;
    recording: string;
    tapStop: string;
    recordedRetake: string;
    tapStart: string;
    microphoneError: string;
    saveError: string;
    audioSaved: string;
    evaluationError: string;
    previous: string;
    next: string;
    skip: string;
    finishEvaluate: string;
}> = {
    en: {
        language: 'Language', loading: 'Preparing speaking assessment...', evaluating: 'AI is evaluating your answers...',
        evaluatingWait: 'This may take a minute', assessmentComplete: 'Speaking Assessment Complete',
        levelEstimate: 'Estimated speaking level', overallScore: 'Overall score', feedback: 'Feedback',
        answerCoaching: 'Answer-by-answer coaching', transcript: 'Transcript', fullResults: 'View Full Results', dashboard: 'Back to Dashboard',
        question: 'Question', of: 'of', speaking: 'Speaking...', listenQuestion: 'Listen to Question', followUp: 'Follow-up question', needIdeas: 'Need ideas?', savingInBackground: 'Saving recordings…', uploadRetry: 'A recording could not be saved yet. It will be tried again when you press Finish.', ideasLabel: 'You could talk about',
        grammar: 'Grammar', vocabulary: 'Vocabulary', coherence: 'Coherence',
        recording: 'Recording...', tapStop: 'Tap to stop', recordedRetake: 'Recorded — Tap to re-record',
        tapStart: 'Tap to start recording', microphoneError: 'Please allow microphone access to record your answer.', saveError: 'Your answer could not be saved. Please check the connection and try again.', audioSaved: 'Recording saved',
        evaluationError: 'Evaluation failed. Please try again.', previous: 'Previous', next: 'Next', skip: 'Skip question', finishEvaluate: 'Finish & Evaluate',
    },
    ru: {
        language: 'Язык', loading: 'Подготовка задания на говорение...', evaluating: 'ИИ оценивает ваши ответы...',
        evaluatingWait: 'Это может занять около минуты', assessmentComplete: 'Оценка говорения завершена',
        levelEstimate: 'Предполагаемый уровень говорения', overallScore: 'Общий балл', feedback: 'Обратная связь',
        answerCoaching: 'Разбор каждого ответа', transcript: 'Текст ответа', fullResults: 'Полные результаты', dashboard: 'Назад к панели управления',
        question: 'Вопрос', of: 'из', speaking: 'Идёт озвучивание...', listenQuestion: 'Прослушать вопрос', followUp: 'Уточняющий вопрос', needIdeas: 'Нужны идеи?', savingInBackground: 'Сохранение записей…', uploadRetry: 'Одна запись пока не сохранилась. Она будет отправлена ещё раз при завершении.', ideasLabel: 'Можно рассказать о',
        grammar: 'Грамматика', vocabulary: 'Словарный запас', coherence: 'Связность речи',
        recording: 'Идёт запись...', tapStop: 'Нажмите, чтобы остановить', recordedRetake: 'Записано — нажмите, чтобы перезаписать',
        tapStart: 'Нажмите, чтобы начать запись', microphoneError: 'Разрешите доступ к микрофону, чтобы записать ответ.', saveError: 'Не удалось сохранить ответ. Проверьте подключение и попробуйте ещё раз.', audioSaved: 'Запись сохранена',
        evaluationError: 'Не удалось оценить ответы. Попробуйте ещё раз.', previous: 'Назад', next: 'Далее', skip: 'Пропустить вопрос', finishEvaluate: 'Завершить и оценить',
    },
    kz: {
        language: 'Тіл', loading: 'Сөйлеу тапсырмасы дайындалып жатыр...', evaluating: 'ЖИ жауаптарыңызды бағалап жатыр...',
        evaluatingWait: 'Бұл бір минуттай уақыт алуы мүмкін', assessmentComplete: 'Сөйлеуді бағалау аяқталды',
        levelEstimate: 'Сөйлеу деңгейінің болжамы', overallScore: 'Жалпы ұпай', feedback: 'Кері байланыс',
        answerCoaching: 'Әр жауап бойынша кеңес', transcript: 'Жауап мәтіні', fullResults: 'Толық нәтижелер', dashboard: 'Басқару тақтасына оралу',
        question: 'Сұрақ', of: '/', speaking: 'Дыбысталып жатыр...', listenQuestion: 'Сұрақты тыңдау', followUp: 'Қосымша сұрақ', needIdeas: 'Идея керек пе?', savingInBackground: 'Жазбалар сақталып жатыр…', uploadRetry: 'Бір жазба әлі сақталмады. Аяқтау батырмасын басқанда қайта жіберіледі.', ideasLabel: 'Мына туралы айтуға болады',
        grammar: 'Грамматика', vocabulary: 'Сөздік қор', coherence: 'Ойдың байланыстылығы',
        recording: 'Жазылып жатыр...', tapStop: 'Тоқтату үшін басыңыз', recordedRetake: 'Жазылды — қайта жазу үшін басыңыз',
        tapStart: 'Жазуды бастау үшін басыңыз', microphoneError: 'Жауапты жазу үшін микрофонға рұқсат беріңіз.', saveError: 'Жауап сақталмады. Байланысты тексеріп, қайталап көріңіз.', audioSaved: 'Жазба сақталды',
        evaluationError: 'Жауаптарды бағалау мүмкін болмады. Қайталап көріңіз.', previous: 'Алдыңғы', next: 'Келесі', skip: 'Сұрақты өткізіп жіберу', finishEvaluate: 'Аяқтау және бағалау',
    },
};

export default function SpeakingPage({ params }: { params: Promise<{ studentId: string }> }) {
    const [feedbackLang, setFeedbackLang] = useState<Language>('en');

    return (
        <Suspense fallback={<SpeakingLoading feedbackLang={feedbackLang} setFeedbackLang={setFeedbackLang} />}>
            <SpeakingContent params={params} feedbackLang={feedbackLang} setFeedbackLang={setFeedbackLang} />
        </Suspense>
    );
}

function SpeakingLoading({ feedbackLang, setFeedbackLang }: { feedbackLang: Language; setFeedbackLang: (lang: Language) => void }) {
    return (
        <>
            <nav className="navbar">
                <a href="/dashboard" className="navbar-brand">
                    <div className="navbar-logo">S</div>
                    <span className="navbar-title">SpeakLevel</span>
                </a>
            </nav>
            <div className="page-wrapper">
                <LanguagePicker feedbackLang={feedbackLang} setFeedbackLang={setFeedbackLang} />
                <div className="loading-page">
                    <div className="loading-spinner lg" />
                    <p className="loading-text">{translations[feedbackLang].loading}</p>
                </div>
            </div>
        </>
    );
}

function LanguagePicker({ feedbackLang, setFeedbackLang }: { feedbackLang: Language; setFeedbackLang: (lang: Language) => void }) {
    return (
        <div className="speaking-language-control">
            <div className="lang-selector" aria-label={translations[feedbackLang].language}>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)', marginRight: '4px' }}>{translations[feedbackLang].language}:</span>
                {(['en', 'ru', 'kz'] as const).map(lang => (
                    <button
                        key={lang}
                        className={`lang-btn ${feedbackLang === lang ? 'active' : ''}`}
                        onClick={() => setFeedbackLang(lang)}
                        aria-pressed={feedbackLang === lang}
                    >
                        {lang.toUpperCase()}
                    </button>
                ))}
            </div>
        </div>
    );
}

function SpeakingContent({ params, feedbackLang, setFeedbackLang }: {
    params: Promise<{ studentId: string }>;
    feedbackLang: Language;
    setFeedbackLang: (lang: Language) => void;
}) {
    const { studentId } = use(params);
    const [questions, setQuestions] = useState<SpeakingQuestion[]>([]);
    const [sessionId, setSessionId] = useState('');
    const [currentIndex, setCurrentIndex] = useState(0);
    // Which question's ideas are open (closes automatically on the next question).
    const [ideasOpenFor, setIdeasOpenFor] = useState<number | null>(null);
    const [isRecording, setIsRecording] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [recordingTime, setRecordingTime] = useState(0);
    const [recordedDurations, setRecordedDurations] = useState<Record<number, number>>({});
    const recordStartRef = useRef(0);
    const [recordedBlobs, setRecordedBlobs] = useState<Record<number, Blob>>({});
    const [loading, setLoading] = useState(true);
    const [evaluating, setEvaluating] = useState(false);
    const [feedbackResult, setFeedbackResult] = useState<SpeakingEvaluation | null>(null);
    const [level, setLevel] = useState('');
    const [track, setTrack] = useState<StudentTrack>('HIGH');
    const [studentName, setStudentName] = useState('');

    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const chunksRef = useRef<Blob[]>([]);
    const timerRef = useRef<NodeJS.Timeout | null>(null);
    const router = useRouter();
    const copy = translations[feedbackLang];

    const startSession = useCallback(async () => {
        try {
            // One small request: creates the session and returns the questions and the student's name.
            const res = await fetch('/api/speaking/session', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ studentId }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Failed to create speaking session');
            setStudentName(data.studentName || '');
            setSessionId(data.session.id);
            setLevel(data.session.level);
            setTrack(data.track);
            setQuestions(data.questions);
        } catch {
            router.push('/dashboard');
        } finally {
            setLoading(false);
        }
    }, [studentId, router]);

    const sessionStartedRef = useRef(false);
    useEffect(() => {
        if (sessionStartedRef.current) return;
        sessionStartedRef.current = true;
        startSession();
    }, [startSession]);

    useEffect(() => {
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
            if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
                mediaRecorderRef.current.stop();
            }
        };
    }, []);

    const speakQuestion = (text: string) => {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'en-US';
            utterance.rate = 0.85;
            utterance.pitch = 1;
            utterance.onstart = () => setIsSpeaking(true);
            utterance.onend = () => setIsSpeaking(false);
            utterance.onerror = () => setIsSpeaking(false);
            window.speechSynthesis.speak(utterance);
        }
    };

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mimeType = pickAudioMimeType();
            // 48 kbps keeps speech clear while keeping recordings small (they are stored in the database).
            const mediaRecorder = new MediaRecorder(stream, { ...(mimeType ? { mimeType } : {}), audioBitsPerSecond: 48000 });
            const questionIndex = currentIndex;
            mediaRecorderRef.current = mediaRecorder;
            chunksRef.current = [];

            mediaRecorder.ondataavailable = (e) => {
                if (e.data.size > 0) chunksRef.current.push(e.data);
            };

            mediaRecorder.onstop = () => {
                stream.getTracks().forEach(track => track.stop());
                if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
                const seconds = Math.round((Date.now() - recordStartRef.current) / 1000);
                const blob = new Blob(chunksRef.current, { type: (mediaRecorder.mimeType || mimeType || 'audio/webm').split(';')[0] });
                if (blob.size === 0) {
                    alert(copy.microphoneError);
                    return;
                }
                setRecordedBlobs(prev => ({ ...prev, [questionIndex]: blob }));
                setRecordedDurations(prev => ({ ...prev, [questionIndex]: seconds }));
            };

            mediaRecorder.start(1000);
            setIsRecording(true);
            setRecordingTime(0);
            recordStartRef.current = Date.now();
            // Count from the real start time so the timer stays right even if the tab is busy.
            timerRef.current = setInterval(() => {
                setRecordingTime(Math.floor((Date.now() - recordStartRef.current) / 1000));
            }, 250);
        } catch (err) {
            console.error('Microphone error:', err);
            alert(copy.microphoneError);
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
            if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
        }
    };

    // After the student talks about their interests, the later questions are rewritten around
    // them in the background. Only questions the student hasn't reached yet are replaced.
    const currentIndexRef = useRef(0);
    useEffect(() => { currentIndexRef.current = currentIndex; }, [currentIndex]);
    const personalizeQuestions = () => {
        fetch('/api/speaking/personalize', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ sessionId }),
        })
            .then((res) => (res.ok ? res.json() : null))
            .then((data: { questions?: SpeakingQuestion[] | null } | null) => {
                const adapted = data?.questions;
                if (!adapted) return;
                // A follow-up is only replaced together with its main question, so the pair always matches.
                const reached = currentIndexRef.current;
                setQuestions((prev) => prev.map((q, i) => (i > reached && adapted[i] && !(adapted[i].followUpTo && i - 1 <= reached) ? adapted[i] : q)));
            })
            .catch(() => { /* keep the standard questions */ });
    };

    // Recordings upload in the BACKGROUND, so Next / Previous / Skip move on instantly.
    // Uploads for the same question run one after another (a re-recording replaces the earlier one),
    // a failed upload is retried once automatically, and Finish waits until everything is saved.
    const uploadChainRef = useRef<Record<number, Promise<boolean>>>({});
    const uploadedBlobRef = useRef<Record<number, Blob>>({});
    const [pendingUploads, setPendingUploads] = useState(0);
    const [uploadProblem, setUploadProblem] = useState(false);

    const uploadAnswer = (index: number): Promise<boolean> => {
        const blob = recordedBlobs[index];
        if (!blob || !sessionId) return uploadChainRef.current[index] ?? Promise.resolve(true);
        const questionText = answerQuestionText(questions[index]);
        const previous = uploadChainRef.current[index] ?? Promise.resolve(true);
        const send = async () => {
            const formData = new FormData();
            formData.append('sessionId', sessionId);
            formData.append('questionIndex', String(index));
            formData.append('questionText', questionText);
            formData.append('audio', blob, `q${index}.${blob.type.includes('mp4') ? 'mp4' : blob.type.includes('ogg') ? 'ogg' : 'webm'}`);
            const res = await fetch('/api/speaking/save-answer', { method: 'POST', body: formData });
            if (!res.ok) throw new Error(`Save failed with status ${res.status}`);
        };
        const job = previous.then(async () => {
            if (uploadedBlobRef.current[index] === blob) return true;
            setPendingUploads((n) => n + 1);
            try {
                try {
                    await send();
                } catch {
                    await new Promise((resolve) => setTimeout(resolve, 1500));
                    await send();
                }
                uploadedBlobRef.current[index] = blob;
                if (index === personalizationPlan(track).afterIndex) personalizeQuestions();
                return true;
            } catch (err) {
                console.error('Save error:', err);
                setUploadProblem(true);
                return false;
            } finally {
                setPendingUploads((n) => n - 1);
            }
        });
        uploadChainRef.current[index] = job;
        return job;
    };

    const handleNext = () => {
        uploadAnswer(currentIndex);
        if (currentIndex < questions.length - 1) setCurrentIndex(prev => prev + 1);
    };

    const handlePrevious = () => {
        uploadAnswer(currentIndex);
        setCurrentIndex(prev => Math.max(0, prev - 1));
    };

    const handleFinish = async () => {
        uploadAnswer(currentIndex);
        setEvaluating(true);
        // Wait for every background upload; try any failed ones once more.
        let results = await Promise.all(Object.values(uploadChainRef.current));
        if (results.some((ok) => !ok)) {
            results = await Promise.all(Object.keys(recordedBlobs).map((i) => uploadAnswer(Number(i))));
        }
        if (results.some((ok) => !ok)) {
            setEvaluating(false);
            alert(copy.saveError);
            return;
        }
        setUploadProblem(false);
        try {
            const res = await fetch('/api/speaking/evaluate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ sessionId, lang: feedbackLang }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || copy.evaluationError);
            setFeedbackResult(data);
        } catch (err) {
            // Show the real reason (e.g. no API credit) instead of a generic message.
            setFeedbackResult({ feedback: err instanceof Error && err.message ? err.message : copy.evaluationError, overallScore: 0 });
        } finally {
            setEvaluating(false);
        }
    };

    const handleSkip = async () => {
        if (currentIndex === questions.length - 1) {
            await handleFinish();
            return;
        }
        uploadAnswer(currentIndex);
        setCurrentIndex(prev => prev + 1);
    };

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    // One stable playback URL per recording (a new URL on every render resets the player).
    const currentBlob = recordedBlobs[currentIndex];
    const previewUrl = useMemo(() => (currentBlob ? URL.createObjectURL(currentBlob) : null), [currentBlob]);
    useEffect(() => () => { if (previewUrl) URL.revokeObjectURL(previewUrl); }, [previewUrl]);

    if (loading) return <SpeakingLoading feedbackLang={feedbackLang} setFeedbackLang={setFeedbackLang} />;

    if (evaluating) {
        return (
            <>
                <nav className="navbar">
                    <a href="/dashboard" className="navbar-brand">
                        <div className="navbar-logo">S</div>
                        <span className="navbar-title">SpeakLevel</span>
                    </a>
                </nav>
                <div className="page-wrapper">
                    <LanguagePicker feedbackLang={feedbackLang} setFeedbackLang={setFeedbackLang} />
                    <div className="loading-page">
                        <div className="loading-spinner lg" />
                        <p className="loading-text">{copy.evaluating}</p>
                        <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>{copy.evaluatingWait}</p>
                    </div>
                </div>
            </>
        );
    }

    if (feedbackResult) {
        return (
            <>
                <nav className="navbar">
                    <a href="/dashboard" className="navbar-brand">
                        <div className="navbar-logo">S</div>
                        <span className="navbar-title">SpeakLevel</span>
                    </a>
                </nav>
                <div className="page-wrapper">
                    <LanguagePicker feedbackLang={feedbackLang} setFeedbackLang={setFeedbackLang} />
                    <div className="test-container">
                        <div className="results-card" style={{ textAlign: 'center' }}>
                            <h2 style={{ marginBottom: '8px', color: 'var(--text-secondary)' }}>{copy.assessmentComplete}</h2>
                            <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '16px' }}>{studentName}</p>
                            {(feedbackResult.skippedCount ?? 0) >= PROVISIONAL_SKIP_COUNT && (
                                <div className="provisional-warning">
                                    Provisional result: {feedbackResult.skippedCount} of {feedbackResult.totalQuestions} questions were skipped. A teacher should check the recordings.
                                </div>
                            )}
                            {feedbackResult.speakingLevel && (
                                <div className="results-level">
                                    <div className="results-level-value">{feedbackResult.speakingLevel}</div>
                                    <div className="results-level-desc">{copy.levelEstimate}</div>
                                </div>
                            )}
                            {track === 'HIGH' && feedbackResult.speakingLevel && feedbackResult.recommendedUnit && (
                                <div className="results-book">
                                    <div className="results-book-name">{getBookForLevel(track, feedbackResult.speakingLevel)}</div>
                                    <div className="results-book-units">Unit {feedbackResult.recommendedUnit}</div>
                                </div>
                            )}
                            {feedbackResult.overallScore > 0 && <p className="speaking-overall-score">{copy.overallScore}: {feedbackResult.overallScore}/10</p>}
                        </div>
                        <div className="results-card">
                            <h3 className="card-title" style={{ marginBottom: '16px' }}>{copy.feedback}</h3>
                            {feedbackResult.skillScores && feedbackResult.overallScore > 0 && (
                                <div className="speaking-skill-grid">
                                    {Object.entries(feedbackResult.skillScores).map(([skill, score]) => (
                                        <div className="speaking-skill" key={skill}>
                                            <span>{copy[skill as 'grammar' | 'vocabulary' | 'coherence']}</span>
                                            <strong>{feedbackResult.skillLevels?.[skill as 'grammar' | 'vocabulary' | 'coherence']?.level ?? `${score}/10`}</strong>
                                            {feedbackResult.skillLevels?.[skill as 'grammar' | 'vocabulary' | 'coherence'] && <small style={{ color: 'var(--text-muted)' }}>{score}/10</small>}
                                        </div>
                                    ))}
                                </div>
                            )}
                            <div className="feedback-text">{feedbackResult.feedback}</div>
                        </div>
                        {feedbackResult.answerFeedbacks?.length ? (
                            <div className="results-card">
                                <h3 className="card-title" style={{ marginBottom: '16px' }}>{copy.answerCoaching}</h3>
                                {feedbackResult.answerFeedbacks.map((answer, index) => (
                                    <div className="answer-item" key={answer.answerId}>
                                        <div className="answer-question">Q{index + 1}: {answer.questionText}</div>
                                        {answer.hasAudio ? (
                                            <>
                                                <div className="answer-feedback-text">✓ {copy.audioSaved}</div>
                                                <RecordedAudio src={`/api/recordings/${answer.answerId}`} style={{ margin: '8px 0' }} />
                                            </>
                                        ) : null}
                                        {answer.transcription && <div className="answer-transcription"><strong>{copy.transcript}: </strong>{answer.transcription}</div>}
                                        {answer.score > 0 && <div className="answer-score">{answer.score}/10</div>}
                                        <div className="answer-feedback-text">{answer.feedback}</div>
                                    </div>
                                ))}
                            </div>
                        ) : null}
                        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '24px' }}>
                            <a href={`/students/${studentId}`} className="btn btn-primary btn-lg">{copy.fullResults}</a>
                            <a href="/dashboard" className="btn btn-secondary">{copy.dashboard}</a>
                        </div>
                    </div>
                </div>
            </>
        );
    }

    const currentQuestion = questions[currentIndex];
    const progress = ((currentIndex + 1) / questions.length) * 100;
    const hasRecording = !!recordedBlobs[currentIndex];

    return (
        <>
            <nav className="navbar">
                <a href="/dashboard" className="navbar-brand">
                    <div className="navbar-logo">S</div>
                    <span className="navbar-title">SpeakLevel</span>
                </a>
            </nav>

            <div className="page-wrapper">
                <LanguagePicker feedbackLang={feedbackLang} setFeedbackLang={setFeedbackLang} />
                <div className="speaking-container">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                        <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{studentName}</span>
                        <span className={`level-badge ${level.toLowerCase().replace('+', 'plus')}`}>
                            {track === 'PRIMARY' ? 'Primary Placement' : track === 'TEENS' ? 'Teens Placement' : level}
                        </span>
                    </div>

                    <div className="progress-bar-container">
                        <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
                    </div>

                    <div className="speaking-card">
                        <span className="question-number">{copy.question} {currentIndex + 1} {copy.of} {questions.length}</span>

                        {currentQuestion.followUpTo && (
                            <div style={{ marginTop: '12px', color: 'var(--text-muted)', fontSize: '14px' }}>
                                <strong style={{ color: 'var(--text-secondary)' }}>↳ {copy.followUp}</strong>
                                <div style={{ marginTop: '4px', fontStyle: 'italic' }}>&ldquo;{currentQuestion.followUpTo}&rdquo;</div>
                            </div>
                        )}
                        <p className="speaking-question-text">{currentQuestion.question}</p>

                        {currentQuestion.ideas && (
                            <div className="ideas-box">
                                {ideasOpenFor === currentIndex ? (
                                    <p className="ideas-text"><strong>💡 {copy.ideasLabel}:</strong> {currentQuestion.ideas}</p>
                                ) : (
                                    <button type="button" className="ideas-btn" onClick={() => setIdeasOpenFor(currentIndex)}>
                                        💡 {copy.needIdeas}
                                    </button>
                                )}
                            </div>
                        )}

                        <button
                            className={`tts-btn ${isSpeaking ? 'speaking' : ''}`}
                            onClick={() => speakQuestion(currentQuestion.question)}
                            disabled={isSpeaking}
                        >
                            🔊 {isSpeaking ? copy.speaking : copy.listenQuestion}
                        </button>

                        <div style={{ margin: '32px 0' }}>
                            <button
                                className={`record-btn ${isRecording ? 'recording' : ''}`}
                                onClick={isRecording ? stopRecording : startRecording}
                                aria-label={isRecording ? copy.tapStop : copy.tapStart}
                            />
                            <div className="record-label">
                                {isRecording ? `${copy.recording} ${copy.tapStop}` : hasRecording ? `✓ ${copy.recordedRetake}` : copy.tapStart}
                            </div>
                            {isRecording && <div className="record-timer">{formatTime(recordingTime)}</div>}
                        </div>

                        {hasRecording && !isRecording && (
                            <div style={{ marginBottom: '20px' }}>
                                <div className="record-label" style={{ marginBottom: '8px' }}>✓ {formatTime(recordedDurations[currentIndex] ?? 0)}</div>
                                {previewUrl && <RecordedAudio src={previewUrl} />}
                            </div>
                        )}

                        {(uploadProblem || pendingUploads > 0) && (
                            <div style={{ fontSize: '13px', marginBottom: '8px', color: uploadProblem ? 'var(--warning, #f6ad55)' : 'var(--text-muted)' }}>
                                {uploadProblem ? `⚠ ${copy.uploadRetry}` : `⏳ ${copy.savingInBackground}`}
                            </div>
                        )}
                        <div className="question-nav">
                            <button
                                className="btn btn-secondary"
                                onClick={handlePrevious}
                                disabled={currentIndex === 0 || isRecording}
                            >
                                ← {copy.previous}
                            </button>
                            <button
                                className="btn btn-secondary"
                                onClick={handleSkip}
                                disabled={isRecording || evaluating}
                            >
                                {copy.skip}
                            </button>

                            {currentIndex === questions.length - 1 ? (
                                <button
                                    className="btn btn-primary btn-lg"
                                    onClick={handleFinish}
                                    disabled={!hasRecording || isRecording}
                                >
                                    {copy.finishEvaluate}
                                </button>
                            ) : (
                                <button
                                    className="btn btn-primary"
                                    onClick={handleNext}
                                    disabled={!hasRecording || isRecording}
                                >
                                    {copy.next} →
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
