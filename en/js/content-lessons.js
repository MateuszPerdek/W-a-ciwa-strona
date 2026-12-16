/* © 2026 Mateusz Perdek, Gabinety CBT Młyńska. All rights reserved. Copying or distribution without the author's written consent is prohibited. */
/* My Map – educational content (learning path in modules)
   Each lesson: id, etap (module), tytul (title), min (reading time), opis (description), html, cwiczenia (related exercises). */

const ETAPY = [
  { id: 1, tytul: "Foundations", opis: "What schema therapy is, how we work together, where emotions come from and which needs lie behind them." },
  { id: 2, tytul: "Schemas – glasses from the past", opis: "How past experiences shape the way we see ourselves, others and the world today." },
  { id: 3, tytul: "Modes – who is in charge right now?", opis: "The parts of us that take the wheel in difficult moments, and the vicious circle they create." },
  { id: 4, tytul: "Everyday skills", opis: "Interpretations, mindfulness, distance from thoughts, anger, grounding and self-kindness." },
  { id: 5, tytul: "Deeper change", opis: "Limits for the Critic, care for the Child, new behaviours, values and making change last." },
  { id: 6, tytul: "For couples", opis: "An extra module for people in couples therapy.", dodatkowy: true },
  { id: 7, tytul: "Glossary", opis: "The key terms in one place.", dodatkowy: true }
];

const SVG = {
  potrzeby: `<svg viewBox="0 0 340 250" role="img" aria-label="Map of emotional needs">
    <circle cx="170" cy="125" r="46" class="f-zd"/>
    <text x="170" y="118" class="t-w b" text-anchor="middle">Sense of</text>
    <text x="170" y="134" class="t-w b" text-anchor="middle">self-worth</text>
    <rect x="8" y="10" width="130" height="62" rx="12" class="f-dz"/>
    <text x="73" y="36" class="t-w b" text-anchor="middle">Connection</text>
    <text x="73" y="54" class="t-w s" text-anchor="middle">and safety</text>
    <rect x="202" y="10" width="130" height="62" rx="12" class="f-em"/>
    <text x="267" y="36" class="t-w b" text-anchor="middle">Self-direction</text>
    <text x="267" y="54" class="t-w s" text-anchor="middle">and autonomy</text>
    <rect x="8" y="178" width="130" height="62" rx="12" class="f-rs"/>
    <text x="73" y="204" class="t-w b" text-anchor="middle">Spontaneity</text>
    <text x="73" y="222" class="t-w s" text-anchor="middle">and play</text>
    <rect x="202" y="178" width="130" height="62" rx="12" class="f-kr"/>
    <text x="267" y="204" class="t-w b" text-anchor="middle">Realistic limits</text>
    <text x="267" y="222" class="t-w s" text-anchor="middle">and self-control</text>
    <path d="M138 60 L132 95 M202 60 L208 95 M138 190 L132 155 M202 190 L208 155" class="ln"/>
  </svg>`,
  sciezka: `<svg viewBox="0 0 340 300" role="img" aria-label="From an unmet need to a schema">
    <g class="steps">
      <rect x="20" y="6" width="300" height="40" rx="10" class="f-soft"/><text x="170" y="31" text-anchor="middle" class="b">1. A child's need (e.g. closeness)</text>
      <rect x="20" y="64" width="300" height="40" rx="10" class="f-soft"/><text x="170" y="89" text-anchor="middle">2. Lack: the need often goes unanswered</text>
      <rect x="20" y="122" width="300" height="40" rx="10" class="f-soft"/><text x="170" y="147" text-anchor="middle">3. Pain: sadness, fear, shame, anger</text>
      <rect x="20" y="180" width="300" height="40" rx="10" class="f-soft"/><text x="170" y="205" text-anchor="middle">4. Conclusion: “No one will be there for me”</text>
      <rect x="20" y="238" width="300" height="52" rx="10" class="f-dz"/><text x="170" y="260" text-anchor="middle" class="t-w b">5. Schema</text><text x="170" y="278" text-anchor="middle" class="t-w s">gets triggered today in similar situations</text>
    </g>
    <path d="M170 46v16M170 104v16M170 162v16M170 220v16" class="ln arr"/>
  </svg>`,
  tryby: `<svg viewBox="0 0 340 260" role="img" aria-label="Map of modes">
    <rect x="95" y="95" width="150" height="70" rx="14" class="f-zd"/>
    <text x="170" y="126" text-anchor="middle" class="t-w b">Healthy Adult</text>
    <text x="170" y="144" text-anchor="middle" class="t-w s">notices, understands, chooses</text>
    <rect x="6" y="8" width="150" height="66" rx="12" class="f-dz"/>
    <text x="81" y="36" text-anchor="middle" class="t-w b">Child modes</text>
    <text x="81" y="54" text-anchor="middle" class="t-w s">emotions and needs</text>
    <rect x="184" y="8" width="150" height="66" rx="12" class="f-kr"/>
    <text x="259" y="36" text-anchor="middle" class="t-w b">Critic</text>
    <text x="259" y="54" text-anchor="middle" class="t-w s">a harsh voice in the head</text>
    <rect x="6" y="186" width="150" height="66" rx="12" class="f-rs"/>
    <text x="81" y="214" text-anchor="middle" class="t-w b">Coping modes</text>
    <text x="81" y="232" text-anchor="middle" class="t-w s">(protection)</text>
    <rect x="184" y="186" width="150" height="66" rx="12" class="f-em"/>
    <text x="259" y="214" text-anchor="middle" class="t-w b">Happy Child</text>
    <text x="259" y="232" text-anchor="middle" class="t-w s">joy, curiosity</text>
    <path d="M120 74 L140 95 M220 74 L200 95 M120 186 L140 165 M220 186 L200 165" class="ln"/>
  </svg>`,
  kolo: `<svg viewBox="0 0 340 330" role="img" aria-label="Vicious circle of modes">
    <defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="f-ink"/></marker></defs>
    <path d="M170 52 A118 118 0 0 1 282 140" class="ln" marker-end="url(#ar)"/>
    <path d="M282 196 A118 118 0 0 1 200 280" class="ln" marker-end="url(#ar)"/>
    <path d="M140 280 A118 118 0 0 1 58 196" class="ln" marker-end="url(#ar)"/>
    <path d="M58 140 A118 118 0 0 1 150 52" class="ln" marker-end="url(#ar)"/>
    <rect x="105" y="10" width="130" height="44" rx="10" class="f-soft"/><text x="170" y="37" text-anchor="middle" class="b">1. Trigger</text>
    <rect x="232" y="142" width="104" height="52" rx="10" class="f-kr"/><text x="284" y="164" text-anchor="middle" class="t-w b">2. Critic</text><text x="284" y="181" text-anchor="middle" class="t-w s">and schema</text>
    <rect x="110" y="276" width="120" height="48" rx="10" class="f-dz"/><text x="170" y="297" text-anchor="middle" class="t-w b">3. Child</text><text x="170" y="313" text-anchor="middle" class="t-w s">pain, fear, shame</text>
    <rect x="4" y="142" width="108" height="52" rx="10" class="f-rs"/><text x="58" y="164" text-anchor="middle" class="t-w b">4. Protection</text><text x="58" y="181" text-anchor="middle" class="t-w s">brief relief</text>
    <circle cx="170" cy="168" r="48" class="f-zd"/><text x="170" y="162" text-anchor="middle" class="t-w b">Healthy</text><text x="170" y="180" text-anchor="middle" class="t-w b">Adult</text>
  </svg>`,
  stop: `<svg viewBox="0 0 340 205" role="img" aria-label="Stimulus, space of freedom, response">
    <rect x="2" y="70" width="78" height="56" rx="10" class="f-soft"/><text x="41" y="96" text-anchor="middle" class="b">Stimulus</text><text x="41" y="113" text-anchor="middle" class="s">what happens</text>
    <rect x="260" y="70" width="78" height="56" rx="10" class="f-soft"/><text x="299" y="96" text-anchor="middle" class="b">Response</text><text x="299" y="113" text-anchor="middle" class="s">chosen</text>
    <rect x="92" y="14" width="156" height="160" rx="14" class="f-zd"/>
    <text x="170" y="38" text-anchor="middle" class="t-w b">Space of freedom</text>
    <text x="104" y="66" class="t-w s">S – stop</text>
    <text x="104" y="90" class="t-w s">T – take a step back</text>
    <text x="104" y="114" class="t-w s">O – observe, here and now:</text>
    <text x="118" y="130" class="t-w s">touch, name</text>
    <text x="104" y="156" class="t-w s">P – proceed mindfully</text>
    <path d="M80 98h10M248 98h10" class="ln"/>
    <path d="M41 126 V184 H299 V128" class="ln dash"/>
    <text x="170" y="200" text-anchor="middle" class="s mute">autopilot: response without a pause</text>
  </svg>`,

  okno: `<svg viewBox="0 0 340 220" role="img" aria-label="Window of tolerance">
    <rect x="10" y="8" width="320" height="58" rx="10" class="f-kr"/>
    <text x="170" y="32" text-anchor="middle" class="t-w b">Too much: hyperarousal</text>
    <text x="170" y="51" text-anchor="middle" class="t-w s">panic, anger, racing thoughts, “flooding”</text>
    <rect x="10" y="80" width="320" height="58" rx="10" class="f-zd"/>
    <text x="170" y="104" text-anchor="middle" class="t-w b">Window of tolerance</text>
    <text x="170" y="123" text-anchor="middle" class="t-w s">I feel, I think and I can choose</text>
    <rect x="10" y="152" width="320" height="58" rx="10" class="f-dz"/>
    <text x="170" y="176" text-anchor="middle" class="t-w b">Too little: hypoarousal</text>
    <text x="170" y="195" text-anchor="middle" class="t-w s">numbness, emptiness, “switching off”</text>
  </svg>`,
  gora: `<svg viewBox="0 0 340 250" role="img" aria-label="The emotional iceberg">
    <rect x="0" y="92" width="340" height="158" class="f-water"/>
    <path d="M130 92 L170 20 L210 92 Z" class="f-ice"/>
    <path d="M130 92 L36 238 L304 238 L210 92 Z" class="f-ice2"/>
    <text x="170" y="80" text-anchor="middle" class="b">Anger</text>
    <text x="8" y="34" class="s">Visible on the outside:</text>
    <text x="8" y="50" class="s">shouting, sarcasm,</text>
    <text x="8" y="66" class="s">withdrawal</text>
    <text x="170" y="138" text-anchor="middle" class="b">Sadness, fear, shame</text>
    <text x="170" y="166" text-anchor="middle" class="s">Below the surface:</text>
    <text x="170" y="182" text-anchor="middle" class="s">Vulnerable Child</text>
    <text x="170" y="216" text-anchor="middle" class="b">Need: closeness, respect</text>
  </svg>`
};

const LEKCJE = [
/* ───────────── MODULE 1 ───────────── */
{ id: "l1-1", etap: 1, min: 5, tytul: "What is schema therapy?",
  opis: "The main idea of the therapy, how it works and how to use this app.",
  cwiczenia: ["cele", "pauza"],
  html: `
<p>Schema therapy was developed for difficulties that repeat themselves for years: the same painful reactions, similar conflicts, the feeling of “here we go again”. It was created by the American psychologist Jeffrey Young. It combines work on thoughts and behaviours (as in cognitive behavioural therapy) with work on emotions, childhood memories and the therapeutic relationship itself.</p>
<h3>The main idea in three sentences</h3>
<ol>
<li>Every child has core emotional needs: safety, closeness, acceptance, freedom, play and reasonable limits.</li>
<li>When one of these needs often went unanswered, the child drew conclusions about themselves and the world. These conclusions become <b>schemas</b>.</li>
<li>Today, schemas are triggered in situations that resemble old ones, and then we react more strongly than the moment calls for.</li>
</ol>
<div class="note"><b>The goal of therapy</b> is not to “fix” you. It is to strengthen the part we call the <b>Healthy Adult</b>: the part that recognises what is happening, understands your needs and knows how to take care of them.</div>
<h3>How does therapy work?</h3>
<ul>
<li><b>Understanding.</b> Together we create a map of your schemas and modes.</li>
<li><b>Recognising.</b> You learn to notice, as it happens, what is being triggered in you.</li>
<li><b>Emotional change.</b> We work with the Critic and with the Vulnerable Child, also through imagery and chair work.</li>
<li><b>Behavioural change.</b> You try out new ways of acting in everyday life.</li>
<li><b>Consolidation.</b> We strengthen what works and prepare for harder days.</li>
</ul>
<h3>How to use the app?</h3>
<ul>
<li><b>Learn</b> is arranged in modules, starting with the simplest topics. Read them in order, at your own pace, ideally in step with what we discuss in sessions.</li>
<li>You fill in the <b>Exercises</b> between sessions. Everything is saved only on your phone.</li>
<li>Before a session, prepare a <b>report</b> from the past week and send it to your therapist.</li>
</ul>
<div class="tip">There are no wrong answers. A short, unfinished entry is better than none.</div>`},

{ id: "l1-6", etap: 1, min: 5, tytul: "The relationship with your therapist",
  opis: "Why the relationship matters so much in schema therapy and how to talk about it.",
  cwiczenia: [],
  html: `
<p>In schema therapy, the relationship with your therapist is not just a background. It is a tool for change in itself. Many schemas were formed in relationships, so they can also begin to change in a relationship.</p>
<h3>Limited reparenting</h3>
<p>It sounds serious, but the idea is simple: within the limits of a professional relationship, the therapist tries to give you some of what was missing in childhood. That can be warmth, understanding, consistency, recognition of your needs, but also clear, kind limits. The Vulnerable Child gets a chance to experience someone being there and not turning away.</p>
<h3>Empathic confrontation</h3>
<p>Sometimes the therapist will gently but directly point out modes that are active in the session: “I notice you’re speaking in a very matter-of-fact way right now. Could that be the Detached Protector?”. This is not criticism. It is an invitation to look together at what is happening and to understand what that mode is protecting you from.</p>
<h3>Modes also show up towards the therapist</h3>
<ul>
<li>The Compliant Surrenderer may make you agree to everything, even when something doesn’t feel right.</li>
<li>The Critic may say: “The therapist is probably fed up with me”.</li>
<li>The Detached Protector may make you talk about difficult things without emotion.</li>
</ul>
<div class="note"><b>Talk about it.</b> If something in a session hurt you, made you angry or didn’t make sense, say so. It won’t damage the relationship. Quite the opposite: talking about difficulties in the relationship is one of the most valuable moments in therapy.</div>
<div class="tip">At first, the therapist often “lends” you a Healthy Adult. Over time, your own voice speaks up more and more often.</div>`},

{ id: "l1-2", etap: 1, min: 6, tytul: "Your emotional needs",
  opis: "Four groups of needs, with self-worth at their centre.",
  cwiczenia: ["pauza", "potrzeby-tydzien"],
  html: `
<p>Emotional needs are just as real as hunger or tiredness. They are not a whim or a weakness. When they are met, we feel calm, curious and strong. When they wait for a long time, tension, sadness, anger or emptiness appear.</p>
<figure>${SVG.potrzeby}<figcaption>Four groups of needs. At the centre, self-worth, which grows when the others are met.</figcaption></figure>
<h3>Connection and safety</h3>
<p>The need for closeness, the stable presence of another person, acceptance, warmth and understanding. <i>Example:</i> I want someone to listen to me when things are hard.</p>
<h3>Self-direction and autonomy</h3>
<p>The need to make decisions for yourself, to express your own opinion, to grow and to feel that you can cope. <i>Example:</i> I want to choose for myself how I spend the weekend.</p>
<h3>Spontaneity and play</h3>
<p>The need for joy, lightness, rest without a purpose and free expression of emotions. <i>Example:</i> I want to fool around without thinking about whether it’s “productive”.</p>
<h3>Realistic limits and self-control</h3>
<p>The need for reasonable rules that give support, and the ability to delay gratification and take others into account. <i>Example:</i> I want to be able to put my phone down when I’m tired.</p>
<h3>Self-worth</h3>
<p>The belief that I am okay just as I am and that I deserve good things. It grows when the other needs are met and weakens when they are ignored for a long time.</p>
<div class="note"><b>An important distinction.</b> A need is something general (e.g. closeness). A wish is a specific way of meeting it (e.g. “I want him to call me right now”). One need can be met in many ways, and that gives us freedom.</div>
<h3>How can you tell a need is waiting?</h3>
<p>Most often, emotions tell us: loneliness and sadness point to connection, anger to violated boundaries or autonomy, boredom and emptiness to a lack of joy, and chaos and feeling scattered to a lack of structure.</p>`},

{ id: "l1-3", etap: 1, min: 5, tytul: "Emotions as signals",
  opis: "What the basic emotions tell us and how to recognise them in the body.",
  cwiczenia: ["pauza", "niechce"],
  html: `
<p>Emotions are like warning lights on a dashboard: they tell us that something important for our needs is happening. We don’t need to get rid of them. It’s worth noticing them, naming them and understanding them.</p>
<table class="tbl">
<tr><th>Emotion</th><th>What it may be saying</th><th>What it may need</th></tr>
<tr><td>Fear</td><td>“Something is threatening me”</td><td>safety, support, information</td></tr>
<tr><td>Sadness</td><td>“I have lost something or I miss it”</td><td>comfort, closeness, time</td></tr>
<tr><td>Anger</td><td>“My boundary has been crossed”, “this is unfair”</td><td>respect, influence, protection of boundaries</td></tr>
<tr><td>Shame</td><td>“There is something wrong with me”</td><td>acceptance, kindness</td></tr>
<tr><td>Guilt</td><td>“I did something against my values”</td><td>making amends, forgiveness</td></tr>
<tr><td>Loneliness</td><td>“No one is with me”</td><td>connection, contact</td></tr>
<tr><td>Joy</td><td>“This is good for me”</td><td>more of it, sharing</td></tr>
</table>
<h3>Emotions live in the body</h3>
<p>Before we name an emotion, we often feel it in the body: a knot in the stomach, a lump in the throat, heat in the face, heaviness in the chest, tense shoulders. Pausing to notice the body is the simplest way into an emotion.</p>
<h3>Intensity of emotions: a 0–10 scale</h3>
<p>In the exercises you will rate the intensity of emotions from 0 (none) to 10 (the strongest I know). This scale helps you notice when a reaction matches the situation and when something older, from the past, is “burning”.</p>
<div class="tip">When you don’t know what you feel, start with the body: “Where do I feel it? Is it more like heaviness, pressure or heat?”. The name of the emotion often comes later.</div>`},

{ id: "l1-4", etap: 1, min: 5, tytul: "Automatic thoughts",
  opis: "How quick thoughts influence what we feel and do.",
  cwiczenia: ["mysli"],
  html: `
<p>In every situation, quick, reflexive thoughts run through our heads. They appear on their own, sound convincing and we usually don’t check whether they are true. To a large extent, they decide what we will feel.</p>
<div class="chain"><span>Situation</span><span>Thought</span><span>Emotion</span><span>Body</span><span>Behaviour</span></div>
<h3>Example</h3>
<p>A friend hasn’t replied to your message since yesterday.</p>
<ul>
<li>Thought: “I must have annoyed him”. Emotion: fear, shame. Behaviour: I send an apology.</li>
<li>Thought: “He doesn’t care about me”. Emotion: anger. Behaviour: I don’t reply to him for a week.</li>
<li>Thought: “He probably has a lot on his plate”. Emotion: calm. Behaviour: I wait or check in.</li>
</ul>
<p>The same situation, three different thoughts and three different days.</p>
<div class="note"><b>A thought is not a fact.</b> A thought is one possible version of events. Sometimes accurate, sometimes greatly exaggerated.</div>
<h3>How to catch them?</h3>
<ul>
<li>The signal is a sudden change of mood. Ask: “What just went through my mind?”.</li>
<li>Write the thought down word for word, exactly as it sounded.</li>
<li>Rate how much you believe it (0–100%).</li>
</ul>
<h3>The ABC model</h3>
<p>This mechanism is described by the classic ABC model: <b>A</b> is the activating event, <b>B</b> is the beliefs and thoughts about it, and <b>C</b> is the consequences, that is, emotions and behaviour. It seems that A causes C, but usually B stands in between. And since B is an interpretation, it can be checked and changed.</p>
<p>In the ABC diary, after writing down A, B and C, you give the floor to the <b>Healthy Adult</b>: what the facts say, what a wise, kind friend would say, and what you can do now.</p>
<p>Later, in module 3, you will see that many of these thoughts are the voice of specific modes, for example the Critic.</p>`},

/* ───────────── MODULE 1 (continued) ───────────── */
{ id: "l1-5", etap: 1, min: 5, tytul: "How to work with exercises between sessions",
  opis: "What homework is for, how often to do it and what to do when it doesn’t work out.",
  cwiczenia: ["pauza", "mysli"],
  html: `
<p>A session is about an hour a week. The rest of life happens outside the therapy room. Exercises between sessions carry what we discover together into everyday life, and bring everyday life back into the session.</p>
<h3>What is it all for?</h3>
<ul>
<li><b>Material for the session.</b> Entries from the week show what is really happening, not just what we remember in the room.</li>
<li><b>Practice.</b> Recognising modes and responding as the Healthy Adult are skills. They grow with repetition, like muscles.</li>
<li><b>Visible progress.</b> After a few weeks you can compare entries and see the change.</li>
</ul>
<h3>How to do it?</h3>
<ul>
<li>Short and regular is better than long and rare. Three short entries a week give more than one long one.</li>
<li>Write in your own words, in keywords. No one is judging your style.</li>
<li>When emotions are very strong, take care of yourself first. You can make the entry later.</li>
<li>If you don’t know something, leave it blank. We will finish it together in the session.</li>
<li>Before a session, prepare a report from the last 7 days and send it to your therapist.</li>
</ul>
<div class="note"><b>The Critic loves homework.</b> It may say: “Not enough entries”, “You’re doing it wrong”, “There’s no point”. Notice it and name it. An exercise you didn’t do is also valuable information: we will talk about what got in the way.</div>
<div class="tip">Set a regular time for the exercises, e.g. in the evening after dinner, and a reminder on your phone.</div>`},

{ id: "l2-1", etap: 2, min: 5, tytul: "Where do schemas come from?",
  opis: "The path from an unmet need to a schema that is active today.",
  cwiczenia: ["historia"],
  html: `
<p>A schema is a deep pattern made up of memories, emotions, bodily sensations and beliefs about yourself, others and the world. It forms in childhood or adolescence and works like <b>glasses</b>: we look at new situations through them, often without knowing we are wearing them.</p>
<figure>${SVG.sciezka}<figcaption>How a schema forms.</figcaption></figure>
<h3>What contributes to schemas?</h3>
<ul>
<li><b>Unmet needs</b>: lack of warmth, criticism, coldness, instability, excessive control or a lack of limits.</li>
<li><b>Painful experiences</b>: rejection by peers, humiliation, loss, violence.</li>
<li><b>Temperament</b>: some people are born more sensitive, others more resilient.</li>
<li><b>Identification</b>: the child takes on the way important adults see things.</li>
</ul>
<div class="note"><b>A schema once made sense.</b> The conclusion “it’s better not to show sadness” may have protected a child in a home where sadness made adults angry. The problem is that the glasses are still on today, even though the situation is different.</div>
<h3>How can you tell a schema has been triggered?</h3>
<ul>
<li>The reaction is stronger than the situation would suggest.</li>
<li>A familiar feeling appears: “here we go again”.</li>
<li>You feel younger, smaller, helpless.</li>
<li>Thoughts sound like hard truths: “always”, “never”, “everyone”.</li>
</ul>`},

{ id: "l2-2", etap: 2, min: 8, tytul: "Eighteen schemas",
  opis: "A short guide to the schemas in five domains. For dipping into.",
  cwiczenia: ["historia"],
  html: `
<p>Jeffrey Young described 18 schemas and grouped them into five domains, depending on which need they relate to. Most of us have a few stronger schemas. Expand a domain to see the descriptions.</p>
<details open><summary>Disconnection and rejection <small>(the need for connection and safety)</small></summary>
<dl>
<dt>Abandonment / instability</dt><dd>“The people close to me will leave in the end or won’t be there when I need them”.</dd>
<dt>Mistrust / abuse</dt><dd>“Others will use, hurt or deceive me”.</dd>
<dt>Emotional deprivation</dt><dd>“No one will ever really understand me or take care of me”.</dd>
<dt>Defectiveness / shame</dt><dd>“There is something wrong with me. If others got to know me, they would reject me”.</dd>
<dt>Social isolation / alienation</dt><dd>“I’m different, I don’t fit into any group”.</dd>
</dl></details>
<details><summary>Impaired autonomy and performance <small>(the need for independence)</small></summary>
<dl>
<dt>Dependence / incompetence</dt><dd>“I can’t cope with everyday matters without other people’s help”.</dd>
<dt>Vulnerability to harm</dt><dd>“A catastrophe is about to happen: illness, an accident, losing everything”.</dd>
<dt>Enmeshment / undeveloped self</dt><dd>“I don’t know who I am without this person. Their feelings are mine”.</dd>
<dt>Failure</dt><dd>“I’m worse than others and I won’t succeed”.</dd>
</dl></details>
<details><summary>Impaired limits <small>(the need for realistic limits)</small></summary>
<dl>
<dt>Entitlement / grandiosity</dt><dd>“The rules that apply to others don’t apply to me”.</dd>
<dt>Insufficient self-control</dt><dd>“I can’t stand boredom or discomfort, I have to have it now”.</dd>
</dl></details>
<details><summary>Other-directedness <small>(the need for self-expression)</small></summary>
<dl>
<dt>Subjugation</dt><dd>“I have to go along with others, otherwise I’ll face anger or rejection”.</dd>
<dt>Self-sacrifice</dt><dd>“Other people’s needs matter more than mine”.</dd>
<dt>Approval-seeking / recognition-seeking</dt><dd>“I’m worth something only when others admire me”.</dd>
</dl></details>
<details><summary>Overvigilance and inhibition <small>(the need for spontaneity and joy)</small></summary>
<dl>
<dt>Negativity / pessimism</dt><dd>“It will surely go wrong. Better not to get my hopes up”.</dd>
<dt>Emotional inhibition</dt><dd>“Showing feelings is dangerous or embarrassing”.</dd>
<dt>Unrelenting standards</dt><dd>“I must meet very high standards, otherwise I’m worthless”.</dd>
<dt>Punitiveness</dt><dd>“Mistakes deserve punishment, mine included”.</dd>
</dl></details>
<div class="tip">If you have completed the YSQ questionnaire, let’s talk in a session about which schemas are strongest for you and how they show up in your life.</div>`},

{ id: "l2-3", etap: 2, min: 6, tytul: "How we cope with a schema",
  opis: "Surrender, avoidance and overcompensation: three strategies that keep a schema going.",
  cwiczenia: ["tryby-ochrona", "mysli"],
  html: `
<p>When a schema is triggered, it hurts. That’s why we learn to cope with it. In childhood these ways were the best we had. Today they often keep the schema alive.</p>
<h3>Three strategies</h3>
<p>An example for the <b>Defectiveness / shame</b> schema (“there is something wrong with me”):</p>
<div class="cards3">
<div class="mini c-dz"><b>Surrender</b><p>I act as if the schema were telling the truth. I choose people who criticise me and agree with them.</p></div>
<div class="mini c-rs"><b>Avoidance</b><p>I steer clear of situations in which the schema could speak up: I don’t get close to people, I don’t talk about myself, I “numb myself”.</p></div>
<div class="mini c-kr"><b>Overcompensation</b><p>I do the opposite of what the schema says, but in an exaggerated way: I act superior, criticise others, have to be the best.</p></div>
</div>
<h3>Why does this keep the schema going?</h3>
<p>Each of these strategies brings relief for a moment, but gives no chance of a new experience. If I never show anyone who I really am, I will never find out that I can be accepted.</p>
<div class="note"><b>Schema chemistry.</b> Often there is the most “spark” with people who feel familiar, that is, people who trigger our schemas. Familiar doesn’t always mean good.</div>
<p>In module 3 you will see that these strategies have their own “faces”: the coping modes.</p>`},

/* ───────────── MODULE 2 (continued) ───────────── */
{ id: "l2-4", etap: 2, min: 6, tytul: "Schemas in relationships",
  opis: "Why we repeat familiar scenarios and how two people’s schemas interlock.",
  cwiczenia: ["kolo"],
  html: `
<p>Schemas are triggered most strongly in close relationships: with a partner, parents, friends and sometimes a boss. Closeness touches the same needs that once went unmet.</p>
<h3>Schema chemistry</h3>
<p>Often there is the most “spark” with people who feel familiar, that is, people who remind us of old relationships. Someone with an Emotional deprivation schema may feel a strong pull towards someone cold and distant, while someone warm and available seems “boring”. Familiar doesn’t always mean good.</p>
<h3>How schemas interlock</h3>
<p>One person’s schema triggers a protective mode, and that hits the other person’s schema. An example:</p>
<ul>
<li>Anna has an Abandonment schema. When Tom doesn’t reply, she feels afraid and starts sending lots of messages.</li>
<li>Tom has a Subjugation schema. He feels controlled, so he withdraws.</li>
<li>Tom’s withdrawal confirms Anna’s fear, and her pressure confirms his sense of being controlled.</li>
</ul>
<p>Both of them suffer, and each sees the cause in the other.</p>
<h3>What helps?</h3>
<ul>
<li>Noticing your own schema before you start judging the other person.</li>
<li>Talking about the need, not about blame: “I need a sign that everything is okay” instead of “You’re ignoring me”.</li>
<li>Looking for relationships that offer a new experience, even if at first they seem less “exciting”.</li>
</ul>
<div class="tip">If you are in couples therapy, you will find more in the “For couples” module.</div>`},

/* ───────────── MODULE 3 ───────────── */
{ id: "l3-1", etap: 3, min: 5, tytul: "What is a mode?",
  opis: "The difference between a schema and a mode, and the four groups of modes.",
  cwiczenia: ["moje-tryby", "tryby-dziecko"],
  html: `
<p>A schema is a tendency we carry with us all the time, like a <b>climate</b>. A mode is a state that is active <b>here and now</b>, like today’s <b>weather</b>. In a single day we can move through several modes.</p>
<p>Put simply: a mode is <b>the part of me that is in charge right now</b>. It thinks, feels and acts in its own way.</p>
<figure>${SVG.tryby}<figcaption>Four groups of modes, with the Healthy Adult at the centre.</figcaption></figure>
<h3>The bus metaphor</h3>
<p>Imagine a bus. The Healthy Adult should be in the driver’s seat. The passengers (the Critic, the frightened Child, the Protector) sometimes shout, and sometimes they grab the wheel. Therapy teaches you to notice who is driving right now and how to calmly get back in the driver’s seat.</p>
<h3>Four groups</h3>
<ul>
<li><b>Child modes</b>: strong, “young” emotions and needs.</li>
<li><b>The Critic</b>: a harsh voice that judges, demands and punishes.</li>
<li><b>Coping modes</b>: ways of protecting against pain (surrender, avoidance, overcompensation).</li>
<li><b>The Healthy Adult</b> and the <b>Happy Child</b>: the parts we want to strengthen.</li>
</ul>
<div class="tip">You can give your modes your own names, e.g. “Little Me”, “Mr Demanding”, “The Glass Wall”. Your own names are easier to remember.</div>`},

{ id: "l3-2", etap: 3, min: 6, tytul: "Child modes",
  opis: "The Vulnerable, Angry, Impulsive and Happy Child.",
  cwiczenia: ["tryby-dziecko", "niechce"],
  html: `
<p>Child modes are the parts of us that feel like a child: intensely, with the whole body, and in the here and now. They hold old emotions and needs that once went unanswered.</p>
<div class="mode c-dz"><h4>Vulnerable Child</h4><p>Feels sadness, fear, loneliness, shame, helplessness. Thinks: “Nobody wants me”, “I can’t do it”. <b>Needs:</b> comfort, safety, warmth, reassurance that it is not alone.</p></div>
<div class="mode c-kr"><h4>Angry Child</h4><p>Feels anger, frustration, a sense of injustice. Thinks: “That’s not fair!”, “Nobody takes me into account”. <b>Needs:</b> to be heard, recognition that it has a right to be angry, and help expressing it without hurting anyone.</p></div>
<div class="mode c-em"><h4>Impulsive Child</h4><p>Wants it “here and now”, can’t stand waiting or discomfort. Thinks: “I deserve it”, “I don’t care”. <b>Needs:</b> kind but firm limits and help with delaying.</p></div>
<div class="mode c-zd"><h4>Happy Child</h4><p>Feels joy, curiosity, lightness, closeness. Appears when needs are met. It’s worth noticing it and inviting it in more often.</p></div>
<h3>How can you tell the Child is speaking?</h3>
<p>The emotion alone doesn’t decide it. Sadness after a loss or anger at a real injustice is often a healthy adult reaction. A child mode is more likely when there is:</p>
<ul>
<li><b>intensity</b> out of proportion to the situation,</li>
<li><b>rigidity</b>: it’s hard to move out of the state, everything is “black or white”,</li>
<li><b>a sense of being younger</b>: smaller, helpless, like back then.</li>
</ul>
<div class="tip">Ask yourself: <b>“How old am I right now?”</b>. If the answer is “seven” or “twelve”, the Child has probably spoken up.</div>`},

{ id: "l3-3", etap: 3, min: 5, tytul: "The Critic",
  opis: "The harsh voice in your head: how to recognise it and where it came from.",
  cwiczenia: ["tryby-krytyk", "krytyk"],
  html: `
<p>The Critic is an inner voice that judges, demands, shames or punishes. It often sounds like someone from the past: a parent, a teacher, peers. Over time we took on its words and now use them to talk to ourselves.</p>
<div class="mode c-kr"><h4>What does the Critic sound like?</h4>
<p>“You must”, “you should”, “that’s not enough”, “you messed up again”, “you’re hopeless”, “you’re overreacting”, “you don’t deserve a rest”.</p>
<p>In the body: tension, shrinking, heaviness, an urge to hide.</p></div>
<h3>Where did it come from?</h3>
<p>The Critic once tried to protect you: from rejection, punishment, ridicule. “If I’m beyond reproach, no one will criticise me”. Today, however, its way costs a lot: tension, lack of satisfaction, shame, exhaustion.</p>
<h3>The Critic versus healthy standards</h3>
<table class="tbl">
<tr><th>Critic</th><th>Healthy Adult</th></tr>
<tr><td>“You messed up again, you’re hopeless”</td><td>“I made a mistake. What can I improve?”</td></tr>
<tr><td>Never says “that’s enough”</td><td>Knows when enough is enough</td></tr>
<tr><td>Attacks the person</td><td>Evaluates the behaviour</td></tr>
<tr><td>Causes shame and fear</td><td>Motivates with kindness</td></tr>
</table>
<div class="note"><b>You don’t negotiate with the Critic.</b> In schema therapy we learn to set it a limit: notice it, name it and say “stop”. More on this in module 5.</div>
<div class="tip">To start with, it’s enough to catch the Critic’s sentences and write them down word for word. Simply naming it – “this is the Critic speaking, not me” – gives a little distance.</div>`},

{ id: "l3-4", etap: 3, min: 6, tytul: "Coping modes",
  opis: "The Compliant Surrenderer, the Detached Protector, the Detached Self-Soother and overcompensating modes.",
  cwiczenia: ["tryby-ochrona", "zyski"],
  html: `
<p>Coping modes protect us from the pain of the Vulnerable Child and from the Critic’s attacks. Once they were essential. Today they often cut us off from what we really need.</p>
<div class="mode c-rs"><h4>Compliant Surrenderer</h4><p>Goes along with others to avoid conflict or rejection. Says “yes” while thinking “no”. Short term: peace. Long term: frustration and a sense that I don’t exist.</p></div>
<div class="mode c-rs"><h4>Detached Protector</h4><p>Cuts you off from feelings. “I don’t feel anything”, “I don’t care”. It helps you survive, but it also closes the door to closeness and joy.</p></div>
<div class="mode c-rs"><h4>Detached Self-Soother</h4><p>Looks for quick relief: food, series, the phone, games, alcohol, overworking. It calms you down for a moment, but the need is still waiting.</p></div>
<div class="mode c-rs"><h4>Overcompensating modes</h4><p>The <b>Self-Aggrandiser</b> shows superiority and distance so as not to feel inferior. The <b>Perfectionistic Overcontroller</b> controls, plans and corrects endlessly so that nothing slips out of control. There are also attacking modes that strike before someone else can.</p></div>
<h3>How do we work with them?</h3>
<ul>
<li>We appreciate them: they once helped you survive.</li>
<li>We honestly weigh up the gains and the costs.</li>
<li>We look for a healthier way of meeting the same need.</li>
</ul>
<div class="tip">A helpful question: “What is this mode protecting me from right now?”.</div>`},

{ id: "l3-5", etap: 3, min: 5, tytul: "The Healthy Adult",
  opis: "The part we strengthen throughout therapy.",
  cwiczenia: ["tryby-zd", "zasoby", "zd-obraz", "zd-codziennie", "zd-3zdania", "karta"],
  html: `
<p>The Healthy Adult is in each of us, although for some people it has little room. It is the part that can pause, see the situation from a distance and take care of you and your relationships.</p>
<div class="mode c-zd"><h4>What does the Healthy Adult do?</h4>
<ul>
<li><b>Notices</b> which mode has switched on.</li>
<li><b>Understands</b> the emotions and the need behind them.</li>
<li><b>Cares</b> for the Vulnerable Child: comforts, soothes, stays close.</li>
<li><b>Sets limits</b> for the Critic and the Impulsive Child.</li>
<li><b>Reins in</b> coping modes when they do more harm than good.</li>
<li><b>Chooses</b> actions in line with your values and also makes room for pleasure (the Happy Child).</li>
</ul></div>
<h3>How to strengthen it?</h3>
<ul>
<li>Every day, notice at least one moment when you acted as the Healthy Adult.</li>
<li>Prepare a Healthy Adult card for situations that often repeat themselves.</li>
<li>Think of someone wise and kind (real or from a book). How would that person look at the situation?</li>
</ul>
<div class="note">At the beginning of therapy, the therapist often “lends” you a Healthy Adult. Over time, your own voice speaks up more and more often.</div>`},

{ id: "l3-6", etap: 3, min: 6, tytul: "The vicious circle of modes",
  opis: "How modes wind each other up and where you can step out of the circle.",
  cwiczenia: ["kolo", "pdt"],
  html: `
<p>Modes rarely act alone. Most often they form a circle that keeps winding itself up.</p>
<figure>${SVG.kolo}<figcaption>A typical vicious circle. The Healthy Adult can step in at any point.</figcaption></figure>
<ol>
<li><b>Trigger</b>: a critical remark, no reply, an evaluation, a conflict.</li>
<li><b>Critic and schema</b>: “Here we go again. You’re useless”.</li>
<li><b>Vulnerable Child</b>: shame, sadness, fear.</li>
<li><b>Coping mode</b>: withdrawal, shutting down, working late into the night, the phone.</li>
<li><b>Result</b>: relief for a moment, but the need stays unmet and the schema grows stronger. The circle is ready for next time.</li>
</ol>
<h3>Where can the Healthy Adult break the circle?</h3>
<ul>
<li>At the trigger: “It’s just an email, not a verdict”.</li>
<li>At the Critic: “Stop. I won’t talk to myself like that”.</li>
<li>At the Child: “I can see you’re scared. I’m here”.</li>
<li>At the coping mode: “What do I really need right now?”.</li>
</ul>
<div class="tip">The Awareness Wheel is an exercise that helps you lay out such a situation step by step. It’s worth starting with situations that are already over and are not the hardest ones.</div>`},

/* ───────────── MODULE 3 (continued) ───────────── */
{ id: "l3-7", etap: 3, min: 5, tytul: "When I feel nothing: the Detached Protector",
  opis: "Cutting off from emotions: where it comes from, how to recognise it and how we work with it.",
  cwiczenia: ["tryby-ochrona", "ugruntowanie"],
  html: `
<p>Sometimes, in a difficult situation, instead of emotion there is emptiness: “I don’t feel anything”, “I don’t care”, “I talk about it as if it were the weather”. This is often the Detached Protector, a mode that cuts you off from feelings so that it doesn’t hurt.</p>
<h3>How to recognise it?</h3>
<ul>
<li>You talk about difficult things in a matter-of-fact way, without emotion, or as a joke.</li>
<li>You feel emptiness, tiredness, “cotton wool” in your head, numbness in your body.</li>
<li>You escape into rationalising, change the subject, “switch off”.</li>
<li>Other people’s closeness feels tiring or makes no difference.</li>
</ul>
<h3>Where did it come from?</h3>
<p>Once, shutting down was the best protection: when feelings were too strong and no one helped you carry them, or when showing them was dangerous. The Protector really did help you survive.</p>
<h3>How do we work with it?</h3>
<ul>
<li><b>We appreciate it.</b> We don’t force it out. We ask what it is protecting you from.</li>
<li><b>We negotiate.</b> “Could you open the door a crack for a moment? If it gets too hard, you can close it again”.</li>
<li><b>We go slowly.</b> First the body (where do I feel something?), then names for emotions, then memories.</li>
<li><b>We take care of safety.</b> When emotions get too intense, we return to grounding.</li>
</ul>
<div class="note">Cutting off from feelings has a price: it also cuts you off from joy, closeness and knowing what you need. That’s why it’s worth letting the Protector gradually make room for the Healthy Adult.</div>
<div class="tip">An everyday question: “If I were feeling something right now, what would it be?”.</div>`},

/* ───────────── MODULE 4 ───────────── */
{ id: "l4-1", etap: 4, min: 6, tytul: "Three interpretation traps",
  opis: "Catastrophic, gloomy and hostile: three interpretations and three emotions.",
  cwiczenia: ["interpretacja", "mysli"],
  html: `
<p>What we feel depends largely on how we explain a situation to ourselves. Most often we fall into three types of interpretation, and each one stirs up a different emotion.</p>
<table class="tbl">
<tr><th>Interpretation</th><th>How it sounds</th><th>Emotion</th></tr>
<tr><td><b>Catastrophic</b></td><td>“Something terrible will happen”, “I won’t cope”</td><td>fear, panic</td></tr>
<tr><td><b>Gloomy</b></td><td>“I’m useless”, “it will always be like this”</td><td>sadness, low mood</td></tr>
<tr><td><b>Hostile</b></td><td>“He did it on purpose”, “they don’t respect me”</td><td>anger, resentment</td></tr>
</table>
<h3>Common thinking traps</h3>
<ul>
<li><b>Fortune-telling</b>: “it will definitely end badly”.</li>
<li><b>Mind-reading</b>: “I know what he’s thinking”.</li>
<li><b>Assuming bad intentions</b>: “she did it to annoy me”.</li>
<li><b>Overgeneralising</b>: “always”, “never”, “everyone”.</li>
<li><b>Labelling</b>: “I’m a failure” instead of “I made a mistake”.</li>
<li><b>Mental filter</b>: I only see what’s bad.</li>
<li><b>“Shoulds”</b>: “people should…”, “that’s not allowed”.</li>
</ul>
<h3>The camera test</h3>
<p>What would a camera record? A camera records facts: words, gestures, events. It won’t record “he doesn’t respect me” or “everything will fall apart”. Our mind adds that.</p>
<div class="note"><b>Humour helps too.</b> Tell the situation like a film trailer voice-over, a nature documentary narrator or a tabloid headline writer. When something can be told with a wink, it loses some of its power. With anger, humour should lower the tension, not be used as a weapon.</div>`},

{ id: "l4-2", etap: 4, min: 5, tytul: "Mindfulness: coming back to now",
  opis: "The pendulum of time and what mindfulness really is.",
  cwiczenia: ["liscie", "ugruntowanie"],
  html: `
<p>The mind likes to travel in time. Low mood pulls us into the past (“if only I had…”), anxiety into the future (“what if…”). Like a pendulum that rarely stops in the middle, that is, in the <b>now</b>.</p>
<div class="chain"><span>Past · regret</span><span>NOW</span><span>Future · fear</span></div>
<h3>What is mindfulness?</h3>
<p>It is deliberately directing your attention to what is happening now, with curiosity and without judgement. It’s not about “emptying your mind” or feeling good. It’s about noticing: your breath, body, sounds, thoughts, emotions, and coming back to the present every time the mind wanders off.</p>
<h3>Where does it come from?</h3>
<p>Mindfulness practice comes from Buddhist traditions. It was introduced into psychology and medicine in the late 1970s by Jon Kabat-Zinn in his stress reduction programme (MBSR). Today it is part of many therapies: mindfulness-based cognitive therapy (MBCT), which helps prevent relapse of depression, and acceptance and commitment therapy (ACT).</p>
<h3>Mini-exercise: mindful hands (1 minute)</h3>
<ol>
<li>Rest your hands on your knees or on a table.</li>
<li>Feel their weight, temperature, tingling, the touch of the fabric.</li>
<li>Slowly clench your fists, feel the tension… and release.</li>
<li>When your mind wanders off, notice it and gently come back to your hands.</li>
</ol>
<div class="tip">A wandering mind is not a mistake. Every return is one “rep”, like at the gym.</div>`},

{ id: "l4-3", etap: 4, min: 6, tytul: "Distance from thoughts: leaves on a stream",
  opis: "“I’m having the thought that…” and an exercise in observing thoughts.",
  cwiczenia: ["liscie"],
  html: `
<p>In everyday life we look at the world <i>through</i> our thoughts, as through glasses. We don’t see the lenses, only what they show. The thought “I’m hopeless” stops being an event in the head and becomes “the truth”. In ACT we learn to look <i>at</i> thoughts rather than through them.</p>
<h3>Step 1: “I’m having the thought that…”</h3>
<p>Take a thought that troubles you, e.g. “I can’t do it”. Say it to yourself in three versions:</p>
<ol>
<li>“I can’t do it”.</li>
<li>“<b>I’m having the thought that</b> I can’t do it”.</li>
<li>“<b>I notice I’m having the thought that</b> I can’t do it”.</li>
</ol>
<p>Has anything changed? Usually the thought is still there, but it becomes a little lighter. You are the one who notices it.</p>
<h3>Step 2: Leaves on a stream (5–10 minutes)</h3>
<ol>
<li>Sit comfortably. Close your eyes or look at one point.</li>
<li>Imagine you are sitting on the bank of a gentle stream. Leaves are floating on the water.</li>
<li>Place every thought that appears on a leaf and let it float away. Words, images, memories, plans, and also “this isn’t working”.</li>
<li>Don’t speed up or stop the water. The leaves float at their own pace.</li>
<li>When you notice you have jumped into the stream and are floating along with a thought, that’s natural. Go back to the bank and place that thought on a leaf.</li>
</ol>
<div class="note"><b>At first it doesn’t work, and that’s how it should be.</b> Thoughts will carry you away. The aim is not to get rid of thoughts or to relax, but to <b>notice</b> the moment they carried you away and return to the bank. It’s a skill that grows with practice: ideally a few minutes every day for at least two weeks.</div>`},

{ id: "l4-4", etap: 4, min: 5, tytul: "STOP: the space between stimulus and response",
  opis: "A DBT technique: four steps that interrupt automatic reactions.",
  cwiczenia: ["stop-act", "interpretacja"],
  html: `
<p>Between what happens and our response there is a space. This idea, often attributed to Viktor Frankl, says something very practical: in that space lies our freedom to choose. When we react automatically, the space is invisible. The STOP exercise helps you get it back.</p>
<figure>${SVG.stop}<figcaption>STOP opens a space in which you can choose your response.</figcaption></figure>
<p>STOP is a technique from dialectical behaviour therapy (DBT), developed by Marsha Linehan. It has four steps:</p>
<div class="steps">
<div><b>S – Stop.</b> Freeze for a moment. Don’t say anything, don’t do anything, don’t reply. Even a few seconds interrupt the automatic reaction.</div>
<div><b>T – Take a step back.</b> Step back from the situation mentally and, if needed, physically: go to another room, move away from the desk. Take a few calm breaths, with the out-breath longer than the in-breath.</div>
<div><b>O – Observe.</b> Notice what is happening around you and inside you. Make contact with the present: touch something (the table, the back of your chair, your own hands), name what you see and hear, feel your feet on the floor. Don’t analyse, just notice.</div>
<div><b>P – Proceed mindfully.</b> Only now decide what to do. Ask: what will help me in this situation, and what will make it worse? Choose an action in line with what matters to you.</div>
</div>
<div class="note">The first S is the most important. A strong emotion pushes us to act immediately, and simply stopping gives time for the emotion to settle a little.</div>
<div class="tip">Practise STOP in calm moments too, e.g. before a meal or after putting your phone down. Then it’s easier to reach for it in a difficult situation.</div>`},

{ id: "l4-5", etap: 4, min: 5, tytul: "The window of tolerance and coming back to the here and now",
  opis: "What to do when there is too much emotion or you feel nothing.",
  cwiczenia: ["ugruntowanie"],
  html: `
<p>Everyone has their own <b>window of tolerance</b>: a range of arousal in which we can feel emotions and think clearly at the same time. When we fall out of it, sensible decisions are hard.</p>
<figure>${SVG.okno}<figcaption>The window of tolerance. Therapy gradually widens it.</figcaption></figure>
<h3>Techniques for coming back (grounding)</h3>
<ul>
<li><b>5-4-3-2-1</b>: name 5 things you can see, 4 you can hear, 3 you can feel by touch, 2 smells and 1 taste.</li>
<li><b>Feet on the floor</b>: press your feet into the floor, feel the chair beneath you.</li>
<li><b>Breathing with a longer out-breath</b>: breathe in for 4, out for 6, a few times.</li>
<li><b>Cool water</b> on your hands or wrists, a mug of warm tea in your hands.</li>
<li><b>Naming</b>: “I’m in the kitchen. It’s Tuesday. I’m 35 years old. I’m safe”.</li>
<li><b>Movement</b>: a walk, a stretch, a few squats.</li>
<li><b>An anchor</b>: an object, a smell or a sentence you associate with safety.</li>
</ul>
<div class="note">Grounding works best when you also practise it on calm days. Then, in a difficult moment, your body “remembers” what to do.</div>
<div class="tip">If emotions are very strong (8–10), first take care of calming down. You can make the diary entry later.</div>`},

{ id: "l4-6", etap: 4, min: 5, tytul: "Anger: a signal, not an enemy",
  opis: "The anger thermometer and what to do in each zone.",
  cwiczenia: ["zlosc", "stop-act"],
  html: `
<p>Anger is a healthy emotion. It says: “my boundary has been crossed”, “this is unfair”, “my needs don’t count”. The problem starts when it rises so fast that it takes the wheel, or when we suppress it for so long that it explodes.</p>
<h3>The anger thermometer</h3>
<div class="thermo">
<div class="z1"><b>0–3 · green zone.</b> Mild irritation. You can name what bothers you and say it calmly.</div>
<div class="z2"><b>4–6 · yellow zone.</b> Your body tenses, your voice hardens. Time for STOP: breathe, step back, name the need.</div>
<div class="z3"><b>7–10 · red zone.</b> It’s hard to think. Don’t make decisions or send messages. Take a break: leave, move, cool down. Come back to the conversation later.</div>
</div>
<h3>Early warning signs</h3>
<p>A clenched jaw or fists, heat in the face, faster breathing, “tunnel vision” in your thoughts. The earlier you notice them, the easier it is to turn back.</p>
<div class="note"><b>Anger often covers something.</b> Underneath there may be sadness, fear, shame or tiredness. Ask: “What is underneath? What do I really need?”.</div>`},

/* ───────────── MODULE 4 (continued) ───────────── */
{ id: "l4-7", etap: 4, min: 5, tytul: "Self-kindness",
  opis: "Self-compassion as a counterweight to the Critic: what it is and what it isn’t.",
  cwiczenia: ["troska", "listy"],
  html: `
<p>Many people know how to be kind to others, but towards themselves they only have the Critic’s voice. Self-compassion is the ability to treat yourself in a difficult moment the way you would treat a close friend.</p>
<h3>Three elements</h3>
<ul>
<li><b>Mindfulness:</b> I notice that I’m struggling, instead of pretending nothing is happening or drowning in emotions.</li>
<li><b>Common humanity:</b> I remember that mistakes, failures and pain are part of every human life. I’m not alone in this.</li>
<li><b>Kindness:</b> I speak to myself warmly and supportively, instead of judging and punishing.</li>
</ul>
<h3>What self-compassion is not</h3>
<ul>
<li>It’s not self-pity. I acknowledge the difficulty and look for what I can do.</li>
<li>It’s not letting yourself off the hook. A kind friend will also say: “Try again”.</li>
<li>It’s not weakness. Research shows that people who are kind to themselves recover more easily from failure.</li>
</ul>
<h3>An exercise for a difficult moment (1 minute)</h3>
<ol>
<li>Place your hand on your heart or on your shoulder.</li>
<li>Say in your mind: “This is a difficult moment”.</li>
<li>“Other people go through this too. I’m not alone in it”.</li>
<li>“What do I need right now? What would I say to a friend?”. And say it to yourself.</li>
</ol>
<div class="note">At first, the Critic may protest (“you’re being soft”). That’s a sign we have touched an important place. Practise anyway.</div>`},

/* ───────────── MODULE 5 ───────────── */
{ id: "l5-1", etap: 5, min: 6, tytul: "Limits for the Critic",
  opis: "How to talk to the Critic from the position of the Healthy Adult.",
  cwiczenia: ["krytyk", "karta", "dowody", "listy"],
  html: `
<p>Once you can recognise the Critic, it’s time for the next step: setting it a limit. It’s not about getting rid of ambition or high standards, but about having the Healthy Adult set them, not the Critic.</p>
<h3>Four steps</h3>
<ol>
<li><b>Notice and name:</b> “This is the Critic speaking”.</li>
<li><b>Check the source:</b> “Whose voice does this sound like? Where do I know it from?”.</li>
<li><b>Set a limit:</b> briefly and firmly: “Stop. You won’t talk to me like that. I did what I could”.</li>
<li><b>Turn to the Child:</b> warmly: “You’re not hopeless. You have the right to make mistakes and to rest”.</li>
</ol>
<div class="note"><b>The Critic doesn’t like limits.</b> At first it may get louder. That’s a good sign: it means something is changing. Persistence matters more here than strength.</div>
<h3>What helps</h3>
<ul>
<li><b>A support card</b> with ready-made sentences for the Critic’s typical attacks.</li>
<li><b>A list of evidence</b>: every day, write down 3 things you did, including small ones.</li>
<li><b>A recording</b> of your therapist’s voice or your own Healthy Adult to listen to in a difficult moment.</li>
<li><b>A letter to the Critic</b> (not sent to anyone): what will no longer be the way it used to be.</li>
</ul>`},

{ id: "l5-2", etap: 5, min: 6, tytul: "Caring for the Vulnerable Child",
  opis: "How the Healthy Adult can give you what was once missing.",
  cwiczenia: ["troska", "listy", "bezpieczne"],
  html: `
<p>This is the heart of schema therapy. The Vulnerable Child carries old pain, but also our sensitivity, tenderness and capacity for closeness. The aim is not to silence it, but for it to finally receive what it needed.</p>
<p>In sessions, the therapist first “takes care of” the Child: in conversation, in imagery, in chair work. Over time, your Healthy Adult takes on this role more and more often.</p>
<h3>What does the Child need to hear?</h3>
<ul>
<li>“I can see you’re scared. I’m here with you. You’re not alone”.</li>
<li>“It’s not your fault. You were a child”.</li>
<li>“You have the right to feel what you feel”.</li>
<li>“You are okay just as you are”.</li>
</ul>
<h3>Daily gestures of care</h3>
<p>One small, regular thing a day that you do <i>for</i> your Child: a warm tea in your favourite mug, a blanket, a walk, your favourite music, a childhood photo of yourself on your phone, a kind word before sleep.</p>
<h3>A letter to Little Me</h3>
<p>Write to yourself as a child: what you know now that you didn’t know then, what you want to tell them and what you promise.</p>
<div class="note">At first, such sentences may sound artificial or bring up sadness. That’s natural. Sadness that is received with care is part of healing.</div>`},

{ id: "l5-3", etap: 5, min: 5, tytul: "Imagery and chair work",
  opis: "What to expect during these techniques and how to look after yourself.",
  cwiczenia: ["bezpieczne", "ugruntowanie"],
  html: `
<p>In schema therapy we don’t just talk about emotions. We work with them directly, because schemas change most when we <b>experience</b> something anew, not just understand it.</p>
<h3>Imagery work (rescripting)</h3>
<p>With your eyes closed, you return to a difficult scene from the past. At some point someone enters the scene who protects and comforts: first the therapist, later your Healthy Adult. The Child gets what was missing back then. This changes the emotional meaning of the memory, even though the facts stay the same.</p>
<h3>Chair work</h3>
<p>Different modes get separate chairs. You can sit in the Critic’s chair and say its words, then switch chairs and answer it as the Healthy Adult. This helps you see that the Critic is just one part, not your whole “self”.</p>
<h3>Safety</h3>
<ul>
<li>You can always say “stop” or open your eyes.</li>
<li>We adjust the pace to you. We start with gentler situations.</li>
<li>At the end we come back to the here and now and check how you are feeling.</li>
</ul>
<div class="tip">After such a session, plan something calm: a walk, a warm meal, rest. Emotions may keep “working” for a day or two. That’s normal.</div>`},

{ id: "l5-6", etap: 5, min: 5, tytul: "Experiments: testing a schema in practice",
  opis: "Why a new experience changes a schema more effectively than persuasion.",
  cwiczenia: ["eksperyment", "asertywnosc"],
  html: `
<p>Schemas persist partly because we avoid situations that could challenge them. If I believe that “if I ask for help, they’ll think I’m weak”, I don’t ask, so I never find out that it’s different.</p>
<h3>What is a behavioural experiment?</h3>
<p>It is a planned, safe test. You write down the belief and the prediction, do something differently from usual, and then compare the prediction with what really happened. The head can argue for a long time, but the body and emotions change most through new experience.</p>
<h3>How to plan?</h3>
<ul>
<li><b>Small steps.</b> Start with situations that cause moderate anxiety (3–5/10), not the hardest ones.</li>
<li><b>Specifics.</b> What exactly will I do, when and with whom.</li>
<li><b>A measurable prediction.</b> How will I know that what I fear has come true?</li>
<li><b>No protective modes.</b> Don’t “play it safe” with excessive apologies or avoiding eye contact. Otherwise you won’t know what worked.</li>
</ul>
<div class="note"><b>There are no failed experiments.</b> Even when the prediction comes true, you learn something important: how you cope with it and what you can do differently. We’ll discuss it in the session.</div>`},

{ id: "l5-7", etap: 5, min: 6, tytul: "Assertiveness: saying what I need",
  opis: "How to express needs, say no and set boundaries without attacking and without giving in.",
  cwiczenia: ["asertywnosc", "niechce"],
  html: `
<p>Assertiveness is the voice of the Healthy Adult in relationships: I say what I need and I respect the other person’s needs. It is neither submission (my needs don’t count) nor attack (only mine count).</p>
<table class="tbl">
<tr><th>Submission</th><th>Assertiveness</th><th>Attack</th></tr>
<tr><td>“Sure, no problem” (although there is)</td><td>“I can’t manage it this time”</td><td>“You always dump everything on me!”</td></tr>
</table>
<h3>The “I” message</h3>
<div class="say">“When <b>[specific situation]</b>, I feel <b>[emotion]</b>. I need <b>[need]</b>. Could you <b>[specific request]</b>?”</div>
<p>Example: “When you change plans at the last minute, I feel disappointed. I need predictability. Could you let me know a day earlier?”.</p>
<h3>Saying no</h3>
<ul>
<li>Briefly, without long explanations: “No, thank you”, “Not this time”.</li>
<li>You can offer an alternative: “Not on Saturday, but I can on Sunday”.</li>
<li>When someone pushes, calmly repeat the same sentence (the “broken record” technique).</li>
</ul>
<h3>Guilt</h3>
<p>After setting a boundary, guilt or the Critic’s voice often appears: “You’re selfish”. That’s not proof you did something wrong. It’s an old schema that got used to your needs coming last.</p>
<div class="tip">Start with easier people and small matters. Assertiveness is a skill that grows with practice.</div>`},

{ id: "l5-4", etap: 5, min: 6, tytul: "Values and small steps",
  opis: "The values compass and how to turn it into action.",
  cwiczenia: ["wartosci", "radosc", "czas"],
  html: `
<p>Values are directions that give life meaning: what kind of person I want to be, what matters to me. Unlike goals, they can’t be “ticked off”. A goal is going for a walk with a friend; a value is being a close, attentive friend.</p>
<h3>Four areas</h3>
<ul>
<li><b>Relationships</b>: partner, family, friends.</li>
<li><b>Work and growth</b>: learning, skills, creativity.</li>
<li><b>Health and rest</b>: body, sleep, movement, recovery.</li>
<li><b>Pleasure and joy</b>: passions, play, nature, culture.</li>
</ul>
<h3>Towards or away?</h3>
<p>In a difficult situation, ask: “Is what I’m doing right now moving me towards what matters, or away from it?”. Coping modes often bring relief but move you away.</p>
<h3>Small steps</h3>
<p>For each important value, choose a step in its <b>minimal version</b>: something for 2–10 minutes, doable even on a bad day. For example, instead of “I’ll meet friends more often”: “today I’ll message one person”.</p>
<div class="tip">The “My 80th birthday” exercise: imagine your 80th birthday. What would you like the people close to you to say about the kind of person you were?</div>`},

{ id: "l5-5", etap: 5, min: 5, tytul: "Making change last and harder days",
  opis: "Schemas weaken but don’t disappear. How to prepare for setbacks.",
  cwiczenia: ["plan", "zasoby"],
  html: `
<p>Schemas rarely disappear completely. Over time they are triggered less often, less strongly and for shorter periods, and you recognise them faster. That is exactly what change looks like.</p>
<h3>A setback is not a failure</h3>
<p>In times of stress, tiredness, illness or life changes, old patterns may come back. That doesn’t mean therapy “didn’t work”. It’s a signal to reach for the tools you already know.</p>
<h3>My plan for harder days</h3>
<ul>
<li><b>Warning signs:</b> how will I know the schema is taking the wheel again? (e.g. I withdraw, work late into the night, the Critic gets louder)</li>
<li><b>What helps:</b> which exercises work best for me?</li>
<li><b>Who can I ask for support?</b></li>
<li><b>A Healthy Adult card</b> for the most common situations.</li>
</ul>
<h3>What stays after therapy</h3>
<ul>
<li>Regular short “pauses”, that is, checking in with your emotions and needs.</li>
<li>The Awareness Wheel in more difficult situations.</li>
<li>Taking care of pleasure and rest every day (the Happy Child).</li>
</ul>
<div class="note">It’s worth rereading your entries from the beginning of therapy from time to time. Often only then can you see how far you have come.</div>`},

/* ───────────── COUPLES ───────────── */
{ id: "p-1", etap: 6, min: 6, tytul: "Schema therapy for couples",
  opis: "Two groups of needs and why modes wind each other up in a couple.",
  cwiczenia: ["cykl-para", "gora-lodowa"],
  html: `
<p>In a relationship, it’s not only two people who meet, but also their schemas and modes. When one person’s schema is triggered, their coping mode often triggers the other person’s schema. This creates a cycle the couple knows all too well.</p>
<h3>Two groups of needs</h3>
<div class="cards3 two">
<div class="mini c-dz"><b>Attachment (the blue side)</b><p>Closeness, safety, belonging. Emotions: sadness, fear, longing. When the need is waiting, we withdraw or cling.</p></div>
<div class="mini c-kr"><b>Self-assertion (the red side)</b><p>Autonomy, influence, respect. Emotions: anger, frustration. When the need is waiting, we attack or control.</p></div>
</div>
<p>A healthy relationship needs both: closeness and a space of your own. Trouble begins when one side dominates or when the partners react from opposite sides.</p>
<h3>The most common dance: pursue and withdraw</h3>
<p>One person (often afraid of abandonment) pushes, criticises, demands a conversation. The other (often afraid of control or criticism) withdraws, goes quiet, leaves. The more one pursues, the more the other runs away, and vice versa.</p>
<div class="note">The goal of therapy is not to decide who is right. It is for both of you to see the cycle as a <b>common enemy</b> and learn to interrupt it.</div>`},

{ id: "p-2", etap: 6, min: 5, tytul: "How to break the argument cycle",
  opis: "An agreed time-out, STOP and coming back to the conversation.",
  cwiczenia: ["przerwa"],
  html: `
<p>Once the mode cycle has got going, talking rarely helps. Both people are then outside their window of tolerance. It’s better to stop and come back when both Healthy Adults are “present”.</p>
<h3>The agreed time-out (4 stages)</h3>
<ol>
<li><b>Signal.</b> Agree in advance on a word or gesture, e.g. “Time-out” or “Red zone”. Either of you can use it.</li>
<li><b>Separating.</b> You go to separate rooms for an agreed time (usually 20–30 minutes). Without finishing your sentence, without slamming doors.</li>
<li><b>STOP on your own.</b> Breath, body, “which mode switched on?”, “what do I need?”. Don’t rehearse more arguments in your head.</li>
<li><b>Coming back.</b> You return at the agreed time. The person who asked for the time-out starts: “I’m ready to talk” or “I need another 15 minutes”.</li>
</ol>
<div class="note"><b>A time-out is not running away.</b> It differs from withdrawal in that it is agreed and ends with coming back.</div>
<h3>Early warning signs</h3>
<p>Each of you can write down your early warning signs: voice, body, thoughts. The earlier you ask for a time-out, the easier it is to come back.</p>`},

{ id: "p-3", etap: 6, min: 5, tytul: "The iceberg: what lies beneath anger",
  opis: "What is visible on the surface and what is hidden underneath.",
  cwiczenia: ["gora-lodowa"],
  html: `
<p>In an argument we usually see only the tip of the iceberg: anger, shouting, sarcasm or shutting down. Below the surface lie the emotions of the Vulnerable Child and a need waiting for a response.</p>
<figure>${SVG.gora}<figcaption>Anger on top, sadness and fear underneath.</figcaption></figure>
<h3>Two patterns</h3>
<ul>
<li><b>Anger on top.</b> Underneath: sadness, fear, a sense of rejection. “I shout because I’m afraid you don’t love me”.</li>
<li><b>Sadness on top.</b> Underneath: anger that isn’t allowed to show. “I cry and withdraw because I don’t know how to say that it made me furious”.</li>
</ul>
<h3>How to say it to your partner?</h3>
<p>Instead of speaking from the tip of the iceberg (“You never…!”), try speaking from its base:</p>
<div class="say">“When <b>[situation]</b>, on the surface I feel <b>[anger]</b>, but underneath there is <b>[sadness / fear]</b>. I need <b>[closeness / respect / reassurance]</b>”.</div>
<div class="tip">A message like this is harder to push away and easier to receive. It invites your partner into their Healthy Adult rather than into defence.</div>`},

{ id: "p-4", etap: 6, min: 5, tytul: "The partner dialogue",
  opis: "A structure for a conversation in which both of you are heard.",
  cwiczenia: ["rozmowa"],
  html: `
<p>The partner dialogue is an agreed way of talking about difficult matters. Its rules protect you from slipping into the old cycle.</p>
<h3>Stage 1: The speaker</h3>
<ul>
<li>Talks about themselves: their emotions and needs, not the partner’s faults.</li>
<li>Uses the “I” message: “When…, I feel…, I need…”.</li>
<li>Keeps it short: one issue at a time.</li>
</ul>
<h3>Stage 2: The listener</h3>
<ul>
<li>Listens, doesn’t interrupt, doesn’t defend themselves.</li>
<li>Repeats in their own words what they heard: “Do I understand correctly that…?”.</li>
<li>Acknowledges the partner’s feelings, even if they see the situation differently: “I understand that was hurtful for you”.</li>
</ul>
<h3>Swapping roles</h3>
<p>After a few minutes you swap. Only when you both feel heard can you look for solutions.</p>
<div class="note">At first the conversation may feel artificial. It’s like learning to dance: first we count the steps, then the fluency comes.</div>`},
{ id: "s-1", etap: 7, min: 8, tytul: "Glossary of terms",
  opis: "Short explanations of the key terms in schema therapy.",
  cwiczenia: [],
  html: `
<dl>
<dt>Schema</dt><dd>A deep pattern of memories, emotions, bodily sensations and beliefs about yourself and the world that formed in childhood or adolescence and is triggered in similar situations today.</dd>
<dt>Mode</dt><dd>A “here and now” state: the part of me that is in charge right now, that is, thinks, feels and acts in its own way.</dd>
<dt>Emotional needs</dt><dd>The core needs of every human being: connection and safety, self-direction, spontaneity and play, realistic limits; with self-worth at the centre.</dd>
<dt>Wish</dt><dd>A specific way of meeting a need (“I want him to call”). One need can be met in many ways.</dd>
<dt>Vulnerable Child</dt><dd>The mode in which we feel sadness, fear, loneliness, shame, helplessness. It needs comfort and safety.</dd>
<dt>Angry Child</dt><dd>The mode of anger and a sense of injustice. It needs to be heard and helped to express its anger.</dd>
<dt>Impulsive Child</dt><dd>The “I want it now” mode. It needs kind, firm limits.</dd>
<dt>Happy Child</dt><dd>The mode of joy, curiosity and lightness when needs are met.</dd>
<dt>Critic</dt><dd>An inner voice that judges, demands, shames or punishes. It often sounds like someone from the past.</dd>
<dt>Coping (protective) modes</dt><dd>Ways of protecting against pain: surrender (Compliant Surrenderer), avoidance (Detached Protector, Detached Self-Soother) and overcompensation (Self-Aggrandiser, Perfectionistic Overcontroller).</dd>
<dt>Healthy Adult</dt><dd>The part that notices, understands, cares, sets limits and chooses actions in line with your values. We strengthen it throughout therapy.</dd>
<dt>Vicious circle of modes</dt><dd>A sequence in which a trigger activates the Critic and the Child, and a protective mode gives brief relief but keeps the schema going.</dd>
<dt>Limited reparenting</dt><dd>The therapist’s stance of giving, within the limits of a professional relationship, some of what was missing in childhood.</dd>
<dt>Imagery rescripting</dt><dd>Work with a difficult memory in which someone appears who protects the Child and meets its need. It changes the emotional meaning of the memory.</dd>
<dt>Chair work</dt><dd>A technique in which different modes “sit” on separate chairs and talk to each other.</dd>
<dt>Flashcard</dt><dd>A short Healthy Adult text for a recurring situation: acknowledging the emotion, naming the schema, reality and a pointer for action.</dd>
<dt>Window of tolerance</dt><dd>The range of arousal in which we can feel emotions and think clearly at the same time.</dd>
<dt>Grounding</dt><dd>Techniques for coming back to the here and now when there is too much or too little emotion.</dd>
<dt>Behavioural experiment</dt><dd>A planned test of a belief in practice: the prediction versus what really happened.</dd>
<dt>Defusion</dt><dd>A term from ACT: seeing thoughts as events in the head rather than as the truth (“I’m having the thought that…”).</dd>
</dl>`}
];
