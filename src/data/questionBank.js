// src/data/questionBank.js
// Master Question Router: Prioritises HKDSE MCQs, prevents cross-stage leaks & template repeats

import { WORLDS_DATA } from './worldsData';
import { MISCONCEPTIONS_MAP } from './misconceptionsData';
import {
  DIFFICULTY_META,
  shuffleArray,
  makeBiQ,
  RAW_WORLD_1_STATIC,
  buildWorld1Parametric
} from './qbWorld1';
import {
  RAW_QUESTIONS_W1_TO_W6,
  buildParametricW1ToW6
} from './qbCompulsory1';
import {
  RAW_QUESTIONS_W7_TO_W12,
  buildParametricW7ToW12
} from './qbCompulsory2';

export { DIFFICULTY_META, makeBiQ };

// ============================================================================
// 1. REGISTER NEW DRIVE-ADAPTED WORLD MODULES HERE AS WE COMPLETE BATCHES 1–6
// ============================================================================
const DRIVE_STATIC_BY_WORLD = {
  1: RAW_WORLD_1_STATIC
  // Batch 2 will add -> 2: RAW_WORLD_2_STATIC
  // Batch 3–6 will add -> 3..14
};

const DRIVE_PARAMETRIC_BY_WORLD = {
  1: (stCode, isBoss) => buildWorld1Parametric(stCode, isBoss)
};

// Session memory so replaying or advancing stages prioritises unseen questions
const seenQuestionIdsByWorld = {};

// ============================================================================
// 2. 8-TIER HKDSE HERO TITLE / RANK PROGRESSION SYSTEM (Lv.U -> Lv.5**)
// ============================================================================
export const EXP_REWARDS = {
  byDifficulty: { 1: 15, 2: 25, 3: 40 },
  streakBonus: 8,
  subStageClear: 80,
  bossStageClear: 240,
  finalBossClear: 1500
};

export const HERO_TITLES = [
  {
    rankIdx: 0, grade: 'U', minExp: 0, icon: '🐣',
    badgeCls: 'bg-slate-200 text-slate-800 border-slate-500', glowCls: '',
    title: { zh: 'HKDSE CHEM Level U 菜雞', en: 'HKDSE CHEM Level U — Lab Rookie' }
  },
  {
    rankIdx: 1, grade: '1', minExp: 200, icon: '🌱',
    badgeCls: 'bg-emerald-100 text-emerald-900 border-emerald-600', glowCls: '',
    title: { zh: 'HKDSE CHEM Level 1 初心者', en: 'HKDSE CHEM Level 1 — Novice Apprentice' }
  },
  {
    rankIdx: 2, grade: '2', minExp: 700, icon: '🧪',
    badgeCls: 'bg-sky-100 text-sky-950 border-sky-600', glowCls: '',
    title: { zh: 'HKDSE CHEM Level 2 略有小成的新手', en: 'HKDSE CHEM Level 2 — Rising Adventurer' }
  },
  {
    rankIdx: 3, grade: '3', minExp: 1800, icon: '⚗️',
    badgeCls: 'bg-blue-200 text-blue-950 border-blue-700', glowCls: '',
    title: { zh: 'HKDSE CHEM Level 3 穩紮穩打的煉金士', en: 'HKDSE CHEM Level 3 — Steady Alchemist' }
  },
  {
    rankIdx: 4, grade: '4', minExp: 3600, icon: '🔬',
    badgeCls: 'bg-indigo-200 text-indigo-950 border-indigo-700', glowCls: '',
    title: { zh: 'HKDSE CHEM Level 4 獨當一面的實驗精英', en: 'HKDSE CHEM Level 4 — Lab Vanguard' }
  },
  {
    rankIdx: 5, grade: '5', minExp: 6500, icon: '🔥',
    badgeCls: 'bg-purple-200 text-purple-950 border-purple-700',
    glowCls: 'shadow-[0_0_10px_rgba(168,85,247,0.45)]',
    title: { zh: 'HKDSE CHEM Level 5 破盡迷思的化學高手', en: 'HKDSE CHEM Level 5 — Concept Master' }
  },
  {
    rankIdx: 6, grade: '5*', minExp: 10500, icon: '🌟',
    badgeCls: 'bg-amber-200 text-amber-950 border-amber-600',
    glowCls: 'shadow-[0_0_14px_rgba(245,158,11,0.65)]',
    title: { zh: 'HKDSE CHEM Level 5* 摘星殿堂宗師', en: 'HKDSE CHEM Level 5* — Star Grandmaster' }
  },
  {
    rankIdx: 7, grade: '5**', minExp: 15000, requiresFinalBoss: true, icon: '👑',
    badgeCls: 'bg-gradient-to-r from-amber-300 via-yellow-200 to-cyan-300 text-slate-950 border-slate-950',
    glowCls: 'shadow-[0_0_18px_rgba(6,182,212,0.85)]',
    title: { zh: 'HKDSE CHEM Level 5** 化學大魔王', en: 'HKDSE CHEM Level 5** — Ultimate Chem Overlord' }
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
  if (!next) return { current, next: null, pct: 100, expToNext: 0, needsFinalBossOnly: false };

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
// 3. SYLLABUS ALIGNMENT PATCH & FALLBACK ELECTIVES (UNTIL BATCH 6)
// ============================================================================
let patchApplied = false;
export const applyDseSyllabusPatch = () => {
  if (patchApplied) return;
  patchApplied = true;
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
        en: 'Pentane and 2,2-dimethylpropane both have the formula C₅H₁₂, so they have the exact same boiling point!',
        zh: '戊烷同 2,2-二甲基丙烷分子式都係 C₅H₁₂，所以兩者沸點必定完全相同！'
      },
      rebuttal: {
        en: 'Rod-shaped pentane molecules have a LARGER area of contact than spherical 2,2-dimethylpropane, giving stronger van der Waals’ forces and a higher b.p.!',
        zh: '直鏈棒狀戊烷分子接觸表面面積大過球狀支鏈嘅 2,2-二甲基丙烷，范德華力更強，所以戊烷沸點更高！'
      }
    });
  }
};
applyDseSyllabusPatch();

const FALLBACK_ELECTIVES = [
  {
    id: 'w13_01', worldId: 13, stages: ['13-1', '13-BOSS'], difficulty: 2,
    topic: { en: '13-1 • Rate Equation & Units of k [E1]', zh: '13-1 • 速率方程與 k 的單位 [選修 E1]' },
    prompt: {
      en: 'For 2NO(g) + Cl₂(g) ➔ 2NOCl(g), Rate = k[NO(g)]²[Cl₂(g)]. State the overall order and units of k:',
      zh: '已知速率方程 Rate = k[NO(g)]²[Cl₂(g)]。求反應總級數及速率常數 k 的單位：'
    },
    correct: { en: 'Overall order = 3 | dm⁶ mol⁻² s⁻¹', zh: '總級數 = 3 ｜ dm⁶ mol⁻² s⁻¹' },
    wrongs: [
      { en: 'Overall order = 3 | mol² dm⁻⁶ s⁻¹', zh: '總級數 = 3 ｜ mol² dm⁻⁶ s⁻¹' },
      { en: 'Overall order = 2 | dm³ mol⁻¹ s⁻¹', zh: '總級數 = 2 ｜ dm³ mol⁻¹ s⁻¹' },
      { en: 'Overall order = 3 | s⁻¹', zh: '總級數 = 3 ｜ s⁻¹' }
    ],
    exp: { en: 'Overall order = 2 + 1 = 3; units of k = dm⁶ mol⁻² s⁻¹.', zh: '總級數 = 3；k 的單位 = dm⁶ mol⁻² s⁻¹。' }
  },
  {
    id: 'w14_01', worldId: 14, stages: ['14-1', '14-BOSS'], difficulty: 2,
    topic: { en: '14-1 • 2,4-DNP & Tollens’ Tests [E3]', zh: '14-1 • 2,4-DNP 與托倫斯試劑 [選修 E3]' },
    prompt: {
      en: 'Liquid W (C₃H₆O) gives an orange precipitate with 2,4-DNP, but NO silver mirror with Tollens’ reagent. W is:',
      zh: '液體 W (C₃H₆O) 與 2,4-DNP 出橙色沉澱，但與托倫斯試劑共熱無銀鏡。W 是：'
    },
    correct: { en: 'Propanone (CH₃COCH₃)', zh: '丙酮 (CH₃COCH₃)' },
    wrongs: [
      { en: 'Propanal (CH₃CH₂CHO)', zh: '丙醛 (CH₃CH₂CHO)' },
      { en: 'Prop-2-en-1-ol', zh: '丙-2-烯-1-醇' },
      { en: 'Propanoic acid', zh: '丙酸' }
    ],
    exp: { en: '2,4-DNP (+) & Tollens’ (−) identifies a ketone (propanone).', zh: '2,4-DNP (+) 而無銀鏡反應，證實為酮類（丙酮）。' }
  }
];

// ============================================================================
// 4. ANTI-REPEAT & DSE-PRIORITY STAGE DECK GENERATOR
// ============================================================================
const pickOnePerFamily = (cards) => {
  const byFam = new Map();
  shuffleArray(cards).forEach((c) => {
    const key = c.familyId || c.id.split('_').slice(0, 2).join('_');
    if (!byFam.has(key)) byFam.set(key, c);
  });
  return Array.from(byFam.values());
};

const sortByUnseenAndDsePriority = (cards, seenSet) => {
  const unseenDse = [];
  const unseenOther = [];
  const seenDse = [];
  const seenOther = [];

  shuffleArray(cards).forEach((c) => {
    const isSeen = seenSet.has(c.id);
    if (!isSeen && c.isDsePriority) unseenDse.push(c);
    else if (!isSeen) unseenOther.push(c);
    else if (c.isDsePriority) seenDse.push(c);
    else seenOther.push(c);
  });

  return [...unseenDse, ...unseenOther, ...seenDse, ...seenOther];
};

export const generateStageDeck = (worldId, stageObj, customQuestions = []) => {
  applyDseSyllabusPatch();
  const stCode = stageObj?.code || `${worldId}-1`;
  const isBoss = Boolean(stageObj?.isBoss);

  if (!seenQuestionIdsByWorld[worldId]) {
    seenQuestionIdsByWorld[worldId] = new Set();
  }
  const seenSet = seenQuestionIdsByWorld[worldId];

  // 1) Teacher Custom JSON Questions (Always Placed First!)
  const customCards = (customQuestions || [])
    .filter((cq) => !cq.worldId || Number(cq.worldId) === worldId)
    .filter((cq) => !cq.stage || isBoss || cq.stage === stCode)
    .map((cq, i) =>
      makeBiQ({
        id: cq.id || `custom_${worldId}_${i}`,
        worldId,
        stages: [stCode],
        difficulty: cq.difficulty || 2,
        isDsePriority: true,
        isCalc: Boolean(cq.isCalc),
        diagramId: cq.diagramId || null,
        topic: typeof cq.topic === 'string' ? { en: cq.topic, zh: cq.topic } : cq.topic,
        prompt: typeof cq.prompt === 'string' ? { en: cq.prompt, zh: cq.prompt } : { en: cq.en || '', zh: cq.zh || '' },
        correct: typeof cq.correct === 'string' ? { en: cq.correct, zh: cq.correct } : cq.correct,
        wrongs: (cq.wrongs || []).map((w) => (typeof w === 'string' ? { en: w, zh: w } : w)),
        exp: typeof cq.exp === 'string' ? { en: cq.exp, zh: cq.exp } : cq.exp
      })
    );

  // 2) Select Drive-Adapted Module if Available; Otherwise Fallback Module
  const hasDriveModule = Boolean(DRIVE_STATIC_BY_WORLD[worldId]);
  const worldRawStatic = hasDriveModule
    ? DRIVE_STATIC_BY_WORLD[worldId]
    : [
        ...RAW_QUESTIONS_W1_TO_W6.filter((q) => q.worldId !== 1),
        ...RAW_QUESTIONS_W7_TO_W12,
        ...FALLBACK_ELECTIVES
      ].filter((q) => q.worldId === worldId);

  const rawParametric = hasDriveModule
    ? DRIVE_PARAMETRIC_BY_WORLD[worldId]?.(stCode, isBoss) || []
    : [
        ...buildParametricW1ToW6(worldId, stCode, isBoss),
        ...buildParametricW7ToW12(worldId, stCode, isBoss)
      ];

  // Cap calculation templates to 1 random variant per family so calculations never spam!
  const onePerFamilyParam = pickOnePerFamily(rawParametric);

  let primaryPool = [];
  let secondaryPool = [];

  if (isBoss) {
    // Boss fights pull Boss-exclusive 5** traps FIRST, then unseen DSE items across the World
    const bossDedicated = worldRawStatic
      .filter((q) => q.stages.includes(stCode))
      .map((raw) => makeBiQ(raw));
    const worldReview = worldRawStatic
      .filter((q) => !q.stages.includes(stCode))
      .map((raw) => makeBiQ(raw));

    primaryPool = sortByUnseenAndDsePriority([...bossDedicated, ...onePerFamilyParam], seenSet);
    secondaryPool = sortByUnseenAndDsePriority(worldReview, seenSet);
  } else {
    // Sub-stages pull ONLY their own stage's questions first (zero cross-stage leak when >= 16 items!)
    const stageMatched = worldRawStatic
      .filter((q) => q.stages.includes(stCode))
      .map((raw) => makeBiQ(raw));
    primaryPool = sortByUnseenAndDsePriority([...stageMatched, ...onePerFamilyParam], seenSet);

    // Only borrow from sibling stages if this world hasn't been expanded to >= 16 stage items yet
    if (primaryPool.length < 16) {
      const siblingBackup = worldRawStatic
        .filter((q) => !q.stages.includes(stCode))
        .map((raw) => makeBiQ(raw));
      secondaryPool = sortByUnseenAndDsePriority(siblingBackup, seenSet);
    }
  }

  let deck = [...customCards, ...primaryPool, ...secondaryPool];

  // Reset session seen-memory for this world once 75%+ of questions have been played
  if (worldRawStatic.length > 0 && seenSet.size >= Math.floor(worldRawStatic.length * 0.75)) {
    seenSet.clear();
  }
  deck.slice(0, 16).forEach((q) => seenSet.add(q.id));

  const uniqueCount = deck.length;

  // Safe emergency top-up ONLY for unexpanded fallback worlds (< 18 items)
  let cloneRound = 1;
  while (deck.length < 20 && worldRawStatic.length > 0) {
    const extra = shuffleArray(worldRawStatic).map((raw) =>
      makeBiQ({ ...raw, id: `${raw.id}_r${cloneRound}` })
    );
    deck.push(...extra);
    cloneRound++;
  }

  return { deck, uniqueCount };
};
