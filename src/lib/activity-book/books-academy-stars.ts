import type { Book } from './types';
import { unit } from './outline';

// Unit outlines follow Macmillan's "Academy Stars Second Edition – Scope and sequence" (all levels).
// Each unit has a vocabulary set, a main grammar point, a second "Language in use" point and a speaking
// function. Exam levels are the Cambridge English practice levels the course gives for each book.

const g = (grammar: string, vocabulary: string) => `Grammar | | ${grammar} | ${vocabulary}`;
const l = (language: string) => `Language in use | | ${language} |`;
const s = (speaking: string) => `Speaking | | ${speaking} |`;

export const academyStars: Book[] = [
    {
        slug: 'stars-1', series: 'academy-stars', level: 'Stars 1', name: 'Academy Stars 1', cefr: 'Pre A1 Starters', verified: true,
        units: [
            unit(1, 'My funny friends', 'What’s your name? How old are you?', [
                g('to be: I’m Beth. He’s tall. She’s six.', 'People; describing words'),
                l('Question words What / How old …?: What’s your name? How old are you? I’m seven.'),
                s('Greet people'),
            ]),
            unit(2, 'New for school', 'What’s in your school bag?', [
                g('a / an: It’s a pen. It’s an umbrella.', 'Classroom objects'),
                l('to be questions and short answers: Is it blue? Yes, it is. No, it isn’t.'),
                s('Give and receive a present'),
            ]),
            unit(3, 'This is my family', 'Who is in your family?', [
                g('this / that; my / your: This is my grandma. That’s your grandma. Who’s this / that?', 'Family members'),
                l('his / her: Her name is Sally. That’s his tiger.'),
                s('Ask about family members'),
            ]),
            unit(4, 'Fantastic feelings', 'Are you happy today?', [
                g('to be affirmative and negative: She’s happy. She isn’t happy.', 'Feelings adjectives'),
                l('to be questions and short answers: Are you hungry? Yes, I am. No, I’m not.'),
                s('Support a friend'),
            ]),
            unit(5, 'I can do it!', 'What can you do?', [
                g('can / can’t for ability: They can swim. They can’t sing.', 'Action verbs'),
                l('can questions and short answers: Can you see the sun? Yes, I can. No, I can’t.'),
                s('Encourage your friends'),
            ]),
            unit(6, 'Let’s play today!', 'What is in your park?', [
                g('Prepositions of place: It’s on the seesaw. It’s next to the swing.', 'Play things'),
                l('Where’s / Where are …? It’s / They’re …: Where are the paintbrushes? They’re in the blue box.'),
                s('Ask for something'),
            ]),
            unit(7, 'Long legs, short legs', 'Is your hair long or short?', [
                g('have got affirmative and negative: I’ve got two legs. They haven’t got ears.', 'Parts of the body; adjectives'),
                l('have got questions and short answers: Have you got long hair? Yes, I have. No, I haven’t.'),
                s('Describe people'),
            ]),
            unit(8, 'Old and new clothes', 'What colour is your T-shirt?', [
                g('have got (he / she) affirmative and negative: He’s got a hat. She hasn’t got a hat.', 'Clothes'),
                l('Present continuous questions and answers: What are you wearing? I’m wearing a white shirt.'),
                s('Ask about the weather'),
            ]),
            unit(9, 'Brilliant bedrooms', 'What is in your bedroom?', [
                g('there is / there are: There’s one bed. There are two beds.', 'Furniture'),
                l('have got questions and short answers (he / she): Has he got a big bed? Yes, he has. No, he hasn’t.'),
                s('Agree / disagree with someone'),
            ]),
            unit(10, 'Fabulous food', 'What food do you like?', [
                g('Present simple affirmative and negative: I like pears. I don’t like carrots.', 'Food'),
                l('these / those: These are coconuts. Those are melons.'),
                s('Describe food'),
            ]),
        ],
    },
    {
        slug: 'stars-2', series: 'academy-stars', level: 'Stars 2', name: 'Academy Stars 2', cefr: 'Pre A1 Starters', verified: true,
        units: [
            unit(1, 'In the wild', 'What is your favourite animal?', [
                g('There are / aren’t + some / any: There are some crocodiles. There aren’t any pandas.', 'Animals'),
                l('Are there any …? + short answers: Are there any birds? Yes, there are!'),
                s('Talk about your favourite animal'),
            ]),
            unit(2, 'My busy week', 'What do you do on Saturday?', [
                g('Present simple (I / we / they) affirmative and negative: I play basketball on Wednesday. They don’t play basketball.', 'Days of the week; activities'),
                l('Present simple questions with Do you …?: Do you visit your grandma at the weekend? Do you play tennis?'),
                s('Tell the time'),
            ]),
            unit(3, 'Our things', 'What is your favourite thing?', [
                g('Possessive adjectives our / their: It’s our camera. It’s their phone.', 'Personal possessions'),
                l('Questions with whose; ’s for possession: Whose watch is this? It’s Adam’s.'),
                s('Talk about possessions'),
            ]),
            unit(4, 'Out and about', 'What places are near your school?', [
                g('Present simple (he / she) affirmative and negative: She lives in a house. He doesn’t play football.', 'Buildings; places'),
                l('Present simple (he / she) Wh- questions: Where does he live? What time does he start school?'),
                s('Ask how to spell a word'),
            ]),
            unit(5, 'Sun and snow', 'What’s the weather like today?', [
                g('Present continuous affirmative and negative: I’m watching videos. They aren’t swimming.', 'Weather; natural features'),
                l('Present continuous Wh- questions: What are you doing? What’s he wearing?'),
                s('Talk about the weather'),
            ]),
            unit(6, 'Stay safe', 'How do you go to school?', [
                g('Imperatives: Stop! Don’t run!', 'Transport'),
                l('Present continuous questions + short answers: Are you playing a game? No, I’m not.'),
                s('Make requests'),
            ]),
            unit(7, 'Seasons of fun', 'What is your favourite season?', [
                g('like + -ing: I like having picnics. I don’t like swimming.', 'Seasons; activities'),
                l('Let’s + infinitive; What about + -ing?: Let’s fly our kites! What about playing tennis in the park?'),
                s('Accept or reject suggestions'),
            ]),
            unit(8, 'How food grows', 'What fruit do you like?', [
                g('would like + a / an / some: I’d like some lemons. Would you like a watermelon?', 'Fruits; vegetables'),
                l('would like + to + infinitive: Would you like to feed the lambs? I’d like to ride on a tractor!'),
                s('Ask for things in a shop or a market'),
            ]),
            unit(9, 'Let’s look inside', 'Where were you yesterday?', [
                g('Past simple was / were: I was with grandma. We weren’t hungry.', 'Rooms; furniture'),
                l('Past simple to be questions + short answers: Were you at home yesterday? Yes, I was.'),
                s('Tell the time (half past)'),
            ]),
            unit(10, 'Fantastic weekends', 'What did you do at the weekend?', [
                g('Past simple regular verbs: I visited the zoo. They cooked.', 'Recreational places in a town'),
                l('Wh- questions + answers with past simple regular verbs: Where were you on Saturday? In the morning we climbed on the rocks.'),
                s('Ask and answer about the weekend'),
            ]),
        ],
    },
    {
        slug: 'stars-3', series: 'academy-stars', level: 'Stars 3', name: 'Academy Stars 3', cefr: 'A1 Movers', verified: true,
        units: [
            unit(1, 'At school', 'What are you good at?', [
                g('Present simple or present continuous? He plays … He’s watching …', 'School words and verbs; adverbs of sequence'),
                l('good at / not good at + nouns: I’m good at English. I’m not good at PE.'),
                s('Say a chant'),
            ]),
            unit(2, 'At home together', 'How do you help at home?', [
                g('Adverbs of frequency: I always / usually / sometimes / hardly ever / never …', 'Chores and free time; buildings and breakfast; frequency expressions'),
                l('How often do you …?: How often do you watch a film? Once a month.'),
                s('Give a presentation'),
            ]),
            unit(3, 'Around town', 'Where were you on Saturday?', [
                g('to be: present simple or past simple? Yesterday she was sad. Today she’s happy.', 'Places around town; adjectives to describe people; family'),
                l('Wh- questions with was / were: Where were you on Saturday?'),
                s('Provide sequenced information'),
            ]),
            unit(4, 'Safari adventure', 'What animals can you see on a safari?', [
                g('Countable and uncountable nouns with some / any: There’s some water.', 'Food and tableware; safari'),
                l('How much / many …? There’s / There are …: How much spinach is there? There’s a lot.'),
                s('Give suggestions and make a plan'),
            ]),
            unit(5, 'My grandpa', 'What did you play when you were small?', [
                g('Past simple regular verbs: Yesterday Grandpa played the drums.', 'Family and musical instruments; action verbs; dressing up'),
                l('Past simple yes / no questions: Did you like painting at kindergarten? Yes, I did.'),
                s('Ask and answer questions about family'),
            ]),
            unit(6, 'Under the sea', 'Which sea animal is the biggest?', [
                g('Comparing two people, animals or objects: The starfish is slower than the seahorse.', 'Sea animals; adjectives'),
                l('Superlative form of short adjectives: My dad is the tallest.'),
                s('Act out a story'),
            ]),
            unit(7, 'Once upon a time', 'What is your favourite story?', [
                g('Past simple irregular verbs: He had a cake. He didn’t have an umbrella.', 'Past simple irregular verbs; adverbs; verbs in the past and places'),
                l('Past simple Wh- questions: What did you eat?'),
                s('Act out a story'),
            ]),
            unit(8, 'Back in time', 'What can you see in a museum?', [
                g('there was / were: There was a mammoth in the cave!', 'Objects in a history museum; materials; zoo words'),
                l('Yes / No questions with there was / were: Were there any parrots? No, there weren’t.'),
                s('Describe a picture'),
            ]),
            unit(9, 'Sport for all', 'What sport do you like?', [
                g('have to / don’t have to: Tom has to wear a school uniform.', 'Sports clothes and equipment; healthy eating'),
                l('Why …? and Because …: Why do they have to …? Because they need …'),
                s('Act out a roleplay'),
            ]),
            unit(10, 'Let’s celebrate!', 'When is your birthday?', [
                g('Future plans with going to: He’s going to climb.', 'Months and dates; celebrations; languages'),
                l('Questions with going to: Are you going to visit Spain? Yes, I am.'),
                s('Discuss a topic'),
            ]),
        ],
    },
    {
        slug: 'stars-4', series: 'academy-stars', level: 'Stars 4', name: 'Academy Stars 4', cefr: 'A1 Movers', verified: true,
        units: [
            unit(1, 'Holiday news', 'Where did you go in the holidays?', [
                g('Past simple question forms: Did he hide in the wardrobe? Yes, he did. Was it scary? Yes, it was.', 'The world around us; prepositions of place and activities; leisure activities'),
                l('verb + -ing: I love skateboarding. I don’t mind surfing.'),
                s('Ask questions about a holiday photo'),
            ]),
            unit(2, 'Different lives', 'What could you do when you were five?', [
                g('verbs with to + infinitive: He wanted to climb the mountain. But now he needs to run.', 'Prepositions of movement; verbs and action verbs'),
                l('could / couldn’t and when clauses in the past: Could you whistle a tune when you were eight? Yes, I could.'),
                s('Talk about your school'),
            ]),
            unit(3, 'Super cycling', 'Can you ride a bike?', [
                g('must and mustn’t for obligation: You must look. You mustn’t listen to music.', 'Bikes and cycling; tour items and locations; directions'),
                l('Give directions: First, we go straight on to the hospital. And then, we turn right.'),
                s('Give directions'),
            ]),
            unit(4, 'People at work', 'What job would you like?', [
                g('Comparative form of long adjectives: Mary’s cake is more creative than Ruben’s.', 'Jobs; adjectives; animals'),
                l('Superlative form of long adjectives: Mosquitoes are the most dangerous.'),
                s('Talk about preferences'),
            ]),
            unit(5, 'Be healthy! Be happy!', 'What do you do to stay healthy?', [
                g('should and shouldn’t for advice: You should be active. You shouldn’t eat too many sweets.', 'At the doctor’s; adjectives and verbs for staying healthy; shops'),
                l('Make suggestions: Let’s go to the bakery to buy some bread.'),
                s('A dialogue at the doctor’s'),
            ]),
            unit(6, 'Stories from far away', 'What were you doing at six o’clock yesterday?', [
                g('Past continuous: Yesterday at six o’clock, he was sleeping. He wasn’t doing his homework.', 'The natural world; verbs and pronouns; verbs and activities'),
                l('Past continuous questions: Where were you going? I was going to the school concert.'),
                s('Act out a play'),
            ]),
            unit(7, 'Technology time', 'What is the best invention?', [
                g('Joining two sentences with who, where or which: This is the man who invented the first computer.', 'Technology; inventions; possessive pronouns'),
                l('Possessive pronouns: Is that your camera? Yes, it’s mine.'),
                s('Give a presentation'),
            ]),
            unit(8, 'Our world', 'What will school be like in the future?', [
                g('will / won’t for future predictions: It’ll grow. It won’t grow.', 'Parts of plants and animals; things in nature; science and technology'),
                l('Questions with will: Will children still use books? No, they won’t. I think they’ll use laptops.'),
                s('Play a game'),
            ]),
            unit(9, 'Planet water', 'How do you use water every day?', [
                g('Zero conditional: If it’s warm, snow melts.', 'Using water; the water cycle; water verbs and adjectives'),
                l('What happens if + present simple: What happens if you put the marble in the water? It sinks.'),
                s('Talk about how you use water'),
            ]),
            unit(10, 'Let’s be detectives!', 'Do you like mystery stories?', [
                g('Present perfect: He’s caught the thief. Oh no! He hasn’t caught the thief!', 'Physical descriptions; pronouns and detective words; around the house'),
                l('What’s the matter? + suggestions: What’s the matter? I’m really tired. Let’s do something relaxing.'),
                s('Tell a convincing story'),
            ]),
        ],
    },
    {
        slug: 'stars-5', series: 'academy-stars', level: 'Stars 5', name: 'Academy Stars 5', cefr: 'A2 Flyers', verified: true,
        units: [
            unit(1, 'It’s an emergency!', 'What should you do in an emergency?', [
                g('Past continuous with past simple: He was feeding the elephant when it escaped.', 'Emergencies; adjectives with -ing or -ed'),
                l('when and while: What were you doing when the alarm rang? It rang while I was painting.'),
                s('Express feelings'),
            ]),
            unit(2, 'Life in the past', 'How was life different 100 years ago?', [
                g('used to: He used to be an actor. He didn’t use to teach maths.', 'The past; making nouns from verbs'),
                l('Questions with used to: Where did you use to live? Did you use to have servants?'),
                s('Give a talk; clarify information'),
            ]),
            unit(3, 'Adventure time', 'What is the most exciting thing you have ever done?', [
                g('Present perfect: She’s seen a bear. She’s never seen a lion.', 'Outdoor activities; extreme adjectives'),
                l('Present perfect + ever: Have you ever put up a tent? Yes, I have. / No, I haven’t.'),
                s('Do an interview; show interest'),
            ]),
            unit(4, 'Cool jobs', 'What is the coolest job in the world?', [
                g('Present perfect + How long?, for and since: How long have you been here? For an hour. / Since 3 o’clock.', 'The world of work; make or do?'),
                l('Present perfect + already and yet: I’ve already had lunch. Have you seen him yet?'),
                s('Apologise; make and accept offers'),
            ]),
            unit(5, 'Getting around', 'What is the best way to travel?', [
                g('just as … as and not as … as: I’m just as fast as you. You aren’t as skilful as me.', 'Travel and transport; suffixes -ful and -less'),
                l('too and not enough: It’s too crowded. It isn’t safe enough.'),
                s('Request information'),
            ]),
            unit(6, 'How is it made?', 'What is your T-shirt made of?', [
                g('Passive voice (present simple): The dress is made from plastic bags.', 'Products and processes; suffixes -tion and -sion'),
                l('made of and used for: Is it made of metal? It’s used for cutting vegetables.'),
                s('Make and perform a radio advert'),
            ]),
            unit(7, 'Music and song', 'What kind of music do you like?', [
                g('will and going to: One day he will be famous. He’s going to play tomorrow. Look! She’s going to fall.', 'Music and song; prefixes im- and dis-'),
                l('Present simple for future events: It starts at 7 o’clock. What time does the bus leave?'),
                s('Give a talk about a song'),
            ]),
            unit(8, 'Tell me a story', 'What is the best book you have read?', [
                g('First conditional: If you rest, you’ll feel better.', 'Storytelling; synonyms'),
                l('may (not), might (not), could: He may escape. They might not find him.'),
                s('Give a talk about a story'),
            ]),
            unit(9, 'What’s your opinion?', 'What would make your school better?', [
                g('Reported speech: He said he loved sugar. She said she was doing a project.', 'Giving opinions; related words'),
                l('Indefinite pronouns and adverbs: I can’t find it anywhere. Someone will find it.'),
                s('Take part in a class debate'),
            ]),
            unit(10, 'It’s a mystery', 'Do you like detective stories?', [
                g('Question tags: You don’t know, do you? We’re rich, aren’t we?', 'Crime and mysteries; suffix -ment'),
                l('Review of modals: You don’t have to wear uniform. You shouldn’t bring valuables.'),
                s('Tell a mystery story'),
            ]),
        ],
    },
    {
        slug: 'stars-6', series: 'academy-stars', level: 'Stars 6', name: 'Academy Stars 6', cefr: 'A2 Key for Schools', verified: true,
        units: [
            unit(1, 'Life in the wild', 'Which wild animal would you like to see?', [
                g('Present perfect and past simple: She’s taken photos since 2012. She took this photo last winter.', 'Wildlife and conservation; compound nouns'),
                l('Present perfect and past simple questions: Have you ever visited a bird sanctuary? When did you go?'),
                s('Describe a wildlife photo'),
            ]),
            unit(2, 'Inspiring ideas', 'Who is a famous explorer or inventor?', [
                g('Past perfect: When his mum arrived, Peter had invented a new drink.', 'Exploration; suffix -ous'),
                l('Reflexive pronouns: I’m teaching myself to play the guitar.'),
                s('Compare and contrast two items'),
            ]),
            unit(3, 'Senses', 'Which sense is the most important?', [
                g('Modals of deduction: It can’t be a banana. It might be a leaf. It must be a flower.', 'Describing things; antonyms'),
                l('Sense verbs + adjective / noun: It looks like a pepper. It tastes familiar. It feels hard. It smells like cheese.'),
                s('Describe objects'),
            ]),
            unit(4, 'Get involved!', 'What can we do to help the planet?', [
                g('Present perfect continuous: They’ve been planting trees. He’s been lying here since 10 o’clock.', 'The environment; synonyms'),
                l('Present perfect continuous questions: Have you been working hard today? What have you been doing?'),
                s('Make and respond to suggestions'),
            ]),
            unit(5, 'Travel adventures', 'What are you doing this weekend?', [
                g('Reported requests and commands: I asked you to tell me a story. I told you not to sing.', 'Adventurous activities; prefixes un- and in-'),
                l('Present continuous for future arrangements: Where are you going on holiday? What are you doing at the weekend?'),
                s('Give advice and recommendations'),
            ]),
            unit(6, 'Sell, sell, sell!', 'What is your favourite advert?', [
                g('Reported speech: They said they had developed a great product.', 'Advertising; alliteration'),
                l('Question tags: The graphics looked impressive, didn’t they? The reviews have been good, haven’t they?'),
                s('Reach a decision about a class outing'),
            ]),
            unit(7, 'Winning ways', 'What sport would you like to try?', [
                g('Reported Wh- questions: She asked me how long the race was.', 'Sport; suffix -ness'),
                l('Reported yes / no questions: He asked us if we knew about capoeira.'),
                s('Ask for information about fitness classes'),
            ]),
            unit(8, 'In cyberspace', 'How do you stay safe online?', [
                g('Passive voice (past simple): My computer was hacked last night. All my exercises were stolen.', 'Internet safety; homonyms'),
                l('Modal verbs (review): You might have the wrong password. But I could log in yesterday, so it must be correct.'),
                s('Express certainty and uncertainty'),
            ]),
            unit(9, 'Fun with films', 'What is the best film you have ever seen?', [
                g('Passive voice (present perfect): The cinema hasn’t been painted.', 'Films; suffix -ation'),
                l('Future passive: The film will be based on a real-life story.'),
                s('Give a talk about a film'),
            ]),
            unit(10, 'A brighter future', 'What would you change in the world?', [
                g('Second conditional: If I had my phone, I’d take a photo.', 'Improving the world; similes'),
                l('I wish + past simple / could: I wish our playground wasn’t so messy. I wish we could play basketball outside.'),
                s('Give a talk about someone you admire'),
            ]),
        ],
    },
];
