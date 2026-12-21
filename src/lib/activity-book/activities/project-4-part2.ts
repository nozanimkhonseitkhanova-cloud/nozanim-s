import type { BookActivities } from '../types';

// Project 4 (Teens 4), Units 4–6. Teenagers about 13–15, A2+/B1.

export const project4Part2: BookActivities = {
    4: [
        {
            id: 'grammar', title: 'Knight school: -ing or to?', focus: 'Grammar', languagePoint: 'Verb + -ing or infinitive',
            format: 'Sorting race, then interviews', interaction: 'Teams, then pairs', minutes: 20, lesson: 'Grammar',
            aim: 'Students use verbs followed by -ing or to + infinitive to talk about a knight’s training and their own lives.',
            prep: ['Verb cards; sorting mats.'],
            language: ['Knights practised fighting every day.', 'They wanted to become heroes.', 'I enjoy reading, but I hate getting up early.', 'I hope to travel.'],
            steps: [
                'Teams race to sort verbs: + -ing (enjoy, finish, practise, hate*, can’t stand) and + to (want, hope, decide, learn, promise).',
                'Check. Point out that like, love and hate can take both.',
                'Pairs interview each other with six questions using the verbs (“What do you enjoy doing at the weekend?”).',
            ],
            icqs: [['“Enjoy” + -ing or to?', '-ing.'], ['“Decide” + -ing or to?', 'To.'], ['How many questions?', 'Six.']],
            worksheet: {
                title: 'Knight school',
                instructions: 'Sort the verbs. Then complete the sentences.',
                sections: [
                    { heading: 'Verbs', kind: 'cards', items: ['enjoy', 'want', 'practise', 'decide', 'finish', 'hope', 'can’t stand', 'learn', 'promise', 'avoid'] },
                    { heading: 'Complete', kind: 'list', items: ['Young knights practised ___ (ride) horses.', 'He decided ___ (fight) the dragon.', 'I can’t stand ___ (wait) for the bus.', 'She learnt ___ (use) a sword.', 'We hope ___ (visit) a castle.'] },
                ],
                answerKey: ['+ -ing: enjoy, practise, finish, can’t stand, avoid. + to: want, decide, hope, learn, promise.', 'riding', 'to fight', 'waiting', 'to use', 'to visit'],
            },
        },
        {
            id: 'vocabulary', title: 'Bored or boring? Adjective auction', focus: 'Vocabulary', languagePoint: 'Adjectives with -ed and -ing; There’s someone + -ing; can see / hear someone + -ing',
            format: 'Grammar auction', interaction: 'Teams', minutes: 15, lesson: 'Vocabulary',
            aim: 'Students distinguish -ed (feelings) and -ing (causes) adjectives and describe scenes with There’s someone + -ing.',
            prep: ['Auction sheet; play money (1,000 per team).'],
            language: ['The film was boring, so I was bored.', 'I was frightened because the noise was frightening.', 'There’s someone knocking at the door.', 'I can hear a dog barking.'],
            steps: [
                'Explain: -ed = how you feel; -ing = what makes you feel it.',
                'Teams read the sentences (some wrong) and bid money on those they think are correct.',
                'Reveal answers. Teams lose money on wrong sentences. The richest team wins.',
            ],
            icqs: [['How you feel: -ed or -ing?', '-ed.'], ['Bid on correct or wrong sentences?', 'Correct.'], ['How much money to start?', '1,000.']],
            worksheet: {
                title: 'Adjective auction',
                instructions: 'Bid on the correct sentences.',
                sections: [
                    { heading: 'Sentences', kind: 'table', columns: ['Sentence', 'Bid', 'Correct?'], rows: [['The film was bored.', '', ''], ['I was frightened by the noise.', '', ''], ['The castle tour was really interesting.', '', ''], ['There’s someone climb the wall.', '', ''], ['I can hear a horse galloping.', '', ''], ['We were exciting about the trip.', '', ''], ['The ending was surprising.', '', ''], ['I was very tiring after the battle.', '', '']] },
                ],
                answerKey: ['Correct: 2, 3, 5, 7.', 'Wrong: 1 boring, 4 climbing, 6 excited, 8 tired.'],
            },
        },
        {
            id: 'everyday', title: 'At the medieval banquet', focus: 'Functional language', languagePoint: 'Ordering a meal; asking people to do things',
            format: 'Restaurant role-play', interaction: 'Groups of three', minutes: 20, lesson: 'Everyday English',
            aim: 'Students order food and make polite requests in a role-play.',
            prep: ['Menu cards; role cards (waiter and two customers with a problem).'],
            language: ['Are you ready to order? – Yes. I’d like the roast chicken, please.', 'Could you bring some water, please?', 'Would you mind opening the window?', 'Can I have the bill, please?'],
            steps: [
                'Teach polite requests: Could you …? Would you mind …ing? Can I have …?',
                'Groups role-play: order, one problem (cold food, wrong dish), and paying.',
                'Swap roles. Best performance wins a “golden goblet”.',
            ],
            icqs: [['“Would you mind” + -ing or to?', '-ing.'], ['How many problems?', 'One.'], ['Swap roles: yes or no?', 'Yes.']],
            worksheet: {
                title: 'The medieval banquet',
                instructions: 'Order a meal. Solve a problem. Ask for the bill.',
                sections: [
                    { heading: 'Menu', kind: 'box', items: ['Starters: vegetable soup · bread and cheese', 'Main courses: roast chicken · fish pie · bean stew', 'Desserts: apple pie · honey cake', 'Drinks: water · apple juice'] },
                    { heading: 'Problems', kind: 'cards', items: ['Your soup is cold.', 'You ordered fish, not chicken.', 'There’s no spoon.', 'The bill is wrong.'] },
                    { heading: 'Phrases', kind: 'box', items: ['I’d like …, please.', 'Could you …, please?', 'Would you mind …ing?', 'Can I have the bill, please?'] },
                ],
            },
        },
    ],
    5: [
        {
            id: 'grammar', title: 'Recycling journey: the passive', focus: 'Grammar', languagePoint: 'Passive voice: present simple',
            format: 'Process flowchart', interaction: 'Pairs', minutes: 20, lesson: 'Grammar',
            aim: 'Students describe a process using the present simple passive.',
            prep: ['Process step cards (jumbled).'],
            language: ['The bottles are collected.', 'They are taken to a factory.', 'The plastic is cleaned and melted.', 'New products are made.'],
            steps: [
                'Show: am / is / are + past participle when the action is more important than who does it.',
                'Pairs order the jumbled step cards for a plastic bottle’s journey.',
                'They write each step in the passive and draw a flowchart.',
                'Then they explain a second process (paper or glass) to another pair.',
            ],
            icqs: [['Plural: is or are?', 'Are.'], ['Who does it: important or not?', 'Not important.'], ['Order the cards first: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Recycling journey',
                instructions: 'Put the steps in order. Write them in the passive.',
                sections: [
                    { heading: 'Steps', kind: 'cards', items: ['cut / plastic / into small pieces', 'collect / bottles / from homes', 'make / new products', 'take / bottles / to a factory', 'clean and melt / the pieces', 'sort / bottles / by colour'] },
                    { heading: 'Flowchart', kind: 'lines', lines: 6 },
                ],
                answerKey: ['1 The bottles are collected from homes.', '2 They are taken to a factory.', '3 They are sorted by colour.', '4 The plastic is cut into small pieces.', '5 The pieces are cleaned and melted.', '6 New products are made.'],
            },
        },
        {
            id: 'vocabulary', title: 'Passive through time: news headlines', focus: 'Grammar', languagePoint: 'Passive voice: different tenses; the environment',
            format: 'Headline race', interaction: 'Teams', minutes: 15, lesson: 'Vocabulary',
            aim: 'Students write environmental news in passive forms of different tenses.',
            prep: ['Headline note cards; mini whiteboards.'],
            language: ['Two hundred trees were planted last year.', 'The river has been cleaned.', 'A new park will be opened next month.', 'pollution, litter, waste, energy, endangered species'],
            steps: [
                'Review the environment vocabulary with a quick definition game.',
                'Show the passive in past simple, present perfect and will.',
                'Teams race to write full headlines from notes. Points for correct tense and passive form.',
            ],
            icqs: [['“Last year”: were planted or have been planted?', 'Were planted.'], ['Future passive?', 'Will be + past participle.'], ['One point or two for each headline?', 'Two: one for tense, one for form.']],
            worksheet: {
                title: 'Environment news',
                instructions: 'Write the headlines in the passive.',
                sections: [
                    { heading: 'Notes', kind: 'list', items: ['200 trees / plant / last year', 'the river / clean / (just)', 'a new park / open / next month', 'plastic bags / ban / in 2020', 'solar panels / put / on the school roof / (already)'] },
                ],
                answerKey: ['200 trees were planted last year.', 'The river has just been cleaned.', 'A new park will be opened next month.', 'Plastic bags were banned in 2020.', 'Solar panels have already been put on the school roof.'],
            },
        },
        {
            id: 'culture', title: 'Project: Environment problems poster', focus: 'Functional language', languagePoint: 'Expressing worries; definitions',
            format: 'Poster and town meeting', interaction: 'Groups', minutes: 25, lesson: 'Culture & project',
            aim: 'Students express worries about local environmental problems and propose solutions in a poster.',
            prep: ['A3 paper; problem cards.'],
            language: ['I’m worried about …', 'What worries me is …', 'It’s a problem because …', 'Pollution is something which …'],
            steps: [
                'Teach phrases for worries. Students say what worries them about their town.',
                'Groups choose one problem and make a poster: problem, causes, three solutions.',
                'Town meeting: each group presents. Others ask one question.',
            ],
            icqs: [['How many solutions?', 'Three.'], ['One problem or many?', 'One.'], ['Others ask how many questions?', 'One.']],
            worksheet: {
                title: 'Environment poster',
                instructions: 'Choose a problem. Plan your poster.',
                sections: [
                    { heading: 'Problems', kind: 'cards', items: ['litter in the park', 'traffic and air pollution', 'too much plastic', 'wasting water', 'noise pollution', 'no green spaces'] },
                    { heading: 'Plan', kind: 'table', columns: ['', ''], rows: [['Problem', ''], ['Causes', ''], ['Solution 1', ''], ['Solution 2', ''], ['Solution 3', '']] },
                    { heading: 'Phrases', kind: 'box', items: ['I’m worried about …', 'What worries me is …', 'It’s a problem because …'] },
                ],
            },
        },
    ],
    6: [
        {
            id: 'grammar', title: 'If … then … consequences chain', focus: 'Grammar', languagePoint: 'First conditional; future time clauses',
            format: 'Consequences chain', interaction: 'Groups', minutes: 15, lesson: 'Grammar',
            aim: 'Students talk about real possibilities with If + present, will + verb, and use when / as soon as / until.',
            prep: ['Starter cards.'],
            language: ['If I tell my friend the secret, she’ll be angry.', 'If she’s angry, she won’t talk to me.', 'I’ll call you as soon as I get home.', 'When I see him, I’ll ask him.'],
            steps: [
                'Show: If / when / as soon as + present simple, will + verb. No will after if!',
                'Groups take a starter card and build a chain of six consequences.',
                'Groups read their chain. The funniest or most dramatic chain wins.',
            ],
            icqs: [['“If I will tell” or “If I tell”?', 'If I tell.'], ['How many consequences?', 'Six.'], ['“As soon as I get home”: present or future?', 'Present.']],
            worksheet: {
                title: 'Consequences chain',
                instructions: 'Make a chain of six consequences.',
                sections: [
                    { heading: 'Starters', kind: 'cards', items: ['If I forget my friend’s birthday, …', 'If I borrow my brother’s phone without asking, …', 'If I tell a secret, …', 'If I don’t do my homework, …'] },
                    { heading: 'Our chain', kind: 'lines', lines: 6 },
                    { heading: 'Complete', kind: 'list', items: ['I’ll text you as soon as I ___ (arrive).', 'If you ___ (not hurry), we’ll miss the bus.', 'We ___ (wait) until you finish.'] },
                ],
                answerKey: ['arrive', 'don’t hurry', 'will wait / ’ll wait'],
            },
        },
        {
            id: 'vocabulary', title: 'Phrasal verb friendship stories', focus: 'Phrasal verbs', languagePoint: 'Phrasal verbs: get on with, fall out, make up, let down, put up with',
            format: 'Story strip and retell', interaction: 'Pairs', minutes: 15, lesson: 'Vocabulary',
            aim: 'Students use relationship phrasal verbs to tell a friendship story.',
            prep: ['Picture strip story cards.'],
            language: ['Tom and Max get on well with each other.', 'They fell out about a girl.', 'Max let Tom down.', 'In the end, they made up.'],
            steps: [
                'Match phrasal verbs to meanings.',
                'Pairs order the picture strip and write a caption for each picture with a phrasal verb.',
                'Pairs retell the story from memory to another pair.',
            ],
            icqs: [['Stop being friends after an argument: fall out or make up?', 'Fall out.'], ['Become friends again?', 'Make up.'], ['Retell from memory: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Friendship stories',
                instructions: 'Match the phrasal verbs. Then write captions for the story.',
                sections: [
                    { heading: 'Match', kind: 'table', columns: ['Phrasal verb', 'Meaning'], rows: [['get on with', 'a stop being friends'], ['fall out', 'b disappoint someone'], ['make up', 'c have a good relationship'], ['let down', 'd become friends again'], ['put up with', 'e accept something annoying']] },
                    { heading: 'Captions', kind: 'lines', lines: 5 },
                ],
                answerKey: ['get on with – c', 'fall out – a', 'make up – d', 'let down – b', 'put up with – e'],
            },
        },
        {
            id: 'culture', title: 'Project: Class problem page', focus: 'Functional language', languagePoint: 'Advice; expressing purpose (to / so that / in order to)',
            format: 'Agony aunt problem page', interaction: 'Groups', minutes: 25, lesson: 'Culture & project',
            aim: 'Students write problem letters and replies with advice and purpose clauses.',
            prep: ['Envelopes; paper.'],
            language: ['Dear Agony Aunt, my best friend … What should I do?', 'You should talk to her so that she understands.', 'Write her a message to say sorry.', 'If you … , she’ll …'],
            steps: [
                'Each student writes a short, anonymous friendship problem (it can be invented) and puts it in an envelope.',
                'Groups take two envelopes and write replies: three pieces of advice, one purpose clause and one first conditional.',
                'Collect everything into a class problem page. Students read it and choose the best advice.',
            ],
            icqs: [['Write your name on the problem?', 'No.'], ['How many pieces of advice?', 'Three.'], ['Include a first conditional: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Class problem page',
                instructions: 'Write a problem. Then reply to another problem.',
                sections: [
                    { heading: 'My problem', kind: 'lines', lines: 4 },
                    { heading: 'Phrases', kind: 'box', items: ['You should … / You shouldn’t …', 'Why don’t you …?', '… so that …', '… to / in order to …', 'If you …, he / she will …'] },
                    { heading: 'Our reply', kind: 'lines', lines: 6 },
                ],
            },
        },
    ],
};
