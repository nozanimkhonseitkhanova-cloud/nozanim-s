import type { BookActivities } from '../types';

// Academy Stars 6, units 6–10 (A2 Key for Schools, children about 11–12).

export const stars6Part2: BookActivities = {
    6: [
        {
            id: 'grammar', title: 'Market gossip chain', focus: 'Grammar', languagePoint: 'Reported speech (statements)',
            format: 'Reporting chain', interaction: 'Groups of four', minutes: 15, lesson: 'Grammar',
            aim: 'Children report what market sellers said, changing tenses and pronouns.',
            prep: ['Speech-bubble cards from market sellers.'],
            language: ['“I sell fresh fruit.” → She said (that) she sold fresh fruit.', '“We are closing at six.” → He said they were closing at six.', '“I can give you a discount.” → She said she could give me a discount.'],
            steps: [
                'Show the tense change: sell → sold, am → was, can → could, will → would.',
                'Child A reads a card quietly to B. B reports to C: “She said that …”. C reports to D.',
                'D writes the sentence. Compare with the card.',
            ],
            icqs: [['“I sell” → she said she ___?', 'Sold.'], ['“Can” → ?', 'Could.'], ['Who writes the sentence?', 'The last child.']],
            worksheet: {
                title: 'Market gossip',
                instructions: 'Report what the sellers said.',
                sections: [
                    { heading: 'Rewrite', kind: 'list', items: ['“I sell fresh fruit.” → She said ___.', '“We are closing at six.” → He said ___.', '“I can give you a discount.” → She said ___.', '“This bag is very popular.” → He said ___.', '“I will bring more tomorrow.” → She said ___.'] },
                ],
                answerKey: ['she sold fresh fruit', 'they were closing at six', 'she could give me a discount', 'that bag was very popular', 'she would bring more the next day'],
            },
        },
        {
            id: 'language', title: 'Question tag sales pitch', focus: 'Grammar', languagePoint: 'Question tags',
            format: 'Tag ping-pong, then pitch', interaction: 'Pairs', minutes: 15, lesson: 'Language in use',
            aim: 'Children add question tags to check information and persuade.',
            prep: ['Product cards.'],
            language: ['It’s amazing, isn’t it?', 'You don’t have one, do you?', 'It can fly, can’t it?', 'You’d like one, wouldn’t you?'],
            steps: [
                'Show: positive sentence → negative tag; negative sentence → positive tag.',
                'Ping-pong: A says a sentence, B adds the tag. Ten fast turns.',
                'Pairs write a 30-second sales pitch with three question tags and perform it.',
            ],
            icqs: [['“It’s amazing” → tag?', 'Isn’t it?'], ['“You don’t have one” → tag?', 'Do you?'], ['How many tags in the pitch?', 'Three.']],
            worksheet: {
                title: 'Question tags',
                instructions: 'Add the tags. Then write a sales pitch.',
                sections: [
                    { heading: 'Complete', kind: 'list', items: ['It’s really cool, ___?', 'You haven’t seen this before, ___?', 'It works with any phone, ___?', 'You can use it at school, ___?', 'Your friends would love it, ___?'] },
                    { heading: 'Products', kind: 'cards', items: ['glow-in-the-dark trainers', 'a talking pencil case', 'a solar-powered bag', 'a self-cleaning water bottle'] },
                    { heading: 'Our pitch', kind: 'lines', lines: 4 },
                ],
                answerKey: ['isn’t it', 'have you', 'doesn’t it', 'can’t you', 'wouldn’t they'],
            },
        },
        {
            id: 'speaking', title: 'Pitch your product', focus: 'Functional language', languagePoint: 'Persuade; give opinions; advertising words',
            format: 'Mini “Dragons’ Den”', interaction: 'Groups', minutes: 20, lesson: 'Speaking',
            aim: 'Children present a product persuasively and respond to questions from judges.',
            prep: ['Planning sheets; play money for the judges.'],
            language: ['Our product is perfect for …', 'You’ll never need … again.', 'It’s better than … because …', 'In my opinion, …'],
            steps: [
                'Groups invent a product: name, price, slogan and three features.',
                'Each group pitches in one minute. The judges (another group) ask two questions.',
                'Judges “invest” play money. The winner has the most money.',
            ],
            icqs: [['How many features?', 'Three.'], ['How long is the pitch?', 'One minute.'], ['Judges ask how many questions?', 'Two.']],
            worksheet: {
                title: 'Pitch your product',
                instructions: 'Plan your product. Then pitch it.',
                sections: [
                    { heading: 'Plan', kind: 'table', columns: ['Product', 'Our idea'], rows: [['Name', ''], ['Price', ''], ['Slogan', ''], ['Feature 1', ''], ['Feature 2', ''], ['Feature 3', '']] },
                    { heading: 'Phrases', kind: 'box', items: ['Our product is perfect for …', 'You’ll never need … again.', 'It’s better than … because …', 'In my opinion, …'] },
                ],
            },
        },
    ],
    7: [
        {
            id: 'grammar', title: 'Press conference report', focus: 'Grammar', languagePoint: 'Reported Wh- questions',
            format: 'Interview and report', interaction: 'Groups', minutes: 20, lesson: 'Grammar',
            aim: 'Children report Wh- questions with asked + question word + subject + verb.',
            prep: ['Sports star role cards.'],
            language: ['“Where do you train?” → She asked where I trained.', '“How did you feel?” → He asked how I had felt.', 'No question mark; no do / did.'],
            steps: [
                'Show the word order change: “Where do you train?” → She asked where I trained.',
                'One child is a sports star. The “journalists” ask five Wh- questions.',
                'The star reports the questions to the class: “Ali asked me where I trained.”',
            ],
            icqs: [['In reported questions, use “do / did”?', 'No.'], ['Question mark at the end?', 'No.'], ['How many questions?', 'Five.']],
            worksheet: {
                title: 'Press conference',
                instructions: 'Report the questions.',
                sections: [
                    { heading: 'Rewrite', kind: 'list', items: ['“Where do you train?” → He asked me ___.', '“When did you start?” → She asked me ___.', '“Who is your coach?” → They asked me ___.', '“How do you stay calm?” → He asked me ___.'] },
                ],
                answerKey: ['where I trained', 'when I had started', 'who my coach was', 'how I stayed calm'],
            },
        },
        {
            id: 'language', title: 'Did she ask if …? Survey report', focus: 'Grammar', languagePoint: 'Reported yes/no questions with if / whether',
            format: 'Survey and report', interaction: 'Whole class mingle', minutes: 15, lesson: 'Language in use',
            aim: 'Children report yes/no questions using if or whether.',
            prep: ['One sheet per child.'],
            language: ['“Do you play a team sport?” → She asked me if I played a team sport.', '“Have you won a medal?” → He asked whether I had won a medal.'],
            steps: [
                'Children write three yes/no questions about sport.',
                'They mingle and ask three classmates.',
                'In pairs, children report: “Tom asked me if I played a team sport. I said yes.”',
            ],
            icqs: [['Yes/no questions are reported with if or what?', 'If (or whether).'], ['How many classmates?', 'Three.'], ['Report the answer too: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Sports survey',
                instructions: 'Write and ask yes/no questions. Then report them.',
                sections: [
                    { heading: 'My questions', kind: 'lines', lines: 3 },
                    { heading: 'Reported', kind: 'list', items: ['___ asked me if ___.', '___ asked me whether ___.', '___ asked me if ___.'] },
                ],
            },
        },
        {
            id: 'speaking', title: 'Sports day planning', focus: 'Functional language', languagePoint: 'Discuss options and agree; sport',
            format: 'Group decision', interaction: 'Groups of four', minutes: 15, lesson: 'Speaking',
            aim: 'Children discuss options and reach agreement on a sports day plan.',
            prep: ['Option cards.'],
            language: ['What do you think about …?', 'I’d rather … than …', 'Let’s go for …', 'OK, so we’ve agreed that …'],
            steps: [
                'Groups choose four events, one prize and one rule for a sports day.',
                'Everyone must give an opinion on each choice.',
                'Groups present: “We’ve agreed that …”',
            ],
            icqs: [['How many events?', 'Four.'], ['Must everyone give an opinion?', 'Yes.'], ['Start the summary with?', '“We’ve agreed that …”']],
            worksheet: {
                title: 'Sports day plan',
                instructions: 'Agree on four events, one prize and one rule.',
                sections: [
                    { heading: 'Options', kind: 'cards', items: ['sack race', 'relay race', 'tug of war', 'long jump', 'egg and spoon race', 'basketball shoot-out', 'medals', 'a trophy', 'everyone must wear a team colour', 'no running in the hall'] },
                    { heading: 'Phrases', kind: 'box', items: ['What do you think about …?', 'I’d rather … than …', 'Let’s go for …', 'OK, so we’ve agreed that …'] },
                    { heading: 'Our plan', kind: 'lines', lines: 3 },
                ],
            },
        },
    ],
    8: [
        {
            id: 'grammar', title: 'Invention quiz: was invented by …', focus: 'Grammar', languagePoint: 'Past simple passive',
            format: 'Team quiz', interaction: 'Teams', minutes: 15, lesson: 'Grammar',
            aim: 'Children use was / were + past participle to talk about inventions and history.',
            prep: ['Quiz cards.'],
            language: ['The World Wide Web was invented by Tim Berners-Lee.', 'The first email was sent in 1971.', 'The first emojis were made in Japan.'],
            steps: [
                'Show: active → passive. Use “by” for the person.',
                'Teams answer quiz questions in full passive sentences.',
                'A point for the right fact and a point for the correct sentence.',
            ],
            icqs: [['Singular: was or were?', 'Was.'], ['The person goes after which word?', 'By.'], ['How many points per question?', 'Two.']],
            worksheet: {
                title: 'Invention quiz',
                instructions: 'Answer with passive sentences.',
                sections: [
                    { heading: 'Quiz', kind: 'list', items: ['The World Wide Web / invent / Tim Berners-Lee', 'The first email / send / 1971', 'The first emojis / make / Japan', 'The first mobile phone call / make / 1973', 'The first smartphones / sell / the 1990s'] },
                ],
                answerKey: ['The World Wide Web was invented by Tim Berners-Lee.', 'The first email was sent in 1971.', 'The first emojis were made in Japan.', 'The first mobile phone call was made in 1973.', 'The first smartphones were sold in the 1990s.'],
            },
        },
        {
            id: 'language', title: 'Online safety rules', focus: 'Grammar', languagePoint: 'Modal review: must, mustn’t, should, have to, don’t have to, can',
            format: 'Rule sorting and poster', interaction: 'Pairs', minutes: 20, lesson: 'Language in use',
            aim: 'Children use modals to write online safety rules.',
            prep: ['Situation cards; A3 paper.'],
            language: ['You mustn’t share your password.', 'You should tell an adult.', 'You don’t have to reply to strangers.', 'You can block people.'],
            steps: [
                'Review the meanings: must / have to (necessary), mustn’t (not allowed), don’t have to (not necessary), should (good idea).',
                'Pairs sort situation cards and write a rule for each.',
                'Pairs make an online safety poster with their five best rules.',
            ],
            icqs: [['Not allowed: mustn’t or don’t have to?', 'Mustn’t.'], ['Not necessary: mustn’t or don’t have to?', 'Don’t have to.'], ['How many rules on the poster?', 'Five.']],
            worksheet: {
                title: 'Online safety rules',
                instructions: 'Write a rule for each situation.',
                sections: [
                    { heading: 'Situations', kind: 'cards', items: ['A stranger asks for your address.', 'Someone posts an unkind comment.', 'A website asks for your password.', 'You want to download a game.', 'You see a strange link in an email.'] },
                    { heading: 'Modals', kind: 'box', items: ['must / have to', 'mustn’t', 'don’t have to', 'should / shouldn’t', 'can'] },
                    { heading: 'Our rules', kind: 'lines', lines: 5 },
                ],
            },
        },
        {
            id: 'speaking', title: 'Tech help desk', focus: 'Functional language', languagePoint: 'Explain problems and give instructions; technology',
            format: 'Help desk role-play', interaction: 'Pairs', minutes: 15, lesson: 'Speaking',
            aim: 'Children explain a tech problem and give step-by-step instructions.',
            prep: ['Problem cards.'],
            language: ['My laptop won’t turn on.', 'First, check that … Then, …', 'Have you tried restarting it?', 'If that doesn’t work, …'],
            steps: [
                'Teach tech words: charge, restart, download, upload, log in, battery, screen.',
                'A has a problem card; B gives three-step instructions.',
                'Swap after each card.',
            ],
            icqs: [['How many steps?', 'Three.'], ['Who has the problem card?', 'A.'], ['Swap after one card: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Tech help desk',
                instructions: 'Explain the problem. Help with three steps.',
                sections: [
                    { heading: 'Problems', kind: 'cards', items: ['My tablet won’t turn on.', 'I can’t log in to the class website.', 'My video won’t upload.', 'My headphones don’t work.'] },
                    { heading: 'Phrases', kind: 'box', items: ['First, check that …', 'Then, …', 'Have you tried …ing?', 'If that doesn’t work, …'] },
                ],
            },
        },
    ],
    9: [
        {
            id: 'grammar', title: 'Film news: has been released', focus: 'Grammar', languagePoint: 'Present perfect passive',
            format: 'Headline writing', interaction: 'Pairs', minutes: 15, lesson: 'Grammar',
            aim: 'Children use has / have been + past participle for recent film news.',
            prep: ['Note cards with film news.'],
            language: ['A new superhero film has been released.', 'The actors have been chosen.', 'The film has been nominated for an award.'],
            steps: [
                'Show: has / have been + past participle (news; who did it is not important).',
                'Pairs turn notes into news sentences.',
                'Pairs read their film news like TV presenters.',
            ],
            icqs: [['Plural: has been or have been?', 'Have been.'], ['Is it important who did it?', 'No.'], ['Read like a TV presenter: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Film news',
                instructions: 'Write news sentences with the present perfect passive.',
                sections: [
                    { heading: 'Notes', kind: 'list', items: ['a new superhero film / release', 'the actors / choose', 'the film / nominate for an award', 'the cinema tickets / sell out', 'the soundtrack / record'] },
                ],
                answerKey: ['A new superhero film has been released.', 'The actors have been chosen.', 'The film has been nominated for an award.', 'The cinema tickets have been sold out.', 'The soundtrack has been recorded.'],
            },
        },
        {
            id: 'language', title: 'Future cinema: will be …', focus: 'Grammar', languagePoint: 'Future passive',
            format: 'Prediction posters', interaction: 'Groups', minutes: 15, lesson: 'Language in use',
            aim: 'Children predict the future of films with will be + past participle.',
            prep: ['A3 paper.'],
            language: ['In 2050, films will be made by robots.', 'Tickets won’t be printed.', 'Films will be watched in 3D at home.'],
            steps: [
                'Show: will be + past participle.',
                'Groups write five predictions about films in 2050.',
                'Groups present. Others say “I agree / I don’t think so.”',
            ],
            icqs: [['Future passive: will be or will is?', 'Will be.'], ['How many predictions?', 'Five.'], ['Predictions for which year?', '2050.']],
            worksheet: {
                title: 'Future cinema',
                instructions: 'Write five predictions with the future passive.',
                sections: [
                    { heading: 'Ideas', kind: 'cards', items: ['make by robots', 'watch on glasses', 'print (tickets)', 'choose by the audience (endings)', 'film in space'] },
                    { heading: 'Our predictions', kind: 'lines', lines: 5 },
                ],
            },
        },
        {
            id: 'speaking', title: 'Film review panel', focus: 'Functional language', languagePoint: 'Give and justify opinions; film genres',
            format: 'Review panel', interaction: 'Groups of four', minutes: 15, lesson: 'Speaking',
            aim: 'Children review a film, giving reasons and reacting to others.',
            prep: ['Rating sheets.'],
            language: ['I’d give it four stars because …', 'The special effects were amazing.', 'I agree with you, but …', 'animation, sci-fi, documentary, comedy, thriller'],
            steps: [
                'Teach genres and review words: plot, special effects, soundtrack, characters.',
                'Each child reviews a film they know in 30 seconds and gives a star rating.',
                'Others react with one question or comment.',
            ],
            icqs: [['How long is each review?', '30 seconds.'], ['Give a reason for the stars: yes or no?', 'Yes.'], ['Others react how many times?', 'Once each.']],
            worksheet: {
                title: 'Film review panel',
                instructions: 'Review a film. Give stars and reasons.',
                sections: [
                    { heading: 'Review', kind: 'table', columns: ['', 'My notes'], rows: [['Title', ''], ['Genre', ''], ['Plot', ''], ['Best part', ''], ['Stars (1–5)', '']] },
                    { heading: 'Phrases', kind: 'box', items: ['I’d give it … stars because …', 'The … was / were amazing.', 'I agree with you, but …', 'Have you seen …?'] },
                ],
            },
        },
    ],
    10: [
        {
            id: 'grammar', title: 'If I were the president …', focus: 'Grammar', languagePoint: 'Second conditional',
            format: 'Chain game', interaction: 'Groups', minutes: 15, lesson: 'Grammar',
            aim: 'Children talk about imaginary situations with If + past, would + verb.',
            prep: ['Starter cards.'],
            language: ['If I were the president, I would plant a million trees.', 'If I had a robot, it would tidy my room.', 'What would you do if …?'],
            steps: [
                'Show: If + past simple, would + verb (imaginary). Use “If I were …”.',
                'Chain: A says “If I had a robot, I would go to the park.” B: “If I went to the park, I would …”.',
                'The chain continues until someone makes a mistake. Start a new card.',
            ],
            icqs: [['Real or imaginary?', 'Imaginary.'], ['If I was or If I were?', 'If I were (both OK, “were” is better).'], ['Second part: would or will?', 'Would.']],
            worksheet: {
                title: 'If I were …',
                instructions: 'Complete the sentences. Then play the chain game.',
                sections: [
                    { heading: 'Starters', kind: 'cards', items: ['If I were the president, …', 'If I had a robot, …', 'If I could fly, …', 'If I lived on Mars, …', 'If I found £1,000, …'] },
                    { heading: 'Complete', kind: 'list', items: ['If I ___ (be) a scientist, I ___ (invent) …', 'If we ___ (have) more time, we ___ (visit) …', 'If my friends ___ (can) fly, they ___ (go) …'] },
                ],
                answerKey: ['were, would invent', 'had, would visit', 'could, would go'],
            },
        },
        {
            id: 'language', title: 'Wish wall', focus: 'Grammar', languagePoint: 'I wish + past simple',
            format: 'Wish wall', interaction: 'Individual, then whole class', minutes: 15, lesson: 'Language in use',
            aim: 'Children express wishes about the present and the future of the world.',
            prep: ['Sticky notes.'],
            language: ['I wish there was less pollution.', 'I wish I could speak five languages.', 'I wish everyone had clean water.'],
            steps: [
                'Show: I wish + past simple (I want something to be different now).',
                'Children write three wishes on sticky notes: one for themselves, one for their town, one for the world.',
                'Put them on the wall. Children read and find the most popular wishes.',
            ],
            icqs: [['I wish + present or past?', 'Past.'], ['How many wishes?', 'Three.'], ['One for the world: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Wish wall',
                instructions: 'Write three wishes.',
                sections: [
                    { heading: 'Complete', kind: 'list', items: ['I wish I ___ (can) speak five languages.', 'I wish there ___ (be) less pollution.', 'I wish everyone ___ (have) clean water.'] },
                    { heading: 'My wishes', kind: 'table', columns: ['For …', 'I wish …'], rows: [['me', ''], ['my town', ''], ['the world', '']] },
                ],
                answerKey: ['could', 'was / were', 'had'],
            },
        },
        {
            id: 'speaking', title: 'A brighter future debate', focus: 'Functional language', languagePoint: 'Agree, disagree and give reasons; the future',
            format: 'Opinion line debate', interaction: 'Whole class', minutes: 20, lesson: 'Speaking',
            aim: 'Children give opinions with reasons about the future and respond politely.',
            prep: ['Statement cards; a line on the floor (agree → disagree).'],
            language: ['I strongly agree because …', 'I’m not so sure. I think …', 'That’s a good point, but …', 'In the future, …'],
            steps: [
                'Read a statement. Children stand on the line to show their opinion.',
                'Two children from each end give a reason.',
                'Anyone can change place after hearing the reasons. Ask who changed and why.',
            ],
            icqs: [['Agree: which end?', 'Teacher points: that end.'], ['Give a reason: yes or no?', 'Yes.'], ['Can you change place?', 'Yes.']],
            worksheet: {
                title: 'A brighter future',
                instructions: 'Agree or disagree. Give a reason.',
                sections: [
                    { heading: 'Statements', kind: 'cards', items: ['In the future, cars won’t need drivers.', 'Children should learn at home, not at school.', 'Everyone will live to 120.', 'We should live on Mars.', 'Phones should be banned in schools.'] },
                    { heading: 'Phrases', kind: 'box', items: ['I strongly agree because …', 'I’m not so sure. I think …', 'That’s a good point, but …'] },
                    { heading: 'My reasons', kind: 'lines', lines: 3 },
                ],
            },
        },
    ],
};
