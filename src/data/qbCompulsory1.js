// src/data/qbCompulsory1.js
// Strictly aligned with HKDSE Chemistry Curriculum & Assessment Guide (2021 onwards)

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

// Bilingual MCQ Factory — stores { en, zh } cleanly so EN / 繁中 / Bilingual switches live!
export const makeBiQ = ({
  id,
  worldId,
  stages = [],
  difficulty = 2,
  isCalc = false,
  diagramId = null,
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
    isCalc,
    diagramId,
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

// ============================================================================
// CURATED STATIC CONCEPTUAL & DIAGRAM QUESTIONS: WORLDS 1 – 6 (TOPICS I – VI)
// ============================================================================
export const RAW_QUESTIONS_W1_TO_W6 = [
  // -------------------- WORLD 1: PLANET EARTH (TOPIC I) --------------------
  {
    id: 'w1_01',
    worldId: 1,
    stages: ['1-1', '1-BOSS'],
    difficulty: 1,
    diagramId: 'diag_air_column',
    topic: { en: '1-1 • Fractional Distillation of Liquid Air', zh: '1-1 • 液態空氣分餾' },
    prompt: {
      en: 'Before air is cooled and compressed into liquid air for fractional distillation, water vapour and carbon dioxide are removed first because they would:',
      zh: '將空氣冷卻及壓縮成液態空氣進行分餾前，必須先除去水汽和二氧化碳，原因是它們在極低溫下會：'
    },
    correct: {
      en: 'Freeze into solids and block the cooling pipes.',
      zh: '凝結成固體並堵塞冷卻管道。'
    },
    wrongs: [
      { en: 'React violently with nitrogen at −200 °C.', zh: '在 −200 °C 下與氮氣發生劇烈反應。' },
      { en: 'Explode under high pressure inside the column.', zh: '在分餾柱高壓環境下發生爆炸。' },
      { en: 'Raise the boiling point of oxygen above 0 °C.', zh: '令氧氣的沸點上升至 0 °C 以上。' }
    ],
    exp: {
      en: 'At −200 °C, H₂O and CO₂ solidify into ice and dry ice, which would clog the narrow pipes of the liquefaction plant.',
      zh: '在 −200 °C 低溫下，H₂O 和 CO₂ 會凝固成冰和乾冰，堵塞液化裝置的管道。'
    }
  },
  {
    id: 'w1_02',
    worldId: 1,
    stages: ['1-1', '1-BOSS'],
    difficulty: 2,
    diagramId: 'diag_air_column',
    topic: { en: '1-1 • Boiling Point Order of Liquid Air', zh: '1-1 • 液態空氣分餾次序' },
    prompt: {
      en: 'Given the boiling points at 1 atm: N₂ (−196 °C), Ar (−186 °C), O₂ (−183 °C). Which gas is collected FIRST at the top of the fractionating column when liquid air is warmed slowly?',
      zh: '已知在 1 atm 下的沸點：N₂ (−196 °C)、Ar (−186 °C)、O₂ (−183 °C)。緩慢升溫分餾液態空氣時，哪種氣體最先在分餾柱頂部收集？'
    },
    correct: { en: 'Nitrogen N₂(g)', zh: '氮氣 N₂(g)' },
    wrongs: [
      { en: 'Oxygen O₂(g)', zh: '氧氣 O₂(g)' },
      { en: 'Argon Ar(g)', zh: '氬氣 Ar(g)' },
      { en: 'Hydrogen H₂(g)', zh: '氫氣 H₂(g)' }
    ],
    exp: {
      en: '−196 °C is the lowest boiling point, so nitrogen boils off first at the cooler top of the fractionating column.',
      zh: '−196 °C 沸點最低，因此氮氣最先汽化並在溫度較低的分餾柱頂部收集。'
    }
  },
  {
    id: 'w1_03',
    worldId: 1,
    stages: ['1-2', '1-BOSS'],
    difficulty: 1,
    topic: { en: '1-2 • Physical Separation of Sea Water', zh: '1-2 • 海水的物理分離方法' },
    prompt: {
      en: 'Which experimental method should be used to obtain PURE water from filtered sea water in the school laboratory?',
      zh: '在學校實驗室中，應採用哪種實驗方法從已過濾的海水中提取「純水」？'
    },
    correct: { en: 'Distillation', zh: '蒸餾法' },
    wrongs: [
      { en: 'Crystallisation', zh: '結晶法' },
      { en: 'Evaporation to dryness', zh: '蒸發至乾' },
      { en: 'Filtration with fine filter paper', zh: '用幼細濾紙過濾' }
    ],
    exp: {
      en: 'Distillation boils water into steam and condenses it back into pure liquid water, leaving dissolved salts behind.',
      zh: '蒸餾法將水汽化為水蒸汽再冷凝成純液態水，把溶解的鹽分留在燒瓶內；結晶或蒸發只能取得食鹽固體。'
    }
  },
  {
    id: 'w1_04',
    worldId: 1,
    stages: ['1-2', '1-BOSS'],
    difficulty: 3,
    topic: { en: '1-2 • Silver Nitrate Test for Chloride', zh: '1-2 • 氯離子的酸化硝酸銀測試' },
    prompt: {
      en: 'When testing an aqueous sample for chloride ions using AgNO₃(aq), why MUST excess dilute nitric acid HNO₃(aq) be added?',
      zh: '用 AgNO₃(aq) 測試水樣本是否含氯離子時，為何必須加入「過量稀硝酸 HNO₃(aq)」？'
    },
    correct: {
      en: 'To remove interfering ions such as CO₃²⁻(aq) or SO₃²⁻(aq) that also form white precipitates with Ag⁺(aq).',
      zh: '除去 CO₃²⁻(aq) 或 SO₃²⁻(aq) 等同樣會與 Ag⁺(aq) 生成白色沉澱的干擾離子。'
    },
    wrongs: [
      { en: 'To oxidise Cl⁻(aq) ions into greenish-yellow Cl₂(g).', zh: '把 Cl⁻(aq) 氧化成黃綠色的氯氣 Cl₂(g)。' },
      { en: 'To help AgCl(s) dissolve completely into a clear solution.', zh: '幫助 AgCl(s) 完全溶解成清澈溶液。' },
      { en: 'Dilute HCl(aq) can replace dilute HNO₃(aq) for the same purpose.', zh: '可用稀鹽酸 HCl(aq) 代替稀硝酸以達致相同效果。' }
    ],
    exp: {
      en: 'Ag₂CO₃(s) and Ag₂SO₃(s) are also white precipitates, but they dissolve in dilute HNO₃(aq) whereas AgCl(s) does not. Using HCl(aq) would introduce Cl⁻ ions!',
      zh: 'Ag₂CO₃ 和 Ag₂SO₃ 同為白色沉澱，但會溶於稀硝酸，而 AgCl(s) 不溶於稀硝酸；若改用稀鹽酸則會自行引入 Cl⁻ 離子導致實驗無效！'
    }
  },
  {
    id: 'w1_05',
    worldId: 1,
    stages: ['1-2', '1-BOSS'],
    difficulty: 3,
    topic: { en: '1-2 • Presence vs Purity of Water', zh: '1-2 • 測試含水 vs 證實純水' },
    prompt: {
      en: 'A colourless liquid turns dry cobalt(II) chloride paper from blue to pink. Which deduction is valid?',
      zh: '某無色液體令乾氯化鈷(II) 試紙由藍色變成粉紅色。下列哪項推論正確？'
    },
    correct: {
      en: 'The liquid contains water, but its boiling point must be measured to check if it is pure water.',
      zh: '該液體含有水，但必須測定其沸點（是否精確為 100 °C）才能判斷是否純水。'
    },
    wrongs: [
      { en: 'The liquid must be 100% pure distilled water.', zh: '該液體必定是 100% 純蒸餾水。' },
      { en: 'The liquid contains chloride ions Cl⁻(aq).', zh: '該液體必定含有氯離子 Cl⁻(aq)。' },
      { en: 'The liquid cannot be an aqueous salt solution.', zh: '該液體不可能是鹽類的水溶液。' }
    ],
    exp: {
      en: 'Dry CoCl₂ paper (or white anhydrous CuSO₄ turning blue) only tests for the PRESENCE of water; any aqueous solution gives a positive test.',
      zh: '乾氯化鈷試紙（或白色無水硫酸銅變藍）只能測試「是否含水」，任何水溶液均呈陽性反應。'
    }
  },
  {
    id: 'w1_06',
    worldId: 1,
    stages: ['1-3', '1-BOSS'],
    difficulty: 2,
    topic: { en: '1-3 • Calcium Carbonate Cycle & Excess CO₂', zh: '1-3 • 碳酸鈣循環與過量 CO₂ 觀察' },
    prompt: {
      en: 'Carbon dioxide gas is bubbled continuously into clear limewater Ca(OH)₂(aq) until in EXCESS. What is observed?',
      zh: '把二氧化碳氣體持續通入清澈石灰水 Ca(OH)₂(aq) 直至「過量」，會有甚麼觀察？'
    },
    correct: {
      en: 'The solution turns milky first, then becomes clear/colourless again.',
      zh: '溶液先變乳濁，隨後重新溶解變回清澈無色。'
    },
    wrongs: [
      { en: 'A permanent white precipitate remains unchanged.', zh: '產生永久不變的乳白色沉澱。' },
      { en: 'The solution stays colourless throughout with effervescence.', zh: '溶液全程保持無色並產生氣泡。' },
      { en: 'A brick-red precipitate is formed.', zh: '生成磚紅色沉澱。' }
    ],
    exp: {
      en: 'Insoluble white CaCO₃(s) forms first (milky), then reacts with excess CO₂(g) + H₂O(l) to form soluble Ca(HCO₃)₂(aq).',
      zh: '起初生成難溶白色 CaCO₃(s) 令溶液變乳濁；繼續通入過量 CO₂(g) 會生成可溶於水的 Ca(HCO₃)₂(aq) 而變回清澈。'
    }
  },
  {
    id: 'w1_07',
    worldId: 1,
    stages: ['1-3', '1-BOSS'],
    difficulty: 1,
    topic: { en: '1-3 • Flame Test for Calcium Compounds', zh: '1-3 • 鈣化合物的焰色試驗' },
    prompt: {
      en: 'A clean platinum wire moistened with concentrated HCl(aq) is dipped into crushed marble (CaCO₃) and heated in a non-luminous Bunsen flame. What flame colour is seen?',
      zh: '把蘸有濃鹽酸的潔淨鉑絲沾上大理石粉末（CaCO₃）並置於本生燈無光焰中加熱，會觀察到甚麼焰色？'
    },
    correct: { en: 'Brick-red', zh: '磚紅色' },
    wrongs: [
      { en: 'Golden-yellow', zh: '金黃色' },
      { en: 'Lilac', zh: '淡紫色' },
      { en: 'Bluish-green', zh: '藍綠色' }
    ],
    exp: {
      en: 'Calcium ions (Ca²⁺) give a brick-red flame (Na⁺ = golden-yellow, K⁺ = lilac, Cu²⁺ = bluish-green).',
      zh: '鈣離子（Ca²⁺）呈磚紅色焰色（Na⁺ 為金黃色、K⁺ 為淡紫色、Cu²⁺ 為藍綠色）。'
    }
  },

  // -------------------- WORLD 2: MICROSCOPIC WORLD I (TOPIC II) --------------------
  {
    id: 'w2_01',
    worldId: 2,
    stages: ['2-1', '2-BOSS'],
    difficulty: 2,
    topic: { en: '2-1 • Isotopic Anions Comparison', zh: '2-1 • 同位素陰離子比較' },
    prompt: {
      en: 'Which statements comparing ³⁵Cl⁻ and ³⁷Cl⁻ ions are correct?\n(1) Both have the electronic arrangement 2,8,8.\n(2) ³⁷Cl⁻ has 2 more neutrons than ³⁵Cl⁻.\n(3) They have different chemical properties.',
      zh: '下列哪些比較 ³⁵Cl⁻ 與 ³⁷Cl⁻ 離子的陳述正確？\n(1) 兩者的電子排佈均為 2,8,8。\n(2) ³⁷Cl⁻ 比 ³⁵Cl⁻ 多 2 粒中子。\n(3) 兩者具有不同的化學性質。'
    },
    correct: { en: '(1) and (2) only', zh: '只有 (1) 和 (2)' },
    wrongs: [
      { en: '(1) and (3) only', zh: '只有 (1) 和 (3)' },
      { en: '(2) and (3) only', zh: '只有 (2) 和 (3)' },
      { en: '(1), (2) and (3)', zh: '(1)、(2) 和 (3)' }
    ],
    exp: {
      en: 'Both Cl⁻ ions have 17 protons and 18 electrons (2,8,8), giving identical chemical properties. Neutrons: (37−17)=20 vs (35−17)=18.',
      zh: '兩種 Cl⁻ 離子均含 17 粒質子及 18 粒電子（2,8,8），故化學性質完全相同；中子數分別為 20 及 18（相差 2 粒）。'
    }
  },
  {
    id: 'w2_02',
    worldId: 2,
    stages: ['2-1', '2-2', '2-BOSS'],
    difficulty: 2,
    topic: { en: '2-1 • Stability of Noble Gases (Duplet Trap)', zh: '2-1 • 貴氣體穩定性（氦二隅體陷阱）' },
    prompt: {
      en: 'Which of the following statements concerning Group 0 elements is ALWAYS true?',
      zh: '下列哪項有關第 0 族貴氣體元素的陳述必定正確？'
    },
    correct: {
      en: 'Their atoms have completely filled outermost electron shells (duplet for He, octet for others).',
      zh: '它們的原子具有完全填滿（或穩定八隅體／氦為二隅體）的最外電子層。'
    },
    wrongs: [
      { en: 'All Group 0 atoms possess 8 electrons in their outermost shells.', zh: '所有第 0 族原子的最外層均有 8 粒電子。' },
      { en: 'They exist as diatomic molecules at room temperature and pressure.', zh: '它們在常溫常壓下以雙原子分子形式存在。' },
      { en: 'Their reactivity increases rapidly down the group.', zh: '它們的化學活性沿族向下迅速遞增。' }
    ],
    exp: {
      en: 'Helium (Z = 2) has only 2 outermost electrons (duplet), not 8! Noble gases exist as monoatomic molecules.',
      zh: '氦（Z = 2）最外層只有 2 粒電子（二隅體而非 8 粒），且貴氣體均為單原子分子。'
    }
  },
  {
    id: 'w2_03',
    worldId: 2,
    stages: ['2-2', '2-BOSS'],
    difficulty: 2,
    topic: { en: '2-2 • Predicting Unfamiliar Group II Element (Sr)', zh: '2-2 • 預測陌生第 II 族元素（鍶 Sr）性質' },
    prompt: {
      en: 'Strontium (Sr) lies below calcium in Group II of the Periodic Table. Which prediction about strontium is INCORRECT?',
      zh: '鍶（Sr）在週期表第 II 族位於鈣的下方。下列哪項關於鍶的預測「不正確」？'
    },
    correct: {
      en: 'Strontium is less reactive towards cold water than calcium.',
      zh: '鍶與冷水反應的活性低於鈣。'
    },
    wrongs: [
      { en: 'Strontium reacts with chlorine to form an ionic solid SrCl₂.', zh: '鍶與氯反應生成離子固體 SrCl₂。' },
      { en: 'Strontium atoms have 2 electrons in their outermost shell.', zh: '鍶原子的最外電子層有 2 粒電子。' },
      { en: 'Strontium reacts with dilute hydrochloric acid to release H₂(g).', zh: '鍶與稀鹽酸反應釋出氫氣 H₂(g)。' }
    ],
    exp: {
      en: 'Reactivity of Group II metals INCREASES down the group (Be < Mg < Ca < Sr < Ba), so Sr reacts MORE vigorously with water than Ca.',
      zh: '第 II 族金屬活性沿族向下遞增（Mg < Ca < Sr < Ba），因此鍶與冷水的反應比鈣更劇烈。'
    }
  },
  {
    id: 'w2_04',
    worldId: 2,
    stages: ['2-2', '2-3', '2-BOSS'],
    difficulty: 3,
    diagramId: 'diag_ion_migration',
    topic: { en: '2-2 • Acidified KMnO₄(aq) Ion Migration', zh: '2-2 • 酸化 KMnO₄(aq) 離子遷移實驗' },
    prompt: {
      en: 'A drop of acidified KMnO₄(aq) is placed at the centre of filter paper moistened with Na₂SO₄(aq). After switching on the d.c. supply, a purple spot moves towards the positive electrode while no coloured spot moves towards the negative electrode. Why?',
      zh: '在沾有 Na₂SO₄(aq) 的濾紙中央滴上一滴酸化 KMnO₄(aq) 並接通直流電後，紫色斑點移向正極，負極方向卻沒有出現有色斑點。原因是：'
    },
    correct: {
      en: 'K⁺(aq) and H⁺(aq) ions DO migrate towards the negative electrode, but both cations are colourless.',
      zh: 'K⁺(aq) 和 H⁺(aq) 陽離子同樣有移向負極，但兩種離子均為無色。'
    },
    wrongs: [
      { en: 'No positive ions exist in acidified KMnO₄(aq).', zh: '酸化 KMnO₄(aq) 中沒有任何正離子存在。' },
      { en: 'Positive ions are too heavy to migrate across moist filter paper.', zh: '正離子質量太大，無法在濕濾紙上移動。' },
      { en: 'Purple MnO₄⁻(aq) carries a positive charge.', zh: '紫色的 MnO₄⁻(aq) 離子帶正電荷。' }
    ],
    exp: {
      en: 'Purple MnO₄⁻(aq) anions migrate to (+), while colourless K⁺(aq), H⁺(aq), and Na⁺(aq) cations migrate invisibly to (−).',
      zh: '紫色陰離子 MnO₄⁻(aq) 移向正極 (+)，而無色的陽離子 K⁺(aq)、H⁺(aq) 及 Na⁺(aq) 則移向負極 (−)，只是肉眼看不見顏色。'
    }
  },
  {
    id: 'w2_05',
    worldId: 2,
    stages: ['2-3', '2-BOSS'],
    difficulty: 1,
    topic: { en: '2-3 • Metallic Bonding & Malleability', zh: '2-3 • 金屬鍵與展性／延性' },
    prompt: {
      en: 'Why are pure metals malleable and ductile whereas giant ionic crystals are brittle?',
      zh: '為何純金屬具展性和延性，而巨型離子晶體卻十分脆弱易碎？'
    },
    correct: {
      en: 'Layers of metal cations can slide over one another while still held together by non-directional attraction to delocalised electrons.',
      zh: '金屬陽離子層受力滑動移位後，仍被無方向性的離域電子海靜電引力緊密維繫。'
    },
    wrongs: [
      { en: 'Metals consist of soft covalent molecules held by weak van der Waals’ forces.', zh: '金屬由微弱范德華力維繫的柔軟共價分子組成。' },
      { en: 'Delocalised electrons repel metal cations so layers never touch.', zh: '離域電子排斥金屬陽離子令各層永不接觸。' },
      { en: 'Ionic crystals break covalent bonds when hammered.', zh: '敲擊離子晶體時會斷裂共價鍵。' }
    ],
    exp: {
      en: 'In metals, sliding cation layers stay bonded via the mobile sea of delocalised electrons; in ionic lattices, shifting brings like-charged ions adjacent, causing strong repulsion and cleavage.',
      zh: '金屬離子層滑動時仍受離域電子吸引；相反離子晶格移位會令同號離子相對並產生強烈排斥而碎裂。'
    }
  },
  {
    id: 'w2_06',
    worldId: 2,
    stages: ['2-4', '2-BOSS'],
    difficulty: 3,
    diagramId: 'diag_nh4_dative',
    topic: { en: '2-4 • Triple Bonding Types in NH₄Cl(s)', zh: '2-4 • 固態氯化銨 NH₄Cl(s) 的化學鍵' },
    prompt: {
      en: 'Which types of chemical bonds coexist inside solid ammonium chloride NH₄Cl(s)?\n(1) Ionic bond\n(2) Ordinary covalent bond\n(3) Dative covalent bond',
      zh: '固態氯化銨 NH₄Cl(s) 內同時存在下列哪些化學鍵？\n(1) 離子鍵\n(2) 普通共價鍵\n(3) 配位共價鍵'
    },
    correct: { en: '(1), (2) and (3)', zh: '(1)、(2) 和 (3) 皆有' },
    wrongs: [
      { en: '(1) and (2) only', zh: '只有 (1) 和 (2)' },
      { en: '(2) and (3) only', zh: '只有 (2) 和 (3)' },
      { en: '(1) and (3) only', zh: '只有 (1) 和 (3)' }
    ],
    exp: {
      en: 'NH₄Cl(s) has ionic bonds between NH₄⁺ and Cl⁻ ions; inside each NH₄⁺ ion, N forms 3 ordinary N–H covalent bonds and 1 dative covalent bond (H₃N➔H⁺).',
      zh: 'NH₄⁺ 與 Cl⁻ 之間為離子鍵；而 NH₄⁺ 內部含有 3 條普通 N–H 共價鍵及 1 條由 N 孤電子對提供給 H⁺ 的配位共價鍵。'
    }
  },
  {
    id: 'w2_07',
    worldId: 2,
    stages: ['2-4', '2-BOSS'],
    difficulty: 2,
    topic: { en: '2-4 • Formula Mass vs Relative Molecular Mass', zh: '2-4 • 式量與相對分子質量的區分' },
    prompt: {
      en: 'For which of the following substances is the term "relative molecular mass" INAPPROPRIATE (so "formula mass" must be used instead)?',
      zh: '對於下列哪種物質，使用「相對分子質量」一詞並不恰當（必須改稱「式量」）？'
    },
    correct: { en: 'Magnesium chloride MgCl₂(s)', zh: '氯化鎂 MgCl₂(s)' },
    wrongs: [
      { en: 'Carbon dioxide CO₂(g)', zh: '二氧化碳 CO₂(g)' },
      { en: 'Iodine I₂(s)', zh: '碘 I₂(s)' },
      { en: 'Ammonia NH₃(g)', zh: '氨 NH₃(g)' }
    ],
    exp: {
      en: 'MgCl₂ has a giant ionic structure containing Mg²⁺ and Cl⁻ ions with NO discrete molecules, so only "formula mass" applies.',
      zh: 'MgCl₂ 屬於巨型離子結構，由離子組成而無獨立分子，故只能使用「式量（formula mass）」。'
    }
  },
  {
    id: 'w2_08',
    worldId: 2,
    stages: ['2-5', '2-BOSS'],
    difficulty: 3,
    diagramId: 'diag_molten_pbbr2',
    topic: { en: '2-5 • Pure HCl(g) vs Aqueous HCl(aq) Conductivity', zh: '2-5 • 純氣態／液態 HCl 與水溶液導電陷阱' },
    prompt: {
      en: 'Compound X has a boiling point of −85 °C. Pure X does NOT conduct electricity, yet dissolving X in water gives a solution that conducts electricity well. X could be:',
      zh: '化合物 X 的沸點為 −85 °C。純淨的 X 不導電，但把 X 溶於水後所得溶液能良好導電。X 可能是：'
    },
    correct: { en: 'Hydrogen chloride HCl', zh: '氯化氫 HCl' },
    wrongs: [
      { en: 'Lead(II) bromide PbBr₂', zh: '溴化鉛(II) PbBr₂' },
      { en: 'Silicon dioxide SiO₂', zh: '二氧化硅 SiO₂' },
      { en: 'Ethanol CH₃CH₂OH', zh: '乙醇 CH₃CH₂OH' }
    ],
    exp: {
      en: 'Pure HCl has a simple molecular structure (low b.p. −85 °C, neutral molecules only); in water it ionises completely into mobile H⁺(aq) and Cl⁻(aq) ions!',
      zh: '純 HCl 為簡單分子結構（低沸點、僅含中性分子故不導電）；溶於水時電離出自由流動的 H⁺(aq) 及 Cl⁻(aq) 而導電！乙醇溶於水仍不電離。'
    }
  },
  {
    id: 'w2_09',
    worldId: 2,
    stages: ['2-5', '2-BOSS'],
    difficulty: 2,
    topic: { en: '2-5 • Giant Covalent Structures (Graphite vs Quartz)', zh: '2-5 • 巨型共價結構（石墨 vs 石英）' },
    prompt: {
      en: 'Why can graphite be used as a dry lubricant and an electrode, whereas quartz (SiO₂) cannot?',
      zh: '為何石墨既可作乾潤滑劑又可作電極，而石英（SiO₂）卻不能？'
    },
    correct: {
      en: 'Graphite has weak van der Waals’ forces between hexagonal carbon layers AND delocalised electrons along the layers.',
      zh: '石墨的六角形碳原子層之間只有微弱范德華力（易滑動），且層內含有離域電子導電。'
    },
    wrongs: [
      { en: 'Graphite has a simple molecular structure with mobile carbon ions.', zh: '石墨屬於簡單分子結構並含有自由流動的碳離子。' },
      { en: 'Quartz conducts electricity only when molten.', zh: '石英在熔融狀態下便能導電。' },
      { en: 'C–C covalent bonds inside graphite layers are weaker than van der Waals’ forces.', zh: '石墨層內的 C–C 共價鍵比范德華力更弱。' }
    ],
    exp: {
      en: 'Each C atom in graphite uses 3 outer e⁻ for strong covalent bonds within layers, leaving 1 delocalised e⁻ per C atom to conduct along layers; weak van der Waals’ forces between layers let them slide.',
      zh: '石墨每個碳原子用 3 粒電子成鍵，剩餘 1 粒離域電子沿層導電，而層與層之間僅靠微弱范德華力維繫，故可滑動作潤滑劑。'
    }
  },

  // -------------------- WORLD 3: METALS (TOPIC III) --------------------
  {
    id: 'w3_01',
    worldId: 3,
    stages: ['3-1', '3-BOSS'],
    difficulty: 1,
    topic: { en: '3-1 • Metal Extraction & Historical Discovery', zh: '3-1 • 金屬提取方法與人類發現先後' },
    prompt: {
      en: 'Why was aluminium used widely much later in human history than copper and iron, despite aluminium being the most abundant metal in the Earth’s crust?',
      zh: '儘管鋁是地殼中含量最豐富的金屬，為何人類廣泛使用鋁的年代卻遠比銅和鐵遲？'
    },
    correct: {
      en: 'Aluminium is high in the reactivity series and its ore requires electrolysis of the molten oxide rather than carbon reduction.',
      zh: '鋁在活性序位置很高，其礦石無法用碳還原，必須待電力普及後以電解熔融氧化物提取。'
    },
    wrongs: [
      { en: 'Aluminium oxide decomposes spontaneously at room temperature.', zh: '氧化鋁在室溫下會自發分解。' },
      { en: 'Aluminium is denser and rusts faster than iron in moist air.', zh: '鋁的密度比鐵高，且在潮濕空氣中生鏽更快。' },
      { en: 'Aluminium occurs solely as native free metal deep underground.', zh: '鋁只以游離態純金屬形式深藏地底。' }
    ],
    exp: {
      en: 'More reactive metals form more stable ores that are harder to reduce; extracting Al requires electrolysis of molten Al₂O₃.',
      zh: '金屬越活潑，其化合物越穩定、越難提取；鋁必須靠電解熔融氧化鋁提取。'
    }
  },
  {
    id: 'w3_02',
    worldId: 3,
    stages: ['3-2', '3-BOSS'],
    difficulty: 2,
    topic: { en: '3-2 • Reaction of Metals with Steam', zh: '3-2 • 金屬與水蒸汽的反應產物' },
    prompt: {
      en: 'When steam is passed over strongly heated magnesium ribbon, an intense white light is seen. What are the products of this reaction?',
      zh: '把水蒸汽通過強熱中的鎂帶時會發出耀眼白光，該反應的生成物是甚麼？'
    },
    correct: { en: 'Magnesium oxide MgO(s) and hydrogen H₂(g)', zh: '氧化鎂 MgO(s) 和氫氣 H₂(g)' },
    wrongs: [
      { en: 'Magnesium hydroxide Mg(OH)₂(s) and hydrogen H₂(g)', zh: '氫氧化鎂 Mg(OH)₂(s) 和氫氣 H₂(g)' },
      { en: 'Magnesium oxide MgO(s) and oxygen O₂(g)', zh: '氧化鎂 MgO(s) 和氧氣 O₂(g)' },
      { en: 'Magnesium hydride MgH₂(s) and oxygen O₂(g)', zh: '氫化鎂 MgH₂(s) 和氧氣 O₂(g)' }
    ],
    exp: {
      en: 'Mg(s) + H₂O(g) ➔ MgO(s) + H₂(g). Metals (Mg, Zn, Fe) reacting with STEAM always form the metal OXIDE, not hydroxide!',
      zh: '方程式為 Mg(s) + H₂O(g) ➔ MgO(s) + H₂(g)；鎂、鋅、鐵與「水蒸汽」反應均生成金屬氧化物而非氫氧化物！'
    }
  },
  {
    id: 'w3_03',
    worldId: 3,
    stages: ['3-2', '3-BOSS'],
    difficulty: 3,
    topic: { en: '3-2 • Sodium Added to CuSO₄(aq) Trap', zh: '3-2 • 金屬鈉放入硫酸銅溶液陷阱' },
    prompt: {
      en: 'A small piece of sodium metal is dropped into aqueous copper(II) sulphate solution. Which observation is EXPECTED?',
      zh: '把一小塊金屬鈉放入硫酸銅(II) 水溶液中，會觀察到下列哪項現象？'
    },
    correct: {
      en: 'Sodium melts into a silvery ball, hisses with colourless gas bubbles, and a blue precipitate forms.',
      zh: '鈉熔化成銀色小球在水面游動並釋出無色氣泡，溶液中生成藍色沉澱。'
    },
    wrongs: [
      { en: 'A reddish-brown solid of metallic copper coats the sodium.', zh: '有紅棕色的金屬銅固體在鈉表面析出。' },
      { en: 'Sodium sinks to the bottom with no gas evolved.', zh: '鈉沉入杯底且沒有氣體釋出。' },
      { en: 'A brick-red precipitate of copper(I) oxide is formed.', zh: '生成磚紅色的氧化銅(I) 沉澱。' }
    ],
    exp: {
      en: '2Na(s) + 2H₂O(l) ➔ 2NaOH(aq) + H₂(g), followed by Cu²⁺(aq) + 2OH⁻(aq) ➔ Cu(OH)₂(s) (blue precipitate). No Cu metal is displaced!',
      zh: '鈉先與水劇烈反應生成 H₂(g) 及 NaOH(aq)，生成的 OH⁻(aq) 再與 Cu²⁺(aq) 生成藍色 Cu(OH)₂(s) 沉澱，不會置換出金屬銅！'
    }
  },
  {
    id: 'w3_04',
    worldId: 3,
    stages: ['3-3', '3-BOSS'],
    difficulty: 2,
    topic: { en: '3-3 • Ferroxyl Rust Indicator Observations', zh: '3-3 • 鐵鏽指示劑觀察與原理' },
    prompt: {
      en: 'An iron nail wrapped partly with a copper strip is placed in warm gel containing rust indicator (potassium hexacyanoferrate(III) + phenolphthalein). What happens?',
      zh: '把部分纏有銅片的鐵釘放入含鐵鏽指示劑（六氰合鐵(III)酸鉀 ＋ 酚酞）的溫熱凝膠中，會有何觀察？'
    },
    correct: {
      en: 'Iron rusts faster; blue colour appears around the exposed iron nail while pink colour appears near the copper strip.',
      zh: '鐵釘加速生鏽；外露鐵釘附近呈藍色，而銅片附近則呈粉紅色。'
    },
    wrongs: [
      { en: 'Copper protects iron sacrificially so no blue colour appears.', zh: '銅提供犧牲性保護，因此不會出現藍色。' },
      { en: 'Pink colour appears at the rusting iron tip due to Fe²⁺(aq).', zh: '生鏽鐵釘尖因釋出 Fe²⁺(aq) 而呈粉紅色。' },
      { en: 'Blue colour appears around the copper strip due to Cu²⁺(aq).', zh: '銅片附近因釋出 Cu²⁺(aq) 而呈藍色。' }
    ],
    exp: {
      en: 'Fe is more reactive than Cu, so Fe loses e⁻ faster to form Fe²⁺(aq) (turns K₃[Fe(CN)₆] BLUE); at Cu, O₂ + H₂O + e⁻ forms OH⁻(aq) (turns phenolphthalein PINK).',
      zh: '鐵比銅活潑，鐵加速失去電子生成 Fe²⁺(aq)（遇 K₃[Fe(CN)₆] 變藍）；電子流向銅片令氧和水還原出 OH⁻(aq)（遇酚酞變粉紅）。'
    }
  },
  {
    id: 'w3_05',
    worldId: 3,
    stages: ['3-3', '3-BOSS'],
    difficulty: 3,
    topic: { en: '3-3 • Anodisation of Aluminium', zh: '3-3 • 鋁的陽極電鍍（氧化）' },
    prompt: {
      en: 'Which statements about the anodisation of an aluminium object are correct?\n(1) The aluminium object is connected to the positive (+) terminal of the d.c. power supply.\n(2) It thickens the protective Al₂O₃ surface layer to enhance corrosion resistance.\n(3) It increases the electrical conductivity and tensile strength of the aluminium object.',
      zh: '下列哪些有關鋁物件「陽極電鍍」的陳述正確？\n(1) 鋁物件須接駁直流電源的正極 (+)。\n(2) 此過程加厚表面的 Al₂O₃ 氧化層以增強抗腐蝕能力（並易於染色）。\n(3) 此過程能提升鋁物件的導電性及抗拉強度。'
    },
    correct: { en: '(1) and (2) only', zh: '只有 (1) 和 (2)' },
    wrongs: [
      { en: '(1) and (3) only', zh: '只有 (1) 和 (3)' },
      { en: '(2) and (3) only', zh: '只有 (2) 和 (3)' },
      { en: '(1), (2) and (3)', zh: '(1)、(2) 和 (3)' }
    ],
    exp: {
      en: 'Al₂O₃ is an electrical insulator! Thickening the Al₂O₃ layer enhances corrosion resistance and allows dyeing, NOT conductivity or strength.',
      zh: 'Al₂O₃ 是絕緣體！加厚氧化鋁層只能增強抗腐蝕性及方便染色，並不會增加導電性或金屬強度（加硬需靠製成合金）。'
    }
  },

  // -------------------- WORLD 4: ACIDS AND BASES (TOPIC IV) --------------------
  {
    id: 'w4_01',
    worldId: 4,
    stages: ['4-1', '4-BOSS'],
    difficulty: 1,
    topic: { en: '4-1 • Role of Water & Fizzy Tablet', zh: '4-1 • 水對酸顯現性質的作用' },
    prompt: {
      en: 'An effervescent vitamin C tablet containing solid citric acid and sodium hydrogencarbonate NaHCO₃(s) only fizzes when dropped into water because:',
      zh: '含固態檸檬酸及碳酸氫鈉 NaHCO₃(s) 的水溶片只有在放入水中時才產生氣泡，原因是：'
    },
    correct: {
      en: 'Citric acid molecules ionise in water to produce mobile H⁺(aq) ions which react with HCO₃⁻(aq) to form CO₂(g).',
      zh: '檸檬酸分子在水中電離產生自由流動的 H⁺(aq) 離子，繼而與 HCO₃⁻(aq) 反應釋出 CO₂(g)。'
    },
    wrongs: [
      { en: 'Water acts as an oxidising agent to decompose NaHCO₃(s).', zh: '水作為氧化劑令 NaHCO₃(s) 分解。' },
      { en: 'Solid citric acid is a giant ionic lattice of H⁺ ions.', zh: '固態檸檬酸是由 H⁺ 離子組成的巨型離子晶格。' },
      { en: 'Hydrogen gas H₂(g) is displaced from water.', zh: '反應從水中置換出氫氣 H₂(g)。' }
    ],
    exp: {
      en: 'Acids only exhibit acidic properties in the presence of water, where acid molecules ionise to form H⁺(aq).',
      zh: '酸必須在有水存在下才會電離出 H⁺(aq) 離子並顯現酸性（與碳酸氫根反應釋出二氧化碳）。'
    }
  },
  {
    id: 'w4_02',
    worldId: 4,
    stages: ['4-1', '4-BOSS'],
    difficulty: 3,
    topic: { en: '4-1 • Comparing 0.1 M HCl vs 0.1 M CH₃COOH', zh: '4-1 • 同濃度強酸與弱酸全面比較' },
    prompt: {
      en: 'Compare 25.0 cm³ of 0.10 mol dm⁻³ HCl(aq) with 25.0 cm³ of 0.10 mol dm⁻³ CH₃COOH(aq). Which quantity is IDENTICAL for both solutions?',
      zh: '比較 25.0 cm³ 的 0.10 mol dm⁻³ HCl(aq) 與 25.0 cm³ 的 0.10 mol dm⁻³ CH₃COOH(aq)，下列哪項數值在兩杯溶液中「完全相同」？'
    },
    correct: {
      en: 'Volume of 0.10 mol dm⁻³ NaOH(aq) required for complete neutralisation',
      zh: '完全中和所需 0.10 mol dm⁻³ NaOH(aq) 的體積'
    },
    wrongs: [
      { en: 'pH value of the solution', zh: '溶液的 pH 值' },
      { en: 'Electrical conductivity of the solution', zh: '溶液的導電性' },
      { en: 'Initial rate of reaction with an identical magnesium ribbon', zh: '與相同鎂帶反應的初始速率' }
    ],
    exp: {
      en: 'Both contain 0.00250 mol of monobasic acid, requiring exactly 25.0 cm³ of 0.10 M NaOH(aq). HCl has lower pH, higher conductivity, and faster initial rate.',
      zh: '兩杯均含 0.00250 mol 一元酸，完全中和均需 25.0 cm³ 的 0.10 M NaOH(aq)；惟強酸 HCl 的 pH 較低、導電性較高且初始反應速率較快。'
    }
  },
  {
    id: 'w4_03',
    worldId: 4,
    stages: ['4-2', '4-BOSS'],
    difficulty: 3,
    topic: { en: '4-2 • Distinguishing Metal Cations with NH₃(aq) / NaOH(aq)', zh: '4-2 • 用氫氧化鈉及氨水鑑別金屬陽離子' },
    prompt: {
      en: 'Adding dilute NH₃(aq) dropwise to colourless solution Y gives a white precipitate that REDISSOLVES in excess NH₃(aq) to form a colourless solution. Solution Y contains:',
      zh: '向無色溶液 Y 逐滴加入稀氨水 NH₃(aq) 時生成白色沉澱，加入「過量」稀氨水後沉澱重新溶解成無色溶液。溶液 Y 含有：'
    },
    correct: { en: 'Zn²⁺(aq)', zh: '鋅離子 Zn²⁺(aq)' },
    wrongs: [
      { en: 'Al³⁺(aq)', zh: '鋁離子 Al³⁺(aq)' },
      { en: 'Pb²⁺(aq)', zh: '鉛(II) 離子 Pb²⁺(aq)' },
      { en: 'Mg²⁺(aq)', zh: '鎂離子 Mg²⁺(aq)' }
    ],
    exp: {
      en: 'Al(OH)₃, Zn(OH)₂, and Pb(OH)₂ all dissolve in excess NaOH(aq), ONLY Zn(OH)₂ dissolves in excess NH₃(aq) among the white precipitates!',
      zh: 'Al(OH)₃、Zn(OH)₂ 及 Pb(OH)₂ 雖均溶於過量 NaOH(aq)，但三種白色沉澱中只有 Zn(OH)₂ 能溶於過量 NH₃(aq)！'
    }
  },
  {
    id: 'w4_04',
    worldId: 4,
    stages: ['4-2', '4-BOSS'],
    difficulty: 2,
    topic: { en: '4-2 • Preparation of Insoluble Salt PbSO₄(s)', zh: '4-2 • 難溶鹽硫酸鉛(II) 的製備方法' },
    prompt: {
      en: 'Which pair of reagents is best for preparing a pure, dry sample of insoluble lead(II) sulphate PbSO₄(s) in one precipitation step?',
      zh: '在實驗室以沉澱法一步製備純淨乾燥的難溶鹽硫酸鉛(II) PbSO₄(s)，應選用哪對試劑？'
    },
    correct: {
      en: 'Lead(II) nitrate solution Pb(NO₃)₂(aq) + Sodium sulphate solution Na₂SO₄(aq)',
      zh: '硝酸鉛(II) 溶液 Pb(NO₃)₂(aq) ＋ 硫酸鈉溶液 Na₂SO₄(aq)'
    },
    wrongs: [
      { en: 'Solid lead(II) carbonate PbCO₃(s) + Dilute sulphuric acid H₂SO₄(aq)', zh: '固態碳酸鉛(II) PbCO₃(s) ＋ 稀硫酸 H₂SO₄(aq)' },
      { en: 'Lead metal foil Pb(s) + Dilute sulphuric acid H₂SO₄(aq)', zh: '鉛金屬片 Pb(s) ＋ 稀硫酸 H₂SO₄(aq)' },
      { en: 'Solid lead(II) chloride PbCl₂(s) + Sodium sulphate solution Na₂SO₄(aq)', zh: '固態氯化鉛(II) PbCl₂(s) ＋ 硫酸鈉溶液 Na₂SO₄(aq)' }
    ],
    exp: {
      en: 'Mixing TWO SOLUBLE solutions (all nitrates are soluble!) avoids the coating effect where insoluble PbSO₄ coats unreacted PbCO₃ or Pb.',
      zh: '沉澱法製備難溶鹽必須混合「兩種可溶溶液」（所有硝酸鹽均溶於水），否則難溶 PbSO₄ 會包覆固態 PbCO₃ 或 Pb 表面令反應停止！'
    }
  },
  {
    id: 'w4_05',
    worldId: 4,
    stages: ['4-3', '4-BOSS'],
    difficulty: 2,
    topic: { en: '4-3 • Volumetric Titration Rinsing & Indicator', zh: '4-3 • 滴定儀器洗濯與指示劑選擇' },
    prompt: {
      en: 'In titrating 25.0 cm³ of CH₃COOH(aq) (in a conical flask) against standard NaOH(aq) (in a burette), which procedure & indicator combination is CORRECT?',
      zh: '以滴定管內的標準 NaOH(aq) 滴定錐形瓶內 25.0 cm³ 的 CH₃COOH(aq) 時，下列哪項洗濯步驟及指示劑組合正確？'
    },
    correct: {
      en: 'Rinse conical flask with distilled water only; use phenolphthalein as indicator.',
      zh: '錐形瓶只用蒸餾水沖洗；選用酚酞（phenolphthalein）作指示劑。'
    },
    wrongs: [
      { en: 'Rinse conical flask with CH₃COOH(aq); use phenolphthalein as indicator.', zh: '錐形瓶先用水再用 CH₃COOH(aq) 沖洗；選用酚酞作指示劑。' },
      { en: 'Rinse conical flask with distilled water only; use methyl orange as indicator.', zh: '錐形瓶只用蒸餾水沖洗；選用甲基橙（methyl orange）作指示劑。' },
      { en: 'Rinse burette with distilled water only; use litmus solution as indicator.', zh: '滴定管只用蒸餾水沖洗；選用石蕊溶液作指示劑。' }
    ],
    exp: {
      en: 'Conical flasks are rinsed with distilled water ONLY; weak acid (CH₃COOH) vs strong alkali (NaOH) has its sharp pH jump in the alkaline range, requiring phenolphthalein!',
      zh: '錐形瓶只准用蒸餾水洗；弱酸（CH₃COOH）與強鹼（NaOH）滴定的垂直 pH 突躍偏鹼性，必須選用酚酞（不可用甲基橙）！'
    }
  },

  // -------------------- WORLD 5: FOSSIL FUELS & CARBON COMPOUNDS (TOPIC V) --------------------
  {
    id: 'w5_01',
    worldId: 5,
    stages: ['5-1', '5-BOSS'],
    difficulty: 1,
    topic: { en: '5-1 • Gradation of Petroleum Fractions', zh: '5-1 • 石油餾分的性質遞變' },
    prompt: {
      en: 'Comparing fuel oil (higher boiling range) with petrol (lower boiling range) obtained from fractional distillation of petroleum, fuel oil:',
      zh: '比較石油分餾所得的燃油（沸點範圍較高）與汽油（沸點範圍較低），燃油具有下列哪項性質？'
    },
    correct: {
      en: 'Is darker in colour, more viscous, less volatile, and burns with a sootier flame.',
      zh: '顏色較深、黏度較高、揮發性較低，且燃燒時產生較多黑煙。'
    },
    wrongs: [
      { en: 'Contains hydrocarbon molecules with fewer carbon atoms.', zh: '所含碳氫化合物分子的碳原子數目較少。' },
      { en: 'Is more volatile and ignites more easily.', zh: '揮發性較高且更易點燃。' },
      { en: 'Has weaker van der Waals’ forces between its molecules.', zh: '分子之間的范德華力較弱。' }
    ],
    exp: {
      en: 'Higher-boiling fractions have longer carbon chains ➔ stronger van der Waals’ forces ➔ higher viscosity, lower volatility, higher C% (sootier flame).',
      zh: '沸點較高的餾分碳鏈較長 ➔ 分子間范德華力較強 ➔ 黏度較高、較難揮發，且含碳質量百分比高故火焰較多黑煙。'
    }
  },
  {
    id: 'w5_02',
    worldId: 5,
    stages: ['5-1', '5-BOSS'],
    difficulty: 2,
    diagramId: 'diag_cracking',
    topic: { en: '5-1 • Laboratory Cracking Safety & Test', zh: '5-1 • 實驗室催化裂解安全操作與測試' },
    prompt: {
      en: 'In laboratory cracking of medicinal paraffin soaked in mineral wool using hot broken unglazed porcelain, why MUST the delivery tube be removed from the water trough BEFORE stopping heating?',
      zh: '在實驗室以熾熱素瓷片催化裂解礦物棉上的藥用石蠟時，為何停止加熱前「必須先把導管移離水槽」？'
    },
    correct: {
      en: 'To prevent cold water from sucking back into the hot boiling tube and cracking the glass.',
      zh: '防止大氣壓力把冷水倒吸（sucking back）回熾熱的大試管內導致玻璃爆裂。'
    },
    wrongs: [
      { en: 'Because gaseous alkenes dissolve completely in cold water.', zh: '因為生成的氣態烯烴會完全溶於冷水中。' },
      { en: 'To prevent unglazed porcelain from reacting with oxygen.', zh: '防止素瓷片與水中的氧氣發生反應。' },
      { en: 'Because the first tube of gas collected is pure ethene.', zh: '因為最先收集的第一支氣體是高純度乙烯。' }
    ],
    exp: {
      en: 'Cooling contracts the gas inside the hot tube, dropping internal pressure and causing cold water to suck back and shatter the hot glass. (Also discard the first tube as it is mostly displaced air!)',
      zh: '停止加熱後管內氣體冷卻收縮令氣壓急降，若不先移離導管，冷水會倒吸入熱試管令玻璃爆裂（另第一支收集的氣體主要是空氣應棄去）。'
    }
  },
  {
    id: 'w5_03',
    worldId: 5,
    stages: ['5-2', '5-BOSS'],
    difficulty: 2,
    topic: { en: '5-2 • Radical Substitution of Methane + Cl₂', zh: '5-2 • 甲烷與氯的自由基取代反應' },
    prompt: {
      en: 'Which equation represents a PROPAGATION step in the free-radical substitution between methane and chlorine under UV light?',
      zh: '在紫外光下甲烷與氯的自由基取代反應中，下列哪條方程式屬於「傳播步驟（propagation step）」？'
    },
    correct: { en: 'CH₄ + Cl• ➔ •CH₃ + HCl', zh: 'CH₄ + Cl• ➔ •CH₃ + HCl' },
    wrongs: [
      { en: 'Cl₂ ➔ 2Cl•', zh: 'Cl₂ ➔ 2Cl•' },
      { en: '•CH₃ + •CH₃ ➔ C₂H₆', zh: '•CH₃ + •CH₃ ➔ C₂H₆' },
      { en: '•CH₃ + Cl• ➔ CH₃Cl', zh: '•CH₃ + Cl• ➔ CH₃Cl' }
    ],
    exp: {
      en: 'Propagation consumes a radical and generates a new radical (CH₄ + Cl• ➔ •CH₃ + HCl and •CH₃ + Cl₂ ➔ CH₃Cl + Cl•). Cl₂ ➔ 2Cl• is initiation; two radicals combining is termination.',
      zh: '傳播步驟由一個自由基反應並產生另一個新自由基；Cl₂ ➔ 2Cl• 為引發步驟，兩個自由基結合成穩定分子（如微量乙烷 C₂H₆）則為終止步驟。'
    }
  },
  {
    id: 'w5_04',
    worldId: 5,
    stages: ['5-3', '5-BOSS'],
    difficulty: 3,
    topic: { en: '5-3 • Styrene & Perspex Addition Polymerisation', zh: '5-3 • 聚苯乙烯與有機玻璃加成聚合陷阱' },
    prompt: {
      en: 'Which statements about polystyrene —[CH₂–CH(C₆H₅)]ₙ— formed from phenylethene (styrene) are correct?\n(1) The carbon-carbon bonds in the phenyl group (–C₆H₅) do NOT undergo addition polymerisation.\n(2) Polystyrene decolourizes Br₂ (in organic solvent) rapidly in the dark.\n(3) Polystyrene is a mixture of polymer chains with no single fixed molar mass.',
      zh: '下列哪些有關由苯乙烯聚合生成聚苯乙烯 —[CH₂–CH(C₆H₅)]ₙ— 的陳述正確？\n(1) 苯基（–C₆H₅）內的碳碳鍵不會進行加成聚合。\n(2) 聚苯乙烯在黑暗中能令溴（溶於有機溶劑）迅速褪色。\n(3) 聚苯乙烯是由不同鏈長大分子組成的混合物，沒有單一固定摩耳質量。'
    },
    correct: { en: '(1) and (3) only', zh: '只有 (1) 和 (3)' },
    wrongs: [
      { en: '(1) and (2) only', zh: '只有 (1) 和 (2)' },
      { en: '(2) and (3) only', zh: '只有 (2) 和 (3)' },
      { en: '(1), (2) and (3)', zh: '(1)、(2) 和 (3)' }
    ],
    exp: {
      en: 'Only the side-chain C=C opens during addition polymerisation; the aromatic phenyl ring does NOT undergo addition with Br₂ or polymerisation, and polymers have variable chain lengths.',
      zh: '只有乙烯基的 C=C 雙鍵打開聚合；苯環（苯基）不會進行加成聚合亦不會令溴溶液褪色，且聚合物為不同鏈長混合物。'
    }
  },

  // -------------------- WORLD 6: MICROSCOPIC WORLD II (TOPIC VI — NO C60!) --------------------
  {
    id: 'w6_01',
    worldId: 6,
    stages: ['6-1', '6-BOSS'],
    difficulty: 2,
    topic: { en: '6-1 • Non-Octet Molecules & 3D Shapes', zh: '6-1 • 非八隅體分子與三維形狀' },
    prompt: {
      en: 'Which row correctly matches the three-dimensional shape of BF₃, PCl₅, and SF₆?',
      zh: '下列哪一項正確配對非八隅體分子 BF₃、PCl₅ 及 SF₆ 的三維立體形狀？'
    },
    correct: {
      en: 'BF₃: trigonal planar | PCl₅: trigonal bipyramidal | SF₆: octahedral',
      zh: 'BF₃：平面三角形 ｜ PCl₅：三角雙錐體形 ｜ SF₆：八面體形'
    },
    wrongs: [
      { en: 'BF₃: trigonal pyramidal | PCl₅: tetrahedral | SF₆: octahedral', zh: 'BF₃：三角錐體形 ｜ PCl₅：四面體形 ｜ SF₆：八面體形' },
      { en: 'BF₃: trigonal planar | PCl₅: octahedral | SF₆: trigonal bipyramidal', zh: 'BF₃：平面三角形 ｜ PCl₅：八面體形 ｜ SF₆：三角雙錐體形' },
      { en: 'BF₃: V-shaped | PCl₅: trigonal planar | SF₆: tetrahedral', zh: 'BF₃：V 形 ｜ PCl₅：平面三角形 ｜ SF₆：四面體形' }
    ],
    exp: {
      en: 'With zero lone pairs on the central atom: BF₃ (6 outer e⁻, 3 bond pairs) = trigonal planar; PCl₅ (10 outer e⁻) = trigonal bipyramidal; SF₆ (12 outer e⁻) = octahedral.',
      zh: '中心原子均無孤電子對：BF₃（6 粒最外層電子）為平面三角形；PCl₅（10 粒）為三角雙錐體形；SF₆（12 粒）為八面體形。'
    }
  },
  {
    id: 'w6_02',
    worldId: 6,
    stages: ['6-1', '6-BOSS'],
    difficulty: 2,
    topic: { en: '6-1 • Polarity & Electrostatic Jet Deflection', zh: '6-1 • 分子極性與靜電棒液流偏轉測試' },
    prompt: {
      en: 'A thin vertical stream of liquid from a burette is tested with a negatively charged rod. Which liquid stream WILL DEFLECT towards the rod?',
      zh: '把帶負電荷的膠棒移近滴定管流出的幼細液流，下列哪種液體的液流會「受吸引而偏轉」？'
    },
    correct: { en: 'Trichloromethane CHCl₃(l)', zh: '三氯甲烷 CHCl₃(l)' },
    wrongs: [
      { en: 'Tetrachloromethane CCl₄(l)', zh: '四氯甲烷 CCl₄(l)' },
      { en: 'Hexane C₆H₁₄(l)', zh: '己烷 C₆H₁₄(l)' },
      { en: 'Carbon disulphide CS₂(l)', zh: '二硫化碳 CS₂(l)' }
    ],
    exp: {
      en: 'Tetrahedral CHCl₃ is unsymmetrical (1 C–H and 3 C–Cl bonds), so bond polarities do NOT cancel out—making CHCl₃ a polar molecule! Symmetrical CCl₄ and CS₂ are non-polar.',
      zh: '四面體形的 CHCl₃ 因鍵結原子不同而不對稱，鍵極性不能抵消，屬極性分子故液流偏轉；對稱的 CCl₄ 與直線形 CS₂ 均為非極性分子。'
    }
  },
  {
    id: 'w6_03',
    worldId: 6,
    stages: ['6-2', '6-BOSS'],
    difficulty: 3,
    topic: { en: '6-2 • Boiling Points of H₂O, HF and NH₃', zh: '6-2 • H₂O、HF 與 NH₃ 的氫鍵數目與沸點' },
    prompt: {
      en: 'Why does water H₂O (100 °C) have a much higher boiling point than hydrogen fluoride HF (19.5 °C), even though an F atom is more electronegative than an O atom?',
      zh: '儘管氟的電負性高於氧，為何水 H₂O（100 °C）的沸點卻遠高於氟化氫 HF（19.5 °C）？'
    },
    correct: {
      en: 'Each H₂O molecule forms an average of TWO intermolecular hydrogen bonds, whereas each HF molecule forms an average of only ONE.',
      zh: '平均每個 H₂O 分子可形成 2 個分子間氫鍵，而平均每個 HF 分子只能形成 1 個分子間氫鍵。'
    },
    wrongs: [
      { en: 'O–H covalent bonds are broken when water boils.', zh: '水沸騰時需要斷裂極強的 O–H 共價鍵。' },
      { en: 'HF molecules cannot form intermolecular hydrogen bonds at all.', zh: 'HF 分子之間完全不能形成氫鍵。' },
      { en: 'H₂O has a much larger relative molecular mass than HF.', zh: 'H₂O 的相對分子質量遠大於 HF。' }
    ],
    exp: {
      en: 'H₂O has 2 H atoms and 2 lone pairs on O (averaging 2 H-bonds per molecule); HF has 3 lone pairs on F but only 1 H atom, limiting HF to an average of 1 H-bond per molecule.',
      zh: 'H₂O 擁有 2 粒 H 及氧上的 2 對孤電子對，平均每分子形成 2 個氫鍵；HF 雖有 3 對孤電子對但只有 1 粒 H，平均每分子只形成 1 個氫鍵。'
    }
  },
  {
    id: 'w6_04',
    worldId: 6,
    stages: ['6-2', '6-BOSS'],
    difficulty: 2,
    topic: { en: '6-2 • Structure & Lower Density of Ice', zh: '6-2 • 冰的開放式結構與密度' },
    prompt: {
      en: 'Ice floats on liquid water at 0 °C because in the crystal structure of ice:',
      zh: '在 0 °C 下冰能浮於液態水面上，是因為在冰的晶體結構中：'
    },
    correct: {
      en: 'Each H₂O molecule is hydrogen-bonded tetrahedrally to 4 neighbours, creating an open structure with more empty space.',
      zh: '每個 H₂O 分子與鄰近 4 個水分子以四面體排列形成氫鍵，構成空隙較多的開放式結構（open structure）。'
    },
    wrongs: [
      { en: 'Covalent O–H bonds lengthen dramatically upon freezing.', zh: '結冰時水分子內的 O–H 共價鍵大幅拉長。' },
      { en: 'Hydrogen bonds disappear when liquid water freezes into ice.', zh: '液態水結冰時分子間的氫鍵會消失。' },
      { en: 'Individual H₂O molecules expand in atomic radius.', zh: '每粒 H₂O 分子的原子半徑在低溫下膨脹。' }
    ],
    exp: {
      en: 'Tetrahedral hydrogen bonding holds H₂O molecules in a rigid, open hexagonal lattice in ice; upon melting, part of the open structure collapses so molecules pack closer.',
      zh: '冰中的四面體氫鍵把水分子固定成開放式結構，體積較同質量的液態水大，因此密度較低而浮於水面。'
    }
  },
  {
    id: 'w6_05',
    worldId: 6,
    stages: ['6-3', '6-BOSS'],
    difficulty: 2,
    topic: { en: '6-3 • Factors Affecting Van der Waals’ Forces & Viscosity', zh: '6-3 • 影響范德華力強弱的因素與醇的黏度' },
    prompt: {
      en: 'Pentane CH₃(CH₂)₃CH₃ (b.p. 36 °C) and 2,2-dimethylpropane C(CH₃)₄ (b.p. 9.5 °C) have the exact same molecular formula C₅H₁₂. Why is the boiling point of pentane higher?',
      zh: '戊烷 CH₃(CH₂)₃CH₃（沸點 36 °C）與 2,2-二甲基丙烷 C(CH₃)₄（沸點 9.5 °C）同為 C₅H₁₂ 同分異構體。為何戊烷的沸點較高？'
    },
    correct: {
      en: 'Rod-shaped pentane molecules have a larger area of contact with neighbours than spherical 2,2-dimethylpropane, giving stronger van der Waals’ forces.',
      zh: '直鏈棒狀的戊烷分子之間接觸面積較球狀的 2,2-二甲基丙烷大，故分子間范德華力較強。'
    },
    wrongs: [
      { en: 'Pentane molecules form intermolecular hydrogen bonds while 2,2-dimethylpropane cannot.', zh: '戊烷分子之間能形成氫鍵，而 2,2-二甲基丙烷不能。' },
      { en: 'Pentane has more electrons per molecule than 2,2-dimethylpropane.', zh: '戊烷每個分子的電子總數比 2,2-二甲基丙烷多。' },
      { en: 'C–C covalent bonds in pentane are stronger and break at 36 °C.', zh: '戊烷內的 C–C 共價鍵較強，需在 36 °C 才斷裂。' }
    ],
    exp: {
      en: 'For structural isomers with identical molecular size/electrons, straight-chain molecules are more elongated with a greater contact surface area, resulting in stronger van der Waals’ forces.',
      zh: '對於電子數相同的同分異構體，直鏈分子形狀較修長、分子間接觸表面面積較大，因此范德華力較支鏈球狀分子強。'
    }
  },
  {
    id: 'w6_06',
    worldId: 6,
    stages: ['6-2', '6-3', '6-BOSS'],
    difficulty: 2,
    topic: { en: '6-3 • Viscosity of Alcohols with Multiple –OH Groups', zh: '6-3 • 多羥基醇的氫鍵與黏度比較' },
    prompt: {
      en: 'Arrange the following liquids at 25 °C in order of INCREASING viscosity:\n(1) Propane-1,2,3-triol\n(2) Propan-1-ol\n(3) Pentane',
      zh: '把下列三種在 25 °C 下的液體按「黏度（viscosity）由低至高」排列：\n(1) 丙-1,2,3-三醇\n(2) 丙-1-醇\n(3) 戊烷'
    },
    correct: { en: '(3) < (2) < (1)', zh: '(3) < (2) < (1)' },
    wrongs: [
      { en: '(1) < (2) < (3)', zh: '(1) < (2) < (3)' },
      { en: '(2) < (3) < (1)', zh: '(2) < (3) < (1)' },
      { en: '(3) < (1) < (2)', zh: '(3) < (1) < (2)' }
    ],
    exp: {
      en: 'Pentane has only weak van der Waals’ forces; propan-1-ol has 1 –OH group for H-bonding; propane-1,2,3-triol has 3 –OH groups per molecule, forming extensive H-bonds and highest viscosity.',
      zh: '戊烷只有范德華力；丙-1-醇有 1 個 –OH 基形成氫鍵；丙-1,2,3-三醇有 3 個 –OH 基，能形成極多分子間氫鍵阻礙分子滑動，黏度最高。'
    }
  }
];

// ============================================================================
// PARAMETRIC ANTI-MEMORISATION GENERATORS: WORLDS 1 – 6 (IN-SYLLABUS ONLY!)
// ============================================================================
export const buildParametricW1ToW6 = (worldId, stCode, isBoss) => {
  const gen = [];

  // ---- WORLD 1: Limestone Thermal Decomposition Mass Conservation (Lv.2) ----
  if (worldId === 1 && (stCode === '1-3' || isBoss)) {
    [10.0, 15.0, 20.0, 25.0].forEach((massSample) => {
      [80, 90].forEach((purity) => {
        const pureCaCO3 = (massSample * purity) / 100;
        const co2Lost = (pureCaCO3 * (44.0 / 100.1)).toFixed(2);
        const solidLeft = (massSample - Number(co2Lost)).toFixed(2);
        gen.push(
          makeBiQ({
            id: `w1_lim_${massSample}_${purity}`,
            worldId: 1,
            stages: ['1-3', '1-BOSS'],
            difficulty: 2,
            isCalc: true,
            topic: { en: '1-3 • Thermal Decomposition of Limestone', zh: '1-3 • 石灰石熱分解質量計算' },
            prompt: {
              en: `A ${massSample.toFixed(1)} g limestone sample contains ${purity}% CaCO₃ by mass (impurities do not decompose). Upon strong heating to constant mass, what mass of solid residue remains? (Ar: C=12.0, O=16.0, Ca=40.1)`,
              zh: `某重 ${massSample.toFixed(1)} g 的石灰石樣本含 ${purity}% 質量的 CaCO₃（雜質受熱不分解）。強熱至恆重後，剩餘固體殘渣多少 g？（相對原子質量：C=12.0, O=16.0, Ca=40.1）`
            },
            correct: { en: `${solidLeft} g`, zh: `${solidLeft} g` },
            wrongs: [
              { en: `${co2Lost} g`, zh: `${co2Lost} g` },
              { en: `${(pureCaCO3 * (56.1 / 100.1)).toFixed(2)} g`, zh: `${(pureCaCO3 * (56.1 / 100.1)).toFixed(2)} g` },
              { en: `${(massSample * 0.561).toFixed(2)} g`, zh: `${(massSample * 0.561).toFixed(2)} g` }
            ],
            exp: {
              en: `Mass of pure CaCO₃ = ${pureCaCO3.toFixed(2)} g. Mass of CO₂(g) escaping = (${pureCaCO3.toFixed(2)} / 100.1) × 44.0 = ${co2Lost} g. Remaining solid (CaO + unreacted impurities) = ${massSample.toFixed(1)} − ${co2Lost} = ${solidLeft} g!`,
              zh: `純 CaCO₃ 質量 = ${pureCaCO3.toFixed(2)} g；逸出 CO₂ 質量 = (${pureCaCO3.toFixed(2)} / 100.1) × 44.0 = ${co2Lost} g；剩餘固體（CaO 連同不分解雜質）= ${massSample.toFixed(1)} − ${co2Lost} = ${solidLeft} g（小心忘記加回雜質質量）！`
            }
          })
        );
      });
    });
  }

  // ---- WORLD 2: Isotope R.A.M. (Lv.1), Reverse % Abundance (Lv.3), Ions & Shared e⁻ (Lv.2) ----
  if (worldId === 2) {
    if (stCode === '2-1' || isBoss) {
      const isoList = [
        ['Cl', 35, '³⁵Cl', 37, '³⁷Cl'],
        ['Cu', 63, '⁶³Cu', 65, '⁶⁵Cu'],
        ['Br', 79, '⁷⁹Br', 81, '⁸¹Br'],
        ['B', 10, '¹⁰B', 11, '¹¹B'],
        ['Ga', 69, '⁶⁹Ga', 71, '⁷¹Ga']
      ];
      isoList.forEach(([sym, m1, s1, m2, s2]) => {
        [75, 69, 60, 52, 20].forEach((p1) => {
          const p2 = 100 - p1;
          const ram = ((m1 * p1 + m2 * p2) / 100).toFixed(2);
          const swapRam = ((m1 * p2 + m2 * p1) / 100).toFixed(2);
          gen.push(
            makeBiQ({
              id: `w2_ram_${sym}_${p1}`,
              worldId: 2,
              stages: ['2-1', '2-BOSS'],
              difficulty: 1,
              isCalc: true,
              topic: { en: `2-1 • Isotopic Relative Atomic Mass (${sym})`, zh: `2-1 • 同位素相對原子質量 (${sym})` },
              prompt: {
                en: `A sample of element ${sym} consists of ${p1}.0% ${s1} and ${p2}.0% ${s2}. Calculate the relative atomic mass of ${sym}.`,
                zh: `某 ${sym} 元素樣本含有 ${p1}.0% ${s1} 及 ${p2}.0% ${s2}，計算 ${sym} 的相對原子質量。`
              },
              correct: { en: ram, zh: ram },
              wrongs: [
                { en: swapRam, zh: swapRam },
                { en: ((m1 + m2) / 2).toFixed(2), zh: ((m1 + m2) / 2).toFixed(2) },
                { en: (Number(ram) + 0.4).toFixed(2), zh: (Number(ram) + 0.4).toFixed(2) }
              ],
              exp: {
                en: `Relative atomic mass = ${m1} × ${p1}% + ${m2} × ${p2}% = ${ram} (Note: R.A.M. has NO units!).`,
                zh: `相對原子質量 = ${m1} × ${p1}% + ${m2} × ${p2}% = ${ram}（注意相對原子質量沒有單位！）。`
              }
            }),
            makeBiQ({
              id: `w2_rev_${sym}_${p2}`,
              worldId: 2,
              stages: ['2-1', '2-BOSS'],
              difficulty: 3,
              isCalc: true,
              topic: { en: `2-1 • Reverse Isotope Abundance (${s2})`, zh: `2-1 • 反推重同位素百分豐度 (${s2})` },
              prompt: {
                en: `Naturally occurring ${sym} consists only of ${s1} and ${s2}, with a relative atomic mass of ${ram}. What is the percentage abundance of the heavier isotope ${s2}?`,
                zh: `天然的 ${sym} 僅由 ${s1} 和 ${s2} 兩種同位素組成，其相對原子質量為 ${ram}。求較重同位素 ${s2} 的百分豐度。`
              },
              correct: { en: `${p2}.0%`, zh: `${p2}.0%` },
              wrongs: [
                { en: `${p1}.0%`, zh: `${p1}.0%` },
                { en: `${(p2 / 2).toFixed(1)}%`, zh: `${(p2 / 2).toFixed(1)}%` },
                { en: `${Math.min(96, p2 + 14)}.0%`, zh: `${Math.min(96, p2 + 14)}.0%` }
              ],
              exp: {
                en: `Let % abundance of ${s2} be x%: ${m1}(100 − x)% + ${m2}(x%) = ${ram} ➔ x = ${p2}.0% (Trap: ${p1}.0% is ${s1}!).`,
                zh: `設 ${s2} 的百分豐度為 x%：${m1}(100 − x)% + ${m2}(x%) = ${ram} ➔ 解得 x = ${p2}.0%（陷阱 ${p1}.0% 是 ${s1} 的豐度！）。`
              }
            })
          );
        });
      });

      // Subatomic Counts up to Z = 20
      [
        ['²⁷Al³⁺', 13, 14, 10, '2,8'],
        ['³²S²⁻', 16, 16, 18, '2,8,8'],
        ['⁴⁰Ca²⁺', 20, 20, 18, '2,8,8'],
        ['³¹P³⁻', 15, 16, 18, '2,8,8'],
        ['¹⁹F⁻', 9, 10, 10, '2,8'],
        ['²⁴Mg²⁺', 12, 12, 10, '2,8']
      ].forEach(([ion, p, n, e, arr]) => {
        gen.push(
          makeBiQ({
            id: `w2_sub_${ion}`,
            worldId: 2,
            stages: ['2-1', '2-BOSS'],
            difficulty: 1,
            topic: { en: `2-1 • Subatomic Particles in Ions (${ion})`, zh: `2-1 • 離子的次原子粒子數目 (${ion})` },
            prompt: {
              en: `State the number of protons (p), neutrons (n), and electrons (e⁻) in one ${ion} ion.`,
              zh: `求一粒 ${ion} 離子所含的質子 (p)、中子 (n) 及電子 (e⁻) 數目。`
            },
            correct: { en: `p = ${p}, n = ${n}, e⁻ = ${e}`, zh: `p = ${p}, n = ${n}, e⁻ = ${e}` },
            wrongs: [
              { en: `p = ${p}, n = ${n}, e⁻ = ${p}`, zh: `p = ${p}, n = ${n}, e⁻ = ${p}` },
              { en: `p = ${e}, n = ${n}, e⁻ = ${p}`, zh: `p = ${e}, n = ${n}, e⁻ = ${p}` },
              { en: `p = ${p}, n = ${p + n}, e⁻ = ${e}`, zh: `p = ${p}, n = ${p + n}, e⁻ = ${e}` }
            ],
            exp: {
              en: `${ion} has atomic number ${p}, neutrons = ${p + n} − ${p} = ${n}, and electronic arrangement ${arr} (${e} e⁻).`,
              zh: `${ion} 的質子數 = ${p}，中子數 = ${n}，得失電子後的電子排佈為 ${arr}（共 ${e} 粒電子）。`
            }
          })
        );
      });
    }

    if (stCode === '2-4' || isBoss) {
      [
        ['NH₃', 1, 3],
        ['H₂O', 2, 2],
        ['CO₂', 4, 4],
        ['CS₂', 4, 4],
        ['N₂', 2, 3],
        ['CCl₄', 12, 4],
        ['PCl₃', 10, 3]
      ].forEach(([mol, totalLp, bp]) => {
        gen.push(
          makeBiQ({
            id: `w2_se_${mol}`,
            worldId: 2,
            stages: ['2-4', '2-BOSS'],
            difficulty: 2,
            isCalc: true,
            topic: { en: `2-4 • Shared Electrons vs Bond Pairs (${mol})`, zh: `2-4 • 共用電子粒數 vs 鍵合電子對 (${mol})` },
            prompt: {
              en: `Careful wording check: How many SHARED ELECTRONS (individual electrons, NOT pairs) and TOTAL LONE PAIRS exist in the outermost shells of ALL atoms in one ${mol} molecule?`,
              zh: `審題字眼考驗：在一個 ${mol} 分子中，所有原子最外層合共有多少「粒」共用電子（非對數）以及合共多少「對」孤電子對？`
            },
            correct: {
              en: `${bp * 2} shared electrons & ${totalLp} lone pair(s)`,
              zh: `${bp * 2} 粒共用電子 及 ${totalLp} 對孤電子對`
            },
            wrongs: [
              { en: `${bp} shared electrons & ${totalLp} lone pair(s)`, zh: `${bp} 粒共用電子 及 ${totalLp} 對孤電子對` },
              { en: `${bp * 2} shared electrons & ${totalLp === 0 ? 2 : 0} lone pair(s)`, zh: `${bp * 2} 粒共用電子 及 ${totalLp === 0 ? 2 : 0} 對孤電子對` },
              { en: `${bp} shared electrons & ${bp} lone pair(s)`, zh: `${bp} 粒共用電子 及 ${bp} 對孤電子對` }
            ],
            exp: {
              en: `One ${mol} molecule has ${bp} bond pair(s) = ${bp * 2} shared electrons, and ${totalLp} lone pair(s) summed across ALL atoms (including terminal halogens/oxygens!).`,
              zh: `一個 ${mol} 分子有 ${bp} 對鍵合電子（即 ${bp} × 2 = ${bp * 2} 粒共用電子），並需計入所有周邊原子上的孤電子對（共 ${totalLp} 對）！`
            }
          })
        );
      });
    }
  }

  // ---- WORLD 3: Reacting Masses, Limiting Reagent, Hydrates & Total Ions (Lv.2 - Lv.3) ----
  if (worldId === 3 && (stCode === '3-2' || isBoss)) {
    [
      ['Na₂SO₄', 142.1, 3],
      ['CaCl₂', 111.1, 3],
      ['AlCl₃', 133.5, 4],
      ['K₂CO₃', 138.2, 3]
    ].forEach(([salt, mm, nIons]) => {
      [0.25, 0.6, 1.2].forEach((mol) => {
        const gMass = (mm * mol).toFixed(2);
        const ansMol = (mol * nIons).toFixed(2);
        gen.push(
          makeBiQ({
            id: `w3_ion_${salt}_${mol}`,
            worldId: 3,
            stages: ['3-2', '3-BOSS'],
            difficulty: 2,
            isCalc: true,
            topic: { en: `3-2 • Moles of Ions in Ionic Solid (${salt})`, zh: `3-2 • 離子化合物所含離子總摩耳數 (${salt})` },
            prompt: {
              en: `Calculate the TOTAL number of moles of ions present in ${gMass} g of solid ${salt} (Formula mass = ${mm}).`,
              zh: `計算 ${gMass} g 固態 ${salt}（式量 = ${mm}）中所含「離子」的總摩耳數。`
            },
            correct: { en: `${ansMol} mol`, zh: `${ansMol} mol` },
            wrongs: [
              { en: `${mol.toFixed(2)} mol`, zh: `${mol.toFixed(2)} mol` },
              { en: `${(mol * 2).toFixed(2)} mol`, zh: `${(mol * 2).toFixed(2)} mol` },
              { en: `${(mol * (nIons + 2)).toFixed(2)} mol`, zh: `${(mol * (nIons + 2)).toFixed(2)} mol` }
            ],
            exp: {
              en: `Moles of ${salt} formula units = ${gMass} ÷ ${mm} = ${mol} mol. Each formula unit contains ${nIons} ions, giving ${mol} × ${nIons} = ${ansMol} mol of ions!`,
              zh: `${salt} 的摩耳數 = ${gMass} ÷ ${mm} = ${mol} mol；每個化學式單位含 ${nIons} 粒離子，故離子總摩耳數 = ${mol} × ${nIons} = ${ansMol} mol！`
            }
          })
        );
      });
    });

    // Limiting Reagent Metal Reduction: Fe2O3 + 3CO -> 2Fe + 3CO2 (Lv.3)
    [
      [16.0, 12.6, 11.2, 'Fe₂O₃ (0.100 mol vs 0.450 mol CO)'],
      [32.0, 14.0, 18.6, 'CO (0.500 mol CO limits Fe₂O₃ 0.200 mol)']
    ].forEach(([mOx, mCO, ansFe, limNote], idx) => {
      gen.push(
        makeBiQ({
          id: `w3_lim_${idx}`,
          worldId: 3,
          stages: ['3-1', '3-2', '3-BOSS'],
          difficulty: 3,
          isCalc: true,
          topic: { en: '3-2 • Limiting Reagent in Iron Extraction', zh: '3-2 • 煉鐵反應的限量試劑計算' },
          prompt: {
            en: `In Fe₂O₃(s) + 3CO(g) ➔ 2Fe(s) + 3CO₂(g), ${mOx.toFixed(1)} g of Fe₂O₃ (M = 159.6) is heated with ${mCO.toFixed(1)} g of CO (M = 28.0). Find the theoretical maximum mass of Fe (Ar = 55.8) formed.`,
            zh: `在 Fe₂O₃(s) + 3CO(g) ➔ 2Fe(s) + 3CO₂(g) 反應中，把 ${mOx.toFixed(1)} g Fe₂O₃（式量 159.6）與 ${mCO.toFixed(1)} g CO（式量 28.0）共熱，求生成鐵（Ar = 55.8）的最大理論質量。`
          },
          correct: { en: `${ansFe.toFixed(1)} g`, zh: `${ansFe.toFixed(1)} g` },
          wrongs: [
            { en: `${(ansFe * 1.5).toFixed(1)} g`, zh: `${(ansFe * 1.5).toFixed(1)} g` },
            { en: `${(ansFe * 0.5).toFixed(1)} g`, zh: `${(ansFe * 0.5).toFixed(1)} g` },
            { en: `${(mOx * (111.6 / 159.6)).toFixed(1)} g`, zh: `${(mOx * (111.6 / 159.6)).toFixed(1)} g` }
          ],
          exp: {
            en: `Compare mole ratio 1 Fe₂O₃ : 3 CO! Limiting reagent is ${limNote}, yielding ${ansFe.toFixed(1)} g of Fe.`,
            zh: `比較摩耳比 1 Fe₂O₃ : 3 CO！限量試劑為 ${limNote}，由此計得生成 Fe 的最大質量為 ${ansFe.toFixed(1)} g。`
          }
        })
      );
    });
  }

  // ---- WORLD 4: Strong Acid pH (Lv.2), Standard Solution (Lv.1) & Limestone Back-Titration (Lv.3) ----
  if (worldId === 4) {
    if (stCode === '4-1' || isBoss) {
      [0.005, 0.02, 0.04, 0.125].forEach((c) => {
        const phMono = (-Math.log10(c)).toFixed(2);
        const phDi = (-Math.log10(2 * c)).toFixed(2);
        gen.push(
          makeBiQ({
            id: `w4_ph_${c}`,
            worldId: 4,
            stages: ['4-1', '4-BOSS'],
            difficulty: 2,
            isCalc: true,
            topic: { en: '4-1 • pH of Strong Acid Solution', zh: '4-1 • 強酸溶液的 pH 值計算' },
            prompt: {
              en: `Assuming complete dissociation of both H⁺ ions in dilute solution, calculate the pH of ${c} mol dm⁻³ H₂SO₄(aq).`,
              zh: `假設稀溶液中兩個氫離子均完全電離，計算 ${c} mol dm⁻³ 稀硫酸 H₂SO₄(aq) 的 pH 值。`
            },
            correct: { en: phDi, zh: phDi },
            wrongs: [
              { en: phMono, zh: phMono },
              { en: (14 - Number(phDi)).toFixed(2), zh: (14 - Number(phDi)).toFixed(2) },
              { en: (Number(phMono) + 0.3).toFixed(2), zh: (Number(phMono) + 0.3).toFixed(2) }
            ],
            exp: {
              en: `[H⁺(aq)] = 2 × ${c} = ${(2 * c).toFixed(4)} mol dm⁻³. pH = −log(${(2 * c).toFixed(4)}) = ${phDi} (Trap ${phMono} forgets basicity = 2!).`,
              zh: `二元酸 [H⁺(aq)] = 2 × ${c} = ${(2 * c).toFixed(4)} mol dm⁻³；pH = −log(${(2 * c).toFixed(4)}) = ${phDi}（陷阱 ${phMono} 忘記乘 2！）。`
            }
          })
        );
      });
    }

    if (stCode === '4-3' || isBoss) {
      // Standard Solution Preparation Mass (Lv.1)
      [['Na₂CO₃', 106.0], ['(COOH)₂·2H₂O', 126.0]].forEach(([f, mm]) => {
        [250.0].forEach((vol) => {
          [0.10, 0.20].forEach((molar) => {
            const gNeed = (molar * (vol / 1000) * mm).toFixed(2);
            gen.push(
              makeBiQ({
                id: `w4_std_${f}_${molar}`,
                worldId: 4,
                stages: ['4-3', '4-BOSS'],
                difficulty: 1,
                isCalc: true,
                topic: { en: `4-3 • Standard Solution Mass (${f})`, zh: `4-3 • 配製標準溶液所需固體質量 (${f})` },
                prompt: {
                  en: `What mass of anhydrous/crystalline ${f} (Molar mass = ${mm} g mol⁻¹) is needed to prepare ${vol.toFixed(1)} cm³ of a ${molar.toFixed(2)} mol dm⁻³ standard solution?`,
                  zh: `配製 ${vol.toFixed(1)} cm³ 的 ${molar.toFixed(2)} mol dm⁻³ ${f}（摩耳質量 = ${mm} g mol⁻¹）標準溶液，需稱取多少 g 固體？`
                },
                correct: { en: `${gNeed} g`, zh: `${gNeed} g` },
                wrongs: [
                  { en: `${(Number(gNeed) * 4).toFixed(2)} g`, zh: `${(Number(gNeed) * 4).toFixed(2)} g` },
                  { en: `${(Number(gNeed) * 2).toFixed(2)} g`, zh: `${(Number(gNeed) * 2).toFixed(2)} g` },
                  { en: `${(Number(gNeed) * 0.5).toFixed(2)} g`, zh: `${(Number(gNeed) * 0.5).toFixed(2)} g` }
                ],
                exp: {
                  en: `Moles = ${molar.toFixed(2)} × (${vol}/1000) = ${(molar * vol / 1000).toFixed(4)} mol; Mass = moles × ${mm} = ${gNeed} g.`,
                  zh: `所需摩耳數 = ${molar.toFixed(2)} × (${vol}/1000) = ${(molar * vol / 1000).toFixed(4)} mol；質量 = 摩耳數 × ${mm} = ${gNeed} g。`
                }
              })
            );
          });
        });
      });

      // Back Titration of Antacid CaCO3 Tablet (Lv.3 — strictly in syllabus, NOT aspirin!)
      [
        [1.25, 50.0, 1.00, 22.0, '89.7%'],
        [1.50, 50.0, 1.00, 26.0, '80.1%']
      ].forEach(([tabMass, vAcid, mAcid, vAlk, ansPct], idx) => {
        gen.push(
          makeBiQ({
            id: `w4_back_${idx}`,
            worldId: 4,
            stages: ['4-3', '4-BOSS'],
            difficulty: 3,
            isCalc: true,
            topic: { en: '4-3 • Back Titration of CaCO₃ Antacid Tablet', zh: '4-3 • 制酸劑藥片 CaCO₃ 含量的逆滴定計算' },
            prompt: {
              en: `A ${tabMass.toFixed(2)} g antacid tablet (active ingredient CaCO₃, M = 100.1; fillers are inert) is dissolved in ${vAcid.toFixed(1)} cm³ of ${mAcid.toFixed(2)} M HCl(aq) (in excess). The excess acid requires ${vAlk.toFixed(1)} cm³ of 1.00 M NaOH(aq) for complete neutralisation. Calculate the % by mass of CaCO₃ in the tablet.`,
              zh: `把一片重 ${tabMass.toFixed(2)} g 的制酸劑（有效成分為 CaCO₃，式量 100.1；其他填充劑不反應）溶於過量的 ${vAcid.toFixed(1)} cm³ ${mAcid.toFixed(2)} M HCl(aq) 中。剩餘的酸需用 ${vAlk.toFixed(1)} cm³ 的 1.00 M NaOH(aq) 完全中和。求藥片中 CaCO₃ 的質量百分比。`
            },
            correct: { en: ansPct, zh: ansPct },
            wrongs: [
              { en: `${(((vAlk / 1000) * 0.5 * 100.1 / tabMass) * 100).toFixed(1)}%`, zh: `${(((vAlk / 1000) * 0.5 * 100.1 / tabMass) * 100).toFixed(1)}%` },
              { en: '44.8%', zh: '44.8%' },
              { en: '96.2%', zh: '96.2%' }
            ],
            exp: {
              en: `Total HCl = ${(vAcid / 1000 * mAcid).toFixed(3)} mol; Excess HCl = ${(vAlk / 1000).toFixed(3)} mol ➔ Reacted HCl = ${((vAcid - vAlk) / 1000).toFixed(3)} mol. Since CaCO₃ + 2HCl ➔ CaCl₂ + H₂O + CO₂, moles of CaCO₃ = ½ × reacted HCl = ${((vAcid - vAlk) / 2000).toFixed(4)} mol ➔ % by mass = ${ansPct}!`,
              zh: `總 HCl = ${(vAcid / 1000 * mAcid).toFixed(3)} mol，減去剩餘 HCl ${(vAlk / 1000).toFixed(3)} mol，得已與 CaCO₃ 反應的 HCl = ${((vAcid - vAlk) / 1000).toFixed(3)} mol。按 1 : 2 摩耳比除以 2 再乘 100.1 除以 ${tabMass.toFixed(2)} g 得 ${ansPct}！`
            }
          })
        );
      });
    }
  }

  // ---- WORLD 5: Cracking Molecular Formula Deduction (Lv.2) ----
  if (worldId === 5 && (stCode === '5-1' || stCode === '5-3' || isBoss)) {
    [
      ['C₁₀H₂₂', '2', 'C₂H₄', 'C₆H₁₄ (hexane)', 'C₆H₁₂', 'C₈H₁₈'],
      ['C₁₂H₂₆', '1', 'C₃H₆', 'C₉H₂₀', 'C₉H₁₈', 'C₈H₁₈'],
      ['C₁₄H₃₀', '2', 'C₃H₆', 'C₈H₁₈ (octane)', 'C₈H₁₆', 'C₁₁H₂₄']
    ].forEach(([alk, coeff, ene, ansAlk, w1, w2], idx) => {
      gen.push(
        makeBiQ({
          id: `w5_crk_${idx}`,
          worldId: 5,
          stages: ['5-1', '5-BOSS'],
          difficulty: 2,
          isCalc: true,
          topic: { en: '5-1 • Cracking Equation Atom Conservation', zh: '5-1 • 裂解方程式原子守恆推算' },
          prompt: {
            en: `In catalytic cracking: ${alk} ➔ X + ${coeff === '1' ? '' : coeff}${ene}. Deduce the molecular formula of hydrocarbon X.`,
            zh: `在催化裂解反應 ${alk} ➔ X + ${coeff === '1' ? '' : coeff}${ene} 中，推斷碳氫化合物 X 的分子式。`
          },
          correct: { en: ansAlk, zh: ansAlk },
          wrongs: [
            { en: w1, zh: w1 },
            { en: w2, zh: w2 },
            { en: 'C₄H₁₀', zh: 'C₄H₁₀' }
          ],
          exp: {
            en: `By conservation of C and H atoms across the cracking equation, X is saturated alkane ${ansAlk}.`,
            zh: `根據裂解方程式左右兩邊碳原子及氫原子數目守恆，推得 X 為飽和烷烴 ${ansAlk}。`
          }
        })
      );
    });
  }

  return gen;
};
