#!/usr/bin/env node
// Builds mcq/syllabus_bundle.js — offline-first bundle merging:
//  1. 93 CSE GS I-IV (61) & History Optional I-II (32) topics from syllabus_data.json
//  2. 10 IFoS Botany/Agriculture Recall Ladder modules from data/ifs_knowledge_base.json
//  3. 100 newly authored curated Cloze Deletion cards across H1/H2/B1/B2/A1/A2/GK/GS/RD
//  4. 12 NABARD ARD/ESI & IFoS English/GK Mains Descriptive Prompts
// Usage: node tools/build_syllabus_bundle.js
'use strict';
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const sylData = JSON.parse(fs.readFileSync(path.join(root, 'syllabus_data.json'), 'utf8'));
const kbData = JSON.parse(fs.readFileSync(path.join(root, 'data', 'ifs_knowledge_base.json'), 'utf8'));

function mapGsPaper(title, paper) {
  const t = title.toLowerCase();
  if (paper === 'I') {
    if (/(history|culture|freedom|post-1947|world)/.test(t)) return 'H2';
    return 'GS';
  }
  if (paper === 'II') {
    if (/(constitution|polity|parliament|judiciar|federal|amendment|governance)/.test(t)) return 'GK';
    return 'GS';
  }
  if (paper === 'III') {
    if (/(agri|crop|food|subsid|irrigation|msp|seed|pds)/.test(t)) return 'A1';
    if (/(econom|budget|fiscal|growth|inclusive|bank|invest)/.test(t)) return 'RD';
    if (/(environment|biodiversity|conservation|climate|disaster)/.test(t)) return 'GK';
    return 'GS';
  }
  return 'GS';
}

const syllabus = [];
const cloze = [];
const seenClozeIds = new Set();

function addCloze(item) {
  if (!item || !item.id || seenClozeIds.has(item.id)) return;
  if (!item.text || !item.answer) return;
  seenClozeIds.add(item.id);
  cloze.push({
    id: String(item.id),
    p: item.p,
    topic: item.topic || '',
    text: String(item.text),
    answer: String(item.answer),
    aliases: Array.isArray(item.aliases) ? item.aliases : [],
    hint: String(item.hint || ''),
    explanation: String(item.explanation || ''),
  });
}

// 1. CSE GS I-IV (61 units)
(sylData.gs || []).forEach((u, i) => {
  const p = mapGsPaper(u.title, u.paper);
  const exams = ['CSE_MAINS_2027', 'PRELIMS_2027', 'STATE_PCS_SFS_2027'];
  if (p === 'RD' || p === 'A1') exams.push('NABARD_2027', 'RBI_GRADE_B_2027');
  syllabus.push({
    id: `cse_gs_${u.paper}_${i + 1}`,
    group: `CSE GS ${u.paper}`,
    p,
    exams,
    title: u.title,
    value_additions: u.value_additions || [],
    examples: u.examples || [],
    angles: u.argument_angles || [],
    keywords: [...(u.examples || []), ...(u.value_additions || [])].slice(0, 12),
    diagrams: u.paper === 'I' ? ['India/World outline map, schematic timeline, or geomorphic cross-section'] : u.paper === 'III' ? ['Flowchart of supply chain / ecological cycle / macro-fiscal linkage'] : ['Constitutional article flowchart / stakeholder matrix'],
    sample_prompt: `Critically examine ${u.title} with reference to contemporary Indian challenges and policy reforms. (250 words / 15 marks)`,
    marks: 15,
    words: 250,
    minutes: 10,
  });
});

// 2. CSE History Optional I & II (32 units)
(sylData.history || []).forEach((u, i) => {
  const p = u.paper === 'I' ? 'H1' : 'H2';
  syllabus.push({
    id: `cse_hist_${u.paper}_${i + 1}`,
    group: `History Optional ${u.paper}`,
    p,
    exams: ['CSE_MAINS_2027', 'PRELIMS_2027', 'STATE_PCS_SFS_2027'],
    title: u.title,
    value_additions: u.value_additions || [],
    examples: u.examples || [],
    angles: u.argument_angles || [],
    keywords: [...(u.examples || []), ...(u.value_additions || []), ...(u.argument_angles || [])].slice(0, 14),
    diagrams: u.paper === 'I'
      ? ['Locate key archaeological/epigraphic sites on India outline map; cite primary inscriptions and two historians']
      : ['Chronological phase diagram + historiographical contrast (Colonial vs Nationalist vs Marxist/Subaltern)'],
    sample_prompt: `Evaluate the major historical sources, transformations, and historiographical debates surrounding: ${u.title}. (250 words / 15 marks)`,
    marks: 15,
    words: 250,
    minutes: 10,
  });
});

// 3. IFoS Botany & Agriculture Recall Ladder modules (10 topics + curated cloze/flash/saq/mains)
(kbData.modules || []).forEach((mod) => {
  const p = mod.subject === 'Botany' ? (mod.paper === 1 ? 'B1' : 'B2') : (mod.paper === 1 ? 'A1' : 'A2');
  const exams = ['IFOS_MAINS_2027', 'STATE_PCS_SFS_2027'];
  if (mod.subject === 'Agriculture') exams.push('NABARD_2027', 'ASRB_ICAR_2027');
  else exams.push('ASRB_ICAR_2027');
  (mod.topics || []).forEach((tp) => {
    const mains = Array.isArray(tp.mains) ? tp.mains[0] : (tp.mains || null);
    const saq0 = Array.isArray(tp.saqs) ? tp.saqs[0] : null;
    const kw = [];
    if (saq0 && Array.isArray(saq0.scoring_keywords)) kw.push(...saq0.scoring_keywords);
    if (mains && Array.isArray(mains.rubric_keywords)) kw.push(...mains.rubric_keywords);
    if (mains && Array.isArray(mains.scoring_dimensions)) kw.push(...mains.scoring_dimensions.map((d) => typeof d === 'string' ? d : d.dimension || ''));
    const examples = (tp.flashcards || []).slice(0, 4).map((f) => f.front);
    syllabus.push({
      id: `ifos_${tp.id}`,
      group: `IFoS ${mod.subject} ${mod.paper === 1 ? 'I' : 'II'}`,
      p,
      exams,
      title: tp.name,
      value_additions: (tp.primer && tp.primer.high_yield_facts) ? tp.primer.high_yield_facts : (tp.primer ? [tp.primer.summary || ''].filter(Boolean) : []),
      examples,
      angles: tp.pyq_years ? [`PYQ Years: ${tp.pyq_years.join(', ')}`] : [],
      keywords: [...new Set(kw.filter(Boolean))].slice(0, 14),
      diagrams: (mains && mains.diagram_checklist) ? [].concat(mains.diagram_checklist) : ['Labelled botanical/agronomic neat diagram with scale/annotations'],
      sample_prompt: (mains && mains.question) || (saq0 && saq0.question) || `Write a concise, diagram-supported note on ${tp.name}.`,
      model_answer: (mains && mains.model_outline) || (saq0 && saq0.model_answer) || '',
      primer: tp.primer || null,
      flashcards: tp.flashcards || [],
      marks: (mains && mains.marks) || 15,
      words: (mains && mains.word_limit) || 250,
      minutes: 10,
      pyq_years: tp.pyq_years || [],
    });
    (tp.cloze || []).forEach((c) => {
      addCloze({
        id: c.id || `kb_${tp.id}_${cloze.length}`,
        p,
        topic: tp.name,
        text: c.text,
        answer: c.answer,
        aliases: [],
        hint: c.hint || '',
        explanation: c.anki_format ? c.anki_format.replace(/\{\{c1::([^}]+)\}\}/g, '$1') : (c.hint || ''),
      });
    });
  });
});

// 4. 12 NABARD ARD/ESI & IFoS English/GK Mains Descriptive Prompts
const extraMains = [
  {
    id: 'extra_nab_1', group: 'NABARD ARD & ESI', p: 'RD', exams: ['NABARD_2027', 'RBI_GRADE_B_2027', 'CSE_MAINS_2027'],
    title: 'Precision Farming & Micro-Irrigation (Per Drop More Crop)',
    value_additions: ['WUE jump: drip 85–95% vs flood 35–40%', 'PMKSY twin pillars: Har Khet Ko Pani & Per Drop More Crop', 'MIF corpus managed by NABARD'],
    examples: ['Maharashtra sugarcane drip adoption', 'Israel-India Centres of Excellence', 'IoT soil-moisture fertigation'],
    angles: ['Capital subsidy equity for smallholders', 'Energy-water nexus & solar pumps', 'Cluster FPO aggregation'],
    keywords: ['drip irrigation', 'fertigation', 'WUE', 'PMKSY', 'MIF', 'solar pump', 'smallholders', 'water table'],
    diagrams: ['Flowchart: Watershed -> Micro-storage -> Drip Fertigation -> Yield & Water Saving'],
    sample_prompt: 'Examine how micro-irrigation and precision agriculture under PMKSY can resolve India’s groundwater crisis while doubling small-farmer incomes. (400 words / 15 marks)',
    marks: 15, words: 400, minutes: 15,
  },
  {
    id: 'extra_nab_2', group: 'NABARD ARD & ESI', p: 'RD', exams: ['NABARD_2027', 'CSE_MAINS_2027'],
    title: 'FPOs & Agri Value-Chain Financing',
    value_additions: ['86.2% holdings are small & marginal (<2 ha)', '10,000 FPO Central Sector Scheme via CBBOs', 'e-NWR pledge finance & AIF 3% subvention'],
    examples: ['Sahyadri Farms (Nashik)', 'Amul dairy cooperative template', 'e-NAM inter-mandi trading'],
    angles: ['Input aggregation vs market-price power', 'Working capital bottlenecks', 'Governance & professional CEO capacity'],
    keywords: ['FPO', 'CBBO', 'e-NAM', 'e-NWR', 'WDRA', 'AIF', 'price spread', 'cold chain'],
    diagrams: ['Value-chain bar: Farm gate -> FPO grading/assaying -> e-NWR/AIF -> Direct Retail'],
    sample_prompt: 'Analyse the role of Farmer Producer Organisations (FPOs) and e-NWR financing in reducing post-harvest distress sales among marginal Indian farmers. (400 words / 15 marks)',
    marks: 15, words: 400, minutes: 15,
  },
  {
    id: 'extra_nab_3', group: 'NABARD ARD & ESI', p: 'RD', exams: ['NABARD_2027', 'RBI_GRADE_B_2027'],
    title: 'SHG–Bank Linkage & Rural Financial Inclusion',
    value_additions: ['NABARD 1992 SHG-BLP milestone', 'Panchasutra quality metrics', 'JLG model for landless tenant farmers'],
    examples: ['Kudumbashree (Kerala)', 'Lakhpati Didi under DAY-NRLM', 'E-Shakti digitisation'],
    angles: ['Collateral-free credit', 'NPAs vs graduation to micro-enterprises', 'Digital literacy & gender empowerment'],
    keywords: ['SHG', 'Panchasutra', 'JLG', 'DAY-NRLM', 'Kudumbashree', 'NABARD', 'NPA', 'collateral'],
    diagrams: ['Hierarchy: Village SHGs -> Village Organisations -> Cluster Level Federations -> Banks'],
    sample_prompt: 'Trace the evolution of the SHG–Bank Linkage Programme and discuss measures to graduate SHG members into sustainable rural micro-enterprises. (400 words / 15 marks)',
    marks: 15, words: 400, minutes: 15,
  },
  {
    id: 'extra_nab_4', group: 'NABARD ARD & ESI', p: 'RD', exams: ['NABARD_2027', 'RBI_GRADE_B_2027'],
    title: 'Flexible Inflation Targeting & Rural Food Inflation',
    value_additions: ['MPC (6 members, 4% ± 2% CPI)', 'Supply-side food shocks (TOP cobweb cycles)', 'SDF/Repo/CRR corridor'],
    examples: ['Tomato/onion spikes & OMSS wheat releases', 'Positive IOD cushioning monsoon', 'Buffer stock norms'],
    angles: ['Demand-pull vs supply-push', 'Headline vs Core CPI debate', 'Coordination of RBI monetary & government fiscal tools'],
    keywords: ['MPC', 'CPI', 'SDF', 'Repo', 'cobweb', 'OMSS', 'buffer stock', 'supply shock'],
    diagrams: ['LAF corridor diagram: SDF floor — Repo target — MSF ceiling'],
    sample_prompt: 'Why do recurring food-price shocks complicate India’s Flexible Inflation Targeting framework? Suggest coordinated monetary and supply-side remedies. (400 words / 15 marks)',
    marks: 15, words: 400, minutes: 15,
  },
  {
    id: 'extra_nab_5', group: 'NABARD ARD & ESI', p: 'A1', exams: ['NABARD_2027', 'IFOS_MAINS_2027', 'ASRB_ICAR_2027'],
    title: 'Climate-Resilient Agriculture & Natural Farming',
    value_additions: ['NICRA village resilience pilots', 'Zero-tillage, DSR rice & Happy Seeder', 'PKVY vs NMNF bio-inputs (Beejamrit/Jeevamrit)'],
    examples: ['Millets (Shree Anna) drought tolerance', 'Alternate Wetting & Drying (AWD) cutting methane', 'Zero-burning stubble mulch'],
    angles: ['Yield transition dip vs ecological gain', 'Carbon credits for farmers', 'Soil organic carbon restoration'],
    keywords: ['NICRA', 'DSR', 'AWD', 'methane', 'millets', 'PKVY', 'NMNF', 'soil carbon'],
    diagrams: ['Cycle diagram: Residue retention -> Microbial biomass -> SOC -> Water holding capacity'],
    sample_prompt: 'Evaluate the potential and adoption barriers of Climate-Resilient Agriculture and Natural Farming in sustaining India’s food security. (400 words / 15 marks)',
    marks: 15, words: 400, minutes: 15,
  },
  {
    id: 'extra_nab_6', group: 'NABARD ARD & ESI', p: 'RD', exams: ['RBI_GRADE_B_2027', 'NABARD_2027', 'CSE_MAINS_2027'],
    title: 'Priority Sector Lending, RIDF & Rural Infrastructure',
    value_additions: ['40% ANBC/CEOBSE PSL (18% Agri)', 'RIDF funded by PSL shortfalls', 'PSLC trading on e-Kuber'],
    examples: ['Cold chains & rural roads under RIDF', '75% PSL norm for RRBs/SFBs', 'KCC Animal Husbandry/Fisheries'],
    angles: ['Directed lending vs NPAs', 'Regional disparity in rural credit', 'Asset creation via LTIF/MIF'],
    keywords: ['PSL', 'ANBC', 'RIDF', 'PSLC', 'RRB', 'SFB', 'KCC', 'LTIF'],
    diagrams: ['Flow: Bank PSL shortfall -> RIDF deposit with NABARD -> State rural infra loan'],
    sample_prompt: 'Critically evaluate the effectiveness of Priority Sector Lending and RIDF in bridging regional disparities in Indian rural infrastructure. (400 words / 15 marks)',
    marks: 15, words: 400, minutes: 15,
  },
  {
    id: 'extra_ifos_en_1', group: 'IFoS General English', p: 'EN', exams: ['IFOS_MAINS_2027', 'CSE_MAINS_2027', 'NABARD_2027'],
    title: 'Essay: Forest Conservation & Developmental Justice',
    value_additions: ['PESTEL + Ecological framing', 'FRA 2006 & Gram Sabha CFR balance', 'India’s NDC 2.5–3 btCO2e additional carbon sink'],
    examples: ['Community conservation in Odisha/Mendha Lekha', 'Compensatory Afforestation (CAMPA) vs natural old-growth', 'Urban heat-island green corridors'],
    angles: ['Economy vs ecology false binary', 'Inter-generational equity', 'Nature-based Solutions (NbS)'],
    keywords: ['carbon sink', 'FRA 2006', 'CAMPA', 'intergenerational', 'biodiversity', 'livelihood', 'sustainable'],
    diagrams: ['Outline: Hook -> Thesis -> 3 thematic pillars -> Counter-view -> Way forward'],
    sample_prompt: 'Write a structured essay (600–800 words): "Forests are not obstacles to growth, but its ecological insurance."',
    marks: 100, words: 700, minutes: 20,
  },
  {
    id: 'extra_ifos_en_2', group: 'IFoS General English', p: 'EN', exams: ['IFOS_MAINS_2027', 'RBI_GRADE_B_2027'],
    title: 'Precis Writing: One-Third Condensation Drill',
    value_additions: ['Target exact 1/3 word count', 'Own words — zero direct copying', 'Title capturing central thesis + third-person past/present indirect tone'],
    examples: ['Eliminate examples, statistics, quotations, and repetitive adjectives', 'Fuse multi-sentence arguments into crisp nominal clauses'],
    angles: ['Accuracy > ornament', 'Neutral tone matching source'],
    keywords: ['title', 'one-third', 'indirect speech', 'thesis', 'concise', 'neutral'],
    diagrams: ['Draft box check: Count -> Trim modifiers -> Verify zero opinion added'],
    sample_prompt: 'Draft a crisp 1/3rd precis (~120 words) with an apt title explaining why soil organic carbon, pollinator corridors, and watershed recharge are foundational pillars of long-term agro-ecological resilience rather than optional add-ons to high-input monocultures.',
    marks: 50, words: 120, minutes: 15,
  },
  {
    id: 'extra_ifos_gk_1', group: 'IFoS General Knowledge', p: 'GK', exams: ['IFOS_MAINS_2027', 'PRELIMS_2027', 'STATE_PCS_SFS_2027'],
    title: 'Kunming–Montreal Global Biodiversity Framework (30×30)',
    value_additions: ['Target 3: ≥30% terrestrial, inland-water, marine & coastal conserved by 2030', 'OECMs (Other Effective Area-Based Conservation Measures)', 'CBD COP-15 / NBSAP revision'],
    examples: ['India’s 1,000+ Protected Areas & Biosphere Reserves', 'Community Conservation Reserves', 'Biodiversity Amendment Act 2023'],
    angles: ['Strict fortress conservation vs rights-based OECMs', 'Biodiversity finance gap ($200B/yr target)'],
    keywords: ['30x30', 'Target 3', 'OECM', 'inland water', 'CBD', 'NBSAP', 'indigenous'],
    diagrams: ['Comparison table: Protected Area vs OECM vs Community Reserve'],
    sample_prompt: 'Discuss how India can operationalise Target 3 (30×30) of the Kunming–Montreal Global Biodiversity Framework without undermining forest-dependent livelihoods. (200 words / 15 marks)',
    marks: 15, words: 200, minutes: 10,
  },
  {
    id: 'extra_ifos_gk_2', group: 'IFoS General Knowledge', p: 'GK', exams: ['IFOS_MAINS_2027', 'CSE_MAINS_2027'],
    title: 'Cooperative Federalism & Constitutional Emergency Checks',
    value_additions: ['Art. 279A GST Council (Centre 1/3, States 2/3; 3/4th majority)', 'Art. 352(4) 1-month approval & 44th Amendment safeguards', 'Art. 131 Supreme Court original jurisdiction'],
    examples: ['15th/16th Finance Commission devolution', 'Inter-State Council Art. 263', 'S.R. Bommai judicial review of Art. 356'],
    angles: ['Fiscal centralisation vs state autonomy', 'Judicial check over executive emergency powers'],
    keywords: ['Article 279A', 'Article 352', 'Article 131', 'S.R. Bommai', '44th Amendment', 'GST Council', 'devolution'],
    diagrams: ['Venn/matrix: Union — Concurrent — State powers & dispute forums'],
    sample_prompt: 'Examine how constitutional checks (44th Amendment, Article 131, and the GST Council) strengthen cooperative federalism and prevent executive overreach. (200 words / 15 marks)',
    marks: 15, words: 200, minutes: 10,
  },
  {
    id: 'extra_ifos_gk_3', group: 'IFoS General Knowledge', p: 'GK', exams: ['IFOS_MAINS_2027', 'CSE_MAINS_2027', 'PRELIMS_2027'],
    title: 'India’s Project Tiger, Project Elephant & Human-Wildlife Conflict',
    value_additions: ['NTCA statutory body (WLPA 1972 amended 2006)', 'Core + Buffer zoning & eco-sensitive zones', 'MIKE elephant corridors & radio-collaring'],
    examples: ['Terai Arc Landscape connectivity', 'E-eye thermal alerts & bio-fencing', 'Ex-gratia quick compensation'],
    angles: ['Carrying capacity spillover into agricultural fringes', 'Linear infrastructure (roads/rail) fragmentation & wildlife overpasses'],
    keywords: ['NTCA', 'WLPA 1972', 'corridor', 'buffer zone', 'linear infrastructure', 'MIKE', 'EDC'],
    diagrams: ['Landscape map: Core Patch A <-> Wildlife Corridor/Overpass <-> Core Patch B'],
    sample_prompt: 'Success of flagship species conservation in India has intensified human–wildlife conflict. Suggest ecological, technological, and community-led mitigation strategies. (200 words / 15 marks)',
    marks: 15, words: 200, minutes: 10,
  },
  {
    id: 'extra_ifos_en_3', group: 'IFoS General English', p: 'EN', exams: ['IFOS_MAINS_2027', 'CSE_MAINS_2027'],
    title: 'Formal Report / Administrative Letter Drafting',
    value_additions: ['Clear header, Ref No., Subject, Executive Summary', 'Actionable numbered recommendations with timeline & owner', 'Objective impersonal passive/active official register'],
    examples: ['Inspection report on watershed check-dams or invasive *Lantana camara* spread'],
    angles: ['Evidence + data table before recommendation', 'Zero emotional rhetoric'],
    keywords: ['Subject', 'Executive Summary', 'Findings', 'Recommendations', 'Timeline', 'Enclosure'],
    diagrams: ['Block format: Sender -> Date -> Recipient -> Subject -> Body (3 parts) -> Sign-off'],
    sample_prompt: 'As Divisional Forest Officer, draft a concise official report (~250 words) to the Chief Conservator assessing *Lantana camara* invasion in a reserve buffer and recommending a 3-phase restoration plan.',
    marks: 40, words: 250, minutes: 15,
  },
  {
    id: 'extra_rbi_en_1', group: 'RBI Grade A Paper-II Descriptive', p: 'EN', exams: ['RBI_GRADE_A_2026', 'RBI_GRADE_B_2027'],
    title: 'Short Essay 1: Digital Public Infrastructure, CBDC & Financial Stability',
    value_additions: ['UPI interoperability + Account Aggregator consent layer', 'Wholesale vs Retail e-Rupee (CBDC) design choices', 'Cyber-operational resilience & deposit substitution safeguards'],
    examples: ['Direct Benefit Transfer leakage reduction', 'Tiered wallet caps / non-remunerated retail CBDC preventing bank runs'],
    angles: ['Financial inclusion gains vs exclusion of digitally unconnected households', 'Privacy vs AML/KYC compliance'],
    keywords: ['DPI', 'UPI', 'CBDC', 'financial stability', 'Account Aggregator', 'cyber resilience', 'inclusion'],
    diagrams: ['Compact structure: Thesis -> 3 Policy Pillars -> Risk & Mitigation -> Balanced Close'],
    sample_prompt: 'Digital Public Infrastructure and retail CBDC can deepen financial inclusion while reshaping monetary transmission. Discuss opportunities and stability safeguards for Indian banking. (~250 words / 10 marks — Paper-II typed practice)',
    marks: 10, words: 250, minutes: 15,
  },
  {
    id: 'extra_rbi_en_2', group: 'RBI Grade A Paper-II Descriptive', p: 'EN', exams: ['RBI_GRADE_A_2026', 'RBI_GRADE_B_2027', 'NABARD_2026'],
    title: 'Short Essay 2: Climate Risk & Green Finance for Banks',
    value_additions: ['Physical risk (floods/heat stress on crop & infra loans) vs Transition risk (stranded carbon assets)', 'RBI Green Deposits framework & climate disclosure guidelines', 'Sovereign Green Bonds & concessional blended finance'],
    examples: ['Coastal MSME flood-exposure stress tests', 'Solar-pump & rooftop green-lending portfolios'],
    angles: ['Greenwashing & taxonomy gaps', 'Balancing rapid decarbonisation with MSME credit access'],
    keywords: ['physical risk', 'transition risk', 'green deposits', 'taxonomy', 'disclosure', 'greenwashing', 'stress test'],
    diagrams: ['Compact structure: Climate Risk Channel -> RBI Policy Tool -> Implementation Gap -> Way Forward'],
    sample_prompt: 'How do physical and transition climate risks affect bank balance sheets, and what role should central bank regulation play in scaling credible green finance in India? (~250 words / 10 marks — Paper-II typed practice)',
    marks: 10, words: 250, minutes: 15,
  },
  {
    id: 'extra_rbi_en_3', group: 'RBI Grade A Paper-II Descriptive', p: 'EN', exams: ['RBI_GRADE_A_2026', 'IFOS_MAINS_2027'],
    title: 'Precis Writing: One-Third Compression & Neutral Third-Person Title',
    value_additions: ['Strictly ~1/3 of source passage (~120 words target)', 'Zero copied phrases, zero personal opinions, zero illustrative examples', 'Descriptive title capturing the central argument in 4–7 words'],
    examples: ['Source cue: India’s formalisation wave via GST, UPI, and Labour Codes raises short-term MSME compliance costs while improving long-term credit visibility, worker social security, and fiscal buoyancy — balance transition support with regulatory simplification.'],
    angles: ['Count exact words before submitting', 'Preserve contrast/cause-effect logic without dropping the author’s concluding nuance'],
    keywords: ['Title', 'one-third', 'third person', 'own words', 'formalisation', 'MSME', 'compliance'],
    diagrams: ['3-step grid: Identify thesis -> Strip examples/stats -> Paraphrase in 1 paragraph (~120w)'],
    sample_prompt: 'Write a precis (~120 words) with an apt title on this thesis (Paper-II: 45 min total for 2 essays + 1 precis): "India’s transition toward formal credit, unified labour codes, and digital tax trails raises compliance friction for micro-enterprises initially, yet unlocks cheaper institutional finance, portable social security for gig and migrant workers, and stronger tax buoyancy—provided simplified single-window reporting cushions small firms during adjustment." (10 marks)',
    marks: 10, words: 120, minutes: 15,
  },
  {
    id: 'extra_nabard_p2_1', group: 'NABARD Phase-II Descriptive', p: 'RD', exams: ['NABARD_2026', 'IFOS_MAINS_2027', 'ASRB_ICAR_2027'],
    title: 'Agrovoltaics & Rationalisation of Farm Subsidies (ARD + ESI)',
    value_additions: ['Dual land-use: elevated solar PV + shade-tolerant horticulture/pulses', 'Reducing groundwater overdraft via metered solar feeders (PM-KUSUM)', 'Shifting distortionary input subsidies (urea/free power) to DBT, R&D & climate-resilient infrastructure'],
    examples: ['Nutrient-Based Subsidy imbalance causing N:P:K skew', 'FPO-managed agrivoltaic micro-grids selling surplus power to DISCOMs'],
    angles: ['High capex & small fragmented landholdings (<2 ha)', 'Grid evacuation infrastructure & tenant-farmer exclusion'],
    keywords: ['agrovoltaics', 'PM-KUSUM', 'farm subsidies', 'DBT', 'N:P:K skew', 'FPO', 'climate resilience'],
    diagrams: ['Flow: Input Subsidy Distortion -> Agrivoltaics/PM-KUSUM Dual Income -> Institutional Safeguards'],
    sample_prompt: 'Critically evaluate how agrovoltaics integrated with rationalised farm subsidies can simultaneously raise farmer incomes, curb groundwater depletion, and lower fiscal distortions in India. (400 words / 15 marks — NABARD Phase-II pattern)',
    marks: 15, words: 400, minutes: 20,
  },
  {
    id: 'extra_rbi_en_4', group: 'RBI Grade A Paper-II Descriptive', p: 'EN', exams: ['RBI_GRADE_A_2026', 'RBI_GRADE_B_2027'],
    title: 'Précis & Executive Summary — Digital Public Infrastructure (DPI) & CBDC',
    value_additions: ['Core thesis in 1/3rd length using own words and third-person register', 'Zero personal opinions, copied tables, or redundant examples', 'Linkage between UPI/Account Aggregator/e-Rupee and financial-inclusion resilience'],
    examples: ['Programmable CBDC subsidies (direct purpose-bound welfare)', 'Offline-capable e-Rupee retail pilots vs cyber-resilience needs'],
    angles: ['Privacy vs AML/KYC compliance balance', 'Interoperability across rural feature-phone users'],
    keywords: ['DPI', 'CBDC', 'e-Rupee', 'Account Aggregator', 'financial inclusion', 'interoperability', 'cyber resilience'],
    diagrams: ['Outline: Central Thesis -> 2 Key Arguments -> Policy Tension -> 1-Line Synthesis'],
    sample_prompt: 'Write a crisp précis (120–140 words, third-person, own words) summarising how India’s Digital Public Infrastructure — spanning UPI, Account Aggregator, and sovereign CBDC — reduces credit friction while demanding strong privacy and cyber-resilience safeguards. Give a suitable title. (RBI Gr A P-II pattern)',
    marks: 15, words: 135, minutes: 15,
  },
  {
    id: 'extra_nabard_p2_2', group: 'NABARD Phase-II Descriptive', p: 'RD', exams: ['NABARD_2026', 'IFOS_MAINS_2027', 'ASRB_ICAR_2027'],
    title: 'Climate-Resilient Agriculture, Precision Irrigation & FPO Scaling (ARD)',
    value_additions: ['Conservation Agriculture three pillars: zero/reduced till, residue mulch, crop rotation', 'Micro-irrigation ("Per Drop More Crop"): drip 85–95% vs surface 35–45% efficiency', 'FPO aggregation + e-NWR/WDRA warehouse-receipt financing curbing distress sales'],
    examples: ['CRISPR SDN-1/2 climate-tolerant varieties (exempt from GEAC GMO release rules)', 'Custom Hiring Centres lowering small-farmer mechanisation cost'],
    angles: ['Fragmented marginal holdings (<1 ha) limiting individual capex', 'Post-harvest storage losses & cold-chain gaps in perishables'],
    keywords: ['conservation agriculture', 'micro-irrigation', 'FPO', 'e-NWR', 'SDN-1', 'cold chain', 'marginal farmers'],
    diagrams: ['Flow: Climate Stress -> CA + Drip + Tolerant Seeds -> FPO/e-NWR Market Linkage'],
    sample_prompt: 'Discuss how integrating Conservation Agriculture, micro-irrigation, and Farmer Producer Organisations (FPOs) can strengthen both climate resilience and net farmer income in rainfed Indian districts. (400 words / 15 marks — NABARD Phase-II pattern)',
    marks: 15, words: 400, minutes: 20,
  },
  {
    id: 'extra_nabard_p2_3', group: 'NABARD Phase-II Descriptive', p: 'RD', exams: ['NABARD_2026', 'RBI_GRADE_B_2027', 'RBI_GRADE_A_2026'],
    title: 'Financial Inclusion Beyond Accounts — Usage, Digital Credit & Rural Micro-Enterprises (ESI)',
    value_additions: ['RBI FI-Index weights: Usage (45%) > Access (35%) > Quality (20%)', 'Shifting from account opening (PMJDY) to active credit, insurance & pension depth', 'Panchasutra-graded SHG–Bank Linkage + RSETI skill-credit handholding + PACS computerisation'],
    examples: ['BC / Bank Mitra last-mile AePS micro-ATMs', 'Household income ceiling ₹3 lakh under RBI 2022 microfinance framework'],
    angles: ['Over-indebtedness & coercive recovery risks in microfinance', 'Digital fraud/literacy gaps among elderly & women borrowers'],
    keywords: ['FI-Index', 'Usage', 'PMJDY', 'SHG-Bank Linkage', 'Panchasutra', 'RSETI', 'PACS', 'over-indebtedness'],
    diagrams: ['Ladder: Access (PMJDY/BC) -> Active Usage (UPI/Credit/Insurance) -> Quality & Protection (RB-IOS)'],
    sample_prompt: 'India has achieved near-universal bank-account access, yet meaningful rural financial inclusion requires deepening usage and quality. Evaluate key institutional and regulatory levers to bridge this gap. (400 words / 15 marks — NABARD/RBI Phase-II pattern)',
    marks: 15, words: 400, minutes: 20,
  },
];
extraMains.forEach((m) => syllabus.push(m));

// 5. 100 Newly Authored Curated Cloze Deletion Cards across H1, H2, B1, B2, A1, A2, GK, GS, RD
const curatedCloze = [
  // H1 (15)
  ['ch1_1', 'H1', 'Sources & Map Sites', 'The Neolithic site on the Bolan River documenting earliest subcontinent wheat-barley farming is ______.', 'Mehrgarh', [], 'Balochistan, c. 7000 BCE', 'Mehrgarh precedes the Harappan civilisation and documents early cotton and dentistry.'],
  ['ch1_2', 'H1', 'Sources & Map Sites', 'Subterranean pit-dwellings and dog burials alongside human skeletons characterise the Kashmir Neolithic site of ______.', 'Burzahom', [], 'Starts with B, near Srinagar', 'Burzahom yielded polished bone tools and pit-dwellings.'],
  ['ch1_3', 'H1', 'Sources & Map Sites', 'The earliest epigraphic record of official Mauryan famine-relief granaries is the ______ copper-plate inscription.', 'Sohgaura', [], 'Gorakhpur district, paired with Mahasthangarh', 'Sohgaura (Prakrit/Brahmi) stores instructions on grain distribution during drought.'],
  ['ch1_4', 'H1', 'Sources & Map Sites', 'The Besnagar Garuda Pillar inscription was erected by ______ , ambassador of Indo-Greek king Antialcidas.', 'Heliodorus', [], 'Greek Bhagavata devotee at Vidisha', 'Heliodorus dedicated the pillar to Vasudeva during Shunga king Bhagabhadra’s reign.'],
  ['ch1_5', 'H1', 'Sources & Map Sites', 'The first Ashokan edict to explicitly name him as "Devanampriya Ashoka" was the Minor Rock Edict at ______.', 'Maski', [], 'Karnataka site', 'Maski, Gujjara, Nittur, and Udegolam broke the anonymity of Piyadasi.'],
  ['ch1_6', 'H1', 'Indus Valley', 'The sole major Harappan city divided into three fortified zones — Citadel, Middle Town, and Lower Town — is ______.', 'Dholavira', [], 'Khadir Bet, Rann of Kutch', 'Dholavira engineered cascading rock-cut reservoirs and a ten-sign signboard.'],
  ['ch1_7', 'H1', 'Indus Valley', 'In Mesopotamian cuneiform records, the Harappan region is referred to by the name ______.', 'Meluhha', ['Meluha'], 'Dilmun = Bahrain, Magan = Oman', 'Meluhha exported carnelian, lapis lazuli, ivory, and timber to Ur/Akkad.'],
  ['ch1_8', 'H1', 'Indus Valley', 'Cross-ploughed furrowed rows from the Early Harappan level were uncovered at ______.', 'Kalibangan', [], 'Ghaggar valley, Rajasthan', 'Kalibangan also exposed fire altars in its Mature Harappan citadel.'],
  ['ch1_9', 'H1', 'Vedic & Heterodox', 'The Ajivika sect founded by Makkhali Gosala upheld ______ — the doctrine of absolute determinism.', 'Niyati', [], 'Fate, denying free-will karma', 'Ashoka donated Barabar caves to Ajivika monks.'],
  ['ch1_10', 'H1', 'Mauryan & Sangam', 'Ashoka’s remorse over the Kalinga War and proclamation of *dhammavijaya* appear in Major Rock Edict ______.', 'XIII', ['13', 'MRE XIII'], 'Roman numeral', 'MRE XIII also lists five contemporary Hellenistic monarchs.'],
  ['ch1_11', 'H1', 'Mauryan & Sangam', 'In classical Tamil Sangam *tinai* ecology, fertile wet-rice riverine plains are denoted by ______.', 'Marutam', ['Marudam'], 'Hills=Kurinji, Forest=Mullai', 'Five tinais link landscape ecology directly with poetic moods.'],
  ['ch1_12', 'H1', 'Gupta & Early Medieval', 'Harishena described Samudragupta’s lenient reinstatement of southern kings as ______-Moksha-Anugraha.', 'Grahana', [], 'Capture, release, favour', 'Contrasted with *Prasabhodharana* (violent uprooting) in Aryavarta.'],
  ['ch1_13', 'H1', 'Gupta & Early Medieval', 'The historian who proposed the **Integrative Polity** model critiquing R.S. Sharma’s Indian Feudalism is B.D. ______.', 'Chattopadhyaya', ['B. D. Chattopadhyaya'], 'Author of Making of Early Medieval India', 'Emphasises peripheral state formation and Rajputisation.'],
  ['ch1_14', 'H1', 'Chola & Sultanate', 'Chola *brahmadeya* village committees (*variyams*) were elected via palm-leaf lottery called ______ in Uttaramerur inscriptions.', 'Kudavolai', [], 'Pot-ticket system', 'Inscribed under Parantaka I (919 and 921 CE).'],
  ['ch1_15', 'H1', 'Mughals & Marathas', 'Akbar’s ten-year cash revenue settlement formulated by Raja Todar Mal in 1580 is known as Ain-i-______.', 'Dahsala', ['Zabti'], 'Literally ten-year', 'Based on average produce and prices over ten years across polaj/parauti/chachar/banjar.'],

  // H2 (15)
  ['ch2_1', 'H2', 'British Expansion', 'The decisive 1760 Third Carnatic War victory ending French political ambitions in India was the Battle of ______.', 'Wandiwash', ['Vandavasi'], 'Eyre Coote vs Comte de Lally', 'Followed by the Treaty of Paris (1763).'],
  ['ch2_2', 'H2', 'British Expansion', 'Peshwa Baji Rao II surrendered Maratha autonomy under a Subsidiary Alliance by signing the 1802 Treaty of ______.', 'Bassein', ['Vasai'], 'With Lord Wellesley', 'Sparked the Second Anglo-Maratha War.'],
  ['ch2_3', 'H2', 'Colonial Economy', 'The Permanent Settlement of 1793 enforced strict punctual revenue payment through the ______ Law.', 'Sunset', [], 'Auction if unpaid by dusk', 'Sub-infeudation created *patnidars* beneath zamindars.'],
  ['ch2_4', 'H2', 'Colonial Economy', 'In the 19th-century deindustrialisation debate, ______ argued against net destruction, provoking Bipan Chandra’s rebuttal.', 'Morris D. Morris', ['Morris'], '1963 article', 'Bagchi later demonstrated Bihar industrial workforce decline using Buchanan-Hamilton surveys.'],
  ['ch2_5', 'H2', 'Social Reform', 'The 1854 educational policy hailed as the "Magna Carta of English Education in India" was ______ Despatch.', 'Wood’s', ['Woods', 'Wood'], 'Charles Wood', 'Recommended vernacular primary schools and three presidency universities.'],
  ['ch2_6', 'H2', 'Social Reform', 'Jyotirao Phule dedicated his 1873 anti-caste treatise ______ to the American anti-slavery movement.', 'Gulamgiri', [], 'Literally Slavery', 'Co-founded Satyashodhak Samaj in Pune (1873).'],
  ['ch2_7', 'H2', 'Peasant & Tribal', 'Birsa Munda’s *Ulgulan* defended communal tribal landownership called ______ against *dikus*.', 'Khuntkatti', [], 'Chotanagpur lineage tenure', 'Safeguarded later under the Chotanagpur Tenancy Act, 1908.'],
  ['ch2_8', 'H2', 'Peasant & Tribal', 'The Indigo Revolt of 1859–60 was immortalised on stage by Dinabandhu Mitra’s Bengali play ______.', 'Nil Darpan', ['Neel Darpan'], 'Mirror of Indigo', 'Translated into English under James Long’s supervision.'],
  ['ch2_9', 'H2', 'Nationalism', 'The 1932 ______ Pact replaced separate Depressed Class electorates with 148 reserved seats in a joint electorate.', 'Poona', ['Pune'], 'Ambedkar & Malaviya', 'Signed during Gandhi’s Yerwada fast.'],
  ['ch2_10', 'H2', 'Nationalism', 'In Satara during the 1942 Quit India Movement, Nana Patil led a famous parallel government called ______ Sarkar.', 'Prati', ['Prati Sarkar'], 'Also known as Patri Sarkar', 'Set up *Nyayadan Mandals* (people’s courts).'],
  ['ch2_11', 'H2', 'Constitutional & Post-1947', 'The States Reorganisation Commission (1953–55) that endorsed broad linguistic reorganisation was chaired by ______.', 'Fazl Ali', ['Justice Fazl Ali'], 'With Panikkar and Kunzru', 'Resulted in the States Reorganisation Act of 1956.'],
  ['ch2_12', 'H2', 'World History', 'In *The Spirit of the Laws* (1748), ______ articulated the doctrine of separation of powers.', 'Montesquieu', [], 'French Enlightenment jurist', 'Influenced modern written constitutions including the USA.'],
  ['ch2_13', 'H2', 'World History', 'The 1834 Prussian-led German customs union that excluded Austria and integrated markets was the ______.', 'Zollverein', [], 'Economic precursor to 1871', 'Dismantled internal tariffs across German states.'],
  ['ch2_14', 'H2', 'World History', 'Germany’s sole war guilt and punitive reparations in the Treaty of Versailles (1919) rested on Article ______.', '231', ['Article 231'], 'War Guilt Clause', 'Critiqued by J.M. Keynes in *Economic Consequences of the Peace*.'],
  ['ch2_15', 'H2', 'World History', 'The 1992 treaty converting the European Community into the European Union was the Treaty of ______.', 'Maastricht', [], 'Single currency convergence criteria', 'Followed Rome (1957) and the Single European Act (1986).'],

  // B1 (10)
  ['cb1_1', 'B1', 'Microbiology & Pathology', 'Citrus canker is caused by the Gram-negative bacterium ______ citri.', 'Xanthomonas', [], 'Water-soaked raised corky lesions', 'Spreads via wind-driven rain and citrus leaf miner.'],
  ['cb1_2', 'B1', 'Microbiology & Pathology', 'Black stem rust of wheat is a heteroecious macrocyclic rust caused by ______ graminis tritici.', 'Puccinia', [], 'Alternate host: Berberis (barberry)', 'Produces urediniospores, teliospores, basidiospores, pycniospores, aeciospores.'],
  ['cb1_3', 'B1', 'Microbiology & Pathology', 'Loose smut of wheat (*Ustilago tritici*) is an internally ______-borne fungal disease controlled by hot-water treatment.', 'seed', ['seed-borne'], 'Infects ovary at anthesis', 'Jensen’s hot-water treatment or systemic carboxin/vitavax controls it.'],
  ['cb1_4', 'B1', 'Cryptogams', 'The primitive solid stele lacking a central pith, seen in *Rhynia* and *Lycopodium*, is termed a ______.', 'protostele', ['haplostele'], 'Precursor to siphonostele', 'Stelar theory was proposed by Van Tieghem and Douliot.'],
  ['cb1_5', 'B1', 'Cryptogams', 'In pteridophytes, the spore-producing heterosporous water fern used as a rice biofertiliser via *Anabaena* symbiosis is ______.', 'Azolla', [], 'High N fixation', 'Produces ~40–60 kg N/ha/crop in submerged paddy.'],
  ['cb1_6', 'B1', 'Gymnosperms', 'Coralloid roots of *Cycas* harbour nitrogen-fixing cyanobacteria belonging to the genus ______ / *Nostoc*.', 'Anabaena', ['Nostoc'], 'Apogeotropic dichotomously branched roots', 'Endophyte resides inside the algal zone of the cortex.'],
  ['cb1_7', 'B1', 'Plant Anatomy', 'In *Dracaena* (monocot), anomalous secondary growth occurs via concentric amphivasal bundles cut off by a ______ cambium.', 'extrastelar', ['secondary thickening', 'meristematic'], 'Cortical thickening ring', 'Contrasts with *Boerhavia* scattered medullary bundles.'],
  ['cb1_8', 'B1', 'Embryology', 'The direct phenotypic effect of pollen genes on maternal fruit tissues *outside* the seed (e.g., date palm) is called ______.', 'metaxenia', [], 'Distinct from xenia on endosperm', 'Coined by Swingle (1928) in *Phoenix dactylifera*.'],
  ['cb1_9', 'B1', 'Embryology', 'In *Capsella* vs *Oenothera*, the *Oenothera*-type embryo sac is unique because it is 4-nucleate and produces a ______ (2n) endosperm.', 'diploid', ['2n'], 'Only one polar nucleus fuses', 'Polygonum type is 7-celled, 8-nucleate, yielding 3n endosperm.'],
  ['cb1_10', 'B1', 'Taxonomy', 'The landmark 19th-century natural classification system dividing flowering plants into Polypetalae, Gamopetalae, and Monochlamydeae was by ______ and Hooker.', 'Bentham', ['George Bentham'], 'Genera Plantarum (1862–83)', 'Used widely in Indian herbaria (BSI/Kew).'],

  // B2 (10)
  ['cb2_1', 'B2', 'Plant Physiology', 'In C4 plants exhibiting Kranz anatomy, primary CO2 fixation inside mesophyll cells is catalysed by ______ carboxylase.', 'PEP', ['PEPC', 'phosphoenolpyruvate'], 'No oxygenase activity', 'Yields 4-carbon oxaloacetic acid (OAA), suppressing photorespiration.'],
  ['cb2_2', 'B2', 'Plant Physiology', 'The three organelles participating sequentially in C2 photorespiration are chloroplast, ______, and mitochondrion.', 'peroxisome', [], 'CPM mnemonic', 'Recovers 75% of phosphoglycolate carbon while losing 25% as CO2.'],
  ['cb2_3', 'B2', 'Plant Physiology', 'CAM plants (*Opuntia*, pineapple) open stomata at night (scotoactive) and store fixed malate inside the ______.', 'vacuole', [], 'Acidification at night', 'Decarboxylated during daytime behind closed stomata for extreme WUE.'],
  ['cb2_4', 'B2', 'Phytohormones', 'The stress hormone promoting stomatal closure via K+ efflux during drought and inducing seed dormancy is ______.', 'ABA', ['abscisic acid'], 'Antagonist to GA', 'Triggers SnRK2/SLAC1 guard-cell signalling.'],
  ['cb2_5', 'B2', 'Phytohormones', 'The gaseous phytohormone driving the **triple response** in etiolated pea seedlings and climacteric fruit ripening is ______.', 'ethylene', ['C2H4'], 'Biosynthesised from methionine via ACC', 'Ethephon releases ethylene commercially.'],
  ['cb2_6', 'B2', 'Cell & Genetics', 'The enzyme that synthesizes RNA primers during DNA replication on the lagging strand is ______.', 'primase', ['DNA primase'], 'Creates short 3\'-OH starts', 'DNA polymerase III extends Okazaki fragments; ligase seals nicks.'],
  ['cb2_7', 'B2', 'Biotechnology', 'The thermostable DNA polymerase isolated from *Thermus aquaticus* used in PCR amplification is ______ polymerase.', 'Taq', ['Taq DNA'], 'Survives 94–95 °C denaturation', 'Lacks 3′→5′ proofreading exonuclease activity.'],
  ['cb2_8', 'B2', 'Biotechnology', 'The natural "genetic engineer" bacterium whose Ti plasmid transfers T-DNA into dicot plant genomes is ______ tumefaciens.', 'Agrobacterium', [], 'Vir genes drive T-DNA excision', 'Border sequences (25 bp repeats) flank the transferred segment.'],
  ['cb2_9', 'B2', 'Ecology', 'Champion and Seth (1968) classified Indian forests into ______ major type groups based on temperature and moisture.', '16', ['sixteen'], 'Grouped into 5 major groups', 'Moist Tropical, Dry Tropical, Montane Subtropical, Montane Temperate, Alpine.'],
  ['cb2_10', 'B2', 'Ecology', 'Primary succession on bare rock surfaces begins with pioneer colonisers such as crustose ______.', 'lichens', ['lichen'], 'Secrete organic acids to weather rock', 'Followed by bryophytes, herbs, shrubs, and climax trees.'],

  // A1 (12)
  ['ca1_1', 'A1', 'Soil Science', 'A saline-sodic soil typically exhibits pH ~8.5, EC > ______ dS/m, and ESP > 15%.', '4', ['4.0'], 'Threshold distinguishing saline vs non-saline', 'Sodic (alkali) soils have EC < 4, ESP > 15, pH > 8.5, reclaimed with gypsum (CaSO4·2H2O).'],
  ['ca1_2', 'A1', 'Soil Science', 'The 2:1 expanding clay mineral responsible for high CEC (80–150 cmol/kg) and swelling/shrinking in Vertisols is ______.', 'montmorillonite', ['smectite'], 'Black cotton soils', 'Kaolinite (1:1) has low CEC (3–15 cmol/kg).'],
  ['ca1_3', 'A1', 'Soil Science', 'Sodic (alkali) soils are classically reclaimed by applying ______ followed by leaching to replace exchangeable Na+.', 'gypsum', ['CaSO4', 'calcium sulphate'], 'CaSO4·2H2O', 'Acid soils (pH < 5.5) are reclaimed with agricultural lime (CaCO3).'],
  ['ca1_4', 'A1', 'Agronomy', 'The single most critical irrigation stage in wheat (roughly 21 days after sowing) is ______ (CRI).', 'Crown Root Initiation', ['CRI'], 'Missing it slashes yield by ~30%+', 'Secondary stages: tillering, jointing, flowering, milking, dough.'],
  ['ca1_5', 'A1', 'Agronomy', 'The metric comparing total yield of intercropping against sole crops, where >1.0 indicates advantage, is ______ (LER).', 'Land Equivalent Ratio', ['LER'], 'Sum of relative yields', 'LER = (Ya/Sa) + (Yb/Sb).'],
  ['ca1_6', 'A1', 'Agronomy', 'Zero-tillage rice–wheat seeding in standing paddy residue is performed using the ______ Seeder machine.', 'Happy', ['Happy Seeder'], 'Curbs Punjab/Haryana stubble burning', 'Saves water, cuts diesel cost, and retains surface mulch.'],
  ['ca1_7', 'A1', 'Weed Science', 'The infamous wheat-mimic grassy weed (*Phalaris minor*) evolved cross-resistance primarily against the herbicide ______.', 'isoproturon', [], 'PS-II inhibitor', 'Managed via sulfosulfuron/clodinafop rotation and zero-tillage.'],
  ['ca1_8', 'A1', 'Irrigation', 'The ideal water-use efficiency range of a well-maintained surface **drip irrigation** system is roughly ______%.', '85–95', ['90', '85-95', '90%'], 'Versus ~35–40% for flood irrigation', 'Delivers water directly to the root zone minimising evaporation and deep percolation.'],
  ['ca1_9', 'A1', 'Nutrient Management', 'The immobile micronutrient whose deficiency causes **Khaira disease** in flooded rice is ______.', 'zinc', ['Zn'], 'Corrected by ZnSO4 spray/basal', 'Whip-tail of cauliflower = Mo deficiency; Marsh spot of pea = Mn deficiency.'],
  ['ca1_10', 'A1', 'Dryland Farming', 'The ratio of economic crop yield to total evapotranspiration (Y / ET) is termed ______ water-use efficiency.', 'crop', ['crop WUE'], 'Distinct from Field WUE (Y/WR)', 'Raised via mulching, anti-transpirants (kaolin), and drought-tolerant genotypes.'],
  ['ca1_11', 'A1', 'Soil Conservation', 'The Universal Soil Loss Equation (USLE) is expressed as A = R × K × L × S × C × ______.', 'P', [], 'Support practice factor (bunding, terracing)', 'R=rainfall erosivity, K=erodibility, LS=slope, C=cover management.'],
  ['ca1_12', 'A1', 'Extension & Policy', 'The CACP cost concept that adds imputed rental value of owned land and interest on fixed capital to A2+FL is ______.', 'C2', [], 'Comprehensive cost', 'Swaminathan Commission recommended MSP at 1.5× C2.'],

  // A2 (12)
  ['ca2_1', 'A2', 'Seed Technology', 'In India’s seed certification system, **Foundation Seed** carries a ______ tag and **Certified Seed** carries an azure blue tag.', 'white', [], 'Breeder = golden yellow', 'Nucleus -> Breeder (yellow) -> Foundation (white) -> Certified (azure blue).'],
  ['ca2_2', 'A2', 'Seed Technology', 'The quick biochemical viability test staining living embryonic tissue red (formazan) uses 2,3,5-triphenyl ______ chloride.', 'tetrazolium', ['TZ'], 'Topographical TZ test', 'Detects living respiring tissue even in dormant seeds.'],
  ['ca2_3', 'A2', 'Seed Technology', 'According to Harrington’s thumb rule, every 1% drop in seed moisture (5–14%) or ______ °C drop in temperature doubles seed storage life.', '5', ['5°C', '5.5'], '10°F ≈ 5.5°C', 'Lower moisture and cool air slow respiration and ageing.'],
  ['ca2_4', 'A2', 'Plant Breeding', 'The cytoplasmic-genetic male sterility (CGMS) three-line hybrid system uses A-line (male sterile), B-line (maintainer), and ______-line (restorer).', 'R', ['R-line', 'restorer'], 'Carries nuclear fertility-restorer genes', 'Used commercially in rice, pearl millet, sorghum, and pigeonpea hybrids.'],
  ['ca2_5', 'A2', 'Plant Breeding', 'Commercial heterosis exceeding the *better parent* is termed ______, while exceeding the best standard check is standard heterosis.', 'heterobeltiosis', [], 'Useful superiority over better parent', 'Coined by Fonseca and Patterson (1968).'],
  ['ca2_6', 'A2', 'IPM & Biocontrol', 'The egg parasitoid wasp widely mass-reared against lepidopteran borers (sugarcane/cotton/maize) is ______ chilonis.', 'Trichogramma', [], 'Tricho-cards released per ha', 'Larval predator *Chrysoperla carnea* targets aphids/whiteflies.'],
  ['ca2_7', 'A2', 'IPM & Biocontrol', 'In IPM thresholds, control measures must always be initiated at the ______ (ETL) — before pest density reaches EIL.', 'Economic Threshold Level', ['ETL', 'Action Threshold'], 'Always below EIL', 'EIL is the lowest density causing economic damage equal to control cost.'],
  ['ca2_8', 'A2', 'IPM & Biocontrol', 'The insecticidal crystal protein genes (*cry1Ac*, *cry2Ab*) in Bt cotton are derived from the soil bacterium ______ thuringiensis.', 'Bacillus', [], 'Targets Lepidoptera gut epithelium', 'Requires refugia rows to delay pink bollworm resistance.'],
  ['ca2_9', 'A2', 'Horticulture', 'The hormone-free cultural practice of removing apical bark ring to encourage flowering and fruit set in fruit crops (e.g., guava/litchi) is ______.', 'girdling', ['ringing'], 'Blocks phloem downward translocation', 'Temporarily elevates C:N ratio above the ring.'],
  ['ca2_10', 'A2', 'Post-Harvest', 'The physiological disorder of mango marked by white rubbery sour internal pulp in Alphonso is ______ tissue.', 'spongy', ['spongy tissue'], 'Heat convection/ripening breakdown', 'Mitigated by sod culture/mulching and timely harvest.'],
  ['ca2_11', 'A2', 'Plant Protection', 'Bordeaux mixture, the classic copper fungicide discovered by Millardet for grape downy mildew, mixes CuSO4 + ______ + water.', 'lime', ['Ca(OH)2', 'hydrated lime'], '5:5:50 standard ratio', 'Protects against foliar *Phytophthora* and *Plasmopara*.'],
  ['ca2_12', 'A2', 'Food Security & IPR', 'Under India’s PPV&FR Act (2001), the maximum total protection validity for registered **new crop varieties** (other than trees/vines) is ______ years.', '15', ['15 years'], '6 initial + 9 renewal; trees/vines 18', 'Verify extant vs new variety terms carefully.'],

  // GK / GS (14)
  ['cgk_1', 'GK', 'Polity', 'Under Article ______ of the Constitution, the Speaker of the Lok Sabha presides over a joint sitting of Parliament.', '118(4)', ['118', 'Article 118'], 'Not Article 108 (which convenes it)', 'Art. 108 provides for joint sittings; Art. 118(4) names the presiding officer.'],
  ['cgk_2', 'GK', 'Polity', 'A Presidential Ordinance under Article ______ ceases to operate six weeks from the reassembly of Parliament unless approved.', '123', ['123(2)', 'Article 123'], 'Governor counterpart is Art. 213', 'Max possible life ~6 months + 6 weeks.'],
  ['cgk_3', 'GK', 'Polity', 'Exclusive original jurisdiction of the Supreme Court in Union–State federal disputes flows from Article ______.', '131', ['Article 131'], 'Advisory opinion is Art. 143', 'Must involve a question of law or fact on which a legal right depends.'],
  ['cgk_4', 'GK', 'Polity', 'In the GST Council (Article 279A(9)), the Centre holds one-third and all States together hold ______ of weighted votes.', 'two-thirds', ['2/3', 'two thirds'], 'Decisions need 3/4th majority', 'Neither Centre nor States can pass resolutions unilaterally.'],
  ['cgk_5', 'GK', 'Environment', 'Kunming–Montreal GBF Target ______ commits nations to conserve ≥30% of terrestrial, inland-water, marine, and coastal areas by 2030.', '3', ['Target 3', '30x30'], 'Often called 30×30', 'Recognises both Protected Areas and OECMs.'],
  ['cgk_6', 'GK', 'Environment', 'The statutory body regulating benefit-sharing of Indian biological resources under the Biological Diversity Act, 2002 is the ______ (NBA).', 'National Biodiversity Authority', ['NBA'], 'Headquartered in Chennai', 'Backed by State Biodiversity Boards and village BMCs.'],
  ['cgk_7', 'GS', 'Geography', 'Warming in the western Indian Ocean paired with cooling off Sumatra signals a ______ Indian Ocean Dipole (IOD), aiding monsoon.', 'positive', ['+ve', 'positive IOD'], 'Offsets mild El Niño', 'Negative IOD suppresses Indian monsoon rainfall.'],
  ['cgk_8', 'GS', 'Geography', 'Black cotton soils (Vertisols) self-plough upon drying due to high content of ______ clay minerals.', 'smectite', ['montmorillonite'], 'Swelling-shrinking 2:1 clay', 'Ideal for rainfed cotton and soybean in the Deccan.'],
  ['cgk_9', 'GS', 'Society & Law', 'Under the 74th Amendment, the ______ Planning Committee (Art. 243ZD) consolidates Panchayat and Municipal plans at district level.', 'District', ['DPC'], 'MPC covers metro areas ≥10 lakh (243ZE)', 'Links grassroots planning to district outlays.'],
  ['cgk_10', 'GS', 'Society & Law', 'The ______ Constitutional Amendment Act (2019) inserted Articles 15(6) and 16(6) enabling 10% EWS reservation.', '103rd', ['103'], 'Upheld in Janhit Abhiyan (2022)', '101st = GST, 102nd = NCBC, 106th = Women’s reservation.'],
  ['cgk_11', 'GS', 'Science & Tech', 'ISRO’s solar observatory Aditya-L1 orbits around Lagrange Point L1 roughly ______ million km from Earth toward the Sun.', '1.5', ['1.5 million'], 'Between Earth and Sun', 'Provides continuous eclipse-free solar observation.'],
  ['cgk_12', 'GS', 'Science & Tech', 'In CRISPR-Cas9 gene editing, target specificity is dictated by an easily programmable ______ RNA rather than engineered protein fingers.', 'guide', ['gRNA', 'sgRNA'], 'Sits next to PAM site', 'Enables rapid multiplex editing in crops and therapeutics.'],
  ['cgk_13', 'GS', 'IR', 'Under UNCLOS (1982), a coastal state’s Exclusive Economic Zone extends up to ______ nautical miles from the baseline.', '200', ['200 NM'], 'Territorial Sea = 12 NM, Contiguous = 24 NM', 'Grants sovereign rights over marine resources & EEZ energy.'],
  ['cgk_14', 'GS', 'Ethics', 'Rawls’ impartiality thought-experiment for designing just institutions behind ignorance of one’s birth status is the ______ of Ignorance.', 'Veil', ['Veil of Ignorance'], 'A Theory of Justice (1971)', 'Produces the Liberty Principle and Difference Principle.'],

  // RD (12)
  ['crd_1', 'RD', 'Monetary Policy', 'India’s Monetary Policy Committee (MPC) has 6 members and targets CPI headline inflation of 4% with a ±______% band.', '2', ['2%', '±2%'], '2%–6% tolerance range', 'Governor holds the casting tie-breaker vote (RBI Act Sec. 45ZB).'],
  ['crd_2', 'RD', 'Monetary Policy', 'The collateral-free overnight absorption window that forms the floor of RBI’s LAF corridor is the ______ (SDF).', 'Standing Deposit Facility', ['SDF'], 'Introduced in 2022', 'Eliminates G-Sec collateral constraint vs fixed reverse repo.'],
  ['crd_3', 'RD', 'Monetary Policy', 'Under Basel III, the ratio mandating HQLA enough to survive a 30-day acute liquidity stress is ______ (LCR).', 'Liquidity Coverage Ratio', ['LCR'], 'NSFR is the 1-year companion', 'Both reinforce resilience post-2008 global crisis.'],
  ['crd_4', 'RD', 'NABARD & PSL', 'NABARD was created on 12 July 1982 on the recommendation of the B. ______ Committee (CRAFICARD).', 'Sivaraman', ['CRAFICARD'], '1979 committee', 'Unified RBI rural credit & ARDC functions.'],
  ['crd_5', 'RD', 'NABARD & PSL', 'The mandatory PSL target for domestic commercial banks (excluding RRBs/SFBs) is 40% overall and ______% for Agriculture.', '18', ['18%'], 'Of ANBC or CEOBSE, whichever higher', 'Check latest RBI circular for SMF/Weaker-section glide paths.'],
  ['crd_6', 'RD', 'NABARD & PSL', 'The ______ (RIDF) managed by NABARD is funded from commercial banks’ shortfalls against PSL targets.', 'Rural Infrastructure Development Fund', ['RIDF'], 'Launched 1995–96', 'Lends cheaply to State Govts for irrigation, roads, and cold chains.'],
  ['crd_7', 'RD', 'NABARD & PSL', 'In a Regional Rural Bank (RRB), equity ownership is split Centre 50% : Sponsor Bank ______% : State Govt 15%.', '35', ['35%'], 'RRB Act 1976', 'Sponsor banks supply managerial capacity and treasury linkage.'],
  ['crd_8', 'RD', 'Agri Marketing', 'CACP recommends MSP for ______ mandated crops (plus statutory FRP for sugarcane).', '22', ['22 crops'], '14 Kharif + 6 Rabi + 2 commercial', 'Final approval rests with CCEA.'],
  ['crd_9', 'RD', 'Schemes', 'Under PMFBY, the uniform farmer premium cap is 2% Kharif, ______% Rabi, and 5% commercial/horticultural crops.', '1.5', ['1.5%'], 'Lowest farmer premium tier', 'Rest of actuarial premium split 50:50 Centre:State (90:10 NE/Himalayan).'],
  ['crd_10', 'RD', 'Schemes', 'Under MGNREGA (2005), the Centre finances ______% of unskilled wages and 75% of material/semi-skilled costs.', '100', ['100%'], 'Guarantees 100 days/yr per rural household', 'Includes mandatory Gram Sabha social audits and 1/3rd women share.'],
  ['crd_11', 'RD', 'Budget & BoP', 'Fiscal Deficit minus Interest Payments equals the ______ Deficit.', 'Primary', ['Primary Deficit'], 'Measures current-year borrowing excluding legacy interest', 'Near zero primary deficit aids debt-to-GDP stabilisation.'],
  ['crd_12', 'RD', 'Indicators', 'Under the Agricultural Census, an operational holding strictly between 1 ha and 2 ha is classified as ______.', 'small', ['Small'], 'Marginal < 1 ha, Large ≥ 10 ha', 'Small + Marginal together comprise ~86.2% of Indian holdings.'],

  // Dec 2026 Recent-Exam Trap Closures (14)
  ['c26_1', 'GK', 'Polity Ratio Trap', 'Under the 74th Amendment, ______ of members of a Metropolitan Planning Committee (Art. 243ZE) are elected from municipalities/panchayats (vs 4/5 for DPC under Art. 243ZD).', 'two-thirds', ['2/3', 'two thirds'], 'Distinct from DPC’s 4/5 ratio', 'UPPSC Dec 2026 trap: MPC = 2/3 (Art. 243ZE); DPC = 4/5 (Art. 243ZD).'],
  ['c26_2', 'GK', 'Polity Ratio Trap', 'In a District Planning Committee (Art. 243ZD), ______ of total members are elected by and from the elected members of Panchayats and Municipalities.', 'four-fifths', ['4/5', 'four fifths'], 'Higher share than MPC (2/3)', 'Ratio swap between 243ZD (4/5) and 243ZE (2/3) is a classic exam trap.'],
  ['c26_3', 'RD', 'NABARD OB & DM', '______ introduced **Bounded Rationality** and the idea of "satisficing" (selecting the first acceptable option rather than optimising).', 'Herbert Simon', ['Simon'], 'Nobel laureate replacing Economic Man', 'Classical Economic Man assumes perfect information and exhaustive maximisation.'],
  ['c26_4', 'EN', 'APFC Lexical Contrast', 'In banking law, a bank’s statutory right to retain a debtor’s property already in its possession until debt repayment is a ______, whereas pledged security posted for a loan is collateral.', 'lien', ['banker lien', 'general lien'], 'Starts with L — statutory right of retention', 'APFC Dec 2026 contrast pair: lien arises by possession/law vs collateral by security agreement.'],
  ['c26_5', 'EN', 'APFC Lexical Contrast', 'Entering a brief abstract/summary and reference index of incoming official correspondence into a register is termed ______, distinct from physically storing documents (filing).', 'docketing', ['docket'], 'Secretariat procedure term', 'APFC Dec 2026 tested precise office/administrative distinction pairs.'],
  ['c26_6', 'A2', 'Applied Biotech', 'India exempts ______ and **SDN-2** genome-edited plants (lacking exogenous transgene DNA) from GEAC GMO environmental-release rules.', 'SDN-1', ['SDN1'], 'Site-Directed Nuclease-1', 'MoEFCC 2022 exemption enables fast-track crops like DRR Dhan 100 and Pusa DST Rice 1.'],
  ['c26_7', 'A2', 'Applied Biotech', 'Developed by ICAR-IARI via CRISPR-Cas9 genome editing for salinity and drought tolerance, ______ Rice 1 carries zero foreign transgene.', 'Pusa DST', ['Pusa DST Rice 1'], 'DST = Drought & Salinity Tolerant', 'Paired with DRR Dhan 100 (Kamala) released from ICAR-IIRR (verify latest ICAR notices).'],
  ['c26_8', 'RD', 'GOBARdhan Scheme', 'In the acronym GOBARdhan (*Galvanizing Organic Bio-Agro Resources Dhan*), the letter **R** stands for ______.', 'Resources', [], 'Bio-Agro ___ Dhan', 'Directly tested in NABARD Grade A previous cycle; converts cattle dung/waste to biogas & slurry.'],
  ['c26_9', 'RD', 'Rural Schemes', 'Under MGNREGA guidelines, a household **Job Card** is generally valid for ______ years before renewal.', '5', ['5 years', 'five'], 'Issued free within 15 days of application', 'Directly tested in NABARD Grade A previous cycle (verify any state portal renewal norms).'],
  ['c26_10', 'RD', 'Four Labour Codes', 'Under the Code on Wages (implemented 21 Nov 2025), exclusions such as HRA/bonus cannot exceed ______% of total remuneration — otherwise the excess is added back to wages.', '50', ['50%'], 'Known as the 50% Wage Rule', 'Raises statutory gratuity/PF calculation base; verify latest notifications before exam.'],
  ['c26_11', 'RD', 'Four Labour Codes', 'Under the Industrial Relations Code, 2020 (in force 21 Nov 2025), the threshold for mandatory government approval before layoff/retrenchment/closure rose from 100 to ______ workers.', '300', ['300 workers'], 'Triple the 1947 ID Act threshold', 'APFC Dec 2026 high-priority Labour Codes anchor (verify state amendments).'],
  ['c26_12', 'CS', 'Syllogism Trap', 'In competitive Reasoning syllogisms, the phrase "**only a few A are B**" logically denotes **Some A are B** AND ______.', 'Some A are not B', ['some a are not b', 'some are not'], 'Dual positive + negative constraint', 'Prevents assuming "All A can be B" inside possibility conclusions!'],
  ['c26_13', 'RD', 'RBI Grade A Prep', 'RBI Grade A (CSG) Paper-I uses ______ normalisation across multiple exam shifts, paired with strict sectional timers and −⅓ negative marking.', 'equipercentile', [], 'Percentile-matching method', 'Per official RBISB/DA/03/2026-27 notification: 170 Qs / 135m + 30M typed Paper II.'],
  ['c26_14', 'RD', 'Banking Safety Net', 'Deposit Insurance and Credit Guarantee Corporation (DICGC) insures bank deposits up to ₹______ lakh per depositor per bank (same right and capacity).', '5', ['5 lakh', '₹5 lakh'], 'Raised from ₹1 lakh in 2020', 'Separately recall Basel III Capital Conservation Buffer (CCB) = 2.5% of RWA (CET1).'],

  // RBI Grade A & NABARD Phase I/II Sprint Cloze (16 — closes EN, CS, GK & GS gaps)
  ['c26_en1', 'EN', 'Regulatory Vocabulary', 'To voluntarily relinquish a late fee, right, or penalty is to ______ it (not *wave*).', 'waive', [], 'Starts with W, silent E', 'Paired confusable: waive (relinquish) vs wave (gesture/oscillation).'],
  ['c26_en2', 'EN', 'Regulatory Vocabulary', 'To formally forbid or ban a predatory practice by regulation is to ______ it (distinct from *prescribe*).', 'proscribe', [], 'Opposite of prescribe', 'RBI prescribes liquidity standards and proscribes hidden penal interest.'],
  ['c26_en3', 'EN', 'Regulatory Vocabulary', 'A tactful, prudent officer is described as ______ (distinct from mathematically separate *discrete*).', 'discreet', [], 'Double-e keeps secrets together', 'Mnemonic: discreet = tactful; discrete = separated by a t.'],
  ['c26_en4', 'EN', 'Regulatory Vocabulary', 'High borrowing costs ______ against rapid private capex recovery (oppose/work against — not *mitigate*).', 'militate', [], 'Followed by "against"', 'Mitigate softens harm; militate against works strongly against an outcome.'],
  ['c26_en5', 'EN', 'Regulatory Vocabulary', 'To calm or defuse a tense negotiation is to ______ it (distinct from spreading information, *diffuse*).', 'defuse', [], 'Remove the fuse', 'Diffuse = spread widely across a space or population.'],
  ['c26_en6', 'EN', 'Regulatory Vocabulary', 'In formal precision editing, the whole ______ its parts without using the preposition "of" (e.g., "The MPC ___ six members").', 'comprises', ['comprise'], 'Active voice, no "of"', 'Or write "is composed of" in passive voice.'],
  ['c26_en7', 'EN', 'Grammar Trap', 'After verbs like *recommend*, *insist*, or *require*, the mandative subjunctive takes the bare infinitive: "The board recommended that the bank ______ its report."', 'submit', [], 'Not submits / submitted', 'Applies uniformly regardless of singular/plural subject.'],
  ['c26_en8', 'EN', 'Grammar Trap', 'Quantifier rule: use ______ for countable plural nouns (complaints, branches) and *less* for uncountable mass nouns (liquidity, time).', 'fewer', [], 'Countable plural modifier', 'Classic RBI Paper I error-spotting staple.'],
  ['c26_cs1', 'CS', 'Quant Formula', 'For a 2-year annual compounding period, the difference `CI − SI` equals `P × (r/100)²` where **r** is the annual ______%.', 'rate', ['interest rate'], '2-year shortcut', 'Saves ~40 seconds per RBI Grade A arithmetic question.'],
  ['c26_cs2', 'CS', 'Quant Formula', 'When a vehicle covers **two equal distances** at speeds *x* and *y*, average speed equals the ______ mean `2xy / (x + y)`.', 'harmonic', ['harmonic mean'], 'Strictly lower than (x+y)/2', 'Arithmetic mean overstates average speed whenever x ≠ y.'],
  ['c26_cs3', 'CS', 'Networking (NABARD)', 'In the OSI 7-layer model, TCP and UDP operate at Layer 4, the ______ Layer.', 'Transport', [], 'Layer 3 = Network (IP)', 'Handles segmentation, flow control, and end-to-end reliability.'],
  ['c26_cs4', 'CS', 'OS & Deadlocks', 'Coffman’s four deadlock conditions are Mutual Exclusion, Hold & Wait, Circular Wait, and **No ______**.', 'Preemption', [], 'Prevented by preemptive scheduling', 'Breaking any single condition eliminates deadlock.'],
  ['c26_cs5', 'CS', 'DBMS Normalisation', 'Eliminating **transitive dependencies** (non-key depending on non-key) upgrades a relational table from 2NF to ______.', '3NF', ['Third Normal Form'], 'Between 2NF and BCNF', '1NF atomic; 2NF no partial; 3NF no transitive dependency.'],
  ['c26_cs6', 'CS', 'Excel Shortcut', 'In Microsoft Excel, pressing ______ while editing a formula toggles absolute/relative `$` cell references (`A1 → $A$1`).', 'F4', [], 'Function key between F3 and F5', 'Frequent NABARD Phase I Computer Awareness staple.'],
  ['c26_gk1', 'GK', 'Global Finance', 'The Bank for International Settlements (**BIS**), host of the Basel Committee on Banking Supervision, is headquartered in ______, Switzerland.', 'Basel', [], 'Namesake of Basel III norms', 'Known as the "central bank for central banks".'],
  ['c26_gs1', 'GS', 'Environment Trap', 'Among the 8 notified pollutants in India’s Air Quality Index (AQI), the greenhouse gas **______** is explicitly excluded.', 'CO2', ['CO₂', 'carbon dioxide'], 'Not a local criteria pollutant', 'AQI tracks PM2.5, PM10, NO₂, SO₂, CO, O₃, NH₃, and Pb.'],
];
curatedCloze.forEach(([id, p, topic, text, answer, aliases, hint, explanation]) => {
  addCloze({ id, p, topic, text, answer, aliases, hint, explanation });
});

const outPath = path.join(root, 'mcq', 'syllabus_bundle.js');
const banner = `/* Generated by tools/build_syllabus_bundle.js — DO NOT hand-edit.\n * ${syllabus.length} syllabus/mains units + ${cloze.length} curated cloze deletion cards.\n * Offline-safe: zero external fetches. */\n`;
const code = `${banner}window.IFOS_SYLLABUS = ${JSON.stringify(syllabus)};\nwindow.IFOS_CLOZE = ${JSON.stringify(cloze)};\nwindow.IFOS_CROSS_LINKS = ${JSON.stringify(kbData.cross_optional_links || [])};\n`;
fs.writeFileSync(outPath, code, 'utf8');
console.log(`${outPath} — ${syllabus.length} syllabus/mains units, ${cloze.length} curated cloze cards, ${(Buffer.byteLength(code) / 1024).toFixed(0)} KB`);
