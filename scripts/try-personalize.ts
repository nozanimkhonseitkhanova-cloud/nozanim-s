// Smoke test: rewrites the later questions for made-up students on each track (no database).
import { getAiConfig } from '../src/lib/ai';
import type { StudentTrack } from '../src/lib/course-levels';
import { applyRewrittenQuestions, buildPersonalizePrompt, parseRewrittenQuestions, personalizationPlan } from '../src/lib/personalize';
import { getSessionQuestions } from '../src/lib/speaking-questions';

const students: { track: StudentTrack; level: string; answers: string[] }[] = [
    { track: 'PRIMARY', level: 'Primary Placement', answers: ['My name is Aisha.', 'I am eight.', 'I am from Almaty.', 'My mum, my dad and my little brother.', 'Pizza.', 'I like animals. I love cats and dogs.'] },
    { track: 'TEENS', level: 'Teens Placement', answers: ['I am Dana, I am 13. I really like drawing anime and I enjoy art and biology at school.'] },
    { track: 'HIGH', level: 'B1', answers: ['I am Arman, I am 19, I study IT at university and in my free time I play basketball and make small video games.'] },
];
async function main() {
    const ai = getAiConfig();
    if (!ai) throw new Error('No AI key');
    for (const s of students) {
        const base = getSessionQuestions(s.track, s.level);
        const { afterIndex, fromIndex } = personalizationPlan(s.track);
        const said = s.answers.slice(0, afterIndex + 1).map((a, i) => `Teacher: ${base[i].question}\nStudent: ${a}`);
        const r = await ai.client.chat.completions.create({ model: ai.chatModel, response_format: { type: 'json_object' }, messages: [{ role: 'system', content: buildPersonalizePrompt(s.track, said, base.slice(fromIndex)) }] });
        const rewritten = parseRewrittenQuestions(JSON.parse(r.choices[0].message.content || '{}').questions, base.length - fromIndex);
        if (!rewritten) { console.log(`--- ${s.track}: AI answer unusable, standard questions kept`); continue; }
        console.log(`--- ${s.track} ${s.level}`);
        applyRewrittenQuestions(base, fromIndex, rewritten).forEach((q, i) => console.log(`${i + 1}. ${q.question}${q.ideas ? `\n     💡 ${q.ideas}` : ''}`));
    }
}
main();
