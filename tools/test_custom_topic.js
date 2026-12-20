#!/usr/bin/env node
// Custom-topic generator checks: loads app.js in a stub DOM and verifies
// saveCustomTopic() produces answerable, non-giveaway MCQs and clozes (and
// omits them when notes lack enough material). Usage: node tools/test_custom_topic.js
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');
// Objects from the vm realm have other prototypes, so compare their JSON.
const eq = (a, b, msg) => assert.strictEqual(JSON.stringify(a), JSON.stringify(b), msg);

const appSrc = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');

function makeNode(id = '') {
  const listeners = {};
  const classes = new Set();
  return {
    id,
    value: '',
    innerHTML: '',
    textContent: '',
    style: {},
    dataset: {},
    children: [],
    className: '',
    classList: {
      add: (c) => classes.add(c),
      remove: (c) => classes.delete(c),
      contains: (c) => classes.has(c),
      toggle: (c) => (classes.has(c) ? classes.delete(c) : classes.add(c)),
    },
    addEventListener(ev, fn) {
      listeners[ev] = listeners[ev] || [];
      listeners[ev].push(fn);
    },
    click() {
      (listeners.click || []).forEach((fn) => fn());
    },
    appendChild(child) {
      this.children.push(child);
      return child;
    },
    querySelector: () => makeNode(),
    focus() {},
  };
}

function boot() {
  const nodes = new Map();
  const getEl = (id) => {
    if (!nodes.has(id)) nodes.set(id, makeNode(id));
    return nodes.get(id);
  };
  const alerts = [];
  const store = {};
  const ctx = {
    console,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    Date,
    alert: (msg) => alerts.push(msg),
    fetch: () => Promise.resolve({ json: () => Promise.resolve({ modules: [] }) }),
    localStorage: {
      getItem: (k) => (k in store ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); },
      removeItem: (k) => { delete store[k]; },
    },
    document: {
      getElementById: getEl,
      querySelector: () => makeNode(),
      querySelectorAll: () => [],
      createElement: () => makeNode(),
      documentElement: { setAttribute() {} },
    },
    addEventListener() {},
    speechSynthesis: null,
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  const IFSQuizmasterApp = vm.runInContext(`${appSrc}\nIFSQuizmasterApp;`, ctx, { filename: 'app.js' });
  const app = Object.create(IFSQuizmasterApp.prototype);
  app.settings = { intakeCompleted: true, theme: 'dark', aiProvider: 'builtin' };
  app.progress = { totalMcqAnswered: 0, totalMcqCorrect: 0, weakTopics: [] };
  app.reviewQueue = [];
  app.chatHistory = [];
  app.audioEnabled = false;
  app.synth = null;
  app.kb = {
    modules: [
      { id: 'botany_p1', subject: 'Botany', paper: 'Paper I', title: 'Botany I', topics: [] },
      { id: 'agri_p1', subject: 'Agriculture', paper: 'Paper I', title: 'Agri I', topics: [] },
    ],
  };
  app.renderSyllabusMatrix = () => {};
  app.saveProgressToStorage = () => {};
  app.saveReviewQueueToStorage = () => {};
  app.updateLiveHeaderMetrics = () => {};
  app.switchView = () => {};
  return { app, getEl, alerts };
}

function submitTopic(env, { title, paper = 'Botany Paper I', notes }) {
  env.getEl('custTopicTitle').value = title;
  env.getEl('custTopicPaper').value = paper;
  env.getEl('custTopicNotes').value = notes;
  env.app.saveCustomTopic();
  const mod = env.app.kb.modules.find((m) => m.subject === (paper.includes('Botany') ? 'Botany' : 'Agriculture'));
  return mod.topics[mod.topics.length - 1];
}

// 1. Rich "Term: Definition" notes -> real MCQs + real clozes, zero placeholders.
{
  const env = boot();
  const topic = submitTopic(env, {
    title: 'Endosperm Types',
    paper: 'Botany Paper I',
    notes: [
      '- Nuclear Endosperm: First and subsequent divisions are free-nuclear; wall formation occurs later or remains partial (e.g., *Cocos nucifera* liquid endosperm).',
      '- Cellular Endosperm: Cytokinesis accompanies the very first and every subsequent division (e.g., *Petunia*, *Datura*, *Utricularia*).',
      '- Helobial Endosperm: Intermediate type where the first division forms a large micropylar chamber and a small chalazal chamber.',
      '- Ruminate Endosperm: Uneven surface showing infoldings seen in Betel nut (*Areca catechu*) and Nutmeg (*Myristica fragrans*).',
      '- Apomixis: Asexual reproduction through seeds without amphimixis, including apospory and diplospory.',
    ].join('\n'),
  });

  assert.ok(topic.mcqs.length >= 4, `expected >= 4 MCQs, got ${topic.mcqs.length}`);
  const answerLetters = new Set();
  for (const q of topic.mcqs) {
    assert.strictEqual(q.options.length, 4, 'MCQ must have 4 options');
    assert.ok(['(a)', '(b)', '(c)', '(d)'].includes(q.answer), `invalid answer key ${q.answer}`);
    answerLetters.add(q.answer);
    const stripped = q.options.map((o) => o.replace(/^\([a-d]\)\s+/, '').toLowerCase());
    assert.strictEqual(new Set(stripped).size, 4, 'all 4 options must be distinct');
    for (const opt of q.options) {
      assert.ok(!/inverted incorrect|alternate incorrect|none of the above|key principle a/i.test(opt), `placeholder option: ${opt}`);
    }
    const correctOpt = q.options.find((o) => o.startsWith(q.answer));
    assert.ok(correctOpt, 'answer key must match an option prefix');
    const correctBody = correctOpt.replace(/^\([a-d]\)\s+/, '').replace(/\*(.*?)\*/g, '$1').toLowerCase();
    assert.ok(!q.question.toLowerCase().includes(correctBody), `stem leaks answer: ${q.question}`);
    assert.ok(!/verified directly/i.test(q.rationale), 'rationale must not falsely claim verification');
    assert.ok(q.distractor_breakdown && q.distractor_breakdown.length > 10, 'distractor_breakdown should be populated');
  }
  assert.ok(answerLetters.size >= 2, 'correct answer slot should vary across MCQs');

  assert.ok(topic.cloze.length >= 4, `expected >= 4 clozes, got ${topic.cloze.length}`);
  for (const c of topic.cloze) {
    assert.strictEqual(c.text.split('______').length, 2, 'cloze must contain exactly one blank');
    assert.notStrictEqual(c.answer.toLowerCase(), 'verified', 'cloze answer must never be hardcoded "verified"');
    const stemWithoutBlank = c.text.replace('______', ' ').toLowerCase();
    assert.ok(!stemWithoutBlank.includes(c.answer.toLowerCase()), `cloze stem leaks answer "${c.answer}"`);
    assert.ok(c.anki_format.includes(`{{c1::${c.answer}}}`), 'anki_format must wrap exact answer');

    // Verify checkCloze() accepts the generated answer.
    env.app.session.topic = topic;
    env.app.session.clozeIndex = topic.cloze.indexOf(c);
    env.getEl('clozeInlineInput').value = c.answer;
    env.app.checkCloze();
    assert.ok(env.getEl('clozeStatusText').innerHTML.includes('Exact Term Recalled'), `checkCloze failed for "${c.answer}"`);
  }
}

// 2. Relational factual notes ("X is caused by Y") -> plausible pathogen distractors & clozes.
{
  const env = boot();
  const topic = submitTopic(env, {
    title: 'Major Crop Diseases',
    paper: 'Agriculture Paper I',
    notes: [
      'Red rot of sugarcane is caused by Colletotrichum falcatum.',
      'Citrus canker is caused by Xanthomonas citri.',
      'Tikka disease of groundnut is caused by Cercospora personata.',
      'Green ear disease of bajra is caused by Sclerospora graminicola.',
    ].join('\n'),
  });

  assert.strictEqual(topic.mcqs.length, 4, 'expected 4 relational MCQs');
  const pathogens = ['colletotrichum falcatum', 'xanthomonas citri', 'cercospora personata', 'sclerospora graminicola'];
  for (const q of topic.mcqs) {
    const bodies = q.options.map((o) => o.replace(/^\([a-d]\)\s+/, '').toLowerCase()).sort();
    eq(bodies, [...pathogens].sort(), 'all 4 options should be real pathogens from the note');
  }
  // Verify handleMCQOptionClick grades generated MCQs accurately.
  env.app.session.topic = topic;
  const firstQ = topic.mcqs[0];
  const rightOpt = firstQ.options.find((o) => o.startsWith(firstQ.answer));
  const wrongOpt = firstQ.options.find((o) => !o.startsWith(firstQ.answer));
  env.app.handleMCQOptionClick(rightOpt, firstQ, makeNode());
  assert.strictEqual(env.app.session.mcqCorrectCount, 1, 'selecting the keyed option should count as correct');
  env.app.handleMCQOptionClick(wrongOpt, firstQ, makeNode());
  assert.strictEqual(env.app.session.mcqCorrectCount, 1, 'selecting a distractor should not increment correct count');
  assert.strictEqual(env.app.reviewQueue.length, 1, 'selecting a distractor should enqueue for review');
  assert.strictEqual(topic.cloze.length, 4, 'expected 4 relational clozes');
  for (const c of topic.cloze) {
    assert.ok(pathogens.includes(c.answer.toLowerCase()), `expected pathogen cloze answer, got "${c.answer}"`);
  }
}

// 3. Sparse notes (too little material for MCQs or clozes) -> empty arrays, no placeholders, clean session flow.
{
  const env = boot();
  const topic = submitTopic(env, {
    title: 'Quick Reminder',
    paper: 'Botany Paper I',
    notes: 'Short note\nJust two lines',
  });

  assert.strictEqual(topic.mcqs.length, 0, 'sparse note must produce 0 MCQs');
  assert.strictEqual(topic.cloze.length, 0, 'sparse note must produce 0 clozes');
  assert.ok(env.alerts[env.alerts.length - 1].includes('No MCQs or clozes'), 'alert should inform user when skipped');

  // Advancing through full Recall Ladder skips empty MCQ & cloze rounds cleanly to flashcards.
  env.app.startTopicSession(topic.id, 'full');
  env.app.startMCQRound();
  assert.strictEqual(env.app.session.step, 'flash', 'empty MCQ and cloze rounds should advance cleanly to flash');
}

// 4. Two rich sentences (enough for clozes, not enough for 4-option MCQs) -> 0 MCQs, valid clozes without blanking stopwords.
{
  const env = boot();
  const topic = submitTopic(env, {
    title: 'Nitrogen Fixation',
    paper: 'Agriculture Paper I',
    notes: [
      'This biological process in legume root nodules is catalysed by nitrogenase under anaerobic conditions.',
      'Most symbiotic fixation in tropical legumes is mediated by *Rhizobium* species inside root nodules.',
    ].join('\n'),
  });

  assert.strictEqual(topic.mcqs.length, 0, '2 bullets cannot produce a 4-option MCQ without placeholders');
  assert.strictEqual(topic.cloze.length, 2, '2 context-rich bullets should produce 2 clozes');
  assert.notStrictEqual(topic.cloze[0].answer.toLowerCase(), 'this', 'must not blank leading stopword "This"');
  assert.strictEqual(topic.cloze[1].answer, 'Rhizobium', 'should blank italicized binomial *Rhizobium*');
}

// 5. Multiple facts for the same term must not reuse another valid answer as a distractor.
{
  const env = boot();
  const topic = submitTopic(env, {
    title: 'Plant Hormones',
    paper: 'Botany Paper II',
    notes: [
      'Auxin: promotes cell elongation in coleoptiles',
      'Auxin: induces apical dominance in shoots',
      'Gibberellin: induces apical dominance in shoots',
      'Cytokinin: promotes cell division in callus',
      'Abscisic acid: induces stomatal closure under drought',
      'Ethylene: accelerates fruit ripening in climacteric crops',
    ].join('\n'),
  });

  const auxinTermQs = topic.mcqs.filter((q) => q.question.includes('describes Auxin'));
  for (const q of auxinTermQs) {
    const wrongOpts = q.options.filter((o) => !o.startsWith(q.answer)).map((o) => o.toLowerCase());
    assert.ok(!wrongOpts.some((o) => o.includes('apical dominance') || o.includes('cell elongation')), `valid Auxin answer reused as distractor: ${wrongOpts.join(' | ')}`);
  }
}

// 6. Identical blanked cloze prompts with different answers must not both be emitted.
{
  const env = boot();
  const topic = submitTopic(env, {
    title: 'Auxin Physiology',
    paper: 'Botany Paper II',
    notes: [
      'Indole acetic acid promotes cell elongation.',
      'Indole acetic acid promotes apical dominance.',
    ].join('\n'),
  });

  const prompts = topic.cloze.map((c) => c.text.toLowerCase());
  assert.strictEqual(new Set(prompts).size, prompts.length, `duplicate cloze prompts emitted: ${prompts.join(' | ')}`);
}

// 7. Plural relational verbs ("promote", "contain", "are caused by", etc.) are extracted into MCQs.
{
  const env = boot();
  const topic = submitTopic(env, {
    title: 'Phytohormone Actions',
    paper: 'Botany Paper II',
    notes: [
      'Auxins promote cell elongation in shoots.',
      'Cytokinins regulate cell division in roots.',
      'Legumes contain nitrogen-fixing root nodules.',
      'Gibberellins control stem internode lengthening.',
    ].join('\n'),
  });

  assert.strictEqual(topic.mcqs.length, 4, `expected 4 MCQs from plural relational facts, got ${topic.mcqs.length}`);
}

// 8. Clozes must not blank a term already revealed in the topic title header.
{
  const env = boot();
  const topic = submitTopic(env, {
    title: 'Apomixis',
    paper: 'Botany Paper I',
    notes: 'Apomixis: Asexual reproduction through seeds without amphimixis, including apospory and diplospory.',
  });

  assert.strictEqual(topic.cloze.length, 1, 'should still build a cloze from a non-title domain term');
  assert.notStrictEqual(topic.cloze[0].answer.toLowerCase(), 'apomixis', 'cloze answer must not be revealed by topic title');
}

// 9. Technical terms containing noun forms of verbs ("Biological control is used for...") are not split at the noun.
{
  const env = boot();
  const facts = env.app.extractCustomNoteFacts([
    'Biological control is used for sustainable pest management.',
    'Crop rotation is used for soil fertility restoration.',
    'Mulching is used for moisture conservation in drylands.',
    'Contour bunding is used for erosion control on slopes.',
  ]);
  assert.strictEqual(facts[0].term, 'Biological control', `mis-split term: ${facts[0].term}`);
  assert.strictEqual(facts[0].verb, 'is used for', `mis-split verb: ${facts[0].verb}`);
  assert.strictEqual(facts[0].detail, 'sustainable pest management', `mis-split detail: ${facts[0].detail}`);
}

// 10. Keyword fallback tries lower-ranked candidates when the top keyword is revealed by the title.
{
  const env = boot();
  const topic = submitTopic(env, {
    title: 'Apomixis & Reproduction',
    paper: 'Botany Paper I',
    notes: 'Apomixis: Asexual reproduction through seeds without amphimixis, including apospory and diplospory.',
  });

  assert.strictEqual(topic.cloze.length, 1, 'should fall back to next eligible keyword when title reveals top keyword');
  assert.ok(!['apomixis', 'reproduction'].includes(topic.cloze[0].answer.toLowerCase()), `cloze answer leaked by title: ${topic.cloze[0].answer}`);
}

// 11. Clozes with the same remaining words but different blank positions are not treated as duplicates.
{
  const env = boot();
  const topic = submitTopic(env, {
    title: 'Crop Nutrition',
    paper: 'Agriculture Paper I',
    notes: [
      'Urea: supplies nitrogen quickly to standing cereal crops.',
      'Supplies nitrogen quickly to standing cereal crops in *Paddy*.',
    ].join('\n'),
  });

  assert.strictEqual(topic.cloze.length, 2, 'distinct blank positions should both produce clozes');
}

// 12. Distinct relations on the same term (different verbs) remain available as distractors in relation mode.
{
  const env = boot();
  const topic = submitTopic(env, {
    title: 'Auxin',
    paper: 'Botany Paper II',
    notes: [
      'Auxin promotes cell elongation.',
      'Auxin inhibits lateral bud growth.',
      'Cytokinin promotes cell division.',
      'Gibberellin promotes stem elongation.',
    ].join('\n'),
  });

  const auxinPromotesQ = topic.mcqs.find((q) => q.question.includes('Auxin promotes:'));
  assert.ok(auxinPromotesQ, 'Auxin promotes relation should still produce an MCQ using distinct-verb distractor');
}

// 13. Fallback to singleVerbRe when multiVerbRe matches an embedded clause whose subject fails validation.
{
  const env = boot();
  const facts = env.app.extractCustomNoteFacts([
    'Auxins regulate several distinct physiological pathways in shoots that are used for adventitious root initiation.',
  ]);
  assert.strictEqual(facts.length, 1, 'should fall back to singleVerbRe when embedded multiVerbRe fails validation');
  assert.strictEqual(facts[0].term, 'Auxins');
  assert.strictEqual(facts[0].verb, 'regulate');
}

// 14. Gerund predicates starting with "being" ("Totipotency means being able to...") are accepted.
{
  const env = boot();
  const facts = env.app.extractCustomNoteFacts([
    'Totipotency means being able to regenerate an entire plant from a single cell.',
  ]);
  assert.strictEqual(facts.length, 1, 'gerund predicate starting with "being" should be accepted');
  assert.strictEqual(facts[0].term, 'Totipotency');
  assert.strictEqual(facts[0].verb, 'means');
}

console.log('custom topic generator: all checks passed');
