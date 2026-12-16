export interface SpeakingQuestion {
    id: number;
    level: string;
    question: string;
    promptHint: string;
    /** A few things the student could talk about, shown when they tap "Need ideas?". */
    ideas?: string;
    /** Hand-written follow-up asked after this main question. */
    followUp?: { question: string; tense: string };
    /** Set on follow-up questions: the main question they follow. */
    followUpTo?: string;
    /** Set on follow-up questions: the tense the follow-up is designed to draw out. */
    targetTense?: string;
}

export const placementSpeakingQuestions: Record<'PRIMARY' | 'TEENS', SpeakingQuestion[]> = {
    // Primary: short, separate questions (no follow-ups), from Academy Stars 1 up to 6.
    PRIMARY: [
        { id: 1, level: 'Primary', question: 'What is your name?', promptHint: 'Academy Stars 1: personal information (My name is…)' },
        { id: 2, level: 'Primary', question: 'How old are you?', promptHint: 'Academy Stars 1: numbers, I am…' },
        { id: 3, level: 'Primary', question: 'Where are you from?', promptHint: 'Academy Stars 1: I am from…, places' },
        { id: 4, level: 'Primary', question: "Who is in your family?", ideas: "mum, dad, brothers, sisters, grandparents", promptHint: 'Academy Stars 1: family words, have got' },
        { id: 5, level: 'Primary', question: "What is your favourite food?", ideas: "pizza, plov, fruit, ice cream, soup", promptHint: 'Academy Stars 1-2: food, I like…' },
        { id: 6, level: 'Primary', question: "What is your hobby? What do you like doing?", ideas: "football, drawing, dancing, games, reading, swimming", promptHint: 'Academy Stars 2: hobbies, like + -ing, can' },
        { id: 7, level: 'Primary', question: "What do you do after school?", ideas: "eat, do homework, play, watch TV, go to a club", promptHint: 'Academy Stars 2-3: daily routine, present simple' },
        { id: 8, level: 'Primary', question: "Tell me about your best friend. What is he or she like?", ideas: "name, age, kind, funny, what you play together", promptHint: 'Academy Stars 3: describing people, and / but' },
        { id: 9, level: 'Primary', question: "What did you do last weekend?", ideas: "park, visit family, games, sport, cooking, shopping", promptHint: 'Academy Stars 4: past simple' },
        { id: 10, level: 'Primary', question: "What are you going to do in the summer holidays?", ideas: "travel, visit grandparents, camp, swim, play with friends", promptHint: 'Academy Stars 4-5: going to / will for plans' },
        { id: 11, level: 'Primary', question: "Have you ever been to another city or country? Tell me about it.", ideas: "a trip, a holiday, visiting family, the sea, the mountains", promptHint: 'Academy Stars 6: present perfect (ever / never) + past simple' },
        { id: 12, level: 'Primary', question: "If you could have any animal as a pet, what would you choose? Why?", ideas: "a cat, a dog, a horse, a parrot, a rabbit", promptHint: 'Academy Stars 6: if…, would, giving reasons' },
    ],
    TEENS: [
        { id: 1, level: 'Teens', question: "Introduce yourself and talk about your interests and the subjects you enjoy.", ideas: "hobbies, sport, music, games, favourite subjects, friends", promptHint: 'Personal information, interests, and familiar vocabulary', followUp: { question: "Have you always enjoyed that subject, or did you like a different one before? Why?", tense: "Present perfect" } },
        { id: 2, level: 'Teens', question: "Describe a typical school day. What do you do before, during and after school?", ideas: "getting up, lessons, breaks, homework, clubs, free time", promptHint: 'Routines, frequency, and sequencing', followUp: { question: "Was yesterday a typical day for you? Why? Why not?", tense: "Past simple" } },
        { id: 3, level: 'Teens', question: "Tell me about a really good day you remember. What happened, and how did you feel?", ideas: "a trip, a birthday, a match or competition, a concert, a holiday", promptHint: 'Past narration and expressing reactions', followUp: { question: "Would you like to have that experience again? Why? Why not?", tense: "Would like / would (polite conditional)" } },
        { id: 4, level: 'Teens', question: "Which is better for free time: going out with friends or staying at home with games and videos? Which do you prefer, and why?", ideas: "sport, parks, cafés, games, TikTok/YouTube, films, money, health", promptHint: 'Comparisons, opinions, and supporting reasons', followUp: { question: "Do you think teenagers will spend their free time in the same way in ten years? Why? Why not?", tense: "Future (will / going to)" } },
        { id: 5, level: 'Teens', question: "If you could change one thing about your school, what would you change? How would it help?", ideas: "longer breaks, less homework, more sport, a later start, better food, more clubs", promptHint: 'Developed opinions, suggestions, and cause and effect', followUp: { question: "Has your school or community changed since you were younger? Has it got better or worse? Why?", tense: "Present perfect" } },
        { id: 6, level: 'Teens', question: "What do you usually do at the weekend?", ideas: "sleep, friends, family, sport, games, cleaning, shopping", promptHint: "Routines, frequency, present simple", followUp: { question: "What did you do last weekend? Was it a normal weekend for you? Why? Why not?", tense: "Past simple" } },
        { id: 7, level: 'Teens', question: "Tell me about a trip or a visit you really enjoyed. Where did you go, and what did you do?", ideas: "the mountains, the sea, grandparents, another city, a school trip, a camp", promptHint: "Past narration, descriptive language", followUp: { question: "Would you like to go there again? Why? Why not?", tense: "Would like / would (polite conditional)" } },
        { id: 8, level: 'Teens', question: "Compare your life now with your life when you were eight or nine. What is different?", ideas: "school, friends, hobbies, phone, freedom, responsibilities", promptHint: "Comparisons, used to, present vs past", followUp: { question: "How do you think your life will be different in five years? Why?", tense: "Future (will / going to)" } },
        { id: 9, level: 'Teens', question: "If you could learn any skill in one day, what would you choose, and how would you use it?", ideas: "a language, driving, cooking, drawing, coding, an instrument, a sport", promptHint: "Second conditional, giving reasons", followUp: { question: "Have you ever tried to learn something really difficult? How did it go, and why?", tense: "Present perfect" } },
        { id: 10, level: 'Teens', question: "Do you think teenagers spend too much time on their phones? Why or why not?", ideas: "social media, games, studying, sleep, friends, parents' rules", promptHint: "Developed opinions, giving reasons and examples", followUp: { question: "Has the way you use your phone changed in the last year or two? Has it got better or worse? Why?", tense: "Present perfect" } },
    ],
};

// Other Primary questions with the same grammar target as the main question in that slot
// (same id = same slot). Each session picks one question per slot at random, so children
// don't all hear the same questions. Q1-Q3 and Q6 (the hobby question) are always the same.
export const primaryAlternatives: SpeakingQuestion[] = [
        { id: 4, level: 'Primary', question: "Have you got any brothers or sisters? Tell me about them.", ideas: "a brother, a sister, names, ages, no brothers or sisters", promptHint: "Academy Stars 1: family words, have got" },
        { id: 5, level: 'Primary', question: "What fruit do you like?", ideas: "apples, bananas, grapes, watermelon, oranges", promptHint: "Academy Stars 1-2: food, I like\u2026" },
        { id: 5, level: 'Primary', question: "What do you like to drink?", ideas: "milk, juice, tea, water, cola", promptHint: "Academy Stars 1-2: food and drink, I like\u2026" },
        { id: 7, level: 'Primary', question: "What do you do in the morning before school?", ideas: "get up, wash, breakfast, get dressed, go to school", promptHint: "Academy Stars 2-3: daily routine, present simple" },
        { id: 7, level: 'Primary', question: "What do you do at the weekend?", ideas: "play, sleep, visit grandparents, park, cartoons", promptHint: "Academy Stars 2-3: daily routine, present simple" },
        { id: 8, level: 'Primary', question: "Tell me about your favourite toy. What is it like?", ideas: "a ball, a doll, a car, a teddy, colour, size", promptHint: "Academy Stars 3: describing things, and / but" },
        { id: 8, level: 'Primary', question: "Tell me about your classroom. What is in it?", ideas: "desks, a board, windows, pictures, your teacher", promptHint: "Academy Stars 3: describing, there is / there are" },
        { id: 9, level: 'Primary', question: "What did you do on your last birthday?", ideas: "a party, a cake, presents, friends, family, a game", promptHint: "Academy Stars 4: past simple" },
        { id: 9, level: 'Primary', question: "What did you do yesterday after school?", ideas: "homework, played, watched TV, ate, went outside", promptHint: "Academy Stars 4: past simple" },
        { id: 10, level: 'Primary', question: "What are you going to do this weekend?", ideas: "play, visit family, go to the park, sport, help at home", promptHint: "Academy Stars 4-5: going to / will for plans" },
        { id: 10, level: 'Primary', question: "What do you want to be when you grow up? Why?", ideas: "a doctor, a teacher, a footballer, a pilot, an artist", promptHint: "Academy Stars 4-5: future plans, want to / will" },
        { id: 11, level: 'Primary', question: "Have you ever seen a really big animal? Tell me about it.", ideas: "an elephant, a camel, a horse, a whale, the zoo", promptHint: "Academy Stars 6: present perfect (ever / never) + past simple" },
        { id: 11, level: 'Primary', question: "Have you ever cooked or made something yourself? Tell me about it.", ideas: "a cake, a sandwich, a picture, a toy, with mum or dad", promptHint: "Academy Stars 6: present perfect (ever / never) + past simple" },
        { id: 12, level: 'Primary', question: "If you could fly, where would you go? Why?", ideas: "the sea, the mountains, another country, space, school", promptHint: "Academy Stars 6: if\u2026, would, giving reasons" },
        { id: 12, level: 'Primary', question: "If you had a magic wand, what would you do? Why?", ideas: "toys, sweets, help people, animals, no homework", promptHint: "Academy Stars 6: if\u2026, would, giving reasons" },
];

export const speakingQuestions: Record<string, SpeakingQuestion[]> = {
    'A1': [
        { id: 1, level: 'A1', question: "Tell me about yourself. What is your name? Where are you from?", ideas: "name, age, city, family, studies or work", promptHint: 'Basic self-introduction, name, nationality', followUp: { question: "Do you like your city? Why? Why not?", tense: "Present simple" } },
        { id: 2, level: 'A1', question: "What do you do every day?", ideas: "get up, breakfast, school or work, lunch, free time, go to bed", promptHint: 'Simple daily routine using present simple', followUp: { question: "What will you do tomorrow? Will it be a good day? Why? Why not?", tense: "Future (will / going to)" } },
        { id: 3, level: 'A1', question: "Tell me about your family. How many people are in your family?", ideas: "parents, brothers, sisters, grandparents, jobs, ages", promptHint: 'Family vocabulary, numbers, basic descriptions', followUp: { question: "Who in your family do you spend the most time with? Why?", tense: "Present simple" } },
        { id: 4, level: 'A1', question: "What food do you like?", ideas: "fruit, meat, rice, pizza, sweets, your country's food", promptHint: 'Food vocabulary, like/don\'t like', followUp: { question: "What did you eat yesterday? Did you like it? Why? Why not?", tense: "Past simple" } },
        { id: 5, level: 'A1', question: "Describe your home. How many rooms do you have?", ideas: "house or flat, rooms, kitchen, your bedroom, garden", promptHint: 'Home vocabulary, there is/there are, rooms', followUp: { question: "In the future, do you want to live in a big house or a small flat? Why?", tense: "Present simple (want / future idea)" } },
        { id: 6, level: "A1", question: "What is your favourite colour? Why?", ideas: "red, blue, green, clothes, your room, nature", promptHint: "Colours, expressing simple preferences", followUp: { question: "What colour are your clothes today? Do you like them? Why? Why not?", tense: "Present simple (to be)" } },
        { id: 7, level: "A1", question: "Do you have a pet, or do you know someone with a pet? Tell me about it.", ideas: "a cat, a dog, a bird, a fish, its name, its colour", promptHint: "Animals, have/don't have, simple adjectives", followUp: { question: "Do you want a pet in the future? Why? Why not?", tense: "Present simple (want)" } },
        { id: 8, level: "A1", question: "What time do you get up in the morning? What do you do first?", ideas: "6 o'clock, 7 o'clock, wash, breakfast, phone, clothes", promptHint: "Telling time, morning routine", followUp: { question: "What time did you get up yesterday? Was it early or late for you? Why?", tense: "Past simple" } },
        { id: 9, level: "A1", question: "What day of the week do you like? Why?", ideas: "Saturday, Sunday, Friday, no school, family, sport", promptHint: "Days of the week, reasons", followUp: { question: "What are you going to do next Saturday? Why?", tense: "Future (going to)" } },
        { id: 10, level: "A1", question: "What is in your bag right now?", ideas: "phone, books, pens, keys, water, money", promptHint: "Objects, there is/are, a/an", followUp: { question: "What did you buy last time you went shopping? Did you like it? Why?", tense: "Past simple" } },
    ],
    'A2': [
        { id: 1, level: 'A2', question: "Tell me about yourself and your daily routine.", ideas: "morning, school or work, transport, evenings, weekends", promptHint: 'Self-introduction with daily activities, present simple and continuous', followUp: { question: "What did you do yesterday? Was it a normal day for you? Why? Why not?", tense: "Past simple" } },
        { id: 2, level: 'A2', question: "What did you do last weekend?", ideas: "friends, family, sport, shopping, films, cooking, rest", promptHint: 'Past simple narration of weekend activities', followUp: { question: "Are you going to do the same thing next weekend? Why? Why not?", tense: "Future (will / going to)" } },
        { id: 3, level: 'A2', question: "Tell me about your best friend. What does he or she look like?", ideas: "tall, hair, eyes, clothes, kind, funny, how you met", promptHint: 'Describing people, appearance, personality adjectives', followUp: { question: "How long have you known him or her? Why do you get on well?", tense: "Present perfect" } },
        { id: 4, level: 'A2', question: "What are your plans for the future?", ideas: "studies, job, travel, family, where you want to live", promptHint: 'Going to / will for future plans', followUp: { question: "Were your plans different when you were a child? Why?", tense: "Past simple" } },
        { id: 5, level: 'A2', question: "Can you compare your city with another city you know?", ideas: "bigger, cleaner, busier, weather, transport, things to do", promptHint: 'Comparatives and superlatives, city vocabulary', followUp: { question: "Would you like to live in the other city? Why? Why not?", tense: "Would like / would (polite conditional)" } },
        { id: 6, level: "A2", question: "Tell me about your favourite holiday or celebration. What do people do?", ideas: "New Year, Nauryz, birthdays, family, food, presents", promptHint: "Present simple for traditions, descriptive language", followUp: { question: "What did you do last New Year or on your last birthday? Did you enjoy it? Why?", tense: "Past simple" } },
        { id: 7, level: "A2", question: "What do you usually do in your free time?", ideas: "sport, friends, films, games, reading, walking", promptHint: "Hobbies and leisure, frequency adverbs", followUp: { question: "What are you doing next weekend? Are you looking forward to it? Why? Why not?", tense: "Present continuous (future arrangements)" } },
        { id: 8, level: "A2", question: "Where were you born? Tell me about the place where you grew up.", ideas: "a city, a village, your house, neighbours, school, nature", promptHint: "was/were born, past simple, describing places", followUp: { question: "What could you do there as a child that you can't do now? Why?", tense: "Could (past ability)" } },
        { id: 9, level: "A2", question: "How do you get to school or work? Describe your journey.", ideas: "bus, taxi, walk, car, how long, traffic", promptHint: "Transport vocabulary, present simple, prepositions", followUp: { question: "Tell me about a time your journey went wrong. What happened? How did you feel?", tense: "Past simple" } },
        { id: 10, level: "A2", question: "What did you have for breakfast today?", ideas: "bread, eggs, tea, porridge, nothing, fruit", promptHint: "Food and drink, past simple", followUp: { question: "Do you think you eat healthy food? Why? Why not?", tense: "Present simple (habits)" } },
    ],
    'A2+': [
        { id: 1, level: 'A2+', question: "Tell me about yourself, your background and your interests.", ideas: "family, studies or work, hobbies, sport, music, travel", promptHint: 'Extended self-introduction with hobbies and interests', followUp: { question: "How long have you been interested in that? Why do you enjoy it?", tense: "Present perfect continuous" } },
        { id: 2, level: 'A2+', question: "Have you ever travelled to another city or country? Tell me about it.", ideas: "where, when, who with, what you saw, food, weather", promptHint: 'Present perfect for experiences, past simple for details', followUp: { question: "Where would you like to travel next? Why?", tense: "Would like / would (polite conditional)" } },
        { id: 3, level: 'A2+', question: "What were you doing this time yesterday?", ideas: "at school or work, at home, eating, travelling, studying, with friends", promptHint: 'Past continuous usage, describing interrupted actions', followUp: { question: "Do you usually do that at this time of day? Why? Why not?", tense: "Present simple (habits)" } },
        { id: 4, level: 'A2+', question: "What should a person do to stay healthy?", ideas: "food, sport, sleep, water, phones, stress, walking", promptHint: 'Modal verbs (should, must, have to), health vocabulary', followUp: { question: "Are you going to change any of your own habits? Why? Why not?", tense: "Future (will / going to)" } },
        { id: 5, level: 'A2+', question: "Tell me about a film, series or book you enjoyed recently.", ideas: "the story, the characters, why you liked it, the ending", promptHint: 'Past tense narration, expressing opinions, descriptive language', followUp: { question: "Was it as good as you expected? Why? Why not?", tense: "as \u2026 as (comparison) + past simple" } },
        { id: 6, level: "A2+", question: "If it is sunny this weekend, what will you do?", ideas: "park, picnic, mountains, sport, friends, a walk", promptHint: "First conditional, weather vocabulary, future plans", followUp: { question: "And if it rains all weekend, will you be happy or sad? Why?", tense: "First conditional" } },
        { id: 7, level: "A2+", question: "Describe someone in your family. What are they like?", ideas: "kind, funny, strict, hard-working, what they do, what you do together", promptHint: "Personality adjectives, present simple for habits", followUp: { question: "How has this person helped you? Why was it important to you?", tense: "Present perfect" } },
        { id: 8, level: "A2+", question: "What is the most interesting place you have visited?", ideas: "a city, a museum, the mountains, the sea, a village, abroad", promptHint: "Superlatives, present perfect, descriptive language", followUp: { question: "Would you like to go there again? Why? Why not?", tense: "Would like / would (polite conditional)" } },
        { id: 9, level: "A2+", question: "Tell me about your typical Saturday. What do you usually do?", ideas: "sleep, family, cleaning, friends, shopping, sport", promptHint: "Adverbs of frequency, present simple routines", followUp: { question: "What were you doing at this time last Saturday? Did you enjoy it? Why? Why not?", tense: "Past continuous" } },
        { id: 10, level: "A2+", question: "What kind of music do you like? Why?", ideas: "pop, rap, K-pop, rock, classical, a singer, a band", promptHint: "Music vocabulary, giving reasons, expressing preferences", followUp: { question: "Have you already been to a concert this year, or not yet? Why?", tense: "Present perfect (already / yet)" } },
    ],
    'B1': [
        { id: 1, level: 'B1', question: "Tell me about yourself — your background, education, and goals in life.", ideas: "where you grew up, school or university, job, dreams, travel", promptHint: 'Extended self-introduction with life goals, present perfect and future forms', followUp: { question: "When did you decide on that goal, and why?", tense: "Past simple" } },
        { id: 2, level: 'B1', question: "If you could live in any country, where would you live and why?", ideas: "weather, jobs, language, people, food, nature, safety", promptHint: 'Second conditional, expressing preferences with reasons', followUp: { question: "Do you think you will really move there one day? Why? Why not?", tense: "Future (will / going to)" } },
        { id: 3, level: 'B1', question: "Tell me about a time something went wrong, for example you got lost, missed a bus or lost your phone. What happened, and what did you do?", ideas: "getting lost, an exam, a lost phone or bag, being late, a misunderstanding", promptHint: 'Past narrative, problem-solving vocabulary, sequencing', followUp: { question: "If it happened again, would you do the same thing? Why? Why not?", tense: "Second conditional (would)" } },
        { id: 4, level: 'B1', question: "How do you use social media in your daily life? What do you like and dislike about it?", ideas: "Instagram, TikTok, Telegram, news, friends, time, adverts", promptHint: "Personal habits, likes and dislikes, giving opinions with linking words", followUp: { question: "Have you ever decided to spend less time on social media? Why? Why not?", tense: "Present perfect" } },
        { id: 5, level: 'B1', question: "Tell me about a person who has influenced your life.", ideas: "a parent, a grandparent, a teacher, a coach, a friend, a famous person", promptHint: 'Present perfect/past simple, describing character, expressing impact', followUp: { question: "Do you think you will become like this person in the future? Why? Why not?", tense: "Future (will / going to)" } },
        { id: 6, level: "B1", question: "If you could change one thing about your town or city, what would you change and why?", ideas: "parks, roads, buses, places for young people, cleaner streets, sport", promptHint: "Second conditional, town vocabulary, suggestions", followUp: { question: "Has your town changed much since you were a child? Has it got better or worse? Why?", tense: "Present perfect" } },
        { id: 7, level: "B1", question: "How long have you been learning English, and what has helped you most?", ideas: "school, courses, films, songs, apps, games, a teacher", promptHint: "Present perfect continuous, for/since, learning vocabulary", followUp: { question: "Do you think you will use English in your future job? Why? Why not?", tense: "Future (will / going to)" } },
        { id: 8, level: "B1", question: "Describe a happy memory from your childhood.", ideas: "a holiday, a present, a game, grandparents, a pet, a school event", promptHint: "Past tenses, narrative skills, emotional vocabulary", followUp: { question: "What did you use to do as a child that you don't do any more? Why did you stop?", tense: "Used to" } },
        { id: 9, level: "B1", question: "How has your phone changed the way you spend your day?", ideas: "messages, social media, maps, music, studying, sleep", promptHint: "Present perfect for changes, comparing past and present", followUp: { question: "Could you live without your phone for a week? Why? Why not?", tense: "Second conditional (could / would)" } },
        { id: 10, level: "B1", question: "Is there a hobby or sport you would like to take up? Why?", ideas: "a sport, an instrument, dancing, drawing, cooking, a language", promptHint: "Phrasal verbs (take up), would like to, giving reasons", followUp: { question: "Have you ever tried to learn it before? What happened? Why?", tense: "Present perfect + Past simple" } },
    ],
    'B1+': [
        { id: 1, level: 'B1+', question: "Introduce yourself and talk about your studies or work and your ambitions.", ideas: "what you study or do, what you enjoy, a skill, your dream job", promptHint: 'Professional self-introduction, career vocabulary, complex tenses', followUp: { question: "Do you think you will achieve these ambitions in the next five years? Why? Why not?", tense: "Future (will / going to)" } },
        { id: 2, level: 'B1+', question: "Think about your school years. If you could go back, what would you do differently, and why?", ideas: "study harder, try a sport or hobby, learn English earlier, choose other subjects, friends", promptHint: 'Third conditional, reflection, hypothetical reasoning', followUp: { question: "If you had changed it, would your life be better now? Why? Why not?", tense: "Mixed conditional" } },
        { id: 3, level: 'B1+', question: "How do you usually keep in touch with your friends and family? Has this changed over the years?", ideas: "calls, messages, video chats, visits, social media", promptHint: "Present perfect for change, comparing past and present, relationships vocabulary", followUp: { question: "Tell me about a time a friend or family member gave you good advice. What did they tell you to do, and did you follow it? Why?", tense: "Reported speech (told me to \u2026)" } },
        { id: 4, level: 'B1+', question: "Describe a memorable journey or trip you have taken.", ideas: "where, transport, problems, people you met, what you saw", promptHint: 'Narrative tenses, descriptive language, travel vocabulary', followUp: { question: "Had you been there before, or was it your first time? How did that make the trip different?", tense: "Past perfect" } },
        { id: 5, level: 'B1+', question: "How do you think school and university will be different in ten years?", ideas: "online lessons, AI, phones, homework, exams, teachers", promptHint: 'Future predictions, modals of speculation, education vocabulary', followUp: { question: "Has education in your country changed since you were at school? Has it got better or worse? Why?", tense: "Present perfect" } },
        { id: 6, level: "B1+", question: "Tell me about a time when you had to make a difficult decision.", ideas: "choosing a school or subject, a job, moving, a friend, money", promptHint: "Past tenses, had to, decision-making vocabulary", followUp: { question: "If you hadn't made that decision, what would have happened? Why?", tense: "Third conditional" } },
        { id: 7, level: "B1+", question: "How important is sport or exercise in your life? Has that changed over the years?", ideas: "football, gym, running, walking, school PE, no time, health", promptHint: "Present perfect for change, giving opinions, sport vocabulary", followUp: { question: "Do you think you will do more or less sport in the future? Why?", tense: "Future (will / going to)" } },
        { id: 8, level: "B1+", question: "Tell me about something surprising you heard or read about recently, for example news, a video or a story from a friend.", ideas: "news, a video, a post, a friend's story, science, sport", promptHint: "Reported speech, narrative tenses", followUp: { question: "Why do you think it surprised you so much? Would you tell other people about it? Why?", tense: "Would (hypothetical)" } },
        { id: 9, level: "B1+", question: "Have you ever met someone whose life or culture is very different from yours? What did you learn from them?", ideas: "a tourist, a teacher, a classmate, online friends, food, customs", promptHint: "Relative clauses (whose), present perfect for experience, past simple", followUp: { question: "Would you like to live in a different culture for a year? Why? Why not?", tense: "Second conditional (would)" } },
        { id: 10, level: "B1+", question: "If you could have dinner with any famous person, from the past or today, who would it be and why?", ideas: "a scientist, a singer, a sportsperson, a writer, a leader from history", promptHint: "Second conditional, justification", followUp: { question: "What questions would you ask them, and why those questions?", tense: "Would (hypothetical)" } },
    ],
    'B2': [
        { id: 1, level: 'B2', question: "Tell me about yourself and something you really love doing. Why does it matter so much to you?", ideas: "a sport, music, art, a subject, your job, helping people", promptHint: 'Sophisticated self-introduction, abstract concepts, complex grammar', followUp: { question: "What first got you interested in it, and why has it stayed important to you?", tense: "Past simple + Present perfect" } },
        { id: 2, level: 'B2', question: "Tell me about an important decision you made about your studies or career. How did you make it?", ideas: "choosing a school, university, subject, job, a course, moving", promptHint: "Past narrative, explaining reasons, decision-making vocabulary", followUp: { question: "If you could go back, would you make the same decision? Why? Why not?", tense: "Second conditional (would)" } },
        { id: 3, level: 'B2', question: "Tell me about a time you started something new: a new school, city, job or team. How did you feel at first, and how did you get used to it?", ideas: "a new school, moving house, a new job, a new team, living abroad", promptHint: 'Extended narrative, emotional vocabulary, complex sentence structures', followUp: { question: "Is there anything you wish you had done differently at the start? Why?", tense: "Wish + past perfect" } },
        { id: 4, level: 'B2', question: "How is your life different from your parents' lives when they were your age?", ideas: "technology, phones, school, jobs, free time, freedom, money", promptHint: "Comparing past and present, used to, family and lifestyle vocabulary", followUp: { question: "Do you think your own children's lives will be very different from yours? Why? Why not?", tense: "Future (will / going to)" } },
        { id: 5, level: 'B2', question: "Tell me about a friendship that has been important to you. How has it changed over time?", ideas: "how you met, what you did together, distance, arguments, support", promptHint: "Present perfect for change, relationships, describing people and feelings", followUp: { question: "Have you stayed close despite problems or distance? How have you managed it?", tense: "despite / although + present perfect" } },
        { id: 6, level: "B2", question: "Would you rather work for a large company or start your own business? Compare the two.", ideas: "salary, freedom, risk, stress, teamwork, hours", promptHint: "Comparing and contrasting, conditional structures", followUp: { question: "By this time in ten years, what do you hope you will have achieved in your career? Why?", tense: "Future perfect" } },
        { id: 7, level: "B2", question: "How has the weather or nature where you live changed since you were a child?", ideas: "winters, summers, snow, heat, rivers, parks, pollution", promptHint: "Present perfect for change, comparing past and present", followUp: { question: "What do you think it will be like in twenty years, and why?", tense: "Future (will) + speculation" } },
        { id: 8, level: "B2", question: "Describe a book, film or series that changed the way you think about something.", ideas: "a character, a true story, a documentary, a message, an ending", promptHint: "Past tenses, abstract thinking, expressing impact", followUp: { question: "Would you recommend it to everyone, or only to certain people? Why?", tense: "Would (hypothetical)" } },
        { id: 9, level: "B2", question: "What were you allowed and not allowed to do when you were younger? Do you think the rules were fair?", ideas: "phone, going out late, friends, games, pocket money, chores", promptHint: "(not) be allowed to, past habits, giving opinions", followUp: { question: "If you have children one day, will you be stricter or less strict with them? Why?", tense: "First conditional / will" } },
        { id: 10, level: "B2", question: "Tell me about a tradition in your family or country that is changing. Why is it changing?", ideas: "weddings, holidays, food, visiting relatives, clothes, gifts", promptHint: "Present continuous for changes, cause and effect", followUp: { question: "Will you keep this tradition when you have your own family? Why? Why not?", tense: "Future (will)" } },
    ],
    'C1': [
        { id: 1, level: 'C1', question: "Tell me about yourself in detail: your studies or work, and what matters most to you in life.", ideas: "family, career, honesty, freedom, health, learning, helping others", promptHint: 'Nuanced self-introduction, abstract thinking, sophisticated vocabulary', followUp: { question: "Can you describe a time when your values were tested? How did you respond, and why?", tense: "Past simple" } },
        { id: 2, level: 'C1', question: "How do you think technology and AI will affect your own career or studies in the future?", ideas: "jobs, learning, translation, creativity, risks, new skills", promptHint: "Future forms, speculation, hedging language", followUp: { question: "Has AI already changed the way you work or study? Why? Why not?", tense: "Present perfect" } },
        { id: 3, level: 'C1', question: "Tell me about something you wish you had done, like a trip, a hobby, a course or a chance you missed. What stopped you at the time?", ideas: "a trip, a course, a sport, a job offer, speaking up, saving money", promptHint: "Regrets, wish / if only, past perfect, reflection", followUp: { question: "If you had done it, how do you think your life would be different now? Why?", tense: "Mixed conditional" } },
        { id: 4, level: 'C1', question: "Compare learning at school with learning on your own, for example online courses, videos or apps. What are the strengths of each, and which works better for you?", ideas: "teachers, discipline, freedom, cost, motivation, feedback, pace", promptHint: 'Analytical comparison, education-specific vocabulary, formal structures', followUp: { question: "Which way of learning do you think will matter more in the future, and why?", tense: "Future (will / going to)" } },
        { id: 5, level: 'C1', question: "Some people say social media brings people closer; others say it makes people lonelier. What do you think, from your own experience?", ideas: "friends abroad, family chats, comparing yourself to others, time, real meetings, online groups", promptHint: 'Philosophical argument, nuanced opinion, rhetorical devices', followUp: { question: "Think of a time social media really helped or really hurt someone you know. What would you have done in their place, and why?", tense: "Third conditional (would have)" } },
        { id: 6, level: "C1", question: "Do you think success depends more on hard work or on luck and connections? Give examples from people you know.", ideas: "family members, famous people, school, jobs, sport, opportunities", promptHint: "Balanced argument, exemplification, concession", followUp: { question: "Looking back, has luck or hard work played a bigger part in your own life so far? Why?", tense: "Present perfect" } },
        { id: 7, level: "C1", question: "What role do music, films or books play in your life? Have any of them changed how you see the world?", ideas: "a song, a film, a book, an artist, a time in your life", promptHint: "Evaluative language, abstract concepts, impact", followUp: { question: "If you could only keep one of music, films or books for the rest of your life, which would you choose and why?", tense: "Second conditional (would)" } },
        { id: 8, level: "C1", question: "Should young people choose a career they love or one that pays well? Discuss with examples.", ideas: "passion, money, stability, family pressure, burnout, satisfaction", promptHint: "Weighing arguments, concession, hedging", followUp: { question: "If you had to choose today, which would you choose for yourself, and why?", tense: "Second conditional (would)" } },
        { id: 9, level: "C1", question: "Tell me about a time you had to choose between two things that both felt right, for example loyalty to a friend and telling the truth. How did you decide?", ideas: "a friend's secret, a family decision, school, work, honesty", promptHint: "Narrative tenses, reflection, nuanced reasoning", followUp: { question: "Looking back, would you have done anything differently? Why?", tense: "Third conditional (would have)" } },
        { id: 10, level: "C1", question: "How much do social media and influencers affect what people your age buy, wear or believe? Give examples.", ideas: "fashion, trends, food, gadgets, opinions, adverts", promptHint: "Hedging and qualifying, exemplification", followUp: { question: "Have you ever bought something or changed your mind because of an influencer? What happened, and why?", tense: "Present perfect + Past simple" } },
    ],
    'C2': [
        { id: 1, level: 'C2', question: "What is the most important lesson your family has taught you, and how has it shaped the person you are?", ideas: "hard work, honesty, respect, kindness, money, education, independence", promptHint: "Reflective narrative, present perfect, abstract vocabulary about values", followUp: { question: "Is there anything you would do differently from your parents if you raise children of your own? Why?", tense: "Would (hypothetical)" } },
        { id: 2, level: 'C2', question: "Looking back on your school years, what advice would you give your younger self, and why?", ideas: "study habits, friends, confidence, health, languages, worrying less", promptHint: "Hypothetical reflection, nuanced advice, mixing past and present", followUp: { question: "Is there a moment from your school years that you still think about? What happened, and why has it stayed with you?", tense: "Past simple + Present perfect" } },
        { id: 3, level: 'C2', question: "Tell me about a time when you had to choose between what you wanted and what others expected of you.", ideas: "choosing a university, a job, a hobby, where to live, a relationship", promptHint: "Narrative tenses, nuanced feelings, concession", followUp: { question: "Looking back, do you think you made the right choice? What might have happened if you had chosen differently?", tense: "Third conditional (would have)" } },
        { id: 4, level: 'C2', question: "What kind of life do you hope to be living in fifteen years, and what will need to happen for you to get there?", ideas: "career, family, home, country, health, skills, money", promptHint: "Future perfect and continuous, conditionals, aspirations", followUp: { question: "What do you think could get in your way, and how would you deal with it? Why?", tense: "Modals of possibility (could / might / may)" } },
        { id: 5, level: 'C2', question: "Describe someone close to you whom you deeply respect but sometimes disagree with. How do you handle those differences?", ideas: "a parent, a sibling, a friend, a boss; habits, money, careers, lifestyle", promptHint: "Nuanced description of relationships, concession, hedging", followUp: { question: "Have you ever tried to change their mind about something? Why? Why not?", tense: "Present perfect" } },
        { id: 6, level: "C2", question: "How do you decide whether something you read or watch online is true? Give examples.", ideas: "sources, comments, friends, checking facts, fake news, experts", promptHint: "Evaluative language and evidence-based argument", followUp: { question: "Have you ever believed something online that turned out to be false? What happened, and why did you believe it?", tense: "Present perfect + Past simple" } },
        { id: 7, level: "C2", question: "What does it mean to be a good friend, and has your idea of that changed as you have grown older?", ideas: "loyalty, honesty, time, distance, support, boundaries", promptHint: "Abstract discussion, hedging, complex clause structures", followUp: { question: "Is there a friendship you wish you had handled differently? What would you have done, and why?", tense: "Third conditional (would have)" } },
        { id: 8, level: "C2", question: "Have you noticed that the same story can sound very different depending on who tells it? Give an example from your life, the news or social media.", ideas: "a family story, an argument, a match, news headlines, gossip", promptHint: "Metalinguistic analysis and nuanced examples", followUp: { question: "Why do you think people tell the same events so differently? Could it be avoided?", tense: "Modals of possibility (could / might / may)" } },
        { id: 9, level: "C2", question: "Which traditions from your family or culture do you think are worth keeping, and which could change?", ideas: "weddings, hospitality, respect for elders, holidays, food, gender roles", promptHint: "Concession, qualification, and carefully supported opinions", followUp: { question: "How do you think these traditions will look when your children are adults? Why?", tense: "Future (will) + speculation" } },
        { id: 10, level: "C2", question: "Is it ever right to break a rule? Think of rules at school, at work or in your family.", ideas: "school rules, work rules, family rules, safety, fairness, consequences", promptHint: "Abstract reasoning, precision, and evaluation of competing principles", followUp: { question: "Tell me about a time you broke a rule, or wished you had. Looking back, was it the right decision? Why?", tense: "Past simple + Third conditional" } },
    ],
};

// ---------------------------------------------------------------------------
// Follow-up questions
// High (A1-B2): main questions and follow-ups are written to invite the grammar the school's
// placement test checks at that level (see schoolTestGrammar in test-questions.ts).
// Every main question has its own follow-up, written by hand. Rules for writing one:
//  1. "Why?" asks about an opinion, preference, feeling or decision
//     ("Did you like it? Why?"), never about a plain fact ("What did you eat, and why?").
//  2. It continues the main question's topic.
//  3. It draws out a specific tense, different from the main question where possible.
//  4. Every student can answer it: no assumed facts that may not be true.
//  5. Its language matches the level (short and simple for A1 / Primary).
// Topics stay personal (plans, the past, regrets, school, family, friends);
// no questions about governments, politics, public safety or other social issues.
// ---------------------------------------------------------------------------

const genericFollowUp = { question: 'Do you agree? Why? Why not?', tense: 'Any (reasons)' };

/** Puts the follow-up question after every main question. */
export function withFollowUps(mainQuestions: SpeakingQuestion[]): SpeakingQuestion[] {
    const result: SpeakingQuestion[] = [];
    for (const main of mainQuestions) {
        const followUp = main.followUp ?? genericFollowUp;
        result.push({ ...main, id: result.length + 1 });
        result.push({
            id: result.length + 1,
            level: main.level,
            question: followUp.question,
            promptHint: `Follow-up: reasons + ${followUp.tense}`,
            followUpTo: main.question,
            targetTense: followUp.tense,
        });
    }
    return result;
}

/** Text saved with a follow-up answer, so teachers and the AI see what it followed. */
export function answerQuestionText(question: SpeakingQuestion): string {
    if (!question.followUpTo) return question.question;
    return `Follow-up to "${question.followUpTo}": ${question.question} [Target tense: ${question.targetTense}]`;
}

export function getSpeakingQuestionsForLevel(level: string): SpeakingQuestion[] {
    return withFollowUps((speakingQuestions[level] || speakingQuestions['A1']).slice(0, 4));
}

// Used when a High student skips the written test: one question per level,
// from easy to hard, so the speaking alone can show how high the student goes.
export const HIGH_SPEAKING_PLACEMENT = 'High Placement';
export function getHighPlacementSpeakingQuestions(): SpeakingQuestion[] {
    return withFollowUps(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map((level) => speakingQuestions[level][1]));
}

// Primary sessions have 8 short questions; each slot lists the ids (in the Primary bank and
// primaryAlternatives) it can be filled from. Slot 4 is the hobby question the later
// questions adapt to. Q1-Q3 and Q4 are the same for every child.
const PRIMARY_SLOTS = [[1], [2], [3], [6], [7, 8], [9], [10], [11, 12]];

function primarySlotCandidates(slotIds: number[]): SpeakingQuestion[] {
    return [...placementSpeakingQuestions.PRIMARY, ...primaryAlternatives].filter((q) => slotIds.includes(q.id));
}

/** Numbers the questions 1, 2, 3… in the order they are asked. */
const numbered = (questions: SpeakingQuestion[]) => questions.map((q, i) => ({ ...q, id: i + 1 }));

export function getPlacementSpeakingQuestions(track: 'PRIMARY' | 'TEENS'): SpeakingQuestion[] {
    // Primary asks each short question on its own, without follow-ups.
    if (track === 'PRIMARY') return numbered(PRIMARY_SLOTS.map((slot) => primarySlotCandidates(slot)[0]));
    return withFollowUps(placementSpeakingQuestions[track].slice(0, 4));
}

// ---------------------------------------------------------------------------
// Question variety: every new session picks its questions at random from the bank
// (the first question stays the same), and saves them on the session.
// ---------------------------------------------------------------------------

function shuffled<T>(items: T[]): T[] {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}
const pickOne = <T,>(items: T[]): T => items[Math.floor(Math.random() * items.length)];

// Teens questions grouped by difficulty; one is picked from each group, in this order.
const TEENS_GROUPS = [[2, 6, 3, 7], [4, 8], [5, 9, 10]];

/** A fresh, randomly varied set of questions for a new session. */
export function pickSessionQuestions(track: 'PRIMARY' | 'TEENS' | 'HIGH', sessionLevel: string): SpeakingQuestion[] {
    if (track === 'PRIMARY') {
        return numbered(PRIMARY_SLOTS.map((slot) => pickOne(primarySlotCandidates(slot))));
    }
    if (track === 'TEENS') {
        const bank = placementSpeakingQuestions.TEENS;
        const byId = (id: number) => bank.find((q) => q.id === id)!;
        return withFollowUps([byId(1), ...TEENS_GROUPS.map((group) => byId(pickOne(group)))]);
    }
    if (sessionLevel === HIGH_SPEAKING_PLACEMENT) {
        // Same first question for everyone, then one random question from each band, easy to hard
        // (4 questions + follow-ups = 8). A strong answer to the last one can still show C1-C2.
        const fromBand = (levels: string[]) => pickOne(levels.flatMap((level) => speakingQuestions[level].slice(1)));
        return withFollowUps([speakingQuestions.A1[1], fromBand(['A2', 'A2+']), fromBand(['B1', 'B1+']), fromBand(['B2', 'C1'])]);
    }
    const bank = speakingQuestions[sessionLevel] || speakingQuestions.A1;
    const rest = shuffled(bank.slice(1)).slice(0, 3).sort((a, b) => a.id - b.id);
    return withFollowUps([bank[0], ...rest]);
}

/** The standard questions for a track and level (used for sessions saved before questions varied). */
export function getSessionQuestions(track: 'PRIMARY' | 'TEENS' | 'HIGH', sessionLevel: string): SpeakingQuestion[] {
    if (track !== 'HIGH') return getPlacementSpeakingQuestions(track);
    return sessionLevel === HIGH_SPEAKING_PLACEMENT ? getHighPlacementSpeakingQuestions() : getSpeakingQuestionsForLevel(sessionLevel);
}

/** The session's questions after they were adapted to the student's interests (see lib/personalize), if saved. */
export function parseCustomQuestions(json: string | null | undefined): SpeakingQuestion[] | null {
    if (!json) return null;
    try {
        const parsed = JSON.parse(json);
        return Array.isArray(parsed) && parsed.every((q) => typeof q?.question === 'string') ? parsed : null;
    } catch {
        return null;
    }
}

/** A result is provisional when the student skipped this many questions or more. */
export const PROVISIONAL_SKIP_COUNT = 3;
