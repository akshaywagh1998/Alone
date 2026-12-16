#!/usr/bin/env node
// Practice-mode checks: runs mcq/ (banks + engine) in a stub DOM, answers questions and
// reloads, asserting what is kept in localStorage. Usage: node tools/test_practice.js
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');
// Objects from the vm realm have other prototypes, so compare their JSON.
const eq = (a, b, msg) => assert.strictEqual(JSON.stringify(a), JSON.stringify(b), msg);

const dir = path.join(__dirname, '..', 'mcq');
const scripts = [...fs.readFileSync(path.join(dir, 'index.html'), 'utf8').matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => m[1]);
const code = scripts.map((f) => [f, fs.readFileSync(path.join(dir, f), 'utf8')]);

function boot(store, hash = '#today') {
  const node = () => ({ innerHTML: '', textContent: '', dataset: {}, classList: { add() {}, remove() {}, toggle() {} }, querySelector: () => null, addEventListener() {}, focus() {} });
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

const store = {};
let { app, view, ctx } = boot(store);
const byId = Object.fromEntries(app.Q.map((q) => [q.id, q]));
const P = app.practice;
const answer = (ok) => {
  const r = P.run(), q = byId[r.ids[r.i]], perm = r.perm[r.i];
  const k = ok ? perm.indexOf(q.a) : perm.findIndex((o) => o !== q.a);
  P.pick(k);
  return q;
};
const ids = app.Q.filter((q) => q.p === 'GK').slice(0, 4).map((q) => q.id);

ctx.location.hash = '#quiz'; // stub has no hashchange: go('quiz') renders directly
P.start('Practice', ids, 'practice');
assert.ok(P.run(), 'run started');

// Correct answer: score and streak go up, attempted id stored.
const q1 = answer(true);
let pr = app.state().pr;
eq([pr.att, pr.right, pr.total, pr.cur, pr.best], [[q1.id], 1, 1, 1, 1]);
assert.ok(view.innerHTML.includes('✓ Correct'));
P.next();
answer(true);
P.next();

// Wrong answer: explanation and the right letter shown before moving on; streak resets, best kept.
const q3 = answer(false);
pr = app.state().pr;
eq([pr.right, pr.total, pr.cur, pr.best, pr.att.length], [2, 3, 0, 2, 3]);
assert.ok(view.innerHTML.includes('✗ Answer:'), 'wrong answer shows the correct option');
assert.ok(q3.e && view.innerHTML.includes(q3.e.slice(0, 20).replace(/&/g, '&amp;').replace(/</g, '&lt;')), 'wrong answer shows the explanation');
assert.ok(view.innerHTML.includes('data-act="next"'), 'waits for Next instead of auto-advancing');
assert.strictEqual(P.run().ids.length, 5, 'missed question re-queued at the end of the set');

// Everything is in localStorage.
const saved = JSON.parse(store.ifosmcq_v1);
eq(saved.pr, { att: [ids[0], ids[1], q3.id], right: 2, total: 3, cur: 0, best: 2 });
assert.strictEqual(JSON.parse(store.ifosmcq_run).i, 2);

// Reload mid-set: the set resumes at the same question with the answer still shown.
({ app, view, ctx } = boot(store, '#quiz'));
const P2 = app.practice;
assert.strictEqual(P2.run().i, 2, 'resumes at the same question');
assert.ok(view.innerHTML.includes('✗ Answer:'), 'answered state survives reload');
eq(app.state().pr.best, 2);

// Retrying the missed question at the end of the set does not count twice.
P2.next();
const r = P2.run(), q4 = byId[r.ids[r.i]];
P2.pick(r.perm[r.i].indexOf(q4.a));
P2.next();
const rr = P2.run(), q5 = byId[rr.ids[rr.i]];
assert.ok(rr.retry[rr.i], 'last item is the retry');
P2.pick(rr.perm[rr.i].indexOf(q5.a));
pr = app.state().pr;
eq([pr.right, pr.total, pr.cur, pr.best, pr.att.length], [3, 4, 1, 2, 4]);

// Finishing the set clears the saved run; the record stays.
P2.next();
assert.ok(!('ifosmcq_run' in store), 'finished set is not resumed');
({ app } = boot(store, '#practice'));
assert.strictEqual(app.practice.run(), null);
assert.strictEqual(app.state().pr.total, 4);

// Old progress files without a practice record still load.
const legacy = { ifosmcq_v1: JSON.stringify({ set: {}, q: {}, days: {} }) };
eq(boot(legacy).app.state().pr, { att: [], right: 0, total: 0, cur: 0, best: 0 });

// Imported backups are untrusted: non-numeric record fields become 0, non-string ids are dropped.
const bad = { ifosmcq_v1: JSON.stringify({ q: {}, pr: { att: ['GK-x', { a: 1 }], right: '<img src=x onerror=alert(1)>', total: '3', cur: -2, best: null } }) };
eq(boot(bad).app.state().pr, { att: ['GK-x'], right: 0, total: 3, cur: 0, best: 0 });

console.log('practice mode: all checks passed');
