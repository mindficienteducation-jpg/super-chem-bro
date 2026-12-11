// src/data/qbWorld2A.js
// World 2 (Part A: Stages 2-1, 2-2, 2-3) — Adapted from Drive PP 2 Microscopic World I (2025 Update)
// Prioritises modified HKDSE (2012–2025) MCQs & Paper 1B items; citations shown ONLY in post-answer `exp`.

import { makeBiQ, ppQ } from './qbWorld1';

export const RAW_WORLD_2A_STATIC = [
  // ==================== STAGE 2-1: ATOMIC STRUCTURE & ISOTOPES (18 STATIC) ====================
  ppQ(
    'w2_1_dse01', 2, ['2-1'], 2, true,
    'Adapted from HKDSE 2012 Paper 1A Q15 (nuclides modified to ⁷⁹Se and ⁷⁹Br)',
    '改編自 HKDSE 2012 Paper 1A Q15（核素已改為 ⁷⁹Se 及 ⁷⁹Br）',
    '2-1 • Comparing Isobars of Neighbouring Elements', '2-1 • 比較同質量數但不同元素的原子',
    'Given the atomic numbers of selenium (Se = 34) and bromine (Br = 35), which of the following statements concerning a ⁷⁹Se atom and a ⁷⁹Br atom are CORRECT?\n(1) They have the same number of protons.\n(2) They have different numbers of neutrons.\n(3) They have different numbers of outermost shell electrons.',
    '已知硒（Se）和溴（Br）的原子序分別為 34 和 35。下列哪些有關一個 ⁷⁹Se 原子與一個 ⁷⁹Br 原子的陳述正確？\n(1) 它們具有相同數目的質子。\n(2) 它們具有不同數目的中子。\n(3) 它們具有不同數目的最外層電子。',
    '(2) and (3) only', '只有 (2) 和 (3)',
    [
      ['(1) only', '只有 (1)'],
      ['(2) only', '只有 (2)'],
      ['(1) and (3) only', '只有 (1) 和 (3)']
    ],
    '⁷⁹Se has 34 protons, (79 − 34) = 45 neutrons, and 6 outermost electrons (Group VI); ⁷⁹Br has 35 protons, (79 − 35) = 44 neutrons, and 7 outermost electrons (Group VII). Only their mass numbers (79) are equal!',
    '⁷⁹Se 有 34 粒質子、45 粒中子及 6 粒最外層電子（第 VI 族）；⁷⁹Br 有 35 粒質子、44 粒中子及 7 粒最外層電子（第 VII 族），兩者只有質量數（79）相同！'
  ),
  ppQ(
    'w2_1_dse02', 2, ['2-1'], 1, true,
    'Adapted from HKDSE 2013 Paper 1A Q2 (isotopes modified to ⁸⁵Rb & ⁸⁷Rb)',
    '改編自 HKDSE 2013 Paper 1A Q2（同位素及豐度棒形圖數據已改動）',
    '2-1 • Relative Atomic Mass from Isotopic Abundance Graph', '2-1 • 由同位素相對豐度圖計算相對原子質量',
    'Rubidium (Rb) consists of only two naturally occurring isotopes, ⁸⁵Rb and ⁸⁷Rb. Refer to the bar chart showing their percentage abundances and calculate the relative atomic mass of Rb.',
    '銣（Rb）只由 ⁸⁵Rb 和 ⁸⁷Rb 兩種天然同位素組成。參考棒形圖所示的百分豐度，計算 Rb 的相對原子質量。',
    '85.6', '85.6',
    [
      ['85.3', '85.3'],
      ['86.0', '86.0'],
      ['86.4', '86.4']
    ],
    'From the bar chart, ⁸⁵Rb = 70% and ⁸⁷Rb = 30%. Relative atomic mass = 85 × 0.70 + 87 × 0.30 = 59.5 + 26.1 = 85.6 (no units).',
    '從圖中讀出 ⁸⁵Rb 佔 70%、⁸⁷Rb 佔 30%：相對原子質量 = 85 × 70% + 87 × 30% = 85.6（無單位）。',
    { isCalc: true, diagramId: 'diag_w2_isotope_bar' }
  ),
  ppQ(
    'w2_1_dse03', 2, ['2-1'], 1, true,
    'Adapted from HKDSE 2014 Paper 1A Q1 (transition metal nuclides modified)',
    '改編自 HKDSE 2014 Paper 1A Q1（核素數據已改動）',
    '2-1 • Comparing Neutron Numbers Across Nuclides', '2-1 • 比較不同核素的中子數目',
    'Given the atomic numbers: Cr = 24, Mn = 25, Fe = 26, Ni = 28. Which of the following atoms has the SMALLEST number of neutrons?',
    '已知原子序：Cr = 24、Mn = 25、Fe = 26、Ni = 28。下列哪個原子所含的「中子數目最少」？',
    '⁵²Cr', '⁵²Cr',
    [
      ['⁵⁵Mn', '⁵⁵Mn'],
      ['⁵⁶Fe', '⁵⁶Fe'],
      ['⁵⁹Ni', '⁵⁹Ni']
    ],
    'Number of neutrons = mass number − atomic number: ⁵²Cr has 52 − 24 = 28; ⁵⁵Mn has 55 − 25 = 30; ⁵⁶Fe has 56 − 26 = 30; ⁵⁹Ni has 59 − 28 = 31.',
    '中子數 ＝ 質量數 − 原子序：⁵²Cr 為 52 − 24 = 28（最少）；⁵⁵Mn 為 30；⁵⁶Fe 為 30；⁵⁹Ni 為 31。',
    { isCalc: true }
  ),
  ppQ(
    'w2_1_dse04', 2, ['2-1'], 2, true,
    'Adapted from HKDSE 2015 Paper 1A Q15',
    '改編自 HKDSE 2015 Paper 1A Q15',
    '2-1 • Universal Truths About Atoms (Protium ¹H Trap)', '2-1 • 有關「原子」的普遍概念（氕 ¹H 無中子陷阱）',
    'Which of the following statements concerning "atoms" is ALWAYS correct?',
    '下列哪項有關「原子」的陳述必定正確？',
    'All atoms carry no net electrical charge.',
    '所有原子均不帶淨電荷（電中性）。',
    [
      ['All atoms consist of protons, neutrons, and electrons.', '所有原子均同時由質子、中子和電子組成。'],
      ['Mass is evenly distributed throughout the volume of an atom.', '原子的質量均勻分佈於整個原子空間內。'],
      ['For any element, all atoms of that element have the exact same mass number.', '對於任何元素，同一元素的所有原子均具相同質量數。']
    ],
    'In every atom, number of protons (+) = number of electrons (−), so net charge is zero! Trap: A protium atom (¹H) has 1 proton, 1 electron, and ZERO neutrons! Also mass is concentrated in the tiny nucleus, and isotopes have different mass numbers.',
    '所有原子的質子數必等於電子數，故不帶淨電荷！常見陷阱：氕原子（¹H）不含任何中子；原子質量集中於極細小的原子核內；同位素則具有不同質量數。'
  ),
  ppQ(
    'w2_1_dse05', 2, ['2-1'], 1, true,
    'Adapted from HKDSE 2022 Paper 1A Q2 (ion modified to ⁵²₂₄Cr³⁺)',
    '改編自 HKDSE 2022 Paper 1A Q2（離子已改為 ⁵²₂₄Cr³⁺）',
    '2-1 • Neutrons & Electrons in a Triply Charged Cation', '2-1 • 三價陽離子的中子與電子數目',
    'How many neutrons and electrons are present in one ⁵²Cr³⁺ ion (atomic number of Cr = 24)?',
    '一粒 ⁵²Cr³⁺ 離子（Cr 的原子序 = 24）含有多少粒中子和電子？',
    'Neutrons: 28 | Electrons: 21', '中子數：28 ｜ 電子數：21',
    [
      ['Neutrons: 28 | Electrons: 24', '中子數：28 ｜ 電子數：24'],
      ['Neutrons: 28 | Electrons: 27', '中子數：28 ｜ 電子數：27'],
      ['Neutrons: 24 | Electrons: 21', '中子數：24 ｜ 電子數：21']
    ],
    'Neutrons = 52 − 24 = 28. Forming a +3 cation means losing 3 electrons from the neutral atom: 24 − 3 = 21 electrons.',
    '中子數 = 52 − 24 = 28；帶 +3 正電荷代表原子失去了 3 粒電子，故電子數 = 24 − 3 = 21。',
    { isCalc: true }
  ),
  ppQ(
    'w2_1_dse06', 2, ['2-1'], 3, true,
    'Adapted from HKDSE 2023 ISC Paper 2A Q14 (element modified to Silicon 3-isotopes)',
    '改編自 HKDSE 2023 ISC Paper 2A Q14（改為硅的三種天然同位素計算）',
    '2-1 • Three-Isotope Abundance with Equal Minor Isotopes', '2-1 • 三種同位素中兩種豐度相等的反推計算',
    'Silicon has three natural isotopes: ²⁸Si, ²⁹Si, and ³⁰Si. Given that the relative atomic mass of silicon in a sample is 28.12 and that ²⁹Si and ³⁰Si have almost the SAME percentage abundance, find the percentage abundance of ²⁸Si.',
    '硅有三種天然同位素：²⁸Si、²⁹Si 及 ³⁰Si。已知某硅樣本的相對原子質量為 28.12，且 ²⁹Si 與 ³⁰Si 的百分豐度相等，求 ²⁸Si 的百分豐度。',
    '92%', '92%',
    [
      ['96%', '96%'],
      ['88%', '88%'],
      ['8%', '8%']
    ],
    'Let the fractional abundance of ²⁹Si and ³⁰Si each be x, so ²⁸Si is (1 − 2x): 28(1 − 2x) + 29x + 30x = 28.12 ➔ 28 + 3x = 28.12 ➔ x = 0.04 (4%). Thus ²⁸Si = 100% − 2(4%) = 92%!',
    '設 ²⁹Si 和 ³⁰Si 的豐度各為 x，則 ²⁸Si 為 (1 − 2x)：28(1 − 2x) + 29x + 30x = 28.12 ➔ 3x = 0.12 ➔ x = 4%，故 ²⁸Si 的豐度 = 100% − 8% = 92%！',
    { isCalc: true }
  ),
  ppQ(
    'w2_1_dse07', 2, ['2-1'], 2, true,
    'Adapted from HKDSE 2024 Paper 1A Q16 (isotones modified to ³⁰₁₄Si, ³¹₁₅P, ³²₁₆S)',
    '改編自 HKDSE 2024 Paper 1A Q16（核素組已改為 ³⁰₁₄Si、³¹₁₅P、³²₁₆S）',
    '2-1 • Subatomic Comparison of Isotones (Same Neutron Trap!)', '2-1 • 同中子異荷素比較（中子數相同陷阱！）',
    'Consider the three atoms: ³⁰Si (Z = 14), ³¹P (Z = 15), and ³²S (Z = 16). Which of the following statements are CORRECT?\n(1) They have different numbers of protons.\n(2) They have different numbers of neutrons.\n(3) They have different numbers of outermost shell electrons.',
    '考慮三種原子：³⁰Si（Z = 14）、³¹P（Z = 15）及 ³²S（Z = 16）。下列哪些陳述正確？\n(1) 它們具有不同數目的質子。\n(2) 它們具有不同數目的中子。\n(3) 它們具有不同數目的最外層電子。',
    '(1) and (3) only', '只有 (1) 和 (3)',
    [
      ['(1) only', '只有 (1)'],
      ['(2) and (3) only', '只有 (2) 和 (3)'],
      ['(1), (2) and (3)', '(1)、(2) 和 (3)']
    ],
    'Check the neutron numbers carefully! 30 − 14 = 16; 31 − 15 = 16; 32 − 16 = 16! All three atoms have the EXACT SAME number of neutrons (16), so (2) is FALSE! Protons (14, 15, 16) and outermost electrons (4, 5, 6) are different.',
    '小心計算中子數：30 − 14 = 16、31 − 15 = 16、32 − 16 = 16！三種原子的中子數完全相同（皆為 16），故 (2) 錯誤！質子數及最外層電子數則各不相同。'
  ),
  ppQ(
    'w2_1_dse08', 2, ['2-1'], 1, true,
    'Adapted from HKDSE 2025 Paper 1A Q1 (subatomic numbers modified)',
    '改編自 HKDSE 2025 Paper 1A Q1（次原子粒子數值已改動）',
    '2-1 • Identifying an Anion from Subatomic Particle Counts', '2-1 • 由次原子粒子數目辨識陰離子',
    'Which of the following combinations represents the numbers of subatomic particles in an ANION?',
    '下列哪組次原子粒子數目代表一粒「陰離子（anion）」？',
    'Protons: 15 | Neutrons: 16 | Electrons: 18',
    '質子數：15 ｜ 中子數：16 ｜ 電子數：18',
    [
      ['Protons: 18 | Neutrons: 22 | Electrons: 18', '質子數：18 ｜ 中子數：22 ｜ 電子數：18'],
      ['Protons: 12 | Neutrons: 12 | Electrons: 10', '質子數：12 ｜ 中子數：12 ｜ 電子數：10'],
      ['Protons: 24 | Neutrons: 28 | Electrons: 21', '質子數：24 ｜ 中子數：28 ｜ 電子數：21']
    ],
    'An anion carries a negative net charge, meaning number of electrons (−) > number of protons (+). Only (15 p, 18 e⁻, i.e. ³¹P³⁻) has more electrons than protons!',
    '陰離子帶負電荷，因此「電子數必須大於質子數」！只有「15 質子、18 電子」（即 ³¹P³⁻）符合條件（18=18 為電中性原子，其餘兩項為陽離子）。'
  ),
  ppQ(
    'w2_1_dse09', 2, ['2-1'], 2, true,
    'Adapted from HKDSE 2022 ISC Paper 2A Q16 (element modified to Rhenium Re, Z = 75)',
    '改編自 HKDSE 2022 ISC Paper 2A Q16（元素改為錸 Re，Z = 75）',
    '2-1 • Heavy Element Isotopic Abundance & Proton Count', '2-1 • 重元素同位素豐度與質子數雙重判斷',
    'Rhenium (Re) has an atomic number of 75 and a relative atomic mass of 186.2. It consists of two naturally occurring isotopes, Re-185 and Re-187. Which combination correctly shows the relative abundance of Re-187 and the number of protons in a Re-187 atom?',
    '錸（Re）的原子序為 75，相對原子質量為 186.2，在自然界由 Re-185 及 Re-187 兩種同位素組成。下列哪項正確顯示 Re-187 的相對豐度及其原子內的質子數目？',
    'Relative abundance of Re-187: 60% | Number of protons: 75',
    'Re-187 的相對豐度：60% ｜ 質子數目：75',
    [
      ['Relative abundance of Re-187: 60% | Number of protons: 112', 'Re-187 的相對豐度：60% ｜ 質子數目：112'],
      ['Relative abundance of Re-187: 40% | Number of protons: 75', 'Re-187 的相對豐度：40% ｜ 質子數目：75'],
      ['Relative abundance of Re-187: 40% | Number of protons: 112', 'Re-187 的相對豐度：40% ｜ 質子數目：112']
    ],
    '185(1 − x) + 187x = 186.2 ➔ 2x = 1.2 ➔ x = 60% Re-187. And the number of protons ALWAYS equals the atomic number (75)—112 is the neutron count (187 − 75)!',
    '設 Re-187 佔 x：185(1 − x) + 187x = 186.2 ➔ 解得 x = 60%；而質子數必等於原子序 75（112 是中子數陷阱）！',
    { isCalc: true }
  ),
  ppQ(
    'w2_1_dse10', 2, ['2-1'], 2, true,
    'Adapted from HKDSE 2017 ISC Paper 2A Q14 (modified to Silver ¹⁰⁷₄₇Ag & ˣ_yAg)',
    '改編自 HKDSE 2017 ISC Paper 2A Q14（改為銀同位素 ¹⁰⁷₄₇Ag 與 ˣ_yAg）',
    '2-1 • Deductions on Heavy Isotope Symbol ˣ_yAg', '2-1 • 同位素符號 ˣ_yAg 的核子數推理',
    'Silver (atomic number = 47) has two stable isotopes: ¹⁰⁷Ag and ˣAg (with atomic number y). The nucleus of ˣAg contains 2 MORE neutrons than ¹⁰⁷Ag. Which statement about ˣAg is CORRECT?',
    '銀（原子序 = 47）有兩種穩定同位素：¹⁰⁷Ag 與 ˣAg（原子序為 y）。已知 ˣAg 的原子核比 ¹⁰⁷Ag 多 2 粒中子，下列哪項關於 ˣAg 的陳述正確？',
    'The mass number x is 109 (and atomic number y remains 47).',
    '其質量數 x 為 109（而原子序 y 仍為 47）。',
    [
      ['The atomic number y is 49.', '其原子序 y 為 49。'],
      ['Its nucleus contains 60 neutrons.', '其原子核含有 60 粒中子。'],
      ['A neutral atom of ˣAg has 2 more electrons than ¹⁰⁷Ag.', '一個電中性 ˣAg 原子比 ¹⁰⁷Ag 多 2 粒電子。']
    ],
    'Isotopes of silver both have y = 47 protons and 47 electrons. ¹⁰⁷Ag has 107 − 47 = 60 neutrons, so ˣAg has 60 + 2 = 62 neutrons and mass number x = 47 + 62 = 109!',
    '同位素的質子數及電子數均維持 47 不變；¹⁰⁷Ag 有 60 粒中子，多 2 粒中子即 62 粒中子，質量數 x = 47 + 62 = 109！'
  ),
  ppQ(
    'w2_1_dse11', 2, ['2-1'], 2, true,
    'Adapted from HKDSE 2019 Paper 1B Q1 & HKCEE 1996 Paper 1 Q7(a) (Deuterium D₂O)',
    '改編自 HKDSE 2019 Paper 1B Q1 及 HKCEE 1996 Paper 1 Q7(a)（重水 D₂O）',
    '2-1 • Protium (¹H) vs Deuterium (²D) & Heavy Water D₂O', '2-1 • 氕 (¹H) 與氘 (²D) 同位素及重水 D₂O 的性質',
    'Deuterium (²D, 1 proton and 1 neutron) is an isotope of hydrogen (¹H, 1 proton and 0 neutrons). It burns in oxygen (¹⁶O) to form "heavy water" D₂O(l). Which statement is CORRECT?',
    '氘（²D，含 1 質子及 1 中子）是氫（¹H，含 1 質子及 0 中子）的同位素，與氧（¹⁶O）反應生成「重水」D₂O(l)。下列哪項陳述正確？',
    'Relative molecular mass of D₂O is 20.0, and sodium metal reacts with D₂O(l) in the exact same chemical way as with H₂O(l).',
    'D₂O 的相對分子質量為 20.0，且金屬鈉與 D₂O(l) 的化學反應表現與普通水 H₂O(l) 相同。',
    [
      ['Relative molecular mass of D₂O is 18.0, and D₂O does not react with sodium metal.', 'D₂O 的相對分子質量為 18.0，且不與金屬鈉反應。'],
      ['A ²D atom has 2 outermost electrons so D₂O is unreactive.', '²D 原子最外層有 2 粒電子，故 D₂O 不活潑。'],
      ['¹H and ²D can be separated by chemical precipitation.', '可利用化學沉澱反應把 ¹H 與 ²D 同位素分開。']
    ],
    'Both ¹H and ²D have the exact same electronic arrangement (1 outer electron), so their chemical reactions (and those of D₂O vs H₂O with Na) are identical! Mr(D₂O) = 2(2.0) + 16.0 = 20.0.',
    '同位素 ¹H 與 ²D 電子排佈完全相同（皆為 1），故化學性質相同（金屬鈉放入 D₂O 同樣熔成銀球游動並釋出 D₂ 氣泡）；D₂O 相對分子質量 = 2 × 2 + 16 = 20.0。'
  ),
  ppQ(
    'w2_1_ce01', 2, ['2-1'], 2, false,
    'Adapted from HKCEE 1994 Paper 2 Q2 (table values modified)',
    '改編自 HKCEE 1994 Paper 2 Q2（表格粒子數據已改動）',
    '2-1 • Identifying Isotopes from Mixed Subatomic Table', '2-1 • 從混合原子序／質量數／中子數表格找出同位素',
    'Examine the data for five neutral atoms P, Q, R, S, and T:\n• P: Atomic number = 7, Mass number = 15\n• Q: Atomic number = 8, Mass number = 15\n• R: Mass number = 16, Number of neutrons = 9\n• S: Mass number = 18, Number of neutrons = 10\nWhich two atoms are ISOTOPES of the same element?',
    '參考以下五種電中性原子的資料：\n• P：原子序 = 7，質量數 = 15\n• Q：原子序 = 8，質量數 = 15\n• R：質量數 = 16，中子數 = 9\n• S：質量數 = 18，中子數 = 10\n下列哪對原子屬於同一元素的「同位素」？',
    'Q and S (both have atomic number 8, i.e. ¹⁵O and ¹⁸O)',
    'Q 和 S（兩者的原子序／質子數皆為 8，即 ¹⁵O 與 ¹⁸O）',
    [
      ['P and Q (same mass number 15)', 'P 和 Q（兩者質量數同為 15）'],
      ['Q and R', 'Q 和 R'],
      ['R and S', 'R 和 S']
    ],
    'Deduce atomic number (protons) for R and S first: R has 16 − 9 = 7 protons (isotopic with P, ¹⁵N & ¹⁶N!); S has 18 − 10 = 8 protons (isotopic with Q, ¹⁵O & ¹⁸O!). Checking the options, Q and S (or P and R) share the same proton count!',
    '先求各原子的質子數（原子序）：P = 7、Q = 8、R = 16 − 9 = 7、S = 18 − 10 = 8。Q 與 S 質子數同為 8 但中子數不同（7 vs 10），屬氧的同位素！（P 與 Q 只是質量數相同，並非同位素！）'
  ),
  ppQ(
    'w2_1_ce02', 2, ['2-1'], 1, false,
    'Adapted from HKCEE 1995 Paper 2 Q26 & 2004 Paper 1 Q9(a)(i)',
    '改編自 HKCEE 1995 Paper 2 Q26 及 2004 Paper 1 Q9(a)(i)',
    '2-1 • Identifying Semi-Metals (Metalloids) in First 20 Elements', '2-1 • 辨識首 20 號元素中的類金屬（半金屬）',
    'Among the first twenty elements of the Periodic Table, which pair consists ENTIRELY of semi-metals (metalloids) used as semiconductors?',
    '在週期表首 20 號元素中，下列哪對元素「全部屬於類金屬（半金屬）」？',
    'Boron (B) and Silicon (Si)', '硼（B）和 硅（Si）',
    [
      ['Beryllium (Be) and Silicon (Si)', '鈹（Be）和 硅（Si）'],
      ['Boron (B) and Carbon (C)', '硼（B）和 碳（C）'],
      ['Aluminium (Al) and Silicon (Si)', '鋁（Al）和 硅（Si）']
    ],
    'Within Z = 1 to 20, ONLY Boron (Z = 5) and Silicon (Z = 14) are metalloids! Be and Al are metals; C is a non-metal.',
    '在首 20 號元素內，只有「硼（B）和硅（Si）」屬於類金屬！鈹（Be）和鋁（Al）是金屬，碳（C）是非金屬。'
  ),
  ppQ(
    'w2_1_ce03', 2, ['2-1'], 2, false,
    'Adapted from HKCEE 1995 Paper 2 Q34',
    '改編自 HKCEE 1995 Paper 2 Q34',
    '2-1 • Subatomic Particles Inside a Hydrogen Ion ¹H⁺', '2-1 • 普通氫離子 ¹H⁺ 內所含的次原子粒子陷阱',
    'Which of the following subatomic particles is/are present inside a common hydrogen ion (¹H⁺)?\n(1) Proton\n(2) Neutron\n(3) Electron',
    '一粒普通氫離子（¹H⁺）內含有下列哪種（些）次原子粒子？\n(1) 質子（proton）\n(2) 中子（neutron）\n(3) 電子（electron）',
    '(1) only', '只有 (1)',
    [
      ['(1) and (2) only', '只有 (1) 和 (2)'],
      ['(1) and (3) only', '只有 (1) 和 (3)'],
      ['(2) and (3) only', '只有 (2) 和 (3)']
    ],
    'A ¹H atom has 1 proton, 0 neutrons, and 1 electron. Losing its sole electron to form ¹H⁺ leaves ONLY ONE PROTON (a bare proton—zero neutrons and zero electrons)!',
    '¹H 原子原本只有 1 粒質子及 1 粒電子（0 粒中子）；失去唯一一粒電子形成 ¹H⁺ 後，就只剩下一粒赤裸質子（中子＝0、電子＝0）！'
  ),
  ppQ(
    'w2_1_ce04', 2, ['2-1'], 2, false,
    'Adapted from HKCEE 2003 Paper 2 Q46 & 2008 Paper 1 Q2(c)',
    '改編自 HKCEE 2003 Paper 2 Q46 及 2008 Paper 1 Q2(c)',
    '2-1 • Why Isotopic Compounds ¹⁰BCl₃ and ¹¹BCl₃ React Identically', '2-1 • 同位素化合物 ¹⁰BCl₃ 與 ¹¹BCl₃ 化學反應完全相同的原因',
    '¹⁰BCl₃ reacts violently with cold water to produce misty white fumes. What is observed when ¹¹BCl₃ is added to cold water, and why?',
    '已知 ¹⁰BCl₃ 與冷水劇烈反應並產生白霧。把同位素化合物 ¹¹BCl₃ 加入冷水時會有何觀察及原因？',
    'Misty white fumes are also formed, because ¹⁰B and ¹¹B have the exact same electronic arrangement and hence identical chemical properties.',
    '同樣會產生白霧，因為同位素 ¹⁰B 與 ¹¹B 具有完全相同的電子排佈，故化學性質相同。',
    [
      ['No reaction occurs because ¹¹B has an extra neutron stabilizing the nucleus.', '沒有反應，因為 ¹¹B 多一粒中子令原子更穩定。'],
      ['Brown fumes are formed because ¹¹B has a larger relative isotopic mass.', '產生棕色煙霧，因為 ¹¹B 的同位素質量較大。'],
      ['Misty white fumes form twice as fast because ¹¹B has more outermost electrons.', '更快速產生白霧，因為 ¹¹B 有較多最外層電子。']
    ],
    'Chemical properties depend strictly on electronic arrangement (number of outermost shell electrons); neutron count does not alter chemical reactions.',
    '元素的化學性質完全取決於其原子的電子排佈（最外層電子數目），中子數不同並不會改變化學反應表現。'
  ),
  ppQ(
    'w2_1_ce05', 2, ['2-1'], 3, false,
    'Adapted from HKCEE 2010 Paper 2 Q8 & HKASL 1998 Q1(a) (abundances modified)',
    '改編自 HKCEE 2010 Paper 2 Q8 及 HKASL 1998 Q1(a)（三種同位素數據已改動）',
    '2-1 • Three-Isotope Percentage Abundance Calculation', '2-1 • 已知其中一種同位素豐度反推第三種同位素豐度',
    'A sample of magnesium consists of three isotopes: ²⁴Mg, ²⁵Mg, and ²⁶Mg. Given that the relative atomic mass of Mg in this sample is 24.32 and the abundance of ²⁵Mg is 12.0%, what is the percentage abundance of ²⁶Mg?',
    '某鎂樣本由 ²⁴Mg、²⁵Mg 及 ²⁶Mg 三種同位素組成。已知該樣本中 Mg 的相對原子質量為 24.32，而 ²⁵Mg 的百分豐度為 12.0%，求 ²⁶Mg 的百分豐度。',
    '10.0%', '10.0%',
    [
      ['12.0%', '12.0%'],
      ['20.0%', '20.0%'],
      ['78.0%', '78.0%']
    ],
    'Let % abundance of ²⁶Mg = x%, so ²⁴Mg = (100 − 12.0 − x)% = (88.0 − x)%:\n24(88.0 − x)% + 25(12.0%) + 26(x%) = 24.32 ➔ 21.12 − 0.24x + 3.00 + 0.26x = 24.32 ➔ 0.02x = 0.20 ➔ x = 10.0%! (78.0% is ²⁴Mg!)',
    '設 ²⁶Mg 為 x%，則 ²⁴Mg 為 (88.0 − x)%：24(88.0 − x)% + 25(12.0%) + 26(x%) = 24.32 ➔ 24.12 + 0.02x = 24.32 ➔ 解得 x = 10.0%（陷阱 78.0% 是 ²⁴Mg 的豐度）！',
    { isCalc: true }
  ),
  ppQ(
    'w2_1_ce06', 2, ['2-1'], 3, false,
    'Adapted from CIE AS Oct 2005 Paper 1 Q2 (PP 2 Q122)',
    '改編自 CIE AS Oct 2005 Paper 1 Q2（PP 2 Q122）',
    '2-1 • Comparing Electrons, Protons & Neutrons in Polyatomic Ions', '2-1 • 多原子離子中「電子 > 質子 > 中子」的高階推理',
    'Given ¹H (1p, 0n), ²D (1p, 1n), and ¹⁶O (8p, 8n), which of the following ions has MORE electrons than protons, AND MORE protons than neutrons?',
    '已知 ¹H（1 質子、0 中子）、²D（1 質子、1 中子）及 ¹⁶O（8 質子、8 中子）。下列哪粒離子同時滿足「電子數 > 質子數」以及「質子數 > 中子數」？',
    'OH⁻ (made of ¹⁶O and ¹H)', 'OH⁻（由 ¹⁶O 及 ¹H 組成）',
    [
      ['OD⁻ (made of ¹⁶O and ²D)', 'OD⁻（由 ¹⁶O 及 ²D 組成）'],
      ['H₃O⁺ (made of ¹⁶O and ¹H)', 'H₃O⁺（由 ¹⁶O 及 ¹H 組成）'],
      ['D⁻ (made of ²D)', 'D⁻（由 ²D 組成）']
    ],
    'Count carefully! For OH⁻: protons = 8 + 1 = 9; neutrons = 8 + 0 = 8; electrons = 9 + 1 = 10. Thus 10 e⁻ > 9 p > 8 n! (In OD⁻, protons = 9 and neutrons = 8 + 1 = 9, so p = n; in H₃O⁺, e⁻ = 10 < p = 11!)',
    '逐粒點算！在 OH⁻ 中：質子 = 8 + 1 = 9；中子 = 8 + 0 = 8；電子 = 9 + 1 = 10，完美符合 10 電子 > 9 質子 > 8 中子！（OD⁻ 的質子與中子同為 9；H₃O⁺ 為陽離子電子少於質子！）',
    { isCalc: true }
  ),
  ppQ(
    'w2_1_ce07', 2, ['2-1'], 2, false,
    'Adapted fromHKASL 1996 Section A Q1(a) & CIE OCT 2020 Q1 (PP 2 Q127 & SQ10)',
    '改編自 HKASL 1996 Q1(a) 及 CIE OCT 2020 Q1（PP 2 Q127 及 SQ10）',
    '2-1 • Meaning of Non-Integer Relative Atomic Mass (35.5 Trap)', '2-1 • 相對原子質量並非整數的原因與概念辨析',
    'Chlorine has a relative atomic mass of 35.5 (based on the ¹²C = 12.00 scale). Which statement about chlorine is CORRECT?',
    '氯的相對原子質量為 35.5（以 ¹²C = 12.00 為基準）。下列哪項有關氯的陳述正確？',
    '35.5 is the weighted average of its naturally occurring isotopes (³⁵Cl and ³⁷Cl); NO single chlorine atom has a mass number of 35.5.',
    '35.5 是天然同位素（³⁵Cl 與 ³⁷Cl）按豐度計算的加權平均值；世上沒有任何一粒氯原子的質量數等於 35.5。',
    [
      ['Every chlorine atom contains 17 protons and 18.5 neutrons.', '每一粒氯原子均含有 17 粒質子和 18.5 粒中子。'],
      ['Chlorine has a relative isotopic mass of 35.5.', '氯具有單一同位素相對質量 35.5。'],
      ['The relative molecular mass of Cl₂ is ALWAYS exactly 70.', '每個 Cl₂ 分子的相對分子質量必定精確等於 70。']
    ],
    'Relative atomic mass is a weighted average of natural isotopes on the ¹²C = 12.00 scale, so it is rarely a whole number; relative molecular mass of Cl₂ is 2 × 35.5 = 71.0 (while individual molecules can have mass 70, 72, or 74).',
    '相對原子質量是天然同位素質量的加權平均值，故常非整數；單一原子內的中子數必為整數（18 或 20），而 Cl₂ 的相對分子質量應為 2 × 35.5 = 71.0！'
  ),

  // ==================== STAGE 2-2: THE PERIODIC TABLE & GROUP TRENDS (18 STATIC) ====================
  ppQ(
    'w2_2_dse01', 2, ['2-2'], 3, true,
    'Adapted from HKDSE 2012 Practice Paper 1B Q2(b) (PP 2 SQ14 — Argon vs Helium in wine)',
    '改編自 HKDSE 2012 PP Paper 1B Q2(b)（PP 2 SQ14 — 紅酒保鮮用氬不用氦的原因）',
    '2-2 • Argon vs Helium in Preserving Opened Wine Bottles', '2-2 • 注入貴氣體保存已開瓶紅酒的原理（密度陷阱！）',
    'Argon gas is injected into an opened wine bottle before stoppering to prevent wine from turning sour. Helium is ALSO a chemically unreactive Group 0 gas—why is helium NOT suitable for this purpose?',
    '為防止已開瓶的紅酒變酸，可向瓶內注入不活潑的氬氣後塞好瓶塞。氦氣同樣是不活潑的第 0 族貴氣體，為何卻「不適合」代替氬氣保存紅酒？',
    'Helium is much LESS dense than air and floats upward/escapes, whereas argon is denser than air and sinks to blanket the wine surface from oxygen.',
    '氦氣密度遠低於空氣會向上飄散，無法停留在液面；氬氣密度高於空氣，能下沉覆蓋酒面以隔絕空氣中的氧氣。',
    [
      ['Helium has only 2 outermost electrons so it reacts slowly with ethanol.', '氦最外層只有 2 粒電子，因此會與紅酒中的乙醇緩慢反應。'],
      ['Helium dissolves completely in wine to form an acidic solution.', '氦氣極易溶於紅酒並形成酸性溶液。'],
      ['Argon has 18 outermost electrons making it heavier.', '氬原子最外層有 18 粒電子。']
    ],
    'Great HKDSE application! Argon (Ar = 39.9 vs air ~29) is denser than air, sinking onto the wine surface to displace O₂ and prevent oxidation of ethanol; helium (He = 4.0) is lighter than air and rises to the top!',
    '極佳 DSE 應用題！氬氣密度高於空氣，能沉於酒面形成保護層隔絕氧氣（防止乙醇被氧化成酸）；氦氣密度遠低於空氣，只會浮上瓶頂無法隔絕酒面氧氣！'
  ),
  ppQ(
    'w2_2_dse02', 2, ['2-2'], 2, true,
    'Adapted from HKDSE 2013 Paper 1A Q12 (elements modified to Barium Ba & Magnesium Mg)',
    '改編自 HKDSE 2013 Paper 1A Q12（元素改為第 II 族鋇 Ba 與鎂 Mg）',
    '2-2 • Predicting Properties of Group II Element Barium (Ba)', '2-2 • 預測第 II 族元素鋇（Ba）的物理及化學性質',
    'Barium (Ba) lies below calcium and magnesium in Group II of the Periodic Table. Which of the following statements is INCORRECT?',
    '鋇（Ba）在週期表第 II 族位於鈣和鎂的下方。下列哪項有關鋇的陳述「不正確」？',
    'Barium is less reactive towards water than magnesium and calcium.',
    '鋇與水反應的活性低於鎂和鈣。',
    [
      ['Barium conducts electricity well in the solid state.', '鋇在固態下能良好導電。'],
      ['Barium atoms readily lose two outermost electrons to form Ba²⁺ ions.', '鋇原子容易失去兩粒最外層電子形成 Ba²⁺ 離子。'],
      ['Shiny barium metal tarnishes upon exposure to air.', '光亮的金屬鋇暴露於空氣中一段時間後會失去光澤。']
    ],
    'Reactivity of Group II alkaline earth metals INCREASES down the group (Be < Mg < Ca < Sr < Ba < Ra), so barium is MORE reactive than magnesium and calcium!',
    '第 II 族鹼土金屬的活性沿族向下「遞增」（Mg < Ca < Sr < Ba < Ra），因此鋇比鎂和鈣更活潑！'
  ),
  ppQ(
    'w2_2_dse03', 2, ['2-2'], 1, true,
    'Adapted from HKDSE 2017 Paper 1A Q16 & HKCEE 2000 Paper 2 Q34',
    '改編自 HKDSE 2017 Paper 1A Q16 及 HKCEE 2000 Paper 2 Q34',
    '2-2 • Structure & Duplet Stability of Helium', '2-2 • 氦氣的單原子分子與二隅體結構陷阱',
    'Which of the following statements concerning helium (He) are CORRECT?\n(1) Helium is chemically inert and used to fill weather balloons.\n(2) Helium exists as monoatomic molecules at room conditions.\n(3) The outermost electron shell of a helium atom has an octet structure.',
    '下列哪些有關氦（He）的陳述正確？\n(1) 氦化學性質極不活潑，可用於填充氣象氣球。\n(2) 氦在常溫常壓下以單原子分子（monoatomic molecules）形式存在。\n(3) 氦原子的最外電子層具有八隅體（octet）結構。',
    '(1) and (2) only', '只有 (1) 和 (2)',
    [
      ['(1) only', '只有 (1)'],
      ['(1) and (3) only', '只有 (1) 和 (3)'],
      ['(2) and (3) only', '只有 (2) 和 (3)']
    ],
    'Helium (Z = 2) has only 1 shell holding 2 electrons—a stable DUPLET structure, NEVER an octet (8 electrons)! And all noble gases exist as monoatomic molecules (not diatomic!).',
    '氦（Z = 2）第一層亦即最外層只有 2 粒電子，屬「二隅體（duplet）」而非八隅體（(3) 必錯）；且所有貴氣體均為單原子分子！'
  ),
  ppQ(
    'w2_2_dse04', 2, ['2-2'], 2, true,
    'Adapted from HKDSE 2019 Paper 1A Q1 (atomic numbers modified)',
    '改編自 HKDSE 2019 Paper 1A Q1（原子序配對已改動）',
    '2-2 • Matching Elements with Similar Chemical Properties by Z', '2-2 • 由原子序找出具相似化學性質的同族元素',
    'Which of the following pairs of atomic numbers corresponds to two elements with SIMILAR chemical properties?',
    '下列哪對原子序代表兩種具有「相似化學性質」的元素？',
    '17 and 35', '17 和 35',
    [
      ['6 and 16', '6 和 16'],
      ['10 and 20', '10 和 20'],
      ['11 and 38', '11 和 38']
    ],
    'Z = 17 is chlorine (2, 8, 7 — Group VII) and Z = 35 is bromine (2, 8, 18, 7 — Group VII)! Both have 7 outermost shell electrons and show similar halogen chemical properties. (6 is Group IV vs 16 Group VI; 10 is Ne Group 0 vs 20 Ca Group II; 11 is Na Group I vs 38 Sr Group II.)',
    '原子序 17 為氯（2,8,7），原子序 35 為溴（2,8,18,7），兩者最外層均有 7 粒電子，同屬第 VII 族鹵素故化學性質相似！（10 是氖而 20 是鈣，切勿單看雙數倍數誤選！）'
  ),
  ppQ(
    'w2_2_dse05', 2, ['2-2'], 2, true,
    'Adapted from HKDSE 2020 Paper 1B Q1 & 2022 Paper 1B Q1 (Br & I electronic arrangement)',
    '改編自 HKDSE 2020 Paper 1B Q1 及 2022 Paper 1B Q1',
    '2-2 • Electronic Arrangement of Period 4 & Period 5 Halogens', '2-2 • 第四及第五週期鹵素（溴與碘）的電子排佈',
    'Bromine (Z = 35, Period 4, Group VII) has electronic arrangement 2, 8, p, q, while Iodine (Z = 53, Period 5, Group VII) has electronic arrangement 2, 8, x, 18, y. What are the values of p, q, x, and y?',
    '溴（Z = 35，第 4 週期第 VII 族）的電子排佈為 2, 8, p, q；而碘（Z = 53，第 5 週期第 VII 族）的電子排佈為 2, 8, x, 18, y。求 p、q、x 及 y 的數值：',
    'p = 18, q = 7 | x = 18, y = 7',
    'p = 18, q = 7 ｜ x = 18, y = 7',
    [
      ['p = 8, q = 17 | x = 8, y = 17', 'p = 8, q = 17 ｜ x = 8, y = 17'],
      ['p = 18, q = 7 | x = 8, y = 17', 'p = 18, q = 7 ｜ x = 8, y = 17'],
      ['p = 8, q = 7 | x = 18, y = 7', 'p = 8, q = 7 ｜ x = 18, y = 7']
    ],
    'Group VII elements MUST have 7 outermost electrons (q = 7, y = 7). By total electrons: for Br (35), p = 35 − (2 + 8 + 7) = 18 (2,8,18,7); for I (53), x = 53 − (2 + 8 + 18 + 7) = 18 (2,8,18,18,7)!',
    '第 VII 族元素最外層必有 7 粒電子（q = 7, y = 7）；再由總電子數減去其餘各層：溴 p = 35 − 17 = 18（2,8,18,7）；碘 x = 53 − 35 = 18（2,8,18,18,7）！',
    { isCalc: true }
  ),
  ppQ(
    'w2_2_dse06', 2, ['2-2'], 2, true,
    'Adapted from HKDSE 2021 ISC Paper 2A Q19',
    '改編自 HKDSE 2021 ISC Paper 2A Q19',
    '2-2 • Deducing Elements from Group/Period Names & Formula XY', '2-2 • 由「鹼土金屬」及週期位置推斷化合物 XY',
    'X is an alkaline earth metal in Period 3 of the Periodic Table, and Y is a non-metal in Period 2. They react to form a 1 : 1 compound XY. Which statement is INCORRECT?',
    'X 是週期表第 3 週期的鹼土金屬（alkaline earth metal），Y 是第 2 週期的非金屬，兩者化合生成化學式為 XY 的化合物。下列哪項陳述「不正確」？',
    'The electronic arrangement of an atom of X is 2, 2.',
    'X 原子的電子排佈為 2, 2。',
    [
      ['Y belongs to Group VI of the Periodic Table (oxygen).', 'Y 屬於週期表第 VI 族（氧）。'],
      ['XY is a giant ionic compound (MgO) with a very high melting point.', 'XY 是具極高熔點的巨型離子化合物（MgO）。'],
      ['An atom of X has a greater relative atomic mass than an atom of Y.', 'X 的相對原子質量大於 Y。']
    ],
    '"Alkaline earth metal" = Group II (2 outer e⁻), and "Period 3" = 3 occupied shells! Thus X is Magnesium with electronic arrangement 2, 8, 2 (2, 2 is Beryllium in Period 2!). To form 1:1 MgY, Y²⁻ must be Group VI in Period 2 = Oxygen (2, 6).',
    '「鹼土金屬」即第 II 族，配「第 3 週期（3 層電子殼）」鎖定 X 為鎂 Mg，電子排佈應為 2, 8, 2（2, 2 是第 2 週期的鈹 Be！）；生成 1:1 的 MgO 故 Y 為第 VI 族的氧。'
  ),
  ppQ(
    'w2_2_dse07', 2, ['2-2'], 1, true,
    'Adapted from HKDSE 2018 ISC Paper 1 Q3 & 2023 Paper 1B Q1(a)',
    '改編自 HKDSE 2018 ISC Paper 1 Q3 及 2023 Paper 1B Q1(a)',
    '2-2 • Group Names & Laboratory Storage of Alkali Metals', '2-2 • 族的專有名稱與鹼金屬的實驗室貯存方法',
    'Which row correctly states the family name of Group II elements, how reactive Group I metals (sodium/potassium) are stored in school laboratories, and which Group I metal is LESS reactive than potassium?',
    '下列哪項正確指出第 II 族元素的專有名稱、實驗室貯存鉀／鈉的方法，以及哪種第 I 族金屬活性「低於」鉀？',
    'Group II: Alkaline earth metals | Stored under paraffin oil | Lithium or Sodium is less reactive than Potassium',
    '第 II 族：鹼土金屬 ｜ 浸於石蠟油中貯存 ｜ 鋰或鈉的活性低於鉀',
    [
      ['Group II: Alkali metals | Stored under cold water | Rubidium is less reactive than Potassium', '第 II 族：鹼金屬 ｜ 浸於冷水中貯存 ｜ 銣的活性低於鉀'],
      ['Group II: Halogens | Stored in airtight oxygen jars | Caesium is less reactive than Potassium', '第 II 族：鹵素 ｜ 存於純氧瓶內 ｜ 銫的活性低於鉀'],
      ['Group II: Alkaline earth metals | Stored in dilute hydrochloric acid | Caesium is less reactive', '第 II 族：鹼土金屬 ｜ 浸於稀鹽酸中 ｜ 銫的活性低於鉀']
    ],
    'Group I = alkali metals, Group II = alkaline earth metals, Group VII = halogens, Group 0 = noble gases. Potassium and sodium are stored under paraffin oil to exclude oxygen and moisture in air; Group I reactivity increases down the group (Li < Na < K < Rb < Cs).',
    '第 I 族稱鹼金屬、第 II 族稱鹼土金屬；鉀和鈉須浸在石蠟油（paraffin oil）下隔絕空氣中的氧氣和水汽；第 I 族活性向下遞增，故位於鉀上方的鋰和鈉活性較低。'
  ),
  ppQ(
    'w2_2_ce01', 2, ['2-2'], 1, false,
    'Adapted from HKCEE 1996 Paper 2 Q1 & 1997 Paper 2 Q1',
    '改編自 HKCEE 1996 Paper 2 Q1 及 1997 Paper 2 Q1',
    '2-2 • Exact Reason Why Elements in the Same Group React Similarly', '2-2 • 同族元素具有相似化學性質的精確原因',
    'Calcium and strontium exhibit similar chemical properties because their atoms have:',
    '鈣（Ca）和鍶（Sr）具有相似的化學性質，原因是它們的原子具有：',
    'The same number of electrons in their outermost shells.',
    '相同數目的最外層電子（outermost shell electrons）。',
    [
      ['The same electronic arrangement.', '完全相同的電子排佈（electronic arrangement）。'],
      ['The same number of occupied electron shells.', '相同數目的被佔用電子層。'],
      ['The same atomic structure and mass number.', '相同的原子結構及質量數。']
    ],
    'Classic wording trap! Ca (2,8,8,2) and Sr (2,8,18,8,2) do NOT have the "same electronic arrangement" or same number of shells—they only have the SAME NUMBER OF OUTERMOST SHELL ELECTRONS (2)!',
    '必考字眼陷阱！Ca（2,8,8,2）與 Sr（2,8,18,8,2）的「電子排佈」及「電子層數」並不相同——它們只是「最外層電子數目相同（皆為 2）」！'
  ),
  ppQ(
    'w2_2_ce02', 2, ['2-2'], 2, false,
    'Adapted from HKCEE 2003 Paper 2 Q1 & 2004 Paper 1 Q9(a)(iii) (elements modified)',
    '改編自 HKCEE 2003 Paper 2 Q1 及 2004 Paper 1 Q9(a)(iii)',
    '2-2 • Most Vigorous Reaction Pair Between Group I and Group VII', '2-2 • 第 I 族與第 VII 族之間反應最劇烈的元素組合',
    'Among Group I metals (lithium, sodium, rubidium) and Group VII halogens (fluorine, bromine, iodine), which pair reacts with each other MOST vigorously?',
    '在第 I 族金屬（鋰、鈉、銣）與第 VII 族鹵素（氟、溴、碘）之中，哪對元素互相反應時「最為劇烈」？',
    'Rubidium and Fluorine', '銣（rubidium）與 氟（fluorine）',
    [
      ['Rubidium and Iodine', '銣（rubidium）與 碘（iodine）'],
      ['Lithium and Fluorine', '鋰（lithium）與 氟（fluorine）'],
      ['Lithium and Iodine', '鋰（lithium）與 碘（iodine）']
    ],
    'Group I metal reactivity INCREASES down the group (Li < Na < K < Rb, loses e⁻ most readily at bottom), whereas Group VII non-metal reactivity DECREASES down the group (F₂ > Cl₂ > Br₂ > I₂, gains e⁻ most readily at top)! Thus bottom-most Group I (Rb) + top-most Group VII (F₂) is most violent!',
    '第 I 族越向下越活潑（銣最易失電子），第 VII 族則越向上越活潑（氟最易搶電子）！一底一頂配對（銣＋氟）反應最劇烈！'
  ),
  ppQ(
    'w2_2_ce03', 2, ['2-2'], 3, false,
    'Adapted from HKCEE 2004 Paper 2 Q2',
    '改編自 HKCEE 2004 Paper 2 Q2',
    '2-2 • Three Consecutive Elements X, Y, Z Across a Period Boundary', '2-2 • 原子序連續三個元素 X、Y、Z 跨週期推理',
    'X, Y, and Z are three consecutive elements in increasing order of atomic number (Z_X, Z_X + 1, Z_X + 2). X forms a stable anion X⁻, while Z forms a stable cation Z⁺. Which statement about X, Y, and Z is CORRECT?',
    'X、Y 和 Z 是週期表中按原子序連續排列的三種元素。已知 X 能形成穩定陰離子 X⁻，而 Z 能形成穩定陽離子 Z⁺。下列哪項關於 X、Y 和 Z 的陳述正確？',
    'X⁻ and Z⁺ have the exact same electronic arrangement (isoelectronic with noble gas Y).',
    'X⁻ 與 Z⁺ 具有完全相同的電子排佈（與中間的貴氣體 Y 電子數相同）。',
    [
      ['X, Y, and Z all belong to the same period of the Periodic Table.', 'X、Y 和 Z 三者位於週期表的同一週期。'],
      ['Both X and Z are good electrical conductors at room temperature.', 'X 和 Z 在常溫下均為良導體。'],
      ['Y reacts vigorously with Z to form an ionic solid.', 'Y 能與 Z 劇烈反應生成離子固體。']
    ],
    'Example: X = F (Z=9, Group VII, Period 2), Y = Ne (Z=10, Group 0, Period 2), Z = Na (Z=11, Group I, Period 3)! Z starts a NEW period (so not same period), X is a non-metal insulator, Y is an inert noble gas, and both F⁻ (2,8) and Na⁺ (2,8) have the exact same electronic arrangement!',
    '代入實例即明：X 為氟（Z=9，第 2 週期）、Y 為氖（Z=10，第 0 族貴氣體）、Z 為鈉（Z=11，跨入第 3 週期）！X⁻（2,8）與 Z⁺（2,8）電子排佈完全相同！'
  ),
  ppQ(
    'w2_2_ce04', 2, ['2-2'], 2, false,
    'Adapted from HKCEE 2006 Paper 2 Q2 & 2009 Paper 2 Q18',
    '改編自 HKCEE 2006 Paper 2 Q2 及 2009 Paper 2 Q18',
    '2-2 • Periodic Table Ordering & Group Trends Myths', '2-2 • 週期表排列原則與各族趨勢綜合判斷',
    'Which of the following statements concerning the modern Periodic Table are CORRECT?\n(1) Elements are arranged in ascending order of atomic number (number of protons).\n(2) All Group 0 elements exist as gases at room temperature and pressure.\n(3) For every group in the Periodic Table, the lower an element is located, the more reactive it is.',
    '下列哪些有關現代週期表的陳述正確？\n(1) 元素按原子序（質子數）由小至大依次排列。\n(2) 所有第 0 族元素在常溫常壓下均以氣態存在。\n(3) 在週期表每一族中，位置越低的元素化學活性必定越高。',
    '(1) and (2) only', '只有 (1) 和 (2)',
    [
      ['(1) only', '只有 (1)'],
      ['(1) and (3) only', '只有 (1) 和 (3)'],
      ['(2) and (3) only', '只有 (2) 和 (3)']
    ],
    '(1) Ascending atomic number (NOT neutron number or R.A.M.!); (2) All noble gases (He, Ne, Ar, Kr, Xe, Rn) are gases at r.t.p.; (3) is FALSE because Group VII reactivity DECREASES down the group (and Group 0 is unreactive)!',
    '(1) 現代週期表按原子序排列（非相對原子質量或中子數）；(2) 第 0 族全為氣體；(3) 錯誤，因為第 VII 族鹵素越向下活性越低！'
  ),
  ppQ(
    'w2_2_ce05', 2, ['2-2'], 2, false,
    'Adapted from HKCEE 2008 Paper 2 Q2 (modified to Group VII halogens)',
    '改編自 HKCEE 2008 Paper 2 Q2（改為同族原子序差值推算）',
    '2-2 • Atomic Number Difference Between Elements in the Same Group', '2-2 • 同族元素之間的原子序差值規律',
    'J and Q are two alkaline earth metals (Group II) in the Periodic Table. If the atomic number of J is x (where x ≥ 12), then the atomic number of Q could be:',
    'J 和 Q 是週期表中兩種鹼土金屬（第 II 族）。若 J 的原子序為 x（其中 x ≥ 12），則 Q 的原子序可能是：',
    'x + 18 (or x + 8)', 'x + 18（或 x + 8）',
    [
      ['x + 10', 'x + 10'],
      ['x + 14', 'x + 14'],
      ['x − 6', 'x − 6']
    ],
    'Group II atomic numbers are Be (4), Mg (12), Ca (20), Sr (38), Ba (56)—consecutive differences down the group are +8, +8, +18, +18, +32! For Mg (x = 12), Sr is 38 = x + 26, Ca is 20 = x + 8; for Ca (x = 20), Sr is 38 = x + 18!',
    '第 II 族原子序依次為 Be(4)、Mg(12)、Ca(20)、Sr(38)、Ba(56)，相鄰週期原子序相差 8、8、18、18、32！當 J 為 Ca(20) 時，下一週期的 Sr(38) 正好是 x + 18！'
  ),
  ppQ(
    'w2_2_ce06', 2, ['2-2'], 2, false,
    'Adapted from HKCEE 2009 Paper 2 Q1 (ions modified)',
    '改編自 HKCEE 2009 Paper 2 Q1（離子電子排佈已改動）',
    '2-2 • Finding Elements in the Same Period from Ion Configurations', '2-2 • 由離子的電子排佈反推哪些「元素」處於同一週期',
    'The electronic arrangements of three chemical species are shown below:\n• Atom W: 2, 8, 2\n• Cation X⁺: 2, 8, 8\n• Anion Y²⁻: 2, 8, 8\nWhich of the ELEMENTS W, X, and Y belong to the SAME period of the Periodic Table?',
    '以下為三種化學物種的電子排佈：\n• 原子 W：2, 8, 2\n• 陽離子 X⁺：2, 8, 8\n• 陰離子 Y²⁻：2, 8, 8\n就原本的「電中性元素原子」而言，W、X 和 Y 之中哪些位於週期表的「同一週期」？',
    'W and Y only', '只有 W 和 Y',
    [
      ['X and Y only', '只有 X 和 Y'],
      ['W and X only', '只有 W 和 X'],
      ['W, X, and Y', 'W、X 和 Y 皆同週期']
    ],
    'Restore each ion back to its NEUTRAL ATOM first! W atom = 2,8,2 (3 shells ➔ Period 3); X⁺ = 2,8,8 means neutral X atom = 2,8,8,1 (4 shells ➔ Period 4!); Y²⁻ = 2,8,8 means neutral Y atom = 2,8,6 (3 shells ➔ Period 3!). Thus W (Mg) and Y (S) are both in Period 3!',
    '超常錯陷阱！切勿直接看離子層數，必須先「還原成電中性原子」：W 原子為 2,8,2（第 3 週期）；X⁺ 得回 1 粒電子原為 2,8,8,1（第 4 週期！）；Y²⁻ 減去 2 粒電子原為 2,8,6（第 3 週期）！故只有 W 和 Y 同屬第 3 週期！'
  ),
  ppQ(
    'w2_2_ce07', 2, ['2-2'], 2, false,
    'Adapted from HKCEE 2010 Paper 2 Q3 & 2007 Paper 2 Q3',
    '改編自 HKCEE 2010 Paper 2 Q3 及 2007 Paper 2 Q3',
    '2-2 • Deducing Element X from X²⁺ (2,8,8) & Properties of XCO₃', '2-2 • 由 X²⁺ (2,8,8) 推斷元素位置及其碳酸鹽性質',
    'Cation X²⁺ has an electronic arrangement of 2, 8, 8. Which statement concerning element X and its carbonate (XCO₃) is INCORRECT?',
    '陽離子 X²⁺ 的電子排佈為 2, 8, 8。下列哪項有關元素 X 及其碳酸鹽（XCO₃）的陳述「不正確」？',
    'The carbonate of X dissolves readily in pure water to form a clear solution.',
    'X 的碳酸鹽易溶於純水中形成清澈溶液。',
    [
      ['Element X belongs to Period 4 and Group II of the Periodic Table.', '元素 X 位於週期表第 4 週期及第 II 族。'],
      ['The carbonate of X is a white solid that decomposes on strong heating.', 'X 的碳酸鹽是白色固體，受強熱時會熱分解。'],
      ['The carbonate of X gives a brick-red flame in a flame test.', 'X 的碳酸鹽在焰色試驗中呈現磚紅色火焰。']
    ],
    'X²⁺ = 2,8,8 ➔ neutral atom X = 2,8,8,2 (Z = 20, Calcium — Period 4, Group II). Its carbonate is CaCO₃, which is a white solid, gives a brick-red flame, decomposes on heating, and is INSOLUBLE in pure water!',
    'X²⁺ (2,8,8) 還原為原子 X 即 2,8,8,2（鈣 Ca，第 4 週期第 II 族）；其碳酸鹽為碳酸鈣 CaCO₃，屬白色固體、焰色磚紅、強熱分解，但「不溶於純水」！'
  ),
  ppQ(
    'w2_2_ce08', 2, ['2-2'], 3, false,
    'Adapted from HKCEE 2011 Paper 2 Q31',
    '改編自 HKCEE 2011 Paper 2 Q31',
    '2-2 • Cross-Grid Periodic Deduction from Isoelectronic Ions', '2-2 • 由等電子離子進行週期與族的交叉定位推理',
    'X, Y, and Z are three different elements. X²⁺ ion, Y⁻ ion, and an argon atom (2, 8, 8) all have the exact same electronic arrangement. Element Z belongs to the SAME period as X and the SAME group as Y. What is Z?',
    'X、Y 和 Z 是三種不同元素。已知 X²⁺ 離子、Y⁻ 離子與氬原子（2, 8, 8）具有完全相同的電子排佈。若 Z 與 X 同一週期，且與 Y 同一族，則 Z 是甚麼元素？',
    'Bromine (Br)', '溴（Br）',
    [
      ['Chlorine (Cl)', '氯（Cl）'],
      ['Calcium (Ca)', '鈣（Ca）'],
      ['Magnesium (Mg)', '鎂（Mg）']
    ],
    'Argon = 2,8,8 (18 e⁻). X²⁺ = 2,8,8 ➔ neutral X = 2,8,8,2 (Ca, Period 4!). Y⁻ = 2,8,8 ➔ neutral Y = 2,8,7 (Cl, Group VII!). Element Z in Period 4 and Group VII has electronic arrangement 2,8,18,7 = Bromine (Br)!',
    'Ar 為 2,8,8：X²⁺ 還原為 X 原子是 2,8,8,2（Ca，位於「第 4 週期」）；Y⁻ 還原為 Y 原子是 2,8,7（Cl，位於「第 VII 族」）。位於第 4 週期兼第 VII 族的元素 Z 即為「溴（Br）」！'
  ),
  ppQ(
    'w2_2_ce09', 2, ['2-2'], 2, false,
    'Adapted from HKCEE 2007 Paper 2 Q32 & 1986 Paper 2 Q48 (Astatine At)',
    '改編自 HKCEE 2007 Paper 2 Q32 及 1986 Paper 2 Q48（砹 At 的性質預測）',
    '2-2 • Predicting Properties of Unfamiliar Halogen Astatine (At)', '2-2 • 預測陌生第 VII 族底部元素砹（At）的性質',
    'Astatine (At) is a halogen below iodine in Group VII (Period 6) of the Periodic Table. Based on group trends, which prediction about astatine is CORRECT?',
    '砹（At）在週期表第 VII 族位於碘的下方（第 6 週期）。根據族趨勢，下列哪項有關砹的預測正確？',
    'It exists as a dark solid of diatomic At₂ molecules at r.t.p. and is soluble in organic solvents like heptane.',
    '它在常溫常壓下為由雙原子分子 At₂ 組成的深色固體，且可溶於庚烷等有機溶劑。',
    [
      ['It gains electrons more readily (more reactive) than chlorine and bromine.', '它比氯和溴更容易奪取電子（活性更高）。'],
      ['It reacts with potassium to form an ionic compound with formula K₂At.', '它與鉀反應生成化學式為 K₂At 的離子化合物。'],
      ['It is a colourless gas that dissolves readily in water.', '它是極易溶於水的無色氣體。']
    ],
    'Down Group VII (F₂ pale yellow gas ➔ Cl₂ greenish-yellow gas ➔ Br₂ reddish-brown liquid ➔ I₂ black solid ➔ At₂ black solid), colour darkens, m.p./b.p. rises, reactivity DECREASES, water solubility drops while solubility in organic solvents stays good, and potassium salt is KAt (1:1)!',
    '沿第 VII 族向下：顏色變深、沸點升高（I₂ 以下為深色固體）、雙原子分子可溶於有機溶劑、奪電子能力減弱，且與 K⁺ 生成 1:1 的 KAt（非 K₂At）！'
  ),
  ppQ(
    'w2_2_ce10', 2, ['2-2'], 2, false,
    'Adapted from HKCEE 2001 Paper 1 Q8(a)(iv) (PP 2 SQ4 — Xenon balloon)',
    '改編自 HKCEE 2001 Paper 1 Q8(a)(iv)（PP 2 SQ4 — 氙氣球密度推理）',
    '2-2 • Releasing a Balloon Filled with Noble Gas Xenon (Xe)', '2-2 • 從高塔釋放充有貴氣體氙（Xe）氣球的現象',
    'Helium balloons float rapidly into the sky. Given relative atomic masses N = 14.0, O = 16.0, and Xe = 131.3, what happens if a thin rubber balloon filled with Group 0 gas xenon (Xe) is released from the top of a tower, and why?',
    '氦氣球會迅速升上天空。已知相對原子質量 N = 14.0、O = 16.0、Xe = 131.3，若從高塔頂釋放一個充滿第 0 族氙氣（Xe）的氣球，會有何現象及原因？',
    'The balloon falls straight to the ground because xenon gas is much denser than air.',
    '氣球會直接下墜落地面，因為氙氣的密度遠高於空氣。',
    [
      ['The balloon floats upward just like helium because all Group 0 noble gases are lighter than air.', '氣球會像氦氣球一樣升空，因為所有第 0 族貴氣體均比空氣輕。'],
      ['The balloon explodes upon contact with oxygen in air.', '氣球接觸空氣中的氧氣時會發生爆炸。'],
      ['The balloon hovers stationary in mid-air because xenon has the same density as nitrogen.', '氣球會懸浮在半空不動，因為氙與氮氣密度相同。']
    ],
    'Density of gases at the same T & P is proportional to molar mass: Xe (131.3) is more than 4 times heavier than air (~28.8 from N₂ = 28, O₂ = 32), so a xenon balloon sinks rapidly! Not all noble gases float!',
    '並非所有貴氣體都比空氣輕！同溫同壓下氣體密度與式量成正比：單原子 Xe（131.3）遠重於空氣（N₂ = 28、O₂ = 32），故氙氣球會迅速下沉墜地！'
  ),
  ppQ(
    'w2_2_ce11', 2, ['2-2'], 1, false,
    'Adapted from HKCEE 2011 Paper 2 Q9',
    '改編自 HKCEE 2011 Paper 2 Q9',
    '2-2 • Conversion of a Halogen Atom into a Halide Ion', '2-2 • 鹵素原子轉化為鹵離子時的電子層與核電荷',
    'Which statement concerning the conversion of a bromine atom (Br, 2,8,18,7) into a bromide ion (Br⁻, 2,8,18,8) is CORRECT?',
    '下列哪項有關一個溴原子（Br，2,8,18,7）轉化為一粒溴離子（Br⁻，2,8,18,8）的陳述正確？',
    'It involves gaining one electron, while both the nuclear charge (atomic number) and number of occupied electron shells remain unchanged.',
    '過程中獲得 1 粒電子，而核電荷（質子數）及被佔用的電子層數目均保持不變。',
    [
      ['The atomic number of bromine increases by 1 to match krypton.', '溴的原子序會增加 1 變成氪。'],
      ['The number of occupied electron shells increases from 4 to 5.', '被佔用的電子層數目由 4 層增加至 5 層。'],
      ['The number of occupied electron shells decreases from 4 to 3.', '被佔用的電子層數目由 4 層減少至 3 層。']
    ],
    'Gaining 1 electron fills the existing 4th shell from 7 to 8 electrons (still 4 occupied shells, and protons = 35 stays constant!). (Note: In contrast, a metal atom like Na 2,8,1 losing 1 e⁻ to Na⁺ 2,8 DOES lose 1 occupied shell!)',
    '非金屬原子獲電子進入原有的最外電子層（第 4 層由 7 變 8），故電子層數維持 4 層不變，原子核內質子數亦不變！（相反金屬原子如 Na 變 Na⁺ 則會少一層電子殼）。'
  ),

  // ==================== STAGE 2-3: IONIC & METALLIC BONDING / MIGRATION (18 STATIC) ====================
  ppQ(
    'w2_3_dse01', 2, ['2-3'], 1, true,
    'Adapted from HKDSE 2013 Paper 1A Q4 (metal modified to Gallium Ga / Yttrium Y)',
    '改編自 HKDSE 2013 Paper 1A Q4（金屬離子已改為釔 Y³⁺）',
    '2-3 • Deducing Ionic Formula from Polyatomic Ion Charges', '2-3 • 由已知硝酸鹽化學式推算磷酸鹽及硫酸鹽化學式',
    'Yttrium (Y) is a metal that forms only one simple cation in its compounds. Given that the chemical formula of yttrium nitrate is Y(NO₃)₃, what are the chemical formulae of yttrium phosphate and yttrium sulphate?',
    '金屬釔（Y）在化合物中只形成一種簡單陽離子。已知硝酸釔的化學式為 Y(NO₃)₃，則磷酸釔及硫酸釔的化學式分別是甚麼？',
    'Yttrium phosphate: YPO₄ | Yttrium sulphate: Y₂(SO₄)₃',
    '磷酸釔：YPO₄ ｜ 硫酸釔：Y₂(SO₄)₃',
    [
      ['Yttrium phosphate: Y₂(PO₄)₃ | Yttrium sulphate: YSO₄', '磷酸釔：Y₂(PO₄)₃ ｜ 硫酸釔：YSO₄'],
      ['Yttrium phosphate: Y(PO₄)₃ | Yttrium sulphate: Y₂(SO₄)₃', '磷酸釔：Y(PO₄)₃ ｜ 硫酸釔：Y₂(SO₄)₃'],
      ['Yttrium phosphate: Y₃(PO₄)₂ | Yttrium sulphate: Y(SO₄)₃', '磷酸釔：Y₃(PO₄)₂ ｜ 硫酸釔：Y(SO₄)₃']
    ],
    'Since nitrate is NO₃⁻ (−1), Y(NO₃)₃ means yttrium forms Y³⁺ (+3). Combining Y³⁺ with phosphate PO₄³⁻ (−3) gives 1:1 YPO₄; combining Y³⁺ with sulphate SO₄²⁻ (−2) gives Y₂(SO₄)₃!',
    'NO₃⁻ 帶 −1 電荷，由 Y(NO₃)₃ 可知陽離子為 Y³⁺；配磷酸根 PO₄³⁻（−3）得 1:1 的 YPO₄，配硫酸根 SO₄²⁻（−2）得 Y₂(SO₄)₃！'
  ),
  ppQ(
    'w2_3_dse02', 2, ['2-3'], 1, true,
    'Adapted from HKDSE 2015 Paper 1A Q3 (formula modified to Q₃R₂ / Q₂R)',
    '改編自 HKDSE 2015 Paper 1A Q3',
    '2-3 • Deducing Periodic Group from Ionic Compound Formula Q₃R₂', '2-3 • 由離子化合物化學式 Q₃R₂ 反推非金屬所屬族數',
    'Element Q belongs to Group II of the Periodic Table. It reacts with non-metal element R to form an ionic compound with chemical formula Q₃R₂. Which group of the Periodic Table does R belong to?',
    '元素 Q 屬於週期表第 II 族，與非金屬元素 R 化合生成化學式為 Q₃R₂ 的離子化合物。元素 R 屬於週期表哪一族？',
    'Group V', '第 V 族',
    [
      ['Group III', '第 III 族'],
      ['Group VI', '第 VI 族'],
      ['Group VII', '第 VII 族']
    ],
    'Group II element Q forms Q²⁺ ions. Three Q²⁺ ions contribute a total charge of +6, so two R anions must carry −6 in total ➔ each R ion is R³⁻! Gaining 3 electrons to reach an octet means R has 8 − 3 = 5 outermost electrons (Group V, e.g. Mg₃N₂)!',
    '第 II 族 Q 形成 Q²⁺，3 粒 Q²⁺ 合共帶 +6 電荷，故 2 粒 R 陰離子須帶 −6 電荷，即每粒為 R³⁻；需獲得 3 粒電子達八隅體代表 R 原有 8 − 3 = 5 粒最外層電子（第 V 族，如氮化鎂 Mg₃N₂）！'
  ),
  ppQ(
    'w2_3_dse03', 2, ['2-3'], 2, true,
    'Adapted from HKDSE 2016 Paper 1A Q2 (compound modified to sodium sulphide Na₂S)',
    '改編自 HKDSE 2016 Paper 1A Q2（化合物改為硫化鈉 Na₂S 電子圖）',
    '2-3 • Electron Diagram Conventions for Ionic Compounds', '2-3 • 繪畫離子化合物電子圖（只顯示最外層）的規範',
    'Refer to the four electron diagrams W, X, Y, and Z (showing outermost shell electrons only) for sodium sulphide. Which diagram is CORRECT?',
    '參考圖中四幅代表硫化鈉（只顯示最外層電子）的電子圖 W、X、Y 和 Z，哪一幅完全正確？',
    'Diagram Y: 2 [Na]⁺ (no outer dots shown) and [S with 8 outer e⁻]²⁻ in square brackets with charges',
    '圖 Y：兩個無外層黑點的 [Na]⁺ 及一個含 8 粒最外層電子的 [S]²⁻（均加方括號及電荷）',
    [
      ['Diagram W: covalent sharing of electron pairs between Na and S without charges', '圖 W：Na 與 S 共用電子對（無方括號及電荷，誤畫成共價鍵）'],
      ['Diagram X: only one [Na]⁺ paired with [S]⁻', '圖 X：只有一個 [Na]⁺ 配一個 [S]⁻（離子比例及電荷錯誤）'],
      ['Diagram Z: [Na with 8 outer dots]²⁺ and 2 [S]⁻', '圖 Z：正負電荷與化學計量係數完全顛倒']
    ],
    'Sodium (2,8,1) loses its 1 outer valence electron to form [Na]⁺ (outermost shell shown empty in simplified valence notation, or [2,8]⁺), and two Na atoms transfer 2 electrons to S (2,8,6) to form [S with 8 outer e⁻]²⁻!',
    '離子化合物電子圖必備三要素：(1) 方括號 [ ]、(2) 右上角準確電荷（Na⁺ 及 S²⁻）、(3) 正確係數 2 [Na]⁺ 配 1 個滿 8 粒最外層電子的 [S]²⁻（切忌畫成重疊圓圈共用電子）！',
    { diagramId: 'diag_w2_ionic_ed' }
  ),
  ppQ(
    'w2_3_dse04', 2, ['2-3'], 3, true,
    'Adapted from HKDSE 2016 Paper 1A Q20 (heavy Group IV metal Sn / Pb shell trap)',
    '改編自 HKDSE 2016 Paper 1A Q20（考評局近半考生答錯的 Pb / Pb²⁺ 電子層陷阱！）',
    '2-3 • Occupied Electron Shells in Lead Atom Pb vs Pb²⁺ Ion', '2-3 • 鉛原子 Pb 與鉛(II) 離子 Pb²⁺ 的被佔用電子層數目陷阱',
    'Lead (Pb) is a Group IV element in Period 6 of the Periodic Table (having 4 electrons in its 6th outermost shell) and forms stable Pb²⁺ ions. Which statements are CORRECT?\n(1) Converting Pb²⁺ ion back into a Pb atom involves gaining electrons.\n(2) Both a Pb atom and a Pb²⁺ ion have the exact same number of protons.\n(3) Both a Pb atom and a Pb²⁺ ion have the exact same number of occupied electron shells.',
    '鉛（Pb）是週期表第 6 週期第 IV 族元素（最外第 6 層有 4 粒電子），能形成穩定的 Pb²⁺ 離子。下列哪些陳述正確？\n(1) 由 Pb²⁺ 離子變回 Pb 原子涉及獲得電子。\n(2) Pb 原子與 Pb²⁺ 離子具有相同數目的質子。\n(3) Pb 原子與 Pb²⁺ 離子具有相同數目的被佔用電子層。',
    '(1), (2) and (3)', '(1)、(2) 和 (3) 全部正確',
    [
      ['(1) and (2) only', '只有 (1) 和 (2)'],
      ['(1) and (3) only', '只有 (1) 和 (3)'],
      ['(2) and (3) only', '只有 (2) 和 (3)']
    ],
    'HKEAA 2016 super-trap (nearly 50% of candidates missed statement 3!): A Group IV Pb atom has FOUR electrons in its 6th outermost shell! Losing ONLY TWO electrons to become Pb²⁺ STILL leaves 2 electrons occupying that 6th shell—so both Pb and Pb²⁺ have 6 occupied electron shells!',
    '2016 DSE 超高殺傷力陷阱（當年近半考生誤選 A 漏選 3）！Pb 屬第 IV 族，最外第 6 層原有 4 粒電子；只失去 2 粒電子變成 Pb²⁺ 後，第 6 層「仍然餘下 2 粒電子」！因此 Pb 與 Pb²⁺ 的被佔用電子層數同為 6 層！'
  ),
  ppQ(
    'w2_3_dse05', 2, ['2-3'], 2, true,
    'Adapted from HKDSE 2017 Paper 1A Q1 & HKCEE 1999 Paper 2 Q19 (formula swapped)',
    '改編自 HKDSE 2017 Paper 1A Q1 及 HKCEE 1999 Paper 2 Q19',
    '2-3 • Isoelectronic Cation & Anion in Ionic Compound X₂Y', '2-3 • 陽離子與陰離子具相同電子排佈的化合物 X₂Y',
    'Elements X and Y form an ionic compound with chemical formula X₂Y. If the cation of X and the anion of Y have the EXACT SAME electronic arrangement, which compound could X₂Y be?',
    '元素 X 與 Y 化合生成化學式為 X₂Y 的離子化合物。若 X 的陽離子與 Y 的陰離子具有「完全相同的電子排佈」，該化合物可能是：',
    'Potassium sulphide, K₂S (or Sodium oxide, Na₂O)',
    '硫化鉀 K₂S（或氧化鈉 Na₂O）',
    [
      ['Lithium oxide, Li₂O', '氧化鋰 Li₂O'],
      ['Potassium oxide, K₂O', '氧化鉀 K₂O'],
      ['Magnesium fluoride, MgF₂', '氟化鎂 MgF₂']
    ],
    'Check each ion’s electronic arrangement! In K₂S: K⁺ is 2,8,8 and S²⁻ is ALSO 2,8,8 (and in Na₂O, both Na⁺ and O²⁻ are 2,8)! Trap: In Li₂O, Li⁺ is 2 whereas O²⁻ is 2,8 (NOT the same!); in K₂O, K⁺ is 2,8,8 whereas O²⁻ is 2,8; MgF₂ has formula XY₂, not X₂Y!',
    '逐一核對電子排佈！在 K₂S 中，K⁺ 為 2,8,8 而 S²⁻ 亦為 2,8,8，兩者完全相同！小心三大陷阱：Li₂O 中 Li⁺ 為 2 而 O²⁻ 為 2,8（不同！）；K₂O 中 K⁺ 為 2,8,8 而 O²⁻ 為 2,8（不同！）；MgF₂ 化學式為 XY₂ 而非 X₂Y！'
  ),
  ppQ(
    'w2_3_dse06', 2, ['2-3'], 2, true,
    'Adapted from HKDSE 2019 Paper 1A Q2 (electrolyte vs non-electrolyte solvent trap)',
    '改編自 HKDSE 2019 Paper 1A Q2（電解質濕潤液 vs 乙醇斷路陷阱）',
    '2-3 • Ion Migration Experiment: Role of Supporting Electrolyte X', '2-3 • 離子遷移實驗：濕潤濾紙液體 X 必須為電解質',
    'Refer to the ion-migration set-up where Electrode P is negative (−) and Electrode Q is positive (+). Solid Na₂Cr₂O₇(s) is placed near P and solid KMnO₄(s) is placed near Q on a filter paper strip moistened with liquid X. What is observed after closing the d.c. circuit?',
    '參考離子遷移實驗裝置（電極 P 為負極 −，電極 Q 為正極 +）：在沾有液體 X 的濾紙條上，靠近 P 處放一小粒 Na₂Cr₂O₇(s)，靠近 Q 處放一小粒 KMnO₄(s)。接通直流電源一段時間後有何觀察？',
    'If X is dilute H₂SO₄(aq), an orange patch migrates from Na₂Cr₂O₇ towards positive electrode Q (+).',
    '若液體 X 是稀硫酸 H₂SO₄(aq)，會有一團橙色斑點由 Na₂Cr₂O₇ 向正極 Q (+) 方向移動。',
    [
      ['If X is dilute H₂SO₄(aq), a purple patch migrates from KMnO₄ towards negative electrode P (−).', '若液體 X 是稀硫酸，會有一團紫色斑點由 KMnO₄ 向負極 P (−) 移動。'],
      ['If X is pure ethanol, an orange patch migrates towards positive electrode Q (+).', '若液體 X 是純乙醇，橙色斑點會向正極 Q (+) 移動。'],
      ['If X is pure ethanol, a purple patch migrates towards negative electrode P (−).', '若液體 X 是純乙醇，紫色斑點會向負極 P (−) 移動。']
    ],
    'Double trap! (1) Pure ethanol is a covalent non-electrolyte with NO mobile ions, so no current flows and ZERO migration occurs if X is ethanol! (2) With dilute H₂SO₄(aq), both orange Cr₂O₇²⁻ and purple MnO₄⁻ are ANIONS (−) and migrate towards positive electrode Q (+) (never towards negative P)!',
    '雙重陷阱！(1) 純乙醇不含自由流動離子（不導電），若用乙醇濕潤濾紙則電路不通，無定向遷移；(2) 用稀硫酸導電時，橙色 Cr₂O₇²⁻ 及紫色 MnO₄⁻ 同屬陰離子 (−)，均只會向正極 Q (+) 移動！',
    { diagramId: 'diag_w2_migration_dual' }
  ),
  ppQ(
    'w2_3_dse07', 2, ['2-3'], 2, true,
    'Adapted from HKDSE 2023 Paper 1A Q5 (electrode polarity & crystals)',
    '改編自 HKDSE 2023 Paper 1A Q5',
    '2-3 • Opposite Migration of CuSO₄(s) & KMnO₄(s) Spots', '2-3 • 硫酸銅與高錳酸鉀晶體在電場下的雙向顏色遷移',
    'In an ion-migration set-up, filter paper is moistened with Na₂SO₄(aq). Electrode P is connected to the negative (−) terminal and Electrode Q to the positive (+) terminal. A crystal of CuSO₄(s) and a crystal of KMnO₄(s) are placed at the middle line of the strip. What is observed after closing the circuit?',
    '在沾有 Na₂SO₄(aq) 的濾紙中央線上分別放上 CuSO₄(s) 晶體及 KMnO₄(s) 晶體，左方電極 P 接負極 (−)，右方電極 Q 接正極 (+)。接通直流電一段時間後有何觀察？',
    'A blue patch migrates towards negative electrode P (−), while a purple patch migrates towards positive electrode Q (+).',
    '藍色斑點移向負極 P (−)，而紫色斑點則移向正極 Q (+)。',
    [
      ['A purple patch migrates towards P (−), while a blue patch migrates towards Q (+).', '紫色斑點移向負極 P (−)，而藍色斑點移向正極 Q (+)。'],
      ['Both the blue patch and purple patch migrate towards P (−).', '藍色斑點與紫色斑點一齊移向負極 P (−)。'],
      ['Both the blue patch and purple patch migrate towards Q (+).', '藍色斑點與紫色斑點一齊移向正極 Q (+)。']
    ],
    'Blue colour comes from positively charged Cu²⁺(aq) cations ➔ attracted to negative electrode P (−). Purple colour comes from negatively charged MnO₄⁻(aq) anions ➔ attracted to positive electrode Q (+). (SO₄²⁻, K⁺, Na⁺ are all colourless!)',
    '藍色來自帶正電的銅(II) 陽離子 Cu²⁺(aq)，受吸引移向負極 P (−)；紫色來自帶負電的高錳酸根陰離子 MnO₄⁻(aq)，受吸引移向正極 Q (+)（SO₄²⁻、K⁺、Na⁺ 均為無色）！',
    { diagramId: 'diag_w2_migration_cuso4' }
  ),
  ppQ(
    'w2_3_dse08', 2, ['2-3'], 2, true,
    'Adapted from HKDSE 2019 ISC Paper 2A Q18',
    '改編自 HKDSE 2019 ISC Paper 2A Q18',
    '2-3 • Properties & Formula of Elements Forming X²⁺ (2,8,8) & Y⁻ (2,8,8)', '2-3 • 形成 X²⁺ (2,8,8) 與 Y⁻ (2,8,8) 兩元素的物理狀態與化學式陷阱',
    'Both ions X²⁺ and Y⁻ have the electronic arrangement 2, 8, 8. Which of the following statements about elements X and Y is/are CORRECT?\n(1) At room temperature and pressure, element X is a solid metal and element Y is a gas.\n(2) Elements X and Y are in the same period of the Periodic Table.\n(3) They combine to form an ionic compound with formula X₂Y.',
    '已知離子 X²⁺ 與 Y⁻ 的電子排佈均為 2, 8, 8。下列哪些有關元素 X 與 Y 的陳述正確？\n(1) 在常溫常壓下，單質 X 是固體而單質 Y 是氣體。\n(2) 元素 X 與 Y 位於週期表的同一週期。\n(3) 它們化合生成化學式為 X₂Y 的離子化合物。',
    '(1) only', '只有 (1)',
    [
      ['(2) only', '只有 (2)'],
      ['(1) and (3) only', '只有 (1) 和 (3)'],
      ['(2) and (3) only', '只有 (2) 和 (3)']
    ],
    'X²⁺ (2,8,8) ➔ X is Calcium (2,8,8,2, Period 4, solid metal); Y⁻ (2,8,8) ➔ Y is Chlorine (2,8,7, Period 3, greenish-yellow gas Cl₂). Thus (1) is TRUE; (2) is FALSE (Period 4 vs Period 3); (3) is FALSE because Ca²⁺ and Cl⁻ form XY₂ (CaCl₂), NOT X₂Y!',
    'X 是鈣 Ca（2,8,8,2，第 4 週期固態金屬），Y 是氯 Cl（2,8,7，第 3 週期黃綠色氣體 Cl₂）：故 (1) 正確、(2) 不同週期錯誤、(3) 應生成 XY₂（CaCl₂）而非 X₂Y！'
  ),
  ppQ(
    'w2_3_dse09', 2, ['2-3'], 2, true,
    'Adapted from HKDSE 2017 Paper 1B Q1(a), 2020 Paper 2 Q2(b)(i) & 2025 Paper 1B Q1(a)',
    '改編自 HKDSE 2017 P1B Q1(a)、2020 P2 Q2(b)(i) 及 2025 P1B Q1(a)',
    '2-3 • Definition of Metallic Bond & Explanation of Malleability', '2-3 • 金屬鍵的標準定義與金屬具展性／延性的微觀解釋',
    'Which statement accurately defines metallic bonding in aluminium/iron and explains why the metal is malleable and ductile?',
    '下列哪項準確描述鋁／鐵中的金屬鍵，並從結構解釋為何金屬具展性及延性？',
    'Electrostatic attraction between a giant lattice of positively charged metal ions and a "sea" of delocalised electrons; under force, layers of metal cations slide over one another without breaking the non-directional metallic bonds.',
    '金屬陽離子巨型晶格與「離域電子海」之間的靜電引力；受力時金屬陽離子層可互相滑動移位，而無方向性的離域電子仍把陽離子緊密維繫。',
    [
      ['Electrostatic attraction between metal ATOMS and shared electron pairs; covalent bonds bend easily when hammered.', '中性金屬「原子」與共用電子對之間的引力；敲擊時共價鍵容易彎曲。'],
      ['Weak van der Waals’ forces between discrete metal molecules allow layers to slide.', '獨立金屬分子之間的微弱范德華力讓各層自由滑動。'],
      ['Alternating positive and negative metal ions attract even after sliding.', '正負交替排列的金屬離子滑動後仍互相吸引。']
    ],
    'HKEAA marking must-haves: (1)Metallic bond is electrostatic attraction between POSITIVE METAL IONS / CATIONS (writing "metal atoms" loses the mark!) and DELOCALISED ELECTRONS; (2) Layers of cations slide into new positions while still held by delocalised electrons.',
    '考評局滿分必備字眼：(1) 必須寫「金屬陽離子（metal cations / positive ions）」與「離域電子（delocalised electrons）」之間的靜電引力（誤寫金屬原子扣分！）；(2) 陽離子層滑動後仍受離域電子吸引而不斷裂。'
  ),
  ppQ(
    'w2_3_ce01', 2, ['2-3'], 2, false,
    'Adapted from HKCEE 1988 Paper 2 Q17 & Edexcel IAL May 2023 Q11 (PP 2 Q42 & Q131)',
    '改編自 HKCEE 1988 Paper 2 Q17 及 Edexcel IAL May 2023 Q11（PP 2 Q42 及 Q131）',
    '2-3 • Green Copper(II) Chromate Crystal Migration Colours', '2-3 • 綠色鉻酸銅(II) 晶體在電場中分解遷移的雙色觀察',
    'A green crystal of copper(II) chromate (CuCrO₄) is placed at the centre of moistened filter paper connected to a 20 V d.c. supply. After several minutes, what colours appear towards the POSITIVE (+) electrode and NEGATIVE (−) electrode respectively?',
    '把一小粒綠色的鉻酸銅(II)（CuCrO₄）晶體放在濕潤濾紙中央並接通 20 V 直流電源。數分鐘後，移向「正極 (+)」與「負極 (−)」的斑點分別呈甚麼顏色？',
    'Towards positive (+) electrode: Yellow | Towards negative (−) electrode: Blue',
    '移向正極 (+)：黃色 ｜ 移向負極 (−)：藍色',
    [
      ['Towards positive (+) electrode: Blue | Towards negative (−) electrode: Yellow', '移向正極 (+)：藍色 ｜ 移向負極 (−)：黃色'],
      ['Towards positive (+) electrode: Orange | Towards negative (−) electrode: Green', '移向正極 (+)：橙色 ｜ 移向負極 (−)：綠色'],
      ['Towards positive (+) electrode: Green | Towards negative (−) electrode: Colourless', '移向正極 (+)：綠色 ｜ 移向負極 (−)：無色']
    ],
    'Green CuCrO₄ contains BLUE Cu²⁺(aq) cations (migrate to negative − electrode) and YELLOW CrO₄²⁻(aq) anions (migrate to positive + electrode)! (Note: chromate CrO₄²⁻ is YELLOW, whereas dichromate Cr₂O₇²⁻ is ORANGE!)',
    '綠色的鉻酸銅(II) 由「藍色 Cu²⁺ 陽離子」（移向負極 −）與「黃色 CrO₄²⁻ 陰離子」（移向正極 +）組成（切記鉻酸根 CrO₄²⁻ 是黃色，重鉻酸根 Cr₂O₇²⁻ 才是橙色）！'
  ),
  ppQ(
    'w2_3_ce02', 2, ['2-3'], 2, false,
    'Adapted from HKCEE 1997 Paper 1 Q6(a)(ii) & (iv) (PP 2 SQ32)',
    '改編自 HKCEE 1997 Paper 1 Q6(a)(ii) 及 (iv)（PP 2 SQ32）',
    '2-3 • Proving Colour Movement in Ion Migration is NOT Simple Diffusion', '2-3 • 證明有色離子斑點移動並非單純擴散（Diffusion）的實驗設計',
    'In an ion-migration experiment on filter paper moistened with Na₂SO₄(aq), why is Na₂SO₄(aq) used to wet the paper, and how can you prove using the same set-up that the colour movement is caused by the electric field rather than simple diffusion?',
    '在離子遷移實驗中，為何濾紙須先用 Na₂SO₄(aq) 濕潤？又應如何利用同一套儀器證明斑點向特定方向移動是由電場引起而非單純「擴散（diffusion）」？',
    'Na₂SO₄(aq) provides colourless mobile ions to conduct electricity; reverse the (+)/(−) d.c. terminals (patches reverse direction) OR repeat without switching on the power supply (patches spread evenly in all directions).',
    'Na₂SO₄(aq) 提供無色自由流動離子以導電完成電路；把電源正負極對調（有色斑點會改向相反方向移動），或不接通電源作對照（顏色只會向四周均勻緩慢擴散）。',
    [
      ['Na₂SO₄(aq) reacts with K₂Cr₂O₇ to turn blue; heat the microscope slide with a Bunsen burner.', 'Na₂SO₄ 與樣本反應變色；用本生燈加熱載玻片。'],
      ['Na₂SO₄(aq) supplies mobile electrons in water; replace filter paper with dry plastic film.', 'Na₂SO₄ 在水中提供自由電子；改用乾膠片代替濾紙。'],
      ['Na₂SO₄(aq) stops diffusion completely; add concentrated HCl to bleach the colours.', 'Na₂SO₄ 能完全阻止擴散；加濃鹽酸把顏色漂白。']
    ],
    'Simple diffusion spreads particles radially in all directions without electricity; reversing electrode polarity reverses electric migration direction immediately, proving electrostatic attraction!',
    '單純擴散在無電流下會向四方八面均勻散開；對調正負極後有色斑點立即反方向移動（或不開電源作對照），即可鐵證移動源於電場對離子的引力！'
  ),
  ppQ(
    'w2_3_ce03', 2, ['2-3'], 2, false,
    'Adapted from HKCEE 2001 Paper 2 Q23 & CIE AS May 2024 Paper 1 Q1 (PP 2 Q128)',
    '改編自 HKCEE 2001 Paper 2 Q23 及 CIE AS May 2024 Q1（PP 2 Q128）',
    '2-3 • Identifying Correct Chemical Formulae of Polyatomic Salts', '2-3 • 多原子離子鹽類化學式的正誤判斷',
    'Which of the following pairs of chemical formulae of ionic compounds is BOTH CORRECT?',
    '下列哪組離子化合物的兩個化學式「完全正確」？',
    'Ca(H₂PO₄)₂ and AgHCO₃', 'Ca(H₂PO₄)₂ 和 AgHCO₃',
    [
      ['CaH₂PO₄ and K₃PO₄', 'CaH₂PO₄ 和 K₃PO₄'],
      ['K₂HCO₃ and Zn₃(PO₄)₂', 'K₂HCO₃ 和 Zn₃(PO₄)₂'],
      ['Ag₂CO₃ and (NH₄)₂PO₄', 'Ag₂CO₃ 和 (NH₄)₂PO₄']
    ],
    'Check every ion charge carefully! Dihydrogenphosphate is H₂PO₄⁻ (−1), so with Ca²⁺ (+2) it MUST be Ca(H₂PO₄)₂ (not CaH₂PO₄)! Hydrogencarbonate is HCO₃⁻ (−1), so with Ag⁺ (+1) it is AgHCO₃ (with K⁺ it is KHCO₃, not K₂HCO₃!). Phosphate is PO₄³⁻ (−3), so ammonium phosphate is (NH₄)₃PO₄ (not subscript 2)!',
    '逐個核對電荷：H₂PO₄⁻ 帶 −1，配 Ca²⁺ 必寫括號 Ca(H₂PO₄)₂；HCO₃⁻ 帶 −1，配 Ag⁺ 為 AgHCO₃（配 K⁺ 應為 KHCO₃ 而非 K₂HCO₃）；PO₄³⁻ 帶 −3，配 NH₄⁺ (+1) 應為 (NH₄)₃PO₄！'
  ),
  ppQ(
    'w2_3_ce04', 2, ['2-3'], 2, false,
    'Adapted from HKCEE 2008 Paper 2 Q9 (ion colours modified)',
    '改編自 HKCEE 2008 Paper 2 Q9（離子顏色推理表已改動）',
    '2-3 • Deducing Individual Ion Colours from Three Salt Solutions', '2-3 • 由三杯鹽溶液顏色推理各陰陽離子的顏色',
    'Three soluble ionic compounds composed of cations Q²⁺, X⁺ and anions T²⁻, Z⁻ give the following aqueous solution colours:\n• Q²⁺T²⁻(aq): Blue\n• X⁺Z⁻(aq): Purple\n• X⁺₂T²⁻(aq): Colourless\nDeduce the colours of Q²⁺(aq), X⁺(aq), T²⁻(aq), and Z⁻(aq):',
    '由陽離子 Q²⁺、X⁺ 與陰離子 T²⁻、Z⁻ 組成的三種水溶性離子化合物，其水溶液顏色如下：\n• Q²⁺T²⁻(aq)：藍色\n• X⁺Z⁻(aq)：紫色\n• X⁺₂T²⁻(aq)：無色\n推斷 Q²⁺(aq)、X⁺(aq)、T²⁻(aq) 及 Z⁻(aq) 各自的顏色：',
    'Q²⁺: Blue | X⁺: Colourless | T²⁻: Colourless | Z⁻: Purple',
    'Q²⁺：藍色 ｜ X⁺：無色 ｜ T²⁻：無色 ｜ Z⁻：紫色',
    [
      ['Q²⁺: Colourless | X⁺: Purple | T²⁻: Blue | Z⁻: Colourless', 'Q²⁺：無色 ｜ X⁺：紫色 ｜ T²⁻：藍色 ｜ Z⁻：無色'],
      ['Q²⁺: Blue | X⁺: Purple | T²⁻: Colourless | Z⁻: Colourless', 'Q²⁺：藍色 ｜ X⁺：紫色 ｜ T²⁻：無色 ｜ Z⁻：無色'],
      ['Q²⁺: Blue | X⁺: Colourless | T²⁻: Blue | Z⁻: Purple', 'Q²⁺：藍色 ｜ X⁺：無色 ｜ T²⁻：藍色 ｜ Z⁻：紫色']
    ],
    'Start from the COLOURLESS solution X₂T(aq)! Both X⁺(aq) and T²⁻(aq) MUST be colourless (e.g. K₂SO₄). Then since QT(aq) is blue and T²⁻ is colourless, Q²⁺(aq) must be blue (e.g. Cu²⁺); since XZ(aq) is purple and X⁺ is colourless, Z⁻(aq) must be purple (e.g. MnO₄⁻)!',
    '解題突破口永遠先看「無色溶液 X₂T(aq)」——證實 X⁺ 與 T²⁻ 均為無色（如 K₂SO₄）！再代回另外兩杯：QT 為藍色故 Q²⁺ 為藍色（Cu²⁺）；XZ 為紫色故 Z⁻ 為紫色（MnO₄⁻）！'
  ),
  ppQ(
    'w2_3_ce05', 2, ['2-3'], 2, false,
    'Adapted from HKCEE 2009 Paper 2 Q29 & 2002 Paper 2 Q2',
    '改編自 HKCEE 2009 Paper 2 Q29 及 2002 Paper 2 Q2',
    '2-3 • Colours & Solubility Traps of Transition-Metal Compounds', '2-3 • 銅(II) 固體顏色及溶解度雙重迷思陷阱',
    'Evaluate the following two statements:\nStatement 1: Solid copper(II) carbonate dissolves in pure water to form a blue solution.\nStatement 2: Every solid compound containing Cu²⁺ as the only cation is blue in colour.',
    '評估以下兩項陳述的正誤：\n陳述 1：固態碳酸銅(II) 能溶於純水形成藍色溶液。\n陳述 2：所有以 Cu²⁺ 為唯一陽離子的固態化合物均呈藍色。',
    'Both Statement 1 and Statement 2 are FALSE.',
    '陳述 1 和 陳述 2「兩者皆錯誤」。',
    [
      ['Both statements are true and Statement 2 explains Statement 1.', '兩項陳述均正確，且陳述 2 解釋陳述 1。'],
      ['Statement 1 is false, while Statement 2 is true.', '陳述 1 錯誤，但陳述 2 正確。'],
      ['Statement 1 is true, while Statement 2 is false.', '陳述 1 正確，但陳述 2 錯誤。']
    ],
    'Classic double-false trap! Statement 1 is FALSE because copper(II) carbonate CuCO₃(s) is green and INSOLUBLE in water! Statement 2 is ALSO FALSE because CuCO₃(s) is green, CuO(s) is BLACK, anhydrous CuSO₄(s) is WHITE, and CuCl₂(s) is brown/green!',
    '經典「雙錯（Both False）」陷阱！陳述 1 錯在碳酸銅(II) CuCO₃(s) 根本「不溶於水」；陳述 2 亦錯在固態 CuCO₃ 是綠色、CuO 是黑色、無水 CuSO₄ 是白色，並非所有含 Cu²⁺ 的固體皆為藍色！'
  ),
  ppQ(
    'w2_3_ce06', 2, ['2-3'], 1, false,
    'Adapted from HKCEE 1992 Paper 2 Q33 & 2002 Paper 2 Q2',
    '改編自 HKCEE 1992 Paper 2 Q33 及 2002 Paper 2 Q2',
    '2-3 • Colours of Common Ions in Aqueous Solution', '2-3 • 水溶液中常見有色與無色離子的辨識',
    'Which of the following rows correctly states the colours of Fe²⁺(aq), Fe³⁺(aq), Cr³⁺(aq), Ni²⁺(aq), and Pb²⁺(aq) in aqueous solution?',
    '下列哪一項正確列出水溶液中 Fe²⁺(aq)、Fe³⁺(aq)、Cr³⁺(aq)、Ni²⁺(aq) 及 Pb²⁺(aq) 的顏色？',
    'Fe²⁺: pale green | Fe³⁺: yellow-brown | Cr³⁺: green | Ni²⁺: green | Pb²⁺: colourless',
    'Fe²⁺：淺綠 ｜ Fe³⁺：黃棕 ｜ Cr³⁺：綠 ｜ Ni²⁺：綠 ｜ Pb²⁺：無色',
    [
      ['Fe²⁺: yellow-brown | Fe³⁺: pale green | Cr³⁺: orange | Ni²⁺: blue | Pb²⁺: white', 'Fe²⁺：黃棕 ｜ Fe³⁺：淺綠 ｜ Cr³⁺：橙 ｜ Ni²⁺：藍 ｜ Pb²⁺：白色'],
      ['Fe²⁺: pale green | Fe³⁺: yellow-brown | Cr³⁺: green | Ni²⁺: pink | Pb²⁺: yellow', 'Fe²⁺：淺綠 ｜ Fe³⁺：黃棕 ｜ Cr³⁺：綠 ｜ Ni²⁺：粉紅 ｜ Pb²⁺：黃色'],
      ['Fe²⁺: colourless | Fe³⁺: red | Cr³⁺: purple | Ni²⁺: green | Pb²⁺: colourless', 'Fe²⁺：無色 ｜ Fe³⁺：紅 ｜ Cr³⁺：紫 ｜ Ni²⁺：綠 ｜ Pb²⁺：無色']
    ],
    'Watch two traps: (1) Pb²⁺(aq) (along with Zn²⁺, Al³⁺, Ca²⁺, Mg²⁺) is COLOURLESS in aqueous solution (never call a clear solution "white"!); (2) Cr³⁺(aq) and Ni²⁺(aq) are green (Co²⁺(aq) is pink, Cr₂O₇²⁻(aq) is orange).',
    '注意兩大陷阱：(1) 水溶液中 Pb²⁺(aq)（以及 Zn²⁺、Al³⁺）是「無色（colourless）」（切忌把透明無色溶液稱為白色！）；(2) Cr³⁺(aq) 與 Ni²⁺(aq) 均呈綠色（Cr₂O₇²⁻ 才是橙色，Co²⁺(aq) 為粉紅色）。'
  ),
  ppQ(
    'w2_3_ce07', 2, ['2-3'], 1, false,
    'Adapted from HKCEE 2004 Paper 2 Q1 & CIE AS Oct 2008 Q4 (PP 2 Q81 & Q124)',
    '改編自 HKCEE 2004 Paper 2 Q1 及 CIE AS Oct 2008 Q4（PP 2 Q81 及 Q124）',
    '2-3 • Counting Elements & Total Electrons in Polyatomic Ions', '2-3 • 點算多原子鹽所含元素種類及碳酸氫根總電子數',
    'How many DIFFERENT chemical elements make up solid ammonium dichromate, (NH₄)₂Cr₂O₇, and how many TOTAL electrons are present in one hydrogencarbonate ion, HCO₃⁻? (Atomic numbers: H=1, C=6, N=7, O=8, Cr=24)',
    '固態重鉻酸銨 (NH₄)₂Cr₂O₇ 共由多少種不同的化學元素組成？而一粒碳酸氫根離子 HCO₃⁻ 合共含有多少粒電子？（原子序：H=1, C=6, N=7, O=8, Cr=24）',
    '4 elements in (NH₄)₂Cr₂O₇ | 32 electrons in one HCO₃⁻ ion',
    '(NH₄)₂Cr₂O₇ 含 4 種元素 ｜ 一粒 HCO₃⁻ 含 32 粒電子',
    [
      ['5 elements in (NH₄)₂Cr₂O₇ | 31 electrons in one HCO₃⁻ ion', '(NH₄)₂Cr₂O₇ 含 5 種元素 ｜ 一粒 HCO₃⁻ 含 31 粒電子'],
      ['4 elements in (NH₄)₂Cr₂O₇ | 30 electrons in one HCO₃⁻ ion', '(NH₄)₂Cr₂O₇ 含 4 種元素 ｜ 一粒 HCO₃⁻ 含 30 粒電子'],
      ['3 elements in (NH₄)₂Cr₂O₇ | 32 electrons in one HCO₃⁻ ion', '(NH₄)₂Cr₂O₇ 含 3 種元素 ｜ 一粒 HCO₃⁻ 含 32 粒電子']
    ],
    '(NH₄)₂Cr₂O₇ consists of N, H, Cr, and O = 4 elements! In HCO₃⁻, total protons = 1 + 6 + 3(8) = 31; since the ion carries a −1 charge, total electrons = 31 + 1 = 32 electrons!',
    '(NH₄)₂Cr₂O₇ 由 N、H、Cr、O 共 4 種元素組成；HCO₃⁻ 的質子總數 = 1 + 6 + 3(8) = 31，因帶 −1 負電荷代表多 1 粒電子，故總電子數 = 31 + 1 = 32！',
    { isCalc: true }
  ),
  ppQ(
    'w2_3_ce08', 2, ['2-3'], 2, false,
    'Adapted from HKCEE 2005 Paper 1 Q6(a)(i) & 2018 Paper 1B Q1(a) (nitride electron diagram)',
    '改編自 HKCEE 2005 Paper 1 Q6(a)(i) 及 HKDSE 2018 Paper 1B Q1(a)',
    '2-3 • Formula & Electron Transfer in Alkaline Earth Metal Nitrides', '2-3 • 鹼土金屬氮化物（如氮化鈣／氮化鎂）的電子轉移與化學式',
    'When calcium (Z = 20) reacts with nitrogen (Z = 7) upon heating, ionic calcium nitride is formed. How many electrons are transferred, and what is the ratio of ions in its formula unit?',
    '當鈣（Z = 20）與氮（Z = 7）受熱反應生成離子化合物氮化鈣時，每個化學式單位涉及多少粒電子轉移及甚麼離子比例？',
    '3 Ca atoms lose 2 electrons each (6 e⁻ transferred total) to 2 N atoms, forming 3 Ca²⁺ and 2 N³⁻ ions (Ca₃N₂).',
    '每 3 個 Ca 原子各失去 2 粒電子（共轉移 6 粒電子）予 2 個 N 原子，形成 3 粒 Ca²⁺ 與 2 粒 N³⁻（Ca₃N₂）。',
    [
      ['1 Ca atom loses 2 electrons to 1 N atom, forming Ca²⁺ and N²⁻ (CaN).', '1 個 Ca 原子失去 2 粒電子予 1 個 N 原子生成 CaN。'],
      ['2 Ca atoms lose 3 electrons each to 3 N atoms, forming Ca₂N₃.', '2 個 Ca 原子各失去 3 粒電子生成 Ca₂N₃。'],
      ['Ca and N share 3 electron pairs covalently to form discrete Ca₃N₂ molecules.', 'Ca 與 N 共用電子對形成獨立的 Ca₃N₂ 共價分子。']
    ],
    'Ca (Group II, 2,8,8,2) loses 2 e⁻ to form Ca²⁺; N (Group V, 2,5) gains 3 e⁻ to form N³⁻. Lowest common multiple of 2 and 3 is 6 electrons transferred ➔ Ca₃N₂!',
    '鈣（第 II 族）失 2 粒電子成 Ca²⁺，氮（第 V 族）得 3 粒電子成 N³⁻；最小公倍數為轉移 6 粒電子，即 3 粒 Ca²⁺ 配 2 粒 N³⁻ 構成 Ca₃N₂！'
  ),
  ppQ(
    'w2_3_ce09', 2, ['2-3'], 2, false,
    'Adapted from IB HL May 2021 Q10 & HKCEE 2008 Paper 2 Q18 (PP 2 Q92 & Q121)',
    '改編自 IB HL May 2021 Q10 及 HKCEE 2008 Paper 2 Q18（PP 2 Q92 及 Q121）',
    '2-3 • Compounds Containing BOTH Ionic and Covalent Bonds', '2-3 • 同時含有「離子鍵」與「共價鍵」的化合物辨識',
    'Which of the following compounds contains BOTH ionic bonds and covalent bonds in the solid state?',
    '下列哪種化合物在固態下「同時含有離子鍵及共價鍵」？',
    'Sodium hydroxide, NaOH(s) (or Potassium nitrate, KNO₃(s))',
    '氫氧化鈉 NaOH(s)（或硝酸鉀 KNO₃(s)）',
    [
      ['Magnesium oxide, MgO(s)', '氧化鎂 MgO(s)'],
      ['Hydrogen chloride, HCl(g)', '氯化氫 HCl(g)'],
      ['Dichloromethane, CH₂Cl₂(l)', '二氯甲烷 CH₂Cl₂(l)']
    ],
    'NaOH consists of Na⁺ cations and polyatomic OH⁻ anions held by IONIC bonds, while inside each OH⁻ ion the O and H atoms are joined by a COVALENT bond! (MgO has ionic bonds only; HCl and CH₂Cl₂ have covalent bonds only.)',
    'NaOH 由 Na⁺ 與多原子離子 OH⁻ 以「離子鍵」結合，而 OH⁻ 內部的氧原子與氫原子則以「共價鍵」結合！（MgO 只有離子鍵；HCl 與 CH₂Cl₂ 只有共價鍵！）'
  )
];

// ============================================================================
// BATCH 2A PARAMETRIC FAMILIES (1 VARIANT DRAWN PER FAMILY PER BATTLE!)
// ============================================================================
export const buildWorld2AParametric = (stCode, isBoss) => {
  const gen = [];

  // ---- FAMILY 2A-1 (2-1 & BOSS): HKDSE 2018 P1B Q1 / 2021 ISC Q5 / 2024 P1B Q1 Reverse Abundance ----
  if (stCode === '2-1' || isBoss) {
    [
      ['Li', 6, '⁶Li', 7, '⁷Li', 10.0, '6.90', '⁶Li'],
      ['B', 10, '¹⁰B', 11, '¹¹B', 20.0, '10.80', '¹⁰B'],
      ['Cu', 63, '⁶³Cu', 65, '⁶⁵Cu', 72.5, '63.55', '⁶³Cu'],
      ['Br', 79, '⁷⁹Br', 81, '⁸¹Br', 55.0, '79.90', '⁷⁹Br']
    ].forEach(([sym, m1, s1, m2, s2, p1Ans, ramStr, targetIso]) => {
      const p2Trap = (100 - p1Ans).toFixed(1);
      gen.push(
        makeBiQ({
          id: `w2a_rev_${sym}_${p1Ans}`,
          worldId: 2,
          stages: ['2-1', '2-BOSS'],
          difficulty: 2,
          isDsePriority: true,
          isCalc: true,
          familyId: 'w2_fam_reverse_abundance',
          topic: { en: `2-1 • Calculating Natural Isotopic Abundance (${sym})`, zh: `2-1 • 反推天然同位素的百分豐度 (${sym})` },
          prompt: {
            en: `In a sample, element ${sym} consists only of two stable isotopes, ${s1} and ${s2}, and has a relative atomic mass of ${ramStr}. Calculate the percentage abundance of ${targetIso}.`,
            zh: `某樣本中元素 ${sym} 只由 ${s1} 和 ${s2} 兩種穩定同位素組成，其相對原子質量為 ${ramStr}。計算較輕同位素 ${targetIso} 的百分豐度。`
          },
          correct: { en: `${p1Ans.toFixed(1)}%`, zh: `${p1Ans.toFixed(1)}%` },
          wrongs: [
            { en: `${p2Trap}%`, zh: `${p2Trap}%` },
            { en: '50.0%', zh: '50.0%' },
            { en: `${Math.max(5, p1Ans - 15).toFixed(1)}%`, zh: `${Math.max(5, p1Ans - 15).toFixed(1)}%` }
          ],
          exp: {
            en: `Let % abundance of ${s1} be x%: ${m1}(x%) + ${m2}(100 − x)% = ${ramStr} ➔ x = ${p1Ans.toFixed(1)}% (Trap ${p2Trap}% is the heavier isotope ${s2}!).\n📌 Source: Adapted from HKDSE 2018 Paper 1B Q1(a) & 2024 Paper 1B Q1(a) (PP 2 SQ17 & SQ24 — values modified)`,
            zh: `設 ${s1} 的百分豐度為 x%：${m1}(x%) + ${m2}(100 − x)% = ${ramStr} ➔ 解得 x = ${p1Ans.toFixed(1)}%（陷阱 ${p2Trap}% 是另一同位素 ${s2} 的豐度！）\n📌 題源：改編自 HKDSE 2018 Paper 1B Q1(a) 及 2024 Paper 1B Q1(a)（PP 2 SQ17 及 SQ24，數據已改動）`
          }
        })
      );
    });

    // ---- FAMILY 2A-2 (2-1 & BOSS): HKDSE 2012 P1B Q1 / 2023 P1B Q1(c) Multi-Isotope R.A.M. ----
    [
      ['Ne', [['²⁰Ne', 20, 88.5], ['²¹Ne', 21, 0.5], ['²²Ne', 22, 11.0]], '20.23'],
      ['Sr', [['⁸⁴Sr', 84, 0.5], ['⁸⁶Sr', 86, 10.0], ['⁸⁷Sr', 87, 7.5], ['⁸⁸Sr', 88, 82.0]], '87.71'],
      ['Mg', [['²⁴Mg', 24, 77.0], ['²⁵Mg', 25, 11.0], ['²⁶Mg', 26, 12.0]], '24.35']
    ].forEach(([sym, isoArr, ansRam], idx) => {
      const tableLines = isoArr.map(([n, , ab]) => `${n}: ${ab.toFixed(1)}%`).join(' | ');
      const simpleMeanTrap = (isoArr.reduce((acc, [, m]) => acc + m, 0) / isoArr.length).toFixed(2);
      gen.push(
        makeBiQ({
          id: `w2a_mram_${sym}_${idx}`,
          worldId: 2,
          stages: ['2-1', '2-BOSS'],
          difficulty: 2,
          isDsePriority: true,
          isCalc: true,
          familyId: 'w2_fam_multi_isotope_ram',
          topic: { en: `2-1 • Multi-Isotope Relative Atomic Mass (${sym})`, zh: `2-1 • 多種同位素加權相對原子質量 (${sym})` },
          prompt: {
            en: `Calculate the relative atomic mass (to 2 decimal places) of ${sym} from the isotopic abundances:\n${tableLines}`,
            zh: `根據以下同位素百分豐度數據，計算 ${sym} 的相對原子質量（準確至小數點後兩個位）：\n${tableLines}`
          },
          correct: { en: ansRam, zh: ansRam },
          wrongs: [
            { en: simpleMeanTrap, zh: simpleMeanTrap },
            { en: `${ansRam} g`, zh: `${ansRam} g` },
            { en: (Number(ansRam) + 0.35).toFixed(2), zh: (Number(ansRam) + 0.35).toFixed(2) }
          ],
          exp: {
            en: `Weighted average = Σ(isotopic mass × % abundance) = ${ansRam}. Remember: relative atomic mass has NO units (reject "${ansRam} g" or "g mol⁻¹"!)!\n📌 Source: Adapted from HKDSE 2012 Paper 1B Q1(b) & 2023 Paper 1B Q1(c) (PP 2 SQ16 & SQ23 — abundances modified)`,
            zh: `加權平均 = Σ(同位素質量 × 百分豐度) = ${ansRam}；切記「相對原子質量沒有單位」（誤加 g 或 g mol⁻¹ 在 DSE 會被扣分）！\n📌 題源：改編自 HKDSE 2012 Paper 1B Q1(b) 及 2023 Paper 1B Q1(c)（PP 2 SQ16 及 SQ23，豐度已改動）`
          }
        })
      );
    });
  }

  // ---- FAMILY 2A-3 (2-3 & BOSS): HKCEE 1989 Q1 / 1993 P1 Q4(a)(iv) / 2001 Q20 Formula Mass ----
  if (stCode === '2-3' || isBoss) {
    [
      [12, 24.0, 17, 37.0, 'XY₂', '98.0', '61.0', '85.0'],
      [13, 27.0, 9, 19.0, 'XY₃', '84.0', '46.0', '65.0'],
      [20, 40.0, 8, 16.0, 'XY', '56.0', '72.0', '96.0'],
      [11, 23.0, 16, 32.0, 'X₂Y', '78.0', '55.0', '87.0']
    ].forEach(([zX, mX, zY, mY, form, ansFm, trap1to1, trapSwap], idx) => {
      gen.push(
        makeBiQ({
          id: `w2a_fm_${idx}`,
          worldId: 2,
          stages: ['2-3', '2-BOSS'],
          difficulty: 2,
          isDsePriority: false,
          isCalc: true,
          familyId: 'w2_fam_ionic_formula_mass',
          topic: { en: '2-3 • Deducing Ionic Formula & Formula Mass', zh: '2-3 • 由原子序推斷離子化學式並計算式量' },
          prompt: {
            en: `Element X (atomic number = ${zX}, isotopic/atomic mass = ${mX.toFixed(1)}) reacts with element Y (atomic number = ${zY}, isotopic/atomic mass = ${mY.toFixed(1)}). What is the formula mass of the ionic compound formed?`,
            zh: `元素 X（原子序 = ${zX}，原子質量 = ${mX.toFixed(1)}）與元素 Y（原子序 = ${zY}，原子質量 = ${mY.toFixed(1)}）化合生成離子化合物。求該化合物的式量（formula mass）：`
          },
          correct: { en: ansFm, zh: ansFm },
          wrongs: [
            { en: trap1to1, zh: trap1to1 },
            { en: trapSwap, zh: trapSwap },
            { en: `${(zX + zY).toFixed(1)}`, zh: `${(zX + zY).toFixed(1)}` }
          ],
          exp: {
            en: `From atomic numbers ${zX} and ${zY}, deduce outer electrons & ion charges to obtain chemical formula ${form}, giving formula mass = ${ansFm} (Trap ${trap1to1} assumes 1:1 XY; ${(zX + zY).toFixed(1)} adds atomic numbers instead of masses!).\n📌 Source: Adapted from HKCEE 1989 Paper 2 Q1, 1993 Paper 1 Q4(a)(iv) & 2001 Paper 2 Q20 (PP 2 Q43, Q76, SQ28 — data modified)`,
            zh: `先由原子序 ${zX} 及 ${zY} 寫出電子排佈以推斷離子電荷，得出化學式為 ${form}，再以原子質量計算式量 = ${ansFm}（切勿誤用原子序相加或誤當 1:1 計算）！\n📌 題源：改編自 HKCEE 1989 Q1、1993 P1 Q4 及 2001 Q20（PP 2 Q43、Q76、SQ28，數據已改動）`
          }
        })
      );
    });
  }

  return gen;
};
