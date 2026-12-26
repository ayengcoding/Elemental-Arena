import React, { useMemo, useState } from 'react';
import { Download, Sparkles } from 'lucide-react';
import { AERIS_VFX_SKILLS, RARITIES, RARITY_ORDER } from '../data/rarityData';
import { AerisVfxSkillId, RarityId, VfxSourceMode } from '../types/rarity';
import { downloadSvgAsPng } from '../utils/exportPng';
import { RarityBadgeIcon, SafeSvgCanvas } from './RarityIcon';

interface AerisVfxLabProps {
  onNotify: (msg: string) => void;
}

/** Build a live, transparent-ready SVG VFX burst driven by Skin Rarity × Weapon Rarity × Source Mode */
function buildVfxSceneSvg(
  skillId: AerisVfxSkillId,
  skinRarity: RarityId,
  weaponRarity: RarityId,
  mode: VfxSourceMode,
  isSetBonus: boolean
): string {
  const skin = RARITIES[skinRarity];
  const weapon = RARITIES[weaponRarity];

  // Skin sets atmosphere/color palette; Weapon sets projectile/motif shape; Combined blends both
  const primary = mode === 'weapon' ? weapon.primaryHex : skin.primaryHex;
  const secondary = mode === 'weapon' ? weapon.secondaryHex : skin.secondaryHex;
  const accent = mode === 'skin' ? skin.accentHex : weapon.accentHex;
  const motifTier = mode === 'skin' ? skin.rank : weapon.rank;
  const particleTier = mode === 'weapon' ? weapon.rank : Math.max(skin.rank, mode === 'combined' ? weapon.rank : 1);

  const uid = `vfx_${skillId}_${skinRarity}_${weaponRarity}_${mode}`;

  let effectBody = '';

  if (skillId === 'arcane_bolt') {
    effectBody = `
      <!-- Cast origin ring -->
      <ellipse cx="92" cy="196" rx="34" ry="52" transform="rotate(-12 92 196)" fill="none" stroke="${primary}" stroke-width="2.5" opacity="0.65" />
      <circle cx="92" cy="196" r="14" fill="#FFFFFF" opacity="0.92" filter="url(#${uid}-glow)" />
      <!-- Projectile beam -->
      <path d="M 96 194 L 468 122" stroke="url(#${uid}-beam)" stroke-width="${isSetBonus ? 18 : 12}" stroke-linecap="round" filter="url(#${uid}-glow)" />
      <path d="M 96 194 L 468 122" stroke="#FFFFFF" stroke-width="${isSetBonus ? 6 : 4}" stroke-linecap="round" />
      <!-- Weapon motif trail -->
      ${motifTier >= 3 ? `
        <path d="M 218 168 Q 228 148 244 160 Q 228 172 218 168 Z" fill="${accent}" opacity="0.9" />
        <path d="M 326 146 Q 340 124 356 138 Q 338 152 326 146 Z" fill="${primary}" opacity="0.88" />` : ''}
      ${motifTier >= 4 ? `
        <path d="M 410 100 A 38 38 0 1 1 398 164 A 28 28 0 1 0 410 100 Z" fill="${accent}" opacity="0.82" filter="url(#${uid}-glow)" />` : ''}
      <!-- Impact reticle -->
      <circle cx="472" cy="120" r="${isSetBonus ? 52 : 38}" fill="none" stroke="${primary}" stroke-width="3" opacity="0.85" />
      <circle cx="472" cy="120" r="${isSetBonus ? 28 : 20}" fill="${secondary}" opacity="0.48" filter="url(#${uid}-glow)" />
      <path d="M 472 72 L 482 110 L 520 120 L 482 130 L 472 168 L 462 130 L 424 120 L 462 110 Z" fill="#FFFFFF" opacity="0.96" />
    `;
  } else if (skillId === 'aether_burst') {
    effectBody = `
      <!-- Ground arcane sigil -->
      <ellipse cx="320" cy="242" rx="162" ry="42" fill="url(#${uid}-ground)" />
      <ellipse cx="320" cy="242" rx="154" ry="38" fill="none" stroke="${primary}" stroke-width="3.2" />
      <ellipse cx="320" cy="242" rx="112" ry="26" fill="none" stroke="${accent}" stroke-width="1.8" stroke-dasharray="18 12" />
      <!-- Vertical erupting energy pillar -->
      <rect x="${isSetBonus ? 278 : 288}" y="38" width="${isSetBonus ? 84 : 64}" height="204" rx="32" fill="url(#${uid}-pillar)" opacity="0.78" filter="url(#${uid}-glow)" />
      <rect x="308" y="28" width="24" height="214" rx="12" fill="#FFFFFF" opacity="0.94" />
      <!-- Shockwave rings -->
      <ellipse cx="320" cy="188" rx="92" ry="20" fill="none" stroke="${accent}" stroke-width="2.4" opacity="0.82" />
      ${motifTier >= 4 ? `<ellipse cx="320" cy="118" rx="74" ry="16" fill="none" stroke="${primary}" stroke-width="2" opacity="0.75" />` : ''}
      <!-- Apex star flare -->
      <path d="M 320 20 L 329 58 L 368 66 L 329 74 L 320 112 L 311 74 L 272 66 L 311 58 Z" fill="#FFFFFF" filter="url(#${uid}-glow)" />
    `;
  } else if (skillId === 'healing_bloom') {
    effectBody = `
      <ellipse cx="320" cy="222" rx="168" ry="44" fill="url(#${uid}-ground)" />
      <ellipse cx="320" cy="222" rx="146" ry="34" fill="none" stroke="${primary}" stroke-width="2.6" stroke-dasharray="20 10" />
      <g filter="url(#${uid}-glow)">
        <!-- Radiant multi-petal lotus bloom -->
        <path d="M 320 204 Q 214 196 196 122 Q 266 132 320 198 Z" fill="${secondary}" opacity="0.78" stroke="${accent}" stroke-width="2" />
        <path d="M 320 204 Q 426 196 444 122 Q 374 132 320 198 Z" fill="${secondary}" opacity="0.78" stroke="${accent}" stroke-width="2" />
        <path d="M 320 200 Q 248 134 252 68 Q 298 96 320 184 Z" fill="${primary}" opacity="0.86" stroke="#FFFFFF" stroke-width="1.8" />
        <path d="M 320 200 Q 392 134 388 68 Q 342 96 320 184 Z" fill="${primary}" opacity="0.86" stroke="#FFFFFF" stroke-width="1.8" />
        <path d="M 320 196 Q 284 110 320 44 Q 356 110 320 196 Z" fill="#FFFFFF" opacity="0.96" />
        <!-- Healing core cross -->
        <path d="M 320 116 L 320 164 M 296 140 L 344 140" stroke="${primary}" stroke-width="6" stroke-linecap="round" />
      </g>
    `;
  } else {
    // Stellar Convergence (Ultimate)
    effectBody = `
      <!-- Outer concentric cosmic rings -->
      <ellipse cx="320" cy="236" rx="224" ry="54" fill="url(#${uid}-ground)" />
      <ellipse cx="320" cy="236" rx="210" ry="48" fill="none" stroke="${primary}" stroke-width="3.6" />
      <ellipse cx="320" cy="236" rx="160" ry="36" fill="none" stroke="${accent}" stroke-width="2.2" stroke-dasharray="28 14" />
      <ellipse cx="320" cy="140" rx="146" ry="38" transform="rotate(-14 320 140)" fill="none" stroke="${primary}" stroke-width="3" opacity="0.8" />
      <ellipse cx="320" cy="140" rx="146" ry="38" transform="rotate(14 320 140)" fill="none" stroke="${secondary}" stroke-width="3" opacity="0.8" />
      <!-- Descending celestial convergence beam -->
      <rect x="292" y="0" width="56" height="240" fill="url(#${uid}-pillar)" opacity="0.88" filter="url(#${uid}-glow)" />
      <rect x="311" y="0" width="18" height="240" fill="#FFFFFF" opacity="0.98" />
      <!-- Supernova star burst -->
      <path d="M 320 34 L 336 122 L 424 138 L 336 154 L 320 242 L 304 154 L 216 138 L 304 122 Z" fill="#FFFFFF" filter="url(#${uid}-glow)" />
      <path d="M 320 72 L 330 130 L 388 138 L 330 146 L 320 204 L 310 146 L 252 138 L 310 130 Z" fill="${accent}" />
    `;
  }

  // Dynamic particle density based on combined rarity
  const allSparkCoords: Array<[number, number, number]> = [
    [168, 92, 6],
    [452, 74, 7],
    [224, 214, 5],
    [418, 218, 5.5],
    [138, 166, 4.5],
    [514, 178, 6.2],
    [264, 52, 5.2],
    [388, 50, 5.4],
  ];
  const sparkCoords = allSparkCoords.slice(
    0,
    particleTier >= 5 ? 8 : particleTier === 4 ? 6 : particleTier === 3 ? 5 : 3
  );

  const particles = sparkCoords
    .map(
      ([cx, cy, r]) =>
        `<path d="M ${cx} ${cy - r} Q ${cx + r * 0.25} ${cy - r * 0.25} ${cx + r} ${cy} Q ${cx + r * 0.25} ${cy + r * 0.25} ${cx} ${cy + r} Q ${cx - r * 0.25} ${cy + r * 0.25} ${cx - r} ${cy} Q ${cx - r * 0.25} ${cy - r * 0.25} ${cx} ${cy - r} Z" fill="${accent}" />`
    )
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 300" width="640" height="300" fill="none">
    <defs>
      <linearGradient id="${uid}-beam" x1="0%" y1="50%" x2="100%" y2="50%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.95" />
        <stop offset="55%" stop-color="${primary}" stop-opacity="0.92" />
        <stop offset="100%" stop-color="${secondary}" stop-opacity="0.88" />
      </linearGradient>
      <linearGradient id="${uid}-pillar" x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.92" />
        <stop offset="50%" stop-color="${primary}" stop-opacity="0.84" />
        <stop offset="100%" stop-color="${secondary}" stop-opacity="0.18" />
      </linearGradient>
      <radialGradient id="${uid}-ground" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${primary}" stop-opacity="0.58" />
        <stop offset="65%" stop-color="${secondary}" stop-opacity="0.22" />
        <stop offset="100%" stop-color="${secondary}" stop-opacity="0" />
      </radialGradient>
      <filter id="${uid}-glow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="5" result="b" />
        <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    </defs>
    ${effectBody}
    <g filter="url(#${uid}-glow)">
      ${particles}
    </g>
  </svg>`;
}

export const AerisVfxLab: React.FC<AerisVfxLabProps> = ({ onNotify }) => {
  const [skinRarity, setSkinRarity] = useState<RarityId>('mythic');
  const [weaponRarity, setWeaponRarity] = useState<RarityId>('mythic');
  const [mode, setMode] = useState<VfxSourceMode>('combined');
  const [skillId, setSkillId] = useState<AerisVfxSkillId>('stellar_convergence');

  const isSetBonus = skinRarity === weaponRarity;
  const comboLabel = isSetBonus
    ? skinRarity === 'mythic'
      ? 'Full Set — Mythic Bonus'
      : `Themed Combo — ${RARITIES[skinRarity].name} Set`
    : 'Fashion Freedom — Mixed Combo';

  const vfxMarkup = useMemo(
    () => buildVfxSceneSvg(skillId, skinRarity, weaponRarity, mode, isSetBonus),
    [skillId, skinRarity, weaponRarity, mode, isSetBonus]
  );

  const handleDownloadVfx = async () => {
    const filename = `aeris_vfx_${skillId}_skin-${skinRarity}_wpn-${weaponRarity}_${mode}.png`;
    await downloadSvgAsPng(vfxMarkup, filename, 1280, 600);
    onNotify(`Downloaded ${filename}`);
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#f4f2fb]">
            Aeris — Skill Effect Combinator
          </h2>
          <p className="mt-1 text-sm text-[#a09bb8]">
            Combine any Skin and any Weapon, then toggle how skill VFX inherit color, shape, and particles.
          </p>
        </div>
        <button
          onClick={handleDownloadVfx}
          className="inline-flex items-center gap-2 rounded-lg border border-violet-300/25 bg-violet-500/15 px-4 py-2 text-xs font-medium text-violet-100 hover:bg-violet-500/25 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="h-3.5 w-3.5" />
          Export VFX PNG (1280×600)
        </button>
      </div>

      {/* Live VFX viewport */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 flex flex-col rounded-2xl border border-violet-300/12 bg-arena-violet overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-violet-300/10 px-5 py-3 text-xs">
            <div className="flex items-center gap-2 text-[#f4f2fb] font-medium">
              <Sparkles className="h-3.5 w-3.5 text-pink-300" />
              <span>{AERIS_VFX_SKILLS.find((s) => s.id === skillId)?.name}</span>
              <span className="text-[#8e88a8]" aria-hidden="true">·</span>
              <span className="text-[#c7c2df]">{comboLabel}</span>
            </div>
            <span className="text-[#a09bb8] font-mono tabular-nums">
              {mode === 'skin' ? 'Skin palette' : mode === 'weapon' ? 'Weapon motif' : 'Skin + Weapon blended'}
            </span>
          </div>

          <div className="flex-1 flex items-center justify-center p-6 min-h-[260px]">
            <SafeSvgCanvas
              markup={vfxMarkup}
              size="100%"
              height={260}
              label={`Aeris ${skillId} VFX preview`}
              className="max-w-[640px]"
            />
          </div>

          {/* Skill selector strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-violet-300/10 bg-[#0d0a1a]/65 divide-x divide-violet-300/10">
            {AERIS_VFX_SKILLS.map((s) => {
              const active = skillId === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => setSkillId(s.id)}
                  className={`px-3 py-3 text-left transition-colors cursor-pointer ${
                    active ? 'bg-violet-500/20 text-[#f4f2fb]' : 'text-[#a09bb8] hover:text-[#f4f2fb] hover:bg-white/5'
                  }`}
                >
                  <div className="text-[11px] text-[#8e88a8]">{s.slotLabel}</div>
                  <div className="text-xs font-semibold truncate">{s.name}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Controls column */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-5 rounded-2xl border border-violet-300/12 bg-[#110e20] p-5">
          {/* VFX Source mode */}
          <div>
            <div className="text-xs font-medium text-[#b9b4d0] mb-2">Skill Effect Source</div>
            <div className="grid grid-cols-3 gap-1 rounded-xl bg-[#0a0814] p-1 border border-violet-300/10">
              {([
                { id: 'skin', label: 'Skin-based' },
                { id: 'weapon', label: 'Weapon-based' },
                { id: 'combined', label: 'Combined' },
              ] as const).map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setMode(opt.id)}
                  className={`rounded-lg py-2 px-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    mode === opt.id
                      ? 'bg-violet-500/25 text-[#f4f2fb]'
                      : 'text-[#9e98b6] hover:text-[#f4f2fb]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-[#918ba8]">
              {mode === 'skin' && 'Skin defines overall color, particles, atmosphere, and cast animations.'}
              {mode === 'weapon' && 'Weapon defines main projectile silhouette, motif, and element trail.'}
              {mode === 'combined' && 'Skin sets theme & color while Weapon adds unique shapes and extra details (recommended).'}
            </p>
          </div>

          {/* Skin selector */}
          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-medium text-[#b9b4d0]">Equipped Skin</span>
              <span className="font-medium" style={{ color: RARITIES[skinRarity].textHex }}>
                {RARITIES[skinRarity].aerisPrimarySkin}
              </span>
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {RARITY_ORDER.map((r) => (
                <button
                  key={`skin-${r}`}
                  onClick={() => setSkinRarity(r)}
                  className={`flex flex-col items-center gap-1 rounded-lg border py-2 px-1 transition-colors cursor-pointer ${
                    skinRarity === r
                      ? 'border-violet-300/45 bg-violet-500/18 text-[#f4f2fb]'
                      : 'border-violet-300/10 bg-[#0b0916] text-[#9e98b6] hover:border-violet-300/25'
                  }`}
                >
                  <RarityBadgeIcon rarity={r} uid={`vfx-sb-${r}`} size={28} />
                  <span className="text-[11px] font-medium whitespace-nowrap">{RARITIES[r].name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Weapon selector */}
          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-medium text-[#b9b4d0]">Equipped Weapon</span>
              <span className="font-medium" style={{ color: RARITIES[weaponRarity].textHex }}>
                {RARITIES[weaponRarity].weaponName}
              </span>
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {RARITY_ORDER.map((r) => (
                <button
                  key={`wpn-${r}`}
                  onClick={() => setWeaponRarity(r)}
                  className={`flex flex-col items-center gap-1 rounded-lg border py-2 px-1 transition-colors cursor-pointer ${
                    weaponRarity === r
                      ? 'border-violet-300/45 bg-violet-500/18 text-[#f4f2fb]'
                      : 'border-violet-300/10 bg-[#0b0916] text-[#9e98b6] hover:border-violet-300/25'
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: RARITIES[r].primaryHex }}
                  />
                  <span className="text-[11px] font-medium whitespace-nowrap">{RARITIES[r].name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Set bonus rule summary */}
          <div className="border-t border-violet-300/10 pt-3 flex items-center justify-between gap-3 text-xs">
            <span className="text-[#9e98b6]">Set Bonus</span>
            <span className="font-medium text-[#f4f2fb]">
              {isSetBonus
                ? skinRarity === 'mythic'
                  ? 'Unlocked (Exclusive Finisher + Aura)'
                  : 'Unlocked (Enhanced Matching VFX)'
                : 'Equip matching tier to unlock'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
