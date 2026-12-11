'use client';
// src/app/GameApp.jsx

import React, { useState, useEffect, useMemo } from 'react';
import {
  Gamepad2,
  BookOpen,
  ShoppingBag,
  BarChart3,
  Lock,
  Unlock,
  CheckCircle2,
  XCircle,
  Sparkles,
  Trophy,
  ArrowLeft,
  Upload,
  Eye,
  EyeOff,
  Swords,
  ShieldAlert,
  Zap,
  Calculator,
  Flame,
  Shirt,
  Globe,
  KeyRound,
  Download,
  PlusCircle,
  LogOut,
  ScrollText,
  Crown,
  GraduationCap
} from 'lucide-react';

import {
  LANG_OPTIONS,
  tText,
  UI_LABELS,
  BESTIARY_15,
  WORLDS_DATA,
  WEAPONS_DATA,
  SHOP_SKINS,
  STORY_SCRIPTS
} from '../data/worldsData';
import {
  MISCONCEPTIONS_LIST,
  buildPreBattleDialogue,
  buildHalfHpDialogue
} from '../data/misconceptionsData';
import {
  EXP_REWARDS,
  HERO_TITLES,
  getHeroTitleProgress,
  makeBiQ,
  generateStageDeck
} from '../data/questionBank';
import {
  sliceCharacterSelectSheet,
  removeSolidOrCheckerBg,
  PixelHeart,
  SegmentedHpBar,
  HeroTitleBadge,
  ProtagonistAvatar,
  WeaponSprite,
  MonsterSprite,
  ChemDiagramBox,
  RpgCutsceneModal,
  DseScientificCalculator,
  SpriteStudioModal
} from '../components/GameWidgets';

const TEACHER_PIN = '0725';
const DEFAULT_PASSCODE = 'CHEM2026';

const DEMO_CLASS_ROSTER = [
  { id: 'S1', name: 'Anson Chan 陳俊軒', exp: 7200, stage: 'W6 (6-BOSS)', hp: 4, streak: 9, weaponId: 'weapon-pan', skinName: '皇室披風', acc: 93, cleared: ['1-BOSS', '2-BOSS'], mistakes: [] },
  { id: 'S2', name: 'Chloe Wong 黃芷晴', exp: 4100, stage: 'W4 (4-3)', hp: 3, streak: 6, weaponId: 'weapon-hanger', skinName: '星光仙子', acc: 88, cleared: ['1-BOSS', '2-BOSS'], mistakes: [] },
  { id: 'S3', name: 'Marcus Lam 林子軒', exp: 850, stage: 'W2 (2-2)', hp: 2, streak: 1, weaponId: 'weapon-broom', skinName: '酚酞白袍', acc: 72, cleared: ['1-BOSS'], mistakes: [{ time: '16:40', stage: '2-2', topic: '酸化 KMnO₄ 離子遷移', picked: '無正離子移動', ans: 'K⁺ 與 H⁺ 無色但照樣移向負極' }] },
  { id: 'S4', name: 'Hayley Cheung 張凱琳', exp: 2150, stage: 'W3 (3-2)', hp: 3, streak: 4, weaponId: 'weapon-selfie', skinName: '露肩婚紗', acc: 85, cleared: ['1-BOSS', '2-BOSS'], mistakes: [] },
  { id: 'S5', name: 'Jayden Leung 梁卓楠', exp: 11200, stage: 'W11 (11-2)', hp: 4, streak: 12, weaponId: 'weapon-pan', skinName: '金釦西裝', acc: 96, cleared: ['1-BOSS', '2-BOSS', '3-BOSS'], mistakes: [] },
  { id: 'S6', name: 'Sophie Ng 吳思穎', exp: 520, stage: 'W2 (2-1)', hp: 3, streak: 3, weaponId: 'weapon-slipper', skinName: '繁花旗袍', acc: 79, cleared: [], mistakes: [{ time: '17:05', stage: '2-1', topic: '氦氣二隅體陷阱', picked: '所有第 0 族有 8 粒最外層電子', ans: '氦只有 2 粒最外層電子' }] },
  { id: 'S7', name: 'Ethan Ho 何宇軒', exp: 1950, stage: 'W3 (3-BOSS)', hp: 4, streak: 5, weaponId: 'weapon-hanger', skinName: '直紋恤衫', acc: 86, cleared: ['1-BOSS', '2-BOSS'], mistakes: [] }
];

const safeLoad = (key, fallback) => {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const safeSave = (key, val) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // Ignore storage quota errors safely
  }
};

export default function GameApp() {
  // ---------------- GLOBAL SETTINGS, LANGUAGE & AUTH GATE ----------------
  const [lang, setLang] = useState('bi'); // 'bi' | 'en' | 'zh'
  const [classCfg, setClassCfg] = useState({ gateEnabled: true, passcode: DEFAULT_PASSCODE });
  const [studentProfile, setStudentProfile] = useState(null); // { id, name, isTeacher }
  const [loginName, setLoginName] = useState('');
  const [loginCode, setLoginCode] = useState('');
  const [loginErr, setLoginErr] = useState('');
  const [teacherUnlocked, setTeacherUnlocked] = useState(false);

  // ---------------- PERSISTENT CUSTOM ASSETS & EXTENSIONS ----------------
  const [customAssets, setCustomAssets] = useState({});
  const [extraSkins, setExtraSkins] = useState([]);
  const [customQuestions, setCustomQuestions] = useState([]);
  const [studioOpen, setStudioOpen] = useState(false);

  // ---------------- CORE RPG PROGRESSION STATE ----------------
  const [tab, setTab] = useState('student');
  const [exp, setExp] = useState(0);
  const [coins, setCoins] = useState(200);
  const [hp, setHp] = useState(4);
  const [regenSec, setRegenSec] = useState(1800);

  const [unlockedWorlds, setUnlockedWorlds] = useState([1, 2]);
  const [clearedStages, setClearedStages] = useState([]);
  const [unlockedMonsters, setUnlockedMonsters] = useState([]);
  const [selectedWorldId, setSelectedWorldId] = useState(1);

  const [ownedWeapons, setOwnedWeapons] = useState(['weapon-paper']);
  const [equippedWeapon, setEquippedWeapon] = useState('weapon-paper');
  const [ownedSkins, setOwnedSkins] = useState([
    'howard-classic',
    'howard-suit',
    'kat-wedding',
    'kat-cheongsam'
  ]);
  const [howardSkin, setHowardSkin] = useState('howard-classic');
  const [katSkin, setKatSkin] = useState('kat-wedding');

  const [mistakes, setMistakes] = useState([]);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [autoStory, setAutoStory] = useState(true);
  const [seenPrologue, setSeenPrologue] = useState(false);

  // ---------------- CUTSCENES, BATTLE & MODALS ----------------
  const [cutscene, setCutscene] = useState(null); // { lines, finishLabel, onDone }
  const [rankUpBanner, setRankUpBanner] = useState(null);
  const [miscDrawerOpen, setMiscDrawerOpen] = useState(false);

  const [debugUnlockAll, setDebugUnlockAll] = useState(false);
  const [peekDex, setPeekDex] = useState(false);
  const [selectedDexItem, setSelectedDexItem] = useState(BESTIARY_15[0]);
  const [mapAlert, setMapAlert] = useState('');
  const [shakeId, setShakeId] = useState('');

  const [battle, setBattle] = useState(null); // { world, stage }
  const [deck, setDeck] = useState([]);
  const [poolCount, setPoolCount] = useState(30);
  const [qCursor, setQCursor] = useState(0);
  const [monsterHp, setMonsterHp] = useState(15);
  const [halfHpShown, setHalfHpShown] = useState(false);
  const [picked, setPicked] = useState(null);
  const [calcOpen, setCalcOpen] = useState(false);
  const [combatAnim, setCombatAnim] = useState(''); // '' | 'hero-attack' | 'enemy-counter'
  const [hitFloat, setHitFloat] = useState('');
  const [victoryInfo, setVictoryInfo] = useState(null);
  const [failedOpen, setFailedOpen] = useState(false);

  // ---------------- PIN MODAL & TEACHER EXTENSIONS ----------------
  const [pinModal, setPinModal] = useState(null); // { mode: 'shop_unlock' | 'teacher_tab', title }
  const [pinInput, setPinInput] = useState('');
  const [pinErr, setPinErr] = useState('');

  const [newSkinForm, setNewSkinForm] = useState({ who: 'Howard', nameZh: '', nameEn: '', price: 150, badge: '✨ 限定造型', imgData: '' });
  const [jsonImportText, setJsonImportText] = useState('');
  const [jsonImportMsg, setJsonImportMsg] = useState('');
  const [expandedStudentId, setExpandedStudentId] = useState(null);

  // ---------------- INITIAL HYDRATION FROM LOCALSTORAGE ----------------
  useEffect(() => {
    const savedLang = safeLoad('scb_lang_v3', 'bi');
    const savedCfg = safeLoad('scb_class_cfg_v3', { gateEnabled: true, passcode: DEFAULT_PASSCODE });
    const savedAssets = safeLoad('scb_assets_v3', {});
    const savedExtraSkins = safeLoad('scb_extra_skins_v3', []);
    const savedCustomQs = safeLoad('scb_custom_qs_v3', []);
    setLang(savedLang);
    setClassCfg(savedCfg);
    setCustomAssets(savedAssets);
    setExtraSkins(savedExtraSkins);
    setCustomQuestions(savedCustomQs);
  }, []);

  useEffect(() => {
    safeSave('scb_lang_v3', lang);
  }, [lang]);

  useEffect(() => {
    safeSave('scb_assets_v3', customAssets);
  }, [customAssets]);

  useEffect(() => {
    safeSave('scb_extra_skins_v3', extraSkins);
  }, [extraSkins]);

  useEffect(() => {
    safeSave('scb_custom_qs_v3', customQuestions);
  }, [customQuestions]);

  useEffect(() => {
    safeSave('scb_class_cfg_v3', classCfg);
  }, [classCfg]);

  // Auto-save individual student progress whenever key stats change
  useEffect(() => {
    if (!studentProfile?.id) return;
    const payload = {
      id: studentProfile.id,
      name: studentProfile.name,
      exp,
      coins,
      hp,
      unlockedWorlds,
      clearedStages,
      unlockedMonsters,
      ownedWeapons,
      equippedWeapon,
      ownedSkins,
      howardSkin,
      katSkin,
      mistakes,
      answeredCount,
      correctCount,
      bestStreak,
      seenPrologue,
      updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    safeSave(`scb_save_${studentProfile.id}`, payload);

    const indexList = safeLoad('scb_student_ids_v3', []);
    if (!indexList.includes(studentProfile.id)) {
      safeSave('scb_student_ids_v3', [...indexList, studentProfile.id]);
    }
  }, [
    studentProfile,
    exp,
    coins,
    hp,
    unlockedWorlds,
    clearedStages,
    unlockedMonsters,
    ownedWeapons,
    equippedWeapon,
    ownedSkins,
    howardSkin,
    katSkin,
    mistakes,
    answeredCount,
    correctCount,
    bestStreak,
    seenPrologue
  ]);

  // 30-Minute Heart Auto-Regeneration Timer
  useEffect(() => {
    if (hp >= 4) {
      setRegenSec(1800);
      return;
    }
    const timer = setInterval(() => {
      setRegenSec((s) => {
        if (s <= 1) {
          setHp((h) => Math.min(4, h + 1));
          return 1800;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [hp]);

  // ---------------- DERIVED OBJECTS ----------------
  const allSkins = useMemo(() => [...SHOP_SKINS, ...extraSkins], [extraSkins]);
  const activeWeaponObj = useMemo(
    () => WEAPONS_DATA.find((w) => w.id === equippedWeapon) || WEAPONS_DATA[0],
    [equippedWeapon]
  );
  const activeHowardObj = useMemo(
    () => allSkins.find((s) => s.id === howardSkin) || SHOP_SKINS[0],
    [allSkins, howardSkin]
  );
  const activeKatObj = useMemo(
    () => allSkins.find((s) => s.id === katSkin) || SHOP_SKINS[6],
    [allSkins, katSkin]
  );
  const activeWorld = useMemo(
    () => WORLDS_DATA.find((w) => w.id === selectedWorldId) || WORLDS_DATA[0],
    [selectedWorldId]
  );
  const subStages = useMemo(() => activeWorld.stages.filter((s) => !s.isBoss), [activeWorld]);
  const clearedSubCount = useMemo(
    () => subStages.filter((s) => clearedStages.includes(s.id)).length,
    [subStages, clearedStages]
  );

  // ---------------- AWARD EXP WITH RANK-UP CELEBRATION ----------------
  const grantExp = (deltaExp, nextClearedList = clearedStages) => {
    if (!deltaExp || deltaExp <= 0) return;
    const beforeRank = getHeroTitleProgress(exp, clearedStages).current;
    const nextTotal = exp + deltaExp;
    const afterRank = getHeroTitleProgress(nextTotal, nextClearedList).current;
    setExp(nextTotal);

    if (afterRank.rankIdx > beforeRank.rankIdx) {
      setRankUpBanner(afterRank);
      setTimeout(() => setRankUpBanner(null), 5500);
    }
  };

  // ---------------- LOGIN & PROLOGUE LAUNCHER ----------------
  const loadProfileIntoState = (id, name, isTeacher = false) => {
    const saved = safeLoad(`scb_save_${id}`, null);
    setStudentProfile({ id, name, isTeacher });
    setTeacherUnlocked(isTeacher);

    if (saved) {
      setExp(saved.exp ?? 0);
      setCoins(saved.coins ?? 200);
      setHp(saved.hp ?? 4);
      setUnlockedWorlds(saved.unlockedWorlds ?? [1, 2]);
      setClearedStages(saved.clearedStages ?? []);
      setUnlockedMonsters(saved.unlockedMonsters ?? ['naishi']);
      setOwnedWeapons(saved.ownedWeapons ?? ['weapon-paper']);
      setEquippedWeapon(saved.equippedWeapon ?? 'weapon-paper');
      setOwnedSkins(saved.ownedSkins ?? ['howard-classic', 'howard-suit', 'kat-wedding', 'kat-cheongsam']);
      setHowardSkin(saved.howardSkin ?? 'howard-classic');
      setKatSkin(saved.katSkin ?? 'kat-wedding');
      setMistakes(saved.mistakes ?? []);
      setAnsweredCount(saved.answeredCount ?? 0);
      setCorrectCount(saved.correctCount ?? 0);
      setBestStreak(saved.bestStreak ?? 0);
      setSeenPrologue(Boolean(saved.seenPrologue));
    } else {
      setExp(0);
      setCoins(200);
      setHp(4);
      setUnlockedWorlds([1, 2]);
      setClearedStages([]);
      setUnlockedMonsters(['naishi']); // #14 奶屎 encountered in Prologue!
      setSeenPrologue(false);
      // Launch Prologue automatically for brand-new warriors!
      setCutscene({
        lines: STORY_SCRIPTS.prologue,
        finishLabel: lang === 'en' ? 'Enter World 1! ⚔️' : '正式踏入化學世界！⚔️',
        onDone: () => {
          setSeenPrologue(true);
          setCutscene(null);
        }
      });
    }
  };

  const handleLoginSubmit = (e) => {
    e?.preventDefault();
    const cleanName = loginName.trim() || '思鋒勇者';
    const cleanCode = loginCode.trim();

    if (cleanCode === TEACHER_PIN) {
      loadProfileIntoState('TEACHER_HOWARD', `${cleanName} (何 Sir 教師模式)`, true);
      setLoginErr('');
      return;
    }

    if (classCfg.gateEnabled && cleanCode.toUpperCase() !== classCfg.passcode.toUpperCase()) {
      setLoginErr(
        lang === 'en'
          ? 'Invalid Classroom Passcode! Please ask Howard Sir.'
          : '班房通行碼不正確！請向何 Sir 查詢課堂通行碼。'
      );
      return;
    }

    const cleanId = cleanName.replace(/\s+/g, '_').toUpperCase();
    loadProfileIntoState(cleanId, cleanName, false);
    setLoginErr('');
  };

  const triggerPrologueReplay = () => {
    if (!unlockedMonsters.includes('naishi')) {
      setUnlockedMonsters((p) => [...p, 'naishi']);
    }
    setCutscene({
      lines: STORY_SCRIPTS.prologue,
      finishLabel: lang === 'en' ? 'Back to Adventure ⚔️' : '返回冒險地圖 ⚔️',
      onDone: () => {
        setSeenPrologue(true);
        setCutscene(null);
      }
    });
  };

  // ---------------- MAP & STAGE UNLOCKING RULES ----------------
  const fmtTime = (sec) => `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
  const isWorldOpen = (wId) => debugUnlockAll || unlockedWorlds.includes(wId);
  const isStageOpen = (wObj, st) => {
    if (debugUnlockAll) return true;
    if (!unlockedWorlds.includes(wObj.id)) return false;
    const subs = wObj.stages.filter((s) => !s.isBoss);
    if (st.isBoss) return subs.every((s) => clearedStages.includes(s.id));
    if (st.idx === 1) return true;
    return subs.filter((s) => s.idx < st.idx).every((s) => clearedStages.includes(s.id));
  };
  const isBossRevealed = (bossId) => peekDex || unlockedMonsters.includes(bossId);
  const shownDexCount = peekDex ? 15 : unlockedMonsters.length;

  const handleQuickCycleSkins = () => {
    const hPool = allSkins.filter((s) => s.who === 'Howard' && (teacherUnlocked || ownedSkins.includes(s.id)));
    const kPool = allSkins.filter((s) => s.who === 'Katherine' && (teacherUnlocked || ownedSkins.includes(s.id)));
    if (hPool.length > 0) {
      const curIdx = hPool.findIndex((s) => s.id === howardSkin);
      setHowardSkin(hPool[(curIdx + 1) % hPool.length].id);
    }
    if (kPool.length > 0) {
      const curIdx = kPool.findIndex((s) => s.id === katSkin);
      setKatSkin(kPool[(curIdx + 1) % kPool.length].id);
    }
  };

  const handleDirectSheetUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const sliced = await sliceCharacterSelectSheet(file);
      setCustomAssets((prev) => ({ ...prev, ...sliced }));
      setMapAlert('✅ 已成功切出 CHARACTER SELECT 男女主角頭像及透明 Q 版全身！可到「圖庫」下載 PNG 放入 public/。');
    } catch {
      setMapAlert('❌ 圖片裁切失敗，請打開圖庫工作室重試。');
    }
  };

  // ---------------- START STAGE & PRE-BATTLE MISCONCEPTION CUTSCENE ----------------
  const triggerShake = (id, msg) => {
    setShakeId(id);
    setMapAlert(msg);
    setTimeout(() => setShakeId(''), 480);
  };

  const launchStageBattle = (wObj, st) => {
    const { deck: freshDeck, uniqueCount } = generateStageDeck(wObj.id, st, customQuestions);
    setBattle({ world: wObj, stage: st });
    setDeck(freshDeck);
    setPoolCount(uniqueCount);
    setMonsterHp(15);
    setHalfHpShown(false);
    setQCursor(0);
    setPicked(null);
    setVictoryInfo(null);
    setCombatAnim('');
  };

  const handleStartStage = (st) => {
    if (!isStageOpen(activeWorld, st)) {
      const missing = subStages.find((s) => !clearedStages.includes(s.id));
      triggerShake(
        st.code,
        st.isBoss
          ? `🔒 魔王城 ${st.code} 未解鎖！需先順序通關全部 ${subStages.length} 個小關卡（目前 ${clearedSubCount}/${subStages.length}，請先打 ${missing?.code}）！`
          : `🔒 關卡 ${st.code} 未解鎖！請先通關前一關 ${activeWorld.id}-${st.idx - 1}！`
      );
      return;
    }
    if (hp <= 0) {
      setFailedOpen(true);
      return;
    }
    setMapAlert('');
    const preLines = buildPreBattleDialogue(activeWorld, st);
    if (autoStory && preLines.length > 0) {
      setCutscene({
        lines: preLines,
        finishLabel: tText(UI_LABELS.btnStartBattle, lang),
        onDone: () => {
          setCutscene(null);
          launchStageBattle(activeWorld, st);
        }
      });
    } else {
      launchStageBattle(activeWorld, st);
    }
  };

  // ---------------- COMBAT, HALF-HP HEX & VICTORY CUTSCENES ----------------
  const getStreakTier = (s) => {
    if (s >= 8)
      return {
        tier: 3,
        badge: lang === 'en' ? `⚡🔥 Roaring Blue Bunsen Flame x${s}!` : `⚡🔥 本生燈咆哮藍火 x${s}! — 5** 覺醒`,
        bonusCoins: 20,
        frameCls: 'bunsen-flame-frame border-cyan-300',
        badgeCls: 'bg-gradient-to-r from-cyan-400 via-blue-600 to-purple-600 text-white border-cyan-200'
      };
    if (s >= 5)
      return {
        tier: 2,
        badge: lang === 'en' ? `🔥🔥 Blazing Streak x${s}!` : `🔥🔥 烈焰連對 x${s}!`,
        bonusCoins: 10,
        frameCls: 'roaring-flame-frame border-orange-500',
        badgeCls: 'bg-gradient-to-r from-red-600 via-orange-500 to-amber-400 text-white border-amber-200'
      };
    if (s >= 2)
      return {
        tier: 1,
        badge: `🔥 COMBO x${s}!`,
        bonusCoins: 5,
        frameCls: 'warm-flame-frame border-amber-500',
        badgeCls: 'bg-amber-400 text-slate-950 border-slate-950'
      };
    return { tier: 0, badge: '', bonusCoins: 0, frameCls: 'border-slate-950', badgeCls: '' };
  };

  const finalizeStageClear = (world, stage) => {
    const nextCleared = clearedStages.includes(stage.id) ? clearedStages : [...clearedStages, stage.id];
    setClearedStages(nextCleared);

    const stageBonusExp =
      world.id === 14 && stage.isBoss
        ? EXP_REWARDS.finalBossClear
        : stage.isBoss
        ? EXP_REWARDS.bossStageClear
        : EXP_REWARDS.subStageClear;
    grantExp(stageBonusExp, nextCleared);

    let newlyUnlocked = false;
    if (stage.isBoss) {
      setCoins((c) => c + 120);
      if (!unlockedMonsters.includes(world.bossId)) {
        setUnlockedMonsters((p) => [...p, world.bossId]);
        newlyUnlocked = true;
      }
      const dexMatch = BESTIARY_15.find((b) => b.bossId === world.bossId);
      if (dexMatch) setSelectedDexItem(dexMatch);

      if (world.id < 14 && !unlockedWorlds.includes(world.id + 1)) {
        setUnlockedWorlds((p) => [...p, world.id + 1]);
      }

      // Trigger Direction A Boss Ending Cutscene!
      const outroLines =
        world.id === 14
          ? STORY_SCRIPTS.w14TrueEnding
          : world.id === 12
          ? STORY_SCRIPTS.w12CompulsoryEnding
          : STORY_SCRIPTS.buildIsomerOutro(world);

      setCutscene({
        lines: outroLines,
        finishLabel: lang === 'en' ? 'Claim 5** Rewards 🏆' : '領取破關戰利品 🏆',
        onDone: () => {
          setCutscene(null);
          setVictoryInfo({ world, stage, newlyUnlocked, stageBonusExp });
        }
      });
    } else {
      setCoins((c) => c + 40);
      setVictoryInfo({ world, stage, newlyUnlocked: false, stageBonusExp });
    }
  };

  const handleAnswer = (optKey) => {
    if (picked || !battle || hp <= 0) return;
    setPicked(optKey);
    setAnsweredCount((n) => n + 1);

    const curQ = deck[qCursor];
    if (optKey === curQ.ans) {
      setCorrectCount((n) => n + 1);
      const nextS = streak + 1;
      setStreak(nextS);
      setBestStreak((b) => Math.max(b, nextS));
      const tObj = getStreakTier(nextS);
      const earnedCoins = 20 + tObj.bonusCoins;
      const earnedExp =
        (EXP_REWARDS.byDifficulty[curQ.difficulty] || 25) + (nextS >= 5 ? EXP_REWARDS.streakBonus : 0);

      const nextHp = Math.max(0, monsterHp - 1);
      setMonsterHp(nextHp);
      setCoins((c) => c + earnedCoins);
      grantExp(earnedExp);

      setCombatAnim('hero-attack');
      setHitFloat(`💥 -1 HP！${tText(activeWeaponObj.sfx, lang)} (+${earnedCoins}🪙 / +${earnedExp} EXP)`);
      setTimeout(() => {
        setCombatAnim('');
        setHitFloat('');
        // 7-HP Boss Half-Health Desperate Misconception Cutscene!
        if (battle.stage.isBoss && nextHp === 7 && !halfHpShown) {
          setHalfHpShown(true);
          const halfLines = buildHalfHpDialogue(battle.world, battle.stage);
          if (halfLines.length > 0) {
            setCutscene({
              lines: halfLines,
              finishLabel: lang === 'en' ? 'Smash His Hex! ⚔️' : '識穿陰招繼續打！⚔️',
              onDone: () => setCutscene(null)
            });
          }
        }
      }, 720);
    } else {
      const brk = streak >= 2 ? `（💔 ${streak} 連對中斷！）` : '';
      setStreak(0);

      const pickedTextObj = curQ.opts.find((o) => o.key === optKey)?.text;
      const correctTextObj = curQ.opts.find((o) => o.key === curQ.ans)?.text;
      const wrongPoolObjs = curQ.opts.filter((o) => o.key !== curQ.ans).map((o) => o.text);

      // Log Mistake for Teacher Diagnostic Dashboard & CSV Export
      setMistakes((prev) => [
        {
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          stage: battle.stage.code,
          diff: curQ.diffMeta?.stars || '★★☆',
          topic: tText(curQ.topic, 'zh'),
          picked: tText(pickedTextObj, 'zh'),
          ans: tText(correctTextObj, 'zh')
        },
        ...prev.slice(0, 59)
      ]);

      // Re-queue wrong question at back of deck with freshly shuffled ABCD options!
      if (correctTextObj) {
        setDeck((prev) => [
          ...prev,
          makeBiQ({
            id: `${curQ.id}_retry_${prev.length}`,
            worldId: curQ.worldId,
            stages: curQ.stages,
            difficulty: curQ.difficulty,
            isCalc: curQ.isCalc,
            diagramId: curQ.diagramId,
            topic: curQ.topic,
            prompt: curQ.prompt,
            correct: correctTextObj,
            wrongs: wrongPoolObjs,
            exp: curQ.exp
          })
        ]);
      }

      setCombatAnim('enemy-counter');
      setHitFloat(`💢 迷思反擊 -1 ❤️！${brk}`);
      setTimeout(() => {
        setCombatAnim('');
        setHitFloat('');
      }, 780);

      setHp((h) => {
        const nh = Math.max(0, h - 1);
        if (nh === 0) setTimeout(() => setFailedOpen(true), 450);
        return nh;
      });
    }
  };

  const handleNextQuestion = () => {
    if (!battle) return;
    if (monsterHp <= 0) {
      finalizeStageClear(battle.world, battle.stage);
      return;
    }
    if (qCursor + 1 >= deck.length) {
      const { deck: more } = generateStageDeck(battle.world.id, battle.stage, customQuestions);
      setDeck((p) => [...p, ...more]);
    }
    setQCursor((i) => i + 1);
    setPicked(null);
  };

  // ---------------- PIN VERIFICATION (0725) & TEACHER CSV EXPORT ----------------
  const handleVerifyPin = (e) => {
    e?.preventDefault();
    if (pinInput.trim() !== TEACHER_PIN) {
      setPinErr(lang === 'en' ? 'Incorrect Teacher PIN!' : '教師密碼錯誤！請輸入 4 位教師密碼。');
      return;
    }
    setTeacherUnlocked(true);
    if (pinModal?.mode === 'shop_unlock') {
      setOwnedSkins(allSkins.map((s) => s.id));
      setOwnedWeapons(WEAPONS_DATA.map((w) => w.id));
    } else if (pinModal?.mode === 'teacher_tab') {
      setTab('teacher');
    }
    setPinModal(null);
    setPinInput('');
    setPinErr('');
  };

  const handleCreateCustomSkin = async (e) => {
    e.preventDefault();
    if (!newSkinForm.nameZh.trim()) return;
    const id = `${newSkinForm.who.toLowerCase()}-custom-${Date.now()}`;
    const created = {
      id,
      who: newSkinForm.who,
      spriteImg: newSkinForm.imgData || (newSkinForm.who === 'Howard' ? '/sprite-him.png' : '/sprite-her.png'),
      avatarImg: newSkinForm.who === 'Howard' ? '/avatar-him.png' : '/avatar-her.png',
      price: Number(newSkinForm.price) || 0,
      badge: newSkinForm.badge || '✨ 新增造型',
      ringCls: 'ring-4 ring-amber-400 bg-amber-50',
      name: {
        zh: newSkinForm.nameZh.trim(),
        en: newSkinForm.nameEn.trim() || newSkinForm.nameZh.trim()
      },
      desc: {
        zh: '老師動態擴充專屬造型！',
        en: 'Custom teacher-added outfit!'
      }
    };
    setExtraSkins((p) => [...p, created]);
    setOwnedSkins((p) => [...p, id]);
    if (newSkinForm.imgData) {
      setCustomAssets((prev) => ({
        ...prev,
        skinSprites: { ...(prev.skinSprites || {}), [id]: newSkinForm.imgData }
      }));
    }
    setNewSkinForm({ who: 'Howard', nameZh: '', nameEn: '', price: 150, badge: '✨ 限定造型', imgData: '' });
  };

  const handleExportCsv = () => {
    const savedIds = safeLoad('scb_student_ids_v3', []);
    const localProfiles = savedIds
      .map((id) => safeLoad(`scb_save_${id}`, null))
      .filter(Boolean);

    const rows = [
      ['學生ID', '姓名', '勇者稱號', '修為EXP', '已通關數', '答題總數', '準確率%', '最高連對', '最近錯題課題', '誤選答案', '正確答案']
    ];

    localProfiles.forEach((p) => {
      const titleStr = getHeroTitleProgress(p.exp, p.clearedStages).current.title.zh;
      const acc = p.answeredCount > 0 ? Math.round((p.correctCount / p.answeredCount) * 100) : 100;
      if (p.mistakes && p.mistakes.length > 0) {
        p.mistakes.forEach((m) => {
          rows.push([p.id, p.name, titleStr, p.exp, (p.clearedStages || []).length, p.answeredCount || 0, acc, p.bestStreak || 0, m.topic, m.picked, m.ans]);
        });
      } else {
        rows.push([p.id, p.name, titleStr, p.exp, (p.clearedStages || []).length, p.answeredCount || 0, acc, p.bestStreak || 0, '無錯題', '-', '-']);
      }
    });

    DEMO_CLASS_ROSTER.forEach((d) => {
      const titleStr = getHeroTitleProgress(d.exp, d.cleared).current.title.zh;
      rows.push([d.id, d.name, titleStr, d.exp, d.cleared.length, 30, d.acc, d.streak, d.mistakes[0]?.topic || '表現穩定', d.mistakes[0]?.picked || '-', d.mistakes[0]?.ans || '-']);
    });

    const csvContent =
      '\uFEFF' +
      rows
        .map((r) => r.map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(','))
        .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Mindficient_SuperChemBros_Report_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // ============================================================================
  // RENDER 1: CLASSROOM PASSCODE LOGIN GATE
  // ============================================================================
  if (!studentProfile) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-950 via-indigo-950 to-slate-900 text-white flex flex-col items-center justify-center p-4 select-none">
        <div className="w-full max-w-md bg-amber-50 text-slate-950 border-4 border-amber-400 rounded-3xl p-6 shadow-[0_10px_0_#0f172a] space-y-5">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-0.5 bg-red-600 text-white text-[11px] font-black rounded-full border border-slate-950">
              思鋒教育 MINDFICIENT LAB
            </span>
            <div className="flex gap-1">
              {LANG_OPTIONS.map((lo) => (
                <button
                  key={lo.id}
                  onClick={() => setLang(lo.id)}
                  className={`px-2 py-0.5 rounded text-[11px] font-black border border-slate-950 cursor-pointer ${
                    lang === lo.id ? 'bg-amber-300 text-slate-950' : 'bg-white text-slate-600'
                  }`}
                >
                  {lo.label}
                </button>
              ))}
            </div>
          </div>

          <div className="text-center space-y-1.5">
            <div className="flex justify-center items-center gap-3 py-1">
              <ProtagonistAvatar who="Katherine" skinObj={SHOP_SKINS[6]} customAssets={customAssets} size={66} mode="circle" />
              <span className="text-2xl">⚔️</span>
              <ProtagonistAvatar who="Howard" skinObj={SHOP_SKINS[0]} customAssets={customAssets} size={66} mode="circle" />
            </div>
            <h1 className="text-xl font-black tracking-tight">{tText(UI_LABELS.appTitle, lang)}</h1>
            <p className="text-xs font-bold text-slate-600">
              {lang === 'en'
                ? '《5** Grimoire & Isomer Illusions》• Rank up from Level U to Level 5**!'
                : '《5** 天書與同分異構體幻象》• 由 Level U 菜雞修煉成為 Level 5** 化學大魔王！'}
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-black mb-1">
                {lang === 'en' ? 'Warrior Name / Class No.' : '勇者姓名／班別學號（自動獨立存檔）'}
              </label>
              <input
                type="text"
                required
                value={loginName}
                onChange={(e) => setLoginName(e.target.value)}
                placeholder={lang === 'en' ? 'e.g. F5-Anson' : '例如：F5 Anson / Chloe'}
                className="w-full px-3.5 py-2.5 bg-white border-2 border-slate-950 rounded-xl text-sm font-bold"
              />
            </div>

            {classCfg.gateEnabled && (
              <div>
                <label className="block text-xs font-black mb-1">
                  {lang === 'en' ? 'Classroom Passcode' : '班房通行碼（老師輸入教師密碼可直入後台模式）'}
                </label>
                <input
                  type="password"
                  required
                  value={loginCode}
                  onChange={(e) => setLoginCode(e.target.value)}
                  placeholder={lang === 'en' ? 'Enter class code' : '請輸入課堂通行碼'}
                  className="w-full px-3.5 py-2.5 bg-white border-2 border-slate-950 rounded-xl text-sm font-mono font-bold"
                />
              </div>
            )}

            {loginErr && (
              <div className="bg-rose-100 border-2 border-rose-600 text-rose-900 px-3 py-2 rounded-xl text-xs font-black">
                {loginErr}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-red-600 hover:bg-red-500 text-white border-2 border-slate-950 rounded-xl font-black text-sm shadow-[0_4px_0_#0f172a] cursor-pointer"
            >
              ⚔️ {lang === 'en' ? 'Start RPG Adventure!' : '登入並開始 RPG 闖關！'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const activeStreakTier = getStreakTier(streak);

  // ============================================================================
  // RENDER 2: MAIN RPG GAME INTERFACE
  // ============================================================================
  return (
    <div className="min-h-screen bg-sky-200 text-slate-900 font-sans pb-14 select-none">
      <style>{`
        @keyframes weaponIdleBob {
          0%, 100% { transform: translateY(0px) rotate(-14deg); }
          50%      { transform: translateY(-4px) rotate(-6deg); }
        }
        .animate-weapon-idle { animation: weaponIdleBob 1.5s ease-in-out infinite; }
        @keyframes weaponSwingSlash {
          0%   { transform: rotate(-35deg) scale(1); }
          35%  { transform: rotate(75deg) scale(1.35) translate(14px, -10px); }
          100% { transform: rotate(15deg) scale(1); }
        }
        .animate-weapon-swing { animation: weaponSwingSlash 0.42s cubic-bezier(0.22, 1, 0.36, 1); }
        @keyframes weaponArcFly {
          0%   { transform: translate(0, 0) rotate(0deg) scale(1); opacity: 1; }
          45%  { transform: translate(135px, -48px) rotate(220deg) scale(1.25); opacity: 1; }
          85%  { transform: translate(255px, -8px) rotate(410deg) scale(1.35); opacity: 1; }
          100% { transform: translate(270px, 4px) rotate(450deg) scale(0.9); opacity: 0; }
        }
        .animate-weapon-fly { animation: weaponArcFly 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        @keyframes warmGlow {
          0%, 100% { box-shadow: 0 6px 0 #0f172a, 0 0 16px 3px rgba(249,115,22,0.55); }
          50%      { box-shadow: 0 6px 0 #0f172a, 0 0 24px 7px rgba(251,191,36,0.8); }
        }
        .warm-flame-frame { animation: warmGlow 1.3s ease-in-out infinite; }
        @keyframes roaringFlame {
          0%, 100% { box-shadow: 0 6px 0 #0f172a, 0 0 24px 6px rgba(239,68,68,0.8), 0 -10px 26px rgba(249,115,22,0.75); }
          50%      { box-shadow: 0 6px 0 #0f172a, 0 0 36px 12px rgba(245,158,11,0.95), 0 -16px 34px rgba(220,38,38,0.9); }
        }
        .roaring-flame-frame { animation: roaringFlame 0.85s ease-in-out infinite; }
        @keyframes bunsenPlasma {
          0%, 100% { box-shadow: 0 6px 0 #0f172a, 0 0 28px 9px rgba(6,182,212,0.88), 0 -12px 34px rgba(139,92,246,0.88); }
          50%      { box-shadow: 0 6px 0 #0f172a, 0 0 44px 15px rgba(59,130,246,0.98), 0 -18px 44px rgba(34,211,238,0.98); }
        }
        .bunsen-flame-frame { animation: bunsenPlasma 0.65s ease-in-out infinite; }
      `}</style>

      {/* RANK-UP CELEBRATION FLOATING TOAST */}
      {rankUpBanner && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-gradient-to-r from-amber-300 via-yellow-200 to-cyan-300 text-slate-950 border-4 border-slate-950 rounded-2xl px-5 py-3 shadow-[0_8px_0_#0f172a] flex items-center gap-3 animate-bounce">
          <span className="text-3xl">{rankUpBanner.icon}</span>
          <div>
            <div className="text-[11px] font-black uppercase tracking-wider text-rose-700">
              🎉 LEVEL UP! 勇者稱號晉升！
            </div>
            <div className="text-sm sm:text-base font-black">{tText(rankUpBanner.title, lang)}</div>
          </div>
        </div>
      )}

      {/* TEACHER-ONLY DEBUG STRIP (VISIBLE ONLY WHEN UNLOCKED WITH 0725!) */}
      {teacherUnlocked && (
        <div className="bg-slate-950 text-slate-300 text-xs px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 border-b-2 border-amber-400">
          <div className="flex items-center gap-2 font-mono">
            <span className="px-2 py-0.5 bg-amber-300 text-slate-950 font-black rounded">👨‍🏫 何 SIR 教師控制台</span>
            <span>勇者：{studentProfile.name}</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button onClick={() => setStudioOpen(true)} className="px-2 py-0.5 bg-purple-600 text-white rounded font-bold cursor-pointer">
              🖼️ 圖庫/去綠幕工作室
            </button>
            <button onClick={() => setHp(4)} className="px-2 py-0.5 bg-rose-700 text-white rounded font-bold cursor-pointer">
              +滿血❤️
            </button>
            <button onClick={() => setCoins((c) => c + 300)} className="px-2 py-0.5 bg-amber-600 text-white rounded font-bold cursor-pointer">
              +300🪙
            </button>
            <button onClick={() => grantExp(1000)} className="px-2 py-0.5 bg-indigo-600 text-white rounded font-bold cursor-pointer">
              +1000 EXP (試升稱號)
            </button>
            {battle && !victoryInfo && (
              <>
                <button
                  onClick={() => {
                    setMonsterHp(7);
                    if (battle.stage.isBoss && !halfHpShown) {
                      setHalfHpShown(true);
                      setCutscene({
                        lines: buildHalfHpDialogue(battle.world, battle.stage),
                        onDone: () => setCutscene(null)
                      });
                    }
                  }}
                  className="px-2 py-0.5 bg-orange-600 text-white rounded font-bold cursor-pointer"
                >
                  試觸發 7HP 半血劇場
                </button>
                <button
                  onClick={() => {
                    setMonsterHp(0);
                    finalizeStageClear(battle.world, battle.stage);
                  }}
                  className="px-2 py-0.5 bg-sky-600 text-white rounded font-bold flex items-center gap-0.5 cursor-pointer"
                >
                  <Zap className="w-3 h-3" /> 秒殺過關
                </button>
              </>
            )}
            <button
              onClick={() => setDebugUnlockAll((v) => !v)}
              className={`px-2 py-0.5 rounded font-bold cursor-pointer ${
                debugUnlockAll ? 'bg-emerald-400 text-slate-950' : 'bg-slate-800 text-slate-300'
              }`}
            >
              全關解鎖: {debugUnlockAll ? '開' : '關'}
            </button>
          </div>
        </div>
      )}

      {/* MAIN RETRO MARIO RPG HEADER + LANGUAGE SWITCHER + HERO TITLE */}
      <header className="bg-red-600 border-b-4 border-slate-950 shadow-md px-4 py-3 text-white">
        <div className="max-w-6xl mx-auto space-y-2.5">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="bg-amber-200 border-2 border-slate-950 rounded-2xl px-2.5 py-1.5 flex items-center gap-1.5 shadow">
                <ProtagonistAvatar who="Howard" skinObj={activeHowardObj} customAssets={customAssets} size={46} mode="circle" onClickUpload={() => setStudioOpen(true)} />
                <WeaponSprite weaponObj={activeWeaponObj} customAssets={customAssets} size={28} />
                <ProtagonistAvatar who="Katherine" skinObj={activeKatObj} customAssets={customAssets} size={46} mode="circle" onClickUpload={() => setStudioOpen(true)} />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-base sm:text-xl font-black tracking-wide drop-shadow">
                    {tText(UI_LABELS.appTitle, lang)}
                  </h1>
                  <HeroTitleBadge exp={exp} clearedStages={clearedStages} lang={lang} compact />
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs font-bold mt-1">
                  <span className="bg-slate-950/85 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    {[1, 2, 3, 4].map((i) => (
                      <PixelHeart key={i} filled={i <= hp} size={14} />
                    ))}
                    {hp < 4 && <span className="text-amber-300 ml-1 font-mono">⏱️ {fmtTime(regenSec)}</span>}
                  </span>
                  <span className="bg-slate-950/85 text-amber-300 px-2.5 py-0.5 rounded-full font-mono">🪙 {coins}</span>
                  <span className="bg-slate-950/85 text-cyan-300 px-2.5 py-0.5 rounded-full font-mono">⚡ {exp} EXP</span>
                  <span className="bg-slate-950/85 text-sky-200 px-2.5 py-0.5 rounded-full">
                    {tText(activeWeaponObj.name, lang)}
                  </span>
                </div>
              </div>
            </div>

            {/* GLOBAL LANGUAGE SELECTION BUTTONS + QUICK TOOLS */}
            <div className="flex flex-wrap items-center gap-1.5">
              <div className="bg-slate-950/90 p-1 rounded-xl border-2 border-slate-950 flex items-center gap-1">
                <Globe className="w-3.5 h-3.5 text-amber-300 ml-1" />
                {LANG_OPTIONS.map((lo) => (
                  <button
                    key={lo.id}
                    onClick={() => setLang(lo.id)}
                    className={`px-2 py-0.5 rounded-lg text-[11px] font-black transition cursor-pointer ${
                      lang === lo.id ? 'bg-amber-300 text-slate-950' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {lo.label}
                  </button>
                ))}
              </div>

              <button
                onClick={triggerPrologueReplay}
                className="px-2.5 py-1.5 bg-amber-300 hover:bg-amber-200 text-slate-950 border-2 border-slate-950 rounded-xl text-xs font-black cursor-pointer shadow"
              >
                🎬 {tText(UI_LABELS.btnPrologue, lang)}
              </button>

              <button
                onClick={() => setMiscDrawerOpen(true)}
                className="px-2.5 py-1.5 bg-indigo-900 hover:bg-indigo-800 text-amber-300 border-2 border-slate-950 rounded-xl text-xs font-black flex items-center gap-1 cursor-pointer"
              >
                <ScrollText className="w-3.5 h-3.5" /> 74 迷思天書
              </button>

              <button
                onClick={() => setStudentProfile(null)}
                title="登出切換帳號"
                className="p-1.5 bg-red-800 hover:bg-red-700 text-white border-2 border-slate-950 rounded-xl cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 4 MODE NAVIGATION TABS */}
          <nav className="flex flex-wrap gap-1.5 pt-1">
            {[
              { id: 'student', label: `🎮 ${tText(UI_LABELS.tabMap, lang)}`, icon: Gamepad2 },
              { id: 'dex', label: `👾 ${tText(UI_LABELS.tabDex, lang)} (${shownDexCount}/15)`, icon: BookOpen },
              { id: 'shop', label: `🛍️ ${tText(UI_LABELS.tabShop, lang)}`, icon: ShoppingBag },
              { id: 'teacher', label: `📊 ${tText(UI_LABELS.tabTeacher, lang)}`, icon: BarChart3, requiresPin: true }
            ].map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => {
                    if (t.requiresPin && !teacherUnlocked) {
                      setPinModal({ mode: 'teacher_tab', title: '請輸入教師密碼進入後台與錯題簿' });
                      setPinInput('');
                      setPinErr('');
                      return;
                    }
                    setTab(t.id);
                  }}
                  className={`px-3 py-1.5 rounded-xl border-2 border-slate-950 text-xs sm:text-sm font-black flex items-center gap-1.5 transition cursor-pointer ${
                    active ? 'bg-amber-300 text-slate-950 -translate-y-0.5 shadow' : 'bg-red-800 text-red-100 hover:bg-red-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {t.label}
                  {t.requiresPin && !teacherUnlocked && <Lock className="w-3 h-3 text-amber-300" />}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pt-5">
        {/* ================================================================ */}
        {/* TAB 1: ADVENTURE WORLD MAP (14 WORLDS — NO MATERIALS CHEM)       */}
        {/* ================================================================ */}
        {tab === 'student' && !battle && (
          <div className="space-y-5">
            {/* RETRO CHARACTER SELECT CARD + 8-TIER HERO TITLE PROGRESS BAR */}
            <section className="bg-[#fdf6e3] border-4 border-[#5c3a21] rounded-2xl p-4 shadow-[0_6px_0_#3b2313] space-y-3">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                {/* HERO 1 & HERO 2 SHOWCASE */}
                <div className="lg:col-span-7 grid grid-cols-2 gap-3">
                  <div className="bg-rose-100/90 border-2 border-[#7c4d2b] rounded-xl p-2.5 flex items-center gap-2.5">
                    <ProtagonistAvatar who="Katherine" skinObj={activeKatObj} customAssets={customAssets} size={62} mode="circle" onClickUpload={() => setStudioOpen(true)} />
                    <div className="min-w-0">
                      <span className="inline-block bg-[#7c4d2b] text-amber-200 text-[10px] font-black px-2 py-0.5 rounded">
                        HERO 1 • 聖殿軍師
                      </span>
                      <div className="font-black text-xs sm:text-sm truncate mt-0.5">Miss Katherine</div>
                      <div className="text-[11px] font-bold text-slate-600 truncate">{tText(activeKatObj.name, lang)}</div>
                    </div>
                  </div>

                  <div className="bg-emerald-100/90 border-2 border-[#7c4d2b] rounded-xl p-2.5 flex items-center gap-2.5">
                    <ProtagonistAvatar who="Howard" skinObj={activeHowardObj} customAssets={customAssets} size={62} mode="circle" onClickUpload={() => setStudioOpen(true)} />
                    <div className="min-w-0">
                      <span className="inline-block bg-[#7c4d2b] text-amber-200 text-[10px] font-black px-2 py-0.5 rounded">
                        HERO 2 • 破迷思勇者
                      </span>
                      <div className="font-black text-xs sm:text-sm truncate mt-0.5">Howard Sir</div>
                      <div className="text-[11px] font-bold text-slate-600 truncate">{tText(activeHowardObj.name, lang)}</div>
                    </div>
                  </div>
                </div>

                {/* HERO RANK / EXP PROGRESS BAR */}
                <div className="lg:col-span-5">
                  <HeroTitleBadge exp={exp} clearedStages={clearedStages} lang={lang} />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#7c4d2b]/20">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleQuickCycleSkins}
                    className="px-3 py-1.5 bg-amber-300 hover:bg-amber-200 text-slate-950 border-2 border-slate-950 rounded-xl text-xs font-black flex items-center gap-1 cursor-pointer shadow-xs"
                  >
                    <Shirt className="w-3.5 h-3.5" /> {lang === 'en' ? 'Cycle Outfit' : '一鍵切換已擁有造型'}
                  </button>

                  <label className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-white border-2 border-slate-950 rounded-xl text-xs font-black flex items-center gap-1 cursor-pointer shadow-xs">
                    <Upload className="w-3.5 h-3.5" />
                    {lang === 'en' ? '1-Click Import CHARACTER SELECT' : '🖼️ 一鍵匯入 CHARACTER SELECT 圖'}
                    <input type="file" accept="image/*" className="hidden" onChange={handleDirectSheetUpload} />
                  </label>

                  <button
                    onClick={() => setStudioOpen(true)}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-amber-300 border-2 border-slate-950 rounded-xl text-xs font-black cursor-pointer"
                  >
                    ✂️ {tText(UI_LABELS.btnAssets, lang)} / 下載 PNG
                  </button>
                </div>

                <label className="flex items-center gap-1.5 text-xs font-black text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoStory}
                    onChange={(e) => setAutoStory(e.target.checked)}
                    className="rounded accent-red-600"
                  />
                  {lang === 'en' ? 'Auto-play Boss Misconception Cutscenes' : '入關自動播放迷思劇場'}
                </label>
              </div>
            </section>

            {mapAlert && (
              <div className="bg-amber-100 border-4 border-slate-950 text-slate-950 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 shadow">
                <ShieldAlert className="w-5 h-5 shrink-0 text-red-600" />
                <span>{mapAlert}</span>
              </div>
            )}

            {/* CURRENT WORLD BANNER & SEQUENTIAL STAGES */}
            <section
              className="border-4 border-slate-950 rounded-2xl p-4 sm:p-5 text-white shadow-[0_6px_0_#0f172a]"
              style={{ backgroundColor: activeWorld.color }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b-2 border-white/25">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="bg-slate-950 text-amber-300 text-xs font-black px-2.5 py-0.5 rounded">
                      {activeWorld.ex ? `ELECTIVE WORLD ${activeWorld.id}` : `COMPULSORY WORLD ${activeWorld.id} / 12`}
                    </span>
                    <span className="bg-amber-300 text-slate-950 text-xs font-black px-2.5 py-0.5 rounded border border-slate-950">
                      ✅ 100% HKDSE In-Syllabus • ★☆☆ ~ ★★★ 難度分級
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black">
                    World {activeWorld.id}: {tText({ en: activeWorld.en, zh: activeWorld.zh }, lang)}
                  </h2>
                  <p className="text-xs sm:text-sm text-white/90 font-semibold mt-0.5">
                    {lang === 'en'
                      ? `Clear all ${subStages.length} sub-stages (${clearedSubCount}/${subStages.length}) to unlock ${activeWorld.id}-BOSS and dispel the Isomer Illusion!`
                      : `順序通關全部 ${subStages.length} 個小關卡（進度：${clearedSubCount}/${subStages.length}），殺入 ${activeWorld.id}-BOSS 破除同分異構體幻象奪回天書！`}
                  </p>
                </div>

                <div className="bg-slate-950/45 border-2 border-slate-950 rounded-xl px-3 py-2 flex items-center gap-3 self-start">
                  <MonsterSprite
                    id={activeWorld.bossId}
                    customAssets={customAssets}
                    size={54}
                    silhouette={!isBossRevealed(activeWorld.bossId)}
                  />
                  <div className="text-xs">
                    <div className="text-amber-300 font-black">領主 #{activeWorld.dex} • 15 HP</div>
                    <div className="font-bold text-sm">
                      {isBossRevealed(activeWorld.bossId)
                        ? tText(activeWorld.stages[activeWorld.stages.length - 1].enemy, lang)
                        : '???'}
                    </div>
                  </div>
                </div>
              </div>

              <div
                className={`grid grid-cols-1 sm:grid-cols-2 ${
                  activeWorld.stages.length === 6 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
                } gap-3 mt-4`}
              >
                {activeWorld.stages.map((st) => {
                  const open = isStageOpen(activeWorld, st);
                  const cleared = clearedStages.includes(st.id);
                  const bossRev = st.isBoss && isBossRevealed(st.bossId);
                  return (
                    <button
                      key={st.id}
                      onClick={() => handleStartStage(st)}
                      className={`text-left rounded-xl border-4 border-slate-950 p-3.5 transition relative cursor-pointer ${
                        shakeId === st.code ? 'animate-bounce ring-4 ring-rose-500' : ''
                      } ${
                        !open
                          ? 'bg-slate-900/85 text-slate-300'
                          : st.isBoss
                          ? 'bg-amber-300 hover:bg-amber-200 text-slate-950 shadow-[0_4px_0_#0f172a]'
                          : 'bg-white hover:bg-amber-50 text-slate-900 shadow-[0_4px_0_#0f172a]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span
                          className={`text-xs font-black px-2 py-0.5 rounded border border-slate-950 ${
                            st.isBoss ? 'bg-red-600 text-white' : open ? 'bg-sky-200 text-slate-950' : 'bg-slate-700 text-slate-300'
                          }`}
                        >
                          STAGE {st.code}
                        </span>
                        {cleared ? (
                          <span className="text-xs font-black text-emerald-900 bg-emerald-300 px-2 py-0.5 rounded border border-slate-950">
                            ★ CLEARED
                          </span>
                        ) : !open ? (
                          <Lock className="w-4 h-4 text-amber-400" />
                        ) : (
                          <Swords className="w-4 h-4 text-red-600" />
                        )}
                      </div>

                      <div className="h-20 flex items-center justify-center">
                        <MonsterSprite
                          id={st.isBoss ? st.bossId : st.minionId}
                          isMinion={!st.isBoss}
                          customAssets={customAssets}
                          size={st.isBoss ? 66 : 58}
                          silhouette={st.isBoss ? !bossRev : !open}
                        />
                      </div>

                      <div className="font-black text-xs sm:text-sm line-clamp-1">
                        {tText({ en: st.en, zh: st.zh }, lang)}
                      </div>
                      <div className="text-[11px] font-bold opacity-80 truncate">
                        {st.isBoss && !bossRev ? '???' : tText(st.enemy, lang)} • 迷思 #{st.miscId}
                      </div>

                      <div className="mt-2 flex items-center justify-between text-[11px] font-black bg-slate-950/10 px-2 py-1 rounded">
                        <span>{st.isBoss ? '👑 +240 EXP' : '⚔️ +80 EXP'}</span>
                        <span>{st.isBoss ? '★★★ 奪星級' : '★☆☆~★★☆'}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* ALL 14 WORLDS SELECTOR GRID */}
            <section className="bg-amber-100 border-4 border-slate-950 rounded-2xl p-4 sm:p-5 shadow-[0_6px_0_#0f172a]">
              <h3 className="font-black text-base sm:text-lg mb-3">
                🗺️ HKDSE 化學 14 大世界星圖（必修 W1–W12 ＋ 選修 W13 工業化學 &amp; W14 分析化學）
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2.5">
                {WORLDS_DATA.map((w) => {
                  const open = isWorldOpen(w.id);
                  const rev = isBossRevealed(w.bossId);
                  const bossDone = clearedStages.includes(`${w.id}-BOSS`);
                  return (
                    <button
                      key={w.id}
                      onClick={() => {
                        if (!open) {
                          triggerShake(`W-${w.id}`, `🔒 World ${w.id}（${w.zh}）未解鎖！請先擊敗 World ${w.id - 1} 領主！`);
                          return;
                        }
                        setMapAlert('');
                        setSelectedWorldId(w.id);
                      }}
                      className={`p-2.5 rounded-xl border-2 border-slate-950 text-left transition flex flex-col justify-between cursor-pointer ${
                        shakeId === `W-${w.id}` ? 'animate-bounce ring-4 ring-rose-500' : ''
                      } ${
                        w.id === selectedWorldId
                          ? 'bg-amber-300 ring-3 ring-red-600 shadow'
                          : open
                          ? 'bg-white hover:bg-amber-50'
                          : 'bg-slate-200/90 text-slate-500'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-black">
                        <span className="px-1.5 py-0.5 rounded text-white" style={{ backgroundColor: open ? w.color : '#64748b' }}>
                          {w.ex ? `EX-${w.id}` : `W${w.id}`}
                        </span>
                        {bossDone ? <span>⭐</span> : !open ? <Lock className="w-3 h-3" /> : null}
                      </div>
                      <div className="my-1.5 flex justify-center">
                        <MonsterSprite id={w.bossId} customAssets={customAssets} size={46} silhouette={!rev} />
                      </div>
                      <div>
                        <div className="font-black text-[11px] text-slate-900 truncate">
                          {lang === 'en' ? w.en : w.zh}
                        </div>
                        <div className="text-[10px] font-bold text-slate-600 truncate">
                          #{w.dex} {rev ? tText(w.stages[w.stages.length - 1].enemy, lang) : '???'}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* ================================================================ */}
        {/* ACTIVE BATTLE ARENA (TRUE WEAPON GRIP, GOLDEN SLASH & DIFFICULTY)*/}
        {/* ================================================================ */}
        {tab === 'student' && battle && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                onClick={() => {
                  setBattle(null);
                  setVictoryInfo(null);
                }}
                className="px-3 py-1.5 bg-white border-2 border-slate-950 rounded-xl font-black text-xs flex items-center gap-1 shadow cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> {tText(UI_LABELS.btnBackMap, lang)}
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() =>
                    setCutscene({
                      lines: buildPreBattleDialogue(battle.world, battle.stage),
                      finishLabel: lang === 'en' ? 'Resume Fight ⚔️' : '返回戰鬥 ⚔️',
                      onDone: () => setCutscene(null)
                    })
                  }
                  className="bg-amber-300 hover:bg-amber-200 text-slate-950 border-2 border-slate-950 px-2.5 py-1 rounded-xl text-[11px] font-black cursor-pointer"
                >
                  💬 {lang === 'en' ? 'Replay Stage Misconception' : `重睇本關迷思 #${battle.stage.miscId}`}
                </button>
                <span className="bg-emerald-950 text-emerald-300 border-2 border-emerald-500 px-2.5 py-1 rounded-xl text-[11px] font-black">
                  🎲 {poolCount} 題同課防背題池
                </span>
              </div>
            </div>

            {/* COMBAT ARENA STAGE */}
            <div
              className={`border-4 border-slate-950 rounded-2xl p-4 sm:p-6 relative overflow-hidden shadow-[0_6px_0_#0f172a] ${
                battle.stage.isBoss
                  ? 'bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 text-white'
                  : 'bg-gradient-to-b from-sky-300 to-emerald-200 text-slate-950'
              }`}
            >
              {hitFloat && (
                <div className="absolute top-3 left-1/2 -translate-x-1/2 z-30 bg-amber-300 text-slate-950 border-2 border-slate-950 px-3.5 py-1 rounded-full font-black text-xs sm:text-sm animate-bounce shadow-lg whitespace-nowrap">
                  {hitFloat}
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 min-h-[210px] pt-5 relative">
                {/* HOWARD SIR HOLDING & SWINGING WEAPON + GOLDEN CRESCENT SLASH */}
                <div
                  className={`flex flex-col items-center self-center sm:self-end relative transition-transform duration-200 ${
                    combatAnim === 'hero-attack'
                      ? 'translate-x-8 -translate-y-1 scale-105'
                      : combatAnim === 'enemy-counter'
                      ? '-translate-x-3 rotate-6'
                      : ''
                  }`}
                >
                  <div className="bg-slate-950/85 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full mb-1">
                    Howard Sir ({hp}/4 ❤️)
                  </div>
                  <div className="relative flex items-end">
                    <ProtagonistAvatar who="Howard" skinObj={activeHowardObj} customAssets={customAssets} size={92} mode="sprite" />
                    {/* Equipped Weapon Grip in Hand */}
                    <div
                      className={`-ml-5 mb-5 origin-bottom-left z-10 ${
                        combatAnim === 'hero-attack' ? 'animate-weapon-swing' : 'animate-weapon-idle'
                      }`}
                    >
                      <WeaponSprite weaponObj={activeWeaponObj} customAssets={customAssets} size={44} />
                    </div>

                    {/* Golden Crescent Sword-Wave Slash + Flying Weapon Projectile */}
                    {combatAnim === 'hero-attack' && (
                      <>
                        <svg
                          viewBox="0 0 60 80"
                          className="w-14 h-18 absolute -right-10 bottom-3 z-20 pointer-events-none animate-ping"
                        >
                          <path
                            d="M10 10 Q56 40 10 70 Q36 40 10 10 Z"
                            fill="#fde047"
                            stroke="#f97316"
                            strokeWidth="2.5"
                          />
                        </svg>
                        <div className="absolute left-14 bottom-8 z-20 pointer-events-none animate-weapon-fly">
                          <WeaponSprite weaponObj={activeWeaponObj} customAssets={customAssets} size={46} />
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* MISS KATHERINE IN CRYSTAL CAGE (ISOMER ILLUSION UNTIL W14!) */}
                {battle.stage.isBoss && (
                  <div className="hidden md:flex flex-col items-center bg-slate-800/90 border-2 border-amber-400 rounded-xl px-3.5 py-2">
                    <span className="text-[10px] text-amber-300 font-black mb-1">
                      🏰 {battle.world.id === 14 ? '救出 Miss Katherine 真身！' : '困於水晶籠嘅公主（幻象？）'}
                    </span>
                    <div className="relative">
                      <ProtagonistAvatar who="Katherine" skinObj={activeKatObj} customAssets={customAssets} size={70} mode="sprite" />
                      <div className="absolute inset-0 grid grid-cols-4 pointer-events-none">
                        <div className="border-r-2 border-amber-200/40" />
                        <div className="border-r-2 border-amber-200/40" />
                        <div className="border-r-2 border-amber-200/40" />
                      </div>
                    </div>
                  </div>
                )}

                {/* 15-HP BOSS / MINION WITH CLEAN COMIC MOOD BUBBLE */}
                <div className="flex flex-col items-center self-center sm:self-end relative">
                  <div className="mb-2">
                    <SegmentedHpBar
                      current={monsterHp}
                      max={15}
                      label={
                        battle.stage.isBoss
                          ? `👑 #${battle.world.dex} ${tText(battle.stage.enemy, lang)}`
                          : tText(battle.stage.enemy, lang)
                      }
                    />
                  </div>
                  <MonsterSprite
                    id={battle.stage.isBoss ? battle.stage.bossId : battle.stage.minionId}
                    isMinion={!battle.stage.isBoss}
                    customAssets={customAssets}
                    size={battle.stage.isBoss ? 104 : 88}
                    hp={monsterHp}
                    showMood
                    hitShake={combatAnim === 'hero-attack'}
                    counterLunge={combatAnim === 'enemy-counter'}
                    lang={lang}
                  />
                </div>
              </div>
              <div className="h-3 bg-amber-800 border-t-4 border-slate-950 -mx-6 -mb-6 mt-3" />
            </div>

            {/* VICTORY CARD OR QUESTION BOX */}
            {victoryInfo ? (
              <div className="bg-amber-100 border-4 border-slate-950 rounded-2xl p-6 text-center shadow-[0_6px_0_#0f172a] space-y-4">
                <Trophy className="w-11 h-11 mx-auto text-amber-600" />
                <h3 className="text-xl sm:text-2xl font-black">
                  🎉 Stage {victoryInfo.stage.code} 討伐成功！（+{victoryInfo.stageBonusExp} EXP）
                </h3>

                <div className="max-w-md mx-auto">
                  <HeroTitleBadge exp={exp} clearedStages={clearedStages} lang={lang} />
                </div>

                {victoryInfo.stage.isBoss && (
                  <div className="max-w-md mx-auto bg-amber-300 border-4 border-slate-950 rounded-2xl p-4 space-y-2">
                    <div className="inline-flex items-center gap-1 bg-red-600 text-white text-xs font-black px-3 py-0.5 rounded-full">
                      <Sparkles className="w-3.5 h-3.5" />
                      {victoryInfo.newlyUnlocked ? '🎉 新奶龍圖鑑解鎖！(+120🪙)' : '👑 守護領主再次擊破！(+120🪙)'}
                    </div>
                    <div className="flex justify-center">
                      <MonsterSprite id={victoryInfo.world.bossId} customAssets={customAssets} size={86} />
                    </div>
                    <div className="font-black text-base">
                      #{victoryInfo.world.dex} {tText(victoryInfo.stage.enemy, lang)}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    onClick={() => {
                      if (victoryInfo.stage.isBoss && victoryInfo.world.id < 14) {
                        setSelectedWorldId(victoryInfo.world.id + 1);
                      }
                      setBattle(null);
                      setVictoryInfo(null);
                    }}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white border-2 border-slate-950 rounded-xl font-black text-sm cursor-pointer shadow"
                  >
                    🗺️ {lang === 'en' ? 'Continue Adventure' : '返回地圖推進下一關'}
                  </button>
                </div>
              </div>
            ) : (
              (() => {
                const curQ = deck[qCursor] || deck[0];
                if (!curQ) return null;
                return (
                  <div
                    className={`bg-white border-4 rounded-2xl p-4 sm:p-6 transition-all space-y-4 ${
                      activeStreakTier.tier === 0
                        ? 'border-slate-950 shadow-[0_6px_0_#0f172a]'
                        : activeStreakTier.frameCls
                    }`}
                  >
                    {activeStreakTier.tier >= 1 && (
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b-2 border-dashed border-slate-200">
                        <span
                          className={`px-3 py-1 rounded-full border-2 text-xs sm:text-sm font-black inline-flex items-center gap-1.5 animate-pulse ${activeStreakTier.badgeCls}`}
                        >
                          <Flame className="w-4 h-4" /> {activeStreakTier.badge}
                        </span>
                        <span className="text-xs font-black text-amber-700">
                          +{activeStreakTier.bonusCoins} 🪙 {streak >= 5 ? '/ +8 EXP' : ''}
                        </span>
                      </div>
                    )}

                    {/* TOPIC TAG, DIFFICULTY STARS & CALCULATOR TOGGLE */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-black">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="bg-sky-100 text-sky-950 px-2.5 py-1 rounded-lg border border-sky-400">
                          {tText(curQ.topic, lang)}
                        </span>
                        {curQ.diffMeta && (
                          <span className={`px-2.5 py-1 rounded-lg border ${curQ.diffMeta.badgeCls}`}>
                            {tText(curQ.diffMeta.label, lang)} (+{EXP_REWARDS.byDifficulty[curQ.difficulty] || 25} EXP)
                          </span>
                        )}
                        {curQ.isCalc && (
                          <span className="bg-amber-300 text-slate-950 px-2 py-1 rounded-lg border border-slate-950">
                            🧮 {lang === 'en' ? 'Calculation' : '計數題'}
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => setCalcOpen((v) => !v)}
                        className={`px-3 py-1 rounded-xl border-2 border-slate-950 font-black flex items-center gap-1.5 cursor-pointer ${
                          calcOpen
                            ? 'bg-emerald-400 text-slate-950'
                            : curQ.isCalc
                            ? 'bg-amber-300 text-slate-950 animate-bounce'
                            : 'bg-slate-900 text-amber-300'
                        }`}
                      >
                        <Calculator className="w-3.5 h-3.5" />
                        {tText(UI_LABELS.btnCalc, lang)}
                      </button>
                    </div>

                    <div className={`grid grid-cols-1 ${calcOpen ? 'lg:grid-cols-12 gap-4 items-start' : ''}`}>
                      <div className={calcOpen ? 'lg:col-span-7 space-y-3.5' : 'space-y-3.5'}>
                        {/* OPTIONAL APPARATUS / SPECTRUM DIAGRAM */}
                        {curQ.diagramId && <ChemDiagramBox diagramId={curQ.diagramId} />}

                        {/* QUESTION PROMPT IN SELECTED LANGUAGE MODE */}
                        <div className="space-y-1.5 whitespace-pre-line">
                          {(lang === 'bi' || lang === 'en') && (
                            <p className="font-bold text-slate-900 text-sm sm:text-base">{curQ.prompt.en}</p>
                          )}
                          {(lang === 'bi' || lang === 'zh') && (
                            <p className="font-black text-slate-800 text-sm sm:text-base">{curQ.prompt.zh}</p>
                          )}
                        </div>

                        {/* ABCD OPTIONS */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                          {curQ.opts.map(({ key: k, text }) => {
                            const isAns = k === curQ.ans;
                            let cls = 'bg-slate-50 hover:bg-amber-100 border-slate-950';
                            if (picked) {
                              if (isAns) cls = 'bg-emerald-200 border-emerald-700 text-emerald-950';
                              else if (picked === k) cls = 'bg-rose-200 border-rose-700 text-rose-950';
                              else cls = 'bg-slate-100 opacity-60 border-slate-300';
                            }
                            return (
                              <button
                                key={k}
                                disabled={!!picked}
                                onClick={() => handleAnswer(k)}
                                className={`p-3 rounded-xl border-2 text-left font-bold text-xs sm:text-sm flex items-start gap-2.5 cursor-pointer transition ${cls}`}
                              >
                                <span className="w-6 h-6 rounded bg-slate-900 text-amber-300 font-black flex items-center justify-center shrink-0 text-xs">
                                  {k}
                                </span>
                                <span className="whitespace-pre-line">{tText(text, lang, '\n')}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {calcOpen && (
                        <div className="lg:col-span-5 mt-3 lg:mt-0 flex justify-center lg:justify-end">
                          <DseScientificCalculator onClose={() => setCalcOpen(false)} lang={lang} />
                        </div>
                      )}
                    </div>

                    {picked && (
                      <div
                        className={`p-4 rounded-xl border-2 space-y-2 ${
                          picked === curQ.ans ? 'bg-emerald-50 border-emerald-600' : 'bg-rose-50 border-rose-600'
                        }`}
                      >
                        <div className="font-black text-sm flex items-center gap-1.5">
                          {picked === curQ.ans ? (
                            <>
                              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                              <span>
                                {tText(activeWeaponObj.sfx, lang)}（Ans: {curQ.ans} • {monsterHp}/15 HP）
                              </span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                              <span>
                                {lang === 'en'
                                  ? `Counter-hit -1 ❤️! Logged to Mistake Book & reshuffled (Ans: ${curQ.ans})`
                                  : `答錯被反擊 -1 ❤️！已記入錯題診斷簿並將於稍後重考（正解：${curQ.ans}）`}
                              </span>
                            </>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm font-semibold text-slate-800 whitespace-pre-line">
                          {tText(curQ.exp, lang, '\n')}
                        </p>
                        <button
                          onClick={handleNextQuestion}
                          className="px-4 py-2 bg-slate-950 text-amber-300 rounded-xl font-black text-xs sm:text-sm cursor-pointer shadow"
                        >
                          {monsterHp <= 0
                            ? lang === 'en'
                              ? '🏆 Boss Defeated! Watch Outro ➔'
                              : '🏆 15 格血全數擊破！進入破關劇情 ➔'
                            : lang === 'en'
                            ? 'Next Question ➔'
                            : '下一題繼續揮砍 ➔'}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })()
            )}
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 2: 15-CHARACTER 《奶家族譜》 BESTIARY                         */}
        {/* ================================================================ */}
        {tab === 'dex' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-2 bg-amber-100 border-4 border-slate-950 rounded-2xl p-4 sm:p-5 shadow-[0_6px_0_#0f172a]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h2 className="text-lg sm:text-xl font-black">
                    👾 《奶家族譜》15 領主全圖鑑 ({shownDexCount} / 15)
                  </h2>
                  <p className="text-xs font-bold text-slate-600">
                    #14 奶屎於序章解鎖；其餘 14 隻領主鎮守 World 1–14 魔王城！亦可於圖庫上傳真奶龍透明 PNG！
                  </p>
                </div>
                {teacherUnlocked && (
                  <button
                    onClick={() => setPeekDex((v) => !v)}
                    className={`px-3 py-1.5 rounded-xl border-2 border-slate-950 text-xs font-black flex items-center gap-1.5 cursor-pointer ${
                      peekDex ? 'bg-purple-600 text-white' : 'bg-white text-slate-900'
                    }`}
                  >
                    {peekDex ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    全開預覽: {peekDex ? '開' : '關'}
                  </button>
                )}
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
                {BESTIARY_15.map((b) => {
                  const unlocked = isBossRevealed(b.bossId);
                  return (
                    <button
                      key={b.bossId}
                      onClick={() => setSelectedDexItem(b)}
                      className={`p-2.5 rounded-xl border-2 border-slate-950 flex flex-col items-center cursor-pointer ${
                        selectedDexItem.bossId === b.bossId
                          ? 'bg-amber-300 ring-2 ring-red-600'
                          : unlocked
                          ? 'bg-white'
                          : 'bg-slate-200'
                      }`}
                    >
                      <span className="text-[10px] font-mono font-black text-slate-500 self-start">#{b.dex}</span>
                      <MonsterSprite id={b.bossId} customAssets={customAssets} size={56} silhouette={!unlocked} />
                      <div className="text-xs font-black truncate w-full text-center mt-1">
                        {unlocked ? tText(b.name, lang) : '???'}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-white border-4 border-slate-950 rounded-2xl p-5 shadow-[0_6px_0_#0f172a] space-y-4">
              <div className="flex justify-between items-center">
                <span className="px-2.5 py-0.5 rounded bg-slate-950 text-amber-300 font-mono text-xs font-black">
                  NO. {selectedDexItem.dex}
                </span>
                <span className="text-xs font-black">
                  {isBossRevealed(selectedDexItem.bossId) ? '✅ 已收錄' : '🔒 未解鎖剪影'}
                </span>
              </div>
              <div className="bg-slate-100 border-2 border-slate-950 rounded-2xl py-6 flex justify-center">
                <MonsterSprite
                  id={selectedDexItem.bossId}
                  customAssets={customAssets}
                  size={120}
                  silhouette={!isBossRevealed(selectedDexItem.bossId)}
                />
              </div>
              <h3 className="text-xl font-black">
                {isBossRevealed(selectedDexItem.bossId) ? tText(selectedDexItem.name, lang) : '???'}
              </h3>
              <p className="text-xs font-extrabold text-sky-800">{tText(selectedDexItem.title, lang)}</p>
              <div className="bg-amber-50 border-2 border-amber-400 rounded-xl p-3.5 text-xs font-bold leading-relaxed">
                {isBossRevealed(selectedDexItem.bossId)
                  ? `📖 ${tText(selectedDexItem.lore, lang)}`
                  : `🔒 擊敗對應世界尾關 BOSS（或重溫序章解鎖 #14 奶屎）即可揭開真身！`}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 3: WEAPONS, 10 OUTFITS, 0725 UNLOCK & DYNAMIC SKIN CREATOR   */}
        {/* ================================================================ */}
        {tab === 'shop' && (
          <div className="space-y-6">
            <div className="bg-white border-4 border-slate-950 rounded-2xl p-4 sm:p-5 shadow-[0_6px_0_#0f172a] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <ProtagonistAvatar who="Howard" skinObj={activeHowardObj} customAssets={customAssets} size={70} mode="sprite" />
                <WeaponSprite weaponObj={activeWeaponObj} customAssets={customAssets} size={42} />
                <ProtagonistAvatar who="Katherine" skinObj={activeKatObj} customAssets={customAssets} size={70} mode="sprite" />
                <div>
                  <h2 className="text-lg sm:text-xl font-black">
                    🛍️ {tText(UI_LABELS.tabShop, lang)}（🪙 {coins}）
                  </h2>
                  <p className="text-xs font-bold text-slate-600">
                    買衫買武器只扣金幣 🪙，絕不扣減勇者修為 EXP！
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => {
                    if (teacherUnlocked) {
                      setOwnedSkins(allSkins.map((s) => s.id));
                      setOwnedWeapons(WEAPONS_DATA.map((w) => w.id));
                    } else {
                      setPinModal({ mode: 'shop_unlock', title: '教師一鍵解鎖全造型 & 武器' });
                      setPinInput('');
                      setPinErr('');
                    }
                  }}
                  className="px-3.5 py-2 bg-amber-300 hover:bg-amber-200 text-slate-950 border-2 border-slate-950 rounded-xl text-xs font-black flex items-center gap-1.5 shadow cursor-pointer"
                >
                  {teacherUnlocked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                  教師一鍵解鎖全造型 &amp; 武器
                </button>
                <button
                  onClick={() => setStudioOpen(true)}
                  className="px-3.5 py-2 bg-slate-900 text-amber-300 border-2 border-slate-950 rounded-xl text-xs font-black cursor-pointer"
                >
                  🖼️ 上傳 / 切圖工作室
                </button>
              </div>
            </div>

            {/* 6 HUMOROUS WEAPONS */}
            <section className="space-y-3">
              <h3 className="text-base sm:text-lg font-black bg-slate-950 text-amber-300 inline-block px-4 py-1 rounded-xl border-2 border-amber-400">
                🗡️ 香港搞笑日常武器（戰鬥中真實握持揮砍！）
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {WEAPONS_DATA.map((wItem) => {
                  const owned = ownedWeapons.includes(wItem.id);
                  const equipped = equippedWeapon === wItem.id;
                  return (
                    <div key={wItem.id} className="bg-sky-50 border-4 border-slate-950 rounded-2xl p-4 shadow-[0_5px_0_#0f172a] flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-center text-xs font-black mb-2">
                          <span className="px-2 py-0.5 rounded bg-red-600 text-white">日常神器</span>
                          <span className="text-amber-700 font-mono">{wItem.price === 0 ? '免費' : `🪙 ${wItem.price}`}</span>
                        </div>
                        <div className="h-24 bg-white border-2 border-slate-950 rounded-xl flex items-center justify-center my-2">
                          <WeaponSprite weaponObj={wItem} customAssets={customAssets} size={64} />
                        </div>
                        <h4 className="font-black text-base">{tText(wItem.name, lang)}</h4>
                        <p className="text-xs font-semibold text-slate-600 mt-1">{tText(wItem.desc, lang)}</p>
                      </div>
                      <button
                        onClick={() => {
                          if (!owned) {
                            if (coins < wItem.price) return;
                            setCoins((c) => c - wItem.price);
                            setOwnedWeapons((p) => [...p, wItem.id]);
                          }
                          setEquippedWeapon(wItem.id);
                        }}
                        disabled={!owned && coins < wItem.price}
                        className={`mt-4 w-full py-2 rounded-xl border-2 border-slate-950 font-black text-xs cursor-pointer ${
                          equipped
                            ? 'bg-emerald-400 text-slate-950'
                            : owned
                            ? 'bg-amber-300 text-slate-950'
                            : coins >= wItem.price
                            ? 'bg-red-600 text-white'
                            : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        {equipped ? '✓ 手持裝備中' : owned ? '立即裝備上手' : `花費 ${wItem.price} 🪙 解鎖`}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* HOWARD & MISS KATHERINE OUTFITS */}
            {['Howard', 'Katherine'].map((person) => (
              <section key={person} className="space-y-3">
                <h3 className="text-base sm:text-lg font-black bg-amber-300 text-slate-950 inline-block px-4 py-1 rounded-xl border-2 border-slate-950">
                  {person === 'Howard' ? '👦 Howard Sir 勇者戰衣衣櫃' : '👑 Miss Katherine 公主禮服衣櫃'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {allSkins
                    .filter((s) => s.who === person)
                    .map((item) => {
                      const owned = ownedSkins.includes(item.id);
                      const equipped = (person === 'Howard' && howardSkin === item.id) || (person === 'Katherine' && katSkin === item.id);
                      return (
                        <div key={item.id} className="bg-amber-50 border-4 border-slate-950 rounded-2xl p-4 shadow-[0_5px_0_#0f172a] flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-center text-xs font-black mb-2">
                              <span className="px-2 py-0.5 rounded bg-slate-900 text-amber-300">{item.badge}</span>
                              <span className="text-amber-700 font-mono">{item.price === 0 ? '免費預設' : `🪙 ${item.price}`}</span>
                            </div>
                            <div className="h-36 bg-white border-2 border-slate-950 rounded-xl flex items-center justify-center gap-4 my-2 px-3">
                              <ProtagonistAvatar who={person} skinObj={item} customAssets={customAssets} size={64} mode="circle" />
                              <ProtagonistAvatar who={person} skinObj={item} customAssets={customAssets} size={74} mode="sprite" />
                            </div>
                            <h4 className="font-black text-base">{tText(item.name, lang)}</h4>
                            <p className="text-xs font-semibold text-slate-600 mt-1">{tText(item.desc, lang)}</p>
                          </div>
                          <button
                            onClick={() => {
                              if (!owned) {
                                if (coins < item.price) return;
                                setCoins((c) => c - item.price);
                                setOwnedSkins((p) => [...p, item.id]);
                              }
                              if (person === 'Howard') setHowardSkin(item.id);
                              else setKatSkin(item.id);
                            }}
                            disabled={!owned && coins < item.price}
                            className={`mt-4 w-full py-2 rounded-xl border-2 border-slate-950 font-black text-xs cursor-pointer ${
                              equipped
                                ? 'bg-emerald-400 text-slate-950'
                                : owned
                                ? 'bg-amber-300 text-slate-950'
                                : coins >= item.price
                                ? 'bg-red-600 text-white'
                                : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                            }`}
                          >
                            {equipped ? '✓ 當前穿著中' : owned ? '立即換上' : `花費 ${item.price} 🪙 解鎖`}
                          </button>
                        </div>
                      );
                    })}
                </div>
              </section>
            ))}

            {/* TEACHER DYNAMIC OUTFIT CREATOR */}
            {teacherUnlocked && (
              <form
                onSubmit={handleCreateCustomSkin}
                className="bg-white border-4 border-slate-950 rounded-2xl p-4 sm:p-5 shadow-[0_5px_0_#0f172a] space-y-3"
              >
                <h3 className="font-black text-base flex items-center gap-1.5">
                  <PlusCircle className="w-5 h-5 text-emerald-600" /> 動態新增自訂新衫／客串造型（自動去 `#00E676` 綠幕或白底）
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 text-xs font-bold">
                  <select
                    value={newSkinForm.who}
                    onChange={(e) => setNewSkinForm((p) => ({ ...p, who: e.target.value }))}
                    className="px-3 py-2 border-2 border-slate-950 rounded-xl bg-slate-50"
                  >
                    <option value="Howard">Howard Sir</option>
                    <option value="Katherine">Miss Katherine</option>
                  </select>
                  <input
                    type="text"
                    placeholder="中文造型名稱"
                    value={newSkinForm.nameZh}
                    onChange={(e) => setNewSkinForm((p) => ({ ...p, nameZh: e.target.value }))}
                    className="px-3 py-2 border-2 border-slate-950 rounded-xl"
                  />
                  <input
                    type="text"
                    placeholder="English Name"
                    value={newSkinForm.nameEn}
                    onChange={(e) => setNewSkinForm((p) => ({ ...p, nameEn: e.target.value }))}
                    className="px-3 py-2 border-2 border-slate-950 rounded-xl"
                  />
                  <label className="px-3 py-2 bg-purple-100 border-2 border-slate-950 rounded-xl text-center cursor-pointer">
                    {newSkinForm.imgData ? '✅ 已載入透明圖' : '📤 上傳全身 PNG'}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        const r = new FileReader();
                        r.onload = async () => {
                          const cleaned = await removeSolidOrCheckerBg(r.result, 'auto', 320);
                          setNewSkinForm((p) => ({ ...p, imgData: cleaned }));
                        };
                        r.readAsDataURL(f);
                      }}
                    />
                  </label>
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-500 text-white border-2 border-slate-950 rounded-xl text-xs font-black cursor-pointer"
                >
                  ➕ 立即加入商店衣櫃
                </button>
              </form>
            )}
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 4: TEACHER DASHBOARD, HERO RANKS, MISTAKE LOG & CSV EXPORT   */}
        {/* ================================================================ */}
        {tab === 'teacher' && teacherUnlocked && (
          <div className="space-y-5">
            <div className="bg-white border-4 border-slate-950 rounded-2xl p-4 sm:p-6 shadow-[0_6px_0_#0f172a] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b-2 border-slate-200">
                <div>
                  <h2 className="text-lg sm:text-xl font-black flex items-center gap-2">
                    <GraduationCap className="w-6 h-6 text-red-600" />
                    思鋒教育 • 7 人小班實時勇者稱號、進度與錯題診斷後台
                  </h2>
                  <p className="text-xs font-bold text-slate-600">
                    點擊任何學生可展開詳細錯題記錄；支援修改班房通行碼及一鍵匯出 Excel CSV。
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1.5 bg-slate-100 border-2 border-slate-950 rounded-xl px-2.5 py-1 text-xs font-black">
                    <span>通行碼:</span>
                    <input
                      type="text"
                      value={classCfg.passcode}
                      onChange={(e) => setClassCfg((p) => ({ ...p, passcode: e.target.value }))}
                      className="w-24 bg-white border border-slate-400 rounded px-1.5 py-0.5 font-mono"
                    />
                    <label className="flex items-center gap-1 ml-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={classCfg.gateEnabled}
                        onChange={(e) => setClassCfg((p) => ({ ...p, gateEnabled: e.target.checked }))}
                      />
                      啟用門禁
                    </label>
                  </div>

                  <button
                    onClick={handleExportCsv}
                    className="px-3.5 py-2 bg-emerald-500 hover:bg-emerald-400 text-white border-2 border-slate-950 rounded-xl text-xs font-black flex items-center gap-1.5 shadow cursor-pointer"
                  >
                    <Download className="w-4 h-4" /> 匯出全班錯題 CSV
                  </button>
                </div>
              </div>

              {/* ALL 8 HERO TITLES LADDER REFERENCE */}
              <div className="bg-slate-950 text-white rounded-xl p-3 flex flex-wrap items-center gap-2 text-[11px] font-black">
                <span className="text-amber-300 mr-1">🏆 勇者稱號階梯：</span>
                {HERO_TITLES.map((t) => (
                  <span key={t.grade} className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700">
                    {t.icon} Lv.{t.grade} ({t.minExp} EXP)
                  </span>
                ))}
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-900 text-amber-300 font-black">
                      <th className="p-3 rounded-tl-lg">學生姓名</th>
                      <th className="p-3">當前 DSE 勇者稱號</th>
                      <th className="p-3">進度 / 連對</th>
                      <th className="p-3">準確率</th>
                      <th className="p-3 rounded-tr-lg">錯題診斷簿（點擊展開）</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 font-bold">
                    {/* CURRENT ACTIVE SESSION ROW */}
                    <tr
                      onClick={() => setExpandedStudentId(expandedStudentId === 'CURRENT' ? null : 'CURRENT')}
                      className="bg-amber-50 hover:bg-amber-100 cursor-pointer"
                    >
                      <td className="p-3 font-black text-red-700">⭐ {studentProfile.name} (本機)</td>
                      <td className="p-3">
                        <HeroTitleBadge exp={exp} clearedStages={clearedStages} lang="zh" compact />
                        <div className="text-[10px] font-mono text-slate-500 mt-0.5">{exp} EXP</div>
                      </td>
                      <td className="p-3 font-mono text-xs">
                        W{selectedWorldId} • 已過 {clearedStages.length} 關 • 🔥x{streak}
                      </td>
                      <td className="p-3 font-black text-emerald-700">
                        {answeredCount > 0 ? `${Math.round((correctCount / answeredCount) * 100)}%` : '100%'} ({correctCount}/{answeredCount})
                      </td>
                      <td className="p-3 text-xs text-rose-700 font-black">
                        🩺 累計 {mistakes.length} 題錯題記錄 ▾
                      </td>
                    </tr>
                    {expandedStudentId === 'CURRENT' && (
                      <tr>
                        <td colSpan={5} className="bg-rose-50/70 p-3">
                          {mistakes.length === 0 ? (
                            <div className="text-xs font-bold text-emerald-700">✅ 目前零錯題！概念非常清晰！</div>
                          ) : (
                            <div className="space-y-1.5 max-h-52 overflow-y-auto">
                              {mistakes.map((m, idx) => (
                                <div key={idx} className="bg-white border border-rose-300 rounded-lg px-3 py-1.5 text-xs flex flex-wrap justify-between gap-2">
                                  <span>
                                    <strong>[{m.stage} • {m.diff}]</strong> {m.topic}
                                  </span>
                                  <span>
                                    <span className="text-rose-600">誤選：{m.picked}</span> ➔{' '}
                                    <span className="text-emerald-700">正解：{m.ans}</span>
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}
                        </td>
                      </tr>
                    )}

                    {/* 7 MINDFICIENT CLASS ROSTER */}
                    {DEMO_CLASS_ROSTER.map((st) => (
                      <React.Fragment key={st.id}>
                        <tr
                          onClick={() => setExpandedStudentId(expandedStudentId === st.id ? null : st.id)}
                          className="hover:bg-slate-50 cursor-pointer"
                        >
                          <td className="p-3 font-black">{st.name}</td>
                          <td className="p-3">
                            <HeroTitleBadge exp={st.exp} clearedStages={st.cleared} lang="zh" compact />
                            <div className="text-[10px] font-mono text-slate-500 mt-0.5">{st.exp} EXP</div>
                          </td>
                          <td className="p-3 font-mono text-xs">
                            {st.stage} • 🔥x{st.streak}
                          </td>
                          <td className="p-3">
                            <span className={`px-2 py-0.5 rounded-full text-xs font-black ${st.acc >= 85 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                              {st.acc}%
                            </span>
                          </td>
                          <td className="p-3 text-xs text-slate-600">
                            {st.mistakes.length > 0 ? `⚠️ ${st.mistakes[0].topic} ▾` : '✅ 表現穩定'}
                          </td>
                        </tr>
                        {expandedStudentId === st.id && st.mistakes.length > 0 && (
                          <tr>
                            <td colSpan={5} className="bg-slate-50 p-3 text-xs">
                              {st.mistakes.map((m, i) => (
                                <div key={i} className="bg-white border border-slate-300 rounded-lg p-2">
                                  <strong>[{m.stage}] {m.topic}</strong> — <span className="text-rose-600">誤選：{m.picked}</span> ｜{' '}
                                  <span className="text-emerald-700">正解：{m.ans}</span>
                                </div>
                              ))}
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* DYNAMIC JSON QUESTION IMPORTER */}
            <div className="bg-white border-4 border-slate-950 rounded-2xl p-4 sm:p-5 shadow-[0_5px_0_#0f172a] space-y-2.5">
              <h3 className="font-black text-base">📐 動態匯入自訂 DSE 題目／圖表題 (JSON)</h3>
              <p className="text-xs font-bold text-slate-600">
                支援 `diagramId`（如 `diag_ion_migration`、`diag_ir_spectrum`、`diag_boltzmann`）及 `difficulty` (`1`–`3`)。
              </p>
              <textarea
                rows={3}
                value={jsonImportText}
                onChange={(e) => setJsonImportText(e.target.value)}
                placeholder='[{"worldId":2,"difficulty":3,"diagramId":"diag_ion_migration","topic":"自訂題","en":"Question?","zh":"題目？","correct":"Ans","wrongs":["W1","W2","W3"],"exp":"詳解"}]'
                className="w-full p-2.5 border-2 border-slate-950 rounded-xl font-mono text-xs"
              />
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    try {
                      const parsed = JSON.parse(jsonImportText);
                      const arr = Array.isArray(parsed) ? parsed : [parsed];
                      setCustomQuestions((p) => [...p, ...arr]);
                      setJsonImportText('');
                      setJsonImportMsg(`✅ 成功匯入 ${arr.length} 題新題目！`);
                    } catch {
                      setJsonImportMsg('❌ JSON 格式有誤，請檢查括號與雙引號。');
                    }
                  }}
                  className="px-4 py-1.5 bg-slate-900 text-amber-300 rounded-xl text-xs font-black cursor-pointer"
                >
                  ➕ 匯入題庫
                </button>
                {jsonImportMsg && <span className="text-xs font-black text-emerald-700">{jsonImportMsg}</span>}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ================================================================== */}
      {/* MODALS: RPG CUTSCENES, SPRITE STUDIO, 74 MISCONCEPTIONS, 0725 PIN  */}
      {/* ================================================================== */}
      {cutscene && (
        <RpgCutsceneModal
          lines={cutscene.lines}
          finishLabel={cutscene.finishLabel}
          onFinish={cutscene.onDone}
          lang={lang}
          howardSkinObj={activeHowardObj}
          katSkinObj={activeKatObj}
          customAssets={customAssets}
        />
      )}

      <SpriteStudioModal
        open={studioOpen}
        onClose={() => setStudioOpen(false)}
        customAssets={customAssets}
        setCustomAssets={setCustomAssets}
        lang={lang}
      />

      {/* ALL 74 MISCONCEPTIONS COMPENDIUM MODAL */}
      {miscDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 flex items-center justify-center p-3 sm:p-5">
          <div className="bg-white border-4 border-slate-950 rounded-2xl w-full max-w-4xl max-h-[88vh] overflow-y-auto p-4 sm:p-6 shadow-[0_10px_0_#0f172a] space-y-3">
            <div className="flex items-center justify-between border-b-2 border-slate-200 pb-2.5">
              <h3 className="text-base sm:text-lg font-black">
                📜 《5** 化學天書》全 74 個 HKDSE 致命迷思破招錄（零物料化學・100% 貼合考評局大綱）
              </h3>
              <button
                onClick={() => setMiscDrawerOpen(false)}
                className="px-3 py-1 bg-rose-600 text-white rounded-lg text-xs font-black cursor-pointer"
              >
                ✕ 關閉
              </button>
            </div>
            <div className="space-y-2.5">
              {MISCONCEPTIONS_LIST.map((m) => (
                <div key={m.id} className="bg-amber-50 border-2 border-slate-950 rounded-xl p-3 text-xs space-y-1">
                  <div className="font-black text-indigo-950">
                    #{m.id} [{m.stageCode}] • {tText(m.topic, lang)}
                  </div>
                  <div className="text-rose-700 font-bold">❌ 奶龍迷思：{tText(m.taunt, lang)}</div>
                  <div className="text-emerald-800 font-bold">✅ 破招正解：{tText(m.rebuttal, lang)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 0725 TEACHER PASSWORD MODAL */}
      {pinModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 flex items-center justify-center p-4">
          <form
            onSubmit={handleVerifyPin}
            className="bg-white border-4 border-slate-950 rounded-2xl max-w-sm w-full p-5 shadow-[0_8px_0_#0f172a] space-y-3.5"
          >
            <div className="flex items-center gap-2 text-base font-black">
              <KeyRound className="w-5 h-5 text-amber-600" />
              <span>{pinModal.title}</span>
            </div>
            <p className="text-xs font-bold text-slate-600">請輸入 4 位數教師專屬密碼解鎖權限：</p>
            <input
              type="password"
              autoFocus
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="••••"
              className="w-full px-3.5 py-2 border-2 border-slate-950 rounded-xl text-center font-mono text-lg font-black tracking-widest"
            />
            {pinErr && <div className="text-xs font-black text-rose-600 text-center">{pinErr}</div>}
            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setPinModal(null)}
                className="px-3.5 py-1.5 bg-slate-200 border-2 border-slate-950 rounded-xl text-xs font-black cursor-pointer"
              >
                取消
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 bg-amber-300 border-2 border-slate-950 rounded-xl text-xs font-black cursor-pointer flex items-center gap-1"
              >
                <Crown className="w-3.5 h-3.5" /> 確認解鎖
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 0-HEART RECOVERY MODAL */}
      {failedOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 flex items-center justify-center p-4">
          <div className="bg-white border-4 border-slate-950 rounded-2xl max-w-md w-full p-6 text-center shadow-[0_8px_0_#0f172a] space-y-4">
            <div className="text-4xl">💔</div>
            <h3 className="text-xl font-black text-rose-700">4 點體力心心已耗盡！</h3>
            <p className="text-xs sm:text-sm font-bold text-slate-600">
              每 30 分鐘自動回復 1 ❤️（尚餘 <span className="font-mono text-rose-600">{fmtTime(regenSec)}</span>），你亦可用 60 🪙 即刻飲杯濃縮咖啡補滿體力繼續衝關！
            </p>
            <div className="flex flex-wrap justify-center gap-2.5">
              <button
                onClick={() => {
                  if (teacherUnlocked) {
                    setHp(4);
                    setFailedOpen(false);
                  } else if (coins >= 60) {
                    setCoins((c) => c - 60);
                    setHp(4);
                    setFailedOpen(false);
                  }
                }}
                disabled={!teacherUnlocked && coins < 60}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-500 disabled:bg-slate-300 text-white border-2 border-slate-950 rounded-xl font-black text-xs cursor-pointer"
              >
                {teacherUnlocked ? '⚡ 教師免費回滿 4❤️' : '☕ 花費 60 🪙 即時回滿 4❤️'}
              </button>
              <button
                onClick={() => {
                  setFailedOpen(false);
                  setBattle(null);
                }}
                className="px-4 py-2 bg-slate-200 border-2 border-slate-950 rounded-xl font-black text-xs cursor-pointer"
              >
                返回地圖複習天書
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
