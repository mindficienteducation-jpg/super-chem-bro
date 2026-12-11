// src/data/worldsData.js

// ============================================================================
// 1. GLOBAL LANGUAGE HELPER ('bi' = Bilingual, 'en' = English, 'zh' = 繁中)
// ============================================================================
export const LANG_OPTIONS = [
  { id: 'bi', label: '中英 Bilingual' },
  { id: 'en', label: 'EN' },
  { id: 'zh', label: '繁中' }
];

export const tText = (val, lang = 'bi', joiner = ' / ') => {
  if (!val) return '';
  if (typeof val === 'string') return val;
  const en = val.en ?? '';
  const zh = val.zh ?? '';
  if (lang === 'en') return en || zh;
  if (lang === 'zh') return zh || en;
  if (!en || !zh || en === zh) return en || zh;
  return `${en}${joiner}${zh}`;
};

export const UI_LABELS = {
  appTitle: {
    en: 'SUPER CHEM BROS. DSE — Guardian Chronicles',
    zh: 'SUPER CHEM BROS. DSE — 奶家族譜世界守護篇'
  },
  tabMap: { en: 'Adventure Map', zh: '學生闖關' },
  tabDex: { en: 'Nailong Bestiary', zh: '奶家族譜圖鑑' },
  tabShop: { en: 'Weapons & Wardrobe', zh: '武器及造型商店' },
  tabTeacher: { en: 'Teacher & Mistakes', zh: '教師後台 & 錯題簿' },
  btnPrologue: { en: 'Replay Prologue', zh: '重溫序章劇情' },
  btnAssets: { en: 'Sprite Studio', zh: '角色/怪獸圖庫' },
  btnCalc: { en: 'fx-50FH II Calculator', zh: 'fx-50FH II 計數機' },
  btnBackMap: { en: 'Back to World Map', zh: '返回世界地圖' },
  btnSkip: { en: 'Skip Cutscene ⏭️', zh: '略過劇情 ⏭️' },
  btnNextLine: { en: 'Next ➔', zh: '繼續 ➔' },
  btnStartBattle: { en: ' Draw Weapon & Fight! ⚔️', zh: '拔出武器開戰！⚔️' }
};

// ============================================================================
// 2. 15 《奶家族譜》 BESTIARY METADATA (#14 奶屎 = Prologue Bag; 14 World Bosses)
// ============================================================================
export const BESTIARY_15 = [
  {
    dex: '01',
    bossId: 'xiaonaiwa',
    worldId: 1,
    color: '#fde047',
    accent: '#eab308',
    motif: 'frog',
    name: { en: 'Little Nai-Frog', zh: '小奶蛙' },
    title: { en: 'World 1 Guardian • Planet Earth', zh: 'World 1 地球守護領主' },
    lore: {
      en: 'Super popular sticker star! Raises one stubby leg to wave hello while hiding limewater & flame-test traps.',
      zh: '可愛度爆燈嘅表情包人氣王！最鍾意單腳抬起打招呼，暗藏石灰水與焰色試驗陷阱！'
    }
  },
  {
    dex: '02',
    bossId: 'naidou',
    worldId: 2,
    color: '#fef08a',
    accent: '#ca8a04',
    motif: 'bean',
    name: { en: 'Nai-Bean', zh: '奶豆' },
    title: { en: 'World 2 Guardian • Microscopic World I', zh: 'World 2 微觀世界 I 領主' },
    lore: {
      en: 'Tiny, ultra-round microscopic overlord obsessed with isotopic abundances and ionic lattice conductivity traps.',
      zh: '體型超細粒圓碌碌嘅微觀粒子霸主，最擅長用同位素豐度與離子導電字眼陰考生！'
    }
  },
  {
    dex: '03',
    bossId: 'naigou',
    worldId: 3,
    color: '#fde047',
    accent: '#78350f',
    motif: 'dog',
    name: { en: 'Nai-Pup', zh: '奶狗' },
    title: { en: 'World 3 Guardian • Metals', zh: 'World 3 金屬守護領主' },
    lore: {
      en: 'Goofy dark-eared optimist who laughs nonstop and sets sodium-in-CuSO₄ and rust-indicator traps!',
      zh: '黑耳尖蠢萌樂天派，成日哈哈大笑，專設金屬鈉落硫酸銅同鐵鏽指示劑陷阱！'
    }
  },
  {
    dex: '04',
    bossId: 'naibei',
    worldId: 4,
    color: '#fde047',
    accent: '#b45309',
    motif: 'cup',
    name: { en: 'Nai-Cup', zh: '奶杯' },
    title: { en: 'World 4 Guardian • Acids & Bases', zh: 'World 4 酸和鹽基領主' },
    lore: {
      en: 'Walking mug monster with a side handle, filled to the brim with tricky weak-acid titration & coating-effect brews!',
      zh: '自帶手柄同雙腳嘅行走容器怪，裝滿弱酸中和滴定與硫酸鈣包覆效應迷思！'
    }
  },
  {
    dex: '05',
    bossId: 'naishu',
    worldId: 5,
    color: '#fde047',
    accent: '#a16207',
    motif: 'mouse',
    name: { en: 'Nai-Mouse', zh: '奶鼠' },
    title: { en: 'World 5 Guardian • Fossil Fuels & Carbon Compounds', zh: 'World 5 化石燃料與碳化合物領主' },
    lore: {
      en: 'Big-eared greedy snack hunter and frenemy of Nai-Pink, guarding alkane UV substitution & addition polymers!',
      zh: '大圓耳貪吃鬼，同奶粉係歡喜冤家，鎮守烷烴紫外光取代與加成聚合物關卡！'
    }
  },
  {
    dex: '06',
    bossId: 'naimao',
    worldId: 6,
    color: '#fef08a',
    accent: '#d97706',
    motif: 'cat',
    name: { en: 'Nai-Cat', zh: '奶貓' },
    title: { en: 'World 6 Guardian • Microscopic World II', zh: 'World 6 微觀世界 II 領主' },
    lore: {
      en: 'Underrated pointy-eared loafing kitty who bends polar streams and tests hydrogen-bond boiling points!',
      zh: '尖耳趴趴貓，最鍾意考分子極性抵消同埋水與氟化氫嘅氫鍵沸點比較！'
    }
  },
  {
    dex: '07',
    bossId: 'naiyu',
    worldId: 7,
    color: '#fde047',
    accent: '#0284c7',
    motif: 'fish',
    name: { en: 'Nai-Fish', zh: '奶魚' },
    title: { en: 'World 7 Guardian • Redox, Chemical Cells & Electrolysis', zh: 'World 7 氧化還原與電解領主' },
    lore: {
      en: 'Sleek seal-tailed swimmer darting between anodes, cathodes, salt bridges, and concentrated brine cells!',
      zh: '流線型海豹魚尾造型，自由穿梭鹽橋、原電池與濃鹽水電解池陰陽兩極！'
    }
  },
  {
    dex: '08',
    bossId: 'naifen',
    worldId: 8,
    color: '#f9a8d4',
    accent: '#db2777',
    motif: 'pink',
    name: { en: 'Nai-Pink', zh: '奶粉' },
    title: { en: 'World 8 Guardian • Chemical Reactions & Energy', zh: 'World 8 化學反應與能量領主' },
    lore: {
      en: 'Matte pastel-pink belly star! Frenemy of Nai-Mouse and master of exothermic bond-forming & Hess’s Law!',
      zh: '粉紅色肚腩仔，同奶鼠係歡喜冤家，掌管斷鍵吸熱、成鍵放熱與赫斯定律！'
    }
  },
  {
    dex: '09',
    bossId: 'naitu',
    worldId: 9,
    color: '#fef08a',
    accent: '#16a34a',
    motif: 'bunny',
    name: { en: 'Nai-Bunny', zh: '奶兔' },
    title: { en: 'World 9 Guardian • Rate of Reaction', zh: 'World 9 反應速率領主' },
    lore: {
      en: 'Hugs its long bunny ears shivering in the cold—terrified of low temperatures slowing down collision frequency!',
      zh: '雙手抱住長兔耳怕凍發抖，最怕低溫減慢碰撞頻率同埋限量反應物陷阱！'
    }
  },
  {
    dex: '10',
    bossId: 'dounai',
    worldId: 10,
    color: '#fde047',
    accent: '#7c3aed',
    motif: 'bob',
    name: { en: 'Soy-Nai', zh: '豆奶' },
    title: { en: 'World 10 Guardian • Chemical Equilibrium', zh: 'World 10 化學平衡領主' },
    lore: {
      en: 'Dark bob-haired hybrid prodigy balancing forward and backward rates while keeping Kc strictly temperature-locked!',
      zh: '黑短髮混血奇才，完美平衡正逆反應速率，死守 Kc 只隨溫度改變鐵律！'
    }
  },
  {
    dex: '11',
    bossId: 'naiji',
    worldId: 11,
    color: '#fde047',
    accent: '#ea580c',
    motif: 'rooster',
    name: { en: 'Nai-Rooster', zh: '奶雞' },
    title: { en: 'World 11 Guardian • Chemistry of Carbon Compounds', zh: 'World 11 碳化合物的化學領主' },
    lore: {
      en: 'Red-combed organic synthesis overlord who lays Nai-Eggs and guards LiAlH₄ reductions & enantiomers!',
      zh: '紅雞冠神雞，可以生出奶蛋，掌管有機合成回流氧化、LiAlH₄ 還原與對映異構體！'
    }
  },
  {
    dex: '12',
    bossId: 'naiwa',
    worldId: 12,
    color: '#facc15',
    accent: '#4f46e5',
    motif: 'kingbelly',
    name: { en: 'Original Nai-Frog', zh: '奶蛙' },
    title: { en: 'World 12 Compulsory Final Boss • Patterns in the Chemical World', zh: 'World 12 必修終極領主 • 化學世界中的規律' },
    lore: {
      en: 'Needs no introduction—the founder of the Nailong clan! Holds his grand belly at the Compulsory Finale Castle!',
      zh: '無需多言，奶家開創者！雙手捧住大肚腩鎮守必修科最後一座魔王城！'
    }
  },
  {
    dex: '13',
    bossId: 'naidan',
    worldId: 13,
    color: '#fde047',
    accent: '#0d9488',
    motif: 'egg',
    name: { en: 'Nai-Egg', zh: '奶蛋' },
    title: { en: 'World 13 Elective Boss • Industrial Chemistry [E1]', zh: 'World 13 選修領主 • 工業化學 [E1]' },
    lore: {
      en: 'Smooth armless golden egg powerhouse strong enough to rival Nai-Frog, master of Haber compromise & atom economy!',
      zh: '圓潤無手腳蛋形高手，人氣足以同奶蛙掰手腕，掌管哈伯法折衷條件與原子經濟！'
    }
  },
  {
    dex: '14',
    bossId: 'naishi',
    worldId: 0,
    color: '#facc15',
    accent: '#9333ea',
    motif: 'swirl',
    name: { en: 'Nai-Swirl', zh: '奶屎' },
    title: { en: 'Prologue Ambush Envoy • Illusion Decoy', zh: '序章突襲先鋒 • 迷思沙包特使' },
    lore: {
      en: 'Three-tier soft-serve swirl envoy sent by Sigma Nai-Frog in the Prologue to ambush Howard at Mindficient Lab!',
      zh: '螺旋軟雪糕造型特使！受西格瑪奶蛙指派喺序章突襲思鋒實驗室嘅搞笑頭號沙包！'
    }
  },
  {
    dex: '15',
    bossId: 'sigmanaiwa',
    worldId: 14,
    color: '#eab308',
    accent: '#b45309',
    motif: 'sigma',
    name: { en: 'Sigma Nai-Frog', zh: '西格瑪奶蛙' },
    title: { en: 'World 14 True Final Boss • Analytical Chemistry [E3]', zh: 'World 14 終極真魔王 • 分析化學 [E3]' },
    lore: {
      en: 'Stoic, thick-browed Ultimate Overlord behind the 5** Grimoire heist! Sees through IR, MS, chromatography & titrations.',
      zh: '眼神深邃端坐嘅終極真魔王！偷走《5** 化學天書》幕後黑手，看穿一切光譜、色譜與莫爾滴定！'
    }
  }
];

// ============================================================================
// 3. 14 ACTIVE WORLDS & 58 STAGES (44 SUB-STAGES + 14 BOSSES; NO MATERIALS CHEM)
// ============================================================================
export const WORLDS_DATA = [
  {
    id: 1,
    dex: '01',
    ex: false,
    color: '#16a34a',
    bossId: 'xiaonaiwa',
    en: 'Planet Earth',
    zh: '地球',
    stages: [
      { idx: 1, id: '1-1', code: '1-1', minionId: 'lab_goomba', miscId: 'S01', isBoss: false, en: 'The Atmosphere & Fractional Distillation', zh: '大氣層與液態空氣分餾', enemy: { en: 'Test-Tube Goomba', zh: '試管栗子怪' } },
      { idx: 2, id: '1-2', code: '1-2', minionId: 'cuso4_koopa', miscId: 'S02', isBoss: false, en: 'The Ocean & Halide Silver Nitrate Test', zh: '海洋與鹵化物硝酸銀測試', enemy: { en: 'Blue-Vitriol Koopa', zh: '膽礬鐵甲龜' } },
      { idx: 3, id: '1-3', code: '1-3', minionId: 'flask_piranha', miscId: 'S03', isBoss: false, en: 'Rocks, Minerals & Flame Tests', zh: '岩石礦物與焰色試驗', enemy: { en: 'Flask Piranha', zh: '燒瓶食人花' } },
      { idx: 4, id: '1-BOSS', code: '1-BOSS', bossId: 'xiaonaiwa', miscId: 'M03', halfMiscId: 'M04', isBoss: true, en: 'Planet Earth Citadel', zh: '地球守護魔王城', enemy: { en: 'Little Nai-Frog', zh: '小奶蛙' } }
    ]
  },
  {
    id: 2,
    dex: '02',
    ex: false,
    color: '#2563eb',
    bossId: 'naidou',
    en: 'Microscopic World I',
    zh: '微觀世界 I',
    stages: [
      { idx: 1, id: '2-1', code: '2-1', minionId: 'lab_goomba', miscId: 'S04', isBoss: false, en: 'Ch.5 Atomic Structure & Isotopes', zh: 'Ch.5 原子結構與同位素', enemy: { en: 'Test-Tube Goomba', zh: '試管栗子怪' } },
      { idx: 2, id: '2-2', code: '2-2', minionId: 'cuso4_koopa', miscId: 'S05', isBoss: false, en: 'Ch.6 Periodic Table & Group Trends', zh: 'Ch.6 週期表與族趨勢', enemy: { en: 'Blue-Vitriol Koopa', zh: '膽礬鐵甲龜' } },
      { idx: 3, id: '2-3', code: '2-3', minionId: 'flask_piranha', miscId: 'S06', isBoss: false, en: 'Ch.7 Ionic & Metallic Bonding', zh: 'Ch.7 離子鍵與金屬鍵', enemy: { en: 'Flask Piranha', zh: '燒瓶食人花' } },
      { idx: 4, id: '2-4', code: '2-4', minionId: 'lab_goomba', miscId: 'S07', isBoss: false, en: 'Ch.8 Covalent & Dative Covalent Bonds', zh: 'Ch.8 共價鍵與配位共價鍵', enemy: { en: 'Test-Tube Goomba', zh: '試管栗子怪' } },
      { idx: 5, id: '2-5', code: '2-5', minionId: 'cuso4_koopa', miscId: 'S08', isBoss: false, en: 'Ch.9 Four Giant/Simple Structures', zh: 'Ch.9 四大結構與物理性質', enemy: { en: 'Blue-Vitriol Koopa', zh: '膽礬鐵甲龜' } },
      { idx: 6, id: '2-BOSS', code: '2-BOSS', bossId: 'naidou', miscId: 'M05', halfMiscId: 'M06', isBoss: true, en: 'Microscopic Lattice Keep', zh: '微觀晶格終極城堡', enemy: { en: 'Nai-Bean', zh: '奶豆' } }
    ]
  },
  {
    id: 3,
    dex: '03',
    ex: false,
    color: '#d97706',
    bossId: 'naigou',
    en: 'Metals',
    zh: '金屬',
    stages: [
      { idx: 1, id: '3-1', code: '3-1', minionId: 'lab_goomba', miscId: 'S09', isBoss: false, en: 'Extraction of Metals & Reactivity', zh: '金屬提取法與活性序', enemy: { en: 'Test-Tube Goomba', zh: '試管栗子怪' } },
      { idx: 2, id: '3-2', code: '3-2', minionId: 'cuso4_koopa', miscId: 'S10', isBoss: false, en: 'Reactions of Metals with Water & Steam', zh: '金屬與水及水蒸汽反應', enemy: { en: 'Blue-Vitriol Koopa', zh: '膽礬鐵甲龜' } },
      { idx: 3, id: '3-3', code: '3-3', minionId: 'flask_piranha', miscId: 'S11', isBoss: false, en: 'Rusting & Ferroxyl Rust Indicator', zh: '鐵的生鏽與鐵鏽指示劑', enemy: { en: 'Flask Piranha', zh: '燒瓶食人花' } },
      { idx: 4, id: '3-BOSS', code: '3-BOSS', bossId: 'naigou', miscId: 'M07', halfMiscId: 'M08', isBoss: true, en: 'Molten Foundry Fortress', zh: '冶金熔爐魔王城', enemy: { en: 'Nai-Pup', zh: '奶狗' } }
    ]
  },
  {
    id: 4,
    dex: '04',
    ex: false,
    color: '#dc2626',
    bossId: 'naibei',
    en: 'Acids & Bases',
    zh: '酸和鹽基',
    stages: [
      { idx: 1, id: '4-1', code: '4-1', minionId: 'lab_goomba', miscId: 'S12', isBoss: false, en: 'Strength vs Concentration & pH', zh: '酸鹼強弱、濃度與 pH', enemy: { en: 'Test-Tube Goomba', zh: '試管栗子怪' } },
      { idx: 2, id: '4-2', code: '4-2', minionId: 'cuso4_koopa', miscId: 'S13', isBoss: false, en: 'Salts, Alkalis & Drying Agents', zh: '鹽類製備與氣體乾燥劑', enemy: { en: 'Blue-Vitriol Koopa', zh: '膽礬鐵甲龜' } },
      { idx: 3, id: '4-3', code: '4-3', minionId: 'flask_piranha', miscId: 'S14', isBoss: false, en: 'Volumetric Analysis & Glassware Rinsing', zh: '容量分析滴定與儀器洗濯', enemy: { en: 'Flask Piranha', zh: '燒瓶食人花' } },
      { idx: 4, id: '4-BOSS', code: '4-BOSS', bossId: 'naibei', miscId: 'M09', halfMiscId: 'M10', isBoss: true, en: 'Burette Titration Sanctum', zh: '滴定終點魔王城', enemy: { en: 'Nai-Cup', zh: '奶杯' } }
    ]
  },
  {
    id: 5,
    dex: '05',
    ex: false,
    color: '#475569',
    bossId: 'naishu',
    en: 'Fossil Fuels & Carbon Compounds',
    zh: '化石燃料與碳化合物',
    stages: [
      { idx: 1, id: '5-1', code: '5-1', minionId: 'lab_goomba', miscId: 'S15', isBoss: false, en: 'Fractional Distillation vs Catalytic Cracking', zh: '石油分餾與催化裂解', enemy: { en: 'Test-Tube Goomba', zh: '試管栗子怪' } },
      { idx: 2, id: '5-2', code: '5-2', minionId: 'cuso4_koopa', miscId: 'S16', isBoss: false, en: 'Air Pollution & Catalytic Converters', zh: '空氣污染與催化轉化器', enemy: { en: 'Blue-Vitriol Koopa', zh: '膽礬鐵甲龜' } },
      { idx: 3, id: '5-3', code: '5-3', minionId: 'flask_piranha', miscId: 'S17', isBoss: false, en: 'Alkenes & Addition Polymerization', zh: '烯烴反應與加成聚合', enemy: { en: 'Flask Piranha', zh: '燒瓶食人花' } },
      { idx: 4, id: '5-BOSS', code: '5-BOSS', bossId: 'naishu', miscId: 'M11', halfMiscId: 'M12', isBoss: true, en: 'Petrochemical Refinery Tower', zh: '石化煉油魔王城', enemy: { en: 'Nai-Mouse', zh: '奶鼠' } }
    ]
  },
  {
    id: 6,
    dex: '06',
    ex: false,
    color: '#0284c7',
    bossId: 'naimao',
    en: 'Microscopic World II',
    zh: '微觀世界 II',
    stages: [
      { idx: 1, id: '6-1', code: '6-1', minionId: 'lab_goomba', miscId: 'S18', isBoss: false, en: 'Non-Octet Molecules & 3D VSEPR Shapes', zh: '非八隅體分子與立體形狀', enemy: { en: 'Test-Tube Goomba', zh: '試管栗子怪' } },
      { idx: 2, id: '6-2', code: '6-2', minionId: 'cuso4_koopa', miscId: 'S19', isBoss: false, en: 'Hydrogen Bonding & Open Structure of Ice', zh: '氫鍵與冰的開放式結構', enemy: { en: 'Blue-Vitriol Koopa', zh: '膽礬鐵甲龜' } },
      { idx: 3, id: '6-3', code: '6-3', minionId: 'flask_piranha', miscId: 'S20', isBoss: false, en: 'Buckminsterfullerene C₆₀ Properties', zh: '碳六十 C₆₀ 分子結構與性質', enemy: { en: 'Flask Piranha', zh: '燒瓶食人花' } },
      { idx: 4, id: '6-BOSS', code: '6-BOSS', bossId: 'naimao', miscId: 'M13', halfMiscId: 'M14', isBoss: true, en: 'Polarity & H-Bond Palace', zh: '極性分子魔王城', enemy: { en: 'Nai-Cat', zh: '奶貓' } }
    ]
  },
  {
    id: 7,
    dex: '07',
    ex: false,
    color: '#ca8a04',
    bossId: 'naiyu',
    en: 'Redox, Chemical Cells & Electrolysis',
    zh: '氧化還原、化學電池與電解',
    stages: [
      { idx: 1, id: '7-1', code: '7-1', minionId: 'lab_goomba', miscId: 'S21', isBoss: false, en: 'Anode/Cathode Polarity in Cells', zh: '化學電池與電解池陰陽極極性', enemy: { en: 'Test-Tube Goomba', zh: '試管栗子怪' } },
      { idx: 2, id: '7-2', code: '7-2', minionId: 'cuso4_koopa', miscId: 'S22', isBoss: false, en: 'Oxidizing Acids & Redox Reactions', zh: '氧化性酸與氧化還原反應', enemy: { en: 'Blue-Vitriol Koopa', zh: '膽礬鐵甲龜' } },
      { idx: 3, id: '7-3', code: '7-3', minionId: 'flask_piranha', miscId: 'S23', isBoss: false, en: 'Electrolysis with Active Copper Electrodes', zh: '活性銅電極電解與電鍍', enemy: { en: 'Flask Piranha', zh: '燒瓶食人花' } },
      { idx: 4, id: '7-BOSS', code: '7-BOSS', bossId: 'naiyu', miscId: 'M15', halfMiscId: 'M16', isBoss: true, en: 'High-Voltage Brine Reactor', zh: '高壓電解魔王城', enemy: { en: 'Nai-Fish', zh: '奶魚' } }
    ]
  },
  {
    id: 8,
    dex: '08',
    ex: false,
    color: '#db2777',
    bossId: 'naifen',
    en: 'Chemical Reactions & Energy',
    zh: '化學反應與能量',
    stages: [
      { idx: 1, id: '8-1', code: '8-1', minionId: 'lab_goomba', miscId: 'S24', isBoss: false, en: 'Standard States & Standard Enthalpy Changes', zh: '標準狀態與標準焓變定義', enemy: { en: 'Test-Tube Goomba', zh: '試管栗子怪' } },
      { idx: 2, id: '8-2', code: '8-2', minionId: 'cuso4_koopa', miscId: 'S25', isBoss: false, en: 'Simple Calorimetry & Solution Mass', zh: '簡單量熱法與溶液質量計算', enemy: { en: 'Blue-Vitriol Koopa', zh: '膽礬鐵甲龜' } },
      { idx: 3, id: '8-3', code: '8-3', minionId: 'flask_piranha', miscId: 'S26', isBoss: false, en: 'Hess’s Law & Enthalpy Cycles', zh: '赫斯定律與焓變循環', enemy: { en: 'Flask Piranha', zh: '燒瓶食人花' } },
      { idx: 4, id: '8-BOSS', code: '8-BOSS', bossId: 'naifen', miscId: 'M17', halfMiscId: 'M18', isBoss: true, en: 'Calorimeter Flame Citadel', zh: '量熱烈焰魔王城', enemy: { en: 'Nai-Pink', zh: '奶粉' } }
    ]
  },
  {
    id: 9,
    dex: '09',
    ex: false,
    color: '#15803d',
    bossId: 'naitu',
    en: 'Rate of Reaction',
    zh: '反應速率',
    stages: [
      { idx: 1, id: '9-1', code: '9-1', minionId: 'lab_goomba', miscId: 'S27', isBoss: false, en: 'Average vs Instantaneous Rate Tangents', zh: '平均速率與瞬間速率切線斜率', enemy: { en: 'Test-Tube Goomba', zh: '試管栗子怪' } },
      { idx: 2, id: '9-2', code: '9-2', minionId: 'cuso4_koopa', miscId: 'S28', isBoss: false, en: 'Molar Volume of Gases at r.t.p.', zh: '常溫常壓氣體摩耳體積', enemy: { en: 'Blue-Vitriol Koopa', zh: '膽礬鐵甲龜' } },
      { idx: 3, id: '9-3', code: '9-3', minionId: 'flask_piranha', miscId: 'S29', isBoss: false, en: 'Collision Theory & Surface Area', zh: '碰撞理論與表面面積效應', enemy: { en: 'Flask Piranha', zh: '燒瓶食人花' } },
      { idx: 4, id: '9-BOSS', code: '9-BOSS', bossId: 'naitu', miscId: 'M19', halfMiscId: 'M20', isBoss: true, en: 'Kinetic Stopwatch Keep', zh: '動力學秒錶魔王城', enemy: { en: 'Nai-Bunny', zh: '奶兔' } }
    ]
  },
  {
    id: 10,
    dex: '10',
    ex: false,
    color: '#7c3aed',
    bossId: 'dounai',
    en: 'Chemical Equilibrium',
    zh: '化學平衡',
    stages: [
      { idx: 1, id: '10-1', code: '10-1', minionId: 'lab_goomba', miscId: 'S30', isBoss: false, en: 'Pure Solids in Heterogeneous Equilibria', zh: '異相平衡中的純固體效應', enemy: { en: 'Test-Tube Goomba', zh: '試管栗子怪' } },
      { idx: 2, id: '10-2', code: '10-2', minionId: 'cuso4_koopa', miscId: 'S31', isBoss: false, en: 'Reaction Quotient Qc vs Kc Direction', zh: '反應商 Qc 與平衡常數 Kc 比較', enemy: { en: 'Blue-Vitriol Koopa', zh: '膽礬鐵甲龜' } },
      { idx: 3, id: '10-3', code: '10-3', minionId: 'flask_piranha', miscId: 'S32', isBoss: false, en: 'Temperature Shifts & Forward/Backward Rates', zh: '溫度變化對正逆反應速率影響', enemy: { en: 'Flask Piranha', zh: '燒瓶食人花' } },
      { idx: 4, id: '10-BOSS', code: '10-BOSS', bossId: 'dounai', miscId: 'M21', halfMiscId: 'M22', isBoss: true, en: 'Le Chatelier Balance Temple', zh: '勒沙得利爾平衡神殿', enemy: { en: 'Soy-Nai', zh: '豆奶' } }
    ]
  },
  {
    id: 11,
    dex: '11',
    ex: false,
    color: '#ea580c',
    bossId: 'naiji',
    en: 'Chemistry of Carbon Compounds',
    zh: '碳化合物的化學',
    stages: [
      { idx: 1, id: '11-1', code: '11-1', minionId: 'lab_goomba', miscId: 'S33', isBoss: false, en: 'Asymmetric Alkenes & Markovnikov’s Rule', zh: '不對稱烯烴加成與馬科夫尼科夫規則', enemy: { en: 'Test-Tube Goomba', zh: '試管栗子怪' } },
      { idx: 2, id: '11-2', code: '11-2', minionId: 'cuso4_koopa', miscId: 'S34', isBoss: false, en: 'Reflux vs Distillation in Alcohol Oxidation', zh: '醇的回流加熱與即時蒸餾氧化', enemy: { en: 'Blue-Vitriol Koopa', zh: '膽礬鐵甲龜' } },
      { idx: 3, id: '11-3', code: '11-3', minionId: 'flask_piranha', miscId: 'S35', isBoss: false, en: 'Alkaline Ester Hydrolysis & Soap Making', zh: '酯的鹼性水解與酸化步驟', enemy: { en: 'Flask Piranha', zh: '燒瓶食人花' } },
      { idx: 4, id: '11-BOSS', code: '11-BOSS', bossId: 'naiji', miscId: 'M23', halfMiscId: 'M24', isBoss: true, en: 'Chiral Synthesis Castle', zh: '手性有機合成魔王城', enemy: { en: 'Nai-Rooster', zh: '奶雞' } }
    ]
  },
  {
    id: 12,
    dex: '12',
    ex: false,
    color: '#4f46e5',
    bossId: 'naiwa',
    en: 'Patterns in the Chemical World',
    zh: '化學世界中的規律',
    stages: [
      { idx: 1, id: '12-1', code: '12-1', minionId: 'lab_goomba', miscId: 'S36', isBoss: false, en: 'Periodic Variation in Melting Points (Period 3)', zh: '第三週期元素熔點變化規律', enemy: { en: 'Test-Tube Goomba', zh: '試管栗子怪' } },
      { idx: 2, id: '12-2', code: '12-2', minionId: 'cuso4_koopa', miscId: 'S37', isBoss: false, en: 'Bonding & Acid-Base Nature of Period 3 Oxides', zh: '第三週期氧化物的結構與酸鹼性', enemy: { en: 'Blue-Vitriol Koopa', zh: '膽礬鐵甲龜' } },
      { idx: 3, id: '12-3', code: '12-3', minionId: 'flask_piranha', miscId: 'S38', isBoss: false, en: 'Transition Metals, Coloured Ions & Catalysts', zh: '過渡金屬有色離子與催化特性', enemy: { en: 'Flask Piranha', zh: '燒瓶食人花' } },
      { idx: 4, id: '12-BOSS', code: '12-BOSS', bossId: 'naiwa', miscId: 'M25', halfMiscId: 'M26', isBoss: true, en: 'Compulsory Grand Finale Citadel', zh: '必修科終極王座魔王城', enemy: { en: 'Original Nai-Frog', zh: '奶蛙' } }
    ]
  },
  {
    id: 13,
    dex: '13',
    ex: true,
    color: '#0d9488',
    bossId: 'naidan',
    en: 'Industrial Chemistry [Elective E1]',
    zh: '工業化學 [選修 E1]',
    stages: [
      { idx: 1, id: '13-1', code: '13-1', minionId: 'lab_goomba', miscId: 'S39', isBoss: false, en: 'Rate Equations & Experimental Orders', zh: '速率方程與實驗反應級數', enemy: { en: 'Test-Tube Goomba', zh: '試管栗子怪' } },
      { idx: 2, id: '13-2', code: '13-2', minionId: 'cuso4_koopa', miscId: 'S40', isBoss: false, en: 'Maxwell-Boltzmann Curves & Activation Energy', zh: '麥克斯韋-波爾茲曼分佈曲線與活化能', enemy: { en: 'Blue-Vitriol Koopa', zh: '膽礬鐵甲龜' } },
      { idx: 3, id: '13-3', code: '13-3', minionId: 'flask_piranha', miscId: 'S41', isBoss: false, en: 'Chlor-Alkali Membrane Cell & Green Chemistry', zh: '氯鹼隔膜電解池與綠色化學', enemy: { en: 'Flask Piranha', zh: '燒瓶食人花' } },
      { idx: 4, id: '13-BOSS', code: '13-BOSS', bossId: 'naidan', miscId: 'M27', halfMiscId: 'M28', isBoss: true, en: 'Haber Reactor Dome [E1]', zh: '哈伯高壓合成巨蛋 [E1]', enemy: { en: 'Nai-Egg', zh: '奶蛋' } }
    ]
  },
  {
    id: 14,
    dex: '15',
    ex: true,
    color: '#b45309',
    bossId: 'sigmanaiwa',
    en: 'Analytical Chemistry [Elective E3]',
    zh: '分析化學 [選修 E3]',
    stages: [
      { idx: 1, id: '14-1', code: '14-1', minionId: 'lab_goomba', miscId: 'S42', isBoss: false, en: 'Qualitative Functional Group Tests (2,4-DNP & Tollens’)', zh: '官能基定性測試 (2,4-DNP 與托倫斯試劑)', enemy: { en: 'Test-Tube Goomba', zh: '試管栗子怪' } },
      { idx: 2, id: '14-2', code: '14-2', minionId: 'cuso4_koopa', miscId: 'S43', isBoss: false, en: 'Chromatography (TLC / Paper) & Rf Values', zh: '薄層與紙色譜法及比移值 Rf', enemy: { en: 'Blue-Vitriol Koopa', zh: '膽礬鐵甲龜' } },
      { idx: 3, id: '14-3', code: '14-3', minionId: 'flask_piranha', miscId: 'S44', isBoss: false, en: 'Mass Spectrometry Fragmentation & Base Peak', zh: '質譜裂解碎片離子與基峰分析', enemy: { en: 'Flask Piranha', zh: '燒瓶食人花' } },
      { idx: 4, id: '14-BOSS', code: '14-BOSS', bossId: 'sigmanaiwa', miscId: 'M29', halfMiscId: 'M30', isBoss: true, en: 'Sigma True Finale Sanctum [E3]', zh: '西格瑪真結局終極聖殿 [E3]', enemy: { en: 'Sigma Nai-Frog', zh: '西格瑪奶蛙' } }
    ]
  }
];

// ============================================================================
// 4. 6 HUMOROUS HONG KONG WEAPONS & 10 PROTAGONIST OUTFITS (EXTERNAL <img> READY)
// ============================================================================
export const WEAPONS_DATA = [
  {
    id: 'weapon-paper',
    img: '/weapons/weapon-paper.png',
    emoji: '📜',
    price: 0,
    name: { en: 'Rolled-Up Past Paper', zh: '捲起嘅 Past Paper' },
    sfx: { en: 'THWACK! 15-Year Past Paper Mental Crit!', zh: '啪！歷屆 Past Paper 精神重擊！' },
    desc: {
      en: 'Free starter relic! Rolled into a tight cylinder with a red rubber band—slaps misconceptions awake!',
      zh: '免費新手神器！捲成實心圓筒加條紅橡筋，一棍拍醒所有亂背答案嘅迷思怪！'
    }
  },
  {
    id: 'weapon-broom',
    img: '/weapons/weapon-broom.png',
    emoji: '🧹',
    price: 80,
    name: { en: 'Mum’s Plastic Broom', zh: '阿媽牌膠掃把' },
    sfx: { en: 'SWOOSH! Mum’s Broom Sweeps the Lab Clean!', zh: '唰！阿媽牌膠掃把大掃除清場！' },
    desc: {
      en: 'Classic Hong Kong household broom—one sweep clears every careless DSE trap off the table!',
      zh: '屋企大掃除神器，一棍橫掃千軍清走晒所有化學審題陷阱！'
    }
  },
  {
    id: 'weapon-hanger',
    img: '/weapons/weapon-hanger.png',
    emoji: '🧥',
    price: 120,
    name: { en: 'Pink Plastic Hanger', zh: '奪命粉紅膠衣架' },
    sfx: { en: 'WHOOSH-SNAP! Childhood Memory Armor-Break!', zh: '咻—啪！膠衣架童年陰影破防暴擊！' },
    desc: {
      en: 'Aerodynamic whistle deals bonus true damage—even Sigma Nai-Frog sweats on sight!',
      zh: '破風聲自帶穿透真實傷害，童年陰影級破防神器，奶龍見到即刻冒冷汗！'
    }
  },
  {
    id: 'weapon-selfie',
    img: '/weapons/weapon-selfie.png',
    emoji: '🤳',
    price: 160,
    name: { en: 'Telescopic Selfie Stick', zh: '伸縮閃光自拍棍' },
    sfx: { en: 'CLICK-FLASH ⚡! Long-Range Weak-Spot Poke!', zh: '咔嚓⚡！自拍棍超遠距離篤爆弱點！' },
    desc: {
      en: 'Extends 1.5 metres to poke weak points and snaps a flash selfie with dizzy bosses!',
      zh: '一棍伸長篤中死穴，順便開埋閃光燈同殘血頭暈嘅奶龍自拍打卡！'
    }
  },
  {
    id: 'weapon-slipper',
    img: '/weapons/weapon-slipper.png',
    emoji: '🩴',
    price: 220,
    name: { en: 'Red-White-Blue Market Slipper', zh: '街市紅白藍膠拖鞋' },
    sfx: { en: 'SMACK! Homing Slipper Precision Strike!', zh: '啪嗒！紅白藍飛拖鞋精準制導命中！' },
    desc: {
      en: 'Wet-market auntie certified homing projectile—never misses anyone guessing ABCD blindly!',
      zh: '街市認證精準制導飛拖鞋，專拍一切唔睇題目亂撞 ABCD 嘅迷思怪獸！'
    }
  },
  {
    id: 'weapon-pan',
    img: '/weapons/weapon-pan.png',
    emoji: '🍳',
    price: 300,
    name: { en: 'Mindficient Cast-Iron Pan', zh: '思鋒黑鐵平底鑊' },
    sfx: { en: 'CLANG!! Giant Metallic Lattice 5** Smash!', zh: '噹！！黑鐵平底鑊巨型金屬結構 5** 超渡！' },
    desc: {
      en: 'Delocalized electrons conduct heat while heavy iron delivers an ear-ringing 5** knockout!',
      zh: '巨型金屬結構導熱兼防彈，打出震耳欲聾「噹！」一聲 5** 終極重擊！'
    }
  }
];

export const SHOP_SKINS = [
  {
    id: 'howard-classic',
    who: 'Howard',
    spriteImg: '/sprite-him.png',
    avatarImg: '/avatar-him.png',
    price: 0,
    badge: '👕 HERO 2 原裝',
    ringCls: 'ring-4 ring-emerald-400 bg-emerald-50',
    name: { en: 'Classic Cream Striped Shirt', zh: '經典米白直紋恤衫' },
    desc: { en: 'Default unlocked! Center-parted dark-brown hair, crisp striped shirt & pleated dark trousers.', zh: '預設免費！CHARACTER SELECT 原款米白直紋捲袖恤衫配高腰西褲。' }
  },
  {
    id: 'howard-suit',
    who: 'Howard',
    spriteImg: '/avatars/howard-suit.png',
    avatarImg: '/avatar-him.png',
    price: 0,
    badge: '👔 金釦西裝',
    ringCls: 'ring-4 ring-indigo-600 bg-indigo-50',
    name: { en: 'Navy Gold-Button Double-Breasted Suit', zh: '海軍藍雙排金釦西裝' },
    desc: { en: 'Free unlocked! Sharp navy double-breasted blazer with gold buttons & silver-grey tie.', zh: '免費解鎖！走廊相片同款海軍藍雙排金釦西裝配銀灰領呔與皮帶手錶。' }
  },
  {
    id: 'howard-lab',
    who: 'Howard',
    spriteImg: '/avatars/howard-lab.png',
    avatarImg: '/avatar-him.png',
    price: 140,
    badge: '🧪 酚酞白袍',
    ringCls: 'ring-4 ring-pink-500 bg-pink-50',
    name: { en: 'DSE Lab Coat & Goggles', zh: 'DSE 實驗護目鏡白袍' },
    desc: { en: 'Forehead safety goggles, crisp white lab coat & glowing pink phenolphthalein flask!', zh: '額頭戴安全護目鏡、身穿純白實驗長袍，手舉粉紅酚酞錐形瓶！' }
  },
  {
    id: 'howard-ski',
    who: 'Howard',
    spriteImg: '/avatars/howard-ski.png',
    avatarImg: '/avatar-him.png',
    price: 180,
    badge: '🥽 冰川滑雪',
    ringCls: 'ring-4 ring-sky-400 bg-sky-50',
    name: { en: 'Hokkaido Carving Ski Jacket', zh: '極地冰川滑雪羽絨' },
    desc: { en: 'Silver-blue reflective ski goggles with high-collar royal-blue chevron ski jacket!', zh: '銀藍反光滑雪護目鏡配高領藍白 V 紋滑雪戰衣！' }
  },
  {
    id: 'howard-king',
    who: 'Howard',
    spriteImg: '/avatars/howard-king.png',
    avatarImg: '/avatar-him.png',
    price: 240,
    badge: '👑 皇室披風',
    ringCls: 'ring-4 ring-amber-400 bg-amber-50',
    name: { en: 'Royal Tuxedo & Crimson Cape', zh: '皇室燕尾服國王披風' },
    desc: { en: 'Tilted golden crown, crimson royal cape, black bow-tie tuxedo & rose boutonniere!', zh: '斜戴黃金小皇冠、鮮紅皇室長披風、黑煲呔燕尾服配玫瑰襟花！' }
  },
  {
    id: 'howard-summer',
    who: 'Howard',
    spriteImg: '/avatars/howard-summer.png',
    avatarImg: '/avatar-him.png',
    price: 260,
    badge: '🕶️ 夏日黑超',
    ringCls: 'ring-4 ring-cyan-500 bg-cyan-50',
    name: { en: 'Summer Shades Resort Look', zh: '夏日黑超渡假裝' },
    desc: { en: 'Sleek dark sunglasses, breezy summer beach style & confident 5** smile!', zh: '清爽黑超太陽眼鏡配夏日渡假造型，氣場全開！' }
  },
  {
    id: 'kat-wedding',
    who: 'Katherine',
    spriteImg: '/sprite-her.png',
    avatarImg: '/avatar-her.png',
    price: 0,
    badge: '💐 HERO 1 原裝',
    ringCls: 'ring-4 ring-rose-300 bg-rose-50',
    name: { en: 'Off-Shoulder Lace Bridal Gown', zh: '純白露肩花球婚紗' },
    desc: { en: 'Default unlocked! Pearl drop earrings, bridal veil updo & blush-pink rose bouquet.', zh: '預設免費！CHARACTER SELECT 原款珍珠吊墜耳環、頭紗低盤髮配粉白玫瑰花球。' }
  },
  {
    id: 'kat-cheongsam',
    who: 'Katherine',
    spriteImg: '/avatars/kat-cheongsam.png',
    avatarImg: '/avatar-her.png',
    price: 0,
    badge: '🌸 繁花旗袍',
    ringCls: 'ring-4 ring-emerald-600 bg-emerald-50',
    name: { en: 'Vintage Tramway Floral Cheongsam', zh: '復古電車繁花旗袍' },
    desc: { en: 'Free unlocked! Deep emerald-green floral qipao inspired by classic Hong Kong tramways.', zh: '免費解鎖！電車站相片同款深墨綠底紅金繁花立領旗袍。' }
  },
  {
    id: 'kat-fairy',
    who: 'Katherine',
    spriteImg: '/avatars/kat-fairy.png',
    avatarImg: '/avatar-her.png',
    price: 200,
    badge: '✨ 星光仙子',
    ringCls: 'ring-4 ring-purple-400 bg-purple-50',
    name: { en: 'Ice-Tiara Starlight Fairy', zh: '冰雪皇冠星光仙子' },
    desc: { en: 'Ice-blue crystal tiara, plush white shawl, ombré gown & rainbow prism wand!', zh: '冰藍水晶皇冠、純白毛毛披肩、紫粉漸變禮服配七彩星光魔杖！' }
  },
  {
    id: 'kat-summer',
    who: 'Katherine',
    spriteImg: '/avatars/kat-summer.png',
    avatarImg: '/avatar-her.png',
    price: 180,
    badge: '👒 草帽渡假',
    ringCls: 'ring-4 ring-amber-400 bg-amber-50',
    name: { en: 'Woven Sunhat Summer Breeze', zh: '夏日草帽渡假風' },
    desc: { en: 'Checkered straw sunhat, dark sunglasses, pearl pendant & denim shorts!', zh: '編織草帽、黑超太陽眼鏡、珍珠吊墜配清爽渡假穿搭！' }
  }
];

// ============================================================================
// 5. DIRECTION A RPG MAIN STORY SCRIPTS: 《5** 天書與同分異構體幻象》
// ============================================================================
export const STORY_SCRIPTS = {
  prologue: [
    {
      speaker: { en: 'Narrator • Mindficient Lab (Shop S83)', zh: '旁白 • 思鋒實驗室' },
      role: 'system',
      text: {
        en: ' Weeks before the HKDSE Chemistry exam, thunder cracks above Tseung Kwan O! #15 Sigma Nai-Frog leads the 15-member Nailong Clan in a midnight raid!',
        zh: '距離 HKDSE 化學開考只剩最後倒數，將軍澳夜空突然電閃雷鳴！終極魔王「#15 西格瑪奶蛙」率領《奶家族譜》突襲思鋒實驗室！'
      }
    },
    {
      speaker: { en: '#15 Sigma Nai-Frog (True Overlord)', zh: '#15 西格瑪奶蛙（終極真魔王）' },
      role: 'boss',
      bossId: 'sigmanaiwa',
      miscRef: 'M01',
      text: {
        en: 'Mwahaha! Miss Katherine and your《5** Chemistry Grimoire》are mine! With my Brainwash Hex, every candidate in Hong Kong now believes PURE GASEOUS HCl(g) contains H⁺ ions and conducts electricity!',
        zh: '姆哈哈哈！Miss Katherine 同本《5** 化學天書》我帶走啦！我已經向全港考生施放「迷思洗腦咒」——而家個個都以為「純氣態氯化氫 HCl(g) 入面有 H⁺ 離子識導電」！'
      }
    },
    {
      speaker: { en: '#14 Nai-Swirl (Prologue Envoy)', zh: '#14 奶屎（序章沙包特使）' },
      role: 'boss',
      bossId: 'naishi',
      miscRef: 'M02',
      text: {
        en: 'Hehehe! And my second hex makes everyone write that ALL Group 0 noble gases have 8 outermost shell electrons! Nobody can score 5** now!',
        zh: '嘿嘿嘿！我仲加多重洗腦咒，令大家深信「所有第 0 族貴氣體最外層都有 8 粒電子」！睇你點救人！'
      }
    },
    {
      speaker: { en: 'Miss Katherine (Captured in Crystal Cage)', zh: 'Miss Katherine（被困水晶籠）' },
      role: 'kat',
      text: {
        en: 'Howard! Don’t fall for their wording traps! Pure HCl(g) only has simple covalent molecules, and Helium only has a duplet of 2 outer electrons! Come break their illusions!',
        zh: 'Howard！千祈唔好俾佢哋啲字眼陰到！純氣態 HCl(g) 只有簡單共價分子無自由離子，而氦氣 He 最外層只有 2 粒電子（二隅體）咋！我沿途留低破關錦囊等你！'
      }
    },
    {
      speaker: { en: 'Howard Sir (Grabbing Rolled Past Paper & Broom)', zh: 'Howard Sir（隨手執起捲起嘅 Past Paper 同膠掃把）' },
      role: 'howard',
      text: {
        en: 'Tampering with DSE Chemistry concepts on my watch?! Hold tight, Katherine—I’m clearing every single world and smashing all 74 misconceptions back to zero!',
        zh: '居然敢喺我面前亂改 DSE 化學 Concept？！Katherine 等我——我即刻拎份 Past Paper 拍醒晒呢班奶龍，破盡 14 個世界 74 個致命迷思救你出嚟！'
      }
    }
  ],

  // Triggered when defeating Worlds 1–11 & World 13 Bosses ("Isomer Illusion" twist!)
  buildIsomerOutro: (world) => [
    {
      speaker: { en: `${world.stages[world.stages.length - 1].enemy.en} (0 / 15 HP!)`, zh: `${world.stages[world.stages.length - 1].enemy.zh}（15 格血清零！）` },
      role: 'boss',
      bossId: world.bossId,
      text: {
        en: 'POOF!! Cough cough... You saw right through my DSE trap! Wait—that cage doesn’t hold the real princess!',
        zh: '嘭！！咳咳……居然連我最陰濕嘅 DSE 概念陷阱都識穿埋！不過籠入面嗰個唔係真嘅公主嚟㗎！'
      }
    },
    {
      speaker: { en: 'Howard Sir', zh: 'Howard Sir' },
      role: 'howard',
      text: {
        en: `Wait—the captive dissolved into golden sparkles?! Don’t tell me... another ISOMER ILLUSION (同分異構體幻象): same molecular formula, wrong structural connectivity!`,
        zh: '咦？！鐵籠入面嘅身影化做金光消散咗……唔通又係奶龍變出嚟嘅「同分異構體幻象（Isomer Illusion）」——分子式一樣，但結構接駁完全唔同？！'
      }
    },
    {
      speaker: { en: 'Miss Katherine’s Hologram Scroll', zh: 'Miss Katherine 留低嘅破關錦囊' },
      role: 'kat',
      text: {
        en: `Well done clearing World ${world.id} (${world.en})! Keep this 5** Marking Scroll—Sigma Nai-Frog dragged me deeper toward the next citadel!`,
        zh: `做得好呀 Howard！成功破除 World ${world.id}（${world.zh}）嘅迷思幻象！收好呢卷 5** 破關錦囊，西格瑪奶蛙帶住真身退咗去下一座魔王城啦！`
      }
    }
  ],

  // World 12 Compulsory Finale Ending (#12 奶蛙)
  w12CompulsoryEnding: [
    {
      speaker: { en: '#12 Original Nai-Frog (Compulsory Overlord)', zh: '#12 奶蛙（奶家開創者 • 必修終極領主）' },
      role: 'boss',
      bossId: 'naiwa',
      text: {
        en: 'Impossible!! You conquered all 12 Compulsory Worlds—from Planet Earth all the way to Period 3 Oxides and Transition Metals!',
        zh: '唔可能！！你竟然由地球一路破關斬將，連第三週期氧化物同過渡金屬都難唔到你，打通晒全部 12 個必修世界？！'
      }
    },
    {
      speaker: { en: 'Howard Sir', zh: 'Howard Sir' },
      role: 'howard',
      text: {
        en: 'We recovered all 12 Compulsory chapters of the《5** Chemistry Grimoire》! Wait... why is the final golden lock on Katherine’s cage still glowing?',
        zh: '《5** 化學天書》必修十二章已經全數奪回！等等……點解困住 Katherine 嘅最後一道黃金封印仲閃緊光？'
      }
    },
    {
      speaker: { en: 'Miss Katherine', zh: 'Miss Katherine' },
      role: 'kat',
      text: {
        en: ' COMPULSORY ENDING UNLOCKED! Sigma Nai-Frog hid the master key inside the two Elective Citadels—World 13 Industrial Chemistry [E1] and World 14 Analytical Chemistry [E3]! Let’s finish him for the True 5** Ending!',
        zh: '🎉【必修結局達成】！西格瑪奶蛙將真鎖匙藏咗喺最後兩座選修聖殿——World 13《工業化學 E1》同 World 14《分析化學 E3》！一鼓作氣衝埋真結局啦！'
      }
    }
  ],

  // World 14 True 5** Ending (#15 西格瑪奶蛙)
  w14TrueEnding: [
    {
      speaker: { en: '#15 Sigma Nai-Frog (Defeated!)', zh: '#15 西格瑪奶蛙（徹底敗北！）' },
      role: 'boss',
      bossId: 'sigmanaiwa',
      text: {
        en: 'My IR spectra... my Mass Spec base peaks... my Mohr’s titration pH trap... ALL SHATTERED?! Fine! You truly earned the title of 5** Grand Alchemist!',
        zh: '我嘅紅外光譜 C=O 陷阱……質譜基峰迷思……仲有莫爾法滴定 pH 陰招……竟然全部俾你破晒？！我認輸啦，你哋先係真正嘅 DSE 5** 煉金宗師！'
      }
    },
    {
      speaker: { en: 'Miss Katherine (Rescued for Real!)', zh: 'Miss Katherine（真身正式獲救！）' },
      role: 'kat',
      text: {
        en: 'No more Isomer Illusions—it’s really me this time! Every single one of the 74 HKDSE Chemistry misconceptions has been purified, and the《5** Grimoire》is complete!',
        zh: '今次唔再係同分異構體幻象，係真身啦！全港考生腦入面 74 個致命化學迷思已經全數淨化，《5** 化學天書》正式完璧歸趙！'
      }
    },
    {
      speaker: { en: 'Howard Sir & Miss Katherine', zh: 'Howard Sir & Miss Katherine' },
      role: 'howard',
      text: {
        en: '🏆 TRUE 5** ENDING COMPLETE! Congratulations, Mindficient Warriors—carry this crystal-clear conceptual precision straight into the real HKDSE exam hall!',
        zh: '🏆【真・5** 終極大結局達成】！恭喜各位思鋒勇者——記住呢份一眼睇穿字眼陷阱嘅清晰概念，昂首步入真正嘅 DSE 試場摘星啦！'
      }
    }
  ]
};
