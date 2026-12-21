import type { BookActivities } from '../types';

// Academy Stars 2, units 1–5 (Pre A1 Starters, children about 7–8).
// Student-facing text uses only Stars 1 language plus what each Stars 2 unit has taught so far.

export const stars2Part1: BookActivities = {
    1: [
        {
            id: 'grammar', title: 'Zoo or no zoo?', focus: 'Grammar', languagePoint: 'There are / aren’t + some / any',
            format: 'Picture memory game', interaction: 'Whole class, then pairs', minutes: 15, lesson: 'Grammar',
            aim: 'Children say what animals there are and aren’t in a picture with some and any.',
            prep: ['Print the wild park picture (one per pair).', 'Animal flashcards.'],
            language: ['There are some crocodiles.', 'There aren’t any pandas.', 'There are some monkeys in the tree.'],
            steps: [
                'Teach the animals with flashcards and animal sounds.',
                'Show the park picture for 30 seconds. Then turn it over.',
                'Children say what they remember: “There are some lions!” The class says “Yes!” or “No! There aren’t any lions!”',
                'Pairs get the picture. Child A covers it and child B asks “Crocodiles?” Child A answers with some / any.',
                'Pairs complete the sentences on the sheet. Check together.',
            ],
            icqs: [['Look for a long time or a short time?', 'A short time.'], ['No pandas: “some” or “any”?', 'Any.'], ['Say or write first?', 'Say first.']],
            worksheet: {
                title: 'Zoo or no zoo?',
                instructions: 'Teacher reads aloud: Look at the picture. Write some or any.',
                sections: [
                    { heading: 'In the picture', kind: 'box', items: ['crocodiles ✓', 'monkeys ✓', 'snakes ✓', 'pandas ✗', 'lions ✗', 'zebras ✗'] },
                    { heading: 'Complete', kind: 'list', items: ['There are ___ crocodiles.', 'There aren’t ___ pandas.', 'There are ___ monkeys.', 'There aren’t ___ lions.', 'There are ___ snakes.'] },
                ],
                answerKey: ['some', 'any', 'some', 'any', 'some'],
            },
        },
        {
            id: 'language', title: 'Are there any birds? Safari bingo', focus: 'Grammar', languagePoint: 'Are there any …? Yes, there are. / No, there aren’t.',
            format: 'Question bingo', interaction: 'Pairs', minutes: 15, lesson: 'Language in use',
            aim: 'Children ask Are there any …? and give short answers.',
            prep: ['Each child draws four animals in their secret “safari park” grid.'],
            language: ['Are there any birds? – Yes, there are!', 'Are there any elephants? – No, there aren’t.'],
            steps: [
                'Draw a secret park. Children ask: “Are there any tigers?” Answer: “No, there aren’t.” Draw ✓ / ✗ on the board.',
                'Each child draws four animals in their grid. They must not show it.',
                'Pairs take turns asking Are there any …? and cross off the animals on the list.',
                'The first child to find all four of their partner’s animals says “Bingo!”',
                'Play again with a new partner.',
            ],
            icqs: [['Show your park or keep it secret?', 'Keep it secret.'], ['Draw four animals or ten?', 'Four.'], ['“Are there any …?” or “Is it …?”', 'Are there any …?']],
            worksheet: {
                title: 'My secret safari park',
                instructions: 'Teacher reads aloud: Draw four animals. Ask your partner: Are there any …?',
                sections: [
                    { heading: 'Animal list', kind: 'box', items: ['birds', 'elephants', 'tigers', 'giraffes', 'crocodiles', 'monkeys', 'snakes', 'hippos'] },
                    { heading: 'My park (draw four animals)', kind: 'table', columns: ['1', '2', '3', '4'], rows: [['', '', '', '']] },
                    { heading: 'My partner’s park', kind: 'table', columns: ['Animal', 'Yes ✓ / No ✗'], rows: [['', ''], ['', ''], ['', ''], ['', '']] },
                ],
            },
        },
        {
            id: 'speaking', title: 'My favourite animal fact file', focus: 'Functional language', languagePoint: 'Talk about your favourite animal',
            format: 'Fact file and gallery walk', interaction: 'Individual, then whole class', minutes: 20, lesson: 'Speaking',
            aim: 'Children describe their favourite animal with can, have got and colours.',
            prep: ['One fact file sheet per child.', 'Space on the wall.'],
            language: ['My favourite animal is the elephant.', 'It’s big and grey.', 'It’s got big ears.', 'It can swim.'],
            steps: [
                'Show your own fact file and read it. Children guess the animal before you show the picture.',
                'Children complete their fact file with a drawing.',
                'Stick fact files on the wall with the drawing covered by a paper flap.',
                'Children walk, read a fact file and guess the animal. Then they lift the flap.',
                'Each child tells a partner about their favourite animal.',
            ],
            icqs: [['Draw your favourite animal or your friend’s animal?', 'My favourite animal.'], ['Read, then guess, or guess, then read?', 'Read, then guess.'], ['Flap up at the start or at the end?', 'At the end.']],
            worksheet: {
                title: 'Animal fact file',
                instructions: 'Teacher reads aloud: Complete the fact file. Draw your animal under the flap.',
                sections: [
                    { heading: 'Fact file', kind: 'list', items: ['My favourite animal is the ___.', 'It’s ___ (colour).', 'It’s ___ (big / small).', 'It’s got ___.', 'It can ___.'] },
                    { heading: 'Drawing', kind: 'lines', lines: 5 },
                ],
            },
        },
    ],
    2: [
        {
            id: 'grammar', title: 'My week wheel', focus: 'Grammar', languagePoint: 'Present simple (I / we / they): I play … They don’t play …',
            format: 'Week wheel and true or false', interaction: 'Individual, then pairs', minutes: 20, lesson: 'Grammar',
            aim: 'Children say what they do and don’t do on different days.',
            prep: ['One week wheel sheet per child.', 'Day cards on the board.'],
            language: ['I play basketball on Wednesday.', 'I don’t play tennis.', 'We go swimming on Saturday.'],
            steps: [
                'Sing a days of the week song. Point to the day cards.',
                'Tell the class about your week: “I go swimming on Monday. I don’t play football.”',
                'Children draw one activity for each day on their week wheel.',
                'Pairs: child A says two sentences, one true and one false: “I play tennis on Friday. I don’t watch TV on Sunday.”',
                'Child B looks at the wheel and says “True!” or “False!” Swap.',
            ],
            icqs: [['Draw one activity or many for each day?', 'One activity.'], ['Say one true sentence or two?', 'One true and one false.'], ['Look at your partner’s wheel or your wheel?', 'My partner’s wheel.']],
            worksheet: {
                title: 'My week wheel',
                instructions: 'Teacher reads aloud: Draw and write one activity for each day.',
                sections: [
                    { heading: 'Activities', kind: 'box', items: ['play basketball', 'play tennis', 'go swimming', 'watch TV', 'read books', 'visit grandma', 'ride my bike'] },
                    { heading: 'My week', kind: 'table', columns: ['Day', 'I …'], rows: [['Monday', ''], ['Tuesday', ''], ['Wednesday', ''], ['Thursday', ''], ['Friday', ''], ['Saturday', ''], ['Sunday', '']] },
                    { heading: 'I don’t …', kind: 'lines', lines: 2 },
                ],
            },
        },
        {
            id: 'language', title: 'Do you …? Find a friend', focus: 'Grammar', languagePoint: 'Do you …? Yes, I do. / No, I don’t.',
            format: 'Find someone who', interaction: 'Whole class mingle', minutes: 15, lesson: 'Language in use',
            aim: 'Children ask Do you …? questions about weekly activities.',
            prep: ['One find-a-friend sheet per child.'],
            language: ['Do you play tennis? – Yes, I do. / No, I don’t.', 'Do you visit your grandma at the weekend?'],
            steps: [
                'Model: “Do you play tennis?” Drill the answers with thumbs up and thumbs down.',
                'Children stand up with their sheet. They ask a friend one question.',
                '“Yes, I do” → write the friend’s name. “No, I don’t” → ask another friend.',
                'Children try to find a name for every line in 8 minutes.',
                'Check: “Who plays tennis?” Children say the name.',
            ],
            icqs: [['Ask one question or all questions to one friend?', 'One question.'], ['“No, I don’t”: write the name or ask another friend?', 'Ask another friend.'], ['Sit or walk?', 'Walk.']],
            worksheet: {
                title: 'Do you …?',
                instructions: 'Teacher reads aloud: Ask your friends. Write a name for “Yes, I do”.',
                sections: [
                    { heading: 'Find a friend who …', kind: 'table', columns: ['Question', 'Name'], rows: [['Do you play tennis?', ''], ['Do you go swimming?', ''], ['Do you visit your grandma at the weekend?', ''], ['Do you watch TV on Monday?', ''], ['Do you ride your bike?', ''], ['Do you read books in bed?', '']] },
                ],
            },
        },
        {
            id: 'speaking', title: 'What time is it, Mr Wolf?', focus: 'Functional language', languagePoint: 'Tell the time (o’clock)',
            format: 'Playground game and clock race', interaction: 'Whole class, then pairs', minutes: 15, lesson: 'Speaking',
            aim: 'Children ask and tell the time with o’clock.',
            prep: ['A big paper clock with moving hands.', 'Clock cards (one set per pair).'],
            language: ['What time is it? – It’s three o’clock.', 'It’s seven o’clock.'],
            steps: [
                'Move the clock hands. Ask: “What time is it?” Children answer: “It’s … o’clock.”',
                'Play “What time is it, Mr Wolf?” One child is the wolf. The class asks; the wolf answers “It’s four o’clock!” and the class takes four steps.',
                'When the wolf says “It’s dinner time!”, children run back to their seats.',
                'Pairs: child A shows a clock card and asks. Child B answers. Swap.',
            ],
            icqs: [['“It’s four o’clock”: take four steps or one step?', 'Four steps.'], ['“Dinner time”: walk or run back?', 'Run back.'], ['Ask or show the card first?', 'Show the card first.']],
            worksheet: {
                title: 'What time is it?',
                instructions: 'Teacher reads aloud: Cut out the clocks. Ask your partner: What time is it?',
                sections: [
                    { heading: 'Clock cards (draw the hands, then cut up)', kind: 'cards', items: ['1 o’clock', '3 o’clock', '5 o’clock', '7 o’clock', '8 o’clock', '10 o’clock', '11 o’clock', '12 o’clock'] },
                ],
            },
        },
    ],
    3: [
        {
            id: 'grammar', title: 'Our class museum', focus: 'Grammar', languagePoint: 'Possessive adjectives our / their',
            format: 'Team museum tour', interaction: 'Two teams', minutes: 15, lesson: 'Grammar',
            aim: 'Children say It’s our … about their team’s things and It’s their … about the other team’s.',
            prep: ['Each team puts five of their things on a table (pencil case, ruler, bag, watch, ball).'],
            language: ['It’s our camera.', 'It’s their phone.', 'They’re our bags.'],
            steps: [
                'Split the class into two teams. Each team puts five things on its “museum” table.',
                'Point to one team’s table and say with them: “It’s our ruler!” Point to the other: “It’s their ball!”',
                'Teams visit the other team’s museum. A guide from the other team says: “It’s our watch.” The visitors repeat: “It’s their watch.”',
                'Swap.',
                'Mix all the things. Teams race to point and say our / their correctly.',
            ],
            icqs: [['Your team’s things: “our” or “their”?', 'Our.'], ['The other team’s things: “our” or “their”?', 'Their.'], ['Touch the things or point?', 'Point.']],
            worksheet: {
                title: 'our or their?',
                instructions: 'Teacher reads aloud: Read and circle our or their.',
                sections: [
                    { heading: 'Circle', kind: 'list', items: ['We’ve got a camera. It’s our / their camera.', 'They’ve got a phone. It’s our / their phone.', 'We’ve got bags. They’re our / their bags.', 'They’ve got a kite. It’s our / their kite.'] },
                ],
                answerKey: ['our', 'their', 'our', 'their'],
            },
        },
        {
            id: 'language', title: 'Whose watch is this? Lost property', focus: 'Grammar', languagePoint: 'Whose …? ’s for possession',
            format: 'Lost property box', interaction: 'Whole class, then pairs', minutes: 15, lesson: 'Language in use',
            aim: 'Children ask Whose … is this? and answer It’s Adam’s.',
            prep: ['A box. Each child secretly puts one small thing in it (rubber, pencil, keyring…).', 'Lost property cards for pairs.'],
            language: ['Whose watch is this? – It’s Adam’s.', 'Whose pencil is this? – It’s Mia’s.'],
            steps: [
                'Take a thing from the box. Ask: “Whose pencil is this?” Children guess: “It’s Ben’s!” The owner says “Yes!” or “No!”',
                'Give the thing back when the class guesses correctly.',
                'Write It’s Ben’s on the board and show the ’s.',
                'Pairs play with the cards: one card shows a thing and a name. A asks, B guesses.',
            ],
            icqs: [['Ask “Whose …?” or “What …?”', 'Whose.'], ['Adam’s pencil: write ’s or not?', 'Write ’s.'], ['Look in the box or take one thing?', 'Take one thing.']],
            worksheet: {
                title: 'Lost property',
                instructions: 'Teacher reads aloud: Read the cards. Ask: Whose … is this?',
                sections: [
                    { heading: 'Cards (cut up)', kind: 'cards', items: ['a watch – Adam', 'a camera – Mia', 'a phone – Tom', 'a bag – Lily', 'a ball – Sam', 'a comic – Zoe'] },
                    { heading: 'Write', kind: 'list', items: ['Whose watch is this? It’s ___.', 'Whose camera is this? It’s ___.', 'Whose bag is this? It’s ___.'] },
                ],
                answerKey: ['Adam’s', 'Mia’s', 'Lily’s'],
            },
        },
        {
            id: 'speaking', title: 'Show and tell: my favourite thing', focus: 'Functional language', languagePoint: 'Talk about possessions',
            format: 'Show and tell circles', interaction: 'Groups of four', minutes: 15, lesson: 'Speaking',
            aim: 'Children describe a thing they own and answer questions about it.',
            prep: ['Ask children to bring a small favourite thing (or draw it).'],
            language: ['This is my watch. It’s blue.', 'It’s new. I play with it on Sunday.', 'Is it your camera? – Yes, it is.'],
            steps: [
                'Show your favourite thing and say three sentences. Children ask one question.',
                'Children write three sentences about their thing on the sheet.',
                'In groups, each child shows the thing and says the sentences.',
                'The group asks one question each.',
                'Each group chooses one thing to show the class.',
            ],
            icqs: [['Say one sentence or three?', 'Three.'], ['The group: listen and ask or play with the thing?', 'Listen and ask.'], ['Touch your friend’s thing without asking: yes or no?', 'No.']],
            worksheet: {
                title: 'My favourite thing',
                instructions: 'Teacher reads aloud: Draw your thing. Write three sentences.',
                sections: [
                    { heading: 'Help box', kind: 'box', items: ['This is my …', 'It’s (colour / big / small / new / old).', 'I play with it on …'] },
                    { heading: 'My sentences', kind: 'lines', lines: 3 },
                ],
            },
        },
    ],
    4: [
        {
            id: 'grammar', title: 'Town detectives', focus: 'Grammar', languagePoint: 'Present simple (he / she): She lives … He doesn’t play …',
            format: 'Read and find', interaction: 'Pairs', minutes: 20, lesson: 'Grammar',
            aim: 'Children use -s for he / she and doesn’t in the negative.',
            prep: ['Print the four people cards and the town map (one per pair).'],
            language: ['She lives in a house.', 'He works in a shop.', 'He doesn’t play football.'],
            steps: [
                'Write: I live / She lives. Clap on the -s. Children repeat with a clap.',
                'Pairs read the four people cards and find where each person lives and works on the map.',
                'Pairs say sentences: “Mrs Green lives next to the park. She works in the library.”',
                'Teacher says false sentences. Children correct with doesn’t: “No! He doesn’t work in a café!”',
                'Pairs write two sentences about one person.',
            ],
            icqs: [['He / she: add -s or not?', 'Add -s.'], ['Negative: “don’t” or “doesn’t” for he?', 'Doesn’t.'], ['Use the map or the board?', 'The map.']],
            worksheet: {
                title: 'Town detectives',
                instructions: 'Teacher reads aloud: Read the cards. Find the people on the map.',
                sections: [
                    { heading: 'People cards', kind: 'cards', items: ['Mrs Green lives next to the park. She works in the library.', 'Mr Brown lives in a flat. He works in a café.', 'Lucy lives next to the school. She plays tennis in the park.', 'Dan lives in a big house. He doesn’t play football. He swims.'] },
                    { heading: 'Map places', kind: 'box', items: ['park', 'library', 'café', 'school', 'flat', 'house', 'swimming pool', 'shop'] },
                    { heading: 'Write two sentences about one person', kind: 'lines', lines: 2 },
                ],
            },
        },
        {
            id: 'language', title: 'Where does he live? Interview cards', focus: 'Grammar', languagePoint: 'Wh- questions with does: Where does he live? What time does he start school?',
            format: 'Information gap', interaction: 'Pairs (A and B)', minutes: 15, lesson: 'Language in use',
            aim: 'Children ask Where / What time / What does he / she …? questions.',
            prep: ['Print the A and B cards.'],
            language: ['Where does he live? – He lives in London.', 'What time does she start school? – At eight o’clock.'],
            steps: [
                'Write the questions on the board. Underline does. Drill the questions.',
                'A has information about Tom; B has information about Ella. They keep the cards secret.',
                'B asks about Tom and fills in the table. A answers.',
                'Swap: A asks about Ella.',
                'Pairs compare: “Tom starts school at eight o’clock. Ella starts at nine o’clock.”',
            ],
            icqs: [['Show your card or keep it secret?', 'Keep it secret.'], ['Ask with “does” or “do” for Tom?', 'Does.'], ['Write the answers: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Where does he live?',
                instructions: 'Teacher reads aloud: Ask your partner. Complete the table.',
                sections: [
                    { heading: 'Student A card (Tom)', kind: 'box', items: ['lives: in a flat in the town', 'starts school: at eight o’clock', 'goes to school: by bus', 'plays: basketball'] },
                    { heading: 'Student B card (Ella)', kind: 'box', items: ['lives: in a house next to the park', 'starts school: at nine o’clock', 'goes to school: by bike', 'plays: tennis'] },
                    { heading: 'Table', kind: 'table', columns: ['Question', 'Tom', 'Ella'], rows: [['Where does … live?', '', ''], ['What time does … start school?', '', ''], ['How does … go to school?', '', ''], ['What does … play?', '', '']] },
                ],
            },
        },
        {
            id: 'speaking', title: 'Spelling bee town', focus: 'Functional language', languagePoint: 'Ask how to spell a word; buildings and places',
            format: 'Team spelling race', interaction: 'Teams of four', minutes: 15, lesson: 'Speaking',
            aim: 'Children ask how to spell place words and spell them letter by letter.',
            prep: ['Place picture cards.', 'Mini whiteboards (one per team).'],
            language: ['How do you spell “library”? – L-I-B-R-A-R-Y.', 'Can you say that again, please?'],
            steps: [
                'Revise the alphabet with a song. Practise difficult letters: E / I, G / J, A / R.',
                'Show a place card. A team asks: “How do you spell ‘café’?” You spell it slowly.',
                'Teams play: one child sees a card and asks the team; the spellers write it on the whiteboard.',
                'Correct spelling wins a point.',
                'Next child. Play for ten minutes.',
            ],
            icqs: [['Ask “How do you spell …?” or “What’s this?”', 'How do you spell …?'], ['Write or shout the letters?', 'Write.'], ['Say “again, please” if you don’t hear: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Spelling bee town',
                instructions: 'Teacher reads aloud: Ask: How do you spell …? Write the word.',
                sections: [
                    { heading: 'Place cards (cut up)', kind: 'cards', items: ['library', 'café', 'park', 'school', 'hospital', 'shop', 'cinema', 'zoo'] },
                    { heading: 'My words', kind: 'lines', lines: 4 },
                ],
            },
        },
    ],
    5: [
        {
            id: 'grammar', title: 'Weather window mime', focus: 'Grammar', languagePoint: 'Present continuous: I’m … ing. They aren’t … ing.',
            format: 'Mime and guess', interaction: 'Whole class, then groups', minutes: 15, lesson: 'Grammar',
            aim: 'Children say what people are and aren’t doing now in different weather.',
            prep: ['Action cards with weather (one set per group).'],
            language: ['She’s making a snowman.', 'They’re swimming.', 'He isn’t skiing. He’s skating.'],
            steps: [
                'Mime “It’s snowing. I’m making a snowman.” Children guess.',
                'Write: I’m / He’s / She’s / They’re + -ing. Drill.',
                'Groups: a child takes a card and mimes. The group guesses: “She’s flying a kite!”',
                'If the guess is wrong, the mimer says: “No, I’m not flying a kite. I’m …”',
                'Each group mimes one card for the class.',
            ],
            icqs: [['Mime or say?', 'Mime.'], ['A wrong guess: “No, I’m not …” or “Yes”?', 'No, I’m not …'], ['Show the card or hide it?', 'Hide it.']],
            worksheet: {
                title: 'Weather window',
                instructions: 'Teacher reads aloud: Take a card. Mime it. Your group guesses.',
                sections: [
                    { heading: 'Action cards (cut up)', kind: 'cards', items: ['It’s snowing: making a snowman', 'It’s sunny: swimming', 'It’s windy: flying a kite', 'It’s raining: holding an umbrella', 'It’s cold: skating', 'It’s hot: eating ice cream', 'It’s snowing: skiing', 'It’s sunny: playing on the beach'] },
                    { heading: 'Write two sentences', kind: 'lines', lines: 2 },
                ],
            },
        },
        {
            id: 'language', title: 'What are you doing? Phone call game', focus: 'Grammar', languagePoint: 'Present continuous Wh- questions: What are you doing? What’s he wearing?',
            format: 'Pretend phone calls', interaction: 'Pairs', minutes: 15, lesson: 'Language in use',
            aim: 'Children ask What are you doing? / What’s he wearing? and answer.',
            prep: ['Toy or paper phones.', 'Picture cards of people in different weather.'],
            language: ['What are you doing? – I’m playing in the snow.', 'What’s he wearing? – He’s wearing a hat.', 'What’s the weather like? – It’s snowy.'],
            steps: [
                'Pretend to phone a child: “Hello! What are you doing?” Help the child answer from a picture card.',
                'Pairs sit back to back with phones. Each child has a picture card.',
                'A asks: “What are you doing? What’s the weather like?” B answers from the card.',
                'A draws a quick picture of B’s answer. Compare, then swap.',
            ],
            icqs: [['Back to back or face to face?', 'Back to back.'], ['Show your card or say it?', 'Say it.'], ['Draw your card or your partner’s answer?', 'My partner’s answer.']],
            worksheet: {
                title: 'What are you doing?',
                instructions: 'Teacher reads aloud: Ask on the phone. Draw your partner’s answer.',
                sections: [
                    { heading: 'Picture cards (cut up)', kind: 'cards', items: ['snowy – playing in the snow – a hat', 'sunny – swimming – a swimsuit', 'rainy – walking – a coat', 'windy – flying a kite – a jacket', 'cloudy – riding a bike – a T-shirt', 'hot – eating ice cream – shorts'] },
                    { heading: 'Questions', kind: 'box', items: ['What are you doing?', 'What’s the weather like?', 'What are you wearing?'] },
                ],
            },
        },
        {
            id: 'vocabulary', title: 'Weather reporters', focus: 'Vocabulary', languagePoint: 'Weather; natural features; talk about the weather',
            format: 'TV weather report', interaction: 'Pairs', minutes: 20, lesson: 'Speaking',
            aim: 'Children present a weather report for places with mountains, rivers, lakes and the sea.',
            prep: ['A big map on the board with places: mountains, river, lake, sea, forest, island.', 'Weather symbol cards.'],
            language: ['Good morning! Here’s the weather.', 'It’s snowy in the mountains.', 'It’s sunny on the island.'],
            steps: [
                'Teach the natural features with pictures: mountain, river, lake, sea, forest, island.',
                'Stick weather symbols on the map and present a short report as a TV reporter.',
                'Pairs plan their report with the sheet: one place and weather each.',
                'Pairs come to the map, stick symbols and present.',
                'The class listens and points to the places.',
            ],
            icqs: [['How many places each? (fingers)', 'Three.'], ['Stick the symbols, then talk, or talk, then stick?', 'Stick, then talk.'], ['The class listens and points or talks?', 'Listens and points.']],
            worksheet: {
                title: 'Weather report',
                instructions: 'Teacher reads aloud: Choose places and weather. Write your report.',
                sections: [
                    { heading: 'Places', kind: 'box', items: ['mountains', 'river', 'lake', 'sea', 'forest', 'island'] },
                    { heading: 'Weather', kind: 'box', items: ['sunny', 'rainy', 'snowy', 'windy', 'cloudy', 'hot', 'cold'] },
                    { heading: 'Our report', kind: 'table', columns: ['Place', 'Weather'], rows: [['', ''], ['', ''], ['', '']] },
                ],
            },
        },
    ],
};
