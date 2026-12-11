'use client';
// src/components/GameWidgets.jsx (Full File — Copy & Replace Entirely)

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

      const corners = [0, (w - 1) * 4, (h - 1) * w * 4, ((h - 1) * w + (w - 1)) * 4];
      let cr = 0;
      let cg = 0;
      let cb = 0;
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
        for (let i = 0; i < d.length; i += 4) {
          const r = d[i];
          const g = d[i + 1];
          const b = d[i + 2];
          if (g > 125 && g - r > 34 && g - b > 20) {
            d[i + 3] = 0;
          } else if (g > r && g > b && g - Math.max(r, b) > 18) {
            d[i + 1] = Math.round((r + b) / 2);
          }
        }
      } else {
        const isBgMatch = (idx) => {
          const r = d[idx];
          const g = d[idx + 1];
          const b = d[idx + 2];
          const a = d[idx + 3];
          if (a < 20) return true;
          if (detectedMode === 'parchment') {
            const dist = Math.hypot(r - cr, g - cg, b - cb);
            return dist <= 32 && r - b >= 14;
          }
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
          const avatarHer = cropBox(0.072, 0.215, 0.236, 0.57, 320);
          const avatarHim = cropBox(0.692, 0.215, 0.236, 0.57, 320);
          const rawSpriteHer = cropBox(0.322, 0.542, 0.146, 0.39, 300);
          const rawSpriteHim = cropBox(0.525, 0.528, 0.125, 0.404, 300);
          const spriteHer = await removeSolidOrCheckerBg(rawSpriteHer, 'parchment', 300);
          const spriteHim = await removeSolidOrCheckerBg(rawSpriteHim, 'parchment', 300);
          resolve({ avatarHer, avatarHim, spriteHer, spriteHim });
        } else {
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
  mode = 'circle',
  onClickUpload,
  className = ''
}) => {
  const isHoward = who === 'Howard';
  const skinId = skinObj?.id || (isHoward ? 'howard-classic' : 'kat-wedding');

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
        <span className="text-[9px] font-black leading-tight mt-0.5">{isHoward ? 'HERO 2' : 'HERO 1'}</span>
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
          <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 bg-slate-950 text-amber-300 border border-amber-400 px-1.5 py-0.5 rounded-full text-[9px] font-black whitespace-nowrap shadow">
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

      <path
        d="M16 50 C16 28, 27 21, 40 21 C53 21, 64 28, 64 50 C64 64, 54 68, 40 68 C26 68, 16 64, 16 50 Z"
        fill={fillCol}
        stroke={strokeCol}
        strokeWidth="3.8"
      />

      {!silhouette && motif === 'bob' && (
        <path d="M17 40 C17 22, 63 22, 63 40 L59 32 L21 32 Z" fill="#27272a" stroke={strokeCol} strokeWidth="2.5" />
      )}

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
// 4. ALL HKDSE CHEMISTRY APPARATUS, ELECTRON & SPECTRUM SVG DIAGRAMS
// ============================================================================
export const ChemDiagramBox = ({ diagramId }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
    setZoomed(false);
  }, [diagramId]);

  if (!diagramId) return null;

  const [primaryId, fallbackSvgId] = String(diagramId).split('|');
  const isExternalImg =
    primaryId.startsWith('/') ||
    primaryId.startsWith('data:image') ||
    /\.(png|jpe?g|webp|gif)$/i.test(primaryId);

  if (isExternalImg && !imgFailed) {
    return (
      <>
        <div
          onClick={() => setZoomed(true)}
          className="bg-white border-2 border-slate-950 rounded-xl p-2.5 my-2 shadow-inner flex flex-col items-center cursor-zoom-in group"
        >
          <img
            src={primaryId}
            alt="Question Diagram"
            onError={() => setImgFailed(true)}
            className="max-h-56 sm:max-h-64 w-auto object-contain rounded select-none"
          />
          <span className="mt-1 text-[10px] font-black text-slate-500 group-hover:text-indigo-700">
            🔍 點擊放大圖表 / Tap to zoom
          </span>
        </div>
        {zoomed && (
          <div
            onClick={() => setZoomed(false)}
            className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 cursor-zoom-out"
          >
            <div className="relative bg-white border-4 border-amber-400 rounded-2xl p-3 max-w-3xl max-h-[88vh] overflow-auto shadow-2xl">
              <button
                onClick={() => setZoomed(false)}
                className="absolute top-2 right-2 p-1.5 bg-rose-600 text-white rounded-lg border-2 border-slate-950 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <img src={primaryId} alt="Zoomed" className="max-h-[78vh] w-auto mx-auto object-contain" />
            </div>
          </div>
        )}
      </>
    );
  }

  const activeSvgId = isExternalImg ? fallbackSvgId : primaryId;
  if (!activeSvgId) return null;

  const renderSvg = () => {
    switch (activeSvgId) {
      case 'diag_air_column':
        return (
          <svg viewBox="0 0 330 130" className="w-full max-w-sm mx-auto">
            <rect x="115" y="12" width="72" height="106" rx="8" fill="#e0f2fe" stroke="#0f172a" strokeWidth="2.5" />
            <line x1="115" y1="46" x2="187" y2="46" stroke="#0284c7" strokeDasharray="4 3" strokeWidth="1.5" />
            <line x1="115" y1="82" x2="187" y2="82" stroke="#0284c7" strokeDasharray="4 3" strokeWidth="1.5" />
            <path d="M35 98 L115 98" stroke="#0f172a" strokeWidth="2.5" />
            <text x="10" y="90" fontSize="9.5" fontWeight="bold" fill="#0f172a">Liquefied air (−200°C)</text>
            <text x="10" y="108" fontSize="8.5" fill="#475569">(H₂O &amp; CO₂ removed first)</text>
            <path d="M187 28 L232 28" stroke="#0f172a" strokeWidth="2.5" />
            <text x="236" y="32" fontSize="9.5" fontWeight="bold" fill="#0369a1">Top: N₂ (−196°C)</text>
            <path d="M187 64 L232 64" stroke="#0f172a" strokeWidth="2" />
            <text x="236" y="68" fontSize="9.5" fontWeight="bold" fill="#334155">Mid: Ar (−186°C)</text>
            <path d="M187 102 L232 102" stroke="#0f172a" strokeWidth="2.5" />
            <text x="236" y="106" fontSize="9.5" fontWeight="bold" fill="#b91c1c">Bottom: O₂ (−183°C)</text>
          </svg>
        );
      case 'diag_w1_simple_distil':
        return (
          <svg viewBox="0 0 350 140" className="w-full max-w-md mx-auto">
            <circle cx="72" cy="88" r="26" fill="#e0f2fe" stroke="#0f172a" strokeWidth="2.2" />
            <path d="M47 94 Q72 99 97 94 A25 25 0 0 1 47 94 Z" fill="#38bdf8" opacity="0.55" />
            <circle cx="66" cy="108" r="2.2" fill="#1e293b" />
            <circle cx="74" cy="110" r="2.2" fill="#1e293b" />
            <circle cx="80" cy="107" r="2.2" fill="#1e293b" />
            <text x="14" y="114" fontSize="8.5" fontWeight="bold" fill="#334155">Granules S</text>
            <rect x="64" y="32" width="16" height="32" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <line x1="72" y1="16" x2="72" y2="54" stroke="#dc2626" strokeWidth="2.5" />
            <circle cx="72" cy="54" r="3.5" fill="#dc2626" />
            <text x="84" y="26" fontSize="8.5" fontWeight="bold" fill="#b91c1c">Thermometer bulb</text>
            <text x="24" y="133" fontSize="9.5" fontWeight="bold" fill="#dc2626">🔥 Heat (Sea water)</text>
            <line x1="80" y1="52" x2="255" y2="96" stroke="#0f172a" strokeWidth="3" />
            <polygon points="122,55 222,80 216,97 116,72" fill="#bae6fd" opacity="0.7" stroke="#0284c7" strokeWidth="2" />
            <line x1="128" y1="75" x2="122" y2="95" stroke="#0284c7" strokeWidth="2.2" />
            <text x="100" y="106" fontSize="8.5" fontWeight="bold" fill="#0369a1">↑ Water IN (Lower)</text>
            <line x1="208" y1="76" x2="214" y2="56" stroke="#0284c7" strokeWidth="2.2" />
            <text x="186" y="51" fontSize="8.5" fontWeight="bold" fill="#0369a1">Water OUT (Upper) ↑</text>
            <polygon points="255,95 240,126 276,126" fill="#f0f9ff" stroke="#0f172a" strokeWidth="2" />
            <text x="268" y="92" fontSize="8.5" fontWeight="bold" fill="#15803d">Open to air ✓</text>
            <text x="235" y="137" fontSize="8.5" fontWeight="bold" fill="#0f172a">Pure distillate</text>
          </svg>
        );
      case 'diag_w1_hazard_labels':
        return (
          <svg viewBox="0 0 340 105" className="w-full max-w-md mx-auto">
            {[
              { x: 45, lbl: 'Explosive', icon: '💥' },
              { x: 122, lbl: 'Flammable', icon: '🔥' },
              { x: 199, lbl: 'Oxidising', icon: '⭕🔥' },
              { x: 276, lbl: 'Corrosive', icon: '🧪✋' }
            ].map((h) => (
              <g key={h.lbl}>
                <polygon
                  points={`${h.x},12 ${h.x + 28},40 ${h.x},68 ${h.x - 28},40`}
                  fill="#fff7ed"
                  stroke="#dc2626"
                  strokeWidth="3.2"
                />
                <text x={h.x} y="45" textAnchor="middle" fontSize="13" fontWeight="bold">{h.icon}</text>
                <text x={h.x} y="88" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0f172a">{h.lbl}</text>
              </g>
            ))}
          </svg>
        );
      case 'diag_w1_particulate_mix':
        return (
          <svg viewBox="0 0 340 105" className="w-full max-w-md mx-auto">
            <rect x="12" y="14" width="96" height="64" rx="6" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <circle cx="34" cy="36" r="5" fill="#2563eb" />
            <circle cx="43" cy="36" r="5" fill="#2563eb" />
            <circle cx="72" cy="56" r="5" fill="#ef4444" />
            <circle cx="81" cy="56" r="5" fill="#ef4444" />
            <text x="60" y="93" textAnchor="middle" fontSize="8.5" fontWeight="bold">2 Elements (N₂+O₂)</text>
            <rect x="122" y="14" width="96" height="64" rx="6" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <circle cx="165" cy="45" r="5" fill="#2563eb" />
            <circle cx="175" cy="45" r="5" fill="#2563eb" />
            <circle cx="158" cy="37" r="4" fill="#ef4444" />
            <circle cx="158" cy="53" r="4" fill="#ef4444" />
            <circle cx="182" cy="37" r="4" fill="#ef4444" />
            <circle cx="182" cy="53" r="4" fill="#ef4444" />
            <text x="170" y="93" textAnchor="middle" fontSize="8.5" fontWeight="bold">1 Compound</text>
            <rect x="232" y="14" width="96" height="64" rx="6" fill="#fefce8" stroke="#0f172a" strokeWidth="2" />
            <circle cx="255" cy="35" r="5" fill="#2563eb" />
            <circle cx="264" cy="35" r="5" fill="#ef4444" />
            <circle cx="295" cy="56" r="5" fill="#2563eb" />
            <circle cx="286" cy="61" r="4.5" fill="#ef4444" />
            <circle cx="304" cy="61" r="4.5" fill="#ef4444" />
            <text x="280" y="93" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#b45309">2 Compounds (NO+NO₂)</text>
          </svg>
        );
      case 'diag_w1_slanted_tube':
        return (
          <svg viewBox="0 0 330 125" className="w-full max-w-sm mx-auto">
            <g transform="rotate(14 105 48)">
              <rect x="45" y="36" width="115" height="22" rx="6" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.2" />
              <rect x="50" y="42" width="34" height="12" rx="3" fill="#3b82f6" />
            </g>
            <text x="28" y="25" fontSize="9" fontWeight="bold" fill="#1d4ed8">Hydrated CuSO₄·5H₂O (slanted down!)</text>
            <text x="48" y="88" fontSize="9.5" fontWeight="bold" fill="#dc2626">🔥 Strong Heat</text>
            <path d="M158 62 L215 62 L215 95" fill="none" stroke="#0f172a" strokeWidth="2.5" />
            <rect x="188" y="75" width="54" height="40" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
            <rect x="205" y="56" width="20" height="50" rx="5" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
            <text x="247" y="95" fontSize="8.5" fontWeight="bold" fill="#0369a1">Ice-water bath</text>
            <text x="247" y="108" fontSize="8.5" fontWeight="bold" fill="#334155">(Liquid Y)</text>
          </svg>
        );
      case 'diag_w1_limestone_curve':
        return (
          <svg viewBox="0 0 310 125" className="w-full max-w-xs mx-auto">
            <line x1="45" y1="104" x2="280" y2="104" stroke="#0f172a" strokeWidth="2" />
            <line x1="45" y1="104" x2="45" y2="15" stroke="#0f172a" strokeWidth="2" />
            <path d="M45 28 Q115 32 155 72 L270 72" fill="none" stroke="#2563eb" strokeWidth="2.5" />
            <text x="175" y="85" fontSize="9" fontWeight="bold" fill="#1d4ed8">Curve P: Pure CaCO₃ (5.6 g)</text>
            <path d="M45 28 Q110 30 148 54 L270 54" fill="none" stroke="#dc2626" strokeDasharray="5 3" strokeWidth="2.5" />
            <text x="155" y="48" fontSize="9" fontWeight="bold" fill="#dc2626">Curve Q: Impure (&gt; 5.6 g)</text>
            <text x="12" y="31" fontSize="8.5" fontWeight="bold">10.0g</text>
            <text x="18" y="106" fontSize="8.5" fontWeight="bold">0g</text>
            <text x="135" y="119" fontSize="9" fontWeight="bold">Heating Time</text>
          </svg>
        );
      case 'diag_w2_isotope_bar':
        return (
          <svg viewBox="0 0 300 130" className="w-full max-w-xs mx-auto">
            <line x1="52" y1="102" x2="265" y2="102" stroke="#0f172a" strokeWidth="2" />
            <line x1="52" y1="102" x2="52" y2="16" stroke="#0f172a" strokeWidth="2" />
            <line x1="48" y1="32" x2="260" y2="32" stroke="#cbd5e1" strokeDasharray="3 3" />
            <line x1="48" y1="72" x2="260" y2="72" stroke="#cbd5e1" strokeDasharray="3 3" />
            <text x="20" y="36" fontSize="9.5" fontWeight="bold">70%</text>
            <text x="20" y="76" fontSize="9.5" fontWeight="bold">30%</text>
            <rect x="95" y="32" width="36" height="70" fill="#3b82f6" stroke="#0f172a" strokeWidth="2" />
            <text x="99" y="116" fontSize="10" fontWeight="bold">⁸⁵Rb</text>
            <rect x="185" y="72" width="36" height="30" fill="#f59e0b" stroke="#0f172a" strokeWidth="2" />
            <text x="189" y="116" fontSize="10" fontWeight="bold">⁸⁷Rb</text>
            <text x="115" y="14" fontSize="9.5" fontWeight="bold" fill="#334155">Relative Abundance (%)</text>
          </svg>
        );
      case 'diag_w2_ionic_ed':
        return (
          <svg viewBox="0 0 350 135" className="w-full max-w-md mx-auto">
            <rect x="8" y="8" width="162" height="54" rx="6" fill="#fff1f2" stroke="#0f172a" strokeWidth="1.6" />
            <text x="15" y="23" fontSize="10" fontWeight="bold" fill="#be123c">W:</text>
            <circle cx="62" cy="36" r="13" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            <circle cx="84" cy="36" r="15" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            <circle cx="106" cy="36" r="13" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            <text x="53" y="40" fontSize="9" fontWeight="bold">Na</text>
            <text x="81" y="40" fontSize="9" fontWeight="bold">S</text>
            <text x="101" y="40" fontSize="9" fontWeight="bold">Na</text>
            <rect x="180" y="8" width="162" height="54" rx="6" fill="#fff7ed" stroke="#0f172a" strokeWidth="1.6" />
            <text x="187" y="23" fontSize="10" fontWeight="bold" fill="#c2410c">X:</text>
            <text x="215" y="42" fontSize="12" fontWeight="bold">[ Na ]⁺   [ :S: ]⁻</text>
            <rect x="8" y="72" width="162" height="54" rx="6" fill="#ecfdf5" stroke="#0f172a" strokeWidth="1.8" />
            <text x="15" y="87" fontSize="10" fontWeight="bold" fill="#15803d">Y:</text>
            <text x="34" y="105" fontSize="12" fontWeight="bold">2 [ Na ]⁺</text>
            <text x="95" y="105" fontSize="12" fontWeight="bold">[ :S: ]²⁻</text>
            <text x="98" y="120" fontSize="8" fill="#166534">(8 outer e⁻)</text>
            <rect x="180" y="72" width="162" height="54" rx="6" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.6" />
            <text x="187" y="87" fontSize="10" fontWeight="bold" fill="#334155">Z:</text>
            <text x="206" y="105" fontSize="11.5" fontWeight="bold">[ :Na: ]²⁺  2 [ S ]⁻</text>
          </svg>
        );
      case 'diag_w2_covalent_ed':
        return (
          <svg viewBox="0 0 350 135" className="w-full max-w-md mx-auto">
            <rect x="8" y="8" width="162" height="54" rx="6" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.6" />
            <text x="14" y="23" fontSize="10" fontWeight="bold">W:</text>
            <text x="40" y="42" fontSize="12" fontWeight="bold">:S : C : S:</text>
            <text x="45" y="56" fontSize="8" fill="#64748b">(Single bonds only)</text>
            <rect x="180" y="8" width="162" height="54" rx="6" fill="#f0fdf4" stroke="#0f172a" strokeWidth="1.8" />
            <text x="186" y="23" fontSize="10" fontWeight="bold" fill="#15803d">X:</text>
            <text x="208" y="42" fontSize="12" fontWeight="bold">:S :: C :: S:</text>
            <text x="204" y="56" fontSize="8" fill="#15803d">(2 pairs shared + 2 LP/S)</text>
            <rect x="8" y="72" width="162" height="54" rx="6" fill="#fff7ed" stroke="#0f172a" strokeWidth="1.6" />
            <text x="14" y="87" fontSize="10" fontWeight="bold">Y:</text>
            <text x="46" y="104" fontSize="12" fontWeight="bold">S :: C :: S</text>
            <text x="38" y="118" fontSize="8" fill="#9a3412">(No lone pairs on S)</text>
            <rect x="180" y="72" width="162" height="54" rx="6" fill="#fff1f2" stroke="#0f172a" strokeWidth="1.6" />
            <text x="186" y="87" fontSize="10" fontWeight="bold">Z:</text>
            <text x="206" y="105" fontSize="11.5" fontWeight="bold">[ C ]⁴⁺  2 [ :S: ]²⁻</text>
          </svg>
        );
      case 'diag_w2_migration_dual':
        return (
          <svg viewBox="0 0 330 112" className="w-full max-w-sm mx-auto">
            <rect x="35" y="36" width="260" height="44" rx="4" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <rect x="35" y="36" width="24" height="44" fill="#334155" />
            <rect x="271" y="36" width="24" height="44" fill="#dc2626" />
            <text x="32" y="27" fontSize="10.5" fontWeight="bold" fill="#0f172a">Electrode P (−)</text>
            <text x="232" y="27" fontSize="10.5" fontWeight="bold" fill="#dc2626">Electrode Q (+)</text>
            <circle cx="95" cy="58" r="8" fill="#f97316" stroke="#0f172a" strokeWidth="1.5" />
            <text x="68" y="76" fontSize="8.5" fontWeight="bold" fill="#c2410c">Na₂Cr₂O₇(s)</text>
            <circle cx="225" cy="58" r="8" fill="#9333ea" stroke="#0f172a" strokeWidth="1.5" />
            <text x="203" y="76" fontSize="8.5" fontWeight="bold" fill="#6b21a8">KMnO₄(s)</text>
            <text x="72" y="99" fontSize="9" fontWeight="bold" fill="#334155">Filter paper moistened with Liquid X</text>
          </svg>
        );
      case 'diag_w2_migration_cuso4':
        return (
          <svg viewBox="0 0 330 112" className="w-full max-w-sm mx-auto">
            <rect x="35" y="36" width="260" height="44" rx="4" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <rect x="35" y="36" width="24" height="44" fill="#334155" />
            <rect x="271" y="36" width="24" height="44" fill="#dc2626" />
            <text x="32" y="27" fontSize="10.5" fontWeight="bold" fill="#0f172a">Electrode P (−)</text>
            <text x="232" y="27" fontSize="10.5" fontWeight="bold" fill="#dc2626">Electrode Q (+)</text>
            <line x1="165" y1="36" x2="165" y2="80" stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1.5" />
            <circle cx="165" cy="48" r="6.5" fill="#2563eb" stroke="#0f172a" />
            <text x="176" y="51" fontSize="8.5" fontWeight="bold" fill="#1d4ed8">CuSO₄(s)</text>
            <circle cx="165" cy="68" r="6.5" fill="#9333ea" stroke="#0f172a" />
            <text x="176" y="71" fontSize="8.5" fontWeight="bold" fill="#7e22ce">KMnO₄(s)</text>
            <text x="64" y="99" fontSize="9" fontWeight="bold" fill="#334155">Filter paper moistened with Na₂SO₄(aq)</text>
          </svg>
        );
      case 'diag_ion_migration':
        return (
          <svg viewBox="0 0 320 110" className="w-full max-w-sm mx-auto">
            <rect x="35" y="35" width="250" height="44" rx="4" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <rect x="35" y="35" width="24" height="44" fill="#334155" />
            <rect x="261" y="35" width="24" height="44" fill="#dc2626" />
            <text x="36" y="27" fontSize="11" fontWeight="bold" fill="#0f172a">(−) Negative</text>
            <text x="228" y="27" fontSize="11" fontWeight="bold" fill="#dc2626">(+) Positive</text>
            <circle cx="160" cy="57" r="7" fill="#a855f7" opacity="0.4" />
            <ellipse cx="205" cy="57" rx="14" ry="8" fill="#9333ea" />
            <text x="180" y="75" fontSize="8.5" fontWeight="bold" fill="#6b21a8">Purple spot ➔</text>
            <text x="72" y="60" fontSize="8.5" fontWeight="bold" fill="#64748b">← ? (No colour)</text>
            <text x="58" y="98" fontSize="9" fontWeight="bold" fill="#334155">Acidified KMnO₄(aq) on Na₂SO₄(aq) paper</text>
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
            <rect x="185" y="30" width="75" height="58" rx="8" fill="#dcfce7" stroke="#0f172a" strokeWidth="2" />
            <text x="202" y="64" fontSize="13" fontWeight="bold" fill="#15803d">Cl / Br</text>
            <text x="263" y="38" fontSize="15" fontWeight="bold">−</text>
          </svg>
        );
      case 'diag_molten_pbbr2':
        return (
          <svg viewBox="0 0 300 120" className="w-full max-w-xs mx-auto">
            <rect x="112" y="10" width="76" height="16" rx="4" fill="#fef08a" stroke="#0f172a" strokeWidth="2" />
            <text x="123" y="22" fontSize="10" fontWeight="bold">d.c. + Bulb</text>
            <line x1="130" y1="26" x2="130" y2="78" stroke="#1e293b" strokeWidth="5" />
            <line x1="170" y1="26" x2="170" y2="78" stroke="#1e293b" strokeWidth="5" />
            <path d="M100 52 L112 95 L188 95 L200 52 Z" fill="none" stroke="#0f172a" strokeWidth="2.5" />
            <path d="M106 72 L194 72 L188 94 L112 94 Z" fill="#fed7aa" />
            <text x="122" y="87" fontSize="10" fontWeight="bold" fill="#9a3412">PbBr₂(s / l)</text>
            <text x="120" y="113" fontSize="10" fontWeight="bold" fill="#dc2626">🔥 Heat to melt</text>
          </svg>
        );
      case 'diag_w2_cond_table':
        return (
          <svg viewBox="0 0 360 126" className="w-full max-w-md mx-auto">
            <rect x="6" y="6" width="348" height="114" rx="6" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
            <rect x="6" y="6" width="348" height="22" rx="4" fill="#1e293b" />
            <text x="16" y="21" fontSize="8.8" fontWeight="bold" fill="#fde047">Sub. | m.p.(°C) | b.p.(°C) | Solid Cond. | Molten Cond. | In Water</text>
            {[
              ['P', '801', '1465', 'Poor', 'Good', 'Soluble; conducts'],
              ['Q', '1710', '2230', 'Poor', 'Poor', 'Insoluble'],
              ['R', '−114', '−85', 'Poor', 'Poor (liq.)', 'Reacts; conducts'],
              ['S', '660', '2470', 'Good', 'Good', 'Insoluble']
            ].map((r, idx) => (
              <g key={r[0]}>
                <line x1="8" y1={28 + idx * 23} x2="352" y2={28 + idx * 23} stroke="#e2e8f0" />
                <text x="18" y={44 + idx * 23} fontSize="9" fontWeight="bold" fill="#0f172a">{r[0]}</text>
                <text x="52" y={44 + idx * 23} fontSize="9" fontFamily="monospace">{r[1]}</text>
                <text x="102" y={44 + idx * 23} fontSize="9" fontFamily="monospace">{r[2]}</text>
                <text x="155" y={44 + idx * 23} fontSize="9" fontWeight="bold" fill={r[3] === 'Good' ? '#15803d' : '#b91c1c'}>{r[3]}</text>
                <text x="214" y={44 + idx * 23} fontSize="9" fontWeight="bold" fill={r[4] === 'Good' ? '#15803d' : '#b91c1c'}>{r[4]}</text>
                <text x="272" y={44 + idx * 23} fontSize="8.3" fontWeight="bold" fill="#334155">{r[5]}</text>
              </g>
            ))}
          </svg>
        );
      case 'diag_w2_carbon_lattices':
        return (
          <svg viewBox="0 0 340 125" className="w-full max-w-md mx-auto">
            <rect x="10" y="10" width="150" height="105" rx="8" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <text x="85" y="26" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#1e3a8a">Diamond (3D Giant Covalent)</text>
            <line x1="85" y1="40" x2="85" y2="64" stroke="#0f172a" strokeWidth="2.2" />
            <line x1="85" y1="64" x2="58" y2="86" stroke="#0f172a" strokeWidth="2.2" />
            <line x1="85" y1="64" x2="112" y2="86" stroke="#0f172a" strokeWidth="2.2" />
            <line x1="85" y1="64" x2="92" y2="94" stroke="#0f172a" strokeWidth="2.2" />
            {[[85, 40], [85, 64], [58, 86], [112, 86], [92, 94]].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="5.5" fill="#38bdf8" stroke="#0f172a" strokeWidth="1.8" />
            ))}
            <text x="85" y="109" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#475569">1 C bonded to 4 C (0 free e⁻)</text>
            <rect x="180" y="10" width="150" height="105" rx="8" fill="#fefce8" stroke="#0f172a" strokeWidth="2" />
            <text x="255" y="26" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#92400e">Graphite (Layered + Free e⁻)</text>
            <polygon points="215,46 235,39 258,46 250,55 225,55" fill="none" stroke="#0f172a" strokeWidth="2" />
            <polygon points="258,46 278,39 298,46 290,55 250,55" fill="none" stroke="#0f172a" strokeWidth="2" />
            <polygon points="215,82 235,75 258,82 250,91 225,91" fill="none" stroke="#0f172a" strokeWidth="2" />
            <polygon points="258,82 278,75 298,82 290,91 250,91" fill="none" stroke="#0f172a" strokeWidth="2" />
            <line x1="235" y1="55" x2="235" y2="75" stroke="#dc2626" strokeDasharray="3 2" strokeWidth="1.6" />
            <line x1="278" y1="55" x2="278" y2="75" stroke="#dc2626" strokeDasharray="3 2" strokeWidth="1.6" />
            <text x="255" y="109" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#b91c1c">Weak vdW between layers + e⁻</text>
          </svg>
        );
      case 'diag_w2_sio2_co2':
        return (
          <svg viewBox="0 0 340 120" className="w-full max-w-md mx-auto">
            <rect x="10" y="10" width="152" height="100" rx="8" fill="#fff7ed" stroke="#0f172a" strokeWidth="2" />
            <text x="86" y="25" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#9a3412">Quartz SiO₂ (Giant Covalent)</text>
            <line x1="86" y1="38" x2="86" y2="62" stroke="#0f172a" strokeWidth="2" />
            <line x1="86" y1="62" x2="56" y2="84" stroke="#0f172a" strokeWidth="2" />
            <line x1="86" y1="62" x2="116" y2="84" stroke="#0f172a" strokeWidth="2" />
            <circle cx="86" cy="62" r="6.5" fill="#f59e0b" stroke="#0f172a" strokeWidth="1.8" />
            <circle cx="86" cy="38" r="4.5" fill="#ef4444" stroke="#0f172a" />
            <circle cx="56" cy="84" r="4.5" fill="#ef4444" stroke="#0f172a" />
            <circle cx="116" cy="84" r="4.5" fill="#ef4444" stroke="#0f172a" />
            <text x="86" y="103" textAnchor="middle" fontSize="8" fontWeight="bold">Si(4 bonds), O(2 bonds)</text>
            <rect x="178" y="10" width="152" height="100" rx="8" fill="#f0f9ff" stroke="#0f172a" strokeWidth="2" />
            <text x="254" y="25" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#0369a1">CO₂ (Simple Molecular)</text>
            <text x="200" y="54" fontSize="11" fontWeight="bold">O=C=O</text>
            <text x="256" y="82" fontSize="11" fontWeight="bold">O=C=O</text>
            <line x1="238" y1="56" x2="262" y2="70" stroke="#0284c7" strokeDasharray="3 2" strokeWidth="1.8" />
            <text x="254" y="103" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#0369a1">Weak van der Waals’ forces</text>
          </svg>
        );
      case 'diag_w2_nacl_lattice':
        return (
          <svg viewBox="0 0 300 120" className="w-full max-w-xs mx-auto">
            <rect x="85" y="28" width="76" height="68" fill="none" stroke="#64748b" strokeWidth="1.8" />
            <rect x="115" y="14" width="76" height="68" fill="none" stroke="#0f172a" strokeWidth="1.8" />
            <line x1="85" y1="28" x2="115" y2="14" stroke="#47556
