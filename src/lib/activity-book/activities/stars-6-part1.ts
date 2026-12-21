import type { BookActivities } from '../types';

// Academy Stars 6, units 1–5 (A2 Key for Schools, children about 11–12).

export const stars6Part1: BookActivities = {
    1: [
        {
            id: 'grammar', title: 'Wildlife photographer timeline', focus: 'Grammar', languagePoint: 'Present perfect and past simple',
            format: 'Biography timeline', interaction: 'Pairs', minutes: 20, lesson: 'Grammar',
            aim: 'Children use the present perfect for experience and duration and the past simple for finished times.',
            prep: ['Timeline cards about a wildlife photographer.'],
            language: ['She’s taken photos since 2012.', 'She took this photo last winter.', 'She has visited 30 countries.', 'In 2019, she won a prize.'],
            steps: [
                'Draw a timeline to now. Show: finished time (last winter, in 2019) → past simple; up to now (since, ever, never) → present perfect.',
                'Pairs read the timeline cards and write eight sentences, choosing the tense.',
                'Pairs swap and check with the time words.',
                'Each pair writes three sentences about their own life on a mini timeline.',
            ],
            icqs: [['“Last winter”: took or has taken?', 'Took.'], ['“Since 2012”: past simple or present perfect?', 'Present perfect.'], ['Write how many sentences?', 'Eight.']],
            worksheet: {
                title: 'Wildlife photographer timeline',
                instructions: 'Read the timeline. Write sentences with the correct tense.',
                sections: [
                    { heading: 'Timeline: Lena Park', kind: 'box', items: ['2012: started taking wildlife photos (and still does)', '2015: travelled to Kenya', '2019: won the Young Photographer prize', '2012–now: visited 30 countries', 'Last winter: photographed a snow leopard', 'never: seen a blue whale'] },
                    { heading: 'Complete', kind: 'list', items: ['Lena ___ (take) photos since 2012.', 'In 2015, she ___ (travel) to Kenya.', 'She ___ (visit) 30 countries.', 'Last winter, she ___ (photograph) a snow leopard.', 'She ___ never ___ (see) a blue whale.'] },
                ],
                answerKey: ['has taken', 'travelled', 'has visited', 'photographed', 'has, seen'],
            },
        },
        {
            id: 'language', title: 'Have you ever …? When did you …?', focus: 'Grammar', languagePoint: 'Present perfect and past simple questions',
            format: 'Follow-up question mingle', interaction: 'Whole class mingle', minutes: 15, lesson: 'Language in use',
            aim: 'Children ask Have you ever …? and follow up with past simple questions.',
            prep: ['One sheet per child.'],
            language: ['Have you ever visited a bird sanctuary? – Yes, I have.', 'When did you go? – Last summer.', 'What did you see?'],
            steps: [
                'Model the pattern: present perfect question → past simple follow-ups.',
                'Children mingle. For each “Yes”, they ask two follow-up questions and note answers.',
                'Children report one interesting answer.',
            ],
            icqs: [['First question: “Have you ever” or “Did you”?', 'Have you ever.'], ['Follow-up questions: past simple or present perfect?', 'Past simple.'], ['How many follow-ups?', 'Two.']],
            worksheet: {
                title: 'Have you ever …?',
                instructions: 'Ask. For each yes, ask two more questions.',
                sections: [
                    { heading: 'Questions', kind: 'table', columns: ['Have you ever …?', 'Name', 'When? / What? / Where?'], rows: [['visited a bird sanctuary', '', ''], ['seen a wild animal up close', '', ''], ['fed an animal at a farm', '', ''], ['planted a tree', '', ''], ['been to a national park', '', '']] },
                ],
            },
        },
        {
            id: 'vocabulary', title: 'Wildlife photo talk', focus: 'Vocabulary', languagePoint: 'Wildlife and conservation; compound nouns; describe a photo',
            format: 'Photo description pairs', interaction: 'Pairs', minutes: 15, lesson: 'Speaking',
            aim: 'Children describe a wildlife photo using compound nouns and location phrases.',
            prep: ['Wildlife photos (two per pair).'],
            language: ['In the foreground, there’s a sea turtle.', 'In the background, I can see a rainforest.', 'It might be a national park.', 'wildlife, rainforest, waterfall, sunlight, birdwatcher'],
            steps: [
                'Teach compound nouns: rain + forest = rainforest. Children make more from word halves.',
                'Model describing a photo: foreground, background, on the left / right, it might be …',
                'Pairs describe their photo for one minute while the partner draws it.',
                'Compare drawings and photos.',
            ],
            icqs: [['Describe or show the photo?', 'Describe.'], ['How long?', 'One minute.'], ['Rain + forest = ?', 'Rainforest.']],
            worksheet: {
                title: 'Wildlife photo talk',
                instructions: 'Make compound nouns. Then describe your photo.',
                sections: [
                    { heading: 'Word halves', kind: 'cards', items: ['rain', 'forest', 'water', 'fall', 'sun', 'light', 'bird', 'watcher', 'wild', 'life', 'sea', 'shell'] },
                    { heading: 'Phrases', kind: 'box', items: ['In the foreground, …', 'In the background, …', 'On the left / right, …', 'It might be …', 'I think …'] },
                ],
                answerKey: ['rainforest', 'waterfall', 'sunlight', 'birdwatcher', 'wildlife', 'seashell'],
            },
        },
    ],
    2: [
        {
            id: 'grammar', title: 'What had happened? Explorer mysteries', focus: 'Grammar', languagePoint: 'Past perfect',
            format: 'Mystery situations', interaction: 'Groups', minutes: 15, lesson: 'Grammar',
            aim: 'Children explain situations with the past perfect (an earlier past action).',
            prep: ['Situation cards.'],
            language: ['When his mum arrived, Peter had invented a new drink.', 'The camp was empty because the explorers had left.', 'She was tired because she had walked all night.'],
            steps: [
                'Draw two past points: 1 had invented, 2 mum arrived.',
                'Groups read a situation and think of three explanations with had + past participle.',
                'Groups share. The class votes for the best explanation.',
            ],
            icqs: [['Which happened first: had invented or arrived?', 'Had invented.'], ['How many explanations?', 'Three.'], ['“Had” + past participle or + -ing?', 'Past participle.']],
            worksheet: {
                title: 'Explorer mysteries',
                instructions: 'Explain each situation with the past perfect.',
                sections: [
                    { heading: 'Situations', kind: 'cards', items: ['When the explorers reached the camp, it was empty.', 'When she opened the box, the map wasn’t there.', 'When he got to the top, he was very happy.', 'When they arrived at the port, the ship was leaving.'] },
                    { heading: 'Our explanations', kind: 'lines', lines: 4 },
                ],
            },
        },
        {
            id: 'language', title: 'Teach yourself! Reflexive challenge', focus: 'Grammar', languagePoint: 'Reflexive pronouns',
            format: 'Skill-swap mingle', interaction: 'Whole class mingle', minutes: 15, lesson: 'Language in use',
            aim: 'Children talk about things they taught themselves using reflexive pronouns.',
            prep: ['One sheet per child.'],
            language: ['I taught myself to play the guitar.', 'She films herself giving lessons.', 'Did you hurt yourself?', 'We enjoyed ourselves.'],
            steps: [
                'Show the pronouns: myself, yourself, himself, herself, itself, ourselves, yourselves, themselves.',
                'Children write two things they taught themselves.',
                'They mingle and ask: “What have you taught yourself?” and note answers.',
                'Report: “Sara taught herself to juggle.”',
            ],
            icqs: [['“She” → herself or himself?', 'Herself.'], ['Write how many things first?', 'Two.'], ['Report with a reflexive pronoun: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Teach yourself!',
                instructions: 'Complete with reflexive pronouns. Then ask your friends.',
                sections: [
                    { heading: 'Complete', kind: 'list', items: ['I taught ___ to swim.', 'He films ___ cooking.', 'They enjoyed ___ at the museum.', 'Be careful! Don’t hurt ___!', 'The cat washes ___.'] },
                    { heading: 'Friends who taught themselves …', kind: 'table', columns: ['Name', 'What?'], rows: [['', ''], ['', ''], ['', '']] },
                ],
                answerKey: ['myself', 'himself', 'themselves', 'yourself', 'itself'],
            },
        },
        {
            id: 'speaking', title: 'Compare two inventions', focus: 'Functional language', languagePoint: 'Compare and contrast two items; -ous adjectives',
            format: 'Pair comparisons', interaction: 'Pairs', minutes: 15, lesson: 'Speaking',
            aim: 'Children compare and contrast two items using linking words and -ous adjectives.',
            prep: ['Pairs of picture cards (paper map / GPS, candle / light bulb, letter / email).'],
            language: ['Both of them are useful.', 'A paper map is cheaper, whereas a GPS is faster.', 'On the other hand, …', 'famous, dangerous, adventurous, enormous'],
            steps: [
                'Teach -ous adjectives and linking phrases.',
                'Pairs choose two items and find two similarities and three differences.',
                'Pairs present their comparison in one minute.',
            ],
            icqs: [['How many similarities?', 'Two.'], ['How many differences?', 'Three.'], ['Use “whereas”: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Compare two inventions',
                instructions: 'Choose two items. Compare and contrast.',
                sections: [
                    { heading: 'Pairs', kind: 'cards', items: ['paper map – GPS', 'candle – light bulb', 'letter – email', 'sailing ship – plane'] },
                    { heading: 'Phrases', kind: 'box', items: ['Both of them …', 'Neither of them …', 'whereas', 'On the other hand, …', 'famous, dangerous, adventurous, enormous'] },
                    { heading: 'Notes', kind: 'table', columns: ['Similarities', 'Differences'], rows: [['', ''], ['', ''], ['', '']] },
                ],
            },
        },
    ],
    3: [
        {
            id: 'grammar', title: 'Mystery bag deductions', focus: 'Grammar', languagePoint: 'Modals of deduction: must, might, could, can’t',
            format: 'Feely bag', interaction: 'Groups', minutes: 15, lesson: 'Grammar',
            aim: 'Children make deductions about hidden objects with must, may, might, could and can’t.',
            prep: ['Cloth bags with objects (a leaf, a lemon, a sponge, a key, a stone).'],
            language: ['It can’t be a banana. It’s too round.', 'It might be a lemon.', 'It must be a key. It’s metal and small.'],
            steps: [
                'Show the scale: must (sure yes), might / may / could (maybe), can’t (sure no).',
                'A child feels an object in the bag and describes it. The group deduces.',
                'They write three deductions before they look.',
            ],
            icqs: [['Sure it is: must or might?', 'Must.'], ['Sure it isn’t: can’t or mustn’t?', 'Can’t.'], ['Look in the bag first?', 'No.']],
            worksheet: {
                title: 'Mystery bag',
                instructions: 'Feel the object. Write three deductions.',
                sections: [
                    { heading: 'Scale', kind: 'box', items: ['must (100% yes)', 'may / might / could (maybe)', 'can’t (100% no)'] },
                    { heading: 'Deductions', kind: 'table', columns: ['Bag', 'It must / might / can’t be …'], rows: [['1', ''], ['2', ''], ['3', ''], ['4', '']] },
                ],
            },
        },
        {
            id: 'language', title: 'Sense tasting test', focus: 'Grammar', languagePoint: 'Sense verbs + adjective / like + noun',
            format: 'Sensory stations', interaction: 'Pairs', minutes: 20, lesson: 'Language in use',
            aim: 'Children describe things with look, sound, feel, smell, taste + adjective or like + noun.',
            prep: ['Stations: a smell jar (coffee), a feel box (sponge), a sound (shaker), a picture (cloud like a dog). Check allergies; no tasting is needed.'],
            language: ['It smells like coffee.', 'It feels soft.', 'It sounds like rain.', 'It looks like a pepper.'],
            steps: [
                'Show: sense verb + adjective (It feels soft); sense verb + like + noun (It feels like a sponge).',
                'Pairs visit stations with eyes closed (one guides).',
                'They write a sentence at each station.',
                'Reveal the objects.',
            ],
            icqs: [['“Like” before a noun or an adjective?', 'A noun.'], ['Eyes closed: guide your partner carefully: yes or no?', 'Yes.'], ['How many stations?', 'Four.']],
            worksheet: {
                title: 'Sense test',
                instructions: 'At each station, write a sentence.',
                sections: [
                    { heading: 'Senses', kind: 'table', columns: ['Station', 'Sentence'], rows: [['smell', 'It smells ___.'], ['feel', 'It feels ___.'], ['sound', 'It sounds ___.'], ['look', 'It looks ___.']] },
                    { heading: 'Antonyms', kind: 'box', items: ['soft – hard', 'smooth – rough', 'sweet – sour', 'loud – quiet', 'heavy – light'] },
                ],
            },
        },
        {
            id: 'speaking', title: 'Describe it! Object taboo', focus: 'Functional language', languagePoint: 'Describe objects',
            format: 'Taboo game', interaction: 'Teams', minutes: 15, lesson: 'Speaking',
            aim: 'Children describe an object without saying its name or the taboo words.',
            prep: ['Taboo cards.'],
            language: ['It’s a thing you use for …', 'It’s made of …', 'It feels … / It looks like …', 'It’s the opposite of …'],
            steps: [
                'Model a card: describe “umbrella” without “rain” or “wet”.',
                'Teams take turns: one child describes for one minute.',
                'A point for each guess. Saying a taboo word loses the card.',
            ],
            icqs: [['Say the name?', 'No.'], ['Taboo word = lose the card: yes or no?', 'Yes.'], ['How long?', 'One minute.']],
            worksheet: {
                title: 'Object taboo',
                instructions: 'Describe the object. Don’t say the taboo words.',
                sections: [
                    { heading: 'Cards', kind: 'cards', items: ['umbrella (rain, wet)', 'pillow (bed, sleep)', 'lemon (yellow, fruit)', 'mirror (look, face)', 'candle (light, fire)', 'sponge (wash, soft)'] },
                    { heading: 'Phrases', kind: 'box', items: ['It’s a thing you use for …', 'It’s made of …', 'It feels / looks / smells …', 'It’s the opposite of …'] },
                ],
            },
        },
    ],
    4: [
        {
            id: 'grammar', title: 'What have you been doing? Evidence detectives', focus: 'Grammar', languagePoint: 'Present perfect continuous',
            format: 'Picture evidence game', interaction: 'Pairs', minutes: 15, lesson: 'Grammar',
            aim: 'Children explain present evidence with have / has been + -ing.',
            prep: ['Evidence picture cards.'],
            language: ['They’ve been planting trees. Their hands are dirty.', 'He’s been lying here since ten o’clock.', 'She’s been running. She’s out of breath.'],
            steps: [
                'Come in with wet hair: “I’ve been swimming!”',
                'Show: have / has been + -ing for an activity that explains now.',
                'Pairs look at evidence cards and explain each one.',
                'Pairs mime evidence for the class to explain.',
            ],
            icqs: [['“She” → has been or have been?', 'Has been.'], ['Activity just finished or long ago?', 'Just finished / until now.'], ['Mime the evidence or the activity?', 'The evidence.']],
            worksheet: {
                title: 'Evidence detectives',
                instructions: 'Explain the evidence with the present perfect continuous.',
                sections: [
                    { heading: 'Evidence', kind: 'list', items: ['Their hands are dirty. (plant trees)', 'She’s out of breath. (run)', 'His eyes are red. (cry)', 'The kitchen smells of cake. (bake)', 'They’re wet. (swim)'] },
                ],
                answerKey: ['They’ve been planting trees.', 'She’s been running.', 'He’s been crying.', 'Someone has been baking.', 'They’ve been swimming.'],
            },
        },
        {
            id: 'language', title: 'How long have you been …? Volunteer interviews', focus: 'Grammar', languagePoint: 'Present perfect continuous questions',
            format: 'Role-card interviews', interaction: 'Pairs', minutes: 15, lesson: 'Language in use',
            aim: 'Children ask What have you been doing? and How long have you been …?',
            prep: ['Volunteer role cards.'],
            language: ['What have you been doing today? – I’ve been cleaning the beach.', 'How long have you been working here? – Since March.', 'Have you been working hard?'],
            steps: [
                'Interviewers ask three questions; volunteers answer from cards.',
                'Interviewers write a short news report.',
                'Swap with new cards.',
            ],
            icqs: [['Interviewer asks how many questions?', 'Three.'], ['Volunteer answers from the card: yes or no?', 'Yes.'], ['Write a report at the end: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Volunteer interviews',
                instructions: 'Interview the volunteer. Write a short report.',
                sections: [
                    { heading: 'Role cards', kind: 'cards', items: ['Beach cleaner · since March · collected 200 bottles', 'Tree planter · for two years · planted 500 trees', 'Animal shelter helper · since January · walks dogs every day', 'Recycling team · for six months · made a school compost bin'] },
                    { heading: 'Questions', kind: 'box', items: ['What have you been doing?', 'How long have you been …?', 'Have you been …?'] },
                    { heading: 'Report', kind: 'lines', lines: 4 },
                ],
            },
        },
        {
            id: 'speaking', title: 'Class action plan', focus: 'Functional language', languagePoint: 'Make and respond to suggestions; the environment',
            format: 'Diamond ranking', interaction: 'Groups of four', minutes: 20, lesson: 'Speaking',
            aim: 'Children suggest, accept and reject ideas to agree on an environmental action plan.',
            prep: ['Nine idea cards per group.'],
            language: ['Why don’t we start a recycling club?', 'How about planting trees?', 'That’s a great idea! / I’m not sure that will work because …'],
            steps: [
                'Groups rank nine ideas in a diamond (best at the top).',
                'They must use suggestion phrases to persuade.',
                'Groups present their top three and explain.',
            ],
            icqs: [['Best idea: top or bottom?', 'Top.'], ['Use suggestion phrases: yes or no?', 'Yes.'], ['Present how many ideas?', 'Three.']],
            worksheet: {
                title: 'Class action plan',
                instructions: 'Rank the ideas in a diamond. Present your top three.',
                sections: [
                    { heading: 'Idea cards', kind: 'cards', items: ['start a recycling club', 'plant trees', 'walk or cycle to school', 'turn off lights', 'grow vegetables', 'clean the park', 'use less plastic', 'save water', 'make a school poster'] },
                    { heading: 'Phrases', kind: 'box', items: ['Why don’t we …?', 'How about …ing?', 'That’s a great idea!', 'I’m not sure that will work because …'] },
                ],
            },
        },
    ],
    5: [
        {
            id: 'grammar', title: 'Teacher told us to …', focus: 'Grammar', languagePoint: 'Reported requests and commands',
            format: 'Simon says report', interaction: 'Whole class, then pairs', minutes: 15, lesson: 'Grammar',
            aim: 'Children report commands and requests with told / asked + (not) to.',
            prep: ['Command cards.'],
            language: ['“Tell me a story.” → I asked you to tell me a story.', '“Don’t sing!” → I told you not to sing.'],
            steps: [
                'Give commands. Children do them. Then ask: “What did I tell you to do?” → “You told us to stand up.”',
                'Show: told / asked + person + (not) to + verb.',
                'Pairs read command cards and report them.',
            ],
            icqs: [['“Don’t sing” → told us “not to sing” or “to not sing”?', 'Not to sing.'], ['Report with “told” or “said” + person?', 'Told.'], ['Do the command first: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Reported commands',
                instructions: 'Report the requests and commands.',
                sections: [
                    { heading: 'Rewrite', kind: 'list', items: ['Guide: “Wear your helmets.” → The guide told us ___.', 'Mum: “Don’t forget your passport.” → Mum told me ___.', 'Lily: “Please help me.” → Lily asked me ___.', 'Coach: “Don’t swim alone.” → The coach told us ___.'] },
                ],
                answerKey: ['to wear our helmets', 'not to forget my passport', 'to help her', 'not to swim alone'],
            },
        },
        {
            id: 'language', title: 'Busy diary: arrangements', focus: 'Grammar', languagePoint: 'Present continuous for future arrangements',
            format: 'Diary-matching task', interaction: 'Groups of four', minutes: 15, lesson: 'Language in use',
            aim: 'Children use the present continuous for fixed plans and find a free time.',
            prep: ['Each child gets a different weekend diary card.'],
            language: ['What are you doing on Saturday morning? – I’m going kayaking.', 'Are you free on Sunday afternoon?'],
            steps: [
                'Each child has a busy diary with one free slot.',
                'They ask the others to find a time everyone is free.',
                'Groups announce their plan: “We’re going rock climbing on Sunday at three!”',
            ],
            icqs: [['Fixed plans: present continuous or present simple?', 'Present continuous.'], ['Find a time for everyone or only you?', 'Everyone.'], ['Show your diary?', 'No.']],
            worksheet: {
                title: 'Busy diary',
                instructions: 'Ask your group. Find a free time for everyone.',
                sections: [
                    { heading: 'Diary cards', kind: 'cards', items: ['Sat am: kayaking · Sat pm: free · Sun am: dentist · Sun pm: free', 'Sat am: free · Sat pm: swimming · Sun am: free · Sun pm: free', 'Sat am: visiting Gran · Sat pm: football · Sun am: free · Sun pm: free', 'Sat am: free · Sat pm: free · Sun am: music lesson · Sun pm: free'] },
                    { heading: 'Our plan', kind: 'lines', lines: 2 },
                ],
                answerKey: ['Everyone is free on Sunday afternoon.'],
            },
        },
        {
            id: 'speaking', title: 'Adventure holiday advisor', focus: 'Functional language', languagePoint: 'Give advice and recommendations; un- / in- prefixes',
            format: 'Advice role-play', interaction: 'Pairs', minutes: 15, lesson: 'Speaking',
            aim: 'Children recommend adventure holidays and warn about unsafe or incorrect choices.',
            prep: ['Customer cards and holiday brochures.'],
            language: ['I’d recommend white-water rafting.', 'If I were you, I’d …', 'You should try …', 'It’s unsafe to … / It’s incorrect that …'],
            steps: [
                'Teach prefixes: safe → unsafe, possible → impossible, correct → incorrect, usual → unusual.',
                'Pairs: advisor and customer. The customer explains what they like.',
                'The advisor recommends a holiday from the brochure and gives one warning.',
                'Swap.',
            ],
            icqs: [['The advisor recommends how many holidays?', 'One.'], ['Give a warning: yes or no?', 'Yes.'], ['Safe → unsafe or insafe?', 'Unsafe.']],
            worksheet: {
                title: 'Holiday advisor',
                instructions: 'Advisor: recommend a holiday. Customer: explain what you like.',
                sections: [
                    { heading: 'Customer cards', kind: 'cards', items: ['You love water and you’re a good swimmer.', 'You love animals but you hate the cold.', 'You like mountains and you’re very fit.', 'You’re scared of heights but you like speed.'] },
                    { heading: 'Brochure', kind: 'box', items: ['white-water rafting', 'safari camping', 'mountain trekking', 'go-karting', 'snorkelling'] },
                    { heading: 'Phrases', kind: 'box', items: ['I’d recommend …', 'If I were you, I’d …', 'You should try …', 'It’s unsafe to …'] },
                ],
            },
        },
    ],
};
