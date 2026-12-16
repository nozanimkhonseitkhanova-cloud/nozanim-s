export interface TestQuestion {
    id: number;
    level: string;
    question: string;
    options: string[];
    correctAnswer: number;
}

// The school's own placement test: 55 multiple-choice grammar and vocabulary questions in
// order of difficulty, grouped into levels A1-B2 (the test does not go above B2; the speaking
// test can still place a student at C1-C2). Exactly ONE option is correct in each question.
// Corrections to the paper version: Q11 option "to read" → "reads" and Q17 "anything" →
// "anyone" (both were also correct), plus typo fixes. Ids start at 101 so answers saved
// for the previous test can't be mixed up with these.
export const testQuestions: TestQuestion[] = [
    // ===== A1 (Starter) =====
    { id: 101, level: 'A1', question: "I come _____ Italy.", options: ["to", "from", "at", "in"], correctAnswer: 1 },
    { id: 102, level: 'A1', question: "Which one is grammatically right?", options: ["I am cold", "I has cold", "I have cold"], correctAnswer: 0 },
    { id: 103, level: 'A1', question: "Ann, how are you?", options: ["I'm a nurse.", "I'm fine, thanks. And you?", "I am working.", "Good"], correctAnswer: 1 },
    { id: 104, level: 'A1', question: "Whose key is that?", options: ["It's of Cate.", "It's Cate's.", "It's Cate.", "It's to Cate."], correctAnswer: 1 },
    { id: 105, level: 'A1', question: "His office is on the first _____.", options: ["level", "ground", "stage", "floor"], correctAnswer: 3 },
    { id: 106, level: 'A1', question: "I speak Hebrew and French but Ann _____.", options: ["don't", "doesn't", "speaks", "doesn't speaks"], correctAnswer: 1 },
    { id: 107, level: 'A1', question: "I can't find my glasses. Can you look for _____, please?", options: ["they", "them", "it", "their"], correctAnswer: 1 },
    { id: 108, level: 'A1', question: "_____ there any cars on the street?", options: ["Are", "Is", "Am", "Isn't"], correctAnswer: 0 },
    { id: 109, level: 'A1', question: "(On the phone) Hello. Juliet _____.", options: ["speak", "speaking", "talking", "talk"], correctAnswer: 1 },
    { id: 110, level: 'A1', question: "_____ do you go to the gym? – Twice a week.", options: ["How often", "Where", "How", "Why"], correctAnswer: 0 },
    { id: 111, level: 'A1', question: "I like _____ in my spare time.", options: ["reading", "read", "reads", "to reading"], correctAnswer: 0 },

    // ===== A2 (Elementary) =====
    { id: 112, level: 'A2', question: "Chopin _____ music when he was three.", options: ["can read", "could read", "can to read", "can't read"], correctAnswer: 1 },
    { id: 113, level: 'A2', question: "I _____ born in 1992.", options: ["was", "am", "were", "is"], correctAnswer: 0 },
    { id: 114, level: 'A2', question: "Where _____ Ann and Mary at 6 pm yesterday?", options: ["are", "were", "was", "have been"], correctAnswer: 1 },
    { id: 115, level: 'A2', question: "I went to the bookshop _____ 'Harry Potter'.", options: ["for buying", "to buy", "to buying", "for to buy"], correctAnswer: 1 },
    { id: 116, level: 'A2', question: "He is interested _____ learning Romanian.", options: ["in", "on", "to", "for"], correctAnswer: 0 },
    { id: 117, level: 'A2', question: "Would you like _____ to drink, sir?", options: ["anyone", "anywhere", "nothing", "something"], correctAnswer: 3 },
    { id: 118, level: 'A2', question: "The doctor gave me a _____ for some medicine last week.", options: ["note", "recipe", "prescription", "receipt"], correctAnswer: 2 },
    { id: 119, level: 'A2', question: "What _____ next weekend?", options: ["do you do", "are you doing", "will you do", "did you do"], correctAnswer: 1 },
    { id: 120, level: 'A2', question: "'Why are you so hungry?' 'Oh, I _____ breakfast this morning.'", options: ["didn't have", "don't have", "hadn't", "haven't"], correctAnswer: 0 },
    { id: 121, level: 'A2', question: "Look! The bus _____.", options: ["are coming", "is coming", "comes", "come"], correctAnswer: 1 },

    // ===== A2+ (Pre-Intermediate) =====
    { id: 122, level: 'A2+', question: "'I have never been to Africa.' '_____ have I.'", options: ["Either", "Neither", "So", "No"], correctAnswer: 1 },
    { id: 123, level: 'A2+', question: "'Have you visited Birmingham?' '_____'", options: ["Not.", "Ever.", "Already.", "Not yet."], correctAnswer: 3 },
    { id: 124, level: 'A2+', question: "My mother _____ the carpet when I got home yesterday afternoon.", options: ["is hoovering", "was hoovering", "were hoovering", "has been hoovering"], correctAnswer: 1 },
    { id: 125, level: 'A2+', question: "My aunt _____ come to our wedding reception next month.", options: ["aren't going to", "isn't going to", "isn't", "will"], correctAnswer: 1 },
    { id: 126, level: 'A2+', question: "I promise I _____ study harder.", options: ["will", "am going to", "may", "must"], correctAnswer: 0 },
    { id: 127, level: 'A2+', question: "Is Emma _____ Carla?", options: ["tall as", "as tall as", "taller that", "more tall"], correctAnswer: 1 },
    { id: 128, level: 'A2+', question: "Where is _____ chemist's, please?", options: ["the nearest", "nearer", "the most near", "more near"], correctAnswer: 0 },
    { id: 129, level: 'A2+', question: "Is that purse _____?", options: ["to you", "you", "yours", "your"], correctAnswer: 2 },

    // ===== B1 (Intermediate) =====
    { id: 130, level: 'B1', question: "I _____ my mobile phone since 2009.", options: ["have had", "have", "had", "am having"], correctAnswer: 0 },
    { id: 131, level: 'B1', question: "How long _____ English?", options: ["are you learning", "have you been learning", "do you have learn", "you learn"], correctAnswer: 1 },
    { id: 132, level: 'B1', question: "We _____ the flight tickets yet.", options: ["will come", "comes", "haven't got", "shall come"], correctAnswer: 2 },
    { id: 133, level: 'B1', question: "When Simon _____ back tonight, he'll do the washing-up.", options: ["will come", "comes", "come", "shall come"], correctAnswer: 1 },
    { id: 134, level: 'B1', question: "Would you mind _____ the gate, please?", options: ["closing", "to close", "close", "closed"], correctAnswer: 0 },
    { id: 135, level: 'B1', question: "I _____ smoke when I was 20.", options: ["use to", "used to", "wouldn't", "couldn't"], correctAnswer: 1 },
    { id: 136, level: 'B1', question: "You should _____ martial arts.", options: ["get off", "start up", "take up", "take off"], correctAnswer: 2 },
    { id: 137, level: 'B1', question: "Could you tell me when _____?", options: ["does the train leave", "the train leaves", "does leave the train", "leaves the train"], correctAnswer: 1 },
    { id: 138, level: 'B1', question: "_____ did you travel with?", options: ["How", "Who", "Whose", "What"], correctAnswer: 1 },
    { id: 139, level: 'B1', question: "Look out! You _____ off the bike.", options: ["will fall", "are going to fall", "are falling", "might fall"], correctAnswer: 1 },
    { id: 140, level: 'B1', question: "You _____ see a doctor.", options: ["did", "would", "should", "had"], correctAnswer: 2 },

    // ===== B1+ (Intermediate Plus) =====
    { id: 141, level: 'B1+', question: "My mobile phone _____.", options: ["has been stolen", "has stolen", "have been stolen", "stole"], correctAnswer: 0 },
    { id: 142, level: 'B1+', question: "Carla _____ me to go to university.", options: ["said", "told", "made", "suggested"], correctAnswer: 1 },
    { id: 143, level: 'B1+', question: "I've spoken to the boy _____ father died of cancer last week.", options: ["who", "whose", "that", "which"], correctAnswer: 1 },
    { id: 144, level: 'B1+', question: "If I were a prince, I _____ a palace.", options: ["'d have", "'ll have", "'d have had", "have"], correctAnswer: 0 },
    { id: 145, level: 'B1+', question: "Drive _____, otherwise you'll have an accident.", options: ["more careful", "less carefully", "more carefully", "much more careful"], correctAnswer: 2 },
    { id: 146, level: 'B1+', question: "If they _____ next to each other on the plane, they wouldn't have got married.", options: ["hadn't sat", "had sat", "sat", "didn't sit"], correctAnswer: 0 },
    { id: 147, level: 'B1+', question: "When I got home, someone _____ the window.", options: ["broke", "brokes", "had broken", "hadn't broken"], correctAnswer: 2 },

    // ===== B2 (Upper-Intermediate) =====
    { id: 148, level: 'B2', question: "_____ the better team, we lost the match.", options: ["Despite being", "Despite of being", "Although", "Despite the fact"], correctAnswer: 0 },
    { id: 149, level: 'B2', question: "If only I _____ richer.", options: ["am", "was", "were", "have been"], correctAnswer: 2 },
    { id: 150, level: 'B2', question: "I am fed up _____ this exercise.", options: ["to do", "to doing", "with doing", "for doing"], correctAnswer: 2 },
    { id: 151, level: 'B2', question: "By this time next year, I _____ all my exams.", options: ["will take", "will have taken", "have taken", "take"], correctAnswer: 1 },
    { id: 152, level: 'B2', question: "They have put speed bumps on the road to _____ accidents.", options: ["prohibit", "prevent", "avoid", "forbid"], correctAnswer: 1 },
    { id: 153, level: 'B2', question: "You _____ to use your mobile, so there's no point in leaving it on.", options: ["are allowed", "have", "aren't allowed", "can't"], correctAnswer: 2 },
    { id: 154, level: 'B2', question: "It was _____ boring film that I fell asleep.", options: ["as", "so", "such", "such a"], correctAnswer: 3 },
    { id: 155, level: 'B2', question: "She has been _____ of murdering her husband.", options: ["charged", "arrested", "blamed", "accused"], correctAnswer: 3 },
];

// The grammar the school's placement test checks at each level. The speaking questions are
// written to invite these structures, and the speaking evaluation judges grammar against them.
export const schoolTestGrammar: Record<string, string> = {
    'A1': 'to be, present simple (incl. doesn\'t), possessive \'s, object pronouns (them), there is/are, how often, like + -ing, from/at/on',
    'A2': 'could (past ability), was/were born, past simple questions and negatives (didn\'t have), to + infinitive of purpose, interested in, would like something, present continuous now and for arrangements (What are you doing next weekend?)',
    'A2+': 'so/neither, already / not yet, past continuous + past simple (was hoovering when I got home), going to (incl. negatives), will for promises, as … as, superlatives, possessive pronouns (yours)',
    'B1': 'present perfect with for/since, present perfect continuous (How long have you been…?), yet, when + present for the future, would you mind + -ing, used to, phrasal verbs (take up), indirect questions (Could you tell me when the train leaves?), going to for evidence, should',
    'B1+': 'present perfect passive (has been stolen), reported speech / tell someone to do, relative clauses with whose, second conditional, comparative adverbs (more carefully), third conditional, past perfect',
    'B2': 'despite / although, if only / wish + past, fed up with + -ing, future perfect (will have taken), prevent, (not) be allowed to, such a … that, verb + preposition (accused of)',
};

export const levelOrder = ['A1', 'A2', 'A2+', 'B1', 'B1+', 'B2', 'C1', 'C2'];

export const levelDetails: Record<string, { book: string; description: string; units: string }> = {
    'A1': { book: 'Speakout 3rd Edition - Starter', description: 'Beginner', units: 'Units 1-8' },
    'A2': { book: 'Speakout 3rd Edition - Elementary', description: 'Elementary', units: 'Units 1-8' },
    'A2+': { book: 'Speakout 3rd Edition - Pre-Intermediate', description: 'Pre-Intermediate', units: 'Units 1-8' },
    'B1': { book: 'Speakout 3rd Edition - Intermediate', description: 'Intermediate', units: 'Units 1-8' },
    'B1+': { book: 'Speakout 3rd Edition - Intermediate Plus', description: 'Intermediate Plus', units: 'Units 1-8' },
    'B2': { book: 'Speakout 3rd Edition - Upper-Intermediate', description: 'Upper-Intermediate', units: 'Units 1-8' },
    'C1': { book: 'Speakout 3rd Edition - Advanced', description: 'Advanced', units: 'Units 1-8' },
    'C2': { book: 'Speakout 3rd Edition - Advanced', description: 'Proficiency', units: 'Units 1-8' },
};

export function calculateLevel(answers: Record<number, number>): { level: string; score: number; totalQuestions: number; levelScores: Record<string, { correct: number; total: number }> } {
    const levelScores: Record<string, { correct: number; total: number }> = {};

    for (const level of levelOrder) {
        levelScores[level] = { correct: 0, total: 0 };
    }

    for (const q of testQuestions) {
        levelScores[q.level].total++;
        if (answers[q.id] === q.correctAnswer) {
            levelScores[q.level].correct++;
        }
    }

    // The level is the highest one reached by passing every level on the way up (60% or more each).
    let detectedLevel = 'A1';
    for (const level of levelOrder) {
        const { correct, total } = levelScores[level];
        if (total > 0 && (correct / total) * 100 >= 60) detectedLevel = level;
        else break;
    }

    // The score counts every correct answer in the whole test.
    const totalCorrect = testQuestions.filter((q) => answers[q.id] === q.correctAnswer).length;
    const totalQuestions = testQuestions.length;

    return { level: detectedLevel, score: totalCorrect, totalQuestions, levelScores };
}
