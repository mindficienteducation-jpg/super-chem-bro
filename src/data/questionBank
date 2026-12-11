// src/data/questionBank.js
// Master HKDSE In-Syllabus Question Engine (Worlds 1–14) + 8-Tier Hero Title System

import { WORLDS_DATA } from './worldsData';
import { MISCONCEPTIONS_MAP } from './misconceptionsData';
import {
  DIFFICULTY_META,
  shuffleArray,
  makeBiQ,
  RAW_QUESTIONS_W1_TO_W6,
  buildParametricW1ToW6
} from './qbCompulsory1';
import {
  RAW_QUESTIONS_W7_TO_W12,
  buildParametricW7ToW12
} from './qbCompulsory2';

export { DIFFICULTY_META, makeBiQ };

// ============================================================================
// 1. 8-TIER HKDSE HERO TITLE / RANK PROGRESSION SYSTEM (Lv.U -> Lv.5**)
// ============================================================================
export const EXP_REWARDS = {
  byDifficulty: { 1: 15, 2: 25, 3: 40 },
  streakBonus: 8,       // Extra EXP per answer when streak >= 5
  subStageClear: 80,    // Bonus EXP on clearing any sub-stage
  bossStageClear: 240,  // Bonus EXP on clearing a World Boss
  finalBossClear: 1500  // Grand Finale EXP burst on defeating World 14 Sigma Boss!
};

export const HERO_TITLES = [
  {
    rankIdx: 0,
    grade: 'U',
    minExp: 0,
    icon: '🐣',
    badgeCls: 'bg-slate-200 text-slate-800 border-slate-500',
    glowCls: '',
    title: {
      zh: 'HKDSE CHEM Level U 菜雞',
      en: 'HKDSE CHEM Level U — Lab Rookie'
    }
  },
  {
    rankIdx: 1,
    grade: '1',
    minExp: 200,
    icon: '🌱',
    badgeCls: 'bg-emerald-100 text-emerald-900 border-emerald-600',
    glowCls: '',
    title: {
      zh: 'HKDSE CHEM Level 1 初心者',
      en: 'HKDSE CHEM Level 1 — Novice Apprentice'
    }
  },
  {
    rankIdx: 2,
    grade: '2',
    minExp: 700,
    icon: '🧪',
    badgeCls: 'bg-sky-100 text-sky-950 border-sky-600',
    glowCls: '',
    title: {
      zh: 'HKDSE CHEM Level 2 略有小成的新手',
      en: 'HKDSE CHEM Level 2 — Rising Adventurer'
    }
  },
  {
    rankIdx: 3,
    grade: '3',
    minExp: 1800,
    icon: '⚗️',
    badgeCls: 'bg-blue-200 text-blue-950 border-blue-700',
    glowCls: '',
    title: {
      zh: 'HKDSE CHEM Level 3 穩紮穩打的煉金士',
      en: 'HKDSE CHEM Level 3 — Steady Alchemist'
    }
  },
  {
    rankIdx: 4,
    grade: '4',
    minExp: 3600,
    icon: '🔬',
    badgeCls: 'bg-indigo-200 text-indigo-950 border-indigo-700',
    glowCls: '',
    title: {
      zh: 'HKDSE CHEM Level 4 獨當一面的實驗精英',
      en: 'HKDSE CHEM Level 4 — Lab Vanguard'
    }
  },
  {
    rankIdx: 5,
    grade: '5',
    minExp: 6500,
    icon: '🔥',
    badgeCls: 'bg-purple-200 text-purple-950 border-purple-700',
    glowCls: 'shadow-[0_0_10px_rgba(168,85,247,0.45)]',
    title: {
      zh: 'HKDSE CHEM Level 5 破盡迷思的化學高手',
      en: 'HKDSE CHEM Level 5 — Concept Master'
    }
  },
  {
    rankIdx: 6,
    grade: '5*',
    minExp: 10500,
    icon: '🌟',
    badgeCls: 'bg-amber-200 text-amber-950 border-amber-600',
    glowCls: 'shadow-[0_0_14px_rgba(245,158,11,0.65)]',
    title: {
      zh: 'HKDSE CHEM Level 5* 摘星殿堂宗師',
      en: 'HKDSE CHEM Level 5* — Star Grandmaster'
    }
  },
  {
    rankIdx: 7,
    grade: '5**',
    minExp: 15000,
    requiresFinalBoss: true, // True endgame rank unlocked upon reaching 15,000 EXP & defeating 14-BOSS!
    icon: '👑',
    badgeCls: 'bg-gradient-to-r from-amber-300 via-yellow-200 to-cyan-300 text-slate-950 border-slate-950',
    glowCls: 'shadow-[0_0_18px_rgba(6,182,212,0.85)]',
    title: {
      zh: 'HKDSE CHEM Level 5** 化學大魔王',
      en: 'HKDSE CHEM Level 5** — Ultimate Chem Overlord'
    }
  }
];

export const getHeroTitleProgress = (exp = 0, clearedStages = []) => {
  const safeExp = Math.max(0, Number(exp) || 0);
  const finalBossCleared = clearedStages.includes('14-BOSS');

  let current = HERO_TITLES[0];
  for (const tier of HERO_TITLES) {
    if (safeExp >= tier.minExp) {
      if (tier.requiresFinalBoss && !finalBossCleared) continue;
      current = tier;
    }
  }

  const next = HERO_TITLES[current.rankIdx + 1] || null;
  if (!next) {
    return {
      current,
      next: null,
      pct: 100,
      expToNext: 0,
      needsFinalBossOnly: false
    };
  }

  const span = Math.max(1, next.minExp - current.minExp);
  const gained = Math.max(0, safeExp - current.minExp);
  const rawPct = Math.min(100, Math.round((gained / span) * 100));
  const needsFinalBossOnly = Boolean(next.requiresFinalBoss && safeExp >= next.minExp && !finalBossCleared);

  return {
    current,
    next,
    pct: needsFinalBossOnly ? 99 : rawPct,
    expToNext: Math.max(0, next.minExp - safeExp),
    needsFinalBossOnly
  };
};

// ============================================================================
// 2. IN-PLACE SYLLABUS ALIGNMENT PATCH (REMOVES C60 & HETEROGENEOUS EQUILIBRIUM)
// ============================================================================
let patchApplied = false;
export const applyDseSyllabusPatch = () => {
  if (patchApplied) return;
  patchApplied = true;

  // Patch Stage 6-3: Replace C60 (deleted in 2018/2021 Guide) with Molecular Shape & Contact Area van der Waals'
  const w6 = WORLDS_DATA.find((w) => w.id === 6);
  const st63 = w6?.stages?.find((s) => s.code === '6-3');
  if (st63) {
    st63.en = 'Molecular Contact Area, H-Bonding & Viscosity';
    st63.zh = '分子接觸面積、范德華力與黏度比較';
  }
  if (MISCONCEPTIONS_MAP.S20) {
    Object.assign(MISCONCEPTIONS_MAP.S20, {
      topic: { en: 'Boiling Points of Straight-Chain vs Branched Isomers', zh: '直鏈與支鏈同分異構體的范德華力比較' },
      taunt: {
        en: 'Pentane and 2,2-dimethylpropane both have the formula C₅H₁₂ (same molecular mass), so they have the exact same boiling point!',
        zh: '戊烷同 2,2-二甲基丙烷分子式都係 C₅H₁₂（相對分子質量一模一樣），所以兩者沸點必定完全相同！'
      },
      rebuttal: {
        en: 'Shape matters! Rod-shaped straight-chain pentane molecules have a LARGER area of contact than spherical branched 2,2-dimethylpropane, giving pentane stronger van der Waals’ forces and a higher boiling point (36 °C vs 9.5 °C)!',
        zh: '分子形狀會影響引力！直鏈棒狀戊烷分子之間嘅接觸表面面積大過球狀支鏈嘅 2,2-二甲基丙烷，范德華力更強，所以戊烷沸點更高（36 °C vs 9.5 °C）！'
      },
      katTip: {
        en: 'Exam Tip: Do NOT split van der Waals’ forces into sub-types—just compare (1) molecular size/electrons and (2) molecular contact area!',
        zh: '審題貼士：比較范德華力強弱只需答兩點——(1) 分子大小／電子總數；同分異構體則答 (2) 直鏈分子接觸面積較大！'
      }
    });
  }

  // Patch Stage 10-1: Replace Heterogeneous CaCO3(s) with Homogeneous Fe3+/SCN- Dilution Equilibrium
  const w10 = WORLDS_DATA.find((w) => w.id === 10);
  const st101 = w10?.stages?.find((s) => s.code === '10-1');
  if (st101) {
    st101.en = 'Homogeneous Equilibrium: Fe³⁺(aq) / SCN⁻(aq) Shifts';
    st101.zh = '均相平衡特徵與 Fe³⁺(aq) / SCN⁻(aq) 移動';
  }
  if (MISCONCEPTIONS_MAP.S30) {
    Object.assign(MISCONCEPTIONS_MAP.S30, {
      topic: { en: 'Adding Reactant to Homogeneous Fe³⁺/SCN⁻ Equilibrium', zh: '向 Fe³⁺/SCN⁻ 均相平衡加入反應物與 Kc 不變鐵律' },
      taunt: {
        en: 'In Fe³⁺(aq) + SCN⁻(aq) ⇌ Fe(SCN)²⁺(aq) (deep red), adding extra KSCN(aq) consumes ALL Fe³⁺(aq) to zero and increases Kc!',
        zh: '喺 Fe³⁺(aq) + SCN⁻(aq) ⇌ Fe(SCN)²⁺(aq)（深紅）均相平衡入面，加多啲 KSCN(aq) 會將 Fe³⁺ 100% 耗盡清零，仲會令 Kc 變大！'
      },
      rebuttal: {
        en: 'In a reversible homogeneous reaction, NO reactant drops to zero! Adding SCN⁻(aq) makes Qc < Kc so equilibrium shifts right (deeper red), while Kc stays 100% UNCHANGED at constant temperature!',
        zh: '可逆均相平衡入面所有物種共存，絕不會有反應物清零！加 SCN⁻(aq) 令 Qc < Kc，平衡向右移變深紅，但在恆溫下 Kc 100% 保持不變！'
      },
      katTip: {
        en: 'Exam Tip: Concentration changes shift equilibrium position via Qc vs Kc, yet NEVER alter the value of Kc!',
        zh: '審題貼士：改變濃度只會令平衡位置移動，只要溫度不變，平衡常數 Kc 數值絕對不變！'
      }
    });
  }
};
applyDseSyllabusPatch();

// ============================================================================
// 3. CURATED ELECTIVE QUESTIONS: WORLD 13 [E1] & WORLD 14 [E3] (NO MATERIALS!)
// ============================================================================
export const RAW_QUESTIONS_W13_TO_W14 = [
  // ------------ WORLD 13: INDUSTRIAL CHEMISTRY (TOPIC XIII — ELECTIVE E1) ------------
  {
    id: 'w13_01',
    worldId: 13,
    stages: ['13-1', '13-BOSS'],
    difficulty: 2,
    topic: { en: '13-1 • Rate Equation & Units of Rate Constant k [E1]', zh: '13-1 • 速率方程與速率常數 k 的單位 [選修 E1]' },
    prompt: {
      en: 'From initial-rate experiments at 298 K, the rate equation for 2NO(g) + Cl₂(g) ➔ 2NOCl(g) is found to be Rate = k[NO(g)]²[Cl₂(g)]. What are the overall order of reaction and the units of rate constant k?',
      zh: '由 298 K 下的初始速率實驗測得 2NO(g) + Cl₂(g) ➔ 2NOCl(g) 的速率方程為 Rate = k[NO(g)]²[Cl₂(g)]。求反應總級數及速率常數 k 的單位：'
    },
    correct: {
      en: 'Overall order = 3 | Units of k = dm⁶ mol⁻² s⁻¹',
      zh: '總級數 = 3 ｜ k 的單位 = dm⁶ mol⁻² s⁻¹'
    },
    wrongs: [
      { en: 'Overall order = 3 | Units of k = mol² dm⁻⁶ s⁻¹', zh: '總級數 = 3 ｜ k 的單位 = mol² dm⁻⁶ s⁻¹' },
      { en: 'Overall order = 2 | Units of k = dm³ mol⁻¹ s⁻¹', zh: '總級數 = 2 ｜ k 的單位 = dm³ mol⁻¹ s⁻¹' },
      { en: 'Overall order = 3 | Units of k = s⁻¹', zh: '總級數 = 3 ｜ k 的單位 = s⁻¹' }
    ],
    exp: {
      en: 'Overall order = 2 + 1 = 3. k = Rate ÷ ([NO]²[Cl₂]) = (mol dm⁻³ s⁻¹) ÷ (mol dm⁻³)³ = mol⁻² dm⁶ s⁻¹ (written as dm⁶ mol⁻² s⁻¹).',
      zh: '反應總級數 = 2 + 1 = 3；k 的單位 = (mol dm⁻³ s⁻¹) ÷ (mol dm⁻³)³ = dm⁶ mol⁻² s⁻¹。'
    }
  },
  {
    id: 'w13_02',
    worldId: 13,
    stages: ['13-2', '13-BOSS'],
    difficulty: 3,
    diagramId: 'diag_boltzmann',
    topic: { en: '13-2 • Maxwell-Boltzmann Distribution Curve [E1]', zh: '13-2 • 麥克斯韋-波爾茲曼分佈曲線 [選修 E1]' },
    prompt: {
      en: 'When the temperature of a gaseous reaction mixture is increased from T₁ to T₂ (without adding a catalyst), how does the Maxwell-Boltzmann distribution curve change?',
      zh: '在不加催化劑的情況下把氣體反應混合物由 T₁ 升溫至 T₂，麥克斯韋-波爾茲曼分佈曲線會有何變化？'
    },
    correct: {
      en: 'Peak shifts right and becomes LOWER; total area under curve and Ea stay unchanged; shaded area (E ≥ Ea) increases markedly.',
      zh: '波峰向右移且變矮；曲線下總面積及活化能 Ea 保持不變；能量 E ≥ Ea 的粒子比例大幅增加。'
    },
    wrongs: [
      { en: 'Peak shifts right and becomes TALLER; activation energy Ea decreases.', zh: '波峰向右移且變高；活化能 Ea 減小。' },
      { en: 'Total area under the curve increases while the peak height stays unchanged.', zh: '曲線下總面積增大，而波峰高度保持不變。' },
      { en: 'Peak position stays fixed while the Ea vertical line shifts to the left.', zh: '波峰位置不變，而代表活化能 Ea 的垂直線向左移。' }
    ],
    exp: {
      en: 'Total area represents the total number of gas molecules (constant). As the curve broadens to higher kinetic energies at T₂, the peak height MUST drop! Only a catalyst shifts Ea left.',
      zh: '曲線下總面積代表氣體分子總數（恆定不變），因此升溫令曲線向右拉闊時，波峰高度必定下降！升溫不會改變 Ea（只有催化劑才會降低 Ea）。'
    }
  },
  {
    id: 'w13_03',
    worldId: 13,
    stages: ['13-2', '13-3', '13-BOSS'],
    difficulty: 2,
    topic: { en: '13-3 • Haber Process Feedstocks & Compromise Conditions [E1]', zh: '13-3 • 哈伯法原料來源與折衷條件 [選修 E1]' },
    prompt: {
      en: 'In the industrial manufacture of ammonia via the Haber process N₂(g) + 3H₂(g) ⇌ 2NH₃(g) (ΔH = −92 kJ mol⁻¹), which row correctly states the H₂ feedstock source and the industrial reaction conditions?',
      zh: '在工業哈伯法合成氨 N₂(g) + 3H₂(g) ⇌ 2NH₃(g)（ΔH = −92 kJ mol⁻¹）中，下列哪項正確列出 H₂ 的工業原料來源及折衷操作條件？'
    },
    correct: {
      en: 'H₂ from steam reforming of natural gas (methane); ~400–450 °C, ~200 atm, finely divided iron catalyst.',
      zh: 'H₂ 來自天然氣（甲烷）的水蒸汽重整；約 400–450 °C、約 200 atm、鐵粉催化劑。'
    },
    wrongs: [
      { en: 'H₂ from fractional distillation of liquid air; 25 °C, 1 atm, platinum catalyst.', zh: 'H₂ 來自液態空氣分餾；25 °C、1 atm、鉑催化劑。' },
      { en: 'H₂ from reacting magnesium metal with hydrochloric acid; 450 °C, 1000 atm, V₂O₅ catalyst.', zh: 'H₂ 來自金屬鎂與鹽酸反應；450 °C、1000 atm、V₂O₅ 催化劑。' },
      { en: 'H₂ from cracking crude oil; 25 °C, 200 atm, enzyme catalyst.', zh: 'H₂ 來自原油裂解；25 °C、200 atm、酶催化劑。' }
    ],
    exp: {
      en: 'N₂ comes from fractional distillation of liquid air; H₂ comes from steam reforming of natural gas (CH₄ + H₂O ⇌ CO + 3H₂). 400–450 °C is a compromise temperature balancing fast rate and reasonable yield.',
      zh: 'N₂ 取自液態空氣分餾，H₂ 取自天然氣水蒸汽重整；400–450 °C 為兼顧反應速率與產率的折衷溫度，200 atm 兼顧高產率與高壓管道建造成本及安全。'
    }
  },
  {
    id: 'w13_04',
    worldId: 13,
    stages: ['13-3', '13-BOSS'],
    difficulty: 2,
    topic: { en: '13-3 • Chloroalkali Membrane Cell vs Mercury Cell [E1]', zh: '13-3 • 氯鹼工業離子交換膜電解池原理與環保優勢 [選修 E1]' },
    prompt: {
      en: 'Why has the membrane cell replaced the flowing mercury cell in modern chloroalkali plants manufacturing Cl₂, H₂, and NaOH from concentrated brine?',
      zh: '現代氯鹼工業電解濃鹽水生產 Cl₂、H₂ 及 NaOH 時，為何普遍以「離子交換膜電解池」取代傳統「流汞電解池」？'
    },
    correct: {
      en: 'It eliminates toxic mercury leakage into the environment, and the cation-exchange membrane allows only Na⁺(aq) through to give pure NaOH(aq).',
      zh: '徹底消除有毒水銀（汞）洩漏污染環境的風險，且陽離子交換膜只讓 Na⁺(aq) 通過以製得高純度 NaOH(aq)。'
    },
    wrongs: [
      { en: 'The membrane allows Cl⁻(aq) and OH⁻(aq) ions to mix freely between chambers.', zh: '隔膜讓 Cl⁻(aq) 和 OH⁻(aq) 在陰陽極室之間自由混合。' },
      { en: 'Sodium amalgam Na/Hg is still formed at the cathode inside a membrane cell.', zh: '離子交換膜電解池的陰極仍然會生成鈉汞齊（Na/Hg）。' },
      { en: 'Oxygen gas instead of chlorine gas is produced at the anode of a membrane cell.', zh: '離子交換膜電解池的陽極會改為釋出氧氣而非氯氣。' }
    ],
    exp: {
      en: 'The cation-exchange membrane permits ONLY positive Na⁺(aq) ions to migrate from anode to cathode compartment while blocking Cl⁻ and OH⁻, preventing Cl₂ + OH⁻ disproportionation and avoiding toxic Hg!',
      zh: '陽離子交換膜只准 Na⁺(aq) 穿過並阻擋 Cl⁻ 及 OH⁻，既防止 Cl₂ 與 OH⁻ 發生副反應及食鹽污染 NaOH，更符合綠色化學（杜絕水銀污染）。'
    }
  },
  {
    id: 'w13_05',
    worldId: 13,
    stages: ['13-3', '13-BOSS'],
    difficulty: 2,
    topic: { en: '13-3 • Methanol via Syngas & Green Chemistry [E1]', zh: '13-3 • 經合成氣製備甲醇與綠色化學原則 [選修 E1]' },
    prompt: {
      en: 'In industry, methane is converted into syngas (CO + 3H₂), which then synthesises methanol: CO(g) + 2H₂(g) ⇌ CH₃OH(g) (ΔH < 0). Which statement aligns with Green Chemistry principles?',
      zh: '工業上先把甲烷轉化為合成氣（CO + 3H₂），再合成甲醇：CO(g) + 2H₂(g) ⇌ CH₃OH(g)（ΔH < 0）。下列哪項陳述符合綠色化學原則？'
    },
    correct: {
      en: 'The synthesis step CO(g) + 2H₂(g) ➔ CH₃OH(g) has 100% atom economy, and unreacted syngas is recycled over a Cu/ZnO/Al₂O₃ catalyst.',
      zh: '合成步驟 CO + 2H₂ ➔ CH₃OH 具備 100% 原子經濟（零副產物），且未反應的合成氣會循環再用並使用催化劑降低能耗。'
    },
    wrongs: [
      { en: 'Using a catalyst increases the atom economy of a reaction that produces by-products to 100%.', zh: '加入催化劑可把原本有副產物的反應之原子經濟提升至 100%。' },
      { en: 'Atom economy decreases if the equilibrium yield per pass is only 25%.', zh: '若單程平衡產率只有 25%，該反應的原子經濟便會隨之下降。' },
      { en: 'High pressure (5000 atm) should always be used regardless of energy consumption and explosion hazards.', zh: '無論能耗及爆炸風險多高，綠色化學均主張採用極高壓（5000 atm）。' }
    ],
    exp: {
      en: 'In CO + 2H₂ ➔ CH₃OH, every reactant atom ends up in the desired methanol product (100% atom economy, independent of % yield!). Catalysts lower operating temperature/energy demand.',
      zh: '在 CO + 2H₂ ➔ CH₃OH 中所有反應物原子均進入目標產物甲醇（100% 原子經濟，與單程產率無關），配合催化劑及循環再用符合綠色化學減廢節能原則。'
    }
  },

  // ------------ WORLD 14: ANALYTICAL CHEMISTRY (TOPIC XV — ELECTIVE E3) ------------
  {
    id: 'w14_01',
    worldId: 14,
    stages: ['14-1', '14-BOSS'],
    difficulty: 2,
    topic: { en: '14-1 • Distinguishing SO₂(g) & CO₂(g) / Testing Ions [E3]', zh: '14-1 • 氣體與離子的定性化學測試 [選修 E3]' },
    prompt: {
      en: 'Both sulphur dioxide SO₂(g) and carbon dioxide CO₂(g) turn clear limewater milky. Which reagent clearly distinguishes SO₂(g) from CO₂(g)?',
      zh: '二氧化硫 SO₂(g) 與二氧化碳 CO₂(g) 均能令清澈石灰水變乳濁。應選用下列哪種試劑清楚分辨兩者？'
    },
    correct: {
      en: 'Filter paper soaked with acidified K₂Cr₂O₇(aq) — SO₂(g) turns it from orange to green, whereas CO₂(g) shows no change.',
      zh: '浸有酸化重鉻酸鉀溶液 K₂Cr₂O₇(aq) 的濾紙——SO₂(g) 令其由橙色變綠色，CO₂(g) 則無變化。'
    },
    wrongs: [
      { en: 'Moist blue litmus paper — only CO₂(g) turns it red.', zh: '濕潤藍色石蕊試紙——只有 CO₂(g) 能令其變紅。' },
      { en: 'Glowing splint — SO₂(g) relights a glowing splint.', zh: '帶有餘燼的木條——SO₂(g) 能令木條重燃。' },
      { en: 'Dry cobalt(II) chloride paper — SO₂(g) turns it pink.', zh: '乾氯化鈷(II) 試紙——SO₂(g) 能令其變粉紅色。' }
    ],
    exp: {
      en: 'SO₂(g) is a reducing agent (S at +4 oxidises to SO₄²⁻ at +6), reducing orange Cr₂O₇²⁻(aq)/H⁺(aq) to green Cr³⁺(aq). Carbon in CO₂ is already at its maximum +4 oxidation state!',
      zh: 'SO₂(g) 具還原性，能把橙色的 Cr₂O₇²⁻(aq) 還原成綠色的 Cr³⁺(aq)；CO₂ 中的碳已處於最高 +4 氧化態，無還原性。'
    }
  },
  {
    id: 'w14_02',
    worldId: 14,
    stages: ['14-1', '14-BOSS'],
    difficulty: 2,
    topic: { en: '14-1 • 2,4-DNP & Tollens’ Reagent Carbonyl Tests [E3]', zh: '14-1 • 2,4-DNP 與托倫斯試劑鑑別醛和酮 [選修 E3]' },
    prompt: {
      en: 'Organic liquid W (C₃H₆O) forms an orange precipitate with 2,4-dinitrophenylhydrazine (2,4-DNP), and gives NO silver mirror when warmed with Tollens’ reagent in a water bath. W is:',
      zh: '有機液體 W（分子式 C₃H₆O）與 2,4-二硝基苯肼（2,4-DNP）反應生成橙色沉澱，但與托倫斯試劑於水浴共熱時「不產生銀鏡」。W 是：'
    },
    correct: { en: 'Propanone (CH₃COCH₃)', zh: '丙酮 (CH₃COCH₃)' },
    wrongs: [
      { en: 'Propanal (CH₃CH₂CHO)', zh: '丙醛 (CH₃CH₂CHO)' },
      { en: 'Prop-2-en-1-ol (CH₂=CHCH₂OH)', zh: '丙-2-烯-1-醇 (CH₂=CHCH₂OH)' },
      { en: 'Propanoic acid (CH₃CH₂COOH)', zh: '丙酸 (CH₃CH₂COOH)' }
    ],
    exp: {
      en: 'Positive 2,4-DNP test confirms a carbonyl compound (aldehyde or ketone); negative Tollens’ reagent test rules out aldehyde (propanal), proving W is the ketone propanone!',
      zh: '2,4-DNP 呈陽性（橙色沉澱）證明含醛基或酮基；托倫斯試劑無銀鏡排除醛（丙醛），鎖定 W 為酮類的丙酮！'
    }
  },
  {
    id: 'w14_03',
    worldId: 14,
    stages: ['14-2', '14-BOSS'],
    difficulty: 2,
    topic: { en: '14-2 • Liquid-Liquid Extraction Technique [E3]', zh: '14-2 • 液液萃取法（分液漏斗）操作要點 [選修 E3]' },
    prompt: {
      en: 'When extracting an organic product from an aqueous mixture using diethyl ether (density = 0.71 g cm⁻³, immiscible with water) in a separating funnel, which practice is CORRECT?',
      zh: '在分液漏斗中利用乙醚（密度 = 0.71 g cm⁻³，與水不互溶）從水溶液中進行「液液萃取」提取有機產物時，下列哪項操作正確？'
    },
    correct: {
      en: 'Invert the stoppered funnel to shake gently and open the tap periodically to vent vapour pressure; collect the upper ether layer and dry with anhydrous Na₂SO₄(s).',
      zh: '塞緊瓶塞倒轉輕搖並定時打開活栓放氣減壓；分層後取上層乙醚層，加入無水硫酸鈉 Na₂SO₄(s) 乾燥。'
    },
    wrongs: [
      { en: 'Use ethanol instead of diethyl ether as the extraction solvent with water.', zh: '改用乙醇代替乙醚作為從水中萃取的分液溶劑。' },
      { en: 'Keep the tap closed tightly without venting until distillation.', zh: '全程緊閉活栓切勿放氣，以免有機蒸氣流失。' },
      { en: 'Drain the lower layer as the diethyl ether layer.', zh: '把下層液體放出作為乙醚有機層收集。' }
    ],
    exp: {
      en: 'Volatile ether builds up vapour pressure when shaken (must invert & open tap to vent!). Since density 0.71 < 1.00 g cm⁻³, ether sits on TOP! (Ethanol is miscible with water so it cannot form two layers.)',
      zh: '乙醚極易揮發，搖勻時必須倒轉打開活栓放氣以防爆塞；因密度 0.71 < 1.00 g cm⁻³，乙醚位於上層（乙醇與水互溶，不能用作液液萃取溶劑！）。'
    }
  },
  {
    id: 'w14_04',
    worldId: 14,
    stages: ['14-2', '14-3', '14-BOSS'],
    difficulty: 3,
    diagramId: 'diag_ir_spectrum',
    topic: { en: '14-3 • IR Spectroscopy Identification [E3]', zh: '14-3 • 紅外光譜（IR）官能基鑑定 [選修 E3]' },
    prompt: {
      en: 'IR Correlation Table: C=O (1680–1750 cm⁻¹), O–H acid (2500–3300 cm⁻¹, very broad), O–H alcohol (3230–3550 cm⁻¹, broad).\nCompound Z (C₃H₆O₂) shows a strong sharp absorption at 1740 cm⁻¹, and NO absorption above 3100 cm⁻¹ or broad band in 2500–3300 cm⁻¹. Z could be:',
      zh: '紅外特徵吸收波數表：C=O (1680–1750 cm⁻¹)、羧酸 O–H (2500–3300 cm⁻¹ 極闊)、醇 O–H (3230–3550 cm⁻¹ 闊)。\n化合物 Z（分子式 C₃H₆O₂）在 1740 cm⁻¹ 有強吸收峰，但在 2500–3550 cm⁻¹ 區域完全沒有闊 O–H 吸收峰。Z 可能是：'
    },
    correct: { en: 'Methyl ethanoate (CH₃COOCH₃)', zh: '乙酸甲酯 (CH₃COOCH₃)' },
    wrongs: [
      { en: 'Propanoic acid (CH₃CH₂COOH)', zh: '丙酸 (CH₃CH₂COOH)' },
      { en: '3-Hydroxypropanal (HOCH₂CH₂CHO)', zh: '3-羥基丙醛 (HOCH₂CH₂CHO)' },
      { en: 'Propan-1,2-diol (CH₃CH(OH)CH₂OH)', zh: '丙-1,2-二醇 (CH₃CH(OH)CH₂OH)' }
    ],
    exp: {
      en: 'Strong peak at 1740 cm⁻¹ confirms C=O; absence of broad O–H absorption rules out carboxylic acid (propanoic acid) and hydroxy-aldehyde, identifying Z as an ESTER (methyl ethanoate or ethyl methanoate)!',
      zh: '1740 cm⁻¹ 強峰證實含 C=O 雙鍵；完全沒有闊 O–H 吸收峰則排除丙酸（羧酸）及羥基醛，證實 Z 為酯類（乙酸甲酯）！'
    }
  },
  {
    id: 'w14_05',
    worldId: 14,
    stages: ['14-3', '14-BOSS'],
    difficulty: 3,
    topic: { en: '14-3 • Mohr’s Method Chloride Titration Conditions [E3]', zh: '14-3 • 莫爾法 (Mohr’s Method) 測定氯離子條件分析 [選修 E3]' },
    prompt: {
      en: 'In Mohr’s method, Cl⁻(aq) is titrated with standard AgNO₃(aq) using K₂CrO₄(aq) as indicator (white AgCl precipitates first; at the end-point excess Ag⁺ forms brick-red Ag₂CrO₄(s)). Given 2CrO₄²⁻(aq) + 2H⁺(aq) ⇌ Cr₂O₇²⁻(aq) + H₂O(l) and 2Ag⁺(aq) + 2OH⁻(aq) ➔ Ag₂O(s) + H₂O(l), why must the solution be buffered around pH 6.5–9?',
      zh: '在莫爾法中，以 K₂CrO₄(aq) 作指示劑，用標準 AgNO₃(aq) 滴定 Cl⁻(aq)（先生成白色 AgCl，終點時過量 Ag⁺ 生成磚紅色 Ag₂CrO₄(s)）。已知 2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O 及 2Ag⁺ + 2OH⁻ ➔ Ag₂O(s) + H₂O，為何滴定必須在 pH 6.5–9 進行？'
    },
    correct: {
      en: 'Too acidic lowers [CrO₄²⁻] (delaying end-point, overestimating Cl⁻); too alkaline precipitates brown/black Ag₂O(s).',
      zh: '過酸會令 CrO₄²⁻ 轉化為 Cr₂O₇²⁻ 導致終點延遲（高估 Cl⁻ 含量）；過鹼則會令 Ag⁺ 生成棕黑色 Ag₂O(s) 沉澱干擾滴定。'
    },
    wrongs: [
      { en: 'Too acidic causes white AgCl(s) to dissolve readily in dilute acid.', zh: '過酸會令白色 AgCl(s) 沉澱完全溶解於稀酸中。' },
      { en: 'Too acidic causes brick-red Ag₂CrO₄(s) to precipitate too early at t = 0.', zh: '過酸會令磚紅色 Ag₂CrO₄(s) 提早在滴定開始時便沉澱。' },
      { en: 'Strong acid oxidises Ag⁺(aq) into Ag²⁺(aq).', zh: '強酸會把 Ag⁺(aq) 氧化成 Ag²⁺(aq)。' }
    ],
    exp: {
      en: 'In acidic solution (pH < 6.5), equilibrium shifts right to Cr₂O₇²⁻, lowering [CrO₄²⁻] so extra AgNO₃ must be added before Ag₂CrO₄ precipitates; in strongly alkaline solution (pH > 9), Ag⁺ precipitates as Ag₂O(s)!',
      zh: 'pH < 6.5 時 CrO₄²⁻ 轉為 Cr₂O₇²⁻，需加更多 AgNO₃ 才達致 Ag₂CrO₄ 沉澱（滴定體積偏大）；pH > 9 時 Ag⁺ 則直接與 OH⁻ 生成 Ag₂O(s) 沉澱！'
    }
  },
  {
    id: 'w14_06',
    worldId: 14,
    stages: ['14-3', '14-BOSS'],
    difficulty: 3,
    diagramId: 'diag_mass_spec',
    topic: { en: '14-3 • Mass Spectrometry Fragmentation (R⁺ & RCO⁺) [E3]', zh: '14-3 • 質譜碎片離子鑑定 (R⁺、RCO⁺ 與基峰) [選修 E3]' },
    prompt: {
      en: 'Two isometric ketones, pentan-2-one (CH₃COCH₂CH₂CH₃) and pentan-3-one (CH₃CH₂COCH₂CH₃), both show a molecular ion peak M⁺ at m/z = 86. Which mass spectral peak clearly identifies PENTAN-3-ONE?',
      zh: '同分異構酮類戊-2-酮（CH₃COCH₂CH₂CH₃）與戊-3-酮（CH₃CH₂COCH₂CH₃）的分子離子峰 M⁺ 均位於 m/z = 86。下列哪個質譜碎片峰能清楚鎖定樣本為「戊-3-酮」？'
    },
    correct: {
      en: 'Prominent base peak at m/z = 57 due to [CH₃CH₂CO]⁺ and peak at m/z = 29 due to [CH₃CH₂]⁺ (with NO peak at m/z = 43).',
      zh: '在 m/z = 57 出現強基峰（[CH₃CH₂CO]⁺）及 m/z = 29 碎片峰（[CH₃CH₂]⁺），且沒有 m/z = 43 峰。'
    },
    wrongs: [
      { en: 'Strong base peak at m/z = 43 due to [CH₃CO]⁺.', zh: '在 m/z = 43 出現強基峰（[CH₃CO]⁺）。' },
      { en: 'Strong tropylium/benzyl peak at m/z = 91 due to [C₆H₅CH₂]⁺.', zh: '在 m/z = 91 出現強碎片峰（[C₆H₅CH₂]⁺）。' },
      { en: 'Molecular ion peak M⁺ at m/z = 100.', zh: '在 m/z = 100 出現分子離子峰 M⁺。' }
    ],
    exp: {
      en: 'Symmetrical pentan-3-one cleaves next to C=O to form CH₃CH₂CO⁺ (m/z = 29 + 28 = 57) and C₂H₅⁺ (m/z = 29). Pentan-2-one instead gives CH₃CO⁺ (m/z = 43) and C₃H₇⁺ (m/z = 43)!',
      zh: '對稱的戊-3-酮在羰基旁斷裂生成丙酰離子 [CH₃CH₂CO]⁺（m/z = 57）及乙基離子 [C₂H₅]⁺（m/z = 29）；戊-2-酮則會出現特徵的 [CH₃CO]⁺（m/z = 43）峰！'
    }
  }
];

// ============================================================================
// 4. PARAMETRIC GENERATORS: WORLD 13 [E1] & WORLD 14 [E3] (IN-SYLLABUS!)
// ============================================================================
export const buildParametricW13ToW14 = (worldId, stCode, isBoss) => {
  const gen = [];

  // ---- WORLD 13: Initial Rate Order Deduction, Arrhenius Ea & Atom Economy ----
  if (worldId === 13) {
    // 13-1: Initial Rate Method Table (Lv.2)
    [
      [0.10, 0.10, 2.0, 2, 1, 'Rate = k[A]²[B]'],
      [0.15, 0.15, 3.0, 1, 2, 'Rate = k[A][B]²'],
      [0.20, 0.20, 4.0, 2, 0, 'Rate = k[A]²']
    ].forEach(([c0, b0, r0, ordA, ordB, ansLaw], idx) => {
      const rRun2 = (r0 * Math.pow(2, ordA)).toFixed(1); // Double [A], keep [B]
      const rRun3 = (r0 * Math.pow(2, ordB)).toFixed(1); // Keep [A], double [B]
      gen.push(
        makeBiQ({
          id: `w13_ir_${idx}`,
          worldId: 13,
          stages: ['13-1', '13-BOSS'],
          difficulty: 2,
          isCalc: true,
          topic: { en: '13-1 • Initial Rate Method Deduction [E1]', zh: '13-1 • 初始速率法推算速率方程 [選修 E1]' },
          prompt: {
            en: `Initial rates for A + B ➔ Products at 298 K:\nRun 1: [A]=${c0.toFixed(2)} M, [B]=${b0.toFixed(2)} M ➔ Rate = ${r0.toFixed(1)}×10⁻⁴ M s⁻¹\nRun 2: [A]=${(c0 * 2).toFixed(2)} M, [B]=${b0.toFixed(2)} M ➔ Rate = ${rRun2}×10⁻⁴ M s⁻¹\nRun 3: [A]=${c0.toFixed(2)} M, [B]=${(b0 * 2).toFixed(2)} M ➔ Rate = ${rRun3}×10⁻⁴ M s⁻¹\nDeduce the rate equation:`,
            zh: `298 K 下反應 A + B ➔ 生成物的初始速率數據：\n實驗 1：[A]=${c0.toFixed(2)} M, [B]=${b0.toFixed(2)} M ➔ 速率 = ${r0.toFixed(1)}×10⁻⁴ M s⁻¹\n實驗 2：[A]=${(c0 * 2).toFixed(2)} M, [B]=${b0.toFixed(2)} M ➔ 速率 = ${rRun2}×10⁻⁴ M s⁻¹\n實驗 3：[A]=${c0.toFixed(2)} M, [B]=${(b0 * 2).toFixed(2)} M ➔ 速率 = ${rRun3}×10⁻⁴ M s⁻¹\n推算該反應的速率方程：`
          },
          correct: { en: ansLaw, zh: ansLaw },
          wrongs: [
            { en: 'Rate = k[A][B]', zh: 'Rate = k[A][B]' },
            { en: ordA === 2 && ordB === 1 ? 'Rate = k[A][B]²' : 'Rate = k[A]²[B]', zh: ordA === 2 && ordB === 1 ? 'Rate = k[A][B]²' : 'Rate = k[A]²[B]' },
            { en: 'Rate = k[B]²', zh: 'Rate = k[B]²' }
          ],
          exp: {
            en: `Doubling [A] multiplies rate by ${Math.pow(2, ordA)} (order in A = ${ordA}); doubling [B] multiplies rate by ${Math.pow(2, ordB)} (order in B = ${ordB}) ➔ ${ansLaw}!`,
            zh: `[A] 倍增令速率變為 ${Math.pow(2, ordA)} 倍（A 為 ${ordA} 級）；[B] 倍增令速率變為 ${Math.pow(2, ordB)} 倍（B 為 ${ordB} 級）➔ ${ansLaw}！`
          }
        })
      );
    });

    // 13-2: Arrhenius Equation Slope Calculation: log k = constant - Ea / (2.3 R T) (Lv.3)
    [
      [-2400, '45.9'],
      [-3100, '59.3'],
      [-4200, '80.3']
    ].forEach(([slopeK, ansEa], idx) => {
      const no23Trap = ((Math.abs(slopeK) * 8.31) / 1000).toFixed(1);
      gen.push(
        makeBiQ({
          id: `w13_arr_${idx}`,
          worldId: 13,
          stages: ['13-2', '13-BOSS'],
          difficulty: 3,
          isCalc: true,
          topic: { en: '13-2 • Arrhenius Plot Slope Calculation [E1]', zh: '13-2 • 阿累尼烏斯圖線斜率求活化能 Ea [選修 E1]' },
          prompt: {
            en: `Using log k = constant − Ea / (2.3RT), plotting log₁₀ k against (1 / T) (in K⁻¹) yields a straight line with slope = ${slopeK} K. Calculate the activation energy Ea in kJ mol⁻¹. (R = 8.31 J K⁻¹ mol⁻¹)`,
            zh: `根據阿累尼烏斯方程 log k = 常數 − Ea / (2.3RT)，以 log₁₀ k 對 (1 / T)（單位 K⁻¹）作圖得一直線，斜率為 ${slopeK} K。計算活化能 Ea（以 kJ mol⁻¹ 表示，R = 8.31 J K⁻¹ mol⁻¹）。`
          },
          correct: { en: `+${ansEa} kJ mol⁻¹`, zh: `+${ansEa} kJ mol⁻¹` },
          wrongs: [
            { en: `+${no23Trap} kJ mol⁻¹`, zh: `+${no23Trap} kJ mol⁻¹` },
            { en: `-${ansEa} kJ mol⁻¹`, zh: `-${ansEa} kJ mol⁻¹` },
            { en: `+${(Number(ansEa) * 1000).toFixed(0)} kJ mol⁻¹`, zh: `+${(Number(ansEa) * 1000).toFixed(0)} kJ mol⁻¹` }
          ],
          exp: {
            en: `Slope = −Ea / (2.3 × R) ➔ Ea = −(${slopeK}) × 2.3 × 8.31 = ${(Math.abs(slopeK) * 2.3 * 8.31).toFixed(0)} J mol⁻¹ = +${ansEa} kJ mol⁻¹ (Don’t forget ×2.3 and ÷1000, and Ea is always positive!).`,
            zh: `斜率 = −Ea / (2.3 × 8.31) ➔ Ea = ${Math.abs(slopeK)} × 2.3 × 8.31 ÷ 1000 = +${ansEa} kJ mol⁻¹（切勿漏乘 2.3 或忘記除以 1000 轉為 kJ，且 Ea 必為正值！）。`
          }
        })
      );
    });

    // 13-3: Atom Economy Calculations (Lv.2)
    [
      ['Steam reforming of methane for H₂: CH₄(g) + 2H₂O(g) ➔ CO₂(g) + 4H₂(g)', '甲烷水蒸汽重整製氫：CH₄ + 2H₂O ➔ CO₂ + 4H₂', 'H₂ (M = 2.0)', 8.0, 52.0, '15.4%'],
      ['Fermentation of glucose for ethanol: C₆H₁₂O₆(aq) ➔ 2C₂H₅OH(aq) + 2CO₂(g)', '葡萄糖發酵製乙醇：C₆H₁₂O₆ ➔ 2C₂H₅OH + 2CO₂', 'C₂H₅OH (M = 46.0)', 92.0, 180.0, '51.1%'],
      ['Methanol carbonylation for ethanoic acid: CH₃OH(l) + CO(g) ➔ CH₃COOH(l)', '甲醇羰基化製乙酸：CH₃OH + CO ➔ CH₃COOH', 'CH₃COOH (M = 60.0)', 60.0, 60.0, '100.0%']
    ].forEach(([eqEn, eqZh, targetStr, mDesired, mTotal, ansAe], idx) => {
      gen.push(
        makeBiQ({
          id: `w13_ae_${idx}`,
          worldId: 13,
          stages: ['13-3', '13-BOSS'],
          difficulty: 2,
          isCalc: true,
          topic: { en: '13-3 • Atom Economy Calculation [E1]', zh: '13-3 • 綠色化學：原子經濟計算 [選修 E1]' },
          prompt: {
            en: `Calculate the percentage atom economy for manufacturing ${targetStr} via:\n${eqEn}\n(Total formula mass of all products = ${mTotal.toFixed(1)})`,
            zh: `計算透過以下反應生產 ${targetStr} 的「原子經濟（atom economy）」百分比：\n${eqZh}\n（所有生成物的式量總和 = ${mTotal.toFixed(1)}）`
          },
          correct: { en: ansAe, zh: ansAe },
          wrongs: [
            { en: ansAe === '100.0%' ? '53.3%' : '100.0%', zh: ansAe === '100.0%' ? '53.3%' : '100.0%' },
            { en: `${((mDesired / (mTotal * 2)) * 100).toFixed(1)}%`, zh: `${((mDesired / (mTotal * 2)) * 100).toFixed(1)}%` },
            { en: '75.0%', zh: '75.0%' }
          ],
          exp: {
            en: `% Atom economy = (Formula mass of desired product × stoichiometric coefficient ÷ Total formula mass of all products) × 100% = (${mDesired.toFixed(1)} ÷ ${mTotal.toFixed(1)}) × 100% = ${ansAe}.`,
            zh: `原子經濟 = (目標產物總式量 ${mDesired.toFixed(1)} ÷ 方程式所有生成物總式量 ${mTotal.toFixed(1)}) × 100% = ${ansAe}。`
          }
        })
      );
    });
  }

  // ---- WORLD 14: Chromatography Rf, Colorimetry & Bleach Iodometric Titration ----
  if (worldId === 14) {
    // 14-2: TLC Rf Value Calculation (Lv.1)
    [
      [8.0, 5.2, '0.65'],
      [10.0, 4.4, '0.44'],
      [7.5, 5.4, '0.72']
    ].forEach(([frontCm, spotCm, ansRf], idx) => {
      const invTrap = (frontCm / spotCm).toFixed(2);
      gen.push(
        makeBiQ({
          id: `w14_rf_${idx}`,
          worldId: 14,
          stages: ['14-2', '14-BOSS'],
          difficulty: 1,
          isCalc: true,
          topic: { en: '14-2 • Thin-Layer Chromatography Rf Value [E3]', zh: '14-2 • 薄層色譜法比移值 Rf 計算 [選修 E3]' },
          prompt: {
            en: `On a TLC plate, the solvent front travels ${frontCm.toFixed(1)} cm above the pencil baseline, while analgesic component X travels ${spotCm.toFixed(1)} cm above the baseline. State the Rf value of X.`,
            zh: `在薄層色譜（TLC）板上，溶劑前沿由鉛筆基線向上移動了 ${frontCm.toFixed(1)} cm，而止痛藥成分 X 的斑點中心由基線向上移動了 ${spotCm.toFixed(1)} cm。求 X 的 Rf 值。`
          },
          correct: { en: `${ansRf} (no units)`, zh: `${ansRf}（無單位）` },
          wrongs: [
            { en: `${ansRf} cm`, zh: `${ansRf} cm` },
            { en: `${invTrap} (no units)`, zh: `${invTrap}（無單位）` },
            { en: `${(frontCm - spotCm).toFixed(2)} (no units)`, zh: `${(frontCm - spotCm).toFixed(2)}（無單位）` }
          ],
          exp: {
            en: `Rf = distance moved by spot ÷ distance moved by solvent front = ${spotCm.toFixed(1)} cm ÷ ${frontCm.toFixed(1)} cm = ${ansRf} (cm cancels out—Rf NEVER has units and is always < 1!).`,
            zh: `Rf = 斑點移動距離 ÷ 溶劑前沿移動距離 = ${spotCm.toFixed(1)} ÷ ${frontCm.toFixed(1)} = ${ansRf}（單位互相約簡，故 Rf 絕無單位且必小於 1！）。`
          }
        })
      );
    });

    // 14-3: Colorimetry Calibration Curve + Dilution Factor (Lv.2)
    [
      [0.40, 1.6, 10, '0.0160'],
      [0.55, 2.2, 10, '0.0220'],
      [0.30, 1.2, 25, '0.0300']
    ].forEach(([absVal, calibMm, dilFactor, ansMolar], idx) => {
      const forgotDilTrap = (calibMm / 1000).toFixed(4);
      gen.push(
        makeBiQ({
          id: `w14_col_${idx}`,
          worldId: 14,
          stages: ['14-3', '14-BOSS'],
          difficulty: 2,
          isCalc: true,
          topic: { en: '14-3 • Colorimetry Calibration & Dilution [E3]', zh: '14-3 • 比色法校準曲線與稀釋倍數計算 [選修 E3]' },
          prompt: {
            en: `An unknown KMnO₄(aq) sample is diluted ${dilFactor}-fold with water. In a colorimeter using a green filter, the diluted solution gives absorbance A = ${absVal.toFixed(2)}, corresponding to ${calibMm.toFixed(1)}×10⁻³ mol dm⁻³ on the calibration curve. Find [KMnO₄(aq)] in the ORIGINAL undiluted sample.`,
            zh: `把某未知濃度的 KMnO₄(aq) 樣本用水稀釋 ${dilFactor} 倍後，在配有綠色濾光片的比色計中測得吸光度 A = ${absVal.toFixed(2)}，對照校準曲線得知稀釋液濃度為 ${calibMm.toFixed(1)}×10⁻³ mol dm⁻³。求未稀釋「原樣本」的摩耳濃度。`
          },
          correct: { en: `${ansMolar} mol dm⁻³`, zh: `${ansMolar} mol dm⁻³` },
          wrongs: [
            { en: `${forgotDilTrap} mol dm⁻³`, zh: `${forgotDilTrap} mol dm⁻³` },
            { en: `${(Number(ansMolar) / 2).toFixed(4)} mol dm⁻³`, zh: `${(Number(ansMolar) / 2).toFixed(4)} mol dm⁻³` },
            { en: `${(Number(ansMolar) * 2).toFixed(4)} mol dm⁻³`, zh: `${(Number(ansMolar) * 2).toFixed(4)} mol dm⁻³` }
          ],
          exp: {
            en: `Original concentration = diluted concentration × dilution factor (${dilFactor}) = ${calibMm.toFixed(1)}×10⁻³ × ${dilFactor} = ${ansMolar} mol dm⁻³!`,
            zh: `原樣本濃度 = 校準曲線讀得濃度 × 稀釋倍數 (${dilFactor}) = ${calibMm.toFixed(1)}×10⁻³ × ${dilFactor} = ${ansMolar} mol dm⁻³（小心忘記乘回稀釋倍數）！`
          }
        })
      );
    });

    // 14-3: Bleach Hypochlorite Iodometric Titration (Full Equations Given per Syllabus Note II-9!) (Lv.3)
    [
      [20.0, 0.100, 10, '0.400'],
      [24.0, 0.100, 10, '0.480'],
      [18.0, 0.100, 10, '0.360']
    ].forEach(([vThio, mThio, dilFac, ansOCl], idx) => {
      const forgotRatioTrap = (Number(ansOCl) * 2).toFixed(3);
      const forgotDilTrap = (Number(ansOCl) / dilFac).toFixed(3);
      gen.push(
        makeBiQ({
          id: `w14_blc_${idx}`,
          worldId: 14,
          stages: ['14-3', '14-BOSS'],
          difficulty: 3,
          isCalc: true,
          topic: { en: '14-3 • Bleach OCl⁻ Volumetric Analysis [E3]', zh: '14-3 • 漂白水次氯酸根 OCl⁻ 容量滴定分析 [選修 E3]' },
          prompt: {
            en: `25.0 cm³ of household bleach is diluted to 250.0 cm³. Then 25.0 cm³ of diluted bleach is treated with excess KI(aq) and dilute H₂SO₄(aq):\nOCl⁻(aq) + 2I⁻(aq) + 2H⁺(aq) ➔ I₂(aq) + Cl⁻(aq) + H₂O(l)\nThe liberated I₂(aq) requires ${vThio.toFixed(1)} cm³ of ${mThio.toFixed(3)} M Na₂S₂O₃(aq) using starch indicator added near the end-point (I₂ + 2S₂O₃²⁻ ➔ 2I⁻ + S₄O₆²⁻). Find [OCl⁻(aq)] in the ORIGINAL bleach.`,
            zh: `把 25.0 cm³ 家用漂白水稀釋至 250.0 cm³，取 25.0 cm³ 稀釋液加入過量 KI(aq) 及稀硫酸：\nOCl⁻(aq) + 2I⁻(aq) + 2H⁺(aq) ➔ I₂(aq) + Cl⁻(aq) + H₂O(l)\n釋出的 I₂(aq) 以臨近終點時加入的澱粉作指示劑，需用 ${vThio.toFixed(1)} cm³ 的 ${mThio.toFixed(3)} M Na₂S₂O₃(aq) 完全反應（I₂ + 2S₂O₃²⁻ ➔ 2I⁻ + S₄O₆²⁻）。求原漂白水中 [OCl⁻(aq)]。`
          },
          correct: { en: `${ansOCl} mol dm⁻³`, zh: `${ansOCl} mol dm⁻³` },
          wrongs: [
            { en: `${forgotRatioTrap} mol dm⁻³`, zh: `${forgotRatioTrap} mol dm⁻³` },
            { en: `${forgotDilTrap} mol dm⁻³`, zh: `${forgotDilTrap} mol dm⁻³` },
            { en: `${(Number(ansOCl) / 2).toFixed(3)} mol dm⁻³`, zh: `${(Number(ansOCl) / 2).toFixed(3)} mol dm⁻³` }
          ],
          exp: {
            en: `Mole ratio: 1 mol OCl⁻ ➔ 1 mol I₂ ➔ 2 mol S₂O₃²⁻! Moles of S₂O₃²⁻ = ${(vThio * mThio / 1000).toFixed(5)} mol ➔ moles of OCl⁻ in 25.0 cm³ diluted bleach = ½ × ${(vThio * mThio / 1000).toFixed(5)} mol ➔ multiply by 10 (for 250/25 dilution) ÷ 0.0250 dm³ = ${ansOCl} mol dm⁻³! (Note: starch is added near pale-yellow end-point so I₂ isn’t trapped irreversibly!)`,
            zh: `摩耳比：1 OCl⁻ ≡ 1 I₂ ≡ 2 S₂O₃²⁻！n(OCl⁻，25 cm³ 稀釋液) = ½ × n(S₂O₃²⁻)，除以 0.0250 dm³ 再乘稀釋倍數 10 得原濃度 ${ansOCl} mol dm⁻³！（注意澱粉須待溶液變淺黃臨近終點才加，以免包死碘分子！）`
          }
        })
      );
    });
  }

  return gen;
};

// ============================================================================
// 5. MASTER STAGE QUESTION DECK GENERATOR (DIFFICULTY-WEIGHTED & ZERO OUT-OF-SCOPE)
// ============================================================================
const ALL_RAW_STATIC = [
  ...RAW_QUESTIONS_W1_TO_W6,
  ...RAW_QUESTIONS_W7_TO_W12,
  ...RAW_QUESTIONS_W13_TO_W14
];

export const generateStageDeck = (worldId, stageObj, customQuestions = []) => {
  applyDseSyllabusPatch();
  const stCode = stageObj?.code || `${worldId}-1`;
  const isBoss = Boolean(stageObj?.isBoss);

  // 1) Stage-matched static questions from this specific World
  const stageStaticRaw = ALL_RAW_STATIC.filter(
    (q) => q.worldId === worldId && (isBoss || q.stages.includes(stCode))
  );
  // World-level backup static questions (still strictly inside the SAME HKDSE topic!)
  const worldBackupRaw = ALL_RAW_STATIC.filter(
    (q) => q.worldId === worldId && !stageStaticRaw.includes(q)
  );

  const stageStatic = stageStaticRaw.map((raw) => makeBiQ(raw));
  const worldBackup = worldBackupRaw.map((raw) => makeBiQ(raw));

  // 2) Teacher custom JSON questions for this World / All Worlds
  const customMatched = (customQuestions || [])
    .filter((cq) => !cq.worldId || Number(cq.worldId) === worldId)
    .map((cq, i) =>
      makeBiQ({
        id: cq.id || `custom_${i}`,
        worldId: cq.worldId || worldId,
        stages: [stCode],
        difficulty: cq.difficulty || 2,
        isCalc: Boolean(cq.isCalc),
        diagramId: cq.diagramId || null,
        topic: typeof cq.topic === 'string' ? { en: cq.topic, zh: cq.topic } : cq.topic,
        prompt: typeof cq.prompt === 'string' ? { en: cq.prompt, zh: cq.prompt } : { en: cq.en || '', zh: cq.zh || '' },
        correct: typeof cq.correct === 'string' ? { en: cq.correct, zh: cq.correct } : cq.correct,
        wrongs: (cq.wrongs || []).map((w) => (typeof w === 'string' ? { en: w, zh: w } : w)),
        exp: typeof cq.exp === 'string' ? { en: cq.exp, zh: cq.exp } : cq.exp
      })
    );

  // 3) Parametric variant calculations strictly within this World's topic
  const parametric = [
    ...buildParametricW1ToW6(worldId, stCode, isBoss),
    ...buildParametricW7ToW12(worldId, stCode, isBoss),
    ...buildParametricW13ToW14(worldId, stCode, isBoss)
  ];

  // Combine primary pool (strictly in-world!)
  let combined = [...customMatched, ...shuffleArray(stageStatic), ...shuffleArray(parametric), ...shuffleArray(worldBackup)];

  // Deduplicate by ID
  const seen = new Set();
  combined = combined.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });

  // Sort/Weight by Stage Progression:
  // - Stage 1 (idx === 1): Lv.1 & Lv.2 appear first to build confidence
  // - Boss Stage (isBoss): Lv.3 (5** Traps) & Lv.2 appear at the front!
  if (isBoss) {
    const high = shuffleArray(combined.filter((q) => q.difficulty >= 2));
    const low = shuffleArray(combined.filter((q) => q.difficulty === 1));
    combined = [...high, ...low];
  } else if (stageObj?.idx === 1) {
    const gentle = shuffleArray(combined.filter((q) => q.difficulty <= 2));
    const hard = shuffleArray(combined.filter((q) => q.difficulty === 3));
    combined = [...gentle, ...hard];
  } else {
    combined = shuffleArray(combined);
  }

  // Ensure at least 25 cards in deck by re-shuffling fresh ABCD clones if a non-calc world has ~12 unique items
  const baseUniqueCount = combined.length;
  let cloneRound = 1;
  while (combined.length < 25 && baseUniqueCount > 0) {
    const sourcePool = ALL_RAW_STATIC.filter((q) => q.worldId === worldId);
    const reshuffled = shuffleArray(sourcePool).map((raw) =>
      makeBiQ({ ...raw, id: `${raw.id}_v${cloneRound}` })
    );
    combined.push(...reshuffled);
    cloneRound++;
  }

  return {
    deck: combined,
    uniqueCount: Math.max(baseUniqueCount, combined.length)
  };
};
