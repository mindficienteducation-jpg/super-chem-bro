// src/data/qbWorld1.js
// World 1: Planet Earth — Adapted from Drive Past-Paper Compilation (PP 1 Planet Earth, 2025 Update)
// Prioritises modified HKDSE (2013–2025) MCQs first, with full vector diagrams matching PP 1 figures!
// Source citations appear EXCLUSIVELY inside post-answer explanations (`exp`).

export const DIFFICULTY_META = {
  1: {
    level: 1,
    stars: '★☆☆',
    label: { en: '★☆☆ Lv.1 Foundation', zh: '★☆☆ Lv.1 基礎概念' },
    badgeCls: 'bg-emerald-100 text-emerald-900 border-emerald-500'
  },
  2: {
    level: 2,
    stars: '★★☆',
    label: { en: '★★☆ Lv.2 DSE Standard', zh: '★★☆ Lv.2 標準實戰' },
    badgeCls: 'bg-amber-100 text-amber-950 border-amber-500'
  },
  3: {
    level: 3,
    stars: '★★★',
    label: { en: '★★★ Lv.3 5** Trap', zh: '★★★ Lv.3 5** 奪星陷阱' },
    badgeCls: 'bg-rose-100 text-rose-950 border-rose-600'
  }
};

export const shuffleArray = (arr) => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

export const makeBiQ = ({
  id,
  worldId,
  stages = [],
  difficulty = 2,
  isDsePriority = false,
  isCalc = false,
  diagramId = null,
  familyId = null,
  topic,
  prompt,
  correct,
  wrongs,
  exp
}) => {
  const letters = ['A', 'B', 'C', 'D'];
  const validWrongs = [];
  for (const w of wrongs) {
    if (w && (w.en !== correct.en || w.zh !== correct.zh)) {
      validWrongs.push(w);
    }
    if (validWrongs.length === 3) break;
  }
  while (validWrongs.length < 3) {
    const n = validWrongs.length + 1;
    validWrongs.push({ en: `None of the above (${n})`, zh: `以上皆非 (${n})` });
  }

  const pool = shuffleArray([
    { isAns: true, text: correct },
    ...validWrongs.map((w) => ({ isAns: false, text: w }))
  ]);

  const ansIdx = pool.findIndex((item) => item.isAns);

  return {
    id,
    worldId,
    stages,
    difficulty,
    diffMeta: DIFFICULTY_META[difficulty] || DIFFICULTY_META[2],
    isDsePriority: Boolean(isDsePriority),
    isCalc: Boolean(isCalc),
    diagramId,
    familyId: familyId || id,
    topic,
    prompt,
    opts: pool.map((item, idx) => ({
      key: letters[idx],
      text: item.text
    })),
    ans: letters[ansIdx],
    exp
  };
};

// Compact Bilingual Drive Past-Paper Question Helper (appends source ONLY inside `exp`)
export const ppQ = (
  id,
  worldId,
  stages,
  difficulty,
  isDsePriority,
  srcTagEn,
  srcTagZh,
  topicEn,
  topicZh,
  promptEn,
  promptZh,
  correctEn,
  correctZh,
  wrongPairs,
  expEn,
  expZh,
  extra = {}
) => ({
  id,
  worldId,
  stages,
  difficulty,
  isDsePriority,
  isCalc: Boolean(extra.isCalc),
  diagramId: extra.diagramId || null,
  familyId: extra.familyId || id,
  topic: { en: topicEn, zh: topicZh },
  prompt: { en: promptEn, zh: promptZh },
  correct: { en: correctEn, zh: correctZh },
  wrongs: wrongPairs.map(([en, zh]) => ({ en, zh })),
  exp: {
    en: `${expEn}\n📌 Source: ${srcTagEn}`,
    zh: `${expZh}\n📌 題源：${srcTagZh}`
  }
});

// ============================================================================
// WORLD 1 STATIC PAST-PAPER ADAPTATIONS (66 DISTINCT ITEMS + 3 CALC FAMILIES)
// ============================================================================
export const RAW_WORLD_1_STATIC = [
  // ==================== STAGE 1-1: THE ATMOSPHERE (17 STATIC) ====================
  ppQ(
    'w1_1_dse01', 1, ['1-1'], 1, true,
    'Adapted from HKDSE 2017 Paper 1A Q14 (PP 1 Q36 — options modified)',
    '改編自 HKDSE 2017 Paper 1A Q14（PP 1 Q36，選項已改動）',
    '1-1 • Properties & Chemical Test of Oxygen Gas', '1-1 • 氧氣的性質與化學測試',
    'Which of the following statements concerning pure oxygen gas isolated from air is CORRECT?',
    '下列哪項有關由空氣分離所得純氧氣的陳述正確？',
    'It relights a glowing splint and does not change the colour of moist pH paper.',
    '它能令帶有餘燼的木條重燃，且不會改變濕潤 pH 試紙的顏色。',
    [
      ['It turns moist pH paper blue.', '它能令濕潤的 pH 試紙變藍色。'],
      ['It turns moist pH paper red.', '它能令濕潤的 pH 試紙變紅色。'],
      ['It gives a "pop" sound when tested with a burning splint.', '用燃燒中的木條測試時會發出「噗」一聲。']
    ],
    'Oxygen is a neutral gas that supports combustion and relights a glowing splint (hydrogen gives a "pop" sound with a burning splint).'
    ,
    '氧氣屬中性助燃氣體，能令帶有餘燼的木條重燃（發出「噗」一聲的是氫氣）。'
  ),
  ppQ(
    'w1_1_dse02', 1, ['1-1'], 2, true,
    'Adapted from HKDSE 2022 Paper 1A Q17 (PP 1 Q43 — processes modified)',
    '改編自 HKDSE 2022 Paper 1A Q17（PP 1 Q43，實驗過程已改動）',
    '1-1 • Scope of Simple Distillation Set-up', '1-1 • 簡單蒸餾裝置的適用範圍',
    'Refer to the experimental set-up shown above. Which of the following processes can be performed by using this set-up?\n(1) Obtaining pure water from filtered sea water\n(2) Obtaining pure nitrogen gas from liquefied air\n(3) Obtaining pure ethanol from an aqueous ethanol mixture',
    '參考上圖的實驗裝置，該裝置可用於進行下列哪項過程？\n(1) 從已過濾的海水中提取純水\n(2) 從液態空氣中分離出純氮氣\n(3) 從乙醇水溶液中分離出純乙醇',
    '(1) only', '只有 (1)',
    [
      ['(3) only', '只有 (3)'],
      ['(1) and (2) only', '只有 (1) 和 (2)'],
      ['(1) and (3) only', '只有 (1) 和 (3)']
    ],
    'This set-up is SIMPLE distillation (no fractionating column!), which separates a volatile solvent (water) from non-volatile dissolved solids (salts). Separating miscible liquids with close boiling points (liquefied air or ethanol/water) requires FRACTIONAL distillation!',
    '圖中裝置並沒有分餾柱，屬於「簡單蒸餾」，只適用於把水與不揮發的溶解鹽分開；分離液態空氣或乙醇水溶液必須使用「分餾法」！',
    { diagramId: 'diag_pp1_q43_distil_ice' }
  ),
  ppQ(
    'w1_1_dse03', 1, ['1-1'], 1, true,
    'Adapted from HKDSE 2016 Paper 2 Q1(b)(i) & 2023 Paper 1B Q2(a) (PP 1 SQ24 & SQ30)',
    '改編自 HKDSE 2016 Paper 2 Q1(b)(i) 及 2023 Paper 1B Q2(a)（PP 1 SQ24 及 SQ30）',
    '1-1 • Industrial Isolation of Nitrogen & Oxygen', '1-1 • 工業上從空氣提取氮氣和氧氣的準確名稱',
    'Refer to the industrial fractionating column diagram above. Which phrasing accurately describes the industrial method for obtaining nitrogen and oxygen from the atmosphere?',
    '參考上圖工業分餾柱流程，下列哪項準確描述工業上從大氣提取氮氣及氧氣的方法名稱？',
    'Fractional distillation of liquefied air', '把「液態空氣」進行分餾（fractional distillation of liquefied air）',
    [
      ['Simple distillation of gaseous air at room temperature', '在室溫下對氣態空氣進行簡單蒸餾'],
      ['Electrolysis of compressed moist air', '對壓縮潮濕空氣進行電解'],
      ['Crystallisation of air at 0 °C', '在 0 °C 下把空氣結晶']
    ],
    'Examiner note: Always include the word "liquefied / liquid" — gaseous air must first be filtered, freed of H₂O and CO₂, compressed and cooled to ~ −200 °C into liquefied air before fractional distillation!',
    '考評局評卷提示：作答時切勿漏寫「液化／液態（liquefied）」一詞——空氣必須先液化才可按沸點分餾！',
    { diagramId: 'diag_air_column' }
  ),
  ppQ(
    'w1_1_dse04', 1, ['1-1'], 2, true,
    'Adapted from HKDSE 2018 Paper 2 Q3(c)(i) (PP 1 SQ27 — compounds & boiling points modified)',
    '改編自 HKDSE 2018 Paper 2 Q3(c)(i)（PP 1 SQ27，物質與沸點數據已改動）',
    '1-1 • Limitation of Fractional Distillation for Close Boiling Points', '1-1 • 分餾法對沸點極接近液體的限制',
    'Refer to the table above showing a liquid mixture of two miscible organic compounds P and Q at 1 atm. Why is laboratory fractional distillation NOT suitable for separating P from this mixture?',
    '參考上表所示兩種互溶有機液體 P 和 Q 在 1 atm 下的數據。為何實驗室分餾法「不適合」用來從該混合物中分離出純 P？',
    'The boiling points of P (68.4 °C) and Q (69.8 °C) are too close together.',
    '液體 P（68.4 °C）與 Q（69.8 °C）的沸點過於接近，蒸氣會同時蒸餾出來。',
    [
      ['Both P and Q solidify at room temperature (25 °C).', 'P 與 Q 在室溫（25 °C）下均會凝結成固體。'],
      ['Anti-bumping granules react chemically with P at 68.4 °C.', '防漰沸小粒會在 68.4 °C 下與 P 發生化學反應。'],
      ['Liebig condensers cannot condense vapours below 100 °C.', '利氏冷凝器無法冷凝 100 °C 以下的蒸氣。']
    ],
    'Fractional distillation relies on a sufficient difference in boiling points; when two miscible liquids boil within ~1–2 °C of each other, they co-distil.',
    '分餾法依賴各成分的沸點差異；當兩種液體的沸點極度接近（相差僅 1.4 °C）時，普通分餾柱無法將兩者有效分開。',
    { diagramId: 'diag_pp1_sq27_bp_table' }
  ),
  ppQ(
    'w1_1_dse05', 1, ['1-1'], 1, true,
    'Adapted from HKDSE 2018 Paper 1A Q20 (PP 1 Q40 — alcohol bottle hazard symbols)',
    '改編自 HKDSE 2018 Paper 1A Q20（PP 1 Q40，醇類試劑瓶危險警告標籤）',
    '1-1 • Hazard Warning Pictograms on an Alcohol Bottle', '1-1 • 盛載醇類（如乙醇／消毒火酒）試劑瓶上的危險警告標籤',
    'Refer to the three hazard warning labels (1), (2), and (3) shown above. Which label(s) should be displayed on a reagent bottle containing an alcohol (e.g. ethanol or propan-2-ol)?',
    '參考上圖三個危險警告標籤 (1)、(2) 和 (3)。盛載醇類（如乙醇或異丙醇）的試劑瓶上應貼上哪個（些）標籤？',
    '(2) only', '只有 (2)',
    [
      ['(1) only', '只有 (1)'],
      ['(1) and (3) only', '只有 (1) 和 (3)'],
      ['(2) and (3) only', '只有 (2) 和 (3)']
    ],
    'Recognise the three symbols! (1) = Corrosive (test tubes dripping on hand & metal); (2) = Flammable (flame on flat line — NO circle!); (3) = Oxidising (flame sitting on top of a circle O). Alcohols are FLAMMABLE ((2) only), neither corrosive nor oxidising!',
    '認清三個圖案：(1) 腐蝕性（試管滴液腐蝕手及金屬）；(2) 易燃（平線上的火焰，沒有圓圈！）；(3) 氧化性（圓圈 O 上方的火焰）。醇類屬「易燃液體」，故只貼 (2)！',
    { diagramId: 'diag_pp1_q40_hazard_123' }
  ),
  ppQ(
    'w1_1_ce01', 1, ['1-1'], 2, false,
    'Adapted from HKCEE 2010 Paper 2 Q6 (PP 1 Q26)',
    '改編自 HKCEE 2010 Paper 2 Q6（PP 1 Q26）',
    '1-1 • Gas NOT Obtained from Liquefied Air Column', '1-1 • 不會從液態空氣分餾柱收集的氣體',
    'Which of the following components present in atmospheric air is NOT obtained industrially from the fractionating column during fractional distillation of liquefied air?',
    '大氣中的下列哪種成分「不會」在工業分餾液態空氣的分餾柱中收集所得？',
    'Carbon dioxide CO₂(g)', '二氧化碳 CO₂(g)',
    [
      ['Argon Ar(g)', '氬氣 Ar(g)'],
      ['Nitrogen N₂(g)', '氮氣 N₂(g)'],
      ['Oxygen O₂(g)', '氧氣 O₂(g)']
    ],
    'CO₂ freezes into solid dry ice at −78 °C! Since liquefied air is cooled to ~ −200 °C, CO₂ (and H₂O) must be removed BEFORE liquefaction so solid dry ice does not block the pipes.',
    '二氧化碳在 −78 °C 便凝結成固態乾冰！在冷卻空氣至 −200 °C 液化前，必須預先除去 CO₂ 及水汽以免堵塞管道，故分餾液態空氣不會產出 CO₂。',
    { diagramId: 'diag_air_column' }
  ),
  ppQ(
    'w1_1_ce02', 1, ['1-1'], 2, false,
    'Adapted from HKCEE 2005 Paper 2 Q3 & AQA 2011 Q5 (PP 1 Q16 & Q49)',
    '改編自 HKCEE 2005 Paper 2 Q3 及 AQA 2011 Q5（PP 1 Q16 及 Q49）',
    '1-1 • Vapourisation Order of Liquefied Air Components', '1-1 • 液態空氣升溫分餾汽化次序',
    'Refer to the table of boiling points above for a sample of liquefied air at −200 °C. In what order (from FIRST to LAST) are these components distilled out as the sample warms up?',
    '參考上表液態空氣各成分的沸點數據。當處於 −200 °C 的液態空氣逐漸升溫分餾時，三種氣體由「最先」至「最後」蒸餾出來的次序是：',
    'Nitrogen ➔ Argon ➔ Oxygen', '氮氣 ➔ 氬氣 ➔ 氧氣',
    [
      ['Oxygen ➔ Argon ➔ Nitrogen', '氧氣 ➔ 氬氣 ➔ 氮氣'],
      ['Nitrogen ➔ Oxygen ➔ Argon', '氮氣 ➔ 氧氣 ➔ 氬氣'],
      ['Argon ➔ Nitrogen ➔ Oxygen', '氬氣 ➔ 氮氣 ➔ 氧氣']
    ],
    'Watch negative numbers! As temperature rises from −200 °C, it reaches −196 °C first (nitrogen boils), then −186 °C (argon boils), and finally −183 °C (oxygen boils last).',
    '注意負數大小！由 −200 °C 升溫時，最先到達 −196 °C（氮氣先汽化），再到 −186 °C（氬氣），最後才到 −183 °C（氧氣最後汽化）。',
    { diagramId: 'diag_pp1_q16_air_table' }
  ),
  ppQ(
    'w1_1_ce03', 1, ['1-1'], 2, false,
    'Adapted from HKCEE 1987 Paper 2 Q40 (PP 1 Q1)',
    '改編自 HKCEE 1987 Paper 2 Q40（PP 1 Q1）',
    '1-1 • Production Cost of Helium vs Nitrogen/Oxygen', '1-1 • 氦氣提取成本遠高於氧氣／氮氣的原因',
    'Why is the industrial cost of extracting helium (b.p. −269 °C) from air vastly higher than that of extracting nitrogen or oxygen?\n(1) Helium has an extremely low boiling point and is very difficult to liquefy.\n(2) Helium is chemically inert.\n(3) The percentage abundance of helium in air is extremely low.',
    '為何從空氣提取氦氣（沸點 −269 °C）的工業成本遠高於提取氮氣或氧氣？\n(1) 氦的沸點極低，極難冷卻液化。\n(2) 氦的化學性質極不活潑。\n(3) 空氣中氦氣的體積含量極微。',
    '(1) and (3) only', '只有 (1) 和 (3)',
    [
      ['(1) only', '只有 (1)'],
      ['(1) and (2) only', '只有 (1) 和 (2)'],
      ['(2) and (3) only', '只有 (2) 和 (3)']
    ],
    'Low abundance in air (~0.0005%) and difficulty liquefying (−269 °C) drive up extraction cost; chemical inertness does NOT make physical separation more expensive.',
    '空氣中氦含量極低且沸點達 −269 °C 極難液化，故成本高昂；化學惰性與物理分餾成本無關。'
  ),
  ppQ(
    'w1_1_ce04', 1, ['1-1'], 1, false,
    'Adapted from HKCEE 2008 Paper 2 Q8 (PP 1 Q24 — context modified)',
    '改編自 HKCEE 2008 Paper 2 Q8（PP 1 Q24，情境已改動）',
    '1-1 • Flushing Food Packaging with Nitrogen Gas', '1-1 • 以氮氣填充零食及咖啡豆包裝袋的原因',
    'Nitrogen gas, rather than normal air, is flushed into sealed packets of roasted nuts and potato crisps primarily because:',
    '密封包裝的烘焙堅果和薯片會充入氮氣而非普通空氣，主要原因是：',
    'Oxygen in air oxidises fats/oils and makes food go bad, whereas unreactive nitrogen prevents oxidation.',
    '空氣中的氧氣會令油脂氧化變壞，而不活潑的氮氣可隔絕氧氣防止食物變質。',
    [
      ['Air supports combustion whereas nitrogen extinguishes fires.', '空氣助燃而氮氣不助燃。'],
      ['Argon in air contaminates food whereas nitrogen does not.', '空氣中的氬氣會污染食物。'],
      ['The density of air is much higher than that of nitrogen.', '空氣的密度遠高於氮氣。']
    ],
    'Oxygen causes oxidative rancidity of oils in snacks; nitrogen provides an unreactive, non-toxic protective atmosphere.',
    '氧氣會令食物油脂氧化變壞；氮氣在室溫下極不活潑且無毒，能防止食物變質。'
  ),
  ppQ(
    'w1_1_ce05', 1, ['1-1'], 2, false,
    'Adapted from HKCEE 1998 Paper 2 Q44 (PP 1 Q8)',
    '改編自 HKCEE 1998 Paper 2 Q44（PP 1 Q8）',
    '1-1 • Heating Iron and Sulphur into a Black Compound', '1-1 • 強熱鐵粉與硫粉生成黑色化合物的性質',
    'Strongly heating a mixture of iron powder and sulphur powder produces a black solid compound (iron(II) sulphide). Which statements about this black solid are CORRECT?\n(1) It is insoluble in water.\n(2) Iron can still be attracted out of it by a bar magnet.\n(3) Adding dilute hydrochloric acid to it produces a gas with a pungent rotten-egg smell.',
    '強熱鐵粉與硫粉的混合物會化合生成黑色固體（硫化鐵(II)）。下列哪些有關該黑色固體的陳述正確？\n(1) 它不溶於水。\n(2) 仍可用磁鐵棒吸引它。\n(3) 加入稀鹽酸時會釋出帶刺鼻臭雞蛋氣味的氣體。',
    '(1) and (3) only', '只有 (1) 和 (3)',
    [
      ['(1) and (2) only', '只有 (1) 和 (2)'],
      ['(2) and (3) only', '只有 (2) 和 (3)'],
      ['(1), (2) and (3)', '(1)、(2) 和 (3)']
    ],
    'Once chemically combined into iron(II) sulphide, iron loses its elemental magnetic property ((2) is false) and reacts with dilute acid to release pungent H₂S(g)!',
    '鐵與硫化合成化合物硫化鐵(II) 後，已失去純鐵的磁性（(2) 錯），且不溶於水，與稀鹽酸反應會釋出刺鼻臭雞蛋味的硫化氫氣體！'
  ),
  ppQ(
    'w1_1_ce06', 1, ['1-1'], 2, false,
    'Adapted from HKCEE 1999 Paper 2 Q1 & CIE IGCSE Oct 2020 Q8 (PP 1 Q9 & Q51)',
    '改編自 HKCEE 1999 Paper 2 Q1 及 CIE 2020 Q8（PP 1 Q9 及 Q51）',
    '1-1 • Particulate Diagram of a Mixture of Two Compounds', '1-1 • 「兩種化合物的混合物」之微觀粒子圖辨識',
    'Refer to the four microscopic particle diagrams W, X, Y, and Z above (where ● and ○ represent a nitrogen atom and an oxygen atom respectively). Which diagram represents a MIXTURE OF TWO COMPOUNDS?',
    '參考上圖 W、X、Y 和 Z 四幅微觀粒子圖（當中 ● 和 ○ 分別代表氮原子和氧原子）。哪一幅圖代表「兩種化合物的混合物」？',
    'Diagram Z', '圖 Z',
    [
      ['Diagram W', '圖 W'],
      ['Diagram X', '圖 X'],
      ['Diagram Y', '圖 Y']
    ],
    'Inspect each box: W contains ●● and ○○ (mixture of two elements); X contains only ●○ molecules (one pure compound); Y contains ●● and ○●○ (mixture of an element and a compound); ONLY Z contains two different compound molecules (●○ and ○●○) mixed together!',
    '逐格分析：圖 W 為兩種雙原子元素（●● 及 ○○）的混合物；圖 X 只含單一化合物（●○）；圖 Y 為一種元素（●●）與一種化合物（○●○）的混合物；只有「圖 Z」同時含有兩種不同化合物分子（●○ 與 ○●○）！',
    { diagramId: 'diag_pp1_q09_particulate_4box' }
  ),
  ppQ(
    'w1_1_ce07', 1, ['1-1'], 2, false,
    'Adapted from HKCEE 2006 Paper 2 Q6 (PP 1 Q22 — melting & boiling points modified)',
    '改編自 HKCEE 2006 Paper 2 Q6（PP 1 Q22，熔點及沸點表格數據已改動）',
    '1-1 • Predicting Physical State at r.t.p. from m.p. & b.p. Table', '1-1 • 由熔點及沸點數據表推斷常溫常壓下的液態物質',
    'Refer to the table of melting points and boiling points (at 1 atm) for four pure substances W, X, Y, and Z above. Which substances exist in the LIQUID state at room temperature and pressure (25 °C, 1 atm)?',
    '參考上表四種純物質 W、X、Y 和 Z 在 1 atm 下的熔點與沸點數據。在常溫常壓（25 °C，1 atm）下，哪些物質以「液態」存在？',
    'X and Z only', '只有 X 和 Z',
    [
      ['W only', '只有 W'],
      ['X only', '只有 X'],
      ['Y and Z only', '只有 Y 和 Z']
    ],
    'A substance is liquid at 25 °C if melting point < 25 °C AND boiling point > 25 °C! W is already a gas (b.p. 12 °C < 25 °C), Y is still a solid (m.p. 48 °C > 25 °C), while both X (−9 < 25 < 78) and Z (−63 < 25 < 61) are liquids!',
    '在 25 °C 呈液態必須符合「熔點 < 25 °C 且 沸點 > 25 °C」：W 已汽化成氣體，Y 仍為固體，只有 X 和 Z 在 25 °C 下處於液態！',
    { diagramId: 'diag_pp1_q22_mp_bp_table' }
  ),
  ppQ(
    'w1_1_ce08', 1, ['1-1'], 1, false,
    'Adapted from HKCEE 2006 Paper 2 Q4 (PP 1 Q21)',
    '改編自 HKCEE 2006 Paper 2 Q4（PP 1 Q21）',
    '1-1 • Terminology of Physical State Changes', '1-1 • 物態變化的正確科學術語',
    'Which of the following combinations concerning the change of physical state of a substance is INCORRECT?',
    '下列哪項「物態變化」與「過程名稱」的配對「不正確」？',
    'Liquid to solid ➔ Precipitation', '由液態變為固態 ➔ 沉澱（Precipitation）',
    [
      ['Liquid to gas ➔ Evaporation', '由液態變為氣態 ➔ 蒸發（Evaporation）'],
      ['Solid directly to gas ➔ Sublimation', '由固態直接變為氣態 ➔ 昇華（Sublimation）'],
      ['Gas to liquid ➔ Condensation', '由氣態變為液態 ➔ 凝結（Condensation）']
    ],
    'A pure liquid cooling into a solid is FREEZING (solidification)! Precipitation refers to forming an insoluble solid from mixing solutions.',
    '純液體冷卻變成固體稱為「凝固／結冰（freezing）」；「沉澱（precipitation）」是指溶液中生成不溶性固體！'
  ),
  ppQ(
    'w1_1_ce09', 1, ['1-1'], 2, false,
    'Adapted from HKCEE 2011 Paper 2 Q25 (PP 1 Q30)',
    '改編自 HKCEE 2011 Paper 2 Q25（PP 1 Q30）',
    '1-1 • Distinguishing Pure Oxygen from Carbon Dioxide', '1-1 • 分辨純氧氣與二氧化碳的三種測試',
    'Which of the following can be used to distinguish between a gas jar of pure oxygen and a gas jar of carbon dioxide?\n(1) Clear limewater\n(2) A burning wooden splint\n(3) A glowing wooden splint',
    '下列哪些物品可用來分辨一瓶純氧氣和一瓶二氧化碳？\n(1) 清澈石灰水\n(2) 燃燒中的木條\n(3) 帶有餘燼的木條',
    '(1), (2) and (3)', '(1)、(2) 和 (3) 皆可',
    [
      ['(1) and (3) only', '只有 (1) 和 (3)'],
      ['(1) and (2) only', '只有 (1) 和 (2)'],
      ['(2) and (3) only', '只有 (2) 和 (3)']
    ],
    '(1) Limewater turns milky with CO₂ only; (3) Glowing splint relights in O₂ only; AND (2) A BURNING splint burns much more brightly in pure O₂ while going out immediately in CO₂!',
    '小心漏選 (2)！除石灰水及餘燼木條外，「燃燒中的木條」放入純氧會燒得更猛烈耀眼，放入二氧化碳則立即熄滅，三種方法都能分辨！'
  ),
  ppQ(
    'w1_1_ce10', 1, ['1-1'], 1, false,
    'Adapted from HKCEE 2001 Paper 2 Q2 (PP 1 Q12)',
    '改編自 HKCEE 2001 Paper 2 Q2（PP 1 Q12）',
    '1-1 • Hazard Warning Label on a Compressed Gas Cylinder', '1-1 • 壓縮氣體鋼瓶上的危險警告標籤辨識',
    'The hazard warning label shown on the compressed gas cylinder above is displayed on a cylinder in the laboratory. Which of the following gases may be contained inside?',
    '實驗室一個壓縮氣體鋼瓶上貼有上圖所示的危險警告標籤。該鋼瓶內可能盛載下列哪種氣體？',
    'Hydrogen (or Carbon monoxide / Town gas)', '氫氣（或一氧化碳／煤氣）',
    [
      ['Oxygen', '氧氣'],
      ['Chlorine', '氯氣'],
      ['Argon', '氬氣']
    ],
    'The pictogram (a flame over a flat horizontal line, WITHOUT a circle) is the FLAMMABLE label! Hydrogen is flammable. Trap: Oxygen supports combustion (carries the OXIDISING flame-over-circle label, NOT flammable!), chlorine is toxic/oxidising, and argon is inert.',
    '圖中沒有圓圈的火焰標誌代表「易燃（Flammable）」！四個選項中只有氫氣屬易燃氣體（小心陷阱：氧氣只助燃而不易燃，貼的是圓圈上有火焰的「氧化性」標籤）！',
    { diagramId: 'diag_pp1_q12_flammable_cyl' }
  ),
  ppQ(
    'w1_1_ce11', 1, ['1-1'], 2, false,
    'Adapted from HKCEE 2002 Paper 1 Q8(b)(ii) & HKASL 1995 Q12(b)(i) (PP 1 SQ9 & SQ14)',
    '改編自 HKCEE 2002 Paper 1 Q8(b)(ii) 及 HKASL 1995 Q12(b)(i)（PP 1 SQ9 及 SQ14）',
    '1-1 • Fire-Fighting Properties of CO₂ vs Toxic CO', '1-1 • 二氧化碳滅火原理及與一氧化碳的分辨',
    'Why is carbon dioxide effective in extinguishing electrical fires, and how can it be chemically distinguished from carbon monoxide?',
    '為何二氧化碳適合用於撲滅電器火警？在實驗室又應如何用化學測試分辨二氧化碳與一氧化碳？',
    'CO₂ does not support combustion and is denser than air (blanketing the fire from oxygen); CO₂ turns clear limewater milky whereas CO shows no observable change.',
    'CO₂ 不助燃且密度高於空氣（能覆蓋火源隔絕氧氣）；把氣體通入清澈石灰水時，CO₂ 令其變乳濁，CO 則無明顯變化。',
    [
      ['CO₂ is lighter than air and floats upward; both CO₂ and CO turn limewater milky.', 'CO₂ 密度低於空氣向上飄；CO₂ 與 CO 均會令石灰水變乳濁。'],
      ['CO₂ absorbs electric current; CO relights a glowing splint.', 'CO₂ 能吸收電流；CO 能令餘燼木條重燃。'],
      ['CO₂ is flammable; CO turns dry cobalt(II) chloride paper pink.', 'CO₂ 具易燃性；CO 令乾氯化鈷試紙變粉紅色。']
    ],
    'CO₂ is denser than air so it sinks and blankets burning fuel to exclude O₂; CO is a neutral oxide that does NOT react with limewater!',
    '二氧化碳密度比空氣高，能下沉覆蓋火源隔絕氧氣；一氧化碳不與石灰水反應，故可用石灰水清楚分辨兩者。'
  ),
  ppQ(
    'w1_1_ce12', 1, ['1-1'], 2, false,
    'Adapted from HKCEE 2005 Paper 2 Q18 (PP 1 Q18)',
    '改編自 HKCEE 2005 Paper 2 Q18（PP 1 Q18）',
    '1-1 • Dual Hazard Warning Labels on an Acid Reagent Bottle', '1-1 • 酸試劑瓶上兩個危險警告標籤的解讀',
    'The two hazard warning labels shown above are displayed side by side on a reagent bottle of an acid (such as concentrated nitric acid). What information about this acid can be obtained from the two labels?',
    '某酸試劑瓶（例如濃硝酸）上並排貼有上圖所示的兩個危險警告標籤。從這兩個標籤可得知該酸具有甚麼性質？',
    'It is corrosive and oxidising.', '它具腐蝕性（corrosive）及氧化性（oxidising）。',
    [
      ['It is flammable and corrosive.', '它具易燃性及腐蝕性。'],
      ['It is very concentrated and flammable.', '它極濃且具易燃性。'],
      ['It is explosive and toxic.', '它具爆炸性及毒性。']
    ],
    'Left pictogram (test tubes dripping onto hand and metal bar) = CORROSIVE. Right pictogram (flame blazing on top of a circle O) = OXIDISING (do NOT confuse flame-over-circle with Flammable!).',
    '左方圖案（試管滴液腐蝕手及金屬條）代表「腐蝕性」；右方圖案（圓圈 O 上有火焰）代表「氧化性」（切勿誤當成沒有圓圈的易燃標籤）！',
    { diagramId: 'diag_pp1_q18_corr_oxid' }
  ),

  // ==================== STAGE 1-2: THE OCEAN (18 STATIC) ====================
  ppQ(
    'w1_2_dse01', 1, ['1-2'], 1, true,
    'Adapted from HKDSE 2018 Paper 1A Q1 & 2024 Paper 1A Q2 (PP 1 Q38 & Q44)',
    '改編自 HKDSE 2018 Paper 1A Q1 及 2024 Paper 1A Q2（PP 1 Q38 及 Q44）',
    '1-2 • Isolating Common Salt Crystals from Sea Water', '1-2 • 直接從海水提取食鹽晶體的方法',
    'Refer to the crystal-growing set-up shown above. Which of the following methods is most suitable for directly obtaining pure sodium chloride crystals from filtered sea water?',
    '參考上圖濃縮及冷卻析出晶體的過程，下列哪種方法最適合直接從已過濾的海水中提取純淨的氯化鈉（食鹽）晶體？',
    'Crystallisation', '結晶法（Crystallisation）',
    [
      ['Electrolysis', '電解（Electrolysis）'],
      ['Simple distillation', '簡單蒸餾法（Simple distillation）'],
      ['Filtration', '過濾法（Filtration）']
    ],
    'Crystallisation isolates dissolved solid salt crystals (higher purity than evaporation to dryness). Simple distillation isolates pure water, electrolysis decomposes brine into H₂/Cl₂/NaOH, and filtration only removes insoluble mud.',
    '結晶法可直接析出較純淨的氯化鈉晶體；簡單蒸餾用於收集純水，電解會把鹽水分解成氫、氯及氫氧化鈉，過濾則無法隔走已溶解的鹽。',
    { diagramId: 'diag_pp1_crystallisation' }
  ),
  ppQ(
    'w1_2_dse02', 1, ['1-2'], 2, true,
    'Adapted from HKDSE 2017 Paper 1A Q19 & HKCEE 1993 Paper 2 Q26 (PP 1 Q3 & Q37)',
    '改編自 HKDSE 2017 Paper 1A Q19 及 HKCEE 1993 Paper 2 Q26（PP 1 Q3 及 Q37）',
    '1-2 • Properties & Hydration of Anhydrous Copper(II) Sulphate', '1-2 • 無水硫酸銅(II) 粉末的性質與水合放熱',
    'Which of the following statements concerning anhydrous copper(II) sulphate powder are CORRECT?\n(1) It is a white solid obtained by heating blue hydrated copper(II) sulphate crystals.\n(2) Adding a few drops of water to it turns it blue and releases heat.\n(3) Any liquid that turns it from white to blue is guaranteed to be pure water.',
    '下列哪些有關無水硫酸銅(II) 粉末的陳述正確？\n(1) 它是白色固體，可由加熱藍色水合硫酸銅(II) 晶體製得。\n(2) 向它滴加數滴水時會變成藍色並釋放熱能。\n(3) 任何能令它由白色變成藍色的液體必定是 100% 純水。',
    '(1) and (2) only', '只有 (1) 和 (2)',
    [
      ['(1) and (3) only', '只有 (1) 和 (3)'],
      ['(2) and (3) only', '只有 (2) 和 (3)'],
      ['(1), (2) and (3)', '(1)、(2) 和 (3)']
    ],
    'Dehydration of CuSO₄·5H₂O is endothermic, so reverse hydration (white CuSO₄ + water ➔ blue) is EXOTHERMIC! Statement (3) is false because sea water or vinegar also turns it blue (tests presence of water only).',
    '脫水吸熱、水合放熱，故白色無水硫酸銅遇水變藍時會放熱；(3) 錯誤，因為它只測試「是否含水」，鹹水同樣會令它變藍！'
  ),
  ppQ(
    'w1_2_dse03', 1, ['1-2'], 1, true,
    'Adapted from HKDSE 2023 Paper 1A Q1 & AQA 2017 Q10 (PP 1 Q42 & Q48)',
    '改編自 HKDSE 2023 Paper 1A Q1 及 AQA 2017 Q10（PP 1 Q42 及 Q48）',
    '1-2 • Mixtures Separable by Filtration', '1-2 • 可用過濾裝置分離的混合物',
    'Refer to the filtration set-up shown above. Which of the following mixtures can be separated effectively using this apparatus?',
    '參考上圖的過濾裝置，下列哪種混合物可利用該裝置把成分有效分開？',
    'A mixture of insoluble silver chloride solid and water',
    '不溶性氯化銀固體與水的混合物',
    [
      ['A mixture of cooking oil (or hexane) and water', '食油（或己烷）與水的液態混合物'],
      ['A mixture of ethanol (alcohol) and water', '乙醇（酒精）與水的互溶液體混合物'],
      ['A clear aqueous solution of sodium chloride and water', '氯化鈉與水的清澈水溶液']
    ],
    'Silver chloride AgCl(s) is an INSOLUBLE solid suspended in water, so it is trapped on the filter paper as residue while water passes through as filtrate! Oil + water needs a separating funnel; alcohol + water needs fractional distillation; dissolved NaCl passes right through filter paper.',
    '氯化銀 AgCl(s) 不溶於水，過濾時會留在濾紙上作殘渣（residue）；互不相溶的油和水需用分液漏斗，互溶的酒精和水需用分餾，已溶解的食鹽則會穿過濾紙孔隙。',
    { diagramId: 'diag_pp1_q42_filtration' }
  ),
  ppQ(
    'w1_2_dse04', 1, ['1-2'], 2, true,
    'Adapted from HKDSE 2013 Paper 1B Q1(b) (PP 1 SQ21)',
    '改編自 HKDSE 2013 Paper 1B Q1(b)（PP 1 SQ21）',
    '1-2 • Principle of Distilling Sea Water & Insoluble Solid S', '1-2 • 簡單蒸餾海水裝置的原理與不溶性固體 S 的作用',
    'Refer to the simple distillation set-up for obtaining pure water from sea water shown above, where insoluble solid granules S are placed in the flask before heating. Which combination correctly states the distillation principle and the role of S?',
    '參考上圖從海水提取純水的簡單蒸餾裝置（加熱前已在燒瓶內放入不溶性固體小粒 S）。下列哪項正確指出蒸餾分離的原理及固體 S 的作用？',
    'Water boils (~100 °C) into steam and condenses in the cold condenser while dissolved salts are non-volatile; S ensures smooth boiling and prevents bumping/splashing.',
    '水沸騰汽化成水蒸汽並在冷凝器冷卻成液態水，溶解鹽則不揮發留在瓶內；S 為防漰沸小粒，確保平穩沸騰防止海水濺入冷凝器。',
    [
      ['Both water and salt vaporise at 100 °C, and S chemically absorbs the salt vapour.', '水與食鹽在 100 °C 一同汽化，而 S 負責吸附食鹽蒸氣。'],
      ['Dissolved salts decompose at 100 °C, and S acts as a catalyst to speed up boiling.', '溶解鹽在 100 °C 分解，而 S 作為催化劑加快沸騰。'],
      ['Water sublimes at room temperature, and S lowers the boiling point of water to 60 °C.', '水在室溫下昇華，而 S 把水的沸點降低至 60 °C。']
    ],
    'Examiner note: Must highlight TWO stages for distillation—(1) water has a much lower b.p. than non-volatile salts and vaporises, (2) steam condenses back to liquid water in the cold condenser; S is anti-bumping granules.',
    '考評局評卷重點：蒸餾原理須答齊 (1) 水沸點遠低於不揮發性鹽分而先汽化，及 (2) 水蒸汽在冷凝器冷卻凝結成純水餾液；S 為防漰沸小粒（非催化劑！）。',
    { diagramId: 'diag_w1_simple_distil' }
  ),
  ppQ(
    'w1_2_dse05', 1, ['1-2'], 2, true,
    'Adapted from HKDSE 2025 Paper 1B Q2 & HKCEE 2006 Paper 1 Q1(a) (PP 1 SQ7 & SQ32)',
    '改編自 HKDSE 2025 Paper 1B Q2 及 HKCEE 2006 Paper 1 Q1(a)（PP 1 SQ7 及 SQ32）',
    '1-2 • Heating Hydrated Copper(II) Sulphate in a Downward-Slanted Tube', '1-2 • 向下傾斜加熱水合硫酸銅(II) 晶體的原因',
    'Refer to the set-up shown above where blue hydrated copper(II) sulphate crystals are heated in a clamped reaction tube to collect a colourless liquid. Why MUST the heated reaction tube be clamped in a downward-slanted position?',
    '參考上圖加熱藍色水合硫酸銅(II) 晶體並收集無色液體的實驗裝置。為何受熱的反應大試管管口必須「略為向下傾斜」？',
    'To prevent condensed water near the cooler mouth from flowing back onto the hot glass bottom and cracking the reaction tube.',
    '防止在較冷管口凝結的水倒流回試管熾熱的底部，導致熱玻璃管驟冷爆裂。',
    [
      ['To prevent condensed water from reacting explosively with anhydrous copper(II) sulphate.', '防止凝結水與無水硫酸銅發生爆炸性反應。'],
      ['Because water vapour is denser than solid copper(II) sulphate crystals.', '因為水蒸汽的密度高於固態硫酸銅晶體。'],
      ['To allow blue copper(II) ions to flow down into the receiver test tube.', '讓藍色的銅(II) 離子順利流進接收試管內。']
    ],
    'HKEAA Candidates’ Performance warning: Do NOT answer "to stop water reacting back with white CuSO₄"—the critical safety reason is preventing cool condensed water from running back onto the hot glass end and cracking the tube!',
    '考評局考生表現警示：切勿答「防止水與白色無水硫酸銅再反應」——真正取分原因是防止管口冷凝水倒流回熾熱管底令熱玻璃爆裂！',
    { diagramId: 'diag_w1_slanted_tube' }
  ),
  ppQ(
    'w1_2_dse06', 1, ['1-2'], 1, true,
    'Adapted from HKDSE 2013 CS Paper 1B Q1(c) & 2017 Paper 2 Q3(a)(i) (PP 1 SQ22 & SQ25)',
    '改編自 HKDSE 2013 CS Paper 1B Q1(c) 及 2017 Paper 2 Q3(a)(i)（PP 1 SQ22 及 SQ25）',
    '1-2 • Purifying Crude Sea Salt & Distinguishing Na⁺ vs K⁺ by Flame Test', '1-2 • 提純粗海鹽及以焰色試驗分辨鈉鹽與鉀鹽',
    'Refer to the flame test procedure shown above. Crude sodium chloride obtained from evaporating sea water contains minor soluble impurities. How can its purity be improved, and how does the flame test distinguish a sodium salt from a potassium salt?',
    '參考上圖的焰色試驗操作。把海水直接蒸發所得的粗食鹽混有少量可溶雜質，應如何提高其純度？焰色試驗又如何分辨鈉鹽與鉀鹽？',
    'Improve purity by recrystallisation (crystallisation); sodium gives an intense golden-yellow flame while potassium gives a lilac flame.',
    '以再結晶法（結晶法）提高純度；焰色試驗中鈉鹽呈金黃色火焰，鉀鹽則呈淡紫色火焰。',
    [
      ['Improve purity by simple filtration; sodium gives a brick-red flame while potassium gives a bluish-green flame.', '用簡單過濾法提純；鈉鹽呈磚紅色焰色，鉀鹽呈藍綠色焰色。'],
      ['Improve purity by electrolysis; add acidified silver nitrate solution to distinguish NaCl from KCl.', '用電解法提純；加入酸化硝酸銀溶液分辨氯化鈉與氯化鉀。'],
      ['Improve purity by sublimation; test both solids with dry cobalt(II) chloride paper.', '用昇華法提純；用乾氯化鈷試紙分辨兩者。']
    ],
    'Recrystallisation leaves minor soluble impurities in the mother liquor; NaCl and KCl share the same Cl⁻ anion, so a flame test (golden-yellow vs lilac) is essential.',
    '再結晶法可把少量可溶雜質留在母液中；NaCl 與 KCl 陰離子相同，必須靠焰色試驗（金黃色 vs 淡紫色）分辨陽離子！',
    { diagramId: 'diag_pp1_flame_test' }
  ),
  ppQ(
    'w1_2_ce01', 1, ['1-2'], 2, false,
    'Adapted from HKCEE 1988 Paper 2 Q8 & 2010 Paper 2 Q16 (PP 1 Q2 & Q27)',
    '改編自 HKCEE 1988 Paper 2 Q8 及 2010 Paper 2 Q16（PP 1 Q2 及 Q27）',
    '1-2 • Growing Large Well-Formed Salt Crystals', '1-2 • 培養大顆粒完整晶體的冷卻條件',
    'A boiling tube contains a hot saturated copper(II) sulphate solution. Which procedure produces the LARGEST, best-formed crystals?',
    '大試管內盛有熱飽和硫酸銅(II) 溶液。下列哪項操作能培養出「體積最大、形狀最完整」的晶體？',
    'Place the boiling tube undisturbed on a test-tube rack on the bench to cool SLOWLY overnight at room temperature.',
    '靜置於桌面試管架上在室溫下隔夜「緩慢冷卻」。',
    [
      ['Place the hot boiling tube in an ice-water bath.', '把熱大試管直接浸入冰水浴中急速冷卻。'],
      ['Add ice cubes directly into the hot saturated solution.', '把冰塊直接倒入熱飽和溶液內。'],
      ['Heat the saturated solution rapidly to complete dryness.', '把飽和溶液猛烈加熱蒸發至完全乾涸。']
    ],
    'Slow, undisturbed cooling gives solute particles time to pack regularly into LARGE crystals; rapid cooling in ice water yields tiny crystals, and heating to dryness gives anhydrous white powder!',
    '冷卻越慢，溶質微粒越有時間整齊排列成大晶體；冰浴急冷只會得出細小碎晶，蒸發至乾更會脫水變成白色粉末！'
  ),
  ppQ(
    'w1_2_ce02', 1, ['1-2'], 2, false,
    'Adapted from HKCEE 1998 Paper 2 Q26 (PP 1 Q6 — physical constants modified)',
    '改編自 HKCEE 1998 Paper 2 Q26（PP 1 Q6，熔點及沸點數據已改動）',
    '1-2 • Selecting Separation Method from Physical Properties', '1-2 • 根據物理性質數據選擇提取水溶性固體的方法',
    'Compound Z has the following properties at 1 atm:\n• Melting point: 94 °C\n• Boiling point: 245 °C\n• Solubility in water: soluble\nWhich method is most appropriate to obtain solid Z from an aqueous solution of Z?',
    '化合物 Z 在 1 atm 下具有以下物理性質：\n• 熔點：94 °C\n• 沸點：245 °C\n• 水溶性：可溶於水\n從 Z 的水溶液中提取固態 Z，最恰當的方法是：',
    'Crystallisation', '結晶法',
    [
      ['Decantation', '傾析法'],
      ['Simple distillation (collecting distillate)', '簡單蒸餾法（收集餾液）'],
      ['Filtration at room temperature', '在室溫下直接過濾']
    ],
    'At 25 °C, Z is a water-soluble solid (m.p. 94 °C > 25 °C). Concentrating and cooling via crystallisation isolates pure solid Z cleanly.',
    'Z 在室溫下為易溶於水的固體（熔點 94 °C），不能用過濾或傾析分離；簡單蒸餾收集到的餾液是水而非 Z，故應採用結晶法提取固體 Z。'
  ),
  ppQ(
    'w1_2_ce03', 1, ['1-2'], 1, false,
    'Adapted from HKCEE 2002 Paper 2 Q22 & 2003 Paper 2 Q2 (PP 1 Q13 & Q14)',
    '改編自 HKCEE 2002 Paper 2 Q22 及 2003 Paper 2 Q2（PP 1 Q13 及 Q14）',
    '1-2 • Isolating Hydrated Salts & Chemical Change on Heating', '1-2 • 提取水合鹽晶體及加熱時的化學變化',
    'Which method should be used to obtain blue hydrated copper(II) sulphate crystals (CuSO₄·5H₂O) from CuSO₄(aq), and why must heating to dryness be avoided?',
    '從硫酸銅(II) 溶液提取藍色水合硫酸銅(II) 晶體（CuSO₄·5H₂O）應採用哪種方法？為何不能直接強熱蒸發至乾？',
    'Use crystallisation; heating to dryness causes a chemical change driving off water of crystallisation to leave white anhydrous CuSO₄ powder.',
    '採用結晶法；強熱蒸發至乾會引致化學分解，令晶體失去結晶水變成白色無水硫酸銅粉末。',
    [
      ['Use fractional distillation; heating to dryness melts copper metal.', '採用分餾法；蒸發至乾會令金屬銅熔化。'],
      ['Use heating under reflux; CuSO₄(aq) evaporates before water.', '採用回流加熱；硫酸銅會比水更先揮發。'],
      ['Use filtration; CuSO₄·5H₂O is insoluble in cold water.', '直接過濾；水合硫酸銅不溶於冷水。']
    ],
    'Hydrated salts lose their chemically bound water of crystallisation upon strong heating (a chemical change: CuSO₄·5H₂O ➔ CuSO₄ + 5H₂O).',
    '水合晶體失去結晶水屬於化學變化（藍變白），故提取水合鹽必須用結晶法而非蒸發至乾！',
    { diagramId: 'diag_pp1_crystallisation' }
  ),
  ppQ(
    'w1_2_ce04', 1, ['1-2'], 1, false,
    'Adapted from HKCEE 2005 Paper 2 Q5 (PP 1 Q17)',
    '改編自 HKCEE 2005 Paper 2 Q5（PP 1 Q17）',
    '1-2 • Flame Test Colour of Copper(II) Compounds', '1-2 • 銅(II) 化合物的焰色試驗',
    'When a flame test is conducted properly on solid copper(II) chloride or copper(II) sulphate, what flame colour is observed?',
    '對固態氯化銅(II) 或硫酸銅(II) 進行焰色試驗時，會觀察到甚麼顏色的火焰？',
    'Bluish-green', '藍綠色（bluish-green）',
    [
      ['Golden-yellow', '金黃色'],
      ['Lilac (pale purple)', '淡紫色'],
      ['Brick-red', '磚紅色']
    ],
    'Copper(II) ions (Cu²⁺) produce a characteristic bluish-green flame.',
    '銅(II) 離子（Cu²⁺）在焰色試驗中呈現特徵的藍綠色火焰。',
    { diagramId: 'diag_pp1_flame_test' }
  ),
  ppQ(
    'w1_2_ce05', 1, ['1-2'], 2, false,
    'Adapted from HKCEE 2005 Paper 2 Q19 (PP 1 Q19)',
    '改編自 HKCEE 2005 Paper 2 Q19（PP 1 Q19）',
    '1-2 • Recovering ALL Three Components: Sand, Salt and Water', '1-2 • 同時回收沙、食鹽及純水三種成分的程序',
    'A student wants to separate and recover ALL THREE components—sand, solid salt, AND pure water—from a mixture of sand and salt solution. Which sequence of procedures achieves this?',
    '學生希望從「細沙與食鹽水」的混合物中，同時分別回收「沙、固體食鹽 及 純水」全部三種成分。應採用哪個程序次序？',
    'Step 1: Filtration (recovers sand); Step 2: Simple distillation of filtrate (recovers pure water distillate and salt in the flask).',
    '第 1 步：過濾（殘渣回收沙）；第 2 步：把濾液進行簡單蒸餾（餾液回收純水，蒸餾瓶內留下食鹽）。',
    [
      ['Step 1: Filtration; Step 2: Evaporation in an open dish.', '第 1 步：過濾；第 2 步：在敞開蒸發皿中蒸發至乾。'],
      ['Step 1: Crystallisation; Step 2: Filtration.', '第 1 步：結晶法；第 2 步：過濾。'],
      ['Step 1: Simple distillation; Step 2: Evaporation.', '第 1 步：簡單蒸餾；第 2 步：蒸發。']
    ],
    'Evaporating in an open dish loses all water vapour into the air! To recover BOTH salt AND pure water after filtering off sand, simple distillation is required.',
    '審題關鍵在於要回收埋「純水」！敞開蒸發會令水汽散失；過濾除沙後再用簡單蒸餾，才能同時取得純水（餾液）與瓶底食鹽。'
  ),
  ppQ(
    'w1_2_ce06', 1, ['1-2'], 2, false,
    'Adapted from HKCEE 2005 Paper 2 Q25 (PP 1 Q20)',
    '改編自 HKCEE 2005 Paper 2 Q25（PP 1 Q20）',
    '1-2 • Chemical vs Physical Changes Involving Sea Water', '1-2 • 涉及海水的物理變化與化學變化判斷',
    'Which of the following processes involving filtered sea water involve CHEMICAL changes?\n(1) Mixing sea water with acidified silver nitrate solution\n(2) Evaporation / Simple distillation of sea water\n(3) Electrolysis of sea water',
    '下列哪些涉及海水的過程屬於「化學變化」？\n(1) 把海水與酸化硝酸銀溶液混合\n(2) 蒸發或簡單蒸餾海水\n(3) 電解海水',
    '(1) and (3) only', '只有 (1) 和 (3)',
    [
      ['(1) and (2) only', '只有 (1) 和 (2)'],
      ['(2) and (3) only', '只有 (2) 和 (3)'],
      ['(1), (2) and (3)', '(1)、(2) 和 (3)']
    ],
    '(1) Precipitates a new substance AgCl(s); (3) Decomposes brine into new substances H₂(g), Cl₂(g), and NaOH(aq); (2) Evaporation/distillation is a physical state change of H₂O!',
    '(1) 生成新物質氯化銀沉澱，(3) 電解生成氫氣、氯氣及氫氧化鈉新物質，兩者皆為化學變化；(2) 蒸發／蒸餾只是水的物態改變，屬物理變化。'
  ),
  ppQ(
    'w1_2_ce07', 1, ['1-2'], 2, false,
    'Adapted from HKCEE 2003 Paper 1 Q7(c) (PP 1 SQ5)',
    '改編自 HKCEE 2003 Paper 1 Q7(c)（PP 1 SQ5）',
    '1-2 • Microscopic Explanation of Filtration of Muddy Sea Water', '1-2 • 從微粒大小與濾紙孔隙解釋過濾混濁海水的結果',
    'Refer to the filtration set-up above. Why can filtration remove mud particles from muddy water, yet cannot remove dissolved sodium chloride from sea water?',
    '參考上圖過濾裝置，為何過濾法能除去混濁水中的泥沙微粒，卻不能除去海水中的氯化鈉？',
    'Insoluble mud particles are larger than the tiny pores of filter paper, whereas dissolved Na⁺ and Cl⁻ ions are much smaller than the pores and pass right through.',
    '不溶性泥沙微粒大於濾紙的微細孔隙而被截留；已溶解的鈉離子和氯離子遠小於濾紙孔隙，故隨水穿過濾紙。',
    [
      ['Mud is a compound whereas sodium chloride is an element.', '泥沙是化合物，而氯化鈉則是元素。'],
      ['Filter paper attracts mud magnetically while repelling chloride ions.', '濾紙帶磁性吸住泥沙，並排斥氯離子。'],
      ['Sodium chloride evaporates through the filter paper as gas.', '氯化鈉在室溫下汽化穿過濾紙。']
    ],
    'HKEAA marking tip: Stating "mud is insoluble / salt is soluble" alone only scores 1/3 marks—full marks require comparing particle sizes of mud vs dissolved ions relative to filter paper pores!',
    '考評局評卷提示：滿分答案必須比較「泥沙微粒、溶解離子 與 濾紙孔隙（pores）」三者的相對大小！',
    { diagramId: 'diag_pp1_q42_filtration' }
  ),
  ppQ(
    'w1_2_ce08', 1, ['1-2'], 2, false,
    'Adapted from CIE IGCSE Jun 2003 Q16 & Jun 2011 P6 Q1 (PP 1 Q54 & SQ33)',
    '改編自 CIE IGCSE 2003 Q16 及 2011 P6 Q1（PP 1 Q54 及 SQ33）',
    '1-2 • Recombining Condensed Liquid Y with Cold Dehydrated Solid X', '1-2 • 把脫水收集的液體 Y 加回冷卻固體 X 的變化與純水物理測試',
    'Refer to the set-up above: heating blue hydrated copper(II) sulphate produces cold solid X in the upper tube and condensed liquid Y in the ice-cooled tube. What changes occur when liquid Y is added back to cold solid X, and what is a valid PHYSICAL test to prove Y is pure water?',
    '參考上圖裝置：強熱藍色水合硫酸銅得出冷卻後的固體 X，並在冰水冷卻管內收集得液體 Y。把 Y 滴回冷固體 X 上有何變化？又應如何以「物理測試」確認 Y 是純水？',
    'Solid X turns from white to blue and heat is given out; check that Y boils sharply at 100 °C (or freezes at 0 °C) at 1 atm.',
    '固體 X 由白色變回藍色並釋放熱能；測定 Y 在 1 atm 下的沸點是否精確為 100 °C（或冰點 0 °C）作物理確認。',
    [
      ['Solid X turns from white to blue and heat is taken in; test Y with cobalt(II) chloride paper.', '固體 X 由白變藍並吸熱；用氯化鈷試紙作物理確認。'],
      ['Solid X turns from blue to white and heat is given out; measure pH = 7.', '固體 X 由藍變白並放熱；量度 pH = 7 確認純水。'],
      ['Solid X turns brick-red with no heat change; test Y with glowing splint.', '固體 X 變磚紅色且無熱變化；用餘燼木條測試 Y。']
    ],
    'Re-hydrating white anhydrous CuSO₄ (white ➔ blue) is EXOTHERMIC (heat given out); a PHYSICAL test for pure water MUST be sharp b.p. 100 °C or m.p./f.p. 0 °C (chemical CoCl₂ paper is NOT a physical test!).',
    '無水硫酸銅水合（白變藍）屬放熱過程；題目問「物理測試（physical test）」證實純水，必須答測定沸點 100 °C 或冰點 0 °C（不可答化學試紙）！',
    { diagramId: 'diag_w1_slanted_tube' }
  ),
  ppQ(
    'w1_2_ce09', 1, ['1-2'], 2, false,
    'Adapted from HKCEE 2010 Paper 2 Q42 (PP 1 Q29)',
    '改編自 HKCEE 2010 Paper 2 Q42（PP 1 Q29）',
    '1-2 • Hazard Warning Pictograms on Concentrated Hydrochloric Acid', '1-2 • 濃鹽酸試劑瓶上的危險警告標籤辨識（氧化性陷阱！）',
    'Refer to the three hazard warning labels (1), (2), and (3) shown above. Which label(s) should be displayed on a bottle of concentrated hydrochloric acid?',
    '參考上圖三個危險警告標籤 (1)、(2) 和 (3)。盛載「濃鹽酸」的試劑瓶應貼上哪個（些）危險警告標籤？',
    '(1) only', '只有 (1)',
    [
      ['(2) only', '只有 (2)'],
      ['(1) and (3) only', '只有 (1) 和 (3)'],
      ['(2) and (3) only', '只有 (2) 和 (3)']
    ],
    'Classic HKCEE Q29 trap! (1) = Corrosive, (2) = Flammable, (3) = Oxidising. Concentrated hydrochloric acid is CORROSIVE ((1) only)—unlike concentrated nitric acid, conc. HCl is NOT an oxidising agent ((3) is false)!',
    '經典試題陷阱！(1) 為腐蝕性、(2) 為易燃、(3) 為氧化性。濃鹽酸只具「腐蝕性 (1)」，並「不具強氧化性」（切勿與濃硝酸混淆誤選 1 和 3）！',
    { diagramId: 'diag_pp1_q40_hazard_123' }
  ),
  ppQ(
    'w1_2_ce10', 1, ['1-2'], 2, false,
    'Adapted from HKALE 2004 Paper 1 Q8(b) & Paper 2 Q3(d) (PP 1 SQ17 & SQ18)',
    '改編自 HKALE 2004 Paper 1 Q8(b) 及 Paper 2 Q3(d)（PP 1 SQ17 及 SQ18）',
    '1-2 • Liebig Condenser Water Flow & Purifying Solid Iodine', '1-2 • 簡單蒸餾冷凝器接水方向與固態碘昇華提純',
    'Refer to the simple distillation assembly above. Which combination correctly states (i) the cooling water connection on the Liebig condenser, and (ii) the physical method to purify solid iodine contaminated with non-volatile salt?',
    '參考上圖簡單蒸餾裝置，下列哪項正確指出 (i) 利氏冷凝器的冷卻水接駁方式，以及 (ii) 提純混有食鹽雜質之固態碘的物理方法？',
    '(i) Water enters from the lower inlet and leaves from the upper outlet; (ii) Sublimation',
    '(i) 冷卻水由下方入口流入、上方出口流出；(ii) 昇華法（Sublimation）',
    [
      ['(i) Water enters from the upper inlet and leaves from the lower outlet; (ii) Crystallisation in water', '(i) 冷卻水由上方流入、下方流出；(ii) 加水結晶法'],
      ['(i) Seal the receiver flask airtight with a stopper; (ii) Simple filtration of dry solids', '(i) 把接收瓶完全密封不留氣孔；(ii) 直接把乾固體過濾'],
      ['(i) Submerge thermometer bulb deep inside the boiling salt water; (ii) Electrolysis', '(i) 把溫度計液泡完全浸入沸騰鹽水底；(ii) 電解法']
    ],
    'Water enters at the lowest point of the condenser to keep the jacket 100% full; gentle heating causes solid iodine to sublime into purple vapour and re-deposit on a cold surface.',
    '冷凝器必須「下入上出」以注滿外管水套；碘受微熱直接昇華並於冷表面凝華成純碘晶體。',
    { diagramId: 'diag_w1_simple_distil' }
  ),
  ppQ(
    'w1_2_ce11', 1, ['1-2'], 1, false,
    'Adapted from HKCEE 1997 Paper 1 Q9(b)(i) & 1999 Paper 1 Q6(a) (PP 1 SQ3 & SQ4)',
    '改編自 HKCEE 1997 Paper 1 Q9(b)(i) 及 1999 Paper 1 Q6(a)（PP 1 SQ3 及 SQ4）',
    '1-2 • Exact Definition of Saturated Solution & Hydrogen Test', '1-2 • 飽和溶液的嚴謹定義與電解產物氫氣測試',
    'Which statement gives the COMPLETE definition of a "saturated solution" and the valid chemical test for hydrogen gas obtained from electrolysis of water/sea water?',
    '下列哪項同時給出「飽和溶液」的完整嚴謹定義，以及電解水／海水所得氫氣的正確測試方法？',
    'A solution containing the maximum amount of dissolved solute at a specified temperature; hydrogen burns with a "pop" sound using a BURNING splint.',
    '在「特定溫度」下已溶解了最大量溶質的溶液；氫氣在「燃燒中的木條」測試下燃燒並發出「噗」一聲。',
    [
      ['Any concentrated solution regardless of temperature; hydrogen relights a GLOWING splint with a "pop" sound.', '任何高濃度溶液（無須指明溫度）；氫氣令「餘燼木條」發出噗一聲。'],
      ['A solution containing more solute than solvent by mass; hydrogen turns limewater milky.', '溶質質量多於溶劑質量的溶液；氫氣令石灰水變乳濁。'],
      ['A suspension that cannot pass through filter paper; hydrogen turns cobalt(II) chloride paper pink.', '無法穿過濾紙的懸浮液；氫氣令氯化鈷試紙變粉紅色。']
    ],
    'Examiner marking rule: Omitting "at a specified/given temperature" loses the mark for saturated solution! And testing H₂ MUST specify a BURNING splint!',
    '考評局評卷準則：定義飽和溶液漏寫「在特定溫度下」即扣分；測試氫氣必須寫明用「燃燒中的木條（burning splint）」！'
  ),
  ppQ(
    'w1_2_ce12', 1, ['1-2'], 1, false,
    'Adapted from HKALE 2007 Paper 1 Q7(b) & HKCEE 1992 Paper 1 Q1(a) (PP 1 SQ20 & SQ34)',
    '改編自 HKALE 2007 Paper 1 Q7(b) 及 HKCEE 1992 Paper 1 Q1(a)（PP 1 SQ20 及 SQ34）',
    '1-2 • Laboratory Safety Priority During Salt Preparation', '1-2 • 實驗室加熱製備固體鹽的首要安全防護',
    'When heating acid/salt solutions to prepare solid salt crystals (alongside tying back long hair and stoppering reagent bottles), why are safety spectacles considered MORE critical than laboratory coats or plastic gloves?',
    '在實驗室加熱溶液製備固體鹽時（除束起長髮及蓋好試劑瓶蓋外），在實驗袍、膠手套及安全眼鏡三者中，為何佩戴「安全眼鏡」最為關鍵？',
    'Eyes are delicate organs and spitting hot salt/acid splashes can cause permanent, irreversible blindness.',
    '眼睛極為脆弱，一旦被滾熱酸液或彈出的熱鹽晶體濺入，可引致永久且不可逆轉的失明。',
    [
      ['Safety spectacles filter out carbon dioxide gas from entering the nose.', '安全眼鏡能過濾空氣中的二氧化碳以免吸入鼻腔。'],
      ['Plastic gloves can be held directly inside a roaring Bunsen flame without melting.', '膠手套可直接伸入本生燈猛火中不會熔化。'],
      ['Safety spectacles prevent glass boiling tubes from cracking when heated.', '安全眼鏡能防止大試管在強熱時爆裂。']
    ],
    'Minor skin burns on hands usually heal, whereas chemical splashes into unprotected eyes cause permanent loss of sight.',
    '皮膚輕微灼傷一般可癒合，但腐蝕性液體或熱鹽濺入眼睛造成的失明損傷極難復原，故護目鏡最為關鍵。'
  ),

  // ==================== STAGE 1-3: ROCKS & MINERALS (19 STATIC) ====================
  ppQ(
    'w1_3_dse01', 1, ['1-3'], 2, true,
    'Adapted from HKDSE 2013 Paper 1A Q19 (PP 1 Q33 — statements modified)',
    '改編自 HKDSE 2013 Paper 1A Q19（PP 1 Q33，陳述句組合已改動）',
    '1-3 • Properties of Chalk and Limestone', '1-3 • 白堊與石灰石的物理及化學性質',
    'Which of the following statements about natural chalk / limestone (calcium carbonate) are CORRECT?\n(1) It gives a brick-red flame in a flame test.\n(2) It evolves a colourless gas when heated strongly.\n(3) It dissolves readily in pure water to form a clear alkaline solution.',
    '下列哪些有關天然白堊／石灰石（主要含碳酸鈣）的陳述正確？\n(1) 它在焰色試驗中呈現磚紅色火焰。\n(2) 它受強熱時會釋出無色氣體。\n(3) 它易溶於純水中形成清澈的鹼性溶液。',
    '(1) and (2) only', '只有 (1) 和 (2)',
    [
      ['(2) only', '只有 (2)'],
      ['(1) and (3) only', '只有 (1) 和 (3)'],
      ['(2) and (3) only', '只有 (2) 和 (3)']
    ],
    'Calcium compounds give a brick-red flame (1 is true — note original Q33 wrote "golden-yellow" as a false trap!) and decompose on strong heating to release colourless CO₂(g) (2 is true). Calcium carbonate is INSOLUBLE in pure water (3 is false)!',
    '鈣化合物呈磚紅色焰色 (1 對)，強熱分解釋出無色 CO₂ (2 對)；但碳酸鈣「不溶於純水」，故 (3) 錯誤！',
    { diagramId: 'diag_pp1_flame_test' }
  ),
  ppQ(
    'w1_3_dse02', 1, ['1-3'], 2, true,
    'Adapted from HKDSE 2015 Paper 2 Q23 (PP 1 Q34 — table salt modified to KCl)',
    '改編自 HKDSE 2015 Paper 2 Q23（PP 1 Q34，食鹽已改為氯化鉀粉末）',
    '1-3 • Distinguishing Marble Powder from Potassium Chloride', '1-3 • 分辨大理石粉末與氯化鉀粉末的多種方法',
    'Which of the following tests can each distinguish a sample of white marble powder from a sample of white potassium chloride powder?\n(1) Adding distilled water and stirring\n(2) Performing a flame test\n(3) Adding dilute nitric acid',
    '下列哪些測試各自均能分辨白色大理石粉末與白色氯化鉀粉末？\n(1) 加入蒸餾水並攪拌\n(2) 進行焰色試驗\n(3) 加入稀硝酸',
    '(1), (2) and (3)', '(1)、(2) 和 (3) 皆可',
    [
      ['(1) and (2) only', '只有 (1) 和 (2)'],
      ['(1) and (3) only', '只有 (1) 和 (3)'],
      ['(2) and (3) only', '只有 (2) 和 (3)']
    ],
    '(1) Marble is insoluble in water whereas KCl dissolves; (2) Marble gives brick-red flame whereas KCl gives lilac flame; (3) Marble fizzes (CO₂) with dilute HNO₃ whereas KCl gives no observable change!',
    '(1) 大理石不溶於水而氯化鉀易溶；(2) 大理石呈磚紅色焰色而氯化鉀呈淡紫色；(3) 大理石遇稀硝酸冒氣泡而氯化鉀無變化，三項皆能分辨！'
  ),
  ppQ(
    'w1_3_dse03', 1, ['1-3'], 1, true,
    'Adapted from HKDSE 2016 Paper 1A Q1 & 2018 Paper 2 Q3(a)(i) (PP 1 Q35 & SQ26)',
    '改編自 HKDSE 2016 Paper 1A Q1 及 2018 Paper 2 Q3(a)(i)（PP 1 Q35 及 SQ26）',
    '1-3 • Identifying Calcium-Containing Minerals via Flame Test', '1-3 • 透過焰色試驗辨識含鈣礦物',
    'Refer to the flame test diagram above. A crushed mineral rock gives a brick-red flame in a flame test. The mineral sample may contain:',
    '參考上圖焰色試驗操作，某壓碎的天然礦石樣本在焰色試驗中呈現磚紅色火焰。該樣本可能含有：',
    'Marble (or chalk / oyster shell)', '大理石（或白堊／蠔殼）',
    [
      ['Rock salt', '岩鹽（主要含氯化鈉）'],
      ['Quartz sand', '石英砂（主要含二氧化硅）'],
      ['Graphite', '石墨（純碳）']
    ],
    'Marble, chalk, limestone, and oyster shells all consist mainly of calcium carbonate (Ca²⁺ gives a brick-red flame). Rock salt gives a golden-yellow flame (Na⁺).',
    '大理石、白堊、石灰石及蠔殼的主要成分均為碳酸鈣（鈣離子呈磚紅色焰色）；岩鹽含氯化鈉，呈金黃色焰色。',
    { diagramId: 'diag_pp1_flame_test' }
  ),
  ppQ(
    'w1_3_dse04', 1, ['1-3'], 3, true,
    'Adapted from HKDSE 2018 Paper 1A Q19 (PP 1 Q39)',
    '改編自 HKDSE 2018 Paper 1A Q19（PP 1 Q39）',
    '1-3 • Strong Heating of Limestone/Marble & Passing Gas into Limewater', '1-3 • 強熱大理石並把氣體持續通入石灰水的觀察',
    'Refer to the experimental set-up shown above: plenty of crushed marble is heated strongly in a boiling tube and the evolved gas is passed continuously into a test tube of limewater. Which statements are CORRECT?\n(1) The white marble solid turns brick-red inside the boiling tube upon strong heating.\n(2) The limewater turns milky initially and eventually becomes a colourless solution.\n(3) Replacing marble with crushed chalk gives similar observations.',
    '參考上圖實驗裝置：在大試管內強熱足量碎大理石，並把釋出的氣體持續通入盛有少量石灰水的試管中。下列哪些陳述正確？\n(1) 白色大理石固體在試管內受強熱後會變成磚紅色固體。\n(2) 石灰水起初變成乳濁，最終重新變成無色清澈溶液。\n(3) 若改用白堊代替大理石，會得出相似的觀察結果。',
    '(2) and (3) only', '只有 (2) 和 (3)',
    [
      ['(1) only', '只有 (1)'],
      ['(2) only', '只有 (2)'],
      ['(1) and (3) only', '只有 (1) 和 (3)']
    ],
    'Famous HKDSE 2018 Q19 trap! (1) is FALSE: CaCO₃(s) decomposes into CaO(s), which is STILL A WHITE SOLID ("brick-red" is the flame colour when Ca²⁺ vapour enters a Bunsen flame, NOT the colour of solid CaO!). (2) Excess CO₂ turns milky CaCO₃ into soluble colourless Ca(HCO₃)₂(aq); (3) Chalk is also CaCO₃.',
    '2018 DSE 經典高殺傷力陷阱！(1) 必錯：白色碳酸鈣熱分解生成的氧化鈣（生石灰）依然是「白色固體」（磚紅色是鈣在火焰中的焰色，絕非固體顏色！）。足量 CO₂ 令石灰水先濁後清 (2 對)，白堊同為碳酸鈣 (3 對)！',
    { diagramId: 'diag_pp1_q39_heat_marble_limewater' }
  ),
  ppQ(
    'w1_3_dse05', 1, ['1-3'], 1, true,
    'Adapted from HKDSE 2022 Paper 1A Q1 (PP 1 Q41)',
    '改編自 HKDSE 2022 Paper 1A Q1（PP 1 Q41）',
    '1-3 • Properties & Preparation of Carbon Dioxide Gas', '1-3 • 二氧化碳的性質與製備迷思',
    'Which of the following statements concerning carbon dioxide gas CO₂(g) is INCORRECT?',
    '下列哪項有關二氧化碳氣體 CO₂(g) 的陳述「不正確」？',
    'It can be produced in the laboratory by adding marble chips to pure distilled water.',
    '在實驗室可把大理石塊加入純蒸餾水中製備二氧化碳。',
    [
      ['It turns clear limewater milky when bubbled in small amounts.', '通入少量時能令清澈石灰水變乳濁。'],
      ['It can be compressed and cooled to make solid dry ice.', '它可用來製造固態乾冰作冷凍劑。'],
      ['Its percentage in air is generally higher in busy urban areas than in rural areas.', '繁忙市區空氣中的二氧化碳百分比一般高於郊區。']
    ],
    'Marble (calcium carbonate) is INSOLUBLE in pure water and does NOT react with pure water to release CO₂(g)—dilute acid or strong heating is required!',
    '大理石（碳酸鈣）完全不溶於純水，亦不會與純水反應釋出二氧化碳——必須加入稀酸或強熱分解才能製得 CO₂！'
  ),
  ppQ(
    'w1_3_dse06', 1, ['1-3'], 2, true,
    'Adapted from HKDSE 2025 Paper 1A Q2 (PP 1 Q46 — cation modified to potassium)',
    '改編自 HKDSE 2025 Paper 1A Q2（PP 1 Q46，陽離子配搭已改為鉀）',
    '1-3 • Identifying an Unknown Carbonate Salt via Flame & Acid Tests', '1-3 • 結合焰色試驗與加稀酸反應推斷未知白色固體 Z',
    'Refer to the two-step experiment on white solid Z shown above: Z gives a lilac flame in Step 1 (flame test), and adding Z(s) to dilute HCl(aq) in Step 2 evolves colourless gas bubbles. Which compound may Z be?',
    '參考上圖對白色固體 Z 進行的兩步測試：Z 在第 1 步焰色試驗呈淡紫色火焰，第 2 步把 Z(s) 加入稀鹽酸時冒出無色氣泡。Z 可能是下列哪種化合物？',
    'Potassium carbonate', '碳酸鉀（potassium carbonate）',
    [
      ['Calcium carbonate', '碳酸鈣（calcium carbonate）'],
      ['Potassium sulphate', '硫酸鉀（potassium sulphate）'],
      ['Calcium sulphate', '硫酸鈣（calcium sulphate）']
    ],
    'Lilac flame identifies potassium (K⁺, eliminating calcium salts); effervescence of colourless gas (CO₂) with dilute HCl identifies carbonate (eliminating sulphate)!',
    '淡紫色焰色鎖定含「鉀離子」（排除鈣鹽）；遇稀鹽酸冒無色氣泡鎖定含「碳酸根」（排除硫酸鹽），故 Z 為碳酸鉀！',
    { diagramId: 'diag_pp1_flame_and_acid' }
  ),
  ppQ(
    'w1_3_dse07', 1, ['1-3'], 2, true,
    'Adapted from HKDSE 2015 Paper 1B Q2(a) & 2023 Paper 1B Q1(b) (PP 1 SQ23 & SQ29)',
    '改編自 HKDSE 2015 Paper 1B Q2(a) 及 2023 Paper 1B Q1(b)（PP 1 SQ23 及 SQ29）',
    '1-3 • Product Formula & Equations in Excess CO₂ + Limewater', '1-3 • 過量二氧化碳通入石灰水的最終生成物名稱與化學式',
    'Refer to the two-stage limewater reaction shown above: passing limited CO₂(g) forms milky white CaCO₃(s), and passing EXCESS CO₂(g) turns it back into a clear colourless solution. What is the exact name and chemical formula of the dissolved product?',
    '參考上圖二氧化碳持續通入石灰水的兩階段變化：通入適量 CO₂ 先生成乳白色 CaCO₃(s)，繼續通入「過量」CO₂ 後變回清澈無色溶液。該可溶生成物的準確名稱及化學式是甚麼？',
    'Calcium hydrogencarbonate, Ca(HCO₃)₂',
    '碳酸氫鈣，Ca(HCO₃)₂',
    [
      ['Calcium hydrogencarbonate, CaHCO₃', '碳酸氫鈣，CaHCO₃'],
      ['Calcium oxide, CaO', '氧化鈣，CaO'],
      ['Calcium hydroxide, CaOH', '氫氧化鈣，CaOH']
    ],
    'HKEAA Candidates’ Performance warning: Calcium ion is Ca²⁺ and hydrogencarbonate ion is HCO₃⁻, so brackets and subscript 2 in Ca(HCO₃)₂ are MANDATORY—writing "CaHCO₃" scores zero!',
    '考評局考生表現警示：鈣離子帶 +2 電荷（Ca²⁺），碳酸氫根帶 −1 電荷（HCO₃⁻），化學式必須加括號寫作 Ca(HCO₃)₂，誤寫 CaHCO₃ 得 0 分！',
    { diagramId: 'diag_pp1_excess_co2_limewater' }
  ),
  ppQ(
    'w1_3_dse08', 1, ['1-3'], 1, true,
    'Adapted from HKDSE 2021 Paper 1B Q1(d) & HKCEE 1998 Q31 / 2000 Q49 (PP 1 Q7, Q11, SQ28)',
    '改編自 HKDSE 2021 Paper 1B Q1(d) 及 HKCEE 1998 Q31 / 2000 Q49（PP 1 Q7、Q11、SQ28）',
    '1-3 • Practical Uses of Quicklime & Slaked Lime', '1-3 • 生石灰與熟石灰在農業及環保上的實際用途',
    'Why do farmers spread slaked lime Ca(OH)₂(s) (or quicklime) onto agricultural soil, and how else is Ca(OH)₂ used in industry?',
    '為何農夫會向農田撒上熟石灰 Ca(OH)₂(s)（或生石灰）？Ca(OH)₂ 在工業環保上還有甚麼重要用途？',
    'To neutralise excess acidity in soil to increase crop yield; also used in scrubbers to neutralise acidic sulphur dioxide flue gas.',
    '用於中和土壤過多的酸性以提高農作物收成；工業上亦用於洗滌器中和酸性的二氧化硫煙道氣。',
    [
      ['To supply nitrogen, phosphorus and potassium (NPK) fertiliser directly.', '直接為農作物提供氮、磷、鉀（NPK）三大肥料元素。'],
      ['To make the soil strongly acidic so weeds cannot grow.', '令土壤變成強酸性以殺滅雜草。'],
      ['To act as an oxidising bleach for sterilising drinking water.', '作為強氧化性漂白劑為食水殺菌。']
    ],
    'Examiner warning: Vague answers like "for cleaning" score 0 marks! Valid HKDSE uses of Ca(OH)₂ include neutralising acidic soil, flue-gas desulphurisation, treating acidic factory effluents, and making mortar.',
    '考評局評卷提示：籠統答「用來清潔」得 0 分！Ca(OH)₂ 標準得分用途包括：中和酸性土壤、煙氣脫硫、中和酸性工業廢水及製造砂漿。'
  ),
  ppQ(
    'w1_3_ce01', 1, ['1-3'], 2, false,
    'Adapted from HKCEE 1994 Paper 2 Q44 (PP 1 Q5)',
    '改編自 HKCEE 1994 Paper 2 Q44（PP 1 Q5）',
    '1-3 • Three Ways to Distinguish Solid Na₂CO₃ from Solid CaCO₃', '1-3 • 分辨固態碳酸鈉與固態碳酸鈣的三種方法（熱穩定性陷阱！）',
    'Which of the following methods CAN distinguish between solid sodium carbonate powder and solid calcium carbonate powder?\n(1) Heating the dry solid strongly in a Bunsen flame and testing the gaseous product with limewater\n(2) Testing the solubility of the solid in distilled water\n(3) Conducting a flame test on the solid',
    '下列哪些方法「能夠」分辨固態碳酸鈉粉末與固態碳酸鈣粉末？\n(1) 以本生燈強熱乾燥固體，並用石灰水測試有否氣體釋出\n(2) 測試固體在蒸餾水中的溶解度\n(3) 對固體進行焰色試驗',
    '(1), (2) and (3)', '(1)、(2) 和 (3) 全部皆可',
    [
      ['(2) and (3) only', '只有 (2) 和 (3)'],
      ['(1) and (2) only', '只有 (1) 和 (2)'],
      ['(1) and (3) only', '只有 (1) 和 (3)']
    ],
    'High-level trap! Group I carbonates (Na₂CO₃ and K₂CO₃) are THERMALLY STABLE and DO NOT DECOMPOSE under a Bunsen flame, whereas CaCO₃ decomposes into CaO + CO₂ (turning limewater milky)! Plus Na₂CO₃ is water-soluble & golden-yellow in flame test.',
    '高階奪星陷阱！極多考生漏選 (1)：第 I 族碳酸鹽（碳酸鈉、碳酸鉀）受熱極穩定，「在本生燈強熱下不會分解」！只有碳酸鈣會熱分解釋出令石灰水變乳濁的 CO₂！'
  ),
  ppQ(
    'w1_3_ce02', 1, ['1-3'], 2, false,
    'Adapted from HKCEE 2000 Paper 2 Q22 (PP 1 Q10)',
    '改編自 HKCEE 2000 Paper 2 Q22（PP 1 Q10）',
    '1-3 • Water-Soluble Alkaline Solid that Fizzes with Acid', '1-3 • 易溶於水呈鹼性且遇稀酸冒氣泡的白色固體',
    'A white solid dissolves completely in cold water to form a clear alkaline solution. Adding dilute hydrochloric acid to this solution produces colourless gas bubbles. The white solid is probably:',
    '某白色固體能完全溶解於冷水中形成清澈的鹼性溶液；向該溶液加入稀鹽酸時冒出無色氣泡。該白色固體可能是：',
    'Potassium carbonate (or sodium carbonate)', '碳酸鉀（或碳酸鈉）',
    [
      ['Calcium carbonate', '碳酸鈣'],
      ['Calcium oxide', '氧化鈣'],
      ['Potassium hydroxide', '氫氧化鉀']
    ],
    'Calcium carbonate is insoluble in water; calcium oxide and potassium hydroxide do NOT release gas with acid! Only soluble Group I carbonate satisfies both!',
    '碳酸鈣不溶於水；氧化鈣與氫氧化鉀雖呈鹼性，但與稀酸中和只生成鹽和水而「不會冒氣泡」！只有可溶的碳酸鉀／碳酸鈉符合兩項條件。'
  ),
  ppQ(
    'w1_3_ce03', 1, ['1-3'], 1, false,
    'Adapted from HKCEE 2004 Paper 2 Q11 (PP 1 Q15)',
    '改編自 HKCEE 2004 Paper 2 Q11（PP 1 Q15）',
    '1-3 • White Solid Around the Mouth of a Limewater Bottle', '1-3 • 石灰水試劑瓶瓶口白色固體的成分',
    'A white solid crust is often observed around the stopper and mouth of a reagent bottle containing limewater. This white solid is likely to be:',
    '在盛載石灰水的試劑瓶瓶口及瓶塞邊緣，常會發現一層白色固體結痂。該白色固體是：',
    'Calcium carbonate', '碳酸鈣（calcium carbonate）',
    [
      ['Calcium oxide', '氧化鈣'],
      ['Calcium hydrogencarbonate', '碳酸氫鈣'],
      ['Calcium sulphate', '硫酸鈣']
    ],
    'Limewater Ca(OH)₂(aq) around the bottle mouth absorbs atmospheric CO₂(g) to precipitate insoluble white calcium carbonate CaCO₃(s).',
    '瓶口殘留的石灰水與空氣中的二氧化碳反應生成難溶白色碳酸鈣固體（碳酸氫鈣只存在於水溶液中！）。'
  ),
  ppQ(
    'w1_3_ce04', 1, ['1-3'], 1, false,
    'Adapted from HKCEE 2006 Paper 2 Q25 & 2010 Paper 2 Q21 (PP 1 Q23 & Q28)',
    '改編自 HKCEE 2006 Paper 2 Q25 及 2010 Paper 2 Q21（PP 1 Q23 及 Q28）',
    '1-3 • Natural Materials Containing Mainly Calcium Carbonate', '1-3 • 主要成分為碳酸鈣的天然物質',
    'Which of the following natural materials contain calcium carbonate as their MAIN chemical constituent?\n(1) Limestone, chalk, and marble\n(2) Oyster shells, coral, and eggshells\n(3) Rock salt and quartz',
    '下列哪些天然物質的主要化學成分是「碳酸鈣」？\n(1) 石灰石、白堊 及 大理石\n(2) 蠔殼、珊瑚 及 雞蛋殼\n(3) 岩鹽 及 石英',
    '(1) and (2) only', '只有 (1) 和 (2)',
    [
      ['(1) only', '只有 (1)'],
      ['(2) and (3) only', '只有 (2) 和 (3)'],
      ['(1), (2) and (3)', '(1)、(2) 和 (3)']
    ],
    'Limestone, chalk, marble, seashells/oyster shells, coral, pearls, and eggshells are all mainly CaCO₃. Rock salt is NaCl and quartz is SiO₂!',
    '石灰石、白堊、大理石、貝殼／蠔殼、珊瑚及蛋殼主要成分皆為碳酸鈣；岩鹽主要為氯化鈉，石英則為二氧化硅！'
  ),
  ppQ(
    'w1_3_ce05', 1, ['1-3'], 2, false,
    'Adapted from HKCEE 2008 Paper 2 Q42 (PP 1 Q25)',
    '改編自 HKCEE 2008 Paper 2 Q42（PP 1 Q25）',
    '1-3 • Flowchart Conversion from Quicklime to Calcium Carbonate', '1-3 • 由生石灰分兩步製備碳酸鈣的流程圖推理',
    'Refer to the two-step conversion flowchart shown above: Quicklime ➔ (Process 1) ➔ Limewater ➔ (Process 2) ➔ Calcium carbonate. Which combination of Process 1 and Process 2 is CORRECT?',
    '參考上圖由生石灰經兩步轉化為碳酸鈣的流程圖。下列哪項「過程 1（Process 1）」與「過程 2（Process 2）」的組合正確？',
    'Process 1: Adding water (and filtering) | Process 2: Adding Na₂CO₃(aq) (or limited CO₂(g))',
    '過程 1：加水（並過濾） ｜ 過程 2：加入 Na₂CO₃(aq)（或通入適量 CO₂）',
    [
      ['Process 1: Adding Na₂CO₃(aq) | Process 2: Adding water', '過程 1：加入 Na₂CO₃(aq) ｜ 過程 2：加水'],
      ['Process 1: Adding water | Process 2: Heating strongly', '過程 1：加水 ｜ 過程 2：強熱'],
      ['Process 1: Heating strongly | Process 2: Adding water', '過程 1：強熱 ｜ 過程 2：加水']
    ],
    'Quicklime CaO(s) reacts with water (slaking + dissolving + filtering) to yield limewater Ca(OH)₂(aq); adding aqueous Na₂CO₃(aq) precipitates insoluble white CaCO₃(s) immediately!',
    '生石灰 CaO(s) 加水反應並過濾得石灰水 Ca(OH)₂(aq)；再加入可溶的碳酸鈉溶液 Na₂CO₃(aq) 即可沉澱出白色碳酸鈣 CaCO₃(s)！',
    { diagramId: 'diag_pp1_q25_lime_flow' }
  ),
  ppQ(
    'w1_3_ce06', 1, ['1-3'], 2, false,
    'Adapted from HKCEE 2011 Paper 2 Q28 (PP 1 Q31)',
    '改編自 HKCEE 2011 Paper 2 Q28（PP 1 Q31）',
    '1-3 • Cause of Limestone Erosion by Unpolluted Rainwater', '1-3 • 未受污染天然雨水侵蝕石灰岩的原因',
    'Evaluate the following two statements concerning natural weathering of limestone:\n(1) Unpolluted rainwater can slowly erode limestone.\n(2) Carbon dioxide in air dissolves in unpolluted rainwater to form carbonic acid, converting insoluble calcium carbonate into soluble calcium hydrogencarbonate.',
    '評估以下兩項有關石灰岩天然風化侵蝕的陳述：\n(1) 未受污染的天然雨水仍能緩慢侵蝕石灰岩。\n(2) 空氣中的二氧化碳溶於雨水形成碳酸，把不溶的碳酸鈣轉化為可溶於水的碳酸氫鈣。',
    'Both (1) and (2) are true, and (2) correctly explains (1).',
    '(1) 和 (2) 均正確，且 (2) 是 (1) 的正確解釋。',
    [
      ['Both (1) and (2) are true, but (2) does NOT explain (1).', '(1) 和 (2) 均正確，但 (2) 並非 (1) 的解釋。'],
      ['(1) is false because unpolluted rainwater has pH 7.0 and cannot erode limestone.', '(1) 錯誤，因為未受污染雨水必為 pH 7.0 且不能侵蝕石灰岩。'],
      ['(1) is true, but (2) is false because calcium carbonate dissolves directly in pure water.', '(1) 正確，但 (2) 錯誤，因碳酸鈣本身易溶於純水。']
    ],
    'Clean air contains ~0.04% CO₂, giving natural rainwater pH ~5.6 (carbonic acid), which slowly dissolves limestone as Ca(HCO₃)₂(aq).',
    '潔淨空氣本身含約 0.04% CO₂，溶於雨水形成微酸性碳酸（pH 約 5.6），能與石灰石反應生成可溶的碳酸氫鈣造成天然侵蝕。'
  ),
  ppQ(
    'w1_3_ce07', 1, ['1-3'], 2, false,
    'Adapted from CIE AS May 2007 Paper 1 Q14 & HKCEE 2009 Paper 1 Q1(c)(ii) (PP 1 Q52 & SQ8)',
    '改編自 CIE AS 2007 Q14 及 HKCEE 2009 P1 Q1(c)(ii)（PP 1 Q52 及 SQ8）',
    '1-3 • Heat Changes in the Limestone Cycle & Fire-Proofing Role', '1-3 • 石灰石循環的吸放熱性質與防火阻燃添加劑原理',
    'Consider the two reactions in making slaked lime from limestone:\nReaction (1): CaCO₃(s) ➔ CaO(s) + CO₂(g)\nReaction (2): CaO(s) + H₂O(l) ➔ Ca(OH)₂(s)\nWhat are the heat changes of Reactions (1) and (2), and why is CaCO₃ used as a fire-proofing additive?',
    '考慮由石灰石製備熟石灰的兩個反應：\n反應 (1)：CaCO₃(s) ➔ CaO(s) + CO₂(g)\n反應 (2)：CaO(s) + H₂O(l) ➔ Ca(OH)₂(s)\n反應 (1) 和反應 (2) 的熱變化分別為何？為何碳酸鈣可用作防火阻燃添加劑？',
    'Reaction (1) absorbs heat & Reaction (2) releases heat; decomposing CaCO₃ absorbs heat and releases non-flammable CO₂(g) that blankets flames.',
    '反應 (1) 吸熱、反應 (2) 放熱；發生火警時 CaCO₃ 熱分解能吸收熱量，並釋出不助燃的 CO₂(g) 隔絕氧氣滅火。',
    [
      ['Both Reaction (1) and Reaction (2) release heat; CaO melts to put out fires.', '反應 (1) 和反應 (2) 均放熱；氧化鈣熔化把火撲滅。'],
      ['Reaction (1) releases heat & Reaction (2) absorbs heat; CO₂ supports combustion.', '反應 (1) 放熱、反應 (2) 吸熱；釋出的 CO₂ 具助燃性。'],
      ['Both Reaction (1) and Reaction (2) absorb heat; Ca(OH)₂ freezes flames.', '反應 (1) 和反應 (2) 均吸熱；熟石灰能凍結火焰。']
    ],
    'Thermal decomposition of limestone absorbs heat (endothermic) and releases fire-extinguishing CO₂(g); slaking CaO with water releases strong heat (exothermic).',
    '碳酸鈣熱分解屬吸熱反應且釋出能隔絕氧氣滅火的二氧化碳；生石灰加水熟化則強烈放熱。'
  ),
  ppQ(
    'w1_3_ce08', 1, ['1-3'], 2, false,
    'Adapted from AQA GCSE Jun 2011 Unit C1a Q7 (PP 1 Q50)',
    '改編自 AQA GCSE Jun 2011 Unit C1a Q7（PP 1 Q50）',
    '1-3 • Identifying Curve of Impure Limestone on Mass-Time Graph', '1-3 • 從質量—時間關係圖辨識含不分解雜質的石灰石曲線',
    'Refer to the graph above: the dotted curve shows the change in mass when 10.0 g of PURE calcium carbonate is heated strongly. Which solid curve—P, Q, R, or S—represents heating 10.0 g of limestone containing impurities that do NOT thermally decompose?',
    '參考上圖：虛線顯示強熱 10.0 g「純碳酸鈣」時固體質量隨時間的變化。實線 P、Q、R 和 S 之中，哪一條代表強熱相同起始質量（10.0 g）但「含有受熱不分解雜質」的石灰石樣本？',
    'Curve P', '曲線 P',
    [
      ['Curve Q', '曲線 Q'],
      ['Curve R', '曲線 R'],
      ['Curve S', '曲線 S']
    ],
    'Since part of the 10.0 g sample is thermally stable impurity that loses ZERO mass, less CaCO₃ is present to release CO₂(g)—so total mass lost is smaller and the final horizontal plateau sits HIGHER than pure CaCO₃ (Curve P)! (Curve S wrongly drops to zero mass!)',
    '由於 10.0 g 樣本中部分質量為受熱不分解的雜質（零質量損失），實際分解逸出的 CO₂ 較純品少，因此最終剩餘固體總質量必定「高於」純碳酸鈣的水平線，即曲線 P！',
    { diagramId: 'diag_pp1_q50_impure_caco3' }
  ),
  ppQ(
    'w1_3_ce09', 1, ['1-3'], 1, false,
    'Adapted from HKCEE 2005 Paper 1 Q1(a)(ii) (PP 1 SQ6)',
    '改編自 HKCEE 2005 Paper 1 Q1(a)(ii)（PP 1 SQ6）',
    '1-3 • Avoiding Vague Descriptions When Testing Calcium in Marble', '1-3 • 測試大理石含鈣時的標準實驗描述',
    'When asked to suggest a test showing that marble contains calcium, why does writing "Burn the marble chip directly and it turns red" fail to score full marks?',
    '當被問及如何測試大理石含有鈣時，為何只寫「直接燃燒大理石塊，它會變紅色」無法取得滿分？',
    'Marble is non-flammable ("burn" is wrong); one must state conducting a FLAME TEST giving a BRICK-RED flame.',
    '大理石不可燃（寫「燃燒」屬概念錯誤），且火焰顏色必須精確寫為「磚紅色（brick-red）」並指明進行「焰色試驗」。',
    [
      ['Because marble actually gives a lilac flame when heated.', '因為大理石在火焰中實際呈現淡紫色。'],
      ['Because adding dilute hydrochloric acid and testing with limewater proves calcium is present.', '因為加稀鹽酸並用石灰水測試才能證明含鈣。'],
      ['Because calcium sublimes into red vapour at 50 °C.', '因為金屬鈣在 50 °C 會昇華成紅色蒸氣。']
    ],
    'HKEAA Candidates’ Performance note: Many candidates lost marks for writing "burn marble", saying "red" instead of "brick-red", or giving the acid + limewater test (which tests for CARBONATE, not calcium!).',
    '考評局考生表現報告指出三大失分位：(1) 誤寫「燃燒大理石」、(2) 漏寫「磚紅色（只寫紅色）」、及 (3) 誤答加酸驗 CO₂（那只是驗碳酸根而非驗鈣）！'
  ),
  ppQ(
    'w1_3_ce10', 1, ['1-3'], 2, false,
    'Adapted from HKCEE 1997 Paper 1 Q9(a)(ii) (PP 1 SQ2)',
    '改編自 HKCEE 1997 Paper 1 Q9(a)(ii)（PP 1 SQ2）',
    '1-3 • Testing Both Combustion Products of Butane', '1-3 • 測試丁烷完全燃燒兩種生成物的方法',
    'Complete combustion of butane (C₄H₁₀) in air forms carbon dioxide and water. Which pair of chemical tests positively identifies BOTH products?',
    '丁烷（C₄H₁₀）在空氣中完全燃燒會生成二氧化碳和水。下列哪對化學測試能分別確證這兩種生成物？',
    'CO₂: turns clear limewater milky | H₂O: turns dry blue cobalt(II) chloride paper pink (or white anhydrous CuSO₄ blue)',
    'CO₂：令清澈石灰水變乳濁 ｜ H₂O：令乾藍色氯化鈷(II) 試紙變粉紅（或令白色無水硫酸銅變藍）',
    [
      ['CO₂: extinguishes glowing splint | H₂O: turns moist pH paper green', 'CO₂：令餘燼木條熄滅 ｜ H₂O：令濕潤 pH 試紙變綠'],
      ['CO₂: relights glowing splint | H₂O: turns pink cobalt(II) chloride paper blue', 'CO₂：令餘燼木條重燃 ｜ H₂O：令粉紅色氯化鈷試紙變藍'],
      ['CO₂: gives a "pop" sound | H₂O: gives a white precipitate with AgNO₃(aq)', 'CO₂：發出「噗」一聲 ｜ H₂O：與硝酸銀溶液生成白色沉澱']
    ],
    'Clear limewater turning milky confirms CO₂; dry blue CoCl₂ paper turning pink (or white anhydrous CuSO₄ turning blue) confirms the presence of water.',
    '清澈石灰水變乳濁確證二氧化碳；乾藍色氯化鈷試紙變粉紅色（或白色無水硫酸銅變藍）確證水的生成。'
  ),
  ppQ(
    'w1_3_ce11', 1, ['1-3'], 2, false,
    'Adapted from HKCEE 1997 Paper 2 Q12 (PP 1 Q4)',
    '改編自 HKCEE 1997 Paper 2 Q12（PP 1 Q4）',
    '1-3 • Mass-vs-Time Graph When Pure Calcium Carbonate Is Strongly Heated', '1-3 • 強熱碳酸鈣固體時「固體質量隨時間變化」的四圖辨識',
    'Refer to the four mass-against-time graphs W, X, Y, and Z shown above. Which graph best represents the change in mass of the solid inside an open crucible when pure calcium carbonate is strongly heated?',
    '參考上圖 W、X、Y 和 Z 四幅「固體質量對加熱時間」關係圖。哪一幅最能代表在敞開坩堝中強熱純碳酸鈣時的固體質量變化？',
    'Graph Y', '圖 Y',
    [
      ['Graph W', '圖 W'],
      ['Graph X', '圖 X'],
      ['Graph Z', '圖 Z']
    ],
    'CaCO₃(s) decomposes on strong heating into solid CaO(s) + gaseous CO₂(g). Mass decreases as CO₂(g) escapes, then levels off at a NON-ZERO constant value (solid CaO remains, ~56% of starting mass) as shown in Graph Y! (Graph X wrongly drops to zero!)',
    '碳酸鈣強熱分解成「固態氧化鈣 CaO(s)」及「氣態二氧化碳 CO₂(g)」：隨着 CO₂ 逸出質量下降，最終因固態 CaO 留在坩堝內而維持在「大於零」的水平線（圖 Y），絕不會像圖 X 跌至零！',
    { diagramId: 'diag_pp1_q04_caco3_graphs' }
  ),

  // ==================== STAGE 1-BOSS: CITADEL 5** PAST-PAPER TRAPS (12 STATIC) ====================
  ppQ(
    'w1_b_dse01', 1, ['1-BOSS'], 3, true,
    'Adapted from HKDSE 2024 Paper 1A Q20 (PP 1 Q45 — modified to Na₂CO₃(aq) vs CaCl₂(aq))',
    '改編自 HKDSE 2024 Paper 1A Q20（PP 1 Q45，試劑改為碳酸鈉溶液 vs 氯化鈣溶液）',
    '1-BOSS • Multi-Test Distinction Between Carbonate & Chloride Solutions', '1-BOSS • 以三種測試分辨碳酸鹽溶液與氯化物溶液（酸化硝酸銀陷阱！）',
    'Refer to the three laboratory tests (1), (2), and (3) shown above. Which of the processes can EACH distinguish between aqueous sodium carbonate solution Na₂CO₃(aq) and aqueous calcium chloride solution CaCl₂(aq)?\n(1) Performing a flame test\n(2) Adding dilute hydrochloric acid\n(3) Adding ACIDIFIED silver nitrate solution (excess dilute HNO₃ + AgNO₃)',
    '參考上圖三項實驗測試 (1)、(2) 和 (3)，哪些過程各自均能分辨「碳酸鈉溶液 Na₂CO₃(aq)」與「氯化鈣溶液 CaCl₂(aq)」？\n(1) 進行焰色試驗\n(2) 加入稀鹽酸\n(3) 加入「酸化」硝酸銀溶液（含過量稀硝酸 ＋ 硝酸銀）',
    '(1), (2) and (3)', '(1)、(2) 和 (3) 全部皆可',
    [
      ['(1) and (2) only', '只有 (1) 和 (2)'],
      ['(1) and (3) only', '只有 (1) 和 (3)'],
      ['(2) and (3) only', '只有 (2) 和 (3)']
    ],
    'Brilliant HKDSE 2024 Q20 trap! (1) Golden-yellow vs brick-red flame; (2) Na₂CO₃ fizzes (CO₂) with dil. HCl while CaCl₂ shows no change; (3) With ACIDIFIED AgNO₃(aq), excess dilute HNO₃ destroys CO₃²⁻ in Na₂CO₃ (effervescence, NO white precipitate!) while CaCl₂ forms insoluble white AgCl(s) precipitate!',
    '2024 DSE 高難度陷阱！(1) 金黃色 vs 磚紅色焰色；(2) Na₂CO₃ 遇稀鹽酸冒氣泡而 CaCl₂ 無變化；(3) 加入「酸化」硝酸銀時，稀硝酸會令 Na₂CO₃ 冒氣泡分解而不出沉澱，CaCl₂ 則生成白色 AgCl 沉澱（兩者現象完全不同，故三項皆能分辨）！',
    { diagramId: 'diag_pp1_three_tests' }
  ),
  ppQ(
    'w1_b_dse02', 1, ['1-BOSS'], 2, true,
    'Adapted from HKDSE 2025 Paper 1A Q3 (PP 1 Q47 — options modified)',
    '改編自 HKDSE 2025 Paper 1A Q3（PP 1 Q47，選項陳述已改動）',
    '1-BOSS • Direct vs Two-Step Preparation Across Planet Earth', '1-BOSS • 地球資源提取與轉化的「一步直接製得」陷阱',
    'Refer to the limestone conversion pathway above. Which of the following statements concerning obtaining chemicals from Earth resources is INCORRECT?',
    '參考上圖石灰石轉化路線，下列哪項有關從地球資源提取或製備化學品的陳述「不正確」？',
    'Solid calcium hydroxide (slaked lime) can be obtained DIRECTLY from strong heating of marble / limestone alone.',
    '單靠強熱大理石／石灰石便可「直接」製得固態氫氧化鈣（熟石灰）。',
    [
      ['Solid calcium carbonate can be obtained by passing limited carbon dioxide into limewater.', '把適量二氧化碳通入石灰水可製得固態碳酸鈣。'],
      ['Chlorine gas and hydrogen gas can be obtained directly from electrolysis of concentrated sea water.', '電解濃縮海水可直接獲得氯氣和氫氣。'],
      ['Argon and nitrogen gases can be obtained from fractional distillation of liquefied air.', '分餾液態空氣可獲得氬氣和氮氣。']
    ],
    'Strong heating of dry marble CaCO₃(s) produces CALCIUM OXIDE CaO(s) (quicklime), NOT calcium hydroxide Ca(OH)₂(s)! Water must be added in a second step to form Ca(OH)₂(s) (no H atoms exist in CaCO₃!).',
    '2025 DSE 審題陷阱：碳酸鈣 CaCO₃ 不含氫元素！單靠強熱只會分解生成「氧化鈣 CaO（生石灰）」，必須再加水才能生成氫氧化鈣 Ca(OH)₂（熟石灰）！',
    { diagramId: 'diag_pp1_q25_lime_flow' }
  ),
  ppQ(
    'w1_b_ce01', 1, ['1-BOSS'], 3, false,
    'Adapted from HKCEE 2011 Paper 2 Q40 (PP 1 Q32)',
    '改編自 HKCEE 2011 Paper 2 Q40（PP 1 Q32）',
    '1-BOSS • Thermal Decomposition of Anhydrous Hydrogencarbonate', '1-BOSS • 強熱無水碳酸氫鹽同時釋出水汽與二氧化碳陷阱',
    'An ANHYDROUS white solid Y gives a brick-red flame in a flame test. Upon strong heating, dry solid Y decomposes to release a gaseous mixture that turns dry blue cobalt(II) chloride paper pink AND turns clear limewater milky. Solid Y may be:',
    '某「無水（anhydrous）」白色固體 Y 在焰色試驗中呈磚紅色火焰。強熱乾燥的 Y 時，釋出的混合氣體既能令乾藍色氯化鈷(II) 試紙變粉紅，又能令清澈石灰水變乳濁。固體 Y 可能是：',
    'Calcium hydrogencarbonate, Ca(HCO₃)₂',
    '碳酸氫鈣，Ca(HCO₃)₂',
    [
      ['Anhydrous calcium carbonate, CaCO₃', '無水碳酸鈣，CaCO₃'],
      ['Sodium hydrogencarbonate, NaHCO₃', '碳酸氫鈉，NaHCO₃'],
      ['Anhydrous potassium carbonate, K₂CO₃', '無水碳酸鉀，K₂CO₃']
    ],
    'Brick-red flame = calcium. Because Y is ANHYDROUS yet releases H₂O vapour (turns CoCl₂ pink) alongside CO₂ (turns limewater milky) on heating, Y must contain hydrogen in its anion: Ca(HCO₃)₂ ➔ CaCO₃ + H₂O + CO₂!',
    '磚紅色焰色鎖定鈣鹽；Y 是「無水化合物」受熱卻能釋出水汽及 CO₂，證明其陰離子本身含氫原子——即碳酸氫鈣受熱分解出 CaCO₃、H₂O 及 CO₂！'
  ),
  ppQ(
    'w1_b_ce02', 1, ['1-BOSS'], 3, false,
    'Adapted from HKCEE 2006 Paper 1 Q1(b)(i)–(ii) (PP 1 SQ10 — liquids modified to pent-1-ene & pentane)',
    '改編自 HKCEE 2006 Paper 1 Q1(b)(i)–(ii)（PP 1 SQ10，液體改為戊-1-烯與戊烷）',
    '1-BOSS • Faulty Closed-System Distillation Hazard & Close Boiling Points', '1-BOSS • 密閉蒸餾裝置爆炸危險及沸點過近的分離評估',
    'A student suggested using the exact apparatus shown above (heated in a water bath) to separate pent-1-ene (b.p. 30 °C) from pentane (b.p. 36 °C). Why is this set-up DANGEROUS, and after modifying it safely with an open vent, can it separate the two liquids effectively?',
    '某學生建議使用上圖所示的裝置（以熱水浴加熱）從戊-1-烯（沸點 30 °C）與戊烷（沸點 36 °C）的混合物中分離出戊-1-烯。為何使用上圖裝置極具危險性？修正安全問題後該裝置又能否有效分離兩者？',
    'Dangerous because it is a completely CLOSED system (pressure builds up on heating ➔ explosion; must vent receiver to air); even when vented, simple distillation FAILS because their boiling points (30 °C & 36 °C) are too close.',
    '危險在於整個裝置「完全密閉無通氣口」（受熱氣壓急升會引致玻璃爆炸，接收器須開口通大氣）；且即使修正後，因兩者沸點太接近（僅差 6 °C），簡單蒸餾仍無法有效分離兩者（須加分餾柱）。',
    [
      ['Safe because sealing prevents vapour leakage, and simple distillation separates 30 °C from 36 °C cleanly.', '完全安全，密封可防止易燃蒸氣洩漏，且簡單蒸餾可完美分離兩者。'],
      ['Dangerous only because a water bath is used; heating the closed system directly with a Bunsen flame makes it safe.', '改用本生燈猛火直接加熱該密閉系統即可安全分離。'],
      ['Pent-1-ene and pentane are immiscible, so simple filtration should be used instead.', '戊-1-烯與戊烷互不相溶，應改用濾紙過濾分離。']
    ],
    'Look at the right-hand receiver adapter in the diagram—it is completely sealed with NO opening to the atmosphere! Heating a closed glass system builds up high pressure and causes an explosion; and separating miscible liquids boiling 6 °C apart requires a fractionating column!',
    '留意圖中右方接收器與圓底燒瓶完全密封，沒有任何排氣口通往大氣！加熱密閉玻璃系統會令內部氣壓急升引致爆炸；而且沸點僅差 6 °C 的互溶液體必須加裝分餾柱改用分餾法！',
    { diagramId: 'diag_pp1_sq10_closed_distil' }
  ),
  ppQ(
    'w1_b_ce03', 1, ['1-BOSS'], 3, false,
    'Adapted from HKCEE 2010 Paper 1 Q6(b)–(c) (PP 1 SQ12)',
    '改編自 HKCEE 2010 Paper 1 Q6(b)–(c)（PP 1 SQ12）',
    '1-BOSS • Replacing Limewater with NaOH(aq) or CO₂ with Air', '1-BOSS • 以氫氧化鈉代替石灰水／以空氣代替純 CO₂ 的對照實驗',
    'Bubbling pure CO₂(g) into clear limewater turns it milky first and then colourless in excess. What would be observed if (i) aqueous sodium hydroxide NaOH(aq) replaces limewater with pure CO₂(g), and (ii) normal air replaces pure CO₂(g) bubbled briefly into limewater?',
    '把純 CO₂(g) 通入石灰水會先變乳濁、過量後變回無色。若改為：(i) 把純 CO₂(g) 通入氫氧化鈉溶液 NaOH(aq)；及 (ii) 把普通空氣短時間通入石灰水，分別會有何觀察及原因？',
    '(i) Remains colourless throughout because sodium carbonate (& NaHCO₃) is soluble in water; (ii) Remains clear in the short term because % of CO₂ in air (~0.04%) is very low.',
    '(i) 全程保持無色無沉澱，因為生成的碳酸鈉（及碳酸氫鈉）易溶於水；(ii) 短時間內保持清澈，因為空氣中 CO₂ 含量極低（約 0.04%）。',
    [
      ['(i) Turns milky then colourless just like limewater; (ii) Turns milky immediately on the first bubble.', '(i) 同樣先變乳濁後變清；(ii) 通入第一口空氣即變乳濁。'],
      ['(i) Forms a golden-yellow precipitate; (ii) Relights a glowing splint.', '(i) 生成金黃色沉澱；(ii) 令溶液發出白光。'],
      ['(i) No reaction occurs between NaOH and CO₂; (ii) Air contains zero CO₂.', '(i) NaOH 與 CO₂ 完全不發生化學反應；(ii) 空氣完全不含 CO₂。']
    ],
    'Examiner marking rule: For NaOH(aq) + CO₂(g), reaction DOES occur (2NaOH + CO₂ ➔ Na₂CO₃ + H₂O), so writing "no reaction" scores 0! You must state that the SODIUM CARBONATE formed is SOLUBLE in water!',
    '考評局評卷陷阱：NaOH 與 CO₂「有發生反應」生成碳酸鈉，寫「沒有反應」得 0 分！必須指明生成的「碳酸鈉易溶於水」所以無白色沉澱！',
    { diagramId: 'diag_pp1_excess_co2_limewater' }
  ),
  ppQ(
    'w1_b_ce04', 1, ['1-BOSS'], 3, false,
    'Adapted from Edexcel IAL Oct 2020 Unit 3 Q2(b) (PP 1 SQ31)',
    '改編自 Edexcel IAL Oct 2020 Unit 3 Q2(b)（PP 1 SQ31）',
    '1-BOSS • Debugging Two Procedural Errors in a Student’s Flame Test', '1-BOSS • 糾正學生焰色試驗操作中的兩項致命錯誤',
    'A student mixed solid potassium carbonate with conc. HCl(aq) into a paste, dipped a COPPER wire into the paste, and held it in a Bunsen flame with the AIR HOLE CLOSED. Why did the test fail, and how must BOTH errors be corrected?',
    '某學生把碳酸鉀固體與濃鹽酸混成糊狀後，用「銅線」沾取樣本，並放入「氣孔關閉」的本生燈火焰中觀察。為何實驗失敗？應如何同時修正這兩項錯誤？',
    'Replace copper wire with platinum/nichrome wire (copper itself gives a bluish-green flame that interferes); open the air hole to get a hot, non-luminous flame (closed hole gives a bright yellow flame that masks lilac).',
    '改用鉑絲或鎳鉻絲代替銅線（銅本身會產生藍綠色火焰干擾結果）；打開本生燈氣孔改用無光焰（關氣孔產生的明亮黃色有光焰會掩蓋淡紫色焰色）。',
    [
      ['Replace conc. HCl with conc. H₂SO₄; keep copper wire and close the air hole tighter.', '改用濃硫酸代替濃鹽酸；保留銅線並緊閉氣孔。'],
      ['Use a wooden splint instead of wire; close the air hole for a cooler yellow flame.', '改用木條代替金屬線；關閉氣孔以獲較低溫黃火。'],
      ['Use iron wire in a yellow luminous flame because potassium gives no flame colour.', '改用鐵線放於黃色有光焰中，因為鉀離子本身沒有焰色。']
    ],
    'Two classic practical marks: (1) Copper wire produces an interfering bluish-green flame—must use inert platinum/nichrome wire; (2) Closed air hole produces a bright yellow luminous flame that masks lilac!',
    '兩大必考實驗改錯：(1) 銅線會產生藍綠色焰色干擾觀察，須改用鉑絲／鎳鉻絲；(2) 關閉氣孔會燒出耀眼黃色有光焰掩蓋淡紫色，必須打開氣孔用無光焰！',
    { diagramId: 'diag_pp1_flame_test' }
  ),
  ppQ(
    'w1_b_ce05', 1, ['1-BOSS'], 3, false,
    'Adapted from Edexcel IAL Oct 2023 Unit 1 Q17 (PP 1 Q56)',
    '改編自 Edexcel IAL Oct 2023 Unit 1 Q17（PP 1 Q56）',
    '1-BOSS • Safe Chemical Storage Based on Reagent Bottle Hazard Pictograms', '1-BOSS • 單憑試劑瓶 W、X、Y、Z 上的危險警告圖案判斷隔離存放',
    'A laboratory technician is asked to store the four reagent bottles W, X, Y, and Z safely. The ONLY information about each substance is the hazard warning label displayed on each bottle above. Based on the hazard labels alone, which TWO bottles must NEVER be stored together?',
    '實驗室技術員需要安全存放上圖所示的四個試劑瓶 W、X、Y 和 Z，每個試劑瓶上只有圖中所示的危險警告標籤。單憑標籤圖案判斷，哪兩瓶試劑「絕對不可」存放在一起？',
    'W and X', 'W 和 X',
    [
      ['W and Z', 'W 和 Z'],
      ['Y and Z', 'Y 和 Z'],
      ['Y and X', 'Y 和 X']
    ],
    'Identify each pictogram! Bottle W = Flammable (flame on flat line); Bottle X = Oxidising (flame over circle O); Bottle Y = Harmful/Irritant (!); Bottle Z = Toxic (skull & crossbones). Storing an OXIDISING agent (X) next to a FLAMMABLE substance (W) risks violent fire or explosion!',
    '先認清四個瓶上的圖案：瓶 W＝易燃（平線火焰）、瓶 X＝氧化性（圓圈上有火焰）、瓶 Y＝刺激性／有害（感嘆號 !）、瓶 Z＝有毒（骷髏骨頭）。氧化性物質（X）會劇烈助燃，絕不可與易燃物質（W）並排存放！',
    { diagramId: 'diag_pp1_q56_four_bottles' }
  ),
  ppQ(
    'w1_b_ce06', 1, ['1-BOSS'], 2, false,
    'Adapted from CIE AS Feb 2020 Paper 1(2) Q17 (PP 1 Q53)',
    '改編自 CIE AS Feb 2020 Paper 1(2) Q17（PP 1 Q53）',
    '1-BOSS • Heating CaCO₃(s) Through Neutral Litmus Water & Flame at Y', '1-BOSS • 強熱碳酸鈣氣體通入石蕊水溶液及管口 Y 火焰觀察',
    'A student investigates solid calcium carbonate by heating it strongly in the apparatus shown above. A colourless gas bubbles through water containing a few drops of neutral purple litmus, then leaves at outlet Y where a burning splint flame is held. What observations are made?',
    '學生按上圖所示裝置強熱固態碳酸鈣：釋出的無色氣體先通入滴有數滴紫色石蕊的水中，再由出口 Y 排出並以燃燒中的木條火焰靠近 Y。會觀察到甚麼現象？',
    'Litmus solution: changes to red | Flame at Y: goes out',
    '石蕊溶液：變為紅色 ｜ 管口 Y 的火焰：熄滅',
    [
      ['Litmus solution: changes to blue | Flame at Y: burns more brightly', '石蕊溶液：變為藍色 ｜ 管口 Y 的火焰：燒得更猛烈'],
      ['Litmus solution: changes to blue | Flame at Y: goes out', '石蕊溶液：變為藍色 ｜ 管口 Y 的火焰：熄滅'],
      ['Litmus solution: changes to red | Flame at Y: burns more brightly', '石蕊溶液：變為紅色 ｜ 管口 Y 的火焰：燒得更猛烈']
    ],
    'Heating CaCO₃ releases CO₂(g). CO₂ dissolves slightly in water to form weak carbonic acid H₂CO₃(aq) (turning purple litmus RED), and unabsorbed CO₂ leaving Y extinguishes the burning splint!',
    '碳酸鈣熱分解釋出二氧化碳；CO₂ 微溶於水生成碳酸令紫色石蕊變紅，且未吸收的 CO₂ 由 Y 排出時因不助燃而令燃燒木條熄滅！',
    { diagramId: 'diag_pp1_q53_caco3_litmus' }
  ),
  ppQ(
    'w1_b_ce07', 1, ['1-BOSS'], 2, false,
    'Adapted from HKASL 2001 Section A Q7 (PP 1 SQ15)',
    '改編自 HKASL 2001 Section A Q7（PP 1 SQ15）',
    '1-BOSS • Complete Cation & Anion Identification of Solid Potassium Chloride', '1-BOSS • 完整鑑定固態氯化鉀中陽離子與陰離子的標準步驟',
    'Which pair of tests and observations completely confirms BOTH the potassium cation and chloride anion in a sample of solid KCl(s)?',
    '下列哪組測試與觀察能同時確鑿證實固態 KCl(s) 樣本中含有「鉀離子」及「氯離子」？',
    'Flame test gives a lilac flame; dissolving in water and adding ACIDIFIED silver nitrate solution (dilute HNO₃ + AgNO₃) gives a white precipitate.',
    '焰色試驗呈淡紫色火焰；溶於水後加入「酸化」硝酸銀溶液（稀硝酸 ＋ 硝酸銀）生成白色沉澱。',
    [
      ['Flame test gives a lilac flame; adding silver nitrate acidified with dilute HCl gives a white precipitate.', '焰色試驗呈淡紫色火焰；加入用稀鹽酸酸化的硝酸銀溶液生成白色沉澱。'],
      ['Flame test gives a golden-yellow flame; adding acidified silver nitrate gives a white precipitate.', '焰色試驗呈金黃色火焰；加入酸化硝酸銀溶液生成白色沉澱。'],
      ['Adding dilute nitric acid gives a gas turning limewater milky; flame test gives a brick-red flame.', '加入稀硝酸釋出令石灰水變乳濁的氣體；焰色試驗呈磚紅色。']
    ],
    'HKEAA reminder: Over half of candidates lost marks by omitting "acidified / dilute nitric acid" when testing Cl⁻(aq) with AgNO₃(aq), and dilute HCl can NEVER be used as the acid!',
    '考評局考生表現提示：極多考生因漏寫「酸化（加稀硝酸）」而失分；且酸化時只准用稀硝酸，絕不可用稀鹽酸！'
  ),
  ppQ(
    'w1_b_ce08', 1, ['1-BOSS'], 3, false,
    'Adapted from HKCEE 1993 Paper 2 Q26 (PP 1 Q3)',
    '改編自 HKCEE 1993 Paper 2 Q26（PP 1 Q3）',
    '1-BOSS • Thermal Stability & Energetics of Copper(II) Sulphate', '1-BOSS • 硫酸銅晶體脫水的吸放熱與顏色陷阱',
    'Blue copper(II) sulphate crystals (CuSO₄·5H₂O) gradually change to a white powder upon heating in a test tube. Which statements are CORRECT?\n(1) Heat would be liberated if water is added back onto the cold white powder.\n(2) Under standard Bunsen burner heating, the white powder turns into reddish-brown copper metal.\n(3) A chemical change occurs during the heating of the blue crystals.',
    '藍色硫酸銅(II) 晶體在試管中加熱時逐漸變成白色粉末。下列哪些陳述正確？\n(1) 向冷卻後的白色粉末滴加水時會釋放熱能。\n(2) 在本生燈繼續加熱下，該白色粉末會變成紅棕色的金屬銅。\n(3) 加熱藍色晶體變成白色粉末屬於化學變化。',
    '(1) and (3) only', '只有 (1) 和 (3)',
    [
      ['(1) and (2) only', '只有 (1) 和 (2)'],
      ['(2) and (3) only', '只有 (2) 和 (3)'],
      ['(1), (2) and (3)', '(1)、(2) 和 (3)']
    ],
    '(1) Hydration of white CuSO₄(s) is exothermic; (3) Dehydration breaks hydration bonds to form a new substance CuSO₄(s) (chemical change); (2) is FALSE—heating CuSO₄ alone does NOT reduce it into reddish-brown Cu metal!',
    '(1) 無水硫酸銅加水變回藍色水合鹽屬放熱反應；(3) 失去結晶水生成新物質屬化學變化；(2) 錯誤，本生燈加熱無水硫酸銅不會還原出紅棕色的金屬銅！'
  ),
  ppQ(
    'w1_b_ce09', 1, ['1-BOSS'], 3, false,
    'Adapted from HKCEE 2005 Paper 2 Q19 & HKDSE 2023 Paper 1A Q1 (PP 1 Q19 & Q42)',
    '改編自 HKCEE 2005 Paper 2 Q19 及 HKDSE 2023 Paper 1A Q1（PP 1 Q19 及 Q42）',
    '1-BOSS • Separating a Mixture of Silver Chloride, Potassium Chloride & Water', '1-BOSS • 分離氯化銀、氯化鉀及水三組分混合物',
    'An aqueous mixture contains suspended silver chloride solid and dissolved potassium chloride in water. Which sequence isolates pure dry silver chloride, pure potassium chloride crystals, and a sample of pure water?',
    '某水混合物中同時含有不溶的氯化銀固體及已溶解的氯化鉀。哪個實驗序列可依次取得純淨乾氯化銀、純氯化鉀晶體及純水樣本？',
    '1. Filter, wash residue with distilled water & dry (gets AgCl); 2. Partially distil filtrate to collect pure water distillate; 3. Cool concentrated solution in flask to crystallise KCl.',
    '1. 過濾並用蒸餾水洗淨殘渣烘乾（得 AgCl）；2. 把濾液部分簡單蒸餾收集純水餾液；3. 把燒瓶內濃縮液緩慢冷卻結晶過濾（得 KCl 晶體）。',
    [
      ['1. Distil mixture first; 2. Add dilute HCl to dissolve AgCl; 3. Evaporate to dryness.', '1. 先直接蒸餾；2. 加稀鹽酸溶解氯化銀；3. 蒸發至乾。'],
      ['1. Use a separating funnel to drain lower AgCl layer; 2. Sublime KCl.', '1. 用分液漏斗放出下層氯化銀；2. 把氯化鉀昇華。'],
      ['1. Electrolyse the mixture; 2. Filter out potassium metal.', '1. 直接電解混合物；2. 過濾收集金屬鉀。']
    ],
    'AgCl is insoluble in water (removed cleanly as residue via filtration + washing); simple distillation collects pure H₂O distillate while concentrating KCl(aq) for subsequent crystallisation!',
    '氯化銀不溶於水，先過濾洗淨即可取得；濾液經簡單蒸餾既可收集純水餾液，又能同時濃縮瓶內氯化鉀溶液以便冷卻結晶！',
    { diagramId: 'diag_pp1_q42_filtration' }
  ),
  ppQ(
    'w1_b_ce10', 1, ['1-BOSS'], 3, false,
    'Adapted from HKDSE 2018 Paper 1A Q19 & HKCEE 2010 Paper 1 Q6 (PP 1 Q39 & SQ12)',
    '改編自 HKDSE 2018 Paper 1A Q19 及 HKCEE 2010 Paper 1 Q6（PP 1 Q39 及 SQ12）',
    '1-BOSS • Planet Earth Ultimate Misconception Gauntlet', '1-BOSS • 地球篇終極迷思大審判',
    'Which of the following experimental claims is COMPLETELY CORRECT?',
    '下列哪項實驗推論「完全正確」？',
    'Boiling the clear colourless solution obtained from passing excess CO₂(g) into limewater causes white CaCO₃(s) precipitate to reappear.',
    '把通入過量 CO₂(g) 於石灰水後所得的清澈無色溶液加熱煮沸，會再次出現白色 CaCO₃(s) 沉澱。',
    [
      ['Strong heating of white marble chips turns the solid residue brick-red after cooling.', '強熱白色大理石塊，冷卻後留下的固體殘渣呈磚紅色。'],
      ['Passing excess CO₂(g) into NaOH(aq) gives a milky white precipitate first, then turns clear.', '把過量 CO₂(g) 通入 NaOH(aq) 中會先變乳濁，後變回清澈。'],
      ['Any colourless liquid that turns dry blue CoCl₂ paper pink will freeze at 0 °C at 1 atm.', '任何能令乾藍色氯化鈷試紙變粉紅的無色液體，在 1 atm 下必於 0 °C 結冰。']
    ],
    'Heating aqueous Ca(HCO₃)₂(aq) reverses the reaction back to insoluble CaCO₃(s) + H₂O(l) + CO₂(g)! (Heated marble forms white CaO, not brick-red; Na₂CO₃ is soluble so NaOH never turns milky; salty water turns CoCl₂ pink yet freezes below 0 °C!)',
    '加熱可溶的碳酸氫鈣溶液會令其分解重新析出白色碳酸鈣沉澱！（強熱大理石留白色 CaO 非磚紅；NaOH 通 CO₂ 生成可溶碳酸鈉全程無沉澱；鹽水亦令 CoCl₂ 變粉紅但冰點低於 0 °C！）'
  )
];

// ============================================================================
// WORLD 1 MODIFIED PAST-PAPER NUMERICAL FAMILIES (WITH APPARATUS DIAGRAMS!)
// ============================================================================
export const buildWorld1Parametric = (stCode, isBoss) => {
  const gen = [];

  // ---- FAMILY A (1-1 & BOSS): CIE IGCSE Jun 2018 Paper 1 Q27 (PP 1 Q55 — With Syringe Diagram!) ----
  if (stCode === '1-1' || isBoss) {
    [
      [79, 100, 21],
      [158, 200, 42],
      [190, 241, 51],
      [237, 300, 63]
    ].forEach(([vEnd, vStart, vO2Trap]) => {
      gen.push(
        makeBiQ({
          id: `w1_pp_cu_${vEnd}`,
          worldId: 1,
          stages: ['1-1', '1-BOSS'],
          difficulty: 3,
          isDsePriority: false,
          isCalc: true,
          diagramId: 'diag_pp1_q55_cu_air_syringes',
          familyId: 'w1_fam_hot_copper_reverse',
          topic: { en: '1-1 • Reverse Air Volume Calculation Over Hot Copper', zh: '1-1 • 乾空氣通過熾熱銅片後反推起始體積' },
          prompt: {
            en: `Refer to the twin gas-syringe set-up above: clean, dry air is passed repeatedly over excess hot copper until ALL oxygen (~21% by volume) has reacted. After cooling back to room temperature, the volume of gas remaining is ${vEnd} cm³. What was the STARTING volume of dry air?`,
            zh: `參考上圖雙氣體針筒裝置：把潔淨乾空氣反覆通過過量熾熱銅片直至所有氧氣（約佔體積 21%）完全反應。冷卻回室溫後，剩餘氣體體積為 ${vEnd} cm³。求乾空氣的「起始體積」：`
          },
          correct: { en: `${vStart} cm³`, zh: `${vStart} cm³` },
          wrongs: [
            { en: `${Math.round(vEnd * 1.21)} cm³`, zh: `${Math.round(vEnd * 1.21)} cm³` },
            { en: `${Math.round(vEnd / 0.21)} cm³`, zh: `${Math.round(vEnd / 0.21)} cm³` },
            { en: `${vEnd + vO2Trap + 25} cm³`, zh: `${vEnd + vO2Trap + 25} cm³` }
          ],
          exp: {
            en: `Unreacted gas (N₂ + noble gases) makes up 100% − 21% = 79% of starting air! Let starting volume = V: 0.79 × V = ${vEnd} cm³ ➔ V = ${vEnd} ÷ 0.79 = ${vStart} cm³ (Trap: multiplying ${vEnd} × 1.21 is wrong!).\n📌 Source: Adapted from CIE IGCSE Jun 2018 Paper 1 Q27 (PP 1 Q55 — volume data modified)`,
            zh: `剩餘不反應氣體（氮氣＋貴氣體）佔原乾空氣體積的 100% − 21% = 79%！設起始體積為 V：0.79V = ${vEnd} cm³ ➔ V = ${vEnd} ÷ 0.79 = ${vStart} cm³（小心誤算成 ${vEnd} × 1.21）！\n📌 題源：改編自 CIE IGCSE Jun 2018 Paper 1 Q27（PP 1 Q55，體積數據已改動）`
          }
        })
      );
    });
  }

  // ---- FAMILY B (1-2 & BOSS): HKALE 2007 Paper 1 Q7(a) Solubility Data Treatment (PP 1 SQ19) ----
  if (stCode === '1-2' || isBoss) {
    [
      [35.0, 62.4, 42.4, '37.0'],
      [40.0, 73.5, 48.5, '34.0'],
      [30.0, 69.6, 39.6, '32.0']
    ].forEach(([w1, w2, w3, ansSol], idx) => {
      const mSalt = (w3 - w1).toFixed(1);
      const mWater = (w2 - w3).toFixed(1);
      const wrongDivSoln = (((w3 - w1) / (w2 - w1)) * 100).toFixed(1);
      gen.push(
        makeBiQ({
          id: `w1_pp_sol_${idx}`,
          worldId: 1,
          stages: ['1-2', '1-BOSS'],
          difficulty: 3,
          isDsePriority: false,
          isCalc: true,
          diagramId: 'diag_pp1_crystallisation',
          familyId: 'w1_fam_kcl_solubility',
          topic: { en: '1-2 • Experimental Determination of Solubility of KCl', zh: '1-2 • 實驗測定氯化鉀在 25 °C 下溶解度的數據處理' },
          prompt: {
            en: `To determine the solubility of KCl(s) at 25 °C, a portion of filtered saturated KCl solution at 25 °C is evaporated to constant mass:\n• Mass of empty dry evaporating dish (w₁) = ${w1.toFixed(1)} g\n• Mass of dish + saturated KCl solution (w₂) = ${w2.toFixed(1)} g\n• Constant mass of dish + dry KCl residue (w₃) = ${w3.toFixed(1)} g\nCalculate the solubility of KCl at 25 °C in g per 100 g of water.`,
            zh: `為測定 25 °C 下 KCl(s) 的溶解度，學生取已過濾的 25 °C 飽和 KCl 溶液蒸發至恆重，數據如下：\n• 空蒸發皿質量 (w₁) = ${w1.toFixed(1)} g\n• 蒸發皿 ＋ 飽和 KCl 溶液總質量 (w₂) = ${w2.toFixed(1)} g\n• 蒸發皿 ＋ 乾燥 KCl 固體殘渣恆重 (w₃) = ${w3.toFixed(1)} g\n計算 25 °C 下 KCl 的溶解度（以每 100 g 水溶解多少 g 表示）。`
          },
          correct: { en: `${ansSol} g per 100 g of water`, zh: `每 100 g 水溶解 ${ansSol} g` },
          wrongs: [
            { en: `${wrongDivSoln} g per 100 g of water`, zh: `每 100 g 水溶解 ${wrongDivSoln} g` },
            { en: `${mSalt} g per 100 g of water`, zh: `每 100 g 水溶解 ${mSalt} g` },
            { en: `${((Number(mWater) / Number(mSalt)) * 10).toFixed(1)} g per 100 g of water`, zh: `每 100 g 水溶解 ${((Number(mWater) / Number(mSalt)) * 10).toFixed(1)} g` }
          ],
          exp: {
            en: `Mass of dry KCl solute (w₃ − w₁) = ${mSalt} g. Mass of water evaporated (w₂ − w₃) = ${mWater} g. Solubility = (${mSalt} ÷ ${mWater}) × 100 = ${ansSol} g per 100 g of water! (Trap ${wrongDivSoln} divides by mass of solution w₂ − w₁ instead of mass of water!).\n📌 Source: Adapted from HKALE 2007 Paper 1 Q7(a) (PP 1 SQ19 — weighing data modified)`,
            zh: `乾燥 KCl 溶質質量 (w₃ − w₁) = ${mSalt} g；蒸發掉的水質量 (w₂ − w₃) = ${mWater} g；溶解度 = (${mSalt} ÷ ${mWater}) × 100 = 每 100 g 水溶解 ${ansSol} g！（陷阱 ${wrongDivSoln} 誤除以溶液總質量 w₂ − w₁ 而非水的質量！）\n📌 題源：改編自 HKALE 2007 Paper 1 Q7(a)（PP 1 SQ19，稱量數據已改動）`
          }
        })
      );
    });
  }

  // ---- FAMILY C (1-3 & BOSS): AQA 2011 Q7 / HKCEE 1997 Q12 Impure Limestone Heating Mass ----
  if (stCode === '1-3' || isBoss) {
    [
      [15.0, 5.28, 9.72],
      [20.0, 7.04, 12.96],
      [25.0, 7.70, 17.30]
    ].forEach(([mStart, mGas, mFinal], idx) => {
      gen.push(
        makeBiQ({
          id: `w1_pp_lim_${idx}`,
          worldId: 1,
          stages: ['1-3', '1-BOSS'],
          difficulty: 2,
          isDsePriority: false,
          isCalc: true,
          diagramId: 'diag_pp1_q50_impure_caco3',
          familyId: 'w1_fam_limestone_plateau',
          topic: { en: '1-3 • Final Mass Plateau on Heating Impure Limestone', zh: '1-3 • 強熱不純石灰石的最終恆重計算' },
          prompt: {
            en: `${mStart.toFixed(2)} g of limestone containing thermally stable impurities is heated strongly in a crucible until its mass reaches a constant horizontal plateau. If a total of ${mGas.toFixed(2)} g of carbon dioxide gas escaped, what is the final constant mass of solid remaining in the crucible?`,
            zh: `在坩堝內強熱 ${mStart.toFixed(2)} g 含受熱不分解雜質的石灰石直至達致恆重水平線。若過程中共有 ${mGas.toFixed(2)} g 二氧化碳氣體逸走，坩堝內最終剩餘固體的恆重是多少？`
          },
          correct: { en: `${mFinal.toFixed(2)} g`, zh: `${mFinal.toFixed(2)} g` },
          wrongs: [
            { en: `${mGas.toFixed(2)} g`, zh: `${mGas.toFixed(2)} g` },
            { en: '0.00 g', zh: '0.00 g' },
            { en: `${(mStart * 0.56).toFixed(2)} g`, zh: `${(mStart * 0.56).toFixed(2)} g` }
          ],
          exp: {
            en: `Only gaseous CO₂ (${mGas.toFixed(2)} g) leaves the open crucible; both solid calcium oxide CaO and thermally stable impurities remain inside: ${mStart.toFixed(2)} − ${mGas.toFixed(2)} = ${mFinal.toFixed(2)} g!\n📌 Source: Adapted from HKCEE 1997 Paper 2 Q12 & AQA 2011 Unit C1a Q7 (PP 1 Q4 & Q50 — mass data modified)`,
            zh: `只有氣態二氧化碳（${mGas.toFixed(2)} g）逸出坩堝，固態生石灰及不分解雜質均留在坩堝內：${mStart.toFixed(2)} − ${mGas.toFixed(2)} = ${mFinal.toFixed(2)} g（陷阱 ${(mStart * 0.56).toFixed(2)} g 誤當成 100% 純碳酸鈣計算）！\n📌 題源：改編自 HKCEE 1997 Paper 2 Q12 及 AQA 2011 Q7（PP 1 Q4 及 Q50，質量數據已改動）`
          }
        })
      );
    });
  }

  return gen;
};
// === END OF FILE: qbWorld1.js ===
