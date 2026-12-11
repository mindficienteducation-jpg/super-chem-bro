// src/data/qbWorld2B.js
// World 2 (Part B: Stages 2-4, 2-5, 2-BOSS) — Adapted from Drive PP 2 Microscopic World I (2025 Update)
// Strictly aligned with 2021+ HKDSE Syllabus (excludes CsCl & C60; source tags shown ONLY in post-answer `exp`).

import { makeBiQ, ppQ } from './qbWorld1';

export const RAW_WORLD_2B_STATIC = [
  // ==================== STAGE 2-4: COVALENT & DATIVE COVALENT BONDS (18 STATIC) ====================
  ppQ(
    'w2_4_dse01', 2, ['2-4'], 2, true,
    'Adapted from HKDSE 2012 Paper 1A Q2 & 2020 Paper 1A Q2 (molecule modified to PBr₃)',
    '改編自 HKDSE 2012 Paper 1A Q2 及 2020 Paper 1A Q2（分子改為三溴化磷 PBr₃）',
    '2-4 • Counting Bond Pairs & Total Lone Pairs in PBr₃', '2-4 • 點算 PBr₃ 分子中的鍵合電子對與孤電子對總數',
    'In one molecule of phosphorus tribromide (PBr₃), how many bond pairs and how many TOTAL lone pairs of electrons exist in the outermost shells of ALL atoms?',
    '在一個三溴化磷（PBr₃）分子中，所有原子的最外電子層合共有多少對「鍵合電子對」及多少對「孤電子對」？',
    'Bond pairs: 3 | Total lone pairs: 10',
    '鍵合電子對：3 對 ｜ 孤電子對總數：10 對',
    [
      ['Bond pairs: 3 | Total lone pairs: 1', '鍵合電子對：3 對 ｜ 孤電子對總數：1 對'],
      ['Bond pairs: 3 | Total lone pairs: 9', '鍵合電子對：3 對 ｜ 孤電子對總數：9 對'],
      ['Bond pairs: 6 | Total lone pairs: 10', '鍵合電子對：6 對 ｜ 孤電子對總數：10 對']
    ],
    'Phosphorus (Group V) forms 3 single covalent bonds with 3 Br atoms (3 bond pairs) and keeps 1 lone pair on P; EACH of the 3 terminal Br atoms (Group VII) has 3 lone pairs! Total lone pairs = 1 + 3(3) = 10! (Trap "1" forgets the 9 lone pairs on the three Br atoms!)',
    '磷（第 V 族）與 3 個溴原子形成 3 對鍵合電子並保留 1 對孤電子對；而周邊「每個溴原子」最外層各有 3 對孤電子對！故孤電子對總數 = 1 + 3 × 3 = 10 對（陷阱「1 對」漏計了溴原子上的孤電子對）！',
    { isCalc: true }
  ),
  ppQ(
    'w2_4_dse02', 2, ['2-4'], 2, true,
    'Adapted from HKDSE 2013 Paper 1A Q15',
    '改編自 HKDSE 2013 Paper 1A Q15',
    '2-4 • Dative Covalent Bond Formation in H₃O⁺ and NH₄⁺', '2-4 • H₃O⁺ 與 NH₄⁺ 中配位共價鍵的形成條件',
    'Which statements concerning the formation of hydroxonium ion (H₃O⁺) from H₂O + H⁺ and ammonium ion (NH₄⁺) from NH₃ + H⁺ are CORRECT?\n(1) Dative covalent bond formation is involved in both processes.\n(2) Both the O atom in H₂O and N atom in NH₃ supply a lone pair of electrons to the vacant shell of H⁺.\n(3) After formation, H₃O⁺ has ZERO lone pairs left on its O atom just like N in NH₄⁺.',
    '下列哪些有關由 H₂O + H⁺ 生成水合氫離子（H₃O⁺）及由 NH₃ + H⁺ 生成銨離子（NH₄⁺）的陳述正確？\n(1) 兩個過程均涉及形成配位共價鍵。\n(2) H₂O 中的氧原子與 NH₃ 中的氮原子均提供一對孤電子對予具空電子殼的 H⁺。\n(3) 形成離子後，H₃O⁺ 的氧原子與 NH₄⁺ 的氮原子一樣不再餘下任何孤電子對。',
    '(1) and (2) only', '只有 (1) 和 (2)',
    [
      ['(1) only', '只有 (1)'],
      ['(1) and (3) only', '只有 (1) 和 (3)'],
      ['(2) and (3) only', '只有 (2) 和 (3)']
    ],
    'Watch statement (3)! An O atom in H₂O starts with TWO lone pairs—donating one lone pair to H⁺ to form H₃O⁺ STILL leaves ONE lone pair on the O atom (whereas N in NH₃ starts with 1 lone pair, leaving 0 lone pairs in NH₄⁺)!',
    '小心陳述 (3) 陷阱！H₂O 的氧原子原本有「2 對」孤電子對，提供 1 對予 H⁺ 形成 H₃O⁺ 後，氧原子上「仍然餘下 1 對孤電子對」（NH₄⁺ 的氮原子才沒有剩餘孤電子對）！'
  ),
  ppQ(
    'w2_4_dse03', 2, ['2-4'], 2, true,
    'Adapted from HKDSE 2014 Paper 1A Q2 (molecule modified to carbon disulphide CS₂)',
    '改編自 HKDSE 2014 Paper 1A Q2（分子改為二硫化碳 CS₂ 電子圖）',
    '2-4 • Electron Diagram of Carbon Disulphide CS₂', '2-4 • 二硫化碳（CS₂）分子的正確電子圖',
    'Refer to the four electron diagrams W, X, Y, and Z (showing outermost shell electrons only) for a carbon disulphide (CS₂) molecule. Which diagram is CORRECT?',
    '參考圖中四幅代表二硫化碳（CS₂）分子（只顯示最外層電子）的電子圖 W、X、Y 和 Z，哪一幅完全正確？',
    'Diagram X: S=C=S with two shared pairs on each side AND two lone pairs on each S atom',
    '圖 X：碳與兩邊硫各共用兩對電子（雙鍵），且每個硫原子外圍保留兩對孤電子對',
    [
      ['Diagram W: S–C–S with only one shared pair on each side', '圖 W：碳與兩邊硫只各共用一對電子（碳未達八隅體）'],
      ['Diagram Y: S=C=S with two shared pairs on each side but ZERO lone pairs drawn on S', '圖 Y：畫了雙鍵但漏畫兩個硫原子上的孤電子對'],
      ['Diagram Z: Ionic brackets [C]⁴⁺ and 2 [S]²⁻', '圖 Z：誤畫成帶電荷方括號的離子化合物']
    ],
    'Carbon (Group IV, 4 outer e⁻) shares two electron pairs with each Sulphur atom (Group VI, 6 outer e⁻) to form two C=S double bonds, leaving 6 − 2 = 4 non-bonding electrons (2 lone pairs) on each S atom!',
    '碳（第 IV 族）與兩個硫原子（第 VI 族）各共用兩對電子形成 C=S 雙鍵；每個硫原子用去 2 粒電子成鍵後，必須畫出餘下的 4 粒非鍵合電子（2 對孤電子對）！',
    { diagramId: 'diag_w2_covalent_ed' }
  ),
  ppQ(
    'w2_4_dse04', 2, ['2-4'], 1, true,
    'Adapted from HKDSE 2015 Paper 1A Q2 (molecules modified)',
    '改編自 HKDSE 2015 Paper 1A Q2（分子選項已改動）',
    '2-4 • Identifying Multiple Covalent Bonds in Simple Molecules', '2-4 • 辨識含重鍵（雙鍵或三鍵）的共價分子',
    'Which of the following molecules does NOT contain single covalent bonds only?',
    '下列哪個分子「並非」只含單共價鍵？',
    'HCN (or CO₂)', 'HCN（氰化氫，含 C≡N 三鍵）',
    [
      ['CH₃OH', 'CH₃OH（甲醇）'],
      ['N₂H₄ (hydrazine)', 'N₂H₄（聯氨）'],
      ['SiCl₄', 'SiCl₄（四氯化硅）']
    ],
    'In HCN (H–C≡N), carbon and nitrogen share three pairs of electrons (a triple covalent bond)! CH₃OH, N₂H₄, and SiCl₄ contain single covalent bonds only.',
    'HCN 的結構為 H–C≡N，碳與氮之間含有三共價鍵；CH₃OH、N₂H₄ 及 SiCl₄ 內全部均為單共價鍵。'
  ),
  ppQ(
    'w2_4_dse05', 2, ['2-4'], 2, true,
    'Adapted from HKDSE 2017 Paper 1A Q2 (molecule modified to chloroethene CH₂=CHCl)',
    '改編自 HKDSE 2017 Paper 1A Q2（分子改為氯乙烯 CH₂=CHCl）',
    '2-4 • Total Number of Shared Electrons vs Bond Pairs Trap', '2-4 • 「共用電子總粒數」與「鍵合電子對數」的字眼陷阱',
    'How many SHARED ELECTRONS (individual electrons involved in covalent bonding) are there in one molecule of chloroethene, CH₂=CHCl?',
    '在一個氯乙烯（CH₂=CHCl）分子中，共有多少「粒」共用電子（參與形成共價鍵的電子總粒數）？',
    '12', '12 粒',
    [
      ['6', '6 粒'],
      ['10', '10 粒'],
      ['18', '18 粒']
    ],
    'Count every covalent bond in CH₂=CHCl: three C–H single bonds (3 pairs) + one C–Cl single bond (1 pair) + one C=C double bond (2 pairs) = 6 BOND PAIRS = 6 × 2 = 12 SHARED ELECTRONS! (Trap 6 is bond pairs; 18 adds the 6 lone-pair electrons on Cl!)',
    '先數共價鍵對數：3 條 C–H 單鍵 ＋ 1 條 C–Cl 單鍵 ＋ 1 條 C=C 雙鍵（2 對）＝ 共 6 對鍵合電子 ＝ 6 × 2 ＝ 12「粒」共用電子！（陷阱 6 是對數；18 則誤加了氯上的孤電子！）',
    { isCalc: true }
  ),
  ppQ(
    'w2_4_dse06', 2, ['2-4'], 2, true,
    'Adapted from HKDSE 2018 Paper 1A Q2 & 2022 Paper 1A Q16 (modified to NH₄Br)',
    '改編自 HKDSE 2018 Paper 1A Q2 及 2022 Paper 1A Q16（化合物改為溴化銨 NH₄Br）',
    '2-4 • Coexistence of Three Bond Types in Ammonium Salts', '2-4 • 固態銨鹽（NH₄Br）中三種化學鍵並存',
    'Which of the following statements concerning solid ammonium bromide, NH₄Br(s), are CORRECT?\n(1) Ionic bonds exist between NH₄⁺ ions and Br⁻ ions.\n(2) Both ordinary covalent bonds and dative covalent bonds exist within each NH₄⁺ ion.\n(3) In NH₄⁺, the dative covalent bond is weaker and longer than the other three N–H bonds.',
    '下列哪些有關固態溴化銨 NH₄Br(s) 的陳述正確？\n(1) NH₄⁺ 離子與 Br⁻ 離子之間存在離子鍵。\n(2) 每粒 NH₄⁺ 離子內部同時含有普通共價鍵及配位共價鍵。\n(3) 在 NH₄⁺ 內，配位共價鍵比其餘三條 N–H 鍵更長及更弱。',
    '(1) and (2) only', '只有 (1) 和 (2)',
    [
      ['(1) only', '只有 (1)'],
      ['(2) and (3) only', '只有 (2) 和 (3)'],
      ['(1), (2) and (3)', '(1)、(2) 和 (3)']
    ],
    'Once a dative covalent bond is formed in NH₄⁺, all four N–H covalent bonds are 100% IDENTICAL in bond length and bond strength ((3) is a classic misconception)!',
    '配位共價鍵一旦形成，NH₄⁺ 內的四條 N–H 鍵在鍵長和鍵能上均 100% 完全相同、無法區分，故 (3) 必錯！',
    { diagramId: 'diag_nh4_dative' }
  ),
  ppQ(
    'w2_4_dse07', 2, ['2-4'], 2, true,
    'Adapted from HKDSE 2021 Paper 1A Q2 (elements modified to Group V + Group VII)',
    '改編自 HKDSE 2021 Paper 1A Q2',
    '2-4 • Covalent Compound Formed Between Two Non-Metals', '2-4 • 兩種非金屬元素化合的化學式與性質推斷',
    'Element X has electronic arrangement 2, 8, 5 and element Y has electronic arrangement 2, 8, 7. Which statement about the compound formed between X and Y is CORRECT?',
    '元素 X 的電子排佈為 2, 8, 5，元素 Y 的電子排佈為 2, 8, 7。下列哪項有關 X 與 Y 所生成化合物的陳述正確？',
    'It is a covalent compound with molecular formula XY₃ and a low boiling point.',
    '它是分子式為 XY₃ 的簡單分子共價化合物，且沸點偏低。',
    [
      ['It is an ionic compound with empirical formula XY₃ that conducts when molten.', '它是實驗式為 XY₃ 的離子化合物，在熔融態下能導電。'],
      ['It has a giant covalent structure similar to quartz.', '它具有與石英相似的巨型共價結構。'],
      ['Each molecule of XY₃ contains a dative covalent bond.', '每個 XY₃ 分子均含有一條配位共價鍵。']
    ],
    'X (2,8,5 = Phosphorus, non-metal needing 3 e⁻) and Y (2,8,7 = Chlorine, non-metal needing 1 e⁻) share electrons to form simple molecular PCl₃ (XY₃), held together by weak van der Waals’ forces (low b.p., non-conductor).',
    'X（磷，非金屬，需 3 粒電子達八隅體）與 Y（氯，非金屬，需 1 粒電子）透過共用電子形成簡單分子化合物 PCl₃（XY₃），分子間僅靠微弱范德華力維繫，故沸點低且不導電。'
  ),
  ppQ(
    'w2_4_dse08', 2, ['2-4'], 2, true,
    'Adapted from HKDSE 2024 Paper 1A Q1 (molecules modified)',
    '改編自 HKDSE 2024 Paper 1A Q1（分子清單已改動）',
    '2-4 • Comparing Total Outermost Lone Pairs Across Molecules', '2-4 • 比較不同共價分子的最外層孤電子對總數',
    'Which of the following molecules has the GREATEST total number of lone pairs of electrons across the outermost shells of all its atoms?',
    '下列哪個分子在所有原子的最外電子層上擁有「最多數目的孤電子對」？',
    'Tetrachloromethane, CCl₄', '四氯甲烷 CCl₄',
    [
      ['Carbon dioxide, CO₂', '二氧化碳 CO₂'],
      ['Nitrogen, N₂', '氮氣 N₂'],
      ['Ammonia, NH₃', '氨 NH₃']
    ],
    'Count ALL terminal atoms! CCl₄ has 0 on C + 4 × 3 on the four Cl atoms = 12 lone pairs! CO₂ has 2 × 2 on O = 4 lone pairs; N₂ has 2 × 1 = 2 lone pairs; NH₃ has 1 lone pair.',
    '切勿忘記周邊原子！CCl₄ 四個氯原子各有 3 對孤電子對，合共 4 × 3 = 12 對！CO₂ 兩個氧合共只有 4 對，N₂ 只有 2 對，NH₃ 只有 1 對。',
    { isCalc: true }
  ),
  ppQ(
    'w2_4_dse09', 2, ['2-4'], 2, true,
    'Adapted from HKDSE 2014 Paper 1B Q2(b) & 2019 Paper 1B Q2(c) (BF₃ + NH₃ adduct)',
    '改編自 HKDSE 2014 Paper 1B Q2(b) 及 2019 Paper 1B Q2(c)',
    '2-4 • Dative Covalent Bond Between NH₃ and BF₃', '2-4 • NH₃ 與 BF₃ 形成配位共價鍵的電子提供者與接受者',
    'Ammonia gas (NH₃) reacts with boron trifluoride gas (BF₃, where boron has only 6 outermost electrons) to form a white solid H₃N→BF₃. How is the bond between N and B formed?',
    '氨氣（NH₃）與三氟化硼氣體（BF₃，當中硼原子最外層只有 6 粒電子）化合生成白色固體 H₃N→BF₃。N 與 B 之間的化學鍵是如何形成的？',
    'A dative covalent bond is formed in which the N atom of NH₃ donates its lone pair of electrons to the electron-deficient B atom of BF₃.',
    '形成配位共價鍵：由 NH₃ 的氮原子單方面提供一對孤電子對予缺電子的 BF₃ 硼原子共用。',
    [
      ['An ionic bond is formed by transferring two electrons completely from B to N.', 'B 原子把兩粒電子完全轉移給 N 原子形成離子鍵。'],
      ['A dative covalent bond is formed in which an F atom donates a lone pair to N.', '由 BF₃ 中的氟原子提供孤電子對予氮原子形成配位共價鍵。'],
      ['An ordinary covalent bond is formed with N and B each contributing one electron.', '由 N 原子和 B 原子各自提供一粒電子形成普通共價鍵。']
    ],
    'A dative covalent bond is a covalent bond in which BOTH shared electrons come from the SAME atom: here N in NH₃ provides its lone pair to B in BF₃ so B achieves a stable octet!',
    '配位共價鍵的定義是「共用電子對中的兩粒電子均由同一原子提供」：NH₃ 的氮原子提供孤電子對予最外層得 6 粒電子的硼原子，令硼亦達致穩定八隅體！'
  ),
  ppQ(
    'w2_4_dse10', 2, ['2-4'], 2, true,
    'Adapted from HKDSE 2016 Paper 1B Q1(c) & HKCEE 2007 Paper 2 Q4',
    '改編自 HKDSE 2016 Paper 1B Q1(c) 及 HKCEE 2007 Paper 2 Q4',
    '2-4 • Formula Mass vs Relative Molecular Mass Terminology', '2-4 • 「式量」與「相對分子質量」的嚴謹區分',
    'For which of the following substances can we calculate its "formula mass", yet it is CHEMICALLY INCORRECT to speak of its "relative molecular mass"?',
    '對於下列哪種物質，我們只能計算其「式量（formula mass）」，而在化學概念上「不能」稱之為「相對分子質量（relative molecular mass）」？',
    'Calcium bromide, CaBr₂(s) (or Silicon dioxide, SiO₂(s))',
    '溴化鈣 CaBr₂(s)（或二氧化硅 SiO₂(s)）',
    [
      ['Tetrachloromethane, CCl₄(l)', '四氯甲烷 CCl₄(l)'],
      ['Carbon disulphide, CS₂(l)', '二硫化碳 CS₂(l)'],
      ['Solid iodine, I₂(s)', '固態碘 I₂(s)']
    ],
    '"Relative molecular mass" applies ONLY to substances consisting of discrete molecules (simple molecular structures like CCl₄, CS₂, I₂). Giant ionic structures (CaBr₂) and giant covalent networks (SiO₂) contain NO discrete molecules—only "formula mass" is valid!',
    '「相對分子質量」只適用於由獨立分子組成的簡單分子物質（如 CCl₄、CS₂、I₂）；巨型離子結構（CaBr₂）及巨型共價結構（SiO₂）均不含獨立分子，只可使用「式量」！'
  ),
  ppQ(
    'w2_4_dse11', 2, ['2-4'], 1, true,
    'Adapted from HKDSE 2023 Paper 1A Q3 (diatomic gases bond order)',
    '改編自 HKDSE 2023 Paper 1A Q3',
    '2-4 • Single, Double & Triple Bonds in Diatomic Elements', '2-4 • 雙原子單質分子中的單鍵、雙鍵與三鍵配對',
    'Which row correctly matches the type of covalent bond inside a chlorine molecule (Cl₂), an oxygen molecule (O₂), and a nitrogen molecule (N₂)?',
    '下列哪一項正確配對氯分子（Cl₂）、氧分子（O₂）及氮分子（N₂）內部的共價鍵種類？',
    'Cl₂: single bond | O₂: double bond | N₂: triple bond',
    'Cl₂：單共價鍵 ｜ O₂：雙共價鍵 ｜ N₂：三共價鍵',
    [
      ['Cl₂: single bond | O₂: triple bond | N₂: double bond', 'Cl₂：單共價鍵 ｜ O₂：三共價鍵 ｜ N₂：雙共價鍵'],
      ['Cl₂: double bond | O₂: double bond | N₂: triple bond', 'Cl₂：雙共價鍵 ｜ O₂：雙共價鍵 ｜ N₂：三共價鍵'],
      ['Cl₂: single bond | O₂: single bond | N₂: triple bond', 'Cl₂：單共價鍵 ｜ O₂：單共價鍵 ｜ N₂：三共價鍵']
    ],
    'Cl (Group VII, 7 outer e⁻) shares 1 pair (Cl–Cl); O (Group VI, 6 outer e⁻) shares 2 pairs (O=O); N (Group V, 5 outer e⁻) shares 3 pairs (N≡N) to attain octets.',
    '氯（7 粒最外層電子）共用 1 對電子成單鍵；氧（6 粒）共用 2 對成雙鍵；氮（5 粒）共用 3 對成極強的 N≡N 三鍵。'
  ),
  ppQ(
    'w2_4_ce01', 2, ['2-4'], 2, false,
    'Adapted from HKCEE 2010 Paper 2 Q15 (modified to Bromine ⁷⁹Br and ⁸¹Br)',
    '改編自 HKCEE 2010 Paper 2 Q15（改為溴雙原子分子 ⁷⁹Br 與 ⁸¹Br）',
    '2-4 • Possible Molecular Masses of Isotopic Diatomic Molecules', '2-4 • 由兩種同位素組成的雙原子分子之可能相對分子質量數目',
    'Naturally occurring bromine consists of two isotopes: ⁷⁹Br and ⁸¹Br. How many DIFFERENT relative molecular masses are possible for individual Br₂ molecules in a sample of bromine vapour?',
    '天然的溴由 ⁷⁹Br 和 ⁸¹Br 兩種同位素組成。在一瓶溴蒸氣中，個別 Br₂ 分子可能具有多少種「不同」的相對分子質量？',
    '3 (namely 158, 160, and 162)', '3 種（分別為 158、160 及 162）',
    [
      ['1 (all molecules have mass 159.8)', '1 種（所有分子的質量均為 159.8）'],
      ['2 (namely 158 and 162 only)', '2 種（只有 158 及 162）'],
      ['4', '4 種']
    ],
    'Two isotopes pair up in THREE ways to form diatomic Br₂ molecules: ⁷⁹Br–⁷⁹Br (79+79 = 158), ⁷⁹Br–⁸¹Br (79+81 = 160), and ⁸¹Br–⁸¹Br (81+81 = 162)! Students often forget the mixed ⁷⁹Br⁸¹Br molecule!',
    '兩種同位素結合成雙原子分子共有 3 種組合：⁷⁹Br–⁷⁹Br（158）、混合型 ⁷⁹Br–⁸¹Br（160）以及 ⁸¹Br–⁸¹Br（162）！（極多考生漏計中間混合的 160！）',
    { isCalc: true }
  ),
  ppQ(
    'w2_4_ce02', 2, ['2-4'], 1, false,
    'Adapted from HKCEE 2009 Paper 2 Q4',
    '改編自 HKCEE 2009 Paper 2 Q4',
    '2-4 • Systematic Names & Formulae of Covalent Compounds', '2-4 • 共價化合物的系統名稱與化學式配對',
    'Which of the following pairs of covalent compound names and molecular formulae is INCORRECT?',
    '下列哪組共價化合物的名稱與分子式配對「不正確」？',
    'Dinitrogen oxide — NO₂', '一氧化二氮 — NO₂',
    [
      ['Dinitrogen tetroxide — N₂O₄', '四氧化二氮 — N₂O₄'],
      ['Phosphorus trichloride — PCl₃', '三氯化磷 — PCl₃'],
      ['Sulphur hexafluoride — SF₆', '六氟化硫 — SF₆']
    ],
    'Dinitrogen oxide has two N and one O, so its formula is N₂O! NO₂ is nitrogen dioxide!',
    '「一氧化二氮（dinitrogen oxide）」含 2 個氮及 1 個氧，分子式應為 N₂O；NO₂ 的名稱是二氧化氮（nitrogen dioxide）！'
  ),
  ppQ(
    'w2_4_ce03', 2, ['2-4'], 2, false,
    'Adapted from HKCEE 2005 Paper 2 Q15',
    '改編自 HKCEE 2005 Paper 2 Q15',
    '2-4 • Predicting Covalent Formula from Electronic Arrangements', '2-4 • 由非金屬電子排佈推算共價分子式與電子對數',
    'Element X (electronic arrangement 2, 4) reacts with element Y (electronic arrangement 2, 8, 6) to form a volatile liquid compound Z. Which statement about Z is CORRECT?',
    '元素 X（電子排佈 2, 4）與元素 Y（電子排佈 2, 8, 6）反應生成易揮發液態化合物 Z。下列哪項有關 Z 的陳述正確？',
    'Z has the molecular formula XY₂, with two double covalent bonds per molecule.',
    'Z 的分子式為 XY₂，每個分子內含有兩條雙共價鍵。',
    [
      ['Z has the empirical formula X₂Y and conducts electricity as a liquid.', 'Z 的化學式為 X₂Y，且在液態下能導電。'],
      ['Each atom of X transfers 4 electrons to two atoms of Y to form X⁴⁺ and 2Y²⁻.', '每個 X 原子把 4 粒電子轉移給兩個 Y 原子生成離子晶格。'],
      ['Z dissolves readily in cold water to form mobile ions.', 'Z 極易溶於冷水並電離出自由流動離子。']
    ],
    'X (2,4 = Carbon) needs 4 electrons and Y (2,8,6 = Sulphur) needs 2 electrons: they share two pairs on each side to form linear covalent CS₂ (S=C=S, XY₂), a volatile non-conducting liquid!',
    'X 為碳（需 4 粒電子）、Y 為硫（需 2 粒電子），兩者共用電子形成含兩條雙鍵的簡單共價分子二硫化碳 CS₂（XY₂）。'
  ),
  ppQ(
    'w2_4_ce04', 2, ['2-4'], 2, false,
    'Adapted from HKCEE 2002 Paper 2 Q18',
    '改編自 HKCEE 2002 Paper 2 Q18',
    '2-4 • Atomicity of Gaseous Elements at r.t.p.', '2-4 • 常溫常壓下氣態單質的分子原子數（單原子 vs 雙原子）',
    'Which of the following gaseous elements exists as MONOATOMIC molecules (without any covalent bonds inside) at room temperature and pressure?',
    '在常溫常壓下，下列哪種氣態元素以「單原子分子」（內部不含任何共價鍵）形式存在？',
    'Argon (Ar)', '氬氣（Ar）',
    [
      ['Fluorine (F₂)', '氟氣（F₂）'],
      ['Hydrogen (H₂)', '氫氣（H₂）'],
      ['Nitrogen (N₂)', '氮氣（N₂）']
    ],
    'Noble gases (He, Ne, Ar, Kr, Xe) already have stable duplet/octet outer shells and exist as single unbonded atoms (monoatomic molecules) held only by weak van der Waals’ forces when liquefied.',
    '第 0 族貴氣體（如氬 Ar）最外層電子已完全填滿達穩定八隅體，無須與其他原子共用電子，故以不含共價鍵的單原子分子存在。'
  ),
  ppQ(
    'w2_4_ce05', 2, ['2-4'], 2, false,
    'Adapted from HKCEE 2008 Paper 2 Q28',
    '改編自 HKCEE 2008 Paper 2 Q28',
    '2-4 • Nature of Covalent Bond Electrostatic Attraction', '2-4 • 共價鍵本質的微觀靜電引力描述',
    'What is the exact nature of the directional attraction that holds two non-metal atoms together in a covalent bond?',
    '從微觀角度描述，共價鍵把兩個非金屬原子結合在一起的具方向性引力本質是甚麼？',
    'Strong electrostatic attraction between the positively charged nuclei of the bonded atoms and the negatively charged shared electrons.',
    '兩個成鍵原子的帶正電原子核與中間帶負電「共用電子」之間的強靜電引力。',
    [
      ['Electrostatic attraction between oppositely charged cations and anions.', '帶相反電荷的陽離子與陰離子之間的無方向性靜電引力。'],
      ['Weak van der Waals’ attraction between adjacent electron shells.', '相鄰電子層之間的微弱范德華力。'],
      ['Magnetic attraction between spinning neutrons in the two nuclei.', '兩個原子核內中子之間的磁力吸引。']
    ],
    'HKEAA definition of covalent bond: strong directional electrostatic attraction between the shared electrons (−) and the positively charged nuclei (+) of the two bonded atoms!',
    '考評局共價鍵標準定義：成鍵兩原子的「帶正電原子核」與「帶負電共用電子」之間的強方向性靜電引力！'
  ),
  ppQ(
    'w2_4_ce06', 2, ['2-4'], 2, false,
    'Adapted from CIE AS May 2019 Paper 1 Q5 (dative bond in CO / H₃O⁺ / Al₂Cl₆)',
    '改編自 CIE AS May 2019 Paper 1 Q5',
    '2-4 • Identifying Species Without Any Dative Covalent Bond', '2-4 • 辨識不含配位共價鍵的物種',
    'Which of the following chemical species does NOT contain a dative covalent bond?',
    '下列哪個化學物種內部「不含有」配位共價鍵？',
    'Tetrachloromethane, CCl₄', '四氯甲烷 CCl₄',
    [
      ['Ammonium ion, NH₄⁺', '銨離子 NH₄⁺'],
      ['Hydroxonium ion, H₃O⁺', '水合氫離子 H₃O⁺'],
      ['Ammonia–boron trifluoride adduct, H₃N→BF₃', '氨—三氟化硼加合物 H₃N→BF₃']
    ],
    'In CCl₄, carbon (4 outer e⁻) forms 4 ordinary single covalent bonds by contributing 1 electron to each Cl atom—zero dative covalent bonds are involved!',
    '在 CCl₄ 中，碳的 4 粒最外層電子分別與 4 個氯原子各提供 1 粒電子形成 4 條普通共價鍵，不含配位共價鍵；其餘三項均為典型配位共價鍵例子。'
  ),
  ppQ(
    'w2_4_ce07', 2, ['2-4'], 2, false,
    'Adapted from HKCEE 2006 Paper 1 Q2(b) (H₂O₂ hydrogen peroxide electron count)',
    '改編自 HKCEE 2006 Paper 1 Q2(b)（過氧化氫 H₂O₂ 共價鍵與孤電子對）',
    '2-4 • Single Bonds & Lone Pairs in Hydrogen Peroxide H₂O₂', '2-4 • 過氧化氫（H–O–O–H）分子的單鍵與孤電子對數目',
    'In a hydrogen peroxide molecule (H₂O₂, connectivity H–O–O–H), every atom attains a stable duplet or octet. How many covalent bond pairs and total lone pairs exist in one H₂O₂ molecule?',
    '在一個過氧化氫分子（H₂O₂，原子連接次序為 H–O–O–H）中，每個原子均達致穩定二隅體或八隅體。一個 H₂O₂ 分子含有多少對鍵合電子對及多少對孤電子對？',
    '3 bond pairs (two O–H and one O–O single bond) and 4 lone pairs (2 on each O atom)',
    '3 對鍵合電子對（兩條 O–H 單鍵及一條 O–O 單鍵）及 4 對孤電子對（每個氧原子各有 2 對）',
    [
      ['4 bond pairs (an O=O double bond) and 2 lone pairs', '4 對鍵合電子對（含 O=O 雙鍵）及 2 對孤電子對'],
      ['2 bond pairs and 6 lone pairs', '2 對鍵合電子對 及 6 對孤電子對'],
      ['3 bond pairs and 2 lone pairs', '3 對鍵合電子對 及 2 對孤電子對']
    ],
    'Each O atom (6 outer e⁻) forms 1 bond with H and 1 bond with the other O atom (using 2 e⁻), leaving 4 non-bonding electrons = 2 lone pairs per O atom (total 3 bond pairs, 4 lone pairs)!',
    '每個氧原子（6 粒最外層電子）分別與 1 個 H 及另 1 個 O 各形成 1 條單鍵（共 3 對鍵合電子），因此每個氧原子各自餘下 2 對孤電子對（合共 4 對）！',
    { isCalc: true }
  ),

  // ==================== STAGE 2-5: FOUR STRUCTURES & PHYSICAL PROPERTIES (18 STATIC) ====================
  ppQ(
    'w2_5_dse01', 2, ['2-5'], 2, true,
    'Adapted from HKDSE 2012 Paper 1A Q3 & 2023 Paper 1A Q2 (data table modified)',
    '改編自 HKDSE 2012 Paper 1A Q3 及 2023 Paper 1A Q2（物理性質表格已改動）',
    '2-5 • Identifying Giant Covalent Structure from Property Table', '2-5 • 由熔沸點及導電性數據表辨識巨型共價結構',
    'Refer to the physical property table of four substances P, Q, R, and S. Which substance has a GIANT COVALENT structure (like quartz, SiO₂)?',
    '參考圖表所示四種物質 P、Q、R 和 S 的物理性質數據。哪種物質具有「巨型共價結構」（例如石英 SiO₂）？',
    'Substance Q (m.p. 1710 °C, poor electrical conductor in both solid and molten states, insoluble in water)',
    '物質 Q（熔點 1710 °C，固態與熔融態均不導電，且不溶於水）',
    [
      ['Substance P (m.p. 801 °C, poor conductor when solid, good conductor when molten)', '物質 P（熔點 801 °C，固態不導電，熔融態及水溶液良好導電）'],
      ['Substance R (m.p. −114 °C, b.p. −85 °C, poor conductor as pure liquid, conducts in water)', '物質 R（熔點 −114 °C，純液態不導電，溶於水後良好導電）'],
      ['Substance S (m.p. 660 °C, good electrical conductor in both solid and molten states)', '物質 S（熔點 660 °C，固態及熔融態均良好導電）']
    ],
    'P = giant ionic (conducts only when molten/aqueous); Q = giant covalent like quartz/diamond (very high m.p., non-conductor in ALL states, insoluble); R = simple molecular acid like HCl; S = giant metallic!',
    'P 為巨型離子結構（熔融才導電）；Q 熔點極高且在固態和熔融態均不導電、不溶於水，必為巨型共價結構（如石英）；R 為簡單分子（如 HCl）；S 為巨型金屬結構！',
    { diagramId: 'diag_w2_cond_table' }
  ),
  ppQ(
    'w2_5_dse02', 2, ['2-5'], 2, true,
    'Adapted from HKDSE 2013 Paper 1A Q21 & 2016 Paper 1B Q2',
    '改編自 HKDSE 2013 Paper 1A Q21 及 2016 Paper 1B Q2',
    '2-5 • Why Quartz (SiO₂) Melts at 1710 °C While CO₂ Sublimes at −78 °C', '2-5 • 石英（SiO₂）與二氧化碳（CO₂）熔沸點懸殊的結構解釋',
    'Carbon and silicon both belong to Group IV, yet carbon dioxide (CO₂) is a gas at room temperature whereas silicon dioxide (SiO₂) is a solid melting above 1700 °C. Why?',
    '碳和硅同屬第 IV 族，為何二氧化碳（CO₂）在室溫下是氣體，而二氧化硅（SiO₂）卻是熔點超過 1700 °C 的堅硬固體？',
    'SiO₂ has a giant covalent network requiring breaking many strong Si–O covalent bonds to melt, whereas CO₂ has a simple molecular structure requiring overcoming only weak van der Waals’ forces between discrete molecules.',
    'SiO₂ 具巨型共價結構，熔化時須斷裂大量極強的 Si–O 共價鍵；CO₂ 屬簡單分子結構，汽化時只需克服獨立 CO₂ 分子之間微弱的范德華力。',
    [
      ['Si–O covalent bonds are stronger than C=O covalent bonds, and both break on melting.', 'Si–O 共價鍵比 C=O 雙鍵強，且兩者熔化時均需斷裂共價鍵。'],
      ['SiO₂ has a giant ionic lattice of Si⁴⁺ and O²⁻ ions held by strong ionic bonds.', 'SiO₂ 是由 Si⁴⁺ 與 O²⁻ 組成的巨型離子晶格。'],
      ['SiO₂ molecules are much heavier than CO₂ molecules so van der Waals’ forces are huge.', 'SiO₂ 獨立分子的質量遠大於 CO₂ 分子，故范德華力極強。']
    ],
    'HKEAA zero-mark traps to avoid: NEVER say "SiO₂ molecules" (SiO₂ has NO discrete molecules!) and NEVER compare C=O bond strength vs Si–O bond strength (C=O bonds do NOT break when CO₂ boils/sublimes!).',
    '考評局零分字眼警示：切忌寫「SiO₂ 分子」（石英絕無獨立分子，亦非離子晶體！），亦切勿比較 C=O 與 Si–O 鍵能（CO₂ 昇華時根本不斷 C=O 共價鍵）！',
    { diagramId: 'diag_w2_sio2_co2' }
  ),
  ppQ(
    'w2_5_dse03', 2, ['2-5'], 2, true,
    'Adapted from HKDSE 2014 Paper 1A Q16',
    '改編自 HKDSE 2014 Paper 1A Q16',
    '2-5 • Structure, Sublimation & Solubility of Solid Iodine I₂(s)', '2-5 • 固態碘 I₂(s) 的昇華引力與溶劑溶解度',
    'Which of the following statements concerning solid iodine, I₂(s), are CORRECT?\n(1) I₂ molecules are held together in the crystal by weak van der Waals’ forces.\n(2) When I₂(s) sublimes into purple vapour on gentle warming, covalent bonds inside I₂ molecules are broken.\n(3) I₂(s) is much more soluble in heptane (an organic solvent) than in pure water.',
    '下列哪些有關固態碘 I₂(s) 的陳述正確？\n(1) 碘晶體內的 I₂ 分子由微弱的范德華力維繫在一起。\n(2) 微熱固態碘昇華成紫色碘蒸氣時，斷裂了 I₂ 分子內的 I–I 共價鍵。\n(3) 固態碘在庚烷（非水有機溶劑）中的溶解度遠高於在純水中的溶解度。',
    '(1) and (3) only', '只有 (1) 和 (3)',
    [
      ['(1) and (2) only', '只有 (1) 和 (2)'],
      ['(2) and (3) only', '只有 (2) 和 (3)'],
      ['(1), (2) and (3)', '(1)、(2) 和 (3)']
    ],
    'Sublimation of I₂(s) ➔ I₂(g) is a physical phase change that ONLY overcomes weak van der Waals’ forces between I₂ molecules—the I–I covalent bond stays intact ((2) is false)! Non-polar I₂ dissolves slightly in water, but dissolves readily in organic solvents (and in KI(aq) forming brown I₃⁻).',
    '碘昇華只克服 I₂ 分子之間微弱的范德華力，分子內的 I–I 共價鍵完好無缺（故 (2) 錯誤）；碘微溶於純水，但極易溶於庚烷等有機溶劑。'
  ),
  ppQ(
    'w2_5_dse04', 2, ['2-5'], 3, true,
    'Adapted from HKDSE 2015 Paper 1A Q24 & 2022 Paper 1A Q24',
    '改編自 HKDSE 2015 Paper 1A Q24 及 2022 Paper 1A Q24',
    '2-5 • Solid vs Molten Lead(II) Bromide Conductivity Wording Trap', '2-5 • 固態與熔融溴化鉛(II) 導電原理的必考字眼陷阱',
    'When solid lead(II) bromide PbBr₂(s) is heated in a crucible with two carbon electrodes connected to a d.c. supply and bulb, the bulb lights up ONLY after the solid melts. Why does solid PbBr₂(s) NOT conduct electricity?',
    '在插有兩支碳電極並接駁直流電燈泡的坩堝內加熱固態溴化鉛(II) PbBr₂(s)，燈泡只有在固體熔化後才發亮。為何「固態」PbBr₂(s) 不能導電？',
    'Pb²⁺ and Br⁻ ions are already present in the solid, but are held in fixed positions by strong ionic bonds and are NOT mobile.',
    '固態中本身已存在 Pb²⁺ 和 Br⁻ 離子，但它們被強離子鍵固定在晶格位置上，不能自由流動（not mobile）。',
    [
      ['Solid PbBr₂ consists of neutral PbBr₂ molecules, and ions are only created upon melting.', '固態 PbBr₂ 由電中性的 PbBr₂ 分子組成，熔化時才產生離子。'],
      ['Delocalised electrons in solid PbBr₂ are trapped inside lead atoms until heated.', '固態 PbBr₂ 中的離域電子被困在鉛原子內，受熱才釋出。'],
      ['Covalent bonds between Pb and Br break upon melting to release free electrons.', '熔化時 Pb 與 Br 之間的共價鍵斷裂並釋出自由電子。']
    ],
    'Top HKDSE killer trap! Solid ionic compounds ALREADY consist of ions (never molecules, and never delocalised electrons!). Melting merely overcomes the ionic lattice attraction so existing ions become MOBILE!',
    'DSE 頭號奪命字眼陷阱！固態離子化合物本身已由離子組成（絕無分子，亦非靠電子導電！），固態不導電純粹因為離子被固定無法自由流動（no mobile ions）！',
    { diagramId: 'diag_molten_pbbr2' }
  ),
  ppQ(
    'w2_5_dse05', 2, ['2-5'], 2, true,
    'Adapted from HKDSE 2016 Paper 1A Q17 & 2024 Paper 1A Q3',
    '改編自 HKDSE 2016 Paper 1A Q17 及 2024 Paper 1A Q3',
    '2-5 • Comparing Diamond and Graphite Giant Covalent Structures', '2-5 • 金剛石與石墨的巨型共價結構及應用比較',
    'Refer to the crystal structures of diamond and graphite. Which statements comparing diamond and graphite are CORRECT?\n(1) Both have very high melting points because melting requires breaking many strong C–C covalent bonds.\n(2) Graphite conducts electricity along its layers because each carbon atom has one delocalised electron, whereas diamond has none.\n(3) Graphite is soft and used as a dry lubricant because covalent bonds within its hexagonal layers break easily when rubbed.',
    '參考金剛石與石墨的結構圖。下列哪些比較金剛石和石墨的陳述正確？\n(1) 兩者均具極高熔點，因熔化時均須斷裂大量極強的 C–C 共價鍵。\n(2) 石墨能沿層面導電，因每個碳原子有一粒離域電子，金剛石則沒有離域電子。\n(3) 石墨質軟可作乾潤滑劑，是因為摩擦時六角形層內的共價鍵極易斷裂。',
    '(1) and (2) only', '只有 (1) 和 (2)',
    [
      ['(1) and (3) only', '只有 (1) 和 (3)'],
      ['(2) and (3) only', '只有 (2) 和 (3)'],
      ['(1), (2) and (3)', '(1)、(2) 和 (3)']
    ],
    'Trap in (3): Graphite layers slide over each other easily because of WEAK VAN DER WAALS’ FORCES between adjacent layers—the C–C covalent bonds WITHIN each hexagonal layer remain strong and unbroken!',
    '小心陳述 (3) 陷阱：石墨質軟易滑動是因為「層與層之間只有微弱的范德華力」易於克服，而每一層內部的 C–C 共價鍵依然極強並無斷裂！',
    { diagramId: 'diag_w2_carbon_lattices' }
  ),
  ppQ(
    'w2_5_dse06', 2, ['2-5'], 3, true,
    'Adapted from HKDSE 2018 Paper 1A Q4 (modified to Hydrogen Bromide HBr)',
    '改編自 HKDSE 2018 Paper 1A Q4（物質改為溴化氫 HBr）',
    '2-5 • Simple Molecular Substance That Ionises in Water to Conduct', '2-5 • 純液態不導電但溶於水反應電離導電的簡單分子物質',
    'Substance R melts at −87 °C and boils at −67 °C. Pure liquid R at −75 °C does NOT conduct electricity, yet dissolving gas R in water produces a solution that conducts electricity strongly. Substance R could be:',
    '物質 R 的熔點為 −87 °C，沸點為 −67 °C。處於 −75 °C 的純液態 R 不導電，但把氣態 R 溶於水所得的水溶液卻能良好導電。物質 R 可能是：',
    'Hydrogen bromide, HBr (or Hydrogen chloride, HCl)',
    '溴化氫 HBr（或氯化氫 HCl）',
    [
      ['Potassium bromide, KBr', '溴化鉀 KBr'],
      ['Tetrachloromethane, CCl₄', '四氯甲烷 CCl₄'],
      ['Glucose, C₆H₁₂O₆', '葡萄糖 C₆H₁₂O₆']
    ],
    'Low m.p./b.p. (−87 °C / −67 °C) and non-conducting pure liquid prove R has a SIMPLE MOLECULAR structure (eliminating giant ionic KBr). Unlike CCl₄ (insoluble) or glucose (dissolves as neutral molecules without ionising), covalent HBr/HCl reacts with water to ionise into mobile H⁺(aq) and Br⁻/Cl⁻(aq) ions!',
    '低熔沸點及純液態不導電證實 R 屬簡單分子結構（排除離子晶體 KBr）；與溶於水仍不電離的葡萄糖不同，共價分子 HBr／HCl 遇水會電離生成自由流動的 H⁺(aq) 及鹵離子而導電！'
  ),
  ppQ(
    'w2_5_dse07', 2, ['2-5'], 2, true,
    'Adapted from HKDSE 2019 Paper 1A Q18',
    '改編自 HKDSE 2019 Paper 1A Q18',
    '2-5 • Giant Ionic Lattice & 6:6 Coordination of Sodium Chloride', '2-5 • 氯化鈉巨型離子晶格的 6:6 配位與易碎性質',
    'Refer to the giant ionic crystal lattice of sodium chloride (NaCl). Which statements are CORRECT?\n(1) Each Na⁺ ion is surrounded octahedrally by 6 equidistant nearest-neighbour Cl⁻ ions, and each Cl⁻ ion by 6 Na⁺ ions.\n(2) Solid NaCl shatters easily when struck sharply because shifting layers brings like-charged ions adjacent, causing strong repulsion.\n(3) The lattice consists of discrete diatomic NaCl molecules arranged in a cube.',
    '參考圖中氯化鈉（NaCl）的巨型離子晶格結構。下列哪些陳述正確？\n(1) 晶格內每粒 Na⁺ 離子被 6 粒最近鄰的 Cl⁻ 離子包圍，每粒 Cl⁻ 亦被 6 粒 Na⁺ 包圍。\n(2) 固態食鹽晶體受敲擊易碎，因為離子層移位會令同號電荷離子相對，產生強烈靜電排斥而裂開。\n(3) 該晶格由獨立的雙原子 NaCl 分子按立方體排列而成。',
    '(1) and (2) only', '只有 (1) 和 (2)',
    [
      ['(1) only', '只有 (1)'],
      ['(2) and (3) only', '只有 (2) 和 (3)'],
      ['(1), (2) and (3)', '(1)、(2) 和 (3)']
    ],
    'In the giant ionic lattice of NaCl, coordination is 6 : 6 and crystals are hard yet brittle; statement (3) is 100% wrong because giant ionic lattices NEVER contain molecules!',
    '氯化鈉晶格中每個離子均被 6 個異號離子包圍（6:6），且受敲擊移位時同號離子相斥而碎裂；(3) 必錯，離子晶格內絕無任何獨立分子！',
    { diagramId: 'diag_w2_nacl_lattice' }
  ),
  ppQ(
    'w2_5_dse08', 2, ['2-5'], 2, true,
    'Adapted from HKDSE 2021 Paper 1A Q15',
    '改編自 HKDSE 2021 Paper 1A Q15',
    '2-5 • Bonding & Coordination Inside Quartz (Silicon Dioxide, SiO₂)', '2-5 • 石英（二氧化硅 SiO₂）晶格內的原子連接比例',
    'Which of the following statements concerning quartz (silicon dioxide, SiO₂) is CORRECT?',
    '下列哪項有關石英（二氧化硅 SiO₂）的陳述正確？',
    'Each silicon atom is covalently bonded tetrahedrally to 4 oxygen atoms, and each oxygen atom is bonded to 2 silicon atoms.',
    '在巨型共價網絡中，每個硅原子以共價鍵與 4 個氧原子呈四面體連接，而每個氧原子則連接 2 個硅原子。',
    [
      ['Quartz consists of discrete linear O=Si=O molecules held by van der Waals’ forces.', '石英由獨立直線形的 O=Si=O 分子透過范德華力維繫而成。'],
      ['Quartz conducts electricity when heated to the molten state at 1800 °C.', '石英加熱至 1800 °C 熔融狀態時便能導電。'],
      ['Each silicon atom is covalently bonded to 2 oxygen atoms only.', '每個硅原子只與 2 個氧原子形成共價鍵。']
    ],
    'Watch the 4 : 2 coordination trap! Although the empirical formula is SiO₂ (1 : 2), each Group IV Si atom forms 4 single Si–O covalent bonds to 4 O atoms, and each Group VI O atom bridges 2 Si atoms (giving overall ratio 1 Si : 4 × ½ O = SiO₂)!',
    '切勿被化學式 SiO₂ 誤導以為硅只連 2 個氧！每個第 IV 族硅原子與「4 個氧原子」形成單共價鍵，每個氧原子則連接「2 個硅原子」，整體最簡原子比才是 1 : 2！',
    { diagramId: 'diag_w2_sio2_co2' }
  ),
  ppQ(
    'w2_5_dse09', 2, ['2-5'], 2, true,
    'Adapted from HKDSE 2025 Paper 1A Q4 (substances modified)',
    '改編自 HKDSE 2025 Paper 1A Q4（四種物質例子已改動）',
    '2-5 • Identifying Which Phase Change Breaks Covalent Bonds', '2-5 • 判斷哪種物質熔化或昇華時真正斷裂「共價鍵」',
    'During which of the following phase changes at 1 atm are COVALENT BONDS broken?',
    '在 1 atm 下進行下列哪個物態變化過程時，真正斷裂了「共價鍵」？',
    'Melting of silicon (or quartz, SiO₂)', '把晶態硅（或石英 SiO₂）加熱熔化',
    [
      ['Sublimation of dry ice, CO₂(s)', '乾冰 CO₂(s) 昇華成氣體'],
      ['Boiling of liquid bromine, Br₂(l)', '液態溴 Br₂(l) 沸騰成蒸氣'],
      ['Melting of solid magnesium chloride, MgCl₂(s)', '固態氯化鎂 MgCl₂(s) 加熱熔化']
    ],
    'Silicon and SiO₂ have GIANT COVALENT structures, so melting breaks strong covalent bonds! Subliming CO₂(s) and boiling Br₂(l) only overcome weak intermolecular van der Waals’ forces; melting MgCl₂(s) overcomes ionic bonds.',
    '只有「巨型共價結構」（如金剛石、石墨、硅、石英 SiO₂）熔化時才需要斷裂共價鍵！乾冰昇華與液態溴沸騰只克服分子間范德華力；氯化鎂熔化則克服離子鍵。'
  ),
  ppQ(
    'w2_5_dse10', 2, ['2-5'], 2, true,
    'Adapted from HKDSE 2020 Paper 1A Q4 & 2017 Paper 1A Q22',
    '改編自 HKDSE 2020 Paper 1A Q4 及 2017 Paper 1A Q22',
    '2-5 • Comparing Giant Ionic vs Simple Molecular Chlorides', '2-5 • 金屬氯化物（巨型離子）與非金屬氯化物（簡單分子）的比較',
    'Compare magnesium chloride (MgCl₂) with silicon tetrachloride (SiCl₄). Which comparison is CORRECT?',
    '比較氯化鎂（MgCl₂）與四氯化硅（SiCl₄），下列哪項比較正確？',
    'MgCl₂ is a high-melting solid that conducts electricity when molten, whereas SiCl₄ is a volatile liquid at r.t.p. that does NOT conduct electricity.',
    'MgCl₂ 是高熔點固體且熔融態能導電；SiCl₄ 在常溫常壓下則是易揮發且不導電的液體。',
    [
      ['Both MgCl₂ and SiCl₄ have giant structures and melt above 700 °C.', 'MgCl₂ 與 SiCl₄ 均具巨型結構，熔點皆高於 700 °C。'],
      ['SiCl₄ has a giant covalent structure like SiO₂.', 'SiCl₄ 具有與石英 SiO₂ 相同的巨型共價結構。'],
      ['Molten SiCl₄ conducts electricity via mobile Cl⁻ ions.', '液態 SiCl₄ 可透過自由流動的 Cl⁻ 離子導電。']
    ],
    'Watch out: While SiO₂ is giant covalent, silicon TETRACHLORIDE (SiCl₄) has a SIMPLE MOLECULAR structure (discrete tetrahedral SiCl₄ molecules with weak van der Waals’ forces, b.p. 57 °C, non-conductor)! MgCl₂ is giant ionic.',
    '小心陷阱：SiO₂ 雖為巨型共價結構，但「四氯化硅 SiCl₄」卻是「簡單分子結構」（常溫下為易揮發無色液體，沸點僅 57 °C，不含離子故不導電）；MgCl₂ 則為巨型離子結構！'
  ),
  ppQ(
    'w2_5_dse11', 2, ['2-5'], 1, true,
    'Adapted from HKDSE 2015 Paper 1B Q1 & 2024 Paper 1A Q3',
    '改編自 HKDSE 2015 Paper 1B Q1 及 2024 Paper 1A Q3',
    '2-5 • Matching Applications of Substances to Their Structures', '2-5 • 物質的日常及工業用途與其微觀結構配對',
    'Which row correctly explains the practical application of diamond, graphite, and aluminium based on bonding and structure?',
    '下列哪項正確根據化學鍵與結構解釋金剛石、石墨及鋁的實際用途？',
    'Diamond: glass-cutting tip (rigid 3D network of strong C–C covalent bonds) | Graphite: dry lubricant in hot locks (high m.p. & weak forces between layers) | Aluminium: overhead power cables (low density & mobile delocalised electrons)',
    '金剛石：切割玻璃刀頭（三維強共價鍵網絡極堅硬）｜ 石墨：高溫門鎖乾潤滑劑（熔點高且層間引力弱易滑動）｜ 鋁：架空電纜（密度較低且含離域電子導電）',
    [
      ['Diamond: inert electrode in electrolysis | Graphite: glass cutter | Aluminium: thermal insulator', '金剛石：電解池惰性電極 ｜ 石墨：切割玻璃 ｜ 鋁：隔熱絕緣體'],
      ['Diamond: dry lubricant | Graphite: electrical insulator | Aluminium: soluble electrolyte', '金剛石：乾潤滑劑 ｜ 石墨：電絕緣體 ｜ 鋁：水溶性電解質'],
      ['Diamond: glass cutter (strong ionic bonds) | Graphite: lubricant (low melting point)', '金剛石：含強離子鍵極硬 ｜ 石墨：熔點極低易熔化潤滑']
    ],
    'Diamond is an electrical insulator and the hardest natural substance (3D C–C covalent network); graphite has BOTH high m.p. and slippery layers (ideal high-temperature dry lubricant where oil would burn!) plus delocalised e⁻ for electrodes.',
    '金剛石不導電但三維共價網絡極堅硬（切玻璃／鑽頭）；石墨既耐高溫又能層間滑動（適合油會燒焦的高溫潤滑劑）且能導電作電極；鋁密度低且具離域電子適合架空電纜。'
  ),
  ppQ(
    'w2_5_ce01', 2, ['2-5'], 2, false,
    'Adapted from HKCEE 2006 Paper 2 Q14 & 2011 Paper 1 Q2',
    '改編自 HKCEE 2006 Paper 2 Q14 及 2011 Paper 1 Q2',
    '2-5 • Boiling Point Trend of Halogens & Noble Gases', '2-5 • 鹵素及貴氣體沿族向下沸點遞增的原因',
    'At room temperature and pressure, chlorine (Cl₂) is a gas, bromine (Br₂) is a volatile liquid, and iodine (I₂) is a solid. Why do the boiling points increase down Group VII?',
    '在常溫常壓下，氯（Cl₂）是氣體、溴（Br₂）是易揮發液體、碘（I₂）則是固體。為何鹵素的沸點沿第 VII 族向下遞增？',
    'Molecular size (and total number of electrons) increases from Cl₂ to I₂, so intermolecular van der Waals’ forces become progressively stronger, requiring more heat energy to overcome.',
    '由 Cl₂ 至 I₂ 的分子體積（及電子總數）依次增大，令分子之間的范德華力越來越強，沸騰時需吸收更多熱能克服。',
    [
      ['The covalent bond inside I–I is stronger than Cl–Cl and requires more energy to break during boiling.', 'I–I 共價鍵比 Cl–Cl 共價鍵更強，沸騰時更難斷裂。'],
      ['Iodine has a giant covalent structure whereas chlorine is simple molecular.', '碘具有巨型共價結構，而氯則是簡單分子結構。'],
      ['Ionic character increases down Group VII.', '沿第 VII 族向下，分子間的離子鍵逐漸增強。']
    ],
    'Never compare Cl–Cl vs I–I covalent bond strength for boiling points! Boiling only separates molecules from one another against intermolecular van der Waals’ forces, which strengthen as molecular size increases (Cl₂ < Br₂ < I₂).',
    '解釋簡單分子沸點高低時，切忌比較分子內共價鍵強弱！沸騰只克服「分子間范德華力」——分子越大（I₂ > Br₂ > Cl₂），范德華力越強，沸點越高！'
  ),
  ppQ(
    'w2_5_ce02', 2, ['2-5'], 1, false,
    'Adapted from HKCEE 2008 Paper 2 Q7',
    '改編自 HKCEE 2008 Paper 2 Q7',
    '2-5 • Substance Conducting as Liquid at 25 °C Without Decomposition', '2-5 • 在 25 °C 下呈液態且導電時不發生化學分解的物質',
    'Substance M is a silvery liquid at 25 °C and 1 atm. It conducts electricity well at 25 °C without undergoing any chemical change. What is M and what particles carry the current?',
    '物質 M 在 25 °C 及 1 atm 下呈銀白色液態，能良好導電且導電過程中不發生任何化學分解。M 是甚麼？負責導電的微粒又是甚麼？',
    'Mercury (Hg, giant metallic structure); conducted by mobile delocalised electrons.',
    '水銀／汞（Hg，金屬結構）；靠自由流動的離域電子導電。',
    [
      ['Aqueous sodium chloride solution; conducted by mobile Na⁺ and Cl⁻ ions.', '氯化鈉水溶液；靠自由流動的 Na⁺ 及 Cl⁻ 離子導電。'],
      ['Molten lead(II) bromide; conducted by mobile Pb²⁺ and Br⁻ ions.', '熔融溴化鉛(II)；靠自由流動的 Pb²⁺ 及 Br⁻ 離子導電。'],
      ['Liquid bromine; conducted by mobile Br⁻ ions.', '液態溴；靠自由流動的 Br⁻ 離子導電。']
    ],
    'Conducting electricity WITHOUT chemical decomposition requires delocalised electrons (a metal, or graphite). At 25 °C, mercury (Hg) is the only liquid metal! Electrolytes conduct via mobile ions and ALWAYS undergo chemical decomposition (electrolysis) at electrodes.',
    '導電而「不發生化學分解」證明靠離域電子導電（金屬或石墨）；在 25 °C 呈液態的金屬只有水銀（汞 Hg）！電解質溶液靠離子導電時必定在電極發生化學分解。'
  ),
  ppQ(
    'w2_5_ce03', 2, ['2-5'], 2, false,
    'Adapted from HKCEE 2010 Paper 2 Q29',
    '改編自 HKCEE 2010 Paper 2 Q29',
    '2-5 • Dry Ice Sublimation & Simple Molecular Carbon Dioxide', '2-5 • 乾冰（固態 CO₂）昇華的微觀過程',
    'Dry ice (solid carbon dioxide) sublimes directly into colourless CO₂(g) at −78.5 °C at 1 atm. Which statements are CORRECT?\n(1) Dry ice has a simple molecular crystal structure.\n(2) Only weak van der Waals’ forces between CO₂ molecules are overcome during sublimation.\n(3) Strong C=O double covalent bonds break when dry ice sublimes.',
    '乾冰（固態二氧化碳）在 1 atm 下於 −78.5 °C 直接昇華為無色 CO₂ 氣體。下列哪些陳述正確？\n(1) 乾冰具有簡單分子結構。\n(2) 昇華過程中只克服了 CO₂ 分子之間微弱的范德華力。\n(3) 乾冰昇華時斷裂了分子內的 C=O 雙共價鍵。',
    '(1) and (2) only', '只有 (1) 和 (2)',
    [
      ['(1) only', '只有 (1)'],
      ['(2) and (3) only', '只有 (2) 和 (3)'],
      ['(1), (2) and (3)', '(1)、(2) 和 (3)']
    ],
    'Subliming dry ice turns solid CO₂(s) into gaseous CO₂(g)—every CO₂ molecule stays completely intact with its two strong C=O double bonds unbroken!',
    '乾冰昇華只是 CO₂ 分子間距離拉遠（克服微弱范德華力），每個 CO₂ 分子內的兩條 C=O 雙共價鍵絲毫無損！'
  ),
  ppQ(
    'w2_5_ce04', 2, ['2-5'], 2, false,
    'Adapted from HKCEE 2004 Paper 2 Q17 (solubility & conductivity)',
    '改編自 HKCEE 2004 Paper 2 Q17',
    '2-5 • Predicting Structure from Heptane Solubility & Low Melting Point', '2-5 • 由溶於有機溶劑（庚烷）及低熔點推斷物質結構',
    'Solid W melts sharply at 80 °C (naphthalene / iodine type), is insoluble in water, dissolves readily in heptane, and does NOT conduct electricity in either solid or liquid state. W has a:',
    '固體 W 在 80 °C 熔化，不溶於水但極易溶於有機溶劑庚烷，且在固態及液態下均不導電。W 具有：',
    'Simple molecular structure', '簡單分子結構（simple molecular structure）',
    [
      ['Giant covalent structure', '巨型共價結構'],
      ['Giant ionic structure', '巨型離子結構'],
      ['Giant metallic structure', '巨型金屬結構']
    ],
    'Low melting point (80 °C), zero electrical conductivity in all states, and high solubility in non-aqueous organic solvent (heptane) are the classic hallmarks of a non-polar simple molecular solid!',
    '熔點偏低（80 °C）、固液態均不導電、不溶於水而易溶於有機溶劑庚烷，全屬非極性「簡單分子固體」的典型特徵！（巨型共價固體不溶於任何溶劑且熔點極高）。'
  ),
  ppQ(
    'w2_5_ce05', 2, ['2-5'], 2, false,
    'Adapted from HKCEE 2007 Paper 2 Q18 (comparing MgO vs NaCl melting point)',
    '改編自 HKCEE 2007 Paper 2 Q18',
    '2-5 • Comparing Ionic Bond Strength: MgO vs NaCl', '2-5 • 氧化鎂（MgO）熔點遠高於氯化鈉（NaCl）的原因',
    'Magnesium oxide (MgO, m.p. 2852 °C) is used to line high-temperature furnace walls, whereas sodium chloride (NaCl) melts at 801 °C. Both have giant ionic structures—why is the melting point of MgO much higher?',
    '氧化鎂（MgO，熔點 2852 °C）常用作高溫熔爐耐火內壁，而氯化鈉（NaCl）在 801 °C 便熔化。兩者同屬巨型離子結構，為何 MgO 的熔點遠高於 NaCl？',
    'Mg²⁺ and O²⁻ carry higher ionic charges (+2 and −2) than Na⁺ and Cl⁻ (+1 and −1), resulting in much stronger electrostatic attraction (ionic bonds) in MgO.',
    'Mg²⁺ 與 O²⁻ 所帶的離子電荷（+2 及 −2）高於 Na⁺ 與 Cl⁻（+1 及 −1），令 MgO 晶格內的離子鍵靜電引力強得多。',
    [
      ['MgO has a giant covalent network whereas NaCl is giant ionic.', 'MgO 具有巨型共價結構，而 NaCl 則是巨型離子結構。'],
      ['Van der Waals’ forces between MgO molecules are stronger than between NaCl molecules.', 'MgO 分子間的范德華力比 NaCl 分子間更強。'],
      ['MgO contains delocalised electrons that strengthen the lattice.', 'MgO 含有離域電子強化晶格。']
    ],
    'Both MgO and NaCl are giant ionic lattices! Doubly charged Mg²⁺ and O²⁻ ions attract each other with much stronger electrostatic ionic bonds than singly charged Na⁺ and Cl⁻ ions.',
    '兩者皆為巨型離子結構（絕無分子！）；帶雙倍電荷的 Mg²⁺ 與 O²⁻ 之間的靜電離子鍵遠強於單電荷的 Na⁺ 與 Cl⁻，因此極難熔化，適合做耐火磚。'
  ),
  ppQ(
    'w2_5_ce06', 2, ['2-5'], 2, false,
    'Adapted from HKCEE 2009 Paper 1 Q2 & Edexcel IAL Unit 1 (sugar vs salt solution)',
    '改編自 HKCEE 2009 Paper 1 Q2',
    '2-5 • Why Aqueous NaCl Conducts Electricity While Aqueous Glucose Does Not', '2-5 • 食鹽水導電而葡萄糖水溶液不導電的微觀解釋',
    'Both solid sodium chloride (NaCl) and solid glucose (C₆H₁₂O₆) dissolve readily in water to form colourless solutions, yet NaCl(aq) conducts electricity while C₆H₁₂O₆(aq) does NOT. Why?',
    '固態氯化鈉（NaCl）與固態葡萄糖（C₆H₁₂O₆）均易溶於水形成無色溶液，為何氯化鈉溶液能導電，而葡萄糖溶液卻完全不導電？',
    'Dissolving NaCl releases mobile Na⁺(aq) and Cl⁻(aq) ions, whereas glucose dissolves as neutral C₆H₁₂O₆ molecules without ionising (no mobile ions or delocalised electrons).',
    'NaCl 溶於水後離子脫離晶格成為自由流動的 Na⁺(aq) 及 Cl⁻(aq)；葡萄糖溶於水仍以電中性的獨立分子存在，不會電離出自由流動離子。',
    [
      ['NaCl(aq) contains delocalised electrons swimming through water, whereas glucose traps electrons.', '食鹽水中含有在水中游動的離域電子，而葡萄糖則困住電子。'],
      ['Glucose forms a giant covalent network in water.', '葡萄糖在水中形成巨型共價網絡。'],
      ['Water molecules ionise completely only when NaCl is added.', '只有在加入食鹽時水分子才會 100% 電離。']
    ],
    'Aqueous conductivity requires MOBILE IONS (electrons NEVER swim in aqueous solution!). Glucose is a covalent molecular solid that dissolves intact as uncharged molecules without ionising.',
    '水溶液導電全靠「自由流動離子」（電子絕不會在水中游動！）；葡萄糖屬簡單分子化合物，溶於水不會電離，只以電中性分子分散於水中故不導電。'
  ),
  ppQ(
    'w2_5_ce07', 2, ['2-5'], 2, false,
    'Adapted from HKCEE 2005 Paper 2 Q31 (state & conductivity across 4 structures)',
    '改編自 HKCEE 2005 Paper 2 Q31',
    '2-5 • Solid Conductor That Is Brittle & Non-Metallic (Graphite)', '2-5 • 在固態能導電但非金屬且不溶於水的黑色高熔點固體',
    'A black shiny solid X has a melting point above 3500 °C, is insoluble in water and organic solvents, shatters/flakes when hammered, and conducts electricity well in the solid state. Solid X is:',
    '某黑色有光澤固體 X 的熔點高於 3500 °C，不溶於水及任何有機溶劑，敲擊時易剝落碎裂，但在固態下卻能良好導電。固體 X 是：',
    'Graphite', '石墨（graphite）',
    [
      ['Solid iodine, I₂(s)', '固態碘 I₂(s)'],
      ['Iron metal, Fe(s)', '金屬鐵 Fe(s)'],
      ['Copper(II) oxide, CuO(s)', '氧化銅(II) CuO(s)']
    ],
    'Metals like iron are malleable (do NOT shatter/flake) and melt around 1538 °C; solid iodine sublimes easily and is a non-conductor; CuO is a non-conducting ionic oxide. Only GRAPHITE is a non-metallic giant covalent solid that conducts electricity in the solid state!',
    '金屬具展性不會一敲即碎剝落；固態碘易昇華、不導電且易溶於有機溶劑；CuO 固態不導電。只有「石墨」屬於能在固態導電的巨型共價非金屬！',
    { diagramId: 'diag_w2_carbon_lattices' }
  ),

  // ==================== STAGE 2-BOSS: MICROSCOPIC LATTICE KEEP (14 STATIC) ====================
  ppQ(
    'w2_b_dse01', 2, ['2-BOSS'], 3, true,
    'Adapted from HKDSE 2021 Paper 1A Q23 (Acidified KMnO₄ ion migration trap)',
    '改編自 HKDSE 2021 Paper 1A Q23（酸化 KMnO₄ 離子遷移無色陽離子陷阱）',
    '2-BOSS • Acidified KMnO₄(aq) Ion Migration: Invisible Cations Trap', '2-BOSS • 酸化 KMnO₄(aq) 離子遷移實驗：負極無色陽離子陷阱',
    'A drop of acidified potassium permanganate solution, KMnO₄(aq)/H⁺(aq), is placed at the centre of filter paper moistened with Na₂SO₄(aq) under a d.c. voltage. A purple spot migrates towards the positive (+) electrode while NO coloured spot appears towards the negative (−) electrode. Which statements are CORRECT?\n(1) Purple MnO₄⁻(aq) anions migrate towards the positive (+) electrode.\n(2) Both K⁺(aq) and H⁺(aq) ions migrate towards the negative (−) electrode, but both cations are colourless.\n(3) Reversing the d.c. power terminals causes the purple spot to reverse direction and migrate to the other electrode.',
    '在沾有 Na₂SO₄(aq) 的濾紙中央滴上一滴「酸化高錳酸鉀溶液 KMnO₄(aq)/H⁺(aq)」並接通直流電。結果紫色斑點移向正極 (+)，負極 (−) 方向則沒有出現有色斑點。下列哪些陳述正確？\n(1) 紫色的 MnO₄⁻(aq) 陰離子移向正極 (+)。\n(2) K⁺(aq) 和酸中的 H⁺(aq) 陽離子同樣有移向負極 (−)，只是兩種離子均為無色。\n(3) 若把直流電源正負極對調，紫色斑點會改向相反方向移動。',
    '(1), (2) and (3)', '(1)、(2) 和 (3) 全部正確',
    [
      ['(1) and (3) only', '只有 (1) 和 (3)'],
      ['(1) and (2) only', '只有 (1) 和 (2)'],
      ['(2) and (3) only', '只有 (2) 和 (3)']
    ],
    'In acidified KMnO₄(aq) on Na₂SO₄(aq), ALL mobile cations (K⁺, H⁺, and Na⁺) migrate towards the negative (−) electrode, and ALL mobile anions (purple MnO₄⁻ and colourless SO₄²⁻) migrate towards the positive (+) electrode!',
    '在酸化 KMnO₄(aq) 實驗中，K⁺(aq)、H⁺(aq) 及濾紙上的 Na⁺(aq) 陽離子全部均有移向負極 (−)，只是三者皆無色肉眼看不見；對調正負極即令紫色 MnO₄⁻ 反向移動！',
    { diagramId: 'diag_ion_migration' }
  ),
  ppQ(
    'w2_b_dse02', 2, ['2-BOSS'], 3, true,
    'Adapted from HKDSE 2018 Paper 1A Q23 (4-structure deduction table)',
    '改編自 HKDSE 2018 Paper 1A Q23（四大結構與水溶液電離綜合推斷）',
    '2-BOSS • Complete Classification of Four Unknowns P, Q, R, and S', '2-BOSS • 四種未知物質 P、Q、R、S 的結構全面鑑定',
    'Refer to the physical property table of substances P, Q, R, and S. Which row correctly identifies ALL FOUR substances?',
    '參考圖表中四種物質 P、Q、R 和 S 的熔沸點及三態導電性數據。下列哪一項正確鑑定全部四種物質？',
    'P: Sodium chloride (NaCl) | Q: Silicon dioxide (SiO₂) | R: Hydrogen chloride (HCl) | S: Aluminium (Al)',
    'P：氯化鈉 (NaCl) ｜ Q：二氧化硅 (SiO₂) ｜ R：氯化氫 (HCl) ｜ S：鋁 (Al)',
    [
      ['P: Aluminium (Al) | Q: Graphite | R: Ethanol | S: Sodium chloride (NaCl)', 'P：鋁 (Al) ｜ Q：石墨 ｜ R：乙醇 ｜ S：氯化鈉 (NaCl)'],
      ['P: Sodium chloride (NaCl) | Q: Graphite | R: Tetrachloromethane (CCl₄) | S: Mercury (Hg)', 'P：氯化鈉 (NaCl) ｜ Q：石墨 ｜ R：四氯甲烷 (CCl₄) ｜ S：水銀 (Hg)'],
      ['P: Magnesium oxide (MgO) | Q: Iodine (I₂) | R: Hydrogen chloride (HCl) | S: Diamond', 'P：氧化鎂 (MgO) ｜ Q：碘 (I₂) ｜ R：氯化氫 (HCl) ｜ S：金剛石']
    ],
    'Check every column: P conducts only when molten/aqueous (giant ionic NaCl); Q has high m.p. 1710 °C & never conducts (giant covalent SiO₂ — NOT graphite which conducts when solid!); R is a gas at 25 °C whose pure liquid fails to conduct yet ionises in water to conduct (HCl — NOT ethanol/CCl₄!); S conducts as both solid & liquid (Al, m.p. 660 °C)!',
    '逐一擊破：P 熔融及水溶液才導電＝NaCl；Q 高熔點且完全不導電＝石英 SiO₂（石墨固態識導電！）；R 常溫為氣體、純液態不導電但溶於水電離導電＝HCl（乙醇溶於水不導電！）；S 固液態皆導電＝金屬鋁！',
    { diagramId: 'diag_w2_cond_table' }
  ),
  ppQ(
    'w2_b_dse03', 2, ['2-BOSS'], 3, true,
    'Adapted from HKDSE 2024 Paper 1A Q21',
    '改編自 HKDSE 2024 Paper 1A Q21',
    '2-BOSS • Mechanism of Electrical Conduction: Graphite vs Molten NaCl', '2-BOSS • 石墨與熔融氯化鈉導電機制的本質差異',
    'Both solid graphite and molten sodium chloride conduct electricity well. Which comparison between their conduction processes is CORRECT?',
    '固態石墨與熔融氯化鈉均能良好導電。下列哪項比較兩者導電機制的陳述正確？',
    'Graphite conducts via mobile delocalised electrons (a physical process with no decomposition), whereas molten NaCl conducts via mobile Na⁺ and Cl⁻ ions (causing chemical decomposition at the electrodes).',
    '石墨靠自由流動的離域電子導電（屬物理過程，不發生化學分解）；熔融 NaCl 則靠自由流動的 Na⁺ 及 Cl⁻ 離子導電（在電極發生化學分解）。',
    [
      ['Both conduct electricity via mobile delocalised electrons.', '兩者均靠自由流動的離域電子導電。'],
      ['Both conduct electricity via mobile cations and anions.', '兩者均靠自由流動的陽離子和陰離子導電。'],
      ['Graphite conducts via mobile carbon ions, whereas molten NaCl conducts via free electrons.', '石墨靠碳離子導電，而熔融 NaCl 靠自由電子導電。']
    ],
    'Fundamental distinction: Metals and graphite conduct via DELOCALISED ELECTRONS (no chemical change); molten or aqueous electrolytes conduct via MOBILE IONS (electrolysis / chemical change occurs)!',
    '微觀導電兩大陣營：金屬與石墨靠「離域電子」（純物理過程，物質不變質）；熔融或水溶液離子化合物靠「自由流動離子」（必伴隨電極上的電解化學變化）！'
  ),
  ppQ(
    'w2_b_dse04', 2, ['2-BOSS'], 3, true,
    'Adapted from HKDSE 2023 Paper 1A Q18 (elements X, Y, Z cross-bonding)',
    '改編自 HKDSE 2023 Paper 1A Q18',
    '2-BOSS • Cross-Element Puzzle: X (2,8,1), Y (2,8,6), and Z (2,8,7)', '2-BOSS • 同週期三元素 X (2,8,1)、Y (2,8,6) 與 Z (2,8,7) 跨結構推理',
    'Three Period 3 elements have electronic arrangements: X (2, 8, 1), Y (2, 8, 6), and Z (2, 8, 7). Compound P is formed from X and Y, while Compound Q is formed from Y and Z. Which statements are CORRECT?\n(1) Compound P has chemical formula X₂Y and a much higher melting point than Q.\n(2) Compound Q has molecular formula YZ₂ and consists of discrete covalent molecules.\n(3) Molten P and liquid Q both conduct electricity well.',
    '三種第三週期元素的電子排佈分別為：X (2, 8, 1)、Y (2, 8, 6) 及 Z (2, 8, 7)。X 與 Y 化合生成 P，而 Y 與 Z 化合生成 Q。下列哪些陳述正確？\n(1) 化合物 P 的化學式為 X₂Y，且熔點遠高於 Q。\n(2) 化合物 Q 的分子式為 YZ₂，由獨立的共價分子組成。\n(3) 熔融態的 P 與液態的 Q 均能良好導電。',
    '(1) and (2) only', '只有 (1) 和 (2)',
    [
      ['(1) only', '只有 (1)'],
      ['(2) and (3) only', '只有 (2) 和 (3)'],
      ['(1), (2) and (3)', '(1)、(2) 和 (3)']
    ],
    'X = Na (metal), Y = S (non-metal), Z = Cl (non-metal). P = Na₂S (X₂Y, giant ionic lattice ➔ high m.p., conducts when molten). Q = SCl₂ (YZ₂, simple molecular ➔ low m.p., NO mobile ions or delocalised electrons so liquid Q does NOT conduct — (3) is false!).',
    'X 為金屬鈉、Y 為硫、Z 為氯：P 是巨型離子化合物硫化鈉 Na₂S（X₂Y，熔點高且熔融導電）；Q 是簡單分子化合物二氯化硫 SCl₂（YZ₂，熔點低且液態「不導電」，故 (3) 錯）！'
  ),
  ppQ(
    'w2_b_dse05', 2, ['2-BOSS'], 2, true,
    'Adapted from HKDSE 2019 Paper 1A Q24',
    '改編自 HKDSE 2019 Paper 1A Q24',
    '2-BOSS • Group 0 Boiling Point Trend & Monoatomic Forces', '2-BOSS • 第 0 族貴氣體沸點遞變規律與微粒間引力',
    'Going down Group 0 from helium (He) to xenon (Xe), the boiling point increases steadily (−269 °C to −108 °C) because:',
    '沿第 0 族由氦（He）向下至氙（Xe），元素的沸點持續上升（由 −269 °C 升至 −108 °C），原因是：',
    'Atomic (monoatomic molecular) size and number of electrons increase down the group, strengthening the van der Waals’ forces between atoms.',
    '沿族向下單原子分子的體積及電子總數增加，令原子之間的范德華力增強。',
    [
      ['Covalent bonds inside the noble gas molecules become stronger down the group.', '貴氣體分子內的共價鍵沿族向下變得更強。'],
      ['The number of outermost shell electrons increases from 2 to 18 down the group.', '最外層電子數目沿族向下由 2 遞增至 18。'],
      ['Xenon forms a giant covalent lattice whereas helium is simple molecular.', '氙形成巨型共價晶格，而氦則是簡單分子結構。']
    ],
    'Noble gases exist as MONOATOMIC molecules (zero covalent bonds exist inside He..Xe, and Ne..Xe all have 8 outermost electrons, not 18!). Boiling liquid noble gases only overcomes weak van der Waals’ forces between atoms, which increase with atomic size/electrons.',
    '貴氣體全為單原子分子（內部完全沒有共價鍵，且 Ne 至 Xe 最外層均為 8 粒電子而非 18 粒！）；沸點上升純粹因為原子體積及電子總數增大，令原子間的范德華力增強。'
  ),
  ppQ(
    'w2_b_dse06', 2, ['2-BOSS'], 3, true,
    'Adapted from HKDSE 2015 Paper 1A Q19',
    '改編自 HKDSE 2015 Paper 1A Q19',
    '2-BOSS • Bonds Broken vs Unbroken When Dissolving NH₄Cl(s) in Water', '2-BOSS • 把固態 NH₄Cl(s) 溶於水時「斷裂」與「保留」的化學鍵',
    'Solid ammonium chloride, NH₄Cl(s), dissolves readily in cold water to form NH₄⁺(aq) and Cl⁻(aq) ions. Which interaction IS overcome during this dissolution process, and which bonds remain INTACT?',
    '固態氯化銨 NH₄Cl(s) 易溶於冷水形成自由流動的 NH₄⁺(aq) 及 Cl⁻(aq) 離子。在此溶解過程中，哪種化學鍵被克服斷裂？哪些化學鍵則完好保留？',
    'Ionic bonds between NH₄⁺ and Cl⁻ are overcome; all ordinary covalent and dative covalent N–H bonds inside NH₄⁺ remain intact.',
    'NH₄⁺ 與 Cl⁻ 之間的「離子鍵」被克服；而 NH₄⁺ 內部的普通共價鍵及配位共價鍵全部完好無缺。',
    [
      ['Only the dative covalent N→H bond breaks to release H⁺(aq) and NH₃(g).', '只有配位共價鍵 N→H 斷裂並釋出 H⁺(aq) 及氨氣。'],
      ['All ionic, covalent, and dative covalent bonds break into separate N, H, and Cl atoms.', '離子鍵、普通共價鍵及配位共價鍵全部斷裂成獨立原子。'],
      ['Only weak van der Waals’ forces between NH₄Cl molecules are overcome.', '只克服了 NH₄Cl 分子之間的微弱范德華力。']
    ],
    'Dissolving NH₄Cl(s) in water separates the lattice into hydrated NH₄⁺(aq) and Cl⁻(aq) ions—so ONLY the ionic bond between cation and anion is overcome, while every N–H covalent/dative bond inside polyatomic NH₄⁺ stays intact!',
    'NH₄Cl(s) 溶於水時解離成水合 NH₄⁺(aq) 與 Cl⁻(aq) 離子，因此只有陰陽離子之間的「離子鍵」被克服，多原子離子 NH₄⁺ 內部的四條 N–H 鍵完好保留（且絕無 NH₄Cl 分子）！',
    { diagramId: 'diag_nh4_dative' }
  ),
  ppQ(
    'w2_b_dse07', 2, ['2-BOSS'], 3, true,
    'Adapted from HKDSE 2025 Paper 1A Q18 & 2014 Paper 1B Q1',
    '改編自 HKDSE 2025 Paper 1A Q18 及 2014 Paper 1B Q1',
    '2-BOSS • Comparing Isotopic Molecules ³⁵Cl₂ vs ³⁷Cl₂', '2-BOSS • 比較純同位素雙原子分子 ³⁵Cl₂ 與 ³⁷Cl₂ 的異同',
    'Compare a pure gas sample of ³⁵Cl₂(g) with a pure gas sample of ³⁷Cl₂(g) at the same temperature and pressure. Which statement is CORRECT?',
    '在相同溫度與壓強下，比較一瓶純 ³⁵Cl₂(g) 氣體與一瓶純 ³⁷Cl₂(g) 氣體。下列哪項陳述正確？',
    'They undergo the exact same chemical reactions with sodium metal, while ³⁷Cl₂(g) has a slightly higher gas density than ³⁵Cl₂(g).',
    '兩者與金屬鈉具有完全相同的化學反應，惟 ³⁷Cl₂(g) 的氣體密度略高於 ³⁵Cl₂(g)。',
    [
      ['³⁷Cl₂(g) has more shared electrons in its covalent bond than ³⁵Cl₂(g).', '³⁷Cl₂(g) 共價鍵內的共用電子數目比 ³⁵Cl₂(g) 多。'],
      ['³⁷Cl₂(g) is more chemically reactive towards sodium than ³⁵Cl₂(g).', '³⁷Cl₂(g) 對金屬鈉的化學活性高於 ³⁵Cl₂(g)。'],
      ['Both gas samples have the exact same density in g dm⁻³.', '兩瓶氣體的密度（g dm⁻³）完全相同。']
    ],
    'Both ³⁵Cl and ³⁷Cl have electronic arrangement 2,8,7 (forming 1 single covalent bond with identical chemical reactivity). However, molecular mass of ³⁷Cl₂ (74) > ³⁵Cl₂ (70), giving ³⁷Cl₂ a slightly higher physical density (and slower diffusion rate)!',
    '同位素電子排佈皆為 2,8,7，故共價鍵數目及化學性質完全相同；但物理性質略有差異——³⁷Cl₂ 分子質量（74）大於 ³⁵Cl₂（70），故同溫同壓下密度較高！'
  ),
  ppQ(
    'w2_b_dse08', 2, ['2-BOSS'], 2, true,
    'Adapted from HKDSE 2016 Paper 1B Q2 & 2021 Paper 1A Q15',
    '改編自 HKDSE 2016 Paper 1B Q2 及 2021 Paper 1A Q15',
    '2-BOSS • Giant Covalent Quartz (SiO₂) vs Giant Ionic MgO', '2-BOSS • 實驗室分辨巨型共價石英（SiO₂）與巨型離子氧化鎂（MgO）',
    'Both quartz (SiO₂) and magnesium oxide (MgO) are white high-melting solids (> 1700 °C) that are practically insoluble in cold water. Which physical test distinguishes them based on bonding type?',
    '石英（SiO₂）與氧化鎂（MgO）同為熔點極高（> 1700 °C）且不溶於冷水的白色固體。單從結構與化學鍵角度，哪項「物理測試」能分辨兩者？',
    'Test electrical conductivity in the MOLTEN state: molten MgO conducts electricity (mobile Mg²⁺ and O²⁻ ions), whereas molten SiO₂ does NOT conduct.',
    '測試「熔融狀態」下的導電性：熔融 MgO 含有自由流動的 Mg²⁺ 和 O²⁻ 離子能導電；熔融 SiO₂ 不含離子或離域電子故不導電。',
    [
      ['Test electrical conductivity in the SOLID state: solid MgO conducts whereas solid SiO₂ does not.', '測試「固態」下的導電性：固態 MgO 能導電而固態 SiO₂ 不能。'],
      ['Dissolve both solids in heptane: SiO₂ dissolves readily in heptane.', '把兩者加進有機溶劑庚烷中：巨型共價 SiO₂ 會溶解於庚烷。'],
      ['Gently warm to 60 °C: SiO₂ sublimes into vapour.', '微熱至 60 °C：SiO₂ 會昇華成蒸氣。']
    ],
    'Neither conducts when solid, and giant covalent SiO₂ is insoluble in ALL solvents (including heptane)! Melting frees mobile Mg²⁺ and O²⁻ ions in giant ionic MgO, whereas molten SiO₂ remains uncharged atoms/network with zero conductivity!',
    '兩者在固態下均不導電，且巨型共價 SiO₂ 不溶於庚烷等任何溶劑；一旦加熱至熔融態，巨型離子結構的 MgO 會釋出自由流動離子而導電，巨型共價 SiO₂ 則在熔融態依然不導電！'
  ),
  ppQ(
    'w2_b_dse09', 2, ['2-BOSS'], 3, true,
    'Adapted from HKDSE 2020 Paper 1A Q18 (isoelectronic triad)',
    '改編自 HKDSE 2020 Paper 1A Q18',
    '2-BOSS • Comparing Isoelectronic Species: S²⁻, Ar, and Ca²⁺', '2-BOSS • 等電子微粒 S²⁻、Ar 與 Ca²⁺ 的全面比較',
    'Consider the three 18-electron species: sulphide ion (³²S²⁻, Z = 16), argon atom (⁴⁰Ar, Z = 18), and calcium ion (⁴⁰Ca²⁺, Z = 20). Which statements are CORRECT?\n(1) All three species have the exact same electronic arrangement (2, 8, 8).\n(2) ⁴⁰Ar and ⁴⁰Ca²⁺ have the exact same number of neutrons.\n(3) All three species have the exact same nuclear charge (number of protons).',
    '考慮三種均含 18 粒電子的微粒：硫離子（³²S²⁻，Z = 16）、氬原子（⁴⁰Ar，Z = 18）及鈣離子（⁴⁰Ca²⁺，Z = 20）。下列哪些陳述正確？\n(1) 三種微粒具有完全相同的電子排佈（2, 8, 8）。\n(2) ⁴⁰Ar 與 ⁴⁰Ca²⁺ 具有相同數目的中子。\n(3) 三種微粒具有相同的核電荷（質子數）。',
    '(1) only', '只有 (1)',
    [
      ['(1) and (2) only', '只有 (1) 和 (2)'],
      ['(2) and (3) only', '只有 (2) 和 (3)'],
      ['(1), (2) and (3)', '(1)、(2) 和 (3)']
    ],
    'Watch statement (2)! Same mass number (40) does NOT mean same neutrons: ⁴⁰Ar has 40 − 18 = 22 neutrons, whereas ⁴⁰Ca²⁺ has 40 − 20 = 20 neutrons! And nuclear charges (16, 18, 20 protons) are all different. Only (1) (electronic arrangement 2,8,8) is true!',
    '小心陳述 (2) 陷阱！質量數同為 40 不代表中子數相同：⁴⁰Ar 有 40 − 18 = 22 粒中子，而 ⁴⁰Ca²⁺ 只有 40 − 20 = 20 粒中子！三者核電荷（16、18、20）亦不同，故只有 (1) 正確！'
  ),
  ppQ(
    'w2_b_dse10', 2, ['2-BOSS'], 2, true,
    'Adapted from HKDSE 2017 Paper 1A Q22',
    '改編自 HKDSE 2017 Paper 1A Q22',
    '2-BOSS • Electrical Conductivity of Pure Liquids vs Aqueous Solutions', '2-BOSS • 比較純物質液態與加入水後的導電表現',
    'Which of the following pairs of substances BOTH conduct electricity when mixed with water, even though NEITHER conducts electricity in its pure state at 25 °C?',
    '下列哪對物質在 25 °C 純淨狀態（固態或氣態）下均「不導電」，但分別溶於水後所得的兩杯水溶液「均能導電」？',
    'Solid potassium bromide KBr(s) and gaseous hydrogen chloride HCl(g)',
    '固態溴化鉀 KBr(s) 與 氣態氯化氫 HCl(g)',
    [
      ['Solid quartz SiO₂(s) and gaseous ammonia NH₃(g)', '固態石英 SiO₂(s) 與 氣態氨 NH₃(g)'],
      ['Solid sodium chloride NaCl(s) and liquid tetrachloromethane CCl₄(l)', '固態氯化鈉 NaCl(s) 與 液態四氯甲烷 CCl₄(l)'],
      ['Graphite C(s) and solid copper(II) sulphate CuSO₄(s)', '固態石墨 C(s) 與 固態硫酸銅(II) CuSO₄(s)']
    ],
    'Solid KBr(s) has locked ions (non-conductor at 25 °C) that become mobile K⁺(aq) & Br⁻(aq) in water; gaseous HCl(g) consists of neutral covalent molecules (non-conductor) that ionise in water into mobile H⁺(aq) & Cl⁻(aq)! (Graphite already conducts at 25 °C; SiO₂ and CCl₄ are insoluble!)',
    '固態 KBr(s) 離子被鎖定不導電，溶於水即釋出自由流動離子；氣態 HCl(g) 僅含中性分子不導電，溶於水即電離出 H⁺(aq) 及 Cl⁻(aq)！（石墨本身在 25 °C 固態已識導電，故不符合題意！）'
  ),
  ppQ(
    'w2_b_ce01', 2, ['2-BOSS'], 3, false,
    'Adapted from HKCEE 2009 Paper 2 Q44 (U-tube copper(II) dichromate migration)',
    '改編自 HKCEE 2009 Paper 2 Q44（U 形管重鉻酸銅離子遷移實驗）',
    '2-BOSS • U-Tube Ion Migration of Green Copper(II) Dichromate', '2-BOSS • U 形管內重鉻酸銅(II) 溶液在稀硫酸下的雙極顏色遷移',
    'The bottom of a U-tube is filled with dense green copper(II) dichromate solution, CuCr₂O₇(aq) (made by mixing blue Cu²⁺ and orange Cr₂O₇²⁻), carefully topped on both arms with colourless dilute H₂SO₄(aq). Carbon electrodes are dipped into the upper acid layers (Left = negative −; Right = positive +). After passing d.c. for 15 minutes, what colours appear in the upper acid layers?',
    'U 形管底部盛有綠色的重鉻酸銅(II) 溶液 CuCr₂O₇(aq)，兩側上方小心鋪上無色稀硫酸並插入碳電極（左臂接負極 −；右臂接正極 +）。通直流電 15 分鐘後，左右兩臂上層稀硫酸分別出現甚麼顏色？',
    'Left arm (−): Blue colour rises | Right arm (+): Orange colour rises',
    '左臂（負極 −）：出現藍色 ｜ 右臂（正極 +）：出現橙色',
    [
      ['Left arm (−): Orange colour rises | Right arm (+): Blue colour rises', '左臂（負極 −）：出現橙色 ｜ 右臂（正極 +）：出現藍色'],
      ['Left arm (−): Blue colour rises | Right arm (+): Yellow colour rises', '左臂（負極 −）：出現藍色 ｜ 右臂（正極 +）：出現黃色'],
      ['Left arm (−): Green colour rises | Right arm (+): Colourless', '左臂（負極 −）：出現綠色 ｜ 右臂（正極 +）：維持無色']
    ],
    'Positive BLUE Cu²⁺(aq) cations migrate up into the left (−) arm; negative ORANGE dichromate Cr₂O₇²⁻(aq) anions migrate up into the right (+) arm (and in acidic H₂SO₄ medium, dichromate stays ORANGE Cr₂O₇²⁻ rather than yellow CrO₄²⁻)!',
    '帶正電的「藍色 Cu²⁺」陽離子向上移入左臂負極 (−)；帶負電的「橙色重鉻酸根 Cr₂O₇²⁻」陰離子向上移入右臂正極 (+)（且在稀硫酸酸性環境下維持橙色 Cr₂O₇²⁻ 而非黃色 CrO₄²⁻）！'
  ),
  ppQ(
    'w2_b_ce02', 2, ['2-BOSS'], 2, false,
    'Adapted from HKCEE 2010 Paper 2 Q48',
    '改編自 HKCEE 2010 Paper 2 Q48',
    '2-BOSS • Diamond vs Graphite Density, Hardness & Bonding Count', '2-BOSS • 金剛石與石墨中每個碳原子的共價鍵數目與性質對比',
    'Why is diamond much harder and denser than graphite, whereas graphite conducts electricity and diamond does not?',
    '為何金剛石比石墨堅硬得多且密度較高，但石墨能導電而金剛石卻完全不導電？',
    'In diamond each C uses all 4 outer electrons to form a rigid 3D tetrahedral covalent network (0 delocalised e⁻); in graphite each C bonds to only 3 C atoms in widely spaced layers, leaving 1 delocalised electron per C atom.',
    '金剛石每個碳用盡 4 粒最外層電子形成緊密三維四面體共價網絡（無離域電子）；石墨每個碳只連 3 個碳構成間距較大的平面層（層間僅范德華力），每碳餘下 1 粒離域電子導電。',
    [
      ['Diamond has giant ionic bonds whereas graphite has simple molecular bonds.', '金剛石含巨型離子鍵，而石墨只含簡單分子鍵。'],
      ['Graphite melts at a low temperature (100 °C) because of weak van der Waals’ forces.', '石墨因含微弱范德華力，故熔點極低（約 100 °C）。'],
      ['Diamond conducts electricity when molten via mobile C⁴⁺ ions.', '金剛石在熔融態下能靠 C⁴⁺ 離子導電。']
    ],
    'Note: Despite weak van der Waals’ forces spacing out its layers (giving lower density & softness), graphite STILL has an ultra-high melting point (> 3500 °C) because melting requires breaking the strong C–C covalent bonds within the layers!',
    '切記：儘管石墨層與層之間相隔較遠且只靠范德華力維繫（令密度較低及質軟），但石墨熔化仍須斷裂層內強共價鍵，故熔點同樣極高（> 3500 °C）！',
    { diagramId: 'diag_w2_carbon_lattices' }
  ),
  ppQ(
    'w2_b_ce03', 2, ['2-BOSS'], 3, false,
    'Adapted from HKCEE 2005 Paper 2 Q45 (Radium / Strontium + Astatine)',
    '改編自 HKCEE 2005 Paper 2 Q45（陌生第 II 族與第 VII 族化合預測）',
    '2-BOSS • Cross-Group Prediction: Strontium (Sr) + Astatine (At)', '2-BOSS • 陌生元素跨族預測：鍶（Sr，第 II 族）與 砹（At，第 VII 族）',
    'Strontium (Sr) lies below calcium in Group II, and astatine (At) lies below iodine in Group VII. Which set of predictions concerning Sr, At, and their compound is COMPLETELY CORRECT?',
    '鍶（Sr）在第 II 族位於鈣下方，砹（At）在第 VII 族位於碘下方。下列哪組關於 Sr、At 及其化合物的預測「完全正確」？',
    'Sr is more reactive than Ca; At₂ is less reactive than I₂; they form a giant ionic solid SrAt₂ that conducts electricity when molten.',
    'Sr 比 Ca 更活潑；At₂ 比 I₂ 更不活潑；兩者化合生成巨型離子固體 SrAt₂，且在熔融態下能導電。',
    [
      ['Sr is less reactive than Ca; At₂ is more reactive than I₂; they form simple molecular SrAt₂.', 'Sr 活性低於 Ca；At₂ 活性高於 I₂；兩者生成簡單分子 SrAt₂。'],
      ['Sr is more reactive than Ca; At₂ is less reactive than I₂; they form ionic Sr₂At.', 'Sr 比 Ca 更活潑；At₂ 比 I₂ 不活潑；兩者生成離子化合物 Sr₂At。'],
      ['Both Sr and At₂ are gases at room temperature and form covalent AtSr.', 'Sr 與 At₂ 在室溫下皆為氣體，並生成共價分子 AtSr。']
    ],
    'Group II metal reactivity increases down the group (Sr > Ca, forms Sr²⁺); Group VII non-metal reactivity decreases down the group (At₂ < I₂, forms At⁻). Metal Sr²⁺ + 2 non-metal At⁻ forms giant ionic solid SrAt₂!',
    '第 II 族向下活性遞增（Sr > Ca，形成 Sr²⁺），第 VII 族向下活性遞減（At₂ < I₂，形成 At⁻）；活潑金屬與鹵素結合必生成化學式為 SrAt₂ 的巨型離子固體！'
  ),
  ppQ(
    'w2_b_ce04', 2, ['2-BOSS'], 3, false,
    'Adapted from HKEAA Paper 1B Candidates’ Performance Reports (2015–2025)',
    '改編自考評局 HKDSE 2015–2025 考生表現報告四大零分字眼審判',
    '2-BOSS • Topic II Ultimate HKEAA Wording Gauntlet', '2-BOSS • 微觀世界 I 終極評卷字眼大審判（避開四大零分陷阱！）',
    'In HKDSE Chemistry Paper 1B marking schemes, ONLY ONE of the following explanations scores full marks without any conceptual error. Which one is it?',
    '在 HKDSE 化學卷一乙部評卷準則中，下列四句解釋只有一句「毫無概念字眼錯誤」可奪滿分，是哪一句？',
    'Aqueous magnesium chloride conducts electricity because it contains mobile Mg²⁺(aq) and Cl⁻(aq) ions.',
    '氯化鎂水溶液能導電，因為溶液中含有自由流動的 Mg²⁺(aq) 和 Cl⁻(aq) 離子。',
    [
      ['Solid sodium chloride has a high melting point because strong ionic bonds between NaCl molecules must be broken.', '固態氯化鈉熔點極高，因為需要斷裂 NaCl 分子之間的強離子鍵。'],
      ['Iodine has a low boiling point because covalent bonds inside I₂ molecules are weak and easy to break.', '碘的沸點偏低，因為 I₂ 分子內的共價鍵十分微弱易斷。'],
      ['Molten lead(II) bromide conducts electricity because delocalised electrons can move freely after melting.', '熔融溴化鉛(II) 能導電，因為熔化後離域電子可自由流動。']
    ],
    'Spot all three fatal 0-mark phrases in the wrong options: (1) "NaCl molecules" (giant ionic lattices have NO molecules!); (2) "covalent bonds in I₂ break on boiling" (only weak van der Waals’ forces are overcome!); (3) "delocalised electrons in molten PbBr₂" (electrolytes conduct via MOBILE IONS, never electrons!).',
    '一眼看穿另外三句的致命零分位：(1) 誤寫「NaCl 分子」（離子晶格絕無分子！）；(2) 誤寫碘沸騰「斷共價鍵」（只克服范德華力！）；(3) 誤寫熔融溴化鉛靠「離域電子」（離子化合物必靠自由流動離子導電）！'
  )
];

// ============================================================================
// BATCH 2B PARAMETRIC FAMILIES (STAGES 2-4, 2-5 & 2-BOSS)
// ============================================================================
export const buildWorld2BParametric = (stCode, isBoss) => {
  const gen = [];

  if (stCode === '2-4' || isBoss) {
    // ---- FAMILY 2B-1: HKDSE 2017 P1A Q2 / 2024 P1A Q1 Shared Electrons & Lone Pairs ----
    [
      ['CS₂ (carbon disulphide)', 'CS₂（二硫化碳）', 4, 4],
      ['HCN (hydrogen cyanide)', 'HCN（氰化氫）', 4, 1],
      ['COCl₂ (phosgene, C bonded to O and two Cl)', 'COCl₂（碳分別與 1 個氧及 2 個氯成鍵）', 4, 8],
      ['C₂H₄ (ethene)', 'C₂H₄（乙烯）', 6, 0],
      ['OF₂ (oxygen difluoride)', 'OF₂（二氟化氧）', 2, 8]
    ].forEach(([molEn, molZh, bondPairs, totalLp], idx) => {
      const sharedElec = bondPairs * 2;
      gen.push(
        makeBiQ({
          id: `w2b_se_${idx}`,
          worldId: 2,
          stages: ['2-4', '2-BOSS'],
          difficulty: 2,
          isDsePriority: true,
          isCalc: true,
          familyId: 'w2_fam_shared_elec_total_lp',
          topic: { en: '2-4 • Counting Individual Shared Electrons & Total Lone Pairs', zh: '2-4 • 點算共用電子「總粒數」與全分子孤電子對' },
          prompt: {
            en: `In one molecule of ${molEn}, how many SHARED ELECTRONS (individual electrons, NOT pairs) and how many TOTAL LONE PAIRS exist across the outermost shells of ALL atoms?`,
            zh: `在一個 ${molZh} 分子中，所有原子最外層合共有多少「粒」共用電子（注意問粒數而非對數）以及合共多少「對」孤電子對？`
          },
          correct: {
            en: `${sharedElec} shared electrons & ${totalLp} lone pair(s)`,
            zh: `${sharedElec} 粒共用電子 及 ${totalLp} 對孤電子對`
          },
          wrongs: [
            {
              en: `${bondPairs} shared electrons & ${totalLp} lone pair(s)`,
              zh: `${bondPairs} 粒共用電子 及 ${totalLp} 對孤電子對`
            },
            {
              en: `${sharedElec} shared electrons & ${totalLp === 0 ? 2 : 0} lone pair(s)`,
              zh: `${sharedElec} 粒共用電子 及 ${totalLp === 0 ? 2 : 0} 對孤電子對`
            },
            {
              en: `${sharedElec + totalLp * 2} shared electrons & ${bondPairs} lone pair(s)`,
              zh: `${sharedElec + totalLp * 2} 粒共用電子 及 ${bondPairs} 對孤電子對`
            }
          ],
          exp: {
            en: `There are ${bondPairs} covalent bond pairs = ${bondPairs} × 2 = ${sharedElec} individual shared electrons, plus ${totalLp} lone pair(s) summed across ALL atoms in the molecule!\n📌 Source: Adapted from HKDSE 2017 Paper 1A Q2 & 2024 Paper 1A Q1 (PP 2 Q180 & Q201 — molecule modified)`,
            zh: `分子內共有 ${bondPairs} 對鍵合電子（即 ${bondPairs} × 2 = ${sharedElec}「粒」共用電子），連同所有周邊原子最外層合共 ${totalLp} 對孤電子對！（陷阱 ${bondPairs} 誤答了對數而非粒數！）\n📌 題源：改編自 HKDSE 2017 Paper 1A Q2 及 2024 Paper 1A Q1（PP 2 Q180 及 Q201，分子已改動）`
          }
        })
      );
    });

    // ---- FAMILY 2B-2: Formula Mass of Hydrated Ionic Compounds (Dot '+' vs '×' Trap!) ----
    [
      ['CuSO₄·5H₂O', 159.6, 5, '249.6', '177.6', '1436.4'],
      ['Na₂CO₃·10H₂O', 106.0, 10, '286.0', '124.0', '1908.0'],
      ['MgSO₄·7H₂O', 120.4, 7, '246.4', '138.4', '1517.0'],
      ['FeSO₄·7H₂O', 151.9, 7, '277.9', '169.9', '1913.9']
    ].forEach(([hyd, mAnh, nW, ansFm, forgotCoeffTrap, multTrap], idx) => {
      gen.push(
        makeBiQ({
          id: `w2b_hyd_${idx}`,
          worldId: 2,
          stages: ['2-4', '2-BOSS'],
          difficulty: 2,
          isDsePriority: false,
          isCalc: true,
          familyId: 'w2_fam_hydrated_formula_mass',
          topic: { en: `2-4 • Formula Mass of Hydrated Salt (${hyd})`, zh: `2-4 • 水合離子化合物的式量計算 (${hyd})` },
          prompt: {
            en: `Given that the formula mass of the anhydrous salt is ${mAnh.toFixed(1)} and relative atomic masses H = 1.0, O = 16.0, calculate the formula mass of hydrated ${hyd}.`,
            zh: `已知無水鹽部分的式量為 ${mAnh.toFixed(1)}，且相對原子質量 H = 1.0、O = 16.0，計算水合鹽 ${hyd} 的式量（formula mass）。`
          },
          correct: { en: ansFm, zh: ansFm },
          wrongs: [
            { en: forgotCoeffTrap, zh: forgotCoeffTrap },
            { en: multTrap, zh: multTrap },
            { en: `${ansFm} g mol⁻¹`, zh: `${ansFm} g mol⁻¹` }
          ],
          exp: {
            en: `The dot (·) in ${hyd} means ADDING ${nW} water of crystallisation units (${nW} × 18.0 = ${(nW * 18).toFixed(1)}), NEVER multiplying! Formula mass = ${mAnh.toFixed(1)} + ${(nW * 18).toFixed(1)} = ${ansFm} (and formula mass has NO units!).\n📌 Source: Adapted from HKCEE & Topic II Formula Mass Exercises (values modified)`,
            zh: `水合鹽化學式中間的圓點「·」代表結合了 ${nW} 個結晶水，計算式量時必須用「加號」而非乘號：${mAnh.toFixed(1)} + ${nW} × 18.0 = ${ansFm}（且式量「沒有單位」，不可加 g mol⁻¹）！\n📌 題源：改編自 HKCEE 及微觀世界 I 式量計算題（數據已改動）`
          }
        })
      );
    });
  }

  return gen;
};
