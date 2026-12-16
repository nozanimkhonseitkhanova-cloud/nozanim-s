// Speaking evaluation: transcribes a session's recordings, scores each answer and
// estimates the overall and per-skill levels. Used by /api/speaking/evaluate.
import type OpenAI from 'openai';
import { prisma } from '@/lib/prisma';
import { levelDetails, schoolTestGrammar } from '@/lib/test-questions';
import { answerScoreBands, clampUnit, describeLevelRubric, getBookForLevel, getLevelsForTrack, getRecommendedUnit, SPEAKOUT_UNITS_PER_BOOK, type StudentTrack } from '@/lib/course-levels';
import { AiEvaluationError, explainAiError, getAiConfig } from '@/lib/ai';
import { mapWithLimit, transcribeRecording } from '@/lib/transcribe';
import { PROVISIONAL_SKIP_COUNT } from '@/lib/speaking-questions';

type SkillScores = { grammar: number; vocabulary: number; coherence: number };
type SkillLevel = { level: string; evidence: string };
export type SkillLevels = { grammar?: SkillLevel; vocabulary?: SkillLevel; coherence?: SkillLevel };
type AnswerFeedback = {
    answerId: string;
    /** Position of the question in the session (0-based), so skipped questions don't shift the numbering. */
    questionIndex?: number;
    questionText: string;
    hasAudio?: boolean;
    transcription: string;
    score: number;
    feedback: string;
};

function safeScore(value: unknown, fallback = 5): number {
    const score = Number(value);
    return Number.isFinite(score) ? Math.min(10, Math.max(1, Math.round(score))) : fallback;
}

function averageSkillScores(answerFeedbacks: AnswerFeedback[]): SkillScores {
    const totals = { grammar: 0, vocabulary: 0, coherence: 0 };
    let count = 0;

    for (const answer of answerFeedbacks) {
        const ratings = answer as AnswerFeedback & { skillScores?: SkillScores };
        if (!ratings.skillScores) continue;
        totals.grammar += ratings.skillScores.grammar;
        totals.vocabulary += ratings.skillScores.vocabulary;
        totals.coherence += ratings.skillScores.coherence;
        count++;
    }

    return count
        ? {
            grammar: Math.round(totals.grammar / count),
            vocabulary: Math.round(totals.vocabulary / count),
            coherence: Math.round(totals.coherence / count),
        }
        : { grammar: 0, vocabulary: 0, coherence: 0 };
}

const feedbackTemplates: Record<string, Record<string, string>> = {
    en: {
        header: 'Speaking Assessment Results',
        level: 'Detected Level',
        book: 'Recommended Book',
        unit: 'Recommended starting unit',
        grammar: 'Grammar',
        vocabulary: 'Vocabulary',
        coherence: 'Coherence',
        speakingLevelEstimate: 'Speaking level estimate',
        strengths: 'Strengths',
        practiceNext: 'Practice next',
        trySaying: 'Try saying',
        unavailable: 'Evaluation unavailable',
        noKeyAnswer: '[AI evaluation unavailable - no API key configured]',
        noAnswers: 'No answers were recorded, so a speaking assessment could not be completed.',
        allUnits: 'Units 1-8',
        fluency: 'Fluency',
        pronunciation: 'Pronunciation',
        overall: 'Overall Assessment',
        recommendation: 'Recommendation',
        provisional: 'PROVISIONAL RESULT: the student skipped {skipped} of {total} questions. A teacher should check the recordings.',
    },
    ru: {
        header: 'Результаты оценки разговорной речи',
        level: 'Определённый уровень',
        book: 'Рекомендуемая книга',
        unit: 'Рекомендуемый начальный раздел',
        grammar: 'Грамматика',
        vocabulary: 'Словарный запас',
        coherence: 'Связность речи',
        speakingLevelEstimate: 'Предполагаемый уровень говорения',
        strengths: 'Сильные стороны',
        practiceNext: 'Что практиковать дальше',
        trySaying: 'Лучше сказать',
        unavailable: 'Оценка недоступна',
        noKeyAnswer: '[ИИ-оценка недоступна: не настроен ключ API]',
        noAnswers: 'Ответы не были записаны, поэтому оценить речь не удалось.',
        allUnits: 'Уроки 1-8',
        fluency: 'Беглость речи',
        pronunciation: 'Произношение',
        overall: 'Общая оценка',
        recommendation: 'Рекомендация',
        provisional: 'ПРЕДВАРИТЕЛЬНЫЙ РЕЗУЛЬТАТ: студент пропустил {skipped} из {total} вопросов. Учителю следует прослушать записи.',
    },
    kz: {
        header: 'Ауызша сөйлеу бағалау нәтижелері',
        level: 'Анықталған деңгей',
        book: 'Ұсынылатын кітап',
        unit: 'Ұсынылатын бастапқы бөлім',
        grammar: 'Грамматика',
        vocabulary: 'Сөздік қор',
        coherence: 'Ойдың байланыстылығы',
        speakingLevelEstimate: 'Сөйлеу деңгейінің болжамы',
        strengths: 'Күшті тұстары',
        practiceNext: 'Келесі жаттығулар',
        trySaying: 'Былай айтып көріңіз',
        unavailable: 'Бағалау қолжетімсіз',
        noKeyAnswer: '[ЖИ бағалауы қолжетімсіз: API кілті бапталмаған]',
        noAnswers: 'Жауаптар жазылмағандықтан, сөйлеуді бағалау мүмкін болмады.',
        allUnits: '1-8-бөлімдер',
        fluency: 'Сөйлеу еркіндігі',
        pronunciation: 'Айтылым',
        overall: 'Жалпы баға',
        recommendation: 'Ұсыныс',
        provisional: 'АЛДЫН АЛА НӘТИЖЕ: студент {total} сұрақтың {skipped} сұрағын өткізіп жіберді. Мұғалім жазбаларды тексеруі керек.',
    },
};

// The transcripts come from automatic speech recognition, not from the student's writing.
const TRANSCRIPT_NOTE = 'The answers are automatic speech-recognition transcripts of SPOKEN English: punctuation and capitals may be missing, small words (is, the, a, I) may be dropped, and some words may be misheard, especially in long answers and names. Do not count these as the student\u2019s mistakes: only count an error when it is clearly what the student said, and never quote a garbled fragment as a mistake. Judge it as speech, not writing: hesitation is normal and acceptable \u2014 pauses, fillers (um, uh, like, well), repetitions, restarts and thinking aloud never lower any score or level; a self-correction is a sign of control, not an error. Occasional slips (articles, a missing -s) are normal in speech even at B2 and C1; only systematic mistakes in basic structures lower a level.';

// Placement is about how far up the student can go, not about the easiest question they were given.
const CEILING_RULE = 'Place the student by the highest level they show consistently in their BEST answers (their ceiling), not by the easiest question. A structure the student had no reason to use is NOT evidence that they cannot use it: when a question only invites simple language (for example a daily routine), judge the level from what they did produce \u2014 how long and fluently they keep talking, sentence complexity (because / which / when clauses, modals), the range and precision of their vocabulary (idiomatic phrases, collocations, feelings), and how naturally they link ideas. If the student is between two levels, choose the higher one only when their best answers clearly show it (then start at an early unit); systematic mistakes in basic forms (for example \"I will be go\", \"we not climbing\") keep a student below B1.';

// Short spoken examples so the AI calibrates levels on speech (with its normal hesitations), not on written English.
const HIGH_LEVEL_EXAMPLES = `Example answers (spoken, with normal hesitations) and the level they show:
- A2: "Every day I go to school. After school I, um, play football with my friends. I like it because it is fun."
- A2+: "Last weekend I visited my grandmother. We cooked plov and we watched TV. Next weekend I am going to go to the cinema, I think."
- B1: "Last summer I went to Burabay with my family. We climbed a mountain and it was really beautiful, but I was so tired, so on Sunday I just stayed at home and relaxed."
- B1+: "I've been learning English for about three years now. At first it was quite hard, but since I started watching series without subtitles, I've improved a lot, especially my listening."
- B2: "Well, my days are pretty hectic, to be honest. I have to be at work by nine, and by the time I get home I'm completely worn out, so I sometimes feel guilty that I don't spend enough time with my kids, which I really want to change."
- C1: "It was one of those decisions I kept putting off for ages. Looking back, I'd probably have regretted it if I hadn't gone, because it pretty much shaped the way I see my career now."
Small slips (a missing article, "it's same", "I wanna") do not move an answer down a level.`;

// The lowest level that a student's typical (median) answer score still clearly shows.
// Deliberately one step more cautious than HIGH_SCORE_GUIDE, so it only lifts clearly strong students.
function floorLevelFromScores(scores: number[]): string {
    const sorted = [...scores].sort((a, b) => a - b);
    const median = sorted[Math.floor((sorted.length - 1) / 2)];
    const levels = ['A1', 'A1', 'A1', 'A1', 'A1', 'A2', 'A2+', 'B1', 'B1+', 'B2', 'C1'];
    return levels[Math.min(10, Math.max(0, Math.floor(median)))];
}

// Per-answer score guide for Teens and High, so the 1-10 scores match the levels.
const HIGH_SCORE_GUIDE = 'As a guide, a typical answer at each level scores about: A1 3, A2 4-5, A2+ 5-6, B1 6, B1+ 7, B2 8, C1 9, C2 10.';

type ChatParams = Parameters<OpenAI['chat']['completions']['create']>[0];

// JSON request with one retry: the AI service occasionally rejects its own malformed JSON.
async function createJsonCompletion(client: OpenAI, params: Omit<ChatParams, 'response_format' | 'stream'>) {
    const request = { ...params, response_format: { type: 'json_object' as const }, stream: false as const };
    try {
        return await client.chat.completions.create(request);
    } catch (error) {
        if ((error as { status?: number })?.status !== 400) throw error;
        return await client.chat.completions.create(request);
    }
}

export async function transcribeAndEvaluateWithAI(
    sessionId: string,
    level: string,
    lang: string,
    track: StudentTrack,
    skipped: { skippedQuestions: string[]; totalQuestions: number },
    options: { retranscribe?: boolean } = {},
): Promise<{ feedback: string; overallScore: number; speakingLevel: string; recommendedUnit: number | null; skillScores: SkillScores; skillLevels?: SkillLevels; answerFeedbacks: AnswerFeedback[] }> {
    const answers = await prisma.speakingAnswer.findMany({
        where: { sessionId },
        orderBy: { questionIndex: 'asc' },
    });
    const t = feedbackTemplates[lang] || feedbackTemplates.en;

    if (answers.length === 0) {
        return {
            feedback: t.noAnswers,
            overallScore: 0,
            speakingLevel: '',
            recommendedUnit: null,
            skillScores: { grammar: 0, vocabulary: 0, coherence: 0 },
            answerFeedbacks: [],
        };
    }

    const ai = getAiConfig();
    if (!ai) {
        return generateFallbackFeedback(sessionId, level, lang, track);
    }
    const openai = ai.client;
    // Any failed AI request stops the evaluation: a level must never be guessed from missing results.
    const fail = (error: unknown): never => {
        console.error(`${ai.provider} evaluation error:`, error);
        throw new AiEvaluationError(error instanceof AiEvaluationError ? error.message : explainAiError(ai.provider, error));
    };
    // High students who skipped the written test have no test level to compare against.
    const hasTestLevel = track === 'HIGH' && getLevelsForTrack(track).includes(level);
    const answerFeedbacks: (AnswerFeedback & { skillScores?: SkillScores })[] = [];
    let totalScore = 0;

    // Most answers were already transcribed in the background when they were saved;
    // only the missing ones are transcribed now (a few at a time).
    const transcriptions = await mapWithLimit(answers, 3, async (answer) => {
        if (!options.retranscribe && answer.transcription?.trim()) return answer.transcription.trim();
        if (!answer.audioPath) return '';
        try {
            return await transcribeRecording(ai, answer.audioPath);
        } catch (e) {
            return fail(e);
        }
    });

    const langInstructions: Record<string, string> = {
        en: 'Write the feedback in English.',
        ru: 'Пишите отзыв на русском языке.',
        kz: 'Кері байланысты қазақ тілінде жазыңыз.',
    };

    // All answers are scored in ONE request (instead of one request per answer):
    // much faster, and it stays within the AI service's per-minute limits.
    try {
        // One automatic retry if the AI returns the wrong number of answers.
        const scoreAll = () => createJsonCompletion(openai, {
            model: ai.chatModel,
            messages: [
                {
                    role: 'system',
                    content: `You are an English speaking coach. Score each of the student's answers below. Assess only what can be judged from the transcript; do not infer pronunciation or speaking speed.
The student's assessment track is ${track}. ${hasTestLevel ? `Their written test level is ${level}.` : track === 'HIGH' ? 'The student did not take the written test; judge each response on its own merits.' : track === 'PRIMARY'
    ? 'This is an oral placement assessment for a primary-school child; use age-appropriate expectations. The questions are short and go from very easy (What is your name?) to harder (past, plans, present perfect, if… would). Score each answer against what THAT question asks: a complete, correct answer to an easy question (for example "My name is Ali.") earns a high score; do not lower it for being short or simple. Extra correct detail is a bonus.'
    : `This is an oral placement assessment for a teenager; use age-appropriate expectations and do not assume a written test level. Score 1-10 against the Teens 1-4 range, where 10 means the answer fits the highest level: ${getLevelsForTrack(track).at(-1)}.`}

If a question is a follow-up with a [Target tense], that tense is only an OPPORTUNITY, not a requirement. Never lower a score because the target tense was not used. A different structure that is correct and natural gets full credit; a more advanced one (for example a conditional or present perfect instead of the past simple) counts in the student's favour. Only mistakes in what the student actually said lower the grammar score. Reward well-supported reasons in coherence. Do not penalise a short answer more than the speech actually shows. If an answer is empty or too short to assess, give low scores and say there is not enough speech.
${track === 'PRIMARY' ? '' : 'Score the ability the student shows, not only what the question needed: a long, fluent, natural answer with a good range of vocabulary earns a high score even if the question was easy.\n'}${track === 'HIGH' ? `${HIGH_SCORE_GUIDE}\n${HIGH_LEVEL_EXAMPLES}\n` : ''}${TRANSCRIPT_NOTE}

Rate grammar, vocabulary and coherence from 1-10 using these bands:
${answerScoreBands.join('\n')}
For each answer give one short, specific, kind comment per skill (max 20 words each) and one short correction taken from the student's own words when there is a clear mistake (do not invent errors, and do not "correct" words the speech recognition dropped). ${langInstructions[lang] || langInstructions.en}

Answers:
${answers.map((answer, i) => `[${i + 1}] Question: ${answer.questionText}\nAnswer: "${transcriptions[i] || '(no speech)'}"`).join('\n\n')}

Return JSON only: {"answers": [{"n": 1, "score": <1-10>, "grammarScore": <1-10>, "vocabularyScore": <1-10>, "coherenceScore": <1-10>, "grammarFeedback": "...", "vocabularyFeedback": "...", "coherenceFeedback": "...", "correction": "... or empty string"}, ...]} with exactly ${answers.length} items, in the same order.`,
                },
            ],
        });
        const readResults = (response: Awaited<ReturnType<typeof scoreAll>>): Record<string, unknown>[] => {
            const parsed = JSON.parse(response.choices[0].message.content || '{}');
            return Array.isArray(parsed.answers) ? parsed.answers : [];
        };
        let results = readResults(await scoreAll());
        if (results.length !== answers.length) results = readResults(await scoreAll());
        if (results.length !== answers.length) throw new AiEvaluationError('The AI returned an incomplete evaluation. Please evaluate again.');
        answers.forEach((answer, i) => {
            const evalResult = results.find((r) => Number(r?.n) === i + 1) ?? results[i];
            const skillScores = {
                grammar: safeScore(evalResult.grammarScore),
                vocabulary: safeScore(evalResult.vocabularyScore),
                coherence: safeScore(evalResult.coherenceScore),
            };
            const feedback = [
                `${t.grammar} (${skillScores.grammar}/10): ${evalResult.grammarFeedback || t.unavailable}`,
                `${t.vocabulary} (${skillScores.vocabulary}/10): ${evalResult.vocabularyFeedback || t.unavailable}`,
                `${t.coherence} (${skillScores.coherence}/10): ${evalResult.coherenceFeedback || t.unavailable}`,
                evalResult.correction ? `${t.trySaying}: ${evalResult.correction}` : '',
            ].filter(Boolean).join('\n');
            const score = safeScore(evalResult.score);
            answerFeedbacks.push({
                answerId: answer.id,
                questionIndex: answer.questionIndex,
                questionText: answer.questionText,
                transcription: transcriptions[i],
                score,
                feedback,
                skillScores,
            });
            totalScore += score;
        });
    } catch (e) {
        fail(e);
    }

    const overallScore = Math.round(totalScore / Math.max(answers.length, 1));
    const skillScores = averageSkillScores(answerFeedbacks);
    const allowedLevels = getLevelsForTrack(track);
    const baselineIndex = allowedLevels.indexOf(level);
    let confirmedLevel = track === 'HIGH' && baselineIndex >= 0 ? level : allowedLevels[0];
    if (track === 'HIGH' && !hasTestLevel) {
        // No written test: map the average speaking score (1-10) across the full level range.
        confirmedLevel = allowedLevels[Math.round(((Math.max(overallScore, 1) - 1) / 9) * (allowedLevels.length - 1))];
    } else if (track === 'HIGH') {
        if (overallScore <= 3 && baselineIndex > 0) confirmedLevel = allowedLevels[baselineIndex - 1];
        if (overallScore >= 8 && baselineIndex < allowedLevels.length - 1) confirmedLevel = allowedLevels[baselineIndex + 1];
    }

    const langPrompt: Record<string, string> = {
        en: 'Write the assessment in English.',
        ru: 'Напишите оценку на русском языке.',
        kz: 'Бағалауды қазақ тілінде жазыңыз.',
    };

    const speakoutScale = track === 'HIGH'
        ? `Speakout 3rd Edition placement scale (level = book):\n${allowedLevels.map((l) => `- ${l}: ${getBookForLevel(track, l)}`).join('\n')}
Each book has ${SPEAKOUT_UNITS_PER_BOOK} units that get progressively harder. After choosing the book, choose the unit the student should START from:
- Unit 1: the student only just reaches this book's level, or has clear gaps in its basics.
- Units 2-3: comfortable with the basics of this level, but limited range and accuracy.
- Units 4-5: solid at this level; handles most questions at this level with reasonable control.
- Units 6-7: strong at this level and close to the next book; frequent use of more complex language.
If the student would comfortably handle all of a book, choose the NEXT book at a low unit instead of unit 8. Base this only on what the student actually said: range, accuracy, fluency of ideas, and how well they handled the harder questions. Do not quote or invent textbook content.`
        : '';

    let speakingLevel = confirmedLevel;
    let aiUnit: number | null = null;
    let unitReason = '';
    let summary = '';
    let strengths: string[] = [];
    let nextSteps: string[] = [];
    const skillLevels: SkillLevels = {};
    try {
        const summaryResponse = await createJsonCompletion(openai, {
            model: ai.chatModel,
            // The level decision is the one step worth extra thinking time.
            ...(ai.provider === 'Groq' ? { reasoning_effort: (process.env.SUMMARY_EFFORT as 'low' | 'medium' | 'high') || 'medium' } : {}),
            messages: [
                {
                    role: 'system',
                    content: `You are a careful English speaking assessor. Estimate the student's level using only the supplied transcripts. The student's track is ${track}. Choose exactly one level from ${allowedLevels.join(', ')}. For Primary placement, align the result to the appropriate Academy Stars level; do not reproduce or claim to quote textbook content. For High placement, align it to the supplied Speakout 3rd Edition level. Do not overstate certainty: if there is too little intelligible speech, choose the lowest allowed level and explain that the estimate is provisional. Give concise, practical coaching.
${langPrompt[lang] || langPrompt.en}

${hasTestLevel ? `Written test level: ${level}. The speaking result decides the final level; it may be higher or lower than the test.` : track === 'HIGH' ? 'The student skipped the written test. This is speaking-only placement: the questions go from A1 up to B2/C1, so judge how far up the student can speak well, and do not default to a low level. Excellent, effortless answers to the hardest question can justify C1 or C2.' : 'This is speaking-only placement; there is no written test level.'} Decide the level from the transcripts themselves, not from per-answer scores: those scores also reflect how easy each question was.
${TRANSCRIPT_NOTE}
${skipped.skippedQuestions.length ? `The student SKIPPED ${skipped.skippedQuestions.length} of ${skipped.totalQuestions} questions (no answer recorded): ${skipped.skippedQuestions.map((q) => `"${q}"`).join('; ')}. A skipped question is not a wrong answer, so do not lower the level for it; but it gives no evidence, so do not assume abilities the student did not show. ${skipped.skippedQuestions.length >= PROVISIONAL_SKIP_COUNT ? 'Because several questions were skipped, say in the summary that the estimate is provisional and should be checked by a teacher.' : ''}` : 'The student answered every question.'}
${track === 'PRIMARY'
        ? 'The Primary questions are short and separate, in order of difficulty: Q1-Q3 are Academy Stars 1 (name, age, where from); Q4 is Academy Stars 2 (hobbies, like + -ing); Q5 is Academy Stars 2-3 (daily routine in the present simple, or describing with there is / and / but); Q6 is Academy Stars 4 (past simple); Q7 is Academy Stars 4-5 (going to / will / want to); Q8 is Academy Stars 6 (present perfect with ever, or if… would with a reason). Q6-Q8 may have been reworded around the child’s own interest to keep the chat natural; they keep these grammar targets. High per-answer scores on the easy questions do NOT by themselves mean a high level: the level is set by how far up the questions the child still answers in correct, connected sentences. Use the tenses the child managed, the length of their answers and how well they gave reasons as key evidence against the level descriptors below.'
        : `Each main question is followed by a follow-up asking "Why? / Why not?" and pushing the student into a target tense (past, future, present perfect, conditionals). After the first question, the questions may have been reworded around the student’s own interests to keep the conversation natural; each keeps its level and grammar target. ${track === 'HIGH'
        ? 'Typical spoken evidence: A2 \u2014 short connected sentences, basic tenses, simple everyday words, frequent mistakes. B1 \u2014 talks at length on familiar topics, links ideas and gives reasons, mistakes do not block meaning. B1+/B2 \u2014 long, fluent, natural turns, complex sentences, idiomatic vocabulary (for example "we get along", "he comes across as", "go up the career ladder", "I feel exhausted by the end of the day"), describes feelings and attitudes; mistakes are occasional. C1 \u2014 effortless, precise and nuanced, rare mistakes. A long, fluent, natural answer full of idiomatic language is at least B1+ even if the question only invited the present simple.'
        : 'Use the tenses the student managed, the length of their answers and how well they gave reasons as key evidence against the level descriptors below.'}`} In the summary, name the structures the student used well and any they got wrong.
${track === 'HIGH' ? 'Speakout' : track === 'PRIMARY' ? 'Primary (Academy Stars)' : 'Teens (Project)'} speaking level descriptors. ${CEILING_RULE} A descriptor lists what is typical at that level; a student does not need to show every item in it. A correct structure that is more advanced than the question invited is evidence for a HIGHER level, never a lower one:\n${describeLevelRubric(track)}
${track === 'HIGH' ? `${speakoutScale}\n\n${HIGH_LEVEL_EXAMPLES}` : ''}
Transcripts and questions:
${answerFeedbacks.map((answer, i) => `Q${(answer.questionIndex ?? i) + 1}: ${answer.questionText}\nAnswer: ${answer.transcription}`).join('\n\n')}

${track === 'HIGH' ? `Grammar the school's placement test checks at each level (use it to judge the grammar level; a student who uses a level's structures correctly and naturally shows that level; above B2, judge by the Speakout descriptors):\n${Object.entries(schoolTestGrammar).map(([lvl, g]) => `- ${lvl}: ${g}`).join('\n')}\n\n` : ''}Also give a SEPARATE level for each skill, chosen from ${allowedLevels.join(', ')} (they may differ from each other and from the overall level; for example a student can have B1 vocabulary but A2 grammar):
- grammar: range and accuracy of the structures the student actually used (tenses, questions, conditionals, word order, articles, prepositions).
- vocabulary: range and precision of words and phrases (topic words, collocations, phrasal verbs, how often they repeat basic words or are missing words).
- coherence: how fluently and clearly they organise and link ideas and give reasons (linking words, developed answers, hesitations and restarts in the transcript).
For each skill give "evidence": 1-2 sentences that QUOTE the student's own words, showing what they did well and one typical mistake with its correction, e.g. Used the past simple correctly ("we went to Burabay") but mixed tenses ("we not climbing" → "we didn't climb").

This feedback must be about THIS student only. Every strength and every next step must refer to something they actually said (quote their words), not generic advice that could fit any student. Each strength must include a short quote of what the student said well, in quotation marks. Next steps: 3-4 concrete actions, each starting from a mistake or gap you saw in their answers, written as: the student's words in quotation marks → the correct form, then what to practise.

Work out the level BEFORE writing the feedback: first fill "levelEvidence" \u2014 for each level from the lowest upwards, quote what the student said that shows it, using single quotes 'like this' inside the text (or write "none") \u2014 then set "speakingLevel" to the highest level with clear evidence, using the ceiling rule above. Mistakes are listed in the feedback; they only pull the level down when they are systematic in basic structures.

Return JSON only: {"levelEvidence": {${allowedLevels.map((l) => `"${l}": "..."`).join(', ')}}, "speakingLevel":"one allowed level",${track === 'HIGH' ? ` "recommendedUnit": <1-${SPEAKOUT_UNITS_PER_BOOK}>, "unitReason":"one sentence on why this unit",` : ''} "skillLevels": {"grammar": {"level":"...","evidence":"..."}, "vocabulary": {"level":"...","evidence":"..."}, "coherence": {"level":"...","evidence":"..."}}, "summary":"2-3 sentences explaining the level with evidence from their answers", "strengths":["..."], "nextSteps":["..."]}.`,
                },
            ],
        });
        const result = JSON.parse(summaryResponse.choices[0].message.content || '{}');
        if (allowedLevels.includes(result.speakingLevel)) {
            speakingLevel = result.speakingLevel;
            if (track === 'HIGH') aiUnit = clampUnit(result.recommendedUnit);
            if (typeof result.unitReason === 'string') unitReason = result.unitReason;
        }
        summary = typeof result.summary === 'string' ? result.summary : '';
        strengths = Array.isArray(result.strengths) ? result.strengths.filter((item: unknown) => typeof item === 'string') : [];
        nextSteps = Array.isArray(result.nextSteps) ? result.nextSteps.filter((item: unknown) => typeof item === 'string') : [];
        for (const skill of ['grammar', 'vocabulary', 'coherence'] as const) {
            const item = result.skillLevels?.[skill];
            if (item && allowedLevels.includes(item.level)) {
                skillLevels[skill] = { level: item.level, evidence: typeof item.evidence === 'string' ? item.evidence.trim() : '' };
            }
        }
    } catch (e) {
        fail(e);
    }

    // Safety net against underestimating: for High, the level is never below what the
    // student's typical answer score clearly shows (they would then start at the beginning of that book).
    if (track === 'HIGH' && answerFeedbacks.length) {
        const floorLevel = floorLevelFromScores(answerFeedbacks.map((answer) => answer.score));
        if (allowedLevels.indexOf(floorLevel) > allowedLevels.indexOf(speakingLevel)) {
            speakingLevel = floorLevel;
            aiUnit = 1;
            unitReason = '';
            for (const skill of ['grammar', 'vocabulary', 'coherence'] as const) {
                const current = skillLevels[skill];
                if (current && allowedLevels.indexOf(current.level) < allowedLevels.indexOf(floorLevel) - 1) {
                    current.level = allowedLevels[allowedLevels.indexOf(floorLevel) - 1];
                }
            }
        }
    }

    const speakingLevelInfo = levelDetails[speakingLevel] || levelDetails.A1;
    const levelDescription = track === 'HIGH' ? speakingLevelInfo.description : `${track === 'PRIMARY' ? 'Primary' : 'Teens'} speaking placement`;
    const book = getBookForLevel(track, speakingLevel);
    const recommendedUnit = aiUnit ?? getRecommendedUnit(overallScore);
    const provisionalNote = skipped.skippedQuestions.length >= PROVISIONAL_SKIP_COUNT
        ? `${t.provisional.replace('{skipped}', String(skipped.skippedQuestions.length)).replace('{total}', String(skipped.totalQuestions))}\n\n`
        : '';
    const feedback = `${t.header}\n\n${provisionalNote}${t.speakingLevelEstimate}: ${speakingLevel} (${levelDescription})\n${t.book}: ${book}\n${t.unit}: Unit ${recommendedUnit}${unitReason ? ` — ${unitReason}` : ''}\n\n${(['grammar', 'vocabulary', 'coherence'] as const).map((skill) => `${t[skill]}: ${skillLevels[skill] ? `${skillLevels[skill]!.level} (${skillScores[skill]}/10)${skillLevels[skill]!.evidence ? ` — ${skillLevels[skill]!.evidence}` : ''}` : `${skillScores[skill]}/10`}`).join('\n')}\n\n${summary}${strengths.length ? `\n\n${t.strengths}:\n- ${strengths.join('\n- ')}` : ''}${nextSteps.length ? `\n\n${t.practiceNext}:\n- ${nextSteps.join('\n- ')}` : ''}`;

    return {
        feedback,
        overallScore,
        speakingLevel,
        recommendedUnit,
        skillScores,
        skillLevels,
        answerFeedbacks: answerFeedbacks.map((answer) => ({
            answerId: answer.answerId,
            questionText: answer.questionText,
            hasAudio: !!answers.find((a) => a.id === answer.answerId)?.audioPath,
            transcription: answer.transcription,
            score: answer.score,
            feedback: answer.feedback,
        })),
    };
}

async function generateFallbackFeedback(sessionId: string, level: string, lang: string, track: StudentTrack) {
    const answers = await prisma.speakingAnswer.findMany({
        where: { sessionId },
        orderBy: { questionIndex: 'asc' },
    });

    const t = feedbackTemplates[lang] || feedbackTemplates.en;
    const hasAssessedLevel = getLevelsForTrack(track).includes(level);
    const book = hasAssessedLevel ? getBookForLevel(track, level) : '';

    const answerFeedbacks: AnswerFeedback[] = answers.map((a) => ({
        answerId: a.id,
        questionText: a.questionText,
        hasAudio: !!a.audioPath,
        transcription: t.noKeyAnswer,
        score: 0,
        feedback: lang === 'ru'
            ? 'Для автоматической оценки необходим ключ OpenAI API'
            : lang === 'kz'
                ? 'Автоматты бағалау үшін OpenAI API кілті қажет'
                : 'OpenAI API key required for automatic evaluation',
    }));

    const noKeyMsg = lang === 'ru'
        ? 'Аудиозаписи сохранены. Для получения AI-оценки, пожалуйста, добавьте ключ OpenAI API в файл .env'
        : lang === 'kz'
            ? 'Аудио жазбалар сақталды. AI бағалау алу үшін .env файлына OpenAI API кілтін қосыңыз'
            : 'Audio recordings saved. For AI evaluation, please add your OpenAI API key to the .env file';

    const feedback = `${t.header}\n\n${hasAssessedLevel ? `${t.level}: ${level}\n${t.book}: ${book}\n${track === 'HIGH' ? `${t.unit}: ${t.allUnits}\n` : ''}` : ''}${noKeyMsg}`;

    return {
        feedback,
        overallScore: 0,
        speakingLevel: '',
        recommendedUnit: null,
        skillScores: { grammar: 0, vocabulary: 0, coherence: 0 },
        answerFeedbacks,
    };
}
