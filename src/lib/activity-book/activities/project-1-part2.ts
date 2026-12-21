import type { BookActivities } from '../types';

// Project 1 (Teens 1), Units 4–6. Beginners, about 10–12.

export const project1Part2: BookActivities = {
    4: [
        {
            id: 'grammar', title: 'Daily routine detectives', focus: 'Grammar', languagePoint: 'Present simple: affirmative, negative and questions; daily routines',
            format: 'Find the twin', interaction: 'Whole class mingle', minutes: 20, lesson: 'Grammar',
            aim: 'Students ask and answer present simple questions about daily routines.',
            prep: ['Routine cards; there are two of each card in the class.'],
            language: ['What time do you get up? – I get up at seven o’clock.', 'Do you have breakfast at home? – Yes, I do. / No, I don’t.', 'Molly goes to school by bus. She doesn’t walk.'],
            steps: [
                'Teach daily routines: get up, have breakfast, go to school, have lunch, do homework, go to bed.',
                'Show he / she + -s (gets up, goes, has) and do / does in questions.',
                'Each student has a secret routine card. They mingle and ask questions to find their twin.',
                'Twins report: “We get up at seven. We don’t have breakfast at home.”',
            ],
            icqs: [['“She” → get up or gets up?', 'Gets up.'], ['Question: “Do you …?” or “You do …?”', 'Do you …?'], ['Show your card?', 'No.']],
            worksheet: {
                title: 'Daily routines',
                instructions: 'Find your twin. Then complete the sentences.',
                sections: [
                    { heading: 'Routine cards', kind: 'cards', items: ['get up 7.00 · breakfast at home · bus to school · bed 9.30', 'get up 6.30 · breakfast at school · walk to school · bed 10.00', 'get up 7.30 · no breakfast · bike to school · bed 9.00', 'get up 8.00 · breakfast at home · car to school · bed 10.30'] },
                    { heading: 'Complete', kind: 'list', items: ['Molly ___ (get up) at seven o’clock.', 'She ___ (not walk) to school.', '___ you ___ (do) your homework after school?', 'What time ___ he ___ (go) to bed?'] },
                ],
                answerKey: ['gets up', 'doesn’t walk', 'Do, do', 'does, go'],
            },
        },
        {
            id: 'vocabulary', title: 'What’s the time? Clock race', focus: 'Vocabulary', languagePoint: 'Time; prepositions of time (at, on, in)',
            format: 'Clock race and sorting', interaction: 'Teams', minutes: 15, lesson: 'Vocabulary',
            aim: 'Students tell the time and use at, on and in with times, days and months.',
            prep: ['Card clocks or mini whiteboards; preposition cards.'],
            language: ['What’s the time, please? – It’s half past three.', 'It’s quarter to nine. / It’s ten past six.', 'at four o’clock, on Saturday, in the morning, in May'],
            steps: [
                'Teach o’clock, half past, quarter past, quarter to, five past, twenty to.',
                'Say a time. Teams show it on their clock. First correct team gets a point.',
                'Then teams sort time cards under at, on and in.',
            ],
            icqs: [['“Saturday”: at, on or in?', 'On.'], ['“Four o’clock”: at, on or in?', 'At.'], ['“The morning”: at, on or in?', 'In.']],
            worksheet: {
                title: 'Time',
                instructions: 'Write the times. Then write at, on or in.',
                sections: [
                    { heading: 'Write the time', kind: 'list', items: ['3.30', '8.45', '6.10', '11.15', '7.00'] },
                    { heading: 'at, on or in?', kind: 'list', items: ['___ Monday', '___ nine o’clock', '___ the evening', '___ July', '___ the weekend', '___ Sunday morning'] },
                ],
                answerKey: ['half past three', 'quarter to nine', 'ten past six', 'quarter past eleven', 'seven o’clock', 'on, at, in, in, at, on'],
            },
        },
        {
            id: 'culture', title: 'Free-time survey: Do you play …?', focus: 'Vocabulary', languagePoint: 'Free-time activities; sport; musical instruments',
            format: 'Survey and class poster', interaction: 'Groups', minutes: 20, lesson: 'Culture & project',
            aim: 'Students ask about free-time activities, sports and instruments and report results.',
            prep: ['Survey sheets; A3 paper.'],
            language: ['Do you play the guitar? – Yes, I do.', 'What do you do on Saturday? – I play volleyball.', 'Five students play football. Two students play the piano.'],
            steps: [
                'Teach free-time activities, sports and instruments (play football, play the piano, watch TV, read, swim).',
                'Each group asks the class two questions and counts the answers.',
                'Groups make a poster: “Our class in its free time” and present it.',
            ],
            icqs: [['Instruments: “play guitar” or “play the guitar”?', 'Play the guitar.'], ['How many questions per group?', 'Two.'], ['Count the answers: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Free-time survey',
                instructions: 'Ask your class. Count the answers.',
                sections: [
                    { heading: 'Survey', kind: 'table', columns: ['Do you …?', 'Yes', 'No'], rows: [['play football', '', ''], ['play the guitar', '', ''], ['play volleyball', '', ''], ['play the piano', '', ''], ['watch TV every day', '', ''], ['swim at the weekend', '', '']] },
                    { heading: 'Our results', kind: 'lines', lines: 3 },
                ],
            },
        },
    ],
    5: [
        {
            id: 'grammar', title: 'Where’s the cat? Spot the difference', focus: 'Grammar', languagePoint: 'Prepositions of place; There is / are; furniture',
            format: 'Spot the difference', interaction: 'Pairs', minutes: 15, lesson: 'Grammar',
            aim: 'Students describe a room with prepositions of place to find differences.',
            prep: ['Room pictures A and B (six differences).'],
            language: ['In my picture, the cat is under the bed.', 'Is there a lamp on the desk? – Yes, there is.', 'There are two books next to the computer.', 'in, on, under, next to, behind, in front of, between'],
            steps: [
                'Teach furniture (bed, wardrobe, desk, chair, shelf, sofa, lamp) and prepositions with a toy and a box.',
                'Pairs describe their pictures without showing them.',
                'They find six differences and circle them.',
            ],
            icqs: [['Show your picture?', 'No.'], ['How many differences?', 'Six.'], ['The cat is below the bed: on or under?', 'Under.']],
            worksheet: {
                title: 'Spot the difference',
                instructions: 'Describe your picture. Find six differences.',
                sections: [
                    { heading: 'Picture A', kind: 'box', items: ['cat under the bed', 'lamp on the desk', 'two books next to the computer', 'bag behind the door', 'ball in the wardrobe', 'chair in front of the window'] },
                    { heading: 'Picture B', kind: 'box', items: ['cat on the bed', 'lamp next to the desk', 'three books next to the computer', 'bag under the desk', 'ball under the chair', 'chair between the desk and the bed'] },
                    { heading: 'Differences', kind: 'lines', lines: 6 },
                ],
                answerKey: ['1 cat: under the bed / on the bed', '2 lamp: on the desk / next to the desk', '3 books: two / three', '4 bag: behind the door / under the desk', '5 ball: in the wardrobe / under the chair', '6 chair: in front of the window / between the desk and the bed'],
            },
        },
        {
            id: 'vocabulary', title: 'Town map: Where’s the bank?', focus: 'Vocabulary', languagePoint: 'Places in a town; asking where things are',
            format: 'Map information gap', interaction: 'Pairs', minutes: 15, lesson: 'Vocabulary',
            aim: 'Students ask and say where places are in a town.',
            prep: ['Town maps A and B (different places missing).'],
            language: ['Where’s the bank? – It’s next to the café.', 'Is there a cinema? – Yes, there is. It’s in Park Street.', 'It’s opposite the station. / between the school and the park.'],
            steps: [
                'Teach places: bank, cinema, café, library, station, supermarket, park, hospital, museum, post office.',
                'Pairs ask and answer to complete their maps.',
                'Check by comparing maps.',
            ],
            icqs: [['Show your map?', 'No.'], ['Use “next to”, “opposite”, “between”: yes or no?', 'Yes.'], ['Compare maps at the start or the end?', 'The end.']],
            worksheet: {
                title: 'Town map',
                instructions: 'Ask your partner. Write the places on your map.',
                sections: [
                    { heading: 'Student A has', kind: 'box', items: ['bank: next to the café', 'cinema: in Park Street', 'library: opposite the school', 'station: at the end of High Street'] },
                    { heading: 'Student B has', kind: 'box', items: ['hospital: next to the park', 'museum: opposite the station', 'supermarket: between the bank and the cinema', 'post office: in High Street'] },
                    { heading: 'Questions', kind: 'box', items: ['Where’s the …?', 'Is there a …?', 'It’s next to / opposite / between …'] },
                ],
            },
        },
        {
            id: 'culture', title: 'Can you …? Our town guide', focus: 'Grammar', languagePoint: 'can / can’t; places in a town',
            format: 'Town guide project', interaction: 'Groups', minutes: 25, lesson: 'Culture & project',
            aim: 'Students write a town guide saying what you can and can’t do in each place.',
            prep: ['A3 paper; coloured pens.'],
            language: ['You can see films at the cinema.', 'You can’t swim in the park.', 'Can you skateboard in the park? – Yes, you can.'],
            steps: [
                'Ask: What can you do at the library? At the station? Show can / can’t.',
                'Groups draw a map of their town (real or invented) with six places.',
                'For each place, they write one thing you can do and one thing you can’t.',
                'Gallery walk: students ask other groups two questions with “Can you …?”.',
            ],
            icqs: [['How many places?', 'Six.'], ['One “can” and one “can’t” for each place: yes or no?', 'Yes.'], ['How many questions on the gallery walk?', 'Two.']],
            worksheet: {
                title: 'Our town guide',
                instructions: 'Write what you can and can’t do in each place.',
                sections: [
                    { heading: 'Plan', kind: 'table', columns: ['Place', 'You can …', 'You can’t …'], rows: [['park', '', ''], ['library', '', ''], ['', '', ''], ['', '', ''], ['', '', ''], ['', '', '']] },
                    { heading: 'Song: Our town', kind: 'box', items: ['Write one new line for the song about your town.'] },
                ],
            },
        },
    ],
    6: [
        {
            id: 'grammar', title: 'What are they doing? Mime game', focus: 'Grammar', languagePoint: 'Present continuous; present continuous v. present simple',
            format: 'Mime and guess', interaction: 'Teams', minutes: 15, lesson: 'Grammar',
            aim: 'Students guess activities with the present continuous and contrast it with routines.',
            prep: ['Activity cards.'],
            language: ['Are you playing the guitar? – Yes, I am. / No, I’m not.', 'He’s reading a book.', 'She usually plays football, but now she’s swimming.'],
            steps: [
                'Show: am / is / are + -ing for now; present simple for every day.',
                'A student mimes an activity card. Teams guess with “Are you …ing?”',
                'The correct team then makes a present simple sentence: “He plays the piano every day.”',
            ],
            icqs: [['Now: “I play” or “I’m playing”?', 'I’m playing.'], ['Every day: “I play” or “I’m playing”?', 'I play.'], ['Guess with a question: yes or no?', 'Yes.']],
            worksheet: {
                title: 'What are they doing?',
                instructions: 'Mime the cards. Then complete the sentences.',
                sections: [
                    { heading: 'Activity cards', kind: 'cards', items: ['playing the guitar', 'reading a book', 'swimming', 'eating a pizza', 'riding a bike', 'watching TV', 'brushing your teeth', 'dancing'] },
                    { heading: 'Complete', kind: 'list', items: ['Look! Tom ___ (ride) his bike.', 'Tom ___ (ride) his bike every day.', 'We ___ (not watch) TV now.', '___ she ___ (read)? – Yes, she is.'] },
                ],
                answerKey: ['is riding', 'rides', 'aren’t watching', 'Is, reading'],
            },
        },
        {
            id: 'vocabulary', title: 'Who is it? Describing people', focus: 'Vocabulary', languagePoint: 'Describing people: have got and be; clothes',
            format: 'Guess who', interaction: 'Pairs', minutes: 15, lesson: 'Vocabulary',
            aim: 'Students describe people’s appearance and clothes to identify them.',
            prep: ['People picture sheet (12 faces with different clothes).'],
            language: ['She’s got long brown hair and blue eyes.', 'He’s tall. He’s wearing a red T-shirt.', 'Has she got glasses? – No, she hasn’t.'],
            steps: [
                'Teach: be (tall, short, young, old) and have got (long / short / curly hair, blue eyes, glasses).',
                'Teach clothes: T-shirt, jeans, dress, jacket, shoes, hat, skirt, jumper.',
                'A chooses a secret person. B asks yes/no questions to find who it is. Swap.',
            ],
            icqs: [['Hair and eyes: be or have got?', 'Have got.'], ['Tall or short: be or have got?', 'Be.'], ['Say your person’s name?', 'No.']],
            worksheet: {
                title: 'Who is it?',
                instructions: 'Choose a person. Your partner asks questions.',
                sections: [
                    { heading: 'People', kind: 'cards', items: ['Anna: long brown hair, glasses, red dress', 'Ben: short black hair, blue jacket, jeans', 'Chloe: curly fair hair, green jumper, skirt', 'Dan: tall, short fair hair, white T-shirt, hat', 'Ella: short red hair, glasses, yellow T-shirt', 'Finn: curly brown hair, black jacket, jeans'] },
                    { heading: 'Questions', kind: 'box', items: ['Has he / she got …?', 'Is he / she …?', 'Is he / she wearing …?'] },
                ],
            },
        },
        {
            id: 'culture', title: 'In a shop: How much is it?', focus: 'Functional language', languagePoint: 'How much is / are …?; clothes; prices',
            format: 'Shop role-play', interaction: 'Groups of four', minutes: 20, lesson: 'Culture & project',
            aim: 'Students buy clothes in a shop, asking about prices with How much is / are …?',
            prep: ['Clothes price cards; play money.'],
            language: ['Can I help you? – Yes. How much is this jacket? – It’s £25.', 'How much are these jeans? – They’re £30.', 'Here you are. / Thank you.'],
            steps: [
                'Show: How much is + one thing; How much are + plurals (jeans, shoes).',
                'Two students are shop assistants; two are customers with £50 each.',
                'Customers buy a full outfit. Then they describe what they’re wearing to the class: “I’m wearing …”.',
                'Swap roles.',
            ],
            icqs: [['Jeans: how much is or how much are?', 'How much are.'], ['How much money?', '£50.'], ['Describe your outfit at the end: yes or no?', 'Yes.']],
            worksheet: {
                title: 'In a shop',
                instructions: 'Buy an outfit with £50.',
                sections: [
                    { heading: 'Price list', kind: 'table', columns: ['Item', 'Price'], rows: [['jacket', '£25'], ['jeans', '£20'], ['T-shirt', '£8'], ['shoes', '£18'], ['hat', '£6'], ['dress', '£22'], ['red pyjamas', '£12']] },
                    { heading: 'Complete', kind: 'list', items: ['How much ___ this hat?', 'How much ___ these shoes?', 'It ___ £8.', 'They ___ £18.'] },
                    { heading: 'My outfit', kind: 'lines', lines: 2 },
                ],
                answerKey: ['is', 'are', '’s / is', '’re / are'],
            },
        },
    ],
};
