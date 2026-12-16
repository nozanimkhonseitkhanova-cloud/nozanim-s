import type { BookActivities } from '../types';

// B2+: student-facing language uses grammar up to B2 plus the B2+ units taught so far
// (e.g. mixed conditionals from Unit 4, inversion only from Unit 7).
// NOTE: the B2+ unit outline is marked "to check" (see books.ts).

export const b2Plus: BookActivities = {
    1: [
        {
            id: 'grammar', title: 'Habits we love and hate', focus: 'Grammar', languagePoint: 'Describing past and present habits',
            format: 'Mingle + group report', interaction: 'Whole class, then groups', minutes: 20, lesson: '1A',
            aim: 'Students describe habits with used to, would, will, keep (on) + -ing, tend to and be always + -ing.',
            prep: ['One worksheet for each student.'],
            language: ['My grandad would tell us stories every Sunday.', 'My flatmate will leave dishes in the sink for days.', 'She’s always borrowing my charger! (annoying)', 'I tend to make friends quickly.', 'He keeps forgetting my name.'],
            steps: [
                'Board: past habits (used to, would), present habits (will, tend to, keep + -ing, be always + -ing for annoyance).',
                'Students write notes about four people: two lovable habits and two annoying ones.',
                'Mingle. Tell three classmates. Listen for the funniest habit.',
                'Groups vote: the most lovable and most annoying habit they heard.',
            ],
            icqs: [['“Would” for past states, like “I would have long hair”?', 'No. Only for past actions.'], ['How many classmates do you talk to?', 'Three.']],
            worksheet: {
                title: 'Habits we love and hate',
                instructions: 'Write notes about four people. Then tell classmates.',
                sections: [
                    { heading: 'My notes', kind: 'table', columns: ['Person', 'Habit', 'Lovable or annoying?'], rows: [['', '', ''], ['', '', ''], ['', '', ''], ['', '', '']] },
                    { heading: 'Correct the mistakes', kind: 'list', items: ['When I was a child, I would have a dog called Max.', 'My brother is always borrow my clothes.', 'I’m tending to get up late on Sundays.'] },
                ],
                answerKey: ['I used to have a dog called Max.', 'My brother is always borrowing my clothes.', 'I tend to get up late on Sundays.'],
            },
        },
        {
            id: 'phrasal', title: 'Friendship timeline', focus: 'Phrasal verbs', languagePoint: 'Phrasal verbs: friendships',
            format: 'Story building + personal discussion', interaction: 'Pairs, then groups', minutes: 20, lesson: '1A',
            aim: 'Students learn phrasal verbs about friendships and tell the story of a friendship.',
            prep: ['Cut up the phrasal verb story cards (one set per pair).'],
            language: ['hit it off', 'get on (well) with', 'fall out (with)', 'make up', 'drift apart', 'look up to', 'count on', 'open up to'],
            steps: [
                'Pairs put the story cards in a logical order (a friendship from first meeting to today).',
                'Check. Elicit the meaning of each phrasal verb.',
                'Students draw a timeline of a real or imaginary friendship and tell it in groups with five phrasal verbs.',
                'Discuss: can a friendship survive drifting apart?',
            ],
            icqs: [['How many phrasal verbs in your story?', 'Five.'], ['Is it a real friendship?', 'Real or imaginary — your choice.']],
            worksheet: {
                title: 'Friendship timeline',
                instructions: 'Put the story in order. Then tell your own friendship story.',
                sections: [
                    { heading: 'Story cards (cut up)', kind: 'cards', items: ['We met at university and hit it off immediately.', 'We got on so well that we shared a flat.', 'Then we fell out over money.', 'We didn’t speak for a year, but we finally made up.', 'After graduation we moved to different cities and drifted apart.', 'Now we’ve reconnected and I know I can always count on her.', 'I’ve always looked up to her because she’s so brave.', 'She’s the only person I really open up to.'] },
                    { heading: 'My friendship timeline', kind: 'lines', lines: 5 },
                ],
            },
        },
        {
            id: 'function', title: 'Active listening triads', focus: 'Functional language', languagePoint: 'Showing interest and keeping a conversation going',
            format: 'Speaker–listener–observer', interaction: 'Groups of three', minutes: 20, lesson: '1C',
            aim: 'Students show interest naturally with reactions, echo questions and follow-up questions.',
            prep: ['Cut up topic cards. Observer checklists.'],
            language: ['No way! / Seriously?', 'That must have been terrifying.', 'You did what?', 'So what happened next?', 'How did you feel about that?', 'I can imagine!'],
            steps: [
                'Model a boring listener and an active listener. Students compare.',
                'In threes: A speaks for 2 minutes about a topic card, B listens actively, C observes and ticks the checklist.',
                'C gives feedback. Rotate roles.',
                'Class: which reactions sounded most natural?',
            ],
            icqs: [['What does C do?', 'Observes and ticks the checklist.'], ['How long does A speak?', 'Two minutes.']],
            worksheet: {
                title: 'Active listening triads',
                instructions: 'Speaker: talk. Listener: show interest. Observer: tick.',
                sections: [
                    { heading: 'Topic cards (cut up)', kind: 'cards', items: ['The strangest job you’ve ever done', 'A time you met someone unexpected', 'Your most embarrassing moment', 'A risk you took', 'A trip that went wrong', 'Someone who changed your life'] },
                    { heading: 'Observer checklist', kind: 'table', columns: ['Listener used …', '✓'], rows: [['Short reactions (No way! Seriously?)', ''], ['Echo questions (You did what?)', ''], ['Follow-up questions', ''], ['must have / can imagine', ''], ['Good body language', '']] },
                ],
            },
        },
    ],
    2: [
        {
            id: 'grammar', title: 'Mars mission control', focus: 'Grammar', languagePoint: 'Future continuous and future perfect',
            format: 'Mission planning', interaction: 'Groups of four', minutes: 25, lesson: '2A',
            aim: 'Students plan a mission timeline using future continuous and future perfect (including passive and continuous forms).',
            prep: ['One mission sheet per group.'],
            language: ['By day 100, the crew will have built the first greenhouse.', 'This time next year, they’ll be growing their own food.', 'By then, they’ll have been living in space for 500 days.', 'The base will have been completed by 2045.'],
            steps: [
                'Revise forms, including will have been + -ing and will have been + past participle.',
                'Groups plan a Mars mission timeline: five milestones.',
                'Each milestone needs a future perfect or future continuous sentence.',
                'Groups present. Others ask: “What will you have done if …?”',
            ],
            icqs: [['How many milestones?', 'Five.'], ['Duration up to a future point: which form?', 'Future perfect continuous.']],
            worksheet: {
                title: 'Mars mission control',
                instructions: 'Plan five milestones with future forms.',
                sections: [
                    { heading: 'Mission timeline', kind: 'table', columns: ['When', 'Milestone sentence'], rows: [['Launch day', ''], ['Day 100', ''], ['One year', ''], ['Five years', ''], ['2060', '']] },
                ],
            },
        },
        {
            id: 'vocabulary', title: 'Explorer interviews', focus: 'Vocabulary', languagePoint: 'Exploration; science collocations',
            format: 'Hot seat interviews', interaction: 'Groups of four', minutes: 20, lesson: '2B',
            aim: 'Students learn exploration vocabulary and use it in role-play interviews.',
            prep: ['Cut up explorer role cards.'],
            language: ['set off on an expedition, reach the summit, face extreme conditions, push the boundaries, make a breakthrough, uncharted territory, a pioneering discovery'],
            steps: [
                'Teach the collocations with the matching exercise.',
                'One student is an explorer (role card) in the hot seat. Others are journalists.',
                'Journalists ask five questions; the explorer answers using at least four collocations.',
                'Rotate. Groups choose the most convincing explorer.',
            ],
            icqs: [['How many questions do journalists ask?', 'Five.'], ['How many collocations must the explorer use?', 'At least four.']],
            worksheet: {
                title: 'Explorer interviews',
                instructions: 'Journalists: ask. Explorer: answer with the collocations.',
                sections: [
                    { heading: 'Explorer cards (cut up)', kind: 'cards', items: ['Deep sea diver who found a new species', 'First person to cross Antarctica alone', 'Scientist who discovered a cure in the rainforest', 'Astronaut who spent a year on the space station', 'Climber who reached a summit no one had reached', 'Archaeologist who found a lost city'] },
                    { heading: 'Collocations', kind: 'box', items: ['set off on an expedition · reach the summit · face extreme conditions · push the boundaries · make a breakthrough · uncharted territory · a pioneering discovery · against all odds'] },
                ],
            },
        },
        {
            id: 'function', title: 'Unsolved mysteries', focus: 'Functional language', languagePoint: 'Speculating and hypothesising',
            format: 'Group theories', interaction: 'Groups of three', minutes: 20, lesson: '2C',
            aim: 'Students propose and evaluate theories with hedged and hypothetical language.',
            prep: ['Cut up mystery cards.'],
            language: ['The most likely explanation is that …', 'It’s conceivable that …', 'Suppose that …, then …', 'What if they had …?', 'That seems far-fetched.', 'I wouldn’t rule it out.'],
            steps: [
                'Teach phrases for proposing, hypothesising and evaluating theories.',
                'Groups read a mystery and develop three theories, from likely to far-fetched.',
                'Groups present; others evaluate using the phrases.',
                'Vote for the most convincing theory.',
            ],
            icqs: [['How many theories?', 'Three.'], ['“Far-fetched” means likely or unlikely?', 'Very unlikely.']],
            worksheet: {
                title: 'Unsolved mysteries',
                instructions: 'Develop three theories for your mystery.',
                sections: [
                    { heading: 'Mystery cards (cut up)', kind: 'cards', items: ['The Mary Celeste: a ship found in 1872 with no one on board, food still on the table.', 'Stonehenge: how and why was it built?', 'The Voynich manuscript: a 600-year-old book no one can read.', 'The Nazca lines: giant drawings only visible from the air.'] },
                    { heading: 'Our theories', kind: 'table', columns: ['Theory', 'How likely?'], rows: [['1', ''], ['2', ''], ['3', '']] },
                ],
            },
        },
    ],
    3: [
        {
            id: 'grammar', title: 'Urban legend detectives', focus: 'Grammar', languagePoint: 'Past modals of deduction',
            format: 'Believe it or not panel', interaction: 'Groups of four', minutes: 20, lesson: '3A',
            aim: 'Students evaluate urban legends with must have, might have, can’t have, needn’t have.',
            prep: ['Cut up urban legend cards.'],
            language: ['Someone must have invented it to scare children.', 'The story might have started with a real event.', 'It can’t have happened — the dates don’t match.', 'She needn’t have worried.'],
            steps: [
                'Revise past modals of deduction; add needn’t have (did it but it wasn’t necessary).',
                'Each group gets two legends and decides: true, partly true or invented. They write deductions.',
                'Groups present to a “panel” (another group), who challenge them.',
                'Reveal the facts.',
            ],
            icqs: [['How many legends does each group get?', 'Two.'], ['What does the panel do?', 'Challenges the deductions.']],
            worksheet: {
                title: 'Urban legend detectives',
                instructions: 'True, partly true or invented? Explain with past modals.',
                sections: [
                    { heading: 'Legend cards (cut up)', kind: 'cards', items: ['Alligators live in the sewers of New York.', 'The Great Wall of China is visible from space with the naked eye.', 'A woman sued a restaurant after spilling hot coffee and won millions.', 'Goldfish have a three-second memory.', 'Einstein failed maths at school.', 'A man survived two atomic bombs.'] },
                    { heading: 'Our deductions', kind: 'lines', lines: 4 },
                ],
                answerKey: ['Invented (but alligators have occasionally been found)', 'False', 'Partly true (she won, but the amount was later reduced)', 'False — goldfish remember for months', 'False', 'True (Tsutomu Yamaguchi)'],
            },
        },
        {
            id: 'phrasal', title: 'Phrasal verb story chain', focus: 'Phrasal verbs', languagePoint: 'Phrasal verbs: stories',
            format: 'Story chain', interaction: 'Groups of four', minutes: 20, lesson: '3A',
            aim: 'Students use story phrasal verbs to build and tell a story.',
            prep: ['Cut up phrasal verb cards (one set per group).'],
            language: ['set off', 'come across', 'run into', 'turn out', 'end up', 'make up', 'give away (a secret)', 'carry on'],
            steps: [
                'Teach the phrasal verbs with examples.',
                'Groups place cards face down. Student 1 starts a story with a card; each student adds a sentence with the next card.',
                'Keep going until all cards are used.',
                'Groups write the final story and tell it with an engaging opening and a twist.',
            ],
            icqs: [['When do you stop?', 'When all cards are used.'], ['What must the final story have?', 'An engaging opening and a twist.']],
            worksheet: {
                title: 'Phrasal verb story chain',
                instructions: 'Add one sentence with each phrasal verb.',
                sections: [
                    { heading: 'Phrasal verb cards (cut up)', kind: 'cards', items: ['set off', 'come across', 'run into', 'turn out', 'end up', 'make up', 'give away', 'carry on'] },
                    { heading: 'Match', kind: 'list', items: ['come across — a) meet by chance', 'run into — b) find by chance', 'turn out — c) finally be in a place / situation', 'end up — d) be discovered to be', 'give away — e) reveal (a secret)'] },
                    { heading: 'Our story', kind: 'lines', lines: 8 },
                ],
                answerKey: ['come across – b', 'run into – a', 'turn out – d', 'end up – c', 'give away – e'],
            },
        },
        {
            id: 'function', title: 'Anecdote slam', focus: 'Functional language', languagePoint: 'Telling an anecdote',
            format: 'Storytelling competition', interaction: 'Groups of four, then whole class', minutes: 25, lesson: '3C',
            aim: 'Students tell engaging anecdotes with hooks, suspense and reactions.',
            prep: ['Planning sheets. Score cards.'],
            language: ['You’ll never guess what happened to me …', 'So there I was, …', 'All of a sudden, …', 'To cut a long story short, …', 'The funny thing was …', 'Anyway, in the end …'],
            steps: [
                'Students plan a 2-minute anecdote with a hook, build-up, climax and ending.',
                'Group round: each student tells their anecdote; listeners react and score it.',
                'The winner of each group tells their story in a class final.',
                'Class votes for the best storyteller.',
            ],
            icqs: [['How long is each anecdote?', 'Two minutes.'], ['Who goes to the final?', 'The winner of each group.']],
            worksheet: {
                title: 'Anecdote slam',
                instructions: 'Plan your anecdote. Hook the listener!',
                sections: [
                    { heading: 'Plan', kind: 'table', columns: ['Part', 'Notes', 'Phrase'], rows: [['Hook', '', 'You’ll never guess …'], ['Build-up', '', 'So there I was …'], ['Climax', '', 'All of a sudden …'], ['Ending', '', 'In the end …']] },
                    { heading: 'Score card (1–5)', kind: 'table', columns: ['Speaker', 'Hook', 'Suspense', 'Language', 'Delivery'], rows: [['', '', '', '', ''], ['', '', '', '', ''], ['', '', '', '', '']] },
                ],
            },
        },
    ],
    4: [
        {
            id: 'grammar', title: 'Work: then and now', focus: 'Grammar', languagePoint: 'Modals of obligation: past and present',
            format: 'Interviews + comparison', interaction: 'Pairs, then groups', minutes: 20, lesson: '4A',
            aim: 'Students talk about obligation in the past and present, including didn’t need to vs needn’t have.',
            prep: ['One worksheet for each student.'],
            language: ['At my first job, we were made to wear a tie.', 'We were supposed to start at eight, but nobody did.', 'I didn’t need to work weekends. (not necessary, so I didn’t)', 'I needn’t have worried. (I worried, but it wasn’t necessary)', 'Nowadays you’re expected to answer emails at night.'],
            steps: [
                'Board: didn’t need to vs needn’t have, be made to, be supposed to, be expected to.',
                'Students complete the sentences about school or work then and now.',
                'Pairs interview each other. Then groups compare: has work become easier or harder?',
            ],
            icqs: [['“I needn’t have taken an umbrella.” Did I take one?', 'Yes, but it wasn’t necessary.'], ['What do groups decide?', 'If work has become easier or harder.']],
            worksheet: {
                title: 'Work: then and now',
                instructions: 'Complete the sentences. Then compare with a partner.',
                sections: [
                    { heading: 'Then and now', kind: 'list', items: ['At school, we were made to …', 'We were supposed to …, but …', 'I didn’t need to …', 'I needn’t have …', 'Nowadays, people are expected to …'] },
                    { heading: 'didn’t need to or needn’t have?', kind: 'list', items: ['I ___ (cook) — the guests brought food, so I didn’t.', 'I ___ (cook) so much — half the food was left!', 'We ___ (take) a taxi; the hotel was next to the station, so we walked.'] },
                ],
                answerKey: ['didn’t need to cook', 'needn’t have cooked', 'didn’t need to take'],
            },
        },
        {
            id: 'vocabulary', title: 'Against the odds gallery', focus: 'Vocabulary', languagePoint: 'Success and failure; mixed conditionals',
            format: 'Gallery walk', interaction: 'Pairs', minutes: 25, lesson: '4B',
            aim: 'Students learn success / failure vocabulary and use mixed conditionals to discuss turning points.',
            prep: ['Print the six biography posters and stick them on the walls.'],
            language: ['be rejected, bounce back, a setback, persevere, a turning point, overcome obstacles, make it big', 'If she hadn’t been rejected, she wouldn’t be so famous now.', 'If he weren’t so stubborn, he would have given up years ago.'],
            steps: [
                'Teach the vocabulary and the two mixed conditional patterns.',
                'Pairs read each poster and write one mixed conditional about the turning point.',
                'Back in seats, pairs share their best sentences.',
                'Finish: students write a mixed conditional about a turning point in their own life.',
            ],
            icqs: [['How many sentences per poster?', 'One mixed conditional.'], ['Past cause → present result: which pattern?', 'If + past perfect, would + verb.']],
            worksheet: {
                title: 'Against the odds gallery',
                instructions: 'Read each poster. Write one mixed conditional.',
                sections: [
                    { heading: 'Biography posters', kind: 'cards', items: ['J.K. Rowling: rejected by 12 publishers; now one of the best-selling authors ever.', 'Walt Disney: fired from a newspaper for “lacking imagination”.', 'Michael Jordan: didn’t make his high school team at first.', 'Jack Ma: rejected from 30 jobs, including KFC.', 'Oprah Winfrey: told she was “unfit for television”.', 'Thomas Edison: thousands of failed experiments before the light bulb.'] },
                    { heading: 'Vocabulary', kind: 'box', items: ['be rejected · bounce back · a setback · persevere · a turning point · overcome obstacles · make it big · against the odds'] },
                    { heading: 'My turning point', kind: 'lines', lines: 2 },
                ],
            },
        },
        {
            id: 'function', title: 'Let’s make a deal', focus: 'Functional language', languagePoint: 'Negotiating',
            format: 'Negotiation simulation', interaction: 'Pairs', minutes: 25, lesson: '4C',
            aim: 'Students negotiate, make conditional offers and reach a compromise.',
            prep: ['Cut up role cards A and B (with secret limits).'],
            language: ['Would you be willing to …?', 'I could offer …, provided that …', 'How about we meet halfway?', 'That’s not quite what I had in mind.', 'I’m afraid that’s my final offer.', 'It’s a deal!'],
            steps: [
                'Teach negotiation language, especially conditional offers.',
                'Pairs read secret role cards with limits. Don’t show your partner.',
                'Negotiate for 6 minutes. Reach a deal or walk away.',
                'Compare results across the class. Who got the best deal?',
            ],
            icqs: [['Can you show your limits?', 'No.'], ['What if you can’t agree?', 'Walk away.']],
            worksheet: {
                title: 'Let’s make a deal',
                instructions: 'Read your secret limits. Negotiate the best deal.',
                sections: [
                    { heading: 'Role cards (cut up)', kind: 'cards', items: ['A — Seller: used car. Asking $8,000. Minimum $6,500. You need to sell this week.', 'B — Buyer: maximum $7,000. You want free repairs or new tyres included.', 'A — Employee: you want a 15% pay rise or 2 days working from home.', 'B — Manager: max 8% rise. You can offer 1 home day and training.'] },
                    { heading: 'Our deal', kind: 'lines', lines: 3 },
                ],
            },
        },
    ],
    5: [
        {
            id: 'grammar', title: 'Community makeover', focus: 'Grammar', languagePoint: 'Passives; have / get something done',
            format: 'Before-and-after planning', interaction: 'Groups of three', minutes: 25, lesson: '5A',
            aim: 'Students use passives and causatives to plan improvements to a neighbourhood.',
            prep: ['Cut up the neighbourhood problem cards.'],
            language: ['The park needs to be cleaned.', 'The old factory could be turned into a youth centre.', 'We’re going to have the streetlights replaced.', 'We should get the walls painted by local artists.', 'It has been ignored for years.'],
            steps: [
                'Revise passive forms (modal, perfect, continuous) and have / get something done.',
                'Groups get a problem card and plan five improvements using passives and causatives.',
                'Groups present “before and after” plans.',
                'Class votes on which project should be funded.',
            ],
            icqs: [['How many improvements?', 'Five.'], ['“We had the walls painted.” Did we paint them?', 'No, someone else did.']],
            worksheet: {
                title: 'Community makeover',
                instructions: 'Plan five improvements. Use passives and causatives.',
                sections: [
                    { heading: 'Problem cards (cut up)', kind: 'cards', items: ['An empty, dirty park with broken benches', 'A closed factory in the town centre', 'A busy road with no safe crossing for children', 'A library with no visitors', 'A town square with no trees'] },
                    { heading: 'Our improvements', kind: 'lines', lines: 5 },
                ],
            },
        },
        {
            id: 'vocabulary', title: 'Campaign rally report', focus: 'Vocabulary', languagePoint: 'Campaigning; reporting verbs and patterns',
            format: 'Speeches + reporting', interaction: 'Groups of four', minutes: 25, lesson: '5B',
            aim: 'Students give short campaign speeches and report them with a range of reporting verbs.',
            prep: ['Cut up campaign cards.'],
            language: ['raise awareness, launch a campaign, sign a petition, lobby the government, a grassroots movement', 'She vowed to clean up the river.', 'He urged everyone to sign the petition.', 'They claimed that the plan would save money.', 'She accused the council of ignoring young people.'],
            steps: [
                'Teach campaigning vocabulary and reporting verb patterns.',
                'Each student gives a 1-minute speech from a campaign card.',
                'Listeners take notes, then write a short news report using four reporting verbs.',
                'Groups compare reports: who reported most accurately?',
            ],
            icqs: [['How long is each speech?', 'One minute.'], ['How many reporting verbs in your report?', 'Four.']],
            worksheet: {
                title: 'Campaign rally report',
                instructions: 'Give your speech. Then report another speech.',
                sections: [
                    { heading: 'Campaign cards (cut up)', kind: 'cards', items: ['Ban cars from the city centre on Sundays', 'Free public transport for students', 'A four-day school week', 'Plant 10,000 trees in the city', 'Free sports clubs for teenagers'] },
                    { heading: 'Reporting verb patterns', kind: 'table', columns: ['+ to', '+ someone + to', '+ that', '+ preposition + -ing'], rows: [['vow, promise, threaten', 'urge, encourage, warn', 'claim, insist, admit', 'accuse (of), apologise (for), blame (for)']] },
                    { heading: 'My report', kind: 'lines', lines: 4 },
                ],
            },
        },
        {
            id: 'function', title: 'Town hall meeting', focus: 'Functional language', languagePoint: 'Persuading and presenting an argument',
            format: 'Role-play meeting', interaction: 'Whole class in roles', minutes: 30, lesson: '5C',
            aim: 'Students persuade others with rhetorical techniques and evidence.',
            prep: ['Cut up role cards. Arrange the room like a meeting.'],
            language: ['Imagine a town where …', 'Surely we can all agree that …', 'The facts speak for themselves.', 'Let’s not forget that …', 'Isn’t it time we …?', 'I’d urge you to consider …'],
            steps: [
                'Proposal: turn the central car park into a park. Teach persuasive phrases.',
                'Students get roles (shop owners, parents, drivers, environmentalists, council).',
                'Prepare 1-minute arguments with two persuasive techniques.',
                'Hold the meeting. The council listens and votes, giving reasons.',
            ],
            icqs: [['Who decides?', 'The council.'], ['How many persuasive techniques?', 'Two.']],
            worksheet: {
                title: 'Town hall meeting',
                instructions: 'Prepare your argument. Persuade the council.',
                sections: [
                    { heading: 'Role cards (cut up)', kind: 'cards', items: ['Shop owner: worried about losing customers who drive.', 'Parent: wants a safe place for children to play.', 'Commuter: needs parking for work.', 'Environmentalist: wants more green space.', 'Elderly resident: wants benches and quiet.', 'Council member: must decide fairly.'] },
                    { heading: 'Persuasive techniques', kind: 'box', items: ['Rhetorical questions · Imagine … · Facts and numbers · Personal stories · Rule of three · Appeal to shared values'] },
                ],
            },
        },
    ],
    6: [
        {
            id: 'grammar', title: 'Wishing tree', focus: 'Grammar', languagePoint: 'wish, if only, it’s time',
            format: 'Gallery of wishes', interaction: 'Individual, then groups', minutes: 20, lesson: '6A',
            aim: 'Students express regrets, wishes and complaints with wish / if only / it’s (high) time.',
            prep: ['Paper leaves or sticky notes. A tree drawn on the board.'],
            language: ['I wish I had more free time. (present)', 'If only I’d started earlier! (past)', 'I wish people would stop using their phones at dinner. (annoying habit)', 'It’s high time we took mental health seriously.'],
            steps: [
                'Board the four patterns. Check form and meaning.',
                'Students write four wishes on four leaves, one of each pattern (no names).',
                'Stick them on the tree. Groups read and sort them: health, work, relationships, society.',
                'Groups discuss the most common wishes and suggest solutions.',
            ],
            icqs: [['How many leaves do you write?', 'Four, one of each pattern.'], ['Do you write your name?', 'No.']],
            worksheet: {
                title: 'Wishing tree',
                instructions: 'Write four wishes, one with each pattern.',
                sections: [
                    { heading: 'Patterns', kind: 'box', items: ['I wish + past simple (present) · I wish / If only + past perfect (past regret) · I wish + would (annoying habits) · It’s (high) time + past simple'] },
                    { heading: 'Correct the mistakes', kind: 'list', items: ['I wish I have a bigger flat.', 'If only I didn’t eat so much last night!', 'It’s time we go home.', 'I wish I would be taller.'] },
                ],
                answerKey: ['I wish I had a bigger flat.', 'If only I hadn’t eaten so much last night!', 'It’s time we went home.', 'I wish I were / was taller.'],
            },
        },
        {
            id: 'vocabulary', title: 'Menu makeover', focus: 'Vocabulary', languagePoint: 'Food and nutrition; quantifiers and determiners',
            format: 'Group redesign', interaction: 'Groups of three', minutes: 25, lesson: '6B',
            aim: 'Students learn nutrition vocabulary and redesign a menu, using quantifiers precisely.',
            prep: ['One unhealthy café menu for each group.'],
            language: ['processed food, a balanced diet, nutrients, cut down on, high in sugar, low in fat, wholegrain, portion size', 'Hardly any dishes contain vegetables.', 'Each meal has plenty of protein.', 'Neither option is healthy.'],
            steps: [
                'Teach nutrition vocabulary.',
                'Groups analyse the menu: write four sentences with quantifiers about what is wrong.',
                'Redesign the menu: five healthy but tempting dishes.',
                'Present. Class chooses the café they would eat at.',
            ],
            icqs: [['How many problem sentences?', 'Four.'], ['How many new dishes?', 'Five.']],
            worksheet: {
                title: 'Menu makeover',
                instructions: 'Analyse the menu. Then redesign it.',
                sections: [
                    { heading: 'Original menu', kind: 'box', items: ['Triple cheeseburger with fries · Fried chicken bucket · Pizza with extra cheese · Chocolate milkshake (large) · Donut box · Fizzy drink refills'] },
                    { heading: 'Quantifiers', kind: 'box', items: ['hardly any · plenty of · each / every · neither / either · a great deal of · little / a little · few / a few'] },
                    { heading: 'Our new menu', kind: 'lines', lines: 5 },
                ],
            },
        },
        {
            id: 'function', title: 'Well-being coach', focus: 'Functional language', languagePoint: 'Giving advice tactfully; softening language',
            format: 'Coaching sessions', interaction: 'Pairs', minutes: 20, lesson: '6C',
            aim: 'Students soften advice with tentative language so it sounds supportive.',
            prep: ['Cut up client cards.'],
            language: ['You might want to consider …', 'Perhaps it would help if you …', 'I wonder if it might be worth …', 'Have you ever thought about …?', 'Just a thought, but …', 'It’s entirely up to you, of course.'],
            steps: [
                'Show blunt advice; students soften it with the phrases.',
                'A is a coach, B is a client with a card. Coaches ask questions first, then advise tactfully.',
                'Swap after 4 minutes.',
                'Feedback: which coach sounded most supportive?',
            ],
            icqs: [['What does the coach do first?', 'Ask questions.'], ['How long is each session?', 'Four minutes.']],
            worksheet: {
                title: 'Well-being coach',
                instructions: 'Coach: ask, then advise tactfully.',
                sections: [
                    { heading: 'Client cards (cut up)', kind: 'cards', items: ['I sleep 5 hours a night because I work late.', 'I eat lunch at my desk every day.', 'I feel anxious before exams.', 'I spend all my free time on my phone.', 'I never say no to extra work.', 'I haven’t exercised for a year.'] },
                    { heading: 'Soften this advice', kind: 'list', items: ['Go to bed earlier.', 'Stop using your phone.', 'Say no to your boss.'] },
                ],
            },
        },
    ],
    7: [
        {
            id: 'grammar', title: 'Breaking news readers', focus: 'Grammar', languagePoint: 'Inversion after negative adverbials',
            format: 'News broadcast', interaction: 'Pairs', minutes: 20, lesson: '7A',
            aim: 'Students use inversion for dramatic emphasis in news reports.',
            prep: ['Cut up the headline cards.'],
            language: ['Never before has a city seen so much rain.', 'Not only did the team win, but they also broke the record.', 'Rarely do we see such courage.', 'No sooner had the concert started than the power went off.', 'Only later did police discover the truth.'],
            steps: [
                'Board the structures. Show the auxiliary–subject inversion.',
                'Pairs get two headlines. They write a 30-second dramatic news report with three inversions.',
                'Pairs “broadcast” to the class like TV news readers.',
                'Class votes for the most dramatic broadcast.',
            ],
            icqs: [['After “Never before”, what comes next — subject or auxiliary?', 'Auxiliary.'], ['How many inversions?', 'Three.']],
            worksheet: {
                title: 'Breaking news readers',
                instructions: 'Rewrite with inversion. Then write your broadcast.',
                sections: [
                    { heading: 'Headline cards (cut up)', kind: 'cards', items: ['Local teenager wins international science prize', 'City hit by biggest snowstorm in 100 years', 'Lost painting found in an attic', 'Team wins final in last second', 'Whale seen in city river'] },
                    { heading: 'Rewrite', kind: 'list', items: ['We have never seen such a storm. (Never …)', 'She won and she broke the record. (Not only …)', 'The game started and then it began to rain. (No sooner …)', 'People rarely find such treasures. (Rarely …)'] },
                ],
                answerKey: ['Never have we seen such a storm.', 'Not only did she win, but she (also) broke the record.', 'No sooner had the game started than it began to rain.', 'Rarely do people find such treasures.'],
            },
        },
        {
            id: 'phrasal', title: 'Newsroom phrasal verbs', focus: 'Phrasal verbs', languagePoint: 'Phrasal verbs: media',
            format: 'Editorial meeting role-play', interaction: 'Groups of four', minutes: 20, lesson: '7A–7B',
            aim: 'Students use media phrasal verbs in a realistic editorial meeting.',
            prep: ['Cut up story cards for the meeting.'],
            language: ['look into (investigate)', 'cover up (hide)', 'play down / play up', 'come out (be published / revealed)', 'put out (a statement)', 'take down (a post)', 'follow up (on)'],
            steps: [
                'Teach the phrasal verbs with the matching exercise.',
                'Groups are editors. They discuss four stories and decide which to publish, using the phrasal verbs.',
                'Each group presents its front page decision and reasons.',
            ],
            icqs: [['What do you decide?', 'Which stories to publish.'], ['How many stories?', 'Four.']],
            worksheet: {
                title: 'Newsroom phrasal verbs',
                instructions: 'Match. Then hold an editorial meeting.',
                sections: [
                    { heading: 'Match', kind: 'list', items: ['look into — a) make seem less important', 'cover up — b) investigate', 'play down — c) hide the truth', 'come out — d) remove from the internet', 'take down — e) become known'] },
                    { heading: 'Story cards (cut up)', kind: 'cards', items: ['A celebrity’s old tweets have come out.', 'The council may be covering up pollution data.', 'A local hero saved a child — but there’s no photo.', 'A company put out a statement playing down a data leak.'] },
                ],
                answerKey: ['look into – b', 'cover up – c', 'play down – a', 'come out – e', 'take down – d'],
            },
        },
        {
            id: 'function', title: 'Fact-check panel', focus: 'Functional language', languagePoint: 'Expressing doubt and disagreeing politely',
            format: 'Panel discussion', interaction: 'Groups of four', minutes: 20, lesson: '7C',
            aim: 'Students challenge claims politely and express degrees of doubt.',
            prep: ['Cut up claim cards.'],
            language: ['I’m not entirely convinced that …', 'I’d question whether …', 'With respect, I see it differently.', 'Where did you hear that?', 'That may be true to some extent, but …', 'I find that hard to believe.'],
            steps: [
                'Teach phrases from mild doubt to strong disagreement.',
                'One student reads a claim and defends it. The panel challenges politely.',
                'The speaker must answer each challenge.',
                'Rotate. Groups decide which claims survived the panel.',
            ],
            icqs: [['Polite or rude disagreement?', 'Polite.'], ['What must the speaker do?', 'Answer each challenge.']],
            worksheet: {
                title: 'Fact-check panel',
                instructions: 'Defend your claim. Panel: challenge politely.',
                sections: [
                    { heading: 'Claim cards (cut up)', kind: 'cards', items: ['Social media makes people less lonely.', 'Newspapers will disappear by 2035.', 'Influencers are more trusted than journalists.', 'Most news online is fake.', 'People read less than ever before.', 'AI-written news is more objective.'] },
                    { heading: 'Phrase scale', kind: 'table', columns: ['Mild doubt', 'Stronger doubt', 'Polite disagreement'], rows: [['I’m not entirely sure …', 'I find that hard to believe.', 'With respect, I see it differently.'], ['That may be true to some extent …', 'I’d question whether …', 'I’m afraid I can’t agree.']] },
                ],
            },
        },
    ],
    8: [
        {
            id: 'grammar', title: 'Predictions that went wrong', focus: 'Grammar', languagePoint: 'Future in the past: was going to, would, was about to',
            format: 'Quiz + discussion', interaction: 'Pairs, then groups', minutes: 20, lesson: '8A',
            aim: 'Students talk about past predictions and plans with future-in-the-past forms.',
            prep: ['One quiz for each pair.'],
            language: ['In the 1950s, people thought we would have flying cars by 2000.', 'Experts said the internet was going to be a passing trend.', 'I was about to leave when the phone rang.', 'We were to meet at noon, but …'],
            steps: [
                'Pairs guess who made each prediction and when.',
                'Check. Discuss with future-in-the-past forms.',
                'Students share a personal plan that didn’t happen: “I was going to …, but …”',
                'Groups write one prediction for 2050 that might go wrong.',
            ],
            icqs: [['What do you guess?', 'Who made each prediction and when.'], ['What do groups write?', 'A prediction for 2050.']],
            worksheet: {
                title: 'Predictions that went wrong',
                instructions: 'Who said it? Was it right?',
                sections: [
                    { heading: 'Predictions', kind: 'list', items: ['“There is no reason anyone would want a computer in their home.” (1977)', '“The horse is here to stay, but the automobile is only a novelty.” (1903)', '“Television won’t last. People will soon get tired of staring at a box.” (1946)', '“By 2000, we will all live on the Moon.” (1960s magazine)'] },
                    { heading: 'Our 2050 prediction', kind: 'lines', lines: 2 },
                ],
                answerKey: ['Ken Olsen, computer company founder', 'A bank president advising against investing in Ford', 'Darryl Zanuck, film producer', 'Popular science magazines'],
            },
        },
        {
            id: 'vocabulary', title: 'Innovation word lab', focus: 'Vocabulary', languagePoint: 'Word formation; innovation',
            format: 'Word-building race + invention pitch', interaction: 'Teams', minutes: 20, lesson: '8B',
            aim: 'Students build word families with prefixes and suffixes and use them to describe innovations.',
            prep: ['Base word cards.'],
            language: ['innovate → innovation → innovative → innovator', 'sustain → sustainable → sustainability', 'revolution → revolutionary → revolutionise', 'predict → unpredictable'],
            steps: [
                'Teams race to complete the word family table.',
                'Check, including stress shifts (inNOvative, innoVAtion).',
                'Teams describe an invention using six words from the table.',
            ],
            icqs: [['What do teams complete first?', 'The word family table.'], ['How many words in your invention description?', 'Six from the table.']],
            worksheet: {
                title: 'Innovation word lab',
                instructions: 'Complete the word families.',
                sections: [
                    { heading: 'Word families', kind: 'table', columns: ['Verb', 'Noun', 'Adjective', 'Person'], rows: [['innovate', '', '', ''], ['sustain', '', '', '—'], ['—', 'revolution', '', ''], ['predict', '', '(un)', '—'], ['create', '', '', '']] },
                ],
                answerKey: ['innovation, innovative, innovator', 'sustainability, sustainable', 'revolutionise; revolutionary; revolutionary', 'prediction, (un)predictable', 'creation / creativity, creative, creator'],
            },
        },
        {
            id: 'function', title: 'The pitch', focus: 'Functional language', languagePoint: 'Pitching an idea; emphatic structures',
            format: 'Investor pitch with Q&A', interaction: 'Groups of three + investor panel', minutes: 30, lesson: '8C',
            aim: 'Students pitch an idea persuasively, using emphatic structures, and handle tough questions.',
            prep: ['Planning sheets. Investor money cards.'],
            language: ['What we’re offering is …', 'The thing is, nobody else does this.', 'All you need is a phone.', 'What makes us different is …', 'That’s a great question. Let me explain.', 'I’m glad you asked that.'],
            steps: [
                'Teach emphatic structures (What …, All …, The thing is …).',
                'Groups develop a startup idea: problem, solution, target market, price, why now.',
                'Each group pitches for 2 minutes. The investor panel asks three tough questions.',
                'Investors distribute money and explain their choices.',
            ],
            icqs: [['How long is the pitch?', 'Two minutes.'], ['How many questions do investors ask?', 'Three.']],
            worksheet: {
                title: 'The pitch',
                instructions: 'Plan your pitch. Use emphatic structures.',
                sections: [
                    { heading: 'Pitch plan', kind: 'table', columns: ['Part', 'Notes'], rows: [['The problem', ''], ['Our solution (What we offer is …)', ''], ['Target market', ''], ['Price', ''], ['What makes us different', '']] },
                    { heading: 'Emphatic structures', kind: 'box', items: ['What we’re offering is … · All you need is … · The thing is, … · What makes us different is … · It’s … that …'] },
                ],
            },
        },
    ],
};
