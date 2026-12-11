'use client';
// src/components/GameWidgets.jsx (Compact Full File — < 24,000 chars to prevent 32KB paste truncation)

import React, { useState, useEffect } from 'react';
import {
  Upload, Download, Calculator, ChevronDown, ChevronUp,
  X, SkipForward, ChevronRight, Trash2, Wand2, Crown, Sparkles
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
    if (typeof Image === 'undefined') return resolve(rawDataUrl);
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
      ctx.drawImage(img, 0, 0, w, h);
      const imgData = ctx.getImageData(0, 0, w, h);
      const d = imgData.data;

      const corners = [0, (w - 1) * 4, (h - 1) * w * 4, ((h - 1) * w + (w - 1)) * 4];
      let cr = 0, cg = 0, cb = 0;
      corners.forEach((idx) => { cr += d[idx]; cg += d[idx + 1]; cb += d[idx + 2]; });
      cr /= 4; cg /= 4; cb /= 4;

      const detected = mode !== 'auto'
        ? mode
        : cg > 135 && cg - cr > 38 && cg - cb > 22 ? 'chroma_green' : 'edge_flood';

      if (detected === 'chroma_green') {
        for (let i = 0; i < d.length; i += 4) {
          const r = d[i], g = d[i + 1], b = d[i + 2];
          if (g > 125 && g - r > 34 && g - b > 20) d[i + 3] = 0;
          else if (g > r && g > b && g - Math.max(r, b) > 18) d[i + 1] = Math.round((r + b) / 2);
        }
      } else {
        const isBg = (idx) => {
          const r = d[idx], g = d[idx + 1], b = d[idx + 2], a = d[idx + 3];
          if (a < 20) return true;
          if (detected === 'parchment') return Math.hypot(r - cr, g - cg, b - cb) <= 32 && r - b >= 14;
          const maxC = Math.max(r, g, b), minC = Math.min(r, g, b);
          return (maxC - minC <= 16 && minC >= 152) || Math.hypot(r - cr, g - cg, b - cb) <= 22;
        };
        const vis = new Uint8Array(w * h);
        const q = [];
        const push = (x, y) => {
          const p = y * w + x;
          if (!vis[p] && isBg(p * 4)) { vis[p] = 1; q.push(p); }
        };
        for (let x = 0; x < w; x++) { push(x, 0); push(x, h - 1); }
        for (let y = 0; y < h; y++) { push(0, y); push(w - 1, y); }
        let head = 0;
        while (head < q.length) {
          const p = q[head++];
          d[p * 4 + 3] = 0;
          const x = p % w, y = Math.floor(p / w);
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
        const W = img.width, H = img.height, isWide = W / H >= 1.35;
        const cropBox = (rx, ry, rw, rh, maxH = 320) => {
          const sx = Math.round(rx * W), sy = Math.round(ry * H);
          const sw = Math.round(rw * W), sh = Math.round(rh * H);
          const sc = Math.min(1, maxH / sh);
          const cv = document.createElement('canvas');
          cv.width = Math.max(1, Math.round(sw * sc));
          cv.height = Math.max(1, Math.round(sh * sc));
          cv.getContext('2d').drawImage(img, sx, sy, sw, sh, 0, 0, cv.width, cv.height);
          return cv.toDataURL('image/png');
        };
        const avatarHer = isWide ? cropBox(0.072, 0.215, 0.236, 0.57, 320) : cropBox(0.095, 0.255, 0.315, 0.545, 320);
        const avatarHim = isWide ? cropBox(0.692, 0.215, 0.236, 0.57, 320) : cropBox(0.588, 0.255, 0.315, 0.545, 320);
        const rawHer = isWide ? cropBox(0.322, 0.542, 0.146, 0.39, 300) : cropBox(0.325, 0.675, 0.16, 0.275, 260);
        const rawHim = isWide ? cropBox(0.525, 0.528, 0.125, 0.404, 300) : cropBox(0.515, 0.675, 0.14, 0.275, 260);
        const spriteHer = await removeSolidOrCheckerBg(rawHer, 'parchment', 300);
        const spriteHim = await removeSolidOrCheckerBg(rawHim, 'parchment', 300);
        resolve({ avatarHer, avatarHim, spriteHer, spriteHim });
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
  const cls = current >= 11
    ? 'bg-emerald-400 border-emerald-200'
    : current >= 6 ? 'bg-amber-400 border-amber-200' : 'bg-rose-500 border-rose-200 animate-pulse';
  return (
    <div className="w-60 sm:w-72 bg-slate-950 text-white p-2.5 rounded-xl border-2 border-amber-400 shadow-lg">
      <div className="flex items-center justify-between text-[11px] font-black mb-1.5 gap-2">
        <span className="truncate">{label}</span>
        <span className="text-amber-300 font-mono shrink-0">{current} / {max} HP</span>
      </div>
      <div className="grid gap-0.5 bg-slate-800 p-1 rounded border border-slate-700" style={{ gridTemplateColumns: `repeat(${max}, minmax(0, 1fr))` }}>
        {Array.from({ length: max }).map((_, i) => (
          <div key={i} className={`h-3.5 rounded-[2px] border transition-all ${i < current ? cls : 'bg-slate-900 border-slate-800'}`} />
        ))}
      </div>
    </div>
  );
};

export const HeroTitleBadge = ({ exp = 0, clearedStages = [], lang = 'bi', compact = false }) => {
  const { current, next, pct, expToNext, needsFinalBossOnly } = getHeroTitleProgress(exp, clearedStages);
  if (compact) {
    return (
      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border-2 text-[11px] font-black ${current.badgeCls} ${current.glowCls}`}>
        <span>{current.icon}</span><span>{tText(current.title, lang)}</span>
      </span>
    );
  }
  return (
    <div className="bg-slate-950 text-white border-2 border-amber-400 rounded-xl px-3.5 py-2.5 shadow-md space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border-2 text-xs font-black ${current.badgeCls} ${current.glowCls}`}>
          <span>{current.icon}</span><span>{tText(current.title, lang)}</span>
        </span>
        <span className="text-xs font-mono font-black text-amber-300">⚡ {exp} EXP</span>
      </div>
      <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
        <div className="h-full bg-gradient-to-r from-emerald-400 via-amber-300 to-cyan-300 transition-all duration-500" style={{ width: `${pct}%` }} />
      </div>
      <div className="text-[11px] font-bold text-slate-300 flex items-center justify-between gap-2">
        {!next ? (
          <span className="text-amber-300 font-black">👑 {lang === 'en' ? 'MAX RANK — Ultimate 5** Overlord!' : '已登頂最高境界 —— DSE 化學大魔王！'}</span>
        ) : needsFinalBossOnly ? (
          <span className="text-cyan-300 font-black">⚡ {lang === 'en' ? 'EXP Full! Clear 14-BOSS for Lv.5**!' : '修為已滿！擊敗 14-BOSS 西格瑪奶蛙即升 Lv.5**！'}</span>
        ) : (
          <>
            <span className="truncate">{lang === 'en' ? 'Next:' : '下一稱號：'} {next.icon} {tText(next.title, lang)}</span>
            <span className="font-mono text-amber-200 shrink-0">-{expToNext} EXP</span>
          </>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// 3. PROTAGONIST, WEAPON & KAWAII MOCHI MONSTER RENDERERS
// ============================================================================
export const ProtagonistAvatar = ({ who = 'Howard', skinObj, customAssets = {}, size = 64, mode = 'circle', onClickUpload, className = '' }) => {
  const isH = who === 'Howard';
  const skinId = skinObj?.id || (isH ? 'howard-classic' : 'kat-wedding');
  const cands = [];
  if (mode === 'sprite') {
    if (customAssets.skinSprites?.[skinId]) cands.push(customAssets.skinSprites[skinId]);
    if (skinObj?.spriteImg && !skinObj.spriteImg.startsWith('/sprite-')) cands.push(skinObj.spriteImg);
    if (isH && customAssets.spriteHim) cands.push(customAssets.spriteHim);
    if (!isH && customAssets.spriteHer) cands.push(customAssets.spriteHer);
    cands.push(isH ? '/sprite-him.png' : '/sprite-her.png');
  }
  if (customAssets.skinAvatars?.[skinId]) cands.push(customAssets.skinAvatars[skinId]);
  if (isH && customAssets.avatarHim) cands.push(customAssets.avatarHim);
  if (!isH && customAssets.avatarHer) cands.push(customAssets.avatarHer);
  cands.push(skinObj?.avatarImg || (isH ? '/avatar-him.png' : '/avatar-her.png'));

  const uniq = [...new Set(cands.filter(Boolean))];
  const [idx, setIdx] = useState(0);
  useEffect(() => { setIdx(0); }, [skinId, mode, customAssets]);
  const src = uniq[idx] || null;

  if (!src) {
    return (
      <div onClick={onClickUpload} style={{ width: size, height: mode === 'sprite' ? Math.round(size * 1.25) : size }}
        className={`rounded-2xl border-2 border-amber-400 bg-slate-900 text-amber-300 flex flex-col items-center justify-center p-1 text-center shadow select-none ${onClickUpload ? 'cursor-pointer' : ''} ${className}`}>
        <span style={{ fontSize: Math.max(16, Math.round(size * 0.36)) }}>{isH ? '⚗️' : '👑'}</span>
        <span className="text-[9px] font-black mt-0.5">{isH ? 'HERO 2' : 'HERO 1'}</span>
      </div>
    );
  }

  if (mode === 'circle' || (mode === 'sprite' && src.includes('avatar-'))) {
    return (
      <div className={`relative inline-block shrink-0 ${className}`} style={{ width: size, height: size }}>
        <img src={src} alt={who} onError={() => setIdx((i) => i + 1)}
          className={`w-full h-full rounded-full object-cover object-[50%_18%] border-2 border-slate-950 shadow ${skinObj?.ringCls || 'bg-amber-50'}`} />
        {skinObj?.badge && size >= 54 && (
          <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 bg-slate-950 text-amber-300 border border-amber-400 px-1.5 py-0.5 rounded-full text-[9px] font-black whitespace-nowrap shadow">
            {skinObj.badge.split(' ')[0]}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`relative inline-flex flex-col items-center justify-end shrink-0 ${className}`} style={{ width: size, height: Math.round(size * 1.32) }}>
      <img src={src} alt={who} onError={() => setIdx((i) => i + 1)} className="w-full h-full object-contain drop-shadow select-none" />
      {skinObj?.badge && size >= 64 && (
        <span className="mt-0.5 bg-slate-950/90 text-amber-300 border border-amber-400 px-2 py-0.5 rounded-full text-[9px] font-black whitespace-nowrap">{skinObj.badge}</span>
      )}
    </div>
  );
};

export const WeaponSprite = ({ weaponObj, customAssets = {}, size = 40, className = '' }) => {
  const w = weaponObj || WEAPONS_DATA[0];
  const src = customAssets.weapons?.[w.id] || w.img;
  const [failed, setFailed] = useState(false);
  useEffect(() => { setFailed(false); }, [src]);
  if (!src || failed) {
    return (
      <div style={{ width: size, height: size }} className={`rounded-xl bg-amber-100 border-2 border-slate-950 flex items-center justify-center shadow-sm select-none ${className}`}>
        <span style={{ fontSize: Math.round(size * 0.58) }}>{w.emoji || '📜'}</span>
      </div>
    );
  }
  return <img src={src} alt={w.id} onError={() => setFailed(true)} style={{ width: size, height: size }} className={`object-contain select-none drop-shadow ${className}`} />;
};

const KawaiiMochiFallback = ({ id, isMinion, size, silhouette }) => {
  const meta = BESTIARY_15.find((b) => b.bossId === id);
  const fill = silhouette ? '#111827' : isMinion ? (id === 'cuso4_koopa' ? '#38bdf8' : id === 'flask_piranha' ? '#4ade80' : '#fbbf24') : (meta?.color || '#fde047');
  const st = silhouette ? '#0f172a' : '#231b10';
  const m = meta?.motif || id;
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" className="inline-block select-none overflow-visible">
      {m === 'bunny' && <><ellipse cx="28" cy="18" rx="6" ry="13" fill={fill} stroke={st} strokeWidth="3.5" /><ellipse cx="52" cy="18" rx="6" ry="13" fill={fill} stroke={st} strokeWidth="3.5" /></>}
      {m === 'cat' && <><polygon points="18,30 24,13 35,24" fill={fill} stroke={st} strokeWidth="3.5" /><polygon points="62,30 56,13 45,24" fill={fill} stroke={st} strokeWidth="3.5" /></>}
      {m === 'mouse' && <><circle cx="20" cy="22" r="10" fill={fill} stroke={st} strokeWidth="3.5" /><circle cx="60" cy="22" r="10" fill={fill} stroke={st} strokeWidth="3.5" /></>}
      {m === 'dog' && <><ellipse cx="16" cy="34" rx="6" ry="11" fill={silhouette ? '#111827' : '#78350f'} stroke={st} strokeWidth="3" /><ellipse cx="64" cy="34" rx="6" ry="11" fill={silhouette ? '#111827' : '#78350f'} stroke={st} strokeWidth="3" /></>}
      {m === 'rooster' && <path d="M32 22 C32 11, 40 11, 40 19 C43 11, 49 13, 47 22 Z" fill={silhouette ? '#111827' : '#ef4444'} stroke={st} strokeWidth="3" />}
      {(m === 'kingbelly' || m === 'sigma') && <polygon points="28,23 31,12 40,18 49,12 52,23" fill={silhouette ? '#111827' : '#f59e0b'} stroke={st} strokeWidth="3" />}
      {m === 'cup' && <path d="M60 36 C71 36, 71 54, 60 54" fill="none" stroke={st} strokeWidth="5" strokeLinecap="round" />}
      <path d="M16 50 C16 28, 27 21, 40 21 C53 21, 64 28, 64 50 C64 64, 54 68, 40 68 C26 68, 16 64, 16 50 Z" fill={fill} stroke={st} strokeWidth="3.8" />
      {!silhouette && m === 'bob' && <path d="M17 40 C17 22, 63 22, 63 40 L59 32 L21 32 Z" fill="#27272a" stroke={st} strokeWidth="2.5" />}
      {!silhouette && (
        <>
          <ellipse cx="29" cy="30" rx="7" ry="3.5" fill="#fff" opacity="0.55" />
          {m === 'sigma' && <><line x1="25" y1="38" x2="34" y2="40" stroke="#111827" strokeWidth="3" /><line x1="55" y1="38" x2="46" y2="40" stroke="#111827" strokeWidth="3" /></>}
          <circle cx="30" cy="44" r="3.6" fill="#111827" /><circle cx="28.8" cy="42.7" r="1.2" fill="#fff" />
          <circle cx="50" cy="44" r="3.6" fill="#111827" /><circle cx="48.8" cy="42.7" r="1.2" fill="#fff" />
          <ellipse cx="23" cy="49" rx="3.8" ry="2" fill="#fb7185" opacity="0.65" />
          <ellipse cx="57" cy="49" rx="3.8" ry="2" fill="#fb7185" opacity="0.65" />
          <path d="M36 48 Q40 53 44 48" fill="none" stroke="#111827" strokeWidth="2.6" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
};

export const getMonsterMoodMeta = (hp = 15, lang = 'bi') => {
  if (hp >= 12) return { emoji: '😎', tag: lang === 'en' ? '😎 Cocky' : '😎 囂張挑機', cls: 'bg-emerald-400 text-slate-950', motionCls: 'animate-bounce' };
  if (hp >= 7) return { emoji: '😅', tag: lang === 'en' ? '😅 Sweating' : '😅 開始冒汗', cls: 'bg-amber-300 text-slate-950', motionCls: '' };
  if (hp >= 3) return { emoji: '😱', tag: lang === 'en' ? '😱 Panicking' : '😱 驚慌爆喊', cls: 'bg-orange-500 text-white', motionCls: 'animate-pulse' };
  return { emoji: '😵', tag: lang === 'en' ? '😵 Dizzy 1HP' : '😵 殘血頭暈', cls: 'bg-rose-600 text-white animate-pulse', motionCls: 'ring-4 ring-rose-500/70 rounded-full bg-rose-500/15' };
};

export const MonsterSprite = ({ id, isMinion = false, customAssets = {}, size = 84, silhouette = false, hp = 15, showMood = false, hitShake = false, counterLunge = false, lang = 'bi' }) => {
  const src = customAssets.monsters?.[id] || `/monsters/${id}.png`;
  const [failed, setFailed] = useState(false);
  useEffect(() => { setFailed(false); }, [src]);
  const mood = getMonsterMoodMeta(hp, lang);
  return (
    <div className={`relative inline-flex flex-col items-center transition-transform duration-200 ${counterLunge ? '-translate-x-12 scale-110' : hitShake ? 'translate-x-3 -rotate-6 brightness-125' : ''}`}>
      {showMood && <span className={`mb-1 px-2.5 py-0.5 text-[10px] font-black rounded-full border-2 border-slate-950 shadow ${mood.cls}`}>{mood.tag}</span>}
      <div className={`relative inline-flex items-center justify-center ${showMood ? mood.motionCls : ''}`}>
        {!failed ? (
          <img src={src} alt={id} onError={() => setFailed(true)} style={{ width: size, height: size, filter: silhouette ? 'brightness(0) contrast(200%)' : 'none' }} className="object-contain select-none drop-shadow" />
        ) : (
          <KawaiiMochiFallback id={id} isMinion={isMinion} size={size} silhouette={silhouette} />
        )}
        {showMood && <span className="absolute -top-1 -right-2 bg-white border-2 border-slate-950 rounded-full w-7 h-7 flex items-center justify-center text-sm shadow">{mood.emoji}</span>}
      </div>
    </div>
  );
};

// ============================================================================
// 4. ALL 23 IN-SYLLABUS HKDSE APPARATUS, LATTICE & SPECTRUM SVG DIAGRAMS
// ============================================================================
export const ChemDiagramBox = ({ diagramId }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  useEffect(() => { setImgFailed(false); setZoomed(false); }, [diagramId]);
  if (!diagramId) return null;

  const [primaryId, fallbackSvgId] = String(diagramId).split('|');
  const isExt = primaryId.startsWith('/') || primaryId.startsWith('data:image') || /\.(png|jpe?g|webp|gif)$/i.test(primaryId);

  if (isExt && !imgFailed) {
    return (
      <>
        <div onClick={() => setZoomed(true)} className="bg-white border-2 border-slate-950 rounded-xl p-2.5 my-2 shadow-inner flex flex-col items-center cursor-zoom-in">
          <img src={primaryId} alt="Diagram" onError={() => setImgFailed(true)} className="max-h-56 sm:max-h-64 w-auto object-contain rounded" />
          <span className="mt-1 text-[10px] font-black text-slate-500">🔍 點擊放大圖表 / Tap to zoom</span>
        </div>
        {zoomed && (
          <div onClick={() => setZoomed(false)} className="fixed inset-0 z-50 bg-slate-950/85 flex items-center justify-center p-4 cursor-zoom-out">
            <div className="relative bg-white border-4 border-amber-400 rounded-2xl p-3 max-w-3xl max-h-[88vh] overflow-auto">
              <button onClick={() => setZoomed(false)} className="absolute top-2 right-2 p-1.5 bg-rose-600 text-white rounded-lg border-2 border-slate-950"><X className="w-4 h-4" /></button>
              <img src={primaryId} alt="Zoomed" className="max-h-[78vh] w-auto mx-auto object-contain" />
            </div>
          </div>
        )}
      </>
    );
  }

  const sid = isExt ? fallbackSvgId : primaryId;
  if (!sid) return null;

  const renderSvg = () => {
    switch (sid) {
      case 'diag_air_column':
        return (
          <svg viewBox="0 0 330 125" className="w-full max-w-sm mx-auto">
            <rect x="115" y="10" width="72" height="104" rx="8" fill="#e0f2fe" stroke="#0f172a" strokeWidth="2.4" />
            <line x1="115" y1="45" x2="187" y2="45" stroke="#0284c7" strokeDasharray="4 3" />
            <line x1="115" y1="80" x2="187" y2="80" stroke="#0284c7" strokeDasharray="4 3" />
            <line x1="35" y1="96" x2="115" y2="96" stroke="#0f172a" strokeWidth="2.4" />
            <text x="8" y="88" fontSize="9" fontWeight="bold">Liquefied air (−200°C)</text>
            <text x="8" y="105" fontSize="8" fill="#475569">(H₂O &amp; CO₂ removed)</text>
            <text x="195" y="30" fontSize="9.5" fontWeight="bold" fill="#0369a1">➔ Top: N₂ (−196°C)</text>
            <text x="195" y="65" fontSize="9.5" fontWeight="bold" fill="#334155">➔ Mid: Ar (−186°C)</text>
            <text x="195" y="100" fontSize="9.5" fontWeight="bold" fill="#b91c1c">➔ Bot: O₂ (−183°C)</text>
          </svg>
        );
      case 'diag_w1_simple_distil':
        return (
          <svg viewBox="0 0 350 135" className="w-full max-w-md mx-auto">
            <circle cx="70" cy="86" r="25" fill="#e0f2fe" stroke="#0f172a" strokeWidth="2.2" />
            <circle cx="65" cy="104" r="2" fill="#0f172a" /><circle cx="74" cy="105" r="2" fill="#0f172a" />
            <text x="12" y="110" fontSize="8.5" fontWeight="bold">Granules S</text>
            <rect x="62" y="32" width="16" height="30" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <line x1="70" y1="15" x2="70" y2="52" stroke="#dc2626" strokeWidth="2.4" /><circle cx="70" cy="52" r="3.5" fill="#dc2626" />
            <text x="82" y="25" fontSize="8.5" fontWeight="bold" fill="#b91c1c">Bulb at side-arm</text>
            <text x="22" y="128" fontSize="9.5" fontWeight="bold" fill="#dc2626">🔥 Heat (Sea water)</text>
            <line x1="78" y1="50" x2="255" y2="94" stroke="#0f172a" strokeWidth="3" />
            <polygon points="120,53 220,78 214,95 114,70" fill="#bae6fd" opacity="0.75" stroke="#0284c7" strokeWidth="2" />
            <text x="102" y="106" fontSize="8.5" fontWeight="bold" fill="#0369a1">↑ Water IN (Lower)</text>
            <text x="184" y="48" fontSize="8.5" fontWeight="bold" fill="#0369a1">Water OUT (Upper) ↑</text>
            <polygon points="255,93 240,124 276,124" fill="#f0f9ff" stroke="#0f172a" strokeWidth="2" />
            <text x="268" y="90" fontSize="8.5" fontWeight="bold" fill="#15803d">Open vent ✓</text>
          </svg>
        );
      case 'diag_w1_hazard_labels':
        return (
          <svg viewBox="0 0 340 100" className="w-full max-w-md mx-auto">
            {[[45, 'Explosive', '💥'], [122, 'Flammable', '🔥'], [199, 'Oxidising', '⭕🔥'], [276, 'Corrosive', '🧪']].map(([x, l, ic]) => (
              <g key={l}>
                <polygon points={`${x},10 ${x + 27},37 ${x},64 ${x - 27},37`} fill="#fff7ed" stroke="#dc2626" strokeWidth="3" />
                <text x={x} y="42" textAnchor="middle" fontSize="13" fontWeight="bold">{ic}</text>
                <text x={x} y="84" textAnchor="middle" fontSize="9" fontWeight="bold">{l}</text>
              </g>
            ))}
          </svg>
        );
      case 'diag_w1_particulate_mix':
        return (
          <svg viewBox="0 0 340 100" className="w-full max-w-md mx-auto">
            <rect x="12" y="12" width="96" height="62" rx="6" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <circle cx="35" cy="35" r="5" fill="#2563eb" /><circle cx="44" cy="35" r="5" fill="#2563eb" />
            <circle cx="72" cy="54" r="5" fill="#ef4444" /><circle cx="81" cy="54" r="5" fill="#ef4444" />
            <text x="60" y="90" textAnchor="middle" fontSize="8.5" fontWeight="bold">2 Elements (N₂+O₂)</text>
            <rect x="122" y="12" width="96" height="62" rx="6" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <circle cx="165" cy="43" r="5" fill="#2563eb" /><circle cx="175" cy="43" r="5" fill="#2563eb" />
            <circle cx="157" cy="35" r="4" fill="#ef4444" /><circle cx="183" cy="51" r="4" fill="#ef4444" />
            <text x="170" y="90" textAnchor="middle" fontSize="8.5" fontWeight="bold">1 Compound</text>
            <rect x="232" y="12" width="96" height="62" rx="6" fill="#fefce8" stroke="#0f172a" strokeWidth="2" />
            <circle cx="255" cy="34" r="5" fill="#2563eb" /><circle cx="264" cy="34" r="5" fill="#ef4444" />
            <circle cx="294" cy="54" r="5" fill="#2563eb" /><circle cx="285" cy="59" r="4" fill="#ef4444" /><circle cx="303" cy="59" r="4" fill="#ef4444" />
            <text x="280" y="90" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#b45309">2 Compounds (NO+NO₂)</text>
          </svg>
        );
      case 'diag_w1_slanted_tube':
        return (
          <svg viewBox="0 0 330 120" className="w-full max-w-sm mx-auto">
            <g transform="rotate(14 105 46)">
              <rect x="45" y="34" width="115" height="22" rx="6" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.2" />
              <rect x="50" y="40" width="34" height="12" rx="3" fill="#3b82f6" />
            </g>
            <text x="25" y="23" fontSize="9" fontWeight="bold" fill="#1d4ed8">CuSO₄·5H₂O (mouth slanted down!)</text>
            <text x="48" y="86" fontSize="9.5" fontWeight="bold" fill="#dc2626">🔥 Strong Heat</text>
            <path d="M158 60 L215 60 L215 92" fill="none" stroke="#0f172a" strokeWidth="2.4" />
            <rect x="188" y="72" width="54" height="38" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
            <rect x="205" y="54" width="20" height="48" rx="5" fill="#fff" stroke="#0f172a" strokeWidth="2" />
            <text x="246" y="94" fontSize="8.5" fontWeight="bold" fill="#0369a1">Ice bath (Liquid Y)</text>
          </svg>
        );
      case 'diag_w1_limestone_curve':
        return (
          <svg viewBox="0 0 310 120" className="w-full max-w-xs mx-auto">
            <line x1="45" y1="100" x2="280" y2="100" stroke="#0f172a" strokeWidth="2" />
            <line x1="45" y1="100" x2="45" y2="14" stroke="#0f172a" strokeWidth="2" />
            <path d="M45 26 Q115 30 155 70 L270 70" fill="none" stroke="#2563eb" strokeWidth="2.5" />
            <text x="170" y="83" fontSize="9" fontWeight="bold" fill="#1d4ed8">Curve P: Pure CaCO₃ (5.6 g)</text>
            <path d="M45 26 Q110 28 148 52 L270 52" fill="none" stroke="#dc2626" strokeDasharray="5 3" strokeWidth="2.5" />
            <text x="155" y="46" fontSize="9" fontWeight="bold" fill="#dc2626">Curve Q: Impure (&gt; 5.6 g)</text>
            <text x="12" y="30" fontSize="8.5" fontWeight="bold">10.0g</text>
            <text x="130" y="115" fontSize="9" fontWeight="bold">Heating Time</text>
          </svg>
        );
      case 'diag_w2_isotope_bar':
        return (
          <svg viewBox="0 0 290 125" className="w-full max-w-xs mx-auto">
            <line x1="50" y1="98" x2="255" y2="98" stroke="#0f172a" strokeWidth="2" />
            <line x1="50" y1="98" x2="50" y2="16" stroke="#0f172a" strokeWidth="2" />
            <line x1="46" y1="30" x2="250" y2="30" stroke="#cbd5e1" strokeDasharray="3 3" />
            <line x1="46" y1="68" x2="250" y2="68" stroke="#cbd5e1" strokeDasharray="3 3" />
            <text x="18" y="34" fontSize="9.5" fontWeight="bold">70%</text>
            <text x="18" y="72" fontSize="9.5" fontWeight="bold">30%</text>
            <rect x="92" y="30" width="36" height="68" fill="#3b82f6" stroke="#0f172a" strokeWidth="2" />
            <text x="96" y="113" fontSize="10" fontWeight="bold">⁸⁵Rb</text>
            <rect x="180" y="68" width="36" height="30" fill="#f59e0b" stroke="#0f172a" strokeWidth="2" />
            <text x="184" y="113" fontSize="10" fontWeight="bold">⁸⁷Rb</text>
          </svg>
        );
      case 'diag_w2_ionic_ed':
        return (
          <svg viewBox="0 0 340 128" className="w-full max-w-md mx-auto">
            <rect x="6" y="6" width="158" height="52" rx="6" fill="#fff1f2" stroke="#0f172a" strokeWidth="1.6" />
            <text x="14" y="22" fontSize="10" fontWeight="bold" fill="#be123c">W: (Shared rings)</text>
            <text x="42" y="44" fontSize="11" fontWeight="bold">Na : S : Na (No ions)</text>
            <rect x="176" y="6" width="158" height="52" rx="6" fill="#fff7ed" stroke="#0f172a" strokeWidth="1.6" />
            <text x="184" y="22" fontSize="10" fontWeight="bold">X:</text>
            <text x="208" y="42" fontSize="12" fontWeight="bold">[ Na ]⁺  [ :S: ]⁻</text>
            <rect x="6" y="68" width="158" height="52" rx="6" fill="#ecfdf5" stroke="#0f172a" strokeWidth="1.8" />
            <text x="14" y="84" fontSize="10" fontWeight="bold" fill="#15803d">Y:</text>
            <text x="28" y="104" fontSize="12" fontWeight="bold">2 [ Na ]⁺  [ :S: ]²⁻ (8e⁻)</text>
            <rect x="176" y="68" width="158" height="52" rx="6" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.6" />
            <text x="184" y="84" fontSize="10" fontWeight="bold">Z:</text>
            <text x="202" y="104" fontSize="11.5" fontWeight="bold">[ :Na: ]²⁺  2 [ S ]⁻</text>
          </svg>
        );
      case 'diag_w2_covalent_ed':
        return (
          <svg viewBox="0 0 340 128" className="w-full max-w-md mx-auto">
            <rect x="6" y="6" width="158" height="52" rx="6" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.6" />
            <text x="14" y="22" fontSize="10" fontWeight="bold">W (Single):</text>
            <text x="42" y="44" fontSize="12" fontWeight="bold">:S : C : S:</text>
            <rect x="176" y="6" width="158" height="52" rx="6" fill="#f0fdf4" stroke="#0f172a" strokeWidth="1.8" />
            <text x="184" y="22" fontSize="10" fontWeight="bold" fill="#15803d">X (2 pairs + 2 LP/S):</text>
            <text x="206" y="44" fontSize="12" fontWeight="bold">:S :: C :: S:</text>
            <rect x="6" y="68" width="158" height="52" rx="6" fill="#fff7ed" stroke="#0f172a" strokeWidth="1.6" />
            <text x="14" y="84" fontSize="10" fontWeight="bold">Y (No LP on S):</text>
            <text x="48" y="106" fontSize="12" fontWeight="bold">S :: C :: S</text>
            <rect x="176" y="68" width="158" height="52" rx="6" fill="#fff1f2" stroke="#0f172a" strokeWidth="1.6" />
            <text x="184" y="84" fontSize="10" fontWeight="bold">Z (Ionic):</text>
            <text x="202" y="106" fontSize="11.5" fontWeight="bold">[ C ]⁴⁺  2 [ :S: ]²⁻</text>
          </svg>
        );
      case 'diag_w2_migration_dual':
        return (
          <svg viewBox="0 0 320 108" className="w-full max-w-sm mx-auto">
            <rect x="30" y="34" width="260" height="42" rx="4" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <rect x="30" y="34" width="22" height="42" fill="#334155" />
            <rect x="268" y="34" width="22" height="42" fill="#dc2626" />
            <text x="26" y="25" fontSize="10" fontWeight="bold">Electrode P (−)</text>
            <text x="225" y="25" fontSize="10" fontWeight="bold" fill="#dc2626">Electrode Q (+)</text>
            <circle cx="92" cy="55" r="7.5" fill="#f97316" stroke="#0f172a" />
            <text x="65" y="72" fontSize="8.5" fontWeight="bold" fill="#c2410c">Na₂Cr₂O₇(s)</text>
            <circle cx="222" cy="55" r="7.5" fill="#9333ea" stroke="#0f172a" />
            <text x="200" y="72" fontSize="8.5" fontWeight="bold" fill="#6b21a8">KMnO₄(s)</text>
            <text x="72" y="95" fontSize="9" fontWeight="bold">Paper moistened with Liquid X</text>
          </svg>
        );
      case 'diag_w2_migration_cuso4':
        return (
          <svg viewBox="0 0 320 108" className="w-full max-w-sm mx-auto">
            <rect x="30" y="34" width="260" height="42" rx="4" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <rect x="30" y="34" width="22" height="42" fill="#334155" />
            <rect x="268" y="34" width="22" height="42" fill="#dc2626" />
            <text x="26" y="25" fontSize="10" fontWeight="bold">Electrode P (−)</text>
            <text x="225" y="25" fontSize="10" fontWeight="bold" fill="#dc2626">Electrode Q (+)</text>
            <circle cx="160" cy="46" r="6" fill="#2563eb" /><text x="170" y="49" fontSize="8.5" fontWeight="bold" fill="#1d4ed8">CuSO₄(s)</text>
            <circle cx="160" cy="64" r="6" fill="#9333ea" /><text x="170" y="67" fontSize="8.5" fontWeight="bold" fill="#7e22ce">KMnO₄(s)</text>
            <text x="64" y="95" fontSize="9" fontWeight="bold">Filter paper moistened with Na₂SO₄(aq)</text>
          </svg>
        );
      case 'diag_ion_migration':
        return (
          <svg viewBox="0 0 320 108" className="w-full max-w-sm mx-auto">
            <rect x="35" y="34" width="250" height="42" rx="4" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <rect x="35" y="34" width="22" height="42" fill="#334155" />
            <rect x="263" y="34" width="22" height="42" fill="#dc2626" />
            <text x="35" y="25" fontSize="10.5" fontWeight="bold">(−) Negative</text>
            <text x="226" y="25" fontSize="10.5" fontWeight="bold" fill="#dc2626">(+) Positive</text>
            <ellipse cx="205" cy="55" rx="14" ry="8" fill="#9333ea" />
            <text x="180" y="72" fontSize="8.5" fontWeight="bold" fill="#6b21a8">Purple spot ➔</text>
            <text x="72" y="58" fontSize="8.5" fontWeight="bold" fill="#64748b">← ? (No colour)</text>
            <text x="58" y="95" fontSize="9" fontWeight="bold">Acidified KMnO₄(aq) on Na₂SO₄(aq) paper</text>
          </svg>
        );
      case 'diag_nh4_dative':
        return (
          <svg viewBox="0 0 290 110" className="w-full max-w-xs mx-auto">
            <rect x="30" y="14" width="115" height="82" rx="8" fill="#fef9c3" stroke="#0f172a" strokeWidth="2" />
            <text x="148" y="27" fontSize="14" fontWeight="bold">+</text>
            <text x="80" y="60" fontSize="14" fontWeight="bold" fill="#1e3a8a">N</text>
            <text x="80" y="30" fontSize="12" fontWeight="bold">H</text><text x="50" y="60" fontSize="12" fontWeight="bold">H</text>
            <text x="80" y="90" fontSize="12" fontWeight="bold">H</text><text x="120" y="60" fontSize="12" fontWeight="bold" fill="#be123c">H</text>
            <line x1="85" y1="44" x2="85" y2="33" stroke="#0f172a" strokeWidth="2" />
            <line x1="63" y1="55" x2="76" y2="55" stroke="#0f172a" strokeWidth="2" />
            <line x1="85" y1="65" x2="85" y2="76" stroke="#0f172a" strokeWidth="2" />
            <line x1="95" y1="55" x2="116" y2="55" stroke="#be123c" strokeWidth="2.4" />
            <rect x="180" y="28" width="75" height="56" rx="8" fill="#dcfce7" stroke="#0f172a" strokeWidth="2" />
            <text x="196" y="61" fontSize="13" fontWeight="bold" fill="#15803d">Cl / Br</text>
            <text x="258" y="38" fontSize="15" fontWeight="bold">−</text>
          </svg>
        );
      case 'diag_molten_pbbr2':
        return (
          <svg viewBox="0 0 290 115" className="w-full max-w-xs mx-auto">
            <rect x="108" y="8" width="74" height="16" rx="4" fill="#fef08a" stroke="#0f172a" strokeWidth="2" />
            <text x="118" y="20" fontSize="9.5" fontWeight="bold">d.c. + Bulb</text>
            <line x1="126" y1="24" x2="126" y2="76" stroke="#1e293b" strokeWidth="5" />
            <line x1="164" y1="24" x2="164" y2="76" stroke="#1e293b" strokeWidth="5" />
            <path d="M96 50 L108 92 L182 92 L194 50 Z" fill="none" stroke="#0f172a" strokeWidth="2.4" />
            <path d="M102 70 L188 70 L182 91 L108 91 Z" fill="#fed7aa" />
            <text x="118" y="85" fontSize="9.5" fontWeight="bold" fill="#9a3412">PbBr₂(s / l)</text>
            <text x="112" y="109" fontSize="9.5" fontWeight="bold" fill="#dc2626">🔥 Heat to melt</text>
          </svg>
        );
      case 'diag_w2_cond_table':
        return (
          <svg viewBox="0 0 355 122" className="w-full max-w-md mx-auto">
            <rect x="5" y="5" width="345" height="112" rx="6" fill="#fff" stroke="#0f172a" strokeWidth="2" />
            <rect x="5" y="5" width="345" height="21" rx="4" fill="#1e293b" />
            <text x="14" y="19" fontSize="8.6" fontWeight="bold" fill="#fde047">Sub | m.p.(°C) | b.p.(°C) | Solid | Molten | In Water</text>
            {[
              ['P', '801', '1465', 'Poor', 'Good', 'Soluble; conducts'],
              ['Q', '1710', '2230', 'Poor', 'Poor', 'Insoluble'],
              ['R', '−114', '−85', 'Poor', 'Poor (liq)', 'Reacts; conducts'],
              ['S', '660', '2470', 'Good', 'Good', 'Insoluble']
            ].map((r, i) => (
              <g key={r[0]}>
                <text x="16" y={42 + i * 22} fontSize="9" fontWeight="bold">{r[0]}</text>
                <text x="48" y={42 + i * 22} fontSize="9" fontFamily="monospace">{r[1]}</text>
                <text x="98" y={42 + i * 22} fontSize="9" fontFamily="monospace">{r[2]}</text>
                <text x="150" y={42 + i * 22} fontSize="9" fontWeight="bold" fill={r[3] === 'Good' ? '#15803d' : '#b91c1c'}>{r[3]}</text>
                <text x="200" y={42 + i * 22} fontSize="9" fontWeight="bold" fill={r[4] === 'Good' ? '#15803d' : '#b91c1c'}>{r[4]}</text>
                <text x="260" y={42 + i * 22} fontSize="8.3" fontWeight="bold">{r[5]}</text>
              </g>
            ))}
          </svg>
        );
      case 'diag_w2_carbon_lattices':
        return (
          <svg viewBox="0 0 336 118" className="w-full max-w-md mx-auto">
            <rect x="8" y="8" width="150" height="102" rx="8" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <text x="83" y="24" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#1e3a8a">Diamond (3D Covalent)</text>
            <line x1="83" y1="36" x2="83" y2="60" stroke="#0f172a" strokeWidth="2" />
            <line x1="83" y1="60" x2="56" y2="82" stroke="#0f172a" strokeWidth="2" />
            <line x1="83" y1="60" x2="110" y2="82" stroke="#0f172a" strokeWidth="2" />
            {[[83, 36], [83, 60], [56, 82], [110, 82]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" fill="#38bdf8" stroke="#0f172a" />)}
            <text x="83" y="102" textAnchor="middle" fontSize="8" fontWeight="bold">4 C–C bonds (0 free e⁻)</text>
            <rect x="176" y="8" width="150" height="102" rx="8" fill="#fefce8" stroke="#0f172a" strokeWidth="2" />
            <text x="251" y="24" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#92400e">Graphite (Layered + e⁻)</text>
            <polygon points="210,44 232,37 254,44 246,53 220,53" fill="none" stroke="#0f172a" strokeWidth="2" />
            <polygon points="210,78 232,71 254,78 246,87 220,87" fill="none" stroke="#0f172a" strokeWidth="2" />
            <line x1="232" y1="53" x2="232" y2="71" stroke="#dc2626" strokeDasharray="3 2" strokeWidth="1.6" />
            <text x="251" y="102" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#b91c1c">Weak vdW + delocalised e⁻</text>
          </svg>
        );
      case 'diag_w2_sio2_co2':
        return (
          <svg viewBox="0 0 336 115" className="w-full max-w-md mx-auto">
            <rect x="8" y="8" width="150" height="98" rx="8" fill="#fff7ed" stroke="#0f172a" strokeWidth="2" />
            <text x="83" y="24" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#9a3412">Quartz SiO₂ (Giant)</text>
            <line x1="83" y1="36" x2="83" y2="60" stroke="#0f172a" strokeWidth="2" />
            <line x1="83" y1="60" x2="55" y2="80" stroke="#0f172a" strokeWidth="2" />
            <line x1="83" y1="60" x2="111" y2="80" stroke="#0f172a" strokeWidth="2" />
            <circle cx="83" cy="60" r="6" fill="#f59e0b" stroke="#0f172a" />
            <circle cx="83" cy="36" r="4" fill="#ef4444" /><circle cx="55" cy="80" r="4" fill="#ef4444" /><circle cx="111" cy="80" r="4" fill="#ef4444" />
            <text x="83" y="99" textAnchor="middle" fontSize="8" fontWeight="bold">Si:4 bonds, O:2 bonds</text>
            <rect x="176" y="8" width="150" height="98" rx="8" fill="#f0f9ff" stroke="#0f172a" strokeWidth="2" />
            <text x="251" y="24" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0369a1">CO₂ (Simple Molecular)</text>
            <text x="198" y="52" fontSize="11" fontWeight="bold">O=C=O</text>
            <text x="252" y="78" fontSize="11" fontWeight="bold">O=C=O</text>
            <text x="251" y="99" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#0369a1">Weak van der Waals’</text>
          </svg>
        );
      case 'diag_w2_nacl_lattice':
        return (
          <svg viewBox="0 0 290 115" className="w-full max-w-xs mx-auto">
            <rect x="75" y="26" width="72" height="66" fill="none" stroke="#64748b" strokeWidth="1.8" />
            <rect x="103" y="12" width="72" height="66" fill="none" stroke="#0f172a" strokeWidth="1.8" />
            <line x1="75" y1="26" x2="103" y2="12" stroke="#475569" strokeWidth="1.8" />
            <line x1="147" y1="26" x2="175" y2="12" stroke="#475569" strokeWidth="1.8" />
            <line x1="75" y1="92" x2="103" y2="78" stroke="#475569" strokeWidth="1.8" />
            <line x1="147" y1="92" x2="175" y2="78" stroke="#475569" strokeWidth="1.8" />
            {[[75, 26, 1], [147, 26, 0], [75, 92, 0], [147, 92, 1], [103, 12, 0], [175, 12, 1], [103, 78, 1], [175, 78, 0]].map(([x, y, na], i) => (
              <circle key={i} cx={x} cy={y} r={na ? 5 : 7} fill={na ? '#f59e0b' : '#22c55e'} stroke="#0f172a" />
            ))}
            <text x="195" y="44" fontSize="9.5" fontWeight="bold" fill="#b45309">● Na⁺ (6:6)</text>
            <text x="195" y="68" fontSize="9.5" fontWeight="bold" fill="#15803d">● Cl⁻ (Giant Lattice)</text>
          </svg>
        );
      case 'diag_cracking':
        return (
          <svg viewBox="0 0 330 118" className="w-full max-w-sm mx-auto">
            <rect x="25" y="30" width="130" height="22" rx="5" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <rect x="29" y="33" width="30" height="16" rx="3" fill="#fde68a" stroke="#b45309" />
            <polygon points="95,50 105,37 115,50" fill="#d97706" />
            <text x="80" y="70" fontSize="9" fontWeight="bold" fill="#dc2626">🔥 Strong Heat (Porcelain)</text>
            <path d="M155 41 L200 41 L230 92 L262 92" fill="none" stroke="#0f172a" strokeWidth="2.4" />
            <rect x="210" y="70" width="90" height="36" fill="#bae6fd" stroke="#0f172a" strokeWidth="2" />
            <rect x="246" y="28" width="24" height="68" rx="4" fill="#e0f2fe" stroke="#0f172a" strokeWidth="2" />
          </svg>
        );
      case 'diag_chemical_cell':
        return (
          <svg viewBox="0 0 310 120" className="w-full max-w-sm mx-auto">
            <circle cx="155" cy="18" r="11" fill="#fef08a" stroke="#0f172a" strokeWidth="2" /><text x="151" y="22" fontSize="10" fontWeight="bold">V</text>
            <path d="M72 48 L72 18 L144 18 M166 18 L238 18 L238 48" fill="none" stroke="#0f172a" strokeWidth="2" />
            <rect x="42" y="52" width="72" height="52" fill="#f1f5f9" stroke="#0f172a" strokeWidth="2" />
            <rect x="196" y="52" width="72" height="52" fill="#bae6fd" stroke="#0f172a" strokeWidth="2" />
            <path d="M100 72 L100 40 L210 40 L210 72" fill="none" stroke="#ca8a04" strokeWidth="6" />
            <text x="110" y="35" fontSize="8.5" fontWeight="bold" fill="#854d0e">KNO₃(aq) Salt Bridge</text>
            <text x="48" y="115" fontSize="9" fontWeight="bold">Mg / Mg²⁺(aq)</text>
            <text x="200" y="115" fontSize="9" fontWeight="bold" fill="#0369a1">Cu / Cu²⁺(aq)</text>
          </svg>
        );
      case 'diag_electrolysis_brine':
        return (
          <svg viewBox="0 0 320 110" className="w-full max-w-sm mx-auto">
            <rect x="18" y="26" width="126" height="68" rx="6" fill="#ecfeff" stroke="#0f172a" strokeWidth="2" />
            <text x="26" y="18" fontSize="9.5" fontWeight="bold">Cell 1: Carbon</text>
            <text x="32" y="84" fontSize="9" fontWeight="bold" fill="#0e7490">Conc. NaCl(aq)</text>
            <rect x="176" y="26" width="126" height="68" rx="6" fill="#dbeafe" stroke="#0f172a" strokeWidth="2" />
            <text x="186" y="18" fontSize="9.5" fontWeight="bold">Cell 2: Copper</text>
            <text x="206" y="84" fontSize="9" fontWeight="bold" fill="#1d4ed8">CuSO₄(aq)</text>
          </svg>
        );
      case 'diag_enthalpy_cycle':
        return (
          <svg viewBox="0 0 310 115" className="w-full max-w-sm mx-auto">
            <rect x="14" y="12" width="106" height="26" rx="6" fill="#fef9c3" stroke="#0f172a" strokeWidth="2" />
            <text x="22" y="29" fontSize="9.5" fontWeight="bold">Elements + O₂</text>
            <rect x="190" y="12" width="106" height="26" rx="6" fill="#dcfce7" stroke="#0f172a" strokeWidth="2" />
            <text x="198" y="29" fontSize="9.5" fontWeight="bold">Compound + O₂</text>
            <line x1="120" y1="25" x2="190" y2="25" stroke="#0f172a" strokeWidth="2" />
            <text x="138" y="19" fontSize="9.5" fontWeight="bold" fill="#b91c1c">ΔH°f = ?</text>
            <rect x="96" y="80" width="118" height="24" rx="6" fill="#e0f2fe" stroke="#0f172a" strokeWidth="2" />
            <text x="114" y="96" fontSize="9.5" fontWeight="bold">CO₂(g) + H₂O(l)</text>
            <line x1="66" y1="38" x2="132" y2="80" stroke="#0369a1" strokeWidth="2" />
            <line x1="244" y1="38" x2="178" y2="80" stroke="#15803d" strokeWidth="2" />
          </svg>
        );
      case 'diag_rate_curve':
        return (
          <svg viewBox="0 0 290 118" className="w-full max-w-xs mx-auto">
            <line x1="38" y1="100" x2="268" y2="100" stroke="#0f172a" strokeWidth="2" />
            <line x1="38" y1="100" x2="38" y2="14" stroke="#0f172a" strokeWidth="2" />
            <path d="M38 100 Q102 36 185 36 L260 36" fill="none" stroke="#2563eb" strokeWidth="2.4" />
            <path d="M38 100 Q70 36 126 36 L260 36" fill="none" stroke="#dc2626" strokeDasharray="5 3" strokeWidth="2.4" />
            <text x="72" y="26" fontSize="9" fontWeight="bold" fill="#dc2626">Curve Y</text>
            <text x="160" y="52" fontSize="9" fontWeight="bold" fill="#1d4ed8">Curve X</text>
          </svg>
        );
      case 'diag_reflux_distil':
        return (
          <svg viewBox="0 0 310 108" className="w-full max-w-sm mx-auto">
            <rect x="18" y="12" width="122" height="84" rx="8" fill="#fffbeb" stroke="#0f172a" strokeWidth="2" />
            <text x="32" y="28" fontSize="9.5" fontWeight="bold" fill="#b45309">Reflux (Open Top)</text>
            <circle cx="78" cy="74" r="14" fill="#fde68a" stroke="#0f172a" strokeWidth="2" />
            <rect x="170" y="12" width="122" height="84" rx="8" fill="#f0fdf4" stroke="#0f172a" strokeWidth="2" />
            <text x="184" y="28" fontSize="9.5" fontWeight="bold" fill="#15803d">LiAlH₄ Reduction</text>
            <text x="182" y="54" fontSize="9" fontWeight="bold">1. LiAlH₄, dry ether</text>
            <text x="182" y="72" fontSize="9" fontWeight="bold">2. H⁺(aq)</text>
          </svg>
        );
      case 'diag_period3_mp':
        return (
          <svg viewBox="0 0 310 118" className="w-full max-w-sm mx-auto">
            <line x1="32" y1="98" x2="288" y2="98" stroke="#0f172a" strokeWidth="2" />
            <line x1="32" y1="98" x2="32" y2="14" stroke="#0f172a" strokeWidth="2" />
            <polyline points="48,88 79,68 110,66 141,18 172,90 203,83 234,95 265,97" fill="none" stroke="#dc2626" strokeWidth="2.4" />
            {['Na', 'Mg', 'Al', 'Si', 'P₄', 'S₈', 'Cl₂', 'Ar'].map((el, i) => (
              <text key={el} x={41 + i * 31} y="112" fontSize="9" fontWeight="bold">{el}</text>
            ))}
          </svg>
        );
      case 'diag_boltzmann':
        return (
          <svg viewBox="0 0 300 118" className="w-full max-w-xs mx-auto">
            <line x1="34" y1="100" x2="278" y2="100" stroke="#0f172a" strokeWidth="2" />
            <line x1="34" y1="100" x2="34" y2="14" stroke="#0f172a" strokeWidth="2" />
            <path d="M34 100 Q82 8 150 72 T268 98" fill="none" stroke="#2563eb" strokeWidth="2.4" />
            <path d="M34 100 Q116 32 190 70 T274 93" fill="none" stroke="#dc2626" strokeWidth="2.4" />
            <line x1="210" y1="20" x2="210" y2="100" stroke="#0f172a" strokeDasharray="4 3" strokeWidth="2" />
            <text x="80" y="28" fontSize="9.5" fontWeight="bold" fill="#1d4ed8">T₁</text>
            <text x="145" y="44" fontSize="9.5" fontWeight="bold" fill="#dc2626">T₂</text>
            <text x="215" y="34" fontSize="9.5" fontWeight="bold">Ea</text>
          </svg>
        );
      case 'diag_ir_spectrum':
        return (
          <svg viewBox="0 0 310 118" className="w-full max-w-sm mx-auto">
            <rect x="32" y="14" width="254" height="84" fill="#fff" stroke="#0f172a" strokeWidth="2" />
            <path d="M38 26 L132 26 L139 44 L145 26 L190 26 L198 88 L206 26 L282 26" fill="none" stroke="#7c3aed" strokeWidth="2.3" />
            <text x="165" y="95" fontSize="9" fontWeight="bold" fill="#b91c1c">1740 cm⁻¹ (C=O)</text>
          </svg>
        );
      case 'diag_mass_spec':
        return (
          <svg viewBox="0 0 300 118" className="w-full max-w-xs mx-auto">
            <line x1="38" y1="98" x2="278" y2="98" stroke="#0f172a" strokeWidth="2" />
            <line x1="38" y1="98" x2="38" y2="14" stroke="#0f172a" strokeWidth="2" />
            <line x1="92" y1="98" x2="92" y2="50" stroke="#2563eb" strokeWidth="3.5" /><text x="84" y="45" fontSize="9" fontWeight="bold">29</text>
            <line x1="166" y1="98" x2="166" y2="20" stroke="#dc2626" strokeWidth="4" /><text x="132" y="16" fontSize="9" fontWeight="bold" fill="#dc2626">57 (Base)</text>
            <line x1="238" y1="98" x2="238" y2="64" stroke="#0f172a" strokeWidth="3.5" /><text x="224" y="58" fontSize="9" fontWeight="bold">86 (M⁺)</text>
          </svg>
        );
      default:
        return null;
    }
  };

  return <div className="bg-slate-50 border-2 border-slate-950 rounded-xl p-3 my-2 shadow-inner">{renderSvg()}</div>;
};

// ============================================================================
// 5. JRPG VISUAL NOVEL TYPEWRITER CUTSCENE MODAL
// ============================================================================
export const RpgCutsceneModal = ({ lines = [], onFinish, lang = 'bi', howardSkinObj, katSkinObj, customAssets = {}, finishLabel }) => {
  const [step, setStep] = useState(0);
  const [typedLen, setTypedLen] = useState(0);
  const cur = lines[step];
  const fullText = cur ? tText(cur.text, lang, '\n') : '';

  useEffect(() => { setStep(0); setTypedLen(0); }, [lines]);
  useEffect(() => {
    setTypedLen(0);
    if (!fullText) return;
    const t = setInterval(() => {
      setTypedLen((p) => { if (p >= fullText.length) { clearInterval(t); return p; } return p + 2; });
    }, 18);
    return () => clearInterval(t);
  }, [step, fullText]);

  if (!lines?.length || !cur) return null;
  const isDone = typedLen >= fullText.length;
  const isLast = step >= lines.length - 1;
  const advance = () => { if (!isDone) setTypedLen(fullText.length); else if (isLast) onFinish?.(); else setStep((s) => s + 1); };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 flex items-center justify-center p-3 sm:p-5 select-none">
      <div onClick={advance} className="w-full max-w-2xl bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-950 text-white border-4 border-amber-400 rounded-2xl p-4 sm:p-6 shadow-xl cursor-pointer space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-400/30 pb-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-amber-300 text-slate-950 text-[11px] font-black">📖 RPG STORY ({step + 1}/{lines.length})</span>
            {cur.badge && <span className="px-2.5 py-0.5 rounded-full bg-rose-600 text-white border border-amber-300 text-[11px] font-black">⚡ {tText(cur.badge, lang)}</span>}
          </div>
          <button onClick={(e) => { e.stopPropagation(); onFinish?.(); }} className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-400/60 rounded-lg text-xs font-black flex items-center gap-1 cursor-pointer">
            <SkipForward className="w-3.5 h-3.5" />{tText(UI_LABELS.btnSkip, lang)}
          </button>
        </div>
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
          <div className="shrink-0 bg-slate-800/90 border-2 border-amber-300 rounded-2xl p-2.5 flex items-center justify-center min-w-[96px] min-h-[96px]">
            {cur.role === 'howard' ? <ProtagonistAvatar who="Howard" skinObj={howardSkinObj} customAssets={customAssets} size={78} mode="circle" />
              : cur.role === 'kat' ? <ProtagonistAvatar who="Katherine" skinObj={katSkinObj} customAssets={customAssets} size={78} mode="circle" />
              : (cur.role === 'boss' || cur.role === 'minion') ? <MonsterSprite id={cur.bossId || 'sigmanaiwa'} isMinion={Boolean(cur.isMinion)} customAssets={customAssets} size={78} />
              : <div className="w-16 h-16 rounded-full bg-amber-300 text-slate-950 flex items-center justify-center text-3xl font-black border-2 border-slate-950">📜</div>}
          </div>
          <div className="flex-1 space-y-2 w-full">
            <div className="inline-block bg-amber-300 text-slate-950 px-3 py-0.5 rounded-lg font-black text-xs sm:text-sm border border-slate-950">{tText(cur.speaker, lang)}</div>
            <div className="bg-slate-950/90 border-2 border-amber-400/50 rounded-xl p-3.5 min-h-[104px] text-xs sm:text-sm font-bold leading-relaxed whitespace-pre-line text-amber-50">
              {fullText.slice(0, typedLen)}
              {!isDone && <span className="inline-block w-2 h-4 bg-amber-300 ml-1 animate-pulse" />}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between pt-1 text-xs font-black text-amber-300">
          <span className="text-[11px] text-slate-400">{lang === 'en' ? 'Click anywhere to advance' : '點擊對話框任意位置繼續'}</span>
          <button onClick={(e) => { e.stopPropagation(); advance(); }} className="px-4 py-1.5 bg-amber-300 hover:bg-amber-200 text-slate-950 border-2 border-slate-950 rounded-xl font-black flex items-center gap-1 shadow cursor-pointer">
            {!isDone ? (lang === 'en' ? 'Show All' : '顯示全文') : isLast ? (finishLabel || tText(UI_LABELS.btnStartBattle, lang)) : tText(UI_LABELS.btnNextLine, lang)}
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
  ['H', '1.0'], ['B', '10.8'], ['C', '12.0'], ['N', '14.0'], ['O', '16.0'], ['Na', '23.0'], ['Mg', '24.3'],
  ['Al', '27.0'], ['P', '31.0'], ['S', '32.1'], ['Cl', '35.5'], ['K', '39.1'], ['Ca', '40.1'], ['Fe', '55.8'],
  ['Cu', '63.5'], ['Zn', '65.4'], ['Br', '79.9'], ['Ag', '107.9'], ['I', '126.9'], ['Ba', '137.3'], ['Pb', '207.2']
];

const evalCalc = (raw, lastAns) => {
  if (!raw?.trim()) return '0';
  try {
    let e = raw.replace(/Ans/g, `(${Number(lastAns) || 0})`).replace(/×10\^/g, '*10**').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/√\(/g, 'Math.sqrt(').replace(/log\(/g, 'Math.log10(').replace(/\^/g, '**');
    const diff = (e.match(/\(/g) || []).length - (e.match(/\)/g) || []).length;
    if (diff > 0) e += ')'.repeat(diff);
    if (!/^[0-9+\-*/().\s]+$/.test(e.replace(/Math\.(sqrt|log10)/g, ''))) return 'Syntax ERROR';
    const v = Function(`"use strict"; return (${e});`)();
    return typeof v === 'number' && Number.isFinite(v) ? String(Number(v.toPrecision(10))) : 'Math ERROR';
  } catch { return 'Syntax ERROR'; }
};

export const DseScientificCalculator = ({ onClose, lang = 'bi' }) => {
  const [expr, setExpr] = useState('');
  const [res, setRes] = useState('0');
  const [ans, setAns] = useState('0');
  const [openAr, setOpenAr] = useState(true);
  const push = (t) => setExpr((p) => p + t);
  const run = () => { const out = evalCalc(expr, ans); setRes(out); if (!out.includes('ERROR')) setAns(out); };

  return (
    <div className="bg-slate-800 border-4 border-slate-950 rounded-2xl p-3 text-white shadow-lg w-full max-w-md">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] font-black text-amber-300 font-mono flex items-center gap-1"><Calculator className="w-3.5 h-3.5" /> fx-50FH II • HKDSE CHEM</span>
        <button onClick={onClose} className="px-2 py-0.5 bg-rose-600 text-white text-[11px] font-black rounded border border-slate-950 cursor-pointer">✕ {lang === 'en' ? 'Close' : '收起'}</button>
      </div>
      <div className="bg-[#9ead86] text-slate-950 border-2 border-slate-950 rounded-xl px-3 py-1.5 mb-2 font-mono">
        <div className="text-xs font-bold min-h-[16px] break-all">{expr || '0'}</div>
        <div className="text-right text-lg font-black truncate border-t border-slate-950/20">{res}</div>
      </div>
      <div className="grid grid-cols-5 gap-1 mb-1 text-xs font-black">
        {[['(', '('], [')', ')'], ['√(', '√('], ['log', 'log('], ['×10ˣ', '×10^']].map(([l, t]) => (
          <button key={l} onClick={() => push(t)} className="py-1 bg-slate-700 hover:bg-slate-600 text-sky-200 rounded border border-slate-950 cursor-pointer">{l}</button>
        ))}
      </div>
      <div className="grid grid-cols-5 gap-1 text-xs font-black">
        {[
          ['7', () => push('7'), 'bg-slate-200 text-slate-950'], ['8', () => push('8'), 'bg-slate-200 text-slate-950'], ['9', () => push('9'), 'bg-slate-200 text-slate-950'],
          ['DEL', () => setExpr((p) => p.slice(0, -1)), 'bg-orange-400 text-slate-950'], ['AC', () => { setExpr(''); setRes('0'); }, 'bg-rose-500 text-white'],
          ['4', () => push('4'), 'bg-slate-200 text-slate-950'], ['5', () => push('5'), 'bg-slate-200 text-slate-950'], ['6', () => push('6'), 'bg-slate-200 text-slate-950'],
          ['×', () => push('×'), 'bg-slate-600'], ['÷', () => push('÷'), 'bg-slate-600'],
          ['1', () => push('1'), 'bg-slate-200 text-slate-950'], ['2', () => push('2'), 'bg-slate-200 text-slate-950'], ['3', () => push('3'), 'bg-slate-200 text-slate-950'],
          ['+', () => push('+'), 'bg-slate-600'], ['−', () => push('-'), 'bg-slate-600'],
          ['0', () => push('0'), 'bg-slate-200 text-slate-950'], ['.', () => push('.'), 'bg-slate-200 text-slate-950'], ['Ans', () => push('Ans'), 'bg-amber-300 text-slate-950'],
          ['=', run, 'col-span-2 bg-emerald-400 text-slate-950']
        ].map(([l, fn, c]) => <button key={l} onClick={fn} className={`py-1.5 rounded border border-slate-950 cursor-pointer ${c}`}>{l}</button>)}
      </div>
      <div className="mt-2 pt-1.5 border-t border-slate-700">
        <button onClick={() => setOpenAr((v) => !v)} className="w-full flex items-center justify-between text-[11px] font-black text-amber-300 cursor-pointer">
          <span>📖 {lang === 'en' ? 'Quick HKDSE Ar Input' : '常見相對原子質量 Ar（點擊輸入）'}</span>
          {openAr ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
        {openAr && (
          <div className="flex flex-wrap gap-1 mt-1">
            {COMMON_AR.map(([s, v]) => <button key={s} onClick={() => push(v)} className="px-1.5 py-0.5 bg-slate-900 hover:bg-slate-700 border border-slate-600 rounded text-[10px] font-mono cursor-pointer">{s}={v}</button>)}
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// 7. SPRITE STUDIO MODAL
// ============================================================================
export const SpriteStudioModal = ({ open, onClose, customAssets, setCustomAssets }) => {
  const [studioTab, setStudioTab] = useState('slicer');
  const [statusMsg, setStatusMsg] = useState('');
  const [cleanedPreview, setCleanedPreview] = useState(null);
  const [cleanName, setCleanName] = useState('cleaned-sprite.png');
  if (!open) return null;

  const handleSheetUpload = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    try {
      const sliced = await sliceCharacterSelectSheet(f);
      setCustomAssets((prev) => ({ ...prev, ...sliced }));
      setStatusMsg('✅ 成功切出 4 張主角圖！可點擊下方「下載 PNG」放入 public/ 資料夾！');
    } catch { setStatusMsg('❌ 圖片讀取失敗，請重試。'); }
  };

  const handleSlotUpload = (e, category, key) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = async () => {
      const cleaned = await removeSolidOrCheckerBg(r.result, 'auto', 340);
      setCustomAssets((p) => ({ ...p, [category]: { ...(p[category] || {}), [key]: cleaned } }));
      setStatusMsg(`✅ 已自動去背並套用：${key}.png`);
    };
    r.readAsDataURL(f);
  };

  const handleStandaloneClean = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setCleanName(f.name.replace(/\.[^.]+$/, '') + '.png');
    const r = new FileReader();
    r.onload = async () => {
      const out = await removeSolidOrCheckerBg(r.result, 'auto', 512);
      setCleanedPreview(out);
      setStatusMsg('✅ 已自動清除 #00E676 綠幕／白底！可下載透明 PNG 放入 public/！');
    };
    r.readAsDataURL(f);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 flex items-center justify-center p-3 sm:p-5">
      <div className="bg-white border-4 border-slate-950 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto p-4 sm:p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b-2 border-slate-200 pb-3">
          <h3 className="text-base sm:text-xl font-black flex items-center gap-2"><Wand2 className="w-5 h-5 text-purple-600" />🖼️ 角色 &amp; 奶龍圖庫工作室</h3>
          <button onClick={onClose} className="p-1.5 bg-rose-600 text-white rounded-lg border-2 border-slate-950 cursor-pointer"><X className="w-4 h-4" /></button>
        </div>
        {statusMsg && <div className="bg-emerald-50 border-2 border-emerald-600 text-emerald-950 px-3.5 py-2 rounded-xl text-xs font-black">{statusMsg}</div>}
        <div className="flex flex-wrap gap-2">
          {[['slicer', '✂️ 1. CHARACTER SELECT 四切'], ['cleaner', '🧪 2. 萬能去綠幕/白底轉 PNG'], ['outfits', '👕 3. 造型貼圖'], ['monsters', '👾 4. 15 隻奶龍貼圖']].map(([id, lb]) => (
            <button key={id} onClick={() => setStudioTab(id)} className={`px-3 py-1.5 rounded-xl border-2 border-slate-950 text-xs font-black cursor-pointer ${studioTab === id ? 'bg-amber-300 text-slate-950' : 'bg-slate-100 text-slate-700'}`}>{lb}</button>
          ))}
        </div>
        {studioTab === 'slicer' && (
          <div className="space-y-4 bg-amber-50 border-2 border-slate-950 rounded-2xl p-4">
            <label className="inline-flex items-center gap-2 px-4 py-2.5 bg-amber-300 text-slate-950 border-2 border-slate-950 rounded-xl font-black text-xs cursor-pointer">
              <Upload className="w-4 h-4" /> 上傳 CHARACTER SELECT 全圖
              <input type="file" accept="image/*" className="hidden" onChange={handleSheetUpload} />
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[['avatarHer', 'avatar-her.png', 'HERO 1 頭像'], ['avatarHim', 'avatar-him.png', 'HERO 2 頭像'], ['spriteHer', 'sprite-her.png', 'HERO 1 全身'], ['spriteHim', 'sprite-him.png', 'HERO 2 全身']].map(([k, fn, tt]) => (
                <div key={k} className="bg-white border-2 border-slate-950 rounded-xl p-3 text-center space-y-2">
                  <div className="text-xs font-black">{tt}</div>
                  <div className="h-24 bg-slate-100 rounded flex items-center justify-center overflow-hidden">
                    {customAssets[k] ? <img src={customAssets[k]} alt={fn} className="max-h-20 object-contain" /> : <span className="text-[11px] text-slate-400">未載入</span>}
                  </div>
                  {customAssets[k] && <button onClick={() => downloadDataUrl(customAssets[k], fn)} className="w-full py-1 bg-emerald-500 text-white border border-slate-950 rounded-lg text-[11px] font-black cursor-pointer">下載 {fn}</button>}
                </div>
              ))}
            </div>
          </div>
        )}
        {studioTab === 'cleaner' && (
          <div className="space-y-3 bg-emerald-50 border-2 border-slate-950 rounded-2xl p-4">
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600 text-white border-2 border-slate-950 rounded-xl font-black text-xs cursor-pointer">
                <Sparkles className="w-4 h-4" /> 揀圖去綠幕／白底
                <input type="file" accept="image/*" className="hidden" onChange={handleStandaloneClean} />
              </label>
              <input type="text" value={cleanName} onChange={(e) => setCleanName(e.target.value)} className="px-3 py-1.5 bg-white border-2 border-slate-950 rounded-lg text-xs font-mono font-bold" />
              {cleanedPreview && <button onClick={() => downloadDataUrl(cleanedPreview, cleanName || 'sprite.png')} className="px-4 py-2 bg-emerald-500 text-white border-2 border-slate-950 rounded-xl font-black text-xs cursor-pointer">下載透明 {cleanName}</button>}
            </div>
            {cleanedPreview && <div className="h-40 bg-white border-2 border-slate-950 rounded-xl flex items-center justify-center p-2"><img src={cleanedPreview} alt="Cleaned" className="max-h-36 object-contain" /></div>}
          </div>
        )}
        {studioTab === 'outfits' && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {SHOP_SKINS.map((sk) => (
              <div key={sk.id} className="bg-slate-50 border-2 border-slate-950 rounded-xl p-2.5 text-center space-y-1.5">
                <div className="text-[11px] font-black truncate">{tText(sk.name, 'zh')}</div>
                <div className="h-24 flex items-center justify-center bg-white rounded border"><ProtagonistAvatar who={sk.who} skinObj={sk} customAssets={customAssets} size={60} mode="sprite" /></div>
                <label className="block w-full py-1 bg-amber-300 border border-slate-950 rounded-lg text-[10px] font-black cursor-pointer">上傳全身圖<input type="file" accept="image/*" className="hidden" onChange={(e) => handleSlotUpload(e, 'skinSprites', sk.id)} /></label>
              </div>
            ))}
          </div>
        )}
        {studioTab === 'monsters' && (
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
            {BESTIARY_15.map((b) => (
              <div key={b.bossId} className="bg-amber-50 border-2 border-slate-950 rounded-xl p-2 text-center space-y-1">
                <div className="text-[11px] font-black truncate">#{b.dex} {b.name.zh}</div>
                <div className="h-18 flex items-center justify-center bg-white rounded border"><MonsterSprite id={b.bossId} customAssets={customAssets} size={54} /></div>
                <label className="block w-full py-1 bg-sky-200 border border-slate-950 rounded text-[10px] font-black cursor-pointer">上傳貼圖<input type="file" accept="image/*" className="hidden" onChange={(e) => handleSlotUpload(e, 'monsters', b.bossId)} /></label>
              </div>
            ))}
          </div>
        )}
        <div className="flex justify-between items-center pt-2 border-t border-slate-200">
          <button onClick={() => setCustomAssets({})} className="px-3 py-1.5 bg-slate-200 text-slate-800 rounded-lg text-xs font-black flex items-center gap-1 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /> 重置暫存</button>
          <button onClick={onClose} className="px-5 py-2 bg-slate-950 text-amber-300 rounded-xl text-xs font-black flex items-center gap-1 cursor-pointer"><Crown className="w-3.5 h-3.5" /> 完成</button>
        </div>
      </div>
    </div>
  );
};
// === END OF FILE: GameWidgets.jsx (100% COMPLETE) ===
