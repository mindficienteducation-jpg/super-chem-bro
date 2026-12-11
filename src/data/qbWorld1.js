// src/data/qbWorld1.js
// World 1: Planet Earth — Adapted from Drive Past-Paper Compilation (PP 1, 2025 Update)
// Prioritises modified HKDSE (2013–2025) MCQs first, supplemented by modified HKCEE/CIE/IAL items.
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
// WORLD 1 STATIC PAST-PAPER ADAPTATIONS (58 DISTINCT ITEMS + 3 CALC FAMILIES)
// ============================================================================
export const RAW_WORLD_1_STATIC = [
  // ==================== STAGE 1-1: THE ATMOSPHERE (16 STATIC) ====================
  ppQ(
    'w1_1_dse01', 1, ['1-1'], 1, true,
    'Adapted from HKDSE 2017 Paper 1A Q14 (options modified)',
    '改編自 HKDSE 2017 Paper 1A Q14（選項已改動）',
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
    'Oxygen is a neutral gas that supports combustion and relights a glowing splint (hydrogen gives a "pop" sound with a burning splint).',
    '氧氣屬中性助燃氣體，能令帶有餘燼的木條重燃（發出「噗」一聲的是氫氣）。'
  ),
  ppQ(
    'w1_1_dse02', 1, ['1-1'], 2, true,
    'Adapted from HKDSE 2022 Paper 1A Q17 (processes modified)',
    '改編自 HKDSE 2022 Paper 1A Q17（實驗過程已改動）',
    '1-1 • Scope of Simple Distillation vs Fractional Distillation', '1-1 • 簡單蒸餾與分餾裝置的適用範圍',
    'A laboratory simple distillation set-up (flask with anti-bumping granules, Liebig condenser, and receiver in iced water—WITHOUT a fractionating column) can be used to perform which process(es)?\n(1) Obtaining pure water from filtered sea water\n(2) Obtaining pure nitrogen gas from liquefied air\n(3) Obtaining pure ethanol from an aqueous ethanol mixture',
    '一套標準實驗室「簡單蒸餾」裝置（蒸餾瓶配防漰沸小粒及利氏冷凝器，但「沒有」分餾柱）可用於進行下列哪項過程？\n(1) 從已過濾的海水中提取純水\n(2) 從液態空氣中分離出純氮氣\n(3) 從乙醇水溶液中分離出純乙醇',
    '(1) only', '只有 (1)',
    [
      ['(3) only', '只有 (3)'],
      ['(1) and (2) only', '只有 (1) 和 (2)'],
      ['(1) and (3) only', '只有 (1) 和 (3)']
    ],
    'Simple distillation separates a volatile liquid (water) from non-volatile dissolved solids (salts). Separating miscible liquids with close boiling points (liquefied air at −196 °C / −183 °C, or ethanol/water) requires FRACTIONAL distillation!',
    '簡單蒸餾只適用於把易揮發溶劑（水）與不揮發溶質（鹽）分開；分離液態空氣或乙醇水溶液等沸點接近的互溶液體必須使用「分餾法」！'
  ),
  ppQ(
    'w1_1_dse03', 1, ['1-1'], 1, true,
    'Adapted from HKDSE 2016 Paper 2 Q1(b)(i) & 2023 Paper 1B Q2(a)',
    '改編自 HKDSE 2016 Paper 2 Q1(b)(i) 及 2023 Paper 1B Q2(a)',
    '1-1 • Industrial Isolation of Nitrogen & Oxygen', '1-1 • 工業上從空氣提取氮氣和氧氣的準確名稱',
    'Which phrasing accurately describes the industrial method for obtaining both nitrogen gas and oxygen gas from the atmosphere?',
    '下列哪項準確描述工業上從大氣提取氮氣及氧氣的方法名稱？',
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
    'Adapted from HKDSE 2018 Paper 2 Q3(c)(i) (compounds & boiling points modified)',
    '改編自 HKDSE 2018 Paper 2 Q3(c)(i)（物質與沸點數據已改動）',
    '1-1 • Limitation of Fractional Distillation for Close Boiling Points', '1-1 • 分餾法對沸點極接近液體的限制',
    'A liquid mixture consists of two miscible organic liquids P (boiling point: 68.4 °C) and Q (boiling point: 69.8 °C) at 1 atm. Why is laboratory fractional distillation NOT suitable for separating P from Q?',
    '某互溶液體混合物由有機液體 P（沸點 68.4 °C）與 Q（沸點 69.8 °C）組成。為何實驗室分餾法「不適合」用來從混合物中分離出純 P？',
    'The boiling points of P and Q are too close together (differing by only 1.4 °C).',
    '液體 P 與 Q 的沸點過於接近（相差僅 1.4 °C），蒸氣會同時蒸餾出來。',
    [
      ['Both P and Q solidify at room temperature (25 °C).', 'P 與 Q 在室溫（25 °C）下均會凝結成固體。'],
      ['Anti-bumping granules react chemically with P at 68.4 °C.', '防漰沸小粒會在 68.4 °C 下與 P 發生化學反應。'],
      ['Liebig condensers cannot condense vapours below 100 °C.', '利氏冷凝器無法冷凝 100 °C 以下的蒸氣。']
    ],
    'Fractional distillation relies on a sufficient difference in boiling points; when two liquids boil within ~1–2 °C of each other, their vapours co-distil.',
    '分餾法依賴各成分的沸點差異；當兩種液體的沸點極度接近時，普通分餾柱無法將兩者有效分開。'
  ),
  ppQ(
    'w1_1_dse05', 1, ['1-1'], 1, true,
    'Adapted from HKDSE 2018 Paper 1A Q20 (chemical modified to propan-2-ol)',
    '改編自 HKDSE 2018 Paper 1A Q20（試劑已改為異丙醇消毒火酒）',
    '1-1 • Laboratory Hazard Warning Labels on Volatile Liquids', '1-1 • 易揮發有機液體的危險警告標籤',
    'Which hazard warning label MUST be displayed on a reagent bottle containing rubbing alcohol (propan-2-ol)?',
    '在盛載消毒火酒（異丙醇）的試劑瓶上，必須貼上下列哪個危險警告標籤？',
    'Flammable (flame symbol)', '易燃（火焰標誌）',
    [
      ['Oxidising (flame over circle symbol)', '氧化性（圓圈上有火焰標誌）'],
      ['Corrosive (liquid dripping on hand and metal)', '腐蝕性（液體滴在手及金屬上標誌）'],
      ['Explosive (exploding bomb symbol)', '爆炸性（爆炸彈標誌）']
    ],
    'Alcohols (ethanol, propan-2-ol) are volatile organic liquids that catch fire easily—they carry the Flammable hazard warning label (NOT oxidising or corrosive!).',
    '醇類（如乙醇、異丙醇）屬於極易燃燒的揮發性液體，必須貼上「易燃（Flammable）」標籤（切勿與圓圈上有火焰的「氧化性」混淆！）。'
  ),
  ppQ(
    'w1_1_ce01', 1, ['1-1'], 2, false,
    'Adapted from HKCEE 2010 Paper 2 Q6 (gases modified)',
    '改編自 HKCEE 2010 Paper 2 Q6（選項組合已改動）',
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
    'Adapted from HKCEE 2005 Paper 2 Q3 & AQA 2011 Q5 (order reversed check)',
    '改編自 HKCEE 2005 Paper 2 Q3（沸點數據與提問次序已改動）',
    '1-1 • Vapourisation Order of Liquefied Air Components', '1-1 • 液態空氣升溫汽化次序',
    'Liquefied air at −200 °C contains nitrogen (b.p. −196 °C), argon (b.p. −186 °C), and oxygen (b.p. −183 °C). As the liquid mixture warms up gradually, what is the exact order (from FIRST to LAST) in which the gases boil off?',
    '處於 −200 °C 的液態空氣含氮（沸點 −196 °C）、氬（沸點 −186 °C）和氧（沸點 −183 °C）。當混合物逐漸升溫時，三種氣體由「最先」至「最後」沸騰逸出的次序是：',
    'Nitrogen ➔ Argon ➔ Oxygen', '氮氣 ➔ 氬氣 ➔ 氧氣',
    [
      ['Oxygen ➔ Argon ➔ Nitrogen', '氧氣 ➔ 氬氣 ➔ 氮氣'],
      ['Nitrogen ➔ Oxygen ➔ Argon', '氮氣 ➔ 氧氣 ➔ 氬氣'],
      ['Argon ➔ Nitrogen ➔ Oxygen', '氬氣 ➔ 氮氣 ➔ 氧氣']
    ],
    'As temperature rises from −200 °C, it hits −196 °C first (N₂ boils), then −186 °C (Ar boils), and finally −183 °C (O₂ boils last).',
    '由 −200 °C 慢慢升溫時，最先到達 −196 °C（氮氣先汽化），再到 −186 °C（氬氣），最後才到 −183 °C（氧氣最後汽化）。',
    { diagramId: 'diag_air_column' }
  ),
  ppQ(
    'w1_1_ce03', 1, ['1-1'], 2, false,
    'Adapted from HKCEE 1987 Paper 2 Q40 (noble gas modified to neon/helium)',
    '改編自 HKCEE 1987 Paper 2 Q40（貴氣體例子已改動）',
    '1-1 • Production Cost of Rare Gases vs Nitrogen', '1-1 • 稀有貴氣體提取成本遠高於氮氣的原因',
    'Why is the industrial cost of extracting helium (b.p. −269 °C) from air vastly higher than that of extracting nitrogen (b.p. −196 °C)?\n(1) Helium has an extremely low boiling point and is very difficult to liquefy.\n(2) Helium is chemically inert.\n(3) The percentage abundance of helium in air is extremely low.',
    '為何從空氣提取氦氣（沸點 −269 °C）的工業成本遠高於提取氮氣（沸點 −196 °C）？\n(1) 氦的沸點極低，極難冷卻液化。\n(2) 氦的化學性質極不活潑。\n(3) 空氣中氦氣的體積含量極微。',
    '(1) and (3) only', '只有 (1) 和 (3)',
    [
      ['(1) only', '只有 (1)'],
      ['(1) and (2) only', '只有 (1) 和 (2)'],
      ['(2) and (3) only', '只有 (2) 和 (3)']
    ],
    'Low abundance in air (~0.0005%) and difficulty liquefying (−269 °C) drive up extraction cost; chemical inertness does NOT make physical separation more expensive (nitrogen is also fairly unreactive!).',
    '空氣中氦含量極低且沸點達 −269 °C 極難液化，故成本高昂；化學惰性與物理分餾成本無關。'
  ),
  ppQ(
    'w1_1_ce04', 1, ['1-1'], 1, false,
    'Adapted from HKCEE 2008 Paper 2 Q8 (context modified to roasted coffee beans)',
    '改編自 HKCEE 2008 Paper 2 Q8（情境改為咖啡豆／堅果包裝）',
    '1-1 • Flushing Food Packaging with Nitrogen Gas', '1-1 • 以氮氣填充零食及咖啡豆包裝袋的原因',
    'Nitrogen gas, rather than normal air, is flushed into sealed packets of roasted nuts and potato crisps primarily because:',
    '密封包裝的烘焙堅果和薯片會充入氮氣而非普通空氣，主要原因是：',
    'Oxygen in air oxidises fats/oils and makes food go rancid, whereas unreactive nitrogen prevents oxidation.',
    '空氣中的氧氣會令油脂氧化變質（油膉味），而不活潑的氮氣可隔絕氧氣防止食物變壞。',
    [
      ['Air is flammable whereas nitrogen extinguishes fires.', '空氣屬易燃氣體，而氮氣則可滅火。'],
      ['Argon in air is toxic and contaminates food.', '空氣中的氬氣有毒並會污染食物。'],
      ['Nitrogen reacts with moisture to form crunchy crystals.', '氮氣會與水汽反應令食物更鬆脆。']
    ],
    'Oxygen causes oxidative spoilage of oils in snacks; nitrogen provides an unreactive, non-toxic cushion.',
    '氧氣會令食物油脂氧化變壞；氮氣在室溫下極不活潑且無毒，能延長保質期。'
  ),
  ppQ(
    'w1_1_ce05', 1, ['1-1'], 2, false,
    'Adapted from HKCEE 1998 Paper 2 Q44 (iron + sulphur compound vs mixture)',
    '改編自 HKCEE 1998 Paper 2 Q44（選項描述已改動）',
    '1-1 • Heating Iron and Sulphur into a Black Compound', '1-1 • 強熱鐵粉與硫粉生成黑色化合物的性質',
    'Strongly heating a mixture of iron powder and sulphur powder produces a black solid compound (iron(II) sulphide). Which statements about this black solid are CORRECT?\n(1) It is insoluble in water.\n(2) Iron can still be separated from it using a bar magnet.\n(3) Adding dilute hydrochloric acid to it produces a gas with a foul rotten-egg smell.',
    '強熱鐵粉與硫粉的混合物會化合生成黑色固體（硫化鐵(II)）。下列哪些有關該黑色固體的陳述正確？\n(1) 它不溶於水。\n(2) 仍可用磁鐵棒從中吸出鐵粉。\n(3) 加入稀鹽酸時會釋出帶刺鼻臭雞蛋氣味的氣體。',
    '(1) and (3) only', '只有 (1) 和 (3)',
    [
      ['(1) and (2) only', '只有 (1) 和 (2)'],
      ['(2) and (3) only', '只有 (2) 和 (3)'],
      ['(1), (2) and (3)', '(1)、(2) 和 (3)']
    ],
    'Once chemically combined into iron(II) sulphide, iron loses its elemental magnetic property ((2) is false) and reacts with dilute acid to release pungent H₂S(g) rather than odourless H₂(g)!',
    '鐵與硫化合成化合物硫化鐵(II) 後，已失去純鐵的磁性（(2) 錯），且不溶於水，與稀鹽酸反應會釋出臭雞蛋味的硫化氫氣體！'
  ),
  ppQ(
    'w1_1_ce06', 1, ['1-1'], 2, false,
    'Adapted from HKCEE 1999 Paper 2 Q1 & CIE 2020 Q8 (particulate description)',
    '改編自 HKCEE 1999 Paper 2 Q1 及 CIE 2020 Q8（微粒組合描述改動）',
    '1-1 • Particulate Representation of a Mixture of Compounds', '1-1 • 「兩種化合物的混合物」之微觀粒子判斷',
    'In a gas jar containing gaseous molecules made of nitrogen atoms (N) and oxygen atoms (O), which gaseous sample represents a MIXTURE OF TWO COMPOUNDS?',
    '在一個只含由氮原子（N）及氧原子（O）組成氣體分子的容器中，下列哪個樣本代表「兩種化合物的混合物」？',
    'A vessel containing discrete NO molecules and NO₂ molecules mixed together',
    '同時含有獨立 NO 分子與 NO₂ 分子的混合氣體',
    [
      ['A vessel containing discrete N₂ molecules and O₂ molecules mixed together', '同時含有獨立 N₂ 分子與 O₂ 分子的混合氣體'],
      ['A vessel containing only N₂O₄ molecules', '只含有純 N₂O₄ 分子的氣體'],
      ['A vessel containing N₂ molecules and H₂O molecules mixed together', '同時含有 N₂ 分子與 H₂O 分子的混合氣體']
    ],
    'N₂ and O₂ are elements (so N₂ + O₂ is a mixture of two elements; N₂ + H₂O is a mixture of an element and a compound; pure N₂O₄ is a single compound). Both NO and NO₂ contain two different elements chemically bonded, forming a mixture of two compounds!',
    'N₂ 和 O₂ 屬於元素；N₂O₄ 屬於單一純化合物；只有「NO ＋ NO₂」同時由兩種不同的化合物分子混合而成！'
  ),
  ppQ(
    'w1_1_ce07', 1, ['1-1'], 2, false,
    'Adapted from HKCEE 2006 Paper 2 Q6 (melting & boiling points modified)',
    '改編自 HKCEE 2006 Paper 2 Q6（熔點及沸點數據已全面改動）',
    '1-1 • Predicting Physical State at r.t.p. from m.p. & b.p.', '1-1 • 由熔點及沸點推斷常溫常壓下的物態',
    'Examine the melting points and boiling points of four pure substances at 1 atm:\n• W: m.p. −114 °C, b.p. 12 °C\n• X: m.p. −9 °C, b.p. 78 °C\n• Y: m.p. 48 °C, b.p. 210 °C\n• Z: m.p. −63 °C, b.p. 61 °C\nWhich substances exist as LIQUIDS at room temperature and pressure (25 °C, 1 atm)?',
    '以下為四種純物質在 1 atm 下的熔點與沸點數據：\n• W：熔點 −114 °C，沸點 12 °C\n• X：熔點 −9 °C，沸點 78 °C\n• Y：熔點 48 °C，沸點 210 °C\n• Z：熔點 −63 °C，沸點 61 °C\n在常溫常壓（25 °C，1 atm）下，哪些物質以「液態」存在？',
    'X and Z only', '只有 X 和 Z',
    [
      ['W only', '只有 W'],
      ['X only', '只有 X'],
      ['Y and Z only', '只有 Y 和 Z']
    ],
    'A substance is liquid at 25 °C if its melting point < 25 °C AND its boiling point > 25 °C! W is already a gas (12 °C < 25 °C), Y is still a solid (48 °C > 25 °C), while both X (−9 < 25 < 78) and Z (−63 < 25 < 61) are liquids!',
    '在 25 °C 呈液態的條件是「熔點 < 25 °C 且 沸點 > 25 °C」：W 已沸騰成氣體，Y 仍為固體，只有 X 和 Z 在 25 °C 下處於液態！'
  ),
  ppQ(
    'w1_1_ce08', 1, ['1-1'], 1, false,
    'Adapted from HKCEE 2006 Paper 2 Q4 (phase transition terms)',
    '改編自 HKCEE 2006 Paper 2 Q4（物態變化名稱配對）',
    '1-1 • Terminology of Physical State Changes', '1-1 • 物態變化的正確科學術語',
    'Which of the following combinations matching a change of physical state to its process name is INCORRECT?',
    '下列哪項「物態變化」與「過程名稱」的配對「不正確」？',
    'Liquid to solid ➔ Precipitation', '由液態變為固態 ➔ 沉澱（Precipitation）',
    [
      ['Liquid to gas ➔ Evaporation / Boiling', '由液態變為氣態 ➔ 蒸發／沸騰'],
      ['Solid directly to gas ➔ Sublimation', '由固態直接變為氣態 ➔ 昇華（Sublimation）'],
      ['Gas to liquid ➔ Condensation', '由氣態變為液態 ➔ 凝結（Condensation）']
    ],
    'A pure liquid cooling into a solid is FREEZING (solidification)! Precipitation refers to forming an insoluble solid from mixing solutions (or rain).',
    '純液體冷卻變成固體稱為「凝固／結冰（freezing）」；「沉澱（precipitation）」是指溶液中生成不溶性固體的過程！'
  ),
  ppQ(
    'w1_1_ce09', 1, ['1-1'], 2, false,
    'Adapted from HKCEE 2011 Paper 2 Q25 (distinguishing O₂ and CO₂)',
    '改編自 HKCEE 2011 Paper 2 Q25（鑑別氧氣與二氧化碳的方法）',
    '1-1 • Distinguishing Pure Oxygen from Carbon Dioxide', '1-1 • 分辨純氧氣與二氧化碳的三種測試',
    'Which of the following can be used to distinguish between a gas jar of pure oxygen and a gas jar of carbon dioxide?\n(1) Clear limewater\n(2) A burning wooden splint\n(3) A glowing wooden splint',
    '下列哪些物品可用來分辨一瓶純氧氣和一瓶二氧化碳？\n(1) 清澈石灰水\n(2) 燃燒中的木條\n(3) 帶有餘燼的木條',
    '(1), (2) and (3)', '(1)、(2) 和 (3) 皆可',
    [
      ['(1) and (3) only', '只有 (1) 和 (3)'],
      ['(1) and (2) only', '只有 (1) 和 (2)'],
      ['(2) and (3) only', '只有 (2) 和 (3)']
    ],
    '(1) Limewater turns milky with CO₂ only; (3) Glowing splint relights in O₂ only; AND (2) A BURNING splint burns much more brightly in pure O₂ while going out immediately in CO₂! All three distinguish the pair!',
    '小心漏選 (2)！除石灰水及餘燼木條外，「燃燒中的木條」放入純氧會燒得更猛烈耀眼，放入二氧化碳則立即熄滅，因此三種方法都能分辨兩者！'
  ),
  ppQ(
    'w1_1_ce10', 1, ['1-1'], 2, false,
    'Adapted from HKCEE 2001 Paper 2 Q2 & 2005 Paper 2 Q18 (hazard labels)',
    '改編自 HKCEE 2001 Paper 2 Q2 及 2005 Paper 2 Q18（危險警告標籤）',
    '1-1 • Hazard Labels on Compressed Gases & Concentrated Acids', '1-1 • 壓縮氣體瓶與試劑瓶的危險警告標籤解讀',
    'Cylinder P carries a "Flammable" hazard label, while Acid Bottle Q carries BOTH "Corrosive" and "Oxidising" hazard labels. Which pair could P and Q be?',
    '壓縮氣體瓶 P 貼有「易燃」危險警告標籤，而酸試劑瓶 Q 則同時貼有「腐蝕性」及「氧化性」兩個標籤。P 和 Q 分別可能是甚麼？',
    'P: Hydrogen gas | Q: Concentrated nitric acid',
    'P：氫氣 ｜ Q：濃硝酸',
    [
      ['P: Oxygen gas | Q: Concentrated hydrochloric acid', 'P：氧氣 ｜ Q：濃鹽酸'],
      ['P: Argon gas | Q: Dilute ethanoic acid', 'P：氬氣 ｜ Q：稀乙酸'],
      ['P: Chlorine gas | Q: Pure distilled water', 'P：氯氣 ｜ Q：純蒸餾水']
    ],
    'Hydrogen is flammable (oxygen is oxidising, NOT flammable; argon is inert; chlorine is toxic/oxidising). Concentrated nitric acid is both corrosive AND a strong oxidising agent (concentrated HCl is corrosive only, NOT oxidising!).',
    '氫氣屬易燃氣體（氧氣屬氧化性而非易燃）；濃硝酸同時具腐蝕性及強氧化性（濃鹽酸只有腐蝕性標籤，並無氧化性！）。'
  ),
  ppQ(
    'w1_1_ce11', 1, ['1-1'], 2, false,
    'Adapted from HKCEE 2002 Paper 1 Q8(b)(ii) & HKASL 1995 Q12(b)(i)',
    '改編自 HKCEE 2002 Paper 1 Q8(b)(ii) 及 HKASL 1995 Q12(b)(i)',
    '1-1 • Fire-Fighting Properties of CO₂ vs Toxic CO', '1-1 • 二氧化碳滅火原理及與一氧化碳的分辨',
    'Why is carbon dioxide effective in extinguishing electrical fires, and how can it be chemically distinguished from carbon monoxide?',
    '為何二氧化碳適合用於撲滅電器火警？在實驗室又應如何用化學測試分辨二氧化碳與一氧化碳？',
    'CO₂ does not support combustion and is denser than air (blanketing the fire from oxygen); CO₂ turns clear limewater milky whereas CO shows no observable change.',
    'CO₂ 不助燃且密度高於空氣（能覆蓋火源隔絕氧氣）；把氣體通入清澈石灰水時，CO₂ 令其變乳濁，CO 則無明顯變化。',
    [
      ['CO₂ is lighter than air and floats upward; both CO₂ and CO turn limewater milky.', 'CO₂ 密度低於空氣向上飄；CO₂ 與 CO 均會令石灰水變乳濁。'],
      ['CO₂ reacts with electricity; CO relights a glowing splint.', 'CO₂ 能吸收電流；CO 能令餘燼木條重燃。'],
      ['CO₂ is flammable; CO turns dry cobalt(II) chloride paper pink.', 'CO₂ 具易燃性；CO 令乾氯化鈷試紙變粉紅色。']
    ],
    'CO₂ is denser than air so it sinks and blankets burning fuel to exclude O₂; CO is a neutral oxide that does NOT react with limewater!',
    '二氧化碳密度比空氣高，能下沉覆蓋火源隔絕氧氣；一氧化碳不與石灰水反應，故可用石灰水清楚分辨兩者。'
  ),

  // ==================== STAGE 1-2: THE OCEAN (18 STATIC) ====================
  ppQ(
    'w1_2_dse01', 1, ['1-2'], 1, true,
    'Adapted from HKDSE 2018 Paper 1A Q1 & 2024 Paper 1A Q2 (context modified)',
    '改編自 HKDSE 2018 Paper 1A Q1 及 2024 Paper 1A Q2',
    '1-2 • Isolating Common Salt Crystals from Sea Water', '1-2 • 直接從海水提取食鹽晶體的方法',
    'Which of the following methods is most suitable for directly obtaining pure sodium chloride crystals from filtered sea water?',
    '下列哪種方法最適合直接從已過濾的海水中提取純淨的氯化鈉（食鹽）晶體？',
    'Crystallisation', '結晶法（Crystallisation）',
    [
      ['Electrolysis', '電解（Electrolysis）'],
      ['Simple distillation', '簡單蒸餾法（Simple distillation）'],
      ['Filtration', '過濾法（Filtration）']
    ],
    'Crystallisation isolates dissolved solid salt crystals (higher purity than evaporation to dryness). Simple distillation isolates pure water, electrolysis decomposes brine into H₂/Cl₂/NaOH, and filtration only removes insoluble mud.',
    '結晶法可直接析出較純淨的氯化鈉晶體；簡單蒸餾用於收集純水，電解會把鹽水分解成氫、氯及氫氧化鈉，過濾則無法隔走已溶解的鹽。'
  ),
  ppQ(
    'w1_2_dse02', 1, ['1-2'], 2, true,
    'Adapted from HKDSE 2017 Paper 1A Q19 & HKCEE 1993 Paper 2 Q26 (combined trap)',
    '改編自 HKDSE 2017 Paper 1A Q19 及 HKCEE 1993 Paper 2 Q26',
    '1-2 • Properties & Hydration of Anhydrous Copper(II) Sulphate', '1-2 • 無水硫酸銅(II) 粉末的性質與水合放熱',
    'Which of the following statements concerning anhydrous copper(II) sulphate powder are CORRECT?\n(1) It is a white solid obtained by heating blue hydrated copper(II) sulphate crystals.\n(2) Adding a few drops of water to it turns it blue and releases heat.\n(3) Any liquid that turns it from white to blue is guaranteed to be pure water.',
    '下列哪些有關無水硫酸銅(II) 粉末的陳述正確？\n(1) 它是白色固體，可由加熱藍色水合硫酸銅(II) 晶體製得。\n(2) 向它滴加數滴水時會變成藍色並釋放熱能。\n(3) 任何能令它由白色變成藍色的液體必定是 100% 純水。',
    '(1) and (2) only', '只有 (1) 和 (2)',
    [
      ['(1) and (3) only', '只有 (1) 和 (3)'],
      ['(2) and (3) only', '只有 (2) 和 (3)'],
      ['(1), (2) and (3)', '(1)、(2) 和 (3)']
    ],
    'Dehydration of CuSO₄·5H₂O is endothermic, so the reverse hydration (white CuSO₄ + water ➔ blue) is EXOTHERMIC! Statement (3) is false because sea water or vinegar also turns it blue (presence of water only).',
    '脫水吸熱、水合放熱，故白色無水硫酸銅遇水變藍時會放熱；(3) 錯誤，因為它只測試「是否含水」，鹹水同樣會令它變藍！'
  ),
  ppQ(
    'w1_2_dse03', 1, ['1-2'], 1, true,
    'Adapted from HKDSE 2023 Paper 1A Q1 & AQA 2017 Q10 (mixtures modified)',
    '改編自 HKDSE 2023 Paper 1A Q1 及 AQA 2017 Q10（混合物例子已改動）',
    '1-2 • Mixtures Separable by Filtration', '1-2 • 可用過濾法分離的混合物',
    'Which of the following mixtures can be separated effectively by simple filtration using filter paper?',
    '下列哪種混合物可利用濾紙進行簡單過濾把成分分開？',
    'The reaction mixture formed after mixing silver nitrate solution with sodium chloride solution',
    '混合硝酸銀溶液與氯化鈉溶液後所得的反應混合物（含氯化銀懸浮固體）',
    [
      ['A mixture of hexane and water', '己烷與水的液態混合物'],
      ['A mixture of ethanol and water', '乙醇與水的互溶液體混合物'],
      ['A clear aqueous solution of potassium chloride in water', '氯化鉀水溶液']
    ],
    'AgNO₃(aq) + NaCl(aq) forms an INSOLUBLE white precipitate of silver chloride AgCl(s) suspended in solution, which is trapped as residue by filtration! Oil/hexane + water needs a separating funnel; ethanol + water needs fractional distillation.',
    '硝酸銀與氯化鈉反應生成「不溶於水」的白色氯化銀固體沉澱，可用過濾法分離；互不相溶的己烷和水需用分液漏斗，完全溶解的氯化鉀則會穿過濾紙。'
  ),
  ppQ(
    'w1_2_dse04', 1, ['1-2'], 2, true,
    'Adapted from HKDSE 2013 Paper 1B Q1(b)',
    '改編自 HKDSE 2013 Paper 1B Q1(b)',
    '1-2 • Principle of Distilling Sea Water & Anti-Bumping Granules', '1-2 • 簡單蒸餾海水的原理與防漰沸小粒',
    'In simple distillation of sea water, insoluble granules S are placed in the flask before heating. Which combination correctly states the underlying separation principle and the role of S?',
    '進行海水簡單蒸餾時，加熱前須在燒瓶內放入不溶性小粒 S。下列哪項正確指出蒸餾分離的原理及小粒 S 的作用？',
    'Water boils at ~100 °C into steam and condenses in the cold condenser while dissolved salts are non-volatile; S ensures smooth boiling and prevents bumping/splashing.',
    '水在約 100 °C 沸騰成水蒸汽並在冷凝器冷卻成液態水，溶解鹽則不揮發留在瓶內；S 確保平穩沸騰，防止漰沸令海水濺入冷凝器。',
    [
      ['Both water and salt vaporise at 100 °C, and S absorbs the salt vapour.', '水與食鹽在 100 °C 一同汽化，而 S 負責吸附食鹽蒸氣。'],
      ['Dissolved salts decompose at 100 °C, and S acts as a catalyst to speed up boiling.', '溶解鹽在 100 °C 分解，而 S 作為催化劑加快沸騰。'],
      ['Water sublimes at room temperature, and S lowers the boiling point of water to 60 °C.', '水在室溫下昇華，而 S 把水的沸點降低至 60 °C。']
    ],
    'Examiner note: Must highlight TWO stages for distillation—(1) water has a much lower b.p. than non-volatile salts and vaporises, (2) steam condenses back to liquid water on the cold condenser surface; S is anti-bumping granules.',
    '考評局評卷重點：蒸餾原理必須答齊 (1) 水沸點遠低於「不揮發性（non-volatile）」鹽分而先汽化，及 (2) 水蒸汽在冷凝器冷表面凝結成餾液；S 為防漰沸小粒。'
  ),
  ppQ(
    'w1_2_dse05', 1, ['1-2'], 2, true,
    'Adapted from HKDSE 2025 Paper 1B Q2 & HKCEE 2006 Paper 1 Q1(a)',
    '改編自 HKDSE 2025 Paper 1B Q2 及 HKCEE 2006 Paper 1 Q1(a)',
    '1-2 • Heating Hydrated Copper(II) Sulphate in a Slanted Tube', '1-2 • 向下傾斜加熱水合硫酸銅(II) 晶體的原因',
    'When heating blue hydrated copper(II) sulphate crystals in a clamped boiling tube to collect the condensed colourless liquid in an ice-cooled test tube, why MUST the heated boiling tube be clamped in a downward-slanting position?',
    '在鐵架夾住的大試管內加熱藍色水合硫酸銅(II) 晶體並收集凝結的無色液體時，為何受熱的大試管管口必須「略為向下傾斜」？',
    'To prevent condensed water near the cooler mouth from flowing back onto the hot glass end and cracking the boiling tube.',
    '防止在較冷管口凝結的水倒流回試管熾熱的底部，導致熱玻璃管爆裂。',
    [
      ['To prevent condensed water from reacting explosively with anhydrous copper(II) sulphate.', '防止凝結水與無水硫酸銅發生爆炸性反應。'],
      ['Because water vapour is heavier than copper(II) sulphate crystals.', '因為水蒸汽的密度高於固態硫酸銅晶體。'],
      ['To allow blue copper(II) ions to distil over into the receiver tube.', '讓藍色的銅(II) 離子順利流入接收試管內。']
    ],
    'HKEAA Candidates’ Performance warning: Do NOT answer "to stop water reacting back with white CuSO₄"—the critical safety reason is preventing cool condensed water from flowing back to the red-hot glass bottom and cracking the tube!',
    '考評局考生表現警示：切勿答「防止水與白色無水硫酸銅再反應」——真正取分原因是防止管口冷凝水倒流回熾熱管底令玻璃驟冷爆裂！'
  ),
  ppQ(
    'w1_2_dse06', 1, ['1-2'], 1, true,
    'Adapted from HKDSE 2013 CS Paper 1B Q1(c) & 2017 Paper 2 Q3(a)(i)',
    '改編自 HKDSE 2013 CS Paper 1B Q1(c) 及 2017 Paper 2 Q3(a)(i)',
    '1-2 • Purifying Crude Sea Salt & Distinguishing Na⁺ vs K⁺', '1-2 • 提純粗海鹽及分辨鈉鹽與鉀鹽',
    'Crude sodium chloride obtained by evaporating sea water to dryness contains minor soluble impurities. How can its purity be improved, and how can a sodium salt be distinguished from a potassium salt?',
    '把海水直接蒸發至乾所得的粗食鹽混有少量可溶雜質。應採用哪種方法提高其純度？又應如何分辨鈉鹽與鉀鹽？',
    'Improve purity by recrystallisation (crystallisation); in a flame test, sodium gives an intense golden-yellow flame while potassium gives a lilac flame.',
    '以再結晶法（結晶法）提高純度；進行焰色試驗時，鈉鹽呈金黃色火焰，鉀鹽則呈淡紫色火焰。',
    [
      ['Improve purity by simple filtration; sodium gives a brick-red flame while potassium gives a bluish-green flame.', '用簡單過濾法提純；鈉鹽呈磚紅色焰色，鉀鹽呈藍綠色焰色。'],
      ['Improve purity by electrolysis; add acidified silver nitrate solution to distinguish NaCl from KCl.', '用電解法提純；加入酸化硝酸銀溶液分辨氯化鈉與氯化鉀。'],
      ['Improve purity by sublimation; test both solids with dry cobalt(II) chloride paper.', '用昇華法提純；用乾氯化鈷試紙分辨兩者。']
    ],
    'Recrystallisation leaves minor soluble impurities in the mother liquor; NaCl and KCl have the same Cl⁻ anion (both give white AgCl with AgNO₃!), so a flame test (golden-yellow vs lilac) is required.',
    '再結晶法可把少量可溶雜質留在母液中；NaCl 與 KCl 陰離子相同，必須靠焰色試驗（金黃色 vs 淡紫色）分辨陽離子！'
  ),
  ppQ(
    'w1_2_ce01', 1, ['1-2'], 2, false,
    'Adapted from HKCEE 1988 Paper 2 Q8 & 2010 Paper 2 Q16',
    '改編自 HKCEE 1988 Paper 2 Q8 及 2010 Paper 2 Q16',
    '1-2 • Growing Large Well-Formed Salt Crystals', '1-2 • 培養大顆粒完整晶體的冷卻條件',
    'A boiling tube contains a hot saturated copper(II) sulphate solution. Which procedure produces the LARGEST, best-formed crystals?',
    '大試管內盛有熱飽和硫酸銅(II) 溶液。下列哪項操作能培養出「體積最大、形狀最完整」的晶體？',
    'Cover loosely with filter paper and allow the tube to cool SLOWLY undisturbed on a test-tube rack overnight at room temperature.',
    '用濾紙輕蓋管口防塵，靜置於試管架上在室溫下隔夜「緩慢冷卻」。',
    [
      ['Plunge the hot boiling tube directly into an ice-water bath.', '把熱大試管直接浸入冰水浴中急速冷卻。'],
      ['Dump crushed ice cubes directly into the hot saturated solution.', '把碎冰塊直接倒入熱飽和溶液內。'],
      ['Boil the saturated solution rapidly to complete dryness.', '把飽和溶液猛烈加熱蒸發至完全乾涸。']
    ],
    'Slow, undisturbed cooling gives solute particles time to pack regularly onto crystal lattices to form LARGE crystals; rapid cooling in ice water produces tiny powdery crystals, and heating to dryness gives anhydrous powder!',
    '冷卻速率越慢，溶質微粒越有充足時間整齊排列成長為大晶體；冰浴急冷只會得出細小碎晶，蒸發至乾更會失去結晶水變成白色粉末！'
  ),
  ppQ(
    'w1_2_ce02', 1, ['1-2'], 2, false,
    'Adapted from HKCEE 1998 Paper 2 Q26 (physical constants modified)',
    '改編自 HKCEE 1998 Paper 2 Q26（熔點及沸點數據已改動）',
    '1-2 • Selecting Separation Method from Physical Properties Table', '1-2 • 根據物理性質數據表選擇最佳分離方法',
    'Compound Z has the following properties at 1 atm:\n• Melting point: 94 °C\n• Boiling point: 245 °C\n• Solubility in water: readily soluble\nWhich method is most appropriate to isolate solid Z from an aqueous solution of Z?',
    '化合物 Z 在 1 atm 下具有以下物理性質：\n• 熔點：94 °C\n• 沸點：245 °C\n• 水溶性：易溶於水\n從 Z 的水溶液中提取固態 Z，最恰當的方法是：',
    'Crystallisation', '結晶法',
    [
      ['Decantation', '傾析法'],
      ['Simple distillation (collecting distillate)', '簡單蒸餾法（收集餾液）'],
      ['Filtration at room temperature', '在室溫下直接過濾']
    ],
    'At 25 °C, Z is a water-soluble solid (m.p. 94 °C > 25 °C) with a much higher b.p. than water (245 °C vs 100 °C). Concentrating and cooling via crystallisation isolates pure solid Z cleanly without melting or decomposing it.',
    'Z 在室溫下為易溶於水的固體（熔點 94 °C），不能用過濾或傾析分離；簡單蒸餾收集到的餾液是水而非 Z，故應採用結晶法提取固體 Z。'
  ),
  ppQ(
    'w1_2_ce03', 1, ['1-2'], 1, false,
    'Adapted from HKCEE 2002 Paper 2 Q22 & 2003 Paper 2 Q2',
    '改編自 HKCEE 2002 Paper 2 Q22 及 2003 Paper 2 Q2',
    '1-2 • Isolating Hydrated Salts & Chemical Change on Heating', '1-2 • 提取水合鹽晶體及加熱時的化學變化',
    'Which method should be used to obtain blue hydrated copper(II) sulphate crystals (CuSO₄·5H₂O) from CuSO₄(aq), and why must heating to dryness be avoided?',
    '從硫酸銅(II) 溶液提取藍色水合硫酸銅(II) 晶體（CuSO₄·5H₂O）應採用哪種方法？為何不能直接強熱蒸發至乾？',
    'Use crystallisation; heating to dryness causes a chemical change that drives off water of crystallisation, leaving white anhydrous CuSO₄ powder.',
    '採用結晶法；強熱蒸發至乾會引致化學分解，令晶體失去結晶水變成白色無水硫酸銅粉末。',
    [
      ['Use fractional distillation; heating to dryness melts copper metal.', '採用分餾法；蒸發至乾會令金屬銅熔化。'],
      ['Use heating under reflux; CuSO₄(aq) evaporates before water.', '採用回流加熱；硫酸銅會比水更先揮發。'],
      ['Use filtration; CuSO₄·5H₂O is insoluble in cold water.', '直接過濾；水合硫酸銅不溶於冷水。']
    ],
    'Hydrated salts lose their chemically bound water of crystallisation upon strong heating (a chemical change: CuSO₄·5H₂O ➔ CuSO₄ + 5H₂O), so crystallisation is essential.',
    '水合晶體內的結晶水以化學方式結合，強熱脫水屬於化學變化（藍變白），故提取水合鹽必須用結晶法而非蒸發至乾！'
  ),
  ppQ(
    'w1_2_ce04', 1, ['1-2'], 1, false,
    'Adapted from HKCEE 2005 Paper 2 Q5 (salt modified to copper(II) nitrate)',
    '改編自 HKCEE 2005 Paper 2 Q5（化合物改為硝酸銅(II)）',
    '1-2 • Flame Test Colour of Copper(II) Compounds', '1-2 • 銅(II) 化合物的焰色試驗',
    'When a flame test is conducted properly on solid copper(II) sulphate or copper(II) chloride, what flame colour is observed?',
    '對固態硫酸銅(II) 或氯化銅(II) 進行焰色試驗時，會觀察到甚麼顏色的火焰？',
    'Bluish-green', '藍綠色（bluish-green）',
    [
      ['Golden-yellow', '金黃色'],
      ['Lilac', '淡紫色'],
      ['Brick-red', '磚紅色']
    ],
    'Copper(II) ions (Cu²⁺) produce a characteristic bluish-green flame.',
    '銅(II) 離子（Cu²⁺）在焰色試驗中呈現特徵的藍綠色火焰。'
  ),
  ppQ(
    'w1_2_ce05', 1, ['1-2'], 2, false,
    'Adapted from HKCEE 2005 Paper 2 Q19',
    '改編自 HKCEE 2005 Paper 2 Q19',
    '1-2 • Recovering ALL Three Components: Sand, Salt and Water', '1-2 • 同時回收沙、食鹽及純水三種成分的程序',
    'A student wants to recover separate samples of ALL THREE components—dry sand, solid salt, AND pure water—from a mixture of sand and salt solution. Which two-step sequence achieves this?',
    '學生希望從「細沙與食鹽水」的混合物中，同時分別回收「乾沙、固體食鹽 及 純水」全部三種成分。應採用哪個程序次序？',
    'Step 1: Filtration (recovers sand as residue); Step 2: Simple distillation of filtrate (recovers pure water as distillate and salt in the flask).',
    '第 1 步：過濾（殘渣回收沙）；第 2 步：把濾液進行簡單蒸餾（餾液回收純水，蒸餾瓶內留下食鹽）。',
    [
      ['Step 1: Filtration; Step 2: Evaporation in an open evaporating dish.', '第 1 步：過濾；第 2 步：在敞開蒸發皿中蒸發至乾。'],
      ['Step 1: Crystallisation; Step 2: Filtration.', '第 1 步：結晶法；第 2 步：過濾。'],
      ['Step 1: Simple distillation; Step 2: Evaporation.', '第 1 步：簡單蒸餾；第 2 步：蒸發。']
    ],
    'Watch the goal carefully! Evaporating in an open dish loses all the water vapour into the room! To recover BOTH salt AND water after filtering off sand, you must use simple distillation.',
    '審題關鍵在於要回收埋「純水」！敞開蒸發會令水汽散失於空氣中；過濾除沙後再用簡單蒸餾，才能同時取得純水（餾液）與瓶底食鹽。'
  ),
  ppQ(
    'w1_2_ce06', 1, ['1-2'], 2, false,
    'Adapted from HKCEE 2005 Paper 2 Q25',
    '改編自 HKCEE 2005 Paper 2 Q25',
    '1-2 • Chemical vs Physical Changes Involving Sea Water', '1-2 • 涉及海水的物理變化與化學變化判斷',
    'Which of the following processes involving filtered sea water involve CHEMICAL changes?\n(1) Adding acidified silver nitrate solution to sea water\n(2) Simple distillation of sea water\n(3) Electrolysis of concentrated sea water',
    '下列哪些涉及海水的過程屬於「化學變化」？\n(1) 向海水加入酸化硝酸銀溶液\n(2) 把海水進行簡單蒸餾\n(3) 電解濃縮海水',
    '(1) and (3) only', '只有 (1) 和 (3)',
    [
      ['(1) and (2) only', '只有 (1) 和 (2)'],
      ['(2) and (3) only', '只有 (2) 和 (3)'],
      ['(1), (2) and (3)', '(1)、(2) 和 (3)']
    ],
    '(1) Precipitates a new substance AgCl(s); (3) Decomposes brine into new substances H₂(g), Cl₂(g), and NaOH(aq); (2) Distillation merely vaporises and condenses existing H₂O physically!',
    '(1) 生成新物質氯化銀沉澱，(3) 電解生成氫氣、氯氣及氫氧化鈉新物質，兩者皆為化學變化；(2) 蒸餾只是水的物態改變，屬物理變化。'
  ),
  ppQ(
    'w1_2_ce07', 1, ['1-2'], 2, false,
    'Adapted from HKCEE 2003 Paper 1 Q7(c) (microscopic particle-size explanation)',
    '改編自 HKCEE 2003 Paper 1 Q7(c)（微粒大小與濾紙孔隙解釋）',
    '1-2 • Microscopic Explanation of Filtration of Muddy Brine', '1-2 • 從微粒大小解釋過濾混濁鹽水的結果',
    'Why can filtration remove suspended mud from muddy sea water, yet fails to remove dissolved sodium chloride?',
    '從微觀粒子角度解釋，為何過濾法能除去混濁海水中的泥沙，卻不能除去已溶解的氯化鈉？',
    'Insoluble mud particles in the suspension are larger than the tiny pores of filter paper, whereas dissolved Na⁺ and Cl⁻ ions are much smaller than the pores and pass through.',
    '懸浮泥沙微粒大於濾紙的微細孔隙而被截留；已溶解的鈉離子和氯離子體積遠小於濾紙孔隙，故隨水穿過濾紙。',
    [
      ['Mud is a compound whereas sodium chloride is an element.', '泥沙是化合物，而氯化鈉則是元素。'],
      ['Filter paper attracts mud magnetically while repelling chloride ions.', '濾紙帶磁性吸住泥沙，並排斥氯離子。'],
      ['Sodium chloride evaporates through the filter paper as gas.', '氯化鈉在室溫下汽化穿過濾紙。']
    ],
    'HKEAA Candidates’ Performance tip: Mentioning "mud is insoluble / salt is soluble" alone only scores 1/3 marks—full marks require comparing particle sizes of mud vs dissolved ions relative to filter paper pores!',
    '考評局評卷提示：只答「泥不溶、鹽可溶」並不足夠，滿分答案必須比較「泥沙微粒、溶解離子 與 濾紙孔隙（pores）」三者的相對大小！'
  ),
  ppQ(
    'w1_2_ce08', 1, ['1-2'], 2, false,
    'Adapted from CIE IGCSE 2003 Q16 & 2011 P6 Q1',
    '改編自 CIE IGCSE 2003 Q16 及 2011 Paper 6 Q1',
    '1-2 • Recombining Condensed Liquid with Dehydrated Solid', '1-2 • 把脫水收集的無色液體加回冷卻固體的變化',
    'Blue hydrated copper(II) sulphate crystals are heated strongly to produce cold white solid X and condensed colourless liquid Y (collected in an ice-cooled tube). What changes occur when liquid Y is added dropwise back onto cold solid X, and how could Y be physically confirmed as pure water?',
    '強熱藍色水合硫酸銅(II) 晶體得出冷卻後的白色固體 X，並在冰水冷卻試管內收集得無色液體 Y。把 Y 滴回冷固體 X 上會有何變化？又應如何以「物理測試」確認 Y 是純水？',
    'Solid X turns from white to blue and heat is given out; confirm Y is pure water by checking its boiling point is 100 °C (or freezing point 0 °C) at 1 atm.',
    '固體 X 由白色變回藍色並釋放熱能；測定 Y 在 1 atm 下的沸點是否精確為 100 °C（或冰點 0 °C）作物理確認。',
    [
      ['Solid X turns from white to blue and heat is absorbed (feels ice-cold); test Y with cobalt(II) chloride paper.', '固體 X 由白變藍並吸熱變凍；用氯化鈷試紙作物理確認。'],
      ['Solid X turns from blue to white and heat is given out; measure pH = 7.', '固體 X 由藍變白並放熱；量度 pH = 7 確認純水。'],
      ['Solid X turns brick-red with no heat change; test Y with glowing splint.', '固體 X 變磚紅色且無熱變化；用餘燼木條測試 Y。']
    ],
    'Re-hydrating anhydrous CuSO₄ (white ➔ blue) is EXOTHERMIC (heat given out); physical test for pure water MUST be sharp b.p. 100 °C or m.p./f.p. 0 °C (chemical tests are NOT accepted!).',
    '無水硫酸銅水合（白變藍）屬放熱過程；題目問「物理測試（physical test）」證實純水，必須答測定沸點 100 °C 或冰點 0 °C（不可答化學試紙）！'
  ),
  ppQ(
    'w1_2_ce09', 1, ['1-2'], 1, false,
    'Adapted from HKCEE 2010 Paper 2 Q42 (concentrated HCl hazard label)',
    '改編自 HKCEE 2010 Paper 2 Q42（濃鹽酸危險警告標籤）',
    '1-2 • Hazard Warning Label on Concentrated Hydrochloric Acid', '1-2 • 焰色試驗所用濃鹽酸的危險警告標籤',
    'Concentrated hydrochloric acid is used to clean the platinum wire in flame tests. Which hazard warning label(s) should be displayed on a bottle of concentrated hydrochloric acid?\n(1) Corrosive\n(2) Flammable\n(3) Oxidising',
    '焰色試驗中常用濃鹽酸清潔鉑絲。盛載濃鹽酸的試劑瓶應貼上下列哪個（些）危險警告標籤？\n(1) 腐蝕性（Corrosive）\n(2) 易燃（Flammable）\n(3) 氧化性（Oxidising）',
    '(1) only', '只有 (1)',
    [
      ['(2) only', '只有 (2)'],
      ['(1) and (3) only', '只有 (1) 和 (3)'],
      ['(2) and (3) only', '只有 (2) 和 (3)']
    ],
    'Classic HKCEE/DSE trap: Concentrated hydrochloric acid is CORROSIVE only—unlike concentrated nitric acid or concentrated sulphuric acid, conc. HCl is NOT an oxidising agent, and it is non-flammable!',
    '經典試題陷阱：濃鹽酸只具「腐蝕性 (1)」，既不易燃亦「不具強氧化性」（勿與濃硝酸混淆）！'
  ),
  ppQ(
    'w1_2_ce10', 1, ['1-2'], 2, false,
    'Adapted from HKALE 2004 Paper 1 Q8(b) & Paper 2 Q3(d) (common diagram/purification errors)',
    '改編自 HKALE 2004 Paper 1 Q8(b) 及 Paper 2 Q3(d)',
    '1-2 • Common Student Mistakes in Simple Distillation & Sublimation', '1-2 • 簡單蒸餾冷卻水接駁與固態碘提純方法',
    'Which combination correctly identifies (i) the cooling water connection on a Liebig condenser during simple distillation, and (ii) the physical method to purify solid iodine contaminated with common salt?',
    '下列哪項正確指出 (i) 簡單蒸餾時利氏冷凝器的冷卻水接駁方式，以及 (ii) 提純混有食鹽雜質之固態碘的物理方法？',
    '(i) Water enters from the lower inlet and exits from the upper outlet; (ii) Sublimation',
    '(i) 冷卻水由下方入口流入、上方出口流出；(ii) 昇華法（Sublimation）',
    [
      ['(i) Water enters from the upper inlet and exits from the lower outlet; (ii) Crystallisation in water', '(i) 冷卻水由上方流入、下方流出；(ii) 加水結晶法'],
      ['(i) Seal the receiver adaptor airtight; (ii) Simple filtration of dry solids', '(i) 把接收器完全密封不留氣孔；(ii) 直接把乾固體過濾'],
      ['(i) Place thermometer bulb inside the cold distillate; (ii) Electrolysis', '(i) 把溫度計液泡浸在冰凍餾液內；(ii) 電解法']
    ],
    'Water enters at the lowest point of the condenser to fill the cooling jacket completely; gentle heating causes solid iodine to sublime into purple vapour and re-deposit on a cold surface while NaCl stays behind.',
    '冷凝器必須「下入上出」以注滿外管水套；碘受微熱會直接昇華成紫色蒸氣並於冷表面凝華成純碘晶體，把不揮發的食鹽留在底下。'
  ),
  ppQ(
    'w1_2_ce11', 1, ['1-2'], 1, false,
    'Adapted from HKCEE 1997 Paper 1 Q9(b)(i) & 1999 Paper 1 Q6(a)',
    '改編自 HKCEE 1997 Paper 1 Q9(b)(i) 及 1999 Paper 1 Q6(a)',
    '1-2 • Exact Definition of Saturated Solution & Hydrogen Test', '1-2 • 飽和溶液的嚴謹定義與電解產物氫氣測試',
    'Which statement gives the COMPLETE definition of a "saturated solution" and the valid chemical test for hydrogen gas obtained from electrolysis of water/brine?',
    '下列哪項同時給出「飽和溶液」的完整嚴謹定義，以及電解水／鹽水所得氫氣的正確測試方法？',
    'A solution containing the maximum amount of dissolved solute at a specified temperature; hydrogen burns with a "pop" sound using a BURNING splint.',
    '在「特定溫度」下已溶解了最大量溶質的溶液；氫氣在「燃燒中的木條」測試下燃燒並發出「噗」一聲。',
    [
      ['Any concentrated solution regardless of temperature; hydrogen relights a GLOWING splint with a "pop" sound.', '任何高濃度溶液（無須指明溫度）；氫氣令「餘燼木條」發出噗一聲重燃。'],
      ['A solution containing more solute than solvent by mass; hydrogen turns limewater milky.', '溶質質量多於溶劑質量的溶液；氫氣令石灰水變乳濁。'],
      ['A suspension that cannot pass through filter paper; hydrogen turns cobalt(II) chloride paper pink.', '無法穿過濾紙的懸浮液；氫氣令氯化鈷試紙變粉紅色。']
    ],
    'Examiner marking rule: Omitting "at a specified/given temperature" loses the mark for saturated solution! And testing H₂ MUST specify a BURNING splint (a glowing splint is NOT accepted!).',
    '考評局評卷準則：定義飽和溶液漏寫「在特定溫度下（at a specified temperature）」即扣分；測試氫氣必須寫明用「燃燒中的木條（burning splint）」，寫餘燼木條不予給分！'
  ),
  ppQ(
    'w1_2_ce12', 1, ['1-2'], 1, false,
    'Adapted from HKALE 2007 Paper 1 Q7(b) & HKCEE 1992 Paper 1 Q1(a)',
    '改編自 HKALE 2007 Paper 1 Q7(b) 及 HKCEE 1992 Paper 1 Q1(a)',
    '1-2 • Laboratory Safety Priority During Salt Preparation', '1-2 • 實驗室加熱及處理化學品的首要安全措施',
    'When heating acid/salt solutions and performing flame tests in the chemistry laboratory, why are safety spectacles considered the single most critical personal protective equipment (alongside tying back long hair and stoppering reagent bottles)?',
    '在實驗室加熱酸／鹽溶液及進行焰色試驗時（除束起長髮及蓋好試劑瓶塞外），為何佩戴「安全眼鏡（safety spectacles）」被視為最關鍵的個人防護裝備？',
    'Eyes are delicate organs and chemical splashes or hot spitting crystals can cause permanent, irreversible blindness.',
    '眼睛是極脆弱的器官，一旦被滾熱化學液體濺入或晶體彈傷，可引致永久且不可逆轉的失明。',
    [
      ['Safety spectacles filter out carbon dioxide gas from entering the nose.', '安全眼鏡能過濾空氣中的二氧化碳以免吸入鼻腔。'],
      ['Plastic gloves protect against Bunsen burner flames better than spectacles protect eyes.', '膠手套能直接伸入本生燈火焰中防火。'],
      ['Laboratory coats prevent glass boiling tubes from cracking when heated.', '實驗袍能防止大試管在強熱時爆裂。']
    ],
    'Skin burns on hands can usually heal, whereas corrosive splashes into unprotected eyes cause permanent loss of sight.',
    '皮膚輕微灼傷一般可癒合，但腐蝕性液體或熱鹽濺入眼睛造成的損傷極難復原，故護目鏡最為關鍵。'
  ),

  // ==================== STAGE 1-3: ROCKS & MINERALS (18 STATIC) ====================
  ppQ(
    'w1_3_dse01', 1, ['1-3'], 2, true,
    'Adapted from HKDSE 2013 Paper 1A Q19 (statements modified)',
    '改編自 HKDSE 2013 Paper 1A Q19（陳述句組合已改動）',
    '1-3 • Properties of Chalk and Limestone', '1-3 • 白堊與石灰石的物理及化學性質',
    'Which of the following statements about natural chalk (calcium carbonate) are CORRECT?\n(1) It gives a brick-red flame in a flame test.\n(2) It evolves a colourless gas when heated strongly.\n(3) It dissolves readily in pure water to form a clear alkaline solution.',
    '下列哪些有關天然白堊（主要含碳酸鈣）的陳述正確？\n(1) 它在焰色試驗中呈現磚紅色火焰。\n(2) 它受強熱時會釋出無色氣體。\n(3) 它易溶於純水中形成清澈的鹼性溶液。',
    '(1) and (2) only', '只有 (1) 和 (2)',
    [
      ['(2) only', '只有 (2)'],
      ['(1) and (3) only', '只有 (1) 和 (3)'],
      ['(2) and (3) only', '只有 (2) 和 (3)']
    ],
    'Calcium compounds give a brick-red flame (1 is true) and decompose on strong heating to release colourless CO₂(g) (2 is true). Calcium carbonate is INSOLUBLE in pure water (3 is false; quicklime/slaked lime forms alkaline limewater, not chalk!).',
    '鈣化合物呈磚紅色焰色 (1 對)，強熱熱分解釋出無色 CO₂ (2 對)；但碳酸鈣「不溶於純水」，故 (3) 錯誤！'
  ),
  ppQ(
    'w1_3_dse02', 1, ['1-3'], 2, true,
    'Adapted from HKDSE 2015 Paper 2 Q23 (table salt modified to potassium chloride)',
    '改編自 HKDSE 2015 Paper 2 Q23（食鹽已改為氯化鉀粉末）',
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
    'Adapted from HKDSE 2016 Paper 1A Q1 & 2018 Paper 2 Q3(a)(i) (minerals modified)',
    '改編自 HKDSE 2016 Paper 1A Q1 及 2018 Paper 2 Q3(a)(i)',
    '1-3 • Identifying Calcium-Containing Minerals via Flame Test', '1-3 • 透過焰色試驗辨識含鈣礦物',
    'A crushed mineral rock gives a brick-red flame in a flame test. The mineral sample may contain:',
    '某壓碎的天然礦石樣本在焰色試驗中呈現磚紅色火焰。該樣本可能含有：',
    'Marble (or oyster shell)', '大理石（或蠔殼）',
    [
      ['Rock salt', '岩鹽（主要含氯化鈉）'],
      ['Quartz sand', '石英砂（主要含二氧化硅）'],
      ['Graphite', '石墨（純碳）']
    ],
    'Marble, chalk, limestone, and oyster shells all consist mainly of calcium carbonate (Ca²⁺ gives a brick-red flame). Rock salt gives a golden-yellow flame (Na⁺).',
    '大理石、白堊、石灰石及蠔殼的主要成分均為碳酸鈣（鈣離子呈磚紅色焰色）；岩鹽含氯化鈉，呈金黃色焰色。'
  ),
  ppQ(
    'w1_3_dse04', 1, ['1-3'], 3, true,
    'Adapted from HKDSE 2018 Paper 1A Q19 (limestone/marble heating trap)',
    '改編自 HKDSE 2018 Paper 1A Q19（強熱石灰石通入石灰水陷阱）',
    '1-3 • Strong Heating of Limestone & Passing Gas into Limewater', '1-3 • 強熱石灰石並把氣體持續通入石灰水的觀察',
    'Plenty of crushed limestone is heated strongly in a boiling tube and the evolved gas is passed continuously into a small volume of limewater. Which statements are CORRECT?\n(1) The white limestone solid turns brick-red inside the boiling tube upon strong heating.\n(2) The limewater turns milky initially and eventually becomes a clear colourless solution.\n(3) Replacing limestone with crushed chalk gives similar observations.',
    '在大試管內強熱足量碎石灰石，並把釋出的氣體持續通入少量石灰水中。下列哪些陳述正確？\n(1) 白色石灰石固體在試管內受強熱後會變成磚紅色固體。\n(2) 石灰水起初變成乳濁，最終重新變成清澈無色溶液。\n(3) 若改用白堊粉末代替石灰石，會得出相似的觀察結果。',
    '(2) and (3) only', '只有 (2) 和 (3)',
    [
      ['(1) only', '只有 (1)'],
      ['(2) only', '只有 (2)'],
      ['(1) and (3) only', '只有 (1) 和 (3)']
    ],
    'Famous HKDSE 2018 trap! (1) is FALSE: CaCO₃(s) decomposes into CaO(s), which is STILL A WHITE SOLID ("brick-red" is the flame colour when Ca²⁺ vapour enters a Bunsen flame, NOT the colour of heated CaO solid!). (2) Excess CO₂ turns milky CaCO₃ into soluble colourless Ca(HCO₃)₂(aq); (3) Chalk is also CaCO₃.',
    '2018 DSE 經典高殺傷力陷阱！(1) 必錯：白色碳酸鈣熱分解生成的氧化鈣（生石灰）依然是「白色固體」（磚紅色是鈣在火焰中的焰色，絕非固體顏色！）。足量 CO₂ 令石灰水先濁後清 (2 對)，白堊同為碳酸鈣 (3 對)！'
  ),
  ppQ(
    'w1_3_dse05', 1, ['1-3'], 1, true,
    'Adapted from HKDSE 2022 Paper 1A Q1 (statements modified)',
    '改編自 HKDSE 2022 Paper 1A Q1（錯誤選項設計已改動）',
    '1-3 • Properties & Preparation of Carbon Dioxide Gas', '1-3 • 二氧化碳的性質與製備迷思',
    'Which of the following statements concerning carbon dioxide gas CO₂(g) is INCORRECT?',
    '下列哪項有關二氧化碳氣體 CO₂(g) 的陳述「不正確」？',
    'It can be produced rapidly in the laboratory by adding marble chips to pure distilled water.',
    '在實驗室可把大理石塊加入純蒸餾水中迅速製備二氧化碳。',
    [
      ['It turns clear limewater milky when bubbled in small amounts.', '通入少量時能令清澈石灰水變乳濁。'],
      ['Solid carbon dioxide (dry ice) sublimes directly into gas used for stage cooling.', '固態二氧化碳（乾冰）可直接昇華作冷凍劑。'],
      ['Its percentage in air is generally slightly higher in busy urban centres than in forested rural parks.', '繁忙市區空氣中的二氧化碳百分比一般略高於郊野森林。']
    ],
    'Marble (calcium carbonate) is INSOLUBLE in pure water and does NOT react with pure water to release CO₂(g)—dilute acid (e.g. dilute HCl or dilute HNO₃) or strong heating is required!',
    '大理石（碳酸鈣）完全不溶於純水，亦不會與純水反應釋出二氧化碳——必須加入稀酸或強熱分解才能製得 CO₂！'
  ),
  ppQ(
    'w1_3_dse06', 1, ['1-3'], 2, true,
    'Adapted from HKDSE 2025 Paper 1A Q2 (ions & Flame/Acid pair modified)',
    '改編自 HKDSE 2025 Paper 1A Q2（離子配搭已改動）',
    '1-3 • Identifying an Unknown Carbonate Salt via Flame & Acid Tests', '1-3 • 結合焰色試驗與加酸反應推斷未知鹽類',
    'A white solid Z gives a lilac flame in a flame test. When Z(s) is added to dilute hydrochloric acid, effervescence occurs and a colourless gas is evolved. Which compound may Z be?',
    '白色固體 Z 在焰色試驗中呈現淡紫色火焰；把 Z(s) 加入稀鹽酸時產生氣泡並釋出無色氣體。Z 可能是下列哪種化合物？',
    'Potassium carbonate', '碳酸鉀（potassium carbonate）',
    [
      ['Calcium carbonate', '碳酸鈣（calcium carbonate）'],
      ['Potassium sulphate', '硫酸鉀（potassium sulphate）'],
      ['Calcium sulphate', '硫酸鈣（calcium sulphate）']
    ],
    'Lilac flame identifies potassium (K⁺, eliminating calcium salts); effervescence of colourless gas (CO₂) with dilute HCl identifies carbonate (eliminating sulphate)! (Note: In original 2025 Q2, brick-red + acid fizz identified calcium carbonate.)',
    '淡紫色焰色鎖定含「鉀離子」（排除鈣鹽）；遇稀鹽酸冒無色氣泡鎖定含「碳酸根」（排除硫酸鹽），故 Z 為碳酸鉀！'
  ),
  ppQ(
    'w1_3_dse07', 1, ['1-3'], 2, true,
    'Adapted from HKDSE 2015 Paper 1B Q2(a) & 2023 Paper 1B Q1(b)',
    '改編自 HKDSE 2015 Paper 1B Q2(a) 及 2023 Paper 1B Q1(b)',
    '1-3 • Product Formula & Equations in Excess CO₂ + Limewater', '1-3 • 過量二氧化碳通入石灰水的最終生成物名稱與化學式',
    'When carbon dioxide is passed into clear limewater, white CaCO₃(s) forms first. Upon passing EXCESS carbon dioxide, a clear colourless solution is obtained. What is the exact name and chemical formula of the dissolved product?',
    '把二氧化碳通入石灰水時先生成白色 CaCO₃(s) 沉澱；繼續通入「過量」二氧化碳後變成清澈無色溶液。該可溶生成物的準確名稱及化學式是甚麼？',
    'Calcium hydrogencarbonate, Ca(HCO₃)₂',
    '碳酸氫鈣，Ca(HCO₃)₂',
    [
      ['Calcium hydrogencarbonate, CaHCO₃', '碳酸氫鈣，CaHCO₃'],
      ['Calcium oxide, CaO', '氧化鈣，CaO'],
      ['Calcium hydroxide, CaOH', '氫氧化鈣，CaOH']
    ],
    'HKEAA Candidates’ Performance warning: Calcium ion is Ca²⁺ and hydrogencarbonate ion is HCO₃⁻, so brackets and subscript 2 in Ca(HCO₃)₂ are MANDATORY—writing "CaHCO₃" scores zero!',
    '考評局考生表現警示：鈣離子帶 +2 電荷（Ca²⁺），碳酸氫根帶 −1 電荷（HCO₃⁻），化學式必須加括號寫作 Ca(HCO₃)₂，誤寫 CaHCO₃ 不予給分！'
  ),
  ppQ(
    'w1_3_dse08', 1, ['1-3'], 1, true,
    'Adapted from HKDSE 2021 Paper 1B Q1(d) & HKCEE 1998 Q31 / 2000 Q49',
    '改編自 HKDSE 2021 Paper 1B Q1(d) 及 HKCEE 1998 Q31 / 2000 Q49',
    '1-3 • Practical Uses of Quicklime & Slaked Lime', '1-3 • 生石灰與熟石灰在農業及環保上的實際用途',
    'Why do farmers spread slaked lime Ca(OH)₂(s) (or quicklime) onto agricultural soil, and how else is Ca(OH)₂ used in industry?',
    '為何農夫會向農田撒上熟石灰 Ca(OH)₂(s)（或生石灰）？Ca(OH)₂ 在工業環保上還有甚麼重要用途？',
    'To neutralise excess acidity in soil to improve crop yield; also used in power-station scrubbers to neutralise acidic sulphur dioxide flue gas.',
    '用於中和土壤過多的酸性以提高農作物收成；工業上亦用於發電廠洗滌器以中和酸性的二氧化硫煙道氣。',
    [
      ['To supply nitrogen, phosphorus and potassium (NPK) fertiliser directly.', '直接為農作物提供氮、磷、鉀（NPK）三大肥料元素。'],
      ['To make the soil strongly acidic so weeds cannot grow.', '令土壤變成強酸性以殺滅雜草。'],
      ['To act as an oxidising bleach for sterilising drinking water.', '作為強氧化性漂白劑為食水殺菌。']
    ],
    'Examiner warning: Vague answers like "for cleaning" score 0 marks! Valid HKDSE uses of Ca(OH)₂ include neutralising acidic soil, flue-gas desulphurisation scrubbers, neutralising acidic factory effluents, and making mortar/cement.',
    '考評局評卷提示：籠統答「用來清潔」得 0 分！Ca(OH)₂ 標準得分用途包括：中和酸性土壤、發電廠煙氣脫硫洗滌器、中和酸性工業污水及製造水泥砂漿。'
  ),
  ppQ(
    'w1_3_ce01', 1, ['1-3'], 2, false,
    'Adapted from HKCEE 1994 Paper 2 Q44 (distinguishing solid Na₂CO₃ vs CaCO₃)',
    '改編自 HKCEE 1994 Paper 2 Q44',
    '1-3 • Three Ways to Distinguish Solid Na₂CO₃ from Solid CaCO₃', '1-3 • 分辨固態碳酸鈉與固態碳酸鈣的三種方法（熱穩定性陷阱！）',
    'Which of the following methods CAN distinguish between solid sodium carbonate powder and solid calcium carbonate powder?\n(1) Heating the dry solid strongly in a Bunsen flame and testing for evolved gas with limewater\n(2) Testing the solubility of the solid in distilled water\n(3) Conducting a flame test on the solid',
    '下列哪些方法「能夠」分辨固態碳酸鈉粉末與固態碳酸鈣粉末？\n(1) 以本生燈強熱乾燥固體，並用石灰水測試有否氣體釋出\n(2) 測試固體在蒸餾水中的溶解度\n(3) 對固體進行焰色試驗',
    '(1), (2) and (3)', '(1)、(2) 和 (3) 全部皆可',
    [
      ['(2) and (3) only', '只有 (2) 和 (3)'],
      ['(1) and (2) only', '只有 (1) 和 (2)'],
      ['(1) and (3) only', '只有 (1) 和 (3)']
    ],
    'High-level trap! Many students miss (1): Group I carbonates (Na₂CO₃ and K₂CO₃) are THERMALLY STABLE and DO NOT DECOMPOSE under a Bunsen flame, whereas CaCO₃ decomposes into CaO + CO₂ (turning limewater milky)! Plus Na₂CO₃ is water-soluble & golden-yellow in flame test.',
    '高階奪星陷阱！極多考生漏選 (1)：第 I 族碳酸鹽（碳酸鈉、碳酸鉀）受熱極穩定，「在本生燈強熱下不會分解」！只有碳酸鈣會熱分解釋出令石灰水變乳濁的 CO₂！（加稀酸就兩者都出 CO₂ 分唔到，但直接強熱係分得到㗎！）'
  ),
  ppQ(
    'w1_3_ce02', 1, ['1-3'], 2, false,
    'Adapted from HKCEE 2000 Paper 2 Q22 (salt modified to sodium carbonate)',
    '改編自 HKCEE 2000 Paper 2 Q22（選項鹽類已改動）',
    '1-3 • Water-Soluble Alkaline Solid that Fizzes with Acid', '1-3 • 易溶於水呈鹼性且遇稀酸冒氣泡的白色固體',
    'A white solid dissolves completely in cold water to form a clear alkaline solution. Adding dilute nitric acid to this solution produces colourless gas bubbles. The white solid is probably:',
    '某白色固體能完全溶解於冷水中形成清澈的鹼性溶液；向該溶液加入稀硝酸時冒出無色氣泡。該白色固體可能是：',
    'Potassium carbonate (or sodium carbonate)', '碳酸鉀（或碳酸鈉）',
    [
      ['Calcium carbonate', '碳酸鈣'],
      ['Calcium oxide', '氧化鈣'],
      ['Potassium hydroxide', '氫氧化鉀']
    ],
    'Calcium carbonate is insoluble in water; calcium oxide forms only slightly soluble limewater and does NOT fizz with acid; potassium hydroxide dissolves to give an alkaline solution but does NOT release gas with acid! Only soluble Group I carbonate satisfies both!',
    '碳酸鈣不溶於水；氧化鈣與氫氧化鉀雖呈鹼性，但與稀酸中和只生成鹽和水而「不會冒氣泡」！只有可溶於水的碳酸鉀／碳酸鈉同時符合兩項條件。'
  ),
  ppQ(
    'w1_3_ce03', 1, ['1-3'], 1, false,
    'Adapted from HKCEE 2004 Paper 2 Q11',
    '改編自 HKCEE 2004 Paper 2 Q11',
    '1-3 • White Solid Around the Mouth of a Limewater Bottle', '1-3 • 石灰水試劑瓶瓶口白色固體的成分',
    'A white solid crust is often observed around the stopper and mouth of an old reagent bottle containing limewater. This white solid is:',
    '在盛載石灰水的試劑瓶瓶口及瓶塞邊緣，常會發現一層白色固體結痂。該白色固體是：',
    'Calcium carbonate', '碳酸鈣（calcium carbonate）',
    [
      ['Calcium oxide', '氧化鈣'],
      ['Calcium hydrogencarbonate', '碳酸氫鈣'],
      ['Calcium chloride', '氯化鈣']
    ],
    'Limewater Ca(OH)₂(aq) around the bottle rim absorbs atmospheric CO₂(g) to precipitate insoluble white calcium carbonate CaCO₃(s). (Note: calcium hydrogencarbonate only exists in aqueous solution!)',
    '瓶口殘留的石灰水與空氣中的二氧化碳反應生成難溶白色碳酸鈣固體（注意：碳酸氫鈣只存在於水溶液中，蒸乾便分解回碳酸鈣！）。'
  ),
  ppQ(
    'w1_3_ce04', 1, ['1-3'], 1, false,
    'Adapted from HKCEE 2006 Paper 2 Q25 & 2010 Paper 2 Q21 (minerals combined)',
    '改編自 HKCEE 2006 Paper 2 Q25 及 2010 Paper 2 Q21',
    '1-3 • Natural Materials Containing Mainly Calcium Carbonate', '1-3 • 主要成分為碳酸鈣的天然物質',
    'Which of the following natural materials contain calcium carbonate as their MAIN chemical constituent?\n(1) Limestone, chalk, and marble\n(2) Oyster shells, coral, and eggshells\n(3) Rock salt and quartz',
    '下列哪些天然物質的主要化學成分是「碳酸鈣」？\n(1) 石灰石、白堊 及 大理石\n(2) 蠔殼、珊瑚 及 雞蛋殼\n(3) 岩鹽 及 石英',
    '(1) and (2) only', '只有 (1) 和 (2)',
    [
      ['(1) only', '只有 (1)'],
      ['(2) and (3) only', '只有 (2) 和 (3)'],
      ['(1), (2) and (3)', '(1)、(2) 和 (3)']
    ],
    'Limestone, chalk, marble, seashells/oyster shells, coral skeletons, pearls, and eggshells are all mainly CaCO₃. Rock salt is NaCl and quartz is SiO₂!',
    '石灰石、白堊、大理石、貝殼／蠔殼、珊瑚及蛋殼主要成分皆為碳酸鈣；岩鹽主要為氯化鈉，石英則為二氧化硅！'
  ),
  ppQ(
    'w1_3_ce05', 1, ['1-3'], 2, false,
    'Adapted from HKCEE 2008 Paper 2 Q42 (reagent modified to K₂CO₃ / CO₂)',
    '改編自 HKCEE 2008 Paper 2 Q42（轉化試劑配搭已改動）',
    '1-3 • Two-Step Conversion from Quicklime to Calcium Carbonate', '1-3 • 由生石灰分兩步製備碳酸鈣的反應路線',
    'Precipitated calcium carbonate can be obtained from solid quicklime via:\nQuicklime ➔(Process 1)➔ Limewater ➔(Process 2)➔ Calcium carbonate(s)\nWhich combination of Process 1 and Process 2 works?',
    '可透過以下兩步由固態生石灰製備碳酸鈣沉澱：\n生石灰 ➔(過程 1)➔ 石灰水 ➔(過程 2)➔ 碳酸鈣固體\n下列哪項「過程 1」與「過程 2」的組合正確？',
    'Process 1: Add water and filter | Process 2: Add Na₂CO₃(aq) (or bubble limited CO₂(g))',
    '過程 1：加水並過濾 ｜ 過程 2：加入碳酸鈉溶液 Na₂CO₃(aq)（或通入適量 CO₂）',
    [
      ['Process 1: Add Na₂CO₃(aq) | Process 2: Add water', '過程 1：加入 Na₂CO₃(aq) ｜ 過程 2：加水'],
      ['Process 1: Add water and filter | Process 2: Heat strongly', '過程 1：加水並過濾 ｜ 過程 2：強熱沸騰'],
      ['Process 1: Heat strongly | Process 2: Add dilute hydrochloric acid', '過程 1：強熱 ｜ 過程 2：加入稀鹽酸']
    ],
    'Quicklime CaO(s) reacts with water (followed by filtration) to yield limewater Ca(OH)₂(aq); adding aqueous Na₂CO₃(aq) precipitates insoluble white CaCO₃(s) immediately (Ca²⁺ + CO₃²⁻ ➔ CaCO₃)!',
    '生石灰加水反應並過濾得石灰水 Ca(OH)₂(aq)；再加入可溶的碳酸鈉溶液 Na₂CO₃(aq)（或適量 CO₂）即可沉澱出白色碳酸鈣 CaCO₃(s)！'
  ),
  ppQ(
    'w1_3_ce06', 1, ['1-3'], 2, false,
    'Adapted from HKCEE 2011 Paper 2 Q28',
    '改編自 HKCEE 2011 Paper 2 Q28',
    '1-3 • Cause of Limestone Erosion by Unpolluted Rainwater', '1-3 • 未受污染天然雨水侵蝕石灰岩的原因',
    'Evaluate the following two statements concerning natural weathering of limestone:\n(1) Even unpolluted rainwater has a pH around 5.6 and slowly erodes limestone.\n(2) Carbon dioxide in the atmosphere dissolves in rainwater to form weak carbonic acid, which converts insoluble calcium carbonate into soluble calcium hydrogencarbonate.',
    '評估以下兩項有關石灰岩天然風化侵蝕的陳述：\n(1) 即使是未受污染的天然雨水（pH 約 5.6）仍能緩慢侵蝕石灰岩。\n(2) 大氣中的二氧化碳溶於雨水形成微弱碳酸，把不溶的碳酸鈣轉化為可溶於水的碳酸氫鈣。',
    'Both (1) and (2) are true, and (2) correctly explains (1).',
    '(1) 和 (2) 均正確，且 (2) 是 (1) 的正確解釋。',
    [
      ['Both (1) and (2) are true, but (2) does NOT explain (1).', '(1) 和 (2) 均正確，但 (2) 並非 (1) 的解釋。'],
      ['(1) is false because unpolluted rainwater has pH 7.0 and cannot erode limestone.', '(1) 錯誤，因為未受污染雨水必為 pH 7.0 且不能侵蝕石灰岩。'],
      ['(1) is true, but (2) is false because calcium carbonate dissolves directly in pure water.', '(1) 正確，但 (2) 錯誤，因碳酸鈣本身易溶於純水。']
    ],
    'Even clean air contains ~0.04% CO₂, giving natural rainwater pH ~5.6 (carbonic acid), which slowly dissolves limestone as Ca(HCO₃)₂(aq).',
    '潔淨空氣本身含約 0.04% CO₂，溶於雨水形成微酸性碳酸（pH 約 5.6），能與石灰石反應生成可溶的碳酸氫鈣造成天然侵蝕。'
  ),
  ppQ(
    'w1_3_ce07', 1, ['1-3'], 2, false,
    'Adapted from CIE AS 2007 Paper 1 Q14 & HKCEE 2009 Paper 1 Q1(c)(ii)',
    '改編自 CIE AS 2007 Paper 1 Q14 及 HKCEE 2009 Paper 1 Q1(c)(ii)',
    '1-3 • Heat Changes in the Limestone Cycle & Fire-Proofing Role', '1-3 • 石灰石循環的吸放熱性質與防火添加劑原理',
    'Consider the two reactions in a lime kiln and slaking tank:\nReaction 1: CaCO₃(s) ➔ CaO(s) + CO₂(g)\nReaction 2: CaO(s) + H₂O(l) ➔ Ca(OH)₂(s)\nWhat are the heat changes of Reactions 1 and 2, and why can CaCO₃ act as a fire-proofing additive in building materials?',
    '考慮石灰窰及熟化槽內的兩個反應：\n反應 1：CaCO₃(s) ➔ CaO(s) + CO₂(g)\n反應 2：CaO(s) + H₂O(l) ➔ Ca(OH)₂(s)\n反應 1 和反應 2 的熱變化分別為何？為何碳酸鈣可用作建材的「防火阻燃添加劑」？',
    'Reaction 1 absorbs heat (endothermic) & Reaction 2 releases heat (exothermic); in a fire, decomposing CaCO₃ absorbs heat and releases non-flammable CO₂(g) that blankets flames.',
    '反應 1 吸熱、反應 2 放熱；發生火警時 CaCO₃ 熱分解能吸收熱量，並釋出不助燃的 CO₂(g) 隔絕氧氣滅火。',
    [
      ['Both Reaction 1 and Reaction 2 release heat; CaO melts to put out fires.', '反應 1 和反應 2 均放熱；氧化鈣熔化把火撲滅。'],
      ['Reaction 1 releases heat & Reaction 2 absorbs heat; CO₂ supports combustion.', '反應 1 放熱、反應 2 吸熱；釋出的 CO₂ 具助燃性。'],
      ['Both Reaction 1 and Reaction 2 absorb heat; Ca(OH)₂ freezes flames.', '反應 1 和反應 2 均吸熱；熟石灰能凍結火焰。']
    ],
    'Thermal decomposition of limestone requires continuous strong heating (endothermic) and releases fire-extinguishing CO₂(g)—making limestone an effective fire-retardant filler! Slaking CaO with water is strongly exothermic.',
    '碳酸鈣熱分解屬吸熱反應（可降低火場溫度）且釋出能隔絕氧氣滅火的二氧化碳（2009 會考低得分題目！）；相反生石灰加水熟化則強烈放熱。'
  ),
  ppQ(
    'w1_3_ce08', 1, ['1-3'], 2, false,
    'Adapted from HKCEE 1997 Paper 2 Q12 & AQA 2011 Unit C1a Q7 (graph interpretation)',
    '改編自 HKCEE 1997 Paper 2 Q12 及 AQA 2011 Unit C1a Q7（質量—時間圖比較）',
    '1-3 • Comparing Mass-Loss Curves of Pure CaCO₃ vs Impure Limestone', '1-3 • 純碳酸鈣與含不分解雜質石灰石的熱分解曲線比較',
    'Curve P shows the mass of 10.0 g of PURE calcium carbonate heated strongly against time (starting at 10.0 g and levelling off horizontally at 5.6 g). If 10.0 g of IMPURE limestone (containing thermally stable silica impurities) is heated under identical conditions, how will its mass-time Curve Q compare with Curve P?',
    '曲線 P 顯示強熱 10.0 g「純碳酸鈣」時固體質量隨時間的變化（由 10.0 g 下降並維持水平於 5.6 g）。若在相同條件下強熱 10.0 g「含不分解石英雜質的石灰石」，其曲線 Q 與曲線 P 相比會如何？',
    'Curve Q starts at the same 10.0 g, loses less mass of CO₂, and levels off at a HIGHER final horizontal mass (> 5.6 g) than Curve P.',
    '曲線 Q 同樣由 10.0 g 開始下降，但逸出的 CO₂ 較少，最終會在「高於 5.6 g」的水平線維持不變。',
    [
      ['Curve Q drops all the way down to 0.0 g.', '曲線 Q 會一直下跌至 0.0 g。'],
      ['Curve Q levels off at a LOWER final horizontal mass (< 5.6 g) than Curve P.', '曲線 Q 最終停留在「低於 5.6 g」的水平線。'],
      ['Curve Q rises above 10.0 g and stays horizontal at 14.4 g.', '曲線 Q 會向上升穿 10.0 g 並停在 14.4 g。']
    ],
    'Since part of the 10.0 g sample is thermally stable impurity that loses ZERO mass, less CaCO₃ is present to release CO₂(g)—so total mass lost is smaller (< 4.4 g) and final solid mass remaining is higher (> 5.6 g)!',
    '由於 10.0 g 樣本中部分質量為受熱不分解的雜質（零質量損失），實際分解逸出的 CO₂ 少於 4.4 g，因此剩餘固體總質量必定高於純品的 5.6 g！'
  ),
  ppQ(
    'w1_3_ce09', 1, ['1-3'], 1, false,
    'Adapted from HKCEE 2005 Paper 1 Q1(a)(ii) (common student imprecise error)',
    '改編自 HKCEE 2005 Paper 1 Q1(a)(ii)（考評局常見失分字眼）',
    '1-3 • Avoiding Vague Descriptions When Testing Calcium in Marble', '1-3 • 測試大理石含鈣時的標準實驗描述',
    'When asked to suggest a test showing that marble contains calcium, why does writing "Burn the marble chip directly and it turns red" fail to score full marks?',
    '當被問及如何測試大理石含有鈣時，為何只寫「直接燃燒大理石塊，它會變紅色」無法取得滿分？',
    'Marble is non-flammable ("burn" is wrong); one must state conducting a FLAME TEST (moistening with conc. HCl on clean platinum wire in a non-luminous flame) giving a BRICK-RED flame.',
    '大理石不可燃（寫「燃燒」屬概念錯誤），且火焰顏色必須精確寫為「磚紅色（brick-red）」並指明進行「焰色試驗」。',
    [
      ['Because marble actually gives a lilac flame when heated.', '因為大理石在火焰中實際呈現淡紫色。'],
      ['Because adding dilute hydrochloric acid and testing with limewater proves calcium is present.', '因為加稀鹽酸並用石灰水測試才能證明含鈣。'],
      ['Because calcium sublimes into red vapour at 50 °C.', '因為金屬鈣在 50 °C 會昇華成紅色蒸氣。']
    ],
    'HKEAA Candidates’ Performance note: Many candidates lost marks for writing "burn marble", saying "red" instead of "brick-red", or giving the acid + limewater test (which tests for CARBONATE, not calcium!).',
    '考評局考生表現報告指出三大常犯失分位：(1) 誤寫「燃燒大理石」、(2) 漏寫「磚紅色（只寫紅色）」、以及 (3) 誤答加酸驗 CO₂（那只是驗碳酸根而非驗鈣）！'
  ),
  ppQ(
    'w1_3_ce10', 1, ['1-3'], 2, false,
    'Adapted from HKCEE 1997 Paper 1 Q9(a)(ii)',
    '改編自 HKCEE 1997 Paper 1 Q9(a)(ii)',
    '1-3 • Testing Both Combustion Products of Hydrocarbons', '1-3 • 測試碳氫燃料完全燃燒兩種生成物的方法',
    'Complete combustion of town gas or butane in air forms carbon dioxide and water vapour. Which pair of chemical tests positively identifies BOTH products?',
    '丁烷在空氣中完全燃燒會生成二氧化碳和水汽。下列哪對化學測試能分別確證這兩種生成物？',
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

  // ==================== STAGE 1-BOSS: CITADEL 5** PAST-PAPER TRAPS (12 STATIC) ====================
  ppQ(
    'w1_b_dse01', 1, ['1-BOSS'], 3, true,
    'Adapted from HKDSE 2024 Paper 1A Q20 (solutions modified to Na₂CO₃(aq) vs CaCl₂(aq))',
    '改編自 HKDSE 2024 Paper 1A Q20（試劑改為碳酸鈉溶液 vs 氯化鈣溶液）',
    '1-BOSS • Multi-Test Distinction Between Carbonate & Chloride Solutions', '1-BOSS • 以三種測試分辨碳酸鹽溶液與氯化物溶液（酸化硝酸銀陷阱！）',
    'Which of the following processes can EACH distinguish between aqueous sodium carbonate solution Na₂CO₃(aq) and aqueous calcium chloride solution CaCl₂(aq)?\n(1) Performing a flame test\n(2) Adding dilute hydrochloric acid\n(3) Adding ACIDIFIED silver nitrate solution (excess dilute HNO₃ + AgNO₃)',
    '下列哪些實驗過程各自均能分辨「碳酸鈉溶液 Na₂CO₃(aq)」與「氯化鈣溶液 CaCl₂(aq)」？\n(1) 進行焰色試驗\n(2) 加入稀鹽酸\n(3) 加入「酸化」硝酸銀溶液（含過量稀硝酸 ＋ 硝酸銀）',
    '(1), (2) and (3)', '(1)、(2) 和 (3) 全部皆可',
    [
      ['(1) and (2) only', '只有 (1) 和 (2)'],
      ['(1) and (3) only', '只有 (1) 和 (3)'],
      ['(2) and (3) only', '只有 (2) 和 (3)']
    ],
    'Brilliant HKDSE 2024 trap! (1) Golden-yellow vs brick-red flame; (2) Na₂CO₃ fizzes (CO₂) with dil. HCl while CaCl₂ shows no change; (3) With ACIDIFIED AgNO₃(aq), the acid destroys CO₃²⁻ in Na₂CO₃ (effervescence, NO white precipitate!) while CaCl₂ forms insoluble white AgCl(s) precipitate!',
    '2024 DSE 高難度陷阱！(1) 金黃色 vs 磚紅色焰色；(2) Na₂CO₃ 遇稀鹽酸冒氣泡而 CaCl₂ 無變化；(3) 加入「酸化」硝酸銀時，稀硝酸會令 Na₂CO₃ 冒氣泡分解而不出沉澱，CaCl₂ 則生成白色 AgCl 沉澱（兩者現象完全不同，故三項皆能分辨）！'
  ),
  ppQ(
    'w1_b_dse02', 1, ['1-BOSS'], 2, true,
    'Adapted from HKDSE 2025 Paper 1A Q3 (options modified)',
    '改編自 HKDSE 2025 Paper 1A Q3（選項陳述已改動）',
    '1-BOSS • Direct vs Two-Step Preparation Across Planet Earth', '1-BOSS • 地球資源提取與轉化的「一步直接製得」陷阱',
    'Which of the following statements concerning obtaining chemicals from Earth resources is INCORRECT?',
    '下列哪項有關從地球資源提取或製備化學品的陳述「不正確」？',
    'Solid calcium hydroxide (slaked lime) can be obtained DIRECTLY from strong heating of limestone alone.',
    '單靠強熱石灰石便可「直接」製得固態氫氧化鈣（熟石灰）。',
    [
      ['Solid calcium carbonate can be obtained by passing limited carbon dioxide into limewater.', '把適量二氧化碳通入石灰水可製得固態碳酸鈣。'],
      ['Chlorine gas and hydrogen gas can be obtained directly from electrolysis of concentrated sea water.', '電解濃縮海水可直接獲得氯氣和氫氣。'],
      ['Argon and nitrogen gases can be obtained from fractional distillation of liquefied air.', '分餾液態空氣可獲得氬氣和氮氣。']
    ],
    'Strong heating of dry limestone CaCO₃(s) produces CALCIUM OXIDE CaO(s) (quicklime), NOT calcium hydroxide Ca(OH)₂(s)! Water must be added in a second step to form Ca(OH)₂(s) (no H atoms exist in CaCO₃!).',
    '2025 DSE 審題陷阱：碳酸鈣 CaCO₃ 不含氫元素！單靠強熱只會分解生成「氧化鈣 CaO（生石灰）」，必須再加水才能生成氫氧化鈣 Ca(OH)₂（熟石灰）！'
  ),
  ppQ(
    'w1_b_ce01', 1, ['1-BOSS'], 3, false,
    'Adapted from HKCEE 2011 Paper 2 Q40 (compound modified to potassium/calcium)',
    '改編自 HKCEE 2011 Paper 2 Q40',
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
    'Brick-red flame = calcium (eliminating Na and K salts). Because Y is ANHYDROUS yet releases H₂O vapour (turns CoCl₂ pink) alongside CO₂ (turns limewater milky) on heating, Y must contain hydrogen in its anion—hydrogencarbonate: Ca(HCO₃)₂ ➔ CaCO₃ + H₂O + CO₂!',
    '磚紅色焰色鎖定鈣鹽；題目強調 Y 是「無水化合物」，受熱卻能釋出水汽（令氯化鈷變粉紅）及 CO₂，證明其陰離子本身含氫原子——即碳酸氫鈣受熱分解出 CaCO₃、H₂O 及 CO₂（純 CaCO₃ 受熱只出 CO₂ 無水汽）！'
  ),
  ppQ(
    'w1_b_ce02', 1, ['1-BOSS'], 3, false,
    'Adapted from HKCEE 2006 Paper 1 Q1(b)(i)–(ii) (liquids modified to pent-1-ene & pentane)',
    '改編自 HKCEE 2006 Paper 1 Q1(b)(i)–(ii)（有機液體及沸點已改動）',
    '1-BOSS • Closed-System Explosion Hazard & Boiling Point Separation Limit', '1-BOSS • 密閉蒸餾爆炸危險及沸點過近的分離評估',
    'A student sets up a simple distillation apparatus (with a tightly sealed receiver adapter having NO vent to the atmosphere) in a hot water bath to separate pent-1-ene (b.p. 30 °C) from pentane (b.p. 36 °C). Which critique of the experiment is completely ACCURATE?',
    '學生組裝了一套「接收瓶完全密閉無通氣口」的簡單蒸餾裝置，以熱水浴加熱企圖分離戊-1-烯（沸點 30 °C）與戊烷（沸點 36 °C）。下列哪項對該實驗的評估完全準確？',
    'Heating a closed system is dangerous as pressure buildup causes explosion (must open to air/use vented receiver); even after venting, simple distillation fails because their boiling points (30 °C & 36 °C) are too close.',
    '加熱密閉系統會令氣壓急升引致爆炸（須改用開口接收器通大氣）；且即使修正後，因兩者沸點太接近（僅差 6 °C），簡單蒸餾仍無法有效分離兩者。',
    [
      ['Sealing the receiver safely prevents flammable vapour escape, and simple distillation separates them cleanly.', '密封接收瓶能安全防止蒸氣洩漏，且簡單蒸餾可完美分離兩者。'],
      ['Only the water bath is wrong; using a direct roaring Bunsen flame on the closed system makes it safe.', '改用本生燈猛火直接加熱密閉系統即可安全分離。'],
      ['Pent-1-ene and pentane are immiscible, so filtration should be used instead.', '戊-1-烯與戊烷互不相溶，應改用濾紙過濾分離。']
    ],
    'Two classic exam points combined: (1) NEVER heat a completely closed glass system (pressure buildup ➔ explosion!); (2) Miscible liquids with close boiling points cannot be separated effectively by simple distillation.',
    '一題考齊兩個經典得分位：(1) 切勿加熱密閉系統（內部氣壓急升會引致玻璃爆炸）；(2) 沸點接近的互溶液體不能單靠簡單蒸餾有效分開。'
  ),
  ppQ(
    'w1_b_ce03', 1, ['1-BOSS'], 3, false,
    'Adapted from HKCEE 2010 Paper 1 Q6(b)–(c)',
    '改編自 HKCEE 2010 Paper 1 Q6(b)–(c)',
    '1-BOSS • Replacing Limewater with NaOH(aq) or CO₂ with Air', '1-BOSS • 以氫氧化鈉代替石灰水／以空氣代替純 CO₂ 的對照實驗',
    'Bubbling pure CO₂(g) into clear limewater turns it milky first and then colourless in excess. What would be observed if (i) aqueous sodium hydroxide NaOH(aq) replaces limewater with pure CO₂(g), and (ii) normal air replaces pure CO₂(g) bubbled briefly into limewater?',
    '把純 CO₂(g) 通入石灰水會先變乳濁、過量後變回無色。若改為：(i) 把純 CO₂(g) 通入氫氧化鈉溶液 NaOH(aq)；及 (ii) 把普通空氣短時間通入石灰水，分別會有何觀察及原因？',
    '(i) Remains colourless throughout because sodium carbonate (& NaHCO₃) is soluble in water; (ii) Remains clear in the short term because % of CO₂ in air (~0.04%) is very low.',
    '(i) 全程保持無色無沉澱，因為生成的碳酸鈉（及碳酸氫鈉）易溶於水；(ii) 短時間內保持清澈，因為空氣中 CO₂ 含量極低（約 0.04%），需極長時間才變乳濁。',
    [
      ['(i) Turns milky then colourless just like limewater; (ii) Turns milky immediately on the first bubble.', '(i) 同樣先變乳濁後變清；(ii) 通入第一口空氣即變乳濁。'],
      ['(i) Turns golden-yellow precipitate; (ii) Relights a glowing splint.', '(i) 生成金黃色沉澱；(ii) 令溶液發出白光。'],
      ['(i) No reaction occurs between NaOH and CO₂; (ii) Air contains zero CO₂.', '(i) NaOH 與 CO₂ 完全不發生化學反應；(ii) 空氣完全不含 CO₂。']
    ],
    'Examiner marking rule: For NaOH(aq) + CO₂(g), reaction DOES occur (2NaOH + CO₂ ➔ Na₂CO₃ + H₂O), so writing "no reaction" scores 0! You must state that the SODIUM CARBONATE formed is SOLUBLE in water!',
    '考評局評卷陷阱：NaOH 與 CO₂「有發生反應」生成碳酸鈉，寫「沒有反應」得 0 分！必須指明生成的「碳酸鈉易溶於水（sodium carbonate is soluble in water）」所以無白色沉澱！'
  ),
  ppQ(
    'w1_b_ce04', 1, ['1-BOSS'], 3, false,
    'Adapted from Edexcel IAL Oct 2020 Unit 3 Q2(b)',
    '改編自 Edexcel IAL Oct 2020 Unit 3 Q2(b)',
    '1-BOSS • Debugging Two Procedural Errors in a Student’s Flame Test', '1-BOSS • 糾正學生焰色試驗操作中的兩項致命錯誤',
    'A student mixed solid potassium chloride with conc. HCl(aq) into a paste, dipped a COPPER wire into the paste, and held it in a Bunsen flame with the AIR HOLE CLOSED. Why did the test fail, and how must BOTH errors be corrected?',
    '某學生把氯化鉀固體與濃鹽酸混成糊狀後，用「銅線」沾取樣本，並放入「氣孔關閉」的本生燈火焰中觀察。為何實驗失敗？應如何同時修正這兩項錯誤？',
    'Replace copper wire with platinum/nichrome wire (copper itself gives a bluish-green flame that interferes); open the air hole to get a hot, non-luminous flame (closed hole gives a bright yellow flame that masks lilac).',
    '改用鉑絲或鎳鉻絲代替銅線（銅本身會產生藍綠色火焰干擾結果）；打開本生燈氣孔改用高溫無光焰（關氣孔產生的明亮黃色有光焰會掩蓋淡紫色焰色）。',
    [
      ['Replace conc. HCl with conc. H₂SO₄; keep copper wire and close the air hole tighter.', '改用濃硫酸代替濃鹽酸；保留銅線並緊閉氣孔。'],
      ['Use a wooden splint instead of wire; close the air hole for a cooler yellow flame.', '改用木條代替金屬線；關閉氣孔以獲較低溫黃火。'],
      ['Use iron wire in a yellow luminous flame because potassium gives no flame colour.', '改用鐵線放於黃色有光焰中，因為鉀離子本身沒有焰色。']
    ],
    'Two classic laboratory practical marks: (1) Copper wire produces an interfering bluish-green flame (or melts)—must use inert platinum/nichrome wire; (2) Closed air hole produces a bright yellow luminous flame that masks subtle flame colours like lilac!',
    '實驗操作兩大必考改錯：(1) 銅線在火焰中會產生藍綠色焰色干擾觀察，必須改用不產生焰色的鉑絲／鎳鉻絲；(2) 關閉氣孔會燒出耀眼黃色有光焰，掩蓋鉀的淡紫色焰色，必須打開氣孔用無光焰！'
  ),
  ppQ(
    'w1_b_ce05', 1, ['1-BOSS'], 3, false,
    'Adapted from Edexcel IAL Oct 2023 Unit 1 Q17 (chemical storage compatibility)',
    '改編自 Edexcel IAL Oct 2023 Unit 1 Q17（化學品安全存放相容性）',
    '1-BOSS • Safe Chemical Storage Based on Hazard Warning Labels', '1-BOSS • 根據危險警告標籤判斷絕對不可並排存放的試劑',
    'Four reagent bottles carry single hazard labels: Bottle W (Flammable), Bottle X (Oxidising), Bottle Y (Irritant/Harmful), and Bottle Z (Toxic). Based on hazard labels alone, which TWO bottles must NEVER be stored together in the same cabinet?',
    '四個試劑瓶分別貼有以下危險警告標籤：瓶 W（易燃）、瓶 X（氧化性）、瓶 Y（刺激性／有害）及瓶 Z（有毒）。單根據危險標籤判斷，哪兩瓶試劑「絕對不可」存放在同一貯存櫃內？',
    'Bottle W (Flammable) and Bottle X (Oxidising)',
    '瓶 W（易燃）與 瓶 X（氧化性）',
    [
      ['Bottle Y (Irritant) and Bottle Z (Toxic)', '瓶 Y（刺激性）與 瓶 Z（有毒）'],
      ['Bottle W (Flammable) and Bottle Y (Irritant)', '瓶 W（易燃）與 瓶 Y（刺激性）'],
      ['Bottle X (Oxidising) and Bottle Z (Toxic)', '瓶 X（氧化性）與 瓶 Z（有毒）']
    ],
    'Oxidising agents supply oxygen / vigorously accelerate combustion; storing an OXIDISING substance next to a FLAMMABLE substance risks a severe fire or explosion if leakage/breakage occurs!',
    '氧化性物質會助燃並劇烈加速燃燒；若與易燃液體並排存放，一旦滲漏接觸極易引發猛烈火災甚至爆炸，必須分櫃隔離存放！'
  ),
  ppQ(
    'w1_b_ce06', 1, ['1-BOSS'], 2, false,
    'Adapted from CIE AS Feb 2020 Paper 1(2) Q17',
    '改編自 CIE AS Feb 2020 Paper 1(2) Q17',
    '1-BOSS • Acidity & Flame Behaviour of Gas from Heating CaCO₃', '1-BOSS • 強熱碳酸鈣所釋出氣體對石蕊溶液及火焰的雙重影響',
    'Solid calcium carbonate is heated strongly and the evolved gas is bubbled through neutral water containing purple litmus solution, then exits through an outlet tube Y where a burning splint is held. What is observed in the litmus solution and at outlet Y?',
    '強熱固態碳酸鈣，把釋出的氣體先通入滴有紫色石蕊溶液的純水中，再由出口管 Y 排出並以燃燒中的木條靠近 Y。石蕊溶液及管口 Y 的火焰分別有何觀察？',
    'Litmus solution changes from purple to red; burning flame at Y goes out.',
    '石蕊溶液由紫色變為紅色；管口 Y 的燃燒木條火焰熄滅。',
    [
      ['Litmus solution changes from purple to blue; burning flame at Y burns more brightly.', '石蕊溶液變為藍色；管口 Y 的火焰燒得更猛烈。'],
      ['Litmus solution changes from purple to blue; burning flame at Y goes out.', '石蕊溶液變為藍色；管口 Y 的火焰熄滅。'],
      ['Litmus solution changes from purple to red; burning flame at Y burns with a "pop" sound.', '石蕊溶液變為紅色；管口 Y 發出「噗」一聲爆鳴。']
    ],
    'Heating CaCO₃ releases CO₂(g). CO₂ dissolves slightly in water to form acidic carbonic acid H₂CO₃(aq) (turning purple litmus RED), and unabsorbed CO₂ exiting Y extinguishes the burning splint.',
    '碳酸鈣熱分解釋出二氧化碳；CO₂ 微溶於水生成碳酸令紫色石蕊變紅，且 CO₂ 不助燃令管口燃燒木條熄滅。'
  ),
  ppQ(
    'w1_b_ce07', 1, ['1-BOSS'], 2, false,
    'Adapted from HKASL 2001 Section A Q7 (salt modified to sodium chloride vs potassium chloride)',
    '改編自 HKASL 2001 Section A Q7（考評局常漏酸化字眼陷阱）',
    '1-BOSS • Complete Cation & Anion Identification of Solid Potassium Chloride', '1-BOSS • 完整鑑定固態氯化鉀中陽離子與陰離子的標準步驟',
    'Which pair of tests and observations completely confirms BOTH the potassium cation and chloride anion in a sample of solid KCl?',
    '下列哪組測試與觀察能同時確鑿證實固態 KCl 樣本中含有「鉀離子」及「氯離子」？',
    'Flame test gives a lilac flame; dissolving in water and adding ACIDIFIED silver nitrate solution (dilute HNO₃ + AgNO₃) gives a white precipitate.',
    '焰色試驗呈淡紫色火焰；溶於水後加入「酸化」硝酸銀溶液（稀硝酸 ＋ 硝酸銀）生成白色沉澱。',
    [
      ['Flame test gives a lilac flame; adding unacidified silver nitrate with dilute HCl gives a white precipitate.', '焰色試驗呈淡紫色火焰；加入用稀鹽酸酸化的硝酸銀溶液生成白色沉澱。'],
      ['Flame test gives a golden-yellow flame; adding acidified silver nitrate gives a white precipitate.', '焰色試驗呈金黃色火焰；加入酸化硝酸銀溶液生成白色沉澱。'],
      ['Adding dilute nitric acid gives a gas turning limewater milky; flame test gives a brick-red flame.', '加入稀硝酸釋出令石灰水變乳濁的氣體；焰色試驗呈磚紅色。']
    ],
    'HKEAA Candidates’ Performance reminder: Over half of candidates lost marks by omitting "acidified / dilute nitric acid" when testing Cl⁻(aq) with AgNO₃(aq), and dilute HCl can NEVER be used as the acid!',
    '考評局考生表現提示：極多考生因漏寫「酸化（acidified／加稀硝酸）」而失分；且酸化時只准用稀硝酸，絕不可用稀鹽酸！'
  ),
  ppQ(
    'w1_b_ce08', 1, ['1-BOSS'], 3, false,
    'Adapted from HKCEE 1993 Paper 2 Q26 (thermal stability trap of CuSO₄)',
    '改編自 HKCEE 1993 Paper 2 Q26',
    '1-BOSS • Thermal Stability & Energetics of Copper(II) Sulphate', '1-BOSS • 硫酸銅晶體脫水的吸放熱與顏色陷阱',
    'Blue copper(II) sulphate crystals (CuSO₄·5H₂O) gradually turn into a white powder upon heating in a test tube. Which statements are CORRECT?\n(1) Heat is liberated when water is added back onto the cold white powder.\n(2) Under standard Bunsen burner heating, the white powder immediately turns into reddish-brown copper metal.\n(3) Converting the blue crystals into the white powder is a chemical change.',
    '藍色硫酸銅(II) 晶體在試管中加熱時逐漸變成白色粉末。下列哪些陳述正確？\n(1) 向冷卻後的白色粉末滴加水時會釋放熱能。\n(2) 在普通本生燈繼續加熱下，該白色粉末會變成紅棕色的金屬銅。\n(3) 藍色晶體受熱變成白色粉末屬於化學變化。',
    '(1) and (3) only', '只有 (1) 和 (3)',
    [
      ['(1) and (2) only', '只有 (1) 和 (2)'],
      ['(2) and (3) only', '只有 (2) 和 (3)'],
      ['(1), (2) and (3)', '(1)、(2) 和 (3)']
    ],
    '(1) Hydration of white CuSO₄(s) is exothermic; (3) Dehydration breaks coordinate/hydration bonds to form a new substance CuSO₄(s) (chemical change); (2) is FALSE—copper is NOT extracted by heating CuSO₄ alone into reddish-brown Cu metal!',
    '(1) 無水硫酸銅加水變回藍色水合鹽屬放熱反應；(3) 失去結晶水生成新物質屬化學變化；(2) 錯誤，本生燈加熱無水硫酸銅並不會直接還原出紅棕色的金屬銅！'
  ),
  ppQ(
    'w1_b_ce09', 1, ['1-BOSS'], 3, false,
    'Adapted from HKCEE 2005 Paper 2 Q19 & HKDSE 2023 Paper 1A Q1 (3-component puzzle)',
    '改編自 HKCEE 2005 Paper 2 Q19 及 HKDSE 2023 Paper 1A Q1',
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
    'AgCl is insoluble in water (removed cleanly as residue via filtration + washing); simple distillation collects pure H₂O distillate while concentrating the KCl(aq) for subsequent crystallisation!',
    '氯化銀不溶於水，先過濾洗淨即可取得；濾液經簡單蒸餾既可收集純水餾液，又能同時濃縮瓶內氯化鉀溶液以便冷卻結晶！'
  ),
  ppQ(
    'w1_b_ce10', 1, ['1-BOSS'], 3, false,
    'Adapted from HKDSE 2018 Paper 1A Q19 & HKCEE 2010 Paper 1 Q6 (comprehensive cycle trap)',
    '改編自 HKDSE 2018 Paper 1A Q19 及 HKCEE 2010 Paper 1 Q6',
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
// WORLD 1 MODIFIED PAST-PAPER NUMERICAL FAMILIES (1 VARIANT DRAWN PER BATTLE)
// ============================================================================
export const buildWorld1Parametric = (stCode, isBoss) => {
  const gen = [];

  // ---- FAMILY A (1-1 & BOSS): CIE IGCSE Jun 2018 Paper 1 Q27 (Data Modified!) ----
  // Original had 120 cm³ remaining -> 152 cm³ starting dry air. Modified to fresh volumes!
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
          familyId: 'w1_fam_hot_copper_reverse',
          topic: { en: '1-1 • Reverse Air Volume Calculation Over Hot Copper', zh: '1-1 • 乾空氣通過熾熱銅片後反推起始體積' },
          prompt: {
            en: `Clean, dry air is passed repeatedly over excess hot copper turnings until ALL oxygen (~21% by volume) has reacted. After cooling back to room temperature, the volume of gas remaining is ${vEnd} cm³. What was the STARTING volume of dry air?`,
            zh: `把潔淨乾空氣反覆通過過量熾熱銅片直至所有氧氣（約佔體積 21%）完全反應。冷卻回室溫後，剩餘氣體體積為 ${vEnd} cm³。求乾空氣的「起始體積」：`,
          },
          correct: { en: `${vStart} cm³`, zh: `${vStart} cm³` },
          wrongs: [
            { en: `${Math.round(vEnd * 1.21)} cm³`, zh: `${Math.round(vEnd * 1.21)} cm³` },
            { en: `${Math.round(vEnd / 0.21)} cm³`, zh: `${Math.round(vEnd / 0.21)} cm³` },
            { en: `${vEnd + vO2Trap + 25} cm³`, zh: `${vEnd + vO2Trap + 25} cm³` }
          ],
          exp: {
            en: `Unreacted gas (N₂ + noble gases) makes up 100% − 21% = 79% of starting air! Let starting volume = V: 0.79 × V = ${vEnd} cm³ ➔ V = ${vEnd} ÷ 0.79 = ${vStart} cm³ (Trap: multiplying ${vEnd} × 1.21 is mathematically wrong!).\n📌 Source: Adapted from CIE IGCSE Jun 2018 Paper 1 Q27 (PP 1 Q55 — volume data modified)`,
            zh: `剩餘不反應氣體（氮氣＋貴氣體）佔原乾空氣體積的 100% − 21% = 79%！設起始體積為 V：0.79V = ${vEnd} cm³ ➔ V = ${vEnd} ÷ 0.79 = ${vStart} cm³（小心誤算成 ${vEnd} × 1.21）！\n📌 題源：改編自 CIE IGCSE Jun 2018 Paper 1 Q27（PP 1 Q55，體積數據已改動）`
          }
        })
      );
    });
  }

  // ---- FAMILY B (1-2 & BOSS): HKALE 2007 Paper 1 Q7(a) Solubility Data Treatment (Modified!) ----
  if (stCode === '1-2' || isBoss) {
    [
      [35.0, 62.4, 42.4, '37.0'], // residue = 7.4g, water evap = 20.0g -> 7.4/20 * 100 = 37.0
      [40.0, 73.5, 48.5, '34.0'], // residue = 8.5g, water evap = 25.0g -> 8.5/25 * 100 = 34.0
      [30.0, 69.6, 39.6, '32.0']  // residue = 9.6g, water evap = 30.0g -> 9.6/30 * 100 = 32.0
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
            en: `Mass of dry KCl solute (w₃ − w₁) = ${w3.toFixed(1)} − ${w1.toFixed(1)} = ${mSalt} g. Mass of water evaporated (w₂ − w₃) = ${w2.toFixed(1)} − ${w3.toFixed(1)} = ${mWater} g. Solubility = (${mSalt} ÷ ${mWater}) × 100 = ${ansSol} g per 100 g of water! (Trap ${wrongDivSoln} divides by mass of solution w₂ − w₁ instead of mass of water!).\n📌 Source: Adapted from HKALE 2007 Paper 1 Q7(a) (PP 1 SQ19 — weighing data modified)`,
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
