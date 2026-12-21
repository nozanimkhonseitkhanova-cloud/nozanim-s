import type { BookActivities } from '../types';

// Project 1 (Teens 1), Units 1–3. Beginners, about 10–12. In Project 1 the Introduction is Unit 1.
// Student-facing language stays within what each unit teaches.

export const project1Part1: BookActivities = {
    1: [
        {
            id: 'grammar', title: 'Classroom commands race', focus: 'Grammar', languagePoint: 'Imperatives; a / an; plurals',
            format: 'Team action race', interaction: 'Teams', minutes: 15, lesson: 'Grammar',
            aim: 'Students follow and give classroom instructions, and use a / an and plurals with classroom objects.',
            prep: ['Classroom objects on each team’s desk (pens, a book, an eraser, rulers, an apple).'],
            language: ['Stand up. / Sit down. / Open your book. / Don’t talk.', 'Show me a pen. Show me an eraser.', 'Show me three pencils.'],
            steps: [
                'Say and mime instructions: stand up, sit down, open your book, close your book, listen, don’t talk.',
                'Show a and an: a pen, a book; an apple, an eraser (a, e, i, o, u → an).',
                'Race: say “Show me an eraser!” or “Show me three pens!” The first team to hold up the right thing wins a point.',
                'Students take turns to give the instructions.',
            ],
            icqs: [['“Eraser”: a or an?', 'An.'], ['One pen, two …?', 'Pens.'], ['First team wins a point: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Classroom commands',
                instructions: 'Write a or an. Then write the plurals.',
                sections: [
                    { heading: 'a or an?', kind: 'list', items: ['___ pen', '___ apple', '___ book', '___ eraser', '___ umbrella', '___ desk'] },
                    { heading: 'Plurals', kind: 'list', items: ['one pen → two ___', 'one box → three ___', 'one book → four ___', 'one bus → two ___'] },
                ],
                answerKey: ['a, an, a, an, an, a', 'pens, boxes, books, buses'],
            },
        },
        {
            id: 'vocabulary', title: 'Fizz Buzz and phone numbers', focus: 'Vocabulary', languagePoint: 'Numbers 1–100; the alphabet',
            format: 'Counting game and dictation', interaction: 'Whole class, then pairs', minutes: 15, lesson: 'Vocabulary',
            aim: 'Students say numbers 1–100 fluently and spell names and say phone numbers.',
            prep: ['Number cards; spelling cards.'],
            language: ['What’s your phone number? – It’s 0-7-7-5 …', 'How do you spell it? – S-A-R-A.', 'twelve, twenty, thirty, forty-five, a hundred'],
            steps: [
                'Fizz Buzz: count round the class. Say “Fizz” for numbers with 3 (3, 6, 9 …) and “Buzz” for numbers with 5. A mistake? Sit down.',
                'Pairs: A reads a name and phone number card. B writes it.',
                'Check together. Swap cards.',
            ],
            icqs: [['Number 6: say “six” or “Fizz”?', 'Fizz.'], ['Number 10: say “ten” or “Buzz”?', 'Buzz.'], ['Who writes, A or B?', 'B.']],
            worksheet: {
                title: 'Numbers and spelling',
                instructions: 'Listen to your partner. Write the names and phone numbers.',
                sections: [
                    { heading: 'Cards for A', kind: 'cards', items: ['MAX JONES · 07723 418 690', 'LUCY BROWN · 07519 362 004', 'OMAR KHAN · 07961 275 883', 'ANNA WHITE · 07408 150 726'] },
                    { heading: 'B writes', kind: 'table', columns: ['Name', 'Phone number'], rows: [['', ''], ['', ''], ['', ''], ['', '']] },
                    { heading: 'Write the numbers in words', kind: 'list', items: ['13', '30', '45', '78', '100'] },
                ],
                answerKey: ['thirteen', 'thirty', 'forty-five', 'seventy-eight', 'a hundred'],
            },
        },
        {
            id: 'culture', title: 'There are ten in the picture', focus: 'Grammar', languagePoint: 'There is / There are; numbers; plurals',
            format: 'Picture memory game', interaction: 'Pairs', minutes: 15, lesson: 'Culture & project',
            aim: 'Students describe a picture with There is / There are and numbers.',
            prep: ['Classroom picture (one per pair); a timer.'],
            language: ['There’s a cat.', 'There are ten pencils.', 'Is there a clock? – Yes, there is. / No, there isn’t.'],
            steps: [
                'Sing There were ten in the bed. Show the number going down each time.',
                'Show: There’s + one thing; There are + plurals.',
                'Pairs look at the picture for one minute, then turn it over.',
                'They write sentences from memory. One point for each correct sentence.',
            ],
            icqs: [['One cat: there is or there are?', 'There is.'], ['Ten pencils: there is or there are?', 'There are.'], ['Look at the picture when you write?', 'No.']],
            worksheet: {
                title: 'There is / There are',
                instructions: 'Look at the picture for one minute. Then write.',
                sections: [
                    { heading: 'In the picture', kind: 'box', items: ['1 teacher', '12 students', '1 clock', '3 windows', '1 dog', '20 books', '2 bags', '1 computer'] },
                    { heading: 'Complete', kind: 'list', items: ['There ___ a teacher.', 'There ___ twelve students.', 'There ___ a dog.', 'There ___ three windows.'] },
                    { heading: 'My sentences', kind: 'lines', lines: 5 },
                ],
                answerKey: ['is', 'are', 'is', 'are'],
            },
        },
    ],
    2: [
        {
            id: 'grammar', title: 'I’m not from Australia!', focus: 'Grammar', languagePoint: 'be: affirmative, negative and questions; countries',
            format: 'Identity card guessing game', interaction: 'Whole class mingle', minutes: 15, lesson: 'Grammar',
            aim: 'Students ask and answer questions with be about countries and ages.',
            prep: ['Identity cards with a name, country and age.'],
            language: ['Are you from Australia? – No, I’m not. I’m from Brazil.', 'Is he from Spain? – Yes, he is.', 'How old are you? – I’m twelve.'],
            steps: [
                'Show countries on a map. Drill the names.',
                'Show long and short forms: I am → I’m, he is → he’s, you are not → you aren’t.',
                'Each student takes an identity card. They mingle and find the student from each country on the sheet.',
                'Report: “Ana is from Mexico. She isn’t from Spain.”',
            ],
            icqs: [['“I am” short form?', 'I’m.'], ['Question: “Are you …?” or “You are …?”', 'Are you …?'], ['Show your card?', 'No.']],
            worksheet: {
                title: 'Where are you from?',
                instructions: 'Find the students. Then complete the sentences.',
                sections: [
                    { heading: 'Identity cards', kind: 'cards', items: ['Ana · Mexico · 12', 'Tom · Australia · 11', 'Yuki · Japan · 13', 'Leo · Italy · 12', 'Sara · Egypt · 11', 'Jack · the USA · 13'] },
                    { heading: 'Find the student from …', kind: 'table', columns: ['Country', 'Name'], rows: [['Mexico', ''], ['Australia', ''], ['Japan', ''], ['Italy', ''], ['Egypt', ''], ['the USA', '']] },
                    { heading: 'Complete', kind: 'list', items: ['Tom ___ from Australia.', 'Yuki ___ from Spain. She’s from Japan.', '___ you from Italy? – No, I ___.'] },
                ],
                answerKey: ['is', 'isn’t', 'Are, ’m not'],
            },
        },
        {
            id: 'vocabulary', title: 'Whose is this? Family tree', focus: 'Vocabulary', languagePoint: 'Family; possessive adjectives; possessive ’s',
            format: 'Family tree information gap', interaction: 'Pairs', minutes: 20, lesson: 'Vocabulary',
            aim: 'Students talk about family members with possessive adjectives and ’s.',
            prep: ['Family tree A and B (different names missing).'],
            language: ['Who’s Kate? – She’s Tom’s sister.', 'What’s his father’s name? – His name is David.', 'Whose is this bag? – It’s Kate’s.'],
            steps: [
                'Teach family words: mother, father, sister, brother, grandmother, grandfather, aunt, uncle, cousin.',
                'Show my, your, his, her, our, their and ’s (Tom’s sister).',
                'Pairs ask and answer to complete their family trees.',
                'Play “Whose is this?” with real classroom things.',
            ],
            icqs: [['Tom has a sister. She is Tom___ sister?', 'Tom’s.'], ['A boy → his or her?', 'His.'], ['Show your tree to your partner?', 'No.']],
            worksheet: {
                title: 'Family tree',
                instructions: 'Ask your partner. Complete the family tree.',
                sections: [
                    { heading: 'Student A', kind: 'box', items: ['Grandparents: Peter + ?', 'Parents: David + Jane', 'Children: Tom (12), ? (9)', 'Uncle: ?'] },
                    { heading: 'Student B', kind: 'box', items: ['Grandparents: ? + Mary', 'Parents: ? + Jane', 'Children: Tom (12), Kate (9)', 'Uncle: Sam'] },
                    { heading: 'Complete', kind: 'list', items: ['Kate is ___ sister. (Tom)', 'Jane is ___ mother. (Tom and Kate → their)', 'Jane is Tom’s ___.', 'Sam is ___ uncle. (Kate → her)'] },
                ],
                answerKey: ['Tom’s', 'their', 'mother', 'her'],
            },
        },
        {
            id: 'culture', title: 'New students: radio interviews', focus: 'Grammar', languagePoint: 'Yes / No and Wh- questions; days of the week',
            format: 'Radio show role-play', interaction: 'Pairs', minutes: 15, lesson: 'Culture & project',
            aim: 'Students ask Wh- questions to interview a “new student” and introduce them.',
            prep: ['New student role cards.'],
            language: ['What’s your name? Where are you from? How old are you?', 'What’s your address?', 'Is your party on Saturday? – Yes, it is.', 'This is Leo. He’s from Italy.'],
            steps: [
                'Teach the days of the week with a chant.',
                'A is the radio presenter, B a new student. A asks five questions.',
                'A introduces B to the class: “This is …”.',
            ],
            icqs: [['How many questions?', 'Five.'], ['Who asks the questions?', 'A.'], ['Introduce with “This is …”: yes or no?', 'Yes.']],
            worksheet: {
                title: 'New students',
                instructions: 'Interview the new student. Then introduce him or her.',
                sections: [
                    { heading: 'Role cards', kind: 'cards', items: ['Leo · Italy · 12 · 14 Park Road · Monday', 'Mei · China · 11 · 8 High Street · Friday', 'Carlos · Spain · 13 · 21 Green Lane · Sunday', 'Amira · Egypt · 12 · 5 King Street · Wednesday'] },
                    { heading: 'Questions', kind: 'box', items: ['What’s your name?', 'Where are you from?', 'How old are you?', 'What’s your address?', 'Is your party on …?'] },
                    { heading: 'This is …', kind: 'lines', lines: 3 },
                ],
            },
        },
    ],
    3: [
        {
            id: 'grammar', title: 'Game: I’ve got …', focus: 'Grammar', languagePoint: 'have got: affirmative, negative, questions; possessions',
            format: 'Card collecting game', interaction: 'Groups of four', minutes: 15, lesson: 'Grammar',
            aim: 'Students ask and answer with have got / has got to collect sets of possessions.',
            prep: ['Possession picture cards (four of each item) per group.'],
            language: ['Have you got a games console? – Yes, I have. / No, I haven’t.', 'I’ve got a radio. She hasn’t got a camera.'],
            steps: [
                'Teach possessions: games console, television, radio, camera, laptop, mobile phone, bike, watch.',
                'Deal five cards each. Students ask: “Have you got a …?”. Yes → take the card. No → next player.',
                'Collect four of the same: a set! The player with most sets wins.',
            ],
            icqs: [['“He” → have got or has got?', 'Has got.'], ['Answer “No” → whose turn?', 'The next player’s.'], ['How many cards in a set?', 'Four.']],
            worksheet: {
                title: 'I’ve got …',
                instructions: 'Play the game. Then complete the sentences.',
                sections: [
                    { heading: 'Cards', kind: 'cards', items: ['games console', 'television', 'radio', 'camera', 'laptop', 'mobile phone', 'bike', 'watch'] },
                    { heading: 'Complete', kind: 'list', items: ['I ___ got a bike.', 'My brother ___ got a laptop.', '___ you got a camera? – No, I ___.', 'She ___ got a watch. (negative)'] },
                ],
                answerKey: ['have / ’ve', 'has / ’s', 'Have, haven’t', 'hasn’t'],
            },
        },
        {
            id: 'vocabulary', title: 'My pet: big black dog', focus: 'Vocabulary', languagePoint: 'Adjectives; position of adjectives; pets',
            format: 'Describe and draw', interaction: 'Pairs', minutes: 15, lesson: 'Vocabulary',
            aim: 'Students describe pets with adjectives before the noun.',
            prep: ['Pet picture cards; blank paper.'],
            language: ['I’ve got a small white cat.', 'It’s got long ears.', 'Have you got a pet? – Yes, I have. It’s a hamster.', 'big, small, long, short, black, white, fat, old, young'],
            steps: [
                'Show: adjective before the noun (a black dog, not a dog black); after be (The dog is black).',
                'A describes a pet card. B draws it.',
                'Compare the drawing and the card. Swap.',
            ],
            icqs: [['“A dog black” or “a black dog”?', 'A black dog.'], ['Who draws, A or B?', 'B.'], ['Show the card first?', 'No.']],
            worksheet: {
                title: 'Describe and draw',
                instructions: 'Describe your pet card. Your partner draws it.',
                sections: [
                    { heading: 'Pet cards', kind: 'cards', items: ['a big black dog with short ears', 'a small white cat with a long tail', 'a fat brown hamster', 'a green parrot with a red head', 'an old grey rabbit with long ears'] },
                    { heading: 'Put the words in order', kind: 'list', items: ['dog / I’ve / a / got / small', 'a / cat / she’s / black / got', 'got / long / it’s / tail / a'] },
                ],
                answerKey: ['I’ve got a small dog.', 'She’s got a black cat.', 'It’s got a long tail.'],
            },
        },
        {
            id: 'culture', title: 'Our school timetable', focus: 'Vocabulary', languagePoint: 'School subjects; have got; days of the week',
            format: 'Timetable comparison', interaction: 'Pairs', minutes: 20, lesson: 'Culture & project',
            aim: 'Students compare school timetables using school subjects and have got.',
            prep: ['An English school timetable; blank timetables.'],
            language: ['We’ve got Maths on Monday.', 'Have you got Art on Friday? – No, we haven’t.', 'My favourite subject is Science.'],
            steps: [
                'Teach school subjects: Maths, English, Science, History, Geography, Art, Music, PE, IT.',
                'Students fill in their own school timetable for two days.',
                'Pairs compare their timetable with Joe’s English timetable and find three differences.',
            ],
            icqs: [['How many differences?', 'Three.'], ['“We” → have got or has got?', 'Have got.'], ['Fill in how many days?', 'Two.']],
            worksheet: {
                title: 'School timetables',
                instructions: 'Complete your timetable. Compare with Joe’s.',
                sections: [
                    { heading: 'Joe’s timetable (England)', kind: 'table', columns: ['', 'Monday', 'Tuesday'], rows: [['9.00', 'Maths', 'English'], ['10.00', 'Science', 'PE'], ['11.30', 'History', 'Art'], ['1.30', 'Music', 'Geography']] },
                    { heading: 'My timetable', kind: 'table', columns: ['', 'Monday', 'Tuesday'], rows: [['', '', ''], ['', '', ''], ['', '', ''], ['', '', '']] },
                    { heading: 'Differences', kind: 'lines', lines: 3 },
                ],
            },
        },
    ],
};
