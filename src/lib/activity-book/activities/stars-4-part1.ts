import type { BookActivities } from '../types';

// Academy Stars 4, units 1–5 (A1 Movers, children about 9–10).

export const stars4Part1: BookActivities = {
    1: [
        {
            id: 'grammar', title: 'Holiday photo detectives', focus: 'Grammar', languagePoint: 'Past simple questions: Did he …? Was it …?',
            format: '20 questions with photo cards', interaction: 'Pairs', minutes: 15, lesson: 'Grammar',
            aim: 'Children ask Did …? and Was / Were …? questions to guess a holiday photo.',
            prep: ['Print the holiday photo cards (one set per pair).'],
            language: ['Did you go to the beach? – Yes, I did.', 'Was it hot? – No, it wasn’t.', 'Did he hide in the wardrobe?'],
            steps: [
                'Hold a secret photo card. Children ask yes / no questions to guess it: “Did you go to the mountains?”',
                'Show the two forms: Did + subject + verb; Was / Were + subject + adjective / place.',
                'Pairs: child A picks a card secretly. Child B asks up to ten questions to guess it.',
                'Swap. The child who guesses with fewer questions wins.',
            ],
            icqs: [['“Did you went” or “Did you go”?', 'Did you go.'], ['How many questions?', 'Up to ten.'], ['Show your card at the start?', 'No.']],
            worksheet: {
                title: 'Holiday photo detectives',
                instructions: 'Choose a secret photo. Your partner asks Did …? and Was …? questions.',
                sections: [
                    { heading: 'Photo cards (cut up)', kind: 'cards', items: ['Beach · sunny · swam in the sea', 'Mountains · cold · went skiing', 'City · rainy · visited a museum', 'Forest · warm · went camping', 'Island · hot · went surfing', 'Lake · windy · went sailing'] },
                    { heading: 'Make questions', kind: 'list', items: ['you / go / to the beach? → Did ___?', 'it / hot? → Was ___?', 'you / swim? → ___?', 'the hotel / big? → ___?'] },
                ],
                answerKey: ['Did you go to the beach?', 'Was it hot?', 'Did you swim?', 'Was the hotel big?'],
            },
        },
        {
            id: 'language', title: 'Love it, don’t mind it, hate it', focus: 'Grammar', languagePoint: 'verb + -ing: I love skateboarding. I don’t mind surfing.',
            format: 'Opinion line and survey', interaction: 'Whole class, then pairs', minutes: 15, lesson: 'Language in use',
            aim: 'Children use love / like / don’t mind / don’t like / hate + -ing about leisure activities.',
            prep: ['Five signs on a wall: love → hate.', 'Activity cards.'],
            language: ['I love skateboarding.', 'I don’t mind surfing.', 'I hate getting up early.', 'What about you?'],
            steps: [
                'Read an activity: “skateboarding”. Children stand under the sign for them.',
                'Children say their sentence with -ing.',
                'Pairs complete the survey and find two things they both love.',
                'Pairs tell the class: “We both love snorkelling!”',
            ],
            icqs: [['After “love”: surf or surfing?', 'Surfing.'], ['“Don’t mind” is good or OK?', 'OK.'], ['Find things you both love or both hate?', 'Both love.']],
            worksheet: {
                title: 'Leisure survey',
                instructions: 'Ask your partner. Write love / like / don’t mind / don’t like / hate.',
                sections: [
                    { heading: 'Survey', kind: 'table', columns: ['Activity', 'Me', 'My partner'], rows: [['skateboarding', '', ''], ['surfing', '', ''], ['snorkelling', '', ''], ['playing video games', '', ''], ['going camping', '', ''], ['reading comics', '', '']] },
                    { heading: 'We both love …', kind: 'lines', lines: 1 },
                ],
            },
        },
        {
            id: 'speaking', title: 'Postcard photo talk', focus: 'Functional language', languagePoint: 'Ask questions about a holiday photo',
            format: 'Photo interviews', interaction: 'Pairs', minutes: 15, lesson: 'Speaking',
            aim: 'Children ask and answer questions about a holiday photo using place and activity words.',
            prep: ['Children bring or draw a holiday photo.'],
            language: ['Where were you? – I was at the lake.', 'Who’s next to you? – My cousin.', 'What’s behind you? – A big waterfall.', 'Did you have fun?'],
            steps: [
                'Show your own holiday photo. Children ask questions; you answer.',
                'Revise place prepositions: next to, behind, in front of, between, opposite.',
                'Pairs swap photos and ask five questions each.',
                'Each child introduces their partner’s photo to another pair.',
            ],
            icqs: [['Ask how many questions?', 'Five.'], ['Talk about your photo or your partner’s photo at the end?', 'My partner’s photo.'], ['Use “behind” or “next to”: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Holiday photo talk',
                instructions: 'Ask your partner about the photo. Write notes.',
                sections: [
                    { heading: 'Question starters', kind: 'box', items: ['Where were you?', 'Who’s …?', 'What’s behind / next to …?', 'Did you …?', 'Was it …?'] },
                    { heading: 'Notes', kind: 'lines', lines: 5 },
                ],
            },
        },
    ],
    2: [
        {
            id: 'grammar', title: 'Dreams and needs', focus: 'Grammar', languagePoint: 'verbs + to + infinitive: want to, need to, decide to, hope to',
            format: 'Story chain with verb cards', interaction: 'Groups of four', minutes: 15, lesson: 'Grammar',
            aim: 'Children use want / need / decide / hope / try + to + verb.',
            prep: ['Verb cards (want, need, decide, hope, try, learn, forget) and action cards.'],
            language: ['He wanted to climb the mountain.', 'But now he needs to run.', 'She decided to go home.'],
            steps: [
                'Tell a story: “Max wanted to climb a mountain. He needed to buy boots …”',
                'Groups turn over a verb card and an action card and add a sentence to the story.',
                'The story continues around the group for eight turns.',
                'Groups write their story and read it to the class.',
            ],
            icqs: [['After “want”: “to climb” or “climb”?', 'To climb.'], ['Turn over one card or two?', 'Two.'], ['One story for the group or one each?', 'One for the group.']],
            worksheet: {
                title: 'Dreams and needs',
                instructions: 'Turn over a verb card and an action card. Add a sentence to the story.',
                sections: [
                    { heading: 'Verb cards', kind: 'cards', items: ['want', 'need', 'decide', 'hope', 'try', 'learn', 'forget', 'plan'] },
                    { heading: 'Action cards', kind: 'cards', items: ['climb a tree', 'cross the river', 'jump over the wall', 'swim to the island', 'find the key', 'build a raft', 'call for help', 'run home'] },
                    { heading: 'Our story', kind: 'lines', lines: 6 },
                ],
            },
        },
        {
            id: 'language', title: 'When I was eight …', focus: 'Grammar', languagePoint: 'could / couldn’t + when clauses in the past',
            format: 'Find someone who', interaction: 'Whole class mingle', minutes: 15, lesson: 'Language in use',
            aim: 'Children ask Could you … when you were …? about past abilities.',
            prep: ['One sheet per child.'],
            language: ['Could you whistle a tune when you were eight? – Yes, I could.', 'When I was five, I couldn’t ride a bike.'],
            steps: [
                'Say: “When I was six, I could swim. I couldn’t whistle.”',
                'Children mingle and ask the questions on the sheet.',
                'They write names for “Yes, I could.”',
                'Each child says one sentence about a friend: “When Ali was five, he could read!”',
            ],
            icqs: [['Now or the past?', 'The past.'], ['“Could” + “swim” or “swimming”?', 'Swim.'], ['Write names for yes or no?', 'Yes.']],
            worksheet: {
                title: 'When I was eight …',
                instructions: 'Ask: Could you … when you were …? Write names.',
                sections: [
                    { heading: 'Find someone who could …', kind: 'table', columns: ['Question', 'Name'], rows: [['whistle a tune when you were eight?', ''], ['ride a bike when you were five?', ''], ['read when you were four?', ''], ['swim when you were six?', ''], ['tie your shoes when you were five?', ''], ['skip when you were seven?', '']] },
                    { heading: 'About me', kind: 'list', items: ['When I was ___, I could ___.', 'When I was ___, I couldn’t ___.'] },
                ],
            },
        },
        {
            id: 'speaking', title: 'Schools around the world', focus: 'Functional language', languagePoint: 'Talk about your school; prepositions of movement',
            format: 'Compare cards and school tour', interaction: 'Pairs', minutes: 20, lesson: 'Speaking',
            aim: 'Children compare their school with a school in another country and describe a route through their school.',
            prep: ['School profile cards from other countries.'],
            language: ['At my school we start at eight o’clock.', 'They have to walk across a bridge to school.', 'Go up the stairs, along the corridor and through the door.'],
            steps: [
                'Read a school profile card. Children compare with their school.',
                'Pairs read two profile cards and find three differences.',
                'Teach prepositions of movement with actions: up, down, along, across, through, over, under, past.',
                'Pairs describe a route from the classroom to another room in the school. The partner guesses the room.',
            ],
            icqs: [['How many differences?', 'Three.'], ['Say the room name?', 'No.'], ['“Across” a bridge or “under” a bridge?', 'Across.']],
            worksheet: {
                title: 'Schools around the world',
                instructions: 'Read the cards. Compare with your school.',
                sections: [
                    { heading: 'School cards', kind: 'cards', items: ['Kenya: Amani walks across a river and through a forest. School starts at seven o’clock.', 'Finland: Lumi goes to school by bike. There isn’t any homework.', 'Japan: Kenji cleans the classroom with his friends every day.', 'Peru: Rosa goes up a mountain to school. Her class has got ten children.'] },
                    { heading: 'Three differences', kind: 'lines', lines: 3 },
                    { heading: 'Movement words', kind: 'box', items: ['up', 'down', 'along', 'across', 'through', 'over', 'under', 'past'] },
                ],
            },
        },
    ],
    3: [
        {
            id: 'grammar', title: 'Bike safety rules', focus: 'Grammar', languagePoint: 'must / mustn’t for obligation',
            format: 'Must / mustn’t sorting race and poster', interaction: 'Teams', minutes: 20, lesson: 'Grammar',
            aim: 'Children give cycling rules with must and mustn’t.',
            prep: ['Rule strips (one set per team).'],
            language: ['You must wear a helmet.', 'You must look before you cross.', 'You mustn’t listen to music.', 'You mustn’t ride on the pavement.'],
            steps: [
                'Show a helmet. Ask: “Must we wear a helmet?” Show must (do it!) and mustn’t (don’t do it!).',
                'Teams sort the rule strips into Must and Mustn’t. The first correct team wins.',
                'Teams write two new rules for a cycle tour.',
                'Teams present their rules with actions.',
            ],
            icqs: [['“Mustn’t”: do it or don’t do it?', 'Don’t do it.'], ['After “must”: “to wear” or “wear”?', 'Wear.'], ['Write how many new rules?', 'Two.']],
            worksheet: {
                title: 'Bike safety rules',
                instructions: 'Sort the rules: must or mustn’t?',
                sections: [
                    { heading: 'Rule strips (cut up)', kind: 'cards', items: ['wear a helmet', 'listen to music', 'check the brakes', 'ride on the pavement', 'use lights at night', 'ride with no hands', 'stop at red lights', 'carry a friend on the back'] },
                    { heading: 'Sort', kind: 'table', columns: ['You must …', 'You mustn’t …'], rows: [['', ''], ['', ''], ['', ''], ['', '']] },
                ],
                answerKey: ['must: wear a helmet, check the brakes, use lights at night, stop at red lights', 'mustn’t: listen to music, ride on the pavement, ride with no hands, carry a friend on the back'],
            },
        },
        {
            id: 'language', title: 'Blindfold directions', focus: 'Grammar', languagePoint: 'Give directions: go straight on, turn left / right, first, then',
            format: 'Guided walk', interaction: 'Pairs', minutes: 15, lesson: 'Language in use',
            aim: 'Children give and follow step-by-step directions.',
            prep: ['Clear a path in the classroom. Use chairs as “buildings”.', 'Blindfolds (optional: children close their eyes).'],
            language: ['Go straight on.', 'Turn right.', 'Stop!', 'First, go straight on to the hospital. Then turn left.'],
            steps: [
                'Practise the directions with the whole class standing: turn left, turn right, go straight on, stop.',
                'Pairs: one child closes their eyes. The partner guides them to a chair “building” with directions only.',
                'No touching except to stop a fall.',
                'Swap. Then pairs write the directions on a map on the sheet.',
            ],
            icqs: [['Touch your partner or only talk?', 'Only talk.'], ['Eyes open or closed for the walker?', 'Closed.'], ['Walk fast or slowly?', 'Slowly.']],
            worksheet: {
                title: 'Directions',
                instructions: 'Look at the map. Write directions from the school to the hospital.',
                sections: [
                    { heading: 'Phrases', kind: 'box', items: ['Go straight on.', 'Turn left / right.', 'Go past the …', 'It’s on the left / right.', 'First, … Then, …'] },
                    { heading: 'Map places', kind: 'box', items: ['school', 'park', 'bridge', 'hospital', 'museum', 'café'] },
                    { heading: 'My directions', kind: 'lines', lines: 4 },
                ],
            },
        },
        {
            id: 'vocabulary', title: 'Bike parts relay', focus: 'Vocabulary', languagePoint: 'Bikes and cycling; tour items',
            format: 'Label relay race', interaction: 'Teams', minutes: 15, lesson: 'Speaking',
            aim: 'Children learn bike parts and tour items and use them in a packing list.',
            prep: ['Two big bike drawings on the board.', 'Word cards.'],
            language: ['wheel, seat, handlebars, pedals, chain, brakes, bell, light', 'We need a map, a water bottle and a pump.'],
            steps: [
                'Teach bike parts with a real bike or a picture.',
                'Teams line up. One child at a time runs to stick a word card on the bike drawing.',
                'The first team with all labels correct wins.',
                'Pairs write a packing list for a cycling tour with five items and say why.',
            ],
            icqs: [['Run one at a time or all together?', 'One at a time.'], ['Stick one card or all cards each time?', 'One card.'], ['Packing list: how many items?', 'Five.']],
            worksheet: {
                title: 'Bike parts',
                instructions: 'Label the bike. Then write a packing list.',
                sections: [
                    { heading: 'Bike words', kind: 'box', items: ['wheel', 'seat', 'handlebars', 'pedals', 'chain', 'brakes', 'bell', 'light'] },
                    { heading: 'Tour items', kind: 'box', items: ['map', 'water bottle', 'pump', 'helmet', 'snack', 'raincoat', 'phone'] },
                    { heading: 'Our packing list', kind: 'lines', lines: 5 },
                ],
            },
        },
    ],
    4: [
        {
            id: 'grammar', title: 'Job comparison debate', focus: 'Grammar', languagePoint: 'Comparatives of long adjectives: more creative than',
            format: 'Pair comparisons', interaction: 'Pairs, then whole class', minutes: 15, lesson: 'Grammar',
            aim: 'Children compare jobs with more + adjective + than.',
            prep: ['Job cards and adjective cards.'],
            language: ['A chef is more creative than a cashier.', 'A firefighter’s job is more dangerous than a teacher’s.', 'A doctor is more important than … – I don’t agree!'],
            steps: [
                'Show two jobs. Say: “An artist is more creative than a pilot.” Ask: “Do you agree?”',
                'Show the rule: long adjectives → more … than.',
                'Pairs turn over two job cards and one adjective card and make a sentence.',
                'Pairs read their best sentence. The class agrees or disagrees.',
            ],
            icqs: [['Creative → “creativer” or “more creative”?', 'More creative.'], ['Turn over two jobs and one adjective?', 'Yes.'], ['Agree with everything?', 'No.']],
            worksheet: {
                title: 'Job comparisons',
                instructions: 'Turn over two jobs and one adjective. Make a sentence.',
                sections: [
                    { heading: 'Job cards', kind: 'cards', items: ['chef', 'pilot', 'firefighter', 'teacher', 'vet', 'artist', 'astronaut', 'farmer'] },
                    { heading: 'Adjective cards', kind: 'cards', items: ['creative', 'dangerous', 'interesting', 'difficult', 'important', 'exciting'] },
                    { heading: 'Our sentences', kind: 'lines', lines: 3 },
                ],
            },
        },
        {
            id: 'language', title: 'The most dangerous animal quiz', focus: 'Grammar', languagePoint: 'Superlatives of long adjectives: the most dangerous',
            format: 'Team quiz', interaction: 'Teams', minutes: 15, lesson: 'Language in use',
            aim: 'Children use the most + adjective in quiz questions and answers.',
            prep: ['Quiz questions on the board or as cards.'],
            language: ['Which animal is the most dangerous? – Mosquitoes are the most dangerous.', 'Which job is the most exciting?'],
            steps: [
                'Ask the first question. Teams discuss and write an answer.',
                'Reveal the answer with a full sentence.',
                'After the quiz, teams write two new questions for other teams.',
            ],
            icqs: [['Discuss in your team or shout out?', 'Discuss in my team.'], ['“The most” or “more” for the best of all?', 'The most.'], ['Write how many new questions?', 'Two.']],
            worksheet: {
                title: 'The most … quiz',
                instructions: 'Answer with your team.',
                sections: [
                    { heading: 'Quiz', kind: 'list', items: ['Which animal is the most dangerous: a shark, a mosquito or a lion?', 'Which animal is the most intelligent: a dolphin, a cow or a chicken?', 'Which is the most colourful bird: a crow, a parrot or a penguin?', 'Which animal is the most famous in Australia: a kangaroo, a camel or a panda?'] },
                    { heading: 'Our questions', kind: 'lines', lines: 2 },
                ],
                answerKey: ['A mosquito', 'A dolphin', 'A parrot', 'A kangaroo'],
            },
        },
        {
            id: 'speaking', title: 'Would you rather? Job choices', focus: 'Functional language', languagePoint: 'Talk about preferences',
            format: 'Two-corners debate', interaction: 'Whole class', minutes: 15, lesson: 'Speaking',
            aim: 'Children say which job they prefer and give a reason.',
            prep: ['Pairs of job cards for each round.'],
            language: ['I’d prefer to be a vet because I love animals.', 'I prefer working outside.', 'I think a pilot’s job is more exciting.'],
            steps: [
                'Show two job cards: vet or pilot? Children walk to one side of the room.',
                'In each group, children explain to a partner why.',
                'Ask two children each side to tell the class.',
                'Repeat with four pairs of jobs.',
            ],
            icqs: [['Walk to one side or stay in your seat?', 'Walk to one side.'], ['Give a reason: yes or no?', 'Yes.'], ['Use “because”: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Job choices',
                instructions: 'Choose a job. Say why.',
                sections: [
                    { heading: 'Job pairs', kind: 'list', items: ['vet or pilot?', 'chef or firefighter?', 'astronaut or farmer?', 'artist or doctor?'] },
                    { heading: 'Phrases', kind: 'box', items: ['I’d prefer to be a … because …', 'I prefer working …', 'I think … is more …'] },
                ],
            },
        },
    ],
    5: [
        {
            id: 'grammar', title: 'Dr Advice’s clinic', focus: 'Grammar', languagePoint: 'should / shouldn’t for advice',
            format: 'Problem and advice cards', interaction: 'Pairs, then mingle', minutes: 20, lesson: 'Grammar',
            aim: 'Children give health advice with should and shouldn’t.',
            prep: ['Problem cards (one per child).'],
            language: ['I’ve got a headache. – You should drink some water.', 'You shouldn’t eat too many sweets.', 'You should be active.'],
            steps: [
                'Mime a stomach ache. Children give advice: “You should go to the doctor!”',
                'Show should + verb and shouldn’t + verb.',
                'Each child gets a problem card. They walk and tell three friends their problem.',
                'Friends give advice. The child writes the best advice.',
                'Each child reads their problem and the best advice to the class.',
            ],
            icqs: [['After “should”: “to drink” or “drink”?', 'Drink.'], ['Ask how many friends?', 'Three.'], ['Write all advice or the best advice?', 'The best advice.']],
            worksheet: {
                title: 'Dr Advice’s clinic',
                instructions: 'Tell your friends your problem. Write the best advice.',
                sections: [
                    { heading: 'Problem cards (cut up)', kind: 'cards', items: ['I’ve got a headache.', 'I’ve got a stomach ache.', 'I’m always tired.', 'I’ve got a cold.', 'I’ve got toothache.', 'I eat a lot of sweets.', 'I never play sports.', 'I’ve got a sore throat.'] },
                    { heading: 'The best advice', kind: 'lines', lines: 2 },
                ],
            },
        },
        {
            id: 'language', title: 'Let’s go shopping! Town errands', focus: 'Grammar', languagePoint: 'Make suggestions: Let’s go to the bakery to buy some bread.',
            format: 'Errand race', interaction: 'Pairs', minutes: 15, lesson: 'Language in use',
            aim: 'Children make suggestions with Let’s + place + to + reason.',
            prep: ['Shopping list cards.', 'Shop signs around the room.'],
            language: ['Let’s go to the bakery to buy some bread.', 'Let’s go to the chemist’s to get some medicine.', 'Good idea!'],
            steps: [
                'Teach shops: bakery, chemist’s, greengrocer’s, butcher’s, bookshop, sports shop.',
                'Pairs get a shopping list. They suggest where to go: “Let’s go to the bakery to buy some bread.”',
                'They walk to the shop sign and collect a ticket.',
                'The first pair with all tickets wins.',
            ],
            icqs: [['Suggest with “Let’s” first or walk first?', 'Suggest first.'], ['“To buy” or “for buy”?', 'To buy.'], ['Run or walk?', 'Walk.']],
            worksheet: {
                title: 'Town errands',
                instructions: 'Read your list. Suggest where to go.',
                sections: [
                    { heading: 'Shopping lists (cut up)', kind: 'cards', items: ['bread, medicine, apples', 'a football, a book, some meat', 'cakes, plasters, carrots', 'a comic, some sausages, a tennis ball'] },
                    { heading: 'Shops', kind: 'box', items: ['bakery', 'chemist’s', 'greengrocer’s', 'butcher’s', 'bookshop', 'sports shop'] },
                ],
            },
        },
        {
            id: 'speaking', title: 'At the doctor’s role-play', focus: 'Functional language', languagePoint: 'A dialogue at the doctor’s',
            format: 'Role-play', interaction: 'Pairs', minutes: 15, lesson: 'Speaking',
            aim: 'Children perform a doctor–patient dialogue with problems and advice.',
            prep: ['Role cards for doctor and patient.'],
            language: ['What’s the matter? – I’ve got an earache.', 'You should stay in bed. You shouldn’t go to school today.', 'Thank you, doctor.'],
            steps: [
                'Model the dialogue with a puppet patient.',
                'Pairs: the patient takes a card; the doctor asks “What’s the matter?” and gives two pieces of advice.',
                'Swap roles.',
                'Two pairs perform for the class.',
            ],
            icqs: [['Doctor: ask or answer first?', 'Ask first.'], ['Give how many pieces of advice?', 'Two.'], ['Swap roles: yes or no?', 'Yes.']],
            worksheet: {
                title: 'At the doctor’s',
                instructions: 'Patient: take a card. Doctor: ask and give advice.',
                sections: [
                    { heading: 'Patient cards (cut up)', kind: 'cards', items: ['earache', 'a cold', 'a temperature', 'a cough', 'a sore knee', 'a backache'] },
                    { heading: 'Dialogue', kind: 'box', items: ['Doctor: Hello. What’s the matter?', 'Patient: I’ve got …', 'Doctor: You should … You shouldn’t …', 'Patient: Thank you, doctor.'] },
                ],
            },
        },
    ],
};
