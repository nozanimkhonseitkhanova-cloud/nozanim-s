import type { BookActivities } from '../types';
import { project2Part2 } from './project-2-part2';

// Project 2 (Teens 2), Introduction (unit 0) and Units 1–3 here; Units 4–6 in project-2-part2.ts. Teenagers about 11–13, A1–A2.
// Language in student-facing text stays within what each unit teaches.

const project2Part1: BookActivities = {
    0: [
        {
            id: 'grammar', title: 'Who am I? Mystery ID cards', focus: 'Grammar', languagePoint: 'be; have got; questions',
            format: 'Guessing game', interaction: 'Teams', minutes: 15, lesson: 'Grammar',
            aim: 'Students ask and answer questions with be and have got to identify a mystery person.',
            prep: ['Mystery ID cards (one per student, kept secret).'],
            language: ['Are you 13? – Yes, I am. / No, I’m not.', 'Have you got a brother? – Yes, I have. / No, I haven’t.', 'Where are you from? – I’m from Brazil.'],
            steps: [
                'Review short answers for be and have got on the board.',
                'Each student takes a card and is that person.',
                'Teams take turns: they ask one yes/no question to any student, then guess who they are.',
                'A correct guess wins two points. A wrong guess loses one.',
            ],
            icqs: [['How many questions per turn?', 'One.'], ['Show your card?', 'No.'], ['Wrong guess: win or lose a point?', 'Lose.']],
            worksheet: {
                title: 'Mystery ID cards',
                instructions: 'Be the person on your card. Answer the questions.',
                sections: [
                    { heading: 'ID cards', kind: 'cards', items: ['Lucas · 13 · Brazil · has got two sisters · has got a skateboard', 'Mia · 12 · Canada · has got a brother · has got a dog', 'Kenji · 14 · Japan · hasn’t got brothers or sisters · has got a guitar', 'Sofia · 13 · Italy · has got a brother and a sister · has got a bike', 'Omar · 12 · Egypt · has got two brothers · has got a cat', 'Emma · 14 · Ireland · has got a sister · has got a camera'] },
                    { heading: 'Question starters', kind: 'box', items: ['Are you …?', 'Is your name …?', 'Have you got …?', 'Where are you from?', 'How old are you?'] },
                ],
            },
        },
        {
            id: 'vocabulary', title: 'Can you …? Sports centre challenge', focus: 'Vocabulary', languagePoint: 'can; sports and activities',
            format: 'Find someone who + team tally', interaction: 'Whole class mingle', minutes: 15, lesson: 'Vocabulary',
            aim: 'Students ask Can you …? about sports and activities and report results.',
            prep: ['One sheet per student.'],
            language: ['Can you swim? – Yes, I can. / No, I can’t.', 'Can you play chess? – Yes, I can.', 'Leila can ride a horse.'],
            steps: [
                'Mime sports and activities. Students shout the word.',
                'Students mingle and find a different person for each activity.',
                'The first student with eight names says “Stop!” and reports: “Leila can ride a horse.”',
            ],
            icqs: [['Same person for every activity?', 'No, a different person.'], ['How many names to win?', 'Eight.'], ['Report with “can” or “can’t”?', 'Can.']],
            worksheet: {
                title: 'Sports centre challenge',
                instructions: 'Find someone who can … Write their name.',
                sections: [
                    { heading: 'Find someone who can …', kind: 'table', columns: ['Activity', 'Name'], rows: [['swim 1 km', ''], ['ride a horse', ''], ['play chess', ''], ['do karate', ''], ['skateboard', ''], ['play table tennis', ''], ['dance', ''], ['ski', '']] },
                ],
            },
        },
        {
            id: 'culture', title: 'Join the club! Membership desk', focus: 'Functional language', languagePoint: 'Introductions; asking for sports centre membership',
            format: 'Role-play', interaction: 'Pairs', minutes: 15, lesson: 'Culture & project',
            aim: 'Students introduce themselves and complete a sports centre membership form.',
            prep: ['Membership forms; role cards.'],
            language: ['Hello. Can I join the sports centre, please?', 'What’s your name? How do you spell it?', 'What’s your address? What’s your phone number?', 'What sports can you do?'],
            steps: [
                'Review spelling the alphabet and saying phone numbers.',
                'A is the receptionist, B wants to join. A asks the questions and fills in the form.',
                'Swap. Check the forms together: are the spellings correct?',
            ],
            icqs: [['Who fills in the form?', 'The receptionist.'], ['Spell your name: yes or no?', 'Yes.'], ['Swap at the end: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Sports centre membership',
                instructions: 'Receptionist: ask the questions and complete the form.',
                sections: [
                    { heading: 'Membership form', kind: 'table', columns: ['', ''], rows: [['First name', ''], ['Surname', ''], ['Age', ''], ['Address', ''], ['Phone number', ''], ['Sports', '']] },
                    { heading: 'Questions', kind: 'box', items: ['What’s your name?', 'How do you spell it?', 'How old are you?', 'What’s your address?', 'What’s your phone number?', 'What sports can you do?'] },
                ],
            },
        },
    ],
    1: [
        {
            id: 'grammar', title: 'How often do you …? Survey', focus: 'Grammar', languagePoint: 'Present simple questions; adverbs of frequency',
            format: 'Class survey and bar chart', interaction: 'Groups', minutes: 20, lesson: 'Grammar',
            aim: 'Students ask present simple questions and report with adverbs of frequency.',
            prep: ['Survey sheets.'],
            language: ['How often do you tidy your room? – I usually tidy it on Saturday.', 'Do you ever cook dinner? – No, I never cook.', 'Three people always make their bed.'],
            steps: [
                'Draw a scale: always – usually – often – sometimes – never. Show where the adverb goes (before the main verb, after be).',
                'Each group takes two household jobs and asks the whole class.',
                'Groups make a bar chart and report three sentences.',
            ],
            icqs: [['Adverb before or after “tidy”?', 'Before.'], ['“I am … late”: before or after “am”?', 'After.'], ['How many sentences in the report?', 'Three.']],
            worksheet: {
                title: 'Household jobs survey',
                instructions: 'Ask your classmates. Count the answers. Report.',
                sections: [
                    { heading: 'Survey', kind: 'table', columns: ['Job', 'always', 'usually', 'sometimes', 'never'], rows: [['make your bed', '', '', '', ''], ['tidy your room', '', '', '', ''], ['wash the dishes', '', '', '', ''], ['cook dinner', '', '', '', ''], ['take out the rubbish', '', '', '', '']] },
                    { heading: 'Our report', kind: 'lines', lines: 3 },
                ],
            },
        },
        {
            id: 'vocabulary', title: 'Date dash: festivals race', focus: 'Vocabulary', languagePoint: 'Ordinal numbers; months; dates',
            format: 'Team race', interaction: 'Teams', minutes: 15, lesson: 'Vocabulary',
            aim: 'Students say and write dates with ordinal numbers.',
            prep: ['Festival cards; mini whiteboards.'],
            language: ['first, second, third, twenty-first, thirty-first', 'It’s on the fourteenth of February.', 'When’s your birthday? – It’s on the third of May.'],
            steps: [
                'Drill ordinals, especially 1st, 2nd, 3rd, 21st, 22nd, 31st.',
                'Read a festival. Teams write the date in words and say it: “the fourteenth of February”.',
                'Then students line up in order of birthday, asking only in English.',
            ],
            icqs: [['1st: “one” or “first”?', 'First.'], ['Write the date in numbers or words?', 'Words.'], ['Birthday line: speak your language?', 'No, English only.']],
            worksheet: {
                title: 'Date dash',
                instructions: 'Write the dates in words.',
                sections: [
                    { heading: 'Festivals', kind: 'list', items: ['Valentine’s Day: 14/2', 'Halloween: 31/10', 'Bonfire Night: 5/11', 'New Year’s Day: 1/1', 'Christmas Day: 25/12', 'My birthday: ___'] },
                ],
                answerKey: ['the fourteenth of February', 'the thirty-first of October', 'the fifth of November', 'the first of January', 'the twenty-fifth of December'],
            },
        },
        {
            id: 'culture', title: 'Project: A Year in my Life', focus: 'Grammar', languagePoint: 'Present simple; dates; festivals',
            format: 'Poster project and gallery walk', interaction: 'Individual, then whole class', minutes: 25, lesson: 'Culture & project',
            aim: 'Students describe important days in their year using the present simple and dates.',
            prep: ['A3 paper; coloured pens.'],
            language: ['On the first of January, we visit my grandparents.', 'In July, we usually go to the beach.', 'My favourite day is … because …'],
            steps: [
                'Show a model poster: 12 months, one important day for some months, one sentence each.',
                'Students make their poster with six sentences.',
                'Gallery walk: students read and write one question on a sticky note for each poster.',
            ],
            icqs: [['How many sentences?', 'Six.'], ['Present simple or past simple?', 'Present simple.'], ['Write a question for other posters: yes or no?', 'Yes.']],
            worksheet: {
                title: 'A Year in my Life',
                instructions: 'Plan your poster. Write six sentences.',
                sections: [
                    { heading: 'Plan', kind: 'table', columns: ['Date', 'What do you do?'], rows: [['', ''], ['', ''], ['', ''], ['', ''], ['', ''], ['', '']] },
                    { heading: 'My favourite day is … because …', kind: 'lines', lines: 2 },
                ],
            },
        },
    ],
    2: [
        {
            id: 'grammar', title: 'Safari webcam', focus: 'Grammar', languagePoint: 'Present continuous v. present simple',
            format: 'Picture comparison', interaction: 'Pairs', minutes: 15, lesson: 'Grammar',
            aim: 'Students contrast what animals are doing now with what they usually do.',
            prep: ['“Webcam” picture cards and animal fact cards.'],
            language: ['Look! The lion is sleeping.', 'Lions usually hunt at night.', 'The elephant isn’t eating. It’s drinking.'],
            steps: [
                'Show: now / at the moment → present continuous; usually / every day → present simple.',
                'A looks at a webcam picture and says what the animal is doing now. B reads the fact card and says what it usually does.',
                'Pairs write two sentences for each animal.',
            ],
            icqs: [['“At the moment”: is sleeping or sleeps?', 'Is sleeping.'], ['“Usually”: hunt or are hunting?', 'Hunt.'], ['How many sentences per animal?', 'Two.']],
            worksheet: {
                title: 'Safari webcam',
                instructions: 'Write what the animal is doing now and what it usually does.',
                sections: [
                    { heading: 'Webcam (now)', kind: 'cards', items: ['lion: sleep', 'elephant: drink', 'monkey: eat a banana', 'crocodile: swim', 'giraffe: run'] },
                    { heading: 'Facts (usually)', kind: 'cards', items: ['Lions hunt at night.', 'Elephants eat grass and leaves.', 'Monkeys live in trees.', 'Crocodiles lie in the sun.', 'Giraffes eat leaves from tall trees.'] },
                    { heading: 'Complete', kind: 'list', items: ['The lion ___ (sleep) now. Lions ___ (hunt) at night.', 'The crocodile ___ (swim) now. Crocodiles usually ___ (lie) in the sun.'] },
                ],
                answerKey: ['is sleeping, hunt', 'is swimming, lie'],
            },
        },
        {
            id: 'vocabulary', title: 'Zoo rules: must and mustn’t', focus: 'Grammar', languagePoint: 'must / mustn’t; farm and wild animals',
            format: 'Rule-writing competition', interaction: 'Groups', minutes: 15, lesson: 'Vocabulary',
            aim: 'Students use animal words and must / mustn’t to write zoo and farm rules.',
            prep: ['Picture cards of farm and wild animals; A3 paper.'],
            language: ['You must close the gate.', 'You mustn’t feed the animals.', 'You mustn’t touch the snakes.'],
            steps: [
                'Sort animal cards into farm animals and wild animals against the clock.',
                'Show: must (necessary), mustn’t (not allowed).',
                'Groups write six rules for a zoo or farm and make a sign. The best sign wins.',
            ],
            icqs: [['Not allowed: must or mustn’t?', 'Mustn’t.'], ['How many rules?', 'Six.'], ['A cow: farm or wild?', 'Farm.']],
            worksheet: {
                title: 'Zoo and farm rules',
                instructions: 'Sort the animals. Then write six rules.',
                sections: [
                    { heading: 'Animals', kind: 'cards', items: ['cow', 'sheep', 'goat', 'horse', 'hen', 'pig', 'lion', 'snake', 'crocodile', 'gorilla', 'kangaroo', 'parrot'] },
                    { heading: 'Our rules', kind: 'list', items: ['You must ___.', 'You must ___.', 'You mustn’t ___.', 'You mustn’t ___.', 'You ___.', 'You ___.'] },
                ],
                answerKey: ['Farm: cow, sheep, goat, horse, hen, pig.', 'Wild: lion, snake, crocodile, gorilla, kangaroo, parrot.'],
            },
        },
        {
            id: 'culture', title: 'Project: Animal fact file', focus: 'Grammar', languagePoint: 'Present simple; subject and object pronouns',
            format: 'Fact file and quiz', interaction: 'Pairs', minutes: 25, lesson: 'Culture & project',
            aim: 'Students write a fact file about an animal and quiz another pair, using pronouns to avoid repetition.',
            prep: ['Animal fact files or books; A4 card.'],
            language: ['It lives in Africa. People hunt it for its horn.', 'They eat leaves. We can see them in national parks.', 'Is it a mammal?'],
            steps: [
                'Show how pronouns replace nouns: The rhino → It; the rhinos → them.',
                'Pairs write a fact file: where it lives, what it eats, its size and one problem it has.',
                'Pairs read their file without the name. Others guess the animal.',
            ],
            icqs: [['Say the animal’s name?', 'No.'], ['“The rhinos” → they or it?', 'They.'], ['How many facts?', 'Four.']],
            worksheet: {
                title: 'Animal fact file',
                instructions: 'Write a fact file. Use pronouns.',
                sections: [
                    { heading: 'Fact file', kind: 'table', columns: ['', ''], rows: [['Animal', ''], ['Where does it live?', ''], ['What does it eat?', ''], ['How big is it?', ''], ['One problem', '']] },
                    { heading: 'Pronouns', kind: 'box', items: ['I – me', 'you – you', 'he – him', 'she – her', 'it – it', 'we – us', 'they – them'] },
                ],
            },
        },
    ],
    3: [
        {
            id: 'grammar', title: 'Holiday alibi', focus: 'Grammar', languagePoint: 'Past simple: questions and short answers',
            format: 'Alibi game', interaction: 'Groups', minutes: 20, lesson: 'Grammar',
            aim: 'Students ask and answer past simple questions to find differences in two stories.',
            prep: ['None.'],
            language: ['Where did you go? – We went to the beach.', 'Did you take a taxi? – No, we didn’t.', 'What time did you arrive?'],
            steps: [
                'Two students are “suspects”. They leave the room and agree a holiday story: where they went, how they travelled, what they did.',
                'The class are detectives and write eight questions.',
                'The suspects come in one at a time. Detectives ask the same questions.',
                'Find three differences: the alibi is false!',
            ],
            icqs: [['Suspects come in together or one at a time?', 'One at a time.'], ['How many questions?', 'Eight.'], ['How many differences to win?', 'Three.']],
            worksheet: {
                title: 'Holiday alibi',
                instructions: 'Write the questions. Note both answers.',
                sections: [
                    { heading: 'Questions', kind: 'table', columns: ['Question', 'Suspect 1', 'Suspect 2'], rows: [['Where did you go?', '', ''], ['How did you travel?', '', ''], ['Where did you stay?', '', ''], ['What did you eat?', '', ''], ['', '', ''], ['', '', ''], ['', '', ''], ['', '', '']] },
                ],
            },
        },
        {
            id: 'vocabulary', title: 'Holiday disaster story chain', focus: 'Vocabulary', languagePoint: 'Holiday problems; irregular past forms',
            format: 'Story chain', interaction: 'Groups of four', minutes: 15, lesson: 'Vocabulary',
            aim: 'Students tell a holiday disaster story using irregular past forms and holiday problem phrases.',
            prep: ['Problem cards, one set per group.'],
            language: ['We missed the bus.', 'I lost my passport.', 'It rained every day.', 'My sister got sunburnt.', 'Then … / After that … / In the end, …'],
            steps: [
                'Quick quiz: say the past form (go – went, lose – lost, eat – ate).',
                'Groups turn over a card and add a sentence to the story with that problem.',
                'The group with the funniest story tells it to the class.',
            ],
            icqs: [['Present or past?', 'Past.'], ['One sentence per card: yes or no?', 'Yes.'], ['Lose → ?', 'Lost.']],
            worksheet: {
                title: 'Holiday disasters',
                instructions: 'Make a story. Use every card.',
                sections: [
                    { heading: 'Problems', kind: 'cards', items: ['miss the bus', 'lose a passport', 'rain every day', 'get sunburnt', 'forget the tickets', 'eat bad food', 'the hotel was dirty', 'break a camera'] },
                    { heading: 'Past forms', kind: 'list', items: ['go → ___', 'lose → ___', 'eat → ___', 'forget → ___', 'break → ___', 'get → ___'] },
                ],
                answerKey: ['went', 'lost', 'ate', 'forgot', 'broke', 'got'],
            },
        },
        {
            id: 'culture', title: 'Project: Best and worst holiday', focus: 'Grammar', languagePoint: 'Past simple; phrases with at, in, on',
            format: 'Holiday presentation', interaction: 'Individual, then groups', minutes: 25, lesson: 'Culture & project',
            aim: 'Students write and present a short holiday report with time and place phrases.',
            prep: ['Paper; photos or drawings (optional).'],
            language: ['In August, we went to the mountains.', 'On the first day, we went on a boat trip.', 'At night, we played cards.', 'It was the best holiday because …'],
            steps: [
                'Sort time phrases: at night / at the weekend; in August / in the morning; on Monday / on the first day.',
                'Students write six sentences about a real or imaginary holiday.',
                'In groups, students present. The group votes for the best and worst holiday.',
            ],
            icqs: [['“August”: in, on or at?', 'In.'], ['“Monday”: in, on or at?', 'On.'], ['How many sentences?', 'Six.']],
            worksheet: {
                title: 'My holiday',
                instructions: 'Complete with at, in, on. Then write about your holiday.',
                sections: [
                    { heading: 'Complete', kind: 'list', items: ['___ August', '___ night', '___ Monday', '___ the morning', '___ the first day', '___ the weekend'] },
                    { heading: 'My holiday', kind: 'lines', lines: 6 },
                ],
                answerKey: ['in', 'at', 'on', 'in', 'on', 'at'],
            },
        },
    ],
};

export const project2: BookActivities = { ...project2Part1, ...project2Part2 };
