/* © 2026 Mateusz Perdek, Gabinety CBT Młyńska. All rights reserved. Copying or distribution without the author's written consent is prohibited. */
/* My Map – exercises and diaries, grouped by stage of therapy.
   Field types: text, area, scale (0–10), pct (0–100%), chips (multiple choice), choice (single choice),
   num (number with unit), sec (step heading).
   Colours (c): zd – Healthy Adult, dz – Child, kr – Critic, rs – coping modes, em – emotions.
   Description (opis): cel (why), kiedy (when), kroki[] (steps), przyklad (example), wskazowki[] (tips). */

const ETAPY_CW = [
  { id: 1, tytul: "Getting to know myself", opis: "The start of therapy. You learn to notice emotions, thoughts and needs before we start changing them." },
  { id: 2, tytul: "Recognising modes", opis: "You learn to name, as it happens, which part of you is in charge: the Critic, the Child, a protective mode or the Healthy Adult." },
  { id: 3, tytul: "Changing reactions", opis: "You strengthen the Healthy Adult: you set limits for the Critic, care for the Child and check your interpretations." },
  { id: 4, tytul: "Acting in new ways", opis: "You carry changes into everyday life: new behaviours, needs expressed directly, more joy." },
  { id: 5, tytul: "For couples", opis: "Exercises for couples therapy: the mode cycle, a time-out during an argument, talking about needs.", dodatkowy: true }
];

/* Old IDs → new ones (so earlier links and codes still work) */
const ALIASY = { "abc": "mysli", "emocja-potrzeba": "niechce", "tryby": "tryby-dziecko", "karta-zd": "karta", "stop-dziecko": "stop-act" };

const L = {
  emocje: ["anxiety", "fear", "worry", "sadness", "grief", "anger", "irritation", "jealousy", "shame", "guilt", "joy"],
  cialo: ["knot in the stomach", "lump in the throat", "heaviness in the chest", "racing heart", "tense shoulders", "clenched jaw", "heat", "trembling", "shallow breathing", "headache", "numbness", "I feel nothing"],
  potrzeby: ["secure attachment (safety, stability, care, acceptance)", "autonomy, competence and sense of identity", "freedom to express needs and emotions", "spontaneity and play", "realistic limits and self-control"],
  tryby: ["Vulnerable Child", "Angry Child", "Impulsive Child", "Critic", "Compliant Surrenderer", "Detached Protector", "Detached Self-Soother", "Self-Aggrandiser", "Perfectionistic Overcontroller", "Healthy Adult", "Happy Child"],
  ochrona: ["Compliant Surrenderer", "Detached Protector", "Detached Self-Soother", "Self-Aggrandiser", "Perfectionistic Overcontroller", "Attacker / Bully", "other"],
  dzieci: ["Vulnerable Child", "Angry Child", "Impulsive Child", "I don’t know"]
};

function avg(a) { a = a.filter(v => typeof v === "number"); return a.length ? Math.round(a.reduce((s, v) => s + v, 0) / a.length * 10) / 10 : null; }
function topN(entries, field, n = 3) {
  const c = {};
  entries.forEach(e => { const v = e.data[field]; (Array.isArray(v) ? v : v ? [v] : []).forEach(x => c[x] = (c[x] || 0) + 1); });
  return Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => `${k} (${v})`).join(", ");
}
const przedPo = (es, a, b, jedn = "") => `${avg(es.map(e => e.data[a])) ?? "–"}${jedn} → ${avg(es.map(e => e.data[b])) ?? "–"}${jedn}`;

const CWICZENIA = [
/* ═════════════ STAGE 1 · GETTING TO KNOW MYSELF ═════════════ */
{ id: "cele", etap: 1, tytul: "My therapy goals", krotko: "A goals worksheet: what I want, how I’ll recognise progress, a first step and an “if–then” plan.", czas: "20–30 min", kiedy: "at the start of therapy, ideally together with your therapist; come back to it every 4–6 weeks", karta: true,
  opis: {
    cel: "Well-defined goals give therapy a direction. Psychotherapy research shows that the more client and therapist agree on goals, the better the outcomes. How a goal is phrased also helps: “approach” goals (“I want…”) are linked with greater improvement than “avoidance” goals (“I don’t want…”). And a specific “if–then” plan clearly increases the chance that an intention turns into action. This worksheet takes you through all of these steps: from an area of difficulty, through the goal and the need behind it, to a first small step.",
    kiedy: "At the start of therapy. Fill in the first goal, and we’ll complete the rest together in a session. Every 4–6 weeks, come back to the worksheet and check whether the goals are still current. You track progress in the “Progress on my goals” exercise.",
    kroki: ["Name the area of difficulty: what in your life isn’t working the way you’d like right now?", "Turn it into a goal in the form “I want…”. Instead of “I don’t want to be so anxious”, write what you want to do or feel, e.g. “I want to arrange to meet friends, even though I feel nervous”.", "Write down how you’ll know you’re closer to the goal: what you’ll be doing differently and what others will notice. This turns a general goal into something you can check.", "Mark which core need this goal will meet. A goal that grows out of an important need is easier to keep when things get hard.", "Choose a first small step for the coming week. One you’re sure you can do, even if it’s a bit uncomfortable.", "Make an “if–then” plan: in which situation you’re most likely to hesitate and what you’ll do then.", "Rate where you are now (0–10). This is your starting point, from which you’ll measure progress."],
    przyklad: "Area: I avoid people and spend my evenings alone with my phone. Goal: I want to have two people I see regularly. How I’ll know: once a week I go out with someone, I suggest meeting up myself. Need: secure attachment. First step: this week I’ll message Anna from work. If–then: “If on Thursday after work I think nobody has time for me, I’ll send the message anyway before I sit down on the sofa”. Now: 2/10.",
    wskazowki: ["1–3 goals are enough. One well-described goal is better than five general ones.", "A goal is not “to stop feeling anxious”. Emotions will keep coming. A goal is rather to do what matters, even when they come.", "Goals can change during therapy. That’s normal, and it’s good to talk about it in a session.", "Once a week, e.g. the day before your session, rate your progress in the “Progress on my goals” exercise. You’ll see a chart on this card."]
  },
  pola: [
    { id: "s_c1", t: "sec", l: "Goal 1", c: "zd" },
    { id: "c1_obszar", t: "area", l: "Area of difficulty: what isn’t working the way I’d like right now?" },
    { id: "c1_cel", t: "area", l: "My goal: what do I want instead?", h: "Start with “I want…”. Write about what you want to do or feel, not about what you want to avoid.", c: "zd" },
    { id: "c1_znak", t: "area", l: "How will I know I’m closer to my goal?", h: "What will I be doing differently? What will others notice?" },
    { id: "c1_potrzeba", t: "chips", l: "Which need will this goal meet?", o: L.potrzeby, c: "dz" },
    { id: "c1_wazne", t: "scale", l: "How important is this goal to me?", lo: "not very", hi: "very important" },
    { id: "c1_krok", t: "text", l: "First small step (in the coming week)", c: "zd" },
    { id: "c1_jesli", t: "area", l: "My “if–then” plan", h: "“If [a situation in which I’ll hesitate], then [what I’ll do]”.", c: "zd" },
    { id: "c1_teraz", t: "scale", l: "Where am I now? (starting point)", lo: "far from the goal", hi: "goal reached" },
    { id: "s_c2", t: "sec", l: "Goal 2", c: "zd", zwin: true, h: "The second and third goals are optional. You can add them later or together with your therapist." },
    { id: "c2_obszar", t: "area", l: "Area of difficulty: what isn’t working the way I’d like right now?" },
    { id: "c2_cel", t: "area", l: "My goal: what do I want instead?", h: "Start with “I want…”. Write about what you want to do or feel, not about what you want to avoid.", c: "zd" },
    { id: "c2_znak", t: "area", l: "How will I know I’m closer to my goal?", h: "What will I be doing differently? What will others notice?" },
    { id: "c2_potrzeba", t: "chips", l: "Which need will this goal meet?", o: L.potrzeby, c: "dz" },
    { id: "c2_wazne", t: "scale", l: "How important is this goal to me?", lo: "not very", hi: "very important" },
    { id: "c2_krok", t: "text", l: "First small step (in the coming week)", c: "zd" },
    { id: "c2_jesli", t: "area", l: "My “if–then” plan", h: "“If [a situation in which I’ll hesitate], then [what I’ll do]”.", c: "zd" },
    { id: "c2_teraz", t: "scale", l: "Where am I now? (starting point)", lo: "far from the goal", hi: "goal reached" },
    { id: "s_c3", t: "sec", l: "Goal 3", c: "zd", zwin: true, h: "The second and third goals are optional. You can add them later or together with your therapist." },
    { id: "c3_obszar", t: "area", l: "Area of difficulty: what isn’t working the way I’d like right now?" },
    { id: "c3_cel", t: "area", l: "My goal: what do I want instead?", h: "Start with “I want…”. Write about what you want to do or feel, not about what you want to avoid.", c: "zd" },
    { id: "c3_znak", t: "area", l: "How will I know I’m closer to my goal?", h: "What will I be doing differently? What will others notice?" },
    { id: "c3_potrzeba", t: "chips", l: "Which need will this goal meet?", o: L.potrzeby, c: "dz" },
    { id: "c3_wazne", t: "scale", l: "How important is this goal to me?", lo: "not very", hi: "very important" },
    { id: "c3_krok", t: "text", l: "First small step (in the coming week)", c: "zd" },
    { id: "c3_jesli", t: "area", l: "My “if–then” plan", h: "“If [a situation in which I’ll hesitate], then [what I’ll do]”.", c: "zd" },
    { id: "c3_teraz", t: "scale", l: "Where am I now? (starting point)", lo: "far from the goal", hi: "goal reached" }
  ],
  podsumowanie: es => { const e = es[es.length - 1]; return [1, 2, 3].filter(i => e && e.data["c" + i + "_cel"]).map(i => `Goal ${i}: ${e.data["c" + i + "_cel"]} (start: ${e.data["c" + i + "_teraz"] ?? "–"}/10)`); } },

{ id: "cele-postep", etap: 1, tytul: "Progress on my goals", krotko: "Once a week: where I am with each of my goals, what helped, what got in the way.", czas: "3 min", kiedy: "once a week, ideally the day before your session",
  opis: {
    cel: "Checking progress regularly lets you see change that isn’t visible from day to day, and quickly notice when something is stuck. Your ratings form a chart on the “My therapy goals” card, so you and your therapist can see how each goal is changing.",
    kiedy: "Once a week, ideally at a fixed time, e.g. the day before your session. First fill in the “My therapy goals” worksheet: that’s where the goal names come from.",
    kroki: ["For each goal, rate where you are now (0–10). Compare yourself with how things were at the start, not with an ideal.", "Write down what helped this week: your actions, people, skills.", "Write down what got in the way. If you can, name the mode that switched on.", "Choose one small step for next week."],
    przyklad: "Goal 1 (meeting friends): 4/10, last week 3/10. What helped: the “if–then” plan, I sent the message before I could change my mind. What got in the way: on Saturday the Critic (“you’ll be imposing”), I cancelled the meeting. Next step: I’ll suggest a walk to Anna on Sunday.",
    wskazowki: ["Dips are normal. Progress in therapy rarely goes in a straight line.", "If a goal hasn’t moved for several weeks, that’s valuable information for the session, not a failure."]
  },
  get pola() {
    const cele = (typeof S !== "undefined" ? S.entries : []).filter(e => e.ex === "cele").sort((a, b) => b.when.localeCompare(a.when))[0];
    const out = [];
    [1, 2, 3].forEach(i => { const t = cele && cele.data["c" + i + "_cel"]; if (t) out.push({ id: "p" + i, t: "scale", l: `Goal ${i}: ${t.length > 80 ? t.slice(0, 80) + "…" : t}`, lo: "far from the goal", hi: "goal reached", c: "zd" }); });
    if (!out.length) out.push({ id: "brak", t: "info", l: "First fill in the <a href=\"#/cwiczenie/cele\">My therapy goals</a> worksheet. Your goals will then appear here for rating." });
    return out.concat([
      { id: "pomoglo", t: "area", l: "What helped me this week?", c: "zd" },
      { id: "przeszkodzilo", t: "area", l: "What got in the way?", h: "If you can, name the mode that switched on.", c: "kr" },
      { id: "krok", t: "text", l: "My next small step", c: "zd" }
    ]);
  },
  podsumowanie: es => [1, 2, 3].map(i => { const v = es.map(e => e.data["p" + i]).filter(x => x != null); return v.length ? `Goal ${i}: ${v[0]}/10 → ${v[v.length - 1]}/10 (ratings: ${v.length})` : null; }).filter(Boolean) },

{ id: "bdi", etap: 1, tytul: "My BDI-II score", krotko: "Record your total BDI-II score. From the second score on, you’ll see a chart of changes.", czas: "1 min", kiedy: "each time you complete the BDI-II and know your score",
  opis: {
    cel: "The BDI-II is a questionnaire that helps track the severity of low-mood symptoms. A single score says little, but several scores over time show the direction of change. Your scores form a chart that you and your therapist can look at together in a session.",
    kiedy: "Every time you complete the BDI-II and learn your score, for example after discussing it in a session.",
    kroki: ["Tap “+ New entry”.", "Set the date you completed the questionnaire.", "Enter the total score (a number from 0 to 63).", "If you like, add a short note, e.g. what was going on that week.", "From the second score on, a chart will appear on this exercise’s page and on the Start screen."],
    przyklad: "12 December: 24 points. Note: a hard week at work, little sleep.",
    wskazowki: ["The lower the score, the fewer the symptoms. Ups and downs are normal; the overall direction is what counts.", "A score is not a diagnosis. It’s a starting point for a conversation in the session.", "If you feel very bad or are thinking about harming yourself, don’t wait for your session: in an emergency call 112. In Poland you can also call 800 70 2222 (Centrum Wsparcia, free, 24/7, in Polish). If you are in another country, contact your local emergency number or crisis line."]
  },
  pola: [
    { id: "wynik", t: "num", l: "Total BDI-II score", h: "A number from 0 to 63.", jedn: "points", max: 63, c: "zd" },
    { id: "uwagi", t: "area", l: "Notes (optional)", h: "E.g. what has been going on recently." }
  ],
  podsumowanie: es => { const v = es.map(e => e.data.wynik).filter(x => x != null); return v.length ? [`BDI-II scores: ${v.join(" → ")} points`] : []; } },

{ id: "mysli", etap: 1, tytul: "Automatic thoughts diary", krotko: "The classic ABC record: event, thoughts, consequences, and finally the Healthy Adult’s response.", czas: "10 min", kiedy: "after a situation that triggered a strong emotion, ideally the same day",
  opis: {
    cel: "Thoughts appear automatically and sound like the truth. The diary helps you catch them, see how they affect your emotions and behaviour, and check whether the situation can be seen differently. A is the activating event, B is thoughts and beliefs, C is the consequences: emotions, body, behaviour.",
    kiedy: "When your mood suddenly changes or an emotion goes above 5/10. Ideally the same day, in the evening, when the emotions have settled. 3–4 entries a week are enough.",
    kroki: [
      "A: describe the situation like a camera, just the facts, without judgement: where, when, who, what happened.",
      "B: write the thoughts down word for word, exactly as they sounded in your head (“I messed up again”, not “I thought something went wrong”). Rate how much you believe them (0–100%).",
      "C: mark your emotions and their intensity (0–10), bodily sensations and what you did or felt like doing.",
      "Healthy Adult (optional, expand this part): gather the facts for and against the thought. Ask: what would a wise, kind friend say? Which need was this about? What will I do now?", "After the exercise, rate again how much you believe the first thought and how strong the emotion is."
    ],
    przyklad: "A: a colleague didn’t return my greeting. B: “She’s angry with me, I did something wrong” (80%). C: anxiety 6/10, knot in the stomach, I avoid her all day. Healthy Adult: “She might not have noticed me. I have no evidence it’s about me. I’ll ask how she’s doing”. After: belief 30%, anxiety 3/10.",
    wskazowki: ["The Healthy Adult part is optional and collapsed by default. If you can’t find another thought, leave it blank. We’ll finish it together in the session.", "It’s not about “positive thinking”, but about realistic thinking: thinking that takes all the facts into account."]
  },
  pola: [
    { id: "sA", t: "sec", l: "A – Activating event" },
    { id: "a", t: "area", l: "What happened?", h: "Where, when, with whom? Just the facts, as a camera would record them." },
    { id: "sB", t: "sec", l: "B – Thoughts and beliefs" },
    { id: "b", t: "area", l: "What did I think?", h: "Write it down word for word, exactly as it sounded in your head." },
    { id: "b_wiara", t: "pct", l: "How much do I believe it?" },
    { id: "sC", t: "sec", l: "C – Consequences" },
    { id: "c_emocje", t: "chips", l: "Emotions", o: L.emocje },
    { id: "c_sila", t: "scale", l: "Intensity of emotion", lo: "weak", hi: "strongest" },
    { id: "c_cialo", t: "chips", l: "Body", o: L.cialo, inne: true },
    { id: "c_zach", t: "area", l: "What did I do, or feel like doing?" },
    { id: "sZD", t: "sec", l: "The Healthy Adult’s response", c: "zd", zwin: true, h: "You can skip this part or fill it in later, e.g. with your therapist in a session." },
    { id: "zd_fakty", t: "area", l: "What do the facts say?", h: "What supports my thought and what goes against it?", c: "zd" },
    { id: "zd_mysl", t: "area", l: "What would the Healthy Adult say?", h: "Kindly and realistically, like a wise friend", c: "zd" },
    { id: "zd_potrzeba", t: "chips", l: "What did I need?", o: L.potrzeby, c: "zd" },
    { id: "zd_dzialanie", t: "area", l: "What will I do now or next time?", c: "zd" },
    { id: "sPo", t: "sec", l: "After the exercise" },
    { id: "b_wiara_po", t: "pct", l: "How much do I believe the first thought now?" },
    { id: "c_sila_po", t: "scale", l: "Intensity of emotion now", lo: "weak", hi: "strongest" }
  ],
  podsumowanie: es => [`Belief in the first thought: ${przedPo(es, "b_wiara", "b_wiara_po", "%")}`, `Intensity of emotion: ${przedPo(es, "c_sila", "c_sila_po")}`, `Most common emotions: ${topN(es, "c_emocje") || "–"}`, `Most common needs: ${topN(es, "zd_potrzeba") || "–"}`] },

{ id: "pauza", etap: 1, tytul: "Pause: emotion and need", krotko: "One minute to check what I feel, where I feel it and what I need.", czas: "1 min", kiedy: "3 times a day: morning, afternoon, evening",
  opis: {
    cel: "Many people only notice emotions when they are very strong. Short, regular pauses teach you to read the signals earlier, while they are still easy to take care of.",
    kiedy: "Three times a day at fixed times. Set reminders on your phone.",
    kroki: ["Stop. Take one calm breath, with the out-breath longer than the in-breath.", "Mark what you’re feeling right now and how strongly.", "Check your body: where is there tension, heaviness, warmth?", "Ask: what do I need right now?", "Write one small step that will meet this need at least a little, and take it if you can."],
    przyklad: "2 pm · irritation 5/10 · tense shoulders · need: autonomy (I want to decide the pace of my work myself) · step: I say I’ll reply to the email after a break, and take a 10-minute break.",
    wskazowki: ["There are no wrong answers. “I don’t know what I feel” is also important information.", "When the name of the emotion doesn’t come, start with your body."]
  },
  pola: [
    { id: "emocje", t: "chips", l: "What am I feeling right now?", o: L.emocje },
    { id: "sila", t: "scale", l: "How strongly?", lo: "not at all", hi: "very" },
    { id: "napiecie", t: "scale", l: "Tension in the body", lo: "relaxed", hi: "very strong" },
    { id: "cialo", t: "chips", l: "Where do I feel it in my body?", o: L.cialo, inne: true },
    { id: "potrzeba", t: "chips", l: "What do I need right now?", o: L.potrzeby },
    { id: "krok", t: "text", l: "One small step for this need", h: "e.g. a glass of water, a message to a friend" }
  ],
  podsumowanie: es => [`Average intensity of emotion: ${avg(es.map(e => e.data.sila)) ?? "–"}/10, tension: ${avg(es.map(e => e.data.napiecie)) ?? "–"}/10`, `Most common emotions: ${topN(es, "emocje") || "–"}`, `Most common needs: ${topN(es, "potrzeba") || "–"}`] },

{ id: "potrzeby-tydzien", etap: 1, tytul: "Weekly needs wheel", krotko: "Once a week: how well I took care of each of the five core needs.", czas: "5 min", kiedy: "once a week, e.g. on Sunday evening",
  opis: {
    cel: "It shows which needs in your life are being met and which are waiting. After a few weeks, a clear pattern emerges that we can work with.",
    kiedy: "Once a week, ideally at a fixed time.",
    kroki: ["Think back over the past week.", "Rate each of the five core needs from 0 (not met at all) to 10 (fully met).", "Choose the need with the lowest rating.", "Plan one small, concrete step for the coming week: what, when, where."],
    przyklad: "Attachment 3, autonomy 6, expression 4, play 2, limits 7. Step: on Saturday a walk with a friend and an hour of drawing, without my phone.",
    wskazowki: ["You’ll find a description of the needs in the lesson “Your emotional needs”."]
  },
  pola: [
    { id: "wiez", t: "scale", l: "Secure attachment (safety, stability, care, acceptance)", lo: "not at all", hi: "fully" },
    { id: "autonomia", t: "scale", l: "Autonomy, competence and sense of identity", lo: "not at all", hi: "fully" },
    { id: "wyrazanie", t: "scale", l: "Freedom to express needs and emotions", lo: "not at all", hi: "fully" },
    { id: "zabawa", t: "scale", l: "Spontaneity and play", lo: "not at all", hi: "fully" },
    { id: "granice", t: "scale", l: "Realistic limits and self-control", lo: "not at all", hi: "fully" },
    { id: "krok", t: "area", l: "My small step for next week", c: "zd" }
  ],
  podsumowanie: es => [`Averages – attachment: ${avg(es.map(e => e.data.wiez)) ?? "–"}, autonomy: ${avg(es.map(e => e.data.autonomia)) ?? "–"}, expression: ${avg(es.map(e => e.data.wyrazanie)) ?? "–"}, play: ${avg(es.map(e => e.data.zabawa)) ?? "–"}, limits: ${avg(es.map(e => e.data.granice)) ?? "–"}`] },

{ id: "historia", etap: 1, tytul: "My needs story", krotko: "A one-off reflection: which of my needs were met in childhood and which were missing.", czas: "20–30 min", kiedy: "once, at the start of therapy (you can come back and add to it)", karta: true,
  opis: {
    cel: "Schemas form where a child’s needs went unanswered too often. This exercise helps you connect today’s difficulties with their source. It’s not about finding someone to blame, but about understanding.",
    kiedy: "At a calm moment, when you have time and feel safe. You can spread it over several days.",
    kroki: ["For each of the five core needs, think back to your childhood and adolescence (up to about 18).", "Write briefly: what was good and what was missing. Keywords are enough.", "Finally, write down the conclusions you drew about yourself and the world."],
    przyklad: "Secure attachment: “Mum was warm but often ill. Dad was rarely at home”. Conclusion: “I can’t count on anyone being there for me. I have to cope on my own”.",
    wskazowki: ["If the memories are very difficult, stop. We’ll work with them together in a session.", "After the exercise, do something soothing: a walk, a warm drink, a talk with someone close."]
  },
  pola: [
    { id: "nazwa", t: "text", l: "Title", h: "e.g. “My story – version 1”" },
    { id: "wiez", t: "area", l: "Secure attachment (safety, stability, care, acceptance)", h: "Was someone close, comforting, predictable? Did I feel loved unconditionally?", c: "dz" },
    { id: "autonomia", t: "area", l: "Autonomy, competence and sense of identity", h: "Could I have my own opinion, try things, make decisions?", c: "dz" },
    { id: "wyrazanie", t: "area", l: "Freedom to express needs and emotions", h: "Could I say what I wanted and what I felt, including anger and sadness?", c: "dz" },
    { id: "zabawa", t: "area", l: "Spontaneity and play", h: "Was there room for joy, fooling around, carefreeness?", c: "dz" },
    { id: "granice", t: "area", l: "Realistic limits and self-control", h: "Were the rules clear and reasonable? Too strict? Missing?", c: "dz" },
    { id: "wnioski", t: "area", l: "What conclusions did I draw about myself and the world?", c: "kr" }
  ] },

{ id: "czas", etap: 1, tytul: "Time for myself", krotko: "How much time in my day was really for me and how I spent it.", czas: "3 min", kiedy: "every evening, for a week",
  opis: {
    cel: "It shows how much time in your day there is for rest, pleasure and relationships, and how that time affects you.",
    kiedy: "Every evening for a week. Each activity is a separate entry.",
    kroki: ["Write down an activity in which you weren’t dealing with work duties or working “ahead”.", "Mark its type.", "Enter the approximate time in minutes.", "Rate the pleasure and how rested you felt."],
    przyklad: "Walking the dog in the park · movement, nature · 40 min · pleasure 7/10 · rest 6/10.",
    wskazowki: ["The report will add up the time for the whole week and calculate the daily average.", "“Doing nothing” counts too: it’s an important form of rest."]
  },
  pola: [
    { id: "co", t: "area", l: "What did I do?" },
    { id: "rodzaj", t: "chips", l: "Type", o: ["rest", "movement", "hobby", "meeting people", "nature", "culture", "home and family", "doing nothing"], inne: true },
    { id: "minuty", t: "num", l: "How long?", jedn: "min" },
    { id: "przyjemnosc", t: "scale", l: "Pleasure", lo: "none", hi: "huge" },
    { id: "odpoczynek", t: "scale", l: "How rested did I feel?", lo: "not at all", hi: "fully" }
  ],
  podsumowanie: es => { const sum = es.reduce((s, e) => s + (Number(e.data.minuty) || 0), 0); const dni = new Set(es.map(e => e.when.slice(0, 10))).size || 1; return [`Total: ${Math.floor(sum / 60)} h ${sum % 60} min over ${dni} days (on average ${Math.round(sum / dni)} min a day)`, `Average pleasure: ${avg(es.map(e => e.data.przyjemnosc)) ?? "–"}/10, rest: ${avg(es.map(e => e.data.odpoczynek)) ?? "–"}/10`]; } },

{ id: "kontakty", etap: 1, tytul: "Contact with people", krotko: "Each contact with another person and how close it was on a 0–10 scale.", czas: "2 min", kiedy: "after a contact or in the evening, for a week",
  opis: {
    cel: "It helps you see how many contacts you have, how close they are and how they affect you. It’s a starting point for planning changes in your relationships.",
    kiedy: "After each contact or all together in the evening. One contact is one entry.",
    kroki: ["Write down who the contact was with and in what form.", "Mark who took the initiative.", "Rate the closeness: 0–2 polite exchange, 3–4 talk about everyday matters, 5–6 I shared something about myself, 7–8 a talk about what I feel and what matters, 9–10 a very close, open contact.", "Rate your mood before and after."],
    przyklad: "Neighbour · short exchange · he started it · 5 min · closeness 2 · mood 4 → 5.",
    wskazowki: ["Short contacts and messages count too."]
  },
  pola: [
    { id: "kto", t: "text", l: "With whom?", h: "a name or role, e.g. neighbour, colleague" },
    { id: "forma", t: "choice", l: "Form of contact", o: ["in person", "phone call", "video", "messages", "short exchange"] },
    { id: "inicjatywa", t: "choice", l: "Who took the initiative?", o: ["me", "the other person", "both / by chance"] },
    { id: "minuty", t: "num", l: "How long did it last?", jedn: "min" },
    { id: "bliskosc", t: "scale", l: "Closeness of the contact", lo: "superficial", hi: "very close" },
    { id: "przed", t: "scale", l: "Mood before", lo: "very bad", hi: "very good" },
    { id: "po", t: "scale", l: "Mood after", lo: "very bad", hi: "very good" },
    { id: "uwagi", t: "area", l: "What did I notice?" }
  ],
  podsumowanie: es => { const sum = es.reduce((s, e) => s + (Number(e.data.minuty) || 0), 0); return [`Contacts: ${es.length} (on my initiative: ${es.filter(e => e.data.inicjatywa === "me").length}), total time: ${sum} min`, `Average closeness: ${avg(es.map(e => e.data.bliskosc)) ?? "–"}/10`, `Mood: ${przedPo(es, "przed", "po")}`]; } },

/* ═════════════ STAGE 2 · RECOGNISING MODES ═════════════ */
{ id: "tryby-krytyk", etap: 2, tytul: "Mode diary: the Critic", krotko: "Catching the Critic’s voice: what it says, where I know it from, how it affects me.", czas: "5 min", kiedy: "every time you hear a harsh, judging voice in your head",
  opis: {
    cel: "The Critic is an inner voice that judges, demands, shames or punishes. It often sounds like someone from the past. Before you learn to set it limits, you need to get to know it well: when it speaks up, what words it uses and what it does to how you feel. Simply naming it – “this is the Critic speaking, not me” – gives you a first bit of distance.",
    kiedy: "Every day, when you hear sentences like “you must”, “you should”, “you messed up again”, “you’re hopeless”, “you don’t deserve it”. To start with, 1–2 entries a day are enough.",
    kroki: ["Write down the situation in which the Critic spoke up.", "Write down its words word for word, in the second person, the way it talks to you (“You are…”, “Again you…”).", "Rate how much you believe it and how loud it was.", "Mark whether it was more demanding (pushing you to act) or punishing (shaming, putting you down).", "Ask: whose voice does this sound like? Where do I know these words from?", "Check what the Critic did to you: what emotions it stirred up and what you did afterwards.", "Finally, write one sentence the Healthy Adult could say back to it. If nothing comes, leave it blank."],
    przyklad: "Situation: a small mistake in an email to a client. Critic: “You’re careless. Everyone will see you’re not up to it” (belief 70%). Punishing. It sounds like my father when we did homework. Shame 7/10, I checked the email five more times. Healthy Adult: “A typo isn’t proof that I’m not up to it”.",
    wskazowki: ["The Critic often pretends to be your own voice or “common sense”. You’ll recognise it by its harsh tone and by the fact that it never says “that’s enough”.", "Healthy standards evaluate behaviour (“I made a mistake”); the Critic attacks the person (“I’m hopeless”).", "The Critic may get louder once you start watching it. That’s normal."]
  },
  pola: [
    { id: "sytuacja", t: "area", l: "Situation", h: "What was happening before the Critic spoke up?" },
    { id: "slowa", t: "area", l: "The Critic’s words (word for word)", h: "“You are…”, “Again you…”, “You must…”", c: "kr" },
    { id: "rodzaj", t: "choice", l: "The Critic was more…", o: ["demanding (pushing, rushing)", "punishing (shaming, putting down)", "both"], c: "kr" },
    { id: "wiara", t: "pct", l: "How much do I believe it?" },
    { id: "glosnosc", t: "scale", l: "How loud was it?", lo: "whisper", hi: "shout" },
    { id: "skad", t: "area", l: "Whose voice does this sound like? Where do I know these words from?" },
    { id: "emocje", t: "chips", l: "What did I feel?", o: L.emocje },
    { id: "zachowanie", t: "area", l: "What did I do afterwards?" },
    { id: "zd", t: "area", l: "What could the Healthy Adult say back to the Critic?", c: "zd" }
  ],
  podsumowanie: es => [`Average belief in the Critic: ${avg(es.map(e => e.data.wiara)) ?? "–"}%, loudness: ${avg(es.map(e => e.data.glosnosc)) ?? "–"}/10`, `Type: ${topN(es, "rodzaj") || "–"}`, `Emotions after the Critic: ${topN(es, "emocje") || "–"}`] },

{ id: "tryby-dziecko", etap: 2, tytul: "Mode diary: the Child", krotko: "When the Vulnerable, Angry or Impulsive Child speaks up and what it needs.", czas: "5 min", kiedy: "after a situation in which you suddenly felt younger, smaller, helpless or very angry",
  opis: {
    cel: "Child modes are the parts of you that feel like a child: intensely, with the whole body and in the “here and now”. They carry old emotions and needs. The Vulnerable Child feels sadness, fear, loneliness, shame. The Angry Child feels anger and a sense of injustice. The Impulsive Child wants it “now” and can’t stand waiting. The aim of the diary is to notice when they speak up and to learn to ask: what does this Child need?",
    kiedy: "When an emotion is clearly stronger than the situation calls for, or you have the feeling “here we go again”. 3–5 entries a week.",
    kroki: ["Describe the situation: just the facts.", "Mark the emotions and their intensity, and your bodily sensations.", "Ask yourself: “How old am I right now?”. Write down the first answer that comes.", "Choose which Child spoke up.", "Ask the Child: “What do you need right now?”. Mark the need.", "Consider what in your reaction was justified and what “came from the past”.", "Write down what the Healthy Adult said or did (or could do) for this Child."],
    przyklad: "My partner came home later and didn’t text. Anxiety 8/10, lump in the throat. I feel like an 8-year-old. Vulnerable Child. Need: secure attachment (certainty that the bond is safe). Justified: I wanted to know everything was okay. From the past: the belief that he’ll leave me. Healthy Adult: “You’re scared, I understand. I’m here with you. We’ll ask him calmly”.",
    wskazowki: ["The emotion alone doesn’t decide the mode. Sadness after a loss is often a healthy adult reaction. The Child shows itself through intensity, rigidity and a sense of being younger.", "When the emotion is very strong (8–10), first take care of calming down; make the entry later."]
  },
  pola: [
    { id: "sytuacja", t: "area", l: "Situation" },
    { id: "emocje", t: "chips", l: "Emotions", o: L.emocje },
    { id: "sila", t: "scale", l: "Intensity of emotion", lo: "weak", hi: "strongest" },
    { id: "cialo", t: "chips", l: "Body", o: L.cialo, inne: true },
    { id: "lata", t: "text", l: "How old am I right now?", h: "The first answer that comes" },
    { id: "dziecko", t: "choice", l: "Which Child spoke up?", o: L.dzieci, c: "dz" },
    { id: "potrzeba", t: "chips", l: "What does it need?", o: L.potrzeby, c: "dz" },
    { id: "uzasadnione", t: "area", l: "What in my reaction was justified, and what came from the past?" },
    { id: "zd", t: "area", l: "What did the Healthy Adult say or do for the Child?", c: "zd" }
  ],
  podsumowanie: es => [`Most often: ${topN(es, "dziecko") || "–"}`, `Average intensity of emotion: ${avg(es.map(e => e.data.sila)) ?? "–"}/10`, `Most common needs: ${topN(es, "potrzeba") || "–"}`] },

{ id: "tryby-ochrona", etap: 2, tytul: "Mode diary: protective modes", krotko: "When I withdraw, shut down, give in or take control, and what that protects me from.", czas: "5 min", kiedy: "after a situation in which you reacted “the old way”: shutting down, escaping, giving in, controlling",
  opis: {
    cel: "Protective (coping) modes protect you from the pain of the Vulnerable Child and from the Critic’s attacks. They were once needed, but today they often come at a cost: they cut you off from emotions, closeness and what you really need. The diary helps you see when they switch on, what they protect you from and how much it costs you.",
    kiedy: "2–4 entries a week, when you notice that something “switched you off”, that you said “yes” while thinking “no”, or that you escaped into your phone, food, work or perfectionism.",
    kroki: ["Describe the situation.", "Mark which protective mode switched on and what exactly you were doing.", "Ask: what was this mode protecting me from – which feeling, which thoughts? What would have happened if it hadn’t switched on?", "Write down the gain (what it gave you in the short term) and the cost (what you lost in the longer term).", "Write down what you really needed and how the Healthy Adult could take care of it differently."],
    przyklad: "A phone argument with my sister. Detached Self-Soother: two hours of series and sweets. It protected me from sadness and the thought “nobody wants me”. Gain: relief, I didn’t think about it. Cost: the evening was lost, the next morning I felt bad again, nothing was cleared up. Need: secure attachment (care, acceptance). Healthy Adult: I would message a friend and give myself 15 minutes to cry.",
    wskazowki: ["Appreciate these modes: they once helped you survive. We don’t fight them; we look for healthier ways.", "A helpful question: “What is this mode protecting me from right now?”."]
  },
  pola: [
    { id: "sytuacja", t: "area", l: "Situation" },
    { id: "tryb", t: "chips", l: "Which protective mode switched on?", o: L.ochrona, inne: true, c: "rs" },
    { id: "co", t: "area", l: "What exactly was I doing?", c: "rs" },
    { id: "przed", t: "area", l: "What was it protecting me from? (which feeling, which thoughts)", h: "What would have happened if it hadn’t switched on?", c: "dz" },
    { id: "zysk", t: "area", l: "Short-term gain" },
    { id: "koszt", t: "area", l: "Longer-term cost" },
    { id: "potrzeba", t: "chips", l: "What did I really need?", o: L.potrzeby },
    { id: "zd", t: "area", l: "How could the Healthy Adult take care of it differently?", c: "zd" }
  ],
  podsumowanie: es => [`Most common protective modes: ${topN(es, "tryb") || "–"}`, `Needs underneath: ${topN(es, "potrzeba") || "–"}`] },

{ id: "tryby-zd", etap: 2, tytul: "Mode diary: the Healthy Adult", krotko: "Everyday moments in which I acted as the Healthy Adult.", czas: "3 min", kiedy: "every evening",
  opis: {
    cel: "The Healthy Adult is in each of us: it notices what is happening, understands emotions and needs, cares for the Child, sets limits for the Critic and chooses actions in line with your values. It often works quietly and we don’t notice it. This diary teaches you to see it, and what we notice grows.",
    kiedy: "Every evening. One situation is enough, even a very small one.",
    kroki: ["Think back over the day and find one moment when you acted, at least a little, as the Healthy Adult.", "Describe it: what was happening and what you did.", "Mark what exactly the Healthy Adult did (noticed, took care, set a limit…).", "Write down how you felt afterwards.", "Rate how strong your Healthy Adult was today."],
    przyklad: "My boss criticised a report. Instead of apologising and staying up all night, I asked what exactly to fix and fixed it the next morning. Healthy Adult: noticed the Critic, set a limit on work. Afterwards: calm, a bit of pride. Strength: 6/10.",
    wskazowki: ["Small things count: I drank some water when I was tired; I said “no” to one request.", "If nothing comes to mind, ask: what did I do today that I would have handled worse six months ago?"]
  },
  pola: [
    { id: "sytuacja", t: "area", l: "The situation and what I did" },
    { id: "co", t: "chips", l: "What did the Healthy Adult do?", o: ["noticed a mode", "understood an emotion", "took care of a need", "comforted the Child", "set a limit for the Critic", "held back a protective mode", "expressed a need directly", "took care of rest / pleasure", "acted in line with my values"], inne: true, c: "zd" },
    { id: "potem", t: "area", l: "How did I feel afterwards?" },
    { id: "sila", t: "scale", l: "How strong was my Healthy Adult today?", lo: "barely there", hi: "in charge all day", c: "zd" }
  ],
  podsumowanie: es => [`Average strength of the Healthy Adult: ${avg(es.map(e => e.data.sila)) ?? "–"}/10`, `Most often: ${topN(es, "co", 4) || "–"}`] },

{ id: "niechce", etap: 2, tytul: "From “I don’t want” to “I want”", krotko: "From an emotion, through “I don’t want” and “I want”, to the need behind them.", czas: "5 min", kiedy: "when an emotion appears that is too strong, out of proportion to the situation or doesn’t go away for a long time",
  opis: {
    cel: "Every emotion is useful to us. By nature it is adaptive: it tells us something important about the situation we are in. Sometimes, however, an emotion is out of proportion to the situation, very strong or long-lasting. That is information too: it tells us that in this situation a deep, core need has not been met. The exercise helps you read this information: first what you don’t want, then what you want instead, and finally which need lies behind it.",
    kiedy: "Refer to specific events from today or the last few days, not to general dissatisfaction with life. 3–4 entries a week.",
    kroki: ["Briefly describe what happened. Just the facts, as a camera would record them.", "Name what you feel. Choose one or more basic emotions.", "Check whose voice it is. Often several modes speak at once, so you can mark two or three.", "Ask: what is this emotion telling me? First write down what you don’t want in this situation. This is the voice of the Angry Child, which objects to what hurts it.", "Then reframe it as “I want”: what would you like instead? This is the voice of the Vulnerable Child, which says what it is missing. Write it concretely, as something that could happen.", "Choose which of the core needs has not been met."],
    przyklad: "My dad criticised my decision to change jobs. I feel: anger, sadness. Whose voice: Angry Child, Vulnerable Child. I don’t want (Angry Child): him to judge my decisions and tell me what I should do. I want (Vulnerable Child): him to appreciate that I thought it through myself and to ask how I feel about it. Need: autonomy, competence and sense of identity; secure attachment (acceptance).",
    wskazowki: ["An emotion is not a problem to get rid of. It is a signal worth reading.", "The “I want” doesn’t have to be realistic straight away. What matters is that it’s clear.", "One need can be met in many ways. If this person won’t give you what you want, ask: who or what else can?"]
  },
  pola: [
    { id: "sytuacja", t: "text", l: "What happened?" },
    { id: "emocje", t: "chips", l: "1. What do I feel?", o: L.emocje },
    { id: "glos", t: "chips", l: "2. Whose voice is it?", h: "You can mark two or three answers.", o: ["Vulnerable Child", "Angry Child", "Impulsive Child", "Critic", "Healthy Adult", "I don’t know"], max: 3 },
    { id: "s_mowi", t: "sec", l: "3. What is this emotion telling me?" },
    { id: "niechce", t: "area", l: "That I don’t want something. What don’t I want?", h: "This is the voice of the Angry Child: it shows what has crossed my boundaries.", c: "kr" },
    { id: "chce", t: "area", l: "That I want something. What do I want instead?", h: "This is the voice of the Vulnerable Child: it shows what I’m missing and longing for.", c: "dz" },
    { id: "potrzeba", t: "chips", l: "4. Which unmet need lies behind it?", o: L.potrzeby, c: "dz" }
  ],
  podsumowanie: es => [`Most common emotions: ${topN(es, "emocje") || "–"}`, `Most common needs: ${topN(es, "potrzeba") || "–"}`, `Whose voice: ${topN(es, "glos") || "–"}`] },

{ id: "kolo", etap: 2, tytul: "Awareness Wheel", krotko: "A full breakdown of a situation: from the facts, through wishes and needs, to the outcome.", czas: "15 min", kiedy: "2–3 times a week, for one important situation",
  opis: {
    cel: "The wheel lets you break a difficult situation into parts and see the whole chain: from facts, through body, feelings and thoughts, to wishes, needs, modes and actions. The most important part is distinguishing wishes (what I wanted in that moment) from needs (what really mattered underneath) and checking whether the need was met.",
    kiedy: "Start with situations that are already over and are not the hardest ones. Over time you can go through the wheel in your head, during the situation.",
    kroki: ["Facts: what would a camera record?", "Bodily sensations: what was happening in your body?", "Feelings: which emotions and how strong?", "Thoughts: what did you tell yourself, how did you interpret it?", "Wishes: what did you want in that moment?", "Needs: what really mattered underneath?", "Modes: which modes switched on?", "Actions taken: what did you actually do?", "Choices: what could the Healthy Adult have done to meet the need?", "Outcome: was the need met?"],
    przyklad: "Facts: a friend cancelled our meeting by text. Body: heaviness in the chest. Feelings: sadness 6, anger 4. Thoughts: “I’m not important to anyone”. Wish: that he would come after all. Need: closeness, feeling important. Modes: Vulnerable Child, then Detached Protector. Action: I replied “ok” and withdrew into myself. Healthy Adult’s choice: write that I’m sorry and suggest another date. Outcome: no.",
    wskazowki: ["When you get stuck on one element, move on and come back to it at the end.", "An outcome of “no” is not a failure. It’s information about what to work on."]
  },
  pola: [
    { id: "fakty", t: "area", l: "Situation and facts", h: "What would a camera record?" },
    { id: "cialo", t: "area", l: "Bodily sensations" },
    { id: "uczucia", t: "chips", l: "Feelings", o: L.emocje },
    { id: "sila", t: "scale", l: "Intensity of feelings", lo: "weak", hi: "strongest" },
    { id: "mysli", t: "area", l: "Thoughts" },
    { id: "pragnienia", t: "area", l: "Wishes", h: "What did I want in that moment?" },
    { id: "potrzeby", t: "chips", l: "Needs", o: L.potrzeby, c: "dz" },
    { id: "tryby", t: "chips", l: "Schema modes", o: L.tryby, inne: true },
    { id: "dzialania", t: "area", l: "Actions taken" },
    { id: "wybory", t: "area", l: "Choices to meet the need", h: "What could the Healthy Adult do?", c: "zd" },
    { id: "rezultat", t: "choice", l: "Outcome: were the needs met?", o: ["yes", "partly", "no"] },
    { id: "rezultat_opis", t: "area", l: "Comment on the outcome" }
  ],
  podsumowanie: es => [`Outcome: ${["yes", "partly", "no"].map(r => `${r} – ${es.filter(e => e.data.rezultat === r).length}`).join(", ")}`, `Most common modes: ${topN(es, "tryby", 4) || "–"}`, `Most common needs: ${topN(es, "potrzeby") || "–"}`] },

{ id: "pdt", etap: 2, tytul: "Cognitive Mode Diary", krotko: "An in-depth analysis: five aspects of me, the justified and the excessive reaction.", czas: "20 min", kiedy: "for one important situation a week",
  opis: {
    cel: "The most detailed diary (after A. Arntz and H. van Genderen). It helps you see how several modes were active at once in one situation, separate what was justified from what was excessive, and plan a better response.",
    kiedy: "Once a week, for a situation that really mattered to you.",
    kroki: ["Describe the event, emotions, thoughts and behaviour.", "For each of the five aspects, write down what it did or said in this situation. Skip the ones that weren’t there.", "Separate the justified reaction from the excessive one.", "Consider how other modes made the situation worse.", "Write down a better view, a better solution and how you might have felt then."],
    przyklad: "Justified: I was disappointed that nobody asked for my opinion. Excessive: I decided that everyone looks down on me and didn’t speak to the team for two days.",
    wskazowki: ["If any part is difficult, leave it. We’ll finish it together in the session."]
  },
  pola: [
    { id: "wydarzenie", t: "area", l: "Activating event" },
    { id: "emocje", t: "chips", l: "Emotions", o: L.emocje },
    { id: "sila", t: "scale", l: "Intensity of emotion", lo: "weak", hi: "strongest" },
    { id: "mysli", t: "area", l: "Thoughts" },
    { id: "zachowanie", t: "area", l: "Behaviour" },
    { id: "s1", t: "sec", l: "Five aspects of me" },
    { id: "obronca", t: "area", l: "Detached Protector", c: "rs" },
    { id: "wrazliwe", t: "area", l: "Vulnerable Child", c: "dz" },
    { id: "zle", t: "area", l: "Angry / Impulsive Child", c: "kr" },
    { id: "krytyk", t: "area", l: "Critic", c: "kr" },
    { id: "zd", t: "area", l: "Healthy Adult", c: "zd" },
    { id: "s2", t: "sec", l: "My reaction" },
    { id: "uzasadniona", t: "area", l: "Which part was justified?" },
    { id: "nadmiarowa", t: "area", l: "Which part was excessive?" },
    { id: "pogorszenie", t: "area", l: "What did other modes do to make the situation worse?" },
    { id: "s3", t: "sec", l: "Desired reactions", c: "zd" },
    { id: "spojrzenie", t: "area", l: "What view would be better for me?", c: "zd" },
    { id: "rozwiazanie", t: "area", l: "What could I have done better?", c: "zd" },
    { id: "emocje_po", t: "area", l: "How might I have felt then?" }
  ] },

{ id: "moje-tryby", etap: 2, tytul: "My map of modes", krotko: "My own names and descriptions for my modes: what they look like, what they say, what they need.", czas: "20 min", kiedy: "once, after the lessons on modes (worth adding to)", karta: true,
  opis: {
    cel: "Modes are easier to recognise when they have their own personal names and descriptions. “Little Ola”, “Mr Demanding”, “The Glass Wall” are easier to remember than textbook names.",
    kiedy: "After reading the module 3 lessons in Learn. Add to it when you notice something new.",
    kroki: ["For each mode, come up with your own name or image.", "Write down what it usually says, how it behaves, how you feel it in your body.", "Write down when it most often appears.", "For the Child and the Healthy Adult, write down what they need and what helps."],
    przyklad: "Critic: “Mr Pencil”. Says: “Correct it one more time”. Appears at work and around my parents. In the body: clenched jaw.",
    wskazowki: ["You can also draw your modes in a notebook and bring the drawing to a session."]
  },
  pola: [
    { id: "nazwa", t: "text", l: "Title of the map", h: "e.g. “My map – December”" },
    { id: "dziecko", t: "area", l: "My Vulnerable Child", h: "name, how old it is, what it feels, what it needs", c: "dz" },
    { id: "zle", t: "area", l: "My Angry / Impulsive Child", c: "kr" },
    { id: "krytyk", t: "area", l: "My Critic", h: "name, what it says, whose voice, when it speaks up", c: "kr" },
    { id: "ochrona", t: "area", l: "My protective modes", h: "which ones, when, what they protect me from", c: "rs" },
    { id: "zd", t: "area", l: "My Healthy Adult", h: "name or image, what it can do, when it is strongest", c: "zd" },
    { id: "szczesliwe", t: "area", l: "My Happy Child", h: "what makes it happy, when it appears", c: "em" }
  ] },

/* ═════════════ STAGE 3 · CHANGING REACTIONS ═════════════ */
{ id: "karta", etap: 3, tytul: "Flashcard", krotko: "A ready-made Healthy Adult response to a recurring situation. To read in a difficult moment.", czas: "15 min", kiedy: "prepare it once (ideally in a session), read it in difficult moments", karta: true, bezDaty: true,
  opis: {
    cel: "A flashcard (coping card) is a classic schema therapy tool. When a schema is active, it’s hard to think clearly. The card then reminds you of what you know in calm moments: where this reaction comes from, what reality looks like and what you can do. It has four parts: acknowledging the emotion, naming the schema, checking reality and a pointer for what to do.",
    kiedy: "Prepare a card for a situation that often repeats itself and triggers a schema. Read it when that situation happens, and at first every day too, so that it sinks in.",
    kroki: ["Name the card, e.g. “When my partner is late”.", "Acknowledgement: “Right now I feel…, because…”. Name the emotion and the trigger without judging.", "Schema: “I know this is probably my schema/mode…, which developed because… Because of it, I tend to…”.", "Reality: “Although I believe that…, in reality… Evidence: …”.", "To the Child: one warm sentence from the Healthy Adult.", "Action: “So, although I feel like…, instead I will…”.", "Read the finished card out loud. If anything sounds false, correct it together with your therapist."],
    przyklad: "“When my boss criticises me”. Right now I feel shame and fear, because my boss pointed out a mistake. I know this is my Defectiveness schema, which developed because at home every mistake meant punishment. Because of it, I tend to think I’m not good enough. Although I believe I’m about to be fired, in reality my boss gives feedback to everyone, and I got a good annual review. To the Child: “You have the right to make mistakes. You are okay”. So, although I feel like correcting everything late into the night, I’ll correct this one point and finish work at 5 pm.",
    wskazowki: ["The best cards are short and written in your own words.", "You can have several cards for different situations. You’ll find them all on the Start screen, under “My flashcards”, and can open each with one tap."]
  },
  pola: [
    { id: "nazwa", t: "text", l: "Card name", h: "e.g. “When my boss criticises me”" },
    { id: "kiedy", t: "area", l: "When will this card be useful?" },
    { id: "uczucie", t: "area", l: "Acknowledgement: right now I feel…, because…" },
    { id: "schemat", t: "area", l: "Schema: I know this is probably my schema/mode…, which developed because… Because of it, I tend to…", c: "dz" },
    { id: "prawda", t: "area", l: "Reality: although I believe that…, in reality… Evidence:", c: "zd" },
    { id: "dziecku", t: "area", l: "To my Child I say…", c: "zd" },
    { id: "robie", t: "area", l: "Action: so, although I feel like…, instead I will…", c: "zd" }
  ] },

{ id: "zasoby", etap: 3, tytul: "Healthy Adult resources", krotko: "My list of strengths, supportive people, successes and ways that help.", czas: "20 min", kiedy: "prepare it once, add to it every week, read it on bad days", karta: true,
  opis: {
    cel: "In a difficult moment, the schema and the Critic hide everything that is good and strong in you. The list of resources is the Healthy Adult’s “first-aid kit”: it reminds you what you can lean on and what has helped before.",
    kiedy: "Prepare it at a calm moment. Add something at least once a week. Read it when you’re having a hard time or before a difficult situation.",
    kroki: ["Go through all the sections in turn. Write in keywords.", "If it’s hard to find strengths, ask: what do the people close to me appreciate about me? What would a friend say about me?", "Under “what helps me”, write specific actions that really worked.", "Add anchor sentences that strengthen you: your own or ones you heard in a session.", "Come back to the list and add to it."],
    przyklad: "Strengths: persistence, sense of humour, I can listen. People: Kate, my brother, my therapist. Successes: I finished university while working, I moved out on my own. Helps: walking the dog, a shower, music. Sentence: “I don’t have to be perfect to be enough”.",
    wskazowki: ["The Critic may say this is “showing off”. It isn’t showing off; it’s an honest list of facts."]
  },
  pola: [
    { id: "nazwa", t: "text", l: "Title", h: "e.g. “My first-aid kit”" },
    { id: "mocne", t: "area", l: "My strengths and skills", c: "zd" },
    { id: "osoby", t: "area", l: "People I can count on", c: "zd" },
    { id: "sukcesy", t: "area", l: "What I have already achieved (small things too)", c: "zd" },
    { id: "pomaga", t: "area", l: "What helps me when things are hard", c: "zd" },
    { id: "wartosci", t: "area", l: "What matters to me (values)", c: "zd" },
    { id: "miejsca", t: "area", l: "Places, things and senses that soothe me", c: "zd" },
    { id: "zdania", t: "area", l: "My anchor sentences", c: "zd" }
  ] },

{ id: "zd-obraz", etap: 3, tytul: "My Healthy Adult in a picture", krotko: "A vivid picture of myself at my best. To read before a difficult situation.", czas: "15 min", kiedy: "prepare it once (ideally after a session on the Healthy Adult), read it before difficult situations", karta: true, bezDaty: true,
  opis: {
    cel: "The Healthy Adult is in you, even if it’s hard to find in difficult moments. The easiest way to call it up is through the memory of a situation in which you already were the Healthy Adult. The more precisely you describe it (feelings, body, posture, image of yourself), the easier it will be to return to it when you need it. The exercise comes from imagery work in schema therapy.",
    kiedy: "At a calm moment. Read the finished card before a situation that worries you, and recall your posture as you do.",
    kroki: ["Sit comfortably and take a few calm breaths. You can close your eyes.", "Recall a situation that was difficult, but which you handled well and look back on with some pride. Something small is enough.", "Feel again what you felt then and where in your body it was.", "Find a body posture that fits this feeling. Take it up now.", "Imagine a photo of yourself from that moment. What can you see in it?", "Give your Healthy Adult a name and write down a sentence it could say to you."],
    przyklad: "Situation: I calmly told my boss I couldn’t finish two projects at once and suggested an order. I felt: calm and proud, warmth in my chest. Posture: upright, feet firmly on the floor, calm breathing. In the photo: I look straight ahead, speak slowly, my hands rest calmly on the table. Name: “The Calm Captain”. Sentence: “You know what you need, and you can say it”.",
    wskazowki: ["If nothing comes to mind, look for a situation in which you took care of someone else. That is your Healthy Adult too.", "You can have several such cards, from different situations."]
  },
  pola: [
    { id: "nazwa", t: "text", l: "What do I call my Healthy Adult?", h: "e.g. “The Calm Captain”, “Wise Me”" },
    { id: "sytuacja", t: "area", l: "A situation in which I was the Healthy Adult", h: "Difficult, but I handled it well." },
    { id: "uczucia", t: "area", l: "What did I feel and where in my body?", c: "zd" },
    { id: "postawa", t: "area", l: "What body posture fits this?", c: "zd" },
    { id: "obraz", t: "area", l: "What can be seen in my “photo” from that moment?", c: "zd" },
    { id: "zdanie", t: "area", l: "What does my Healthy Adult say to me?", c: "zd" }
  ] },

{ id: "zd-codziennie", etap: 3, tytul: "Strengthening the Healthy Adult every day", krotko: "In the evening, mark what strengthened your Healthy Adult today.", czas: "1 min", kiedy: "every evening",
  opis: {
    cel: "The Healthy Adult grows like a muscle: through everyday, ordinary activities. Some activities activate it particularly well, e.g. learning something new, movement or taking responsibility. This exercise helps you notice them and plan them consciously.",
    kiedy: "Every evening, for at least two weeks. One minute is enough.",
    kroki: ["Think back over the day.", "Mark everything from the list that you did today. If you did something else that strengthened you, add it.", "Rate how strong your Healthy Adult was today.", "If you like, write down one thing you’ll do tomorrow."],
    przyklad: "Marked: movement, ticked off a task and rewarded myself, a talk about what matters. Strength: 6/10. Tomorrow: a new recipe for dinner.",
    wskazowki: ["If on a bad day you don’t mark anything, that’s information too. Then plan one of the simplest things from the list for tomorrow.", "After two weeks, the report will show what strengthens you most often. It’s worth having those things in your weekly plan."]
  },
  pola: [
    { id: "co", t: "chips", l: "What did I do today?", o: ["learned something new", "talked about what matters", "took responsibility for something", "moved my body", "fixed something", "took care of my health", "read something", "spent time on my hobby", "helped someone or explained something", "finished a task and rewarded myself", "tried something new", "wrote myself something kind"], inne: true, c: "zd" },
    { id: "sila", t: "scale", l: "How strong was my Healthy Adult today?", lo: "barely there", hi: "very strong" },
    { id: "jutro", t: "text", l: "What will I do tomorrow? (optional)", c: "zd" }
  ],
  podsumowanie: es => [`Average strength of the Healthy Adult: ${avg(es.map(e => e.data.sila)) ?? "–"}/10`, `Most often: ${topN(es, "co", 4) || "–"}`] },

{ id: "zd-3zdania", etap: 3, tytul: "The Healthy Adult in three sentences", krotko: "A quick response in a difficult moment: compassion, a realistic conclusion, action.", czas: "3 min", kiedy: "in a difficult moment or before a situation that worries you",
  opis: {
    cel: "The Healthy Adult responds to a difficult situation in three steps. First it shows compassion: it understands where the emotion comes from. Then it draws a realistic conclusion, neither harsh like the Critic nor terrified like the Child. Finally, it points to what to do. The order matters: without compassion, the conclusion sounds like yet another judgement.",
    kiedy: "Whenever you feel the Critic, the Child or a protective mode speaking up. Over time you’ll put these three sentences together in your head, without writing.",
    kroki: ["Briefly describe the situation.", "Compassion: “It makes sense that I feel…, because…”. Take your history into account.", "Realistic conclusion: “But that doesn’t mean that… In reality…”.", "Action: “So right now I’ll…”. One specific step."],
    przyklad: "Situation: I need to tell a colleague that her jokes hurt me. Compassion: “It makes sense that I’m scared. At home, disagreeing always ended in a row”. Conclusion: “But that doesn’t mean it will be like that now. I have the right to say what bothers me, and she usually reacts calmly”. Action: “So tomorrow over coffee I’ll tell her in one sentence”.",
    wskazowki: ["Write to yourself the way you would talk to someone close in the same situation.", "If the compassion sentence sounds artificial, start with: “Anyone in my place…”."]
  },
  pola: [
    { id: "sytuacja", t: "text", l: "Situation" },
    { id: "wspolczucie", t: "area", l: "1. Compassion", h: "“It makes sense that I feel…, because…”", c: "dz" },
    { id: "wniosek", t: "area", l: "2. Realistic conclusion", h: "“But that doesn’t mean that… In reality…”", c: "zd" },
    { id: "dzialanie", t: "area", l: "3. Action", h: "“So right now I’ll…”", c: "zd" }
  ] },

{ id: "krytyk", etap: 3, tytul: "Card: a limit for the Critic", krotko: "Eight steps to set the Critic a limit and take care of the Child.", czas: "10 min", kiedy: "when the Critic is loud",
  opis: {
    cel: "Once you can recognise the Critic, it’s time to set it a limit. You don’t negotiate with the Critic: the Healthy Adult says “stop” to it, and then turns warmly to the Vulnerable Child that the Critic has hurt.",
    kiedy: "In the moment when the Critic is loud, or in the evening after such a situation.",
    kroki: ["Describe the situation.", "Write down the Critic’s words word for word and rate how much you believe them.", "Check what you feel in your body.", "Ask where you know this voice from.", "Ask what the Vulnerable Child feels and what it needs.", "Gather the facts that contradict the Critic.", "Healthy Adult to the Critic: briefly and firmly, e.g. “Stop. You won’t talk to me like that”.", "Healthy Adult to the Child: warmly, like a caring adult.", "Decide what you’ll do now instead of the old reaction. Rate your belief in the Critic again."],
    przyklad: "Critic: “You’ve put on weight again, you’re hopeless” (80%). Facts: I eat healthily, I exercise 3 times a week. To the Critic: “Stop. You don’t get to judge my body”. To the Child: “You’re okay just as you are”. Now: I’m going for a walk instead of changing clothes five times. Belief after: 40%.",
    wskazowki: ["At first the Critic may get louder. Persistence matters more here than strength.", "Speak to the Critic in the second person (“you”), and to yourself with care."]
  },
  pola: [
    { id: "sytuacja", t: "area", l: "1. Situation" },
    { id: "glos", t: "area", l: "2. The Critic’s voice – word for word", c: "kr" },
    { id: "wiara_przed", t: "pct", l: "How much do I believe the Critic?" },
    { id: "cialo", t: "chips", l: "What do I feel in my body?", o: L.cialo, inne: true },
    { id: "skad", t: "area", l: "3. Where do I know this voice from?" },
    { id: "dziecko", t: "area", l: "4. What does the Vulnerable Child feel and need?", c: "dz" },
    { id: "fakty", t: "area", l: "5. Facts: what contradicts the Critic?" },
    { id: "do_krytyka", t: "area", l: "6. Healthy Adult to the Critic", h: "“Stop. …”", c: "zd" },
    { id: "do_dziecka", t: "area", l: "7. Healthy Adult to the Child", c: "zd" },
    { id: "teraz", t: "area", l: "8. What will I do now?" },
    { id: "wiara_po", t: "pct", l: "How much do I believe the Critic now?" }
  ],
  podsumowanie: es => [`Belief in the Critic: ${przedPo(es, "wiara_przed", "wiara_po", "%")}`] },

{ id: "dowody", etap: 3, tytul: "Evidence diary", krotko: "Every day I collect facts that contradict my schema.", czas: "3 min", kiedy: "every evening, for several weeks",
  opis: {
    cel: "A schema works like a filter: it only lets through information that confirms it. The evidence (positive data) diary deliberately collects what the filter leaves out. After a few weeks you have it in black and white that the schema doesn’t tell the whole truth.",
    kiedy: "Every evening. Write the schema belief once, then keep adding evidence.",
    kroki: ["Write down the belief you are working on, e.g. “People find me boring”.", "Rate how much you believe it today.", "Write down everything from today that contradicts it, even small things.", "Write down a Healthy Adult belief that fits the facts better."],
    przyklad: "Belief: “Nobody likes me” (70%). Evidence: a colleague invited me for coffee, my neighbour asked about my health, my sister sent me a photo. Healthy Adult: “There are people who like me and think about me” (belief in the schema after a week: 50%).",
    wskazowki: ["The Critic will say this evidence “doesn’t count”. Write it down anyway.", "Also look for evidence in how others react to you, not just in your achievements."]
  },
  pola: [
    { id: "przekonanie", t: "text", l: "Schema belief", c: "kr" },
    { id: "wiara", t: "pct", l: "How much do I believe it today?" },
    { id: "dowody", t: "area", l: "Today’s evidence that contradicts it", h: "even small things", c: "zd" },
    { id: "zdrowe", t: "area", l: "Healthy Adult belief", c: "zd" }
  ],
  podsumowanie: es => { const w = es.slice().sort((a, b) => a.when.localeCompare(b.when)).map(e => e.data.wiara).filter(v => typeof v === "number"); return [`Belief in the schema: ${w.length ? w[0] + "% at the start of the period → " + w[w.length - 1] + "% at the end" : "–"}`, `Entries with evidence: ${es.filter(e => e.data.dowody).length}`]; } },

{ id: "zyski", etap: 3, tytul: "Gains and costs of a mode", krotko: "An honest balance: what a protective mode or the Critic gives me and what it costs me.", czas: "15 min", kiedy: "once, for a chosen mode (ideally after discussing it in a session)", karta: true,
  opis: {
    cel: "Protective modes and the Critic persist because they give something: relief, a sense of control, protection from pain. Until we see that, it’s hard to change them. The balance lets you honestly weigh the gains and costs and decide what you want to change.",
    kiedy: "Once for each mode we are working with. You can come back and add to it.",
    kroki: ["Choose a mode.", "Write down when it switches on.", "List all the gains: what it gives you in the short term and what it protects you from. Take them seriously.", "List all the costs: for your health, relationships, work, joy, self-worth.", "Consider where this mode came from: when was it needed?", "Write down a conclusion: what you want to keep, what to change, and how to meet the same need in a healthier way."],
    przyklad: "Perfectionistic Overcontroller. Gains: nobody can find fault with me, I feel in control, I get praised at work. Costs: I sleep 5 hours, I have no time for the people close to me, I never feel satisfied. Where from: at home only top marks were “good enough”. Conclusion: I keep the care, I give up correcting things a third time; a task is “finished” when it meets 80% of my standards.",
    wskazowki: ["Don’t judge the mode. It was once the best solution you had."]
  },
  pola: [
    { id: "nazwa", t: "text", l: "Mode", h: "e.g. Perfectionistic Overcontroller, Critic, Detached Self-Soother" },
    { id: "kiedy", t: "area", l: "When does it switch on?" },
    { id: "zyski", t: "area", l: "Gains: what does it give me, what does it protect me from?", c: "rs" },
    { id: "koszty", t: "area", l: "Costs: what does it cost me?", c: "kr" },
    { id: "skad", t: "area", l: "Where did it come from? When was it needed?", c: "dz" },
    { id: "wniosek", t: "area", l: "Conclusion: what do I keep, what do I change, how will I meet the need in a healthier way?", c: "zd" }
  ] },

{ id: "listy", etap: 3, tytul: "A letter I won’t send", krotko: "A letter to the Critic, to my childhood self or from the Healthy Adult.", czas: "20–30 min", kiedy: "when your therapist suggests it, usually after imagery or chair work", karta: true,
  opis: {
    cel: "Writing lets you express what couldn’t be said, and consolidate the Healthy Adult’s new perspective. The letter is not for sending: it’s for you.",
    kiedy: "At a calm moment, with time for the emotions that may come after writing.",
    kroki: ["Choose the type of letter.", "To the Critic: write how it affected you, what you no longer accept and what will be different from now on.", "To your childhood self: write what you know now that you didn’t know then, what you want to tell them and what you promise.", "From the Healthy Adult: write to yourself in a difficult moment, the way someone wise, warm and present would write.", "Read the letter out loud. Write down what you felt."],
    przyklad: "“Little Tom, I know you sat alone in your room and were scared when the grown-ups shouted. It wasn’t your fault. Now I’m an adult and I’m here with you. You don’t have to earn attention any more”.",
    wskazowki: ["Sadness or anger may come up. That’s natural. After writing, do something soothing.", "You can bring the letter to a session or keep it just for yourself."]
  },
  pola: [
    { id: "rodzaj", t: "choice", l: "Type of letter", o: ["to the Critic", "to my childhood self", "from the Healthy Adult to me", "other"] },
    { id: "nazwa", t: "text", l: "Title", h: "e.g. “Letter to the Critic – December”" },
    { id: "tresc", t: "area", l: "The letter" },
    { id: "po", t: "area", l: "What did I feel reading it out loud?" }
  ] },

{ id: "troska", etap: 3, tytul: "A daily gesture of care", krotko: "One small thing a day for my Vulnerable Child.", czas: "2 min", kiedy: "every day",
  opis: {
    cel: "The Vulnerable Child needs to experience the care that was once missing. A regular daily gesture teaches the Healthy Adult to take care of it outside sessions too.",
    kiedy: "Every day. Ideally at a fixed time, e.g. in the evening.",
    kroki: ["Do one small, nice thing for yourself with your Child in mind: a warm tea in your favourite mug, a blanket, a walk, your favourite music.", "Say one warm sentence to the Child.", "Write down how it reacted and what you felt."],
    przyklad: "A bath with my favourite oil. I said: “I’m glad you’re here. You deserve a rest”. Strange at first, then calm. Warmth: 5/10.",
    wskazowki: ["At first it may feel artificial or bring up sadness. That’s normal."]
  },
  pola: [
    { id: "gest", t: "area", l: "What did I do for my Child today?", c: "dz" },
    { id: "slowa", t: "area", l: "What did I say to it?", c: "zd" },
    { id: "reakcja", t: "area", l: "How did it react? What did I feel?" },
    { id: "cieplo", t: "scale", l: "How much warmth did I feel towards myself?", lo: "none", hi: "a lot" }
  ],
  podsumowanie: es => [`Average warmth towards myself: ${avg(es.map(e => e.data.cieplo)) ?? "–"}/10`] },

{ id: "bezpieczne", etap: 3, tytul: "Safe place", krotko: "A short practice diary for the “safe place” imagery exercise.", czas: "5–10 min", kiedy: "every day or every other day, after the exercise has been introduced in a session",
  opis: {
    cel: "The safe place is an image in which you feel calm and protected. Regular practice teaches your body to calm down quickly and prepares you for imagery work in sessions.",
    kiedy: "Every day or every other day, at a calm moment. Later also before a difficult situation.",
    kroki: ["Sit comfortably, close your eyes or look at one point.", "Call up your place (real or imagined). See the colours and the light.", "Hear the sounds, feel the smells, the temperature, the ground beneath you.", "Notice the calm in your body. You can add an anchor gesture, e.g. a hand on your breastbone.", "After a few minutes, slowly come back to the room. Write down how it went."],
    przyklad: "A beach at sunset, warm sand, the sound of the waves. Tension 6 → 3. A thought about work came up for a moment; I came back to the sound of the waves.",
    wskazowki: ["If something unsettling appears in the place, open your eyes and choose another place, or we’ll talk about it in a session.", "The place doesn’t have to be perfect. What matters is that it’s yours."]
  },
  pola: [
    { id: "miejsce", t: "text", l: "My place" },
    { id: "minuty", t: "num", l: "How many minutes?", jedn: "min" },
    { id: "przed", t: "scale", l: "Tension before", lo: "calm", hi: "very strong" },
    { id: "po", t: "scale", l: "Tension after", lo: "calm", hi: "very strong" },
    { id: "uwagi", t: "area", l: "What did I notice?" }
  ],
  podsumowanie: es => [`Practice: ${es.length} times`, `Tension: ${przedPo(es, "przed", "po")}`] },

{ id: "interpretacja", etap: 3, tytul: "STOP: change the interpretation", krotko: "When the first interpretation triggers a strong emotion: fear, sadness, anger, shame, guilt or jealousy.", czas: "10 min", kiedy: "when the emotion is strong (5/10 or more)",
  opis: {
    cel: "The first interpretation often takes one of several recurring forms: catastrophising (fear), pessimistic (sadness), hostile (anger), self-blaming (guilt), shaming (shame), rejection or abandonment (sadness, fear), mistrustful, comparing (jealousy), helpless, demanding or focused on unfairness. Recognising which one you fall into is half the battle. The exercise helps you stop at the first interpretation, separate it from the facts and find others: realistic, kinder and sometimes funny.",
    kiedy: "When the emotion goes above 5/10. With anger: don’t reply and don’t make decisions until the emotion has settled.",
    kroki: ["S – Stop: name the emotion, its intensity and the first interpretation. Mark what type it is (there may be several). Rate how much you believe it.", "T – Take a step back: a few breaths, some distance.", "O – Observe: separate the facts from the interpretation (the camera test) and check for thinking traps.", "P – Proceed with a new view: find at least three other versions, one funny and one most realistic.", "Rate the emotion and your belief again. Decide what you’ll do next."],
    przyklad: "My boss wrote: “Let’s talk tomorrow”. Catastrophising: “He’s going to fire me” (80%, fear 8). Facts: one sentence, no tone. Other versions: he wants to discuss the project, he has a new task, he wants to plan something. Funny: a film trailer – “One email. One night. Tomorrow at ten…”. Realistic: “I don’t know what it’s about; I’ll find out tomorrow”. After: 40%, fear 4.",
    wskazowki: ["With anger, humour should lower the tension, not be used as a weapon.", "Thinking traps: fortune-telling, mind-reading, assuming bad intentions, overgeneralising, labelling, mental filter, “shoulds”."]
  },
  pola: [
    { id: "s1", t: "sec", l: "S – Stop: notice" },
    { id: "sytuacja", t: "area", l: "Situation" },
    { id: "rodzaj", t: "chips", l: "Type of interpretation", o: ["catastrophising: “something terrible will happen” (fear)", "pessimistic: “nothing will work, it’ll always be like this” (sadness)", "hostile: “they’re doing it on purpose” (anger)", "self-blaming: “it’s my fault” (guilt)", "shaming: “I made a fool of myself” (shame)", "rejection: “I don’t matter to anyone” (sadness, grief)", "abandonment: “they’ll leave me” (fear)", "mistrustful: “they want to use me” (fear, anger)", "comparing: “others have it better” (jealousy)", "helpless: “there’s nothing I can do” (fear, sadness)", "demanding: “it has to be perfect” (anxiety)", "unfairness: “it’s not fair” (anger, grief)"] },
    { id: "emocje", t: "chips", l: "Emotion", o: L.emocje },
    { id: "sila_przed", t: "scale", l: "Intensity of emotion", lo: "weak", hi: "strongest" },
    { id: "interpretacja", t: "area", l: "My first interpretation", c: "kr" },
    { id: "wiara_przed", t: "pct", l: "How much do I believe it?" },
    { id: "s2", t: "sec", l: "O – Separate the facts" },
    { id: "fakty", t: "area", l: "Facts (the camera test)" },
    { id: "pulapki", t: "chips", l: "Thinking traps", o: ["fortune-telling", "mind-reading", "bad intentions", "overgeneralising", "labelling", "mental filter", "“shoulds”"] },
    { id: "s3", t: "sec", l: "P – Reframe", c: "zd" },
    { id: "inne", t: "area", l: "At least three other versions", c: "zd" },
    { id: "komiczna", t: "area", l: "A funny version", c: "zd" },
    { id: "realistyczna", t: "area", l: "The most realistic version", c: "zd" },
    { id: "sila_po", t: "scale", l: "Intensity of emotion now", lo: "weak", hi: "strongest" },
    { id: "wiara_po", t: "pct", l: "How much do I believe the first interpretation now?" },
    { id: "dalej", t: "area", l: "What will I do now?" }
  ],
  podsumowanie: es => [`Intensity of emotion: ${przedPo(es, "sila_przed", "sila_po")}`, `Belief in the interpretation: ${przedPo(es, "wiara_przed", "wiara_po", "%")}`, `Types: ${topN(es, "rodzaj") || "–"}`] },

{ id: "zlosc", etap: 3, tytul: "Anger thermometer", krotko: "The highest level of anger during the day, early warning signs and what helped.", czas: "3 min", kiedy: "every evening",
  opis: {
    cel: "Anger is a healthy signal that a boundary has been crossed or something is unfair. The problem arises when it rises so fast that it takes over. The thermometer teaches you to notice it earlier, while it’s still easy to turn back.",
    kiedy: "Every evening, on calm days too (then enter a low level).",
    kroki: ["Mark the highest level of anger during the day: 0–3 green zone, 4–6 yellow (time for STOP), 7–10 red (take a break, no decisions or messages).", "Describe the situation.", "Mark the early signs and the moment you noticed them.", "Check what was underneath the anger.", "Write down what you did and what helped."],
    przyklad: "7/10. A traffic jam and being late for a meeting. Clenched fists, tunnel thinking, I noticed halfway. Underneath: tiredness and fear of being judged. What helped: music and three slow breaths.",
    wskazowki: ["Anger often covers sadness, fear, shame or tiredness."]
  },
  pola: [
    { id: "poziom", t: "scale", l: "Highest level of anger today", lo: "calm", hi: "explosion" },
    { id: "sytuacja", t: "area", l: "In what situation?" },
    { id: "sygnaly", t: "chips", l: "Early signs", o: ["clenched jaw", "clenched fists", "hot face", "fast breathing", "raised voice", "tunnel thinking", "urge to react immediately"], inne: true },
    { id: "zauwazenie", t: "choice", l: "When did I notice the anger?", o: ["at the start", "halfway", "at its peak", "only afterwards"] },
    { id: "pod", t: "chips", l: "What was underneath the anger?", o: ["sadness", "fear", "shame", "tiredness", "sense of unfairness", "helplessness", "nothing else"], inne: true, c: "dz" },
    { id: "zrobilem", t: "area", l: "What did I do? What helped?", c: "zd" }
  ],
  podsumowanie: es => { const p = es.map(e => e.data.poziom).filter(v => typeof v === "number"); return [`Average level: ${avg(p) ?? "–"}/10, highest: ${p.length ? Math.max(...p) : "–"}, days in the red zone: ${p.filter(v => v >= 7).length}`, `Underneath the anger: ${topN(es, "pod") || "–"}`]; } },

{ id: "liscie", etap: 3, tytul: "Leaves on a stream", krotko: "A practice diary: observing thoughts from a distance.", czas: "5–10 min", kiedy: "every day, for at least two weeks",
  opis: {
    cel: "An exercise from acceptance and commitment therapy (ACT). It teaches you to look at your thoughts rather than through them: to notice them as events in your mind that come and go.",
    kiedy: "Every day, for a few minutes, ideally at a fixed time.",
    kroki: ["Sit comfortably. Close your eyes or look at one point.", "Imagine you are sitting on the bank of a gentle stream with leaves floating on it.", "Place each thought on a leaf and let it float away: words, images, plans, including “this isn’t working”.", "When you notice that a thought has carried you away, gently come back to the bank.", "After the exercise, briefly write down how it went."],
    przyklad: "8 min · ease 4/10 · carried away 4–10 times · thoughts: shopping list, conversation with my boss, “I’m doing it wrong”.",
    wskazowki: ["At first it doesn’t work, and that’s how it should be. Each return to the bank is one “repetition”.", "The aim is not relaxation or an empty mind, but noticing."]
  },
  pola: [
    { id: "minuty", t: "num", l: "How many minutes did I practise?", jedn: "min" },
    { id: "latwosc", t: "scale", l: "How easy was it to observe my thoughts?", lo: "kept getting carried away", hi: "easy" },
    { id: "porwania", t: "choice", l: "How many times did I notice a thought carrying me away?", o: ["not once", "1–3", "4–10", "more"] },
    { id: "mysli", t: "area", l: "What thoughts floated by?" },
    { id: "trudne", t: "area", l: "What was difficult or interesting?" }
  ],
  podsumowanie: es => { const sum = es.reduce((s, e) => s + (Number(e.data.minuty) || 0), 0); return [`Practice: ${es.length} times, ${sum} min in total`, `Average ease: ${avg(es.map(e => e.data.latwosc)) ?? "–"}/10`]; } },

{ id: "stop-act", etap: 3, tytul: "STOP: a moment of freedom", krotko: "A DBT technique: stop, step back, observe, and only then act.", czas: "2 min", kiedy: "in a moment of strong emotion, or when you feel you’re about to react “the old way”; practise in calm moments too",
  opis: {
    cel: "Between stimulus and response there is a space, and in it the freedom to choose. STOP is a technique from dialectical behaviour therapy (DBT). It helps you regain this space: stop the automatic reaction, come back to the present and only then choose what to do.",
    kiedy: "When an emotion is rising and you feel you’re about to say or do something under its influence. Practise in calm moments too; then it’s easier to reach for STOP in a difficult situation.",
    kroki: ["S – Stop: freeze for a moment. Say nothing, do nothing, don’t reply.", "T – Take a step back: withdraw from the situation mentally (and physically, if needed). Take a few calm breaths, with the out-breath longer than the in-breath.", "O – Observe: notice what is happening around you and inside you. Make contact with the present: touch something (the table, the back of the chair, your own hands), name what you see and hear, feel your feet on the floor.", "P – Proceed mindfully: only now decide what to do. Ask: what will help me in this situation, and what will make it worse?"],
    przyklad: "An argument on a chat, I want to write something sharp straight away. S: I put my phone down. T: I get up from my desk, three slow breaths. O: I touch the cool windowsill and name: “grey sky, the hum of the fridge, a mug on the table”. Anger drops from 8 to 5. P: I’ll reply in half an hour, calmly, in one sentence.",
    wskazowki: ["The most important part is S: stopping alone gives you time, which the emotion doesn’t like.", "The O step isn’t about analysing. It’s about contact with your senses and with what is here and now."]
  },
  pola: [
    { id: "co", t: "text", l: "What was happening?" },
    { id: "emocje", t: "chips", l: "What did I feel?", o: L.emocje },
    { id: "sila", t: "scale", l: "Intensity of emotion before STOP", lo: "weak", hi: "strongest" },
    { id: "s_s", t: "sec", l: "S and T – Stop, take a step back" },
    { id: "krok", t: "area", l: "How did I stop and step back?", h: "e.g. I put my phone down, went to another room, three breaths" },
    { id: "s_o", t: "sec", l: "O – Observe" },
    { id: "zauwazam", t: "area", l: "What did I notice around me and inside me?", h: "What did I touch, what did I name, what did I hear?" },
    { id: "s_p", t: "sec", l: "P – Proceed mindfully", c: "zd" },
    { id: "wybor", t: "area", l: "What did I choose?", c: "zd" },
    { id: "sila_po", t: "scale", l: "Intensity of emotion after STOP", lo: "weak", hi: "strongest" }
  ],
  podsumowanie: es => [`Intensity of emotion: ${przedPo(es, "sila", "sila_po")}`, `Most common emotions: ${topN(es, "emocje") || "–"}`] },

{ id: "ugruntowanie", etap: 3, tytul: "Back to the here and now", krotko: "Which grounding techniques work best for me.", czas: "2 min", kiedy: "after using a grounding technique",
  opis: {
    cel: "When there is too much emotion (panic, anger) or too little (numbness, being “cut off”), you fall out of your window of tolerance. Grounding helps you come back. The diary shows which techniques work for you in particular.",
    kiedy: "After each use of a technique. Practise them on calm days too.",
    kroki: ["Describe what was happening and whether you were over-aroused or cut off.", "Rate the tension before.", "Use a technique: 5-4-3-2-1 (5 things I see, 4 I hear, 3 I can touch, 2 smells, 1 taste), feet firmly on the floor, 4–6 breathing, cool water on your hands, naming “where I am, when, how old I am”, movement.", "Rate the tension after."],
    przyklad: "Panic on the tram · over-aroused · 8 → 4 · 5-4-3-2-1 and feet on the floor.",
    wskazowki: ["If the emotions are very strong (8–10), ground yourself first and write the entry later."]
  },
  pola: [
    { id: "kiedy", t: "text", l: "What was happening?" },
    { id: "stan", t: "choice", l: "I was…", o: ["over-aroused", "cut off, numb", "hard to say"] },
    { id: "przed", t: "scale", l: "Tension before", lo: "calm", hi: "very strong" },
    { id: "techniki", t: "chips", l: "What did I use?", o: ["5-4-3-2-1", "feet on the floor", "breathing with a longer out-breath", "cool water on my hands", "a warm drink", "naming: where I am, when", "movement, a walk", "anchor: an object, a smell, a sentence", "contact with someone close", "safe place"], inne: true, c: "zd" },
    { id: "po", t: "scale", l: "Tension after", lo: "calm", hi: "very strong" }
  ],
  podsumowanie: es => [`Tension: ${przedPo(es, "przed", "po")}`, `Most common techniques: ${topN(es, "techniki") || "–"}`] },

/* ═════════════ STAGE 4 · ACTING IN NEW WAYS ═════════════ */
{ id: "eksperyment", etap: 4, tytul: "Behavioural experiment", krotko: "I test in practice whether what my schema predicts really happens.", czas: "10 min before + 5 min after", kiedy: "once a week, planned in a session or on your own",
  opis: {
    cel: "A schema predicts what will happen (“if I say no, they’ll reject me”), and so we avoid new behaviours. An experiment is a safe test: you do something differently and compare the prediction with what really happened. New experience changes a schema more effectively than persuasion.",
    kiedy: "Plan it before the situation and complete it afterwards. Start with small steps.",
    kroki: ["Describe the belief you want to test and rate how much you believe it.", "Plan the experiment: what exactly you’ll do, when, with whom.", "Write down your prediction: what do you think will happen? How will you recognise it?", "Write down what might get in the way and how you’ll deal with it.", "Carry out the experiment.", "Write down what really happened, what you learned and how you now rate the belief."],
    przyklad: "Belief: “If I ask for help, they’ll think I’m weak” (80%). Experiment: on Wednesday I’ll ask a colleague to check my spreadsheet. Prediction: he’ll grimace and say something snide. Result: he said “sure” and thanked me for asking. Conclusion: asking for help is normal. Belief after: 40%.",
    wskazowki: ["There are no failed experiments. Even if the prediction comes true, you learn something important, and we’ll discuss it in a session.", "The Critic may try to talk you out of the experiment. Write down what it says."]
  },
  pola: [
    { id: "s1", t: "sec", l: "Before the experiment" },
    { id: "przekonanie", t: "area", l: "The belief I’m testing", c: "kr" },
    { id: "wiara_przed", t: "pct", l: "How much do I believe it?" },
    { id: "plan", t: "area", l: "What exactly will I do? When, with whom?" },
    { id: "przewidywanie", t: "area", l: "What do I predict? How will I recognise it?" },
    { id: "przeszkody", t: "area", l: "What might get in the way and how will I deal with it?" },
    { id: "s2", t: "sec", l: "After the experiment", c: "zd" },
    { id: "wynik", t: "area", l: "What really happened?", c: "zd" },
    { id: "wniosek", t: "area", l: "What did I learn?", c: "zd" },
    { id: "wiara_po", t: "pct", l: "How much do I believe the belief now?" }
  ],
  podsumowanie: es => [`Experiments: ${es.length}, with a result: ${es.filter(e => e.data.wynik).length}`, `Belief in the beliefs: ${przedPo(es, "wiara_przed", "wiara_po", "%")}`] },

{ id: "asertywnosc", etap: 4, tytul: "Expressing a need", krotko: "One “no”, one request or my own opinion a week, and how it went.", czas: "5 min", kiedy: "once or twice a week",
  opis: {
    cel: "The Compliant Surrenderer mode and the Critic often teach us that our own needs matter less. The Healthy Adult can say what it wants, refuse and set a boundary: calmly, without attacking and without apologising for having needs.",
    kiedy: "Plan one small situation a week. Start with easier people and matters.",
    kroki: ["Choose a situation: a refusal, a request, your own opinion or a boundary.", "Name the need you are taking care of.", "Put together an “I” sentence: “When…, I feel…, I need… Could you…?” or briefly: “No, thank you, I can’t manage it this time”.", "Write down what the Critic or the Compliant Surrenderer predicted.", "Say it. Pay attention to your tone and posture: calmly, without justifying yourself.", "Write down what happened and how you felt."],
    przyklad: "Saying no to my mum, who wanted me to come over on Saturday. Need: rest. Sentence: “Mum, I won’t come this Saturday, I need to rest. I can call you on Sunday”. Critic: “She’ll be hurt, you’re selfish”. Result: she was a bit hurt, but said “I understand”. Me: guilt 4/10, but also relief and pride.",
    wskazowki: ["Feeling guilty after setting a boundary is normal. It doesn’t mean you did something wrong.", "You don’t have to justify yourself. One sentence of explanation is enough."]
  },
  pola: [
    { id: "rodzaj", t: "choice", l: "What did I do?", o: ["said no", "asked for something", "gave my opinion", "set a boundary"] },
    { id: "sytuacja", t: "area", l: "The situation and with whom" },
    { id: "potrzeba", t: "chips", l: "Which need did I take care of?", o: L.potrzeby },
    { id: "zdanie", t: "area", l: "What exactly did I say?", c: "zd" },
    { id: "krytyk", t: "area", l: "What did the Critic / Compliant Surrenderer predict?", c: "kr" },
    { id: "wynik", t: "area", l: "What really happened?" },
    { id: "trudnosc", t: "scale", l: "How difficult was it?", lo: "easy", hi: "very difficult" },
    { id: "satysfakcja", t: "scale", l: "How do I feel about it?", lo: "bad", hi: "very good" }
  ],
  podsumowanie: es => [`Attempts: ${es.length} (${topN(es, "rodzaj", 4) || "–"})`, `Difficulty: ${avg(es.map(e => e.data.trudnosc)) ?? "–"}/10, satisfaction: ${avg(es.map(e => e.data.satysfakcja)) ?? "–"}/10`] },

{ id: "wartosci", etap: 4, tytul: "A small step towards my values", krotko: "Planning and taking small steps in line with what matters.", czas: "3 min", kiedy: "plan at the start of the week, complete after doing it",
  opis: {
    cel: "Values are directions that give life meaning. Small steps turn them into everyday action and strengthen the Healthy Adult.",
    kiedy: "At the start of the week, plan 2–3 steps. After doing one, come back to the entry and complete it.",
    kroki: ["Choose an area and a value.", "Plan a minimal version of the step: 2–10 minutes, doable even on a bad day. What, when, where?", "After doing it, mark whether it worked and write down how it was, without judging."],
    przyklad: "Relationships · being an attentive friend · on Thursday I’ll message Anna and ask how her job interview went · yes · she was pleased, we talked for half an hour.",
    wskazowki: ["If a step didn’t work, make it smaller rather than giving up."]
  },
  pola: [
    { id: "obszar", t: "choice", l: "Area", o: ["relationships", "work and growth", "health and rest", "pleasure and joy"] },
    { id: "wartosc", t: "text", l: "Value" },
    { id: "krok", t: "area", l: "Small step: what, when, where?", c: "zd" },
    { id: "zrobione", t: "choice", l: "Did it work?", o: ["yes", "partly", "not yet"] },
    { id: "jak", t: "area", l: "How was it?" }
  ],
  podsumowanie: es => [`Steps: ${es.length}, done: ${es.filter(e => e.data.zrobione === "yes").length}, partly: ${es.filter(e => e.data.zrobione === "partly").length}`] },

{ id: "radosc", etap: 4, tytul: "Happy Child diary", krotko: "Moments of joy, play, curiosity and lightness that I deliberately invite.", czas: "3 min", kiedy: "every day or several times a week",
  opis: {
    cel: "The Happy Child appears when needs are met. For many people it has very little room, because the Critic says play is a waste of time. This diary helps you invite it more often and notice what wakes it up.",
    kiedy: "Plan at least one “impractical” pleasure a week. Write down spontaneous good moments too.",
    kroki: ["Do something just for pleasure, without a goal and without being “productive”.", "Write down what it was and what you felt.", "Notice whether the Critic spoke up (“waste of time”) and what you answered.", "Rate the joy."],
    przyklad: "Making dumplings with my daughter and fooling around with flour. Joy 8/10. Critic: “What a mess, and you have emails to answer”. Answer: “The emails can wait, this matters more”.",
    wskazowki: ["Remember what made you happy as a child: drawing, building, dancing, nature, music. It’s often worth going back to it."]
  },
  pola: [
    { id: "co", t: "area", l: "What brought me joy?", c: "em" },
    { id: "uczucia", t: "chips", l: "What did I feel?", o: ["joy", "lightness", "curiosity", "calm", "closeness", "pride", "gratitude", "excitement"], inne: true, c: "em" },
    { id: "krytyk", t: "area", l: "Did the Critic speak up? What did I answer?", c: "kr" },
    { id: "radosc", t: "scale", l: "Joy", lo: "a little", hi: "huge" }
  ],
  podsumowanie: es => [`Moments of joy: ${es.length}, on average ${avg(es.map(e => e.data.radosc)) ?? "–"}/10`] },

{ id: "dobre", etap: 4, tytul: "Good moments and things done", krotko: "In the evening: three things done and one good moment.", czas: "3 min", kiedy: "every evening",
  opis: {
    cel: "The Critic and low mood mainly see what didn’t work. This exercise teaches you to see the rest and builds a sense of agency.",
    kiedy: "Every evening, ideally before bed.",
    kroki: ["List three things you did today, small ones too.", "Write down one good moment.", "Mark which need was met then.", "Rate your mood for the day."],
    przyklad: "Done: I got up despite being tired, replied to a difficult email, cooked dinner. Good moment: coffee on the balcony in the sun. Need: rest. Mood 6/10.",
    wskazowki: ["On a hard day, “I got out of bed” really does count."]
  },
  pola: [
    { id: "zrobione", t: "area", l: "Three things I did today" },
    { id: "chwila", t: "area", l: "One good moment", c: "em" },
    { id: "potrzeba", t: "chips", l: "Which need was met then?", o: L.potrzeby },
    { id: "nastroj", t: "scale", l: "Mood of the day", lo: "very bad", hi: "very good" }
  ],
  podsumowanie: es => [`Average mood: ${avg(es.map(e => e.data.nastroj)) ?? "–"}/10`, `Needs met: ${topN(es, "potrzeba") || "–"}`] },

{ id: "plan", etap: 4, tytul: "My plan for harder days", krotko: "Warning signs, what helps, who supports me. A relapse prevention plan.", czas: "20 min", kiedy: "towards the end of therapy (worth updating)", karta: true,
  opis: {
    cel: "Schemas weaken, but in times of stress, tiredness or change they can come back. The plan helps you recognise early that an old pattern is taking over, and quickly reach for what works.",
    kiedy: "Towards the end of therapy, ideally together in a session. Update it when something changes.",
    kroki: ["List your early warning signs: behaviours, thoughts, feelings.", "List the situations that usually trigger the schema.", "List the exercises and actions that work best for you.", "Write down the people who can support you and how to ask them.", "Write down how you’ll know it’s worth coming back for a few sessions.", "Add one sentence from the Healthy Adult for a day like that."],
    przyklad: "Signs: I work past 10 pm, stop calling friends, the Critic gets louder. What helps: the Awareness Wheel, a walk, the “When my boss criticises me” card. People: Anna, my brother. Sessions: when the signs last longer than 2 weeks.",
    wskazowki: ["A relapse is not a failure. It’s a signal to reach for the tools you already know."]
  },
  pola: [
    { id: "nazwa", t: "text", l: "Title", h: "e.g. “My plan – December version”" },
    { id: "sygnaly", t: "area", l: "My early warning signs", c: "kr" },
    { id: "wyzwalacze", t: "area", l: "Situations that usually trigger the schema" },
    { id: "pomaga", t: "area", l: "What helps me (exercises, actions)", c: "zd" },
    { id: "osoby", t: "area", l: "Who can support me and how to ask them", c: "zd" },
    { id: "konsultacja", t: "area", l: "When I come back for a session" },
    { id: "zdanie", t: "area", l: "A sentence from the Healthy Adult for a day like that", c: "zd" }
  ] },

/* ═════════════ COUPLES ═════════════ */
{ id: "cykl-para", etap: 5, tytul: "Our mode cycle", krotko: "A map of our recurring “dance”: what triggers me, what triggers my partner and how we wind each other up.", czas: "20 min", kiedy: "once, after the lesson on couples therapy (each partner separately)", karta: true,
  opis: {
    cel: "In a couple, one person’s modes trigger the other’s. Seeing the whole cycle lets you treat it as a shared opponent, instead of looking for someone to blame.",
    kiedy: "Each partner fills it in separately, about themselves. Compare your maps in a session.",
    kroki: ["Describe a typical situation in which an argument starts.", "Write down what you feel underneath (the Child) and what you need.", "Write down what you do on the outside (a protective or attacking mode).", "Write down how your partner sees and feels it: what they do in response.", "Write down how this winds you up further.", "Write down where the Healthy Adult could interrupt the cycle."],
    przyklad: "Situation: my partner comes home and sits down with his phone. Underneath: loneliness, need for closeness. On the outside: I criticise (“You don’t care about anything”). Partner: withdraws, goes quiet. This winds me up: I shout louder. Way out: “I miss you, will you sit with me for 10 minutes?”.",
    wskazowki: ["Describe your partner kindly, the way an impartial observer would."]
  },
  pola: [
    { id: "nazwa", t: "text", l: "Title", h: "e.g. “Our evening cycle”" },
    { id: "start", t: "area", l: "A typical starting situation" },
    { id: "pod", t: "area", l: "What do I feel underneath and what do I need?", c: "dz" },
    { id: "zewnatrz", t: "area", l: "What do I do on the outside?", c: "rs" },
    { id: "partner", t: "area", l: "What does my partner do in response?" },
    { id: "nakreca", t: "area", l: "How does this wind me up further?", c: "kr" },
    { id: "wyjscie", t: "area", l: "Where can the Healthy Adult interrupt the cycle?", c: "zd" }
  ] },

{ id: "gora-lodowa", etap: 5, tytul: "The iceberg", krotko: "What could be seen in the argument and what was underneath.", czas: "10 min", kiedy: "after an argument, once emotions have settled",
  opis: {
    cel: "In an argument you only see the tip of the iceberg: anger, shouting, coldness or withdrawal. Underneath are the Vulnerable Child’s emotions and a need. The exercise helps you speak from the base of the iceberg, not from its tip.",
    kiedy: "After an argument, once emotions have settled. Each partner separately, about themselves.",
    kroki: ["Describe the situation.", "Write down what could be seen on the outside (your behaviour).", "Name the emotion on the surface.", "Ask what was underneath: sadness, fear, shame, feeling rejected? Remember that sometimes sadness is on the surface and anger is underneath.", "Name your mode and your need.", "Put together a message: “When…, on the surface I feel…, but underneath there is… I need…”."],
    przyklad: "On the surface: anger, raised voice. Underneath: fear that I don’t matter. Need: closeness. “When you don’t reply all day, on the surface I feel angry, but underneath I’m afraid I don’t matter to you. I need one short message”.",
    wskazowki: ["Don’t judge your partner; focus on your own iceberg."]
  },
  pola: [
    { id: "sytuacja", t: "area", l: "Situation" },
    { id: "widac", t: "area", l: "What could be seen on the outside?" },
    { id: "wierzch", t: "chips", l: "Emotion on the surface", o: L.emocje, c: "kr" },
    { id: "pod", t: "chips", l: "Emotions underneath", o: L.emocje, c: "dz" },
    { id: "tryb", t: "chips", l: "My mode", o: L.tryby, inne: true },
    { id: "potrzeba", t: "chips", l: "My need", o: L.potrzeby },
    { id: "komunikat", t: "area", l: "How will I say it to my partner?", h: "“When…, on the surface I feel…, but underneath there is… I need…”", c: "zd" }
  ],
  podsumowanie: es => [`On the surface: ${topN(es, "wierzch") || "–"}; underneath: ${topN(es, "pod") || "–"}`] },

{ id: "przerwa", etap: 5, tytul: "Time-out in an argument", krotko: "How the agreed time-out and the return to the conversation went.", czas: "3 min", kiedy: "after each time-out",
  opis: {
    cel: "Once the cycle gets going, talking rarely helps. An agreed time-out lets both of you get back into your window of tolerance. The diary shows what works and helps refine the rules.",
    kiedy: "After each time-out.",
    kroki: ["Signal: an agreed word or gesture. Either of you can use it.", "Separate for the agreed time (usually 20–30 minutes), without finishing your sentence or slamming doors.", "STOP on your own: breath, body, mode, need. No rehearsing arguments.", "Come back at the agreed time. The person who asked for the time-out starts.", "Write down how it went."],
    przyklad: "Signs: raised voice, feeling hot. I asked for it. Tension 8. 25 min. I noticed the Angry Child, a need for respect. We came back calmly. What helped: a walk around the block.",
    wskazowki: ["A time-out is not running away. It differs from withdrawal because it is agreed and ends with coming back."]
  },
  pola: [
    { id: "sygnaly", t: "area", l: "What early signs did I notice?" },
    { id: "kto", t: "choice", l: "Who asked for the time-out?", o: ["me", "my partner", "both of us"] },
    { id: "poziom", t: "scale", l: "Tension at the time-out", lo: "calm", hi: "very strong" },
    { id: "minuty", t: "num", l: "How long was the time-out?", jedn: "min" },
    { id: "stop", t: "area", l: "What did I notice during STOP?", h: "mode, emotion, need" },
    { id: "powrot", t: "choice", l: "Did we come back to the conversation?", o: ["yes, calmly", "yes, but it was hard", "no"] },
    { id: "pomoglo", t: "area", l: "What helped? What should we change?", c: "zd" }
  ],
  podsumowanie: es => [`Time-outs: ${es.length}, came back to the conversation: ${es.filter(e => (e.data.powrot || "").startsWith("yes")).length}`, `Average tension: ${avg(es.map(e => e.data.poziom)) ?? "–"}/10`] },

{ id: "rozmowa", etap: 5, tytul: "Partner dialogue", krotko: "Preparing for and summing up an agreed conversation about one issue.", czas: "10 min before + 5 min after", kiedy: "once a week, at an agreed time",
  opis: {
    cel: "A partner dialogue has rules that protect you from slipping into the old cycle: the speaker talks about themselves, the listener listens and repeats back, then you swap roles. Preparing helps you talk about needs, not blame.",
    kiedy: "Once a week, at a calm, agreed time (not during an argument). 20–30 minutes.",
    kroki: ["Before: choose one issue.", "Prepare an “I” message: “When…, I feel…, I need… Could you…?”.", "During, as the speaker: briefly, about yourself, without “always” and “never”.", "During, as the listener: don’t interrupt, don’t defend yourself, repeat in your own words (“Do I understand correctly that…?”), acknowledge your partner’s feelings.", "Swap roles. Only look for solutions once you both feel heard.", "After: write down what you heard and what you agreed."],
    przyklad: "Issue: weekends. “When we both work at weekends, I feel lonely. I need time together. Can we keep Saturday afternoon free?” What I heard: he misses it too, but is afraid of falling behind. Agreement: Saturday from 3 pm with no work.",
    wskazowki: ["At first the dialogue may feel artificial. It’s like learning to dance: first the steps, then the flow."]
  },
  pola: [
    { id: "sprawa", t: "text", l: "The issue I want to talk about" },
    { id: "komunikat", t: "area", l: "My “I” message", h: "“When…, I feel…, I need… Could you…?”", c: "zd" },
    { id: "uslyszalem", t: "area", l: "What did I hear from my partner?" },
    { id: "ustalenia", t: "area", l: "What did we agree?", c: "zd" },
    { id: "wysluchanie", t: "scale", l: "How heard did I feel?", lo: "not at all", hi: "fully" }
  ],
  podsumowanie: es => [`Conversations: ${es.length}, average sense of being heard: ${avg(es.map(e => e.data.wysluchanie)) ?? "–"}/10`] }
];
