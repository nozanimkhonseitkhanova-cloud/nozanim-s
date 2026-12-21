import type { Book } from './types';
import { unit } from './outline';
import { academyStars } from './books-academy-stars';
import { project } from './books-project';

// Unit outlines follow the Scope and Sequence pages of Pearson's Speakout 3rd Edition
// (A1, A2, A2+, B1, B1+, B2 and C1-C2). Each lesson line is "code | title | grammar/function | vocabulary".
// The B2+ outline could not be checked against Pearson's contents page (only lesson 1A was confirmed),
// so that book is marked verified: false and the dashboard says so.


const speakout: Book[] = [
    {
        slug: 'a1', series: 'speakout', level: 'A1', name: 'Speakout A1 (Beginner)', cefr: 'A1', verified: true,
        units: [
            unit(1, 'welcome!', 'Where are you from?', [
                '1A | Hello | Present simple be: I, you | Hello and goodbye; countries and nationalities',
                '1B | Two jobs | Present simple be: he, she, it | Jobs',
                '1C | Checking in | How to … ask and answer simple questions | The alphabet',
                '1D | What’s your name? | Singular and plural nouns; a, an; have, has | Common objects',
            ]),
            unit(2, 'people', 'Where are you now?', [
                '2A | Where are they? | Present simple be: we, you, they | Numbers 11–100; common adjectives',
                '2B | Family and friends | Possessive adjectives | Family; people',
                '2C | Small talk | How to … have short conversations | Feelings',
                '2D | Best Home Cook | wh- questions + be |',
            ]),
            unit(3, 'things', 'What’s your favourite thing?', [
                '3A | Favourites | Possessive ’s | Things; colours',
                '3B | What’s on your desk? | Present simple have + yes/no questions | Desk objects',
                '3C | How much is it? | How to … shop for clothes | Clothes',
                '3D | Shopping | Likes, dislikes and opinions | Shops',
            ]),
            unit(4, 'every day', 'What’s your favourite meal of the day?', [
                '4A | Time for lunch! | Adverbs of frequency | Food and drink',
                '4B | A day in the life | Present simple: regular verbs (he, she, it) | Everyday activities; telling the time',
                '4C | Can I have … ? | How to … order in a café | Café words',
                '4D | Earth From Space | Present simple: yes/no questions (he, she, it) |',
            ]),
            unit(5, 'action', 'Tell me about your job.', [
                '5A | Good colleagues | Object pronouns | Common verbs',
                '5B | Yes, I can! | can for ability | Verbs of ability',
                '5C | Can you help me? | How to … make requests and offers | Common adjectives',
                '5D | Birthday! | Ordinal numbers; dates | Months',
            ]),
            unit(6, 'where?', 'Where are you and what can you see?', [
                '6A | Lost | Prepositions of place | Rooms and furniture',
                '6B | A great place to live | there is, there are | Places in town',
                '6C | Where are you? | How to … ask where a place is | Places in town; signs in buildings',
                '6D | The Travel Show | the |',
            ]),
            unit(7, 'healthy lives', 'Do you eat healthy food?', [
                '7A | The little things | Present simple: wh- questions | Everyday activities',
                '7B | Heroes | was, were | Common adjectives',
                '7C | What’s wrong? | How to … say you’re not well | Parts of the body',
                '7D | Focus on fitness | Imperatives | Sports and exercise',
            ]),
            unit(8, 'time out', 'How was your last holiday?', [
                '8A | Weekend break | Past simple: regular verbs | Common verbs',
                '8B | Going out, staying in | Past simple: irregular verbs | Free-time activities; time phrases',
                '8C | A ticket to … ? | How to … buy a travel ticket | Transport and tickets',
                '8D | Kodo drummers | want, would like |',
            ]),
        ],
    },
    {
        slug: 'a2', series: 'speakout', level: 'A2', name: 'Speakout A2 (Elementary)', cefr: 'A2', verified: true,
        units: [
            unit(1, 'me and you', 'Who are you?', [
                '1A | Hi! | Present simple: I, you, we, they | Jobs and studies',
                '1B | Same but different | Present simple: he, she, it | Common verb phrases',
                '1C | Let’s meet. | How to … make suggestions | Adjectives for feelings; time phrases',
                '1D | Family and friends | Possessive ’s, s’ | Family',
            ]),
            unit(2, 'lifestyle', 'What food do you like and dislike?', [
                '2A | Can’t live without it | Countable and uncountable nouns; a, an, some, any | Food and drink',
                '2B | Your lifestyle and you | Adverbs and phrases of frequency | Everyday activities',
                '2C | Eating out | How to … order a meal in a restaurant | Restaurant words',
                '2D | The Indian Relay | like, hate, love + -ing |',
            ]),
            unit(3, 'home', 'Do you ever have visitors staying in your home?', [
                '3A | Come in. | this, that, these, those; here, there | Rooms and furniture',
                '3B | Too much stuff | have got | Common adjectives',
                '3C | What can I bring? | How to … make invitations and offers | Social phrases',
                '3D | Your neighbourhood | there is, there are |',
            ]),
            unit(4, 'this world', 'Do you enjoy quizzes?', [
                '4A | What a decade! | Past simple of be: was, were | Time phrases and dates',
                '4B | Life in numbers | how much, how many; how + adjective | Amounts; numbers',
                '4C | Where can I get …? | How to … get help in shops | Shops and shopping',
                '4D | Sakura time | should, shouldn’t; imperatives | Weather and seasons',
            ]),
            unit(5, 'the past', 'When you were a child, what was your favourite thing?', [
                '5A | Then and now | Past simple: regular verbs | Time phrases',
                '5B | What went wrong? | Past simple: irregular verbs; wh- questions | Life events',
                '5C | Sorry I’m late. | How to … apologise and make excuses | Excuses; saying the time',
                '5D | My weekend was … | Adjectives and modifiers |',
            ]),
            unit(6, 'out and about', 'Where do you spend time when you are in town?', [
                '6A | Meet me in town. | Present continuous | Clothes and appearance',
                '6B | My way | Comparative adjectives | Common adjectives; transport collocations',
                '6C | Getting around | How to … give directions | Places',
                '6D | Cities: nature’s new wild | Prepositions and adverbs of movement |',
            ]),
            unit(7, 'work', 'What job would you most like to do?', [
                '7A | Odd jobs | Articles: a, an, the, zero | Skills and qualities',
                '7B | An extra day | Present simple and present continuous | Phrasal verbs',
                '7C | I’m calling to check … | How to … phone for information | Phoning',
                '7D | Would you like to …? | Verbs and to infinitive |',
            ]),
            unit(8, 'travellers', 'What place in the world would you most like to visit?', [
                '8A | Trip advice | Superlative adjectives | Describing places',
                '8B | Surprise travel | be going to | Travel activities',
                '8C | At a hotel | How to … make requests and offers in a hotel | Hotel language; hotel rooms',
                '8D | Arctic Academy | Adverbs of manner |',
            ]),
        ],
    },
    {
        slug: 'a2-plus', series: 'speakout', level: 'A2+', name: 'Speakout A2+ (Pre-Intermediate)', cefr: 'A2+', verified: true,
        units: [
            unit(1, 'my life', 'Where were you born and where do you live now?', [
                '1A | Something in common | Questions | Common verbs; everyday activities',
                '1B | Nice job | Present simple and continuous | Job phrases; jobs',
                '1C | You can do it! | How to … encourage people | Feelings',
                '1D | I love cooking! | Verb + -ing form |',
            ]),
            unit(2, 'help', 'What’s your favourite animal?', [
                '2A | To the rescue! | Past simple and continuous | Animals',
                '2B | Oops! | Definite article: the | Air travel; at the airport',
                '2C | How can I help? | How to … make and accept offers | Actions',
                '2D | Difficult situations | all, some, both, none of them |',
            ]),
            unit(3, 'learn', 'What do you like reading?', [
                '3A | A helping hand | have to, don’t have to, can’t | Knowing, understanding and thinking; school subjects',
                '3B | I saw it on TV | Subject and object questions | Positive adjectives',
                '3C | Life hacks | How to … give instructions and check understanding | Location, position and movement',
                '3D | School rules | had to, didn’t have to, couldn’t |',
            ]),
            unit(4, 'try this', 'When was the last time you tried something new?', [
                '4A | I’ve never … | Present perfect simple (1) | Irregular past participles',
                '4B | World record | Comparatives and superlatives | Travel; travel phrases',
                '4C | The perfect gift | How to … make suggestions and recommendations | Giving gifts',
                '4D | A taste of the Bayous | Verbs of sensation + adjective or like |',
            ]),
            unit(5, 'things', 'Do you collect anything?', [
                '5A | Lucky find | Possessive pronouns; whose | Money and value',
                '5B | The world of ‘slow’ | Quantifiers | Countable and uncountable nouns',
                '5C | It’s the best! | How to … talk about a product | Common adjectives',
                '5D | Can you lend me your … ? | Verbs with two objects |',
            ]),
            unit(6, 'fit and well', 'Do you prefer playing sport or watching sport?', [
                '6A | Sport for all | Adverbs of frequency and manner | Sports collocations: play, do, go',
                '6B | Stressed! | Present perfect simple (2) | Physical actions',
                '6C | How do you feel? | How to … talk about health problems | Health and illness; the body and symptoms',
                '6D | Driven: The Billy Monger Story | be + adjective + to infinitive |',
            ]),
            unit(7, 'downtime', 'What did you do last weekend?', [
                '7A | Where shall we go? | Present continuous for future; other future forms | Going out and staying in',
                '7B | Takeaway | Indefinite pronouns: someone, nothing, anywhere | Eating out and eating in; containers',
                '7C | At the exhibition | How to … ask for and give permission | Permission',
                '7D | Nice picture! | Adverbial and prepositional phrases |',
            ]),
            unit(8, 'tomorrow', 'What kind of things do you use your phone for?', [
                '8A | Blue-sky thinking | will for predictions | Change',
                '8B | Hopes and dreams | First conditional | Attitudes',
                '8C | Go green | How to … check information | The environment',
                '8D | Tomorrow’s Food | Word building: nouns to adjectives |',
            ]),
        ],
    },
    {
        slug: 'b1', series: 'speakout', level: 'B1', name: 'Speakout B1 (Intermediate)', cefr: 'B1', verified: true,
        units: [
            unit(1, 'people', 'How would your friends describe you?', [
                '1A | Who are you? | Present simple and continuous; state verbs; adverbs of frequency | People and relationships; personality adjectives',
                '1B | Good people | Verb patterns | Jobs; work',
                '1C | Let’s talk! | How to … start and end a conversation; keep a conversation going | Conversation topics',
                '1D | Lifestyle | Modifiers |',
            ]),
            unit(2, 'tale tellers', 'Tell me about a happy memory.', [
                '2A | What happened? | Narrative tenses | Adjectives for feelings; -ed/-ing adjectives',
                '2B | Storytelling | Past simple and present perfect | Story words; types of film',
                '2C | A likely story | How to … apologise and give reasons | Collocations with get and make',
                '2D | The story of a place | Prepositions of time |',
            ]),
            unit(3, 'questions', 'What things are you curious about and why?', [
                '3A | Facts and figures | Question forms | Knowledge; verbs and nouns',
                '3B | Decisions | Future plans and intentions | Decisions',
                '3C | Can I ask you … ? | How to … make polite inquiries | Facilities; places in a city',
                '3D | What matters most? | Phrasal verbs |',
            ]),
            unit(4, 'winners', 'Have you ever won anything?', [
                '4A | Success | Modals for rules and advice | Success',
                '4B | First! | Articles | Technology collocations; suffixes',
                '4C | Taking part | How to … explain rules and procedures | Sports and games',
                '4D | Top Gear: Nepal | Present perfect + superlative |',
            ]),
            unit(5, 'news', 'How do you get your news?', [
                '5A | Fake news | Relative clauses | News and social media',
                '5B | Newsmakers | Reported speech | Social issues; the environment',
                '5C | Good news | How to … give and respond to personal news | Events and occasions',
                '5D | The future of news | will, might and be going to for predictions |',
            ]),
            unit(6, 'creators', 'What creative things do you do?', [
                '6A | The two Pablos | used to | The arts: people, places, things',
                '6B | Be creative | Comparatives and superlatives | Creativity: word building',
                '6C | Why do you think that? | How to … ask for and give opinions and reasons | Extreme adjectives',
                '6D | An artist at work | Present perfect + for, since and yet |',
            ]),
            unit(7, 'travel', 'Where do you feel happiest?', [
                '7A | Good tourists | First and second conditionals | Travel and tourism',
                '7B | Globetrotters | Quantifiers | New experiences; the natural world',
                '7C | You must see … ! | How to … make and respond to recommendations | Describing places',
                '7D | Go solo? | Reflexive pronouns |',
            ]),
            unit(8, 'know-how', 'Are you good or bad at fixing things?', [
                '8A | Doers and dreamers | can, could, be able to | Practical abilities; phrasal verbs',
                '8B | Video everywhere | Active and passive | Video collocations; technology',
                '8C | Help! | How to … describe a problem and make recommendations | Technical problems',
                '8D | A gifted learner | -ing form |',
            ]),
        ],
    },
    {
        slug: 'b1-plus', series: 'speakout', level: 'B1+', name: 'Speakout B1+ (Intermediate Plus)', cefr: 'B1+', verified: true,
        units: [
            unit(1, 'me & mine', 'What’s the best present you’ve ever received?', [
                '1A | The story of me | Narrative tenses | Describing possessions; materials',
                '1B | Less is more? | Verb patterns | Personal preferences',
                '1C | Don’t forget to … | How to … leave phone messages | Phrasal verbs: housework',
                '1D | Your gadgets | except for, apart from, (not) even |',
            ]),
            unit(2, 'behaviour', 'What good habits do you have?', [
                '2A | Change of habit | Present perfect continuous | Making changes',
                '2B | People pleaser | Relative clauses | Collocations: feelings and behaviour',
                '2C | That’s annoying! | How to … talk about things that annoy you | Pet hates',
                '2D | Planet Earth II: Jungles | — |',
            ]),
            unit(3, 'working life', 'Where do you prefer to work or study?', [
                '3A | Working from home | Conditional structures: unless, even if, in case (of) | Work phrases',
                '3B | Gig work | Necessity, obligation and permission | Work',
                '3C | Good question | How to … take part in an interview | Personality adjectives; negative prefixes',
                '3D | This or that? | Expressing preferences |',
            ]),
            unit(4, 'fact or fiction', 'Do you prefer true stories or fiction?', [
                '4A | Hoax! | Past plans and intentions | Truth and lies',
                '4B | Documentary | Indirect and negative questions | Films and film-making',
                '4C | News | How to … talk about the news | News headlines',
                '4D | Fake friends | — |',
            ]),
            unit(5, 'consumer', 'When was the last time you had a problem with a product?', [
                '5A | The customer is always right? | Clauses of purpose: to, so as to, in order to, so that | Personality adjectives',
                '5B | Too good to be true | Comparative and superlative structures | Advertising; money',
                '5C | Which should I buy? | How to … summarise information from different sources | Describing products',
                '5D | I do it myself | Causative have and get; reflexive pronouns |',
            ]),
            unit(6, 'places', 'What’s your favourite city?', [
                '6A | In the city | so and such | Areas of a city',
                '6B | Great journeys | be/get used to | Challenges; idioms',
                '6C | City transport | How to … ask for and confirm information | City transport',
                '6D | A city of tomorrow | — |',
            ]),
            unit(7, 'connect', 'What’s your favourite word?', [
                '7A | Mix-up | Reported speech | Reporting verbs; ways of speaking',
                '7B | Oversharing | Passives | Computer use; internet words',
                '7C | Conversation savers | How to … keep a conversation going | Adverbs',
                '7D | A good communicator | Avoiding repetition: so, to, not, be |',
            ]),
            unit(8, 'wisdom', 'What’s the best piece of advice you’ve ever been given?', [
                '8A | Wise words | Third conditional and should have | Phrases of advice',
                '8B | Life lessons | would | Learning; phrasal verbs',
                '8C | One thing I know … | How to … give a presentation | Presenting',
                '8D | Dragons’ Den | — |',
            ]),
        ],
    },
    {
        slug: 'b2', series: 'speakout', level: 'B2', name: 'Speakout B2 (Upper-Intermediate)', cefr: 'B2', verified: true,
        units: [
            unit(1, 'identity', 'Who do you take after in your family?', [
                '1A | My ID | Present perfect simple and continuous | Personality adjectives; suffixes',
                '1B | Memory | Infinitive and -ing forms | Collocations and idioms: memory',
                '1C | I’d much rather … | How to … express personal preferences | Emotions and feelings',
                '1D | Personality | while, whereas and whilst |',
            ]),
            unit(2, 'different worlds', 'What impact does social media have on your life?', [
                '2A | Real or virtual? | Future probability | Science and technology; word families',
                '2B | Closer to nature | Quantifiers | Nature',
                '2C | Amazing lives | How to … speculate | Lifestyle adjectives',
                '2D | The time traveller | — | Extreme adjectives',
            ]),
            unit(3, 'showtime', 'What live events or performances do you enjoy?', [
                '3A | Festival | Relative clauses | Festivals; the environment',
                '3B | Performers | Cleft sentences | Phrasal verbs: performing; communication',
                '3C | Binge-watch | How to … use vague language | Film and TV',
                '3D | Music lover? | do and did for emphasis |',
            ]),
            unit(4, 'lifestyle', 'Name one change you could make to improve your health.', [
                '4A | Making changes | Future continuous and future perfect | Health and lifestyle; illness and treatment',
                '4B | Sleep | Passives | Sleep',
                '4C | Keep moving | How to … express agreement and disagreement | Exercise; sport: motivation and benefits',
                '4D | Ancient traditions | — | Phrases related to time',
            ]),
            unit(5, 'work', 'Which professions do you admire and why?', [
                '5A | First day! | Past perfect simple and continuous | Time expressions',
                '5B | Change of plan | Past plans and intentions | Work and careers',
                '5C | You’re on mute! | How to … describe problems and suggest solutions | Video conference calls',
                '5D | Are you a team player? | Non-defining relative clauses for comments |',
            ]),
            unit(6, 'psychology', 'What things do you never find the time to get done?', [
                '6A | Pay attention! | Necessity, prohibition and permission | Prefixes',
                '6B | Quiet | Reported orders, requests and advice | Reporting verbs',
                '6C | Here’s my advice | How to … ask for advice and give advice tactfully | Collocations with get and take',
                '6D | Would I lie to you? | — | Fillers',
            ]),
            unit(7, 'talent', 'Do you have any hidden talents?', [
                '7A | An unexpected passion | Past modals of deduction | Compound adjectives; chance',
                '7B | I wish! | wish, if only, should have | Idioms: regrets',
                '7C | Let me explain | How to … describe a process | Phrasal verbs: explaining',
                '7D | Hard work or talent? | Adverbials of concession |',
            ]),
            unit(8, 'community', 'What does ‘community’ mean to you?', [
                '8A | A new way of living | Participle clauses | Collocations with go, have and make; homes',
                '8B | If the world … | Conditionals with conjunctions | World issues',
                '8C | Online communities | How to … develop an argument | Prepositional phrases',
                '8D | Second shot | — | Phrases with get',
            ]),
        ],
    },
    {
        slug: 'b2-plus', series: 'speakout', level: 'B2+', name: 'Speakout B2+ (Upper-Intermediate Plus)', cefr: 'B2+', verified: false,
        note: 'The B2+ unit titles and lessons here could not be checked against Pearson’s contents page (only lesson 1A was confirmed). Check them against your copy of the book before using them.',
        units: [
            unit(1, 'connections', 'How did you meet your best friend?', [
                '1A | New friends | Describing past and present habits | Relationships; phrasal verbs: friendships',
                '1B | Shared interests | Cleft sentences for emphasis | Hobbies and interests',
                '1C | Small talk, big impact | How to … show interest and keep a conversation going | Conversation phrases',
            ]),
            unit(2, 'discovery', 'What’s the most amazing discovery of the last 100 years?', [
                '2A | Breakthroughs | Future continuous and future perfect | Science collocations',
                '2B | Explorers | Narrative tenses, past perfect continuous | Exploration',
                '2C | Just a theory | How to … speculate and hypothesise | Certainty and doubt',
            ]),
            unit(3, 'stories', 'What’s the best story you’ve ever heard?', [
                '3A | Urban legends | Past modals of deduction | Phrasal verbs: stories',
                '3B | Plot twist | Participle clauses | Books and films',
                '3C | You won’t believe this | How to … tell an anecdote | Reacting to stories',
            ]),
            unit(4, 'ambition', 'What’s your biggest ambition?', [
                '4A | Career paths | Modals of obligation: past and present | Idioms: work',
                '4B | Against the odds | Mixed conditionals | Success and failure',
                '4C | Let’s make a deal | How to … negotiate | Negotiating',
            ]),
            unit(5, 'society', 'What would you change about your town?', [
                '5A | Fair play | Passives; have/get something done | Collocations: social issues',
                '5B | Change makers | Reporting verbs and patterns | Campaigning',
                '5C | Make your case | How to … persuade and present an argument | Persuasive language',
            ]),
            unit(6, 'mind and body', 'What do you do to relax?', [
                '6A | Habits of mind | wish, if only, it’s time | Idioms: health and feelings',
                '6B | Food for thought | Quantifiers and determiners | Food and nutrition',
                '6C | Tactful advice | How to … give advice tactfully | Softening language',
            ]),
            unit(7, 'media', 'Where do you get your news from?', [
                '7A | Headlines | Inversion after negative adverbials | Phrasal verbs: media',
                '7B | Influencers | Relative clauses with prepositions | Social media',
                '7C | I’m not so sure | How to … express doubt and disagree politely | Hedging',
            ]),
            unit(8, 'the future of us', 'What will life be like in 2050?', [
                '8A | Tomorrow’s world | Future in the past; was going to, was about to | Word formation',
                '8B | Big ideas | Emphatic structures: what, all, the thing is | Innovation',
                '8C | The pitch | How to … pitch an idea | Presenting and pitching',
            ]),
        ],
    },
    {
        slug: 'c1-c2', series: 'speakout', level: 'C1–C2', name: 'Speakout C1–C2 (Advanced)', cefr: 'C1–C2', verified: true,
        units: [
            unit(1, 'learning', 'What’s one thing you think everyone should learn to do?', [
                '1A | Is that a fact? | Conditional forms | Describing attitudes; idioms',
                '1B | Tomorrow’s learning | Nominal relative clauses | Collocations: education; compound nouns',
                '1C | Creativity | How to … manage interaction during a discussion | Creativity',
                '1D | Learning experiences | — | Teaching and learning',
            ]),
            unit(2, 'culture', 'If you could live anywhere in the world, where would you choose?', [
                '2A | Cities | Advanced ways of comparing | Describing the impact of an action; binomials',
                '2B | Lost in translation | Reporting | Summarising verbs; multi-word verbs for reporting',
                '2C | The way we do it | How to … maintain and develop interaction | Conventions; cultural heritage',
                '2D | Flavours | — | Describing food',
            ]),
            unit(3, 'working life', 'What’s the best or worst job you have ever had?', [
                '3A | Get that job! | Modal verbs and phrases | Collocations: job searching',
                '3B | Going remote | Passives | Verb–noun collocations; metaphors',
                '3C | Tackling the real issues | How to … check understanding by paraphrasing and summarising | Collocations: politics',
                '3D | Company culture | — | Workplace and work culture',
            ]),
            unit(4, 'humanity', 'What human characteristics are the most important?', [
                '4A | Pioneers | Verb patterns | Verb–noun and adverb–adjective collocations',
                '4B | Community | Continuous and perfect aspects | Collocations: needing and giving',
                '4C | Economies | How to … present survey results | Money and economy',
                '4D | Extinction | — | Extinction',
            ]),
            unit(5, 'influence', 'Who’s the most famous person you’ve ever met?', [
                '5A | First impressions | Giving emphasis: inversion, clefting, tailing, fronting | Collocations: first impressions',
                '5B | The truth about rumour | Participle clauses | Spreading misinformation',
                '5C | Try it out | How to … use persuasive techniques in presentations | Persuasion',
                '5D | Role models | — | Role models',
            ]),
            unit(6, 'classics', 'Are new things always better than old things?', [
                '6A | Hidden gems | Narrative tenses review | Describing literature, books and films',
                '6B | Words and music | Adverbials | Reacting to poetry and song',
                '6C | Classic journeys | How to … tell an anecdote | Adjective–noun collocations: travel',
                '6D | Design classics | — | Innovation',
            ]),
            unit(7, 'choice', 'What important decisions will you need to make over the next decade?', [
                '7A | Decisions, decisions! | Omitting words | Idioms for choices; connotation',
                '7B | Online or offline? | Prepositional phrases | Ways of reading; idioms: books and reading',
                '7C | Urban animals | How to … hedge an opinion and express reservations | Collocations: discussing issues',
                '7D | Too much choice? | — | Making choices',
            ]),
            unit(8, 'body and mind', 'Which quality do you like most about yourself?', [
                '8A | No limits? | Noun phrases | Idioms and collocations: skills and abilities',
                '8B | Bridging the senses | Uses of will and would | Sensations and reactions',
                '8C | Feeling good | How to … explain the purpose and benefit of something | Well-being',
                '8D | Effects and illusions | — | Thoughts and ideas',
            ]),
        ],
    },
];

/** Every book, in the order shown on the home page: adults, then young learners, then teens. */
export const books: Book[] = [...speakout, ...academyStars, ...project];
