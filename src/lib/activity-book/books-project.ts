import type { Book } from './types';
import { unit } from './outline';

// Unit outlines follow the Student's Book contents pages of Oxford's Project Fourth Edition (Tom Hutchinson).
// Confirmed so far: Project 2 Introduction–Unit 3 and the whole of Project 4. Project 1, Project 2 Units 4–6
// and Project 3 are added when their contents pages have been checked: nothing here is guessed.
// Unit 0 is the Introduction unit.

const g = (grammar: string, vocabulary: string) => `Grammar | | ${grammar} | ${vocabulary}`;
const e = (everyday: string) => `Everyday English | | ${everyday} |`;
const c = (culture: string) => `Culture & project | | ${culture} |`;

export const project: Book[] = [
    {
        slug: 'project-2', series: 'project', level: 'Teens 2', name: 'Project 2 (Teens 2)', cefr: 'Teens', verified: true,
        note: 'Units 4–6 of Project 2 will be added when their contents page has been checked.',
        units: [
            unit(0, 'Introduction', 'What sports and activities can you do?', [
                g('be; can; questions; have got', 'Introductions; sports and activities; in the street; possessions'),
                c('Speaking: introductions; asking for sports centre membership. Song: The Locomotion'),
            ]),
            unit(1, 'My life', 'What is your favourite day of the year?', [
                g('Present simple: affirmative, negative and questions; ordinal numbers; Yes / No and Wh- questions; adverbs of frequency', 'Ordinal numbers; months of the year; dates; household jobs; holidays and festivals'),
                c('Culture: A typical year in Britain / festivals. Across the Curriculum: time. Project: A Year in my Life'),
            ]),
            unit(2, 'Animals', 'What is your favourite animal? What is it doing now?', [
                g('Present continuous: affirmative, negative and questions; present continuous v. present simple; must; subject and object pronouns', 'Farm animals; wild animals'),
                c('Culture: Animals in Britain. Across the Curriculum: animal classification. Project: Animals'),
            ]),
            unit(3, 'Holidays', 'Where were you last summer?', [
                g('Past simple: be; regular verbs; irregular verbs; questions and short answers', 'Phrases with at, in, on; holidays; holiday problems'),
                c('Culture: Holidays. Across the Curriculum: transport. Project: Holidays'),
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
