import type { BookActivities } from '../types';

// C1–C2: each activity targets the advanced grammar, lexis or function of its unit.

export const c1c2: BookActivities = {
    1: [
        {
            id: 'grammar', title: 'Conventional wisdom on trial', focus: 'Grammar', languagePoint: 'Conditional forms (inverted, mixed, but for, otherwise)',
            format: 'Courtroom debate', interaction: 'Groups of five', minutes: 30, lesson: '1A',
            aim: 'Students argue for and against popular sayings using a wide range of conditional forms.',
            prep: ['Cut up the saying cards. Roles: two prosecutors, two defenders, one judge.'],
            language: ['Had I not failed my first exam, I would never have learnt to study properly.', 'Were it not for failure, nobody would innovate.', 'Should you fail, try again.', 'But for my teacher’s support, I would have given up.', 'Supposing failure were punished, what would happen?'],
            steps: [
                'Review inverted conditionals (Had I …, Were it …, Should you …), but for, otherwise, supposing.',
                'Each group gets a saying. Prosecutors argue it’s false; defenders argue it’s true.',
                'Each speaker must use at least two different conditional forms (judge ticks).',
                'The judge gives a verdict based on arguments AND language range.',
            ],
            icqs: [['How many conditional forms must each speaker use?', 'At least two different ones.'], ['What does the judge consider?', 'Arguments and language range.']],
            worksheet: {
                title: 'Conventional wisdom on trial',
                instructions: 'Argue your side using a range of conditional forms.',
                sections: [
                    { heading: 'Saying cards (cut up)', kind: 'cards', items: ['Failure is the best teacher.', 'Practice makes perfect.', 'You can’t teach an old dog new tricks.', 'Knowledge is power.', 'Two heads are better than one.', 'Experience is the best teacher.'] },
                    { heading: 'Transform', kind: 'list', items: ['If I hadn’t had that teacher, I wouldn’t be a scientist. (But for …)', 'If you should need help, call me. (Should …)', 'If it weren’t for exams, students would read more widely. (Were …)', 'If I had known, I would have come. (Had …)'] },
                ],
                answerKey: ['But for that teacher, I wouldn’t be a scientist.', 'Should you need help, call me.', 'Were it not for exams, students would read more widely.', 'Had I known, I would have come.'],
            },
        },
        {
            id: 'vocabulary', title: 'Education think tank', focus: 'Vocabulary', languagePoint: 'Collocations: education; nominal relative clauses',
            format: 'Policy design + presentation', interaction: 'Groups of four', minutes: 30, lesson: '1B',
            aim: 'Students use education collocations and nominal relative clauses to propose reforms.',
            prep: ['Planning sheets.'],
            language: ['lifelong learning, rote learning, a holistic approach, critical thinking skills, a broad curriculum, continuous assessment, peer feedback', 'What students really need is …', 'Whatever helps learners think independently should be prioritised.', 'What worries us most is how …'],
            steps: [
                'Teach collocations; highlight nominal relative clauses (What …, Whatever …, How …).',
                'Groups propose three reforms for schools in 2040, each with a reason and a challenge.',
                'Presentations must include three nominal relative clauses.',
                'Class ranks the reforms by impact and feasibility.',
            ],
            icqs: [['How many reforms?', 'Three.'], ['How many nominal relative clauses?', 'Three.']],
            worksheet: {
                title: 'Education think tank',
                instructions: 'Propose three reforms for schools in 2040.',
                sections: [
                    { heading: 'Collocations', kind: 'box', items: ['lifelong learning · rote learning · a holistic approach · critical thinking skills · a broad / narrow curriculum · continuous assessment · peer feedback · personalised learning'] },
                    { heading: 'Reform plan', kind: 'table', columns: ['Reform', 'Reason', 'Challenge'], rows: [['1', '', ''], ['2', '', ''], ['3', '', '']] },
                ],
            },
        },
        {
            id: 'function', title: 'Chaired discussion', focus: 'Functional language', languagePoint: 'Managing interaction during a discussion',
            format: 'Role-based discussion', interaction: 'Groups of five', minutes: 25, lesson: '1C',
            aim: 'Students manage turn-taking, interrupt politely, bring others in and keep the discussion on track.',
            prep: ['Cut up role cards (chair, devil’s advocate, quiet participant, talkative participant, note-taker).'],
            language: ['Could we hear from …?', 'Sorry to interrupt, but …', 'Can I just come in here?', 'Let’s get back to the main point.', 'Bearing in mind what X said, …', 'If I could just finish my point …'],
            steps: [
                'Topic: “How can workplaces encourage creativity?” Assign secret roles.',
                'Discuss for 10 minutes. Everyone uses at least three management phrases.',
                'The note-taker summarises the main ideas and who contributed.',
                'Reveal roles. Discuss how the chair handled the talkative and quiet participants.',
            ],
            icqs: [['Do you reveal your role at the start?', 'No, at the end.'], ['How many phrases must you use?', 'At least three.']],
            worksheet: {
                title: 'Chaired discussion',
                instructions: 'Play your role. Use phrases to manage the discussion.',
                sections: [
                    { heading: 'Role cards (cut up)', kind: 'cards', items: ['Chair: keep everyone on topic; make sure all speak.', 'Devil’s advocate: disagree with every popular idea.', 'Quiet participant: only speak when invited.', 'Talkative participant: try to dominate (politely!).', 'Note-taker: summarise ideas at the end.'] },
                    { heading: 'Phrase bank', kind: 'table', columns: ['Bringing in', 'Interrupting', 'Refocusing'], rows: [['Could we hear from …?', 'Sorry to interrupt, but …', 'Let’s get back to …'], ['What’s your take on this?', 'Can I just come in here?', 'That’s a good point, but we’re drifting.'], ['You’ve been quiet — any thoughts?', 'If I could just add …', 'To return to the question …']] },
                ],
            },
        },
    ],
    2: [
        {
            id: 'grammar', title: 'City of Culture bid', focus: 'Grammar', languagePoint: 'Advanced ways of comparing',
            format: 'Competing bids', interaction: 'Groups of four', minutes: 30, lesson: '2A',
            aim: 'Students use sophisticated comparative structures to argue for a city.',
            prep: ['Cut up city profile cards.'],
            language: ['It’s far and away the most vibrant city in the region.', 'Its museums are every bit as impressive as those in Paris.', 'Rents are nowhere near as high as in the capital.', 'The more you explore, the more you discover.', 'It’s considerably more diverse than its rivals.'],
            steps: [
                'Review comparatives with modifiers: far and away, every bit as, nowhere near, considerably, marginally.',
                'Each group gets a city profile and prepares a 2-minute bid with five advanced comparisons.',
                'Groups present. The jury (other groups) asks one challenging question.',
                'Vote with reasons.',
            ],
            icqs: [['How many advanced comparisons?', 'Five.'], ['Can you vote for your own city?', 'No.']],
            worksheet: {
                title: 'City of Culture bid',
                instructions: 'Prepare a bid using advanced comparisons.',
                sections: [
                    { heading: 'City profiles (cut up)', kind: 'cards', items: ['Riverton: 12 museums, a historic port, high unemployment, cheap rents', 'Northbridge: young population, street art, few museums, great nightlife', 'Eastvale: famous festival, beautiful old town, expensive, crowded in summer', 'Lakeshore: nature, small but active arts scene, poor transport'] },
                    { heading: 'Structures', kind: 'box', items: ['far and away the … · every bit as … as · nowhere near as … as · considerably / marginally / significantly … · the …-er, the …-er · not nearly as … as · second to none'] },
                ],
            },
        },
        {
            id: 'vocabulary', title: 'Binomial challenge', focus: 'Vocabulary', languagePoint: 'Binomials; describing impact',
            format: 'Card game + mini stories', interaction: 'Groups of three', minutes: 20, lesson: '2A',
            aim: 'Students learn common binomials and use them naturally in speech.',
            prep: ['Cut up binomial halves (one set per group).'],
            language: ['pros and cons, by and large, sick and tired, peace and quiet, ups and downs, give and take, sooner or later, odds and ends, first and foremost, short and sweet'],
            steps: [
                'Groups match the binomial halves (snap / memory game).',
                'Check meanings and the fixed order (not “cons and pros”).',
                'Each student tells a 1-minute story about moving to a new city using four binomials.',
                'Listeners count binomials and ask one question.',
            ],
            icqs: [['Can you change the order of the words?', 'No, it’s fixed.'], ['How many binomials in your story?', 'Four.']],
            worksheet: {
                title: 'Binomial challenge',
                instructions: 'Match the halves. Then tell a story with four binomials.',
                sections: [
                    { heading: 'Halves (cut up)', kind: 'cards', items: ['pros and', 'cons', 'by and', 'large', 'sick and', 'tired', 'peace and', 'quiet', 'ups and', 'downs', 'give and', 'take', 'sooner or', 'later', 'odds and', 'ends'] },
                    { heading: 'Complete', kind: 'list', items: ['There are ___ and ___ to living in a big city.', 'I’m ___ and ___ of the noise here.', 'We moved to the countryside for some ___ and ___.', '___ and ___, people here are friendly.'] },
                ],
                answerKey: ['pros and cons', 'sick and tired', 'peace and quiet', 'By and large'],
            },
        },
        {
            id: 'function', title: 'Culture swap conversations', focus: 'Functional language', languagePoint: 'Maintaining and developing interaction',
            format: 'Rotating conversations', interaction: 'Pairs (rotating)', minutes: 20, lesson: '2C',
            aim: 'Students develop conversations by building on, comparing and inviting reactions.',
            prep: ['Cut up tradition topic cards.'],
            language: ['That’s fascinating — so what you’re saying is …', 'How does that compare with …?', 'Building on what you said, …', 'Really? I’d never have guessed!', 'What’s your take on …?', 'That reminds me of …'],
            steps: [
                'Teach phrases for developing interaction and expressing surprise.',
                'Pairs pick a topic and discuss traditions in their culture or family for 4 minutes.',
                'Each speaker must build on the partner’s point at least twice.',
                'Rotate partners three times. Share the most surprising tradition.',
            ],
            icqs: [['How long is each conversation?', 'Four minutes.'], ['How many times do you build on your partner’s point?', 'At least twice.']],
            worksheet: {
                title: 'Culture swap conversations',
                instructions: 'Discuss traditions. Build on your partner’s ideas.',
                sections: [
                    { heading: 'Topic cards (cut up)', kind: 'cards', items: ['Wedding traditions', 'New Year customs', 'Table manners', 'Gift-giving rules', 'Greetings and personal space', 'Family celebrations'] },
                    { heading: 'Phrase bank', kind: 'box', items: ['So what you’re saying is … · How does that compare with …? · Building on that, … · That reminds me of … · I’d never have guessed! · What’s your take on …?'] },
                ],
            },
        },
    ],
    3: [
        {
            id: 'grammar', title: 'Job hunt advisers', focus: 'Grammar', languagePoint: 'Modal verbs and phrases',
            format: 'Advice clinic', interaction: 'Groups of three', minutes: 25, lesson: '3A',
            aim: 'Students give nuanced advice with modal phrases (be bound to, be well advised to, might as well, there’s no point).',
            prep: ['Cut up job-seeker cards.'],
            language: ['You’d be well advised to research the company.', 'You’re bound to be asked about your weaknesses.', 'You might as well apply — you’ve got nothing to lose.', 'There’s no point lying on your CV.', 'You needn’t have worried about the dress code.'],
            steps: [
                'Board the modal phrases and their meanings.',
                'One student reads a job-seeker card; two advisers give advice using four different phrases.',
                'The job seeker chooses the most useful advice.',
                'Rotate. Groups write a “Top 5 job hunting tips” poster with modal phrases.',
            ],
            icqs: [['How many different phrases do advisers use?', 'Four.'], ['What goes on the poster?', 'Top 5 job hunting tips.']],
            worksheet: {
                title: 'Job hunt advisers',
                instructions: 'Give advice with modal phrases.',
                sections: [
                    { heading: 'Job-seeker cards (cut up)', kind: 'cards', items: ['I have an interview tomorrow and I haven’t prepared.', 'I want to change careers at 40.', 'I’ve sent 50 applications and got no replies.', 'I have a gap of two years on my CV.', 'I’ve been offered two jobs and can’t decide.'] },
                    { heading: 'Modal phrases', kind: 'box', items: ['be bound to · be well advised to · might as well · there’s no point (in) · needn’t have · be supposed to · be likely to · can’t help …-ing'] },
                ],
            },
        },
        {
            id: 'vocabulary', title: 'Remote work metaphors', focus: 'Vocabulary', languagePoint: 'Verb–noun collocations; metaphors',
            format: 'Match + problem solving', interaction: 'Pairs, then groups', minutes: 20, lesson: '3B',
            aim: 'Students learn collocations and metaphors about work and use them to solve remote-work problems.',
            prep: ['One worksheet for each pair.'],
            language: ['a juggling act, hit a brick wall, be snowed under, a steep learning curve, touch base, think outside the box', 'meet a deadline, boost productivity, maintain boundaries, foster collaboration'],
            steps: [
                'Pairs match metaphors to meanings.',
                'Groups read three remote-work problems and propose solutions with collocations and metaphors.',
                'Groups present solutions; class chooses the most practical.',
            ],
            icqs: [['How many problems?', 'Three.'], ['What do you use in your solutions?', 'Collocations and metaphors.']],
            worksheet: {
                title: 'Remote work metaphors',
                instructions: 'Match. Then solve the problems.',
                sections: [
                    { heading: 'Match', kind: 'list', items: ['a juggling act — a) have too much work', 'hit a brick wall — b) contact briefly', 'be snowed under — c) be unable to progress', 'touch base — d) managing many things at once', 'think outside the box — e) be creative'] },
                    { heading: 'Problems', kind: 'list', items: ['Staff feel isolated and collaboration has dropped.', 'People answer emails at midnight and are burning out.', 'New employees don’t understand the company culture.'] },
                ],
                answerKey: ['juggling act – d', 'brick wall – c', 'snowed under – a', 'touch base – b', 'outside the box – e'],
            },
        },
        {
            id: 'function', title: 'Paraphrase relay', focus: 'Functional language', languagePoint: 'Checking understanding by paraphrasing and summarising',
            format: 'Three-step relay', interaction: 'Groups of three', minutes: 20, lesson: '3C',
            aim: 'Students paraphrase and summarise viewpoints accurately before responding.',
            prep: ['Cut up opinion cards.'],
            language: ['So what you’re saying is …', 'In other words, …', 'If I’ve understood correctly, …', 'To put it another way, …', 'Correct me if I’m wrong, but …', 'So, in a nutshell, …'],
            steps: [
                'A reads an opinion card and explains it in their own words (1 minute).',
                'B must paraphrase A accurately before responding. A confirms or corrects.',
                'C summarises the exchange in one sentence.',
                'Rotate roles with new cards.',
            ],
            icqs: [['What must B do before responding?', 'Paraphrase A.'], ['What does C do?', 'Summarises in one sentence.']],
            worksheet: {
                title: 'Paraphrase relay',
                instructions: 'Explain, paraphrase, summarise.',
                sections: [
                    { heading: 'Opinion cards (cut up)', kind: 'cards', items: ['Unpaid internships are a form of exploitation.', 'Politicians should have work experience outside politics.', 'A four-day week would boost productivity.', 'Salaries should be public.', 'Unions are less relevant today.', 'Everyone should do a year of community service.'] },
                ],
            },
        },
    ],
    4: [
        {
            id: 'grammar', title: 'Pioneers debate', focus: 'Grammar', languagePoint: 'Verb patterns',
            format: 'Debate on space exploration', interaction: 'Two teams', minutes: 30, lesson: '4A',
            aim: 'Students use complex verb patterns accurately in argument.',
            prep: ['Verb pattern reference sheet.'],
            language: ['We can’t help wondering whether the money could be better spent.', 'They risk losing everything.', 'She went on to become the first …', 'I regret to say that …', 'They deserve to be recognised.', 'It’s worth considering the long-term benefits.'],
            steps: [
                'Review tricky patterns (stop / remember / regret / go on + to or -ing; risk, deserve, can’t help).',
                'Motion: “Space exploration is a waste of money.” Teams prepare (8 minutes).',
                'Debate. Each speaker must use three patterns from the sheet; the teacher notes them.',
                'Feedback on arguments and accuracy.',
            ],
            icqs: [['“Go on to” or “go on -ing” for a new stage in life?', 'Go on to.'], ['How many patterns must each speaker use?', 'Three.']],
            worksheet: {
                title: 'Pioneers debate',
                instructions: 'Complete with the correct form. Then debate.',
                sections: [
                    { heading: 'Correct form', kind: 'list', items: ['After her PhD, she went on ___ (lead) NASA’s team.', 'They risk ___ (waste) billions.', 'I regret ___ (tell) you that the mission failed.', 'We can’t help ___ (feel) inspired.', 'Explorers deserve ___ (remember).', 'It’s worth ___ (invest) in research.'] },
                ],
                answerKey: ['to lead', 'wasting', 'to tell', 'feeling', 'to be remembered', 'investing'],
            },
        },
        {
            id: 'vocabulary', title: 'App for good', focus: 'Vocabulary', languagePoint: 'Collocations: needing and giving',
            format: 'Design sprint + pitch', interaction: 'Groups of three', minutes: 30, lesson: '4B',
            aim: 'Students use collocations of need and giving to design an app that helps people.',
            prep: ['Planning sheets.'],
            language: ['be in dire need of, lend a hand, raise funds, give something back, rely on, make a donation, be in desperate need, reach out to'],
            steps: [
                'Teach collocations in context.',
                'Groups identify a group in need locally and design an app to help.',
                'Pitch for 2 minutes using six collocations.',
                'Class awards “funding” to the best app.',
            ],
            icqs: [['Who is your app for?', 'A group in need in our area.'], ['How many collocations in the pitch?', 'Six.']],
            worksheet: {
                title: 'App for good',
                instructions: 'Design an app to help people in need.',
                sections: [
                    { heading: 'Plan', kind: 'table', columns: ['', 'Our ideas'], rows: [['Who is in need?', ''], ['What do they need?', ''], ['How the app helps', ''], ['How people can give', ''], ['Name', '']] },
                    { heading: 'Collocations', kind: 'box', items: ['be in dire / desperate need of · lend a hand · raise funds · give something back · rely on · make a donation · reach out to · volunteer your time'] },
                ],
            },
        },
        {
            id: 'function', title: 'Class survey report', focus: 'Functional language', languagePoint: 'Presenting survey results',
            format: 'Survey + data presentation', interaction: 'Groups of four', minutes: 35, lesson: '4C',
            aim: 'Students collect data, interpret it and present results with precise language.',
            prep: ['Survey templates. Paper for charts.'],
            language: ['A significant majority (78%) said …', 'Just under a third …', 'A mere 5% …', 'This would suggest that …', 'Interestingly, …', 'It’s worth noting that …'],
            steps: [
                'Groups write four survey questions about money habits.',
                'Survey the class (mingle).',
                'Groups make a simple chart and prepare a 2-minute presentation with interpretation.',
                'Present. Others ask one question about the data.',
            ],
            icqs: [['How many survey questions?', 'Four.'], ['What do you include besides numbers?', 'Interpretation.']],
            worksheet: {
                title: 'Class survey report',
                instructions: 'Write questions. Collect data. Present results.',
                sections: [
                    { heading: 'Our questions', kind: 'lines', lines: 4 },
                    { heading: 'Results', kind: 'table', columns: ['Question', 'Results', 'Interpretation'], rows: [['1', '', ''], ['2', '', ''], ['3', '', ''], ['4', '', '']] },
                    { heading: 'Language', kind: 'box', items: ['a significant majority · just over / under half · a third · a mere … · the vast majority · a small minority · this suggests that … · it’s worth noting that …'] },
                ],
            },
        },
    ],
    5: [
        {
            id: 'grammar', title: 'Emphasis makeover', focus: 'Grammar', languagePoint: 'Giving emphasis: inversion, clefting, fronting, tailing',
            format: 'Rewrite + perform', interaction: 'Pairs', minutes: 25, lesson: '5A',
            aim: 'Students transform plain sentences into emphatic ones and use them in speech about first impressions.',
            prep: ['One worksheet for each pair.'],
            language: ['What struck me first was her confidence.', 'It was his accent that surprised me.', 'Little did I know we would become friends.', 'Brilliant, she was. (fronting)', 'He’s very charming, my new boss. (tailing)'],
            steps: [
                'Show one sentence transformed in four ways. Discuss the effect.',
                'Pairs rewrite the plain sentences.',
                'Each student tells a 1-minute story about a first impression with three emphatic structures.',
                'Listeners identify the structures.',
            ],
            icqs: [['How many emphatic structures in your story?', 'Three.'], ['What do listeners do?', 'Identify the structures.']],
            worksheet: {
                title: 'Emphasis makeover',
                instructions: 'Rewrite each sentence for emphasis.',
                sections: [
                    { heading: 'Rewrite', kind: 'list', items: ['Her confidence struck me first. (What …)', 'His accent surprised me. (It was …)', 'I didn’t know we would become friends. (Little …)', 'I had never met such a funny person. (Never …)', 'My boss is very charming. (tailing: …, my boss.)'] },
                ],
                answerKey: ['What struck me first was her confidence.', 'It was his accent that surprised me.', 'Little did I know (that) we would become friends.', 'Never had I met such a funny person.', 'He’s very charming, my boss.'],
            },
        },
        {
            id: 'vocabulary', title: 'Rumour mill', focus: 'Vocabulary', languagePoint: 'Spreading misinformation; participle clauses',
            format: 'Whisper chain + fact-check', interaction: 'Teams of five', minutes: 20, lesson: '5B',
            aim: 'Students learn misinformation vocabulary and analyse how a message changes.',
            prep: ['Cut up rumour cards.'],
            language: ['go viral, take something at face value, a misleading headline, debunk, fact-check, spread like wildfire, an unverified source', 'Having heard the rumour, she shared it immediately.'],
            steps: [
                'Teach vocabulary.',
                'Teams whisper a detailed rumour down the line. The last person writes it.',
                'Compare with the original. Discuss what changed, using the vocabulary.',
                'Teams write three tips for stopping misinformation, each starting with a participle clause.',
            ],
            icqs: [['Who writes the rumour?', 'The last person.'], ['How do the tips start?', 'With a participle clause.']],
            worksheet: {
                title: 'Rumour mill',
                instructions: 'Pass the rumour. Then fact-check it.',
                sections: [
                    { heading: 'Rumour cards (cut up)', kind: 'cards', items: ['A famous singer, seen at the airport on Tuesday with two dogs and a red suitcase, is secretly moving to Iceland to open a bakery.', 'The school will close for two weeks in March because a rare bird has built a nest in the heating system.'] },
                    { heading: 'Our tips', kind: 'lines', lines: 3 },
                ],
            },
        },
        {
            id: 'function', title: 'Persuade us in 90 seconds', focus: 'Functional language', languagePoint: 'Persuasive techniques in presentations',
            format: 'Short presentations', interaction: 'Groups of four', minutes: 30, lesson: '5C',
            aim: 'Students use rhetorical devices to persuade an audience to try something new.',
            prep: ['Planning sheets. Timer.'],
            language: ['Have you ever wondered why …?', 'Imagine waking up every morning …', 'It’s simple, it’s cheap, and it works. (rule of three)', 'Not … but …', 'Let me leave you with one thought.'],
            steps: [
                'Teach rhetorical devices with examples.',
                'Each student chooses something they want others to try (a hobby, app, food).',
                'Prepare a 90-second talk with three devices.',
                'Present in groups. Listeners say if they’re persuaded and which device worked best.',
            ],
            icqs: [['How long is the talk?', '90 seconds.'], ['How many rhetorical devices?', 'Three.']],
            worksheet: {
                title: 'Persuade us in 90 seconds',
                instructions: 'Plan a persuasive talk with three devices.',
                sections: [
                    { heading: 'Devices', kind: 'box', items: ['rhetorical question · rule of three · contrast (not … but …) · vivid imagery (Imagine …) · personal anecdote · statistics · strong ending'] },
                    { heading: 'Plan', kind: 'table', columns: ['Part', 'Notes', 'Device'], rows: [['Hook', '', ''], ['Main point', '', ''], ['Evidence', '', ''], ['Close', '', '']] },
                ],
            },
        },
    ],
    6: [
        {
            id: 'grammar', title: 'Classics retold', focus: 'Grammar', languagePoint: 'Narrative tenses review',
            format: 'Group retelling', interaction: 'Groups of three', minutes: 25, lesson: '6A',
            aim: 'Students retell a classic story using the full range of narrative tenses, including passive and perfect continuous forms.',
            prep: ['Cut up classic plot cards.'],
            language: ['Elizabeth had been misjudging Darcy all along.', 'By the time the letter arrived, she had already been told the truth.', 'While she was travelling, she was being watched.', 'Little did she know …'],
            steps: [
                'Review narrative tenses incl. past perfect continuous and narrative passives.',
                'Groups retell a classic in a modern setting (e.g. Romeo and Juliet on social media).',
                'Their retelling must include six different narrative forms.',
                'Groups perform; others identify the original story and forms used.',
            ],
            icqs: [['How many different narrative forms?', 'Six.'], ['What setting?', 'A modern one.']],
            worksheet: {
                title: 'Classics retold',
                instructions: 'Retell a classic in a modern setting.',
                sections: [
                    { heading: 'Classic plot cards (cut up)', kind: 'cards', items: ['Romeo and Juliet', 'Cinderella', 'Pride and Prejudice', 'The Odyssey', 'Frankenstein', 'Sherlock Holmes: a missing diamond'] },
                    { heading: 'Narrative forms checklist', kind: 'table', columns: ['Form', '✓'], rows: [['past simple', ''], ['past continuous', ''], ['past perfect', ''], ['past perfect continuous', ''], ['narrative passive', ''], ['would / was going to (future in the past)', '']] },
                ],
            },
        },
        {
            id: 'vocabulary', title: 'Playlist for space', focus: 'Vocabulary', languagePoint: 'Reacting to poetry and song; adverbials',
            format: 'Group negotiation', interaction: 'Groups of four', minutes: 25, lesson: '6B',
            aim: 'Students describe their reactions to music and lyrics with rich vocabulary and adverbials.',
            prep: ['Students choose a song or poem in advance (any language). Planning sheets.'],
            language: ['It’s hauntingly beautiful.', 'The lyrics really resonate with me.', 'It never fails to lift my spirits.', 'Strangely enough, it makes me feel nostalgic.', 'Frankly, it’s a bit overrated.'],
            steps: [
                'Teach reaction vocabulary and comment adverbials (frankly, admittedly, strangely enough).',
                'Each student presents one song or poem for a playlist going to space (30 seconds).',
                'The group must agree on a final playlist of three.',
                'Groups present their playlist and justify it.',
            ],
            icqs: [['How many songs in the final playlist?', 'Three.'], ['How long is each presentation?', '30 seconds.']],
            worksheet: {
                title: 'Playlist for space',
                instructions: 'Present your song. Agree on three for the playlist.',
                sections: [
                    { heading: 'Reaction vocabulary', kind: 'box', items: ['haunting · uplifting · poignant · catchy · melancholic · evocative · resonate with · give me goosebumps · lift my spirits · bring back memories'] },
                    { heading: 'Adverbials', kind: 'box', items: ['frankly · admittedly · strangely enough · undoubtedly · to my surprise · interestingly'] },
                    { heading: 'Our playlist', kind: 'lines', lines: 3 },
                ],
            },
        },
        {
            id: 'function', title: 'Journey tales round-robin', focus: 'Functional language', languagePoint: 'Telling an anecdote; travel collocations',
            format: 'Round-robin storytelling', interaction: 'Groups of four', minutes: 20, lesson: '6C',
            aim: 'Students tell lively travel anecdotes with informal narrative phrases and collocations.',
            prep: ['Cut up journey prompt cards.'],
            language: ['So, picture this: …', 'Long story short, …', 'And then, out of nowhere, …', 'I kid you not, …', 'breathtaking scenery, a gruelling journey, a hair-raising experience, off the beaten track'],
            steps: [
                'Teach informal anecdote phrases and travel collocations.',
                'Each student tells a 2-minute journey anecdote (real or from a prompt).',
                'Listeners must react naturally and ask one follow-up question.',
                'Group picks the best anecdote; it’s retold to the class.',
            ],
            icqs: [['How long is each anecdote?', 'Two minutes.'], ['What must listeners do?', 'React and ask one follow-up question.']],
            worksheet: {
                title: 'Journey tales round-robin',
                instructions: 'Tell a journey anecdote with the phrases.',
                sections: [
                    { heading: 'Prompt cards (cut up)', kind: 'cards', items: ['a train journey that went wrong', 'the most beautiful place you’ve travelled through', 'getting lost abroad', 'a journey with a stranger', 'a hair-raising flight', 'a trip off the beaten track'] },
                    { heading: 'Phrases', kind: 'box', items: ['So, picture this … · Long story short … · Out of nowhere … · I kid you not … · You won’t believe what happened next …'] },
                ],
            },
        },
    ],
    7: [
        {
            id: 'grammar', title: 'Ellipsis editors', focus: 'Grammar', languagePoint: 'Omitting words (ellipsis and substitution)',
            format: 'Dialogue editing + performance', interaction: 'Pairs', minutes: 20, lesson: '7A',
            aim: 'Students make dialogue natural by omitting and substituting words.',
            prep: ['One worksheet for each pair.'],
            language: ['“Coming tonight?” “Might do.”', '“Did you decide?” “I think so.” / “I hope not.”', 'I wanted to call, but I didn’t get round to it.', 'He said he’d help, and he did.', 'Sounds good. / Not sure.'],
            steps: [
                'Show a very formal, wordy dialogue. Students say why it sounds unnatural.',
                'Pairs edit the dialogue with ellipsis and substitution (so, not, do, to).',
                'Pairs perform the natural version.',
                'Pairs write their own short decision dialogue using six omissions.',
            ],
            icqs: [['What do you do to the dialogue?', 'Make it more natural by omitting / substituting words.'], ['How many omissions in your own dialogue?', 'Six.']],
            worksheet: {
                title: 'Ellipsis editors',
                instructions: 'Make the dialogue natural.',
                sections: [
                    { heading: 'Wordy dialogue', kind: 'box', items: ['A: Are you coming to the party tonight?', 'B: I might come to the party tonight. I am not sure that I will come.', 'A: Have you decided what to wear?', 'B: I think that I have decided what to wear. I am going to wear my blue jacket, if I can find my blue jacket.', 'A: Do you want me to give you a lift?', 'B: Yes, I would like you to give me a lift, if you don’t mind giving me a lift.'] },
                    { heading: 'Our natural version', kind: 'lines', lines: 6 },
                ],
                answerKey: ['A: Coming tonight? B: Might do. Not sure. A: Decided what to wear? B: I think so — my blue jacket, if I can find it. A: Want a lift? B: Yes, please, if you don’t mind.'],
            },
        },
        {
            id: 'vocabulary', title: 'Dilemma idioms', focus: 'Vocabulary', languagePoint: 'Idioms for choices; connotation',
            format: 'Dilemma discussion', interaction: 'Groups of three', minutes: 20, lesson: '7A',
            aim: 'Students learn idioms about choices and use them to discuss real dilemmas.',
            prep: ['Cut up dilemma cards.'],
            language: ['sit on the fence, weigh up the options, bite the bullet, be spoilt for choice, keep your options open, have second thoughts, a no-brainer, be torn between'],
            steps: [
                'Teach the idioms. Discuss connotation: is “sitting on the fence” positive or negative?',
                'Groups discuss dilemma cards using at least four idioms each.',
                'Each group shares the hardest dilemma and their decision.',
            ],
            icqs: [['How many idioms each?', 'At least four.'], ['What do you share with the class?', 'The hardest dilemma and our decision.']],
            worksheet: {
                title: 'Dilemma idioms',
                instructions: 'Discuss the dilemmas with idioms.',
                sections: [
                    { heading: 'Dilemma cards (cut up)', kind: 'cards', items: ['A dream job abroad vs staying near your ageing parents', 'A well-paid boring job vs a low-paid exciting one', 'Buying a house now vs travelling for a year', 'Telling a friend a hard truth vs keeping quiet', 'Studying what you love vs what pays well'] },
                    { heading: 'Idioms', kind: 'box', items: ['sit on the fence · weigh up the options · bite the bullet · be spoilt for choice · keep your options open · have second thoughts · a no-brainer · be torn between'] },
                ],
            },
        },
        {
            id: 'function', title: 'Oppose and defend', focus: 'Functional language', languagePoint: 'Hedging an opinion and expressing reservations',
            format: 'Statement duels', interaction: 'Pairs', minutes: 20, lesson: '7C',
            aim: 'Students hedge opinions and express reservations diplomatically.',
            prep: ['Cut up statement cards about urban animals and city life.'],
            language: ['I’d be inclined to think that …', 'It could be argued that …', 'To some extent, yes, but …', 'I have my reservations about …', 'I’m not altogether convinced.', 'There may be some truth in that, however …'],
            steps: [
                'Teach hedging and reservation phrases.',
                'A defends a statement for one minute with hedging; B expresses reservations.',
                'Swap with a new card.',
                'Feedback: which phrases sounded most diplomatic?',
            ],
            icqs: [['Who defends the statement?', 'A.'], ['Strong or hedged opinions?', 'Hedged.']],
            worksheet: {
                title: 'Oppose and defend',
                instructions: 'Defend with hedging. Respond with reservations.',
                sections: [
                    { heading: 'Statement cards (cut up)', kind: 'cards', items: ['Cities should reintroduce wild animals like beavers and wolves.', 'Feeding birds in cities does more harm than good.', 'Pets should be banned from city flats.', 'Urban foxes are a public health risk.', 'Every city should have a rewilding zone.'] },
                ],
            },
        },
    ],
    8: [
        {
            id: 'grammar', title: 'Shout-out awards', focus: 'Grammar', languagePoint: 'Noun phrases',
            format: 'Award nominations', interaction: 'Pairs, then whole class', minutes: 25, lesson: '8A',
            aim: 'Students build long, precise noun phrases to describe people who deserve recognition.',
            prep: ['Award category cards.'],
            language: ['a remarkably determined 60-year-old long-distance swimmer from Wales', 'a teacher whose patience knows no limits', 'the first person in her family to go to university', 'a man with an extraordinary ability to make people laugh'],
            steps: [
                'Show how noun phrases expand (pre-modifiers, post-modifiers, relative and infinitive clauses).',
                'Pairs choose a real person and write a nomination with three complex noun phrases.',
                'Read nominations aloud at the “award ceremony”.',
                'Class votes for the most moving nomination.',
            ],
            icqs: [['Real or imaginary person?', 'Real.'], ['How many complex noun phrases?', 'Three.']],
            worksheet: {
                title: 'Shout-out awards',
                instructions: 'Expand the noun phrases. Then write a nomination.',
                sections: [
                    { heading: 'Expand', kind: 'list', items: ['a swimmer → a remarkably …', 'a teacher → a teacher whose …', 'a woman → the first woman to …', 'a volunteer → a tireless volunteer with …'] },
                    { heading: 'Award categories (cut up)', kind: 'cards', items: ['Unsung hero', 'Most inspiring teacher', 'Never gave up', 'Kindest neighbour', 'Bravest decision'] },
                    { heading: 'Our nomination', kind: 'lines', lines: 4 },
                ],
            },
        },
        {
            id: 'vocabulary', title: 'Mystery sensations', focus: 'Vocabulary', languagePoint: 'Sensations and reactions; uses of will and would',
            format: 'Mystery boxes (sensory)', interaction: 'Groups of four', minutes: 20, lesson: '8B',
            aim: 'Students describe sensations precisely and use will / would for habits and characteristic behaviour.',
            prep: ['Bags with textures / smells (sandpaper, velvet, lemon, coffee beans, ice). Or picture cards.'],
            language: ['It feels gritty / velvety / slimy.', 'It has a pungent / soothing smell.', 'It sends shivers down my spine.', 'My grandmother would always smell of lavender. (past habit)', 'He will insist on playing loud music. (annoying habit)'],
            steps: [
                'Teach sensation adjectives and reaction verbs (wince, shiver, flinch, cringe).',
                'Students feel / smell items without looking and describe them precisely; others guess.',
                'Groups discuss sensory memories using would for past habits.',
            ],
            icqs: [['Can you look in the bag?', 'No.'], ['“Would” here is for …?', 'Past habits.']],
            worksheet: {
                title: 'Mystery sensations',
                instructions: 'Describe the item precisely. Then share a sensory memory.',
                sections: [
                    { heading: 'Vocabulary', kind: 'box', items: ['gritty · velvety · slimy · prickly · silky · pungent · soothing · acrid · tingling · piercing · wince · shiver · flinch · cringe'] },
                    { heading: 'Memory prompts', kind: 'list', items: ['A smell that takes you back to childhood', 'A sound that makes you cringe', 'A texture you can’t stand', 'A taste you associate with a person'] },
                ],
            },
        },
        {
            id: 'function', title: 'Healthy workplace proposal', focus: 'Functional language', languagePoint: 'Explaining the purpose and benefit of something',
            format: 'Group proposal + decision', interaction: 'Groups of four', minutes: 30, lesson: '8C',
            aim: 'Students explain the purpose and benefits of proposals and make a group decision.',
            prep: ['Cut up proposal cards with budget costs.'],
            language: ['The aim of this is to …', 'This would enable staff to …', 'The main benefit is that …', 'This is designed to …', 'In the long run, it would …', 'so that / in order to'],
            steps: [
                'Each student gets a proposal card and explains its purpose and benefits (1 minute).',
                'The group has a limited budget and must choose two proposals.',
                'Groups present their choice and justify it with purpose / benefit language.',
            ],
            icqs: [['How many proposals can you choose?', 'Two.'], ['What limits your choice?', 'The budget.']],
            worksheet: {
                title: 'Healthy workplace proposal',
                instructions: 'Explain your proposal. Choose two within the budget ($50,000).',
                sections: [
                    { heading: 'Proposal cards (cut up)', kind: 'cards', items: ['Quiet room for meditation — $15,000', 'Free healthy lunches — $35,000', 'Four-day week trial — $0 (but risk to productivity)', 'Standing desks for all — $20,000', 'Mental health days (5 per year) — $25,000', 'On-site gym — $45,000'] },
                    { heading: 'Our decision', kind: 'lines', lines: 3 },
                ],
            },
        },
    ],
};
