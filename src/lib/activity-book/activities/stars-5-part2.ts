import type { BookActivities } from '../types';

// Academy Stars 5, units 6–10 (A2 Flyers, children about 10–11).

export const stars5Part2: BookActivities = {
    6: [
        {
            id: 'grammar', title: 'How is it made? Process race', focus: 'Grammar', languagePoint: 'Passive voice (present simple)',
            format: 'Process ordering race', interaction: 'Teams', minutes: 20, lesson: 'Grammar',
            aim: 'Children describe how products are made with is / are + past participle.',
            prep: ['Process step strips for chocolate and paper (one set per team).'],
            language: ['Cocoa beans are picked by hand.', 'The beans are dried in the sun.', 'The dress is made from plastic bags.'],
            steps: [
                'Show a chocolate bar. Say: “Cocoa beans are grown in hot countries. They’re picked by hand.”',
                'Show: is / are + past participle. We don’t know or care who does it.',
                'Teams put the process strips in order. Then they change the verbs into the passive.',
                'Teams read their process like a factory tour guide.',
            ],
            icqs: [['Passive: is / are + past participle or -ing?', 'Past participle.'], ['Order the strips first or change the verbs first?', 'Order first.'], ['Read like a tour guide: yes or no?', 'Yes.']],
            worksheet: {
                title: 'How is chocolate made?',
                instructions: 'Put the steps in order. Write each step in the passive.',
                sections: [
                    { heading: 'Steps (cut up)', kind: 'cards', items: ['They pick the cocoa beans.', 'They dry the beans in the sun.', 'They send the beans to a factory.', 'They roast the beans.', 'They mix the beans with milk and sugar.', 'They sell the chocolate in shops.'] },
                    { heading: 'Passive steps', kind: 'lines', lines: 6 },
                ],
                answerKey: ['The cocoa beans are picked.', 'The beans are dried in the sun.', 'The beans are sent to a factory.', 'The beans are roasted.', 'The beans are mixed with milk and sugar.', 'The chocolate is sold in shops.'],
            },
        },
        {
            id: 'language', title: 'Mystery object: made of / used for', focus: 'Grammar', languagePoint: 'made of and used for',
            format: '20 questions', interaction: 'Groups', minutes: 15, lesson: 'Language in use',
            aim: 'Children ask Is it made of …? and What’s it used for? to guess objects.',
            prep: ['Object cards.'],
            language: ['Is it made of metal? – Yes, it is.', 'What’s it used for? – It’s used for cutting vegetables.'],
            steps: [
                'Think of an object. Children ask: “Is it made of wood?” “Is it used for writing?”',
                'Groups: one child takes a card. Others ask up to ten questions.',
                'The guesser takes the next card.',
            ],
            icqs: [['Ask about material and use: yes or no?', 'Yes.'], ['How many questions?', 'Up to ten.'], ['“Used for” + -ing or + to?', '+ -ing.']],
            worksheet: {
                title: 'Mystery objects',
                instructions: 'Take a card. Answer your group’s questions.',
                sections: [
                    { heading: 'Object cards', kind: 'cards', items: ['a knife (metal) – cutting', 'a bottle (glass) – keeping water', 'a scarf (wool) – keeping warm', 'a box (cardboard) – carrying things', 'a ruler (plastic) – measuring', 'a spoon (wood) – stirring soup'] },
                ],
            },
        },
        {
            id: 'speaking', title: 'Radio advert studio', focus: 'Functional language', languagePoint: 'Make and perform a radio advert; products and processes',
            format: 'Advert writing and performance', interaction: 'Groups of three', minutes: 25, lesson: 'Speaking',
            aim: 'Children write and perform a 30-second radio advert using the passive and -tion / -sion words.',
            prep: ['Product cards.', 'Optional: phones to record.'],
            language: ['Our trainers are made from recycled plastic.', 'They’re designed for running.', 'It’s the best invention of the year!', 'Don’t miss this amazing offer!'],
            steps: [
                'Play or read a short advert. Ask: “What words make you want to buy it?”',
                'Groups choose a product and write a 30-second advert with two passive sentences.',
                'They add sound effects.',
                'Groups perform (or record). The class votes for the best advert.',
            ],
            icqs: [['How long is the advert?', '30 seconds.'], ['How many passive sentences?', 'Two.'], ['Vote for your advert?', 'No.']],
            worksheet: {
                title: 'Radio advert',
                instructions: 'Write your advert. Use two passive sentences.',
                sections: [
                    { heading: 'Product cards', kind: 'cards', items: ['recycled trainers', 'a solar backpack', 'a robot pencil case', 'a water bottle that cleans water', 'a bike made of bamboo'] },
                    { heading: 'Useful language', kind: 'box', items: ['It’s made from …', 'It’s designed for …', 'It’s the best … of the year!', 'Don’t miss …!', 'invention, collection, decision, information'] },
                    { heading: 'Our advert', kind: 'lines', lines: 6 },
                ],
            },
        },
    ],
    7: [
        {
            id: 'grammar', title: 'Prediction or plan? Pop star future', focus: 'Grammar', languagePoint: 'will and going to',
            format: 'Sentence sort and story', interaction: 'Pairs', minutes: 15, lesson: 'Grammar',
            aim: 'Children choose will for predictions and going to for plans and evidence.',
            prep: ['Sentence cards.'],
            language: ['One day he will be famous.', 'He’s going to play tomorrow.', 'Look! She’s going to fall.'],
            steps: [
                'Show three uses: will (I think …), going to (a plan), going to (I can see it now).',
                'Pairs sort the cards into three groups.',
                'Pairs write a short future story about a young musician with both forms.',
                'Read stories to another pair.',
            ],
            icqs: [['A plan: will or going to?', 'Going to.'], ['“I think …” prediction: will or going to?', 'Will.'], ['How many groups to sort?', 'Three.']],
            worksheet: {
                title: 'will or going to?',
                instructions: 'Sort the cards. Then complete the sentences.',
                sections: [
                    { heading: 'Cards', kind: 'cards', items: ['I think she’ll win the competition.', 'We’re going to start a band next month.', 'Look at that cloud! It’s going to rain.', 'One day he’ll be famous.', 'I’m going to practise the guitar tonight.', 'Watch out! You’re going to drop the drum!'] },
                    { heading: 'Complete', kind: 'list', items: ['I think robots ___ (write) songs in the future.', 'We ___ (see) a concert on Saturday. We’ve got tickets.', 'Look! The singer ___ (fall)!'] },
                ],
                answerKey: ['will write', 'are going to see', 'is going to fall'],
            },
        },
        {
            id: 'language', title: 'Festival timetable', focus: 'Grammar', languagePoint: 'Present simple for future events',
            format: 'Timetable information gap', interaction: 'Pairs', minutes: 15, lesson: 'Language in use',
            aim: 'Children ask and answer about scheduled events with the present simple.',
            prep: ['Two half timetables (A and B) for a music festival.'],
            language: ['What time does the concert start? – It starts at seven o’clock.', 'When does the bus leave? – It leaves at 6:15.'],
            steps: [
                'Show a timetable. Explain: timetables use present simple for the future.',
                'Pairs ask and complete their timetables.',
                'Pairs plan their festival day and tell the class.',
            ],
            icqs: [['Timetables: present simple or going to?', 'Present simple.'], ['Show your timetable?', 'No.'], ['Plan your day at the end: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Festival timetable',
                instructions: 'Ask your partner. Complete the timetable.',
                sections: [
                    { heading: 'Student A', kind: 'table', columns: ['Event', 'Time'], rows: [['Drum workshop starts', '10:00'], ['Rock concert starts', ''], ['Food market opens', '12:30'], ['Last bus leaves', '']] },
                    { heading: 'Student B', kind: 'table', columns: ['Event', 'Time'], rows: [['Drum workshop starts', ''], ['Rock concert starts', '19:00'], ['Food market opens', ''], ['Last bus leaves', '22:15']] },
                ],
            },
        },
        {
            id: 'speaking', title: 'My song talk', focus: 'Functional language', languagePoint: 'Give a talk about a song; im- / dis- prefixes',
            format: 'Mini talks in groups', interaction: 'Groups of four', minutes: 20, lesson: 'Speaking',
            aim: 'Children give a one-minute talk about a favourite song using opinion adjectives.',
            prep: ['One planning sheet per child.'],
            language: ['My favourite song is … by …', 'I like it because the rhythm is …', 'Some people dislike it, but I think it’s …', 'It’s impossible not to dance!'],
            steps: [
                'Teach prefixes: like → dislike, possible → impossible, polite → impolite, agree → disagree.',
                'Children plan a one-minute talk.',
                'In groups, each child talks. Listeners note one adjective they heard.',
                'Each group recommends one song to the class.',
            ],
            icqs: [['How long is the talk?', 'One minute.'], ['Listeners note what?', 'One adjective.'], ['“Possible” → impossible or dispossible?', 'Impossible.']],
            worksheet: {
                title: 'My song talk',
                instructions: 'Plan your talk.',
                sections: [
                    { heading: 'Plan', kind: 'table', columns: ['Question', 'Notes'], rows: [['What’s the song? Who sings it?', ''], ['When do you listen to it?', ''], ['Why do you like it?', ''], ['Does anyone dislike it?', '']] },
                    { heading: 'Prefixes', kind: 'box', items: ['dislike', 'disagree', 'impossible', 'impolite', 'impatient'] },
                ],
            },
        },
    ],
    8: [
        {
            id: 'grammar', title: 'Story consequences chain', focus: 'Grammar', languagePoint: 'First conditional',
            format: 'Consequence chain', interaction: 'Groups of four', minutes: 15, lesson: 'Grammar',
            aim: 'Children build a chain of consequences with If + present, will.',
            prep: ['Starter cards.'],
            language: ['If you rest, you’ll feel better.', 'If the dragon wakes up, it’ll be angry.', 'If it’s angry, it’ll fly to the village.'],
            steps: [
                'Start a chain: “If I find a magic key, I’ll open the castle door.” A child continues: “If you open the door, you’ll …”',
                'Show: If + present, will + verb.',
                'Groups make a chain of six sentences from a starter card.',
                'Groups read their chain. The class votes for the funniest ending.',
            ],
            icqs: [['After “If”: present or will?', 'Present.'], ['How many sentences in the chain?', 'Six.'], ['The next sentence starts with the end of the last one: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Story consequences',
                instructions: 'Start with the card. Build a chain of six If sentences.',
                sections: [
                    { heading: 'Starter cards', kind: 'cards', items: ['If the dragon wakes up, …', 'If the prince loses his map, …', 'If the witch finds the book, …', 'If the children follow the river, …'] },
                    { heading: 'Our chain', kind: 'lines', lines: 6 },
                ],
            },
        },
        {
            id: 'language', title: 'May, might, could: what will happen?', focus: 'Grammar', languagePoint: 'may (not), might (not), could',
            format: 'Story prediction', interaction: 'Pairs', minutes: 15, lesson: 'Language in use',
            aim: 'Children talk about possibilities in a story with may, might and could.',
            prep: ['A short story stopped at a cliffhanger (on the sheet).'],
            language: ['He may escape.', 'They might not find him.', 'The door could be locked.'],
            steps: [
                'Read the story to the cliffhanger. Ask: “What might happen?”',
                'Show: may / might / could = maybe; might not = maybe not.',
                'Pairs write four predictions.',
                'Read the real ending. Which pair was right?',
            ],
            icqs: [['“Might” = sure or maybe?', 'Maybe.'], ['After “might”: “to escape” or “escape”?', 'Escape.'], ['Write how many predictions?', 'Four.']],
            worksheet: {
                title: 'What might happen?',
                instructions: 'Read the story. Write four predictions.',
                sections: [
                    { heading: 'Story', kind: 'box', items: ['Tom was alone in the old house. The candle went out. He heard footsteps on the stairs. The door slowly opened …'] },
                    { heading: 'Our predictions', kind: 'lines', lines: 4 },
                    { heading: 'Real ending (teacher reads at the end)', kind: 'box', items: ['It was his little sister with a torch. “Dinner’s ready!” she said.'] },
                ],
            },
        },
        {
            id: 'speaking', title: 'Book talk circle', focus: 'Functional language', languagePoint: 'Give a talk about a story; synonyms',
            format: 'Book talks', interaction: 'Groups of four', minutes: 20, lesson: 'Speaking',
            aim: 'Children give a short talk about a story they know and use synonyms to avoid repetition.',
            prep: ['Synonym cards.'],
            language: ['The story is about …', 'The main character is brave / courageous.', 'I’d recommend it because …'],
            steps: [
                'Teach synonyms: big → huge, scared → frightened, said → shouted, whispered.',
                'Children plan a one-minute talk about a story.',
                'In groups, each child talks. Listeners tick synonyms they hear.',
                'Groups choose one book for the class reading list.',
            ],
            icqs: [['Talk for how long?', 'One minute.'], ['Listeners tick what?', 'Synonyms.'], ['Big = huge or tiny?', 'Huge.']],
            worksheet: {
                title: 'Book talk',
                instructions: 'Plan your talk. Use two synonyms.',
                sections: [
                    { heading: 'Plan', kind: 'table', columns: ['Part', 'Notes'], rows: [['Title and writer', ''], ['The story is about …', ''], ['The best part', ''], ['I’d recommend it because …', '']] },
                    { heading: 'Synonyms', kind: 'box', items: ['big – huge', 'small – tiny', 'scared – frightened', 'said – shouted / whispered', 'good – brilliant', 'brave – courageous'] },
                ],
            },
        },
    ],
    9: [
        {
            id: 'grammar', title: 'Chinese whispers report', focus: 'Grammar', languagePoint: 'Reported speech',
            format: 'Whisper chain', interaction: 'Two lines', minutes: 15, lesson: 'Grammar',
            aim: 'Children report statements, changing tense and pronouns.',
            prep: ['Statement cards.'],
            language: ['“I love sugar.” → He said he loved sugar.', '“I’m doing a project.” → She said she was doing a project.'],
            steps: [
                'Show: present → past; am doing → was doing; I → he / she.',
                'Two lines. The first child reads a card and whispers it to the next.',
                'The last child reports it: “Ali said he loved pizza.”',
                'Compare with the card.',
            ],
            icqs: [['“Love” becomes “loved” or “loves”?', 'Loved.'], ['Whisper or shout?', 'Whisper.'], ['The last child says “He said …” or repeats the words?', 'He said …']],
            worksheet: {
                title: 'Reported speech',
                instructions: 'Report what the people said.',
                sections: [
                    { heading: 'Rewrite', kind: 'list', items: ['Tom: “I love sugar.” → Tom said ___.', 'Mia: “I’m doing a project.” → Mia said ___.', 'Ben: “I can swim.” → Ben said ___.', 'Zoe: “I don’t like football.” → Zoe said ___.'] },
                ],
                answerKey: ['he loved sugar', 'she was doing a project', 'he could swim', 'she didn’t like football'],
            },
        },
        {
            id: 'language', title: 'Someone, anywhere, nothing', focus: 'Grammar', languagePoint: 'Indefinite pronouns and adverbs',
            format: 'Find-it puzzle', interaction: 'Pairs', minutes: 15, lesson: 'Language in use',
            aim: 'Children use some-, any-, no-, every- + body / thing / where correctly.',
            prep: ['Puzzle sheet.'],
            language: ['I can’t find it anywhere.', 'Someone will find it.', 'There’s nothing in the box.', 'Everyone likes music.'],
            steps: [
                'Hide a pencil. Look around: “It isn’t anywhere! Has anyone seen it?”',
                'Show the grid: some / any / no / every + one / thing / where.',
                'Pairs complete the puzzle.',
                'Pairs write a short lost-and-found dialogue using four words.',
            ],
            icqs: [['Negative sentences: “anything” or “something”?', 'Anything.'], ['A place: “somewhere” or “someone”?', 'Somewhere.'], ['Use how many words in the dialogue?', 'Four.']],
            worksheet: {
                title: 'Someone, anywhere, nothing',
                instructions: 'Complete the sentences.',
                sections: [
                    { heading: 'Words', kind: 'box', items: ['someone', 'anyone', 'everyone', 'something', 'anything', 'nothing', 'somewhere', 'anywhere', 'everywhere'] },
                    { heading: 'Complete', kind: 'list', items: ['I can’t find my keys ___.', 'Is ___ here? Hello?', 'There’s ___ in the fridge. It’s empty!', '___ in our class likes pizza.', 'I want to go ___ hot this summer.'] },
                ],
                answerKey: ['anywhere', 'anyone', 'nothing', 'Everyone', 'somewhere'],
            },
        },
        {
            id: 'speaking', title: 'Class debate: better school', focus: 'Functional language', languagePoint: 'Take part in a class debate; giving opinions',
            format: 'Formal debate', interaction: 'Two teams', minutes: 25, lesson: 'Speaking',
            aim: 'Children give opinions, agree and disagree politely in a debate.',
            prep: ['Debate topic cards.', 'A timer.'],
            language: ['In my opinion, …', 'I agree with … because …', 'I see what you mean, but …', 'I don’t think that’s right because …'],
            steps: [
                'Teach opinion phrases. Practise with a quick topic.',
                'Two teams (for / against) prepare three arguments in 5 minutes.',
                'Each team gives arguments in turn. One minute each speaker.',
                'The class votes. Feedback on polite language.',
            ],
            icqs: [['Prepare how many arguments?', 'Three.'], ['Interrupt or wait your turn?', 'Wait my turn.'], ['Disagree politely: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Class debate',
                instructions: 'Prepare three arguments for your team.',
                sections: [
                    { heading: 'Topics', kind: 'cards', items: ['Schools should start at ten o’clock.', 'Students should not have homework.', 'Every school should have a garden.', 'Phones should be allowed in class.'] },
                    { heading: 'Phrases', kind: 'box', items: ['In my opinion, …', 'I agree with … because …', 'I see what you mean, but …', 'I don’t think that’s right because …'] },
                    { heading: 'Our arguments', kind: 'lines', lines: 3 },
                ],
            },
        },
    ],
    10: [
        {
            id: 'grammar', title: 'Question tag tennis', focus: 'Grammar', languagePoint: 'Question tags',
            format: 'Tag tennis game', interaction: 'Pairs', minutes: 15, lesson: 'Grammar',
            aim: 'Children add the correct question tag to positive and negative sentences.',
            prep: ['Sentence cards.'],
            language: ['You don’t know, do you?', 'We’re rich, aren’t we?', 'We can buy one, can’t we?', 'She was there, wasn’t she?'],
            steps: [
                'Say a statement and “hit” it to a child like a ball. The child “hits” back with the tag.',
                'Show: positive → negative tag; negative → positive tag; same auxiliary.',
                'Pairs play tag tennis with the cards. A point for each correct tag.',
                'Pairs write tags for the sheet.',
            ],
            icqs: [['Positive sentence: positive or negative tag?', 'Negative.'], ['“You can swim, …?”', 'Can’t you?'], ['A point for a correct tag: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Question tag tennis',
                instructions: 'Add the question tag.',
                sections: [
                    { heading: 'Add the tag', kind: 'list', items: ['You don’t know the thief, ___?', 'We’re rich, ___?', 'She was at home, ___?', 'They can’t open the safe, ___?', 'He took the diamond, ___?'] },
                ],
                answerKey: ['do you', 'aren’t we', 'wasn’t she', 'can they', 'didn’t he'],
            },
        },
        {
            id: 'language', title: 'Museum rules: modal review', focus: 'Grammar', languagePoint: 'Review of modals: must, have to, should, can, don’t have to',
            format: 'Rule-writing gallery', interaction: 'Groups', minutes: 15, lesson: 'Language in use',
            aim: 'Children use modals to write rules and advice for a museum visit.',
            prep: ['Poster paper.'],
            language: ['You don’t have to wear a uniform.', 'You shouldn’t bring valuables.', 'You mustn’t touch the paintings.', 'You can take photos without a flash.'],
            steps: [
                'Revise meanings: must / mustn’t (rules), have to / don’t have to (necessary or not), should / shouldn’t (advice), can (permission).',
                'Groups write a poster of museum rules with five modals.',
                'Gallery walk: groups read other posters and check the modals.',
            ],
            icqs: [['“Don’t have to” = not necessary or not allowed?', 'Not necessary.'], ['How many modals on your poster?', 'Five.'], ['Check other posters: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Museum rules',
                instructions: 'Write five rules or pieces of advice for a museum visit.',
                sections: [
                    { heading: 'Modals', kind: 'box', items: ['must', 'mustn’t', 'have to', 'don’t have to', 'should', 'shouldn’t', 'can', 'can’t'] },
                    { heading: 'Our rules', kind: 'lines', lines: 5 },
                ],
            },
        },
        {
            id: 'speaking', title: 'Mystery story campfire', focus: 'Functional language', languagePoint: 'Tell a mystery story; crime and mysteries',
            format: 'Storytelling circle', interaction: 'Groups of four', minutes: 20, lesson: 'Speaking',
            aim: 'Children tell a mystery story with tension and crime vocabulary.',
            prep: ['Picture prompt cards (a key, footprints, a broken window, a torn map).'],
            language: ['It was a dark, stormy night …', 'Suddenly, …', 'The detective found a clue.', 'Nobody knew who the thief was …'],
            steps: [
                'Teach words: thief, clue, detective, footprints, suspect, steal, and -ment nouns: argument, statement, movement.',
                'Groups get four picture cards and plan a mystery.',
                'They tell it in a “campfire voice” in turns.',
                'Other groups guess the solution before the ending.',
            ],
            icqs: [['Use all four pictures: yes or no?', 'Yes.'], ['Tell the solution at the start or the end?', 'The end.'], ['Speak with a mysterious voice: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Mystery story',
                instructions: 'Plan your mystery with the four pictures.',
                sections: [
                    { heading: 'Picture cards', kind: 'cards', items: ['an old key', 'muddy footprints', 'a broken window', 'a torn map'] },
                    { heading: 'Crime words', kind: 'box', items: ['thief', 'clue', 'detective', 'suspect', 'steal', 'statement', 'argument'] },
                    { heading: 'Story plan', kind: 'table', columns: ['Part', 'Notes'], rows: [['Beginning', ''], ['The crime', ''], ['The clues', ''], ['The solution', '']] },
                ],
            },
        },
    ],
};
