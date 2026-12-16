# MCQ audit dedupe

Disposition for the 441 clusters in the [original audit](AUDIT_REPORT_MCQ.md#duplicate-and-near-duplicate-findings). Numbers follow that table’s row order; IDs reflect the bank fixes merged before this pass.

**220 resolved, 2 partial, 219 kept.** Kept: 165 cross-paper, 5 drill/Recall Ladder, 6 distinct questions, 43 different topics, 0 for the PYQ minimum. 227 IDs removed, zero edited. All 6,382 written PYQs retain at least ten drills. No past-paper text or legacy bank records were changed.

Same-paper repeats were removed only when the survivor was available under the same Practice topic and the surviving drill could carry their same-paper PYQ associations without taking any written question below ten distinct drills. Progress remains keyed to the surviving IDs; progress on removed IDs is not migrated.

## Question counts by paper

| Paper | Before | After | Removed |
| --- | ---: | ---: | ---: |
| EN | 87 | 87 | 0 |
| GK | 59 | 59 | 0 |
| B1 | 1855 | 1799 | 56 |
| B2 | 1237 | 1193 | 44 |
| A1 | 1570 | 1496 | 74 |
| A2 | 1919 | 1866 | 53 |
| PT | 48 | 48 | 0 |
| Recall Ladder | 17 | 17 | 0 |

<details>
<summary>Question counts by bank file</summary>

| Bank file | Before | After | Removed |
| --- | ---: | ---: | ---: |
| `agri1.js` | 90 | 62 | 28 |
| `agri2.js` | 69 | 57 | 12 |
| `botany1.js` | 105 | 93 | 12 |
| `botany2.js` | 97 | 87 | 10 |
| `english.js` | 87 | 87 | 0 |
| `gk.js` | 59 | 59 | 0 |
| `interview.js` | 48 | 48 | 0 |
| `pyq_cse2026_a1_s1.js` | 140 | 140 | 0 |
| `pyq_cse2026_a1_s2.js` | 140 | 140 | 0 |
| `pyq_cse2026_a2_s1.js` | 140 | 140 | 0 |
| `pyq_cse2026_a2_s2.js` | 140 | 140 | 0 |
| `pyq_ifos2017_a1_s1.js` | 170 | 166 | 4 |
| `pyq_ifos2017_a1_s2.js` | 130 | 123 | 7 |
| `pyq_ifos2017_a2_s1.js` | 140 | 133 | 7 |
| `pyq_ifos2017_a2_s2.js` | 140 | 136 | 4 |
| `pyq_ifos2017_b1_s1.js` | 170 | 170 | 0 |
| `pyq_ifos2017_b1_s2.js` | 150 | 143 | 7 |
| `pyq_ifos2017_b2.js` | 220 | 212 | 8 |
| `pyq_ifos2018_a1_s1.js` | 170 | 164 | 6 |
| `pyq_ifos2018_a1_s2.js` | 170 | 151 | 19 |
| `pyq_ifos2018_a2_s1.js` | 170 | 162 | 8 |
| `pyq_ifos2018_a2_s2.js` | 160 | 156 | 4 |
| `pyq_ifos2018_b1.js` | 280 | 275 | 5 |
| `pyq_ifos2018_b2.js` | 220 | 210 | 10 |
| `pyq_ifos2025_a1.js` | 260 | 260 | 0 |
| `pyq_ifos2025_a2.js` | 270 | 269 | 1 |
| `pyq_ifos2025_b1.js` | 190 | 189 | 1 |
| `pyq_ifos2025_b2.js` | 250 | 250 | 0 |
| `pyqc_a1_agron.js` | 50 | 49 | 1 |
| `pyqc_a1_crop.js` | 30 | 29 | 1 |
| `pyqc_a1_eco.js` | 20 | 20 | 0 |
| `pyqc_a1_ext.js` | 50 | 47 | 3 |
| `pyqc_a1_fert.js` | 40 | 38 | 2 |
| `pyqc_a1_irr.js` | 10 | 10 | 0 |
| `pyqc_a1_misc.js` | 30 | 30 | 0 |
| `pyqc_a1_soil.js` | 40 | 40 | 0 |
| `pyqc_a1_weed.js` | 30 | 27 | 3 |
| `pyqc_a2_breed.js` | 70 | 70 | 0 |
| `pyqc_a2_dis.js` | 100 | 100 | 0 |
| `pyqc_a2_food.js` | 90 | 81 | 9 |
| `pyqc_a2_gen.js` | 50 | 48 | 2 |
| `pyqc_a2_hort.js` | 60 | 59 | 1 |
| `pyqc_a2_misc.js` | 150 | 147 | 3 |
| `pyqc_a2_pest.js` | 120 | 119 | 1 |
| `pyqc_a2_phys.js` | 50 | 49 | 1 |
| `pyqc_b1_add.js` | 80 | 74 | 6 |
| `pyqc_b1_algae.js` | 70 | 68 | 2 |
| `pyqc_b1_anatomy.js` | 120 | 117 | 3 |
| `pyqc_b1_bryophytes.js` | 100 | 99 | 1 |
| `pyqc_b1_econ.js` | 60 | 56 | 4 |
| `pyqc_b1_fungi.js` | 70 | 68 | 2 |
| `pyqc_b1_gymnosperms.js` | 90 | 87 | 3 |
| `pyqc_b1_microbes.js` | 110 | 110 | 0 |
| `pyqc_b1_misc.js` | 30 | 30 | 0 |
| `pyqc_b1_pteridophytes.js` | 60 | 58 | 2 |
| `pyqc_b1_taxonomy.js` | 110 | 105 | 5 |
| `pyqc_b1_tc.js` | 60 | 57 | 3 |
| `pyqc_b2_add.js` | 40 | 35 | 5 |
| `pyqc_b2_cell.js` | 50 | 50 | 0 |
| `pyqc_b2_eco.js` | 80 | 78 | 2 |
| `pyqc_b2_gen.js` | 50 | 46 | 4 |
| `pyqc_b2_misc.js` | 80 | 76 | 4 |
| `pyqc_b2_mol.js` | 40 | 40 | 0 |
| `pyqc_b2_phys.js` | 110 | 109 | 1 |

</details>

## Group dispositions

| Group | Current question IDs | Status | Removed IDs | Reason |
| ---: | --- | --- | --- | --- |
| 1 | `GK-xrr0r7`, `B2-wlikoo` | Kept | — | Separate paper banks; no cross-paper links. |
| 2 | `GK-1sxq9vs`, `A1-3khbja` | Kept | — | Separate paper banks; no cross-paper links. |
| 3 | `GK-1advmob`, `B2-1j8xyx` | Kept | — | Separate paper banks; no cross-paper links. |
| 4 | `B1-r7bsre`, `B1-9pl5cj` (survivor) | Resolved | `B1-r7bsre` | Same skill; retained unchanged; links already covered. |
| 5 | `B1-13d5g4e`, `B2-b9r6xc` | Kept | — | Separate paper banks; no cross-paper links. |
| 6 | `B1-aawc33`, `B1-sh666b` (survivor) | Resolved | `B1-aawc33` | Same skill; retained unchanged; links already covered. |
| 7 | `B1-yc69yo`, `B1-1m11422`, `A2-151q4fq` | Kept | — | Separate paper banks; no cross-paper links. |
| 8 | `B1-1o6klof`, `A2-1h6349o`, `B1-7s4gd5` | Kept | — | Separate paper banks; no cross-paper links. |
| 9 | `B1-1bv03xh`, `B1-58nh3` (survivor) | Resolved | `B1-1bv03xh` | Same skill; retained unchanged; links already covered. |
| 10 | `B1-10gvtwp`, `B1-nsan5v` (survivor) | Resolved | `B1-10gvtwp` | Same skill; retained unchanged; links already covered. |
| 11 | `B1-1wvk9e1`, `B1-wemn4w` (survivor) | Resolved | `B1-1wvk9e1` | Same skill; retained unchanged; links already covered. |
| 12 | `B1-1c9bz7i`, `B1-y9ehns` (survivor) | Resolved | `B1-1c9bz7i` | Same skill; retained unchanged; links already covered. |
| 13 | `B1-8lahcn`, `B1-3grq7m`, `mcq_bot_08` | Kept | — | Separate Recall Ladder and drill banks. |
| 14 | `B1-1javux7`, `B1-eyep48` (survivor) | Resolved | `B1-1javux7` | Same skill; retained unchanged; links already covered. |
| 15 | `B1-3vjfes`, `B1-1y68rx8` (survivor) | Resolved | `B1-3vjfes` | Same skill; retained unchanged; links already covered. |
| 16 | `B1-1as02t8`, `B1-2nu8w2`, `mcq_bot_10` | Kept | — | Separate Recall Ladder and drill banks. |
| 17 | `B1-imo9vd`, `B1-t4q7lh` (survivor) | Resolved | `B1-imo9vd` | Same skill; retained unchanged; links already covered. |
| 18 | `B1-wbvkud`, `B1-1l8htuw` (survivor) | Resolved | `B1-wbvkud` | Same skill; retained unchanged; links already covered. |
| 19 | `B1-1iuzc9e`, `mcq_bot_03` | Kept | — | Separate Recall Ladder and drill banks. |
| 20 | `B1-47fcty`, `B1-gffm3b` (survivor) | Resolved | `B1-47fcty` | Same skill; retained unchanged; links already covered. |
| 21 | `B1-e75xa6`, `B1-9uul1o`, `B2-1icza5p` | Kept | — | Separate paper banks; no cross-paper links. |
| 22 | `B1-eeo9g4`, `B1-wx82o5` | Kept | — | Different topic filters: Angiosperm Taxonomy / Economic Botany & Plant Resources. |
| 23 | `B1-71b3ox`, `B1-510v6o` (survivor) | Resolved | `B1-71b3ox` | Same skill; retained unchanged; links already covered. |
| 24 | `B1-dzkm58`, `B1-1mjj1b7`, `A2-183fnl5` | Kept | — | Separate paper banks; no cross-paper links. |
| 25 | `B2-1jpsbl7`, `B2-1bwlldt`, `A2-b30xuo` | Kept | — | Separate paper banks; no cross-paper links. |
| 26 | `B2-sfssmc`, `B2-1t2wf9e` | Kept | — | Different topic filters: Genetics / Cell Biology. |
| 27 | `B2-1qdx91f`, `A2-17giwvb`, `B2-8l0j8r`, `A2-1tjrhsp` | Kept | — | Separate paper banks; no cross-paper links. |
| 28 | `B2-1ojadai`, `B2-xswrne` (survivor) | Resolved | `B2-1ojadai` | Same skill; retained unchanged; links already covered. |
| 29 | `B2-1v9yuc4`, `B1-x3hfo0` | Kept | — | Separate paper banks; no cross-paper links. |
| 30 | `B2-pi7y68`, `B2-1aaq5yr` (survivor) | Resolved | `B2-pi7y68` | Same skill; retained unchanged; links already covered. |
| 31 | `B2-1h4r6y1`, `A2-zburbh` | Kept | — | Separate paper banks; no cross-paper links. |
| 32 | `B2-q36j60`, `A2-1nab6be` | Kept | — | Separate paper banks; no cross-paper links. |
| 33 | `B2-ll5l5w`, `B2-1b24otn` | Kept | — | Identifying directional selection versus recognizing that natural selection occurred. |
| 34 | `B2-14o6iu9`, `B2-11azwq8` (survivor), `B2-1o9dcn3` | Resolved | `B2-1o9dcn3`, `B2-14o6iu9` | Same skill; retained unchanged and combined PYQ links. |
| 35 | `B2-8uljtj`, `B2-761p8l`, `A2-q0lzqs` | Kept | — | Separate paper banks; no cross-paper links. |
| 36 | `B2-teh8vv`, `B2-10hmdjy` (survivor) | Resolved | `B2-teh8vv` | Same skill; retained unchanged; links already covered. |
| 37 | `B2-4l65c9`, `A2-1jd109k` | Kept | — | Separate paper banks; no cross-paper links. |
| 38 | `B2-1lueclm`, `A2-zcm5u3` | Kept | — | Separate paper banks; no cross-paper links. |
| 39 | `B2-1oux77z`, `B2-1tgpkhd` (survivor) | Resolved | `B2-1oux77z` | Same skill; retained unchanged; links already covered. |
| 40 | `B2-1lr35co`, `B2-5k0l2y` (survivor) | Resolved | `B2-1lr35co` | Same skill; retained unchanged; links already covered. |
| 41 | `B2-mfrone`, `A2-19th2sv` | Kept | — | Separate paper banks; no cross-paper links. |
| 42 | `B2-1l7gvpa`, `A1-t4rqx8`, `B2-lntgd9` | Kept | — | Separate paper banks; no cross-paper links. |
| 43 | `B2-snxnwo`, `B1-1lbjm4o`, `A2-1sjyyyb` | Kept | — | Separate paper banks; no cross-paper links. |
| 44 | `B2-1oltgcq`, `B2-1o0vtz`, `A2-rj3dgl` | Kept | — | Separate paper banks; no cross-paper links. |
| 45 | `B2-1ih4zqj`, `B2-17lsngc` (survivor) | Resolved | `B2-1ih4zqj` | Same skill; retained unchanged; links already covered. |
| 46 | `B2-h4upc4`, `B2-1f8ixjc`, `A2-38yjjo` | Kept | — | Separate paper banks; no cross-paper links. |
| 47 | `B2-qrd74m`, `A2-qu8c9y` | Kept | — | Separate paper banks; no cross-paper links. |
| 48 | `B2-1so1siu`, `B2-5r40ep` | Kept | — | Different topic filters: Molecular Biology / Enzymes & Nitrogen Metabolism. |
| 49 | `B2-1uclw8f`, `B2-1jxbjb9` (survivor) | Resolved | `B2-1uclw8f` | Same skill; retained unchanged; links already covered. |
| 50 | `B2-1deojcs`, `B2-1lq70ak` (survivor) | Resolved | `B2-1deojcs` | Same skill; retained unchanged; links already covered. |
| 51 | `B2-19j8wai`, `B2-1xr9uah`, `A1-bfhfl6` | Kept | — | Separate paper banks; no cross-paper links. |
| 52 | `B2-x4gets` (survivor), `B2-3wfll1`, `B2-128e70n` | Resolved | `B2-3wfll1`, `B2-128e70n` | Kept the copy that tests the number of major forest type groups against other counts; combined PYQ links. |
| 53 | `B2-1ct6kl9`, `B2-29rogx` (survivor) | Resolved | `B2-1ct6kl9` | Same skill; retained unchanged; links already covered. |
| 54 | `B2-16orde7`, `A2-xr93hp` | Kept | — | Separate paper banks; no cross-paper links. |
| 55 | `B2-7umd8z`, `B2-1jv69pb`, `A1-1a3e33i`, `A2-1sxy7df` | Kept | — | Separate paper banks; no cross-paper links. |
| 56 | `B2-1dg70r3`, `A2-13ydxlo` | Kept | — | Separate paper banks; no cross-paper links. |
| 57 | `A1-rklrud`, `A1-5it3zz` (survivor) | Resolved | `A1-rklrud` | Same skill; retained unchanged; links already covered. |
| 58 | `A1-1lpulf5`, `A1-rnmut8` (survivor) | Resolved | `A1-1lpulf5` | Same skill; retained unchanged; links already covered. |
| 59 | `A1-183wa4a`, `A1-1uequh1` | Kept | — | Different topic filters: Water Management & Irrigation / Crop Production. |
| 60 | `A1-udemmh`, `A1-dhie8k` (survivor) | Resolved | `A1-udemmh` | Same skill; retained unchanged; links already covered. |
| 61 | `A1-1buicfx`, `A1-14bal5d` (survivor) | Resolved | `A1-1buicfx` | Same skill; retained unchanged; links already covered. |
| 62 | `A1-8dklaj`, `A1-hxbxt1` (survivor) | Resolved | `A1-8dklaj` | Same skill; retained unchanged; links already covered. |
| 63 | `A1-1bta349`, `A1-adduwz` (survivor) | Resolved | `A1-1bta349` | Same skill; retained unchanged; links already covered. |
| 64 | `A1-7dhk`, `A1-1yxn8yg` (survivor) | Resolved | `A1-7dhk` | Same skill; retained unchanged; links already covered. |
| 65 | `A1-142ctsh`, `A1-j4agop` (survivor) | Resolved | `A1-142ctsh` | Same skill; retained unchanged; links already covered. |
| 66 | `A1-1orup0c`, `A1-vn9376` (survivor) | Resolved | `A1-1orup0c` | Same skill; retained unchanged; links already covered. |
| 67 | `A1-cp4aiy`, `A1-178ba7u` | Kept | — | Different topic filters: Soil Fertility, Fertilisers & INM / Soil Genesis, Classification & Properties. |
| 68 | `A1-1g0cdyo`, `A1-1kvh8ye` (survivor) | Resolved | `A1-1g0cdyo` | Same skill; retained unchanged; links already covered. |
| 69 | `A1-1jqupr3`, `A1-1b45kfu` (survivor) | Resolved | `A1-1jqupr3` | Same skill; retained unchanged; links already covered. |
| 70 | `A1-1ih1g4m`, `B1-1equzua`, `A1-76sh6t` | Kept | — | Separate paper banks; no cross-paper links. |
| 71 | `A1-10vll0z`, `A1-amvm33` (survivor) | Resolved | `A1-10vll0z` | Same skill; retained unchanged; links already covered. |
| 72 | `A1-1w7fi8p`, `A1-jkzue8` (survivor) | Resolved | `A1-1w7fi8p` | Same skill; retained unchanged; links already covered. |
| 73 | `A1-15ni2ei`, `A1-9g5x5f` (survivor) | Resolved | `A1-15ni2ei` | Same skill; retained unchanged; links already covered. |
| 74 | `A1-8r6d77`, `A1-13px10k` | Kept | — | Different topic filters: Water Management & Irrigation / Problem Soils & Soil Conservation. |
| 75 | `A1-j1kr93`, `A1-1lv04bx` (survivor) | Resolved | `A1-j1kr93` | Same skill; retained unchanged; links already covered. |
| 76 | `A1-1yxv9uj`, `A1-jez6zz`, `A1-1ufq051` | Kept | — | Different topic filters: Environment, Organic & Natural Farming / Crop Production / Water Management & Irrigation. |
| 77 | `A1-1ujun6g`, `A1-1m086zl` (survivor) | Resolved | `A1-1ujun6g` | Same skill; retained unchanged; links already covered. |
| 78 | `A1-1ia1siy`, `A1-18pfrgf` (survivor) | Resolved | `A1-1ia1siy` | Same skill; retained unchanged; links already covered. |
| 79 | `A1-o3qikk`, `A1-1ownxjd`, `A2-187jdkc` | Kept | — | Separate paper banks; no cross-paper links. |
| 80 | `A1-1cypst7`, `A1-kzbzmn` (survivor) | Resolved | `A1-1cypst7` | Same skill; retained unchanged; links already covered. |
| 81 | `A1-59cgp4`, `A1-1cv8nms` (survivor) | Resolved | `A1-59cgp4` | Same skill; retained unchanged; links already covered. |
| 82 | `A1-lb9rss`, `A1-1ckt25s` (survivor) | Resolved | `A1-lb9rss` | Same skill; retained unchanged; links already covered. |
| 83 | `A1-10rftrc`, `A1-x11z88` (survivor) | Resolved | `A1-10rftrc` | Same skill; retained unchanged; links already covered. |
| 84 | `A1-1zk7tc`, `A1-1i0lcs7`, `A1-1t7ddhj`, `A2-1i0lcs7` | Kept | — | Separate paper banks; no cross-paper links. |
| 85 | `A1-11zcbpq`, `A1-mhxcgz` (survivor) | Resolved | `A1-11zcbpq` | Same skill; retained unchanged; links already covered. |
| 86 | `A1-1utni7q`, `A1-12x0gnr` (survivor) | Resolved | `A1-1utni7q` | Same skill; retained unchanged; links already covered. |
| 87 | `A1-jppyrq`, `A1-h5swuu` (survivor) | Resolved | `A1-jppyrq` | Same skill; retained unchanged; links already covered. |
| 88 | `A1-qkrl3z`, `A1-1kv4tmh` (survivor) | Resolved | `A1-qkrl3z` | Same skill; retained unchanged; links already covered. |
| 89 | `A1-1n4b6sa`, `A1-185if1b` (survivor) | Resolved | `A1-1n4b6sa` | Same skill; retained unchanged; links already covered. |
| 90 | `A1-1ldpeyd`, `A1-xl1b2n` (survivor) | Resolved | `A1-1ldpeyd` | Same skill; retained unchanged; links already covered. |
| 91 | `A1-4c2vh7`, `A1-1qbdzwq` | Kept | — | Different topic filters: Soil Fertility, Fertilisers & INM / Environment, Organic & Natural Farming. |
| 92 | `A1-112j8c7`, `A1-mamn0u` (survivor) | Resolved | `A1-112j8c7` | Same skill; retained unchanged; links already covered. |
| 93 | `A1-f6462t`, `A1-1dfxxvq` | Kept | — | Different topic filters: Soil Fertility, Fertilisers & INM / Environment, Organic & Natural Farming. |
| 94 | `A2-3cmoon`, `A2-1g8rgli` (survivor) | Resolved | `A2-3cmoon` | Same skill; retained unchanged; links already covered. |
| 95 | `A2-18au1l2`, `A1-rm36ot` | Kept | — | Separate paper banks; no cross-paper links. |
| 96 | `A2-74t625`, `A2-1ky793f`, `B2-1rvr0wk` | Kept | — | Separate paper banks; no cross-paper links. |
| 97 | `A2-p9xk49`, `B2-u4sswf` | Kept | — | Separate paper banks; no cross-paper links. |
| 98 | `A2-1lr2jz`, `A2-1mv1x66` (survivor) | Resolved | `A2-1lr2jz` | Same skill; retained unchanged; links already covered. |
| 99 | `A2-12akjsj`, `A2-da3ryy` (survivor) | Resolved | `A2-12akjsj` | Same skill; retained unchanged; links already covered. |
| 100 | `A2-vjr6no`, `A2-1n4o8th` (survivor) | Resolved | `A2-vjr6no` | Same skill; retained unchanged; links already covered. |
| 101 | `A2-17vuwaa`, `A2-kt9m4` (survivor) | Resolved | `A2-17vuwaa` | Same skill; retained unchanged; links already covered. |
| 102 | `A2-1m9d6gw`, `A2-lpehnj` (survivor) | Resolved | `A2-1m9d6gw` | Same skill; retained unchanged; links already covered. |
| 103 | `A2-d56s0w`, `A2-17u9obk` (survivor) | Resolved | `A2-d56s0w` | Same skill; retained unchanged; links already covered. |
| 104 | `A2-149wb6e`, `B2-1hgzigk`, `A2-1d46m5u` | Kept | — | Separate paper banks; no cross-paper links. |
| 105 | `A2-14xpx1v`, `B2-ot7yqf` | Kept | — | Separate paper banks; no cross-paper links. |
| 106 | `A2-19tvl0z`, `A2-miic6k` (survivor), `A2-dals57` | Partial | `A2-19tvl0z` | Different topic filters: Horticulture — Fruits & Vegetables / Crop Diseases & Nematodes. Same skill; retained unchanged; links already covered. |
| 107 | `A2-1x6x7v6`, `B2-1jexblk` | Kept | — | Separate paper banks; no cross-paper links. |
| 108 | `A2-q1xkwe`, `B2-1a8caax` | Kept | — | Separate paper banks; no cross-paper links. |
| 109 | `A2-1omstqp`, `A2-1x9u8f7` (survivor) | Resolved | `A2-1omstqp` | Same skill; retained unchanged; links already covered. |
| 110 | `A2-l60tqc`, `A1-xcly58`, `A2-c4aotw`, `mcq_agri_03` | Kept | — | Separate Recall Ladder and drill banks. |
| 111 | `A2-14h0i9y`, `A2-1aoo7r3` (survivor) | Resolved | `A2-14h0i9y` | Same skill; retained unchanged; links already covered. |
| 112 | `A2-19gk4lp`, `A2-11i90ts` (survivor) | Resolved | `A2-19gk4lp` | Same skill; retained unchanged; links already covered. |
| 113 | `A2-1h04mzq`, `A2-fsixk4` (survivor) | Resolved | `A2-1h04mzq` | Same skill; retained unchanged; links already covered. |
| 114 | `A2-8d18zx`, `A2-1abd6u6` | Kept | — | Different topic filters: Insect Pests & IPM / Crop Diseases & Nematodes. |
| 115 | `A2-12raxoc`, `B1-1l1saeb` | Kept | — | Separate paper banks; no cross-paper links. |
| 116 | `A2-v0msp1`, `B1-b6huxo`, `B1-1hi1zmp`, `A2-k85kbz` | Kept | — | Separate paper banks; no cross-paper links. |
| 117 | `A2-14bhz6t`, `B1-76z5wd` | Kept | — | Separate paper banks; no cross-paper links. |
| 118 | `A2-1wtpgvp`, `A1-k2cokl`, `A2-6uhsjt` | Kept | — | Separate paper banks; no cross-paper links. |
| 119 | `A2-1hk7ev1`, `A2-1hb6x3c`, `A1-b0q0rn`, `A2-6spjl7` | Kept | — | Separate paper banks; no cross-paper links. |
| 120 | `A2-15zmdkg`, `B1-t0tysw` | Kept | — | Separate paper banks; no cross-paper links. |
| 121 | `PT-pxx9o3`, `A1-1601yxy` | Kept | — | Separate paper banks; no cross-paper links. |
| 122 | `PT-155g159`, `A1-1sjvaw3`, `A1-rufdq8`, `B2-171vnto` | Kept | — | Separate paper banks; no cross-paper links. |
| 123 | `PT-kj39go`, `B1-l0ydcs` | Kept | — | Separate paper banks; no cross-paper links. |
| 124 | `A1-1bktemc` (survivor), `A1-invtix` | Resolved | `A1-invtix` | Same skill; retained unchanged and combined PYQ links. |
| 125 | `A1-1mk7t3s` (survivor), `A1-pflp4u` | Resolved | `A1-pflp4u` | Same skill; retained unchanged and combined PYQ links. |
| 126 | `A1-1leny8b`, `A2-1wrdtib` | Kept | — | Separate paper banks; no cross-paper links. |
| 127 | `A1-lb1oiz`, `A2-2hx27f` | Kept | — | Separate paper banks; no cross-paper links. |
| 128 | `A1-e0diq8` (survivor), `A1-1rx5r9p` | Resolved | `A1-1rx5r9p` | Same skill; retained unchanged and combined PYQ links. |
| 129 | `A1-1j4yd13`, `B1-1a0po3w` | Kept | — | Separate paper banks; no cross-paper links. |
| 130 | `A1-1e0zrix`, `B1-sytc4p` | Kept | — | Separate paper banks; no cross-paper links. |
| 131 | `A1-l5kh26`, `A1-19k41oj` | Kept | — | Different topic filters: Soil Fertility, Fertilisers & INM / Problem Soils & Soil Conservation. |
| 132 | `A1-16paf6f` (survivor), `A1-1l446jn` | Resolved | `A1-1l446jn` | Same skill; retained unchanged and combined PYQ links. |
| 133 | `A1-73a2ck` (survivor), `A1-16ms0g` | Resolved | `A1-16ms0g` | Same skill; retained unchanged and combined PYQ links. |
| 134 | `A1-5fy7ju` (survivor), `A1-z3671i` | Resolved | `A1-z3671i` | Same skill; retained unchanged and combined PYQ links. |
| 135 | `A1-17cavw3` (survivor), `A1-ycbw2v` | Resolved | `A1-ycbw2v` | Same skill; retained unchanged and combined PYQ links. |
| 136 | `A1-rsbtam` (survivor), `A1-1k3n8rh` | Resolved | `A1-1k3n8rh` | Same skill; retained unchanged and combined PYQ links. |
| 137 | `A1-61a6ev`, `A2-15cqi6w` | Kept | — | Separate paper banks; no cross-paper links. |
| 138 | `A1-koqo4v` (survivor), `A1-10f2dz8` | Resolved | `A1-10f2dz8` | Same skill; retained unchanged and combined PYQ links. |
| 139 | `A1-1umebd4` (survivor), `A1-1j35iqi` | Resolved | `A1-1j35iqi` | Same skill; retained unchanged; links already covered. |
| 140 | `A1-1htel7r` (survivor), `A1-6azimg` | Resolved | `A1-6azimg` | Same skill; retained unchanged and combined PYQ links. |
| 141 | `A1-5lbr0a` (survivor), `A1-ljogdf` | Resolved | `A1-ljogdf` | Same skill; retained unchanged; links already covered. |
| 142 | `A1-11trva2` (survivor), `A1-1ebs2lm` | Resolved | `A1-1ebs2lm` | Same skill; retained unchanged and combined PYQ links. |
| 143 | `A1-gmmwdz` (survivor), `A1-1bzb2v6` | Resolved | `A1-1bzb2v6` | Same skill; retained unchanged and combined PYQ links. |
| 144 | `A1-1qysmvj` (survivor), `A1-l47ump` | Resolved | `A1-l47ump` | Same skill; retained unchanged and combined PYQ links. |
| 145 | `A1-1aftrnq` (survivor), `A1-10sid6t` | Resolved | `A1-10sid6t` | Same skill; retained unchanged and combined PYQ links. |
| 146 | `A1-jv8oe0` (survivor), `A1-t61g02` | Resolved | `A1-t61g02` | Same skill; retained unchanged and combined PYQ links. |
| 147 | `A1-ch1f3l` (survivor), `A1-1xutyn3` | Resolved | `A1-1xutyn3` | Same skill; retained unchanged and combined PYQ links. |
| 148 | `A1-1330b07` (survivor), `A1-2hztvc` | Resolved | `A1-2hztvc` | Same skill; retained unchanged and combined PYQ links. |
| 149 | `A1-114s5od`, `A1-1uto8o4` | Kept | — | Different logframe components are tested: goal/purpose and assumptions versus the input-to-impact chain. |
| 150 | `A1-1jut65z` (survivor), `A1-3jpalu` | Resolved | `A1-3jpalu` | Same skill; retained unchanged and combined PYQ links. |
| 151 | `A2-8u3r9r`, `B1-1putrgm`, `B1-mo514p` | Kept | — | Separate paper banks; no cross-paper links. |
| 152 | `A2-1tod1j`, `B1-18q1004` | Kept | — | Separate paper banks; no cross-paper links. |
| 153 | `A2-1cxh47t`, `B1-1klynog` | Kept | — | Separate paper banks; no cross-paper links. |
| 154 | `A2-1wbjgil`, `B1-czu2gf`, `B1-1l4z72n` | Kept | — | Separate paper banks; no cross-paper links. |
| 155 | `A2-16hmx0e`, `B1-1w1xvi4` | Kept | — | Separate paper banks; no cross-paper links. |
| 156 | `A2-7v08hu`, `B1-gd77tk` | Kept | — | Separate paper banks; no cross-paper links. |
| 157 | `A2-d9bor1`, `A1-sxc3ef` | Kept | — | Separate paper banks; no cross-paper links. |
| 158 | `A2-1quj6qn`, `B2-uqagi0` | Kept | — | Separate paper banks; no cross-paper links. |
| 159 | `A2-cfubed`, `B2-1q73xxz` | Kept | — | Separate paper banks; no cross-paper links. |
| 160 | `A2-17mqymf`, `B2-1qgtpq8` | Kept | — | Separate paper banks; no cross-paper links. |
| 161 | `A2-1e4kopn` (survivor), `A2-7jben8` | Resolved | `A2-7jben8` | Same skill; retained unchanged and combined PYQ links. |
| 162 | `A2-7gm189`, `B1-1jngxko` | Kept | — | Separate paper banks; no cross-paper links. |
| 163 | `A2-1fvhlf0`, `B1-lgu0xm` | Kept | — | Separate paper banks; no cross-paper links. |
| 164 | `A2-1usi4uc` (survivor), `A2-1h46qmy` | Resolved | `A2-1h46qmy` | Same skill; retained unchanged and combined PYQ links. |
| 165 | `A2-1lb6jtf` (survivor), `A2-1rxtpk2` | Resolved | `A2-1rxtpk2` | Same skill; retained unchanged and combined PYQ links. |
| 166 | `A2-16vkv54`, `A2-1lzrb2e`, `B1-1apwp38`, `B2-frrogs` | Kept | — | Separate paper banks; no cross-paper links. |
| 167 | `A2-1rqhkmu` (survivor), `A2-qy0qyo` | Resolved | `A2-qy0qyo` | Same skill; retained unchanged and combined PYQ links. |
| 168 | `A2-18dhot2`, `B2-1rlr5c3` | Kept | — | Separate paper banks; no cross-paper links. |
| 169 | `A2-1t43lvd` (survivor), `A2-1bubcbd` | Resolved | `A2-1bubcbd` | Same skill; retained unchanged; links already covered. |
| 170 | `A2-1x470hk` (survivor), `A2-tygihe` | Resolved | `A2-tygihe` | Same skill; retained unchanged and combined PYQ links. |
| 171 | `A2-1hm97h`, `A2-17w1k6v` | Kept | — | Different crops and isolation distances: wheat (3 m) versus maize (200 m). |
| 172 | `A2-10hiwt1`, `B2-1yfqpjf` | Kept | — | Separate paper banks; no cross-paper links. |
| 173 | `A2-yeisq0`, `B2-1rk6w0y` | Kept | — | Separate paper banks; no cross-paper links. |
| 174 | `A2-1sav5fe` (survivor), `A2-2u4km7` | Resolved | `A2-2u4km7` | Same skill; retained unchanged and combined PYQ links. |
| 175 | `A2-1m6zqmr` (survivor), `A2-1r7fddd` | Resolved | `A2-1r7fddd` | Same skill; retained unchanged and combined PYQ links. |
| 176 | `A2-1nsain5`, `A1-1rtb2hh` | Kept | — | Separate paper banks; no cross-paper links. |
| 177 | `A2-10p34ls` (survivor), `A2-1fwtpm1` | Resolved | `A2-1fwtpm1` | Same skill; retained unchanged and combined PYQ links. |
| 178 | `A2-9mdbt`, `A1-1kz2wkz`, `B2-1ov7hcp`, `A1-1iurtxp` | Kept | — | Separate paper banks; no cross-paper links. |
| 179 | `A2-ffl5ca`, `A1-4o6e49` | Kept | — | Separate paper banks; no cross-paper links. |
| 180 | `A2-1ur1ww5` (survivor), `A2-17zf9lo` | Resolved | `A2-17zf9lo` | Same skill; retained unchanged and combined PYQ links. |
| 181 | `A2-1kp1rdb` (survivor), `A2-19qqet0` | Resolved | `A2-19qqet0` | Same skill; retained unchanged and combined PYQ links. |
| 182 | `A2-1jry5e` (survivor), `A2-1s61nu3` | Resolved | `A2-1s61nu3` | Same skill; retained unchanged and combined PYQ links. |
| 183 | `A2-1j0ibn0`, `B2-sgyfbk` | Kept | — | Separate paper banks; no cross-paper links. |
| 184 | `A2-1eo6l6d` (survivor), `A2-vmx0yv` | Resolved | `A2-vmx0yv` | Same skill; retained unchanged and combined PYQ links. |
| 185 | `A2-viuuj5` (survivor), `A2-kxgr35` | Resolved | `A2-kxgr35` | Same skill; retained unchanged and combined PYQ links. |
| 186 | `A2-ud9m5z` (survivor), `A2-1ccqp73` | Resolved | `A2-1ccqp73` | Same skill; retained unchanged and combined PYQ links. |
| 187 | `A2-17p7gcx`, `A2-180j3ud` | Kept | — | Different topic filters: Horticulture — Fruits & Vegetables / Insect Pests & IPM. |
| 188 | `A2-1k69q7h` (survivor), `A2-y2tqod` | Resolved | `A2-y2tqod` | Same skill; retained unchanged; links already covered. |
| 189 | `A2-kjau0o`, `A2-cj4sz2` | Kept | — | Different topic filters: Floriculture & Landscaping / Post-harvest & Food Processing. |
| 190 | `B1-129j1ry` (survivor), `B1-ey24m2` | Resolved | `B1-ey24m2` | Same skill; retained unchanged and combined PYQ links. |
| 191 | `B1-1v2vnhz` (survivor), `B1-z6bu2j` | Resolved | `B1-z6bu2j` | Same skill; retained unchanged and combined PYQ links. |
| 192 | `B1-1eihj2q`, `B1-1q959tm` | Kept | — | Different topic filters: Microbiology / Fungi & Lichens. |
| 193 | `B1-15wt7e8` (survivor), `B1-3si4gs` | Resolved | `B1-3si4gs` | Same skill; retained unchanged and combined PYQ links. |
| 194 | `B1-1ortr0e` (survivor), `B1-hbwsep` | Resolved | `B1-hbwsep` | Same skill; retained unchanged and combined PYQ links. |
| 195 | `B1-kt71z5` (survivor), `B1-19g9fo8`, `B1-1yckwvj` | Partial | `B1-1yckwvj` | Different topic filters: Fungi & Lichens / Microbiology. Same skill; retained unchanged and combined PYQ links. |
| 196 | `B1-36kage`, `B1-uxlyma`, `B1-1lr72j1` | Kept | — | Different topic filters: Embryology & Palynology / Morphogenesis & Tissue Culture. |
| 197 | `B1-1kqtnlc`, `B2-1fldnd6`, `A2-k1hjc4` | Kept | — | Separate paper banks; no cross-paper links. |
| 198 | `B1-extlye` (survivor), `B1-2126bi` | Resolved | `B1-2126bi` | Same skill; retained unchanged and combined PYQ links. |
| 199 | `B1-osxxld` (survivor), `B1-h1xih` | Resolved | `B1-h1xih` | Same skill; retained unchanged and combined PYQ links. |
| 200 | `B1-ftf9ck` (survivor), `B1-15btzl2`, `B1-1d4vz30` | Resolved | `B1-15btzl2`, `B1-1d4vz30` | Same skill; retained unchanged and combined PYQ links. |
| 201 | `B1-18bsb9g` (survivor), `B1-8wxuu0` | Resolved | `B1-8wxuu0` | Same skill; retained unchanged and combined PYQ links. |
| 202 | `B1-s2hibx` (survivor), `B1-1xi8mm9` | Resolved | `B1-1xi8mm9` | Same skill; retained unchanged and combined PYQ links. |
| 203 | `B1-yntol3`, `B1-6zgzts` (survivor) | Resolved | `B1-yntol3` | Same skill; retained unchanged and combined PYQ links. |
| 204 | `B1-efawcu` (survivor), `B1-1v82zf8` | Resolved | `B1-1v82zf8` | Same skill; retained unchanged and combined PYQ links. |
| 205 | `B1-11mf9g8`, `A1-sez3dp`, `A2-1kqdsv` | Kept | — | Separate paper banks; no cross-paper links. |
| 206 | `B1-1ejo15s` (survivor), `B1-rjnlah` | Resolved | `B1-rjnlah` | Same skill; retained unchanged and combined PYQ links. |
| 207 | `B1-yiphvb` (survivor), `B1-1mv5acl` | Resolved | `B1-1mv5acl` | Same skill; retained unchanged and combined PYQ links. |
| 208 | `B1-15wf9jg` (survivor), `B1-sgho3w` | Resolved | `B1-sgho3w` | Same skill; retained unchanged and combined PYQ links. |
| 209 | `B1-19z8jrk` (survivor), `B1-18ps26` | Resolved | `B1-18ps26` | Same skill; retained unchanged and combined PYQ links. |
| 210 | `B2-umkwm4` (survivor), `B2-n54cx7` | Resolved | `B2-n54cx7` | Same skill; retained unchanged and combined PYQ links. |
| 211 | `B2-1006wuo` (survivor), `B2-9fcn0t` | Resolved | `B2-9fcn0t` | Same skill; retained unchanged and combined PYQ links. |
| 212 | `B2-86mxj7` (survivor), `B2-beo2ud` | Resolved | `B2-beo2ud` | Same skill; retained unchanged and combined PYQ links. |
| 213 | `B2-1vpxdcf`, `A2-i1fiol`, `A2-1s8lv38` | Kept | — | Separate paper banks; no cross-paper links. |
| 214 | `B2-1epw1q2`, `A2-1kqu734` | Kept | — | Separate paper banks; no cross-paper links. |
| 215 | `B2-102j469`, `A2-19ybyuo` | Kept | — | Separate paper banks; no cross-paper links. |
| 216 | `B2-6ebsnl`, `A2-9uqvut` | Kept | — | Separate paper banks; no cross-paper links. |
| 217 | `B2-1uoc9sx`, `A2-zamvl0` | Kept | — | Separate paper banks; no cross-paper links. |
| 218 | `B2-gqng7f` (survivor), `B2-1lje2nk` | Resolved | `B2-1lje2nk` | Same skill; retained unchanged and combined PYQ links. |
| 219 | `B2-1qq59kr` (survivor), `B2-qued1q` | Resolved | `B2-qued1q` | Same skill; retained unchanged and combined PYQ links. |
| 220 | `B2-ypnjh8` (survivor), `B2-93y7ys` | Resolved | `B2-93y7ys` | Same skill; retained unchanged and combined PYQ links. |
| 221 | `B2-1yllua4`, `B2-17jrysd`, `A2-xudzae` | Kept | — | Separate paper banks; no cross-paper links. |
| 222 | `B2-nii23w` (survivor), `B2-dxsd4l` | Resolved | `B2-dxsd4l` | Same skill; retained unchanged and combined PYQ links. |
| 223 | `B2-l36vc6` (survivor), `B2-154vyw8` | Resolved | `B2-154vyw8` | Same skill; retained unchanged and combined PYQ links. |
| 224 | `B2-8xgouo`, `A2-x3r2nu` | Kept | — | Separate paper banks; no cross-paper links. |
| 225 | `B2-w56k0h`, `B2-1afl6qd`, `A2-1qhvf7m` | Kept | — | Separate paper banks; no cross-paper links. |
| 226 | `B2-1xman82`, `B2-1ouy8rb` | Kept | — | Different topic filters: Molecular Biology / Cell Biology. |
| 227 | `B2-14edgcb` (survivor), `B2-1m7kqr` | Resolved | `B2-1m7kqr` | Same skill; retained unchanged and combined PYQ links. |
| 228 | `B2-1nh8fip`, `B2-6prtb8`, `A2-yct5js` | Kept | — | Separate paper banks; no cross-paper links. |
| 229 | `B2-10d8q9d`, `B2-lcxgbj` | Kept | — | Different topic filters: Cell Biology / Genetics. |
| 230 | `B2-e2jdt1`, `B2-cjaglb` | Kept | — | Different topic filters: Evolution / Molecular Biology. |
| 231 | `B2-r4g5tk` (survivor), `B2-1cvcsgn` | Resolved | `B2-1cvcsgn` | Same skill; retained unchanged and combined PYQ links. |
| 232 | `B2-7eu9fb` (survivor), `B2-1hfm2cf` | Resolved | `B2-1hfm2cf` | Same skill; retained unchanged and combined PYQ links. |
| 233 | `B2-1uwntn9`, `B2-17cj5vv` | Kept | — | Different topic filters: Genetics / Molecular Biology. |
| 234 | `B2-bhq1f6` (survivor), `B2-1a1criv` | Resolved | `B2-1a1criv` | Same skill; retained unchanged; links already covered. |
| 235 | `B2-1b1jfkg` (survivor), `B2-1gyvvg4` | Resolved | `B2-1gyvvg4` | Same skill; retained unchanged; links already covered. |
| 236 | `B2-12sowt2`, `B2-blwj2c`, `A2-4c1tfg` | Kept | — | Separate paper banks; no cross-paper links. |
| 237 | `B2-132oe6u`, `B1-13n4yoe`, `A2-heoh2s` | Kept | — | Separate paper banks; no cross-paper links. |
| 238 | `B2-cceyqb`, `B2-18ly1y` | Kept | — | Different topic filters: Plant Geography, Forests & Biodiversity / Biotechnology & GM Crops. |
| 239 | `B2-1x4ke7e`, `B1-dwlq30` | Kept | — | Separate paper banks; no cross-paper links. |
| 240 | `B2-1todcn5` (survivor), `B2-sm0pm4` | Resolved | `B2-sm0pm4` | Same skill; retained unchanged and combined PYQ links. |
| 241 | `B2-15gotjw` (survivor), `B2-kxs8a` | Resolved | `B2-kxs8a` | Same skill; retained unchanged and combined PYQ links. |
| 242 | `B2-26ugr9` (survivor), `B2-lzt7fr` | Resolved | `B2-lzt7fr` | Same skill; retained unchanged and combined PYQ links. |
| 243 | `B2-lsog45`, `A2-jvxb7c` | Kept | — | Separate paper banks; no cross-paper links. |
| 244 | `B2-1psx8ss` (survivor), `B2-mb288n`, `B2-zhkk1a` | Resolved | `B2-mb288n`, `B2-zhkk1a` | Same skill; retained unchanged and combined PYQ links. |
| 245 | `B2-7gwv0s` (survivor), `B2-ivxoeb` | Resolved | `B2-ivxoeb` | Same skill; retained unchanged and combined PYQ links. |
| 246 | `B2-1dhxwvt`, `A2-cgp9wv` | Kept | — | Separate paper banks; no cross-paper links. |
| 247 | `B2-uwqokz` (survivor), `B2-1yjyrm4` | Resolved | `B2-1yjyrm4` | Same skill; retained unchanged and combined PYQ links. |
| 248 | `B2-69bfxj`, `B2-1jqu4ov`, `A2-1wjzia5` | Kept | — | Separate paper banks; no cross-paper links. |
| 249 | `B2-ie002x` (survivor), `B2-1kh0voo` | Resolved | `B2-1kh0voo` | Same skill; retained unchanged and combined PYQ links. |
| 250 | `A1-1hp7nv7`, `A1-193xbhw` | Kept | — | Different topic filters: Agro-climatic Zones & Cropping Systems / Crop Production. |
| 251 | `A1-a8smdf`, `A1-13len1` | Kept | — | Different topic filters: Soil Fertility, Fertilisers & INM / Soil Genesis, Classification & Properties. |
| 252 | `A1-hjvvaq` (survivor), `A1-1i00wvv` | Resolved | `A1-1i00wvv` | Same skill; retained unchanged and combined PYQ links. |
| 253 | `A1-1f6985q`, `A1-1e5dcpy`, `A2-18h3z2p` | Kept | — | Separate paper banks; no cross-paper links. |
| 254 | `A1-1op75ob` (survivor), `A1-uzv5np` | Resolved | `A1-uzv5np` | Same skill; retained unchanged and combined PYQ links. |
| 255 | `A1-4wfpqw` (survivor), `A1-nlunwa` | Resolved | `A1-nlunwa` | Same skill; retained unchanged and combined PYQ links. |
| 256 | `A1-xmierg` (survivor), `A1-354xi3` | Resolved | `A1-354xi3` | Same skill; retained unchanged and combined PYQ links. |
| 257 | `A1-1ldcgez`, `B1-1ivkemt` | Kept | — | Separate paper banks; no cross-paper links. |
| 258 | `A1-zarf3m` (survivor), `A1-1xu6krx` | Resolved | `A1-1xu6krx` | Same skill; retained unchanged and combined PYQ links. |
| 259 | `A1-fs8g5a`, `B2-9ma1nw` | Kept | — | Separate paper banks; no cross-paper links. |
| 260 | `A1-1diwtag`, `A2-1qbslms` | Kept | — | Separate paper banks; no cross-paper links. |
| 261 | `A1-1oz0qq7` (survivor), `A1-puu8hn` | Resolved | `A1-puu8hn` | Same skill; retained unchanged and combined PYQ links. |
| 262 | `A1-bbmdt8` (survivor), `A1-1q9rokb` | Resolved | `A1-1q9rokb` | Same skill; retained unchanged and combined PYQ links. |
| 263 | `A1-bullpw` (survivor), `A1-118d0at` | Resolved | `A1-118d0at` | Same skill; retained unchanged and combined PYQ links. |
| 264 | `A1-11m26cw` (survivor), `A1-ujyzi3` | Resolved | `A1-ujyzi3` | Same skill; retained unchanged and combined PYQ links. |
| 265 | `A1-1azj7s9` (survivor), `A1-1ifc4wp` | Resolved | `A1-1ifc4wp` | Same skill; retained unchanged and combined PYQ links. |
| 266 | `A1-1adylew` (survivor), `A1-1fznlko` | Resolved | `A1-1fznlko` | Same skill; retained unchanged and combined PYQ links. |
| 267 | `A1-b0s62n`, `A1-9qkol5` | Kept | — | Different topic filters: Water Management & Irrigation / Crop Production. |
| 268 | `A1-1s4bo6q`, `A1-1c56w0j` | Kept | — | Different topic filters: Water Management & Irrigation / Crop Production. |
| 269 | `A1-13ddyfp` (survivor), `A1-9xgk14` | Resolved | `A1-9xgk14` | Same skill; retained unchanged and combined PYQ links. |
| 270 | `A1-1xqz4zh` (survivor), `A1-fdcu3c` | Resolved | `A1-fdcu3c` | Same skill; retained unchanged and combined PYQ links. |
| 271 | `A1-13icq88` (survivor), `A1-1eso6q4` | Resolved | `A1-1eso6q4` | Same skill; retained unchanged and combined PYQ links. |
| 272 | `A1-5iv4zc` (survivor), `A1-15zdios` | Resolved | `A1-15zdios` | Same skill; retained unchanged and combined PYQ links. |
| 273 | `A1-1pjoyff` (survivor), `A1-1khpjqh` | Resolved | `A1-1khpjqh` | Same skill; retained unchanged and combined PYQ links. |
| 274 | `A1-4x41xo` (survivor), `A1-ozipew` | Resolved | `A1-ozipew` | Same skill; retained unchanged and combined PYQ links. |
| 275 | `A1-1veusf` (survivor), `A1-17invk4` | Resolved | `A1-17invk4` | Same skill; retained unchanged and combined PYQ links. |
| 276 | `A1-vbubrr` (survivor), `A1-1g78kiz` | Resolved | `A1-1g78kiz` | Same skill; retained unchanged and combined PYQ links. |
| 277 | `A2-wvk358` (survivor), `A2-1qy5fb1` | Resolved | `A2-1qy5fb1` | Same skill; retained unchanged and combined PYQ links. |
| 278 | `A2-noqrux` (survivor), `A2-1iugrx8` | Resolved | `A2-1iugrx8` | Same skill; retained unchanged and combined PYQ links. |
| 279 | `A2-1iq48p9` (survivor), `A2-wsx4rx` | Resolved | `A2-wsx4rx` | Same skill; retained unchanged and combined PYQ links. |
| 280 | `A2-1ywhghl` (survivor), `A2-kbhsde` | Resolved | `A2-kbhsde` | Same skill; retained unchanged and combined PYQ links. |
| 281 | `A2-1m15hsl` (survivor), `A2-c9kpwg` | Resolved | `A2-c9kpwg` | Same skill; retained unchanged and combined PYQ links. |
| 282 | `A2-12wn4ik` (survivor), `A2-mt257m` | Resolved | `A2-mt257m` | Same skill; retained unchanged and combined PYQ links. |
| 283 | `A2-5iwo4`, `B2-ac1fqw`, `B2-1syfuhl` | Kept | — | Separate paper banks; no cross-paper links. |
| 284 | `A2-d16bga`, `A2-i80it6` | Kept | — | Different topic filters: Plant Breeding Methods / Cell Biology & Genetics. |
| 285 | `A2-qih3ib`, `A2-19ragrb` | Kept | — | Different topic filters: Plant Breeding Methods / Seed Technology. |
| 286 | `A2-5s6k7e`, `A2-1b8z830`, `B2-16rqxkj` | Kept | — | Separate paper banks; no cross-paper links. |
| 287 | `A2-1j6ll4r`, `B2-3nict2`, `B1-1sqc0zy`, `mcq_bot_06` | Kept | — | Separate Recall Ladder and drill banks. |
| 288 | `A2-1u28mpp`, `A2-1actjlf`, `A2-10l7ulj` | Kept | — | Different topic filters: Crop Diseases & Nematodes / Plant Breeding Methods / Insect Pests & IPM. |
| 289 | `A2-14g27dd`, `B2-1xbcunp`, `A2-1q4bsep` | Kept | — | Separate paper banks; no cross-paper links. |
| 290 | `A2-1hzbucq` (survivor), `A2-1o79iyg` | Resolved | `A2-1o79iyg` | Same skill; retained unchanged and combined PYQ links. |
| 291 | `A2-e2lz58` (survivor), `A2-fyyekg` | Resolved | `A2-fyyekg` | Same skill; retained unchanged and combined PYQ links. |
| 292 | `A2-1qjb6fq` (survivor), `A2-p87r23` | Resolved | `A2-p87r23` | Same skill; retained unchanged and combined PYQ links. |
| 293 | `A2-146jn1o`, `B1-4a88h9`, `A2-1e4liuz` | Kept | — | Separate paper banks; no cross-paper links. |
| 294 | `A2-1x15fto` (survivor), `A2-14sp8no` | Resolved | `A2-14sp8no` | Same skill; retained unchanged and combined PYQ links. |
| 295 | `A2-461g0q`, `B1-1k81n3c` | Kept | — | Separate paper banks; no cross-paper links. |
| 296 | `A2-v2j7t`, `A2-1n2q1h` | Kept | — | Different mechanisms: lower storage moisture versus heat killing pulse beetle eggs and larvae. |
| 297 | `A2-18t742x` (survivor), `A2-eeuvxk` | Resolved | `A2-eeuvxk` | Same skill; retained unchanged and combined PYQ links. |
| 298 | `A2-osfskl` (survivor), `A2-17r353v` | Resolved | `A2-17r353v` | Same skill; retained unchanged and combined PYQ links. |
| 299 | `A2-1gkmso4`, `A1-p3kyqq` | Kept | — | Separate paper banks; no cross-paper links. |
| 300 | `A2-1xs87rn`, `A1-1c3hea7` | Kept | — | Separate paper banks; no cross-paper links. |
| 301 | `A2-70gf3a`, `B2-174m96q` | Kept | — | Separate paper banks; no cross-paper links. |
| 302 | `A2-8dux7e` (survivor), `A2-1alf0ur` | Resolved | `A2-1alf0ur` | Same skill; retained unchanged and combined PYQ links. |
| 303 | `A2-bm15jn`, `A1-1u446p4` | Kept | — | Separate paper banks; no cross-paper links. |
| 304 | `A2-xcfnlh` (survivor), `A2-nlnmqa` | Resolved | `A2-nlnmqa` | Same skill; retained unchanged and combined PYQ links. |
| 305 | `A2-1njbc9r`, `A2-1mswa0w` (survivor) | Resolved | `A2-1njbc9r` | Kept the more precise description of the peace clause’s protection against legal challenge; combined PYQ links. |
| 306 | `B1-nlmny8` (survivor), `B1-1xm903i` | Resolved | `B1-1xm903i` | Same skill; retained unchanged and combined PYQ links. |
| 307 | `B1-3j2qn`, `A2-1eqi4ef` | Kept | — | Separate paper banks; no cross-paper links. |
| 308 | `B1-1uxw6px`, `B1-hx8602` | Kept | — | Identifying the triphasic life cycle versus determining the ploidy of its stages. |
| 309 | `B1-n8fiib`, `B1-1if1xd2` | Kept | — | Different topic filters: Gymnosperms / Plant Diversity. |
| 310 | `B1-1t2cb8n` (survivor), `B1-hyht24` | Resolved | `B1-hyht24` | Same skill; retained unchanged and combined PYQ links. |
| 311 | `B1-1uhyw3r` (survivor), `B1-1sr4wtd` | Resolved | `B1-1sr4wtd` | Same skill; retained unchanged and combined PYQ links. |
| 312 | `B1-15uymxy` (survivor), `B1-1ct61yc` | Resolved | `B1-1ct61yc` | Same skill; retained unchanged and combined PYQ links. |
| 313 | `B1-1qut52a`, `A2-1di3p3y` | Kept | — | Separate paper banks; no cross-paper links. |
| 314 | `B1-pz5rpc` (survivor), `B1-1krobrl`, `B1-jmm2q7` | Resolved | `B1-1krobrl`, `B1-jmm2q7` | Same skill; retained unchanged and combined PYQ links. |
| 315 | `B1-aamats`, `B2-cuotx8` | Kept | — | Separate paper banks; no cross-paper links. |
| 316 | `B1-wthwsh` (survivor), `B1-1bhmh9o` | Resolved | `B1-1bhmh9o` | Same skill; retained unchanged and combined PYQ links. |
| 317 | `B1-1g0h5ne`, `A2-1vr2wcb` | Kept | — | Separate paper banks; no cross-paper links. |
| 318 | `B1-nttcda` (survivor), `B1-o203h5` | Resolved | `B1-o203h5` | Same skill; retained unchanged and combined PYQ links. |
| 319 | `B1-1n60e24` (survivor), `B1-1iitd6e` | Resolved | `B1-1iitd6e` | Same skill; retained unchanged and combined PYQ links. |
| 320 | `B1-12pn95x` (survivor), `B1-1kuyre8` | Resolved | `B1-1kuyre8` | Same skill; retained unchanged and combined PYQ links. |
| 321 | `B1-tbif1u` (survivor), `B1-1lwxcat` | Resolved | `B1-1lwxcat` | Same skill; retained unchanged and combined PYQ links. |
| 322 | `B1-sue01f` (survivor), `B1-7sfw0s` | Resolved | `B1-7sfw0s` | Same skill; retained unchanged and combined PYQ links. |
| 323 | `B2-9y6azw` (survivor), `B2-1gc5smw` | Resolved | `B2-1gc5smw` | Same skill; retained unchanged and combined PYQ links. |
| 324 | `B2-panmfa`, `B1-7jxawp`, `B2-budmr6` | Kept | — | Separate paper banks; no cross-paper links. |
| 325 | `B2-46qipc`, `B1-x3endc` | Kept | — | Separate paper banks; no cross-paper links. |
| 326 | `B2-1lcv7se`, `A2-1xv51pp` | Kept | — | Separate paper banks; no cross-paper links. |
| 327 | `B2-d665vq` (survivor), `B2-1bz8tf3` | Resolved | `B2-1bz8tf3` | Same skill; retained unchanged and combined PYQ links. |
| 328 | `B2-18qfpli` (survivor), `B2-1dzrnc` | Resolved | `B2-1dzrnc` | Same skill; retained unchanged and combined PYQ links. |
| 329 | `B2-hnxkvz` (survivor), `B2-f54tlh` | Resolved | `B2-f54tlh` | Same skill; retained unchanged and combined PYQ links. |
| 330 | `A1-byisvv`, `B1-9xnujo` | Kept | — | Separate paper banks; no cross-paper links. |
| 331 | `A1-1jk6ln5`, `A2-17rs8we` | Kept | — | Separate paper banks; no cross-paper links. |
| 332 | `A1-1ft1bjb` (survivor), `A1-1rjlo0x` | Resolved | `A1-1rjlo0x` | Same skill; retained unchanged and combined PYQ links. |
| 333 | `A1-1r9l7kr`, `B2-whaigu` | Kept | — | Separate paper banks; no cross-paper links. |
| 334 | `A1-16hm46e`, `B2-1950frv` | Kept | — | Separate paper banks; no cross-paper links. |
| 335 | `A1-chzkru` (survivor), `A1-nenkei` | Resolved | `A1-nenkei` | Same skill; retained unchanged and combined PYQ links. |
| 336 | `A1-1hy2fnr`, `B2-1yigkp9` | Kept | — | Separate paper banks; no cross-paper links. |
| 337 | `A1-wj45p7` (survivor), `A1-i5wqib` | Resolved | `A1-i5wqib` | Same skill; retained unchanged and combined PYQ links. |
| 338 | `A1-himdps`, `A2-l9rwmj` | Kept | — | Separate paper banks; no cross-paper links. |
| 339 | `A1-9fy8xb` (survivor), `A1-1eoot0e` | Resolved | `A1-1eoot0e` | Same skill; retained unchanged and combined PYQ links. |
| 340 | `A2-1jc8w8i` (survivor), `A2-1h23woz` | Resolved | `A2-1h23woz` | Same skill; retained unchanged and combined PYQ links. |
| 341 | `A2-7g45w`, `A1-1q2fiy1` | Kept | — | Separate paper banks; no cross-paper links. |
| 342 | `A2-132ihaw`, `A1-1e5bbl7` | Kept | — | Separate paper banks; no cross-paper links. |
| 343 | `A2-1a3jott` (survivor), `A2-1pq73m4` | Resolved | `A2-1pq73m4` | Same skill; retained unchanged and combined PYQ links. |
| 344 | `A2-1givens`, `B2-15qdnwi` | Kept | — | Separate paper banks; no cross-paper links. |
| 345 | `A2-ftz2nu`, `B2-11kfnwe` | Kept | — | Separate paper banks; no cross-paper links. |
| 346 | `A2-zuxbej` (survivor), `A2-r7rsrk` | Resolved | `A2-r7rsrk` | Same skill; retained unchanged and combined PYQ links. |
| 347 | `A2-dq3lro`, `B2-iya4us` | Kept | — | Separate paper banks; no cross-paper links. |
| 348 | `A2-o86lgg` (survivor), `A2-3bjkx9` | Resolved | `A2-3bjkx9` | Same skill; retained unchanged and combined PYQ links. |
| 349 | `A2-5hrbpq` (survivor), `A2-1tfox2` | Resolved | `A2-1tfox2` | Same skill; retained unchanged and combined PYQ links. |
| 350 | `A2-di79ov`, `A2-1db1rnl` | Kept | — | Different topic filters: Crop Diseases & Nematodes / Horticulture — Fruits & Vegetables. |
| 351 | `A2-s1cpv3` (survivor), `A2-g2dqzm` | Resolved | `A2-g2dqzm` | Same skill; retained unchanged and combined PYQ links. |
| 352 | `A2-1hcmc8`, `A1-180j1i0` | Kept | — | Separate paper banks; no cross-paper links. |
| 353 | `A2-q3pnpg`, `A2-aor4c6` | Kept | — | Different keyed thresholds: roughly 13 °C versus 12 °C. |
| 354 | `B1-1nbjnn0` (survivor), `B1-4hxvng` | Resolved | `B1-4hxvng` | Same skill; retained unchanged and combined PYQ links. |
| 355 | `B1-1peym8g` (survivor), `B1-13vgn17` | Resolved | `B1-13vgn17` | Same skill; retained unchanged and combined PYQ links. |
| 356 | `B1-132e8fe` (survivor), `B1-do29s0` | Resolved | `B1-do29s0` | Same skill; retained unchanged and combined PYQ links. |
| 357 | `B1-49a48f`, `A2-26s2u9` | Kept | — | Separate paper banks; no cross-paper links. |
| 358 | `B1-dt9588` (survivor), `B1-116kswe` | Resolved | `B1-116kswe` | Same skill; retained unchanged and combined PYQ links. |
| 359 | `B1-657a0c`, `A2-17uekkl` | Kept | — | Separate paper banks; no cross-paper links. |
| 360 | `B1-rm2lkj`, `B1-ma3p54` | Kept | — | Different topic filters: Bryophytes / Pteridophytes. |
| 361 | `B1-h35rxi`, `B1-9f4zfk` | Kept | — | Different topic filters: Bryophytes / Pteridophytes. |
| 362 | `B1-1w9okjr`, `B2-2uu0sp`, `B1-15shjgf` | Kept | — | Separate paper banks; no cross-paper links. |
| 363 | `B1-n1jdil` (survivor), `B1-1e2zejj` | Resolved | `B1-1e2zejj` | Same skill; retained unchanged and combined PYQ links. |
| 364 | `B1-17w6c4k` (survivor), `B1-1rdo02e` | Resolved | `B1-1rdo02e` | Same skill; retained unchanged and combined PYQ links. |
| 365 | `B1-17fov6u` (survivor), `B1-j2k68u` | Resolved | `B1-j2k68u` | Same skill; retained unchanged and combined PYQ links. |
| 366 | `B1-3eeamw` (survivor), `B1-cu64sh` | Resolved | `B1-cu64sh` | Same skill; retained unchanged and combined PYQ links. |
| 367 | `B1-1wngpt0`, `B2-1ifjhwq` | Kept | — | Separate paper banks; no cross-paper links. |
| 368 | `B1-d720y8`, `B2-ppfjqk` | Kept | — | Separate paper banks; no cross-paper links. |
| 369 | `B1-1b3mesy`, `A2-wpwca3` | Kept | — | Separate paper banks; no cross-paper links. |
| 370 | `B1-10z9jqb`, `B2-l8j05n` | Kept | — | Separate paper banks; no cross-paper links. |
| 371 | `B1-dqxx7e`, `A2-1xltji3` | Kept | — | Separate paper banks; no cross-paper links. |
| 372 | `B1-1kk51fy` (survivor), `B1-8zo363` | Resolved | `B1-8zo363` | Same skill; retained unchanged and combined PYQ links. |
| 373 | `B1-1rqs4h3` (survivor), `B1-f0qdhm` | Resolved | `B1-f0qdhm` | Same skill; retained unchanged and combined PYQ links. |
| 374 | `B2-g1g3lx` (survivor), `B2-14on3s4` | Resolved | `B2-14on3s4` | Same skill; retained unchanged and combined PYQ links. |
| 375 | `B2-fo3aqn`, `B2-1pfwxh1` | Kept | — | Different topic filters: Molecular Biology / Evolution. |
| 376 | `B2-1p40qga`, `A2-1dl94kw` | Kept | — | Separate paper banks; no cross-paper links. |
| 377 | `B2-1qohkbj`, `A1-6v1hy2` | Kept | — | Separate paper banks; no cross-paper links. |
| 378 | `B2-3he6`, `A2-1t9k92c` | Kept | — | Separate paper banks; no cross-paper links. |
| 379 | `B2-qmft1j`, `A2-1a10ict` | Kept | — | Separate paper banks; no cross-paper links. |
| 380 | `B2-s4yihq` (survivor), `B2-18ly0e4` | Resolved | `B2-18ly0e4` | Same skill; retained unchanged and combined PYQ links. |
| 381 | `B2-1vv204m` (survivor), `B2-1ru7oza` | Resolved | `B2-1ru7oza` | Same skill; retained unchanged and combined PYQ links. |
| 382 | `B2-2bzv0`, `B2-cg7pj7` | Kept | — | Different topic filters: Photosynthesis & Respiration / Molecular Biology. |
| 383 | `B2-hb3sqb`, `A2-1n7qgwd` | Kept | — | Separate paper banks; no cross-paper links. |
| 384 | `B2-1a1q38e`, `B1-1o168yi` | Kept | — | Separate paper banks; no cross-paper links. |
| 385 | `A1-18twtjn`, `A2-fdn492` | Kept | — | Separate paper banks; no cross-paper links. |
| 386 | `A1-1llzpex`, `A1-wicdc9` | Kept | — | Different topic filters: Agro-climatic Zones & Cropping Systems / Crop Production. |
| 387 | `A1-jq9r11`, `A2-1pshh2n` | Kept | — | Separate paper banks; no cross-paper links. |
| 388 | `A1-1l2cv5h`, `B1-1u88al` | Kept | — | Separate paper banks; no cross-paper links. |
| 389 | `A1-eclhgs`, `A1-uxqq1b` | Kept | — | Different topic filters: Soil Fertility, Fertilisers & INM / Farm Economics, Marketing & Policy. |
| 390 | `A1-1a4iufj` (survivor), `A1-1qgm166` | Resolved | `A1-1qgm166` | Same skill; retained unchanged and combined PYQ links. |
| 391 | `A1-1ercp94` (survivor), `A1-1t26j5r` | Resolved | `A1-1t26j5r` | Same skill; retained unchanged and combined PYQ links. |
| 392 | `A2-104rk7h`, `B2-eca0dw` | Kept | — | Separate paper banks; no cross-paper links. |
| 393 | `A2-jm8hvr`, `B2-5t1gok` | Kept | — | Separate paper banks; no cross-paper links. |
| 394 | `A2-14nbn4x`, `B2-1gm194w` | Kept | — | Separate paper banks; no cross-paper links. |
| 395 | `A2-btbe0w`, `B2-1v3n6lr` | Kept | — | Separate paper banks; no cross-paper links. |
| 396 | `A2-1bp1om`, `B2-1t8jyx5` | Kept | — | Separate paper banks; no cross-paper links. |
| 397 | `A2-175bkld` (survivor), `A2-rghs78` | Resolved | `A2-rghs78` | Same skill; retained unchanged and combined PYQ links. |
| 398 | `A2-ci7s5u` (survivor), `A2-1v80yt0` | Resolved | `A2-1v80yt0` | Same skill; retained unchanged and combined PYQ links. |
| 399 | `A2-bhvxxh` (survivor), `A2-x7d4za` | Resolved | `A2-x7d4za` | Same skill; retained unchanged and combined PYQ links. |
| 400 | `A2-ggkyc1`, `A2-f8bmgc` (survivor) | Resolved | `A2-ggkyc1` | Kept the wording that says amino acids are low, not absent; combined PYQ links. |
| 401 | `B1-1b0ib1b`, `B1-1r8sob8` | Kept | — | Different topic filters: Gymnosperms / Plant Anatomy. |
| 402 | `B1-b9ucmq`, `A2-104v2lc` | Kept | — | Separate paper banks; no cross-paper links. |
| 403 | `B1-1n1q176`, `A2-dzqut2` | Kept | — | Separate paper banks; no cross-paper links. |
| 404 | `B1-dl0ms2`, `A2-6a5zqt` | Kept | — | Separate paper banks; no cross-paper links. |
| 405 | `B1-1q9jmwk`, `B1-1497r2n` | Kept | — | Different topic filters: Plant Pathology / Plant Diversity. |
| 406 | `B1-1tkd1b9`, `A2-1ul4frz` | Kept | — | Separate paper banks; no cross-paper links. |
| 407 | `B1-r9d8qk`, `A2-1m0sp9j` | Kept | — | Separate paper banks; no cross-paper links. |
| 408 | `B1-1s9r3v3`, `A2-8seogg` | Kept | — | Separate paper banks; no cross-paper links. |
| 409 | `B1-3b65kc`, `A2-1gsy7fs`, `B1-13sq9dy` | Kept | — | Separate paper banks; no cross-paper links. |
| 410 | `B1-1cksst2` (survivor), `B1-1j44qh3` | Resolved | `B1-1j44qh3` | Same skill; retained unchanged and combined PYQ links. |
| 411 | `B1-p7p3db`, `A2-qtira6` | Kept | — | Separate paper banks; no cross-paper links. |
| 412 | `B1-9fenlv` (survivor), `B1-16dh3qq` | Resolved | `B1-16dh3qq` | Same skill; retained unchanged and combined PYQ links. |
| 413 | `B1-1tv2wpf` (survivor), `B1-1jchusg` | Resolved | `B1-1jchusg` | Same skill; retained unchanged and combined PYQ links. |
| 414 | `B1-edwmh7` (survivor), `B1-1gz0cjo` | Resolved | `B1-1gz0cjo` | Same skill; retained unchanged and combined PYQ links. |
| 415 | `B1-9j5ofv`, `A2-jgj8ss` | Kept | — | Separate paper banks; no cross-paper links. |
| 416 | `B1-6tghra`, `B1-1y7rgz8` | Kept | — | Different topic filters: Embryology & Palynology / Plant Diversity. |
| 417 | `B1-8wnt6x` (survivor), `B1-1ow0o2n` | Resolved | `B1-1ow0o2n` | Same skill; retained unchanged and combined PYQ links. |
| 418 | `B1-1e3ke8b`, `A2-1xbzlmn` | Kept | — | Separate paper banks; no cross-paper links. |
| 419 | `B1-glmvd3`, `B2-hgxo41` | Kept | — | Separate paper banks; no cross-paper links. |
| 420 | `B2-8k4msr`, `B2-d299f7` | Kept | — | Different topic filters: Cell Biology / Photosynthesis & Respiration. |
| 421 | `B2-1mk4iib`, `A2-16i28st` | Kept | — | Separate paper banks; no cross-paper links. |
| 422 | `B2-1ofas7y` (survivor), `B2-1dvw0vw` | Resolved | `B2-1dvw0vw` | Same skill; retained unchanged and combined PYQ links. |
| 423 | `B2-nk05ee`, `A2-17d522g` | Kept | — | Separate paper banks; no cross-paper links. |
| 424 | `B2-19p2kun`, `A2-18td799` | Kept | — | Separate paper banks; no cross-paper links. |
| 425 | `B2-q2p7y4` (survivor), `B2-1lchir3` | Resolved | `B2-1lchir3` | Same skill; retained unchanged and combined PYQ links. |
| 426 | `B2-13b41ou` (survivor), `B2-novayl` | Resolved | `B2-novayl` | Same skill; retained unchanged and combined PYQ links. |
| 427 | `B2-7gdv56`, `B1-1a1xq23` | Kept | — | Separate paper banks; no cross-paper links. |
| 428 | `B2-1ytvet0`, `B1-135jwzu` | Kept | — | Separate paper banks; no cross-paper links. |
| 429 | `B2-pps2zg`, `A2-1bb44tt` | Kept | — | Separate paper banks; no cross-paper links. |
| 430 | `B2-19yqmq2`, `A2-1hgk264` | Kept | — | Separate paper banks; no cross-paper links. |
| 431 | `A1-azzxag`, `A2-1ss1bxa` | Kept | — | Separate paper banks; no cross-paper links. |
| 432 | `A1-1g1b822`, `A2-95792h` | Kept | — | Separate paper banks; no cross-paper links. |
| 433 | `A1-9yhp2`, `A1-bnuac4` | Kept | — | Different topic filters: Environment, Organic & Natural Farming / Problem Soils & Soil Conservation. |
| 434 | `A1-cumnde` (survivor), `A1-1foy4tv` | Resolved | `A1-1foy4tv` | Same skill; retained unchanged and combined PYQ links. |
| 435 | `A1-or2jc`, `A1-bee8n9` | Kept | — | Different topic filters: Soil Fertility, Fertilisers & INM / Crop Production. |
| 436 | `A1-1v7359h`, `A2-f6biki` | Kept | — | Separate paper banks; no cross-paper links. |
| 437 | `A1-jxsi4e`, `A2-nusy6c` | Kept | — | Separate paper banks; no cross-paper links. |
| 438 | `A2-crort2`, `A2-1qy3yg3` | Kept | — | Different topic filters: Crop Diseases & Nematodes / Horticulture — Fruits & Vegetables. |
| 439 | `A2-wwie03`, `A2-1duyqx5` | Kept | — | Different topic filters: Plantation, Spice & Medicinal Crops / Crop Diseases & Nematodes. |
| 440 | `A2-1nn5l2t`, `B1-nzir2r` | Kept | — | Separate paper banks; no cross-paper links. |
| 441 | `A2-163cuds`, `B2-g7zpmi` | Kept | — | Separate paper banks; no cross-paper links. |
