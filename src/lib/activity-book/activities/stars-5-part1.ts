import type { BookActivities } from '../types';

// Academy Stars 5, units 1–5 (A2 Flyers, children about 10–11).

export const stars5Part1: BookActivities = {
    1: [
        {
            id: 'grammar', title: 'Interrupted! Emergency storyboard', focus: 'Grammar', languagePoint: 'Past continuous with past simple',
            format: 'Storyboard matching and retelling', interaction: 'Pairs', minutes: 20, lesson: 'Grammar',
            aim: 'Children use the past continuous for a longer action and the past simple for a sudden event.',
            prep: ['Print the storyboard halves (one set per pair).'],
            language: ['He was feeding the elephant when it escaped.', 'We were having lunch when the fire alarm rang.'],
            steps: [
                'Draw a timeline: a long wavy line (was feeding) and a sudden X (escaped). Say the model sentence.',
                'Pairs match the background actions to the sudden events.',
                'They join them with when and write the sentences.',
                'Pairs choose one sentence and act it out. The class says the sentence.',
            ],
            icqs: [['Long action: past continuous or past simple?', 'Past continuous.'], ['Sudden event: “was ringing” or “rang”?', 'Rang.'], ['Join with “when”: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Interrupted!',
                instructions: 'Match and join the halves with when.',
                sections: [
                    { heading: 'Background actions', kind: 'list', items: ['The zookeeper was feeding the elephant …', 'We were having lunch …', 'Sara was crossing the road …', 'The firefighters were sleeping …'] },
                    { heading: 'Sudden events', kind: 'box', items: ['… when a car didn’t stop.', '… when it escaped.', '… when the phone rang.', '… when the fire alarm rang.'] },
                ],
                answerKey: ['The zookeeper was feeding the elephant when it escaped.', 'We were having lunch when the fire alarm rang.', 'Sara was crossing the road when a car didn’t stop.', 'The firefighters were sleeping when the phone rang.'],
            },
        },
        {
            id: 'language', title: 'When or while? Alarm interviews', focus: 'Grammar', languagePoint: 'when and while',
            format: 'Find someone who', interaction: 'Whole class mingle', minutes: 15, lesson: 'Language in use',
            aim: 'Children ask What were you doing when …? and answer with while / when.',
            prep: ['One sheet per child.'],
            language: ['What were you doing when the alarm rang? – I was painting.', 'It rang while I was painting.'],
            steps: [
                'Show the difference: when + past simple (short); while + past continuous (long).',
                'Imagine: yesterday the school alarm rang at 10:15. Each child secretly decides what they were doing.',
                'Children mingle and ask. They write two notes for each person.',
                'Children report with while: “The alarm rang while Ali was reading.”',
            ],
            icqs: [['After “while”: long or short action?', 'Long.'], ['Decide your action secretly: yes or no?', 'Yes.'], ['Report with “when” or “while”?', 'While.']],
            worksheet: {
                title: 'Alarm interviews',
                instructions: 'Ask: What were you doing when the alarm rang?',
                sections: [
                    { heading: 'Notes', kind: 'table', columns: ['Name', 'What were they doing?'], rows: [['', ''], ['', ''], ['', ''], ['', ''], ['', '']] },
                    { heading: 'Complete with when or while', kind: 'list', items: ['The alarm rang ___ I was painting.', 'I was reading ___ the lights went out.', '___ we were playing, it started to rain.'] },
                ],
                answerKey: ['while', 'when', 'While'],
            },
        },
        {
            id: 'vocabulary', title: 'How did you feel? -ed / -ing faces', focus: 'Vocabulary', languagePoint: 'Adjectives with -ing / -ed; express feelings',
            format: 'Feelings dice and mini stories', interaction: 'Groups of four', minutes: 15, lesson: 'Speaking',
            aim: 'Children choose -ed for feelings and -ing for things that cause feelings.',
            prep: ['Adjective cards (frightened / frightening, bored / boring, surprised / surprising, excited / exciting, tired / tiring, worried / worrying).'],
            language: ['The storm was frightening. I was frightened.', 'The film was boring, so I was bored.', 'I felt really worried.'],
            steps: [
                'Show: frightening (the thing) / frightened (the person). Mime both.',
                'Groups turn over a card and tell a 2-sentence emergency story using both forms.',
                'The group checks: thing → -ing, person → -ed.',
                'Each group shares the best story.',
            ],
            icqs: [['How you feel: -ed or -ing?', '-ed.'], ['The storm: frightened or frightening?', 'Frightening.'], ['Tell a story with one form or both?', 'Both.']],
            worksheet: {
                title: '-ed or -ing?',
                instructions: 'Circle the correct adjective.',
                sections: [
                    { heading: 'Circle', kind: 'list', items: ['The storm was frightened / frightening.', 'I was bored / boring in the car.', 'The news was surprised / surprising.', 'We were excited / exciting about the trip.', 'The walk was tired / tiring.'] },
                ],
                answerKey: ['frightening', 'bored', 'surprising', 'excited', 'tiring'],
            },
        },
    ],
    2: [
        {
            id: 'grammar', title: 'Then and now: life in 1900', focus: 'Grammar', languagePoint: 'used to / didn’t use to',
            format: 'Picture comparison and quiz', interaction: 'Pairs', minutes: 15, lesson: 'Grammar',
            aim: 'Children compare past and present life with used to and didn’t use to.',
            prep: ['Two pictures: a street in 1900 and a street today.'],
            language: ['People used to travel by horse.', 'Children didn’t use to have phones.', 'He used to be an actor.'],
            steps: [
                'Show the two pictures. Say: “People used to travel by horse. Now they drive cars.”',
                'Show used to + verb and didn’t use to + verb.',
                'Pairs write six differences.',
                'Quiz: read a sentence. Teams say “True” or “False” about 1900.',
            ],
            icqs: [['Past habits: “used to” or “use to”?', 'Used to.'], ['Negative: “didn’t used to” or “didn’t use to”?', 'Didn’t use to.'], ['Write how many differences?', 'Six.']],
            worksheet: {
                title: 'Life in 1900',
                instructions: 'Write six differences with used to / didn’t use to.',
                sections: [
                    { heading: 'Ideas', kind: 'box', items: ['travel by horse', 'cook on a fire', 'write letters', 'have electricity', 'watch TV', 'work in factories'] },
                    { heading: 'My sentences', kind: 'lines', lines: 6 },
                ],
            },
        },
        {
            id: 'language', title: 'Did you use to …? Childhood interviews', focus: 'Grammar', languagePoint: 'Questions with used to',
            format: 'Interview and report', interaction: 'Pairs', minutes: 15, lesson: 'Language in use',
            aim: 'Children ask and answer questions with Did you use to …? and Where did you use to …?',
            prep: ['Question prompts.'],
            language: ['Did you use to have a teddy? – Yes, I did.', 'Where did you use to live?', 'What did you use to eat for breakfast?'],
            steps: [
                'Children ask you questions about your childhood.',
                'Pairs interview each other with six questions.',
                'Each child writes a short paragraph about the partner.',
                'Volunteers read a paragraph. The class guesses who it is.',
            ],
            icqs: [['Question: “Did you used to” or “Did you use to”?', 'Did you use to.'], ['Write about you or your partner?', 'My partner.'], ['Say the name when you read?', 'No.']],
            worksheet: {
                title: 'Childhood interviews',
                instructions: 'Interview your partner. Write a paragraph.',
                sections: [
                    { heading: 'Questions', kind: 'list', items: ['Where did you use to live?', 'Did you use to have a favourite toy?', 'What did you use to eat for breakfast?', 'Did you use to be afraid of anything?', 'What games did you use to play?', 'Did you use to watch cartoons?'] },
                    { heading: 'My partner used to …', kind: 'lines', lines: 5 },
                ],
            },
        },
        {
            id: 'speaking', title: 'Museum guide talks', focus: 'Functional language', languagePoint: 'Give a talk; clarify information',
            format: 'Museum guide stations', interaction: 'Groups of three', minutes: 25, lesson: 'Speaking',
            aim: 'Children give a short talk about an object from the past and clarify when listeners ask.',
            prep: ['Picture cards of old objects (typewriter, candle lamp, washboard, gramophone, slate).'],
            language: ['This is a typewriter. People used to write letters with it.', 'Sorry, what do you mean? – I mean …', 'In other words, …'],
            steps: [
                'Give a model talk. Children ask “What do you mean?” and you clarify.',
                'Groups get an object card and prepare a one-minute talk.',
                'One member stays at the station as the guide; the others visit other stations.',
                'Visitors ask one clarifying question at each station.',
            ],
            icqs: [['Talk for one minute or five?', 'One minute.'], ['Visitors ask how many questions?', 'One.'], ['The guide stays or moves?', 'Stays.']],
            worksheet: {
                title: 'Museum guide',
                instructions: 'Plan a talk about your object.',
                sections: [
                    { heading: 'Object cards', kind: 'cards', items: ['a typewriter', 'a candle lamp', 'a washboard', 'a gramophone', 'a school slate'] },
                    { heading: 'Plan', kind: 'table', columns: ['Part', 'Notes'], rows: [['What is it?', ''], ['What did people use to do with it?', ''], ['What do we use now?', '']] },
                    { heading: 'Clarifying phrases', kind: 'box', items: ['Sorry, what do you mean?', 'Can you say that again?', 'I mean …', 'In other words, …'] },
                ],
            },
        },
    ],
    3: [
        {
            id: 'grammar', title: 'Adventure bucket list', focus: 'Grammar', languagePoint: 'Present perfect: She’s seen a bear. She’s never seen a lion.',
            format: 'Bucket list and class poster', interaction: 'Individual, then groups', minutes: 15, lesson: 'Grammar',
            aim: 'Children say what they have and have never done with the present perfect.',
            prep: ['Irregular past participle list.'],
            language: ['I’ve climbed a mountain.', 'I’ve never slept in a tent.', 'She’s seen a bear.'],
            steps: [
                'Show your list: three things you’ve done and three you’ve never done.',
                'Show have + past participle and never.',
                'Children complete their own list.',
                'Groups find things everyone has done and things no one has done.',
            ],
            icqs: [['“Never” means 0 times or many times?', '0 times.'], ['“I’ve see” or “I’ve seen”?', 'I’ve seen.'], ['Find things everyone has done: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Adventure bucket list',
                instructions: 'Tick what you’ve done. Write sentences.',
                sections: [
                    { heading: 'Activities', kind: 'table', columns: ['Activity', '✓ / ✗'], rows: [['climb a mountain → climbed', ''], ['sleep in a tent → slept', ''], ['see a wild bear → seen', ''], ['swim in a lake → swum', ''], ['ride a horse → ridden', ''], ['go kayaking → been', '']] },
                    { heading: 'I’ve … / I’ve never …', kind: 'lines', lines: 4 },
                ],
            },
        },
        {
            id: 'language', title: 'Have you ever …? Adventure bingo', focus: 'Grammar', languagePoint: 'Present perfect + ever',
            format: 'Bingo mingle', interaction: 'Whole class mingle', minutes: 15, lesson: 'Language in use',
            aim: 'Children ask Have you ever …? and give short answers.',
            prep: ['One bingo card per child.'],
            language: ['Have you ever put up a tent? – Yes, I have. / No, I haven’t.', 'Wow! Really? When?'],
            steps: [
                'Model: “Have you ever been on a boat?” – “Yes, I have.” – “Really? Where?”',
                'Children mingle and find a different name for each square.',
                'For each “Yes”, they ask one more question.',
                'First line → “Bingo!”',
            ],
            icqs: [['After “Yes”, ask one more question: yes or no?', 'Yes.'], ['Same name twice?', 'No.'], ['A line: shout what?', 'Bingo!']],
            worksheet: {
                title: 'Adventure bingo',
                instructions: 'Ask: Have you ever …? Write a name.',
                sections: [
                    { heading: 'Bingo', kind: 'table', columns: ['', '', ''], rows: [['put up a tent', 'been on a boat', 'climbed a tree'], ['seen a snake', 'cooked on a fire', 'gone fishing'], ['ridden a camel', 'slept outside', 'been in a cave']] },
                ],
            },
        },
        {
            id: 'speaking', title: 'Adventure camp interview', focus: 'Functional language', languagePoint: 'Do an interview; show interest; extreme adjectives',
            format: 'Job interview role-play', interaction: 'Pairs', minutes: 20, lesson: 'Speaking',
            aim: 'Children interview a candidate for a camp leader job and show interest.',
            prep: ['Role cards for interviewers and candidates.'],
            language: ['Have you ever climbed a mountain? – Yes, it was amazing!', 'Really? That sounds fantastic!', 'Wow! How exciting!', 'freezing, boiling, huge, tiny, terrifying'],
            steps: [
                'Teach extreme adjectives: very cold → freezing, very big → huge.',
                'Teach interest phrases: Really? Wow! That sounds amazing!',
                'Pairs role-play the interview. The candidate uses extreme adjectives.',
                'Swap. The class decides who gets the job.',
            ],
            icqs: [['Show interest with “Really?”: yes or no?', 'Yes.'], ['Very cold = freezing or tiny?', 'Freezing.'], ['Swap roles: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Camp leader interview',
                instructions: 'Interviewer: ask the questions and react. Candidate: answer.',
                sections: [
                    { heading: 'Interview questions', kind: 'list', items: ['Have you ever been to an adventure camp?', 'Have you ever slept in a tent?', 'What’s the most exciting thing you’ve done?', 'Why do you want this job?'] },
                    { heading: 'Extreme adjectives', kind: 'box', items: ['freezing', 'boiling', 'huge', 'tiny', 'terrifying', 'amazing', 'exhausted', 'starving'] },
                    { heading: 'Showing interest', kind: 'box', items: ['Really?', 'Wow!', 'That sounds amazing!', 'How exciting!'] },
                ],
            },
        },
    ],
    4: [
        {
            id: 'grammar', title: 'How long have you …? Class timeline', focus: 'Grammar', languagePoint: 'Present perfect + How long?, for and since',
            format: 'Timeline mingle', interaction: 'Whole class', minutes: 15, lesson: 'Grammar',
            aim: 'Children ask How long have you …? and answer with for / since.',
            prep: ['A long class timeline on the board.'],
            language: ['How long have you been at this school? – For four years. / Since 2022.', 'I’ve known my best friend since I was five.'],
            steps: [
                'Show: for + a period (for three years); since + a point (since 2022).',
                'Children mingle and ask the questions on the sheet.',
                'They write answers with for or since.',
                'Children put sticky notes on the class timeline.',
            ],
            icqs: [['Three years: for or since?', 'For.'], ['2022: for or since?', 'Since.'], ['Write answers with for or since: yes or no?', 'Yes.']],
            worksheet: {
                title: 'How long have you …?',
                instructions: 'Ask your friends. Write answers with for or since.',
                sections: [
                    { heading: 'Questions', kind: 'table', columns: ['Question', 'Name', 'Answer'], rows: [['How long have you been at this school?', '', ''], ['How long have you lived in your home?', '', ''], ['How long have you known your best friend?', '', ''], ['How long have you had your bag?', '', '']] },
                    { heading: 'for or since?', kind: 'list', items: ['___ two weeks', '___ Monday', '___ 2020', '___ a long time'] },
                ],
                answerKey: ['for', 'since', 'since', 'for'],
            },
        },
        {
            id: 'language', title: 'Already or yet? Job checklist', focus: 'Grammar', languagePoint: 'Present perfect + already and yet',
            format: 'Checklist information gap', interaction: 'Pairs', minutes: 15, lesson: 'Language in use',
            aim: 'Children ask with yet and answer with already / not yet about job tasks.',
            prep: ['Two checklists (A and B) for a TV chef and a zookeeper.'],
            language: ['Has she fed the lions yet? – Yes, she’s already fed them.', 'He hasn’t washed the dishes yet.'],
            steps: [
                'Show the positions: already (before the past participle), yet (at the end).',
                'Pairs ask about each other’s worker’s checklist.',
                'They tick and write two sentences each.',
                'Check together.',
            ],
            icqs: [['Questions: “already” or “yet”?', 'Yet.'], ['“Yet” at the start or the end?', 'The end.'], ['Show your checklist?', 'No.']],
            worksheet: {
                title: 'Job checklist',
                instructions: 'Ask about your partner’s worker. Write sentences with already / yet.',
                sections: [
                    { heading: 'A: Zookeeper Zoe (done ✓)', kind: 'box', items: ['feed the lions ✓', 'clean the monkey house ✗', 'check the snakes ✓', 'give the elephant a bath ✗'] },
                    { heading: 'B: TV chef Carlos (done ✓)', kind: 'box', items: ['buy vegetables ✓', 'make the cake ✗', 'wash the dishes ✗', 'write the menu ✓'] },
                    { heading: 'My sentences', kind: 'lines', lines: 4 },
                ],
            },
        },
        {
            id: 'speaking', title: 'Oops! Sorry! Office role-play', focus: 'Functional language', languagePoint: 'Apologise; make and accept offers; make or do?',
            format: 'Situation role-play', interaction: 'Pairs', minutes: 15, lesson: 'Speaking',
            aim: 'Children apologise and offer help in work situations.',
            prep: ['Situation cards.'],
            language: ['I’m really sorry. I’ve broken your mug.', 'Don’t worry. / That’s OK.', 'Shall I help you? – Yes, please. That’s very kind.', 'make a mistake, do your best'],
            steps: [
                'Teach make / do collocations: make a mistake, make a mess, do the shopping, do your best.',
                'Model a situation with a strong child.',
                'Pairs act out four situation cards.',
                'Pairs perform one for the class.',
            ],
            icqs: [['Apologise first or offer help first?', 'Apologise first.'], ['“Make” or “do” a mistake?', 'Make.'], ['How many situations?', 'Four.']],
            worksheet: {
                title: 'Oops! Sorry!',
                instructions: 'Act out the situations. Apologise and offer help.',
                sections: [
                    { heading: 'Situation cards', kind: 'cards', items: ['You’ve made a mess in the kitchen.', 'You’ve broken your colleague’s mug.', 'You’ve forgotten to do the shopping.', 'You’ve made a mistake on the computer.'] },
                    { heading: 'Phrases', kind: 'box', items: ['I’m really sorry.', 'Don’t worry. / That’s OK.', 'Shall I …?', 'Can I help you?', 'Yes, please. That’s very kind.'] },
                ],
            },
        },
    ],
    5: [
        {
            id: 'grammar', title: 'Transport top trumps: as … as', focus: 'Grammar', languagePoint: 'just as … as and not as … as',
            format: 'Card comparison', interaction: 'Pairs', minutes: 15, lesson: 'Grammar',
            aim: 'Children compare transport with as … as and not as … as.',
            prep: ['Transport cards with stars for speed, comfort and cost.'],
            language: ['A bike isn’t as fast as a train.', 'A bus is just as cheap as a tram.', 'I’m just as fast as you.'],
            steps: [
                'Show two cards with the same speed: “A tram is just as fast as a bus.”',
                'Pairs turn over two cards and make a sentence for each category.',
                'Pairs write the best three sentences.',
                'Quick class quiz: teacher says a sentence; children say true or false.',
            ],
            icqs: [['Same speed: “as fast as” or “faster than”?', 'As fast as.'], ['“Not as … as” means less or more?', 'Less.'], ['How many sentences to write?', 'Three.']],
            worksheet: {
                title: 'as … as',
                instructions: 'Compare with as … as and not as … as.',
                sections: [
                    { heading: 'Transport cards', kind: 'table', columns: ['Transport', 'Speed', 'Comfort', 'Cost'], rows: [['bike', '★★', '★', '★'], ['bus', '★★★', '★★', '★★'], ['tram', '★★★', '★★', '★★'], ['train', '★★★★', '★★★', '★★★'], ['plane', '★★★★★', '★★★', '★★★★★']] },
                    { heading: 'My sentences', kind: 'lines', lines: 3 },
                ],
            },
        },
        {
            id: 'language', title: 'Too crowded! Travel complaints', focus: 'Grammar', languagePoint: 'too and not … enough',
            format: 'Picture complaints game', interaction: 'Groups', minutes: 15, lesson: 'Language in use',
            aim: 'Children complain about travel problems with too and not … enough.',
            prep: ['Picture cards of travel problems.'],
            language: ['The bus is too crowded.', 'The seat isn’t big enough.', 'It isn’t safe enough.'],
            steps: [
                'Show a crowded bus picture: “It’s too crowded!”',
                'Show: too + adjective; not + adjective + enough.',
                'Groups turn over a card and make two complaints (one with too, one with enough).',
                'Groups share their funniest complaints.',
            ],
            icqs: [['“Too” goes before or after the adjective?', 'Before.'], ['“Enough” goes before or after the adjective?', 'After.'], ['Two complaints per card: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Travel complaints',
                instructions: 'Make two complaints for each picture.',
                sections: [
                    { heading: 'Picture cards', kind: 'cards', items: ['a crowded bus', 'a tiny seat on a plane', 'a slow train', 'a noisy taxi', 'a cold station', 'an old bike'] },
                    { heading: 'Rewrite', kind: 'list', items: ['The seat is very small. → It isn’t ___ enough.', 'The train is very slow. → It’s ___ slow.', 'The road is dangerous. → It isn’t ___ enough.'] },
                ],
                answerKey: ['big', 'too', 'safe'],
            },
        },
        {
            id: 'speaking', title: 'At the ticket office', focus: 'Functional language', languagePoint: 'Request information; travel and transport',
            format: 'Information gap role-play', interaction: 'Pairs', minutes: 15, lesson: 'Speaking',
            aim: 'Children politely ask for travel information and note the answers.',
            prep: ['A timetable for the ticket seller; task cards for the traveller.'],
            language: ['Excuse me, could you tell me what time the next train leaves?', 'How much is a return ticket?', 'Which platform is it?'],
            steps: [
                'Model polite requests with “Could you tell me …?”',
                'Traveller has a task card; seller has the timetable.',
                'Traveller asks and notes the information.',
                'Swap with a new task card.',
            ],
            icqs: [['Ask politely with “Could you …”: yes or no?', 'Yes.'], ['Who has the timetable?', 'The seller.'], ['Note the answers: yes or no?', 'Yes.']],
            worksheet: {
                title: 'At the ticket office',
                instructions: 'Traveller: ask for information. Seller: use the timetable.',
                sections: [
                    { heading: 'Timetable (seller)', kind: 'table', columns: ['To', 'Leaves', 'Platform', 'Single', 'Return'], rows: [['Oxford', '10:15', '3', '£8', '£14'], ['Brighton', '10:40', '1', '£12', '£20'], ['York', '11:05', '5', '£25', '£40']] },
                    { heading: 'Task cards (traveller)', kind: 'cards', items: ['You want to go to Oxford and come back today.', 'You want to go to Brighton. You have £15.', 'You want to go to York. Find the platform.'] },
                ],
            },
        },
    ],
};
