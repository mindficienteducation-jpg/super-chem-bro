'use client';
// src/components/GameWidgets.jsx

import React, { useState, useEffect } from 'react';
import {
  Upload,
  Download,
  Calculator,
  ChevronDown,
  ChevronUp,
  X,
  SkipForward,
  ChevronRight,
  Trash2,
  Wand2,
  Crown,
  Sparkles
} from 'lucide-react';
import { BESTIARY_15, tText, UI_LABELS, SHOP_SKINS, WEAPONS_DATA } from '../data/worldsData';
import { getHeroTitleProgress } from '../data/questionBank';

// ============================================================================
// 1. IMAGE AUTO-SLICER & CHROMA-GREEN (#00E676) / WHITE / PARCHMENT BG REMOVER
// ============================================================================
export const downloadDataUrl = (dataUrl, filename) => {
  if (!dataUrl || typeof document === 'undefined') return;
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};

export const removeSolidOrCheckerBg = (rawDataUrl, mode = 'auto', maxDim = 360) =>
  new Promise((resolve) => {
    if (typeof Image === 'undefined') {
      resolve(rawDataUrl);
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));
      const cv = document.createElement('canvas');
      cv.width = w;
      cv.height = h;
      const ctx = cv.getContext('2d');
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(img, 0, 0, w, h);

      const imgData = ctx.getImageData(0, 0, w, h);
      const d = imgData.data;

      // Sample 4 corners to auto-detect #00E676 chroma green vs white/checker vs warm parchment
      const corners = [0, (w - 1) * 4, (h - 1) * w * 4, ((h - 1) * w + (w - 1)) * 4];
      let cr = 0, cg = 0, cb = 0;
      corners.forEach((idx) => {
        cr += d[idx];
        cg += d[idx + 1];
        cb += d[idx + 2];
      });
      cr /= 4;
      cg /= 4;
      cb /= 4;

      const detectedMode =
        mode !== 'auto'
          ? mode
          : cg > 135 && cg - cr > 38 && cg - cb > 22
          ? 'chroma_green'
          : 'edge_flood';

      if (detectedMode === 'chroma_green') {
        // Removes #00E676 chroma green globally (including gaps between arms/legs) & despills green fringes
        for (let i = 0; i < d.length; i += 4) {
          const r = d[i], g = d[i + 1], b = d[i + 2];
          if (g > 125 && g - r > 34 && g - b > 20) {
            d[i + 3] = 0;
          } else if (g > r && g > b && g - Math.max(r, b) > 18) {
            d[i + 1] = Math.round((r + b) / 2); // Clean green edge spill
          }
        }
      } else {
        const isBgMatch = (idx) => {
          const r = d[idx], g = d[idx + 1], b = d[idx + 2], a = d[idx + 3];
          if (a < 20) return true;
          if (detectedMode === 'parchment') {
            // Only removes warm cream background from CHARACTER SELECT, keeping white bridal dress 100% intact!
            const dist = Math.hypot(r - cr, g - cg, b - cb);
            return dist <= 32 && r - b >= 14;
          }
          // Default: neutral white (#FFFFFF) or grey/white checkerboard connected to outer edges
          const maxC = Math.max(r, g, b);
          const minC = Math.min(r, g, b);
          const cornerDist = Math.hypot(r - cr, g - cg, b - cb);
          return (maxC - minC <= 16 && minC >= 152) || cornerDist <= 22;
        };

        const visited = new Uint8Array(w * h);
        const queue = [];
        const push = (x, y) => {
          const p = y * w + x;
          if (!visited[p] && isBgMatch(p * 4)) {
            visited[p] = 1;
            queue.push(p);
          }
        };
        for (let x = 0; x < w; x++) {
          push(x, 0);
          push(x, h - 1);
        }
        for (let y = 0; y < h; y++) {
          push(0, y);
          push(w - 1, y);
        }
        let head = 0;
        while (head < queue.length) {
          const p = queue[head++];
          d[p * 4 + 3] = 0;
          const x = p % w;
          const y = Math.floor(p / w);
          if (x > 0) push(x - 1, y);
          if (x < w - 1) push(x + 1, y);
          if (y > 0) push(x, y - 1);
          if (y < h - 1) push(x, y + 1);
        }
      }

      ctx.putImageData(imgData, 0, 0);
      resolve(cv.toDataURL('image/png'));
    };
    img.onerror = () => resolve(rawDataUrl);
    img.src = rawDataUrl;
  });

export const sliceCharacterSelectSheet = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = async () => {
        const W = img.width;
        const H = img.height;
        const isWide = W / H >= 1.35;

        const cropBox = (rx, ry, rw, rh, maxH = 320) => {
          const sx = Math.round(rx * W);
          const sy = Math.round(ry * H);
          const sw = Math.round(rw * W);
          const sh = Math.round(rh * H);
          const scale = Math.min(1, maxH / sh);
          const cw = Math.max(1, Math.round(sw * scale));
          const ch = Math.max(1, Math.round(sh * scale));
          const cv = document.createElement('canvas');
          cv.width = cw;
          cv.height = ch;
          const ctx = cv.getContext('2d');
          ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);
          return cv.toDataURL('image/png');
        };

        if (isWide) {
          // 16:9 Widescreen CHARACTER SELECT card
          const avatarHer = cropBox(0.072, 0.215, 0.236, 0.57, 320);
          const avatarHim = cropBox(0.692, 0.215, 0.236, 0.57, 320);
          const rawSpriteHer = cropBox(0.322, 0.542, 0.146, 0.39, 300);
          const rawSpriteHim = cropBox(0.525, 0.528, 0.125, 0.404, 300);
          const spriteHer = await removeSolidOrCheckerBg(rawSpriteHer, 'parchment', 300);
          const spriteHim = await removeSolidOrCheckerBg(rawSpriteHim, 'parchment', 300);
          resolve({ avatarHer, avatarHim, spriteHer, spriteHim });
        } else {
          // 1:1 Square CHARACTER SELECT card
          const avatarHer = cropBox(0.095, 0.255, 0.315, 0.545, 320);
          const avatarHim = cropBox(0.588, 0.255, 0.315, 0.545, 320);
          const rawSpriteHer = cropBox(0.325, 0.675, 0.16, 0.275, 260);
          const rawSpriteHim = cropBox(0.515, 0.675, 0.14, 0.275, 260);
          const spriteHer = await removeSolidOrCheckerBg(rawSpriteHer, 'parchment', 260);
          const spriteHim = await removeSolidOrCheckerBg(rawSpriteHim, 'parchment', 260);
          resolve({ avatarHer, avatarHim, spriteHer, spriteHim });
        }
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

// ============================================================================
// 2. RETRO HEARTS, 15-GRID HP BAR & 8-TIER HKDSE HERO TITLE PROGRESS BAR
// ============================================================================
export const PixelHeart = ({ filled = true, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" className="inline-block shrink-0">
    <path d="M2 2h3v1h2V2h3v2h1v3h-1v1H9v1H8v1H7v1H5v-1H4V9H3V8H2V7H1V4h1V2z" fill="#0f172a" />
    <path d="M2 3h3v1h2V3h3v4H9v1H8v1H7v1H5V9H4V8H3V7H2V3z" fill={filled ? '#ef4444' : '#475569'} />
    {filled && <rect x="3" y="4" width="2" height="1" fill="#fecaca" />}
  </svg>
);

export const SegmentedHpBar = ({ current, max = 15, label }) => {
  const blockColor =
    current >= 11
      ? 'bg-emerald-400 border-emerald-200'
      : current >= 6
      ? 'bg-amber-400 border-amber-200'
      : 'bg-rose-500 border-rose-200 animate-pulse';

  return (
    <div className="w-60 sm:w-72 bg-slate-950 text-white p-2.5 rounded-xl border-2 border-amber-400 shadow-lg">
      <div className="flex items-center justify-between text-[11px] font-black mb-1.5 gap-2">
        <span className="truncate">{label}</span>
        <span className="text-amber-300 font-mono shrink-0">
          {current} / {max} HP
        </span>
      </div>
      <div
        className="grid gap-0.5 bg-slate-800 p-1 rounded border border-slate-700"
        style={{ gridTemplateColumns: `repeat(${max}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: max }).map((_, idx) => (
          <div
            key={idx}
            className={`h-3.5 rounded-[2px] border transition-all ${
              idx < current ? blockColor : 'bg-slate-900 border-slate-800'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export const HeroTitleBadge = ({ exp = 0, clearedStages = [], lang = 'bi', compact = false }) => {
  const prog = getHeroTitleProgress(exp, clearedStages);
  const { current, next, pct, expToNext, needsFinalBossOnly } = prog;

  if (compact) {
    return (
      <span
        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border-2 text-[11px] font-black ${current.badgeCls} ${current.glowCls}`}
      >
        <span>{current.icon}</span>
        <span>{tText(current.title, lang)}</span>
      </span>
    );
  }

  return (
    <div className="bg-slate-950 text-white border-2 border-amber-400 rounded-xl px-3.5 py-2.5 shadow-md space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border-2 text-xs font-black ${current.badgeCls} ${current.glowCls}`}
        >
          <span>{current.icon}</span>
          <span>{tText(current.title, lang)}</span>
        </span>
        <span className="text-xs font-mono font-black text-amber-300">⚡ {exp} EXP</span>
      </div>

      <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
        <div
          className="h-full bg-gradient-to-r from-emerald-400 via-amber-300 to-cyan-300 transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="text-[11px] font-bold text-slate-300 flex items-center justify-between gap-2">
        {!next ? (
          <span className="text-amber-300 font-black">
            👑 {lang === 'en' ? 'MAX RANK ACHIEVED — Ultimate 5** Overlord!' : '已登頂最高境界 —— DSE 化學大魔王！'}
          </span>
        ) : needsFinalBossOnly ? (
          <span className="text-cyan-300 font-black">
            ⚡ {lang === 'en' ? 'EXP Full! Defeat World 14-BOSS to unlock Level 5**!' : '修為已滿！擊敗 World 14 西格瑪奶蛙即可晉升 Level 5** 化學大魔王！'}
          </span>
        ) : (
          <>
            <span className="truncate">
              {lang === 'en' ? 'Next Rank:' : '下一稱號：'} {next.icon} {tText(next.title, lang)}
            </span>
            <span className="font-mono text-amber-200 shrink-0">-{expToNext} EXP</span>
          </>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// 3. EXTERNAL <img> PROTAGONIST, WEAPON & KAWAII MOCHI MONSTER RENDERERS
// ============================================================================
export const ProtagonistAvatar = ({
  who = 'Howard',
  skinObj,
  customAssets = {},
  size = 64,
  mode = 'circle', // 'circle' | 'sprite'
  onClickUpload,
  className = ''
}) => {
  const isHoward = who === 'Howard';
  const skinId = skinObj?.id || (isHoward ? 'howard-classic' : 'kat-wedding');

  // Build ordered candidate URL chain so missing outfit PNGs gracefully fall back to base sprite -> avatar -> emblem!
  const candidates = [];
  if (mode === 'sprite') {
    if (customAssets.skinSprites?.[skinId]) candidates.push(customAssets.skinSprites[skinId]);
    if (skinObj?.spriteImg && !skinObj.spriteImg.startsWith('/sprite-')) candidates.push(skinObj.spriteImg);
    if (isHoward && customAssets.spriteHim) candidates.push(customAssets.spriteHim);
    if (!isHoward && customAssets.spriteHer) candidates.push(customAssets.spriteHer);
    candidates.push(isHoward ? '/sprite-him.png' : '/sprite-her.png');
  }
  if (customAssets.skinAvatars?.[skinId]) candidates.push(customAssets.skinAvatars[skinId]);
  if (isHoward && customAssets.avatarHim) candidates.push(customAssets.avatarHim);
  if (!isHoward && customAssets.avatarHer) candidates.push(customAssets.avatarHer);
  candidates.push(skinObj?.avatarImg || (isHoward ? '/avatar-him.png' : '/avatar-her.png'));

  const uniqueCandidates = [...new Set(candidates.filter(Boolean))];
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    setIdx(0);
  }, [skinId, mode, customAssets]);

  const activeSrc = uniqueCandidates[idx] || null;
  const fellBackToHeadshot = mode === 'sprite' && activeSrc && activeSrc.includes('avatar-');

  // Clean Retro RPG Emblem Crest fallback (NEVER draws a creepy code face!)
  if (!activeSrc) {
    return (
      <div
        onClick={onClickUpload}
        style={{ width: size, height: mode === 'sprite' ? Math.round(size * 1.25) : size }}
        className={`rounded-2xl border-2 border-amber-400 bg-gradient-to-b from-slate-800 to-slate-950 text-amber-300 flex flex-col items-center justify-center p-1 text-center shadow select-none ${
          onClickUpload ? 'cursor-pointer hover:brightness-110' : ''
        } ${className}`}
      >
        <span style={{ fontSize: Math.max(16, Math.round(size * 0.36)) }}>{isHoward ? '⚗️' : '👑'}</span>
        <span className="text-[9px] font-black leading-tight mt-0.5">
          {isHoward ? 'HERO 2' : 'HERO 1'}
        </span>
      </div>
    );
  }

  if (mode === 'circle' || fellBackToHeadshot) {
    return (
      <div className={`relative inline-block shrink-0 ${className}`} style={{ width: size, height: size }}>
        <img
          src={activeSrc}
          alt={who}
          onError={() => setIdx((i) => i + 1)}
          className={`w-full h-full rounded-full object-cover object-[50%_18%] border-2 border-slate-950 shadow ${
            skinObj?.ringCls || 'bg-amber-50'
          }`}
        />
        {skinObj?.badge && size >= 54 && (
          <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 bg-slate-950 text-amber-300 border border-amber-400 px-1.5 py-0.2 rounded-full text-[9px] font-black whitespace-nowrap shadow">
            {skinObj.badge.split(' ')[0]}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative inline-flex flex-col items-center justify-end shrink-0 ${className}`}
      style={{ width: size, height: Math.round(size * 1.32) }}
    >
      <img
        src={activeSrc}
        alt={who}
        onError={() => setIdx((i) => i + 1)}
        className="w-full h-full object-contain drop-shadow-[0_4px_4px_rgba(15,23,42,0.35)] select-none"
      />
      {skinObj?.badge && size >= 64 && (
        <span className="mt-0.5 bg-slate-950/90 text-amber-300 border border-amber-400 px-2 py-0.5 rounded-full text-[9px] font-black whitespace-nowrap">
          {skinObj.badge}
        </span>
      )}
    </div>
  );
};

export const WeaponSprite = ({ weaponObj, customAssets = {}, size = 40, className = '' }) => {
  const w = weaponObj || WEAPONS_DATA[0];
  const src = customAssets.weapons?.[w.id] || w.img;
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`rounded-xl bg-amber-100 border-2 border-slate-950 flex items-center justify-center shadow-sm select-none ${className}`}
      >
        <span style={{ fontSize: Math.round(size * 0.58) }}>{w.emoji || '📜'}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={w.id}
      onError={() => setFailed(true)}
      style={{ width: size, height: size }}
      className={`object-contain select-none drop-shadow ${className}`}
    />
  );
};

// Adorable Symmetric Kawaii Mochi/Pudding SVG Fallback (Zero creepy polygons or 4-eyed bugs!)
const KawaiiMochiFallback = ({ id, isMinion, size, silhouette }) => {
  const meta = BESTIARY_15.find((b) => b.bossId === id);
  const fillCol = silhouette
    ? '#111827'
    : isMinion
    ? id === 'cuso4_koopa'
      ? '#38bdf8'
      : id === 'flask_piranha'
      ? '#4ade80'
      : '#fbbf24'
    : meta?.color || '#fde047';
  const strokeCol = silhouette ? '#0f172a' : '#231b10';
  const motif = meta?.motif || id;

  return (
    <svg width={size} height={size} viewBox="0 0 80 80" className="inline-block select-none overflow-visible">
      {/* Top Cute Ears / Crown / Swirl Motif */}
      {motif === 'bunny' && (
        <>
          <ellipse cx="28" cy="18" rx="6" ry="13" fill={fillCol} stroke={strokeCol} strokeWidth="3.5" />
          <ellipse cx="52" cy="18" rx="6" ry="13" fill={fillCol} stroke={strokeCol} strokeWidth="3.5" />
        </>
      )}
      {motif === 'cat' && (
        <>
          <polygon points="18,30 24,13 35,24" fill={fillCol} stroke={strokeCol} strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="62,30 56,13 45,24" fill={fillCol} stroke={strokeCol} strokeWidth="3.5" strokeLinejoin="round" />
        </>
      )}
      {motif === 'mouse' && (
        <>
          <circle cx="20" cy="22" r="10" fill={fillCol} stroke={strokeCol} strokeWidth="3.5" />
          <circle cx="60" cy="22" r="10" fill={fillCol} stroke={strokeCol} strokeWidth="3.5" />
        </>
      )}
      {motif === 'dog' && (
        <>
          <ellipse cx="16" cy="34" rx="6" ry="11" fill={silhouette ? '#111827' : '#78350f'} stroke={strokeCol} strokeWidth="3" />
          <ellipse cx="64" cy="34" rx="6" ry="11" fill={silhouette ? '#111827' : '#78350f'} stroke={strokeCol} strokeWidth="3" />
        </>
      )}
      {motif === 'rooster' && (
        <path d="M32 22 C32 11, 40 11, 40 19 C43 11, 49 13, 47 22 Z" fill={silhouette ? '#111827' : '#ef4444'} stroke={strokeCol} strokeWidth="3" />
      )}
      {(motif === 'kingbelly' || motif === 'sigma') && (
        <polygon points="28,23 31,12 40,18 49,12 52,23" fill={silhouette ? '#111827' : '#f59e0b'} stroke={strokeCol} strokeWidth="3" strokeLinejoin="round" />
      )}
      {motif === 'cup' && (
        <path d="M60 36 C71 36, 71 54, 60 54" fill="none" stroke={strokeCol} strokeWidth="5" strokeLinecap="round" />
      )}

      {/* Smooth Chubby Mochi Pudding Body */}
      <path
        d="M16 50 C16 28, 27 21, 40 21 C53 21, 64 28, 64 50 C64 64, 54 68, 40 68 C26 68, 16 64, 16 50 Z"
        fill={fillCol}
        stroke={strokeCol}
        strokeWidth="3.8"
      />

      {/* Bob Haircut for #10 豆奶 */}
      {!silhouette && motif === 'bob' && (
        <path d="M17 40 C17 22, 63 22, 63 40 L59 32 L21 32 Z" fill="#27272a" stroke={strokeCol} strokeWidth="2.5" />
      )}

      {/* Cute Minimalist Kawaii Face (Hidden in Silhouette Mode) */}
      {!silhouette && (
        <>
          <ellipse cx="29" cy="30" rx="7" ry="3.5" fill="#ffffff" opacity="0.55" />
          {motif === 'sigma' && (
            <>
              <line x1="25" y1="38" x2="34" y2="40" stroke="#111827" strokeWidth="3" strokeLinecap="round" />
              <line x1="55" y1="38" x2="46" y2="40" stroke="#111827" strokeWidth="3" strokeLinecap="round" />
            </>
          )}
          <circle cx="30" cy="44" r="3.6" fill="#111827" />
          <circle cx="28.8" cy="42.7" r="1.2" fill="#ffffff" />
          <circle cx="50" cy="44" r="3.6" fill="#111827" />
          <circle cx="48.8" cy="42.7" r="1.2" fill="#ffffff" />
          <ellipse cx="23" cy="49" rx="3.8" ry="2" fill="#fb7185" opacity="0.65" />
          <ellipse cx="57" cy="49" rx="3.8" ry="2" fill="#fb7185" opacity="0.65" />
          <path d="M36 48 Q40 53 44 48" fill="none" stroke="#111827" strokeWidth="2.6" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
};

export const getMonsterMoodMeta = (hp = 15, lang = 'bi') => {
  if (hp >= 12)
    return {
      emoji: '😎',
      tag: lang === 'en' ? '😎 Cocky' : '😎 囂張挑機',
      cls: 'bg-emerald-400 text-slate-950',
      motionCls: 'animate-bounce'
    };
  if (hp >= 7)
    return {
      emoji: '😅',
      tag: lang === 'en' ? '😅 Sweating' : '😅 開始冒汗',
      cls: 'bg-amber-300 text-slate-950',
      motionCls: ''
    };
  if (hp >= 3)
    return {
      emoji: '😱',
      tag: lang === 'en' ? '😱 Panicking' : '😱 驚慌爆喊',
      cls: 'bg-orange-500 text-white',
      motionCls: 'animate-pulse'
    };
  return {
    emoji: '😵',
    tag: lang === 'en' ? '😵 Dizzy 1HP' : '😵 殘血頭暈',
    cls: 'bg-rose-600 text-white animate-pulse',
    motionCls: 'ring-4 ring-rose-500/70 rounded-full bg-rose-500/15'
  };
};

export const MonsterSprite = ({
  id,
  isMinion = false,
  customAssets = {},
  size = 84,
  silhouette = false,
  hp = 15,
  showMood = false,
  hitShake = false,
  counterLunge = false,
  lang = 'bi'
}) => {
  const src = customAssets.monsters?.[id] || `/monsters/${id}.png`;
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [src]);

  const mood = getMonsterMoodMeta(hp, lang);

  return (
    <div
      className={`relative inline-flex flex-col items-center transition-transform duration-200 ${
        counterLunge ? '-translate-x-12 scale-110' : hitShake ? 'translate-x-3 -rotate-6 brightness-125' : ''
      }`}
    >
      {showMood && (
        <span className={`mb-1 px-2.5 py-0.5 text-[10px] font-black rounded-full border-2 border-slate-950 shadow ${mood.cls}`}>
          {mood.tag}
        </span>
      )}

      <div className={`relative inline-flex items-center justify-center ${showMood ? mood.motionCls : ''}`}>
        {!imgFailed ? (
          <img
            src={src}
            alt={id}
            onError={() => setImgFailed(true)}
            style={{
              width: size,
              height: size,
              filter: silhouette ? 'brightness(0) contrast(200%)' : 'none'
            }}
            className="object-contain select-none drop-shadow-[0_4px_4px_rgba(15,23,42,0.3)]"
          />
        ) : (
          <KawaiiMochiFallback id={id} isMinion={isMinion} size={size} silhouette={silhouette} />
        )}

        {/* Clean Top-Right Comic Reaction Bubble (Never overlaps eyes!) */}
        {showMood && (
          <span className="absolute -top-1 -right-2 bg-white border-2 border-slate-950 rounded-full w-7 h-7 flex items-center justify-center text-sm shadow">
            {mood.emoji}
          </span>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// 4. ALL 14 IN-SYLLABUS HKDSE CHEMISTRY APPARATUS & GRAPH SVG DIAGRAMS
// ============================================================================
export const ChemDiagramBox = ({ diagramId }) => {
  if (!diagramId) return null;

  const renderSvg = () => {
    switch (diagramId) {
      case 'diag_air_column':
        return (
          <svg viewBox="0 0 320 130" className="w-full max-w-sm mx-auto">
            <rect x="115" y="12" width="70" height="106" rx="8" fill="#e0f2fe" stroke="#0f172a" strokeWidth="2.5" />
            <line x1="115" y1="46" x2="185" y2="46" stroke="#0284c7" strokeDasharray="4 3" strokeWidth="1.5" />
            <line x1="115" y1="82" x2="185" y2="82" stroke="#0284c7" strokeDasharray="4 3" strokeWidth="1.5" />
            <path d="M35 98 L115 98" stroke="#0f172a" strokeWidth="2.5" markerEnd="url(#arr)" />
            <text x="15" y="92" fontSize="10" fontWeight="bold" fill="#0f172a">Liquid air (−200°C)</text>
            <text x="15" y="108" fontSize="9" fill="#475569">(H₂O &amp; CO₂ removed)</text>
            <path d="M185 28 L235 28" stroke="#0f172a" strokeWidth="2.5" />
            <text x="240" y="32" fontSize="10" fontWeight="bold" fill="#0369a1">Top: Gas X (−196°C)</text>
            <path d="M185 64 L235 64" stroke="#0f172a" strokeWidth="2" />
            <text x="240" y="68" fontSize="10" fontWeight="bold" fill="#334155">Mid: Ar (−186°C)</text>
            <path d="M185 102 L235 102" stroke="#0f172a" strokeWidth="2.5" />
            <text x="240" y="106" fontSize="10" fontWeight="bold" fill="#b91c1c">Bottom: O₂ (−183°C)</text>
          </svg>
        );
      case 'diag_ion_migration':
        return (
          <svg viewBox="0 0 320 110" className="w-full max-w-sm mx-auto">
            <rect x="35" y="35" width="250" height="44" rx="4" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <rect x="35" y="35" width="24" height="44" fill="#334155" />
            <rect x="261" y="35" width="24" height="44" fill="#dc2626" />
            <text x="41" y="27" fontSize="12" fontWeight="bold" fill="#0f172a">(−) Cathode</text>
            <text x="235" y="27" fontSize="12" fontWeight="bold" fill="#dc2626">(+) Anode</text>
            <circle cx="160" cy="57" r="7" fill="#a855f7" opacity="0.45" />
            <ellipse cx="205" cy="57" rx="14" ry="8" fill="#9333ea" />
            <text x="182" y="75" fontSize="9" fontWeight="bold" fill="#6b21a8">Purple spot ➔</text>
            <text x="82" y="60" fontSize="9" fontWeight="bold" fill="#64748b">← ? (No colour)</text>
            <text x="72" y="98" fontSize="9.5" fontWeight="bold" fill="#334155">Filter paper moistened with Na₂SO₄(aq)</text>
          </svg>
        );
      case 'diag_nh4_dative':
        return (
          <svg viewBox="0 0 300 115" className="w-full max-w-xs mx-auto">
            <rect x="35" y="15" width="115" height="85" rx="8" fill="#fef9c3" stroke="#0f172a" strokeWidth="2" />
            <text x="153" y="28" fontSize="14" fontWeight="bold" fill="#0f172a">+</text>
            <text x="84" y="62" fontSize="15" fontWeight="bold" fill="#1e3a8a">N</text>
            <text x="84" y="30" fontSize="13" fontWeight="bold">H</text>
            <text x="52" y="62" fontSize="13" fontWeight="bold">H</text>
            <text x="84" y="94" fontSize="13" fontWeight="bold">H</text>
            <text x="126" y="62" fontSize="13" fontWeight="bold" fill="#be123c">H</text>
            <line x1="90" y1="45" x2="90" y2="34" stroke="#0f172a" strokeWidth="2" />
            <line x1="66" y1="57" x2="80" y2="57" stroke="#0f172a" strokeWidth="2" />
            <line x1="90" y1="67" x2="90" y2="79" stroke="#0f172a" strokeWidth="2" />
            <line x1="100" y1="57" x2="122" y2="57" stroke="#be123c" strokeWidth="2.5" />
            <polygon points="122,57 116,53 116,61" fill="#be123c" />
            <rect x="185" y="30" width="70" height="58" rx="8" fill="#dcfce7" stroke="#0f172a" strokeWidth="2" />
            <text x="211" y="64" fontSize="15" fontWeight="bold" fill="#15803d">Cl</text>
            <text x="259" y="38" fontSize="15" fontWeight="bold">−</text>
          </svg>
        );
      case 'diag_molten_pbbr2':
        return (
          <svg viewBox="0 0 300 120" className="w-full max-w-xs mx-auto">
            <rect x="115" y="10" width="70" height="16" rx="4" fill="#fef08a" stroke="#0f172a" strokeWidth="2" />
            <text x="126" y="22" fontSize="10" fontWeight="bold">d.c. + Bulb</text>
            <line x1="130" y1="26" x2="130" y2="78" stroke="#1e293b" strokeWidth="5" />
            <line x1="170" y1="26" x2="170" y2="78" stroke="#1e293b" strokeWidth="5" />
            <path d="M100 52 L112 95 L188 95 L200 52 Z" fill="none" stroke="#0f172a" strokeWidth="2.5" />
            <path d="M106 72 L194 72 L188 94 L112 94 Z" fill="#fed7aa" />
            <text x="122" y="87" fontSize="10" fontWeight="bold" fill="#9a3412">Substance X</text>
            <text x="126" y="113" fontSize="10" fontWeight="bold" fill="#dc2626">🔥 Heat / Melt</text>
          </svg>
        );
      case 'diag_cracking':
        return (
          <svg viewBox="0 0 340 125" className="w-full max-w-sm mx-auto">
            <rect x="25" y="32" width="135" height="24" rx="5" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.2" />
            <rect x="29" y="35" width="32" height="18" rx="3" fill="#fde68a" stroke="#b45309" />
            <text x="31" y="25" fontSize="8.5" fontWeight="bold">Paraffin wool</text>
            <polygon points="95,53 105,39 116,53" fill="#d97706" />
            <polygon points="115,53 126,41 135,53" fill="#b45309" />
            <text x="86" y="73" fontSize="9.5" fontWeight="bold" fill="#dc2626">🔥 Strong Heat (Porcelain)</text>
            <path d="M160 44 L205 44 L235 98 L268 98" fill="none" stroke="#0f172a" strokeWidth="2.5" />
            <rect x="215" y="74" width="95" height="38" fill="#bae6fd" stroke="#0f172a" strokeWidth="2" />
            <rect x="252" y="30" width="26" height="72" rx="4" fill="#e0f2fe" stroke="#0f172a" strokeWidth="2" />
            <text x="240" y="23" fontSize="9" fontWeight="bold" fill="#0369a1">Cracked gas</text>
          </svg>
        );
      case 'diag_chemical_cell':
        return (
          <svg viewBox="0 0 320 125" className="w-full max-w-sm mx-auto">
            <circle cx="160" cy="18" r="12" fill="#fef08a" stroke="#0f172a" strokeWidth="2" />
            <text x="155" y="22" fontSize="11" fontWeight="bold">V</text>
            <path d="M75 50 L75 18 L148 18 M172 18 L245 18 L245 50" fill="none" stroke="#0f172a" strokeWidth="2" />
            <rect x="45" y="55" width="75" height="55" fill="#f1f5f9" stroke="#0f172a" strokeWidth="2" />
            <rect x="200" y="55" width="75" height="55" fill="#bae6fd" stroke="#0f172a" strokeWidth="2" />
            <rect x="68" y="42" width="14" height="52" fill="#94a3b8" stroke="#0f172a" strokeWidth="2" />
            <rect x="238" y="42" width="14" height="52" fill="#ea580c" stroke="#0f172a" strokeWidth="2" />
            <path d="M105 75 L105 42 L215 42 L215 75" fill="none" stroke="#ca8a04" strokeWidth="7" />
            <text x="115" y="37" fontSize="9" fontWeight="bold" fill="#854d0e">KNO₃(aq) Salt Bridge</text>
            <text x="50" y="121" fontSize="9.5" fontWeight="bold">Mg / Mg²⁺(aq)</text>
            <text x="205" y="121" fontSize="9.5" fontWeight="bold" fill="#0369a1">Cu / Cu²⁺(aq)</text>
          </svg>
        );
      case 'diag_electrolysis_brine':
        return (
          <svg viewBox="0 0 330 115" className="w-full max-w-sm mx-auto">
            <rect x="20" y="28" width="130" height="72" rx="6" fill="#ecfeff" stroke="#0f172a" strokeWidth="2" />
            <text x="30" y="20" fontSize="10" fontWeight="bold">Cell 1: Carbon Electrodes</text>
            <rect x="48" y="22" width="10" height="50" fill="#1e293b" />
            <rect x="110" y="22" width="10" height="50" fill="#1e293b" />
            <text x="36" y="90" fontSize="9.5" fontWeight="bold" fill="#0e7490">Conc. NaCl(aq) (Brine)</text>
            <rect x="180" y="28" width="130" height="72" rx="6" fill="#dbeafe" stroke="#0f172a" strokeWidth="2" />
            <text x="190" y="20" fontSize="10" fontWeight="bold">Cell 2: Copper Electrodes</text>
            <rect x="208" y="22" width="10" height="50" fill="#ea580c" />
            <rect x="270" y="22" width="10" height="50" fill="#ea580c" />
            <text x="215" y="90" fontSize="9.5" fontWeight="bold" fill="#1d4ed8">CuSO₄(aq) (Blue)</text>
          </svg>
        );
      case 'diag_enthalpy_cycle':
        return (
          <svg viewBox="0 0 320 120" className="w-full max-w-sm mx-auto">
            <rect x="15" y="14" width="110" height="28" rx="6" fill="#fef9c3" stroke="#0f172a" strokeWidth="2" />
            <text x="24" y="32" fontSize="10" fontWeight="bold">Elements + O₂(g)</text>
            <rect x="195" y="14" width="110" height="28" rx="6" fill="#dcfce7" stroke="#0f172a" strokeWidth="2" />
            <text x="203" y="32" fontSize="10" fontWeight="bold">Compound + O₂(g)</text>
            <line x1="125" y1="28" x2="195" y2="28" stroke="#0f172a" strokeWidth="2" />
            <text x="145" y="22" fontSize="10" fontWeight="bold" fill="#b91c1c">ΔH°f = ?</text>
            <rect x="100" y="84" width="120" height="26" rx="6" fill="#e0f2fe" stroke="#0f172a" strokeWidth="2" />
            <text x="118" y="101" fontSize="10" fontWeight="bold">CO₂(g) + H₂O(l)</text>
            <line x1="70" y1="42" x2="135" y2="84" stroke="#0369a1" strokeWidth="2" />
            <text x="25" y="70" fontSize="9.5" fontWeight="bold" fill="#0369a1">ΣΔH°c(elements)</text>
            <line x1="250" y1="42" x2="185" y2="84" stroke="#15803d" strokeWidth="2" />
            <text x="218" y="70" fontSize="9.5" fontWeight="bold" fill="#15803d">ΔH°c(comp)</text>
          </svg>
        );
      case 'diag_rate_curve':
        return (
          <svg viewBox="0 0 300 125" className="w-full max-w-xs mx-auto">
            <line x1="40" y1="105" x2="275" y2="105" stroke="#0f172a" strokeWidth="2" />
            <line x1="40" y1="105" x2="40" y2="15" stroke="#0f172a" strokeWidth="2" />
            <path d="M40 105 Q105 38 190 38 L265 38" fill="none" stroke="#2563eb" strokeWidth="2.5" />
            <text x="165" y="54" fontSize="9.5" fontWeight="bold" fill="#1d4ed8">Curve X (1.0 M HCl)</text>
            <path d="M40 105 Q72 38 130 38 L265 38" fill="none" stroke="#dc2626" strokeDasharray="5 3" strokeWidth="2.5" />
            <text x="72" y="28" fontSize="9.5" fontWeight="bold" fill="#dc2626">Curve Y (?)</text>
            <text x="135" y="120" fontSize="9.5" fontWeight="bold">Time / s</text>
            <text x="6" y="24" fontSize="9" fontWeight="bold">Vol H₂</text>
          </svg>
        );
      case 'diag_reflux_distil':
        return (
          <svg viewBox="0 0 320 115" className="w-full max-w-sm mx-auto">
            <rect x="20" y="14" width="125" height="88" rx="8" fill="#fffbeb" stroke="#0f172a" strokeWidth="2" />
            <text x="35" y="30" fontSize="10" fontWeight="bold" fill="#b45309">Reflux (Open Top)</text>
            <rect x="75" y="36" width="14" height="32" fill="#bae6fd" stroke="#0f172a" strokeWidth="1.8" />
            <circle cx="82" cy="82" r="14" fill="#fde68a" stroke="#0f172a" strokeWidth="2" />
            <rect x="175" y="14" width="125" height="88" rx="8" fill="#f0fdf4" stroke="#0f172a" strokeWidth="2" />
            <text x="190" y="30" fontSize="10" fontWeight="bold" fill="#15803d">LiAlH₄ Reduction</text>
            <text x="186" y="55" fontSize="9.5" fontWeight="bold">1. LiAlH₄, dry ether</text>
            <text x="186" y="74" fontSize="9.5" fontWeight="bold">2. H⁺(aq)</text>
            <text x="186" y="92" fontSize="9" fill="#475569">RCOOH ➔ RCH₂OH</text>
          </svg>
        );
      case 'diag_period3_mp':
        return (
          <svg viewBox="0 0 320 125" className="w-full max-w-sm mx-auto">
            <line x1="35" y1="102" x2="295" y2="102" stroke="#0f172a" strokeWidth="2" />
            <line x1="35" y1="102" x2="35" y2="14" stroke="#0f172a" strokeWidth="2" />
            <polyline
              points="50,92 82,70 114,68 146,18 178,94 210,87 242,99 274,101"
              fill="none"
              stroke="#dc2626"
              strokeWidth="2.5"
            />
            {['Na', 'Mg', 'Al', 'Si', 'P₄', 'S₈', 'Cl₂', 'Ar'].map((el, i) => (
              <g key={el}>
                <circle cx={50 + i * 32} cy={[92, 70, 68, 18, 94, 87, 99, 101][i]} r="3.5" fill="#0f172a" />
                <text x={43 + i * 32} y="116" fontSize="9.5" fontWeight="bold">{el}</text>
              </g>
            ))}
            <text x="153" y="23" fontSize="9.5" fontWeight="bold" fill="#dc2626">Peak: Giant covalent Si</text>
          </svg>
        );
      case 'diag_boltzmann':
        return (
          <svg viewBox="0 0 310 125" className="w-full max-w-xs mx-auto">
            <line x1="35" y1="105" x2="285" y2="105" stroke="#0f172a" strokeWidth="2" />
            <line x1="35" y1="105" x2="35" y2="15" stroke="#0f172a" strokeWidth="2" />
            <path d="M35 105 Q85 8 155 75 T275 103" fill="none" stroke="#2563eb" strokeWidth="2.5" />
            <text x="82" y="28" fontSize="10" fontWeight="bold" fill="#1d4ed8">T₁ (Lower T)</text>
            <path d="M35 105 Q120 34 195 72 T282 97" fill="none" stroke="#dc2626" strokeWidth="2.5" />
            <text x="148" y="45" fontSize="10" fontWeight="bold" fill="#dc2626">T₂ (Higher T)</text>
            <line x1="215" y1="22" x2="215" y2="105" stroke="#0f172a" strokeDasharray="4 3" strokeWidth="2" />
            <text x="219" y="34" fontSize="10" fontWeight="bold">Ea</text>
            <text x="120" y="120" fontSize="9.5" fontWeight="bold">Kinetic Energy E</text>
          </svg>
        );
      case 'diag_ir_spectrum':
        return (
          <svg viewBox="0 0 320 125" className="w-full max-w-sm mx-auto">
            <rect x="35" y="15" width="260" height="88" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
            <path
              d="M40 28 L135 28 L142 46 L148 28 L195 28 L203 93 L211 28 L255 32 L262 55 L268 30 L290 28"
              fill="none"
              stroke="#7c3aed"
              strokeWidth="2.4"
            />
            <text x="62" y="48" fontSize="9" fontWeight="bold" fill="#15803d">No broad O–H (2500–3550)</text>
            <text x="172" y="100" fontSize="9.5" fontWeight="bold" fill="#b91c1c">1740 cm⁻¹ (C=O)</text>
            <text x="35" y="117" fontSize="9" fontWeight="bold">4000</text>
            <text x="115" y="117" fontSize="9" fontWeight="bold">3000</text>
            <text x="190" y="117" fontSize="9" fontWeight="bold">1740</text>
            <text x="268" y="117" fontSize="9" fontWeight="bold">1000 cm⁻¹</text>
          </svg>
        );
      case 'diag_mass_spec':
        return (
          <svg viewBox="0 0 310 125" className="w-full max-w-xs mx-auto">
            <line x1="40" y1="102" x2="285" y2="102" stroke="#0f172a" strokeWidth="2" />
            <line x1="40" y1="102" x2="40" y2="16" stroke="#0f172a" strokeWidth="2" />
            <line x1="95" y1="102" x2="95" y2="52" stroke="#2563eb" strokeWidth="3.5" />
            <text x="86" y="47" fontSize="9.5" fontWeight="bold" fill="#1d4ed8">29</text>
            <line x1="170" y1="102" x2="170" y2="22" stroke="#dc2626" strokeWidth="4" />
            <text x="135" y="17" fontSize="9.5" fontWeight="bold" fill="#dc2626">57 (100% Base Peak)</text>
            <line x1="245" y1="102" x2="245" y2="66" stroke="#0f172a" strokeWidth="3.5" />
            <text x="230" y="60" fontSize="9.5" fontWeight="bold">86 (M⁺)</text>
            <text x="150" y="118" fontSize="9.5" fontWeight="bold">m / z</text>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-slate-50 border-2 border-slate-950 rounded-xl p-3 my-2 shadow-inner">
      {renderSvg()}
    </div>
  );
};

// ============================================================================
// 5. JRPG VISUAL NOVEL TYPEWRITER CUTSCENE MODAL (DIRECTION A STORY & 74 HEXES)
// ============================================================================
export const RpgCutsceneModal = ({
  lines = [],
  onFinish,
  lang = 'bi',
  howardSkinObj,
  katSkinObj,
  customAssets = {},
  finishLabel
}) => {
  const [step, setStep] = useState(0);
  const [typedLen, setTypedLen] = useState(0);

  const cur = lines[step];
  const fullText = cur ? tText(cur.text, lang, '\n') : '';

  useEffect(() => {
    setStep(0);
    setTypedLen(0);
  }, [lines]);

  useEffect(() => {
    setTypedLen(0);
    if (!fullText) return;
    const timer = setInterval(() => {
      setTypedLen((prev) => {
        if (prev >= fullText.length) {
          clearInterval(timer);
          return prev;
        }
        return prev + 2;
      });
    }, 18);
    return () => clearInterval(timer);
  }, [step, fullText]);

  if (!lines || lines.length === 0 || !cur) return null;

  const isDoneTyping = typedLen >= fullText.length;
  const isLast = step >= lines.length - 1;

  const handleAdvance = () => {
    if (!isDoneTyping) {
      setTypedLen(fullText.length);
      return;
    }
    if (isLast) onFinish?.();
    else setStep((s) => s + 1);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 select-none">
      <div
        onClick={handleAdvance}
        className="w-full max-w-2xl bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-950 text-white border-4 border-amber-400 rounded-2xl p-4 sm:p-6 shadow-[0_10px_0_#0f172a] cursor-pointer space-y-4"
      >
        {/* Top Bar: Step Counter, Misconception Pill & Skip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-400/30 pb-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-amber-300 text-slate-950 text-[11px] font-black">
              📖 RPG STORY ({step + 1}/{lines.length})
            </span>
            {cur.badge && (
              <span className="px-2.5 py-0.5 rounded-full bg-rose-600 text-white border border-amber-300 text-[11px] font-black">
                ⚡ {tText(cur.badge, lang)}
              </span>
            )}
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onFinish?.();
            }}
            className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-400/60 rounded-lg text-xs font-black flex items-center gap-1 cursor-pointer"
          >
            <SkipForward className="w-3.5 h-3.5" />
            {tText(UI_LABELS.btnSkip, lang)}
          </button>
        </div>

        {/* Character / Boss Portrait Spotlight + Dialogue Box */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
          <div className="shrink-0 bg-slate-800/90 border-2 border-amber-300 rounded-2xl p-2.5 flex items-center justify-center min-w-[96px] min-h-[96px]">
            {cur.role === 'howard' ? (
              <ProtagonistAvatar who="Howard" skinObj={howardSkinObj} customAssets={customAssets} size={78} mode="circle" />
            ) : cur.role === 'kat' ? (
              <ProtagonistAvatar who="Katherine" skinObj={katSkinObj} customAssets={customAssets} size={78} mode="circle" />
            ) : cur.role === 'boss' || cur.role === 'minion' ? (
              <MonsterSprite id={cur.bossId || 'sigmanaiwa'} isMinion={Boolean(cur.isMinion)} customAssets={customAssets} size={78} />
            ) : (
              <div className="w-18 h-18 rounded-full bg-amber-300 text-slate-950 flex items-center justify-center text-3xl font-black border-2 border-slate-950">
                📜
              </div>
            )}
          </div>

          <div className="flex-1 space-y-2 w-full">
            <div className="inline-block bg-amber-300 text-slate-950 px-3 py-0.5 rounded-lg font-black text-xs sm:text-sm border border-slate-950">
              {tText(cur.speaker, lang)}
            </div>
            <div className="bg-slate-950/90 border-2 border-amber-400/50 rounded-xl p-3.5 min-h-[104px] text-xs sm:text-sm font-bold leading-relaxed whitespace-pre-line text-amber-50">
              {fullText.slice(0, typedLen)}
              {!isDoneTyping && <span className="inline-block w-2 h-4 bg-amber-300 ml-1 animate-pulse" />}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1 text-xs font-black text-amber-300">
          <span className="text-[11px] text-slate-400">
            {lang === 'en' ? 'Click anywhere to advance' : '點擊對話框任意位置繼續'}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleAdvance();
            }}
            className="px-4 py-1.5 bg-amber-300 hover:bg-amber-200 text-slate-950 border-2 border-slate-950 rounded-xl font-black flex items-center gap-1 shadow cursor-pointer"
          >
            {!isDoneTyping
              ? lang === 'en'
                ? 'Show All'
                : '顯示全文'
              : isLast
              ? finishLabel || tText(UI_LABELS.btnStartBattle, lang)
              : tText(UI_LABELS.btnNextLine, lang)}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 6. BUILT-IN fx-50FH II DUAL-LINE HKDSE SCIENTIFIC CALCULATOR
// ============================================================================
const COMMON_AR = [
  ['H', '1.0'], ['B', '10.8'], ['C', '12.0'], ['N', '14.0'], ['O', '16.0'],
  ['Na', '23.0'], ['Mg', '24.3'], ['Al', '27.0'], ['P', '31.0'], ['S', '32.1'],
  ['Cl', '35.5'], ['K', '39.1'], ['Ca', '40.1'], ['Fe', '55.8'], ['Cu', '63.5'],
  ['Zn', '65.4'], ['Br', '79.9'], ['Ag', '107.9'], ['I', '126.9'], ['Ba', '137.3'], ['Pb', '207.2']
];

const evalCalc = (raw, lastAns) => {
  if (!raw?.trim()) return '0';
  try {
    let e = raw
      .replace(/Ans/g, `(${Number(lastAns) || 0})`)
      .replace(/×10\^/g, '*10**')
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-')
      .replace(/√\(/g, 'Math.sqrt(')
      .replace(/log\(/g, 'Math.log10(')
      .replace(/\^/g, '**');
    const openDiff = (e.match(/\(/g) || []).length - (e.match(/\)/g) || []).length;
    if (openDiff > 0) e += ')'.repeat(openDiff);
    if (!/^[0-9+\-*/().\s]+$/.test(e.replace(/Math\.(sqrt|log10)/g, ''))) return 'Syntax ERROR';
    // eslint-disable-next-line no-new-func
    const v = Function(`"use strict"; return (${e});`)();
    return typeof v === 'number' && Number.isFinite(v) ? String(Number(v.toPrecision(10))) : 'Math ERROR';
  } catch {
    return 'Syntax ERROR';
  }
};

export const DseScientificCalculator = ({ onClose, lang = 'bi' }) => {
  const [expr, setExpr] = useState('');
  const [res, setRes] = useState('0');
  const [ans, setAns] = useState('0');
  const [openAr, setOpenAr] = useState(true);

  const push = (t) => setExpr((p) => p + t);
  const run = () => {
    const out = evalCalc(expr, ans);
    setRes(out);
    if (!out.includes('ERROR')) setAns(out);
  };

  return (
    <div className="bg-slate-800 border-4 border-slate-950 rounded-2xl p-3 text-white shadow-[0_6px_0_#0f172a] w-full max-w-md">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] font-black text-amber-300 font-mono flex items-center gap-1">
          <Calculator className="w-3.5 h-3.5" /> fx-50FH II • HKDSE CHEM
        </span>
        <button
          onClick={onClose}
          className="px-2 py-0.5 bg-rose-600 text-white text-[11px] font-black rounded border border-slate-950 cursor-pointer"
        >
          ✕ {lang === 'en' ? 'Close' : '收起'}
        </button>
      </div>
      <div className="bg-[#9ead86] text-slate-950 border-2 border-slate-950 rounded-xl px-3 py-1.5 mb-2 font-mono">
        <div className="text-xs font-bold min-h-[16px] break-all">{expr || '0'}</div>
        <div className="text-right text-lg font-black truncate border-t border-slate-950/20">{res}</div>
      </div>
      <div className="grid grid-cols-5 gap-1 mb-1 text-xs font-black">
        {[
          ['(', '('],
          [')', ')'],
          ['√(', '√('],
          ['log', 'log('],
          ['×10ˣ', '×10^']
        ].map(([l, t]) => (
          <button
            key={l}
            onClick={() => push(t)}
            className="py-1 bg-slate-700 hover:bg-slate-600 text-sky-200 rounded border border-slate-950 cursor-pointer"
          >
            {l}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-5 gap-1 text-xs font-black">
        {[
          ['7', () => push('7'), 'bg-slate-200 text-slate-950'],
          ['8', () => push('8'), 'bg-slate-200 text-slate-950'],
          ['9', () => push('9'), 'bg-slate-200 text-slate-950'],
          ['DEL', () => setExpr((p) => p.slice(0, -1)), 'bg-orange-400 text-slate-950'],
          ['AC', () => { setExpr(''); setRes('0'); }, 'bg-rose-500 text-white'],
          ['4', () => push('4'), 'bg-slate-200 text-slate-950'],
          ['5', () => push('5'), 'bg-slate-200 text-slate-950'],
          ['6', () => push('6'), 'bg-slate-200 text-slate-950'],
          ['×', () => push('×'), 'bg-slate-600'],
          ['÷', () => push('÷'), 'bg-slate-600'],
          ['1', () => push('1'), 'bg-slate-200 text-slate-950'],
          ['2', () => push('2'), 'bg-slate-200 text-slate-950'],
          ['3', () => push('3'), 'bg-slate-200 text-slate-950'],
          ['+', () => push('+'), 'bg-slate-600'],
          ['−', () => push('-'), 'bg-slate-600'],
          ['0', () => push('0'), 'bg-slate-200 text-slate-950'],
          ['.', () => push('.'), 'bg-slate-200 text-slate-950'],
          ['Ans', () => push('Ans'), 'bg-amber-300 text-slate-950'],
          ['=', run, 'col-span-2 bg-emerald-400 text-slate-950']
        ].map(([l, fn, cls]) => (
          <button key={l} onClick={fn} className={`py-1.5 rounded border border-slate-950 cursor-pointer ${cls}`}>
            {l}
          </button>
        ))}
      </div>
      <div className="mt-2 pt-1.5 border-t border-slate-700">
        <button
          onClick={() => setOpenAr((v) => !v)}
          className="w-full flex items-center justify-between text-[11px] font-black text-amber-300 cursor-pointer"
        >
          <span>📖 {lang === 'en' ? 'Quick HKDSE Ar Input' : '常見相對原子質量 Ar（點擊輸入）'}</span>
          {openAr ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
        {openAr && (
          <div className="flex flex-wrap gap-1 mt-1">
            {COMMON_AR.map(([s, v]) => (
              <button
                key={s}
                onClick={() => push(v)}
                className="px-1.5 py-0.5 bg-slate-900 hover:bg-slate-700 border border-slate-600 rounded text-[10px] font-mono cursor-pointer"
              >
                {s}={v}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// 7. SPRITE STUDIO MODAL: 1-CLICK AUTO-SLICER + #00E676 / #FFFFFF BG CLEANER
// ============================================================================
export const SpriteStudioModal = ({ open, onClose, customAssets, setCustomAssets, lang = 'bi' }) => {
  const [studioTab, setStudioTab] = useState('slicer'); // 'slicer' | 'outfits' | 'monsters' | 'cleaner'
  const [statusMsg, setStatusMsg] = useState('');
  const [cleanedPreview, setCleanedPreview] = useState(null);
  const [cleanName, setCleanName] = useState('cleaned-sprite.png');

  if (!open) return null;

  const handleSheetUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setStatusMsg('✂️ 正在自動裁切男女主角頭像及去背 Q 版全身...');
    try {
      const sliced = await sliceCharacterSelectSheet(file);
      setCustomAssets((prev) => ({
        ...prev,
        ...sliced
      }));
      setStatusMsg('✅ 成功切出 4 張主角圖！你亦可以點擊下方「下載 PNG」放入 GitHub public/ 資料夾！');
    } catch {
      setStatusMsg('❌ 圖片讀取失敗，請重試。');
    }
  };

  const handleSlotUpload = (e, category, key, bgMode = 'auto') => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const cleaned = await removeSolidOrCheckerBg(reader.result, bgMode, 340);
      setCustomAssets((prev) => ({
        ...prev,
        [category]: {
          ...(prev[category] || {}),
          [key]: cleaned
        }
      }));
      setStatusMsg(`✅ 已自動去背並套用：${key}.png`);
    };
    reader.readAsDataURL(file);
  };

  const handleStandaloneClean = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const base = file.name.replace(/\.[^.]+$/, '') + '.png';
    setCleanName(base);
    const reader = new FileReader();
    reader.onload = async () => {
      const out = await removeSolidOrCheckerBg(reader.result, 'auto', 512);
      setCleanedPreview(out);
      setStatusMsg('✅ 已自動清除 #00E676 綠幕／白底！可即刻下載透明 PNG 放入 public/！');
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 flex items-center justify-center p-3 sm:p-5">
      <div className="bg-white border-4 border-slate-950 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto p-4 sm:p-6 shadow-[0_10px_0_#0f172a] space-y-4">
        <div className="flex items-center justify-between border-b-2 border-slate-200 pb-3">
          <div>
            <h3 className="text-lg sm:text-xl font-black flex items-center gap-2">
              <Wand2 className="w-5 h-5 text-purple-600" />
              🖼️ 角色 &amp; 奶龍圖庫工作室（自動去綠幕 `#00E676` ／白底 `#FFFFFF` ＋ 匯出 `public/` PNG）
            </h3>
            <p className="text-xs font-bold text-slate-600">
              支援一鍵切開 CHARACTER SELECT 角色卡，或將第二個 Chat 生成嘅綠底／白底圖轉做真透明 PNG！
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 bg-rose-600 text-white rounded-lg border-2 border-slate-950 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {statusMsg && (
          <div className="bg-emerald-50 border-2 border-emerald-600 text-emerald-950 px-3.5 py-2 rounded-xl text-xs font-black">
            {statusMsg}
          </div>
        )}

        {/* Studio Sub-Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            ['slicer', '✂️ 1. CHARACTER SELECT 一鍵四切'],
            ['cleaner', '🧪 2. 萬能去綠幕(#00E676)/去白底轉 PNG'],
            ['outfits', '👕 3. 10 款造型 & 6 款武器貼圖'],
            ['monsters', '👾 4. 15 隻《奶家族譜》貼圖']
          ].map(([id, label]) => (
            <button
              key={id}
              onClick={() => setStudioTab(id)}
              className={`px-3 py-1.5 rounded-xl border-2 border-slate-950 text-xs font-black cursor-pointer ${
                studioTab === id ? 'bg-amber-300 text-slate-950 shadow' : 'bg-slate-100 text-slate-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {studioTab === 'slicer' && (
          <div className="space-y-4 bg-amber-50 border-2 border-slate-950 rounded-2xl p-4">
            <label className="inline-flex items-center gap-2 px-4 py-2.5 bg-amber-300 hover:bg-amber-200 text-slate-950 border-2 border-slate-950 rounded-xl font-black text-xs sm:text-sm shadow cursor-pointer">
              <Upload className="w-4 h-4" />
              上傳 CHARACTER SELECT 全圖（自動切出男女頭像＋透明 Q 版全身）
              <input type="file" accept="image/*" className="hidden" onChange={handleSheetUpload} />
            </label>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                ['avatarHer', 'avatar-her.png', 'HERO 1 頭像'],
                ['avatarHim', 'avatar-him.png', 'HERO 2 頭像'],
                ['spriteHer', 'sprite-her.png', 'HERO 1 透明全身'],
                ['spriteHim', 'sprite-him.png', 'HERO 2 透明全身']
              ].map(([key, fname, title]) => (
                <div key={key} className="bg-white border-2 border-slate-950 rounded-xl p-3 text-center space-y-2">
                  <div className="text-xs font-black">{title}</div>
                  <div className="h-28 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:8px_8px] rounded-lg border border-slate-300 flex items-center justify-center overflow-hidden">
                    {customAssets[key] ? (
                      <img src={customAssets[key]} alt={fname} className="max-h-24 object-contain" />
                    ) : (
                      <span className="text-[11px] font-bold text-slate-400">未載入預覽</span>
                    )}
                  </div>
                  <div className="font-mono text-[10px] text-slate-500">public/{fname}</div>
                  {customAssets[key] && (
                    <button
                      onClick={() => downloadDataUrl(customAssets[key], fname)}
                      className="w-full py-1 bg-emerald-500 hover:bg-emerald-400 text-white border border-slate-950 rounded-lg text-[11px] font-black flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Download className="w-3 h-3" /> 下載 {fname}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {studioTab === 'cleaner' && (
          <div className="space-y-4 bg-emerald-50 border-2 border-slate-950 rounded-2xl p-4">
            <p className="text-xs font-bold text-slate-700">
              將第二個 Chat 生出並切好嘅單張圖（無論係 `#00E676` 綠底主角定 `#FFFFFF` 白底奶龍／武器）放上嚟，系統會自動去背變真透明底俾你下載落 `public/`！
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white border-2 border-slate-950 rounded-xl font-black text-xs cursor-pointer shadow">
                <Sparkles className="w-4 h-4" /> 揀圖自動去綠幕／白底
                <input type="file" accept="image/*" className="hidden" onChange={handleStandaloneClean} />
              </label>
              <input
                type="text"
                value={cleanName}
                onChange={(e) => setCleanName(e.target.value)}
                placeholder="例如 xiaonaiwa.png"
                className="px-3 py-1.5 bg-white border-2 border-slate-950 rounded-lg text-xs font-mono font-bold"
              />
              {cleanedPreview && (
                <button
                  onClick={() => downloadDataUrl(cleanedPreview, cleanName || 'sprite.png')}
                  className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-white border-2 border-slate-950 rounded-xl font-black text-xs flex items-center gap-1 cursor-pointer shadow"
                >
                  <Download className="w-4 h-4" /> 下載透明 {cleanName}
                </button>
              )}
            </div>
            {cleanedPreview && (
              <div className="h-44 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:10px_10px] bg-white border-2 border-slate-950 rounded-xl flex items-center justify-center p-3">
                <img src={cleanedPreview} alt="Cleaned" className="max-h-36 object-contain" />
              </div>
            )}
          </div>
        )}

        {studioTab === 'outfits' && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {SHOP_SKINS.map((sk) => (
              <div key={sk.id} className="bg-slate-50 border-2 border-slate-950 rounded-xl p-2.5 text-center space-y-1.5">
                <div className="text-[11px] font-black truncate">{tText(sk.name, 'zh')}</div>
                <div className="h-24 flex items-center justify-center bg-white rounded border border-slate-200">
                  <ProtagonistAvatar who={sk.who} skinObj={sk} customAssets={customAssets} size={62} mode="sprite" />
                </div>
                <label className="block w-full py-1 bg-amber-300 hover:bg-amber-200 border border-slate-950 rounded-lg text-[10px] font-black cursor-pointer">
                  上傳全身圖 (自動去背)
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => handleSlotUpload(e, 'skinSprites', sk.id)} />
                </label>
              </div>
            ))}
          </div>
        )}

        {studioTab === 'monsters' && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
            {BESTIARY_15.map((b) => (
              <div key={b.bossId} className="bg-amber-50 border-2 border-slate-950 rounded-xl p-2 text-center space-y-1">
                <div className="text-[11px] font-black truncate">
                  #{b.dex} {b.name.zh}
                </div>
                <div className="h-20 flex items-center justify-center bg-white rounded border border-slate-200">
                  <MonsterSprite id={b.bossId} customAssets={customAssets} size={58} />
                </div>
                <div className="text-[9px] font-mono text-slate-500">{b.bossId}.png</div>
                <label className="block w-full py-1 bg-sky-200 hover:bg-sky-300 border border-slate-950 rounded text-[10px] font-black cursor-pointer">
                  上傳貼圖
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => handleSlotUpload(e, 'monsters', b.bossId)} />
                </label>
              </div>
            ))}
          </div>
        )}

        <div className="flex justify-between items-center pt-2 border-t border-slate-200">
          <button
            onClick={() => {
              setCustomAssets({});
              setStatusMsg('已清除瀏覽器暫存貼圖，恢復直接讀取 public/ 資料夾圖片。');
            }}
            className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg text-xs font-black flex items-center gap-1 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" /> 重置暫存貼圖
          </button>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-950 text-amber-300 rounded-xl text-xs font-black flex items-center gap-1 cursor-pointer"
          >
            <Crown className="w-3.5 h-3.5" /> 完成返回遊戲
          </button>
        </div>
      </div>
    </div>
  );
};
