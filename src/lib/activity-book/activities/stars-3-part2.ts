import type { BookActivities } from '../types';

// Academy Stars 3, units 6–10 (A1 Movers, children about 8–9).

export const stars3Part2: BookActivities = {
    6: [
        {
            id: 'grammar', title: 'Sea animal Top Trumps', focus: 'Grammar', languagePoint: 'Comparatives: The starfish is slower than the seahorse.',
            format: 'Card battle game', interaction: 'Pairs', minutes: 20, lesson: 'Grammar',
            aim: 'Children compare two sea animals with short adjectives + -er than.',
            prep: ['Print the sea animal cards with numbers (one set per pair).'],
            language: ['My shark is bigger than your crab.', 'The dolphin is faster than the turtle.', 'The jellyfish is smaller than the whale.'],
            steps: [
                'Show the rules: big → bigger, fast → faster, heavy → heavier.',
                'Deal the cards. Child A chooses a category (size, speed, weight) and says a sentence: “My whale is bigger than your fish!”',
                'They check the numbers. The winner takes both cards.',
                'Play for ten minutes. The child with the most cards wins.',
                'Children write three comparisons from the game.',
            ],
            icqs: [['Fast → faster or more fast?', 'Faster.'], ['Say a sentence, then check, or check, then say?', 'Say, then check.'], ['The winner takes one card or two?', 'Two.']],
            worksheet: {
                title: 'Sea animal battle',
                instructions: 'Play the card game. Then write three sentences.',
                sections: [
                    { heading: 'Cards (cut up)', kind: 'cards', items: ['Whale · size 10 · speed 4 · weight 10', 'Shark · size 7 · speed 8 · weight 7', 'Dolphin · size 5 · speed 9 · weight 5', 'Turtle · size 4 · speed 2 · weight 4', 'Octopus · size 3 · speed 5 · weight 3', 'Crab · size 1 · speed 3 · weight 1', 'Starfish · size 1 · speed 1 · weight 1', 'Seahorse · size 1 · speed 2 · weight 1'] },
                    { heading: 'Write the comparative', kind: 'list', items: ['big → ___', 'fast → ___', 'heavy → ___', 'slow → ___', 'small → ___'] },
                    { heading: 'Three sentences', kind: 'lines', lines: 3 },
                ],
                answerKey: ['bigger', 'faster', 'heavier', 'slower', 'smaller'],
            },
        },
        {
            id: 'language', title: 'Class record breakers', focus: 'Grammar', languagePoint: 'Superlatives of short adjectives: the tallest',
            format: 'Measure and compare', interaction: 'Groups of four', minutes: 15, lesson: 'Language in use',
            aim: 'Children use the -est form to find the record breakers in their group.',
            prep: ['Rulers or tape measures.', 'One record sheet per group.'],
            language: ['Ana is the tallest in our group.', 'Ben has got the longest hair.', 'My dad is the tallest in my family.'],
            steps: [
                'Compare three children at the front: “Ali is taller than Mia. Sam is the tallest!”',
                'Groups measure and compare: height, hand size, longest jump, fastest clap (ten claps).',
                'Groups write their records with the -est form.',
                'Report: “In our group, Ana is the tallest and Ben is the fastest!”',
            ],
            icqs: [['Tall → the tallest or the most tall?', 'The tallest.'], ['Measure carefully or quickly?', 'Carefully.'], ['Write the records or say them first?', 'Write first.']],
            worksheet: {
                title: 'Class record breakers',
                instructions: 'Measure and compare. Write the record breakers.',
                sections: [
                    { heading: 'Records', kind: 'table', columns: ['Record', 'Name', 'Sentence'], rows: [['tall', '', '___ is the tallest.'], ['long jump', '', '___ has got the longest jump.'], ['fast clap', '', '___ is the fastest.'], ['big hand', '', '___ has got the biggest hand.']] },
                ],
            },
        },
        {
            id: 'speaking', title: 'The race under the sea', focus: 'Functional language', languagePoint: 'Act out a story; sea animals and adjectives',
            format: 'Story role-play', interaction: 'Groups of five', minutes: 20, lesson: 'Speaking',
            aim: 'Children act out a short story with comparative and superlative lines.',
            prep: ['Print the mini script (one per group).', 'Paper masks (optional).'],
            language: ['I’m faster than you!', 'You’re the slowest animal in the sea!', 'Slow and steady wins the race!'],
            steps: [
                'Read the script with the class. Children do the animal actions.',
                'Groups choose roles: narrator, turtle, dolphin, octopus, crab.',
                'Groups practise with big voices and actions.',
                'Groups perform. The class claps for the best voices.',
            ],
            icqs: [['How many roles?', 'Five.'], ['Read quietly or with big voices?', 'Big voices.'], ['Act with actions or only read?', 'With actions.']],
            worksheet: {
                title: 'The race under the sea',
                instructions: 'Choose a role. Practise. Act it out.',
                sections: [
                    { heading: 'Script', kind: 'box', items: ['Narrator: The animals have a race to the big rock.', 'Dolphin: I’m faster than all of you!', 'Octopus: I’ve got eight legs. I’m the fastest!', 'Crab: I can’t swim fast. I’m slower than you.', 'Turtle: I’m the slowest animal in the sea, but I can try.', 'Narrator: The dolphin and the octopus play. The turtle swims and swims.', 'Turtle: I’m first! Slow and steady wins the race!'] },
                ],
            },
        },
    ],
    7: [
        {
            id: 'grammar', title: 'Irregular verb snap', focus: 'Grammar', languagePoint: 'Past simple irregular verbs: He had a cake. He didn’t have an umbrella.',
            format: 'Snap card game', interaction: 'Pairs', minutes: 15, lesson: 'Grammar',
            aim: 'Children match irregular verbs to their past forms and use them in sentences.',
            prep: ['Print the verb cards (one set per pair).'],
            language: ['have → had', 'go → went', 'eat → ate', 'see → saw', 'He didn’t have an umbrella.'],
            steps: [
                'Say a verb. Children shout the past: “Go!” – “Went!”',
                'Pairs shuffle the base and past cards together. They turn cards over one at a time.',
                'When a base verb and its past form are next to each other, shout “Snap!” and say a sentence: “I went to the park.”',
                'Children write two positive and two negative sentences.',
            ],
            icqs: [['Shout “Snap!” for the same verb or any verb?', 'The same verb.'], ['After “Snap”, say a sentence: yes or no?', 'Yes.'], ['Negative: “didn’t had” or “didn’t have”?', 'Didn’t have.']],
            worksheet: {
                title: 'Irregular verb snap',
                instructions: 'Play snap. Then write sentences.',
                sections: [
                    { heading: 'Cards (cut up)', kind: 'cards', items: ['have', 'had', 'go', 'went', 'eat', 'ate', 'see', 'saw', 'make', 'made', 'run', 'ran', 'find', 'found', 'come', 'came'] },
                    { heading: 'Write', kind: 'list', items: ['Yesterday I ___ (eat) pizza.', 'The wolf ___ (run) into the forest.', 'She didn’t ___ (go) to school.', 'We ___ (see) a big castle.'] },
                ],
                answerKey: ['ate', 'ran', 'go', 'saw'],
            },
        },
        {
            id: 'language', title: 'Fairy tale hot seat', focus: 'Grammar', languagePoint: 'Past simple Wh- questions: What did you eat?',
            format: 'Hot seat', interaction: 'Whole class, then groups', minutes: 15, lesson: 'Language in use',
            aim: 'Children ask a story character Wh- questions in the past.',
            prep: ['Character name cards from well-known traditional stories (e.g. Little Red Riding Hood, the wolf, Goldilocks).'],
            language: ['Where did you go? – I went to Grandma’s house.', 'What did you eat? – I ate the porridge.', 'Why did you run?'],
            steps: [
                'Sit in the “hot seat” as the wolf. Children ask questions. Answer in role.',
                'Show the question form: Wh- + did + you + verb.',
                'Groups write three questions for another character.',
                'A child from another group sits in the hot seat. The group asks.',
            ],
            icqs: [['After “did”: “eat” or “ate”?', 'Eat.'], ['Write how many questions?', 'Three.'], ['The hot seat answers as the character or as themselves?', 'As the character.']],
            worksheet: {
                title: 'Fairy tale hot seat',
                instructions: 'Write three questions for a story character.',
                sections: [
                    { heading: 'Question words', kind: 'box', items: ['Where did you …?', 'What did you …?', 'Who did you …?', 'Why did you …?', 'When did you …?'] },
                    { heading: 'Our character', kind: 'lines', lines: 1 },
                    { heading: 'Our questions', kind: 'lines', lines: 3 },
                ],
            },
        },
        {
            id: 'speaking', title: 'Story in a bag', focus: 'Functional language', languagePoint: 'Act out a story; adverbs',
            format: 'Group story with props', interaction: 'Groups of four', minutes: 20, lesson: 'Speaking',
            aim: 'Children invent and act out a short story with past verbs and adverbs.',
            prep: ['A bag of 4 random objects per group (a key, a hat, a spoon, a toy animal).'],
            language: ['Once upon a time, a girl found a key.', 'She walked slowly into the forest.', 'Suddenly, a bear came!', 'Happily, they went home.'],
            steps: [
                'Pull one object from a bag and start a story: “Once upon a time, a boy found a hat …”',
                'Teach adverbs: slowly, quickly, quietly, loudly, happily, suddenly.',
                'Groups take four objects and plan a story with them.',
                'Groups act it out. One child narrates.',
            ],
            icqs: [['Use all four objects or one?', 'All four.'], ['Start with “Once upon a time” or “The end”?', 'Once upon a time.'], ['One narrator or everyone narrates?', 'One narrator.']],
            worksheet: {
                title: 'Story in a bag',
                instructions: 'Plan your story. Use the objects and two adverbs.',
                sections: [
                    { heading: 'Adverbs', kind: 'box', items: ['slowly', 'quickly', 'quietly', 'loudly', 'happily', 'suddenly'] },
                    { heading: 'Story plan', kind: 'table', columns: ['Part', 'What happened?'], rows: [['Once upon a time …', ''], ['Then …', ''], ['Suddenly …', ''], ['In the end …', '']] },
                ],
            },
        },
    ],
    8: [
        {
            id: 'grammar', title: 'Museum mystery picture', focus: 'Grammar', languagePoint: 'there was / there were',
            format: 'Before-and-after picture memory', interaction: 'Pairs', minutes: 15, lesson: 'Grammar',
            aim: 'Children say what there was / were in a museum room that has changed.',
            prep: ['Print picture A (museum before) and picture B (museum after) for each pair.'],
            language: ['There was a mammoth in the room.', 'There were two old coins.', 'There wasn’t a helmet.'],
            steps: [
                'Pairs look at picture A for one minute and then turn it over.',
                'They look at picture B and say what is different: “There was a vase on the table. Now there isn’t!”',
                'They write five sentences with there was / there were.',
                'Check with picture A.',
            ],
            icqs: [['Look at picture A for how long?', 'One minute.'], ['Two coins: “there was” or “there were”?', 'There were.'], ['Picture A up or down when you talk?', 'Down.']],
            worksheet: {
                title: 'Museum mystery',
                instructions: 'What changed? Write five sentences with there was / there were.',
                sections: [
                    { heading: 'Picture A (before)', kind: 'box', items: ['a mammoth model', 'two gold coins', 'a stone axe', 'a wooden boat', 'three old plates'] },
                    { heading: 'Picture B (after)', kind: 'box', items: ['a mammoth model', 'one gold coin', 'a wooden boat'] },
                    { heading: 'My sentences', kind: 'lines', lines: 5 },
                ],
                answerKey: ['There were two gold coins. (Now there is one.)', 'There was a stone axe.', 'There were three old plates.'],
            },
        },
        {
            id: 'language', title: 'Were there any parrots? Zoo quiz', focus: 'Grammar', languagePoint: 'Was there …? / Were there any …? + short answers',
            format: 'Listening memory quiz', interaction: 'Teams', minutes: 15, lesson: 'Language in use',
            aim: 'Children ask and answer past questions with there was / were.',
            prep: ['A zoo picture to show for 30 seconds.'],
            language: ['Were there any parrots? – No, there weren’t.', 'Was there a camel? – Yes, there was.'],
            steps: [
                'Show the zoo picture for 30 seconds. Hide it.',
                'Teams take turns asking you a question about the picture. You answer.',
                'Then you ask teams questions. A correct short answer wins a point.',
                'Show the picture again to check.',
            ],
            icqs: [['One camel: “Was there” or “Were there”?', 'Was there.'], ['Answer with a short answer: yes or no?', 'Yes.'], ['Look at the picture all the time?', 'No.']],
            worksheet: {
                title: 'Zoo quiz',
                instructions: 'Write the short answers.',
                sections: [
                    { heading: 'In the picture', kind: 'box', items: ['a camel', 'two kangaroos', 'some penguins', 'a bear'] },
                    { heading: 'Answer', kind: 'list', items: ['Was there a camel?', 'Were there any parrots?', 'Were there any penguins?', 'Was there a lion?'] },
                ],
                answerKey: ['Yes, there was.', 'No, there weren’t.', 'Yes, there were.', 'No, there wasn’t.'],
            },
        },
        {
            id: 'vocabulary', title: 'Class museum of materials', focus: 'Vocabulary', languagePoint: 'Materials; describe a picture',
            format: 'Gallery walk', interaction: 'Pairs', minutes: 20, lesson: 'Speaking',
            aim: 'Children describe objects by their material and describe a museum picture.',
            prep: ['Put real objects on desks: a wooden spoon, a metal key, a glass jar, a paper bag, a plastic bottle, a wool scarf, a stone.'],
            language: ['It’s made of wood.', 'It’s a metal key.', 'In this picture, there’s an old plate. It’s made of glass.'],
            steps: [
                'Teach materials: wood, metal, glass, paper, plastic, wool, stone, gold.',
                'Pairs walk around the “museum” and write the material of each object.',
                'Pairs choose one object and write a museum label for it.',
                'Pairs describe their object to another pair without saying its name. The other pair guesses.',
            ],
            icqs: [['Touch the objects carefully or quickly?', 'Carefully.'], ['Write the material or the colour?', 'The material.'], ['Say the name of your object?', 'No.']],
            worksheet: {
                title: 'Museum of materials',
                instructions: 'Walk around the museum. Write the material of each object.',
                sections: [
                    { heading: 'Materials', kind: 'box', items: ['wood', 'metal', 'glass', 'paper', 'plastic', 'wool', 'stone', 'gold'] },
                    { heading: 'Objects', kind: 'table', columns: ['Object', 'It’s made of …'], rows: [['spoon', ''], ['key', ''], ['jar', ''], ['bag', ''], ['bottle', ''], ['scarf', '']] },
                    { heading: 'Our museum label', kind: 'lines', lines: 3 },
                ],
            },
        },
    ],
    9: [
        {
            id: 'grammar', title: 'Sports rules challenge', focus: 'Grammar', languagePoint: 'have to / don’t have to',
            format: 'Guess the sport', interaction: 'Teams', minutes: 15, lesson: 'Grammar',
            aim: 'Children describe sports rules with have to / has to / don’t have to.',
            prep: ['Sport cards (football, tennis, swimming, basketball, cycling, gymnastics).'],
            language: ['You have to wear a helmet.', 'You don’t have to run.', 'Tom has to wear a school uniform.'],
            steps: [
                'Describe a sport: “You have to use a racket. You don’t have to run a lot.” Children guess: tennis.',
                'Teams take a sport card and write three rules with have to / don’t have to.',
                'Teams read their rules. Others guess the sport.',
                'Finish: children say one school rule with has to: “Ali has to wear a uniform.”',
            ],
            icqs: [['“He”: have to or has to?', 'Has to.'], ['Say the sport name?', 'No.'], ['How many rules?', 'Three.']],
            worksheet: {
                title: 'Sports rules',
                instructions: 'Write three rules for your sport. Don’t write the sport name.',
                sections: [
                    { heading: 'Sport cards (cut up)', kind: 'cards', items: ['football', 'tennis', 'swimming', 'basketball', 'cycling', 'gymnastics'] },
                    { heading: 'Equipment and clothes', kind: 'box', items: ['helmet', 'racket', 'goggles', 'swimsuit', 'trainers', 'ball', 'net', 'shorts'] },
                    { heading: 'Our rules', kind: 'lines', lines: 3 },
                ],
            },
        },
        {
            id: 'language', title: 'Why? Because! Healthy chain', focus: 'Grammar', languagePoint: 'Why …? Because …',
            format: 'Question chain', interaction: 'Groups of four', minutes: 15, lesson: 'Language in use',
            aim: 'Children ask Why and give reasons with Because about healthy eating and sport.',
            prep: ['Question cards.'],
            language: ['Why do footballers have to eat pasta? – Because they need energy.', 'Why do you drink water? – Because I’m thirsty.'],
            steps: [
                'Ask the class: “Why do we have to drink water?” Collect Because answers.',
                'Groups take turns: a child reads a question card. The next child answers with Because, then asks a new Why? question.',
                'The group writes the best three answers.',
                'Groups share their funniest answer.',
            ],
            icqs: [['Answer with “Because” or “Yes”?', 'Because.'], ['After you answer, ask a new question: yes or no?', 'Yes.'], ['Write how many answers?', 'Three.']],
            worksheet: {
                title: 'Why? Because!',
                instructions: 'Read the question. Answer with Because …',
                sections: [
                    { heading: 'Question cards (cut up)', kind: 'cards', items: ['Why do footballers have to eat pasta?', 'Why do swimmers have to wear goggles?', 'Why do we have to eat fruit?', 'Why do cyclists have to wear helmets?', 'Why do you have to sleep a lot?', 'Why do runners have to drink water?'] },
                    { heading: 'Our best answers', kind: 'lines', lines: 3 },
                ],
            },
        },
        {
            id: 'speaking', title: 'At the sports shop role-play', focus: 'Functional language', languagePoint: 'Act out a roleplay; sports clothes and equipment',
            format: 'Shop role-play', interaction: 'Pairs', minutes: 15, lesson: 'Speaking',
            aim: 'Children buy sports equipment and explain why they need it.',
            prep: ['Price cards for equipment.', 'Paper money.'],
            language: ['Can I help you? – Yes, please. I need a helmet.', 'Why do you need it? – Because I ride my bike to school.', 'How much is it? – It’s ten pounds.'],
            steps: [
                'Model the dialogue with a strong child.',
                'Pairs: shop assistant and customer. The customer has a role card with a sport.',
                'The customer buys two things for the sport and explains why.',
                'Swap with new role cards.',
            ],
            icqs: [['Buy how many things?', 'Two.'], ['Explain why: yes or no?', 'Yes.'], ['Swap roles: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Sports shop',
                instructions: 'Customer: buy two things for your sport and say why.',
                sections: [
                    { heading: 'Role cards (cut up)', kind: 'cards', items: ['You play tennis.', 'You go swimming.', 'You ride a bike.', 'You play football.', 'You go running.', 'You do gymnastics.'] },
                    { heading: 'Shop prices', kind: 'table', columns: ['Thing', 'Price'], rows: [['helmet', '£15'], ['racket', '£20'], ['goggles', '£5'], ['trainers', '£25'], ['football', '£10'], ['water bottle', '£3']] },
                ],
            },
        },
    ],
    10: [
        {
            id: 'grammar', title: 'Celebration plans charades', focus: 'Grammar', languagePoint: 'Future plans with going to',
            format: 'Charades', interaction: 'Teams', minutes: 15, lesson: 'Grammar',
            aim: 'Children describe celebration plans with going to.',
            prep: ['Plan cards.'],
            language: ['He’s going to climb a mountain.', 'They’re going to have a party.', 'I’m going to make a cake.'],
            steps: [
                'Mime getting ready to make a cake. Say: “I’m going to make a cake!”',
                'Show the form: am / is / are + going to + verb.',
                'Teams: a child mimes a plan card. The team guesses with going to.',
                'Each child writes two real plans for their birthday.',
            ],
            icqs: [['Future or past?', 'Future.'], ['“She”: is going to or are going to?', 'Is going to.'], ['Mime or say?', 'Mime.']],
            worksheet: {
                title: 'Celebration plans',
                instructions: 'Mime the plan. Then write two plans for your birthday.',
                sections: [
                    { heading: 'Plan cards (cut up)', kind: 'cards', items: ['make a cake', 'have a party', 'open presents', 'dance', 'sing a song', 'climb a mountain', 'visit my cousins', 'watch fireworks'] },
                    { heading: 'On my birthday, I’m going to …', kind: 'lines', lines: 2 },
                ],
            },
        },
        {
            id: 'language', title: 'Are you going to …? Holiday calendar', focus: 'Grammar', languagePoint: 'Questions with going to; months and dates',
            format: 'Calendar mingle', interaction: 'Whole class mingle', minutes: 15, lesson: 'Language in use',
            aim: 'Children ask Are you going to …? and When …? with months and dates.',
            prep: ['One calendar sheet per child.'],
            language: ['When is your birthday? – It’s on the fifth of May.', 'Are you going to visit Spain? – Yes, I am.', 'What are you going to do in July?'],
            steps: [
                'Revise months and ordinal numbers with a line-up by birthday.',
                'Children mingle and ask: “When is your birthday? What are you going to do?”',
                'They write names and dates on the calendar.',
                'Feedback: “In May, there are three birthdays!”',
            ],
            icqs: [['Line up by name or by birthday?', 'By birthday.'], ['Ask about birthdays and plans or only birthdays?', 'Both.'], ['Write the date or the day?', 'The date.']],
            worksheet: {
                title: 'Birthday calendar',
                instructions: 'Ask your friends. Write the name and date in the right month.',
                sections: [
                    { heading: 'Calendar', kind: 'table', columns: ['Month', 'Name and date', 'Plan'], rows: [['January', '', ''], ['February', '', ''], ['March', '', ''], ['April', '', ''], ['May', '', ''], ['June', '', ''], ['July', '', ''], ['August', '', ''], ['September', '', ''], ['October', '', ''], ['November', '', ''], ['December', '', '']] },
                ],
            },
        },
        {
            id: 'speaking', title: 'Celebrations round table', focus: 'Functional language', languagePoint: 'Discuss a topic; celebrations and languages',
            format: 'Talking chips discussion', interaction: 'Groups of four', minutes: 15, lesson: 'Speaking',
            aim: 'Children take turns to share ideas about celebrations and agree or disagree.',
            prep: ['Three paper “talking chips” per child.', 'Discussion cards.'],
            language: ['I think New Year is the best celebration.', 'I agree. / I don’t agree because …', 'What do you think?'],
            steps: [
                'Each child gets three talking chips. To speak, a child puts a chip in the middle.',
                'Groups read a discussion card and talk. When a child has no chips, they listen.',
                'Change cards every three minutes.',
                'Each group tells the class their favourite idea.',
            ],
            icqs: [['To speak, put a chip in or take a chip out?', 'Put a chip in.'], ['No chips: talk or listen?', 'Listen.'], ['Change cards after how many minutes?', 'Three.']],
            worksheet: {
                title: 'Celebrations round table',
                instructions: 'Use a chip to speak. Talk about the cards.',
                sections: [
                    { heading: 'Discussion cards (cut up)', kind: 'cards', items: ['What’s the best celebration of the year? Why?', 'What do people eat at celebrations in your country?', 'What languages do you speak at home or school?', 'What are you going to do at the next holiday?'] },
                    { heading: 'Phrases', kind: 'box', items: ['I think …', 'I agree.', 'I don’t agree because …', 'What do you think?'] },
                ],
            },
        },
    ],
};
