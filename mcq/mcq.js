/* Alone — Multi-Exam Study Command Center (offline-first engine).
 * Preserves 100% of existing IFoS/CSE MCQ hashes & localStorage["ifosmcq_v1"] progress.
 * Adds: 12 canonical papers, 8 official 2026–27 exam profiles + custom exams,
 * Notification-Out × Proximity sprint engine, shared-syllabus overlap engine,
 * 5-phase scheduler, 8-archetype Recent Exam Framing & Pattern Intelligence (#trends),
 * graded difficulty ladder (L1 -> L2 -> L3 Cloze), curated + dynamic PYQ-to-Cloze recall,
 * Mains descriptive timer/rubric studio, custom MCQ/Cloze creator, and Anki .txt exporter. */
(() => {
  'use strict';

  const KEY = 'ifosmcq_v1';
  const RUN_KEY = 'ifosmcq_run';
  const SRC = document.currentScript && document.currentScript.src;
  const DAY = 86400000;

  /* ---------- 12 canonical papers (shared across exams) ---------- */
  const PAPERS = {
    EN: { name: 'General English & Essay', short: 'English', g: 'EN', max: 300 },
    GK: { name: 'General Knowledge (Polity/Env)', short: 'GK', g: 'GK', max: 300 },
    GS: { name: 'CSE General Studies (I–IV)', short: 'CSE GS', g: 'GS', max: 250 },
    H1: { name: 'History Optional I (Anc/Med)', short: 'Hist I', g: 'H1', max: 250 },
    H2: { name: 'History Optional II (Mod/World)', short: 'Hist II', g: 'H2', max: 250 },
    B1: { name: 'Botany Paper I', short: 'Bot I', g: 'BOT', max: 200 },
    B2: { name: 'Botany Paper II', short: 'Bot II', g: 'BOT', max: 200 },
    A1: { name: 'Agriculture Paper I', short: 'Agri I', g: 'AGR', max: 200 },
    A2: { name: 'Agriculture Paper II', short: 'Agri II', g: 'AGR', max: 200 },
    RD: { name: 'ARD, ESI & RBI Economy', short: 'ARD/ESI', g: 'RD', max: 200 },
    CS: { name: 'CSAT, Quant & Reasoning', short: 'CSAT', g: 'CS', max: 200 },
    PT: { name: 'Interview (Personality Test)', short: 'PT', g: 'PT', max: 300 },
  };
  const GROUPS = {
    BOT: { name: 'Botany (III + IV)', max: 400 },
    AGR: { name: 'Agriculture (V + VI)', max: 400 },
    GK: { name: 'General Knowledge', max: 300 },
    EN: { name: 'General English', max: 300 },
    PT: { name: 'Personality Test', max: 300 },
  };

  /* ---------- Official 2026–27 Built-in Exam Profiles ---------- */
  const STATE_PRESETS = {
    MPSC: { label: 'MPSC Rajyaseva & SFS (Maharashtra)', date: '2027-06-13', neg: 0.25, spq: 54, note: 'Tentative MPSC window — verify on mpsc.gov.in.' },
    MPPSC_C1: { label: 'MPPSC Joint Prelims (Cycle 1, Official)', date: '2027-02-07', neg: 0, spq: 60, note: 'MPPSC 24 Dec 2026 notice: SSE (361) + SFSE (36) Prelims 7 Feb 2027 (apply 26 Dec–8 Jan). Verify on mppsc.mp.gov.in.' },
    MPPSC_C2: { label: 'MPPSC State Service (Cycle 2, Official)', date: '2027-05-02', neg: 0, spq: 60, note: 'Official MPPSC calendar: Cycle 2 Prelims 2 May 2027.' },
    UPPSC: { label: 'UPPSC PCS / ACF-RFO (Window)', date: '2027-10-12', neg: 0.3333, spq: 48, note: 'Indicative autumn cycle — verify on uppsc.up.nic.in.' },
  };

  const BUILTIN_EXAMS = [
    {
      id: 'RBI_GRADE_A_2026', name: 'RBI Grade A 2026 (DR-General CSG — 40 Posts)', short: 'RBI Gr A 2026', stage: 'Paper I CBT + II Typed',
      date: '2027-01-18', applyBy: '2026-12-24', notifOut: true, notifRef: 'RBISB/DA/03/2026-27 (4 Dec 2026)',
      neg: 1 / 3, spq: 48, totalMax: 200, goal: 138, calTag: 'Apply by 24 Dec (6 PM) · CBT 18 Jan',
      papers: ['CS', 'RD', 'GK', 'EN'],
      groups: [
        { k: 'QR', name: 'Reasoning + Quant & DI (100Q/90m)', papers: ['CS'], max: 100, target: 68 },
        { k: 'GA', name: 'General Awareness & RBI Economy (50Q/30m)', papers: ['RD', 'GK'], max: 50, target: 36, meritBoost: 1.25 },
        { k: 'END', name: 'Obj. English (20M) + Typed P-II Essays/Precis (30M)', papers: ['EN'], max: 50, target: 34 },
      ],
    },
    {
      id: 'NABARD_2026', name: 'NABARD Grade A 2026 (RDBS — 158 Posts)', short: 'NABARD Gr A 2026', stage: 'Phase I & II',
      date: '2027-02-01', phase2Date: '2027-03-14', applyBy: '2027-01-11', notifOut: true, notifRef: 'Detailed Notif 22 Dec 2026 · 150 RDBS + 8 Spl (Reg 23 Dec – 11 Jan)',
      neg: 0.25, spq: 36, totalMax: 200, goal: 142, calTag: '158 posts · Apply 23 Dec–11 Jan · P1 1 Feb · P2 14 Mar',
      papers: ['A1', 'A2', 'RD', 'GK', 'GS', 'EN', 'CS'],
      groups: [
        { k: 'ARD', name: 'ARD Merit Section (P1 40M + P2 Core)', papers: ['A1', 'A2', 'RD'], max: 80, target: 58, meritBoost: 1.6 },
        { k: 'ESI_GA', name: 'ESI + GA Merit Section (P1 60M + P2)', papers: ['RD', 'GK', 'GS'], max: 60, target: 44, meritBoost: 1.6 },
        { k: 'QUAL', name: 'Qualifying: English, Quant, Reason, Comp & DM', papers: ['EN', 'CS'], max: 60, target: 40 },
      ],
    },
    {
      id: 'SEBI_GRADE_A_2026', name: 'SEBI Grade A 2026-27 (General — 125/184 Posts)', short: 'SEBI Gr A 2026', stage: 'Phase I & II',
      date: '2027-03-21', applyBy: '', notifDate: '2027-01-29', notifOut: false,
      neg: 0.25, spq: 36, totalMax: 200, goal: 130, calTag: 'Short notif 23 Dec · 184 posts · Detailed PDF 29 Jan',
      papers: ['RD', 'GK', 'GS', 'EN', 'CS'],
      groups: [
        { k: 'P1', name: 'Phase I Paper 1 (GA, EN, Quant, Reason)', papers: ['GK', 'EN', 'CS'], max: 100, target: 62 },
        { k: 'P2', name: 'Phase I/II Eco, Finance & Mgmt Core', papers: ['RD', 'GS'], max: 100, target: 68 },
      ],
    },
    {
      id: 'ASRB_ICAR_2027', name: 'ICAR / ASRB ARS Mains & NET', short: 'ICAR / ASRB', stage: 'Mains / CBT',
      date: '2027-03-14', applyBy: '', notifOut: false,
      neg: 0.3333, spq: 48, totalMax: 300, goal: 210, calTag: 'ARS Mains Mar 2027 · NET Nov 2027',
      papers: ['B1', 'B2', 'A1', 'A2'],
      groups: [
        { k: 'AG', name: 'Agriculture Sciences (I + II)', papers: ['A1', 'A2'], max: 180, target: 130 },
        { k: 'BT', name: 'Botany & Plant Sciences', papers: ['B1', 'B2'], max: 120, target: 80 },
      ],
    },
    {
      id: 'RBI_GRADE_B_2027', name: 'RBI Grade B (DR — General)', short: 'RBI Gr B', stage: 'Phase I & II',
      date: '2027-04-18', phase2Date: '2027-05-30', applyBy: '2027-02-28', notifOut: false,
      neg: 0.25, spq: 36, totalMax: 400, goal: 265, calTag: 'Official RBI calendar · notif Feb 2027',
      papers: ['RD', 'GK', 'GS', 'EN', 'CS'],
      groups: [
        { k: 'EFM', name: 'ESI & Finance / Mgmt', papers: ['RD', 'GK', 'GS'], max: 200, target: 135 },
        { k: 'EN', name: 'Descriptive English', papers: ['EN'], max: 100, target: 68 },
        { k: 'P1', name: 'Phase I Quant & Reasoning', papers: ['CS'], max: 100, target: 62 },
      ],
    },
    {
      id: 'PRELIMS_2027', name: 'UPSC CSE + IFoS Common Prelims', short: 'UPSC Prelims', stage: 'Common Prelims',
      date: '2027-05-23', applyBy: '2027-02-02', notifDate: '2027-01-13', notifOut: false,
      neg: 0.3333, spq: 72, totalMax: 400, goal: 220, calTag: 'Official UPSC 2027 · notif 13 Jan',
      papers: ['GK', 'GS', 'H1', 'H2', 'A1', 'B2', 'RD', 'CS'],
      groups: [
        { k: 'GSP', name: 'GS-I Polity, Env & Geo', papers: ['GK', 'GS'], max: 100, target: 62 },
        { k: 'GSH', name: 'GS-I History (Anc/Med/Mod)', papers: ['H1', 'H2'], max: 50, target: 30 },
        { k: 'GSS', name: 'GS-I Agri, Eco & Sci', papers: ['A1', 'B2', 'RD'], max: 50, target: 28 },
        { k: 'CSAT', name: 'CSAT Paper II (qual. 67)', papers: ['CS'], max: 200, target: 100 },
      ],
    },
    {
      id: 'STATE_PCS_SFS_2027', name: 'State PCS & Forest Service', short: 'State PCS/SFS', stage: 'Prelims & Mains',
      date: '2027-06-13', applyBy: '', notifOut: false,
      neg: 0.25, spq: 54, totalMax: 400, goal: 260, calTag: 'MPSC preset (switchable)',
      papers: ['GK', 'GS', 'H1', 'H2', 'B1', 'B2', 'A1', 'A2', 'CS'],
      groups: [
        { k: 'GS', name: 'State & General Studies', papers: ['GK', 'GS', 'CS'], max: 200, target: 130 },
        { k: 'HS', name: 'History Optional Core', papers: ['H1', 'H2'], max: 80, target: 52 },
        { k: 'SC', name: 'Forestry Bio & Agri Core', papers: ['B1', 'B2', 'A1', 'A2'], max: 120, target: 78 },
      ],
    },
    {
      id: 'CSE_MAINS_2027', name: 'UPSC CSE Mains (History Opt.)', short: 'CSE Mains', stage: 'Mains + PT',
      date: '2027-08-20', applyBy: '', notifOut: false,
      neg: 0.3333, spq: 72, totalMax: 2025, goal: 1050, calTag: 'Official UPSC 2027 · 5 days from 20 Aug',
      papers: ['EN', 'GS', 'GK', 'RD', 'A1', 'H1', 'H2', 'PT'],
      groups: [
        { k: 'ES', name: 'Essay', papers: ['EN', 'GS'], max: 250, target: 140 },
        { k: 'GSM', name: 'GS Papers I–IV', papers: ['GS', 'GK', 'RD', 'A1'], max: 1000, target: 455 },
        { k: 'H1', name: 'History Optional Paper I', papers: ['H1'], max: 250, target: 140 },
        { k: 'H2', name: 'History Optional Paper II', papers: ['H2'], max: 250, target: 140 },
        { k: 'PT', name: 'Personality Test', papers: ['PT'], max: 275, target: 175 },
      ],
    },
    {
      id: 'IFOS_MAINS_2027', name: 'UPSC IFoS Mains (Botany + Agri)', short: 'IFoS Mains', stage: 'Mains + PT',
      date: '2027-11-21', applyBy: '', notifOut: false,
      neg: 0.3333, spq: 60, totalMax: 1700, goal: 1250, calTag: 'Official UPSC 2027 · from 21 Nov',
      papers: ['B1', 'B2', 'A1', 'A2', 'GK', 'EN', 'PT'],
      groups: [
        { k: 'BOT', name: 'Botany (III + IV)', papers: ['B1', 'B2'], max: 400, target: 300 },
        { k: 'AGR', name: 'Agriculture (V + VI)', papers: ['A1', 'A2'], max: 400, target: 300 },
        { k: 'GK', name: 'General Knowledge', papers: ['GK'], max: 300, target: 250 },
        { k: 'EN', name: 'General English', papers: ['EN'], max: 300, target: 250 },
        { k: 'PT', name: 'Personality Test', papers: ['PT'], max: 300, target: 250 },
      ],
    },
  ];
  const EXAM_ALIAS = { NABARD_2027: 'NABARD_2026' };
  const EXAM_BY_ID = Object.fromEntries(BUILTIN_EXAMS.map((e) => [e.id, e]));

  const DEFAULTS = {
    exam: '2027-11-21',
    daily: 50,
    goal: 1250,
    neg: false,
    spq: 60,
    theme: '',
    activeExam: 'ALL',
    statePreset: 'MPSC',
    targets: { BOT: 300, AGR: 300, GK: 250, EN: 250, PT: 250 },
    exams: {},
    customExams: [],
  };
  const IV = [0, 1, 3, 7, 14, 25, 40];
  const MASTERY = [0, 0.15, 0.45, 0.65, 0.8, 0.92, 1];
  const FIXED = /^(\d( only|,? and \d)|\d, \d|both (\d|a and r)|neither \d|a is (true|false)|[a-d]\s*[-–]\s*\d|(all|none) of the above)/i;
  const TRAP_RE = /(consider the following|which of the statements|assertion \(a\)|match the |how many of the|not correct|incorrect|except\b|is not part|distinguish|chronological order|statement\s*i\b|\bs1\b|\bs2\b)/i;
  const RUBRIC_DIMS = [
    'Direct demand answered in intro',
    'Structured headings / sub-points',
    'Primary data, Articles, schemes or historians cited',
    'Labelled diagram / map / flowchart included',
    'Balanced counter-view / historiography / way forward',
    'Word-limit & neat time-boxed conclusion',
  ];

  /* ---------- helpers ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = (s) => esc(s).replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>').replace(/\*([^*\n]+)\*/g, '<i>$1</i>').replace(/`([^`\n]+)`/g, '<code>$1</code>').replace(/\n/g, '<br>');
  const pct = (x) => Math.round(x * 100) + '%';
  const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / DAY);
  const dayOf = (iso) => { const [y, m, d] = iso.split('-').map(Number); return Date.UTC(y, m - 1, d) / DAY; };
  const dateOf = (n) => new Date(n * DAY).toISOString().slice(0, 10);
  const isObj = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
  const toNum = (v) => (typeof v === 'number' || (typeof v === 'string' && v.trim() !== '')) ? Number(v) : NaN;
  const clampInt = (v, min, max, def) => { const n = toNum(v); return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.floor(n))) : def; };
  const clampNum = (v, min, max, def) => { const n = toNum(v); return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : def; };
  const isValidDate = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && dateOf(dayOf(s)) === s;
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const hash = (s) => { let x = 2166136261; for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } return (x >>> 0).toString(36); };
  const L = 'ABCDEFGH';
  const safeNegLabel = (neg) => !neg ? 'No negative' : Math.abs(neg - 1 / 3) < 0.02 ? '−⅓' : Math.abs(neg - 0.25) < 0.02 ? '−¼' : Math.abs(neg - 0.5) < 0.02 ? '−½' : `−${neg.toFixed(2)}`;

  /* ---------- PYQ registry ---------- */
  const PYQ = {}, PYQ_LIST = [], PT = window.IFOS_PYQ_TOPICS || [];
  (window.IFOS_PYQ || []).forEach(([id, m, text, kind, ti]) => {
    const [exam, year, paper, qno] = id.split('-');
    const x = { id, exam, year: +year, paper, qno: qno.replace(/^Q(\d)([a-e])$/, 'Q$1($2)').replace(/^m0*(\d+)$/, '#$1'), m, text, kind, mt: ti == null ? '' : PT[ti] || '', ids: [] };
    PYQ[id] = x; PYQ_LIST.push(x);
  });
  const PYQ_TARGET = 10;
  const pyqLabel = (x) => `${x.exam} ${x.year} · ${PAPERS[x.paper] ? PAPERS[x.paper].name : x.paper} · ${x.qno}${x.m ? ` · ${x.m} m` : ''}`;

  /* ---------- Syllabus, Curated Cloze & Recent-Exam Pattern Bundles ---------- */
  const SYLLABUS = Array.isArray(window.IFOS_SYLLABUS) ? window.IFOS_SYLLABUS : [];
  const CROSS_LINKS = Array.isArray(window.IFOS_CROSS_LINKS) ? window.IFOS_CROSS_LINKS : [];
  const CURATED_CLOZE = Array.isArray(window.IFOS_CLOZE) ? window.IFOS_CLOZE : [];
  const PATTERNS = Array.isArray(window.IFOS_PATTERNS) && window.IFOS_PATTERNS.length ? window.IFOS_PATTERNS : [
    { key: 'ar_rel', label: 'Assertion–Reason & S1/S2 Logic', short: 'A&R / S1-S2', tip: 'Test both statements independently first, then verify the logical bridge.' },
    { key: 'match_chrono', label: 'Match-List & Chronology Anchors', short: 'Match / Chrono', tip: 'Lock 1–2 anchor pairs/dates and eliminate 2–3 choices.' },
    { key: 'neg_dir', label: 'Negative Directives (NOT / EXCEPT)', short: 'NOT / Except', tip: 'Circle NOT/INCORRECT before reading option A.' },
    { key: 'stmt_code', label: 'Multi-Statement & "How Many"', short: 'Stmt Codes', tip: 'Inspect extreme modifiers atomically.' },
    { key: 'pair_lex', label: 'Lexical & Concept Contrast Pairs', short: 'Contrast Pairs', tip: 'Distinguish near-synonym fiscal, legal, and admin terms.' },
    { key: 'ratio_clause', label: 'Ratios, Fractions & Statutory Clauses', short: 'Ratio Traps', tip: 'Double-check denominators and statutory fractions.' },
    { key: 'case_dm', label: 'Scenarios, OB Models & Quant/DI', short: 'Cases / DM', tip: 'Apply OB/reasoning rules strictly without intuition jumps.' },
    { key: 'core_fact', label: 'Direct High-Yield Anchor Recall', short: 'Core Recall', tip: 'Graduate exact HQs, tags, and articles to Cloze.' },
  ];
  const PATTERN_BY = Object.fromEntries(PATTERNS.map((p) => [p.key, p]));
  const RECENT_EXAMS = Array.isArray(window.IFOS_RECENT_EXAMS) ? window.IFOS_RECENT_EXAMS : [];

  /* ---------- question bank ---------- */
  const Q = [], BY = {}, TOPICS = [], TOPIC_BY = {};
  function detectPattern(qObj) {
    const s = String(qObj.q || '');
    const t = String((qObj.topic && qObj.topic.t) || '');
    const full = s + ' ' + t;
    if (/(assertion\s*\(?a\)?|reason\s*\(?r\)?|statement[\s-]*i\b.*statement[\s-]*ii\b|\bs1\b.*\bs2\b|both a and r|contradicts.*qualifies|relationship between.*sentence)/i.test(s)) return 'ar_rel';
    if (/(match the|match list|list[\s-]*i\b.*list[\s-]*ii\b|chronological order|arrange.*in.*order|sequence of|earliest to latest|oldest to youngest|highest[\s-]*to[\s-]*lowest)/i.test(s)) return 'match_chrono';
    if (/(\bnot correct\b|\bincorrect\b|\bnot true\b|\bexcept\b|\bis not\b|\bare not\b|\bnot a\b|\bnot part\b|\bnot matched\b|\bincorrectly paired\b|\bwhich.*not\b)/i.test(s)) return 'neg_dir';
    if (qObj.fixed || /(consider the following|which of the statements|how many of the|how many pairs|select the correct answer using the code|only one|only two)/i.test(s)) return 'stmt_code';
    if (/(distinguish|contrast|\bvs\.?\b|versus|difference between|synonym|antonym|lexical|lien|collateral|docketing|exemption.*deduction|honorarium|sabbatical|furlough|job description.*specification)/i.test(full)) return 'pair_lex';
    if (/(\barticle\s+\d+|amendment|ratio|fraction|\b\d+\s*\/\s*\d+\b|\b\d+(\.\d+)?\s*%|threshold|ceiling|per\s+1,?000|per\s+1,?00,?000|denominator|percentage|workers\b|basis points|bps\b|years?\b.*valid|crr|slr|lcr|nsfr|ccb|anbc)/i.test(full)) return 'ratio_clause';
    if (qObj.p === 'CS' || /(bounded rationality|economic man|satisficing|decision[\s-]*making|programmed decision|creative decision|scenario|case study|you are|suppose|if a|syllogism|only a few|seating|data interpretation|percentage change|hedging|bias\b|cognitive)/i.test(full)) return 'case_dm';
    return 'core_fact';
  }
  function isL2Trap(qObj) {
    if (qObj.fixed) return true;
    if (qObj.pyqs && qObj.pyqs.length >= 3) return true;
    if (TRAP_RE.test(qObj.q)) return true;
    return false;
  }
  function addQuestionToBank(b, r, isCustom) {
    if (!PAPERS[b.p]) return null;
    const key = b.p + ':' + b.t;
    let topic = TOPIC_BY[key];
    if (!topic) { topic = TOPIC_BY[key] = { key, p: b.p, t: b.t, w: b.w || 2, ids: [] }; TOPICS.push(topic); }
    const pyqs = [].concat(b.pyq || []).map((k) => PYQ[k]).filter(Boolean).sort((x, y) => y.year - x.year);
    const id = b.p + '-' + hash(r[0] + '|' + r[1].join('|'));
    if (BY[id]) return null;
    const q = {
      id, p: b.p, topic, w: b.w || 2, q: r[0], o: r[1], a: r[2], e: r[3] || '',
      fixed: r[1].some((o) => FIXED.test(o)),
      pyq: pyqs[0] || null, pyqs, custom: !!isCustom,
    };
    q.pat = detectPattern(q);
    q.lvl = isL2Trap(q) ? 2 : 1;
    Q.push(q); BY[id] = q; topic.ids.push(id);
    pyqs.forEach((x) => x.ids.push(id));
    return q;
  }
  (window.IFOS_BANK || []).forEach((b) => {
    b.q.forEach((r) => addQuestionToBank(b, r, false));
  });

  /* ---------- state hydration & migration ---------- */
  let volatile = false;
  function hydrate(raw) {
    const s = isObj(raw) ? raw : {};
    const rs = isObj(s.set) ? s.set : {};
    const rt = isObj(rs.targets) ? rs.targets : {};
    const targets = {};
    Object.keys(GROUPS).forEach((g) => { targets[g] = clampInt(rt[g], 0, GROUPS[g].max, DEFAULTS.targets[g]); });
    // Auto-migrate stale past 2026-11-22 IFoS default date to official 2027-11-21
    const rawExam = isValidDate(rs.exam) ? rs.exam : DEFAULTS.exam;
    const examDate = rawExam === '2026-11-22' ? '2027-11-21' : rawExam;

    const exams = {};
    if (isObj(rs.exams)) {
      Object.keys(rs.exams).forEach((rawEid) => {
        const eid = EXAM_ALIAS[rawEid] || rawEid;
        if (!EXAM_BY_ID[eid] || !isObj(rs.exams[rawEid])) return;
        const ov = rs.exams[rawEid];
        const clean = exams[eid] ? Object.assign({}, exams[eid]) : {};
        if (typeof ov.enabled === 'boolean') clean.enabled = ov.enabled;
        if (typeof ov.notifOut === 'boolean') clean.notifOut = ov.notifOut;
        if (isValidDate(ov.date)) clean.date = ov.date === '2026-11-22' && eid === 'IFOS_MAINS_2027' ? '2027-11-21' : ov.date;
        if (Number.isFinite(toNum(ov.goal))) clean.goal = clampInt(ov.goal, 0, EXAM_BY_ID[eid].totalMax, EXAM_BY_ID[eid].goal);
        if (Number.isFinite(toNum(ov.neg))) clean.neg = clampNum(ov.neg, 0, 1, EXAM_BY_ID[eid].neg);
        if (Number.isFinite(toNum(ov.spq))) clean.spq = clampInt(ov.spq, 15, 300, EXAM_BY_ID[eid].spq);
        if (isObj(ov.targets)) {
          clean.targets = {};
          EXAM_BY_ID[eid].groups.forEach((gr) => {
            if (ov.targets[gr.k] != null) clean.targets[gr.k] = clampInt(ov.targets[gr.k], 0, gr.max, gr.target);
          });
        }
        exams[eid] = clean;
      });
    }
    const customExams = [];
    if (Array.isArray(rs.customExams)) {
      rs.customExams.slice(0, 30).forEach((ce) => {
        if (!isObj(ce) || typeof ce.id !== 'string' || typeof ce.name !== 'string' || !ce.name.trim()) return;
        if (!isValidDate(ce.date)) return;
        const papers = Array.isArray(ce.papers) ? ce.papers.filter((p) => PAPERS[p]) : [];
        if (!papers.length) return;
        const totalMax = clampInt(ce.totalMax, 50, 3000, 200);
        customExams.push({
          id: ce.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 32),
          name: ce.name.trim().slice(0, 60),
          short: ce.name.trim().slice(0, 18),
          stage: typeof ce.stage === 'string' && ce.stage.trim() ? ce.stage.trim().slice(0, 24) : 'Custom Exam',
          date: ce.date,
          applyBy: isValidDate(ce.applyBy) ? ce.applyBy : '',
          notifOut: !!ce.notifOut,
          neg: clampNum(ce.neg, 0, 1, 0.25),
          spq: clampInt(ce.spq, 15, 300, 60),
          totalMax,
          goal: clampInt(ce.goal, 0, totalMax, Math.round(totalMax * 0.65)),
          enabled: ce.enabled !== false,
          calTag: ce.notifOut ? 'NOTIF OUT · Custom exam' : 'Custom exam',
          papers,
          custom: true,
          groups: [{ k: 'MAIN', name: 'Combined Syllabus', papers, max: totalMax, target: clampInt(ce.goal, 0, totalMax, Math.round(totalMax * 0.65)) }],
        });
      });
    }

    const rawActive = typeof rs.activeExam === 'string' ? rs.activeExam : DEFAULTS.activeExam;
    const set = {
      exam: examDate,
      daily: clampInt(rs.daily, 5, 500, DEFAULTS.daily),
      goal: clampInt(rs.goal, 0, 1700, DEFAULTS.goal),
      neg: typeof rs.neg === 'boolean' ? rs.neg : DEFAULTS.neg,
      spq: clampInt(rs.spq, 15, 300, DEFAULTS.spq),
      theme: rs.theme === 'light' || rs.theme === 'dark' ? rs.theme : DEFAULTS.theme,
      activeExam: EXAM_ALIAS[rawActive] || rawActive,
      statePreset: STATE_PRESETS[rs.statePreset] ? rs.statePreset : DEFAULTS.statePreset,
      targets,
      exams,
      customExams,
    };

    const q = {};
    if (isObj(s.q)) {
      Object.keys(s.q).forEach((k) => {
        if (k === '__proto__' || k === 'constructor' || k === 'prototype') return;
        const r = s.q[k];
        if (!Array.isArray(r) || r.length < 5) return;
        q[k] = [clampInt(r[0], 0, 6, 0), clampInt(r[1], 0, 100000, 0), clampInt(r[2], 0, 1e7, 0), clampInt(r[3], 0, 1e7, 0), clampInt(r[4], 0, 100000, 0), r[5] ? 1 : 0];
      });
    }
    const days = {};
    if (isObj(s.days)) {
      Object.keys(s.days).forEach((k) => {
        if (!/^\d+$/.test(k)) return;
        const d = s.days[k];
        if (!Array.isArray(d) || d.length < 2) return;
        days[k] = [clampInt(d[0], 0, 1e6, 0), clampInt(d[1], 0, 1e6, 0)];
      });
    }
    const mocks = [];
    if (Array.isArray(s.mocks)) {
      s.mocks.slice(-50).forEach((m) => {
        if (!isObj(m)) return;
        const d = clampInt(m.d, 0, 100000, NaN);
        const n = clampInt(m.n, 1, 10000, NaN);
        const sc = toNum(m.sc);
        const pOk = typeof m.p === 'string' && m.p.length > 0 && m.p.length <= 40;
        if (!Number.isFinite(d) || !Number.isFinite(n) || !Number.isFinite(sc) || !pOk) return;
        const c = clampInt(m.c, 0, n, 0);
        const w = clampInt(m.w, 0, n, 0);
        const u = clampInt(m.u, 0, n, Math.max(0, n - c - w));
        const secs = clampInt(m.secs, 0, 86400, 0);
        mocks.push({ d, p: m.p, n, c, w, u, sc: Math.max(-n, Math.min(n, sc)), secs, neg: typeof m.neg === 'number' ? m.neg : undefined });
      });
    }
    const rp = isObj(s.pr) ? s.pr : {};
    const total = clampInt(rp.total, 0, 1e7, 0);
    const cur = clampInt(rp.cur, 0, 1e7, 0);
    const pr = {
      att: Array.isArray(rp.att) ? rp.att.filter((id) => typeof id === 'string') : [],
      right: Math.min(clampInt(rp.right, 0, 1e7, 0), total),
      total,
      cur,
      best: Math.max(clampInt(rp.best, 0, 1e7, 0), cur),
    };
    const cloze = {};
    if (isObj(s.cloze)) {
      Object.keys(s.cloze).forEach((k) => {
        if (k === '__proto__' || k === 'constructor' || k === 'prototype') return;
        const r = s.cloze[k];
        if (!Array.isArray(r) || r.length < 5) return;
        cloze[k] = [clampInt(r[0], 0, 6, 0), clampInt(r[1], 0, 100000, 0), clampInt(r[2], 0, 1e7, 0), clampInt(r[3], 0, 1e7, 0), clampInt(r[4], 0, 100000, 0)];
      });
    }
    const mains = [];
    if (Array.isArray(s.mains)) {
      s.mains.slice(-100).forEach((a) => {
        if (!isObj(a) || typeof a.prompt !== 'string') return;
        mains.push({
          id: typeof a.id === 'string' ? a.id : hash(a.prompt + (a.d || 0)),
          d: clampInt(a.d, 0, 100000, today()),
          p: PAPERS[a.p] ? a.p : 'GS',
          topic: typeof a.topic === 'string' ? a.topic.slice(0, 120) : '',
          prompt: a.prompt.slice(0, 800),
          words: clampInt(a.words, 0, 10000, 0),
          secs: clampInt(a.secs, 0, 7200, 0),
          kwHit: clampInt(a.kwHit, 0, 50, 0),
          kwTotal: clampInt(a.kwTotal, 0, 50, 0),
          score: clampInt(a.score, 0, 6, 0),
          text: typeof a.text === 'string' ? a.text.slice(0, 8000) : '',
        });
      });
    }
    const customQ = [];
    if (Array.isArray(s.customQ)) {
      s.customQ.slice(0, 300).forEach((cq) => {
        if (!isObj(cq) || !PAPERS[cq.p] || typeof cq.q !== 'string' || cq.q.trim().length < 5) return;
        if (cq.kind === 'cloze' && typeof cq.answer === 'string' && cq.answer.trim()) {
          customQ.push({
            id: typeof cq.id === 'string' ? cq.id : 'custc_' + hash(cq.q + cq.answer),
            kind: 'cloze', p: cq.p, topic: (cq.topic || 'Custom Deck').slice(0, 80),
            q: cq.q.trim().slice(0, 600), answer: cq.answer.trim().slice(0, 120),
            hint: (cq.hint || '').slice(0, 120), e: (cq.e || '').slice(0, 600),
          });
        } else if (Array.isArray(cq.o) && cq.o.length >= 2 && cq.o.length <= 6 && Number.isInteger(cq.a) && cq.a >= 0 && cq.a < cq.o.length) {
          customQ.push({
            id: typeof cq.id === 'string' ? cq.id : 'custq_' + hash(cq.q + cq.o.join('|')),
            kind: 'mcq', p: cq.p, topic: (cq.topic || 'Custom Deck').slice(0, 80),
            q: cq.q.trim().slice(0, 600), o: cq.o.map((x) => String(x).trim()).slice(0, 6), a: cq.a,
            e: (cq.e || '').slice(0, 600),
          });
        }
      });
    }
    const trendLogs = [];
    if (Array.isArray(s.trendLogs)) {
      s.trendLogs.slice(-60).forEach((tl) => {
        if (!isObj(tl) || typeof tl.exam !== 'string' || !tl.exam.trim() || typeof tl.observation !== 'string' || !tl.observation.trim()) return;
        trendLogs.push({
          id: typeof tl.id === 'string' ? tl.id.slice(0, 48) : 'tl_' + hash(tl.exam + tl.observation),
          exam: tl.exam.trim().slice(0, 80),
          date: isValidDate(tl.date) ? tl.date : dateOf(today()),
          pat: PATTERN_BY[tl.pat] ? tl.pat : 'stmt_code',
          papers: Array.isArray(tl.papers) ? tl.papers.filter((p) => PAPERS[p]).slice(0, 4) : [],
          observation: tl.observation.trim().slice(0, 600),
          action: typeof tl.action === 'string' ? tl.action.trim().slice(0, 300) : '',
        });
      });
    }
    return { v: 1, set, q, days, mocks, pr, cloze, mains, customQ, trendLogs };
  }
  function load() { try { return hydrate(JSON.parse(localStorage.getItem(KEY))); } catch (e) { volatile = true; return hydrate(null); } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { volatile = true; } }
  let S = load();

  /* ---------- Register custom MCQs & build unified Cloze pool ---------- */
  const CLOZE_LIST = [];
  const CLOZE_BY = {};
  function registerClozeItem(item) {
    if (!item || !item.id || CLOZE_BY[item.id] || !PAPERS[item.p]) return;
    CLOZE_BY[item.id] = item;
    CLOZE_LIST.push(item);
  }
  CURATED_CLOZE.forEach((c) => registerClozeItem({
    id: 'clz:' + c.id, p: c.p, topic: c.topic || 'Core Recall', text: c.text,
    answer: c.answer, aliases: c.aliases || [], hint: c.hint || '', e: c.explanation || '', srcId: null, curated: true,
  }));
  function registerCustomItems() {
    (S.customQ || []).forEach((cq) => {
      if (cq.kind === 'cloze') {
        const display = cq.q.includes('{{c1::') ? cq.q.replace(/\{\{c1::([^}]+)\}\}/g, '______') : cq.q;
        registerClozeItem({
          id: 'clz:' + cq.id, p: cq.p, topic: cq.topic, text: display,
          answer: cq.answer, aliases: [], hint: cq.hint || '', e: cq.e || '', srcId: null, custom: true,
        });
      } else {
        addQuestionToBank({ p: cq.p, t: cq.topic, w: 3 }, [cq.q, cq.o, cq.a, cq.e || 'Custom card'], true);
      }
    });
  }
  registerCustomItems();

  // Dynamic PYQ-to-Cloze synthesis: eligible short-answer MCQs become typed active-recall cards
  function makeClozeFromMcq(q) {
    if (!q || q.fixed || q.o.length < 2) return null;
    const ans = String(q.o[q.a] || '').trim();
    if (ans.length < 2 || ans.length > 48 || /[;:\n]/.test(ans)) return null;
    if (/^(all|both|neither|none|it |they |the |a |an ).{24,}/i.test(ans)) return null;
    const id = 'clzq:' + q.id;
    if (CLOZE_BY[id]) return CLOZE_BY[id];
    const cleanAns = ans.replace(/\s*\([^)]{10,}\)\s*$/g, '').trim();
    const stem = q.q.replace(/\?$/, '').trim();
    const item = {
      id, p: q.p, topic: q.topic.t,
      text: `${stem}: ______`,
      answer: cleanAns || ans,
      aliases: cleanAns && cleanAns !== ans ? [ans] : [],
      hint: q.pyq ? `PYQ ${q.pyq.exam} ${q.pyq.year}` : '',
      e: q.e, srcId: q.id, curated: false,
    };
    CLOZE_BY[id] = item;
    CLOZE_LIST.push(item);
    return item;
  }

  /* ---------- Exam Resolver & Notification-Out Priority Engine ---------- */
  function isNotifOut(ex) {
    if (!ex) return false;
    if (!ex.custom && S.set.exams && S.set.exams[ex.id] && typeof S.set.exams[ex.id].notifOut === 'boolean') {
      return S.set.exams[ex.id].notifOut;
    }
    if (ex.notifOut) return true;
    if (ex.notifDate && today() >= dayOf(ex.notifDate)) return true;
    return false;
  }
  function examView(base) {
    if (base.custom) return Object.assign({}, base, { notifOut: !!base.notifOut });
    const ov = (S.set.exams && S.set.exams[base.id]) || {};
    const groups = base.groups.map((gr) => {
      let target = gr.target;
      if (base.id === 'IFOS_MAINS_2027' && S.set.targets[gr.k] != null) target = S.set.targets[gr.k];
      if (ov.targets && ov.targets[gr.k] != null) target = ov.targets[gr.k];
      return Object.assign({}, gr, { target });
    });
    const date = ov.date || (base.id === 'IFOS_MAINS_2027' ? S.set.exam : base.date);
    const goal = ov.goal != null ? ov.goal : (base.id === 'IFOS_MAINS_2027' ? S.set.goal : base.goal);
    const neg = ov.neg != null ? ov.neg : base.neg;
    const spq = ov.spq != null ? ov.spq : (base.id === 'IFOS_MAINS_2027' ? S.set.spq : base.spq);
    const notifOut = typeof ov.notifOut === 'boolean' ? ov.notifOut : !!(base.notifOut || (base.notifDate && today() >= dayOf(base.notifDate)));
    return Object.assign({}, base, {
      enabled: ov.enabled !== false,
      notifOut,
      date,
      goal,
      neg,
      spq,
      groups,
    });
  }
  function allExams() {
    return BUILTIN_EXAMS.map(examView).concat(S.set.customExams || []).sort((a, b) => dayOf(a.date) - dayOf(b.date));
  }
  function enabledExams() { return allExams().filter((e) => e.enabled); }
  function examById(id) {
    const resolved = EXAM_ALIAS[id] || id;
    return allExams().find((e) => e.id === resolved) || null;
  }
  function notifiedUpcomingExams() {
    return enabledExams()
      .filter((e) => isNotifOut(e) && daysTo(e.date) >= -3)
      .sort((a, b) => dayOf(a.date) - dayOf(b.date));
  }
  function examPriorityWeight(ex) {
    if (!ex) return 0;
    const dl = daysTo(ex.date);
    if (dl < -14) return 0;
    const safeDl = Math.max(7, dl);
    if (isNotifOut(ex)) {
      if (dl <= 45) return 8.0 * (45 / safeDl);
      if (dl <= 120) return 4.0 * (90 / Math.max(45, dl));
      return Math.max(1.2, 2.0 * (120 / Math.max(90, dl)));
    }
    if (dl < 160) return 1.1 * (120 / Math.max(30, dl));
    return 0.22;
  }
  function activeExamObj() {
    if (S.set.activeExam && S.set.activeExam !== 'ALL') {
      const ex = examById(S.set.activeExam);
      if (ex) return ex;
    }
    const notif = notifiedUpcomingExams();
    if (notif.length) return notif[0];
    const up = enabledExams().filter((e) => daysTo(e.date) >= 0);
    if (up.length) return up[0];
    return examById('IFOS_MAINS_2027');
  }
  const daysTo = (iso) => dayOf(iso) - today();
  const daysLeft = () => {
    if (S.set.activeExam === 'ALL') {
      const ex = activeExamObj();
      return ex ? daysTo(ex.date) : 0;
    }
    return daysTo(activeExamObj().date);
  };

  /* ---------- Record & Spaced-Repetition Grading ---------- */
  function grade(id, ok, capBox) {
    const t = today();
    const r = S.q[id] || (S.q[id] = [0, 0, 0, 0, 0, 0]);
    const sameDay = r[2] > 0 && r[4] === t;
    if (!ok) r[0] = 1;
    else if (!sameDay) {
      const next = r[0] === 0 ? 2 : Math.min(6, r[0] + 1);
      r[0] = capBox ? Math.min(next, capBox) : Math.max(r[0], next);
    }
    r[1] = t + IV[r[0]];
    r[2]++; if (ok) r[3]++; r[4] = t;
    const d = S.days[t] || (S.days[t] = [0, 0]); d[0]++; if (ok) d[1]++;
    save();
  }
  function gradeCloze(cid, ok, assisted) {
    const t = today();
    const item = CLOZE_BY[cid];
    const r = S.cloze[cid] || (S.cloze[cid] = [0, 0, 0, 0, 0]);
    const sameDay = r[2] > 0 && r[4] === t;
    if (!ok) r[0] = 1;
    else if (!sameDay) {
      const cap = assisted ? 2 : 6;
      const next = r[0] === 0 ? (assisted ? 2 : 3) : Math.min(6, r[0] + 1);
      r[0] = Math.min(cap, Math.max(r[0], next));
    }
    r[1] = t + IV[r[0]];
    r[2]++; if (ok) r[3]++; r[4] = t;
    if (item && item.srcId && BY[item.srcId]) {
      grade(item.srcId, ok, assisted ? 2 : 0);
    } else {
      const d = S.days[t] || (S.days[t] = [0, 0]); d[0]++; if (ok) d[1]++;
      save();
    }
  }
  function recordAnswer(id, ok) {
    const pr = S.pr;
    if (!pr.att.includes(id)) pr.att.push(id);
    pr.total++;
    if (ok) { pr.right++; pr.cur++; pr.best = Math.max(pr.best, pr.cur); } else pr.cur = 0;
  }
  function toggleFlag(id) {
    const r = S.q[id] || (S.q[id] = [0, 0, 0, 0, 0, 0]);
    r[5] = r[5] ? 0 : 1; save(); return r[5];
  }
  const rec = (id) => S.q[id];
  const isSeen = (id) => !!(S.q[id] && S.q[id][0]);
  const isDue = (id, t = today()) => isSeen(id) && S.q[id][1] <= t;
  const isWeak = (id) => isSeen(id) && S.q[id][0] === 1;
  const isFlag = (id) => !!(S.q[id] && S.q[id][5]);

  function mastery(id, t = today()) {
    const r = S.q[id]; if (!r || !r[0]) return 0;
    const m = MASTERY[r[0]];
    return t > r[1] + IV[r[0]] ? m * 0.8 : m;
  }
  const topicMastery = (tp) => (tp.ids.length ? tp.ids.reduce((s, id) => s + mastery(id), 0) / tp.ids.length : 0);
  function topicAccuracy(tp) {
    let seen = 0, right = 0;
    tp.ids.forEach((id) => { const r = rec(id); if (r) { seen += r[2]; right += r[3]; } });
    return { attempts: seen, right, acc: seen ? right / seen : 0 };
  }
  // Graded Difficulty Ladder: L1 (<60% or <4 tries) -> L2 (60-78%) -> L3 Cloze (>78% or mastery >=0.65)
  function topicStage(tp) {
    const m = topicMastery(tp);
    const { attempts, acc } = topicAccuracy(tp);
    if (m >= 0.65 || (attempts >= 4 && acc > 0.78)) return 3;
    if (attempts >= 4 && acc >= 0.60) return 2;
    return 1;
  }
  function stageBadge(stage) {
    if (stage === 3) return '<span class="chip l3">L3 Cloze</span>';
    if (stage === 2) return '<span class="chip l2">L2 Trap</span>';
    return '<span class="chip l1">L1 Base</span>';
  }

  function readiness(p) {
    let w = 0, s = 0;
    Q.forEach((q) => { if (q.p === p) { w += q.w; s += q.w * mastery(q.id); } });
    return w ? s / w : 0;
  }
  function groupReadiness(gr) {
    if (!gr.papers || !gr.papers.length) return 0;
    let num = 0, den = 0;
    gr.papers.forEach((p) => { const wt = PAPERS[p] ? PAPERS[p].max : 100; num += readiness(p) * wt; den += wt; });
    return den ? num / den : 0;
  }
  function examGroupScore(gr) { return groupReadiness(gr) * gr.max; }
  function examProjected(ex) { return ex.groups.reduce((s, gr) => s + examGroupScore(gr), 0); }
  // Preserve backward-compatible projectedTotal(examId?)
  function projectedTotal(examId) {
    const ex = examId ? examById(examId) : (S.set.activeExam && S.set.activeExam !== 'ALL' ? activeExamObj() : examById('IFOS_MAINS_2027'));
    return ex ? examProjected(ex) : 0;
  }
  function targetTotal(examId) {
    const ex = examId ? examById(examId) : activeExamObj();
    return ex ? ex.groups.reduce((s, gr) => s + (+gr.target || 0), 0) : 0;
  }
  const doneToday = () => (S.days[today()] || [0, 0])[0];
  function streak() {
    let t = today(), n = 0;
    if (!S.days[t]) t--;
    while (S.days[t] && S.days[t][0] > 0) { n++; t--; }
    return n;
  }

  /* ---------- 2026–27 Multi-Phase Study Roadmap ---------- */
  const PHASES = [
    { id: 'P1', name: 'Phase 1 · Active Sprint: RBI Gr A & NABARD Gr A', start: '2026-12-01', end: '2027-02-28',
      focus: 'Notification-out priority: RBI Grade A (apply by 24 Dec, CBT 18 Jan) & NABARD Grade A (158 posts, apply 23 Dec–11 Jan). Lock Quant/DI, Reason, RBI/ESI, ARD merit & typed essays.',
      split: { RD: 30, CS: 22, EN: 14, A1: 12, A2: 10, GK: 8, GS: 2, H1: 1, B1: 1 } },
    { id: 'P2', name: 'Phase 2 · Common Prelims Lockdown (CSE + IFoS)', start: '2027-03-01', end: '2027-05-23',
      focus: 'High-accuracy GS-I (120+ target for IFoS cutoff), CSAT safety, RBI Phase I (Apr), 15% optional Leitner floor.',
      split: { GK: 25, GS: 25, H1: 8, H2: 7, CS: 15, A1: 7, B2: 5, RD: 5, B1: 3 } },
    { id: 'P3', name: 'Phase 3 · CSE Mains + History Optional Sprint', start: '2027-05-24', end: '2027-08-20',
      focus: 'Daily timed Mains answers + Cloze internalisation for History I/II, GS I–IV, Essay & State PCS.',
      split: { H1: 24, H2: 24, GS: 22, GK: 10, EN: 8, A1: 4, B1: 4, RD: 4 } },
    { id: 'P4', name: 'Phase 4 · IFoS Mains (Botany + Agri) Peak Sprint', start: '2027-08-21', end: '2027-11-21',
      focus: 'Max-velocity Botany I/II + Agriculture I/II PYQ & Cloze recall, GK & English precis/report drills.',
      split: { B1: 24, B2: 20, A1: 22, A2: 20, GK: 7, EN: 7 } },
    { id: 'P5', name: 'Phase 5 · Interview & Consolidation', start: '2027-11-22', end: '2028-04-30',
      focus: 'Personality Test DAF drills, current-affairs forestry/agri ethics & light Leitner maintenance.',
      split: { PT: 40, GK: 20, EN: 15, A1: 10, B2: 10, GS: 5 } },
  ];
  function currentPhase(t = today()) {
    for (const ph of PHASES) if (t >= dayOf(ph.start) && t <= dayOf(ph.end)) return ph;
    return t < dayOf(PHASES[0].start) ? PHASES[0] : PHASES[PHASES.length - 1];
  }

  /* ---------- Multi-Exam Shared-Syllabus Selection ---------- */
  function sample(items, k, weight) {
    return items.map((x) => [Math.pow(Math.random(), 1 / Math.max(1e-6, weight(x))), x])
      .sort((a, b) => b[0] - a[0]).slice(0, k).map((e) => e[1]);
  }
  function paperNeed(p, scopeId = S.set.activeExam) {
    const ph = currentPhase();
    const phBoost = (ph.split[p] || 1) / 10;
    if (scopeId && scopeId !== 'ALL') {
      const ex = examById(scopeId);
      if (!ex || !ex.papers.includes(p)) return 0.01;
      const gMatch = ex.groups.find((gr) => gr.papers.includes(p));
      const share = gMatch ? Math.min(1, (+gMatch.target || 0) / gMatch.max) : 0.7;
      const normMax = gMatch ? (gMatch.max / Math.max(1, ex.totalMax)) * 100 : 25;
      const boost = gMatch && gMatch.meritBoost ? gMatch.meritBoost : 1;
      const need = normMax * boost * Math.max(0.06, share - readiness(p));
      return p === 'PT' && daysTo(ex.date) > 0 ? need * 0.3 : need;
    }
    const exams = enabledExams().filter((ex) => ex.papers.includes(p));
    if (!exams.length) return 0.02;
    let urgency = 0;
    exams.forEach((ex) => {
      const dl = daysTo(ex.date);
      if (dl < -14) return;
      const matchingGroups = ex.groups.filter((gr) => gr.papers.includes(p));
      const gMatch = matchingGroups.sort((a, b) => (b.meritBoost || 1) - (a.meritBoost || 1) || b.max - a.max)[0];
      const share = gMatch ? Math.min(1, (+gMatch.target || 0) / gMatch.max) : 0.7;
      const gap = Math.max(0.08, share - readiness(p));
      const normShare = gMatch ? (gMatch.max / Math.max(1, ex.totalMax)) * 100 : 20;
      const boost = gMatch && gMatch.meritBoost ? gMatch.meritBoost : 1;
      const pw = examPriorityWeight(ex);
      urgency += gap * normShare * boost * pw * (p === 'PT' && dl > 0 ? 0.25 : 1);
    });
    return Math.max(0.05, urgency * (0.75 + phBoost * 0.5));
  }
  function scopePapers() {
    if (S.set.activeExam && S.set.activeExam !== 'ALL') {
      const ex = examById(S.set.activeExam);
      return ex ? ex.papers : Object.keys(PAPERS);
    }
    const set = new Set();
    enabledExams().forEach((ex) => ex.papers.forEach((p) => set.add(p)));
    return set.size ? [...set] : Object.keys(PAPERS);
  }
  function buildMission(extra, opts = {}) {
    const t = today();
    const adaptive = !!opts.adaptive;
    const n = extra ? S.set.daily : Math.max(0, S.set.daily - doneToday());
    if (!n) return [];
    const allowed = new Set(Array.isArray(opts.papers) && opts.papers.length ? opts.papers : scopePapers());
    const scopedQ = Q.filter((q) => allowed.has(q.p));
    const baseQ = scopedQ.length ? scopedQ : Q;
    const need = {}; Object.keys(PAPERS).forEach((p) => { need[p] = paperNeed(p, opts.scopeId || S.set.activeExam); });
    const unseen = baseQ.filter((q) => !isSeen(q.id));
    const due = baseQ.filter((q) => isDue(q.id, t)).sort((a, b) => rec(a.id)[0] - rec(b.id)[0] || rec(a.id)[1] - rec(b.id)[1]);
    const reviews = due.slice(0, unseen.length ? Math.ceil(n * 0.6) : n);
    const wsum = {}; unseen.forEach((q) => { wsum[q.p] = (wsum[q.p] || 0) + q.w; });
    const levelBoost = (q) => {
      if (!adaptive) return 1;
      const st = topicStage(q.topic);
      if (st === 1) return q.lvl === 1 ? 1.8 : 0.7;
      if (st === 2) return q.lvl === 2 ? 2.1 : 0.8;
      return 1.2;
    };
    let picks = reviews.concat(sample(unseen, Math.max(0, n - reviews.length), (q) => (need[q.p] * q.w * levelBoost(q)) / (wsum[q.p] || 1)));
    if (picks.length < n) {
      const chosen = new Set(picks.map((q) => q.id));
      const rest = baseQ.filter((q) => !chosen.has(q.id)).sort((a, b) => mastery(a.id) - mastery(b.id));
      picks = picks.concat(rest.slice(0, n - picks.length));
    }
    let ids = picks.map((q) => {
      if (adaptive && topicStage(q.topic) === 3) {
        const clz = makeClozeFromMcq(q);
        if (clz) return clz.id;
      }
      return q.id;
    });
    if (adaptive) {
      // Inject up to 20% curated Cloze cards if scoped papers have them
      const cur = CURATED_CLOZE.length ? CLOZE_LIST.filter((c) => c.curated && allowed.has(c.p)) : [];
      if (cur.length) {
        const injectN = Math.min(Math.max(1, Math.floor(n * 0.2)), cur.length, Math.max(0, ids.length - 1));
        const cIds = shuffle(cur.slice()).sort((a, b) => ((S.cloze[a.id] && S.cloze[a.id][0]) || 0) - ((S.cloze[b.id] && S.cloze[b.id][0]) || 0)).slice(0, injectN).map((c) => c.id);
        ids = ids.slice(0, ids.length - cIds.length).concat(cIds);
      }
    }
    return shuffle(ids);
  }
  function missionPreview() {
    const t = today(), n = Math.max(0, S.set.daily - doneToday());
    const allowed = new Set(scopePapers());
    const scopedQ = Q.filter((q) => allowed.has(q.p));
    const due = scopedQ.filter((q) => isDue(q.id, t)).length;
    const unseen = scopedQ.filter((q) => !isSeen(q.id)).length;
    const r = Math.min(due, unseen ? Math.ceil(n * 0.6) : n);
    return { n, due, reviews: r, fresh: Math.min(unseen, n - r), unseen, totalScoped: scopedQ.length };
  }
  function weakestTopic() {
    const allowed = new Set(scopePapers());
    const scored = TOPICS.filter((t) => t.ids.length && allowed.has(t.p)).map((t) => [t, (1 - topicMastery(t)) * t.w * paperNeed(t.p)]);
    scored.sort((a, b) => b[1] - a[1]);
    return scored.length ? scored[0][0] : null;
  }
  function pool({ papers, topics, filter, diff, pat }) {
    const t = today();
    return Q.filter((q) => (!papers.length || papers.includes(q.p)) && (!topics.length || topics.includes(q.topic.key)))
      .filter((q) => !pat || pat === 'all' || q.pat === pat)
      .filter((q) => !diff || diff === 'all' || (diff === 'l1' ? q.lvl === 1 : diff === 'l2' ? q.lvl === 2 : true))
      .filter((q) => filter === 'new' ? !isSeen(q.id) : filter === 'due' ? isDue(q.id, t) : filter === 'weak' ? isWeak(q.id)
        : filter === 'flag' ? isFlag(q.id) : true);
  }

  /* ---------- Cloze Fuzzy Matcher & Hint Generator ---------- */
  function normAns(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/\(.*?\)/g, ' ')
      .replace(/^(article|art\.?|section|sec\.?|target)\s+/i, '')
      .replace(/[’'`]/g, '')
      .replace(/[^a-z0-9%±–.\s-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
  function editDist(a, b) {
    const m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    const dp = Array.from({ length: m + 1 }, (_, i) => [i]);
    for (let j = 1; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
        }
      }
    }
    return dp[m][n];
  }
  function checkCloze(input, answer, aliases = []) {
    const user = normAns(input);
    if (!user) return false;
    const targets = [answer, ...aliases].map(normAns).filter(Boolean);
    for (const tg of targets) {
      if (user === tg) return true;
      if (tg.length >= 6 && editDist(user, tg) <= (tg.length >= 10 ? 2 : 1)) return true;
      if (user.length >= 4 && tg.includes(user) && user.length >= tg.length * 0.72) return true;
    }
    return false;
  }
  function clozeHint(answer) {
    return String(answer || '').split(/\s+/).map((w) => {
      if (w.length <= 2) return w[0] + '_'.repeat(Math.max(0, w.length - 1));
      const keep = Math.min(2, Math.floor(w.length / 3));
      return w.slice(0, keep) + ' ' + '_ '.repeat(w.length - keep).trim();
    }).join('   ');
  }

  /* ---------- Shell & Navigation ---------- */
  const view = () => $('#view');
  let timer = null;
  let mainsTimer = null;
  function route() { return (location.hash || '#today').slice(1).split('?')[0]; }
  function go(r) { if (location.hash === '#' + r) render(); else location.hash = '#' + r; }
  function toast(msg) {
    const el = $('#toast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 2600);
  }
  function renderScopeSelect() {
    const sel = $('#examScope');
    if (!sel) return;
    const opts = [`<option value="ALL" ${S.set.activeExam === 'ALL' ? 'selected' : ''}>All Active Exams (${enabledExams().length} · ${notifiedUpcomingExams().length} notif out)</option>`]
      .concat(allExams().map((e) => `<option value="${esc(e.id)}" ${S.set.activeExam === e.id ? 'selected' : ''}>${isNotifOut(e) ? '🔔 ' : ''}${esc(e.short)}${e.enabled ? '' : ' (paused)'} · ${daysTo(e.date)}d</option>`));
    sel.innerHTML = opts.join('');
    sel.value = S.set.activeExam;
  }
  function header() {
    renderScopeSelect();
    const dl = daysLeft();
    const act = activeExamObj();
    const bell = isNotifOut(act) ? '🔔 ' : '';
    const shortLbl = act.short.replace(/\s+20\d{2}$/, '');
    const label = `${bell}${shortLbl}: ${dl > 0 ? dl + 'd' : dl === 0 ? 'Today!' : 'Done'}`;
    $('#hdrCount').textContent = dl > 0 ? label : dl === 0 ? `${bell}Exam today` : 'Exam date passed';
    document.querySelectorAll('#tabs a').forEach((a) => a.classList.toggle('on', a.dataset.v === route()));
  }
  function bindImported(root) {
    if (!root || typeof root.querySelectorAll !== 'function') return;
    const pr = S.pr;
    const vals = {
      daily: String(S.set.daily), goal: String(S.set.goal), spq: String(S.set.spq),
      targetTotal: String(targetTotal()), done: String(doneToday()), streak: String(streak()),
      prAtt: String(pr.att.length), prScore: `${pr.right}/${pr.total}`,
      prPct: pr.total ? ` (${pct(pr.right / pr.total)})` : '', prCur: String(pr.cur), prBest: String(pr.best),
    };
    root.querySelectorAll('[data-s]').forEach((el) => {
      const k = el.dataset.s;
      if (k === 'prQuizStreak') { el.title = `Correct answers in a row (best ${pr.best})`; el.textContent = `🔥 ${pr.cur}`; }
      else if (k in vals) el.textContent = vals[k];
    });
    const ex = activeExamObj();
    root.querySelectorAll('[data-s-target]').forEach((el) => {
      const k = el.dataset.sTarget;
      const gr = ex && ex.groups.find((g) => g.k === k);
      if (gr) el.textContent = `${Math.round(examGroupScore(gr))} / ${gr.target} target`;
    });
    root.querySelectorAll('[data-s-stat-target]').forEach((el) => {
      const k = el.dataset.sStatTarget;
      const gr = ex && ex.groups.find((g) => g.k === k);
      if (!gr) return;
      const p = examGroupScore(gr);
      el.textContent = `${Math.round(p)} / ${gr.max} · target ${gr.target} ${p >= gr.target ? '✅' : `(gap ${Math.round(gr.target - p)})`}`;
    });
    const mNeg = root.querySelector('#mNeg');
    if (mNeg) mNeg.checked = MK.neg == null ? S.set.neg : MK.neg;
    const tbody = root.querySelector('#mockHist');
    if (tbody && typeof document.createElement === 'function') {
      S.mocks.slice(-10).reverse().forEach((m) => {
        const tr = document.createElement('tr');
        [dateOf(m.d), m.p, `${m.sc.toFixed(2)}/${m.n}`, m.c + m.w ? pct(m.c / (m.c + m.w)) : '—', `${Math.round(m.secs / 60)}m`].forEach((txt) => {
          const td = document.createElement('td');
          td.textContent = txt;
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
    }
    if (root.querySelector('#sExam')) {
      const setVal = (sel, v) => { const el = root.querySelector(sel); if (el) el.value = String(v); };
      setVal('#sExam', S.set.exam);
      setVal('#sDaily', S.set.daily);
      setVal('#sGoal', S.set.goal);
      setVal('#sSpq', S.set.spq);
      const sNeg = root.querySelector('#sNeg');
      if (sNeg) sNeg.checked = S.set.neg;
      root.querySelectorAll('[data-t]').forEach((el) => {
        const g = el.dataset.t;
        if (GROUPS[g]) el.value = String(S.set.targets[g]);
      });
    }
  }
  function render() {
    if (timer && route() !== 'exam') { clearInterval(timer); timer = null; }
    if (mainsTimer && route() !== 'mains') { clearInterval(mainsTimer); mainsTimer = null; }
    const r = route();
    const fn = {
      today: viewToday, plan: viewPlan, trends: viewTrends, practice: viewPractice, mock: viewMock,
      pyq: viewPyq, mains: viewMains, stats: viewStats, bank: viewBank,
      settings: viewSettings, quiz: viewQuiz, exam: viewExam,
    }[r] || viewToday;
    const root = view();
    root.innerHTML = fn();
    bindImported(root);
    header();
    if (r === 'exam' && M && !M.done) startTimer();
    if (r === 'mains' && MS.running) startMainsTimer();
    const f = root.querySelector('[data-focus]'); if (f) f.focus({ preventScroll: true });
  }
  const bar = (v, mark, cls = '') => {
    const clampPct = (x) => Math.min(100, Math.max(0, Number.isFinite(x) ? x * 100 : 0)).toFixed(1);
    return `<div class="meter ${cls}"><span style="width:${clampPct(v)}%"></span>${mark != null ? `<i style="left:${clampPct(mark)}%"></i>` : ''}</div>`;
  };
  const chip = (q) => `<span class="chip">${esc(q.p)} · ${esc(q.topic.t)}</span>`;
  const patChip = (q) => {
    const p = PATTERN_BY[q.pat];
    return p && q.pat !== 'core_fact' ? `<span class="chip l1" title="${esc(p.tip)}">${esc(p.short)}</span>` : '';
  };
  const pyqRef = (q) => {
    if (!q.pyq) return '';
    const yrs = [...new Set(q.pyqs.map((x) => `${x.exam} ${x.year}`))];
    const more = q.pyqs.length > 1 ? `<details class="pyqmore"><summary>Asked ${q.pyqs.length}× · ${esc(yrs.join(', '))}</summary><ul>${q.pyqs.slice(1).map((x) => `<li><b>${esc(pyqLabel(x))}</b><br>${fmt(x.text)}</li>`).join('')}</ul></details>` : '';
    return `<div class="pyqref"><b>PYQ</b> ${esc(pyqLabel(q.pyq))}${q.pyq.kind === 't' ? ' (topic)' : ''}<br>${fmt(q.pyq.text)}${more}</div>`;
  };

  /* ---------- pace ---------- */
  function pace(dl) {
    const days = Math.max(1, dl - 10);
    const allowed = new Set(scopePapers());
    const poolQ = Q.filter((q) => allowed.has(q.p));
    const unseen = poolQ.filter((q) => !isSeen(q.id));
    const core = unseen.filter((q) => q.w >= 3 || ['EN', 'GK', 'PT', 'RD', 'H1', 'H2'].includes(q.p)).length;
    const freshPerDay = Math.max(1, Math.round(S.set.daily * 0.5));
    const reach = Math.min(unseen.length, freshPerDay * days);
    const allNeed = Math.ceil(unseen.length / days / 0.5), coreNeed = Math.ceil(core / days / 0.5);
    const rec = Math.min(500, Math.max(S.set.daily, Math.ceil(coreNeed / 10) * 10));
    const html = !unseen.length ? '<p class="note">Pace: every scoped question has been seen at least once — pure spaced retention mode.</p>'
      : `<p class="note">Pace: <b>${unseen.length}</b> of ${poolQ.length} scoped questions unseen across ${days} study days before the 10-day revision window. At <span data-s="daily"></span>/day (≈${freshPerDay} new once reviews stabilise) you’ll cover <b>${reach}</b> new items — high-weight PYQ traps & urgent exam gaps first. Core needs ~<b>${coreNeed}</b>/day; full bank ~${allNeed}/day.</p>
        ${rec > S.set.daily ? `<button class="btn sm" data-act="set-daily" data-n="${rec}">Raise daily goal to ${rec}</button>` : ''}`;
    return { html, core, reach, coreNeed, allNeed, rec };
  }

  /* ---------- Today ---------- */
  function viewToday() {
    const mp = missionPreview();
    const ex = activeExamObj();
    const dl = daysLeft();
    const tot = examProjected(ex);
    const ph = currentPhase();
    const pc = pace(Math.max(1, daysTo(ex.date)));
    const done = doneToday(), wt = weakestTopic();
    const l3Ready = TOPICS.filter((t) => scopePapers().includes(t.p) && topicStage(t) === 3).length;
    const notifList = notifiedUpcomingExams();

    const upDeadlines = [];
    notifList.forEach((e) => {
      if (e.applyBy && daysTo(e.applyBy) >= 0) {
        const ad = daysTo(e.applyBy);
        const cls = ad <= 7 ? 'notif-pill urgent' : 'deadline-tag';
        upDeadlines.push(`<span class="${cls}">${esc(e.short)} apply closes: ${esc(e.applyBy.slice(5))} (${ad}d)</span>`);
      }
    });
    if (daysTo('2027-01-13') >= 0) upDeadlines.push(`<span class="deadline-tag">UPSC notif: ${daysTo('2027-01-13')}d (13 Jan)</span>`);
    if (daysTo('2027-01-29') >= 0) upDeadlines.push(`<span class="deadline-tag calm">SEBI detailed PDF: ${daysTo('2027-01-29')}d (29 Jan)</span>`);
    if (daysTo('2027-02-02') >= 0) upDeadlines.push(`<span class="deadline-tag calm">UPSC apply closes: ${daysTo('2027-02-02')}d (2 Feb)</span>`);

    const spotlightHtml = notifList.length ? `
      <section class="card notif-spotlight">
        <div class="split">
          <h2>🔔 Active Sprint — Notification Out &amp; Closest Exams</h2>
          <a href="#trends" class="btn sm ghost">Recent Exam Patterns →</a>
        </div>
        <p class="note">In <b>All Active Exams</b> mode, priority weighting boosts notified exams within 45 days sharply above un-notified distant exams so daily sets stay laser-focused on what is closest.</p>
        <div class="notif-grid">${notifList.slice(0, 2).map((e, idx) => {
          const ed = daysTo(e.date);
          const ad = e.applyBy ? daysTo(e.applyBy) : -1;
          const p = examProjected(e);
          return `<div class="notif-card ${idx === 0 ? 'lead' : ''}">
            <div class="split">
              <span class="notif-pill ${ad >= 0 && ad <= 7 ? 'urgent' : ''}">NOTIF OUT · ${ed > 0 ? `${ed}d` : ed === 0 ? 'TODAY' : 'ACTIVE'}</span>
              <span class="pat-stat">${safeNegLabel(e.neg)} · ${Math.round(p)}/${e.totalMax}</span>
            </div>
            <div class="notif-card-title">${esc(e.name)}</div>
            <div class="notif-facts">${esc(e.notifRef || e.calTag || '')}</div>
            <div class="notif-facts">Exam: <b>${esc(e.date)}</b>${e.applyBy ? (ad > 0 ? ` · Apply by <b>${esc(e.applyBy)}</b> (${ad}d left)` : ad === 0 ? ` · Apply closes <b>TODAY</b> (${esc(e.applyBy)})` : ` · Apply closed (${esc(e.applyBy)})`) : ''}</div>
            ${bar(p / e.totalMax, e.goal / e.totalMax, 'amber')}
          </div>`;
        }).join('')}</div>
        <div class="btns">
          <button class="btn primary" data-act="notif-sprint">Sprint RBI + NABARD Focus ▶</button>
          <button class="btn" data-act="rbi-sprint">Sprint RBI Gr A ▶</button>
          <button class="btn" data-act="nabard-sprint">Sprint NABARD Merit ▶</button>
          <button class="btn" data-act="quick-mock" data-e="RBI_GRADE_A_2026">⏱ RBI 50Q Mock</button>
          <button class="btn" data-act="quick-mock" data-e="NABARD_2026">⏱ NABARD 50Q Mock</button>
          <button class="btn amber" data-act="rbi-essay">RBI Typed Essay/Precis ✍️</button>
        </div>
      </section>` : '';

    const rows = ex.groups.map((gr) => {
      const pr = examGroupScore(gr);
      return `<div class="grow"><div class="gl"><b>${esc(gr.name)}</b><span data-s-target="${esc(gr.k)}"></span></div>${bar(pr / gr.max, gr.target / gr.max)}</div>`;
    }).join('');

    const examTiles = allExams().filter((e) => e.enabled).slice(0, 12).map((e) => {
      const d = daysTo(e.date);
      const p = examProjected(e);
      const isAct = S.set.activeExam === e.id;
      const nOut = isNotifOut(e);
      return `<button class="exam-tile ${isAct ? 'active' : ''} ${nOut ? 'notif-on' : ''}" data-act="scope-set" data-e="${esc(e.id)}">
        <div class="exam-tile-head"><span class="exam-tile-title">${esc(e.short)}</span><span class="exam-days ${d > 60 ? 'ok' : ''}">${d > 0 ? `${d}d left` : d === 0 ? 'Today' : 'Past'}</span></div>
        <div class="exam-meta">${nOut ? '<span class="notif-pill" style="margin-right:4px">Notif Out</span>' : ''}${esc(e.date)} · ${Math.round(p)}/${e.totalMax} · ${safeNegLabel(e.neg)}</div>
        ${bar(p / e.totalMax, e.goal / e.totalMax, nOut ? 'amber' : '')}
      </button>`;
    }).join('');

    return `
      ${spotlightHtml}
      <section class="card hero">
        <div class="split">
          <div class="hero-num"><span class="big">${Math.round(tot)}</span><span class="of">/ ${ex.totalMax} projected · ${esc(ex.short)}</span></div>
          <span class="chip l2">${esc(ph.id)} · ${esc(ex.stage)}</span>
        </div>
        <div class="hero-sub">Goal <b>${ex.goal}</b>+ · ${dl > 0 ? `<b>${dl}</b> days left` : 'exam day reached'} · 🔥 <span data-s="streak"></span>-day streak · <b>${l3Ready}</b> topics at L3 Cloze</div>
        ${bar(tot / ex.totalMax, ex.goal / ex.totalMax)}
        <div class="phase-banner"><b>${esc(ph.name)}:</b> ${esc(ph.focus)}</div>
        ${upDeadlines.length ? `<div class="deadline-strip">${upDeadlines.join('')}</div>` : ''}
      </section>
      ${resumeCard()}
      <section class="card">
        <div class="split"><h2>Today's Adaptive Mission</h2><span class="note">${S.set.activeExam === 'ALL' ? 'Notification-out & proximity priority across enabled exams' : `Focused on ${esc(ex.name)}`}</span></div>
        ${mp.n ? `<p><b>${mp.n}</b> items left today: <b>${mp.reviews}</b> due reviews (${mp.due} waiting) + <b>${mp.fresh}</b> graded new items (L1 Base → L2 Trap → L3 Cloze).</p>
          <div class="btns">
            <button class="btn primary" data-act="mission-adaptive" ${runOpen() ? '' : 'data-focus'}>Start Adaptive Mission ▶</button>
            <button class="btn" data-act="mission">MCQ Only</button>
            <button class="btn amber" data-act="cloze-sprint">⌨ Pure Cloze Sprint</button>
          </div>`
        : `<p>✅ Daily goal of <span data-s="daily"></span> done (<span data-s="done"></span> answered today).</p>
          <div class="btns">
            <button class="btn primary" data-act="mission-extra" ${runOpen() ? '' : 'data-focus'}>Another <span data-s="daily"></span> ▶</button>
            <button class="btn amber" data-act="cloze-sprint">⌨ Pure Cloze Sprint</button>
          </div>`}
        <div class="progress-line">${bar(Math.min(1, done / S.set.daily))}<span><span data-s="done"></span>/<span data-s="daily"></span> today</span></div>
        ${pc.html}
      </section>
      <section class="card">
        <div class="split"><h2>All Active Exams (click to focus)</h2><a href="#plan" class="btn sm ghost">2026–27 Calendar &amp; Custom Exams →</a></div>
        <div class="exam-grid">${examTiles}</div>
      </section>
      <section class="card">
        <h2>Target Gap — ${esc(ex.name)}</h2>
        ${rows}
        <p class="note">Shared papers credit every subscribed exam automatically. Bar = projected spaced-recall readiness; tick = target.</p>
      </section>
      <section class="card quick">
        <h2>Quick Drills</h2>
        <div class="btns">
          ${wt ? `<button class="btn" data-act="topic" data-k="${esc(wt.key)}">🎯 Weakest: ${esc(wt.p)} · ${esc(wt.t)}</button>` : ''}
          <button class="btn" data-act="quick" data-f="due">🔁 Due reviews (${mp.due})</button>
          <button class="btn" data-act="quick" data-f="weak">❌ Mistakes (${Q.filter((q) => isWeak(q.id)).length})</button>
          <button class="btn" data-act="quick" data-f="flag">🚩 Flagged (${Q.filter((q) => isFlag(q.id)).length})</button>
          <button class="btn" data-act="go" data-r="trends">🧠 Recent Framing Patterns</button>
          <button class="btn" data-act="go" data-r="mock">⏱ Timed Mock</button>
          <button class="btn" data-act="go" data-r="mains">✍️ Mains Writer</button>
        </div>
      </section>
      ${volatile ? '<p class="warn">Browser storage is blocked here; export progress in Setup after each session.</p>' : ''}`;
  }

  /* ---------- Calendar & Multi-Exam Scheduler (#plan) ---------- */
  function viewPlan() {
    const ph = currentPhase();
    const exams = allExams();
    const paperList = Object.keys(PAPERS);
    const phaseCards = PHASES.map((p) => {
      const top = Object.entries(p.split).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([k, v]) => `${PAPERS[k].short} ${v}%`).join(' · ');
      return `<div class="phase-card ${p.id === ph.id ? 'current' : ''}">
        <div class="split"><b>${esc(p.id)}</b><span class="phase-dates">${esc(p.start.slice(5))} → ${esc(p.end.slice(5))}</span></div>
        <div style="font-weight:700;font-size:.9rem;margin:4px 0">${esc(p.name.replace(/^Phase \d+ · /, ''))}</div>
        <div class="note">${esc(p.focus)}</div>
        <div class="sub" style="margin-top:6px"><b>Mix:</b> ${esc(top)}</div>
      </div>`;
    }).join('');

    const examRows = exams.map((e) => {
      const d = daysTo(e.date);
      const nOut = isNotifOut(e);
      return `<tr>
        <td><input type="checkbox" data-act="ex-toggle" data-id="${esc(e.id)}" ${e.enabled ? 'checked' : ''} aria-label="Enable ${esc(e.name)}"></td>
        <td style="text-align:center"><input type="checkbox" data-act="ex-notif" data-id="${esc(e.id)}" ${nOut ? 'checked' : ''} aria-label="Notification out for ${esc(e.name)}" title="Toggle Notification Out priority boost"></td>
        <td class="exam-col"><b>${esc(e.name)}</b> ${nOut ? '<span class="notif-pill">NOTIF OUT</span>' : ''}<div class="sub">${esc(e.calTag || '')}${e.applyBy && !/apply/i.test(e.calTag || '') ? ` · Apply by ${esc(e.applyBy)}` : ''}${e.applyBy && daysTo(e.applyBy) < 0 ? ' · Apply closed' : ''}</div></td>
        <td><input type="date" value="${esc(e.date)}" data-act="ex-date" data-id="${esc(e.id)}" style="min-height:32px;padding:3px 6px;font-size:.82rem"></td>
        <td><b>${d > 0 ? `${d}d` : d === 0 ? 'Today' : 'Past'}</b></td>
        <td>${safeNegLabel(e.neg)}</td>
        <td>${Math.round(examProjected(e))}/${e.totalMax}</td>
        <td>${e.custom ? `<button class="btn sm danger" data-act="ex-del" data-id="${esc(e.id)}">Delete</button>` : `<button class="btn sm" data-act="scope-go" data-e="${esc(e.id)}">Focus</button>`}</td>
      </tr>`;
    }).join('');

    const presets = Object.entries(STATE_PRESETS).map(([k, p]) =>
      `<button class="pill ${S.set.statePreset === k ? 'on' : ''}" data-act="state-preset" data-k="${k}">${esc(p.label)} (${p.date})</button>`
    ).join('');

    const overlapHead = `<tr><th>Paper</th>${exams.slice(0, 12).map((e) => `<th>${esc(e.short.split(' ')[0])}</th>`).join('')}<th>Readiness</th></tr>`;
    const overlapRows = paperList.map((p) => {
      const cells = exams.slice(0, 12).map((e) => `<td style="text-align:center">${e.papers.includes(p) ? '<span class="overlap-dot" title="Shared syllabus credit"></span>' : '<span class="overlap-empty">·</span>'}</td>`).join('');
      return `<tr><td><b>${esc(p)}</b> · ${esc(PAPERS[p].short)}</td>${cells}<td>${pct(readiness(p))}</td></tr>`;
    }).join('');

    const paperChecks = paperList.map((p) => `<label class="check" style="margin:0"><input type="checkbox" name="cePaper" value="${p}"> <span>${p} (${esc(PAPERS[p].short)})</span></label>`).join('');

    return `
      <section class="card">
        <div class="split"><h2>2026–27 Exam Calendar &amp; Adaptive Phases</h2><span class="chip l2">Active: ${esc(ph.id)}</span></div>
        <p class="note">Anchored to official notified exams — <b>RBI Grade A 2026</b> (RBISB/DA/03/2026-27, CBT 18 Jan 2027), <b>NABARD Grade A 2026</b> (158 posts, apply 23 Dec–11 Jan, P1 1 Feb, P2 14 Mar 2027), and <b>SEBI Grade A 2026-27</b> (short notif 23 Dec, 184 posts, detailed PDF 29 Jan 2027) — plus UPSC 2027 (notif 13 Jan, Prelims 23 May, CSE Mains 20 Aug, IFoS Mains 21 Nov), RBI Panel Year 2027 &amp; State PCS. Always verify final dates on official notices.</p>
        <div class="phase-grid">${phaseCards}</div>
      </section>
      <section class="card">
        <h2>Target Exam Timeline &amp; Notification-Out Priority</h2>
        <p class="note">Tick <b>🔔 Notif</b> whenever a new notification drops to immediately surge that exam's weight in <b>All Active Exams</b> mode.</p>
        <div class="tablewrap"><table><thead><tr><th>On</th><th>🔔 Notif</th><th>Exam</th><th>Target Date</th><th>Countdown</th><th>Penalty</th><th>Projected</th><th></th></tr></thead><tbody>${examRows}</tbody></table></div>
        <h3>State PCS / Forest Service Preset Switcher</h3>
        <div class="pills">${presets}</div>
        <p class="sub">${esc(STATE_PRESETS[S.set.statePreset].note)}</p>
      </section>
      <section class="card">
        <h2>Shared-Syllabus Overlap Matrix</h2>
        <p class="note">Every dot shows exams automatically credited whenever you master a question or cloze card in that paper — no double-studying.</p>
        <div class="tablewrap"><table><thead>${overlapHead}</thead><tbody>${overlapRows}</tbody></table></div>
      </section>
      <section class="card">
        <h2>+ Add Custom Exam</h2>
        <div class="form">
          <label>Exam name<input type="text" id="ceName" placeholder="e.g. SIDBI Grade A / IBPS AFO"></label>
          <label>Exam date<input type="date" id="ceDate" value="2027-07-15"></label>
          <label>Negative marking<select id="ceNeg"><option value="0.25">−¼ (0.25)</option><option value="0.3333">−⅓ (0.33)</option><option value="0.5">−½ (0.50)</option><option value="0">No negative</option></select></label>
          <label>Seconds per Q<input type="number" id="ceSpq" value="48" min="15" max="300"></label>
          <label>Max marks<input type="number" id="ceMax" value="200" min="50" max="3000"></label>
          <label>Target score<input type="number" id="ceGoal" value="140" min="10" max="3000"></label>
        </div>
        <label class="check"><input type="checkbox" id="ceNotif"> <span>🔔 Notification already out (boost priority automatically)</span></label>
        <h3>Link Shared Papers</h3>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(145px,1fr));gap:6px">${paperChecks}</div>
        <button class="btn primary" data-act="ce-add">Add Custom Exam</button>
      </section>`;
  }

  /* ---------- Recent-Exam Patterns & Framing Intelligence (#trends) ---------- */
  const TR = { examFilter: 'ALL' };
  function viewTrends() {
    const patCards = PATTERNS.map((pt) => {
      const qs = Q.filter((q) => q.pat === pt.key);
      let att = 0, ok = 0;
      qs.forEach((q) => { const r = rec(q.id); if (r) { att += r[2]; ok += r[3]; } });
      return `<div class="pat-card">
        <div class="pat-card-head"><b>${esc(pt.short)}</b><span class="chip">${qs.length} Qs</span></div>
        <div class="sub">${esc(pt.label)}</div>
        <div class="note">${esc(pt.tip)}</div>
        <div class="pat-stat">Accuracy: <b>${att ? pct(ok / att) : '—'}</b>${att ? ` (${ok}/${att})` : ' (unattempted)'}</div>
        <button class="btn sm primary" data-act="tr-drill" data-pat="${esc(pt.key)}" ${qs.length ? '' : 'disabled'}>Drill ▶</button>
      </div>`;
    }).join('');

    const filterOpts = [['ALL', `All 2026 Exams (${RECENT_EXAMS.length})`], ['RBI_GRADE_A_2026', 'RBI Gr A 2026'], ['NABARD_2026', 'NABARD Gr A 2026'], ['PRELIMS_2027', 'UPSC Prelims'], ['IFOS_MAINS_2027', 'IFoS Mains'], ['STATE_PCS_SFS_2027', 'State PCS/SFS']];
    const filterPills = filterOpts.map(([k, l]) => `<button class="pill ${TR.examFilter === k ? 'on' : ''}" data-act="tr-filter" data-e="${esc(k)}">${esc(l)}</button>`).join('');
    const shownExams = RECENT_EXAMS.filter((x) => TR.examFilter === 'ALL' || (x.targetExams || []).includes(TR.examFilter));

    const examCards = shownExams.map((x) => {
      const pTags = (x.patternKeys || []).map((k) => PATTERN_BY[k] ? `<span class="chip l2">${esc(PATTERN_BY[k].short)}</span>` : '').join('');
      const paperTags = (x.papers || []).map((p) => `<span class="chip">${esc(p)}</span>`).join('');
      return `<div class="trend-card">
        <div class="trend-head">
          <div>
            <div class="trend-title">${esc(x.name)}</div>
            <div class="pat-stat">${esc(x.date)} · ${esc(x.meta)} · <b>${esc(x.difficulty)}</b></div>
          </div>
          <button class="btn sm primary" data-act="tr-exam-drill" data-id="${esc(x.id)}">Drill This Exam's Framing ▶</button>
        </div>
        <div class="qmeta-left" style="margin-top:8px">${paperTags}${pTags}</div>
        <ul class="trend-list">${(x.takeaways || []).map((t) => `<li>${fmt(t)}</li>`).join('')}</ul>
        <div class="trend-action"><b>Next action:</b> ${fmt(x.action || '')}</div>
      </div>`;
    }).join('');

    const userLogsHtml = (S.trendLogs || []).slice().reverse().map((tl) => {
      const pt = PATTERN_BY[tl.pat];
      return `<div class="trend-card user-log">
        <div class="trend-head">
          <div><div class="trend-title">${esc(tl.exam)}</div><div class="pat-stat">${esc(tl.date)} · logged observation</div></div>
          <span class="chip l3">${esc(pt ? pt.short : tl.pat)}</span>
        </div>
        <div class="note" style="margin-top:6px">${esc(tl.observation)}</div>
        ${tl.action ? `<div class="trend-action"><b>Action:</b> ${esc(tl.action)}</div>` : ''}
      </div>`;
    }).join('');

    const patSelectOpts = PATTERNS.map((p) => `<option value="${esc(p.key)}">${esc(p.label)}</option>`).join('');
    const paperChecks = Object.keys(PAPERS).map((p) => `<label class="check" style="margin:0"><input type="checkbox" name="tlPaper" value="${p}"> <span>${p}</span></label>`).join('');

    return `
      <section class="card">
        <div class="split"><h2>Recent 2026 Exam Framing Intelligence</h2><span class="chip l3">7 Post-Mortems · ${Q.length} Classified Qs</span></div>
        <p class="note">Every question across all 12 papers is automatically tagged into one of <b>8 framing archetypes</b> derived from Dec 2026 APFC, UPPSC PCS, RPSC RAS, IFoS Mains, RBI Grade B, UPSC Prelims, and NABARD Grade A. Drill your weakest archetype directly.</p>
        <div class="pat-grid">${patCards}</div>
      </section>
      <section class="card">
        <div class="split"><h2>2026 Exam-by-Exam Post-Mortems</h2><span class="note">Filter by upcoming target exam</span></div>
        <div class="pills" style="margin:8px 0 12px">${filterPills}</div>
        <div class="trend-grid">${examCards || '<p class="note">No post-mortems match this filter.</p>'}</div>
      </section>
      <section class="card">
        <h2>+ Log New Exam Framing Observation</h2>
        <p class="note">Keep the bank evolving continuously after every exam you take or analyse (e.g., SIDBI 27 Dec, BPSC 72nd, RBI Grade A 18 Jan). Saved locally in <code>localStorage</code> and JSON backups.</p>
        <div class="form">
          <label><span>Exam name</span><input type="text" id="tlExam" placeholder="e.g. SIDBI Grade A 2026"></label>
          <label><span>Exam date</span><input type="date" id="tlDate" value="${dateOf(today())}"></label>
          <label><span>Dominant trap archetype</span><select id="tlPat">${patSelectOpts}</select></label>
        </div>
        <div class="form" style="margin-top:10px">
          <label style="grid-column:1/-1"><span>Framing insight / surprise pattern</span><input type="text" id="tlObs" placeholder="e.g. Heavy emphasis on MSME TReDS settlement timelines & S1/S2 nuance"></label>
          <label style="grid-column:1/-1"><span>Action for upcoming exams</span><input type="text" id="tlAction" placeholder="e.g. Add 15 TReDS/CGTMSE cloze cards & practise ratio swaps"></label>
        </div>
        <h3>Affected papers (up to 4)</h3>
        <div style="display:flex;flex-wrap:wrap;gap:6px 14px">${paperChecks}</div>
        <div class="row"><button class="btn primary" data-act="tr-add-log">Save Observation</button></div>
        ${userLogsHtml ? `<h3>Saved Observations (${S.trendLogs.length})</h3><div class="trend-grid">${userLogsHtml}</div>` : ''}
      </section>`;
  }

  /* ---------- Practice ---------- */
  const P = { papers: [], topics: [], filter: 'all', count: 20, mode: 'adaptive', diff: 'all', pat: 'all' };
  function viewPractice() {
    const pc = Object.keys(PAPERS).map((p) => {
      const n = Q.filter((q) => q.p === p).length;
      return `<button class="pill ${P.papers.includes(p) ? 'on' : ''}" data-act="p-paper" data-p="${p}">${esc(PAPERS[p].short)} <small>${n}</small></button>`;
    }).join('');
    const tps = TOPICS.filter((t) => t.ids.length && (!P.papers.length || P.papers.includes(t.p))).map((t) => {
      const seen = t.ids.filter(isSeen).length, st = topicStage(t);
      return `<label class="topic"><input type="checkbox" data-act="p-topic" value="${esc(t.key)}" ${P.topics.includes(t.key) ? 'checked' : ''}>
        <span class="tn">${esc(t.p)} · ${esc(t.t)}</span>${stageBadge(st)}<span class="tm">${seen}/${t.ids.length} · ${pct(topicMastery(t))}</span></label>`;
    }).join('');
    const modes = [['adaptive', 'Adaptive Ladder (L1→L2→L3)'], ['mcq', 'Standard MCQ'], ['l2', 'L2 Pattern Traps'], ['cloze', '⌨ Pure Cloze']]
      .map(([k, l]) => `<button class="pill ${P.mode === k ? 'on' : ''}" data-act="p-mode" data-m="${k}">${l}</button>`).join('');
    const filters = [['all', 'All'], ['new', 'Unseen'], ['due', 'Due'], ['weak', 'Mistakes'], ['flag', 'Flagged']]
      .map(([k, l]) => `<button class="pill ${P.filter === k ? 'on' : ''}" data-act="p-filter" data-f="${k}">${l}</button>`).join('');
    const diffs = [['all', 'All levels'], ['l1', 'L1 Foundation'], ['l2', 'L2 Multi-Statement Traps']]
      .map(([k, l]) => `<button class="pill ${P.diff === k ? 'on' : ''}" data-act="p-diff" data-d="${k}">${l}</button>`).join('');
    const pats = [['all', 'All patterns'], ...PATTERNS.map((pt) => [pt.key, pt.short])]
      .map(([k, l]) => `<button class="pill ${P.pat === k ? 'on' : ''}" data-act="p-pat" data-k="${esc(k)}">${esc(l)}</button>`).join('');
    const counts = [10, 20, 30, 50, 0].map((c) => `<button class="pill ${P.count === c ? 'on' : ''}" data-act="p-count" data-c="${c}">${c || 'All'}</button>`).join('');
    const avail = P.mode === 'cloze'
      ? CLOZE_LIST.filter((c) => !P.papers.length || P.papers.includes(c.p)).length + pool(Object.assign({}, P, { diff: 'all' })).slice(0, 60).length
      : pool(Object.assign({}, P, { diff: P.mode === 'l2' ? 'l2' : P.diff })).length;
    return `${resumeCard()}
      <section class="card">
        <h2>Practice — Graded Recall &amp; Cloze Ladder</h2>
        <p class="note">Topics automatically escalate from <b>L1 Base MCQs</b> (&lt;60% acc) → <b>L2 Pattern &amp; Statement Traps</b> (60–78%) → <b>L3 Cloze Deletion</b> (&gt;78% or box ≥3). Wrong answers repeat at the end of the set and tomorrow.</p>
        ${recordLine()}
        <h3>Mode</h3><div class="pills">${modes}</div>
        <h3>Papers <small>(none = all 12)</small></h3><div class="pills">${pc}</div>
        <h3>Show</h3><div class="pills">${filters}</div>
        <h3>Framing Pattern <small>(2026 exam archetypes)</small></h3><div class="pills">${pats}</div>
        ${P.mode === 'mcq' || P.mode === 'adaptive' ? `<h3>Difficulty Filter</h3><div class="pills">${diffs}</div>` : ''}
        <h3>How many</h3><div class="pills">${counts}</div>
        <button class="btn primary" data-act="p-start" ${avail ? '' : 'disabled'} ${runOpen() ? '' : 'data-focus'}>Start ${P.count ? Math.min(P.count, avail) : avail} items ▶</button>
        <span class="note"> ${avail} match</span>
      </section>
      <section class="card">
        <h3>Topics <small>(none ticked = all) · ${P.topics.length ? `<a href="#" data-act="p-clear">clear</a>` : ''}</small></h3>
        <div class="topics">${tps || '<p class="note">No topics.</p>'}</div>
      </section>`;
  }

  /* ---------- Quiz & Cloze Runner ---------- */
  let R = loadRun();
  function isClozeId(id) { return typeof id === 'string' && (id.startsWith('clz:') || id.startsWith('clzq:')); }
  function startRun(title, ids, ret) {
    if (!ids.length) { toast('No questions match that selection.'); return; }
    R = { title, ids: ids.slice(), retry: {}, i: 0, ans: {}, perm: {}, clozeUI: {}, start: Date.now(), ret: ret || 'today', requeued: new Set() };
    saveRun();
    go('quiz');
  }
  const runOpen = () => !!(R && R.i < R.ids.length);
  function saveRun() {
    try {
      if (runOpen()) localStorage.setItem(RUN_KEY, JSON.stringify(Object.assign({}, R, { requeued: [...R.requeued] })));
      else localStorage.removeItem(RUN_KEY);
    } catch (e) { volatile = true; }
  }
  function loadRun() {
    try {
      const r = JSON.parse(localStorage.getItem(RUN_KEY));
      if (!isObj(r) || !Array.isArray(r.ids) || !r.ids.length || !Number.isInteger(r.i) || r.i < 0 || !(r.i < r.ids.length)) return null;
      if (!r.ids.every((id) => typeof id === 'string' && (BY[id] || CLOZE_BY[id]))) return null;
      return Object.assign({ retry: {}, ans: {}, perm: {}, clozeUI: {}, ret: 'today', start: Date.now() }, r, { requeued: new Set(Array.isArray(r.requeued) ? r.requeued : []) });
    } catch (e) { return null; }
  }
  function nextQ() { if (!R) return; R.i++; saveRun(); render(); window.scrollTo(0, 0); }
  const resumeCard = () => runOpen() ? `
      <section class="card resume"><h2>Set in progress</h2>
        <p><b>${esc(R.title)}</b> · item ${R.i + 1} of ${R.ids.length}. Progress resumes automatically even after reload.</p>
        <button class="btn primary" data-act="go" data-r="quiz" data-focus>Resume set ▶</button></section>` : '';
  const recordLine = () => `<p class="record"><span>Attempted <b data-s="prAtt"></b>/${Q.length}</span><span>Score <b data-s="prScore"></b><span data-s="prPct"></span></span><span>🔥 Streak <b data-s="prCur"></b> · best <span data-s="prBest"></span></span></p>`;
  function permFor(q, i, store) {
    if (!store[i]) { const idx = q.o.map((_, k) => k); store[i] = q.fixed ? idx : shuffle(idx); }
    return store[i];
  }
  function viewQuiz() {
    if (!R) return viewToday();
    if (R.i >= R.ids.length) return viewSummary();
    const id = R.ids[R.i];
    if (isClozeId(id) && CLOZE_BY[id]) return viewClozeItem(CLOZE_BY[id]);
    const q = BY[id], perm = permFor(q, R.i, R.perm), a = R.ans[R.i];
    const opts = perm.map((orig, k) => {
      let cls = '';
      if (a) cls = orig === q.a ? 'ok' : orig === a.pick ? 'bad' : 'dim';
      return `<button class="opt ${cls}" data-act="pick" data-k="${k}" ${a ? 'disabled' : ''}><span class="k">${L[k]}</span><span>${fmt(q.o[orig])}</span></button>`;
    }).join('');
    const first = Object.keys(R.ans).filter((i) => !R.retry[i]);
    const right = first.filter((i) => R.ans[i].ok).length;
    const badge = q.lvl === 2 ? '<span class="chip l2">L2 Trap</span>' : '<span class="chip l1">L1 Base</span>';
    return `
      <section class="card quiz">
        <div class="qhead"><span>${esc(R.title)} · ${R.i + 1}/${R.ids.length}${R.retry[R.i] ? ' · <b>retry</b>' : ''}</span>
          <span>${right}/${first.length} ✓ · <span data-s="prQuizStreak"></span></span></div>
        ${bar(R.i / R.ids.length)}
        <div class="qmeta"><div class="qmeta-left">${chip(q)}${badge}${patChip(q)}</div><button class="icon flag ${isFlag(q.id) ? 'on' : ''}" data-act="flag" title="Flag for revision (F)">🚩</button></div>
        <div class="qtext">${fmt(q.q)}</div>
        <div class="opts">${opts}</div>
        ${a ? `<div class="expl ${a.ok ? 'ok' : 'bad'}" role="status"><b>${a.ok ? '✓ Correct' : '✗ Answer: ' + L[perm.indexOf(q.a)]}</b> ${fmt(q.e)}</div>${pyqRef(q)}
          <div class="row"><button class="btn primary" data-act="next" data-focus>${R.i + 1 < R.ids.length ? 'Next ▶' : 'Finish'}</button>
          <button class="btn ghost" data-act="end">End set</button></div>`
        : `<div class="row"><span class="note">Keys: 1–4 or A–D to answer · Enter or N for next · F to flag · Esc to end</span><button class="btn ghost" data-act="end">End set</button></div>`}
      </section>`;
  }
  function viewClozeItem(item) {
    const a = R.ans[R.i];
    const ui = R.clozeUI[R.i] || (R.clozeUI[R.i] = { hint: false, fallback: false });
    const first = Object.keys(R.ans).filter((i) => !R.retry[i]);
    const right = first.filter((i) => R.ans[i].ok).length;
    const textHtml = fmt(item.text).replace(/_{3,}/g, a ? `<span class="cloze-blank">${esc(item.answer)}</span>` : '<span class="cloze-blank">?</span>');
    let inputHtml = '';
    if (!a) {
      if (ui.fallback && item.srcId && BY[item.srcId]) {
        const q = BY[item.srcId];
        const perm = permFor(q, R.i, R.perm);
        inputHtml = `<div class="opts" style="margin-top:8px">${perm.map((orig, k) => `<button class="opt" data-act="clz-pick" data-k="${k}"><span class="k">${L[k]}</span><span>${fmt(q.o[orig])}</span></button>`).join('')}</div>
          <p class="sub">Options revealed — correct answer capped at Leitner Box 2 (assisted recall).</p>`;
      } else {
        inputHtml = `<div class="cloze-box">
          <div class="cloze-input-row">
            <input type="text" id="clozeInp" placeholder="Type exact term, article, or name…" autocomplete="off" data-focus>
            <button class="btn primary" data-act="clz-check">Check ↵</button>
          </div>
          <div class="row" style="margin-top:8px">
            <button class="btn sm amber" data-act="clz-hint">Show letter hint</button>
            ${item.srcId && BY[item.srcId] ? `<button class="btn sm" data-act="clz-fb">Show 4 Options (caps Box 2)</button>` : ''}
            <button class="btn sm ghost" data-act="clz-reveal">Reveal answer</button>
          </div>
          ${ui.hint ? `<div class="cloze-hint">${esc(clozeHint(item.answer))}${item.hint ? ` · ${esc(item.hint)}` : ''}</div>` : ''}
        </div>`;
      }
    }
    const explClass = a ? (a.ok ? (a.assisted ? 'warnbox' : 'ok') : 'bad') : '';
    const explHead = a ? (a.ok ? (a.assisted ? '✓ Correct (assisted — Box capped at 2)' : '✓ Exact Active Recall!') : `✗ Answer: ${esc(item.answer)}`) : '';
    return `
      <section class="card quiz">
        <div class="qhead"><span>${esc(R.title)} · ${R.i + 1}/${R.ids.length}${R.retry[R.i] ? ' · <b>retry</b>' : ''}</span>
          <span>${right}/${first.length} ✓ · <span data-s="prQuizStreak"></span></span></div>
        ${bar(R.i / R.ids.length, null, 'amber')}
        <div class="qmeta"><div class="qmeta-left"><span class="chip">${esc(item.p)} · ${esc(item.topic)}</span><span class="chip l3">L3 Cloze</span></div>
          ${item.srcId ? `<button class="icon flag ${isFlag(item.srcId) ? 'on' : ''}" data-act="flag" title="Flag">🚩</button>` : ''}</div>
        <div class="qtext">${textHtml}</div>
        ${inputHtml}
        ${a ? `<div class="expl ${explClass}" role="status"><b>${explHead}</b> ${fmt(item.e)}</div>
          ${item.srcId && BY[item.srcId] ? pyqRef(BY[item.srcId]) : ''}
          <div class="row"><button class="btn primary" data-act="next" data-focus>${R.i + 1 < R.ids.length ? 'Next ▶' : 'Finish'}</button>
          <button class="btn ghost" data-act="end">End set</button></div>`
        : `<div class="row"><span class="note">Type answer and press Enter · Esc to end set</span><button class="btn ghost" data-act="end">End set</button></div>`}
      </section>`;
  }
  function pick(k) {
    if (!R || R.ans[R.i]) return;
    const id = R.ids[R.i];
    if (isClozeId(id)) return submitClozeOption(k);
    const q = BY[id], orig = R.perm[R.i][k];
    if (orig == null) return;
    const ok = orig === q.a;
    R.ans[R.i] = { pick: orig, ok };
    if (!R.retry[R.i]) {
      recordAnswer(q.id, ok);
      grade(q.id, ok);
      if (!ok && !R.requeued.has(q.id)) { R.requeued.add(q.id); R.retry[R.ids.length] = true; R.ids.push(q.id); }
    }
    saveRun();
    render();
  }
  function submitCloze(rawText, revealOnly = false) {
    if (!R || R.ans[R.i]) return;
    const cid = R.ids[R.i], item = CLOZE_BY[cid];
    if (!item) return;
    const ui = R.clozeUI[R.i] || {};
    const ok = !revealOnly && checkCloze(rawText, item.answer, item.aliases);
    const assisted = !!(ui.hint || ui.fallback);
    R.ans[R.i] = { typed: rawText, ok, assisted };
    if (!R.retry[R.i]) {
      recordAnswer(item.srcId || cid, ok);
      gradeCloze(cid, ok, assisted);
      if (!ok && !R.requeued.has(cid)) { R.requeued.add(cid); R.retry[R.ids.length] = true; R.ids.push(cid); }
    }
    saveRun();
    render();
  }
  function submitClozeOption(k) {
    if (!R || R.ans[R.i]) return;
    const cid = R.ids[R.i], item = CLOZE_BY[cid];
    if (!item || !item.srcId || !BY[item.srcId]) return;
    const q = BY[item.srcId], orig = R.perm[R.i][k];
    if (orig == null) return;
    const ok = orig === q.a;
    R.ans[R.i] = { pick: orig, ok, assisted: true };
    if (!R.retry[R.i]) {
      recordAnswer(item.srcId, ok);
      gradeCloze(cid, ok, true);
      if (!ok && !R.requeued.has(cid)) { R.requeued.add(cid); R.retry[R.ids.length] = true; R.ids.push(cid); }
    }
    saveRun();
    render();
  }
  function viewSummary() {
    const first = Object.keys(R.ans).filter((i) => !R.retry[i]);
    const right = first.filter((i) => R.ans[i].ok).length;
    const secs = Math.round((Date.now() - R.start) / 1000);
    const wrong = [...new Set(first.filter((i) => !R.ans[i].ok).map((i) => R.ids[i]))];
    const list = wrong.map((id) => {
      if (isClozeId(id) && CLOZE_BY[id]) {
        const c = CLOZE_BY[id];
        return `<li><span class="chip l3">${esc(c.p)} · L3 Cloze</span><div>${fmt(c.text)}</div><div class="ans">✓ ${esc(c.answer)}</div><div class="note">${fmt(c.e)}</div></li>`;
      }
      const q = BY[id];
      return `<li>${chip(q)}<div>${fmt(q.q)}</div><div class="ans">✓ ${fmt(q.o[q.a])}</div><div class="note">${fmt(q.e)}</div></li>`;
    }).join('');
    return `
      <section class="card">
        <h2>Set complete</h2>
        <div class="hero-num"><span class="big">${first.length ? pct(right / first.length) : '—'}</span><span class="of">${right}/${first.length} first-try correct · ${Math.floor(secs / 60)}m ${secs % 60}s</span></div>
        <p class="note">Shared papers across all active exams have been updated. Projected ${esc(activeExamObj().short)}: <b>${Math.round(projectedTotal())} / ${activeExamObj().totalMax}</b>.</p>
        <div class="row">${wrong.length ? `<button class="btn primary" data-act="retry-wrong">Retry ${wrong.length} missed</button>` : ''}
          <button class="btn" data-act="go" data-r="${R.ret}">Done</button></div>
      </section>
      ${wrong.length ? `<section class="card"><h2>Revise these</h2><ol class="rev">${list}</ol></section>` : ''}`;
  }

  /* ---------- Mock Exam (exam-specific blueprint, negative marking & pacing) ---------- */
  const MK = { paper: 'ALL', n: 50, neg: null, negRate: null, examPreset: '', group: '' };
  let M = null;
  function blueprintAllocate(ex, n, groupKey) {
    if (!ex || !Array.isArray(ex.groups) || !ex.groups.length) return [];
    if (groupKey) {
      const g = ex.groups.find((x) => x.k === groupKey);
      return g ? [{ g, count: n }] : [];
    }
    const tot = ex.groups.reduce((s, g) => s + (g.max || 1), 0) || 1;
    const raw = ex.groups.map((g, idx) => {
      const exact = n * ((g.max || 1) / tot);
      return { g, idx, count: Math.floor(exact), rem: exact - Math.floor(exact) };
    });
    let left = n - raw.reduce((s, r) => s + r.count, 0);
    raw.slice().sort((a, b) => b.rem - a.rem || a.idx - b.idx).forEach((r) => {
      if (left > 0) { r.count++; left--; }
    });
    return raw.filter((r) => r.count > 0).map(({ g, count }) => ({ g, count }));
  }
  function sampleBlueprintMock(ex, n, groupKey) {
    const plan = blueprintAllocate(ex, n, groupKey);
    const used = new Set();
    const ids = [];
    const groupMap = {};
    const qWeight = (q) => (q.w || 1) * (isDue(q.id) ? 1.4 : isSeen(q.id) ? 1 : 1.25);
    plan.forEach(({ g, count }) => {
      const validPapers = g.papers.filter((p) => Q.some((q) => q.p === p));
      if (!validPapers.length) return;
      const byP = {};
      validPapers.forEach((p) => { byP[p] = Q.filter((q) => q.p === p && !used.has(q.id)); });
      const basePerP = Math.floor(count / validPapers.length);
      let rem = count - basePerP * validPapers.length;
      const picks = [];
      validPapers.forEach((p, idx) => {
        const want = basePerP + (idx < rem ? 1 : 0);
        const take = sample(byP[p], Math.min(want, byP[p].length), qWeight);
        take.forEach((q) => { used.add(q.id); picks.push(q.id); });
      });
      if (picks.length < count) {
        const extra = Q.filter((q) => g.papers.includes(q.p) && !used.has(q.id));
        sample(extra, Math.min(count - picks.length, extra.length), qWeight).forEach((q) => { used.add(q.id); picks.push(q.id); });
      }
      picks.forEach((id) => { ids.push(id); groupMap[id] = g.k; });
    });
    if (ids.length < n && !groupKey) {
      const rest = Q.filter((q) => ex.papers.includes(q.p) && !used.has(q.id));
      sample(rest, Math.min(n - ids.length, rest.length), qWeight).forEach((q) => {
        used.add(q.id); ids.push(q.id);
        const owner = ex.groups.find((g) => g.papers.includes(q.p));
        if (owner) groupMap[q.id] = owner.k;
      });
    }
    return { ids, groupMap };
  }
  function viewMock() {
    const exPresets = allExams().map((e) => `<button class="pill ${MK.examPreset === e.id ? 'on' : ''}" data-act="m-preset" data-e="${esc(e.id)}">${esc(e.short)} <small>${safeNegLabel(e.neg)} · ${e.spq}s</small></button>`).join('');
    const selEx = MK.examPreset ? examById(MK.examPreset) : null;
    let bpHtml = '';
    if (selEx && MK.paper === 'ALL') {
      const tot = selEx.groups.reduce((s, g) => s + (g.max || 1), 0) || 1;
      const gPills = [['', 'Full Blueprint (weighted)'], ...selEx.groups.map((g) => [g.k, `${g.name.replace(/\s*\([^)]*\)/g, '').replace(/\s+/g, ' ').trim()} (${pct((g.max || 1) / tot)})`])]
        .map(([k, l]) => `<button class="pill ${MK.group === k ? 'on' : ''}" data-act="m-group" data-g="${esc(k)}">${esc(l)}</button>`).join('');
      const alloc = blueprintAllocate(selEx, MK.n, MK.group);
      const preview = alloc.map(({ g, count }) => `<b>${esc(g.k)}</b>: ${count}`).join(' · ');
      bpHtml = `<h3>Blueprint / Section</h3><div class="pills">${gPills}</div><p class="sub">${MK.n} Qs blueprint → ${preview}</p>`;
    }
    const ps = [['ALL', selEx ? 'Use exam blueprint' : 'All active papers (weighted)'], ...Object.keys(PAPERS).map((p) => [p, PAPERS[p].short])]
      .map(([k, l]) => `<button class="pill ${MK.paper === k ? 'on' : ''}" data-act="m-paper" data-p="${k}">${esc(l)}</button>`).join('');
    const ns = [20, 25, 50, 100].map((n) => `<button class="pill ${MK.n === n ? 'on' : ''}" data-act="m-n" data-n="${n}">${n}</button>`).join('');
    const curRate = MK.negRate != null ? MK.negRate : (MK.neg === false ? 0 : (S.set.neg ? 1 / 3 : 0));
    const rates = [[0, 'No negative (0)'], [0.25, '−¼ (NABARD / RBI Gr B / MPSC)'], [1 / 3, '−⅓ (RBI Gr A / UPSC / ASRB)'], [0.5, '−½']]
      .map(([r, l]) => `<button class="pill ${Math.abs(curRate - r) < 0.01 ? 'on' : ''}" data-act="m-rate" data-r="${r}">${l}</button>`).join('');
    return `
      <section class="card">
        <h2>Timed Mock Exam</h2>
        <p class="note">Simulates exam-hall recall with zero feedback until submission. Pick an exam preset to auto-apply its <b>section-weighted mark blueprint</b>, negative marking, and timer pacing — or drill a single section.</p>
        <h3>Exam Preset</h3><div class="pills">${exPresets}</div>
        ${bpHtml}
        <h3>Paper Pool</h3><div class="pills">${ps}</div>
        <h3>Questions</h3><div class="pills">${ns}</div>
        <h3>Negative Marking</h3><div class="pills">${rates}</div>
        <button class="btn primary" data-act="m-start" data-focus>Start Mock ▶</button>
      </section>
      ${S.mocks.length ? `<section class="card"><h2>Recent Mocks</h2><div class="tablewrap"><table><thead><tr><th>Date</th><th>Scope</th><th>Score</th><th>Accuracy</th><th>Time</th></tr></thead><tbody id="mockHist"></tbody></table></div></section>` : ''}`;
  }
  function startMock(overrideOpts) {
    const o = overrideOpts || {};
    const exId = o.examId || (MK.examPreset && MK.paper === 'ALL' ? MK.examPreset : '');
    const ex = exId ? examById(exId) : null;
    const grpKey = o.groupKey !== undefined ? o.groupKey : (ex && !o.examId ? MK.group : '');
    const grpObj = ex && grpKey ? ex.groups.find((g) => g.k === grpKey) : null;
    const label = o.label || (ex ? `${ex.short}${grpObj ? ' · ' + grpObj.k : ''}` : (MK.paper === 'ALL' ? 'Mixed' : MK.paper));
    const n = o.n || MK.n;
    const negRate = o.negRate != null ? o.negRate : (MK.negRate != null ? MK.negRate : (MK.neg === false ? 0 : (S.set.neg ? 1 / 3 : 0)));
    const spq = o.spq || (ex ? ex.spq : S.set.spq);
    let ids = [];
    let groupMap = null;
    if (ex) {
      const bp = sampleBlueprintMock(ex, n, grpKey);
      ids = bp.ids;
      groupMap = bp.groupMap;
    } else if (MK.paper === 'ALL') {
      const written = scopePapers().filter((p) => p !== 'PT');
      const tot = written.reduce((s, p) => s + (PAPERS[p] ? PAPERS[p].max : 100), 0);
      written.forEach((p) => { ids = ids.concat(shuffle(Q.filter((q) => q.p === p)).slice(0, Math.round(n * (PAPERS[p].max / tot))).map((q) => q.id)); });
      const have = new Set(ids);
      ids = ids.concat(shuffle(Q.filter((q) => written.includes(q.p) && !have.has(q.id))).slice(0, Math.max(0, n - ids.length)).map((q) => q.id)).slice(0, n);
    } else {
      ids = sample(Q.filter((q) => q.p === MK.paper), n, (q) => q.topic.w).map((q) => q.id);
    }
    if (!ids.length) { toast('No questions for that selection.'); return; }
    ids = shuffle(ids);
    M = { ids, perm: {}, pick: {}, mark: {}, i: 0, neg: negRate > 0, negRate, label, examId: ex ? ex.id : '', groupKey: grpKey || '', groupMap, start: Date.now(), end: Date.now() + ids.length * spq * 1000, done: false };
    go('exam');
  }
  function startTimer() {
    clearInterval(timer);
    const tick = () => {
      const el = $('#timer'); if (!M || M.done) { clearInterval(timer); timer = null; return; }
      const left = Math.max(0, Math.round((M.end - Date.now()) / 1000));
      if (el) { el.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; el.classList.toggle('low', left < 60); }
      if (!left) submitMock(true);
    };
    tick(); timer = setInterval(tick, 1000);
  }
  function viewExam() {
    if (!M) return viewMock();
    if (M.done) return viewMockResult();
    const q = BY[M.ids[M.i]], perm = permFor(q, M.i, M.perm), p = M.pick[M.i];
    const opts = perm.map((orig, k) => `<button class="opt ${p === orig ? 'sel' : ''}" data-act="m-pick" data-k="${k}"><span class="k">${L[k]}</span><span>${fmt(q.o[orig])}</span></button>`).join('');
    const pal = M.ids.map((_, i) => `<button class="cell ${M.pick[i] != null ? 'done' : ''} ${M.mark[i] ? 'mk' : ''} ${i === M.i ? 'cur' : ''}" data-act="m-go" data-i="${i}">${i + 1}</button>`).join('');
    const answered = Object.keys(M.pick).length;
    const secBadge = M.groupMap && M.groupMap[q.id] ? ` <span class="chip">${esc(M.groupMap[q.id])}</span>` : '';
    return `
      <section class="card quiz">
        <div class="qhead"><span>Mock · ${esc(M.label)} · ${M.i + 1}/${M.ids.length} · ${answered} answered · ${safeNegLabel(M.negRate)}</span><span class="timer" id="timer">--:--</span></div>
        <div class="qmeta">${chip(q)}${secBadge}<button class="icon flag ${M.mark[M.i] ? 'on' : ''}" data-act="m-mark" title="Mark for review (M)">🔖</button></div>
        <div class="qtext">${fmt(q.q)}</div>
        <div class="opts">${opts}</div>
        <div class="row"><button class="btn" data-act="m-prev" ${M.i ? '' : 'disabled'}>◀ Prev</button>
          <button class="btn primary" data-act="m-next" data-focus>${M.i + 1 < M.ids.length ? 'Next ▶' : 'Review palette'}</button>
          <button class="btn ghost" data-act="m-clear">Clear</button>
          <button class="btn danger" data-act="m-submit">Submit</button></div>
        <details class="palette" ${M.i + 1 === M.ids.length ? 'open' : ''}><summary>Question palette</summary><div class="cells">${pal}</div></details>
      </section>`;
  }
  function submitMock(auto) {
    if (!M || M.done) return;
    if (!auto && !confirm(`Submit now? ${M.ids.length - Object.keys(M.pick).length} unanswered.`)) return;
    let c = 0, w = 0;
    M.ids.forEach((id, i) => {
      if (M.pick[i] == null) return;
      const ok = M.pick[i] === BY[id].a; ok ? c++ : w++; grade(id, ok);
    });
    const u = M.ids.length - c - w;
    const rate = M.negRate || 0;
    M.done = true;
    M.res = { d: today(), p: M.label, n: M.ids.length, c, w, u, sc: c - w * rate, neg: rate, secs: Math.round((Math.min(Date.now(), M.end) - M.start) / 1000) };
    S.mocks.push(M.res); if (S.mocks.length > 50) S.mocks.shift(); save();
    if (auto) toast('Time up — mock submitted.');
    render();
  }
  function viewMockResult() {
    const r = M.res, byT = {}, byG = {}, byPat = {};
    const ex = M.examId ? examById(M.examId) : null;
    M.ids.forEach((id, i) => {
      const q = BY[id], k = q.topic.key, ok = M.pick[i] === q.a, att = M.pick[i] != null;
      const e = byT[k] || (byT[k] = { t: q.topic, n: 0, c: 0 });
      e.n++; if (ok) e.c++;
      if (M.groupMap && M.groupMap[id] && ex) {
        const gk = M.groupMap[id];
        const gObj = ex.groups.find((g) => g.k === gk);
        if (gObj) {
          const ge = byG[gk] || (byG[gk] = { g: gObj, n: 0, c: 0, w: 0 });
          ge.n++; if (ok) ge.c++; else if (att) ge.w++;
        }
      }
      const pk = q.pat || 'core_fact';
      const pe = byPat[pk] || (byPat[pk] = { k: pk, n: 0, c: 0, w: 0 });
      pe.n++; if (ok) pe.c++; else if (att) pe.w++;
    });
    const rows = Object.values(byT).sort((a, b) => a.c / a.n - b.c / b.n).map((e) => `<tr><td>${esc(e.t.p)} · ${esc(e.t.t)}</td><td>${e.c}/${e.n}</td><td>${pct(e.c / e.n)}</td></tr>`).join('');
    const grpRows = Object.values(byG).map((ge) => {
      const sc = ge.c - ge.w * (r.neg || 0);
      const tgt = ge.n * (ge.g.target / (ge.g.max || 1));
      return `<tr><td><b>${esc(ge.g.k)}</b> · ${esc(ge.g.name.split('(')[0].trim())}</td><td>${sc.toFixed(2)} / ${ge.n}</td><td>${tgt.toFixed(1)}</td><td>${pct(ge.c / ge.n)}</td></tr>`;
    }).join('');
    const patSorted = Object.values(byPat).sort((a, b) => a.c / a.n - b.c / b.n);
    const weakPat = patSorted.find((p) => p.c < p.n);
    const patRows = patSorted.map((pe) => {
      const meta = PATTERN_BY[pe.k] || { label: pe.k, tip: '' };
      return `<tr><td><b>${esc(meta.label)}</b><div class="sub">${esc(meta.tip)}</div></td><td>${pe.c}/${pe.n}</td><td>${pct(pe.c / pe.n)}</td></tr>`;
    }).join('');
    const drag = r.neg > 0 ? r.w * r.neg : 0;
    const breakeven = r.neg > 0 ? r.neg / (1 + r.neg) : 0;
    const dragHtml = r.neg > 0
      ? `<p class="sub">Penalty drag: <b>−${drag.toFixed(2)} marks</b> (${r.w} wrong × ${safeNegLabel(r.neg)}). Breakeven accuracy: <b>${pct(breakeven)}</b> — skip blind guesses where fewer than 2 options are eliminated.</p>`
      : '';
    const miss = M.ids.map((id, i) => [BY[id], M.pick[i]]).filter(([q, p]) => p !== q.a).map(([q, p]) =>
      `<li>${chip(q)} ${patChip(q)}<div>${fmt(q.q)}</div>${p != null ? `<div class="yours">✗ You: ${fmt(q.o[p])}</div>` : '<div class="yours">— Not answered</div>'}<div class="ans">✓ ${fmt(q.o[q.a])}</div><div class="note">${fmt(q.e)}</div></li>`).join('');
    return `
      <section class="card">
        <h2>Mock Result — ${esc(r.p)}</h2>
        <div class="hero-num"><span class="big">${r.sc.toFixed(2)}</span><span class="of">/ ${r.n} (${safeNegLabel(r.neg)})</span></div>
        <p>${r.c} correct · ${r.w} wrong · ${r.u} unanswered · accuracy ${r.c + r.w ? pct(r.c / (r.c + r.w)) : '—'} · ${Math.floor(r.secs / 60)}m ${r.secs % 60}s</p>
        ${dragHtml}
        <div class="row">${miss ? '<button class="btn primary" data-act="m-retry">Practise missed ▶</button>' : ''}${weakPat ? `<button class="btn" data-act="m-retry-pat" data-pat="${esc(weakPat.k)}">Drill ${esc((PATTERN_BY[weakPat.k] || {}).short || weakPat.k)} traps ▶</button>` : ''}<button class="btn" data-act="m-new">New mock</button></div>
      </section>
      ${grpRows ? `<section class="card"><h2>By Exam Section / Blueprint</h2><div class="tablewrap"><table><thead><tr><th>Section</th><th>Net Score</th><th>Target</th><th>Raw %</th></tr></thead><tbody>${grpRows}</tbody></table></div></section>` : ''}
      ${patRows ? `<section class="card"><h2>By Framing Archetype (weakest first)</h2><div class="tablewrap"><table><thead><tr><th>Archetype &amp; Counter-Tactic</th><th>Score</th><th>%</th></tr></thead><tbody>${patRows}</tbody></table></div></section>` : ''}
      <section class="card"><h2>By Topic (weakest first)</h2><div class="tablewrap"><table><thead><tr><th>Topic</th><th>Score</th><th>%</th></tr></thead><tbody>${rows}</tbody></table></div></section>
      ${miss ? `<section class="card"><h2>Review</h2><ol class="rev">${miss}</ol></section>` : ''}`;
  }

  /* ---------- PYQ Explorer (#pyq) ---------- */
  const PQ = { exam: '', paper: '', only: false, q: '', open: new Set(), limit: 100 };
  const pyqRow = (x, label) => {
    const m = x.ids.length ? x.ids.reduce((s, id) => s + mastery(id), 0) / x.ids.length : 0;
    return `<li><div class="pyqhead"><b>${esc(label ? pyqLabel(x) : x.qno)}</b>${!label && x.m ? ` <span class="note">${x.m} m</span>` : ''}${x.kind === 't' ? ' <span class="chip">topic</span>' : ''}
      <span class="pyqcount ${x.ids.length >= PYQ_TARGET ? 'full' : ''}">${x.ids.length ? `${x.ids.length} MCQs · ${pct(m)}` : 'no MCQs yet'}</span></div>
      <div>${fmt(x.text)}</div>
      <div class="btns" style="margin-top:6px">${x.ids.length ? `<button class="btn sm" data-act="pyq-drill" data-id="${esc(x.id)}">Drill ▶</button>` : ''}
      <button class="btn sm amber" data-act="pyq-write" data-id="${esc(x.id)}">Write Timed Answer ✍️</button></div></li>`;
  };
  function viewPyq() {
    const covered = PYQ_LIST.filter((x) => x.ids.length >= PYQ_TARGET).length;
    const linked = new Set(PYQ_LIST.flatMap((x) => x.ids)).size;
    const needle = PQ.q.trim().toLowerCase();
    const list = PYQ_LIST.filter((x) => (!PQ.exam || x.exam === PQ.exam) && (!PQ.paper || x.paper === PQ.paper) && (!PQ.only || x.ids.length)
      && (!needle || (x.text + ' ' + x.mt + ' ' + x.exam + ' ' + x.year).toLowerCase().includes(needle)));
    let body;
    if (needle) {
      const xs = list.slice().sort((x, y) => y.year - x.year).slice(0, PQ.limit);
      body = `<section class="card"><p class="note">${list.length} PYQs match "${esc(PQ.q)}" (newest first).</p>
        <ol class="rev">${xs.map((x) => pyqRow(x, true)).join('')}</ol>${list.length > PQ.limit ? '<button class="btn" data-act="pq-more">Show more</button>' : ''}</section>`;
    } else {
      const groups = {};
      list.forEach((x) => { const k = `${x.exam} ${x.year} ${x.paper}`; (groups[k] = groups[k] || []).push(x); });
      const order = Object.keys(groups).sort((a, b) => { const [ea, ya, pa] = a.split(' '), [eb, yb, pb] = b.split(' '); return yb - ya || eb.localeCompare(ea) || pa.localeCompare(pb); });
      body = order.map((k) => {
        const xs = groups[k], ids = [...new Set(xs.flatMap((x) => x.ids))], done = xs.filter((x) => x.ids.length >= PYQ_TARGET).length;
        const [exam, year, paper] = k.split(' '), open = PQ.open.has(k);
        return `<details class="card pyqgroup" ${open ? 'open' : ''}><summary data-act="pq-open" data-k="${esc(k)}"><b>${esc(exam)} ${esc(year)} · ${esc(PAPERS[paper] ? PAPERS[paper].name : paper)}</b>
          <span class="note">${xs.length} PYQs · ${done} with ${PYQ_TARGET}+ MCQs</span></summary>
          ${open ? `${ids.length ? `<button class="btn primary" data-act="pyq-paper" data-k="${esc(k)}">Drill all ${ids.length} MCQs of this paper ▶</button>` : ''}
          <ol class="rev">${xs.map((x) => pyqRow(x, false)).join('')}</ol>` : ''}</details>`;
      }).join('');
    }
    const exams = [['', 'Both exams'], ['IFoS', 'IFoS'], ['CSE', 'CSE']].map(([v, l]) => `<button class="pill ${PQ.exam === v ? 'on' : ''}" data-act="pq-exam" data-v="${v}">${l}</button>`).join('');
    const papers = [['', 'All'], ['H1', 'History I'], ['H2', 'History II'], ['B1', 'Botany I'], ['B2', 'Botany II'], ['A1', 'Agri I'], ['A2', 'Agri II']].map(([v, l]) => `<button class="pill ${PQ.paper === v ? 'on' : ''}" data-act="pq-paper" data-v="${v}">${l}</button>`).join('');
    const years = PYQ_LIST.length ? `${Math.min(...PYQ_LIST.map((x) => x.year))}–${Math.max(...PYQ_LIST.map((x) => x.year))}` : '';
    return `
      <section class="card">
        <h2>PYQ Coverage (${years})</h2>
        <div class="hero-num"><span class="big">${covered}</span><span class="of">/ ${PYQ_LIST.length} PYQs have ${PYQ_TARGET}+ MCQs · ${linked} linked MCQs</span></div>
        ${bar(PYQ_LIST.length ? covered / PYQ_LIST.length : 0)}
        <p class="note">Includes CSE & IFoS Botany/Agriculture plus 64 newly added CSE History Optional I & II PYQs. Tap <b>Write Timed Answer</b> to open any PYQ straight in the Mains Writer.</p>
        <input type="search" id="pqq" placeholder="Search PYQs… e.g. Dholavira, Mansabdari, Kranz, heterosis" value="${esc(PQ.q)}">
        <h3>Exam</h3><div class="pills">${exams}</div>
        <h3>Paper</h3><div class="pills">${papers}</div>
        <label class="check"><input type="checkbox" data-act="pq-only" ${PQ.only ? 'checked' : ''}> Only PYQs that already have MCQs</label>
      </section>
      ${body || '<p class="card note">No PYQs match.</p>'}`;
  }

  /* ---------- Mains Descriptive & Syllabus Studio (#mains) ---------- */
  const MS = { group: 'ALL', q: '', active: null, draft: '', mins: 10, left: 600, running: false, checks: [false, false, false, false, false, false] };
  function startMainsTimer() {
    clearInterval(mainsTimer);
    mainsTimer = setInterval(() => {
      if (!MS.running) { clearInterval(mainsTimer); mainsTimer = null; return; }
      MS.left = Math.max(0, MS.left - 1);
      const el = $('#mainsTimer');
      if (el) { el.textContent = `${Math.floor(MS.left / 60)}:${String(MS.left % 60).padStart(2, '0')}`; el.classList.toggle('low', MS.left < 60); }
      if (!MS.left) { MS.running = false; clearInterval(mainsTimer); mainsTimer = null; toast('Mains writing timer finished!'); }
    }, 1000);
  }
  function openMainsUnit(unit) {
    MS.active = unit;
    MS.draft = '';
    MS.mins = unit.minutes || 10;
    MS.left = MS.mins * 60;
    MS.running = false;
    MS.checks = [false, false, false, false, false, false];
    go('mains');
  }
  function mainsStatusText(wc, u, hits, kwsLen) {
    const tgt = (u && u.words) || 250;
    const secs = Math.max(0, MS.mins * 60 - MS.left);
    const wpm = secs >= 15 && wc > 0 ? Math.round((wc / secs) * 60) : 0;
    const lo = Math.round(tgt * 0.85), hi = Math.round(tgt * 1.15);
    const band = wc === 0 ? '' : wc > hi ? ' (⚠ over limit)' : wc >= lo ? ' (✓ on target)' : ` (need ~${lo - wc}+ more)`;
    return `${wc}/${tgt}w${band}${wpm ? ` · ${wpm} WPM` : ''} · ${hits}/${kwsLen} keywords`;
  }
  function viewMains() {
    if (MS.active) {
      const u = MS.active;
      const draftLower = MS.draft.toLowerCase();
      const kws = u.keywords || [];
      const hits = kws.filter((k) => draftLower.includes(k.toLowerCase().split(' ')[0]));
      const wc = MS.draft.trim() ? MS.draft.trim().split(/\s+/).length : 0;
      const rub = RUBRIC_DIMS.map((d, idx) => `<label class="check" style="margin:0"><input type="checkbox" data-act="ms-rub" data-i="${idx}" ${MS.checks[idx] ? 'checked' : ''}><span>${esc(d)}</span></label>`).join('');
      const kwHtml = kws.map((k) => {
        const needle = k.toLowerCase().split(' ')[0];
        return `<span class="chip ${draftLower.includes(needle) ? 'ok' : ''}" data-kw="${esc(needle)}">${esc(k)}</span>`;
      }).join('');
      const mVal = readiness(u.p);
      return `
        <section class="card mains-writer">
          <div class="split"><h2>✍️ Mains Timed Writer — ${esc(u.group || u.p)}</h2><button class="btn sm ghost" data-act="ms-back">← All Topics</button></div>
          <div class="qmeta-left" style="margin-bottom:8px">
            <span class="chip">${esc(u.p)}</span>
            <span class="chip ${mVal >= 0.7 ? 'ok' : 'l3'}">${mVal >= 0.7 ? '70% Recall Gate Ready' : `Recognition ${pct(mVal)} (<70% advisory)`}</span>
            ${u.marks ? `<span class="chip">${u.marks} marks · target ${u.words || 250}w</span>` : ''}
          </div>
          <div class="card-sub"><b>Prompt:</b> ${fmt(u.sample_prompt || u.title)}</div>
          <div class="row">
            <span class="timer" id="mainsTimer" style="font-size:1.25rem">${Math.floor(MS.left / 60)}:${String(MS.left % 60).padStart(2, '0')}</span>
            <button class="btn sm ${MS.running ? 'amber' : 'primary'}" data-act="ms-toggle">${MS.running ? 'Pause Timer' : 'Start Timer'}</button>
            <button class="btn sm" data-act="ms-dur" data-m="10">10m</button>
            <button class="btn sm" data-act="ms-dur" data-m="15">15m</button>
            <button class="btn sm" data-act="ms-dur" data-m="20">20m</button>
            <span class="note" id="mainsWc">${mainsStatusText(wc, u, hits.length, kws.length)}</span>
          </div>
          <textarea id="mainsDraft" placeholder="Draft your structured answer here (intro → subheadings → examples/data/historians → diagram note → conclusion)…">${esc(MS.draft)}</textarea>
          ${kws.length ? `<h3>Keyword & Example Highlighter</h3><div class="kw-list">${kwHtml}</div>` : ''}
          ${u.diagrams && u.diagrams.length ? `<div class="pyqref"><b>Diagram / Map Checklist:</b> ${u.diagrams.map(esc).join(' · ')}</div>` : ''}
          ${u.angles && u.angles.length ? `<div class="pyqref"><b>Argument / Historiographical Angles:</b> ${u.angles.map(esc).join(' · ')}</div>` : ''}
          ${u.model_answer ? `<details class="pyqmore" style="margin-top:10px"><summary>Model outline</summary><p class="note">${fmt(u.model_answer)}</p></details>` : ''}
          <h3>6-Dimension UPSC Self-Evaluation Rubric</h3>
          <div class="rubric-grid">${rub}</div>
          <div class="row"><button class="btn primary" id="msSaveBtn" data-act="ms-save">Save Attempt (${MS.checks.filter(Boolean).length}/6)</button><button class="btn ghost" data-act="ms-back">Cancel</button></div>
        </section>`;
    }

    const groups = ['ALL', ...new Set(SYLLABUS.map((u) => u.group))];
    const gPills = groups.map((g) => `<button class="pill ${MS.group === g ? 'on' : ''}" data-act="ms-group" data-g="${esc(g)}">${g === 'ALL' ? `All (${SYLLABUS.length})` : esc(g)}</button>`).join('');
    const needle = MS.q.trim().toLowerCase();
    const list = SYLLABUS.filter((u) => (MS.group === 'ALL' || u.group === MS.group)
      && (!needle || (u.title + ' ' + u.group + ' ' + (u.examples || []).join(' ') + ' ' + (u.value_additions || []).join(' ')).toLowerCase().includes(needle)));

    const cards = list.slice(0, 45).map((u) => {
      const mVal = readiness(u.p);
      return `<div class="mains-item">
        <div class="split"><b>${esc(u.title)}</b><span class="chip ${mVal >= 0.7 ? 'ok' : 'l1'}">${esc(u.p)} · ${pct(mVal)}</span></div>
        <div class="sub">${esc(u.group)} · ${u.value_additions && u.value_additions.length ? `Value-add: ${esc(u.value_additions.slice(0, 2).join(' · '))}` : ''}</div>
        ${u.examples && u.examples.length ? `<div class="sub">Examples: ${esc(u.examples.slice(0, 3).join(' · '))}</div>` : ''}
        <div class="btns" style="margin-top:8px">
          <button class="btn sm primary" data-act="ms-open" data-id="${esc(u.id)}">Write Timed Answer ✍️</button>
          <button class="btn sm" data-act="ms-drill-p" data-p="${esc(u.p)}">Drill ${esc(u.p)} MCQs</button>
        </div>
      </div>`;
    }).join('');

    const recentAttempts = S.mains.slice(-10).reverse();
    const draftLogs = recentAttempts.filter((a) => a.text && a.text.trim()).map((a) => {
      const wpm = a.secs >= 15 && a.words > 0 ? `${Math.round((a.words / a.secs) * 60)} WPM · ` : '';
      return `<details class="pyqmore" style="margin-top:6px"><summary>${dateOf(a.d)} · <b>${esc(a.p)}</b> · ${esc(a.topic.slice(0, 52))} (${a.words}w · ${wpm}${a.score}/6)</summary><p class="note" style="white-space:pre-wrap;margin-top:6px">${esc(a.text)}</p></details>`;
    }).join('');
    const hist = S.mains.length ? `<section class="card"><h2>Saved Mains Attempts (${S.mains.length})</h2>
      <div class="tablewrap"><table><thead><tr><th>Date</th><th>Paper</th><th>Topic</th><th>Words</th><th>Time / WPM</th><th>Keywords</th><th>Rubric</th></tr></thead><tbody>
      ${recentAttempts.map((a) => {
        const wpm = a.secs >= 15 && a.words > 0 ? `${Math.round(a.secs / 60)}m · ${Math.round((a.words / a.secs) * 60)} wpm` : (a.secs ? `${Math.round(a.secs / 60)}m` : '—');
        return `<tr><td>${dateOf(a.d)}</td><td>${esc(a.p)}</td><td>${esc(a.topic.slice(0, 42))}</td><td>${a.words}</td><td>${wpm}</td><td>${a.kwHit}/${a.kwTotal}</td><td>${a.score}/6</td></tr>`;
      }).join('')}
      </tbody></table></div>${draftLogs ? `<h3 style="margin-top:12px">Review Saved Drafts</h3>${draftLogs}` : ''}</section>` : '';

    return `
      <section class="card">
        <h2>Mains Descriptive &amp; Syllabus Studio</h2>
        <p class="note">Unified repository of <b>${SYLLABUS.length}</b> units: 61 CSE GS I–IV, 32 History Optional I–II, 10 IFoS Botany/Agriculture Recall Ladder modules, plus <b>${Math.max(0, SYLLABUS.length - 103)}</b> RBI Grade A Paper-II (Essays/Précis), NABARD Phase-II (ARD/ESI/Agrovoltaics), &amp; English prompts. Includes the 70% Recognition Gate advisory.</p>
        <input type="search" id="msq" placeholder="Search syllabus… e.g. Ashoka, Mansabdari, soil, PMKSY, ethics, CBDC" value="${esc(MS.q)}" style="width:100%;margin-bottom:8px">
        <div class="pills">${gPills}</div>
      </section>
      <section class="card"><div class="mains-grid">${cards || '<p class="note">No units match.</p>'}</div></section>
      ${hist}`;
  }

  /* ---------- Stats (#stats) ---------- */
  function activitySvg() {
    const t = today(), days = Array.from({ length: 14 }, (_, i) => t - 13 + i);
    const vals = days.map((d) => S.days[d] || [0, 0]), max = Math.max(10, ...vals.map((v) => v[0]));
    const W = 560, H = 140, pad = 22, bw = (W - pad) / 14;
    const bars = days.map((d, i) => {
      const [n, c] = vals[i], h = (n / max) * (H - pad - 8), x = pad + i * bw + 3, y = H - pad - h;
      return `<g><title>${dateOf(d)}: ${n} answered, ${c} correct${n ? ' (' + pct(c / n) + ')' : ''}</title>
        <rect class="hit" x="${x - 3}" y="0" width="${bw}" height="${H - pad}"></rect>
        ${n ? `<rect class="b" x="${x}" y="${y}" width="${bw - 6}" height="${h}" rx="4"></rect>` : ''}
        <text x="${x + (bw - 6) / 2}" y="${H - 6}" text-anchor="middle">${dateOf(d).slice(8)}</text></g>`;
    }).join('');
    return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="Questions answered per day, last 14 days">
      <line class="ax" x1="${pad}" x2="${W}" y1="${H - pad}" y2="${H - pad}"></line>
      <text x="0" y="12" class="lbl">${max}</text>${bars}</svg>`;
  }
  function viewStats() {
    const ex = activeExamObj();
    const groups = ex.groups.map((gr) => {
      const p = examGroupScore(gr);
      const ps = gr.papers.map((pk) => {
        const ids = Q.filter((q) => q.p === pk).map((q) => q.id), seen = ids.filter(isSeen).length;
        const rr = ids.reduce((s, id) => { const r = rec(id); return r ? [s[0] + r[2], s[1] + r[3]] : s; }, [0, 0]);
        return `<div class="sub">${esc(PAPERS[pk].name)}: readiness ${pct(readiness(pk))} · seen ${seen}/${ids.length} · acc ${rr[0] ? pct(rr[1] / rr[0]) : '—'}</div>`;
      }).join('');
      return `<div class="grow"><div class="gl"><b>${esc(gr.name)}</b><span data-s-stat-target="${esc(gr.k)}"></span></div>${bar(p / gr.max, gr.target / gr.max)}${ps}</div>`;
    }).join('');
    const tops = TOPICS.filter((t) => t.ids.length).map((t) => {
      const seen = t.ids.filter(isSeen).length;
      const rr = t.ids.reduce((s, id) => { const r = rec(id); return r ? [s[0] + r[2], s[1] + r[3]] : s; }, [0, 0]);
      return { t, m: topicMastery(t), seen, st: topicStage(t), acc: rr[0] ? rr[1] / rr[0] : null };
    }).sort((a, b) => a.m - b.m || b.t.w - a.t.w);
    const trows = tops.slice(0, 120).map((x) => `<tr><td><a href="#" data-act="topic" data-k="${esc(x.t.key)}">${esc(x.t.p)} · ${esc(x.t.t)}</a></td><td>${stageBadge(x.st)}</td><td>${'★'.repeat(x.t.w)}</td><td>${x.seen}/${x.t.ids.length}</td><td>${x.acc == null ? '—' : pct(x.acc)}</td><td>${pct(x.m)}</td></tr>`).join('');
    const tot = examProjected(ex);
    const activeSet = new Set(scopePapers());
    const patRows = PATTERNS.map((pt) => {
      const qs = Q.filter((q) => activeSet.has(q.p) && q.pat === pt.key);
      const seen = qs.filter((q) => isSeen(q.id)).length;
      const rr = qs.reduce((s, q) => { const r = rec(q.id); return r ? [s[0] + r[2], s[1] + r[3]] : s; }, [0, 0]);
      const m = qs.length ? qs.reduce((s, q) => s + mastery(q.id), 0) / qs.length : 0;
      return { pt, n: qs.length, seen, acc: rr[0] ? rr[1] / rr[0] : null, m };
    }).filter((x) => x.n > 0).sort((a, b) => (a.acc == null ? -1 : a.acc) - (b.acc == null ? -1 : b.acc) || a.m - b.m);
    const patTable = patRows.map((x) => `<tr><td><b>${esc(x.pt.label)}</b><div class="sub">${esc(x.pt.tip)}</div></td><td>${x.seen}/${x.n}</td><td>${x.acc == null ? '—' : pct(x.acc)}</td><td>${pct(x.m)}</td><td><button class="btn sm" data-act="pat-drill" data-pat="${esc(x.pt.key)}">Drill</button></td></tr>`).join('');
    const crossHtml = CROSS_LINKS.length ? `<section class="card"><h2>Cross-Optional Synergy (Botany ↔ Agriculture)</h2><div class="mains-grid">${CROSS_LINKS.slice(0, 4).map((l) => `<div class="card-sub"><b>${esc(l.title || l.topic || '')}</b><div class="note">${esc(l.link || l.description || l.explanation || '')}</div></div>`).join('')}</div></section>` : '';
    const gradedTotal = Object.keys(S.q).length + Object.keys(S.cloze || {}).length;
    return `
      <section class="card">
        <h2>Projected Score — ${esc(ex.name)}</h2>
        <div class="hero-num"><span class="big">${Math.round(tot)}</span><span class="of">/ ${ex.totalMax} · goal ${ex.goal}+</span></div>
        ${groups}
      </section>
      <section class="card">
        <div class="split"><h2>Last 14 Days</h2><a href="#settings" class="btn sm ghost">Backup JSON (${gradedTotal} cards) →</a></div>
        ${activitySvg()}
        <p class="note">Questions &amp; cloze cards graded per day. Progress lives in this browser — export a JSON backup periodically in Setup.</p>
      </section>
      <section class="card"><h2>Framing Archetype Mastery (Active Scope)</h2><p class="note">Spot which recent-exam trap style costs you marks and launch a 20-Q drill immediately.</p>
        <div class="tablewrap"><table><thead><tr><th>Archetype</th><th>Seen</th><th>Accuracy</th><th>Mastery</th><th></th></tr></thead><tbody>${patTable}</tbody></table></div></section>
      ${crossHtml}
      <section class="card"><h2>Topics — Weakest First (showing top 120)</h2><p class="note">Stage escalates automatically: L1 Base → L2 Trap → L3 Cloze.</p>
        <div class="tablewrap"><table><thead><tr><th>Topic</th><th>Stage</th><th>PYQ</th><th>Seen</th><th>Accuracy</th><th>Mastery</th></tr></thead><tbody>${trows}</tbody></table></div></section>`;
  }

  /* ---------- Revise & Custom Deck Creator (#bank) ---------- */
  const B = { q: '', paper: '', show: 'all', limit: 40, hideAns: false, addOpen: false };
  const hay = (q) => q._s || (q._s = (q.q + ' ' + q.o.join(' ') + ' ' + q.e + ' ' + q.topic.t + ' ' + q.pyqs.map((x) => pyqLabel(x) + ' ' + x.text).join(' ')).toLowerCase());
  function viewBank() {
    const needle = B.q.trim().toLowerCase();
    const list = Q.filter((q) => (!B.paper || q.p === B.paper)
      && (B.show === 'all' || (B.show === 'weak' && isWeak(q.id)) || (B.show === 'flag' && isFlag(q.id)) || (B.show === 'new' && !isSeen(q.id)) || (B.show === 'custom' && q.custom))
      && (!needle || hay(q).includes(needle)));
    const clozePool = CLOZE_LIST.filter((c) => {
      if (!c.custom && !(c.curated && B.show === 'all' && needle)) return false;
      if (B.paper && c.p !== B.paper) return false;
      if (B.show === 'custom' && !c.custom) return false;
      if (B.show === 'weak' || B.show === 'flag' || B.show === 'new') return false;
      if (needle && !(c.text + ' ' + c.answer + ' ' + (c.topic || '') + ' ' + (c.e || '')).toLowerCase().includes(needle)) return false;
      return true;
    });
    const combined = [
      ...clozePool.map((c) => ({ kind: 'cloze', item: c })),
      ...list.map((q) => ({ kind: 'mcq', item: q })),
    ];
    const items = combined.slice(0, B.limit).map(({ kind, item }) => {
      if (kind === 'cloze') {
        const custRec = item.custom ? S.customQ.find((cq) => cq.kind === 'cloze' && 'clz:' + cq.id === item.id) : null;
        return `<li><span class="chip">${esc(item.p)} · ${esc(item.topic || 'Cloze')}</span> <span class="chip l3">Cloze</span>${custRec ? ` <button class="btn sm danger" data-act="cq-del" data-id="${esc(custRec.id)}">Delete</button>` : ''}
          <div>${fmt(item.text)}</div><div class="ans ${B.hideAns ? 'masked' : ''}" data-act="b-peek">✓ ${esc(item.answer)}</div><div class="note ${B.hideAns ? 'ans masked' : ''}" data-act="b-peek">${fmt(item.e || '')}</div></li>`;
      }
      const q = item;
      const custRec = q.custom ? S.customQ.find((cq) => cq.kind !== 'cloze' && q.id === cq.p + '-' + hash(cq.q + '|' + (cq.o || []).join('|'))) : null;
      return `<li>${chip(q)} ${q.custom ? '<span class="chip l2">Custom</span> ' : ''}<button class="icon flag ${isFlag(q.id) ? 'on' : ''}" data-act="b-flag" data-id="${q.id}">🚩</button>${custRec ? ` <button class="btn sm danger" data-act="cq-del" data-id="${esc(custRec.id)}">Delete</button>` : ''}
        <div>${fmt(q.q)}</div><div class="ans ${B.hideAns ? 'masked' : ''}" data-act="b-peek">✓ ${fmt(q.o[q.a])}</div><div class="note ${B.hideAns ? 'ans masked' : ''}" data-act="b-peek">${fmt(q.e)}</div>${pyqRef(q)}</li>`;
    }).join('');
    const ps = `<option value="">All 12 papers</option>` + Object.keys(PAPERS).map((p) => `<option value="${p}" ${B.paper === p ? 'selected' : ''}>${esc(PAPERS[p].short)}</option>`).join('');
    const sh = [['all', 'All'], ['weak', 'Mistakes'], ['flag', 'Flagged'], ['new', 'Unseen'], ['custom', 'Custom']].map(([k, l]) => `<option value="${k}" ${B.show === k ? 'selected' : ''}>${l}</option>`).join('');
    const addDrawer = B.addOpen ? `<div class="card-sub" style="margin-top:12px">
      <h3>Create Custom MCQ or Cloze Card</h3>
      <div class="form">
        <label><span>Type</span><select id="cqKind"><option value="cloze">Cloze ({{c1::term}})</option><option value="mcq">4-option MCQ</option></select></label>
        <label><span>Paper</span><select id="cqPaper">${Object.keys(PAPERS).map((p) => `<option value="${p}">${esc(PAPERS[p].short)}</option>`).join('')}</select></label>
        <label><span>Topic</span><input type="text" id="cqTopic" value="My Notes"></label>
      </div>
      <div class="form" style="margin-top:10px">
        <label style="grid-column:1/-1"><span>Question / Cloze sentence (use <code>______</code> or <code>{{c1::answer}}</code>)</span><input type="text" id="cqText" placeholder="e.g. The {{c1::Sohgaura}} plate records Mauryan famine granaries."></label>
        <label><span>Correct answer</span><input type="text" id="cqAns" placeholder="Exact term or right option"></label>
        <label><span>MCQ distractors (comma-separated)</span><input type="text" id="cqDist" placeholder="Wrong 1, Wrong 2, Wrong 3"></label>
        <label><span>Explanation / memory hook</span><input type="text" id="cqExpl" placeholder="One-line anchor"></label>
      </div>
      <div class="row"><button class="btn primary" data-act="cq-save">Save Card</button><button class="btn ghost" data-act="b-add-toggle">Close</button></div>
    </div>` : '';
    return `
      <section class="card">
        <div class="split"><h2>Revise & Custom Deck</h2>
          <div class="btns">
            <button class="btn sm ${B.hideAns ? 'amber' : ''}" data-act="b-hide">${B.hideAns ? 'Show All Answers' : 'Hide Answers (Flashcard)'}</button>
            <button class="btn sm primary" data-act="b-add-toggle">+ Add MCQ / Cloze</button>
          </div>
        </div>
        ${addDrawer}
        <p class="note" style="margin-top:8px">Browse all <b>${Q.length}</b> MCQs + <b>${CLOZE_LIST.filter((c) => c.curated || c.custom).length}</b> curated &amp; custom Cloze cards. Click blurred answers in Flashcard mode to peek.</p>
        <div class="filters"><input type="search" id="bq" placeholder="Search ${Q.length} questions…" value="${esc(B.q)}">
          <select id="bp">${ps}</select><select id="bs">${sh}</select></div>
        <p class="note">${combined.length} match</p>
        <ol class="rev">${items}</ol>
        ${combined.length > B.limit ? '<button class="btn" data-act="b-more">Show more</button>' : ''}
      </section>`;
  }

  /* ---------- Settings & Anki Exporter (#settings) ---------- */
  function viewSettings() {
    const tg = Object.keys(GROUPS).map((g) => `<label>${esc(GROUPS[g].name)} <small>/ ${GROUPS[g].max}</small><input type="number" min="0" max="${GROUPS[g].max}" data-t="${g}"></label>`).join('');
    return `
      <section class="card">
        <h2>Settings (IFoS Mains Baseline + Global Pacing)</h2>
        <div class="form">
          <label>IFoS Mains Date<input type="date" id="sExam"></label>
          <label>Daily question goal<input type="number" id="sDaily" min="5" max="500"></label>
          <label>IFoS overall goal (marks)<input type="number" id="sGoal" min="0" max="1700"></label>
          <label>Default mock seconds / Q<input type="number" id="sSpq" min="15" max="300"></label>
        </div>
        <label class="check"><input type="checkbox" id="sNeg"> Negative marking (−⅓) in generic mocks by default</label>
        <h3>IFoS Target Marks</h3><div class="form">${tg}</div>
        <button class="btn primary" data-act="s-save">Save settings</button>
      </section>
      <section class="card">
        <h2>Backup & Anki Export</h2>
        <p class="note">100% offline in your browser (<code>localStorage["ifosmcq_v1"]</code>). Export JSON to sync between laptop and phone, or export Anki <code>.txt</code> cloze/Q&amp;A flashcards.</p>
        <div class="row">
          <button class="btn" data-act="s-export">⬇ Export JSON Backup</button>
          <label class="btn">⬆ Import JSON<input type="file" id="sImport" accept="application/json" hidden></label>
          <button class="btn amber" data-act="s-anki" data-f="weak">🗂 Anki .txt (Mistakes &amp; Flagged)</button>
          <button class="btn" data-act="s-anki" data-f="cloze">🗂 Anki .txt (Cloze Deck)</button>
          <button class="btn danger" data-act="s-reset">Reset progress</button>
        </div>
      </section>
      <section class="card"><h2>About the Unified Bank</h2><p class="note">${Q.length} MCQs · ${CURATED_CLOZE.length} curated Cloze · ${RECENT_EXAMS.length} recent 2026 exam post-mortems · ${PYQ_LIST.length} PYQs · ${SYLLABUS.length} syllabus units · ${TOPICS.length} topics.<br>${Object.keys(PAPERS).map((p) => `${p} ${Q.filter((q) => q.p === p).length}`).join(' · ')}.</p></section>`;
  }

  /* ---------- Event Delegation ---------- */
  document.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-act]'); if (!el) return;
    const act = el.dataset.act;
    if (el.tagName === 'A') ev.preventDefault();
    switch (act) {
      case 'go': go(el.dataset.r); break;
      case 'scope-set': S.set.activeExam = el.dataset.e; save(); render(); break;
      case 'scope-go': S.set.activeExam = el.dataset.e; save(); go('today'); break;
      case 'mission': startRun("Today's mission (MCQ)", buildMission(false, { adaptive: false }), 'today'); break;
      case 'mission-adaptive': startRun("Adaptive Mission", buildMission(false, { adaptive: true }), 'today'); break;
      case 'mission-extra': startRun('Extra adaptive round', buildMission(true, { adaptive: true }), 'today'); break;
      case 'notif-sprint': {
        const notifPapers = [...new Set(notifiedUpcomingExams().flatMap((e) => e.papers))];
        const ids = buildMission(true, { adaptive: true, papers: notifPapers.length ? notifPapers : ['CS', 'RD', 'EN', 'A1', 'A2', 'GK'] });
        startRun('RBI + NABARD Focus Sprint', ids.slice(0, Math.min(25, ids.length)), 'today');
        break;
      }
      case 'rbi-sprint': {
        const ids = buildMission(true, { adaptive: true, scopeId: 'RBI_GRADE_A_2026', papers: ['CS', 'RD', 'GK', 'EN'] });
        startRun('RBI Grade A 2026 Sprint', ids.slice(0, Math.min(25, ids.length)), 'today');
        break;
      }
      case 'nabard-sprint': {
        const ids = buildMission(true, { adaptive: true, scopeId: 'NABARD_2026', papers: ['A1', 'A2', 'RD', 'GK', 'GS'] });
        startRun('NABARD Merit Trio (ARD+ESI+GA)', ids.slice(0, Math.min(25, ids.length)), 'today');
        break;
      }
      case 'quick-mock': {
        const ex = examById(el.dataset.e);
        if (ex) startMock({ examId: ex.id, n: 50, negRate: ex.neg, spq: ex.spq });
        break;
      }
      case 'pat-drill': {
        const pk = el.dataset.pat;
        const ps = scopePapers();
        const ids = shuffle(Q.filter((q) => ps.includes(q.p) && q.pat === pk).map((q) => q.id)).slice(0, 20);
        if (ids.length) startRun(`${(PATTERN_BY[pk] || {}).short || pk} Trap Drill`, ids, 'stats');
        else toast('No questions found for that pattern.');
        break;
      }
      case 'rbi-essay': {
        const u = SYLLABUS.find((x) => x.id === 'extra_rbi_en_1') || SYLLABUS.find((x) => x.p === 'EN');
        if (u) openMainsUnit(u); else go('mains');
        break;
      }
      case 'cloze-sprint': {
        const allowed = new Set(scopePapers());
        const cur = CLOZE_LIST.filter((c) => c.curated && allowed.has(c.p));
        const poolC = cur.length ? cur : CLOZE_LIST.filter((c) => c.curated);
        const ids = shuffle(poolC.slice()).sort((a, b) => ((S.cloze[a.id] && S.cloze[a.id][0]) || 0) - ((S.cloze[b.id] && S.cloze[b.id][0]) || 0)).slice(0, 15).map((c) => c.id);
        startRun('Cloze Sprint', ids, 'today');
        break;
      }
      case 'topic': { const tp = TOPIC_BY[el.dataset.k]; if (tp) startRun(tp.t, shuffle(tp.ids.slice()).sort((a, b) => mastery(a) - mastery(b)).slice(0, 20), 'stats'); break; }
      case 'quick': startRun({ due: 'Due reviews', weak: 'Mistakes', flag: 'Flagged' }[el.dataset.f], shuffle(pool({ papers: [], topics: [], filter: el.dataset.f }).map((q) => q.id)), 'today'); break;
      case 'p-mode': P.mode = el.dataset.m; render(); break;
      case 'p-diff': P.diff = el.dataset.d; render(); break;
      case 'p-pat': P.pat = el.dataset.k; render(); break;
      case 'p-paper': { const p = el.dataset.p, i = P.papers.indexOf(p); i < 0 ? P.papers.push(p) : P.papers.splice(i, 1); P.topics = P.topics.filter((k) => !P.papers.length || P.papers.includes(TOPIC_BY[k].p)); render(); break; }
      case 'p-topic': { const k = el.value, i = P.topics.indexOf(k); el.checked ? i < 0 && P.topics.push(k) : i >= 0 && P.topics.splice(i, 1); render(); break; }
      case 'p-clear': P.topics = []; render(); break;
      case 'p-filter': P.filter = el.dataset.f; render(); break;
      case 'p-count': P.count = +el.dataset.c; render(); break;
      case 'p-start': {
        if (P.mode === 'cloze') {
          const cur = CLOZE_LIST.filter((c) => c.curated && (!P.papers.length || P.papers.includes(c.p)));
          const dyn = pool(Object.assign({}, P, { diff: 'all' })).slice(0, 40).map(makeClozeFromMcq).filter(Boolean);
          const allIds = [...new Set(cur.concat(dyn).map((c) => c.id))];
          const ids = shuffle(allIds);
          startRun('Cloze Practice', P.count ? ids.slice(0, P.count) : ids, 'practice');
        } else {
          const base = pool(Object.assign({}, P, { diff: P.mode === 'l2' ? 'l2' : P.diff }));
          const ids = shuffle(base.map((q) => {
            if (P.mode === 'adaptive' && topicStage(q.topic) === 3) {
              const c = makeClozeFromMcq(q); if (c) return c.id;
            }
            return q.id;
          }));
          startRun(P.mode === 'l2' ? 'L2 Traps Practice' : 'Practice', P.count ? ids.slice(0, P.count) : ids, 'practice');
        }
        break;
      }
      case 'tr-filter': TR.examFilter = el.dataset.e; render(); break;
      case 'tr-drill': {
        const pk = el.dataset.pat;
        const pt = PATTERN_BY[pk];
        const ids = shuffle(Q.filter((q) => q.pat === pk).map((q) => q.id)).slice(0, 20);
        startRun(pt ? `Pattern: ${pt.short}` : 'Pattern Drill', ids, 'trends');
        break;
      }
      case 'tr-exam-drill': {
        const ex = RECENT_EXAMS.find((x) => x.id === el.dataset.id);
        if (ex) {
          const pSet = new Set(ex.papers || []);
          const patSet = new Set(ex.patternKeys || []);
          const exact = Q.filter((q) => pSet.has(q.p) && patSet.has(q.pat));
          const fallback = Q.filter((q) => pSet.has(q.p));
          const poolIds = (exact.length >= 10 ? exact : fallback).map((q) => q.id);
          startRun(`${ex.name} Framing`, shuffle(poolIds).slice(0, 20), 'trends');
        }
        break;
      }
      case 'tr-add-log': saveTrendLogFromForm(); break;
      case 'pick': pick(+el.dataset.k); break;
      case 'clz-check': { const i = $('#clozeInp'); submitCloze(i ? i.value : ''); break; }
      case 'clz-hint': if (R && R.clozeUI[R.i]) { R.clozeUI[R.i].hint = true; saveRun(); render(); } break;
      case 'clz-fb': if (R && R.clozeUI[R.i]) { R.clozeUI[R.i].fallback = true; saveRun(); render(); } break;
      case 'clz-reveal': submitCloze('', true); break;
      case 'clz-pick': submitClozeOption(+el.dataset.k); break;
      case 'next': nextQ(); break;
      case 'end': endRun(); break;
      case 'retry-wrong': { const first = Object.keys(R.ans).filter((i) => !R.retry[i]); const ids = [...new Set(first.filter((i) => !R.ans[i].ok).map((i) => R.ids[i]))]; startRun('Retry missed', shuffle(ids), R.ret); break; }
      case 'flag': if (R) { const id = R.ids[R.i]; const target = isClozeId(id) ? CLOZE_BY[id].srcId : id; if (target) { toggleFlag(target); render(); } } break;
      case 'm-preset': {
        const ex = examById(el.dataset.e);
        if (ex) { MK.examPreset = ex.id; MK.paper = 'ALL'; MK.group = ''; MK.negRate = ex.neg; render(); }
        break;
      }
      case 'm-group': MK.group = el.dataset.g; MK.paper = 'ALL'; render(); break;
      case 'm-paper': MK.paper = el.dataset.p; MK.group = ''; render(); break;
      case 'm-n': MK.n = +el.dataset.n; render(); break;
      case 'm-rate': MK.negRate = +el.dataset.r; MK.neg = MK.negRate > 0; render(); break;
      case 'm-start': startMock(); break;
      case 'm-pick': { const o = M.perm[M.i][+el.dataset.k]; M.pick[M.i] = o; render(); break; }
      case 'm-clear': delete M.pick[M.i]; render(); break;
      case 'm-mark': M.mark[M.i] = !M.mark[M.i]; render(); break;
      case 'm-prev': if (M.i) { M.i--; render(); } break;
      case 'm-next': if (M.i + 1 < M.ids.length) { M.i++; render(); } else { const d = $('.palette'); if (d) d.open = true; } break;
      case 'm-go': M.i = +el.dataset.i; render(); break;
      case 'm-submit': submitMock(false); break;
      case 'm-retry': startRun('Mock mistakes', shuffle(M.ids.filter((id, i) => M.pick[i] !== BY[id].a)), 'mock'); break;
      case 'm-retry-pat': {
        const pk = el.dataset.pat;
        const ex = M && M.examId ? examById(M.examId) : null;
        const ps = ex ? ex.papers : scopePapers();
        const ids = shuffle(Q.filter((q) => ps.includes(q.p) && q.pat === pk).map((q) => q.id)).slice(0, 20);
        if (ids.length) startRun(`${(PATTERN_BY[pk] || {}).short || pk} Trap Drill`, ids, 'mock');
        else toast('No questions found for that pattern.');
        break;
      }
      case 'm-new': M = null; go('mock'); break;
      case 'pq-exam': PQ.exam = el.dataset.v; PQ.limit = 100; render(); break;
      case 'pq-paper': PQ.paper = el.dataset.v; PQ.limit = 100; render(); break;
      case 'pq-only': PQ.only = el.checked; render(); break;
      case 'pyq-drill': { const x = PYQ[el.dataset.id]; if (x) startRun(`${x.exam} ${x.year} ${x.paper} ${x.qno}`, shuffle(x.ids.slice()), 'pyq'); break; }
      case 'pyq-write': {
        const x = PYQ[el.dataset.id];
        if (x) openMainsUnit({ id: 'pyq_' + x.id, group: pyqLabel(x), p: x.paper, title: x.text, sample_prompt: x.text, marks: x.m || 15, words: x.m >= 20 ? 250 : 150, minutes: x.m >= 20 ? 12 : 8, keywords: [], angles: ['Cite primary sources, dates, examples, or diagrams'], diagrams: ['Include a neat schematic/map if applicable'] });
        break;
      }
      case 'pyq-paper': { const [exam, year, paper] = el.dataset.k.split(' '); startRun(`${exam} ${year} ${paper} PYQs`, shuffle([...new Set(PYQ_LIST.filter((x) => x.exam === exam && x.year === +year && x.paper === paper).flatMap((x) => x.ids))]), 'pyq'); break; }
      case 'pq-open': { ev.preventDefault(); const k = el.dataset.k; PQ.open.has(k) ? PQ.open.delete(k) : PQ.open.add(k); render(); break; }
      case 'pq-more': PQ.limit += 100; render(); break;
      case 'ms-group': MS.group = el.dataset.g; render(); break;
      case 'ms-open': { const u = SYLLABUS.find((x) => x.id === el.dataset.id); if (u) openMainsUnit(u); break; }
      case 'ms-drill-p': startRun(`${el.dataset.p} Practice`, shuffle(Q.filter((q) => q.p === el.dataset.p).map((q) => q.id)).slice(0, 20), 'mains'); break;
      case 'ms-back': MS.active = null; MS.running = false; render(); break;
      case 'ms-toggle': MS.running = !MS.running; if (MS.running) startMainsTimer(); render(); break;
      case 'ms-dur': MS.mins = +el.dataset.m; MS.left = MS.mins * 60; MS.running = false; render(); break;
      case 'ms-rub': {
        MS.checks[+el.dataset.i] = el.checked;
        const b = $('#msSaveBtn');
        if (b) b.textContent = `Save Attempt (${MS.checks.filter(Boolean).length}/6)`;
        break;
      }
      case 'ms-save': saveMainsAttempt(); break;
      case 'state-preset': applyStatePreset(el.dataset.k); break;
      case 'ex-toggle': {
        const id = el.dataset.id;
        const ce = S.set.customExams.find((x) => x.id === id);
        if (ce) ce.enabled = el.checked;
        else { S.set.exams[id] = Object.assign({}, S.set.exams[id], { enabled: el.checked }); }
        save(); render(); break;
      }
      case 'ex-notif': {
        const id = el.dataset.id;
        const ce = S.set.customExams.find((x) => x.id === id);
        if (ce) { ce.notifOut = el.checked; ce.calTag = el.checked ? 'NOTIF OUT · Custom exam' : 'Custom exam'; }
        else { S.set.exams[id] = Object.assign({}, S.set.exams[id], { notifOut: el.checked }); }
        save(); toast(el.checked ? 'Notification-out boost enabled!' : 'Notification-out boost cleared.'); render(); break;
      }
      case 'ex-del': deleteCustomExam(el.dataset.id); break;
      case 'ce-add': addCustomExamFromForm(); break;
      case 'b-flag': toggleFlag(el.dataset.id); el.classList.toggle('on'); break;
      case 'b-hide': B.hideAns = !B.hideAns; render(); break;
      case 'b-peek': if (B.hideAns) el.classList.toggle('peek'); break;
      case 'b-add-toggle': B.addOpen = !B.addOpen; render(); break;
      case 'cq-save': saveCustomCardFromForm(); break;
      case 'cq-del': deleteCustomQuestion(el.dataset.id); break;
      case 'b-more': B.limit += 40; render(); break;
      case 's-save': saveSettings(); break;
      case 'set-daily': S.set.daily = Math.max(5, Math.min(500, +el.dataset.n || S.set.daily)); save(); toast(`Daily goal set to ${S.set.daily}.`); render(); break;
      case 's-export': exportState(); break;
      case 's-anki': downloadAnki(el.dataset.f); break;
      case 's-reset': if (confirm('Erase all progress, mocks, mains attempts, and flags? Export JSON first if unsure.')) { purgeCustomItems(); S = hydrate({ set: S.set }); save(); R = null; saveRun(); M = null; toast('Progress reset.'); render(); } break;
    }
  });
  document.addEventListener('change', (ev) => {
    const id = ev.target.id;
    if (id === 'examScope') { S.set.activeExam = ev.target.value; save(); render(); }
    if (id === 'bp') { B.paper = ev.target.value; B.limit = 40; render(); }
    if (id === 'bs') { B.show = ev.target.value; B.limit = 40; render(); }
    if (id === 'sImport' && ev.target.files[0]) importState(ev.target.files[0]);
    if (ev.target.dataset && ev.target.dataset.act === 'ex-date') {
      const eid = ev.target.dataset.id, val = ev.target.value;
      if (isValidDate(val)) {
        const ce = S.set.customExams.find((x) => x.id === eid);
        if (ce) ce.date = val;
        else { S.set.exams[eid] = Object.assign({}, S.set.exams[eid], { date: val }); if (eid === 'IFOS_MAINS_2027') S.set.exam = val; }
        save(); toast('Exam date updated.'); render();
      }
    }
  });
  document.addEventListener('input', (ev) => {
    if (ev.target.id === 'bq') { B.q = ev.target.value; B.limit = 40; const pos = ev.target.selectionStart; render(); const i = $('#bq'); if (i) { i.focus(); if (pos != null) i.setSelectionRange(pos, pos); } }
    if (ev.target.id === 'pqq') { PQ.q = ev.target.value; PQ.limit = 100; const pos = ev.target.selectionStart; render(); const i = $('#pqq'); if (i) { i.focus(); if (pos != null) i.setSelectionRange(pos, pos); } }
    if (ev.target.id === 'msq') { MS.q = ev.target.value; const pos = ev.target.selectionStart; render(); const i = $('#msq'); if (i) { i.focus(); if (pos != null) i.setSelectionRange(pos, pos); } }
    if (ev.target.id === 'mainsDraft') {
      MS.draft = ev.target.value;
      const wc = MS.draft.trim() ? MS.draft.trim().split(/\s+/).length : 0;
      const el = $('#mainsWc');
      if (el && MS.active) {
        const dl = MS.draft.toLowerCase();
        const kws = MS.active.keywords || [];
        const hits = kws.filter((k) => dl.includes(k.toLowerCase().split(' ')[0])).length;
        el.textContent = mainsStatusText(wc, MS.active, hits, kws.length);
        document.querySelectorAll('.kw-list [data-kw]').forEach((c) => c.classList.toggle('ok', dl.includes(c.dataset.kw)));
      }
    }
  });
  document.addEventListener('keydown', (ev) => {
    if (ev.target.id === 'clozeInp' && ev.key === 'Enter') { ev.preventDefault(); submitCloze(ev.target.value); return; }
    if (ev.target.matches && ev.target.matches('input, select, textarea')) return;
    if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
    const r = route(), k = ev.key.toLowerCase();
    const idx = '1234'.indexOf(k) >= 0 ? '1234'.indexOf(k) : 'abcd'.indexOf(k);
    if (r === 'quiz' && R && R.i < R.ids.length) {
      const id = R.ids[R.i];
      if (!R.ans[R.i] && !isClozeId(id) && idx >= 0) { ev.preventDefault(); pick(idx); }
      else if (R.ans[R.i] && (k === 'enter' || k === 'arrowright' || k === 'n')) { ev.preventDefault(); nextQ(); }
      else if (k === 'f' && !isClozeId(id)) { toggleFlag(id); render(); }
      else if (k === 'escape') { ev.preventDefault(); endRun(); }
    } else if (r === 'exam' && M && !M.done) {
      if (idx >= 0 && M.perm[M.i] && M.perm[M.i][idx] != null) { M.pick[M.i] = M.perm[M.i][idx]; render(); }
      else if (k === 'arrowright' || k === 'enter') { ev.preventDefault(); if (M.i + 1 < M.ids.length) { M.i++; render(); } }
      else if (k === 'arrowleft' && M.i) { M.i--; render(); }
      else if (k === 'm') { M.mark[M.i] = !M.mark[M.i]; render(); }
    }
  });

  function endRun() { if (!R) return; R.ids = R.ids.slice(0, R.i + (R.ans[R.i] ? 1 : 0)); R.i = R.ids.length; saveRun(); render(); }

  /* ---------- CRUD Helpers ---------- */
  function applyStatePreset(key) {
    const p = STATE_PRESETS[key]; if (!p) return;
    S.set.statePreset = key;
    S.set.exams.STATE_PCS_SFS_2027 = Object.assign({}, S.set.exams.STATE_PCS_SFS_2027, { date: p.date, neg: p.neg, spq: p.spq });
    save(); toast(`Switched State PCS preset to ${p.label}.`); render();
  }
  function saveCustomExam(obj) {
    if (!obj || !obj.name || !isValidDate(obj.date) || !obj.papers || !obj.papers.length) return null;
    const totalMax = clampInt(obj.totalMax, 50, 3000, 200);
    const notifOut = !!obj.notifOut;
    const ce = {
      id: obj.id || ('CUST_' + hash(obj.name + obj.date)),
      name: String(obj.name).trim().slice(0, 60),
      short: String(obj.name).trim().slice(0, 18),
      stage: obj.stage || 'Custom Exam',
      date: obj.date, applyBy: '', notifOut, neg: clampNum(obj.neg, 0, 1, 0.25), spq: clampInt(obj.spq, 15, 300, 48),
      totalMax, goal: clampInt(obj.goal, 10, totalMax, Math.round(totalMax * 0.65)),
      enabled: true, calTag: notifOut ? 'NOTIF OUT · Custom exam' : 'Custom exam', papers: obj.papers.filter((p) => PAPERS[p]), custom: true,
      groups: [{ k: 'MAIN', name: 'Combined Syllabus', papers: obj.papers.filter((p) => PAPERS[p]), max: totalMax, target: clampInt(obj.goal, 10, totalMax, Math.round(totalMax * 0.65)) }],
    };
    S.set.customExams = S.set.customExams.filter((x) => x.id !== ce.id).concat(ce);
    save();
    return ce;
  }
  function deleteCustomExam(id) {
    S.set.customExams = S.set.customExams.filter((x) => x.id !== id);
    if (S.set.activeExam === id) S.set.activeExam = 'ALL';
    save(); toast('Custom exam deleted.'); render();
  }
  function addCustomExamFromForm() {
    const name = ($('#ceName') && $('#ceName').value || '').trim();
    const date = $('#ceDate') && $('#ceDate').value;
    const notifOut = !!($('#ceNotif') && $('#ceNotif').checked);
    const papers = [...document.querySelectorAll('input[name="cePaper"]:checked')].map((i) => i.value);
    if (!name || !isValidDate(date) || !papers.length) { toast('Enter exam name, valid date, and pick at least 1 paper.'); return; }
    saveCustomExam({ name, date, notifOut, neg: +$('#ceNeg').value, spq: +$('#ceSpq').value, totalMax: +$('#ceMax').value, goal: +$('#ceGoal').value, papers });
    toast(`Added ${name}!`); render();
  }
  function saveTrendLog(obj) {
    if (!obj || !obj.exam || !String(obj.exam).trim() || !obj.observation || !String(obj.observation).trim()) return null;
    const entry = {
      id: obj.id || ('tl_' + Date.now() + '_' + hash(obj.exam + obj.observation)),
      exam: String(obj.exam).trim().slice(0, 80),
      date: isValidDate(obj.date) ? obj.date : dateOf(today()),
      pat: PATTERN_BY[obj.pat] ? obj.pat : 'stmt_code',
      papers: Array.isArray(obj.papers) ? obj.papers.filter((p) => PAPERS[p]).slice(0, 4) : [],
      observation: String(obj.observation).trim().slice(0, 600),
      action: typeof obj.action === 'string' ? obj.action.trim().slice(0, 300) : '',
    };
    S.trendLogs = (S.trendLogs || []).concat(entry).slice(-60);
    save();
    return entry;
  }
  function saveTrendLogFromForm() {
    const exam = ($('#tlExam') && $('#tlExam').value || '').trim();
    const date = $('#tlDate') && $('#tlDate').value;
    const pat = $('#tlPat') && $('#tlPat').value;
    const observation = ($('#tlObs') && $('#tlObs').value || '').trim();
    const action = ($('#tlAction') && $('#tlAction').value || '').trim();
    const papers = [...document.querySelectorAll('input[name="tlPaper"]:checked')].map((i) => i.value).slice(0, 4);
    if (!exam || !observation) { toast('Enter exam name and framing observation.'); return; }
    saveTrendLog({ exam, date, pat, papers, observation, action });
    toast('Framing observation logged!');
    render();
  }
  function purgeCustomItems() {
    for (let i = Q.length - 1; i >= 0; i--) {
      if (Q[i].custom) {
        const q = Q[i];
        delete BY[q.id];
        if (q.topic) q.topic.ids = q.topic.ids.filter((x) => x !== q.id);
        Q.splice(i, 1);
      }
    }
    for (let i = CLOZE_LIST.length - 1; i >= 0; i--) {
      if (CLOZE_LIST[i].custom) {
        delete CLOZE_BY[CLOZE_LIST[i].id];
        CLOZE_LIST.splice(i, 1);
      }
    }
  }
  function deleteCustomQuestion(id) {
    const idx = S.customQ.findIndex((x) => x.id === id);
    if (idx < 0) return false;
    S.customQ.splice(idx, 1);
    purgeCustomItems();
    registerCustomItems();
    save();
    toast('Custom card deleted.');
    render();
    return true;
  }
  function addCustomQuestion(item) {
    if (!item || !PAPERS[item.p] || !item.q) return null;
    if (item.kind === 'cloze') {
      const m = /\{\{c1::([^}]+)\}\}/.exec(item.q);
      const ans = (item.answer || (m ? m[1] : '')).trim();
      if (!ans) return null;
      const recObj = { id: 'custc_' + hash(item.q + ans), kind: 'cloze', p: item.p, topic: item.topic || 'Custom Deck', q: item.q, answer: ans, hint: item.hint || '', e: item.e || '' };
      if (CLOZE_BY['clz:' + recObj.id] || S.customQ.some((x) => x.id === recObj.id)) return null;
      S.customQ.push(recObj);
      const display = item.q.includes('{{c1::') ? item.q.replace(/\{\{c1::([^}]+)\}\}/g, '______') : item.q;
      registerClozeItem({ id: 'clz:' + recObj.id, p: recObj.p, topic: recObj.topic, text: display, answer: ans, aliases: [], hint: recObj.hint, e: recObj.e, srcId: null, custom: true });
      save(); return recObj;
    }
    const opts = item.o || [];
    if (opts.length < 2) return null;
    const recObj = { id: 'custq_' + hash(item.q + opts.join('|')), kind: 'mcq', p: item.p, topic: item.topic || 'Custom Deck', q: item.q, o: opts, a: item.a || 0, e: item.e || 'Custom note' };
    if (S.customQ.some((x) => x.id === recObj.id)) return null;
    const added = addQuestionToBank({ p: recObj.p, t: recObj.topic, w: 3 }, [recObj.q, recObj.o, recObj.a, recObj.e], true);
    if (!added) return null;
    S.customQ.push(recObj);
    save(); return recObj;
  }
  function saveCustomCardFromForm() {
    const kind = $('#cqKind').value, p = $('#cqPaper').value, topic = $('#cqTopic').value.trim() || 'My Notes';
    const text = $('#cqText').value.trim(), ans = $('#cqAns').value.trim(), dist = $('#cqDist').value.trim(), e = $('#cqExpl').value.trim();
    if (!text) { toast('Enter question/cloze text.'); return; }
    if (kind === 'cloze') {
      const ok = addCustomQuestion({ kind: 'cloze', p, topic, q: text, answer: ans, e });
      if (!ok) { toast('Provide a new answer or {{c1::answer}} tag (duplicates skipped).'); return; }
    } else {
      const seen = new Set(ans ? [ans.toLowerCase()] : []);
      const ds = dist.split(',').map((s) => s.trim()).filter((s) => s && !seen.has(s.toLowerCase()) && seen.add(s.toLowerCase()));
      if (!ans || ds.length < 1) { toast('Provide correct option and unique comma-separated distractors.'); return; }
      const ok = addCustomQuestion({ kind: 'mcq', p, topic, q: text, o: [ans, ...ds].slice(0, 4), a: 0, e });
      if (!ok) { toast('This question already exists in the bank.'); return; }
    }
    B.addOpen = false; toast('Custom card saved to bank!'); render();
  }
  function saveMainsAttempt(overrideObj) {
    const u = overrideObj || MS.active;
    if (!u) return null;
    const text = overrideObj ? (overrideObj.text || '') : MS.draft;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const kws = u.keywords || [];
    const dl = text.toLowerCase();
    const kwHit = kws.filter((k) => dl.includes(k.toLowerCase().split(' ')[0])).length;
    const recObj = {
      id: 'ms_' + Date.now() + '_' + hash(u.title || u.prompt || ''),
      d: today(), p: u.p || 'GS', topic: (u.title || '').slice(0, 120),
      prompt: (u.sample_prompt || u.prompt || '').slice(0, 800),
      words, secs: overrideObj ? (overrideObj.secs || 0) : Math.max(0, MS.mins * 60 - MS.left),
      kwHit, kwTotal: kws.length, score: overrideObj ? (overrideObj.score || 0) : MS.checks.filter(Boolean).length, text,
    };
    S.mains.push(recObj); if (S.mains.length > 100) S.mains.shift();
    save();
    if (!overrideObj) { MS.active = null; MS.running = false; toast('Mains attempt saved!'); render(); }
    return recObj;
  }
  function saveSettings() {
    const v = (id) => $(id).value;
    const exam = v('#sExam');
    if (isValidDate(exam)) S.set.exam = exam;
    S.set.daily = clampInt(v('#sDaily'), 5, 500, DEFAULTS.daily);
    S.set.goal = clampInt(v('#sGoal'), 0, 1700, 0);
    S.set.spq = clampInt(v('#sSpq'), 15, 300, DEFAULTS.spq);
    S.set.neg = $('#sNeg').checked;
    document.querySelectorAll('[data-t]').forEach((i) => { S.set.targets[i.dataset.t] = clampInt(i.value, 0, GROUPS[i.dataset.t].max, 0); });
    save(); toast('Settings saved.'); render();
  }
  function buildAnkiExport(mode) {
    const rows = ['#separator:tab', '#html:false'];
    if (mode === 'cloze') {
      CLOZE_LIST.filter((c) => c.curated).forEach((c) => {
        const line = c.text.replace(/_{3,}/, `{{c1::${c.answer}}}`);
        rows.push(`${line}\t${c.e.replace(/\t|\n/g, ' ')}\t${c.p} ${c.topic.replace(/\s+/g, '_')}`);
      });
    } else {
      Q.filter((q) => isWeak(q.id) || isFlag(q.id)).slice(0, 500).forEach((q) => {
        rows.push(`${q.q.replace(/\t|\n/g, ' ')}\t${q.o[q.a].replace(/\t|\n/g, ' ')} — ${q.e.replace(/\t|\n/g, ' ')}\t${q.p}`);
      });
    }
    return rows.join('\n');
  }
  function downloadAnki(mode) {
    const txt = buildAnkiExport(mode);
    const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = `alone-anki-${mode}-${dateOf(today())}.txt`;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast(`Exported Anki deck (${mode}).`);
  }
  function exportState() {
    const blob = new Blob([JSON.stringify(S)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = `alone-study-progress-${dateOf(today())}.json`;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function importState(file) {
    const fr = new FileReader();
    fr.onload = () => {
      try {
        const raw = JSON.parse(fr.result);
        if (!isObj(raw) || !isObj(raw.q)) throw new Error('not a progress file');
        S = hydrate(raw); purgeCustomItems(); registerCustomItems(); save(); R = null; saveRun(); M = null; applyTheme(); toast('Progress imported.'); render();
      } catch (e) { toast('Import failed: ' + e.message); }
    };
    fr.readAsText(file);
  }

  /* ---------- theme & boot ---------- */
  function applyTheme() { if (S.set.theme) document.documentElement.dataset.theme = S.set.theme; else delete document.documentElement.dataset.theme; }
  $('#themeBtn').addEventListener('click', () => {
    const dark = S.set.theme ? S.set.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    S.set.theme = dark ? 'light' : 'dark'; save(); applyTheme();
  });
  window.addEventListener('hashchange', render);
  applyTheme();
  render();
  if (SRC && /^https?:$/.test(location.protocol) && navigator.serviceWorker) navigator.serviceWorker.register(new URL('sw.js', SRC)).catch(() => {});

  window.IFOS_APP = {
    Q, TOPICS, PYQ: PYQ_LIST, PAPERS, SYLLABUS, CLOZE_LIST, PATTERNS, RECENT_EXAMS,
    state: () => S,
    allExams, enabledExams, examById, activeExamObj, currentPhase, paperNeed,
    isNotifOut, notifiedUpcomingExams, examPriorityWeight,
    detectPattern, saveTrendLog,
    projectedTotal, readiness, buildMission,
    topicStage, topicAccuracy, isL2Trap, checkCloze, clozeHint, makeClozeFromMcq,
    grade, gradeCloze, saveCustomExam, deleteCustomExam, addCustomQuestion, deleteCustomQuestion, saveMainsAttempt,
    applyStatePreset, buildAnkiExport,
    mock: { start: startMock, submit: submitMock, current: () => M, pick: (i, orig) => { if (M) M.pick[i] = orig; }, allocate: blueprintAllocate },
    practice: { start: startRun, pick, next: nextQ, end: endRun, run: () => R, submitCloze },
  };
})();
