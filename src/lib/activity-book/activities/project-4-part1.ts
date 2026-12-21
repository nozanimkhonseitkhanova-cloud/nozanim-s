import type { BookActivities } from '../types';

// Project 4 (Teens 4), Introduction (unit 0) and Units 1–3. Teenagers about 13–15, A2+/B1.

export const project4Part1: BookActivities = {
    0: [
        {
            id: 'grammar', title: 'Fundraising day planner', focus: 'Grammar', languagePoint: 'will / going to; present continuous for arrangements',
            format: 'Planning meeting', interaction: 'Groups of four', minutes: 20, lesson: 'Grammar',
            aim: 'Students plan a fundraising day, choosing between going to (plans), will (instant decisions) and the present continuous (fixed arrangements).',
            prep: ['Planning sheets; event cards.'],
            language: ['We’re going to sell cakes.', 'I’ll make the posters!', 'We’re meeting the head teacher on Friday.'],
            steps: [
                'Show three forms: going to = plan; will = decision now / offer; present continuous = fixed arrangement with a time.',
                'Groups choose three activities to raise money and decide who does what (“I’ll …”).',
                'They write a timetable with two fixed arrangements.',
                'Groups present their plan. The class votes for the one that will raise the most money.',
            ],
            icqs: [['Offer to help now: will or going to?', 'Will.'], ['A meeting at a fixed time: which form?', 'Present continuous.'], ['How many activities?', 'Three.']],
            worksheet: {
                title: 'Fundraising day',
                instructions: 'Plan your fundraising day.',
                sections: [
                    { heading: 'Ideas', kind: 'cards', items: ['cake sale', 'sponsored run', 'car wash', 'talent show', 'second-hand book sale', 'face painting'] },
                    { heading: 'Our plan', kind: 'table', columns: ['Activity', 'Who?', 'When?'], rows: [['', '', ''], ['', '', ''], ['', '', '']] },
                    { heading: 'Sentences', kind: 'list', items: ['We’re going to …', 'I’ll …', 'We’re meeting … on …'] },
                ],
            },
        },
        {
            id: 'vocabulary', title: 'What am I doing? Mime challenge', focus: 'Grammar', languagePoint: 'Present simple v. present continuous; stative verbs',
            format: 'Mime game', interaction: 'Teams', minutes: 15, lesson: 'Grammar',
            aim: 'Students contrast actions in progress with routines and use stative verbs correctly.',
            prep: ['Mime cards.'],
            language: ['Are you playing the guitar? – Yes, I am.', 'You play the guitar every day.', 'I know! / I think … / I don’t understand.'],
            steps: [
                'Elicit stative verbs: know, like, want, understand, believe — not usually in the continuous.',
                'A student mimes a card. Teams guess with a question: “Are you …ing?”',
                'Correct team gets a point and then makes a present simple sentence about the mimer’s routine (e.g. “You walk your dog every morning.”).',
            ],
            icqs: [['“I am knowing” or “I know”?', 'I know.'], ['Guess with a question: yes or no?', 'Yes.'], ['After a correct guess, say what?', 'A present simple sentence.']],
            worksheet: {
                title: 'What am I doing?',
                instructions: 'Mime the card. Then correct the sentences.',
                sections: [
                    { heading: 'Mime cards', kind: 'cards', items: ['walking a dog in the rain', 'eating very hot soup', 'taking a selfie', 'doing homework', 'playing the drums', 'looking for your keys'] },
                    { heading: 'Correct the mistakes', kind: 'list', items: ['I am knowing the answer.', 'She is wanting a new phone.', 'Look! It rains.', 'We are liking pizza.'] },
                ],
                answerKey: ['I know the answer.', 'She wants a new phone.', 'Look! It’s raining.', 'We like pizza.'],
            },
        },
        {
            id: 'culture', title: 'Work experience interviews', focus: 'Functional language', languagePoint: 'Interviews; talking about the future',
            format: 'Interview role-play', interaction: 'Pairs', minutes: 20, lesson: 'Culture & project',
            aim: 'Students hold a short work experience interview, asking about skills and plans.',
            prep: ['Job advert cards.'],
            language: ['Why do you want this job?', 'What are you good at?', 'What are you going to do after school?', 'I’m good at … / I’m interested in …'],
            steps: [
                'Read the job adverts. Students choose one.',
                'Interviewers prepare five questions. Applicants prepare answers.',
                'Interview for three minutes, then swap. Interviewers decide: job or no job? Say why.',
            ],
            icqs: [['How many questions?', 'Five.'], ['How long is the interview?', 'Three minutes.'], ['Give a reason for your decision: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Work experience',
                instructions: 'Choose a job. Interview your partner.',
                sections: [
                    { heading: 'Job adverts', kind: 'cards', items: ['Animal shelter helper: must like animals, Saturdays', 'Radio station assistant: good at talking, after school', 'Sports camp helper: sporty, good with children, July', 'Café assistant: friendly, good at maths, weekends'] },
                    { heading: 'Phrases', kind: 'box', items: ['Why do you want this job?', 'What are you good at?', 'Have you got any experience?', 'I’m good at …', 'I’m interested in …'] },
                    { heading: 'Decision', kind: 'lines', lines: 2 },
                ],
            },
        },
    ],
    1: [
        {
            id: 'grammar', title: 'Interrupted! Past continuous story cubes', focus: 'Grammar', languagePoint: 'Past simple and past continuous; used to',
            format: 'Story competition', interaction: 'Groups', minutes: 20, lesson: 'Grammar',
            aim: 'Students tell stories with background actions (past continuous) interrupted by events (past simple).',
            prep: ['Two sets of cards: background actions and interruptions.'],
            language: ['I was walking home when I saw a fox.', 'While we were having dinner, the lights went out.', 'I used to be scared of the dark.'],
            steps: [
                'Draw a timeline: a long line (was walking) and a cross (saw).',
                'Groups take one card from each pile and make a sentence with when or while.',
                'Then they link three sentences into a story and add one sentence with used to.',
                'Groups perform; the class votes for the best story.',
            ],
            icqs: [['Long background action: past simple or past continuous?', 'Past continuous.'], ['Short interruption?', 'Past simple.'], ['How many sentences with used to?', 'One.']],
            worksheet: {
                title: 'Interrupted!',
                instructions: 'Make sentences with when / while. Then write a story.',
                sections: [
                    { heading: 'Background', kind: 'cards', items: ['walk home', 'have dinner', 'play football', 'take a test', 'sleep'] },
                    { heading: 'Interruptions', kind: 'cards', items: ['see a fox', 'the lights go out', 'start to rain', 'my phone ring', 'hear a strange noise'] },
                    { heading: 'Our story', kind: 'lines', lines: 5 },
                ],
            },
        },
        {
            id: 'vocabulary', title: 'Then and now: materials', focus: 'Vocabulary', languagePoint: 'Materials; compound nouns; describing clothes; too / enough',
            format: 'Fashion show commentary', interaction: 'Pairs', minutes: 15, lesson: 'Vocabulary',
            aim: 'Students describe clothes and objects using materials, compound nouns, too and enough.',
            prep: ['Pictures of clothes and objects from the past and today.'],
            language: ['She’s wearing a woollen jumper and leather boots.', 'These jeans are too tight.', 'This jacket isn’t warm enough.', 'sunglasses, raincoat, wristwatch'],
            steps: [
                'Teach materials: wool, leather, cotton, silk, plastic, metal; make compound nouns from word halves.',
                'Pairs describe a “then” picture and a “now” picture.',
                'Pairs comment like presenters at a fashion show using too and enough.',
            ],
            icqs: [['“Too” is good or a problem?', 'A problem.'], ['“Warm enough”: enough before or after the adjective?', 'After.'], ['Rain + coat = ?', 'Raincoat.']],
            worksheet: {
                title: 'Then and now',
                instructions: 'Make compound nouns. Then complete with too or enough.',
                sections: [
                    { heading: 'Word halves', kind: 'cards', items: ['sun', 'glasses', 'rain', 'coat', 'wrist', 'watch', 'back', 'pack', 'foot', 'ball'] },
                    { heading: 'Complete', kind: 'list', items: ['These shoes are ___ small. I can’t wear them.', 'This coat isn’t warm ___ for winter.', 'The bag is ___ heavy to carry.', 'Are you old ___ to drive?'] },
                ],
                answerKey: ['sunglasses, raincoat, wristwatch, backpack, football', 'too', 'enough', 'too', 'enough'],
            },
        },
        {
            id: 'culture', title: 'Project: An important event in your life', focus: 'Functional language', languagePoint: 'Past tenses; responding to news',
            format: 'News share and response', interaction: 'Groups', minutes: 25, lesson: 'Culture & project',
            aim: 'Students tell the story of an important event and respond to others’ news.',
            prep: ['Planning sheets.'],
            language: ['Guess what? I …', 'Really? That’s amazing! / Oh no! That’s terrible! / Lucky you!', 'What happened next?'],
            steps: [
                'Teach responses to news: good news, bad news, surprising news.',
                'Students plan an important event: when, where, what happened, how they felt.',
                'In groups, students tell their story. Listeners must respond twice and ask one question.',
            ],
            icqs: [['Listeners respond how many times?', 'Twice.'], ['Ask a question: yes or no?', 'Yes.'], ['Bad news: “Lucky you!” or “Oh no!”?', 'Oh no!']],
            worksheet: {
                title: 'An important event',
                instructions: 'Plan your story. Respond to your friends’ news.',
                sections: [
                    { heading: 'Plan', kind: 'table', columns: ['', ''], rows: [['When?', ''], ['Where?', ''], ['What happened?', ''], ['How did you feel?', '']] },
                    { heading: 'Responses', kind: 'box', items: ['That’s amazing!', 'Lucky you!', 'Oh no! That’s terrible!', 'Really?', 'What happened next?'] },
                ],
            },
        },
    ],
    2: [
        {
            id: 'grammar', title: 'Celebrity interview: for, since, ever', focus: 'Grammar', languagePoint: 'Present perfect v. past simple; for / since; been / gone',
            format: 'Hot seat', interaction: 'Whole class, then pairs', minutes: 20, lesson: 'Grammar',
            aim: 'Students interview a “celebrity”, using the present perfect for experience and duration and the past simple for details.',
            prep: ['Celebrity role cards.'],
            language: ['How long have you been an actor? – For ten years / Since 2015.', 'Have you ever won a prize? – Yes, I have. I won an award in 2022.', 'She’s gone to LA. (She’s there now.) / She’s been to LA. (She came back.)'],
            steps: [
                'Explain for (a period) and since (a point), and been versus gone.',
                'A student takes the hot seat with a role card. The class asks questions.',
                'Then in pairs, students interview each other with their own cards.',
                'Write a short profile of their partner’s celebrity.',
            ],
            icqs: [['“2015”: for or since?', 'Since.'], ['“Ten years”: for or since?', 'For.'], ['“She’s gone to LA.” Is she here?', 'No.']],
            worksheet: {
                title: 'Celebrity interview',
                instructions: 'Interview the celebrity. Write a profile.',
                sections: [
                    { heading: 'Role cards', kind: 'cards', items: ['Singer · since 2018 · won a music award in 2021 · has been to 20 countries', 'Footballer · for eight years · scored in a cup final in 2023 · has gone to Spain for a new team', 'Actor · since 2015 · has never acted on stage · made first film in 2016', 'YouTuber · for five years · has met the president · started the channel at 14'] },
                    { heading: 'Complete', kind: 'list', items: ['I’ve lived here ___ three years.', 'She’s been a singer ___ 2018.', 'He isn’t here. He’s ___ to Spain.', '___ you ever ___ (meet) a famous person?'] },
                    { heading: 'Profile', kind: 'lines', lines: 4 },
                ],
                answerKey: ['for', 'since', 'gone', 'Have, met'],
            },
        },
        {
            id: 'vocabulary', title: 'Question tag gossip', focus: 'Grammar', languagePoint: 'Question tags; verbs + prepositions',
            format: 'Check-the-facts mingle', interaction: 'Whole class mingle', minutes: 15, lesson: 'Vocabulary',
            aim: 'Students check information with question tags and use verb + preposition phrases.',
            prep: ['Fact cards (true and false).'],
            language: ['You’re interested in music, aren’t you?', 'You haven’t been to Paris, have you?', 'You agree with me, don’t you?', 'listen to, worry about, depend on, apply for'],
            steps: [
                'Revise tags: positive → negative tag, negative → positive tag.',
                'Each student gets a fact card about another student (some false).',
                'They find the student and check: “You’re good at chess, aren’t you?” They mark true or false.',
            ],
            icqs: [['“You’re interested in music” → tag?', 'Aren’t you?'], ['“You haven’t been to Paris” → tag?', 'Have you?'], ['Are all the facts true?', 'No.']],
            worksheet: {
                title: 'Question tags',
                instructions: 'Add the tags and prepositions.',
                sections: [
                    { heading: 'Complete', kind: 'list', items: ['You’re good ___ chess, ___?', 'She doesn’t listen ___ pop music, ___?', 'They’ve applied ___ the talent show, ___?', 'He worries ___ tests, ___?', 'It depends ___ the weather, ___?'] },
                ],
                answerKey: ['at, aren’t you', 'to, does she', 'for, haven’t they', 'about, doesn’t he', 'on, doesn’t it'],
            },
        },
        {
            id: 'culture', title: 'Project: A biography', focus: 'Grammar', languagePoint: 'Present perfect and past simple; nouns and adjectives',
            format: 'Biography and “Who is it?” quiz', interaction: 'Pairs', minutes: 25, lesson: 'Culture & project',
            aim: 'Students write a short biography of a famous or inspiring person and quiz the class.',
            prep: ['Planning sheets; internet or books if available.'],
            language: ['She was born in … in …', 'She has written ten books.', 'Her success / fame / talent …', 'famous – fame, successful – success, talented – talent'],
            steps: [
                'Teach noun and adjective pairs (fame – famous, success – successful).',
                'Pairs plan a biography: early life (past simple), achievements so far (present perfect).',
                'Pairs read three clues without the name. The class guesses.',
            ],
            icqs: [['Early life: present perfect or past simple?', 'Past simple.'], ['Achievements up to now?', 'Present perfect.'], ['Say the name in the clues?', 'No.']],
            worksheet: {
                title: 'A biography',
                instructions: 'Plan and write a biography. Then make three clues.',
                sections: [
                    { heading: 'Nouns and adjectives', kind: 'table', columns: ['Noun', 'Adjective'], rows: [['fame', ''], ['success', ''], ['talent', ''], ['', 'popular'], ['', 'creative']] },
                    { heading: 'Plan', kind: 'table', columns: ['', ''], rows: [['Name', ''], ['Born (when / where)', ''], ['Early life', ''], ['Achievements', '']] },
                    { heading: 'Three clues', kind: 'lines', lines: 3 },
                ],
                answerKey: ['famous', 'successful', 'talented', 'popularity', 'creativity'],
            },
        },
    ],
    3: [
        {
            id: 'grammar', title: 'Who am I? Relative clause riddles', focus: 'Grammar', languagePoint: 'Relative pronouns: who, which, where',
            format: 'Riddle race', interaction: 'Teams', minutes: 15, lesson: 'Grammar',
            aim: 'Students define people, things and places with relative clauses.',
            prep: ['Word cards: health and safety people, things and places.'],
            language: ['It’s a person who looks after your teeth.', 'It’s a thing which you use to clean a cut.', 'It’s a place where you go when you’re very ill.'],
            steps: [
                'Show: who (people), which / that (things), where (places).',
                'A student takes a card and defines it with a relative clause. Their team guesses in 30 seconds.',
                'Wrong pronoun = no point, even if the team guesses.',
            ],
            icqs: [['People: who or which?', 'Who.'], ['Places?', 'Where.'], ['How long to guess?', '30 seconds.']],
            worksheet: {
                title: 'Relative clause riddles',
                instructions: 'Define the words with who, which or where.',
                sections: [
                    { heading: 'Cards', kind: 'cards', items: ['dentist', 'hospital', 'plaster', 'nurse', 'chemist’s', 'thermometer', 'paramedic', 'bandage'] },
                    { heading: 'Complete', kind: 'list', items: ['A dentist is a person ___ looks after your teeth.', 'A hospital is a place ___ doctors work.', 'A thermometer is a thing ___ measures temperature.'] },
                ],
                answerKey: ['who', 'where', 'which / that'],
            },
        },
        {
            id: 'vocabulary', title: 'Doctor’s surgery: should and might', focus: 'Vocabulary', languagePoint: 'Parts of the body; problems and treatments; should / might',
            format: 'Clinic role-play', interaction: 'Pairs', minutes: 15, lesson: 'Vocabulary',
            aim: 'Students describe health problems and give advice with should and might.',
            prep: ['Patient cards.'],
            language: ['What’s the matter? – I’ve got a sore throat.', 'You should drink warm water.', 'It might be the flu.', 'You shouldn’t go to school.'],
            steps: [
                'Teach parts of the body, problems (sprained ankle, sore throat, earache) and treatments.',
                'A is the doctor, B the patient. B explains the problem from the card.',
                'The doctor says what it might be and gives two pieces of advice. Swap.',
            ],
            icqs: [['Advice: should or might?', 'Should.'], ['Possibility: should or might?', 'Might.'], ['How many pieces of advice?', 'Two.']],
            worksheet: {
                title: 'At the doctor’s',
                instructions: 'Patient: explain the problem. Doctor: give advice.',
                sections: [
                    { heading: 'Patient cards', kind: 'cards', items: ['sore throat and a temperature', 'twisted my ankle playing football', 'earache since yesterday', 'cut my finger in the kitchen', 'headache after a long time on the computer'] },
                    { heading: 'Treatments', kind: 'box', items: ['rest', 'take some medicine', 'put a bandage on it', 'put ice on it', 'drink lots of water', 'go to bed early'] },
                ],
            },
        },
        {
            id: 'culture', title: 'Project: Teen health leaflet', focus: 'Functional language', languagePoint: 'Agreeing and disagreeing; advice',
            format: 'Leaflet design', interaction: 'Groups', minutes: 25, lesson: 'Culture & project',
            aim: 'Students agree and disagree about health tips and design a leaflet.',
            prep: ['Tip cards; A3 paper.'],
            language: ['I agree. / I’m not sure about that.', 'That’s true, but …', 'You should … / Teenagers shouldn’t …'],
            steps: [
                'Groups read tip cards and agree or disagree with each one, giving a reason.',
                'They choose the six best tips and add relative clauses (e.g. “Eat food which has lots of vitamins.”).',
                'Groups design the leaflet. Gallery walk and vote.',
            ],
            icqs: [['How many tips?', 'Six.'], ['Give a reason when you disagree?', 'Yes.'], ['Add relative clauses: yes or no?', 'Yes.']],
            worksheet: {
                title: 'Teen health leaflet',
                instructions: 'Agree or disagree. Choose six tips for your leaflet.',
                sections: [
                    { heading: 'Tips', kind: 'cards', items: ['Sleep eight to ten hours.', 'Don’t use your phone in bed.', 'Eat breakfast every day.', 'Do sport three times a week.', 'Drink fizzy drinks for energy.', 'Wear a helmet on your bike.', 'Spend time with friends.', 'Study all night before a test.'] },
                    { heading: 'Phrases', kind: 'box', items: ['I agree.', 'I’m not sure about that.', 'That’s true, but …', 'You should … / shouldn’t …'] },
                ],
            },
        },
    ],
};
