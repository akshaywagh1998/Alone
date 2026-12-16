# IFS MCQ bank audit

Snapshot: `56fc8b02c0bd12ce498c34483e79cc88333a5e7a` on `claude/funny-lovelace-acja9b`. No app code, questions or keys changed.

## Summary

| Issue type | Findings |
| --- | ---: |
| Wrong, incomplete or ambiguous answer key | 10 |
| Duplicate or near-duplicate question groups | 441 |
| Missing or empty explanation | 0 |
| Incorrect or non-explanatory rationale | 5 |
| Malformed options | 3 |
| Other stem defects (separate from the requested categories) | 2 |
| Custom question template findings (not a bank record) | 1 |

The duplicate count is one per cluster, not one per pair: **508** repeat records beyond one retained record per group. Of those groups, **103** contain at least one normalized-identical stem, and **338** contain only near-duplicates. A record can contribute to more than one issue type. These are findings, not an estimate of all remaining errors.

## Scope and method

- Offline drill: the 64 scripts under [`mcq/banks/`](mcq/banks), all loaded by [`mcq/index.html`](mcq/index.html). The 6,775 records span 689 bank blocks: EN 87, GK 59, B1 1,855, B2 1,237, A1 1,570, A2 1,919, PT 48. The repository's “PYQ” and “concept” bank scripts are included.
- Legacy Recall Ladder: all 17 `mcqs` records in [`data/ifs_knowledge_base.json`](data/ifs_knowledge_base.json), loaded by [`app.js`](app.js). The same JS file contains one custom topic template with user-supplied stems and notes, reviewed separately below. No separate keyed MCQ arrays were found in the root HTML, coaching portals, or syllabus JSON. The written PYQ registries are not MCQs; validator exceptions for those are noted separately.
- **6,792 records** were scanned for option count, blanks, duplicate option text, valid key references, position-dependent options, explanation presence, and duplicate candidates. The three missing option arrays are counted under malformed options, not again as broken keys. All other records had four nonblank choices and valid key references; no textually identical option pair or “all/none of the above” misuse was found. Operators were preserved when checking math options so that, for example, `2n − 2` and `2n + 2` were not treated as duplicates.
- Duplicate screening used Unicode/whitespace/markup normalization and pairwise TF–IDF character trigrams, with stem/key similarity and shared options to prioritize paraphrases; candidate pairs were triaged by whether they asked for the same fact or operation. Generic prompts whose choices test different facts (e.g. “Identify the correct sentence”) and numerical exercises with different inputs were not automatically counted. Broader paraphrases with little word overlap may be missed.
- Content triage compared stems, keys and rationales for conflicting alternatives, unsupported absolutes and time-sensitive claims, and spot-checked findings against the references below. The structural and similarity checks cover every record, but **independent factual verification of every key and rationale was not completed**; unlisted items are not certified correct. Sources are linked on issues where they support the proposed fix.
- Offline IDs are the app's `<paper>-<base36 FNV-1a hash of stem + "|" + options joined by "|">` from [`mcq/mcq.js`](mcq/mcq.js); they change when a stem or option changes. The location column shows the bank file and one-based block/question numbers within it. The legacy IDs are the JSON records' existing `id` fields.

## Answer keys, explanations and options

| Question ID | Location | Issue type | Finding | Suggested fix |
| --- | --- | --- | --- | --- |
| `EN-fqitle` | [english.js](mcq/banks/english.js) 1.9 | Key | Ambiguous: “was” is standard with backshift, but “is” is grammatical if the tiredness still holds; the stem gives no time for the reporting. | Specify that the report is made after the person recovered, or remove “is” as a distractor. [Cambridge Grammar][cambridge] |
| `GK-da8k1h` | [gk.js](mcq/banks/gk.js) 4.4 | Key | The keyed 18% uses ANBC alone and the stem sweeps in domestic bank categories governed by separate columns in the RBI directions. | Scope to domestic commercial banks other than RRBs and SFBs, and key 18% of ANBC or CEOBSE, whichever is higher. [RBI, §7.1][rbi] |
| `GK-1yfzax9` | [gk.js](mcq/banks/gk.js) 5.4 | Key | The keyed “30 × 30” definition leaves out inland waters and does not say this is a minimum. | Key at least 30% of terrestrial and inland-water areas and at least 30% of marine and coastal areas worldwide by 2030. [CBD Target 3][cbd3] |
| `A1-evmdc1` | [agri1.js](mcq/banks/agri1.js) 7.6 | Key | The only plausible option gives “More Crop Per Drop”; the scheme’s official wording is “Per Drop More Crop.” | Use “Har Khet Ko Pani” and “Per Drop More Crop” in the keyed option. [PMKSY][pmksy] |
| `B2-qswwgg` | [botany2.js](mcq/banks/botany2.js) 11.6 | Key | “Endemic to Meghalaya” excludes a voucher-backed record from Dima Hasao, Assam. | Ask for its endemic region and key northeast India (Meghalaya and Assam). [Current Science][nepenthes] |
| `B2-kbnphf` | [pyq_ifos2018_b2.js](mcq/banks/pyq_ifos2018_b2.js) 14.6 | Key | “Endemic to Meghalaya” excludes the documented Assam occurrence. | Key northeast India (Meghalaya and Assam), or ask where it was historically best known. [Current Science][nepenthes] |
| `B2-117inwt` | [pyq_ifos2017_b2.js](mcq/banks/pyq_ifos2017_b2.js) 13.5 | Key | 18/15 years are maximum total periods, not unconditional terms; the question makes no distinction between original and renewable validity. | Ask for the maximum total validity for new varieties and state the initial periods and separate extant-variety rule. [PPV&FR Act, §24(6)][ppv] |
| `A2-1fhv7hy` | [pyqc_a2_food.js](mcq/banks/pyqc_a2_food.js) 9.5 | Key | “Lasts” conflates the initial certificate term with the maximum after renewal. | Ask specifically for the maximum total validity and distinguish initial and extant-variety terms. [PPV&FR Act, §24(6)][ppv] |
| `A1-7u8j39` | [pyqc_a1_ext.js](mcq/banks/pyqc_a1_ext.js) 4.3 | Key | Presents lack of protein versus lack of calories as an established diagnostic explanation; that simplified split is not sufficient to distinguish these presentations. | Ask for the clinical distinction: bilateral pitting oedema in kwashiorkor versus severe wasting without oedema in marasmus. [Aetiology review][oedema] |
| `A2-1hiode5` | [pyq_ifos2017_a2_s2.js](mcq/banks/pyq_ifos2017_a2_s2.js) 13.1 | Key | A primarily protein-deficient but relatively calorie-adequate diet is stated as the established cause; the aetiology of oedematous malnutrition is not settled. | Replace the causation question with recognition of bilateral pitting oedema. [Aetiology review][oedema] |
| `EN-fqitle` | [english.js](mcq/banks/english.js) 1.9 | Explanation | The rationale allows omission of backshift only for universal truths; continued relevance or truth can also allow it. | Explain optional backshift when the reported situation is still true or relevant. [Cambridge Grammar][cambridge] |
| `GK-1d6g0e3` | [gk.js](mcq/banks/gk.js) 6.3 | Explanation | The rationale calls 3,167 the count actually camera-trapped; the NTCA reports 3,080 unique photo-captured individuals and a 3,167 minimum estimate. | Distinguish the 3,080 photographed individuals, 3,167 minimum estimate and 3,682 modelled estimate. [NTCA, §I.3][ntca] |
| `GK-1yfzax9` | [gk.js](mcq/banks/gk.js) 5.4 | Explanation | The restoration note omits the requirement that areas be under effective restoration and does not distinguish restoration from conservation. | Say “at least 30% of degraded terrestrial, inland-water, marine and coastal ecosystems under effective restoration by 2030.” [CBD Target 2][cbd2] |
| `B1-1q9tmgr` | [pyqc_b1_add.js](mcq/banks/pyqc_b1_add.js) 2.1 | Explanation | “Only algae and bacteria” incorrectly excludes late Precambrian animals and other Ediacaran biota. | Replace the aside with a reference to Precambrian microbial life and Ediacaran multicellular life. [Smithsonian][ediacaran] |
| `A2-1hiode5` | [pyq_ifos2017_a2_s2.js](mcq/banks/pyq_ifos2017_a2_s2.js) 13.1 | Explanation | The rationale gives only a historical attribution and does not explain the keyed nutritional claim or how to recognise the condition. | Explain how bilateral pitting oedema identifies oedematous malnutrition, rather than just giving a historical date. [Aetiology review][oedema] |
| `mcq_bot_04` | [Recall Ladder JSON](data/ifs_knowledge_base.json) | Malformed options | The four Puccinia match codes are in the stem but the record has no `options` array; Recall Ladder calls `current.options.forEach`. | Move the four codes into a labelled `options` array, retaining key `(a)`. |
| `mcq_agri_01` | [Recall Ladder JSON](data/ifs_knowledge_base.json) | Malformed options | The four soil-criteria match codes are embedded in the stem; there are no selectable options. | Move the four codes into a labelled `options` array, retaining key `(a)`. |
| `mcq_agri_06` | [Recall Ladder JSON](data/ifs_knowledge_base.json) | Malformed options | The four seed-tag match codes are embedded in the stem; there are no selectable options. | Move the four codes into a labelled `options` array, retaining key `(a)`. |
| `GK-16cd9cp` | [gk.js](mcq/banks/gk.js) 2.5 | Stem | “Amrita Devi and 363 Bishnois” implies a total of 364; the usual total of 363 includes her. The location key remains correct. | Write “Amrita Devi and 362 other Bishnois.” [Sahapedia][khejarli] |
| `EN-1nokzqg` | [english.js](mcq/banks/english.js) 9.6 | Stem | “In the same passage” refers to a different question (EN-lq31kt), but Practice and Mock shuffle/select questions individually. | Repeat the sentence with “catchments” in this stem, rather than relying on the preceding question. |

## Custom question template

| Template ID | Issue type | Finding | Suggested fix |
| --- | --- | --- | --- |
| [`app.js:saveCustomTopic:mcqs[0]`](app.js#L1633) | Malformed distractors and non-explanatory rationale | The template gives away the wrong answers with the literal placeholders “Inverted incorrect distractor B” and “Alternate incorrect option C”; the rationale repeats the user's note as “verified” without fact-checking it. Actual generated questions depend on the user's notes and are not checked-in bank records. | Require meaningful distractors and a rationale before creating a custom MCQ, or offer the note as a recall prompt instead. |

## Duplicate and near-duplicate findings

Each row lists all IDs in one cluster. Rewriting repeats preserves the existing bank block's written-PYQ associations. If consolidating same-paper copies instead, check those block-level associations and replace lost coverage where necessary; links are paper-specific and deleting a single row can take a linked PYQ below ten drills. Where a cluster spans papers or both apps, keep paper-specific coverage by rewriting repeats to test a different skill. The first ID is the suggested starting point, not necessarily the best wording or a fact-checked key.

| Question IDs | Issue type | Representative stem | One-line suggested fix |
| --- | --- | --- | --- |
| `GK-xrr0r7`, `B2-wlikoo` | Near duplicate | The Western Ghats were inscribed as a UNESCO World Heritage Site in: | Start with `GK-xrr0r7`; consolidate or replace repeats while preserving paper-specific links. |
| `GK-1sxq9vs`, `A1-3khbja` | Near duplicate | India’s updated NDC (2022) commits to an additional carbon sink through forest and tree cover of: | Start with `GK-1sxq9vs`; consolidate or replace repeats while preserving paper-specific links. |
| `GK-1advmob`, `B2-1j8xyx` | Near duplicate | As per ISFR 2023, the state with the largest forest cover by area is: | Start with `GK-1advmob`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-r7bsre`, `B1-9pl5cj` | Near duplicate | The genome of Tobacco Mosaic Virus (TMV) is: | Start with `B1-r7bsre`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-13d5g4e`, `B2-b9r6xc` | Near duplicate | Leghaemoglobin in legume root nodules: | Start with `B1-13d5g4e`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-aawc33`, `B1-sh666b` | Duplicate stem | Citrus canker is caused by: | Start with `B1-aawc33`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-yc69yo`, `B1-1m11422`, `A2-151q4fq` | Near duplicate | Red rot, the "cancer of sugarcane", is caused by: | Start with `B1-yc69yo`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1o6klof`, `A2-1h6349o`, `B1-7s4gd5` | Near duplicate | Green ear disease of pearl millet (bajra) is caused by: | Start with `B1-1o6klof`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1bv03xh`, `B1-58nh3` | Duplicate stem | Floridean starch is the reserve food of: | Start with `B1-1bv03xh`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-10gvtwp`, `B1-nsan5v` | Near duplicate | Diatomaceous earth is formed from: | Start with `B1-10gvtwp`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1wvk9e1`, `B1-wemn4w` | Near duplicate | In *Chara*, the sex organs on a node are arranged with: | Start with `B1-1wvk9e1`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1c9bz7i`, `B1-y9ehns` | Near duplicate | Gemma cups for vegetative reproduction are found in: | Start with `B1-1c9bz7i`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-8lahcn`, `B1-3grq7m`, `mcq_bot_08` | Near duplicate | An amphiphloic siphonostele (solenostele) is found in the rhizome of: | Start with `B1-8lahcn`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1javux7`, `B1-eyep48` | Near duplicate | Motile, multiflagellate sperms among living seed plants are found in: | Start with `B1-1javux7`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-3vjfes`, `B1-1y68rx8` | Near duplicate | In Bentham and Hooker’s *Genera Plantarum* (1862–83), gymnosperms were placed: | Start with `B1-3vjfes`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1as02t8`, `B1-2nu8w2`, `mcq_bot_10` | Near duplicate | In *Dracaena*, the secondary vascular bundles produced by the anomalous cambium are: | Start with `B1-1as02t8`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-imo9vd`, `B1-t4q7lh` | Duplicate stem | Tyloses are: | Start with `B1-imo9vd`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-wbvkud`, `B1-1l8htuw` | Near duplicate | The tunica–corpus theory of shoot apex organisation was proposed by: | Start with `B1-wbvkud`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1iuzc9e`, `mcq_bot_03` | Near duplicate | A mature *Polygonum*-type embryo sac consists of: | Start with `B1-1iuzc9e`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-47fcty`, `B1-gffm3b` | Near duplicate | Ruminate endosperm (irregular infolded surface) is found in: | Start with `B1-47fcty`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-e75xa6`, `B1-9uul1o`, `B2-1icza5p` | Near duplicate | Reserpine, used for hypertension, comes from the roots of: | Start with `B1-e75xa6`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-eeo9g4`, `B1-wx82o5` | Near duplicate | Coir is obtained from the ____ of coconut. | Start with `B1-eeo9g4`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-71b3ox`, `B1-510v6o` | Near duplicate | The concept of cellular totipotency was put forward by: | Start with `B1-71b3ox`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-dzkm58`, `B1-1mjj1b7`, `A2-183fnl5` | Near duplicate | According to Skoog and Miller (1957), a high cytokinin : auxin ratio in the medium promotes: | Start with `B1-dzkm58`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1jpsbl7`, `B2-1bwlldt`, `A2-b30xuo` | Near duplicate | The fluid mosaic model of the plasma membrane was proposed by: | Start with `B2-1jpsbl7`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-sfssmc`, `B2-1t2wf9e` | Duplicate stem | Colchicine induces polyploidy by: | Start with `B2-sfssmc`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1qdx91f`, `A2-17giwvb`, `B2-8l0j8r`, `A2-1tjrhsp` | Near duplicate | The 12 : 3 : 1 ratio for fruit colour in summer squash is an example of: | Start with `B2-1qdx91f`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1ojadai`, `B2-xswrne` | Near duplicate | The 1970 Southern corn leaf blight epidemic in the USA was linked to widespread use of: | Start with `B2-1ojadai`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1v9yuc4`, `B1-x3hfo0` | Duplicate stem | Bread wheat (*Triticum aestivum*) is: | Start with `B2-1v9yuc4`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-pi7y68`, `B2-1aaq5yr` | Near duplicate | Semi-conservative DNA replication was proved by: | Start with `B2-pi7y68`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1h4r6y1`, `A2-zburbh` | Near duplicate | Split genes (introns) were discovered by: | Start with `B2-1h4r6y1`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-q36j60`, `A2-1nab6be` | Near duplicate | Transposable elements (Ac–Ds) were discovered in maize by: | Start with `B2-q36j60`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-ll5l5w`, `B2-1b24otn` | Near duplicate | Industrial melanism in the peppered moth (*Biston betularia*) illustrates: | Start with `B2-ll5l5w`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-14o6iu9`, `B2-11azwq8`, `B2-1o9dcn3` | Duplicate stem | The term "heterosis" was coined by: | Start with `B2-14o6iu9`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-8uljtj`, `B2-761p8l`, `A2-q0lzqs` | Near duplicate | The backcross method is best suited for: | Start with `B2-8uljtj`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-teh8vv`, `B2-10hmdjy` | Near duplicate | The coefficient of variation is: | Start with `B2-teh8vv`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-4l65c9`, `A2-1jd109k` | Near duplicate | The first stable product of CO₂ fixation in C₄ plants is: | Start with `B2-4l65c9`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1lueclm`, `A2-zcm5u3` | Near duplicate | The oxygen-evolving complex of Photosystem II requires: | Start with `B2-1lueclm`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1oux77z`, `B2-1tgpkhd` | Near duplicate | The respiratory quotient (RQ) of fats such as tripalmitin is about: | Start with `B2-1oux77z`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1lr35co`, `B2-5k0l2y` | Near duplicate | The chemiosmotic hypothesis of ATP synthesis was proposed by: | Start with `B2-1lr35co`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-mfrone`, `A2-19th2sv` | Duplicate stem | The cohesion–tension theory of the ascent of sap was proposed by: | Start with `B2-mfrone`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1l7gvpa`, `A1-t4rqx8`, `B2-lntgd9` | Near duplicate | The criteria of essentiality of plant nutrients were laid down by: | Start with `B2-1l7gvpa`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-snxnwo`, `B1-1lbjm4o`, `A2-1sjyyyb` | Near duplicate | Khaira disease of rice is caused by deficiency of: | Start with `B2-snxnwo`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1oltgcq`, `B2-1o0vtz`, `A2-rj3dgl` | Near duplicate | Whiptail of cauliflower results from deficiency of: | Start with `B2-1oltgcq`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1ih4zqj`, `B2-17lsngc` | Near duplicate | The *Avena* curvature test, a bioassay for auxin, was devised by: | Start with `B2-1ih4zqj`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-h4upc4`, `B2-1f8ixjc`, `A2-38yjjo` | Duplicate stem | Vernalisation is: | Start with `B2-h4upc4`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-qrd74m`, `A2-qu8c9y` | Duplicate stem | The Michaelis constant (Km) is: | Start with `B2-qrd74m`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1so1siu`, `B2-5r40ep` | Near duplicate | The peptidyl-transferase activity of the ribosome resides in: | Start with `B2-1so1siu`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1uclw8f`, `B2-1jxbjb9` | Duplicate stem | The term "ecosystem" was coined by: | Start with `B2-1uclw8f`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1deojcs`, `B2-1lq70ak` | Near duplicate | Raunkiaer’s classification of plant life forms is based on: | Start with `B2-1deojcs`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-19j8wai`, `B2-1xr9uah`, `A1-bfhfl6` | Duplicate stem | Allelopathy is: | Start with `B2-19j8wai`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-x4gets`, `B2-3wfll1`, `B2-128e70n` | Duplicate stem | Champion and Seth (1968) classified Indian forests into: | Start with `B2-x4gets`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-qswwgg`, `B2-kbnphf` | Near duplicate | *Nepenthes khasiana*, India’s only native pitcher plant, is endemic to: | Start with `B2-qswwgg`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-16orde7`, `A2-xr93hp` | Near duplicate | Bollgard II Bt cotton carries the genes: | Start with `B2-16orde7`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-7umd8z`, `B2-1jv69pb`, `A1-1a3e33i`, `A2-1sxy7df` | Duplicate stem | In India, GM crops are approved for environmental release by: | Start with `B2-7umd8z`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1dg70r3`, `A2-13ydxlo` | Near duplicate | India’s first genome-edited rice varieties released by ICAR in 2025 are: | Start with `B2-1dg70r3`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-rklrud`, `A1-5it3zz` | Near duplicate | Cropping intensity is: | Start with `A1-rklrud`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1lpulf5`, `A1-rnmut8` | Near duplicate | A Land Equivalent Ratio (LER) greater than 1.0 shows that: | Start with `A1-1lpulf5`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-183wa4a`, `A1-1uequh1` | Near duplicate | For wheat, the most critical stage for irrigation is: | Start with `A1-183wa4a`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-udemmh`, `A1-dhie8k` | Duplicate stem | The System of Rice Intensification (SRI) was developed in: | Start with `A1-udemmh`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1buicfx`, `A1-14bal5d` | Duplicate stem | The Mexican beetle *Zygogramma bicolorata* is used for biological control of: | Start with `A1-1buicfx`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-8dklaj`, `A1-hxbxt1` | Duplicate stem | Glyphosate kills plants by inhibiting: | Start with `A1-8dklaj`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1bta349`, `A1-adduwz` | Near duplicate | Black cotton soils of the Deccan are classified in USDA Soil Taxonomy as: | Start with `A1-1bta349`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-7dhk`, `A1-1yxn8yg` | Near duplicate | Under the USDA system, clay particles are smaller than: | Start with `A1-7dhk`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-142ctsh`, `A1-j4agop` | Near duplicate | Laterite soils are formed under: | Start with `A1-142ctsh`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1orup0c`, `A1-vn9376` | Duplicate stem | Podzolisation occurs mainly under: | Start with `A1-1orup0c`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-cp4aiy`, `A1-178ba7u` | Duplicate stem | The C : N ratio of stable soil humus is about: | Start with `A1-cp4aiy`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1g0cdyo`, `A1-1kvh8ye` | Near duplicate | The average particle density of mineral soils is about: | Start with `A1-1g0cdyo`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1jqupr3`, `A1-1b45kfu` | Near duplicate | Neem-coated urea improves N-use efficiency mainly by: | Start with `A1-1jqupr3`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1ih1g4m`, `B1-1equzua`, `A1-76sh6t` | Near duplicate | Phosphate-solubilising bacteria used as biofertiliser include: | Start with `A1-1ih1g4m`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-10vll0z`, `A1-amvm33` | Near duplicate | Available phosphorus in neutral to alkaline soils is estimated by: | Start with `A1-10vll0z`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1w7fi8p`, `A1-jkzue8` | Near duplicate | IFFCO’s Nano Urea (liquid), launched in 2021, is applied as: | Start with `A1-1w7fi8p`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-15ni2ei`, `A1-9g5x5f` | Near duplicate | Sodic (alkali) soils are reclaimed mainly by: | Start with `A1-15ni2ei`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-8r6d77`, `A1-13px10k` | Duplicate stem | Bio-drainage uses: | Start with `A1-8r6d77`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-evmdc1`, `A1-1lv04bx` | Near duplicate | Pradhan Mantri Krishi Sinchayee Yojana (2015) uses the slogans: | Start with `A1-evmdc1`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1yxv9uj`, `A1-jez6zz`, `A1-1ufq051` | Duplicate stem | Alternate wetting and drying (AWD) in rice: | Start with `A1-1yxv9uj`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1ujun6g`, `A1-1m086zl` | Duplicate stem | Consumptive use of water by a crop is: | Start with `A1-1ujun6g`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1ia1siy`, `A1-18pfrgf` | Near duplicate | Mulching in dryland agriculture mainly helps by: | Start with `A1-1ia1siy`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-o3qikk`, `A1-1ownxjd`, `A2-187jdkc` | Duplicate stem | Minimum Support Prices are recommended by the: | Start with `A1-o3qikk`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1cypst7`, `A1-kzbzmn` | Near duplicate | Under PM-KISAN, eligible farmer families receive: | Start with `A1-1cypst7`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-59cgp4`, `A1-1cv8nms` | Near duplicate | Farmer premium under PMFBY (2016) for kharif food and oilseed crops is: | Start with `A1-59cgp4`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-lb9rss`, `A1-1ckt25s` | Duplicate stem | e-NAM, launched in April 2016, is: | Start with `A1-lb9rss`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-10rftrc`, `A1-x11z88` | Near duplicate | The Training and Visit (T&V) system of extension was developed by: | Start with `A1-10rftrc`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1zk7tc`, `A1-1i0lcs7`, `A1-1t7ddhj`, `A2-1i0lcs7` | Duplicate stem | The first Krishi Vigyan Kendra (KVK) was set up in 1974 at: | Start with `A1-1zk7tc`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-11zcbpq`, `A1-mhxcgz` | Near duplicate | ATMA (Agricultural Technology Management Agency) works at the level of the: | Start with `A1-11zcbpq`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1utni7q`, `A1-12x0gnr` | Duplicate stem | The Community Development Programme in India was launched on: | Start with `A1-1utni7q`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-jppyrq`, `A1-h5swuu` | Near duplicate | India became the first country to adopt a National Agroforestry Policy in: | Start with `A1-jppyrq`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-qkrl3z`, `A1-1kv4tmh` | Near duplicate | "Social forestry" was first used as a programme term in India by: | Start with `A1-qkrl3z`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1n4b6sa`, `A1-185if1b` | Near duplicate | The Central Agroforestry Research Institute (ICAR-CAFRI) is at: | Start with `A1-1n4b6sa`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1ldpeyd`, `A1-xl1b2n` | Near duplicate | The first Indian state declared fully organic (2016) was: | Start with `A1-1ldpeyd`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-4c2vh7`, `A1-1qbdzwq` | Near duplicate | The earthworm most used for vermicomposting is: | Start with `A1-4c2vh7`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-112j8c7`, `A1-mamn0u` | Near duplicate | Flooded rice fields emit methane mainly because of: | Start with `A1-112j8c7`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-f6462t`, `A1-1dfxxvq` | Near duplicate | The PUSA decomposer, developed by IARI to curb stubble burning, is a: | Start with `A1-f6462t`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-3cmoon`, `A2-1g8rgli` | Near duplicate | General combining ability (GCA) mainly reflects: | Start with `A2-3cmoon`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-18au1l2`, `A1-rm36ot` | Duplicate stem | The world’s first commercial cotton hybrid, H-4 (1970), was developed by: | Start with `A2-18au1l2`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-74t625`, `A2-1ky793f`, `B2-1rvr0wk` | Near duplicate | Sharbati Sonora wheat was developed by: | Start with `A2-74t625`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-p9xk49`, `B2-u4sswf` | Near duplicate | Apomixis interests breeders because it could: | Start with `A2-p9xk49`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1lr2jz`, `A2-1mv1x66` | Near duplicate | The tag colour of certified seed is: | Start with `A2-1lr2jz`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-12akjsj`, `A2-da3ryy` | Near duplicate | The correct sequence of seed classes is: | Start with `A2-12akjsj`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-vjr6no`, `A2-1n4o8th` | Near duplicate | Harrington’s thumb rules state that seed life doubles for every: | Start with `A2-vjr6no`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-17vuwaa`, `A2-kt9m4` | Near duplicate | India’s seed quality regulation is primarily under the: | Start with `A2-17vuwaa`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1m9d6gw`, `A2-lpehnj` | Near duplicate | The grow-out test (GOT) is used to assess: | Start with `A2-1m9d6gw`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-d56s0w`, `A2-17u9obk` | Duplicate stem | Harvest index is: | Start with `A2-d56s0w`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-149wb6e`, `B2-1hgzigk`, `A2-1d46m5u` | Duplicate stem | Maleic hydrazide is used to: | Start with `A2-149wb6e`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-14xpx1v`, `B2-ot7yqf` | Near duplicate | Chlormequat chloride (CCC, cycocel) is used in cereals mainly to: | Start with `A2-14xpx1v`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-19tvl0z`, `A2-miic6k`, `A2-dals57` | Duplicate stem | Panama wilt of banana is caused by: | Start with `A2-19tvl0z`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1x6x7v6`, `B2-1jexblk` | Near duplicate | Which is a non-climacteric fruit? | Start with `A2-1x6x7v6`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-q1xkwe`, `B2-1a8caax` | Near duplicate | 1-Methylcyclopropene (1-MCP) extends shelf life of fruits by: | Start with `A2-q1xkwe`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1omstqp`, `A2-1x9u8f7` | Near duplicate | Operation Greens (2018) initially targeted: | Start with `A2-1omstqp`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-l60tqc`, `A1-xcly58`, `A2-c4aotw`, `mcq_agri_03` | Near duplicate | The relation between Economic Threshold Level (ETL) and Economic Injury Level (EIL) is: | Start with `A2-l60tqc`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-14h0i9y`, `A2-1aoo7r3` | Duplicate stem | *Trichogramma chilonis* is: | Start with `A2-14h0i9y`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-19gk4lp`, `A2-11i90ts` | Near duplicate | "Hopper burn" in rice is caused by: | Start with `A2-19gk4lp`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1h04mzq`, `A2-fsixk4` | Near duplicate | Organophosphate and carbamate insecticides act by: | Start with `A2-1h04mzq`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-8d18zx`, `A2-1abd6u6` | Near duplicate | Molya disease of wheat and barley in Rajasthan is caused by: | Start with `A2-8d18zx`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-12raxoc`, `B1-1l1saeb` | Near duplicate | Tundu (yellow ear rot) of wheat results from the association of *Anguina tritici* with: | Start with `A2-12raxoc`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-v0msp1`, `B1-b6huxo`, `B1-1hi1zmp`, `A2-k85kbz` | Near duplicate | Karnal bunt of wheat, a quarantine concern for exports, is caused by: | Start with `A2-v0msp1`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-14bhz6t`, `B1-76z5wd` | Near duplicate | Yellow vein mosaic of okra (bhindi) is transmitted by: | Start with `A2-14bhz6t`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1wtpgvp`, `A1-k2cokl`, `A2-6uhsjt` | Duplicate stem | The National Food Security Act, 2013 covers up to: | Start with `A2-1wtpgvp`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1hk7ev1`, `A2-1hb6x3c`, `A1-b0q0rn`, `A2-6spjl7` | Near duplicate | Quality Protein Maize (QPM) has more lysine and tryptophan because of the gene: | Start with `A2-1hk7ev1`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-15zmdkg`, `B1-t0tysw` | Duplicate stem | The "Queen of Spices" is: | Start with `A2-15zmdkg`; consolidate or replace repeats while preserving paper-specific links. |
| `PT-pxx9o3`, `A1-1601yxy` | Near duplicate | Section 2 of the Forest (Conservation) Act, 1980 requires: | Start with `PT-pxx9o3`; consolidate or replace repeats while preserving paper-specific links. |
| `PT-155g159`, `A1-1sjvaw3`, `A1-rufdq8`, `B2-171vnto` | Near duplicate | The National Forest Policy, 1988 aims for forest or tree cover over: | Start with `PT-155g159`; consolidate or replace repeats while preserving paper-specific links. |
| `PT-kj39go`, `B1-l0ydcs` | Duplicate stem | Spike disease of sandalwood is caused by: | Start with `PT-kj39go`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1bktemc`, `A1-invtix` | Near duplicate | The secondary nutrients are: | Start with `A1-1bktemc`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1mk7t3s`, `A1-pflp4u` | Near duplicate | Nitrous oxide from agricultural soils is produced mainly by: | Start with `A1-1mk7t3s`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1leny8b`, `A2-1wrdtib` | Near duplicate | NDVI (Normalised Difference Vegetation Index) is calculated as: | Start with `A1-1leny8b`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-lb1oiz`, `A2-2hx27f` | Near duplicate | The auxin most widely used to induce rooting in cuttings of forest trees is: | Start with `A1-lb1oiz`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-e0diq8`, `A1-1rx5r9p` | Duplicate stem | Pendimethalin kills weeds by: | Start with `A1-e0diq8`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1j4yd13`, `B1-1a0po3w` | Near duplicate | The first step of nitrification (NH₄⁺ → NO₂⁻) is carried out mainly by: | Start with `A1-1j4yd13`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1e0zrix`, `B1-sytc4p` | Duplicate stem | Nitrifying bacteria are: | Start with `A1-1e0zrix`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-l5kh26`, `A1-19k41oj` | Near duplicate | After submergence, the pH of both acid and alkaline soils tends to move towards: | Start with `A1-l5kh26`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-16paf6f`, `A1-1l446jn` | Near duplicate | Conservation tillage is usually defined as tillage leaving at least ___ of the soil surface covered by residue after planting. | Start with `A1-16paf6f`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-73a2ck`, `A1-16ms0g` | Near duplicate | Crop evapotranspiration (ETc) is estimated as: | Start with `A1-73a2ck`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-5fy7ju`, `A1-z3671i` | Near duplicate | Typical discharge of a drip emitter is about: | Start with `A1-5fy7ju`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-17cavw3`, `A1-ycbw2v` | Near duplicate | Subsurface drip irrigation (SDI) differs from surface drip in that: | Start with `A1-17cavw3`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-rsbtam`, `A1-1k3n8rh` | Near duplicate | The Market Intervention Scheme (MIS) is used for: | Start with `A1-rsbtam`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-61a6ev`, `A2-15cqi6w` | Near duplicate | The Open Market Sale Scheme (OMSS) of FCI is used to: | Start with `A1-61a6ev`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-koqo4v`, `A1-10f2dz8` | Near duplicate | The main objective of agricultural price policy is to: | Start with `A1-koqo4v`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1umebd4`, `A1-1j35iqi` | Near duplicate | Partial budgeting is appropriate when: | Start with `A1-1umebd4`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1htel7r`, `A1-6azimg` | Near duplicate | Complete (whole-farm) budgeting is used when: | Start with `A1-1htel7r`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-5lbr0a`, `A1-ljogdf` | Duplicate stem | A good farm plan should be: | Start with `A1-5lbr0a`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-11trva2`, `A1-1ebs2lm` | Near duplicate | "Itai-itai" disease is caused by chronic exposure to: | Start with `A1-11trva2`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-gmmwdz`, `A1-1bzb2v6` | Near duplicate | The broad bed and furrow (BBF) system was developed by ICRISAT mainly for: | Start with `A1-gmmwdz`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1qysmvj`, `A1-l47ump` | Near duplicate | Compartmental bunding in dryland fields is used to: | Start with `A1-1qysmvj`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1aftrnq`, `A1-10sid6t` | Near duplicate | The three basic production decisions on a farm are: | Start with `A1-1aftrnq`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-jv8oe0`, `A1-t61g02` | Near duplicate | The least-cost combination of two inputs is where: | Start with `A1-jv8oe0`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-ch1f3l`, `A1-1xutyn3` | Near duplicate | Opportunity cost of family labour used on the farm is: | Start with `A1-ch1f3l`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1330b07`, `A1-2hztvc` | Near duplicate | A method demonstration shows farmers: | Start with `A1-1330b07`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-114s5od`, `A1-1uto8o4` | Near duplicate | A logical framework (logframe) for a programme links: | Start with `A1-114s5od`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1jut65z`, `A1-3jpalu` | Near duplicate | Shepherd’s formula for marketing efficiency is: | Start with `A1-1jut65z`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-8u3r9r`, `B1-1putrgm`, `B1-mo514p` | Near duplicate | Plant protoplasts are isolated by digesting cell walls with: | Start with `A2-8u3r9r`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1tod1j`, `B1-18q1004` | Near duplicate | The most widely used chemical fusogen for protoplasts is: | Start with `A2-1tod1j`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1cxh47t`, `B1-1klynog` | Near duplicate | A fused cell containing two different nuclei in a common cytoplasm is a: | Start with `A2-1cxh47t`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1wbjgil`, `B1-czu2gf`, `B1-1l4z72n` | Near duplicate | A cybrid (cytoplasmic hybrid) carries: | Start with `A2-1wbjgil`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-16hmx0e`, `B1-1w1xvi4` | Near duplicate | Protoplast viability is commonly tested by staining with: | Start with `A2-16hmx0e`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-7v08hu`, `B1-gd77tk` | Near duplicate | Hybrid cells after fusion can be selected by: | Start with `A2-7v08hu`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-d9bor1`, `A1-sxc3ef` | Near duplicate | Arbuscular mycorrhizal fungi improve nutrient absorption mainly of: | Start with `A2-d9bor1`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1quj6qn`, `B2-uqagi0` | Near duplicate | Ultraviolet light causes mutations mainly by forming: | Start with `A2-1quj6qn`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-cfubed`, `B2-1q73xxz` | Near duplicate | 5-Bromouracil causes mutations because it: | Start with `A2-cfubed`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-17mqymf`, `B2-1qgtpq8` | Duplicate stem | Nitrous acid causes mutations by: | Start with `A2-17mqymf`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1e4kopn`, `A2-7jben8` | Near duplicate | The "TG" series of groundnut varieties from BARC, Trombay, were developed by: | Start with `A2-1e4kopn`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-7gm189`, `B1-1jngxko` | Near duplicate | The hypersensitive response (HR) protects plants mainly by: | Start with `A2-7gm189`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1fvhlf0`, `B1-lgu0xm` | Near duplicate | Stem rust race Ug99 (Uganda, 1999) was alarming because it: | Start with `A2-1fvhlf0`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1usi4uc`, `A2-1h46qmy` | Duplicate stem | A phospholipid characteristic of the inner mitochondrial membrane is: | Start with `A2-1usi4uc`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1lb6jtf`, `A2-1rxtpk2` | Near duplicate | The outer mitochondrial membrane is relatively permeable to small molecules because it contains: | Start with `A2-1lb6jtf`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-16vkv54`, `A2-1lzrb2e`, `B1-1apwp38`, `B2-frrogs` | Near duplicate | Cytoplasmic male sterility in crops is usually linked to: | Start with `A2-16vkv54`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1rqhkmu`, `A2-qy0qyo` | Duplicate stem | Mitochondria are believed to have evolved from: | Start with `A2-1rqhkmu`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-18dhot2`, `B2-1rlr5c3` | Near duplicate | The most abundant type of DNA marker in plant genomes is: | Start with `A2-18dhot2`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1t43lvd`, `A2-1bubcbd` | Near duplicate | In marker-assisted backcrossing, "background selection" aims to: | Start with `A2-1t43lvd`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1x470hk`, `A2-tygihe` | Near duplicate | Rogueing in a seed crop means: | Start with `A2-1x470hk`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1hm97h`, `A2-17w1k6v` | Near duplicate | The Indian Minimum Seed Certification Standards prescribe an isolation distance for certified seed of wheat of about: | Start with `A2-1hm97h`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-10hiwt1`, `B2-1yfqpjf` | Duplicate stem | A hallmark of cytoplasmic inheritance is that: | Start with `A2-10hiwt1`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-yeisq0`, `B2-1rk6w0y` | Duplicate stem | Shell coiling in the snail *Limnaea* is an example of: | Start with `A2-yeisq0`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1sav5fe`, `A2-2u4km7` | Near duplicate | Sex-influenced traits are: | Start with `A2-1sav5fe`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1m6zqmr`, `A2-1r7fddd` | Near duplicate | Sex-limited traits are: | Start with `A2-1m6zqmr`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1nsain5`, `A1-1rtb2hh` | Duplicate stem | Seed replacement rate (SRR) is: | Start with `A2-1nsain5`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-10p34ls`, `A2-1fwtpm1` | Near duplicate | The SATHI portal (2023) was launched to: | Start with `A2-10p34ls`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-9mdbt`, `A1-1kz2wkz`, `B2-1ov7hcp`, `A1-1iurtxp` | Near duplicate | Available water is defined as the water held between: | Start with `A2-9mdbt`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-ffl5ca`, `A1-4o6e49` | Near duplicate | The generally recommended NPK use ratio for India, which high urea use distorts, is: | Start with `A2-ffl5ca`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1ur1ww5`, `A2-17zf9lo` | Near duplicate | Low seed replacement rates limit production mainly because: | Start with `A2-1ur1ww5`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1kp1rdb`, `A2-19qqet0` | Near duplicate | Post-harvest losses are generally higher for: | Start with `A2-1kp1rdb`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1jry5e`, `A2-1s61nu3` | Near duplicate | Climate change threatens grain production mainly through: | Start with `A2-1jry5e`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1j0ibn0`, `B2-sgyfbk` | Near duplicate | The first committed step of carotenoid biosynthesis is catalysed by: | Start with `A2-1j0ibn0`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1eo6l6d`, `A2-vmx0yv` | Near duplicate | According to NFHS-5, the share of children under five who are stunted is about: | Start with `A2-1eo6l6d`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-viuuj5`, `A2-kxgr35` | Near duplicate | Iodine deficiency disorders in India are tackled mainly through: | Start with `A2-viuuj5`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-ud9m5z`, `A2-1ccqp73` | Duplicate stem | The conventional spacing for mango orchards is about: | Start with `A2-ud9m5z`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-17p7gcx`, `A2-180j3ud` | Duplicate stem | Mango hoppers damage the crop mainly by: | Start with `A2-17p7gcx`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1k69q7h`, `A2-y2tqod` | Duplicate stem | In standard carnations, disbudding means: | Start with `A2-1k69q7h`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-kjau0o`, `A2-cj4sz2` | Near duplicate | For distant markets, standard carnations are harvested at the: | Start with `A2-kjau0o`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-129j1ry`, `B1-ey24m2` | Near duplicate | Citric acid is produced commercially by fermentation with: | Start with `B1-129j1ry`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1v2vnhz`, `B1-z6bu2j` | Duplicate stem | Streptomycin is obtained from: | Start with `B1-1v2vnhz`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1eihj2q`, `B1-1q959tm` | Near duplicate | The cholesterol-lowering statin lovastatin is produced by: | Start with `B1-1eihj2q`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-15wt7e8`, `B1-3si4gs` | Duplicate stem | Microbes suit industrial production because they: | Start with `B1-15wt7e8`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1ortr0e`, `B1-hbwsep` | Near duplicate | The life cycle of *Laminaria* shows: | Start with `B1-1ortr0e`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-kt71z5`, `B1-19g9fo8`, `B1-1yckwvj` | Near duplicate | The immunosuppressant cyclosporin is obtained from the fungus: | Start with `B1-kt71z5`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-36kage`, `B1-uxlyma`, `B1-1lr72j1` | Near duplicate | The "bulbosum method" produces haploid barley through: | Start with `B1-36kage`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1kqtnlc`, `B2-1fldnd6`, `A2-k1hjc4` | Near duplicate | Doubled haploids are valuable in breeding because they: | Start with `B1-1kqtnlc`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-extlye`, `B1-2126bi` | Near duplicate | The "male germ unit" refers to: | Start with `B1-extlye`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-osxxld`, `B1-h1xih` | Near duplicate | Pollen tube growth is by: | Start with `B1-osxxld`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-ftf9ck`, `B1-15btzl2`, `B1-1d4vz30` | Duplicate stem | Indigo dye is obtained from the leaves of: | Start with `B1-ftf9ck`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-18bsb9g`, `B1-8wxuu0` | Near duplicate | Secondary growth in *Boerhavia* is anomalous because: | Start with `B1-18bsb9g`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-s2hibx`, `B1-1xi8mm9` | Near duplicate | Normal secondary growth in dicot stems involves: | Start with `B1-s2hibx`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-yntol3`, `B1-6zgzts` | Near duplicate | The term "ethnobotany" was coined by: | Start with `B1-yntol3`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-efawcu`, `B1-1v82zf8` | Duplicate stem | The father of Indian ethnobotany is: | Start with `B1-efawcu`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-11mf9g8`, `A1-sez3dp`, `A2-1kqdsv` | Near duplicate | The Traditional Knowledge Digital Library (TKDL) was set up to: | Start with `B1-11mf9g8`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1ejo15s`, `B1-rjnlah` | Near duplicate | Ethnobotany helps drug discovery mainly by: | Start with `B1-1ejo15s`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-yiphvb`, `B1-1mv5acl` | Near duplicate | The oldest botanical garden still at its original site is at: | Start with `B1-yiphvb`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-15wf9jg`, `B1-sgho3w` | Duplicate stem | The Acharya Jagadish Chandra Bose Indian Botanic Garden at Howrah was founded in 1787 by: | Start with `B1-15wf9jg`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-19z8jrk`, `B1-18ps26` | Near duplicate | The international network that links botanical gardens for conservation is: | Start with `B1-19z8jrk`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-umkwm4`, `B2-n54cx7` | Near duplicate | Complex IV (cytochrome c oxidase) transfers electrons to: | Start with `B2-umkwm4`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1006wuo`, `B2-9fcn0t` | Near duplicate | Uncouplers such as 2,4-dinitrophenol: | Start with `B2-1006wuo`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-86mxj7`, `B2-beo2ud` | Near duplicate | The binding-change mechanism of ATP synthase (rotary catalysis) was proposed by: | Start with `B2-86mxj7`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1vpxdcf`, `A2-i1fiol`, `A2-1s8lv38` | Duplicate stem | Two-line hybrid rice uses: | Start with `B2-1vpxdcf`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1epw1q2`, `A2-1kqu734` | Near duplicate | In cytoplasmic–genetic male sterility (CGMS), fertility of the hybrid is restored by: | Start with `B2-1epw1q2`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-102j469`, `A2-19ybyuo` | Duplicate stem | Chemical hybridising agents (gametocides) are used to: | Start with `B2-102j469`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-6ebsnl`, `A2-9uqvut` | Near duplicate | The first CMS line widely used for pearl millet hybrids was: | Start with `B2-6ebsnl`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1uoc9sx`, `A2-zamvl0` | Near duplicate | The main practical advantage of male sterility in hybrid seed production is that it: | Start with `B2-1uoc9sx`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-gqng7f`, `B2-1lje2nk` | Near duplicate | Seedless watermelon is produced as a: | Start with `B2-gqng7f`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1qq59kr`, `B2-qued1q` | Near duplicate | The Bar-eye phenotype in *Drosophila* results from: | Start with `B2-1qq59kr`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-ypnjh8`, `B2-93y7ys` | Near duplicate | Crossing over within a paracentric inversion loop produces at anaphase I: | Start with `B2-ypnjh8`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1yllua4`, `B2-17jrysd`, `A2-xudzae` | Near duplicate | A reciprocal translocation heterozygote typically shows at meiosis: | Start with `B2-1yllua4`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-nii23w`, `B2-dxsd4l` | Duplicate stem | A Robertsonian translocation is: | Start with `B2-nii23w`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-l36vc6`, `B2-154vyw8` | Duplicate stem | Euploidy differs from aneuploidy in that euploidy involves: | Start with `B2-l36vc6`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-8xgouo`, `A2-x3r2nu` | Near duplicate | When the gene being transferred by backcrossing is recessive: | Start with `B2-8xgouo`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-w56k0h`, `B2-1afl6qd`, `A2-1qhvf7m` | Duplicate stem | In the pedigree method, selection begins in the: | Start with `B2-w56k0h`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1xman82`, `B2-1ouy8rb` | Near duplicate | Histone acetylation generally: | Start with `B2-1xman82`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-14edgcb`, `B2-1m7kqr` | Duplicate stem | Alternative splicing allows: | Start with `B2-14edgcb`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1nh8fip`, `B2-6prtb8`, `A2-yct5js` | Duplicate stem | B chromosomes are: | Start with `B2-1nh8fip`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-10d8q9d`, `B2-lcxgbj` | Near duplicate | High numbers of B chromosomes usually: | Start with `B2-10d8q9d`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-e2jdt1`, `B2-cjaglb` | Near duplicate | DNA may have replaced RNA as the genetic material because DNA: | Start with `B2-e2jdt1`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-r4g5tk`, `B2-1cvcsgn` | Near duplicate | In a three-point test cross, the gene in the middle is identified from: | Start with `B2-r4g5tk`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-7eu9fb`, `B2-1hfm2cf` | Near duplicate | The maximum recombination frequency observed between two genes is: | Start with `B2-7eu9fb`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1uwntn9`, `B2-17cj5vv` | Duplicate stem | Fluorescence in situ hybridisation (FISH) is used to: | Start with `B2-1uwntn9`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-bhq1f6`, `B2-1a1criv` | Near duplicate | The oxygenase reaction of Rubisco produces: | Start with `B2-bhq1f6`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1b1jfkg`, `B2-1gyvvg4` | Near duplicate | As temperature rises, Rubisco’s oxygenase activity relative to carboxylation: | Start with `B2-1b1jfkg`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-12sowt2`, `B2-blwj2c`, `A2-4c1tfg` | Duplicate stem | Article 27.3(b) of the WTO TRIPS Agreement requires members to protect plant varieties by: | Start with `B2-12sowt2`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-132oe6u`, `B1-13n4yoe`, `A2-heoh2s` | Duplicate stem | India’s first Geographical Indication (2004) was: | Start with `B2-132oe6u`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-cceyqb`, `B2-18ly1y` | Near duplicate | UPOV is: | Start with `B2-cceyqb`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1x4ke7e`, `B1-dwlq30` | Duplicate stem | Ammonification is: | Start with `B2-1x4ke7e`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1todcn5`, `B2-sm0pm4` | Near duplicate | *Agrobacterium vir* genes are induced by: | Start with `B2-1todcn5`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-15gotjw`, `B2-kxs8a` | Near duplicate | In a binary vector system: | Start with `B2-15gotjw`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-26ugr9`, `B2-lzt7fr` | Duplicate stem | Electroporation introduces DNA into protoplasts by: | Start with `B2-26ugr9`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-lsog45`, `A2-jvxb7c` | Duplicate stem | The induced-fit model of enzyme action was proposed by: | Start with `B2-lsog45`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1psx8ss`, `B2-mb288n`, `B2-zhkk1a` | Duplicate stem | The Red Data Book of Indian Plants was published by: | Start with `B2-1psx8ss`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-7gwv0s`, `B2-ivxoeb` | Near duplicate | The monoclimax theory, holding that each climatic region has one climax, was proposed by: | Start with `B2-7gwv0s`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1dhxwvt`, `A2-cgp9wv` | Duplicate stem | The usual stages of micropropagation are: | Start with `B2-1dhxwvt`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-uwqokz`, `B2-1yjyrm4` | Near duplicate | Hyperhydricity (vitrification) in cultures is: | Start with `B2-uwqokz`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-69bfxj`, `B2-1jqu4ov`, `A2-1wjzia5` | Near duplicate | Tissue-culture raised plants sold in India are certified under: | Start with `B2-69bfxj`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-ie002x`, `B2-1kh0voo` | Near duplicate | The main regulatory (rate-limiting) enzyme of glycolysis is: | Start with `B2-ie002x`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1hp7nv7`, `A1-193xbhw` | Near duplicate | Edaphic factors are those related to: | Start with `A1-1hp7nv7`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-a8smdf`, `A1-13len1` | Near duplicate | The earthy smell of moist soil comes mainly from geosmin produced by: | Start with `A1-a8smdf`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-hjvvaq`, `A1-1i00wvv` | Near duplicate | Ground-level ozone affects crops by: | Start with `A1-hjvvaq`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1f6985q`, `A1-1e5dcpy`, `A2-18h3z2p` | Near duplicate | The optimum sowing time for timely sown irrigated wheat in the north-western plains is: | Start with `A1-1f6985q`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1op75ob`, `A1-uzv5np` | Near duplicate | The usual seed rate for timely sown wheat is about: | Start with `A1-1op75ob`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-4wfpqw`, `A1-nlunwa` | Near duplicate | Row spacing commonly recommended for wheat is: | Start with `A1-4wfpqw`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-xmierg`, `A1-354xi3` | Near duplicate | The aquatic weed *Salvinia molesta* has been controlled biologically with the weevil: | Start with `A1-xmierg`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1ldcgez`, `B1-1ivkemt` | Duplicate stem | Denitrification is favoured by: | Start with `A1-1ldcgez`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-zarf3m`, `A1-1xu6krx` | Near duplicate | Deep placement of urea (e.g., urea super-granules) in rice reduces N loss mainly by: | Start with `A1-zarf3m`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-fs8g5a`, `B2-9ma1nw` | Near duplicate | The fern *Pteris vittata* is a hyperaccumulator of: | Start with `A1-fs8g5a`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1diwtag`, `A2-1qbslms` | Near duplicate | The most widespread micronutrient deficiency in Indian soils is of: | Start with `A1-1diwtag`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1oz0qq7`, `A1-puu8hn` | Near duplicate | A "plan of work" in extension specifies: | Start with `A1-1oz0qq7`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-bbmdt8`, `A1-1q9rokb` | Near duplicate | A basic principle of extension programme planning is that it should: | Start with `A1-bbmdt8`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-bullpw`, `A1-118d0at` | Near duplicate | Participatory Rural Appraisal (PRA), useful for situation analysis, was popularised by: | Start with `A1-bullpw`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-11m26cw`, `A1-ujyzi3` | Near duplicate | The national apex body for cooperative agricultural marketing in India, set up in 1958, is: | Start with `A1-11m26cw`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1azj7s9`, `A1-1ifc4wp` | Near duplicate | The Union Ministry of Cooperation was created in: | Start with `A1-1azj7s9`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1adylew`, `A1-1fznlko` | Near duplicate | For rice, the most critical stages for water stress are: | Start with `A1-1adylew`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-b0s62n`, `A1-9qkol5` | Near duplicate | For chickpea, one irrigation is best given at: | Start with `A1-b0s62n`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1s4bo6q`, `A1-1c56w0j` | Near duplicate | For sunflower, irrigation is critical at: | Start with `A1-1s4bo6q`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-13ddyfp`, `A1-9xgk14` | Duplicate stem | A cash-flow budget helps a farmer to: | Start with `A1-13ddyfp`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1xqz4zh`, `A1-fdcu3c` | Duplicate stem | An enterprise budget shows: | Start with `A1-1xqz4zh`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-13icq88`, `A1-1eso6q4` | Duplicate stem | Contract farming is: | Start with `A1-13icq88`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-5iv4zc`, `A1-15zdios` | Near duplicate | The Model Contract Farming Act circulated to states in 2018 is the: | Start with `A1-5iv4zc`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1pjoyff`, `A1-1khpjqh` | Near duplicate | A well-known early example of contract farming in India is: | Start with `A1-1pjoyff`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-4x41xo`, `A1-ozipew` | Near duplicate | A key benefit of contract farming for farmers is: | Start with `A1-4x41xo`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1veusf`, `A1-17invk4` | Near duplicate | A major risk of contract farming for farmers is: | Start with `A1-1veusf`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-vbubrr`, `A1-1g78kiz` | Near duplicate | Contract farming can exclude small farmers because: | Start with `A1-vbubrr`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-wvk358`, `A2-1qy5fb1` | Near duplicate | The National Seeds Corporation (NSC) was set up in: | Start with `A2-wvk358`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-noqrux`, `A2-1iugrx8` | Near duplicate | The Central Seed Testing Laboratory function in India is performed by the: | Start with `A2-noqrux`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1iq48p9`, `A2-wsx4rx` | Near duplicate | Transpiration increases when: | Start with `A2-1iq48p9`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1ywhghl`, `A2-kbhsde` | Duplicate stem | Guttation differs from transpiration in that it: | Start with `A2-1ywhghl`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1m15hsl`, `A2-c9kpwg` | Near duplicate | Amyloplasts are plastids that store: | Start with `A2-1m15hsl`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-12wn4ik`, `A2-mt257m` | Near duplicate | Rough endoplasmic reticulum differs from smooth ER in having: | Start with `A2-12wn4ik`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-5iwo4`, `B2-ac1fqw`, `B2-1syfuhl` | Near duplicate | Heterobeltiosis is heterosis measured over the: | Start with `A2-5iwo4`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-d16bga`, `A2-i80it6` | Near duplicate | Mendel’s laws were rediscovered in 1900 by: | Start with `A2-d16bga`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-qih3ib`, `A2-19ragrb` | Near duplicate | The Svalbard Global Seed Vault, opened in 2008, stores: | Start with `A2-qih3ib`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-5s6k7e`, `A2-1b8z830`, `B2-16rqxkj` | Duplicate stem | The CO₂ compensation point of C₄ plants is: | Start with `A2-5s6k7e`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1j6ll4r`, `B2-3nict2`, `B1-1sqc0zy`, `mcq_bot_06` | Duplicate stem | In NADP-ME type C₄ plants such as maize, bundle-sheath chloroplasts are: | Start with `A2-1j6ll4r`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1u28mpp`, `A2-1actjlf`, `A2-10l7ulj` | Near duplicate | Painter (1951) classified insect-resistance mechanisms as: | Start with `A2-1u28mpp`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-14g27dd`, `B2-1xbcunp`, `A2-1q4bsep` | Duplicate stem | Pleiotropy means that: | Start with `A2-14g27dd`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1hzbucq`, `A2-1o79iyg` | Near duplicate | In complete dominance, a monohybrid F₂ gives a genotypic ratio of: | Start with `A2-1hzbucq`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-e2lz58`, `A2-fyyekg` | Near duplicate | Penetrance refers to: | Start with `A2-e2lz58`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1qjb6fq`, `A2-p87r23` | Near duplicate | Border rows of the male parent around a hybrid seed plot help by: | Start with `A2-1qjb6fq`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-146jn1o`, `B1-4a88h9`, `A2-1e4liuz` | Near duplicate | Damping-off of tomato and chilli seedlings is caused mainly by: | Start with `A2-146jn1o`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1x15fto`, `A2-14sp8no` | Duplicate stem | Fusarium wilt of tomato is caused by: | Start with `A2-1x15fto`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-461g0q`, `B1-1k81n3c` | Duplicate stem | Common scab of potato is caused by: | Start with `A2-461g0q`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-v2j7t`, `A2-1n2q1h` | Near duplicate | Drying pulses well before storage helps mainly because it: | Start with `A2-v2j7t`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-18t742x`, `A2-eeuvxk` | Near duplicate | NFSA requires ration cards to be issued in the name of: | Start with `A2-18t742x`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-osfskl`, `A2-17r353v` | Near duplicate | If entitled foodgrains are not supplied, NFSA provides for a: | Start with `A2-osfskl`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1gkmso4`, `A1-p3kyqq` | Near duplicate | Millets are climate-resilient mainly because they: | Start with `A2-1gkmso4`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1xs87rn`, `A1-1c3hea7` | Near duplicate | AGMARK grading of farm produce is done under the: | Start with `A2-1xs87rn`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-70gf3a`, `B2-174m96q` | Near duplicate | In *Arabidopsis*, vernalisation promotes flowering by: | Start with `A2-70gf3a`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-8dux7e`, `A2-1alf0ur` | Near duplicate | The cold stimulus in vernalisation is perceived by: | Start with `A2-8dux7e`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-bm15jn`, `A1-1u446p4` | Near duplicate | The Food Corporation of India was set up in: | Start with `A2-bm15jn`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-xcfnlh`, `A2-nlnmqa` | Duplicate stem | The Targeted Public Distribution System (TPDS) was introduced in: | Start with `A2-xcfnlh`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1njbc9r`, `A2-1mswa0w` | Near duplicate | The "peace clause" agreed at the WTO Bali Ministerial (2013) concerns: | Start with `A2-1njbc9r`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-nlmny8`, `B1-1xm903i` | Near duplicate | Oomycete zoospores have: | Start with `B1-nlmny8`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-3j2qn`, `A2-1eqi4ef` | Near duplicate | Metalaxyl, a phenylamide fungicide, is specifically effective against: | Start with `B1-3j2qn`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1uxw6px`, `B1-hx8602` | Near duplicate | The life cycle of *Polysiphonia* is: | Start with `B1-1uxw6px`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-n8fiib`, `B1-1if1xd2` | Near duplicate | Coralloid roots harbour: | Start with `B1-n8fiib`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1t2cb8n`, `B1-hyht24` | Near duplicate | The sporophyte of *Riccia* consists of: | Start with `B1-1t2cb8n`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1uhyw3r`, `B1-1sr4wtd` | Near duplicate | The gametophytes of *Selaginella* are: | Start with `B1-1uhyw3r`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-15uymxy`, `B1-1ct61yc` | Near duplicate | The ligule of *Selaginella* is: | Start with `B1-15uymxy`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1qut52a`, `A2-1di3p3y` | Near duplicate | Systemic acquired resistance (SAR) is: | Start with `B1-1qut52a`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-pz5rpc`, `B1-1krobrl`, `B1-jmm2q7` | Near duplicate | Medullary (pith) bundles, by contrast, are found in: | Start with `B1-pz5rpc`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-aamats`, `B2-cuotx8` | Near duplicate | Haploid plants from anther culture were first obtained by: | Start with `B1-aamats`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-wthwsh`, `B1-1bhmh9o` | Near duplicate | Cronquist divided the Magnoliophyta into two classes: | Start with `B1-wthwsh`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1g0h5ne`, `A2-1vr2wcb` | Duplicate stem | Totipotency is: | Start with `B1-1g0h5ne`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-nttcda`, `B1-o203h5` | Near duplicate | Somatic embryos differ from adventitious shoots in being: | Start with `B1-nttcda`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1n60e24`, `B1-1iitd6e` | Near duplicate | Saffron is obtained from: | Start with `B1-1n60e24`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-12pn95x`, `B1-1kuyre8` | Near duplicate | The stamens of Malvaceae are: | Start with `B1-12pn95x`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-tbif1u`, `B1-1lwxcat` | Duplicate stem | Tea is obtained from: | Start with `B1-tbif1u`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-sue01f`, `B1-7sfw0s` | Duplicate stem | A pollinium is: | Start with `B1-sue01f`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-9y6azw`, `B2-1gc5smw` | Near duplicate | The dominance hypothesis of heterosis says that hybrid vigour comes from: | Start with `B2-9y6azw`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-panmfa`, `B1-7jxawp`, `B2-budmr6` | Near duplicate | Pyrethrins, natural insecticides, come from: | Start with `B2-panmfa`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-46qipc`, `B1-x3endc` | Near duplicate | Paclitaxel (Taxol), an anticancer drug, is a diterpenoid from: | Start with `B2-46qipc`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1lcv7se`, `A2-1xv51pp` | Duplicate stem | Phytoalexins are: | Start with `B2-1lcv7se`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-d665vq`, `B2-1bz8tf3` | Near duplicate | Palaeoendemics, unlike neoendemics, are: | Start with `B2-d665vq`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-18qfpli`, `B2-1dzrnc` | Near duplicate | The three IUCN "threatened" categories are: | Start with `B2-18qfpli`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-hnxkvz`, `B2-f54tlh` | Near duplicate | According to Forest Survey of India forest-type mapping, the most extensive forest type group in India is: | Start with `B2-hnxkvz`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-byisvv`, `B1-9xnujo` | Near duplicate | Residues with a wide C:N ratio, such as cereal straw, when added to soil: | Start with `A1-byisvv`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1jk6ln5`, `A2-17rs8we` | Near duplicate | Rising atmospheric CO₂ benefits the growth of: | Start with `A1-1jk6ln5`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1ft1bjb`, `A1-1rjlo0x` | Duplicate stem | The critical period of crop–weed competition is: | Start with `A1-1ft1bjb`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1r9l7kr`, `B2-whaigu` | Near duplicate | Acid rain is caused mainly by: | Start with `A1-1r9l7kr`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-16hm46e`, `B2-1950frv` | Duplicate stem | Plants absorb nitrogen mainly as: | Start with `A1-16hm46e`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-chzkru`, `A1-nenkei` | Near duplicate | Phosphorus availability in soil is highest at a pH of about: | Start with `A1-chzkru`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1hy2fnr`, `B2-1yigkp9` | Duplicate stem | Greenhouse gases warm the Earth by: | Start with `A1-1hy2fnr`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-wj45p7`, `A1-i5wqib` | Duplicate stem | Water hyacinth is controlled biologically by: | Start with `A1-wj45p7`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-himdps`, `A2-l9rwmj` | Near duplicate | Sterility mosaic disease of pigeonpea is transmitted by: | Start with `A1-himdps`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-9fy8xb`, `A1-1eoot0e` | Near duplicate | The cost concept A2 + FL includes: | Start with `A1-9fy8xb`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1jc8w8i`, `A2-1h23woz` | Duplicate stem | The "powerhouse of the cell" is the: | Start with `A2-1jc8w8i`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-7g45w`, `A1-1q2fiy1` | Near duplicate | Certified seed is produced from: | Start with `A2-7g45w`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-132ihaw`, `A1-1e5bbl7` | Near duplicate | Kaolin sprayed on leaves acts as: | Start with `A2-132ihaw`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1a3jott`, `A2-1pq73m4` | Near duplicate | Cytokinesis in plant cells takes place by: | Start with `A2-1a3jott`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1givens`, `B2-15qdnwi` | Duplicate stem | In plants, β-oxidation of fatty acids occurs mainly in: | Start with `A2-1givens`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-ftz2nu`, `B2-11kfnwe` | Near duplicate | Each turn of β-oxidation removes: | Start with `A2-ftz2nu`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-zuxbej`, `A2-r7rsrk` | Near duplicate | The pre-harvest interval (waiting period) is: | Start with `A2-zuxbej`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-dq3lro`, `B2-iya4us` | Near duplicate | Gibberellins were first discovered from a fungus that causes: | Start with `A2-dq3lro`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-o86lgg`, `A2-3bjkx9` | Duplicate stem | Vitamin A deficiency causes: | Start with `A2-o86lgg`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-5hrbpq`, `A2-1tfox2` | Near duplicate | In peninsular India, grapes are usually: | Start with `A2-5hrbpq`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-di79ov`, `A2-1db1rnl` | Near duplicate | Arka Rakshak, an IIHR tomato hybrid, resists: | Start with `A2-di79ov`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-s1cpv3`, `A2-g2dqzm` | Near duplicate | A major structural constraint on Indian food production is: | Start with `A2-s1cpv3`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1hcmc8`, `A1-180j1i0` | Near duplicate | Over-exploitation of groundwater is most serious in: | Start with `A2-1hcmc8`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-q3pnpg`, `A2-aor4c6` | Near duplicate | Chilling injury occurs in tropical fruits such as banana when they are stored below about: | Start with `A2-q3pnpg`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1nbjnn0`, `B1-4hxvng` | Near duplicate | At the time of pollination, the *Pinus* pollen grain is: | Start with `B1-1nbjnn0`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1peym8g`, `B1-13vgn17` | Near duplicate | The interval between pollination and fertilisation in *Pinus* is about: | Start with `B1-1peym8g`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-132e8fe`, `B1-do29s0` | Near duplicate | F. E. Fritsch classified algae into eleven classes mainly on the basis of: | Start with `B1-132e8fe`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-49a48f`, `A2-26s2u9` | Near duplicate | Free-living nitrogen-fixing bacteria used as biofertilisers include: | Start with `B1-49a48f`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-dt9588`, `B1-116kswe` | Near duplicate | The nutritive tissue for the gymnosperm embryo is the: | Start with `B1-dt9588`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-657a0c`, `A2-17uekkl` | Duplicate stem | Black stem rust of wheat is caused by: | Start with `B1-657a0c`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-rm2lkj`, `B1-ma3p54` | Near duplicate | The earliest known vascular plant fossil is: | Start with `B1-rm2lkj`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-h35rxi`, `B1-9f4zfk` | Near duplicate | The interpolation (antithetic) theory holds that the sporophyte: | Start with `B1-h35rxi`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1w9okjr`, `B2-2uu0sp`, `B1-15shjgf` | Near duplicate | Vavilov located centres of origin by finding regions with: | Start with `B1-1w9okjr`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-n1jdil`, `B1-1e2zejj` | Near duplicate | Kapok floss, used for stuffing pillows and life jackets, comes from: | Start with `B1-n1jdil`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-17w6c4k`, `B1-1rdo02e` | Near duplicate | The Birbal Sahni Institute of Palaeosciences is located in: | Start with `B1-17w6c4k`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-17fov6u`, `B1-j2k68u` | Near duplicate | Bentham and Hooker’s classification was published in: | Start with `B1-17fov6u`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-3eeamw`, `B1-cu64sh` | Near duplicate | The stamens of Papilionoideae are usually: | Start with `B1-3eeamw`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1wngpt0`, `B2-1ifjhwq` | Duplicate stem | The three levels of biodiversity are: | Start with `B1-1wngpt0`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-d720y8`, `B2-ppfjqk` | Near duplicate | A biosphere reserve is divided into: | Start with `B1-d720y8`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1b3mesy`, `A2-wpwca3` | Duplicate stem | Apomixis is: | Start with `B1-1b3mesy`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-10z9jqb`, `B2-l8j05n` | Near duplicate | In diplospory, the embryo sac develops from: | Start with `B1-10z9jqb`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-dqxx7e`, `A2-1xltji3` | Near duplicate | The most widely used plant tissue culture medium was developed by: | Start with `B1-dqxx7e`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1kk51fy`, `B1-8zo363` | Duplicate stem | The term "somaclonal variation" was coined by: | Start with `B1-1kk51fy`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1rqs4h3`, `B1-f0qdhm` | Near duplicate | The first interspecific somatic hybrid plant was produced by Carlson (1972) between: | Start with `B1-1rqs4h3`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-g1g3lx`, `B2-14on3s4` | Duplicate stem | Bread wheat (AABBDD) is an example of: | Start with `B2-g1g3lx`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-fo3aqn`, `B2-1pfwxh1` | Near duplicate | The Miller–Urey experiment (1953) showed that: | Start with `B2-fo3aqn`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1p40qga`, `A2-1dl94kw` | Near duplicate | *Agrobacterium*-mediated transformation transfers: | Start with `B2-1p40qga`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1qohkbj`, `A1-6v1hy2` | Near duplicate | Plant varieties in India are protected under the: | Start with `B2-1qohkbj`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-3he6`, `A2-1t9k92c` | Duplicate stem | Under the PPV&FR Act, farmers may: | Start with `B2-3he6`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-117inwt`, `A2-1fhv7hy` | Near duplicate | Protection under the PPV&FR Act lasts for: | Start with `B2-117inwt`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-s4yihq`, `B2-18ly0e4` | Near duplicate | Homologous organs: | Start with `B2-s4yihq`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1vv204m`, `B2-1ru7oza` | Near duplicate | The biogenetic law ("ontogeny recapitulates phylogeny") was proposed by: | Start with `B2-1vv204m`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-2bzv0`, `B2-cg7pj7` | Near duplicate | The Calvin cycle is called autocatalytic because: | Start with `B2-2bzv0`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-hb3sqb`, `A2-1n7qgwd` | Near duplicate | Paclobutrazol is applied to mango to: | Start with `B2-hb3sqb`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1a1q38e`, `B1-1o168yi` | Near duplicate | Phytoremediation is: | Start with `B2-1a1q38e`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-18twtjn`, `A2-fdn492` | Near duplicate | An Integrated Farming System (IFS) combines: | Start with `A1-18twtjn`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1llzpex`, `A1-wicdc9` | Near duplicate | The rice–wheat cropping system of the Indo-Gangetic Plains in India covers about: | Start with `A1-1llzpex`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-jq9r11`, `A2-1pshh2n` | Near duplicate | Deficiency symptoms first appear on older leaves for: | Start with `A1-jq9r11`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1l2cv5h`, `B1-1u88al` | Near duplicate | Soil solarisation means: | Start with `A1-1l2cv5h`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-eclhgs`, `A1-uxqq1b` | Near duplicate | Integrated Nutrient Management (INM) combines: | Start with `A1-eclhgs`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1a4iufj`, `A1-1qgm166` | Near duplicate | In relay cropping: | Start with `A1-1a4iufj`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1ercp94`, `A1-1t26j5r` | Near duplicate | MGNREGA (2005) guarantees each rural household: | Start with `A1-1ercp94`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-104rk7h`, `B2-eca0dw` | Near duplicate | A 9:7 ratio, first seen in sweet pea flower colour, indicates: | Start with `A2-104rk7h`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-jm8hvr`, `B2-5t1gok` | Near duplicate | A 15:1 ratio, as in capsule shape of shepherd’s purse (*Capsella*), indicates: | Start with `A2-jm8hvr`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-14nbn4x`, `B2-1gm194w` | Duplicate stem | The reaction-centre chlorophylls of PSII and PSI are: | Start with `A2-14nbn4x`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-btbe0w`, `B2-1v3n6lr` | Near duplicate | The herbicide DCMU (diuron) blocks: | Start with `A2-btbe0w`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1bp1om`, `B2-1t8jyx5` | Near duplicate | Compared with morphological or isozyme markers, DNA markers are: | Start with `A2-1bp1om`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-175bkld`, `A2-rghs78` | Near duplicate | A major constraint in food grain procurement is that it is: | Start with `A2-175bkld`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-ci7s5u`, `A2-1v80yt0` | Near duplicate | The Decentralised Procurement (DCP) scheme, begun in 1997–98, lets: | Start with `A2-ci7s5u`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-bhvxxh`, `A2-x7d4za` | Near duplicate | Stunting in children is measured by: | Start with `A2-bhvxxh`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-ggkyc1`, `A2-f8bmgc` | Near duplicate | Combining cereals and pulses improves protein quality because: | Start with `A2-ggkyc1`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1b0ib1b`, `B1-1r8sob8` | Near duplicate | Early wood differs from late wood in having: | Start with `B1-1b0ib1b`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-b9ucmq`, `A2-104v2lc` | Duplicate stem | Viroids are: | Start with `B1-b9ucmq`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1n1q176`, `A2-dzqut2` | Near duplicate | Typical symptoms of virus disease include: | Start with `B1-1n1q176`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-dl0ms2`, `A2-6a5zqt` | Duplicate stem | Sheath blight of rice is caused by: | Start with `B1-dl0ms2`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1q9jmwk`, `B1-1497r2n` | Near duplicate | Late blight of potato is caused by: | Start with `B1-1q9jmwk`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1tkd1b9`, `A2-1ul4frz` | Near duplicate | Citrus canker is managed by: | Start with `B1-1tkd1b9`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-r9d8qk`, `A2-1m0sp9j` | Near duplicate | White rust of crucifers is caused by: | Start with `B1-r9d8qk`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1s9r3v3`, `A2-8seogg` | Duplicate stem | Koch's postulates require that the suspected pathogen be: | Start with `B1-1s9r3v3`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-3b65kc`, `A2-1gsy7fs`, `B1-13sq9dy` | Duplicate stem | Plant quarantine aims to: | Start with `B1-3b65kc`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1cksst2`, `B1-1j44qh3` | Near duplicate | Disease forecasting models use: | Start with `B1-1cksst2`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-p7p3db`, `A2-qtira6` | Near duplicate | The disease triangle states that disease needs: | Start with `B1-p7p3db`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-9fenlv`, `B1-16dh3qq` | Near duplicate | APG IV (2016) recognises: | Start with `B1-9fenlv`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1tv2wpf`, `B1-1jchusg` | Near duplicate | Chemotaxonomy uses: | Start with `B1-1tv2wpf`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-edwmh7`, `B1-1gz0cjo` | Near duplicate | Alpha taxonomy is the stage of: | Start with `B1-edwmh7`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-9j5ofv`, `A2-jgj8ss` | Near duplicate | Kranz anatomy refers to: | Start with `B1-9j5ofv`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-6tghra`, `B1-1y7rgz8` | Near duplicate | The most common type of embryo sac in angiosperms is the: | Start with `B1-6tghra`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-8wnt6x`, `B1-1ow0o2n` | Duplicate stem | A cell suspension culture is: | Start with `B1-8wnt6x`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-1e3ke8b`, `A2-1xbzlmn` | Near duplicate | Embryo rescue is used mainly to: | Start with `B1-1e3ke8b`; consolidate or replace repeats while preserving paper-specific links. |
| `B1-glmvd3`, `B2-hgxo41` | Near duplicate | Apical dominance is classically explained by: | Start with `B1-glmvd3`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-8k4msr`, `B2-d299f7` | Near duplicate | In photorespiration, peroxisomes convert: | Start with `B2-8k4msr`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1mk4iib`, `A2-16i28st` | Duplicate stem | Plant cells differ from animal cells in having: | Start with `B2-1mk4iib`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1ofas7y`, `B2-1dvw0vw` | Near duplicate | The three steps of each PCR cycle, in order, are: | Start with `B2-1ofas7y`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-nk05ee`, `A2-17d522g` | Near duplicate | Multiple alleles are: | Start with `B2-nk05ee`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-19p2kun`, `A2-18td799` | Near duplicate | Evidence for two photosystems came from: | Start with `B2-19p2kun`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-q2p7y4`, `B2-1lchir3` | Near duplicate | Apoplastic phloem loading of sucrose: | Start with `B2-q2p7y4`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-13b41ou`, `B2-novayl` | Near duplicate | Sieve-tube elements are: | Start with `B2-13b41ou`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-7gdv56`, `B1-1a1xq23` | Near duplicate | Denitrification returns nitrogen to the air through: | Start with `B2-7gdv56`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-1ytvet0`, `B1-135jwzu` | Duplicate stem | Energy plantations are: | Start with `B2-1ytvet0`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-pps2zg`, `A2-1bb44tt` | Near duplicate | Self-incompatibility is used in hybrid seed production of: | Start with `B2-pps2zg`; consolidate or replace repeats while preserving paper-specific links. |
| `B2-19yqmq2`, `A2-1hgk264` | Near duplicate | India's national gene bank for plant germplasm is maintained by: | Start with `B2-19yqmq2`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-azzxag`, `A2-1ss1bxa` | Near duplicate | FAO's four pillars of food security are: | Start with `A1-azzxag`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1g1b822`, `A2-95792h` | Near duplicate | Post-harvest losses of fruits and vegetables in India are high mainly because of: | Start with `A1-1g1b822`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-9yhp2`, `A1-bnuac4` | Near duplicate | Acid soils are reclaimed mainly by adding: | Start with `A1-9yhp2`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-cumnde`, `A1-1foy4tv` | Near duplicate | Puddling for transplanted rice: | Start with `A1-cumnde`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-or2jc`, `A1-bee8n9` | Near duplicate | Gypsum is applied to groundnut at pegging mainly to supply: | Start with `A1-or2jc`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-1v7359h`, `A2-f6biki` | Near duplicate | Integrated pest management aims to: | Start with `A1-1v7359h`; consolidate or replace repeats while preserving paper-specific links. |
| `A1-jxsi4e`, `A2-nusy6c` | Near duplicate | Phytosanitary measures in trade are governed by the WTO: | Start with `A1-jxsi4e`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-crort2`, `A2-1qy3yg3` | Near duplicate | Banana bunchy top virus is spread by: | Start with `A2-crort2`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-wwie03`, `A2-1duyqx5` | Duplicate stem | Blister blight of tea is caused by: | Start with `A2-wwie03`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-1nn5l2t`, `B1-nzir2r` | Duplicate stem | Whetzel's principles of plant disease control are: | Start with `A2-1nn5l2t`; consolidate or replace repeats while preserving paper-specific links. |
| `A2-163cuds`, `B2-g7zpmi` | Near duplicate | Münch's pressure-flow (mass-flow) hypothesis explains phloem transport by: | Start with `A2-163cuds`; consolidate or replace repeats while preserving paper-specific links. |

## Repository validator

`node tools/validate_banks.js` exited **1**. It reported 6,775 drill records and three fixed-order questions, with no reported bank schema or exact-ID duplication errors. All seven errors concern incomplete text or exam instructions in the separate written-PYQ registry:

| PYQ ID (not an MCQ) | Suggested fix |
| --- | --- |
| `IFoS-2023-A1-m01` | Restore the full question from the original exam paper before using it in coverage statistics. |
| `IFoS-2024-A2-m23` | Restore the full question from the original exam paper before using it in coverage statistics. |
| `CSE-1994-B1-m07` | Restore the full question from the original exam paper before using it in coverage statistics. |
| `CSE-1993-B1-m09` | Restore the full question from the original exam paper before using it in coverage statistics. |
| `CSE-1989-B1-m11` | Restore the full question from the original exam paper before using it in coverage statistics. |
| `CSE-2010-B2-m15` | Restore the full question from the original exam paper before using it in coverage statistics. |
| `IFoS-2015-B2-m20` | Restore the full question from the original exam paper before using it in coverage statistics. |

The validator's “6,389/6,389 with 10+ MCQs” is a link count that includes these invalid registry records; it is not factual validation of the drills.

[cambridge]: https://dictionary.cambridge.org/grammar/british-grammar/reported-speech-indirect-speech
[rbi]: https://rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12799
[cbd3]: https://www.cbd.int/gbf/targets/3
[cbd2]: https://www.cbd.int/gbf/targets/2
[pmksy]: https://pmksy.gov.in/
[nepenthes]: https://currentscience.ac.in/Volumes/111/08/1311.pdf
[ppv]: https://indiacode.ecourtsindia.com/protection-plant-varieties-farmers-rights-act-2001/section/24/
[oedema]: https://pmc.ncbi.nlm.nih.gov/articles/PMC3717490/
[ntca]: https://cache.ntca.gov.in/assets/uploads/Reports/AITM/status_of_tiger-copredators-2022.pdf
[ediacaran]: https://ocean.si.edu/through-time/ancient-seas/ediacaran-community-proterozoic-eon-2500-542-million-years-ago
[khejarli]: https://www.sahapedia.org/when-amrita-devi-and-362-bishnois-sacrificed-their-lives-khejri-tree
