import type { BookActivities } from '../types';

// Academy Stars 4, units 6–10 (A1 Movers, children about 9–10).

export const stars4Part2: BookActivities = {
    6: [
        {
            id: 'grammar', title: 'Freeze frame at six o’clock', focus: 'Grammar', languagePoint: 'Past continuous: he was sleeping; he wasn’t doing his homework',
            format: 'Freeze-frame drama', interaction: 'Groups of four', minutes: 15, lesson: 'Grammar',
            aim: 'Children describe what people were doing at a moment in the past.',
            prep: ['Scene cards (a park, a kitchen, a forest camp, a classroom).'],
            language: ['At six o’clock, Tom was reading.', 'Mia and Sam were cooking.', 'He wasn’t doing his homework.'],
            steps: [
                'Freeze in a pose. Say: “Yesterday at six o’clock, I was cooking.”',
                'Show was / were + -ing.',
                'Groups take a scene card and make a freeze frame: everyone does a different action.',
                'The class describes the frame: “She was sleeping. They were playing cards.”',
                'The group says one thing that is wrong: “No! He wasn’t sleeping. He was reading!”',
            ],
            icqs: [['Move or freeze?', 'Freeze.'], ['“They”: was or were?', 'Were.'], ['Past or now?', 'Past.']],
            worksheet: {
                title: 'Freeze frame',
                instructions: 'Make a freeze frame. Then write about another group.',
                sections: [
                    { heading: 'Scene cards (cut up)', kind: 'cards', items: ['a park at six o’clock', 'a kitchen at six o’clock', 'a forest camp at night', 'a classroom at ten o’clock'] },
                    { heading: 'Complete', kind: 'list', items: ['At six o’clock, I ___ (read).', 'My parents ___ (cook).', 'My brother ___ (not do) his homework.', 'We ___ (watch) a film.'] },
                ],
                answerKey: ['was reading', 'were cooking', 'wasn’t doing', 'were watching'],
            },
        },
        {
            id: 'language', title: 'Where were you going? Mystery interview', focus: 'Grammar', languagePoint: 'Past continuous questions',
            format: 'Witness interview', interaction: 'Pairs', minutes: 15, lesson: 'Language in use',
            aim: 'Children ask and answer past continuous questions about a mystery.',
            prep: ['Witness cards with information.'],
            language: ['Where were you going? – I was going to the school concert.', 'What were you doing at seven? – I was walking my dog.', 'Who were you talking to?'],
            steps: [
                'Tell the mystery: “Last night the school’s golden cup disappeared!”',
                'Witnesses (child A) get cards. Detectives (child B) ask the questions and take notes.',
                'Detectives move to a new witness. Repeat twice.',
                'Detectives compare notes and decide who saw the thief.',
            ],
            icqs: [['Witness: ask or answer?', 'Answer.'], ['Detectives take notes: yes or no?', 'Yes.'], ['Talk to how many witnesses?', 'Three.']],
            worksheet: {
                title: 'Mystery interview',
                instructions: 'Detective: ask the witnesses. Write notes.',
                sections: [
                    { heading: 'Witness cards (cut up)', kind: 'cards', items: ['At seven, I was walking my dog near the school. I saw a man with a big bag.', 'At seven, I was going to the school concert. The music room was dark.', 'At seven, I was cleaning the windows. A cat was sitting on the cup!', 'At seven, I was reading in the library. I heard a noise.'] },
                    { heading: 'Questions', kind: 'box', items: ['What were you doing at seven?', 'Where were you going?', 'What did you see?'] },
                    { heading: 'Notes', kind: 'lines', lines: 4 },
                ],
            },
        },
        {
            id: 'speaking', title: 'Folk tale play', focus: 'Functional language', languagePoint: 'Act out a play; the natural world',
            format: 'Readers’ theatre', interaction: 'Groups of five', minutes: 20, lesson: 'Speaking',
            aim: 'Children perform a short story from far away with past tenses and nature words.',
            prep: ['Print the play script (one per group).'],
            language: ['The wind was blowing and the river was rising.', 'While the girl was walking, she saw a golden fish.'],
            steps: [
                'Read the play with the class. Teach new nature words: river, waterfall, valley, cave, desert.',
                'Groups choose roles and practise.',
                'Groups add sound effects (wind, water).',
                'Perform for the class.',
            ],
            icqs: [['How many roles?', 'Five.'], ['Add sound effects: yes or no?', 'Yes.'], ['Read fast or clearly?', 'Clearly.']],
            worksheet: {
                title: 'The golden fish',
                instructions: 'Choose a role. Practise. Perform.',
                sections: [
                    { heading: 'Script', kind: 'box', items: ['Narrator: Long ago, a girl lived in a valley near a river.', 'Girl: One day, I was walking to the waterfall when I saw a golden fish.', 'Fish: Help me! I can’t get back to the river!', 'Girl: Don’t worry. I can carry you.', 'Narrator: While she was carrying the fish, the wind was blowing hard.', 'Fish: Thank you! Now I can give you one wish.', 'Girl: I wish for rain in the desert, for the animals.'] },
                ],
            },
        },
    ],
    7: [
        {
            id: 'grammar', title: 'Invention hall of fame', focus: 'Grammar', languagePoint: 'who, where, which',
            format: 'Definition match race', interaction: 'Teams', minutes: 15, lesson: 'Grammar',
            aim: 'Children join sentences about people, places and things with who, where and which.',
            prep: ['Sentence halves (one set per team).'],
            language: ['This is the man who invented the first computer.', 'This is a machine which washes clothes.', 'This is the place where they built the first plane.'],
            steps: [
                'Show the three words: who (people), which (things), where (places).',
                'Teams match sentence halves. The first correct team wins.',
                'Teams write definitions of three objects in the classroom without naming them.',
                'Other teams guess.',
            ],
            icqs: [['People: who or which?', 'Who.'], ['Places: who or where?', 'Where.'], ['Name your object?', 'No.']],
            worksheet: {
                title: 'Invention hall of fame',
                instructions: 'Match the halves. Then write your own definitions.',
                sections: [
                    { heading: 'First halves', kind: 'list', items: ['This is the man …', 'A robot is a machine …', 'A lab is a place …', 'An inventor is a person …'] },
                    { heading: 'Second halves', kind: 'box', items: ['… which can do jobs for people.', '… who invented the light bulb.', '… where scientists work.', '… who makes new things.'] },
                    { heading: 'Our definitions', kind: 'lines', lines: 3 },
                ],
                answerKey: ['This is the man who invented the light bulb.', 'A robot is a machine which can do jobs for people.', 'A lab is a place where scientists work.', 'An inventor is a person who makes new things.'],
            },
        },
        {
            id: 'language', title: 'Mine or yours? Lost gadgets', focus: 'Grammar', languagePoint: 'Possessive pronouns: mine, yours, his, hers, ours, theirs',
            format: 'Lost property game', interaction: 'Groups', minutes: 15, lesson: 'Language in use',
            aim: 'Children ask and answer about owners using possessive pronouns.',
            prep: ['Gadget picture cards with owner names.'],
            language: ['Is that your camera? – Yes, it’s mine.', 'Is this tablet yours? – No, it’s hers.', 'Those headphones are theirs.'],
            steps: [
                'Pick up a child’s pencil: “Is this yours?” – “Yes, it’s mine.”',
                'Show the pronouns on the board.',
                'Groups mix gadget cards. Each child secretly takes owner cards.',
                'Children ask “Is this yours?” to return all gadgets.',
            ],
            icqs: [['“My camera” = “mine” or “me”?', 'Mine.'], ['Answer with a pronoun: yes or no?', 'Yes.'], ['Show your owner cards?', 'No.']],
            worksheet: {
                title: 'Lost gadgets',
                instructions: 'Complete with mine, yours, his, hers, ours or theirs.',
                sections: [
                    { heading: 'Complete', kind: 'list', items: ['That’s my tablet. It’s ___.', 'This is Ana’s phone. It’s ___.', 'Is this your camera? Is it ___?', 'This is Tom’s laptop. It’s ___.', 'These are our headphones. They’re ___.'] },
                ],
                answerKey: ['mine', 'hers', 'yours', 'his', 'ours'],
            },
        },
        {
            id: 'speaking', title: 'Invention pitch', focus: 'Functional language', languagePoint: 'Give a presentation; technology and inventions',
            format: 'Invention fair', interaction: 'Groups of three', minutes: 25, lesson: 'Speaking',
            aim: 'Children design and present a new invention.',
            prep: ['A3 paper and pens.'],
            language: ['This is our invention. It’s a machine which …', 'You can use it when …', 'It’s better than … because …'],
            steps: [
                'Show a funny invention. Present it in one minute.',
                'Groups design an invention for a problem (tidying a room, homework, walking the dog).',
                'They draw it and plan a one-minute presentation.',
                'Invention fair: half the groups present while the others walk around. Then swap.',
                'Vote for the most useful invention.',
            ],
            icqs: [['Present for one minute or ten?', 'One minute.'], ['Solve a problem: yes or no?', 'Yes.'], ['Vote for your invention?', 'No.']],
            worksheet: {
                title: 'Invention pitch',
                instructions: 'Design your invention. Plan your presentation.',
                sections: [
                    { heading: 'Plan', kind: 'table', columns: ['Question', 'Our answer'], rows: [['What’s it called?', ''], ['What problem does it solve?', ''], ['How does it work?', ''], ['Why is it better than other things?', '']] },
                    { heading: 'Phrases', kind: 'box', items: ['This is our invention.', 'It’s a machine which …', 'You can use it when …', 'It’s better than … because …'] },
                ],
            },
        },
    ],
    8: [
        {
            id: 'grammar', title: 'Future predictions board', focus: 'Grammar', languagePoint: 'will / won’t for predictions',
            format: 'Agree–disagree walk', interaction: 'Whole class, then groups', minutes: 15, lesson: 'Grammar',
            aim: 'Children make predictions about nature and technology with will / won’t.',
            prep: ['Prediction cards.'],
            language: ['In 2050, cars will fly.', 'Children won’t use books.', 'This seed will grow into a tree.'],
            steps: [
                'Plant a seed (or show a picture): “It’ll grow. It won’t grow in the dark.”',
                'Read prediction cards. Children walk to Agree or Disagree.',
                'Groups write three predictions for 2050.',
                'Stick them on a “Future board”. Children add ticks for agree.',
            ],
            icqs: [['Future or past?', 'Future.'], ['“Won’t” = will not or want not?', 'Will not.'], ['Write how many predictions?', 'Three.']],
            worksheet: {
                title: 'Future predictions',
                instructions: 'Read the predictions. Agree or disagree? Then write three.',
                sections: [
                    { heading: 'Prediction cards', kind: 'cards', items: ['In 2050, cars will fly.', 'Robots will teach in schools.', 'People will live on the moon.', 'There won’t be any paper books.', 'We will eat food from insects.', 'Children won’t go to school.'] },
                    { heading: 'Our predictions', kind: 'lines', lines: 3 },
                ],
            },
        },
        {
            id: 'language', title: 'Will they …? Fortune teller', focus: 'Grammar', languagePoint: 'Questions with will',
            format: 'Paper fortune teller', interaction: 'Pairs', minutes: 15, lesson: 'Language in use',
            aim: 'Children ask Will …? questions and answer with short answers and I think.',
            prep: ['One fortune teller template per child.'],
            language: ['Will children still use books? – No, they won’t. I think they’ll use laptops.', 'Will I be famous? – Yes, you will!'],
            steps: [
                'Show how to fold the fortune teller.',
                'Children write eight short answers inside (Yes, you will / No, you won’t / I think …).',
                'Pairs ask Will …? questions and open the fortune teller for the answer.',
                'Children report the funniest answer.',
            ],
            icqs: [['Write answers or questions inside?', 'Answers.'], ['Ask with “Will” or “Do”?', 'Will.'], ['Answer seriously or for fun?', 'For fun.']],
            worksheet: {
                title: 'Fortune teller',
                instructions: 'Fold the paper. Write answers. Ask Will …? questions.',
                sections: [
                    { heading: 'Answers to write inside', kind: 'box', items: ['Yes, you will!', 'No, you won’t.', 'I think you’ll …', 'Maybe!'] },
                    { heading: 'Question ideas', kind: 'list', items: ['Will I be famous?', 'Will I live in a big city?', 'Will I have a robot?', 'Will I travel to space?'] },
                ],
            },
        },
        {
            id: 'vocabulary', title: 'Plant and animal parts game', focus: 'Vocabulary', languagePoint: 'Parts of plants and animals; play a game',
            format: 'Pictionary race', interaction: 'Teams', minutes: 15, lesson: 'Speaking',
            aim: 'Children learn parts of plants and animals and use them in a drawing game.',
            prep: ['Word cards.'],
            language: ['roots, stem, leaves, petals, seeds', 'wings, feathers, fur, tail, claws, beak', 'It’s got petals. It’s a flower!'],
            steps: [
                'Teach the words with a plant and a bird picture.',
                'Teams: one child draws a part from a card; the team guesses.',
                'Correct guess = one point. Next drawer.',
                'Finish: pairs label a plant and an animal on the sheet.',
            ],
            icqs: [['Draw or write letters?', 'Draw.'], ['Show the card to your team?', 'No.'], ['One point for each correct guess: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Plant and animal parts',
                instructions: 'Label the plant and the bird.',
                sections: [
                    { heading: 'Word cards (cut up)', kind: 'cards', items: ['roots', 'stem', 'leaves', 'petals', 'seeds', 'wings', 'feathers', 'fur', 'tail', 'claws', 'beak'] },
                    { heading: 'Plant', kind: 'list', items: ['1 ___ (under the ground)', '2 ___ (green, long)', '3 ___ (green, on the stem)', '4 ___ (colourful)'] },
                    { heading: 'Bird', kind: 'list', items: ['1 ___ (to fly)', '2 ___ (to eat)', '3 ___ (on the body)', '4 ___ (on the feet)'] },
                ],
                answerKey: ['Plant: roots, stem, leaves, petals', 'Bird: wings, beak, feathers, claws'],
            },
        },
    ],
    9: [
        {
            id: 'grammar', title: 'Science facts lab', focus: 'Grammar', languagePoint: 'Zero conditional: If it’s warm, snow melts.',
            format: 'Experiment stations', interaction: 'Groups', minutes: 20, lesson: 'Grammar',
            aim: 'Children describe facts and results with If + present, present.',
            prep: ['Simple stations: ice in warm water, a magnet and paper clips, salt in water, a plant without light (photo).'],
            language: ['If you heat ice, it melts.', 'If you put a magnet near metal, it sticks.', 'If plants don’t get water, they die.'],
            steps: [
                'Do one experiment: put ice in warm water. Say: “If you heat ice, it melts.”',
                'Show the structure: If + present, present.',
                'Groups visit four stations and write a zero conditional sentence at each.',
                'Groups read their sentences. Others say “True!” or “False!”',
            ],
            icqs: [['Both parts: present or future?', 'Present.'], ['How many stations?', 'Four.'], ['Touch the experiments carefully or quickly?', 'Carefully.']],
            worksheet: {
                title: 'Science facts lab',
                instructions: 'Visit each station. Write a sentence with If …',
                sections: [
                    { heading: 'Match', kind: 'list', items: ['If you heat ice, …', 'If you put a magnet near metal, …', 'If plants don’t get water, …', 'If you put salt in water, …'] },
                    { heading: 'Endings', kind: 'box', items: ['… they die.', '… it melts.', '… it disappears.', '… it sticks.'] },
                ],
                answerKey: ['it melts.', 'it sticks.', 'they die.', 'it disappears.'],
            },
        },
        {
            id: 'language', title: 'What happens if …? Water quiz', focus: 'Grammar', languagePoint: 'What happens if + present simple?',
            format: 'Team quiz with predictions', interaction: 'Teams', minutes: 15, lesson: 'Language in use',
            aim: 'Children ask and answer What happens if …? questions.',
            prep: ['A marble, a cork, a glass of water (or pictures).'],
            language: ['What happens if you put the marble in the water? – It sinks.', 'What happens if you put the cork in? – It floats.'],
            steps: [
                'Hold up a marble and a glass: “What happens if I put the marble in the water?” Teams predict.',
                'Do it. Teams with the right answer get a point.',
                'Continue with the quiz cards.',
                'Teams write one new What happens if …? question for the class.',
            ],
            icqs: [['Predict first or watch first?', 'Predict first.'], ['Sink: up or down?', 'Down.'], ['Write how many new questions?', 'One.']],
            worksheet: {
                title: 'Water quiz',
                instructions: 'Predict the answer. Then check.',
                sections: [
                    { heading: 'Questions', kind: 'list', items: ['What happens if you put a marble in water?', 'What happens if you put a cork in water?', 'What happens if you freeze water?', 'What happens if you leave a puddle in the sun?'] },
                ],
                answerKey: ['It sinks.', 'It floats.', 'It turns into ice.', 'It evaporates / disappears.'],
            },
        },
        {
            id: 'speaking', title: 'My water diary', focus: 'Functional language', languagePoint: 'Talk about how you use water',
            format: 'Survey and comparison', interaction: 'Pairs, then groups', minutes: 15, lesson: 'Speaking',
            aim: 'Children talk about how they use water and suggest ways to save it.',
            prep: ['One water diary sheet per child.'],
            language: ['I use water when I brush my teeth.', 'I take a shower every day.', 'If you turn off the tap, you save water.'],
            steps: [
                'Ask: “How do you use water every day?” Collect ideas.',
                'Children complete the diary for yesterday.',
                'Pairs compare: “I took two showers! How many did you take?”',
                'Groups write three tips to save water and share.',
            ],
            icqs: [['Today or yesterday?', 'Yesterday.'], ['Compare with a partner: yes or no?', 'Yes.'], ['How many tips?', 'Three.']],
            worksheet: {
                title: 'My water diary',
                instructions: 'Complete your diary. Compare. Write tips.',
                sections: [
                    { heading: 'Diary', kind: 'table', columns: ['Activity', 'How many times?'], rows: [['brush teeth', ''], ['shower / bath', ''], ['wash hands', ''], ['drink water', ''], ['water plants', '']] },
                    { heading: 'Our tips to save water', kind: 'lines', lines: 3 },
                ],
            },
        },
    ],
    10: [
        {
            id: 'grammar', title: 'Detective news flash', focus: 'Grammar', languagePoint: 'Present perfect: He’s caught the thief. He hasn’t …',
            format: 'Before–after picture changes', interaction: 'Pairs', minutes: 15, lesson: 'Grammar',
            aim: 'Children describe recent results with the present perfect.',
            prep: ['Before and after pictures of a detective’s office.'],
            language: ['Someone has opened the window.', 'The thief has taken the diamond.', 'The detective hasn’t found the key.'],
            steps: [
                'Change things in the classroom while children close their eyes. Say: “I’ve opened the door. I’ve moved the chair.”',
                'Show have / has + past participle.',
                'Pairs compare the before / after pictures and write six sentences.',
                'Pairs read their sentences like a TV news flash.',
            ],
            icqs: [['“He”: have or has?', 'Has.'], ['How many sentences?', 'Six.'], ['Read like a news reporter: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Detective news flash',
                instructions: 'Compare the pictures. Write what has changed.',
                sections: [
                    { heading: 'Before', kind: 'box', items: ['window closed', 'diamond on the table', 'cat asleep', 'clock on the wall', 'door locked'] },
                    { heading: 'After', kind: 'box', items: ['window open', 'no diamond', 'cat awake', 'clock on the floor', 'door locked'] },
                    { heading: 'My sentences', kind: 'lines', lines: 5 },
                ],
                answerKey: ['Someone has opened the window.', 'The thief has taken the diamond.', 'The cat has woken up.', 'The clock has fallen on the floor.', 'Nobody has unlocked the door.'],
            },
        },
        {
            id: 'language', title: 'What’s the matter? Agony aunt', focus: 'Grammar', languagePoint: 'What’s the matter? + suggestions',
            format: 'Problem circle', interaction: 'Groups of four', minutes: 15, lesson: 'Language in use',
            aim: 'Children ask What’s the matter? and make suggestions.',
            prep: ['Problem cards.'],
            language: ['What’s the matter? – I’m really tired.', 'Let’s do something relaxing.', 'Why don’t you go to bed early?'],
            steps: [
                'Look sad. Children ask: “What’s the matter?” Answer. Children suggest.',
                'Each child takes a problem card.',
                'In turn, the group asks “What’s the matter?” and gives two suggestions.',
                'The child chooses the best one.',
            ],
            icqs: [['Ask “What’s the matter?” first: yes or no?', 'Yes.'], ['How many suggestions?', 'Two.'], ['Who chooses the best one?', 'The child with the problem.']],
            worksheet: {
                title: 'What’s the matter?',
                instructions: 'Take a card. Your group asks and gives suggestions.',
                sections: [
                    { heading: 'Problem cards', kind: 'cards', items: ['I’m really tired.', 'I’ve lost my key.', 'I’m bored.', 'I’ve broken my phone.', 'I’m hungry.', 'I’ve forgotten my homework.'] },
                    { heading: 'Suggestions', kind: 'box', items: ['Let’s …', 'Why don’t you …?', 'You should …'] },
                ],
            },
        },
        {
            id: 'speaking', title: 'Liar, liar! Alibi stories', focus: 'Functional language', languagePoint: 'Tell a convincing story; physical descriptions',
            format: 'Two truths and a lie', interaction: 'Groups of four', minutes: 15, lesson: 'Speaking',
            aim: 'Children tell short stories convincingly and others decide if they are true.',
            prep: ['Example stories.'],
            language: ['I’ve met a famous footballer. He was tall and he had curly hair.', 'Really? What was he wearing?', 'I think you’re telling the truth / a lie.'],
            steps: [
                'Tell three short stories (two true, one false). Children ask questions and guess the lie.',
                'Each child writes two true and one false thing they have done.',
                'In groups, children tell the stories. Others ask two questions each.',
                'The group guesses the lie.',
            ],
            icqs: [['How many true stories?', 'Two.'], ['Ask questions before you guess: yes or no?', 'Yes.'], ['Tell the lie with a serious face: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Two truths and a lie',
                instructions: 'Write two true things and one false thing you have done.',
                sections: [
                    { heading: 'Ideas', kind: 'box', items: ['I’ve met …', 'I’ve been to …', 'I’ve seen …', 'I’ve won …', 'I’ve eaten …'] },
                    { heading: 'My three stories', kind: 'lines', lines: 3 },
                ],
            },
        },
    ],
};
