#!/usr/bin/env node
// Multi-exam, shared-syllabus overlap, graded difficulty ladder (L1->L2->L3 Cloze),
// exam-specific negative marking, custom exam/card CRUD, Mains persistence, and Anki export checks.
// Usage: node tools/test_multi_exam.js
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const dir = path.join(__dirname, '..', 'mcq');
const scripts = [...fs.readFileSync(path.join(dir, 'index.html'), 'utf8').matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => m[1]);
const code = scripts.map((f) => [f, fs.readFileSync(path.join(dir, f), 'utf8')]);

function boot(store, hash = '#today') {
  const node = () => ({ innerHTML: '', textContent: '', value: '', dataset: {}, classList: { add() {}, remove() {}, toggle() {} }, querySelector: () => null, addEventListener() {}, focus() {} });
  const view = node();
  const ctx = {
    console, setTimeout, clearTimeout, setInterval, clearInterval, URL,
    location: { hash, protocol: 'file:' },
    navigator: {},
    confirm: () => true,
    matchMedia: () => ({ matches: false }),
    localStorage: { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } },
    document: { querySelector: (s) => (s === '#view' ? view : node()), querySelectorAll: () => [], addEventListener() {}, documentElement: { dataset: {} }, currentScript: null },
    addEventListener() {}, scrollTo() {},
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  code.forEach(([f, src]) => vm.runInContext(src, ctx, { filename: f }));
  return { app: ctx.window.IFOS_APP, view, ctx };
}

// 1. Legacy 2026-11-22 auto-migration preserves progress
const legacyStore = {
  ifosmcq_v1: JSON.stringify({
    set: { exam: '2026-11-22', daily: 40, goal: 1250 },
    q: { 'GK-test': [3, 99999, 5, 4, 20000, 1] },
    days: {},
    mocks: [],
    pr: { att: ['GK-test'], right: 4, total: 5, cur: 2, best: 3 },
  }),
};
let { app, view } = boot(legacyStore);
assert.strictEqual(app.state().set.exam, '2027-11-21', 'stale 2026-11-22 migrated to official 2027-11-21');
assert.strictEqual(app.state().q['GK-test'][0], 3, 'legacy Leitner record preserved');
assert.strictEqual(app.state().pr.best, 3, 'legacy practice streak preserved');

// 2. Verify all 8 official 2026–27 exams + 12 papers + syllabus + cloze + Notification-Out priority
const store = {};
({ app, view } = boot(store));
assert.strictEqual(Object.keys(app.PAPERS).length, 12, '12 canonical papers');
assert.strictEqual(app.allExams().length, 9, '9 built-in 2026–27 exam profiles');
assert.ok(app.Q.length >= 7078, `expected >=7078 MCQs, got ${app.Q.length}`);
assert.ok(app.SYLLABUS.length >= 119, `119+ syllabus/mains units (got ${app.SYLLABUS.length})`);
assert.ok(app.CLOZE_LIST.length >= 130, `130+ curated cloze cards (got ${app.CLOZE_LIST.length})`);
const examIds = app.allExams().map((e) => e.id);
['RBI_GRADE_A_2026', 'NABARD_2026', 'SEBI_GRADE_A_2026', 'ASRB_ICAR_2027', 'RBI_GRADE_B_2027', 'PRELIMS_2027', 'STATE_PCS_SFS_2027', 'CSE_MAINS_2027', 'IFOS_MAINS_2027'].forEach((id) => {
  assert.ok(examIds.includes(id), `missing built-in exam ${id}`);
});
const rbiA = app.examById('RBI_GRADE_A_2026');
const nab = app.examById('NABARD_2026');
assert.strictEqual(rbiA.date, '2027-01-18', 'official RBI Grade A 2026 CBT date');
assert.strictEqual(rbiA.applyBy, '2026-12-24', 'official RBI Grade A 2026 apply deadline');
assert.strictEqual(app.isNotifOut(rbiA), true, 'RBI Grade A 2026 marked Notification Out');
assert.ok(Math.abs(rbiA.neg - 1 / 3) < 0.01, 'RBI Grade A 2026 negative marking -1/3');
assert.strictEqual(app.isNotifOut(nab), true, 'NABARD Grade A 2026 marked Notification Out');
assert.strictEqual(nab.date, '2027-02-01', 'NABARD Grade A 2026 detailed-notification Phase I date');
assert.strictEqual(nab.phase2Date, '2027-03-14', 'NABARD Grade A 2026 detailed-notification Phase II date');
assert.strictEqual(nab.neg, 0.25, 'NABARD Grade A 2026 negative marking -1/4');
assert.strictEqual(app.examById('NABARD_2027').id, 'NABARD_2026', 'legacy NABARD_2027 aliases to NABARD_2026');
assert.strictEqual(app.activeExamObj().id, 'RBI_GRADE_A_2026', 'ALL mode focuses closest notified exam (RBI Grade A 2026)');
assert.strictEqual(app.allExams().find((e) => e.id === 'PRELIMS_2027').date, '2027-05-23', 'official UPSC Prelims 2027 date');
assert.strictEqual(app.allExams().find((e) => e.id === 'CSE_MAINS_2027').date, '2027-08-20', 'official UPSC CSE Mains 2027 date');
assert.strictEqual(app.allExams().find((e) => e.id === 'IFOS_MAINS_2027').date, '2027-11-21', 'official UPSC IFoS Mains 2027 date');
assert.ok(app.currentPhase().id, 'current phase resolved');

// Notification-Out × Proximity engine: notified close papers strongly outweigh distant un-notified-only papers
assert.ok(app.paperNeed('RD', 'ALL') > app.paperNeed('H1', 'ALL') * 2.5, 'RD (RBI+NABARD notified) strongly outweighs H1');
assert.ok(app.paperNeed('CS', 'ALL') > app.paperNeed('B1', 'ALL') * 2.5, 'CS (RBI+NABARD notified) strongly outweighs B1');
assert.ok(app.paperNeed('EN', 'ALL') > app.paperNeed('B1', 'ALL') * 2, 'EN (RBI notified) strongly outweighs B1');
assert.ok(app.paperNeed('A1', 'ALL') > app.paperNeed('H1', 'ALL') * 2, 'A1 (NABARD merit) strongly outweighs H1');

// Toggling notifOut immediately elevates priority weight
const ifosBefore = app.examPriorityWeight(app.examById('IFOS_MAINS_2027'));
app.state().set.exams.IFOS_MAINS_2027 = { notifOut: true };
const ifosAfter = app.examPriorityWeight(app.examById('IFOS_MAINS_2027'));
assert.ok(ifosAfter > ifosBefore * 4, 'toggling notifOut surges exam priority weight');
delete app.state().set.exams.IFOS_MAINS_2027;

// 2b. Verify 8 pattern archetypes populate across all questions & 7 recent 2026 exams exist
assert.strictEqual(app.PATTERNS.length, 8, '8 framing archetypes defined');
assert.strictEqual(app.RECENT_EXAMS.length, 7, '7 recent 2026 exam post-mortems defined');
const patCounts = {};
app.Q.forEach((q) => { patCounts[q.pat] = (patCounts[q.pat] || 0) + 1; });
app.PATTERNS.forEach((pt) => {
  assert.ok(patCounts[pt.key] > 0, `archetype ${pt.key} has >0 tagged MCQs (got ${patCounts[pt.key] || 0})`);
});
// Verify newly added APFC lexical pair & UPPSC ratio trap detect accurately
assert.strictEqual(app.detectPattern({ q: 'Distinguish between a banker\'s lien and collateral.', topic: { t: 'Lexical' }, p: 'EN' }), 'pair_lex', 'detects APFC pair_lex');
assert.strictEqual(app.detectPattern({ q: 'Under Article 243ZE, 2/3 of MPC members are elected.', topic: { t: 'Polity' }, p: 'GK' }), 'ratio_clause', 'detects UPPSC ratio_clause');

// 3. Shared-syllabus overlap: grading H1, A1, GK credits multiple exams simultaneously
const beforeCse = app.projectedTotal('CSE_MAINS_2027');
const beforePre = app.projectedTotal('PRELIMS_2027');
const beforeState = app.projectedTotal('STATE_PCS_SFS_2027');
const beforeIfos = app.projectedTotal('IFOS_MAINS_2027');
const beforeNab = app.projectedTotal('NABARD_2026');
const beforeRbiA = app.projectedTotal('RBI_GRADE_A_2026');

app.Q.filter((q) => q.p === 'H1').slice(0, 10).forEach((q) => app.grade(q.id, true));
app.Q.filter((q) => q.p === 'A1').slice(0, 10).forEach((q) => app.grade(q.id, true));
app.Q.filter((q) => q.p === 'GK').slice(0, 10).forEach((q) => app.grade(q.id, true));

assert.ok(app.projectedTotal('CSE_MAINS_2027') > beforeCse, 'CSE Mains rises from H1/A1/GK');
assert.ok(app.projectedTotal('PRELIMS_2027') > beforePre, 'UPSC Prelims rises from H1/A1/GK');
assert.ok(app.projectedTotal('STATE_PCS_SFS_2027') > beforeState, 'State PCS rises from H1/A1/GK');
assert.ok(app.projectedTotal('IFOS_MAINS_2027') > beforeIfos, 'IFoS Mains rises from A1/GK');
assert.ok(app.projectedTotal('NABARD_2026') > beforeNab, 'NABARD rises from A1/GK');
assert.ok(app.projectedTotal('RBI_GRADE_A_2026') > beforeRbiA, 'RBI Grade A rises from GK');

// 4. Graded Difficulty Ladder escalation (L1 -> L2 -> L3) + Cloze fuzzy matcher
const h1Topic = app.TOPICS.find((t) => t.p === 'H1' && t.ids.length >= 10 && t.ids.every((id) => !app.state().q[id]));
assert.strictEqual(app.topicStage(h1Topic), 1, 'initial stage is L1 Base');
// Force 60-78% accuracy (4 attempts, 3 right = 75%)
h1Topic.ids.slice(0, 4).forEach((id, i) => {
  app.state().q[id] = [2, 99999, 1, i < 3 ? 1 : 0, 20000, 0];
});
assert.strictEqual(app.topicStage(h1Topic), 2, '75% accuracy escalates topic to L2 Trap');
// Force >78% accuracy (5 attempts, 4 right = 80%)
h1Topic.ids.slice(0, 5).forEach((id, i) => {
  app.state().q[id] = [2, 99999, 1, i < 4 ? 1 : 0, 20000, 0];
});
assert.strictEqual(app.topicStage(h1Topic), 3, '80% accuracy unlocks L3 Cloze');

// Fuzzy cloze checks
assert.strictEqual(app.checkCloze('art. 131', '131'), true, 'Article prefix stripped');
assert.strictEqual(app.checkCloze('dholavira', 'Dholavira'), true, 'case-insensitive exact match');
assert.strictEqual(app.checkCloze('Dholavria', 'Dholavira'), true, 'minor typo tolerated');
assert.strictEqual(app.checkCloze('Harappa', 'Dholavira'), false, 'wrong term rejected');
assert.ok(app.clozeHint('Dholavira').includes('_'), 'cloze hint masks letters');

// Cloze grading unassisted vs assisted
const clz = app.CLOZE_LIST.find((c) => c.p === 'H1' && c.curated);
app.gradeCloze(clz.id, true, false);
assert.strictEqual(app.state().cloze[clz.id][0], 3, 'unassisted first cloze recall promotes to box 3');
const clz2 = app.CLOZE_LIST.find((c) => c.p === 'H2' && c.curated);
app.gradeCloze(clz2.id, true, true);
assert.strictEqual(app.state().cloze[clz2.id][0], 2, 'assisted cloze recall capped at box 2');

// Dynamic PYQ-to-Cloze synthesis
const synth = app.makeClozeFromMcq(app.Q.find((q) => q.p === 'H1' && !q.fixed));
assert.ok(synth && synth.id.startsWith('clzq:'), 'dynamic PYQ-to-Cloze synthesized');

// 5. Exam-specific negative marking in Mock (-1/4 for NABARD, -1/3 for RBI Gr A & UPSC)
app.mock.start({ examId: 'NABARD_2026', label: 'NABARD Test', n: 8, negRate: 0.25, spq: 36 });
let m = app.mock.current();
assert.strictEqual(m.ids.length, 8, 'NABARD mock length');
// Answer 4 right, 4 wrong -> score = 4 - 4*0.25 = 3.00
m.ids.forEach((id, i) => {
  const q = app.Q.find((x) => x.id === id);
  const pickOrig = i < 4 ? q.a : q.o.findIndex((_, idx) => idx !== q.a);
  app.mock.pick(i, pickOrig);
});
app.mock.submit(true);
assert.strictEqual(app.state().mocks.at(-1).sc, 3, 'NABARD -1/4 negative marking exact score = 3');

app.mock.start({ examId: 'RBI_GRADE_A_2026', label: 'RBI Gr A Test', n: 6, negRate: 1 / 3, spq: 48 });
m = app.mock.current();
m.ids.forEach((id, i) => {
  const q = app.Q.find((x) => x.id === id);
  const pickOrig = i < 3 ? q.a : q.o.findIndex((_, idx) => idx !== q.a);
  app.mock.pick(i, pickOrig);
});
app.mock.submit(true);
assert.ok(Math.abs(app.state().mocks.at(-1).sc - 2) < 0.01, 'RBI Gr A -1/3 negative marking exact score = 2');

// 5b. Verify blueprint-weighted allocation stops Agriculture from drowning NABARD mocks
const nabAlloc = app.mock.allocate(app.examById('NABARD_2026'), 50, '');
assert.strictEqual(nabAlloc.reduce((s, x) => s + x.count, 0), 50, 'NABARD 50Q blueprint sums to exactly 50');
const nabAr = nabAlloc.find((x) => x.g.k === 'ARD').count;
const nabEs = nabAlloc.find((x) => x.g.k === 'ESI_GA').count;
const nabQu = nabAlloc.find((x) => x.g.k === 'QUAL').count;
assert.strictEqual(nabAr, 20, 'NABARD ARD gets 40% (20/50)');
assert.strictEqual(nabEs, 15, 'NABARD ESI_GA gets 30% (15/50)');
assert.strictEqual(nabQu, 15, 'NABARD QUAL gets 30% (15/50)');

const rbiAlloc = app.mock.allocate(app.examById('RBI_GRADE_A_2026'), 50, '');
assert.strictEqual(rbiAlloc.reduce((s, x) => s + x.count, 0), 50, 'RBI Gr A 50Q blueprint sums to exactly 50');
assert.strictEqual(rbiAlloc.find((x) => x.g.k === 'QR').count, 25, 'RBI Gr A QR gets 50% (25/50)');

app.mock.start({ examId: 'RBI_GRADE_A_2026', groupKey: 'QR', n: 10, negRate: 1 / 3, spq: 48 });
m = app.mock.current();
assert.strictEqual(m.ids.length, 10, 'RBI Gr A QR sectional mock returns 10 Qs');
assert.ok(m.ids.every((id) => m.groupMap[id] === 'QR' && id.startsWith('CS-')), 'QR sectional mock only draws CS questions');

// Verify Calendar subtitle no longer duplicates "Apply by"
const planCheck = boot(store, '#plan');
assert.ok(!planCheck.view.innerHTML.includes('Apply by 24 Dec (6 PM) · CBT 18 Jan · Apply by 2026-12-24'), 'Calendar subtitle avoids duplicate Apply by');

// Verify sprint bank lifted CS & RD counts
assert.ok(app.Q.filter((q) => q.p === 'CS').length >= 120, 'CS bank has >=120 Qs after sprint bank');
assert.ok(app.Q.filter((q) => q.p === 'RD').length >= 140, 'RD bank has >=140 Qs after sprint bank');
assert.ok(app.Q.filter((q) => q.p === 'GK').length >= 129, 'GK bank has >=129 Qs after GA/EN/GS bank');
assert.ok(app.Q.filter((q) => q.p === 'EN').length >= 157, 'EN bank has >=157 Qs after GA/EN/GS bank');
assert.ok(app.Q.filter((q) => q.p === 'GS').length >= 90, 'GS bank has >=90 Qs after GA/EN/GS bank');
assert.ok(app.SYLLABUS.length >= 122, `122+ syllabus/mains units (got ${app.SYLLABUS.length})`);
assert.ok(app.CLOZE_LIST.filter((c) => c.curated).length >= 146, '146+ curated cloze cards');
assert.ok(app.CLOZE_LIST.filter((c) => c.curated && c.p === 'EN').length >= 10, 'EN has >=10 curated cloze cards');
assert.ok(app.CLOZE_LIST.filter((c) => c.curated && c.p === 'CS').length >= 7, 'CS has >=7 curated cloze cards');
const statsCheck = boot(store, '#stats');
assert.ok(statsCheck.view.innerHTML.includes('Framing Archetype Mastery') && statsCheck.view.innerHTML.includes('data-act="pat-drill"'), '#stats renders Framing Archetype Mastery drill table');
const todayQuick = boot(store, '#today');
assert.ok(todayQuick.view.innerHTML.includes('data-act="quick-mock"'), '#today renders 1-click 50Q blueprint mock buttons');

// 6. Custom exam CRUD, State PCS preset switcher, custom card CRUD, Mains attempt, trendLog & Anki export
app.applyStatePreset('MPPSC_C1');
assert.strictEqual(app.allExams().find((e) => e.id === 'STATE_PCS_SFS_2027').date, '2027-02-07', 'MPPSC preset sets 24 Dec notice date 7 Feb 2027');

const ce = app.saveCustomExam({ name: 'SIDBI Grade A', date: '2026-12-27', notifOut: true, neg: 0.25, spq: 36, totalMax: 200, goal: 130, papers: ['RD', 'CS', 'EN'] });
assert.ok(ce && app.allExams().some((e) => e.id === ce.id) && app.isNotifOut(ce), 'custom notified exam created');

const cq = app.addCustomQuestion({ kind: 'cloze', p: 'RD', topic: 'Custom', q: 'The {{c1::NABARD}} Act was passed in 1981.', e: 'Established 12 July 1982.' });
assert.ok(cq && app.CLOZE_LIST.some((c) => c.answer === 'NABARD'), 'custom cloze card registered');
assert.strictEqual(app.addCustomQuestion({ kind: 'cloze', p: 'RD', topic: 'Custom', q: 'The {{c1::NABARD}} Act was passed in 1981.', e: 'Dup.' }), null, 'duplicate custom cloze rejected');

const cm = app.addCustomQuestion({ kind: 'mcq', p: 'GS', topic: 'Custom', q: 'Custom test MCQ stem here?', o: ['Right', 'W1', 'W2', 'W3'], a: 0, e: 'Test explanation.' });
assert.ok(cm && app.Q.some((q) => q.custom && q.q === 'Custom test MCQ stem here?'), 'custom MCQ registered');
assert.strictEqual(app.addCustomQuestion({ kind: 'mcq', p: 'GS', topic: 'Custom', q: 'Custom test MCQ stem here?', o: ['Right', 'W1', 'W2', 'W3'], a: 0, e: 'Dup.' }), null, 'duplicate custom MCQ rejected');

// Temp custom card deletion leaves clean state
const tmpC = app.addCustomQuestion({ kind: 'cloze', p: 'EN', topic: 'Tmp', q: 'Temp {{c1::card}} test.', e: 'Tmp' });
assert.ok(tmpC && app.deleteCustomQuestion(tmpC.id) && !app.CLOZE_LIST.some((c) => c.id === 'clz:' + tmpC.id), 'custom cloze deleted from memory and state');

const ma = app.saveMainsAttempt({ p: 'H1', title: 'Ashoka Dhamma', sample_prompt: 'Evaluate Dhamma.', keywords: ['Kalinga', 'MRE XIII', 'Thapar'], text: 'After Kalinga war Ashoka issued MRE XIII as Romila Thapar notes.', score: 5, secs: 480 });
assert.strictEqual(ma.kwHit, 3, 'mains keyword matching counted all 3 keywords');
assert.strictEqual(ma.score, 5, 'mains rubric score persisted');

const tl = app.saveTrendLog({ exam: 'SIDBI Grade A Test', date: '2026-12-27', pat: 'ratio_clause', papers: ['RD'], observation: 'Heavy TReDS & CGTMSE limit ratio questions.', action: 'Add 10 MSME cloze cards.' });
assert.ok(tl && app.state().trendLogs.length === 1, 'trend log saved');

const anki = app.buildAnkiExport('cloze');
assert.ok(anki.includes('{{c1::') && anki.startsWith('#separator:tab'), 'Anki .txt cloze export formatted cleanly');

// 7. Persistence across full reload
({ app } = boot(store, '#trends'));
assert.ok(app.allExams().some((e) => e.name === 'SIDBI Grade A' && app.isNotifOut(e)), 'custom notified exam survives reload');
assert.ok(app.state().customQ.length === 2, 'custom MCQ & Cloze survive reload');
assert.strictEqual(app.state().mains.length, 1, 'mains attempt survives reload');
assert.strictEqual(app.state().trendLogs.length, 1, 'trend log survives reload');
assert.ok(app.state().mocks.length === 2, 'mock history survives reload');
app.deleteCustomExam(ce.id);
assert.ok(!app.allExams().some((e) => e.id === ce.id), 'custom exam deleted cleanly');

// 7b. Verify legacy NABARD_2027 storage override + activeExam migration
const legacyNabStore = {
  ifosmcq_v1: JSON.stringify({
    set: { activeExam: 'NABARD_2027', exams: { NABARD_2027: { goal: 155 } } },
    q: {}, days: {}, mocks: [], pr: { att: [], right: 0, total: 0, cur: 0, best: 0 },
  }),
};
({ app } = boot(legacyNabStore));
assert.strictEqual(app.state().set.activeExam, 'NABARD_2026', 'legacy activeExam NABARD_2027 migrates to NABARD_2026');
assert.strictEqual(app.examById('NABARD_2026').goal, 155, 'legacy NABARD_2027 goal override migrates');

// 8. Smoke render every route in stub DOM + verify spotlight & 7 exam cards
const todayRes = boot(store, '#today');
assert.ok(todayRes.view.innerHTML.includes('RBI Grade A 2026') && todayRes.view.innerHTML.includes('NABARD Grade A 2026'), '#today spotlight shows both notified exams');
const trendsRes = boot(store, '#trends');
app.RECENT_EXAMS.forEach((ex) => {
  assert.ok(trendsRes.view.innerHTML.includes(ex.name.replace(/&/g, '&amp;')), `#trends renders post-mortem for ${ex.name}`);
});
['#today', '#plan', '#trends', '#practice', '#mock', '#pyq', '#mains', '#stats', '#bank', '#settings'].forEach((h) => {
  const res = boot(store, h);
  assert.ok(res.view.innerHTML.length > 100, `route ${h} rendered cleanly`);
});

console.log(`multi-exam suite: all checks passed (${app.Q.length} MCQs, ${app.SYLLABUS.length} syllabus units, ${app.CLOZE_LIST.length} cloze cards, ${app.RECENT_EXAMS.length} post-mortems)`);
