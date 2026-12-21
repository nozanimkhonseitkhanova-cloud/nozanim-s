import type { BookActivities } from '../types';

// Project 2 (Teens 2), Units 4–6. Teenagers about 11–13, A1–A2.
// Language in student-facing text stays within what each unit teaches.

export const project2Part2: BookActivities = {
    4: [
        {
            id: 'grammar', title: 'Stone soup shopping game', focus: 'Grammar', languagePoint: 'Countable and uncountable nouns; some and any; How much / How many?',
            format: 'Shopping list race', interaction: 'Pairs', minutes: 20, lesson: 'Grammar',
            aim: 'Students sort countable and uncountable food and ask about quantities with some / any and How much / How many.',
            prep: ['Shopping lists A and B; kitchen cupboard pictures A and B.'],
            language: ['Have we got any carrots? – Yes, we’ve got some. / No, we haven’t got any.', 'How many onions have we got? – Three.', 'How much milk have we got? – A little.'],
            steps: [
                'Sort food cards: countable (an egg, carrots, onions) and uncountable (milk, rice, water, cheese).',
                'Show: How many + countable plurals; How much + uncountable; some in affirmative, any in negatives and questions.',
                'Pairs are making “stone soup”. Each has a cupboard picture and a shopping list. They ask and answer to find what they must buy.',
                'Pairs read their final list to the class.',
            ],
            icqs: [['“Milk”: how much or how many?', 'How much.'], ['“Carrots”: how much or how many?', 'How many.'], ['Negative sentence: some or any?', 'Any.']],
            worksheet: {
                title: 'Stone soup shopping',
                instructions: 'Ask your partner. What must you buy?',
                sections: [
                    { heading: 'Countable or uncountable?', kind: 'cards', items: ['egg', 'milk', 'carrot', 'rice', 'onion', 'water', 'potato', 'cheese', 'tomato', 'bread'] },
                    { heading: 'Soup ingredients', kind: 'box', items: ['4 carrots', '2 onions', '6 potatoes', 'some water', 'some salt', 'a little cheese'] },
                    { heading: 'Complete', kind: 'list', items: ['How ___ potatoes have we got?', 'How ___ water have we got?', 'We haven’t got ___ onions.', 'We’ve got ___ carrots.'] },
                    { heading: 'We must buy …', kind: 'lines', lines: 3 },
                ],
                answerKey: ['Countable: egg, carrot, onion, potato, tomato. Uncountable: milk, rice, water, cheese, bread.', 'many', 'much', 'any', 'some'],
            },
        },
        {
            id: 'vocabulary', title: 'At the café', focus: 'Functional language', languagePoint: 'Food and drink; a / an; asking for things in a café',
            format: 'Café role-play', interaction: 'Groups of three', minutes: 15, lesson: 'Vocabulary',
            aim: 'Students order food and drink politely with a / an and some.',
            prep: ['Café menus; order pads.'],
            language: ['Can I have a cheese sandwich, please?', 'Can I have some orange juice, please?', 'Anything else? – No, thank you.', 'That’s £4.50, please.'],
            steps: [
                'Teach food and drink words on the menu.',
                'One student is the waiter; two are customers. The waiter writes the orders and adds the prices.',
                'Customers pay. Swap roles twice.',
            ],
            icqs: [['“Apple”: a or an?', 'An.'], ['“Orange juice”: a or some?', 'Some.'], ['Who writes the orders?', 'The waiter.']],
            worksheet: {
                title: 'The café',
                instructions: 'Order from the menu. Waiter: write the orders and the total.',
                sections: [
                    { heading: 'Menu', kind: 'table', columns: ['Food and drink', 'Price'], rows: [['cheese sandwich', '£2.50'], ['chicken salad', '£4.00'], ['an apple', '£0.50'], ['chips', '£1.50'], ['orange juice', '£1.20'], ['water', '£0.80'], ['ice cream', '£1.80']] },
                    { heading: 'Order pad', kind: 'table', columns: ['Item', 'Price'], rows: [['', ''], ['', ''], ['', ''], ['Total', '']] },
                    { heading: 'Phrases', kind: 'box', items: ['Can I have …, please?', 'Anything else?', 'That’s …, please.', 'Here you are.'] },
                ],
            },
        },
        {
            id: 'culture', title: 'Project: Our class recipe book', focus: 'Grammar', languagePoint: 'Articles: a / an, some, the; a little, a few',
            format: 'Recipe writing and presentation', interaction: 'Pairs', minutes: 25, lesson: 'Culture & project',
            aim: 'Students write a simple recipe using articles, a little and a few, and present a dish from their country.',
            prep: ['A model recipe; A4 paper.'],
            language: ['You need a few tomatoes and a little salt.', 'Cut an onion. Put the onion in a pan.', 'Add some rice.'],
            steps: [
                'Read Jake’s recipe. Show: a / an (first time), the (second time), a few (countable), a little (uncountable).',
                'Pairs choose a dish from their country and write ingredients and five steps.',
                'Pairs present. The class votes: “I want to eat this!”',
            ],
            icqs: [['“Salt”: a few or a little?', 'A little.'], ['Second time we say “onion”: an or the?', 'The.'], ['How many steps?', 'Five.']],
            worksheet: {
                title: 'Our recipe',
                instructions: 'Complete Jake’s recipe. Then write your own.',
                sections: [
                    { heading: 'Jake’s recipe', kind: 'list', items: ['Cut ___ onion and ___ few tomatoes.', 'Put ___ onion in a pan with ___ little oil.', 'Add ___ rice and some water.', 'Cook for twenty minutes. Add ___ little cheese.'] },
                    { heading: 'Our dish', kind: 'table', columns: ['Ingredients', 'Steps'], rows: [['', '1'], ['', '2'], ['', '3'], ['', '4'], ['', '5']] },
                ],
                answerKey: ['an, a', 'the, a', 'some', 'a'],
            },
        },
    ],
    5: [
        {
            id: 'grammar', title: 'Country top trumps', focus: 'Grammar', languagePoint: 'Comparative and superlative adjectives',
            format: 'Card battle', interaction: 'Pairs', minutes: 20, lesson: 'Grammar',
            aim: 'Students compare countries and cities with comparative and superlative adjectives.',
            prep: ['Country cards with facts (size, population, hottest month, highest mountain).'],
            language: ['Canada is bigger than the UK.', 'Mount Everest is higher than Mont Blanc.', 'Russia is the biggest country in the world.'],
            steps: [
                'Show: -er / more + than; the -est / the most. Irregular: good – better – the best; bad – worse – the worst.',
                'Pairs deal the cards. A chooses a category and makes a comparative sentence. The winner takes both cards.',
                'At the end, students make three superlative sentences about all the cards.',
            ],
            icqs: [['“Big” → comparative?', 'Bigger.'], ['“Good” → superlative?', 'The best.'], ['Winner takes how many cards?', 'Both / two.']],
            worksheet: {
                title: 'Country top trumps',
                instructions: 'Play the game. Then complete the sentences.',
                sections: [
                    { heading: 'Cards', kind: 'cards', items: ['Russia · 17,000,000 km² · highest mountain 5,642 m · July 24°C', 'Canada · 10,000,000 km² · 5,959 m · July 22°C', 'Egypt · 1,000,000 km² · 2,629 m · July 35°C', 'the UK · 243,000 km² · 1,345 m · July 19°C', 'Nepal · 147,000 km² · 8,849 m · July 25°C', 'Brazil · 8,500,000 km² · 2,995 m · July 28°C'] },
                    { heading: 'Complete', kind: 'list', items: ['Canada is ___ (big) than the UK.', 'Egypt is ___ (hot) than Russia in July.', 'Nepal has got ___ (high) mountain.', 'Russia is ___ (big) country of the six.'] },
                ],
                answerKey: ['bigger', 'hotter', 'the highest', 'the biggest'],
            },
        },
        {
            id: 'vocabulary', title: 'How …? World quiz', focus: 'Grammar', languagePoint: 'How questions; places; the weather',
            format: 'Team quiz', interaction: 'Teams', minutes: 15, lesson: 'Vocabulary',
            aim: 'Students ask and answer How questions about places and the weather.',
            prep: ['Quiz cards; mini whiteboards.'],
            language: ['How high is Mount Everest? – It’s 8,849 metres high.', 'How long is the River Nile? – It’s about 6,650 kilometres long.', 'How hot is it in Cairo in July?', 'sunny, cloudy, windy, rainy, foggy, snowy'],
            steps: [
                'Teach place words (mountain, river, lake, desert, island, city) and weather words.',
                'Show How + adjective: How high / long / big / old / hot …?',
                'Teams write three quiz questions with How. Teams ask each other. A point for each correct answer.',
            ],
            icqs: [['Mountain: how long or how high?', 'How high.'], ['River: how long or how high?', 'How long.'], ['How many questions per team?', 'Three.']],
            worksheet: {
                title: 'World quiz',
                instructions: 'Complete the questions with How + adjective. Then write three questions for another team.',
                sections: [
                    { heading: 'Complete', kind: 'list', items: ['How ___ is Mount Everest? – 8,849 metres.', 'How ___ is the River Nile? – About 6,650 km.', 'How ___ is the Sahara Desert? – About 9,000,000 km².', 'How ___ is it in Cairo in July? – About 35°C.'] },
                    { heading: 'Our questions', kind: 'lines', lines: 3 },
                ],
                answerKey: ['high', 'long', 'big', 'hot'],
            },
        },
        {
            id: 'culture', title: 'Project: My country', focus: 'Grammar', languagePoint: 'as … as; comparatives; the weather in Britain and my country',
            format: 'Fact poster and comparison talk', interaction: 'Groups', minutes: 25, lesson: 'Culture & project',
            aim: 'Students compare their country with Britain using comparatives and as … as.',
            prep: ['Facts about British weather; A3 paper.'],
            language: ['Our summers are hotter than British summers.', 'London isn’t as big as our capital.', 'Our winters are as cold as winters in Scotland.'],
            steps: [
                'Show: as + adjective + as (the same); not as … as (different).',
                'Groups make a poster about their country: places, weather, food, people.',
                'Each group gives four comparisons with Britain, two with as … as.',
            ],
            icqs: [['Same: as big as or bigger than?', 'As big as.'], ['How many comparisons?', 'Four.'], ['How many with as … as?', 'Two.']],
            worksheet: {
                title: 'My country',
                instructions: 'Compare your country with Britain.',
                sections: [
                    { heading: 'Britain', kind: 'box', items: ['Summer: about 20°C, often rainy', 'Winter: about 5°C, cloudy', 'Highest mountain: Ben Nevis, 1,345 m', 'Capital: London, about 9 million people'] },
                    { heading: 'Complete', kind: 'list', items: ['Our summers are ___ (hot) British summers.', 'Our highest mountain is ___ (high) Ben Nevis.', 'Our capital isn’t ___ big ___ London.'] },
                    { heading: 'Our comparisons', kind: 'lines', lines: 4 },
                ],
            },
        },
    ],
    6: [
        {
            id: 'grammar', title: 'What are you going to do? Weekend diary', focus: 'Grammar', languagePoint: 'going to; types of TV programmes',
            format: 'Find someone who', interaction: 'Whole class mingle', minutes: 15, lesson: 'Grammar',
            aim: 'Students ask and answer about plans with going to.',
            prep: ['Weekend diary sheets.'],
            language: ['What are you going to do on Saturday? – I’m going to watch a quiz show.', 'Are you going to visit your grandparents? – Yes, I am.', 'Ali isn’t going to play football.'],
            steps: [
                'Teach TV programmes: the news, a quiz show, a cartoon, a soap opera, a documentary, a sports programme.',
                'Students write three plans in their diary.',
                'They mingle and find a person with the same plan for each one.',
                'Report: “Leila and I are going to watch a cartoon on Sunday.”',
            ],
            icqs: [['Plan for the future: going to or present simple?', 'Going to.'], ['Write how many plans?', 'Three.'], ['Find the same or a different plan?', 'The same.']],
            worksheet: {
                title: 'Weekend diary',
                instructions: 'Write your plans. Find someone with the same plan.',
                sections: [
                    { heading: 'My diary', kind: 'table', columns: ['When?', 'I’m going to …', 'Same plan: name'], rows: [['Saturday morning', '', ''], ['Saturday evening', '', ''], ['Sunday', '', '']] },
                    { heading: 'Complete', kind: 'list', items: ['I ___ going to watch the news.', 'She ___ going to visit her aunt.', '___ they going to play tennis?', 'We ___ going to do homework! (negative)'] },
                ],
                answerKey: ['am / ’m', 'is / ’s', 'Are', 'aren’t'],
            },
        },
        {
            id: 'vocabulary', title: 'Act it quickly! Adverb charades', focus: 'Grammar', languagePoint: 'Adjectives and adverbs; types of films',
            format: 'In the manner of the word', interaction: 'Teams', minutes: 15, lesson: 'Vocabulary',
            aim: 'Students form adverbs from adjectives and act out film scenes in different ways.',
            prep: ['Action cards and adverb cards.'],
            language: ['He’s a quick runner. He runs quickly.', 'She’s a good singer. She sings well.', 'Are you walking angrily? – Yes!', 'comedy, horror film, action film, cartoon, science fiction film'],
            steps: [
                'Show: quick → quickly, happy → happily, angry → angrily, careful → carefully; good → well, fast → fast.',
                'A student takes an action card and an adverb card and acts in a film scene.',
                'Their team guesses: “You’re eating noisily!” Two points for the action and the adverb.',
            ],
            icqs: [['“Good” → adverb?', 'Well.'], ['“Quick” → adverb?', 'Quickly.'], ['How many points for both?', 'Two.']],
            worksheet: {
                title: 'Adverb charades',
                instructions: 'Make the adverbs. Then play.',
                sections: [
                    { heading: 'Actions', kind: 'cards', items: ['eat a sandwich', 'walk in a horror film', 'open a present', 'dance', 'read a letter', 'drive a car in an action film'] },
                    { heading: 'Adverbs', kind: 'cards', items: ['quickly', 'slowly', 'happily', 'angrily', 'carefully', 'noisily', 'quietly', 'sadly'] },
                    { heading: 'Make adverbs', kind: 'list', items: ['slow → ___', 'happy → ___', 'careful → ___', 'good → ___', 'fast → ___'] },
                ],
                answerKey: ['slowly', 'happily', 'carefully', 'well', 'fast'],
            },
        },
        {
            id: 'culture', title: 'Let’s go to the cinema! Arranging a meeting', focus: 'Functional language', languagePoint: 'have to; making suggestions',
            format: 'Diary negotiation', interaction: 'Groups of three', minutes: 20, lesson: 'Culture & project',
            aim: 'Students make suggestions and explain what they have to do, to find a time to see a film together.',
            prep: ['Diary cards (each student has different jobs); a cinema programme.'],
            language: ['Let’s go to the cinema on Friday.', 'Why don’t we see the comedy?', 'I can’t. I have to visit my grandmother.', 'How about Saturday afternoon? – Good idea!'],
            steps: [
                'Show have to (it’s necessary) and suggestion phrases.',
                'Each student has a diary with things they have to do. The group looks at the cinema programme.',
                'They suggest films and times until they find one that everyone can see.',
                'Groups tell the class: “We’re going to see … on … at …”.',
            ],
            icqs: [['“I have to” means it is necessary or it is fun?', 'Necessary.'], ['Show your diary?', 'No.'], ['Finish with going to: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Arranging a meeting',
                instructions: 'Find a film and a time for everyone.',
                sections: [
                    { heading: 'Cinema programme', kind: 'table', columns: ['Film', 'Type', 'Times'], rows: [['Space Cats', 'cartoon', 'Fri 5.00 · Sat 2.00'], ['The Dark House', 'horror film', 'Fri 8.00 · Sun 7.00'], ['Mr Fun', 'comedy', 'Sat 4.00 · Sun 3.00'], ['Fast Wheels', 'action film', 'Sat 6.00 · Sun 5.00']] },
                    { heading: 'Diary cards', kind: 'cards', items: ['Fri 4–9: have to do homework · Sat 1–5: have to visit Gran', 'Sat 2–5: have to play in a football match · Sun morning: have to help Dad', 'Fri 4–9: have to go to the dentist · Sun 2–6: have to help at my cousin’s party'] },
                    { heading: 'Phrases', kind: 'box', items: ['Let’s …', 'Why don’t we …?', 'How about …?', 'I can’t. I have to …', 'Good idea!'] },
                ],
                answerKey: ['Two times work for everyone: Fast Wheels on Saturday at 6.00, or The Dark House on Sunday at 7.00.'],
            },
        },
    ],
};
