import type { BookActivities } from '../types';

// Academy Stars 2, units 6–10 (Pre A1 Starters, children about 7–8).

export const stars2Part2: BookActivities = {
    6: [
        {
            id: 'grammar', title: 'Traffic light commands', focus: 'Grammar', languagePoint: 'Imperatives: Stop! Don’t run!',
            format: 'Teacher-says game, then rule posters', interaction: 'Whole class, then groups', minutes: 15, lesson: 'Grammar',
            aim: 'Children give and follow road safety commands with imperatives and Don’t.',
            prep: ['Red, yellow and green paper circles.', 'One poster sheet per group.'],
            language: ['Stop!', 'Look left and right.', 'Don’t run!', 'Don’t play near the road.'],
            steps: [
                'Hold up the circles: red “Stop!”, yellow “Wait!”, green “Go! Walk!” Children act.',
                'Play “Teacher says”: “Look left! Don’t run! Walk slowly!” Children only move when you say “Teacher says”.',
                'Children take turns giving the commands.',
                'Groups make a road safety poster with three Do and three Don’t rules.',
                'Groups read their poster to the class.',
            ],
            icqs: [['Red: stop or go?', 'Stop.'], ['“Don’t run”: run or walk?', 'Walk.'], ['Three Do rules or one?', 'Three.']],
            worksheet: {
                title: 'Stay safe poster',
                instructions: 'Teacher reads aloud: Write three Do rules and three Don’t rules.',
                sections: [
                    { heading: 'Help box', kind: 'box', items: ['Stop at the red light.', 'Look left and right.', 'Wear a helmet on your bike.', 'Don’t run on the road.', 'Don’t play near cars.', 'Don’t talk on the bus.'] },
                    { heading: 'Do', kind: 'lines', lines: 3 },
                    { heading: 'Don’t', kind: 'lines', lines: 3 },
                ],
            },
        },
        {
            id: 'language', title: 'Are you riding a bike? Transport mime', focus: 'Grammar', languagePoint: 'Present continuous questions + short answers: Are you … ing? Yes, I am.',
            format: 'Mime and yes / no questions', interaction: 'Groups', minutes: 15, lesson: 'Language in use',
            aim: 'Children ask Are you …ing? and answer with Yes, I am / No, I’m not.',
            prep: ['Transport action cards (one set per group).'],
            language: ['Are you riding a bike? – No, I’m not.', 'Are you driving a bus? – Yes, I am!'],
            steps: [
                'Mime driving a bus. Children guess with questions: “Are you riding a horse?” Answer: “No, I’m not.”',
                'Teach transport: bus, car, train, bike, boat, plane, motorbike, helicopter.',
                'Groups: a child mimes a card. The others ask only yes / no questions.',
                'The child who guesses mimes next.',
            ],
            icqs: [['Ask “Are you …?” or say “You’re …”?', 'Ask “Are you …?”'], ['The mimer talks or only says yes / no?', 'Only yes / no.'], ['Who mimes next?', 'The child who guesses.']],
            worksheet: {
                title: 'Transport mime',
                instructions: 'Teacher reads aloud: Mime the card. Answer Yes, I am or No, I’m not.',
                sections: [
                    { heading: 'Mime cards (cut up)', kind: 'cards', items: ['riding a bike', 'driving a bus', 'flying a plane', 'sailing a boat', 'riding a motorbike', 'driving a train', 'flying a helicopter', 'driving a car'] },
                ],
            },
        },
        {
            id: 'speaking', title: 'Please can I …? Bus trip role-play', focus: 'Functional language', languagePoint: 'Make requests',
            format: 'Classroom bus role-play', interaction: 'Whole class', minutes: 15, lesson: 'Speaking',
            aim: 'Children make polite requests on a school trip.',
            prep: ['Arrange chairs like a bus.', 'Request cards.'],
            language: ['Can I open the window, please? – Yes, you can.', 'Can you help me, please? – Of course!', 'Please sit down.'],
            steps: [
                'You are the bus driver. Children get on. Model: “Can I sit here, please?” – “Yes, you can.”',
                'Each child takes a request card.',
                'During the “trip”, children make their request to the driver or a friend.',
                'Change the driver. Play again with new cards.',
            ],
            icqs: [['Say “please”: yes or no?', 'Yes.'], ['Make your request to the driver or a friend?', 'The driver or a friend.'], ['Stand up on the bus or sit?', 'Sit.']],
            worksheet: {
                title: 'Bus trip requests',
                instructions: 'Teacher reads aloud: Read your card. Ask politely.',
                sections: [
                    { heading: 'Request cards (cut up)', kind: 'cards', items: ['open the window', 'sit next to my friend', 'have some water', 'look at the map', 'close the door', 'help me with my bag'] },
                    { heading: 'Phrases', kind: 'box', items: ['Can I …, please?', 'Can you …, please?', 'Yes, you can.', 'Of course!', 'Thank you!'] },
                ],
            },
        },
    ],
    7: [
        {
            id: 'grammar', title: 'Season likes line-up', focus: 'Grammar', languagePoint: 'like + -ing: I like having picnics. I don’t like swimming.',
            format: 'Line-up and survey', interaction: 'Whole class mingle', minutes: 15, lesson: 'Grammar',
            aim: 'Children say what they like and don’t like doing in each season.',
            prep: ['One survey sheet per child.'],
            language: ['I like having picnics in summer.', 'I don’t like swimming in winter.', 'Do you like making snowmen?'],
            steps: [
                'Draw four seasons. Say: “I like flying kites in autumn. I don’t like swimming in winter.”',
                'Children complete their own column with ✓ and ✗.',
                'They walk and ask three friends: “Do you like having picnics?”',
                'Line-up: children stand in a line from “I like it a lot!” to “I don’t like it!” for one activity.',
                'Each child says their sentence in the line.',
            ],
            icqs: [['Add -ing after “like”: yes or no?', 'Yes.'], ['Ask how many friends?', 'Three.'], ['“I don’t like it”: which end of the line?', 'This end. (point)']],
            worksheet: {
                title: 'Season likes',
                instructions: 'Teacher reads aloud: Tick what you like. Ask three friends.',
                sections: [
                    { heading: 'Survey', kind: 'table', columns: ['Activity', 'Me', 'Friend 1', 'Friend 2', 'Friend 3'], rows: [['having picnics', '', '', '', ''], ['flying kites', '', '', '', ''], ['swimming', '', '', '', ''], ['making snowmen', '', '', '', ''], ['picking flowers', '', '', '', '']] },
                    { heading: 'Write', kind: 'list', items: ['I like ___ing.', 'I don’t like ___ing.'] },
                ],
            },
        },
        {
            id: 'language', title: 'Let’s …! Weekend planner', focus: 'Grammar', languagePoint: 'Let’s + infinitive; What about + -ing?',
            format: 'Planning game with season cards', interaction: 'Pairs', minutes: 15, lesson: 'Language in use',
            aim: 'Children make suggestions with Let’s and What about …ing?',
            prep: ['Season and weather cards.', 'One planner per pair.'],
            language: ['Let’s fly our kites!', 'What about playing tennis in the park?', 'Good idea!'],
            steps: [
                'Show a “windy autumn” card. Suggest: “Let’s fly our kites!” and “What about collecting leaves?”',
                'Pairs pick a season card. They make three suggestions each.',
                'They choose the best idea and write it in the planner.',
                'Pairs tell the class: “It’s sunny in summer. Let’s go to the beach!”',
            ],
            icqs: [['“What about” + -ing or not?', '+ -ing.'], ['How many ideas each?', 'Three.'], ['Write all ideas or the best idea?', 'The best idea.']],
            worksheet: {
                title: 'Weekend planner',
                instructions: 'Teacher reads aloud: Pick a season. Make suggestions. Write the best one.',
                sections: [
                    { heading: 'Season cards (cut up)', kind: 'cards', items: ['spring – sunny', 'summer – hot', 'autumn – windy', 'winter – snowy'] },
                    { heading: 'Our planner', kind: 'table', columns: ['Season', 'Weather', 'Our best idea'], rows: [['', '', ''], ['', '', '']] },
                ],
            },
        },
        {
            id: 'speaking', title: 'Yes, let’s! / No, thanks!', focus: 'Functional language', languagePoint: 'Accept or reject suggestions',
            format: 'Ball toss suggestions', interaction: 'Whole class circle', minutes: 10, lesson: 'Speaking',
            aim: 'Children accept or politely reject a suggestion and give a short reason.',
            prep: ['A soft ball.'],
            language: ['Yes, let’s! / Good idea!', 'No, thanks. It’s cold.', 'Sorry, I don’t like swimming.'],
            steps: [
                'Teach the answers with faces: happy “Yes, let’s!”, polite “No, thanks. It’s …”',
                'Throw the ball with a suggestion: “Let’s go swimming!” The child accepts or rejects.',
                'The child makes a new suggestion and throws the ball.',
                'Rule: a “No” must have a reason.',
            ],
            icqs: [['“No” with a reason or without?', 'With a reason.'], ['Throw softly or hard?', 'Softly.'], ['Answer, then suggest, or suggest, then answer?', 'Answer, then suggest.']],
            worksheet: {
                title: 'Yes, let’s! / No, thanks!',
                instructions: 'Teacher reads aloud: Read the suggestion. Say yes or no with a reason.',
                sections: [
                    { heading: 'Answers', kind: 'box', items: ['Yes, let’s!', 'Good idea!', 'No, thanks. It’s cold.', 'Sorry, I don’t like …'] },
                    { heading: 'Suggestions', kind: 'list', items: ['Let’s make a snowman!', 'What about having a picnic?', 'Let’s go swimming!', 'What about flying our kites?'] },
                ],
            },
        },
    ],
    8: [
        {
            id: 'grammar', title: 'Fruit salad shop', focus: 'Grammar', languagePoint: 'would like + a / an / some',
            format: 'Shop role-play', interaction: 'Pairs', minutes: 15, lesson: 'Grammar',
            aim: 'Children order fruit and vegetables with I’d like a / an / some.',
            prep: ['Fruit and vegetable picture cards on a “shop” desk.'],
            language: ['I’d like a watermelon, please.', 'I’d like some lemons.', 'Would you like an orange?'],
            steps: [
                'Show the cards. Teach: one → a / an, many → some.',
                'You are the shopkeeper: “Would you like an apple?” A child answers: “Yes, please. I’d like some apples.”',
                'Pairs: one child is the shopkeeper, one is the customer with a shopping list.',
                'The customer orders everything on the list. The shopkeeper gives the cards.',
                'Swap roles with a new list.',
            ],
            icqs: [['One apple: “a” or “some”?', 'A.'], ['Many lemons: “a” or “some”?', 'Some.'], ['Say “please”: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Fruit salad shop',
                instructions: 'Teacher reads aloud: Read your list. Order with I’d like …',
                sections: [
                    { heading: 'Shopping lists (cut up)', kind: 'cards', items: ['a watermelon, some grapes, an orange', 'some lemons, a pineapple, some carrots', 'an apple, some bananas, a coconut', 'some potatoes, an onion, some peas'] },
                    { heading: 'a, an or some?', kind: 'list', items: ['I’d like ___ watermelon.', 'I’d like ___ grapes.', 'I’d like ___ orange.', 'I’d like ___ carrots.'] },
                ],
                answerKey: ['a', 'some', 'an', 'some'],
            },
        },
        {
            id: 'language', title: 'Farm day wishes', focus: 'Grammar', languagePoint: 'would like + to + infinitive',
            format: 'Farm activity stations vote', interaction: 'Whole class, then pairs', minutes: 15, lesson: 'Language in use',
            aim: 'Children ask Would you like to …? and say I’d like to …',
            prep: ['Farm activity pictures on the walls.'],
            language: ['Would you like to feed the lambs? – Yes, I would!', 'I’d like to ride on a tractor!'],
            steps: [
                'Show the farm pictures. Say: “I’d like to pick strawberries!”',
                'Children walk to the picture they like and say: “I’d like to …”',
                'In pairs, they ask about three more pictures: “Would you like to milk a cow?”',
                'Pairs tell the class one thing they would both like to do.',
            ],
            icqs: [['After “would like”: “to” or no “to”?', '“to”.'], ['Walk to one picture or all pictures?', 'One picture.'], ['Ask about how many more pictures?', 'Three.']],
            worksheet: {
                title: 'Farm day wishes',
                instructions: 'Teacher reads aloud: Ask your partner. Tick yes or no.',
                sections: [
                    { heading: 'Would you like to …?', kind: 'table', columns: ['Activity', 'Me', 'My partner'], rows: [['feed the lambs', '', ''], ['ride on a tractor', '', ''], ['pick strawberries', '', ''], ['milk a cow', '', ''], ['plant some carrots', '', '']] },
                    { heading: 'Write', kind: 'list', items: ['I’d like to ___.'] },
                ],
            },
        },
        {
            id: 'vocabulary', title: 'Market memory', focus: 'Vocabulary', languagePoint: 'Fruits and vegetables; ask for things in a market',
            format: 'Chain memory game', interaction: 'Groups of five', minutes: 15, lesson: 'Speaking',
            aim: 'Children learn and remember fruit and vegetable words in a growing list.',
            prep: ['Fruit and vegetable flashcards on the board.'],
            language: ['At the market, I’d like some carrots.', '… some carrots and a pineapple.'],
            steps: [
                'Teach the words with flashcards and a “fruit or vegetable?” clap game.',
                'Groups sit in a circle. Child 1: “At the market, I’d like some carrots.”',
                'Child 2 repeats and adds one: “… some carrots and a pineapple.”',
                'The list grows. A child who forgets starts a new list.',
                'Remove the flashcards for a harder round.',
            ],
            icqs: [['Repeat the list and add one or only add one?', 'Repeat and add one.'], ['Forget: stop or start a new list?', 'Start a new list.'], ['Look at the board in round two?', 'No.']],
            worksheet: {
                title: 'Market memory',
                instructions: 'Teacher reads aloud: Sort the words: fruit or vegetable?',
                sections: [
                    { heading: 'Words', kind: 'box', items: ['carrot', 'pineapple', 'lemon', 'potato', 'grapes', 'onion', 'watermelon', 'peas', 'mango', 'tomato'] },
                    { heading: 'Sort', kind: 'table', columns: ['Fruit', 'Vegetable'], rows: [['', ''], ['', ''], ['', ''], ['', ''], ['', '']] },
                ],
                answerKey: ['Fruit: pineapple, lemon, grapes, watermelon, mango (tomato can go in either)', 'Vegetable: carrot, potato, onion, peas'],
            },
        },
    ],
    9: [
        {
            id: 'grammar', title: 'Where were you? Room detectives', focus: 'Grammar', languagePoint: 'Past simple was / were',
            format: 'Detective story with house plan', interaction: 'Groups', minutes: 20, lesson: 'Grammar',
            aim: 'Children say where people were with was / were and wasn’t / weren’t.',
            prep: ['One house plan per group (kitchen, bathroom, bedroom, living room, dining room, garden).', 'Character cards.'],
            language: ['I was in the kitchen.', 'Grandma was in the garden.', 'We weren’t hungry.', 'The cat wasn’t in the bedroom.'],
            steps: [
                'Tell a story: “Yesterday at five o’clock, I was in the kitchen. My cat was in the bedroom.”',
                'Write: I / he / she / it was; we / you / they were. Drill.',
                'Groups get character cards. Each card says where a person was yesterday at five.',
                'Children put the characters on the house plan and say sentences.',
                'Find the mystery: “Where was the cake?” The group with the clue cards solves it.',
            ],
            icqs: [['“They”: was or were?', 'Were.'], ['Yesterday or today?', 'Yesterday.'], ['Put the cards on the plan or in a bag?', 'On the plan.']],
            worksheet: {
                title: 'Room detectives',
                instructions: 'Teacher reads aloud: Read the cards. Put the people in the rooms.',
                sections: [
                    { heading: 'Character cards (cut up)', kind: 'cards', items: ['Mum was in the kitchen.', 'Dad was in the garden.', 'The twins were in the bedroom.', 'Grandma was in the living room.', 'The cat was in the bathroom.', 'The cake wasn’t in the kitchen. It was in the dining room!'] },
                    { heading: 'was or were?', kind: 'list', items: ['Mum ___ in the kitchen.', 'The twins ___ in the bedroom.', 'We ___ hungry.', 'The cat ___ in the bathroom.'] },
                ],
                answerKey: ['was', 'were', 'were', 'was'],
            },
        },
        {
            id: 'language', title: 'Were you at home? Yesterday interviews', focus: 'Grammar', languagePoint: 'Were you …? Yes, I was. / No, I wasn’t.',
            format: 'Interview mingle', interaction: 'Whole class mingle', minutes: 15, lesson: 'Language in use',
            aim: 'Children ask and answer Were you …? about yesterday.',
            prep: ['One interview sheet per child.'],
            language: ['Were you at home yesterday? – Yes, I was.', 'Were you in the park? – No, I wasn’t.'],
            steps: [
                'Model: “Were you at school yesterday?” – “Yes, I was.” Drill.',
                'Children walk and ask the questions on the sheet.',
                'They write the names of friends who say “Yes, I was.”',
                'Feedback: “Ali was at the park yesterday!”',
            ],
            icqs: [['Today or yesterday?', 'Yesterday.'], ['Write a name for yes or for no?', 'For yes.'], ['Walk or sit?', 'Walk.']],
            worksheet: {
                title: 'Yesterday interviews',
                instructions: 'Teacher reads aloud: Ask your friends. Write a name for Yes, I was.',
                sections: [
                    { heading: 'Questions', kind: 'table', columns: ['Were you …?', 'Name'], rows: [['at home yesterday?', ''], ['in the park yesterday?', ''], ['at your grandma’s house?', ''], ['in the garden?', ''], ['tired yesterday?', ''], ['happy yesterday?', '']] },
                ],
            },
        },
        {
            id: 'speaking', title: 'Half past race', focus: 'Functional language', languagePoint: 'Tell the time (half past); rooms',
            format: 'Clock race', interaction: 'Teams', minutes: 15, lesson: 'Speaking',
            aim: 'Children tell the time with o’clock and half past and say where they were.',
            prep: ['Paper clocks (one per team).'],
            language: ['What time is it? – It’s half past four.', 'At half past seven, I was in the kitchen.'],
            steps: [
                'Show half past on the big clock. Children say: “It’s half past three.”',
                'Say a time. Teams race to show it on their paper clock.',
                'The first correct team wins a point.',
                'Finish: each child says where they were yesterday at a time: “At half past seven, I was in the bathroom.”',
            ],
            icqs: [['Half past: long hand up or down?', 'Down.'], ['Show the time or say it?', 'Show it.'], ['First correct team or first team?', 'First correct team.']],
            worksheet: {
                title: 'Half past',
                instructions: 'Teacher reads aloud: Draw the hands on the clocks.',
                sections: [
                    { heading: 'Draw the time', kind: 'list', items: ['half past two', 'half past seven', 'ten o’clock', 'half past eleven'] },
                    { heading: 'Yesterday at half past seven, I was in the ___.', kind: 'lines', lines: 1 },
                ],
            },
        },
    ],
    10: [
        {
            id: 'grammar', title: 'Weekend story chain', focus: 'Grammar', languagePoint: 'Past simple regular verbs: I visited the zoo.',
            format: 'Picture story chain', interaction: 'Groups of four', minutes: 15, lesson: 'Grammar',
            aim: 'Children tell a weekend story with regular past verbs and notice -ed.',
            prep: ['Verb picture cards (one set per group).'],
            language: ['I visited the zoo.', 'We played in the park.', 'They cooked pizza.', 'I climbed on the rocks.'],
            steps: [
                'Tell your weekend: “On Saturday, I visited my grandma. We cooked a cake.”',
                'Show the verbs: play → played, visit → visited, cook → cooked. Children clap the -ed.',
                'Groups put the verb cards face down. Each child turns over a card and adds a sentence to a group story.',
                'Each group tells its funny story to the class.',
            ],
            icqs: [['Add -ed or -ing?', '-ed.'], ['Yesterday or today?', 'Yesterday.'], ['One story for the group or one each?', 'One for the group.']],
            worksheet: {
                title: 'Weekend story',
                instructions: 'Teacher reads aloud: Turn over a card. Add a sentence to the story.',
                sections: [
                    { heading: 'Verb cards (cut up)', kind: 'cards', items: ['visit', 'play', 'cook', 'climb', 'watch', 'paint', 'walk', 'jump'] },
                    { heading: 'Write the past', kind: 'list', items: ['visit → ___', 'play → ___', 'cook → ___', 'climb → ___', 'watch → ___'] },
                ],
                answerKey: ['visited', 'played', 'cooked', 'climbed', 'watched'],
            },
        },
        {
            id: 'language', title: 'Where were you on Saturday? Town map', focus: 'Grammar', languagePoint: 'Wh- questions with past simple regular verbs',
            format: 'Map interview', interaction: 'Pairs', minutes: 15, lesson: 'Language in use',
            aim: 'Children ask Where were you …? and What did you …? and answer with regular past verbs.',
            prep: ['Town map with recreational places (zoo, park, museum, sports centre, cinema, beach).'],
            language: ['Where were you on Saturday? – I was at the zoo.', 'In the morning we climbed on the rocks.', 'In the afternoon we played football.'],
            steps: [
                'Model a dialogue with a strong child.',
                'Each child secretly chooses two places and two activities for the weekend.',
                'Pairs interview each other and draw a line on the map for the partner’s weekend.',
                'Partners check the map. Then tell the class.',
            ],
            icqs: [['Choose places secretly or tell first?', 'Secretly.'], ['Draw your weekend or your partner’s?', 'My partner’s.'], ['Ask about one place or two?', 'Two.']],
            worksheet: {
                title: 'My weekend map',
                instructions: 'Teacher reads aloud: Ask your partner. Draw a line on the map.',
                sections: [
                    { heading: 'Places', kind: 'box', items: ['zoo', 'park', 'museum', 'sports centre', 'cinema', 'beach', 'swimming pool'] },
                    { heading: 'My partner’s weekend', kind: 'table', columns: ['When?', 'Where?', 'What?'], rows: [['Saturday morning', '', ''], ['Saturday afternoon', '', ''], ['Sunday', '', '']] },
                ],
            },
        },
        {
            id: 'speaking', title: 'Weekend news circle', focus: 'Functional language', languagePoint: 'Ask and answer about the weekend',
            format: 'Inside–outside circles', interaction: 'Two circles', minutes: 15, lesson: 'Speaking',
            aim: 'Children ask and answer about the weekend with three different partners.',
            prep: ['Question cards for children who need help.'],
            language: ['How was your weekend? – Great!', 'What did you do? – I visited my cousins.', 'Really? Cool!'],
            steps: [
                'Children make two circles facing each other.',
                'Inside circle asks: “How was your weekend? What did you do?” Outside circle answers.',
                'Swap roles. Then the outside circle moves one place to the right.',
                'Repeat three times.',
                'Ask: “What did your friend do?” Children report one sentence.',
            ],
            icqs: [['Inside circle: ask or answer first?', 'Ask first.'], ['Move left or right?', 'Right.'], ['How many friends?', 'Three.']],
            worksheet: {
                title: 'Weekend news',
                instructions: 'Teacher reads aloud: Ask three friends about the weekend.',
                sections: [
                    { heading: 'Questions and answers', kind: 'box', items: ['How was your weekend?', 'What did you do?', 'Great! / OK.', 'I visited / played / watched …', 'Really? Cool!'] },
                    { heading: 'My friends’ weekends', kind: 'table', columns: ['Name', 'What did he / she do?'], rows: [['', ''], ['', ''], ['', '']] },
                ],
            },
        },
    ],
};
