import type { Book } from './types';
import { unit } from './outline';

// Unit outlines follow the Student's Book contents pages of Oxford's Project Fourth Edition (Tom Hutchinson).
// Confirmed so far: the whole of Project 1 (from its contents page, where the Introduction is Unit 1),
// the whole of Project 2 and the whole of Project 4. Project 3 is added when its contents page has been
// checked: nothing here is guessed.
// In Project 2 and Project 4, unit 0 is the Introduction unit.

const g = (grammar: string, vocabulary: string) => `Grammar | | ${grammar} | ${vocabulary}`;
const e = (everyday: string) => `Everyday English | | ${everyday} |`;
const c = (culture: string) => `Culture & project | | ${culture} |`;

export const project: Book[] = [
    {
        slug: 'project-1', series: 'project', level: 'Teens 1', name: 'Project 1 (Teens 1)', cefr: 'Teens', verified: true,
        units: [
            unit(1, 'Introduction', 'How do you say hello in English?', [
                g('a / an; imperatives; plurals; There is / are …', 'Numbers 1–100; the alphabet'),
                c('Speaking: greeting people; What’s this?; giving instructions; What’s your phone number?; describing a picture. Culture: names. Across the Curriculum: Maths: sums. Song: There were ten in the bed'),
            ]),
            unit(2, 'Friends and family', 'Who is in your family?', [
                g('be: long and short forms, affirmative, negative and questions; possessive adjectives: my, your, his, her, its, our, their; possessive ’s; Yes / No and Wh- questions', 'Countries; family; days of the week'),
                c('Speaking: I’m not from Australia; Whose is this? Writing: introducing people. Culture: What’s your address? Across the Curriculum: Geography: the world. Song: My Bonnie'),
            ]),
            unit(3, 'My world', 'What have you got in your bag?', [
                g('have got: affirmative, negative, questions; position of adjectives', 'Possessions; adjectives; pets; school subjects'),
                c('Speaking: Game: I’ve got …; describing a picture; Have you got a …?; comparing school timetables. Culture: Schools in England and Wales. Across the Curriculum: Science: we are animals, too. Song: My favourite day'),
            ]),
            unit(4, 'Time', 'What time do you get up?', [
                g('Prepositions of time; present simple: affirmative, negative and questions', 'Time; daily routines; free-time activities'),
                c('Speaking: What’s the time, please?; When is the volleyball match?; asking and answering about the things you do. Culture: Sport. Across the Curriculum: Music: musical instruments. Song: Digital Charlie'),
            ]),
            unit(5, 'Places', 'What is your favourite room in your house?', [
                g('Prepositions of place; There is / are …; can / can’t', 'Furniture; parts of a house; places in a town'),
                c('Speaking: describing a room in your house; asking and answering about where things are in a town. Culture: An English town. Across the Curriculum: History: towns and cities. Song: Our town'),
            ]),
            unit(6, 'People', 'Who is your favourite person? Describe him or her.', [
                g('have got and be for describing people; present continuous: affirmative, negative and questions; present continuous v. present simple; How much is / are …?', 'Describing people; clothes'),
                c('Speaking: describing people; in a shop; guessing activities; act The King’s clothes. Culture: People. Across the Curriculum: Art: describing people. Song: Red pyjamas'),
            ]),
        ],
    },
    {
        slug: 'project-2', series: 'project', level: 'Teens 2', name: 'Project 2 (Teens 2)', cefr: 'Teens', verified: true,
        units: [
            unit(0, 'Introduction', 'What sports and activities can you do?', [
                g('be; can; questions; have got', 'Introductions; sports and activities; in the street; possessions'),
                c('Speaking: introductions; asking for sports centre membership. Song: The Locomotion'),
            ]),
            unit(1, 'My life', 'What is your favourite day of the year?', [
                g('Present simple: affirmative, negative and questions; ordinal numbers; Yes / No and Wh- questions; adverbs of frequency', 'Ordinal numbers; months of the year; dates; household jobs; holidays and festivals'),
                c('Culture: A typical year in Britain / festivals. Across the Curriculum: Science and Maths: time. Project: A Year in my Life. Song: Seven Days of the Week'),
            ]),
            unit(2, 'Animals', 'What is your favourite animal? What is it doing now?', [
                g('Present continuous: affirmative, negative and questions; present continuous v. present simple; must; subject and object pronouns', 'Farm animals; wild animals'),
                c('Culture: Animals in Britain. Across the Curriculum: Biology: animal classification. Project: Animals. Song: Zoo, Zoo, Zoo'),
            ]),
            unit(3, 'Holidays', 'Where were you last summer?', [
                g('Past simple: be; regular verbs; irregular verbs; questions and short answers', 'Phrases with at, in, on; holidays; holiday problems'),
                c('Culture: Holidays. Across the Curriculum: History: transport. Project: Holidays. Song: Fun, Fun, Fun'),
            ]),
            unit(4, 'Food', 'What do you usually eat for breakfast?', [
                g('Countable and uncountable nouns; a / an; some and any; How much / How many?; articles: a / an, some, the; a little, a few', 'Food and drink'),
                c('Speaking: asking for things in a café; acting out a story (Stone soup); How many … do you eat? Culture: British meals and mealtimes. Across the Curriculum: Geography: food from around the world. Project: Food. Song: Sausages with ice-cream'),
            ]),
            unit(5, 'The world', 'What is the most beautiful place in your country?', [
                g('How questions; comparative adjectives; superlative adjectives; as … as', 'Places; the weather; adjectives'),
                c('Speaking: comparing seasons, food, etc.; comparing your life. Culture: The weather in Britain. Across the Curriculum: Geography: the USA. Project: My country. Song: Dancing in the Street'),
            ]),
            unit(6, 'Entertainment', 'What are you going to do this weekend?', [
                g('going to; adjectives and adverbs; have to; making suggestions', 'Types of TV programmes; types of films'),
                c('Speaking: What are you going to do?; acting out a story; arranging a meeting. Culture: The British cinema. Across the Curriculum: Media studies: make your own film. Project: Entertainment. Song: Famous'),
            ]),
        ],
    },
    {
        slug: 'project-4', series: 'project', level: 'Teens 4', name: 'Project 4 (Teens 4)', cefr: 'Teens', verified: true,
        units: [
            unit(0, 'Introduction', 'What are you going to do this weekend?', [
                g('Present tenses; stative verbs; will / going to', 'Fundraising day; interviews; work experience'),
                c('Speaking: interviews; What am I doing?; talking about the future'),
            ]),
            unit(1, 'Past and present', 'How has your life changed in the last five years?', [
                g('Past simple and past continuous; used to; too / enough; past modals', 'Materials; compound nouns; describing clothes'),
                e('Talking about a test; responding to news'),
                c('Culture: The story of England. Project: An important event in your life'),
            ]),
            unit(2, 'Fame and fortune', 'Would you like to be famous? Why? Why not?', [
                g('Present perfect; present perfect v. past simple; for / since; been / gone; question tags', 'Verbs + prepositions; nouns and adjectives'),
                e('Useful expressions'),
                c('Culture: Teenagers’ reading habits. Project: A biography'),
            ]),
            unit(3, 'Health and safety', 'What do you do to stay healthy?', [
                g('Relative pronouns; should / might; relative clauses', 'Parts of the body; problems and treatments'),
                e('Useful expressions; agreeing and disagreeing'),
                c('Culture: Sports events. Project: A leaflet on teenage health'),
            ]),
            unit(4, 'Heroes', 'Who is your hero? Why?', [
                g('Verb + -ing or infinitive; There’s someone / something + -ing; can see / hear someone / something + -ing', 'Medieval knights; adjectives with -ed or -ing'),
                e('Useful expressions; ordering a meal; asking people to do things'),
                c('Culture: Robin Hood. Project: A legendary hero or heroine'),
            ]),
            unit(5, 'Our environment', 'What is the biggest environmental problem in your town?', [
                g('Passive voice: present; passive voice: different tenses', 'The environment; definitions'),
                e('Useful expressions; expressing worries'),
                c('Culture: Australia. Project: A poster: environmental problems'),
            ]),
            unit(6, 'Relationships', 'What makes a good friend?', [
                g('First conditional; future time clauses', 'Phrasal verbs; verbs and nouns'),
                e('Useful expressions; expressing purpose'),
                c('Culture: The weekend. Project: A class problem page'),
            ]),
        ],
    },
];
