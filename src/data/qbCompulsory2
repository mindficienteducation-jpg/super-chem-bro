// src/data/qbCompulsory2.js
// Strictly aligned with HKDSE Chemistry Curriculum & Assessment Guide (Topics VII – XII)

import { makeBiQ } from './qbCompulsory1';

// ============================================================================
// CURATED STATIC CONCEPTUAL & DIAGRAM QUESTIONS: WORLDS 7 – 12 (TOPICS VII – XII)
// ============================================================================
export const RAW_QUESTIONS_W7_TO_W12 = [
  // ------------ WORLD 7: REDOX, CHEMICAL CELLS & ELECTROLYSIS (TOPIC VII) ------------
  {
    id: 'w7_01',
    worldId: 7,
    stages: ['7-1', '7-BOSS'],
    difficulty: 1,
    topic: { en: '7-1 • Choosing Daily-Life Chemical Cells', zh: '7-1 • 日常化學電池的特性與選用' },
    prompt: {
      en: 'Which of the following cells is a RECHARGEABLE secondary cell widely used in smartphones and laptops due to its high energy density and light weight?',
      zh: '下列哪種電池屬於「可充電二次電池」，並因能量密度高及輕巧而廣泛用於智能手機及手提電腦？'
    },
    correct: { en: 'Lithium-ion cell', zh: '鋰離子電池' },
    wrongs: [
      { en: 'Alkaline manganese cell', zh: '鹼性錳電池' },
      { en: 'Zinc-carbon cell', zh: '鋅碳電池' },
      { en: 'Silver oxide button cell', zh: '氧化銀鈕扣電池' }
    ],
    exp: {
      en: 'Lithium-ion, NiMH, and lead-acid accumulators are secondary (rechargeable) cells; zinc-carbon, alkaline manganese, and silver oxide cells are primary (non-rechargeable) cells.',
      zh: '鋰離子電池、鎳金屬氫化物（NiMH）電池及鉛酸蓄電池屬二次（可充電）電池；鹼性錳、鋅碳及氧化銀電池屬一次（不可充電）電池。'
    }
  },
  {
    id: 'w7_02',
    worldId: 7,
    stages: ['7-1', '7-BOSS'],
    difficulty: 2,
    diagramId: 'diag_chemical_cell',
    topic: { en: '7-1 • Functions of a Salt Bridge & Electrode Polarity', zh: '7-1 • 鹽橋的作用與陰陽極判斷' },
    prompt: {
      en: 'In a Mg(s)|Mg²⁺(aq) || Cu²⁺(aq)|Cu(s) chemical cell connected via a filter-paper salt bridge soaked in KNO₃(aq), which statement is CORRECT?',
      zh: '在以浸有 KNO₃(aq) 濾紙作鹽橋連接的 Mg(s)|Mg²⁺(aq) || Cu²⁺(aq)|Cu(s) 化學電池中，下列哪項陳述正確？'
    },
    correct: {
      en: 'Mg is the negative electrode (anode); NO₃⁻(aq) ions in the salt bridge migrate into the Mg²⁺(aq) half-cell.',
      zh: '鎂是負極（陽極）；鹽橋內的 NO₃⁻(aq) 離子移向 Mg²⁺(aq) 半電池以平衡電荷。'
    },
    wrongs: [
      { en: 'Electrons flow through the KNO₃(aq) salt bridge from Mg to Cu.', zh: '電子穿過 KNO₃(aq) 鹽橋由鎂流向銅。' },
      { en: 'Cu is the positive electrode (anode) where reduction occurs.', zh: '銅是發生還原反應的正極（陽極）。' },
      { en: 'Na₂CO₃(aq) can replace KNO₃(aq) in this salt bridge without issue.', zh: '可用 Na₂CO₃(aq) 代替 KNO₃(aq) 浸潤此鹽橋而不會產生沉澱。' }
    ],
    exp: {
      en: 'Mg oxidises (Mg ➔ Mg²⁺ + 2e⁻), making Mg the ANODE and (−) pole. Excess (+) charge in the Mg half-cell attracts NO₃⁻ anions from the salt bridge. (CO₃²⁻ would precipitate MgCO₃/CuCO₃!)',
      zh: '鎂發生氧化（Mg ➔ Mg²⁺ + 2e⁻），故為負極兼陽極（Anode）；鹽橋中 NO₃⁻ 移入鎂半電池抵消多出的正電荷（電子只走外電路電線，絕不穿過鹽橋！）。'
    }
  },
  {
    id: 'w7_03',
    worldId: 7,
    stages: ['7-1', '7-2', '7-BOSS'],
    difficulty: 3,
    topic: { en: '7-1 • Alkaline Hydrogen-Oxygen Fuel Cell', zh: '7-1 • 鹼性氫氧燃料電池半方程式' },
    prompt: {
      en: 'In an alkaline hydrogen-oxygen fuel cell using concentrated KOH(aq) as the electrolyte, what is the half-equation occurring at the ANODE (negative electrode)?',
      zh: '在以濃 KOH(aq) 作電解質的鹼性氫氧燃料電池中，在「陽極（負極）」發生的半方程式是甚麼？'
    },
    correct: {
      en: 'H₂(g) + 2OH⁻(aq) ➔ 2H₂O(l) + 2e⁻',
      zh: 'H₂(g) + 2OH⁻(aq) ➔ 2H₂O(l) + 2e⁻'
    },
    wrongs: [
      { en: 'H₂(g) ➔ 2H⁺(aq) + 2e⁻', zh: 'H₂(g) ➔ 2H⁺(aq) + 2e⁻' },
      { en: 'O₂(g) + 2H₂O(l) + 4e⁻ ➔ 4OH⁻(aq)', zh: 'O₂(g) + 2H₂O(l) + 4e⁻ ➔ 4OH⁻(aq)' },
      { en: '4OH⁻(aq) ➔ O₂(g) + 2H₂O(l) + 4e⁻', zh: '4OH⁻(aq) ➔ O₂(g) + 2H₂O(l) + 4e⁻' }
    ],
    exp: {
      en: 'In an ALKALINE medium (KOH), H⁺(aq) cannot exist in significant amounts! H₂(g) oxidises at the anode by reacting with OH⁻(aq): H₂(g) + 2OH⁻(aq) ➔ 2H₂O(l) + 2e⁻.',
      zh: '在強鹼 KOH(aq) 電解質中不能寫出大量游離 H⁺(aq)！氫氣在陽極氧化必須與 OH⁻(aq) 結合生成水：H₂(g) + 2OH⁻(aq) ➔ 2H₂O(l) + 2e⁻。'
    }
  },
  {
    id: 'w7_04',
    worldId: 7,
    stages: ['7-2', '7-BOSS'],
    difficulty: 2,
    topic: { en: '7-2 • Dilute vs Concentrated Nitric Acid with Copper', zh: '7-2 • 不同濃度硝酸與銅的氧化還原反應' },
    prompt: {
      en: 'Copper turnings are warmed separately with dilute HNO₃(aq) in Tube X and concentrated HNO₃(aq) in Tube Y. Which gases are produced directly from the reactions?',
      zh: '把銅片分別與試管 X 中的稀硝酸及試管 Y 中的濃硝酸共熱。兩支試管直接生成的氣體分別是甚麼？'
    },
    correct: {
      en: 'Tube X: colourless NO(g) | Tube Y: brown NO₂(g)',
      zh: '試管 X：無色一氧化氮 NO(g) ｜ 試管 Y：棕色二氧化氮 NO₂(g)'
    },
    wrongs: [
      { en: 'Tube X: no reaction | Tube Y: brown NO₂(g)', zh: '試管 X：沒有反應 ｜ 試管 Y：棕色二氧化氮 NO₂(g)' },
      { en: 'Tube X: colourless H₂(g) | Tube Y: brown NO₂(g)', zh: '試管 X：無色氫氣 H₂(g) ｜ 試管 Y：棕色二氧化氮 NO₂(g)' },
      { en: 'Tube X: brown NO₂(g) | Tube Y: colourless NO(g)', zh: '試管 X：棕色二氧化氮 NO₂(g) ｜ 試管 Y：無色一氧化氮 NO(g)' }
    ],
    exp: {
      en: 'Both dilute and conc. HNO₃ act as oxidising agents towards Cu! Dilute HNO₃ reduces to colourless NO(g) (3Cu + 8HNO₃ ➔ 3Cu(NO₃)₂ + 2NO + 4H₂O); conc. HNO₃ reduces to brown NO₂(g).',
      zh: '稀硝酸及濃硝酸均具氧化性，能把銅氧化！稀硝酸被還原成無色 NO(g)（在管口遇氧變棕色），濃硝酸則直接被還原成棕色 NO₂(g)。'
    }
  },
  {
    id: 'w7_05',
    worldId: 7,
    stages: ['7-3', '7-BOSS'],
    difficulty: 3,
    diagramId: 'diag_electrolysis_brine',
    topic: { en: '7-3 • Electrolysis of Concentrated NaCl(aq) & Active Electrodes', zh: '7-3 • 濃鹽水與硫酸銅電解比較' },
    prompt: {
      en: 'Compare Cell 1 (electrolysis of concentrated NaCl(aq) using carbon electrodes) and Cell 2 (electrolysis of CuSO₄(aq) using copper electrodes). Which statement is CORRECT?',
      zh: '比較電解池 1（用碳電極電解濃 NaCl(aq)）與電解池 2（用銅電極電解 CuSO₄(aq)），下列哪項陳述正確？'
    },
    correct: {
      en: 'In Cell 1 the solution becomes alkaline; in Cell 2 the blue colour intensity and pH of the solution remain unchanged.',
      zh: '電解池 1 的溶液逐漸變為鹼性；電解池 2 溶液的藍色深淺及 pH 均保持不變。'
    },
    wrongs: [
      { en: 'Oxygen gas is liberated at the anode in both Cell 1 and Cell 2.', zh: '電解池 1 和電解池 2 的陽極均會釋出氧氣。' },
      { en: 'Sodium metal deposits on the carbon cathode in Cell 1.', zh: '電解池 1 的碳陰極會有金屬鈉析出。' },
      { en: 'The blue CuSO₄(aq) in Cell 2 fades rapidly to colourless.', zh: '電解池 2 的藍色 CuSO₄(aq) 會迅速變淺至無色。' }
    ],
    exp: {
      en: 'Cell 1 discharges H⁺ at cathode and Cl⁻ at anode (concentration effect), leaving Na⁺ and OH⁻ (alkaline). Cell 2 oxidises the active Cu anode (Cu ➔ Cu²⁺ + 2e⁻) at the exact rate Cu²⁺ deposits at cathode!',
      zh: '池 1 陰極放 H₂、陽極因濃度效應放 Cl₂，餘下 NaOH 令溶液呈鹼性；池 2 活性銅陽極氧化補充 Cu²⁺ 的速率等於陰極析出銅的速率，故藍色濃度不變！'
    }
  },

  // ------------ WORLD 8: CHEMICAL REACTIONS & ENERGY (TOPIC VIII) ------------
  {
    id: 'w8_01',
    worldId: 8,
    stages: ['8-1', '8-BOSS'],
    difficulty: 1,
    topic: { en: '8-1 • Bond Breaking & Bond Forming in Exothermic Reactions', zh: '8-1 • 放熱反應中的斷鍵與成鍵能量關係' },
    prompt: {
      en: 'The combustion of methane CH₄(g) + 2O₂(g) ➔ CO₂(g) + 2H₂O(l) has ΔH < 0. Which statement explains why the reaction is exothermic?',
      zh: '甲烷燃燒 CH₄(g) + 2O₂(g) ➔ CO₂(g) + 2H₂O(l) 的 ΔH < 0。下列哪項正確解釋為何該反應屬於放熱反應？'
    },
    correct: {
      en: 'Total energy released in forming bonds in CO₂ and H₂O exceeds total energy absorbed in breaking bonds in CH₄ and O₂.',
      zh: '生成 CO₂ 和 H₂O 新化學鍵所釋放的總能量，大於斷裂 CH₄ 和 O₂ 舊化學鍵所吸收的總能量。'
    },
    wrongs: [
      { en: 'Breaking C–H and O=O bonds releases a large amount of heat.', zh: '斷裂 C–H 及 O=O 化學鍵會釋放大量熱能。' },
      { en: 'Forming C=O and O–H bonds absorbs less energy than bond breaking.', zh: '形成 C=O 及 O–H 化學鍵所吸收的能量較斷鍵少。' },
      { en: 'Total enthalpy of products is higher than total enthalpy of reactants.', zh: '生成物的總焓高於反應物的總焓。' }
    ],
    exp: {
      en: 'Bond breaking is ALWAYS endothermic; bond forming is ALWAYS exothermic. ΔH < 0 when energy released in bond-forming > energy absorbed in bond-breaking.',
      zh: '斷鍵必吸熱、成鍵必放熱；當成鍵釋放的總能量大於斷鍵吸收的總能量時，淨反應為放熱（生成物總焓低於反應物總焓，ΔH < 0）。'
    }
  },
  {
    id: 'w8_02',
    worldId: 8,
    stages: ['8-1', '8-BOSS'],
    difficulty: 2,
    topic: { en: '8-1 • Definition of Standard Enthalpy Change of Formation', zh: '8-1 • 標準生成焓變 ΔH°f 的定義方程式' },
    prompt: {
      en: 'Which thermochemical equation represents the standard enthalpy change of formation ΔH°f of liquid ethanol CH₃CH₂OH(l) at 298 K and 1 atm?',
      zh: '下列哪條熱化學方程式正確代表液態乙醇 CH₃CH₂OH(l) 在 298 K 及 1 atm 下的「標準生成焓變 ΔH°f」？'
    },
    correct: {
      en: '2C(graphite) + 3H₂(g) + ½O₂(g) ➔ CH₃CH₂OH(l)',
      zh: '2C(石墨) + 3H₂(g) + ½O₂(g) ➔ CH₃CH₂OH(l)'
    },
    wrongs: [
      { en: '4C(graphite) + 6H₂(g) + O₂(g) ➔ 2CH₃CH₂OH(l)', zh: '4C(石墨) + 6H₂(g) + O₂(g) ➔ 2CH₃CH₂OH(l)' },
      { en: '2C(diamond) + 3H₂(g) + ½O₂(g) ➔ CH₃CH₂OH(l)', zh: '2C(金剛石) + 3H₂(g) + ½O₂(g) ➔ CH₃CH₂OH(l)' },
      { en: 'C₂H₄(g) + H₂O(l) ➔ CH₃CH₂OH(l)', zh: 'C₂H₄(g) + H₂O(l) ➔ CH₃CH₂OH(l)' }
    ],
    exp: {
      en: 'ΔH°f is defined for forming ONE mole of compound from its constituent ELEMENTS in their standard states (for carbon, C(graphite) is the standard state, NOT diamond!).',
      zh: 'ΔH°f 定義為由標準狀態下的「成分元素」（碳的標準態是石墨而非金剛石）生成「1 mol」該化合物時的焓變！'
    }
  },
  {
    id: 'w8_03',
    worldId: 8,
    stages: ['8-2', '8-BOSS'],
    difficulty: 3,
    topic: { en: '8-2 • Comparing Neutralisation Heat of Acids', zh: '8-2 • 不同酸鹼組合的中和放熱量比較' },
    prompt: {
      en: 'Consider mixing the following pairs of solutions at 25 °C:\nExpt 1: 50 cm³ of 1.0 M HCl(aq) + 50 cm³ of 1.0 M NaOH(aq) (temp rise = ΔT₁)\nExpt 2: 50 cm³ of 1.0 M CH₃COOH(aq) + 50 cm³ of 1.0 M NaOH(aq) (temp rise = ΔT₂)\nExpt 3: 100 cm³ of 1.0 M HCl(aq) + 100 cm³ of 1.0 M NaOH(aq) (temp rise = ΔT₃)\nAssuming negligible heat loss, compare ΔT₁, ΔT₂, and ΔT₃:',
      zh: '在 25 °C 下分別混合以下三組溶液（假設熱散失可忽略）：\n實驗 1：50 cm³ 1.0 M HCl + 50 cm³ 1.0 M NaOH（溫升 = ΔT₁）\n實驗 2：50 cm³ 1.0 M CH₃COOH + 50 cm³ 1.0 M NaOH（溫升 = ΔT₂）\n實驗 3：100 cm³ 1.0 M HCl + 100 cm³ 1.0 M NaOH（溫升 = ΔT₃）\n比較 ΔT₁、ΔT₂ 及 ΔT₃ 的大小：'
    },
    correct: { en: 'ΔT₁ = ΔT₃ > ΔT₂', zh: 'ΔT₁ = ΔT₃ > ΔT₂' },
    wrongs: [
      { en: 'ΔT₃ > ΔT₁ > ΔT₂', zh: 'ΔT₃ > ΔT₁ > ΔT₂' },
      { en: 'ΔT₃ > ΔT₁ = ΔT₂', zh: 'ΔT₃ > ΔT₁ = ΔT₂' },
      { en: 'ΔT₁ = ΔT₂ = ΔT₃', zh: 'ΔT₁ = ΔT₂ = ΔT₃' }
    ],
    exp: {
      en: 'Expt 3 forms twice the moles of H₂O (2× heat) in twice the total volume of solution (200 cm³ vs 100 cm³), so ΔT₃ = ΔT₁! Expt 2 absorbs energy to ionise weak acid CH₃COOH, so ΔT₂ < ΔT₁.',
      zh: '實驗 3 生成水的摩耳數及放熱量雖為實驗 1 的兩倍，但溶液總體積亦大一倍（200 cm³），兩者抵消故溫升 ΔT₃ = ΔT₁！實驗 2 因弱酸電離吸熱故溫升較小。'
    }
  },
  {
    id: 'w8_04',
    worldId: 8,
    stages: ['8-3', '8-BOSS'],
    difficulty: 2,
    diagramId: 'diag_enthalpy_cycle',
    topic: { en: '8-3 • Why Direct Calorimetry Fails for ΔH°f[CO(g)]', zh: '8-3 • 為何需用赫斯定律間接求 CO(g) 生成焓變' },
    prompt: {
      en: 'Why must Hess’s Law be used instead of direct combustion calorimetry to determine ΔH°f of carbon monoxide CO(g) from C(graphite) and O₂(g)?',
      zh: '為何無法直接燃燒石墨和氧氣以量熱法測定一氧化碳 CO(g) 的標準生成焓變，而必須利用赫斯定律間接計算？'
    },
    correct: {
      en: 'Burning carbon in limited oxygen inevitably forms a mixture of CO(g) and CO₂(g) alongside unreacted carbon.',
      zh: '石墨在有限氧氣下燃燒必然同時生成 CO(g) 與 CO₂(g) 的混合物（並殘留未反應的碳），無法只停留在純 CO(g)。'
    },
    wrongs: [
      { en: 'Formation of CO(g) from graphite is strongly endothermic.', zh: '由石墨生成 CO(g) 是強烈的吸熱反應。' },
      { en: 'CO(g) cannot burn in excess oxygen to form CO₂(g).', zh: 'CO(g) 無法在過量氧氣中燃燒生成 CO₂(g)。' },
      { en: 'Graphite does not react with oxygen even at high temperatures.', zh: '石墨即使在高溫下亦不會與氧氣反應。' }
    ],
    exp: {
      en: 'You cannot prevent part of the CO(g) from further oxidising to CO₂(g) when burning carbon directly; instead, measure ΔH°c of C(graphite) and ΔH°c of CO(g) in excess O₂ and apply Hess’s Law.',
      zh: '直接燃燒碳無法避免部分 CO 進一步氧化成 CO₂；但分別在過量氧氣中完全燃燒石墨及純 CO 測得兩者的 ΔH°c，即可用赫斯定律循環求得 ΔH°f[CO(g)]。'
    }
  },

  // ------------ WORLD 9: RATE OF REACTION (TOPIC IX) ------------
  {
    id: 'w9_01',
    worldId: 9,
    stages: ['9-1', '9-BOSS'],
    difficulty: 2,
    topic: { en: '9-1 • Methods of Following Reaction Progress', zh: '9-1 • 追蹤化學反應進度的實驗方法' },
    prompt: {
      en: 'For which reaction is measuring the decrease in mass of the reaction flask on an electronic balance (with a loose cotton wool plug) suitable for following reaction rate?',
      zh: '下列哪個反應適合把塞有棉花球的錐形瓶置於電子天平上，透過量度「反應混合物的質量下降」來追蹤反應速率？'
    },
    correct: {
      en: 'CaCO₃(s) + 2HCl(aq) ➔ CaCl₂(aq) + H₂O(l) + CO₂(g)',
      zh: 'CaCO₃(s) + 2HCl(aq) ➔ CaCl₂(aq) + H₂O(l) + CO₂(g)'
    },
    wrongs: [
      { en: 'Mg(s) + 2HCl(aq) ➔ MgCl₂(aq) + H₂(g)', zh: 'Mg(s) + 2HCl(aq) ➔ MgCl₂(aq) + H₂(g)' },
      { en: 'Na₂S₂O₃(aq) + 2HCl(aq) ➔ 2NaCl(aq) + SO₂(g) + H₂O(l) + S(s)', zh: 'Na₂S₂O₃(aq) + 2HCl(aq) ➔ 2NaCl(aq) + SO₂(g) + H₂O(l) + S(s)' },
      { en: 'CH₃COOC₂H₅(l) + NaOH(aq) ➔ CH₃COONa(aq) + C₂H₅OH(aq)', zh: 'CH₃COOC₂H₅(l) + NaOH(aq) ➔ CH₃COONa(aq) + C₂H₅OH(aq)' }
    ],
    exp: {
      en: 'CO₂ (M = 44.0) is heavy enough to give a measurable mass loss on a 2-d.p. balance! H₂ (M = 2.0) is far too light for accurate mass-loss tracking (use a gas syringe instead), and SO₂ dissolves in water.',
      zh: 'CO₂ 摩耳質量較大（44.0 g mol⁻¹），逸出時質量變化明顯；H₂（2.0 g mol⁻¹）太輕令天平讀數變化極微不準確（應改用氣體針筒量體積）！'
    }
  },
  {
    id: 'w9_02',
    worldId: 9,
    stages: ['9-1', '9-BOSS'],
    difficulty: 2,
    topic: { en: '9-1 • Quenching in Titrimetric Rate Studies', zh: '9-1 • 滴定法追蹤速率中的「驟冷／終止」步驟' },
    prompt: {
      en: 'When following the alkaline hydrolysis of ethyl ethanoate with NaOH(aq) by withdrawing aliquots at timed intervals and titrating against standard HCl(aq), why is each withdrawn sample poured immediately into ice-cold distilled water?',
      zh: '以定時抽取樣本並用標準 HCl(aq) 滴定的方法追蹤乙酸乙酯鹼性水解速率時，為何每次抽出的樣本都必須立即倒入「冰凍蒸餾水」中？'
    },
    correct: {
      en: 'To quench (drastically slow down) the hydrolysis by cooling and dilution without changing the moles of remaining OH⁻(aq).',
      zh: '透過降溫及稀釋把水解反應「驟冷（quenching）」急劇減慢，同時不改變樣本內剩餘 OH⁻(aq) 的摩耳數。'
    },
    wrongs: [
      { en: 'To increase the equilibrium yield of ethanoate ions.', zh: '提高乙酸根離子的平衡產率。' },
      { en: 'To neutralise half of the remaining NaOH(aq) before titration.', zh: '在滴定前先中和一半剩餘的 NaOH(aq)。' },
      { en: 'To evaporate volatile ethanol from the conical flask.', zh: '把易揮發的乙醇從錐形瓶中蒸發走。' }
    ],
    exp: {
      en: 'Adding ice-cold water lowers BOTH temperature and reactant concentrations, halting hydrolysis at that exact timestamp while preserving the exact moles of unreacted OH⁻(aq) for titration.',
      zh: '冰水同時降低溫度及反應物濃度，能把反應凍結在取樣一刻，且加純水不會改變樣本中未反應 OH⁻(aq) 的摩耳數。'
    }
  },
  {
    id: 'w9_03',
    worldId: 9,
    stages: ['9-2', '9-3', '9-BOSS'],
    difficulty: 3,
    diagramId: 'diag_rate_curve',
    topic: { en: '9-3 • Rate Curve Sketching: Limiting Reactant Trap', zh: '9-3 • 速率曲線比較：限量反應物陷阱' },
    prompt: {
      en: 'Curve X shows the volume of H₂(g) collected over time when 0.24 g Mg ribbon (0.010 mol) reacts with 50 cm³ of 1.0 M HCl(aq) (0.050 mol, in excess). If the experiment is repeated using 0.24 g Mg ribbon and 50 cm³ of 1.0 M H₂SO₄(aq), the new Curve Y will have:',
      zh: '曲線 X 顯示 0.24 g 鎂帶（0.010 mol）與過量的 50 cm³ 1.0 M HCl(aq)（0.050 mol）反應收集 H₂(g) 體積隨時間的變化。若改用 0.24 g 鎂帶與 50 cm³ 1.0 M H₂SO₄(aq) 重複實驗，新曲線 Y 會：'
    },
    correct: {
      en: 'A steeper initial tangent slope than Curve X, reaching the EXACT SAME final gas volume plateau.',
      zh: '起點切線斜率比曲線 X 更陡峭，但最終水平線高度（氣體總體積）完全相同。'
    },
    wrongs: [
      { en: 'A steeper initial slope AND double the final volume of H₂(g).', zh: '起點斜率更陡峭，且最終 H₂(g) 總體積大一倍。' },
      { en: 'The exact same initial slope and double the final volume of H₂(g).', zh: '起點斜率相同，但最終 H₂(g) 總體積大一倍。' },
      { en: 'A gentler initial slope and the same final volume of H₂(g).', zh: '起點斜率較平緩，且最終 H₂(g) 總體積相同。' }
    ],
    exp: {
      en: '1.0 M H₂SO₄(aq) has roughly double the initial [H⁺(aq)] compared to 1.0 M HCl(aq), giving a faster initial rate. However, both acids are in EXCESS—0.010 mol Mg is limiting in both runs, yielding 0.010 mol (240 cm³) H₂(g)!',
      zh: '1.0 M 稀硫酸的初始 [H⁺(aq)] 約為 1.0 M 稀鹽酸的兩倍，故初始速率更快；但兩次實驗中酸均過量，限量反應物皆為 0.010 mol 鎂帶，故最終 H₂(g) 體積同為 240 cm³！'
    }
  },

  // ------------ WORLD 10: CHEMICAL EQUILIBRIUM (TOPIC X — HOMOGENEOUS ONLY!) ------------
  {
    id: 'w10_01',
    worldId: 10,
    stages: ['10-1', '10-BOSS'],
    difficulty: 1,
    topic: { en: '10-1 • Characteristics of Dynamic Equilibrium', zh: '10-1 • 動態平衡的基本特徵' },
    prompt: {
      en: 'In a closed homogeneous system Fe³⁺(aq) (yellow) + SCN⁻(aq) (colourless) ⇌ Fe(SCN)²⁺(aq) (deep red) at dynamic equilibrium at 25 °C, which statement MUST be true?',
      zh: '在 25 °C 密閉均相體系 Fe³⁺(aq)（黃）+ SCN⁻(aq)（無色）⇌ Fe(SCN)²⁺(aq)（深紅）達致動態平衡時，下列哪項必定正確？'
    },
    correct: {
      en: 'Forward and backward reactions proceed at equal non-zero rates, and colour intensity remains constant.',
      zh: '正反應與逆反應以相等且不為零的速率持續進行，溶液深紅色強度保持不變。'
    },
    wrongs: [
      { en: '[Fe³⁺(aq)] must equal [Fe(SCN)²⁺(aq)] at equilibrium.', zh: '平衡時 [Fe³⁺(aq)] 必定等於 [Fe(SCN)²⁺(aq)]。' },
      { en: 'Both forward and backward reactions have completely stopped.', zh: '正反應與逆反應均已完全停止。' },
      { en: 'Adding a few drops of KSCN(aq) increases the equilibrium constant Kc.', zh: '滴加數滴 KSCN(aq) 會令平衡常數 Kc 增大。' }
    ],
    exp: {
      en: 'At dynamic equilibrium, Rf = Rb > 0 and macroscopic properties (concentrations, colour) stay constant, NOT necessarily equal. Kc only depends on temperature!',
      zh: '動態平衡時正逆速率相等且不為零（Rf = Rb > 0），各離子濃度保持不變但無須相等；改變濃度只移動平衡位置而不會改變 Kc。'
    }
  },
  {
    id: 'w10_02',
    worldId: 10,
    stages: ['10-1', '10-2', '10-BOSS'],
    difficulty: 2,
    topic: { en: '10-2 • Chromate-Dichromate pH Homogeneous Equilibrium', zh: '10-2 • 鉻酸根／重鉻酸根酸鹼均相平衡移動' },
    prompt: {
      en: 'Consider the yellow/orange equilibrium: 2CrO₄²⁻(aq) (yellow) + 2H⁺(aq) ⇌ Cr₂O₇²⁻(aq) (orange) + H₂O(l). What is observed when a little concentrated NaOH(aq) is added, and how does Kc change at constant temperature?',
      zh: '考慮均相平衡：2CrO₄²⁻(aq)（黃色）+ 2H⁺(aq) ⇌ Cr₂O₇²⁻(aq)（橙色）+ H₂O(l)。在恆溫下加入少量濃 NaOH(aq) 時有何觀察，且 Kc 如何變化？'
    },
    correct: {
      en: 'Solution turns yellow as OH⁻ removes H⁺ and shifts equilibrium left; Kc remains unchanged.',
      zh: 'OH⁻ 中和消耗 H⁺ 令平衡向左移，溶液變黃色；Kc 保持不變。'
    },
    wrongs: [
      { en: 'Solution turns orange as equilibrium shifts right; Kc increases.', zh: '平衡向右移令溶液變橙色；Kc 增大。' },
      { en: 'Solution turns yellow as equilibrium shifts left; Kc decreases.', zh: '平衡向左移令溶液變黃色；Kc 減小。' },
      { en: 'Solution turns green due to reduction to Cr³⁺(aq); Kc remains unchanged.', zh: '溶液被還原成綠色 Cr³⁺(aq)；Kc 保持不變。' }
    ],
    exp: {
      en: 'OH⁻(aq) reacts with H⁺(aq) to form H₂O(l), decreasing [H⁺(aq)]. Equilibrium shifts left to replenish H⁺(aq), forming yellow CrO₄²⁻(aq). Temperature is constant so Kc is unchanged! (Note: Cr stayed +6, NOT redox!)',
      zh: 'OH⁻ 中和 H⁺ 令 [H⁺] 下降，平衡左移生成黃色 CrO₄²⁻；恆溫下 Kc 絕不改變（注意此反應鉻維持 +6 氧化態，並非氧化還原！）。'
    }
  },
  {
    id: 'w10_03',
    worldId: 10,
    stages: ['10-3', '10-BOSS'],
    difficulty: 3,
    topic: { en: '10-3 • Temperature Change onKc & Both Reaction Rates', zh: '10-3 • 溫度改變對正逆速率及 Kc 的影響' },
    prompt: {
      en: 'For a homogeneous gaseous equilibrium X(g) + Y(g) ⇌ 2Z(g), Kc is 50 at 300 K and drops to 12 at 450 K. What happens when the equilibrium mixture is COOLED from 450 K back to 300 K?',
      zh: '對於均相氣體平衡 X(g) + Y(g) ⇌ 2Z(g)，Kc 在 300 K 時為 50，在 450 K 時跌至 12。當把平衡混合物由 450 K「降溫」回 300 K 時，下列哪項正確？'
    },
    correct: {
      en: 'Both forward and backward rates decrease, equilibrium shifts right, and equilibrium yield of Z(g) increases.',
      zh: '正反應及逆反應速率雙雙減慢，平衡向右移，Z(g) 的平衡產率上升。'
    },
    wrongs: [
      { en: 'Forward rate increases while backward rate decreases, shifting equilibrium right.', zh: '正反應速率加快而逆反應速率減慢，令平衡向右移。' },
      { en: 'The forward reaction is endothermic (ΔH > 0) and equilibrium shifts left.', zh: '正反應為吸熱反應（ΔH > 0），降溫令平衡向左移。' },
      { en: 'Kc remains at 12 while equilibrium shifts right.', zh: '平衡向右移，但 Kc 維持在 12 不變。' }
    ],
    exp: {
      en: 'Higher T gave smaller Kc, so the forward reaction is EXOTHERMIC (ΔH < 0). Cooling ALWAYS decreases BOTH forward and backward rates, but decreases the endothermic backward rate more—shifting equilibrium right and raising Kc back to 50!',
      zh: '升溫令 Kc 變小，證明正反應為放熱反應（ΔH < 0）。降溫必定令「正逆反應速率一齊減慢」，但吸熱的逆反應減慢幅度更大，故平衡右移且 Kc 回升至 50！'
    }
  },

  // ------------ WORLD 11: CHEMISTRY OF CARBON COMPOUNDS (TOPIC XI) ------------
  {
    id: 'w11_01',
    worldId: 11,
    stages: ['11-1', '11-BOSS'],
    difficulty: 2,
    topic: { en: '11-1 • Cis-Trans & Enantiomerism Identification', zh: '11-1 • 順反異構與單手性碳對映異構辨識' },
    prompt: {
      en: 'Which of the following acyclic compounds (≤ 8 carbons) exhibits CIS-TRANS isomerism due to restricted rotation about its C=C bond?',
      zh: '下列哪種無環碳化合物（碳鏈 ≤ 8 個碳）因 C=C 雙鍵不能自由旋轉而展現「順反異構（cis-trans isomerism）」？'
    },
    correct: { en: 'But-2-ene (CH₃CH=CHCH₃)', zh: '丁-2-烯 (CH₃CH=CHCH₃)' },
    wrongs: [
      { en: 'But-1-ene (CH₂=CHCH₂CH₃)', zh: '丁-1-烯 (CH₂=CHCH₂CH₃)' },
      { en: '2-Methylpropene (CH₂=C(CH₃)₂)', zh: '2-甲基丙烯 (CH₂=C(CH₃)₂)' },
      { en: '2-Methylbut-2-ene ((CH₃)₂C=CHCH₃)', zh: '2-甲基丁-2-烯 ((CH₃)₂C=CHCH₃)' }
    ],
    exp: {
      en: 'Cis-trans isomerism requires EACH carbon atom of the C=C double bond to be attached to TWO DIFFERENT atoms/groups! Terminal =CH₂ or =C(CH₃)₂ cannot show cis-trans isomerism.',
      zh: '順反異構要求 C=C 雙鍵上的「每一個碳原子」各自連接兩個不同的原子或基團！末端 =CH₂ 或連有兩個相同甲基 =C(CH₃)₂ 均無順反異構。'
    }
  },
  {
    id: 'w11_02',
    worldId: 11,
    stages: ['11-1', '11-BOSS'],
    difficulty: 2,
    topic: { en: '11-1 • Markovnikov’s Rule & Chiral Product', zh: '11-1 • 馬科夫尼科夫規則與手性碳產物' },
    prompt: {
      en: 'When but-1-ene (CH₂=CHCH₂CH₃) reacts with HBr(g), what is the systematic IUPAC name of the MAJOR organic product, and does it contain a chiral carbon?',
      zh: '當丁-1-烯（CH₂=CHCH₂CH₃）與 HBr(g) 進行加成反應時，主要有機生成物（major product）的系統名稱是甚麼？它是否含有手性碳？'
    },
    correct: {
      en: '2-Bromobutane; YES, C-2 is bonded to 4 different groups (–H, –Br, –CH₃, –CH₂CH₃).',
      zh: '2-溴丁烷；是，第 2 號碳連有四個不同基團（–H、–Br、–CH₃、–CH₂CH₃）屬手性碳。'
    },
    wrongs: [
      { en: '1-Bromobutane; NO chiral carbon is present.', zh: '1-溴丁烷；不含任何手性碳。' },
      { en: '2-Bromobutane; NO chiral carbon is present.', zh: '2-溴丁烷；不含任何手性碳。' },
      { en: '1,2-Dibromobutane; YES, C-2 is a chiral carbon.', zh: '1,2-二溴丁烷；是，第 2 號碳為手性碳。' }
    ],
    exp: {
      en: 'By Markovnikov’s rule, H adds to C-1 (=CH₂) and Br adds to C-2, yielding 2-bromobutane CH₃CHBrCH₂CH₃, whose C-2 is a chiral centre!',
      zh: '根據馬科夫尼科夫規則，H 加在原本較多氫的 C-1 上，Br 加在 C-2 上生成 2-溴丁烷；其 C-2 連接 4 個不同基團，能展現對映異構。'
    }
  },
  {
    id: 'w11_03',
    worldId: 11,
    stages: ['11-2', '11-BOSS'],
    difficulty: 3,
    diagramId: 'diag_reflux_distil',
    topic: { en: '11-2 • Organic Reagents: LiAlH₄ vs NaBH₄ & Reflux', zh: '11-2 • 有機轉化試劑選擇（LiAlH₄ vs NaBH₄ 及回流）' },
    prompt: {
      en: 'Which reagent and condition sequence successfully converts propanoic acid CH₃CH₂COOH into propan-1-ol CH₃CH₂CH₂OH?',
      zh: '下列哪組試劑及反應條件能成功把丙酸 CH₃CH₂COOH 轉化為丙-1-醇 CH₃CH₂CH₂OH？'
    },
    correct: {
      en: '1. LiAlH₄ in dry ether   2. H⁺(aq)',
      zh: '1. LiAlH₄（溶於無水乙醚 dry ether）  2. H⁺(aq)'
    },
    wrongs: [
      { en: 'NaBH₄(aq) at room temperature', zh: '在室溫下加入 NaBH₄(aq) 水溶液' },
      { en: 'H₂(g) with platinum catalyst Pt(s)', zh: '在鉑催化劑 Pt(s) 下通入氫氣 H₂(g)' },
      { en: 'LiAlH₄ dissolved in aqueous HCl(aq)', zh: '把 LiAlH₄ 直接溶於稀鹽酸水溶液中反應' }
    ],
    exp: {
      en: 'Carboxylic acids CANNOT be reduced by mild NaBH₄(aq)! You must use strong LiAlH₄ in DRY ETHER first (LiAlH₄ reacts violently with water!), then add dilute H⁺(aq) in step 2.',
      zh: '溫和的 NaBH₄(aq) 只能還原醛和酮，無法還原羧酸！必須第 1 步用溶於「無水乙醚」的強還原劑 LiAlH₄（遇水會劇烈分解），第 2 步才加稀酸 H⁺(aq)！'
    }
  },
  {
    id: 'w11_04',
    worldId: 11,
    stages: ['11-3', '11-BOSS'],
    difficulty: 3,
    topic: { en: '11-3 • Alkaline Hydrolysis of Unsubstituted Amide', zh: '11-3 • 無取代基酰胺的鹼性水解產物' },
    prompt: {
      en: 'Propanamide CH₃CH₂CONH₂ is heated under reflux with NaOH(aq). What are the products formed directly in the alkaline reaction mixture?',
      zh: '把丙酰胺 CH₃CH₂CONH₂ 與 NaOH(aq) 回流共熱進行鹼性水解，在鹼性反應混合物中直接生成的產物是甚麼？'
    },
    correct: {
      en: 'Sodium propanoate CH₃CH₂COO⁻Na⁺(aq) and ammonia gas NH₃(g)',
      zh: '丙酸鈉 CH₃CH₂COO⁻Na⁺(aq) 及氨氣 NH₃(g)'
    },
    wrongs: [
      { en: 'Propanoic acid CH₃CH₂COOH(aq) and ammonium hydroxide NH₄⁺(aq)', zh: '游離丙酸 CH₃CH₂COOH(aq) 及銨離子 NH₄⁺(aq)' },
      { en: 'Propan-1-ol CH₃CH₂CH₂OH(aq) and sodium cyanate', zh: '丙-1-醇 CH₃CH₂CH₂OH(aq) 及氰酸鈉' },
      { en: 'Propylamine CH₃CH₂CH₂NH₂(aq) and CO₂(g)', zh: '丙-1-胺 CH₃CH₂CH₂NH₂(aq) 及 CO₂(g)' }
    ],
    exp: {
      en: 'In hot NaOH(aq), an unsubstituted amide hydrolyses into the CARBOXYLATE SALT (CH₃CH₂COO⁻Na⁺) and releases pungent alkaline NH₃(g) (turns moist red litmus blue)! Acid hydrolysis gives RCOOH + NH₄⁺.',
      zh: '在熱強鹼 NaOH(aq) 中，無取代基酰胺水解生成「羧酸鹽（CH₃CH₂COO⁻Na⁺）」並釋出令濕潤紅色石蕊試紙變藍的氨氣 NH₃(g)！（酸性水解則生成游離羧酸及銨鹽 NH₄⁺）。'
    }
  },
  {
    id: 'w11_05',
    worldId: 11,
    stages: ['11-3', '11-BOSS'],
    difficulty: 2,
    topic: { en: '11-3 • Aspirin Functional Groups, Detergents & Polyesters', zh: '11-3 • 阿士匹靈官能基、清潔劑與縮合聚合物' },
    prompt: {
      en: 'Which statements about important organic substances in daily life are correct?\n(1) An aspirin (acetylsalicylic acid) molecule contains an ester group, a carboxylic acid group, and a benzene ring.\n(2) Soaps form insoluble scum with Ca²⁺(aq) and Mg²⁺(aq) in hard water, whereas soapless detergents do not.\n(3) Nylon-6,6 and poly(ethylene terephthalate) (PET) are formed by addition polymerisation with no small molecules eliminated.',
      zh: '下列哪些有關日常重要有機物質的陳述正確？\n(1) 阿士匹靈（乙酰水楊酸）分子含有酯基、羧基及苯環。\n(2) 肥皂在硬水中會與 Ca²⁺(aq) 及 Mg²⁺(aq) 生成難溶浮渣，非皂性清潔劑則不會。\n(3) 尼龍-6,6 及聚對苯二甲酸乙二酯（PET 聚酯）均透過加成聚合生成，不會釋出小分子。'
    },
    correct: { en: '(1) and (2) only', zh: '只有 (1) 和 (2)' },
    wrongs: [
      { en: '(1) and (3) only', zh: '只有 (1) 和 (3)' },
      { en: '(2) and (3) only', zh: '只有 (2) 和 (3)' },
      { en: '(1), (2) and (3)', zh: '(1)、(2) 和 (3)' }
    ],
    exp: {
      en: 'Nylon (polyamide) and PET (polyester) are CONDENSATION polymers formed with the elimination of small molecules such as H₂O or HCl!',
      zh: '尼龍（聚酰胺）及 PET（聚酯）屬於「縮合聚合物（condensation polymers）」，聚合時會消去 H₂O 或 HCl 等小分子，故 (3) 錯誤！'
    }
  },

  // ------------ WORLD 12: PATTERNS IN THE CHEMICAL WORLD (TOPIC XII) ------------
  {
    id: 'w12_01',
    worldId: 12,
    stages: ['12-1', '12-BOSS'],
    difficulty: 2,
    diagramId: 'diag_period3_mp',
    topic: { en: '12-1 • Period 3 Melting Points & Electrical Conductivity', zh: '12-1 • 第三週期元素熔點與導電性規律' },
    prompt: {
      en: 'Across Period 3 elements from Na to Ar at room conditions, which pair correctly identifies the element with the HIGHEST melting point and the element with the HIGHEST electrical conductivity?',
      zh: '在第三週期元素（由 Na 至 Ar）中，哪一項正確指出「熔點最高」的元素以及「導電性最高」的元素？'
    },
    correct: {
      en: 'Highest melting point: Silicon (Si) | Highest electrical conductivity: Aluminium (Al)',
      zh: '熔點最高：硅 (Si) ｜ 導電性最高：鋁 (Al)'
    },
    wrongs: [
      { en: 'Highest melting point: Aluminium (Al) | Highest electrical conductivity: Aluminium (Al)', zh: '熔點最高：鋁 (Al) ｜ 導電性最高：鋁 (Al)' },
      { en: 'Highest melting point: Silicon (Si) | Highest electrical conductivity: Silicon (Si)', zh: '熔點最高：硅 (Si) ｜ 導電性最高：硅 (Si)' },
      { en: 'Highest melting point: Sulphur (S₈) | Highest electrical conductivity: Sodium (Na)', zh: '熔點最高：硫 (S₈) ｜ 導電性最高：鈉 (Na)' }
    ],
    exp: {
      en: 'Si has a giant covalent structure requiring breaking strong covalent bonds throughout the network (highest m.p.); Al has 3 delocalised electrons per atom in its giant metallic lattice (highest conductivity from Na to Ar; Si is only a semi-conductor).',
      zh: '硅（Si）屬巨型共價結構，熔化需斷裂大量強共價鍵故熔點最高（但僅為半導體）；鋁（Al）每個原子提供 3 粒離域電子導電，故導電性冠絕第三週期！'
    }
  },
  {
    id: 'w12_02',
    worldId: 12,
    stages: ['12-1', '12-BOSS'],
    difficulty: 2,
    diagramId: 'diag_period3_mp',
    topic: { en: '12-1 • Melting Point Order of Period 3 Non-Metals', zh: '12-1 • 第三週期非金屬簡單分子的熔點次序' },
    prompt: {
      en: 'Arrange the Period 3 non-metallic elements phosphorus, sulphur, chlorine, and argon in decreasing order of melting point:',
      zh: '把第三週期非金屬元素磷、硫、氯和氬按「熔點由高至低」排列：'
    },
    correct: {
      en: 'Sulphur (S₈) > Phosphorus (P₄) > Chlorine (Cl₂) > Argon (Ar)',
      zh: '硫 (S₈) > 磷 (P₄) > 氯 (Cl₂) > 氬 (Ar)'
    },
    wrongs: [
      { en: 'Phosphorus (P₄) > Sulphur (S₈) > Chlorine (Cl₂) > Argon (Ar)', zh: '磷 (P₄) > 硫 (S₈) > 氯 (Cl₂) > 氬 (Ar)' },
      { en: 'Argon (Ar) > Chlorine (Cl₂) > Sulphur (S₈) > Phosphorus (P₄)', zh: '氬 (Ar) > 氯 (Cl₂) > 硫 (S₈) > 磷 (P₄)' },
      { en: 'Sulphur (S₈) > Chlorine (Cl₂) > Phosphorus (P₄) > Argon (Ar)', zh: '硫 (S₈) > 氯 (Cl₂) > 磷 (P₄) > 氬 (Ar)' }
    ],
    exp: {
      en: 'All four exist as simple molecules held by van der Waals’ forces, which increase with molecular size / total electrons: S₈ (8 atoms) > P₄ (4 atoms) > Cl₂ (2 atoms) > Ar (monoatomic).',
      zh: '四者均為簡單分子結構，分子越大（電子總數越多），范德華力越強：八原子分子 S₈ > 四原子 P₄ > 雙原子 Cl₂ > 單原子 Ar！'
    }
  },
  {
    id: 'w12_03',
    worldId: 12,
    stages: ['12-2', '12-BOSS'],
    difficulty: 3,
    topic: { en: '12-2 • Period 3 Oxides Behaviour in Water & Acid-Base Nature', zh: '12-2 • 第三週期氧化物對水行為及酸鹼性' },
    prompt: {
      en: 'Samples of Al₂O₃(s), SiO₂(s), and P₄O₁₀(s) are added separately to distilled water at 25 °C. Which row correctly describes the pH of the resulting liquid and the oxide classification?',
      zh: '在 25 °C 下把 Al₂O₃(s)、SiO₂(s) 及 P₄O₁₀(s) 分別加入蒸餾水中。下列哪項正確描述所得液體的 pH 及氧化物的酸鹼分類？'
    },
    correct: {
      en: 'Al₂O₃ (amphoteric) & SiO₂ (acidic) stay insoluble at pH 7; P₄O₁₀ (acidic) reacts vigorously to give H₃PO₄(aq) with pH < 2.',
      zh: 'Al₂O₃（兩性）與 SiO₂（酸性）均不溶於水維持 pH 7；P₄O₁₀（酸性）與水劇烈反應生成磷酸 H₃PO₄(aq)（pH < 2）。'
    },
    wrongs: [
      { en: 'SiO₂ dissolves in water to give silicic acid with pH < 4; Al₂O₃ stays at pH 7.', zh: 'SiO₂ 溶於水生成硅酸令 pH < 4；Al₂O₃ 維持 pH 7。' },
      { en: 'Al₂O₃ dissolves in water to form an alkaline solution (pH > 9).', zh: 'Al₂O₃ 溶於水形成鹼性溶液（pH > 9）。' },
      { en: 'All three oxides dissolve readily in cold water to alter the pH.', zh: '三種氧化物均易溶於冷水並改變溶液的 pH。' }
    ],
    exp: {
      en: 'Both Al₂O₃ (giant ionic with covalent character, amphoteric) and SiO₂ (giant covalent, acidic) are INSOLUBLE in water, leaving water at pH 7! P₄O₁₀ + 6H₂O ➔ 4H₃PO₄.',
      zh: 'Al₂O₃（兩性氧化物）及 SiO₂（巨型共價酸性氧化物）均「不溶於水」，故水維持 pH 7！P₄O₁₀ 則與水劇烈反應生成磷酸（P₄O₁₀ + 6H₂O ➔ 4H₃PO₄）。'
    }
  },
  {
    id: 'w12_04',
    worldId: 12,
    stages: ['12-3', '12-BOSS'],
    difficulty: 2,
    topic: { en: '12-3 • Transition Metal Properties: Coloured Ions & Catalysts', zh: '12-3 • 過渡金屬特性：有色離子、多變氧化態與催化劑' },
    prompt: {
      en: 'Which statement concerning transition metals across the first d-block series is INCORRECT?',
      zh: '下列哪項有關第一過渡金屬系列的陳述「不正確」？'
    },
    correct: {
      en: 'All aqueous cations of elements from Sc to Zn are coloured (including Zn²⁺(aq) and Sc³⁺(aq)).',
      zh: '由鈧（Sc）至鋅（Zn）所有元素的水合陽離子均帶有顏色（包括 Zn²⁺(aq) 和 Sc³⁺(aq)）。'
    },
    wrongs: [
      { en: 'Manganese exhibits multiple oxidation states such as +2 in Mn²⁺, +4 in MnO₂, and +7 in MnO₄⁻.', zh: '錳在化合物中展現多種氧化態，例如 Mn²⁺ (+2)、MnO₂ (+4) 及 MnO₄⁻ (+7)。' },
      { en: 'Fe³⁺(aq) is yellow-brown, Fe²⁺(aq) is pale green, Cr³⁺(aq) is green, and Cu²⁺(aq) is blue.', zh: 'Fe³⁺(aq) 呈黃棕色、Fe²⁺(aq) 呈淺綠色、Cr³⁺(aq) 呈綠色，而 Cu²⁺(aq) 呈藍色。' },
      { en: 'Finely divided iron and MnO₂ act as effective catalysts in chemical reactions.', zh: '鐵粉及二氧化錳 MnO₂ 均能於化學反應中作有效催化劑。' }
    ],
    exp: {
      en: 'Zn²⁺(aq) and Sc³⁺(aq) are COLOURLESS in aqueous solution and do NOT show variable oxidation states or typical transition-metal properties.',
      zh: 'Zn²⁺(aq) 與 Sc³⁺(aq) 在水溶液中均為「無色」，且不具多變氧化態！'
    }
  }
];

// ============================================================================
// PARAMETRIC ANTI-MEMORISATION GENERATORS: WORLDS 7 – 12 (IN-SYLLABUS ONLY!)
// ============================================================================
export const buildParametricW7ToW12 = (worldId, stCode, isBoss) => {
  const gen = [];

  // ---- WORLD 7: Redox Stoichiometry (Acidified KMnO4 vs Fe2+ / Oxalate) (Lv.2 - Lv.3) ----
  if (worldId === 7 && (stCode === '7-2' || isBoss)) {
    [16.0, 20.0, 22.5, 24.0].forEach((vMn) => {
      const mMn = 0.02;
      const molMn = (mMn * vMn) / 1000;
      const molFe = molMn * 5;
      const concFe = (molFe / 0.025).toFixed(3);
      const trap1to1 = (molMn / 0.025).toFixed(3);
      gen.push(
        makeBiQ({
          id: `w7_rdx_${vMn}`,
          worldId: 7,
          stages: ['7-2', '7-BOSS'],
          difficulty: 2,
          isCalc: true,
          topic: { en: '7-2 • Redox Stoichiometry (MnO₄⁻ / H⁺ + Fe²⁺)', zh: '7-2 • 氧化還原摩耳比計算 (MnO₄⁻ / H⁺ + Fe²⁺)' },
          prompt: {
            en: `25.0 cm³ of FeSO₄(aq) acidified with dilute H₂SO₄(aq) requires ${vMn.toFixed(1)} cm³ of 0.0200 mol dm⁻³ KMnO₄(aq) to reach a permanent pale pink end-point. Given MnO₄⁻(aq) + 5Fe²⁺(aq) + 8H⁺(aq) ➔ Mn²⁺(aq) + 5Fe³⁺(aq) + 4H₂O(l), calculate [Fe²⁺(aq)].`,
            zh: `以稀硫酸酸化的 25.0 cm³ FeSO₄(aq) 需用 ${vMn.toFixed(1)} cm³ 的 0.0200 mol dm⁻³ KMnO₄(aq) 滴定至呈持久淺粉紅色終點。根據 MnO₄⁻ + 5Fe²⁺ + 8H⁺ ➔ Mn²⁺ + 5Fe³⁺ + 4H₂O，計算 FeSO₄(aq) 的摩耳濃度。`
          },
          correct: { en: `${concFe} mol dm⁻³`, zh: `${concFe} mol dm⁻³` },
          wrongs: [
            { en: `${trap1to1} mol dm⁻³`, zh: `${trap1to1} mol dm⁻³` },
            { en: `${(Number(concFe) * 0.5).toFixed(3)} mol dm⁻³`, zh: `${(Number(concFe) * 0.5).toFixed(3)} mol dm⁻³` },
            { en: `${(Number(concFe) * 2).toFixed(3)} mol dm⁻³`, zh: `${(Number(concFe) * 2).toFixed(3)} mol dm⁻³` }
          ],
          exp: {
            en: `Moles of MnO₄⁻ = 0.0200 × (${vMn.toFixed(1)}/1000) = ${molMn.toFixed(6)} mol. By 1 : 5 mole ratio, moles of Fe²⁺ = 5 × ${molMn.toFixed(6)} = ${molFe.toFixed(5)} mol ➔ [Fe²⁺] = ${molFe.toFixed(5)} ÷ 0.0250 = ${concFe} mol dm⁻³!`,
            zh: `MnO₄⁻ 摩耳數 = ${molMn.toFixed(6)} mol；按 1 : 5 電子轉移比例，Fe²⁺ 摩耳數 = 5 × ${molMn.toFixed(6)} = ${molFe.toFixed(5)} mol ➔ 除以 0.0250 dm³ 得 ${concFe} mol dm⁻³！`
          }
        })
      );
    });
  }

  // ---- WORLD 8: Simple Calorimetry (Lv.2) & Hess's Law Enthalpy Cycles (Lv.3) ----
  if (worldId === 8) {
    if (stCode === '8-2' || isBoss) {
      [
        [50.0, 1.0, 6.4, '-53.5'],
        [50.0, 1.0, 6.8, '-56.8'],
        [100.0, 0.5, 3.4, '-56.8'],
        [25.0, 2.0, 13.0, '-54.3']
      ].forEach(([volEach, molar, dt, ansDh], idx) => {
        const totalMass = volEach * 2;
        const molWater = (volEach / 1000) * molar;
        const qKj = ((totalMass * 4.18 * dt) / 1000).toFixed(2);
        const posTrap = ansDh.replace('-', '+');
        const halfMassTrap = (Number(ansDh) / 2).toFixed(1);
        gen.push(
          makeBiQ({
            id: `w8_cal_${idx}`,
            worldId: 8,
            stages: ['8-2', '8-BOSS'],
            difficulty: 2,
            isCalc: true,
            topic: { en: '8-2 • Simple Calorimetry ΔH of Neutralisation', zh: '8-2 • 簡單量熱法求中和焓變' },
            prompt: {
              en: `Mixing ${volEach.toFixed(1)} cm³ of ${molar.toFixed(2)} M HCl(aq) with ${volEach.toFixed(1)} cm³ of ${molar.toFixed(2)} M NaOH(aq) in an expanded polystyrene cup gives a maximum temperature rise of +${dt.toFixed(1)} °C. Calculate ΔH of neutralisation. (Specific heat capacity = 4.18 J g⁻¹ K⁻¹; density = 1.00 g cm⁻³)`,
              zh: `在發泡膠杯內混合 ${volEach.toFixed(1)} cm³ ${molar.toFixed(2)} M HCl(aq) 與 ${volEach.toFixed(1)} cm³ ${molar.toFixed(2)} M NaOH(aq)，錄得最高溫升為 +${dt.toFixed(1)} °C。計算中和焓變 ΔH。（比熱容 = 4.18 J g⁻¹ K⁻¹；溶液密度 = 1.00 g cm⁻³）`
            },
            correct: { en: `${ansDh} kJ mol⁻¹`, zh: `${ansDh} kJ mol⁻¹` },
            wrongs: [
              { en: `${posTrap} kJ mol⁻¹`, zh: `${posTrap} kJ mol⁻¹` },
              { en: `${halfMassTrap} kJ mol⁻¹`, zh: `${halfMassTrap} kJ mol⁻¹` },
              { en: `-${qKj} kJ mol⁻¹`, zh: `-${qKj} kJ mol⁻¹` }
            ],
            exp: {
              en: `Total solution mass m = ${volEach} + ${volEach} = ${totalMass} g! Heat released Q = (${totalMass} × 4.18 × ${dt}) ÷ 1000 = ${qKj} kJ. Moles of H₂O formed = ${molWater.toFixed(3)} mol. Exothermic ΔH = −${qKj} ÷ ${molWater.toFixed(3)} = ${ansDh} kJ mol⁻¹!`,
              zh: `溶液總質量 m = ${totalMass} g！放熱 Q = (${totalMass} × 4.18 × ${dt}) ÷ 1000 = ${qKj} kJ；生成水 ${molWater.toFixed(3)} mol；放熱反應必帶負號 ΔH = −${qKj} ÷ ${molWater.toFixed(3)} = ${ansDh} kJ mol⁻¹！`
            }
          })
        );
      });
    }

    if (stCode === '8-3' || isBoss) {
      [
        ['CH₄(g)', 1, 2, -890, -76],
        ['C₂H₆(g)', 2, 3, -1560, -86],
        ['C₃H₈(g)', 3, 4, -2220, -106],
        ['CH₃OH(l)', 1, 2, -726, -240]
      ].forEach(([comp, nC, nH2, dhcComp, ansDhf], idx) => {
        const sumElem = nC * -394 + nH2 * -286;
        const signTrap = (sumElem + dhcComp);
        gen.push(
          makeBiQ({
            id: `w8_hess_${idx}`,
            worldId: 8,
            stages: ['8-3', '8-BOSS'],
            difficulty: 3,
            isCalc: true,
            diagramId: 'diag_enthalpy_cycle',
            topic: { en: `8-3 • Hess’s Law Cycle for ΔH°f[${comp}]`, zh: `8-3 • 赫斯定律循環求標準生成焓變 (${comp})` },
            prompt: {
              en: `Given standard enthalpy changes of combustion ΔH°c:\nC(graphite) = −394 kJ mol⁻¹, H₂(g) = −286 kJ mol⁻¹, ${comp} = ${dhcComp} kJ mol⁻¹.\nCalculate the standard enthalpy change of formation ΔH°f of ${comp}.`,
              zh: `已知標準燃燒焓變 ΔH°c：\nC(石墨) = −394 kJ mol⁻¹、H₂(g) = −286 kJ mol⁻¹、${comp} = ${dhcComp} kJ mol⁻¹。\n利用赫斯定律計算 ${comp} 的標準生成焓變 ΔH°f。`
            },
            correct: { en: `${ansDhf} kJ mol⁻¹`, zh: `${ansDhf} kJ mol⁻¹` },
            wrongs: [
              { en: `+${Math.abs(ansDhf)} kJ mol⁻¹`, zh: `+${Math.abs(ansDhf)} kJ mol⁻¹` },
              { en: `${signTrap} kJ mol⁻¹`, zh: `${signTrap} kJ mol⁻¹` },
              { en: `${(-394 - 286 - dhcComp)} kJ mol⁻¹`, zh: `${(-394 - 286 - dhcComp)} kJ mol⁻¹` }
            ],
            exp: {
              en: `By Hess’s Law using combustion data: ΔH°f[${comp}] = ${nC}(−394) + ${nH2}(−286) − (${dhcComp}) = ${sumElem} + ${Math.abs(dhcComp)} = ${ansDhf} kJ mol⁻¹!`,
              zh: `由燃燒焓變求生成焓變：ΔH°f[${comp}] = ΣΔH°c(成分元素) − ΔH°c(化合物) = ${nC}(−394) + ${nH2}(−286) − (${dhcComp}) = ${ansDhf} kJ mol⁻¹！`
            }
          })
        );
      });
    }
  }

  // ---- WORLD 9: Molar Gas Volume at r.t.p. (24.0 dm³) & Liquid H2O Trap (Lv.2 - Lv.3) ----
  if (worldId === 9 && (stCode === '9-2' || isBoss)) {
    [1.68, 3.36, 4.20, 8.40].forEach((mBake) => {
      const molNaHCO3 = mBake / 84.0;
      const molCO2 = molNaHCO3 / 2;
      const volCm3 = Math.round(molCO2 * 24000);
      const trapBothGas = volCm3 * 2; // Trap counting H2O as gas at r.t.p.!
      gen.push(
        makeBiQ({
          id: `w9_gas_${mBake}`,
          worldId: 9,
          stages: ['9-2', '9-BOSS'],
          difficulty: 3,
          isCalc: true,
          topic: { en: '9-2 • Gas Volume at r.t.p. (Liquid Water Trap!)', zh: '9-2 • 常溫常壓氣體體積計算（液態水物態陷阱！）' },
          prompt: {
            en: `${mBake.toFixed(2)} g of baking soda NaHCO₃(s) (M = 84.0 g mol⁻¹) undergoes complete thermal decomposition: 2NaHCO₃(s) ➔ Na₂CO₃(s) + H₂O + CO₂. After cooling back to r.t.p., what total volume of GAS is collected? (Molar volume of gas at r.t.p. = 24.0 dm³ mol⁻¹)`,
            zh: `把 ${mBake.toFixed(2)} g 小蘇打 NaHCO₃(s)（式量 = 84.0）完全熱分解：2NaHCO₃(s) ➔ Na₂CO₃(s) + H₂O + CO₂。冷卻回常溫常壓（r.t.p.）後，收集所得「氣體」總體積是多少 cm³？（常溫常壓氣體摩耳體積 = 24.0 dm³ mol⁻¹）`
          },
          correct: { en: `${volCm3} cm³`, zh: `${volCm3} cm³` },
          wrongs: [
            { en: `${trapBothGas} cm³`, zh: `${trapBothGas} cm³` },
            { en: `${volCm3 * 3} cm³`, zh: `${volCm3 * 3} cm³` },
            { en: `${Math.round(volCm3 / 2)} cm³`, zh: `${Math.round(volCm3 / 2)} cm³` }
          ],
          exp: {
            en: `At r.t.p., H₂O is a LIQUID, so ONLY CO₂(g) is collected as gas! Moles of NaHCO₃ = ${mBake.toFixed(2)} / 84.0 = ${molNaHCO3.toFixed(3)} mol ➔ moles of CO₂(g) = ½ × ${molNaHCO3.toFixed(3)} = ${molCO2.toFixed(4)} mol ➔ Volume = ${molCO2.toFixed(4)} × 24,000 = ${volCm3} cm³ (Trap ${trapBothGas} cm³ wrongly counts H₂O(l) as a gas!).`,
            zh: `冷卻至常溫常壓時 H₂O 凝結為液體，故只有 CO₂(g) 計入氣體體積！n(NaHCO₃) = ${molNaHCO3.toFixed(3)} mol ➔ n(CO₂) = ${molCO2.toFixed(4)} mol ➔ 乘 24,000 cm³ 得 ${volCm3} cm³（陷阱 ${trapBothGas} cm³ 誤把液態水當成氣體！）。`
          }
        })
      );
    });
  }

  // ---- WORLD 10: Homogeneous Equilibrium Kc & Reaction Quotient Qc (Lv.2 - Lv.3) ----
  if (worldId === 10) {
    [
      [1.0, 1.0, 1.6, 2.0, '64.0', '8.0'],
      [1.0, 1.0, 1.5, 2.0, '36.0', '6.0'],
      [2.0, 2.0, 3.0, 5.0, '36.0', '1.2']
    ].forEach(([nH, nI, eqHI, volDm3, ansKc, trapNoSq], idx) => {
      const eqH = (nH - eqHI / 2).toFixed(2);
      gen.push(
        makeBiQ({
          id: `w10_kc_${idx}`,
          worldId: 10,
          stages: ['10-2', '10-BOSS'],
          difficulty: 2,
          isCalc: true,
          topic: { en: '10-2 • Homogeneous Equilibrium Constant Kc (ICE Table)', zh: '10-2 • 均相平衡常數 Kc 計算' },
          prompt: {
            en: `${nH.toFixed(2)} mol of H₂(g) and ${nI.toFixed(2)} mol of I₂(g) are sealed in a ${volDm3.toFixed(1)} dm³ container at constant T: H₂(g) + I₂(g) ⇌ 2HI(g). At equilibrium, ${eqHI.toFixed(2)} mol of HI(g) is present. Calculate Kc.`,
            zh: `在恆溫下把 ${nH.toFixed(2)} mol H₂(g) 與 ${nI.toFixed(2)} mol I₂(g) 密封於 ${volDm3.toFixed(1)} dm³ 容器內反應：H₂(g) + I₂(g) ⇌ 2HI(g)。達致平衡時有 ${eqHI.toFixed(2)} mol HI(g)。求 Kc。`
          },
          correct: { en: `${ansKc} (no units)`, zh: `${ansKc}（無單位）` },
          wrongs: [
            { en: `${trapNoSq} (no units)`, zh: `${trapNoSq}（無單位）` },
            { en: `${(Number(ansKc) / 4).toFixed(1)} (no units)`, zh: `${(Number(ansKc) / 4).toFixed(1)}（無單位）` },
            { en: `${((eqHI * eqHI) / (nH * nI)).toFixed(1)} (no units)`, zh: `${((eqHI * eqHI) / (nH * nI)).toFixed(1)}（無單位）` }
          ],
          exp: {
            en: `Forming ${eqHI.toFixed(2)} mol HI consumes ${(eqHI / 2).toFixed(2)} mol H₂ and ${(eqHI / 2).toFixed(2)} mol I₂, leaving ${eqH} mol of each. Kc = ([HI]²) / ([H₂][I₂]) = (${(eqHI / volDm3).toFixed(2)})² ÷ (${(Number(eqH) / volDm3).toFixed(2)} × ${(Number(eqH) / volDm3).toFixed(2)}) = ${ansKc}!`,
            zh: `生成 ${eqHI.toFixed(2)} mol HI 消耗各 ${(eqHI / 2).toFixed(2)} mol 的 H₂ 及 I₂，平衡時各餘 ${eqH} mol；代入 Kc = [HI]² / ([H₂][I₂]) 得 ${ansKc}（無單位）！`
          }
        })
      );
    });

    // Reaction Quotient Qc vs Kc Direction Prediction (Lv.3)
    [
      [4.0, 0.20, 0.20, 0.60, 9.0, 'Qc = 9.0 > Kc (4.0) ➔ net backward reaction (shifts left)', 'Qc = 9.0 > Kc (4.0) ➔ 進行淨逆反應（平衡向左移）'],
      [25.0, 0.20, 0.20, 0.40, 4.0, 'Qc = 4.0 < Kc (25.0) ➔ net forward reaction (shifts right)', 'Qc = 4.0 < Kc (25.0) ➔ 進行淨正反應（平衡向右移）']
    ].forEach(([kcVal, cA, cB, cC, qcVal, ansEn, ansZh], idx) => {
      gen.push(
        makeBiQ({
          id: `w10_qc_${idx}`,
          worldId: 10,
          stages: ['10-2', '10-BOSS'],
          difficulty: 3,
          isCalc: true,
          topic: { en: '10-2 • Reaction Quotient Qc vs Kc Shift Prediction', zh: '10-2 • 利用反應商 Qc 預測平衡移動方向' },
          prompt: {
            en: `For homogeneous reaction A(g) + B(g) ⇌ 2C(g), Kc = ${kcVal.toFixed(1)} at 500 K. At a certain instant, [A] = ${cA.toFixed(2)} M, [B] = ${cB.toFixed(2)} M, and [C] = ${cC.toFixed(2)} M. Deduce Qc and the direction of shift:`,
            zh: `均相氣體反應 A(g) + B(g) ⇌ 2C(g) 在 500 K 時 Kc = ${kcVal.toFixed(1)}。某時刻測得 [A] = ${cA.toFixed(2)} M、[B] = ${cB.toFixed(2)} M、[C] = ${cC.toFixed(2)} M。求反應商 Qc 及平衡移動方向：`
          },
          correct: { en: ansEn, zh: ansZh },
          wrongs: [
            {
              en: qcVal > kcVal ? `Qc = ${qcVal.toFixed(1)} > Kc ➔ net forward reaction (shifts right)` : `Qc = ${qcVal.toFixed(1)} < Kc ➔ net backward reaction (shifts left)`,
              zh: qcVal > kcVal ? `Qc = ${qcVal.toFixed(1)} > Kc ➔ 進行淨正反應（向右移）` : `Qc = ${qcVal.toFixed(1)} < Kc ➔ 進行淨逆反應（向左移）`
            },
            { en: 'System is already at dynamic equilibrium (no shift)', zh: '體系已處於動態平衡（不發生移動）' },
            { en: `Kc changes to ${qcVal.toFixed(1)} immediately`, zh: `平衡常數 Kc 即時變為 ${qcVal.toFixed(1)}` }
          ],
          exp: {
            en: `Qc = [C]² / ([A][B]) = (${cC})² / (${cA} × ${cB}) = ${qcVal.toFixed(1)}. When Qc > Kc, shifts LEFT; when Qc < Kc, shifts RIGHT!`,
            zh: `Qc = [C]² / ([A][B]) = ${qcVal.toFixed(1)}；當 Qc > Kc 時生成物過多必向左移，當 Qc < Kc 時則向右移！`
          }
        })
      );
    });
  }

  // ---- WORLD 11: Organic Synthesis Percentage Yield Calculation (Lv.2) ----
  if (worldId === 11 && (stCode === '11-2' || stCode === '11-3' || isBoss)) {
    [
      [6.0, 9.2, 5.72, '65.0%', '乙醇 (6.0 g = 0.130 mol) 過量；乙酸 (6.0 g = 0.100 mol) 限量 ➔ 理論乙酸乙酯 8.80 g'],
      [9.0, 9.2, 7.48, '56.7%', '丙-1-醇 / 酯化限量摩耳計算']
    ];
    // Clean Propan-1-ol (M=60.0) -> Propanoic acid (M=74.0) Oxidation % Yield
    [
      [6.0, 5.18, '70.0%'],
      [9.0, 8.33, '75.0%'],
      [12.0, 11.84, '80.0%']
    ].forEach(([mAlc, mAcidActual, ansYield], idx) => {
      const molAlc = mAlc / 60.0;
      const theoMass = (molAlc * 74.0).toFixed(2);
      const rawMassTrap = ((mAcidActual / mAlc) * 100).toFixed(1) + '%';
      gen.push(
        makeBiQ({
          id: `w11_yld_${idx}`,
          worldId: 11,
          stages: ['11-2', '11-BOSS'],
          difficulty: 2,
          isCalc: true,
          topic: { en: '11-2 • Percentage Yield of Organic Oxidation', zh: '11-2 • 有機合成氧化反應的百分產率' },
          prompt: {
            en: `${mAlc.toFixed(2)} g of propan-1-ol (M = 60.0 g mol⁻¹) is heated under reflux with excess acidified K₂Cr₂O₇(aq). After distillation purification, ${mAcidActual.toFixed(2)} g of propanoic acid (M = 74.0 g mol⁻¹) is isolated. Calculate the percentage yield.`,
            zh: `把 ${mAlc.toFixed(2)} g 丙-1-醇（M = 60.0 g mol⁻¹）與過量酸化 K₂Cr₂O₇(aq) 回流共熱，經純化後收集得 ${mAcidActual.toFixed(2)} g 丙酸（M = 74.0 g mol⁻¹）。計算該製備的百分產率。`
          },
          correct: { en: ansYield, zh: ansYield },
          wrongs: [
            { en: rawMassTrap, zh: rawMassTrap },
            { en: `${(Number(ansYield.replace('%', '')) * 0.81).toFixed(1)}%`, zh: `${(Number(ansYield.replace('%', '')) * 0.81).toFixed(1)}%` },
            { en: '92.5%', zh: '92.5%' }
          ],
          exp: {
            en: `Moles of propan-1-ol = ${mAlc.toFixed(2)} ÷ 60.0 = ${molAlc.toFixed(3)} mol. Theoretical yield of propanoic acid = ${molAlc.toFixed(3)} × 74.0 = ${theoMass} g. % yield = (${mAcidActual.toFixed(2)} ÷ ${theoMass}) × 100% = ${ansYield} (Never divide actual mass directly by starting alcohol mass!).`,
            zh: `丙-1-醇摩耳數 = ${molAlc.toFixed(3)} mol ➔ 丙酸理論產量 = ${molAlc.toFixed(3)} × 74.0 = ${theoMass} g ➔ 百分產率 = (${mAcidActual.toFixed(2)} ÷ ${theoMass}) × 100% = ${ansYield}（切忌直接把產物質量除以起始醇質量！）。`
          }
        })
      );
    });
  }

  // ---- WORLD 12: Period 3 Oxide Stoichiometry (P4O10 + NaOH) (Lv.3) ----
  if (worldId === 12 && (stCode === '12-2' || isBoss)) {
    [0.05, 0.10, 0.15].forEach((molP4O10) => {
      const molNaOH = (molP4O10 * 12).toFixed(2);
      const vol2M = ((Number(molNaOH) / 2.0) * 1000).toFixed(0);
      gen.push(
        makeBiQ({
          id: `w12_p4o10_${molP4O10}`,
          worldId: 12,
          stages: ['12-2', '12-BOSS'],
          difficulty: 3,
          isCalc: true,
          topic: { en: '12-2 • Neutralisation Stoichiometry of P₄O₁₀', zh: '12-2 • 十氧化四磷 P₄O₁₀ 與強鹼完全中和計算' },
          prompt: {
            en: `${molP4O10.toFixed(2)} mol of phosphorus pentoxide P₄O₁₀(s) reacts with water to form H₃PO₄(aq), which is then completely neutralised to Na₃PO₄(aq) using 2.00 mol dm⁻³ NaOH(aq). Find the volume of NaOH(aq) required.`,
            zh: `把 ${molP4O10.toFixed(2)} mol 的 P₄O₁₀(s) 溶於水生成磷酸 H₃PO₄(aq)，再用 2.00 mol dm⁻³ NaOH(aq) 完全中和生成正磷酸鈉 Na₃PO₄(aq)。求所需 NaOH(aq) 的體積。`
          },
          correct: { en: `${vol2M} cm³`, zh: `${vol2M} cm³` },
          wrongs: [
            { en: `${Math.round(Number(vol2M) / 3)} cm³`, zh: `${Math.round(Number(vol2M) / 3)} cm³` },
            { en: `${Math.round(Number(vol2M) / 4)} cm³`, zh: `${Math.round(Number(vol2M) / 4)} cm³` },
            { en: `${Math.round(Number(vol2M) / 2)} cm³`, zh: `${Math.round(Number(vol2M) / 2)} cm³` }
          ],
          exp: {
            en: `P₄O₁₀ + 6H₂O ➔ 4H₃PO₄, and each tribasic H₃PO₄ reacts with 3 NaOH (overall: P₄O₁₀ + 12NaOH ➔ 4Na₃PO₄ + 6H₂O)! Moles of NaOH = 12 × ${molP4O10.toFixed(2)} = ${molNaOH} mol ➔ Volume = (${molNaOH} ÷ 2.00) × 1000 = ${vol2M} cm³!`,
            zh: `1 mol P₄O₁₀ 生成 4 mol 三元酸 H₃PO₄，共需 4 × 3 = 12 mol NaOH（總式 P₄O₁₀ + 12NaOH ➔ 4Na₃PO₄ + 6H₂O）！n(NaOH) = ${molNaOH} mol ➔ 除以 2.00 M 得 ${vol2M} cm³！`
          }
        })
      );
    });
  }

  return gen;
};
