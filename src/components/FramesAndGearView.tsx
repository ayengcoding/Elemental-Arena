import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { AERIS_EXTRA_SKINS, RARITIES, RARITY_ORDER, SKILLS } from '../data/rarityData';
import { BackdropId, RarityId, SkillId } from '../types/rarity';
import {
  buildEmptyFrameSvgMarkup,
  buildPortraitFrameSvgMarkup,
  buildRarityBadgeSvgMarkup,
  buildStandaloneGlyphSvgMarkup,
  buildTierDividerSvgMarkup,
  buildWeaponSvgMarkup,
} from '../assets/raritySvg';
import { downloadSvgAsPng } from '../utils/exportPng';
import {
  EmptyFrameIcon,
  PortraitFrameIcon,
  RarityBadgeIcon,
  StandaloneGlyphIcon,
  TierDivider,
  WeaponIcon,
  getBackdropClass,
} from './RarityIcon';
import { AerisVfxLab } from './AerisVfxLab';

interface FramesAndGearViewProps {
  backdrop: BackdropId;
  onBackdropChange: (b: BackdropId) => void;
  resolution: number;
  animated: boolean;
  onNotify: (msg: string) => void;
}

export const FramesAndGearView: React.FC<FramesAndGearViewProps> = ({
  backdrop,
  onBackdropChange,
  resolution,
  animated,
  onNotify,
}) => {
  const [showSampleSilhouette, setShowSampleSilhouette] = useState(true);

  const handleDownloadFrame = async (r: RarityId) => {
    const svg = buildEmptyFrameSvgMarkup(r, `dl-ef-${r}`);
    const name = `frame_${r}_empty_${resolution}.png`;
    await downloadSvgAsPng(svg, name, resolution, resolution);
    onNotify(`Downloaded ${name}`);
  };

  const handleDownloadGlyph = async (s: SkillId) => {
    const svg = buildStandaloneGlyphSvgMarkup(s, `dl-gl-${s}`);
    const name = `glyph_${s}_white_${resolution}.png`;
    await downloadSvgAsPng(svg, name, resolution, resolution);
    onNotify(`Downloaded ${name}`);
  };

  const handleDownloadWeapon = async (r: RarityId) => {
    const svg = buildWeaponSvgMarkup(r, `dl-wp-${r}`);
    const slug = RARITIES[r].weaponName.toLowerCase().replace(/[^a-z0-9]+/g, '_');
    const name = `aeris_${r}_${slug}_${resolution}.png`;
    await downloadSvgAsPng(svg, name, resolution, resolution);
    onNotify(`Downloaded ${name}`);
  };

  const handleDownloadBadge = async (r: RarityId) => {
    const svg = buildRarityBadgeSvgMarkup(r, `dl-bd-${r}`);
    const name = `badge_${r}_${resolution}.png`;
    await downloadSvgAsPng(svg, name, resolution, resolution);
    onNotify(`Downloaded ${name}`);
  };

  const handleDownloadPortrait = async (r: RarityId) => {
    const svg = buildPortraitFrameSvgMarkup(r, `dl-pf-${r}`);
    const h = Math.round((resolution * 4) / 3);
    const name = `aeris_skin_frame_${r}_${resolution}x${h}.png`;
    await downloadSvgAsPng(svg, name, resolution, h);
    onNotify(`Downloaded ${name}`);
  };

  const handleDownloadDivider = async (r: RarityId) => {
    const svg = buildTierDividerSvgMarkup(r, `dl-dv-${r}`);
    const name = `divider_${r}.png`;
    await downloadSvgAsPng(svg, name, 440, 56);
    onNotify(`Downloaded ${name}`);
  };

  return (
    <div className="space-y-12">
      {/* Header + quick backdrop switcher */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#f4f2fb]">
            Aeris — Frames, Weapons & Effect Skills
          </h1>
          <p className="mt-1 text-sm text-[#a09bb8]">
            Reusable empty frames, standalone white skill glyphs, official rarity crests, Aeris's five tiered weapons, hollow 3:4 skin portrait frames, and an interactive VFX combinator.
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-[#0d0a1a] p-1 border border-violet-300/10">
          {([
            { id: 'checker-dark', label: 'Alpha Grid' },
            { id: 'arena-violet', label: 'Arena' },
            { id: 'solid-light', label: 'Light' },
          ] as const).map((opt) => (
            <button
              key={opt.id}
              onClick={() => onBackdropChange(opt.id)}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                backdrop === opt.id ? 'bg-violet-500/28 text-[#f4f2fb]' : 'text-[#9e98b6] hover:text-[#f4f2fb]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Aeris Skill Effect Combinator */}
      <AerisVfxLab onNotify={onNotify} />

      {/* Aeris's 5 Unique Weapons */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#f4f2fb]">
            Aeris — Weapons (5 Unique Transparent Icons)
          </h2>
          <p className="mt-1 text-sm text-[#a09bb8]">
            Separate equipment silhouettes with transparent RGBA backgrounds — never recolored copies of the default staff.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {RARITY_ORDER.map((r) => {
            const p = RARITIES[r];
            return (
              <div
                key={`wpn-${r}`}
                className="flex flex-col rounded-2xl border border-violet-300/12 bg-[#110e20] overflow-hidden"
              >
                <div className={`aspect-square flex items-center justify-center p-4 ${getBackdropClass(backdrop)}`}>
                  <WeaponIcon rarity={r} uid={`wpn-ic-${r}`} size={160} alphaMask={backdrop === 'alpha-mask'} />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold" style={{ color: p.textHex }}>
                      {p.name}
                    </div>
                    <div className="font-display text-sm font-bold text-[#f4f2fb] mt-0.5">
                      {p.weaponName}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#9e98b6]">
                      {p.weaponConcept}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDownloadWeapon(r)}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-violet-300/15 bg-[#0b0916] py-2 text-xs font-medium text-[#e6e2f8] hover:bg-violet-500/20 transition-colors cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download PNG
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Official Rarity Crest Badges & Tier Dividers */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#f4f2fb]">
            Official Rarity Crest Badges & Dividers
          </h2>
          <p className="mt-1 text-sm text-[#a09bb8]">
            Consistent emblem silhouettes used across Aeris's skin cards, inventory labels, weapons, and reward headers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {RARITY_ORDER.map((r) => {
            const p = RARITIES[r];
            return (
              <div
                key={`bdg-${r}`}
                className="rounded-2xl border border-violet-300/12 bg-[#110e20] p-4 flex flex-col items-center text-center gap-3"
              >
                <div className={`w-full rounded-xl py-4 flex flex-col items-center gap-2 ${getBackdropClass(backdrop)}`}>
                  <RarityBadgeIcon rarity={r} uid={`bdg-ic-${r}`} size={76} />
                  <TierDivider rarity={r} uid={`dv-ic-${r}`} width="82%" />
                </div>
                <div>
                  <div className="text-xs font-semibold" style={{ color: p.textHex }}>
                    {p.name}
                  </div>
                  <div className="text-[11px] text-[#9e98b6] mt-0.5">{p.badgeShape}</div>
                </div>
                <div className="w-full grid grid-cols-2 gap-1.5">
                  <button
                    onClick={() => handleDownloadBadge(r)}
                    className="rounded-md border border-violet-300/15 bg-[#0b0916] py-1.5 text-[11px] font-medium text-[#d8d3ec] hover:bg-violet-500/20 cursor-pointer"
                  >
                    Badge PNG
                  </button>
                  <button
                    onClick={() => handleDownloadDivider(r)}
                    className="rounded-md border border-violet-300/15 bg-[#0b0916] py-1.5 text-[11px] font-medium text-[#d8d3ec] hover:bg-violet-500/20 cursor-pointer"
                  >
                    Divider PNG
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reusable Empty Frames + Standalone Skill Glyphs */}
      <section className="space-y-6">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#f4f2fb]">
            Reusable Empty Frames & Standalone Glyphs
          </h2>
          <p className="mt-1 text-sm text-[#a09bb8]">
            Pair any one white transparent skill glyph with all five empty rarity frames — zero duplicate artwork files required in Roblox.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {RARITY_ORDER.map((r) => (
            <button
              key={`ef-${r}`}
              onClick={() => handleDownloadFrame(r)}
              className="group rounded-2xl border border-violet-300/12 bg-[#110e20] p-3 hover:border-violet-300/35 transition-colors cursor-pointer"
            >
              <div className={`aspect-square rounded-xl flex items-center justify-center ${getBackdropClass(backdrop)}`}>
                <EmptyFrameIcon rarity={r} uid={`ef-ic-${r}`} size={132} animated={animated} />
              </div>
              <div className="mt-2.5 flex items-center justify-between px-1">
                <span className="text-xs font-semibold" style={{ color: RARITIES[r].textHex }}>
                  {RARITIES[r].name} Frame
                </span>
                <Download className="h-3.5 w-3.5 text-[#8e88a8] group-hover:text-violet-300" />
              </div>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {SKILLS.map((s) => (
            <button
              key={`gl-${s.id}`}
              onClick={() => handleDownloadGlyph(s.id)}
              className="group rounded-xl border border-violet-300/12 bg-[#110e20] p-3 hover:border-violet-300/35 transition-colors cursor-pointer"
            >
              <div className={`aspect-square rounded-lg flex items-center justify-center ${getBackdropClass(backdrop)}`}>
                <StandaloneGlyphIcon skill={s.id} uid={`gl-ic-${s.id}`} size={76} />
              </div>
              <div className="mt-2 flex items-center justify-between gap-1">
                <span className="text-xs font-medium text-[#f4f2fb] truncate">{s.name}</span>
                <Download className="h-3 w-3 text-[#8e88a8] group-hover:text-violet-300 shrink-0" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Aeris Skin Portrait Frames (3:4 hollow window) */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#f4f2fb]">
              Aeris — Character Skin Portrait Frames (3:4)
            </h2>
            <p className="mt-1 text-sm text-[#a09bb8]">
              Hollow ornamental frames with 100% transparent center cutouts for Roblox ViewportFrame character renders.
            </p>
          </div>
          <button
            onClick={() => setShowSampleSilhouette((v) => !v)}
            className="rounded-lg border border-violet-300/15 bg-[#120f22] px-3 py-1.5 text-xs font-medium text-[#c7c2df] hover:text-[#f4f2fb] cursor-pointer"
          >
            {showSampleSilhouette ? 'Hide Placeholder Silhouette' : 'Show Viewport Preview'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {RARITY_ORDER.map((r) => {
            const p = RARITIES[r];
            return (
              <div
                key={`pf-${r}`}
                className="flex flex-col rounded-2xl border border-violet-300/12 bg-[#110e20] overflow-hidden"
              >
                <div className={`relative flex items-center justify-center p-4 ${getBackdropClass(backdrop)}`}>
                  {showSampleSilhouette && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-[19%_18%] rounded-xl flex flex-col items-center justify-end pb-3 overflow-hidden opacity-25"
                    >
                      <div className="h-12 w-12 rounded-full bg-current mb-2" style={{ color: p.primaryHex }} />
                      <div className="h-24 w-20 rounded-t-full bg-current" style={{ color: p.primaryHex }} />
                    </div>
                  )}
                  <PortraitFrameIcon
                    rarity={r}
                    uid={`pf-ic-${r}`}
                    width={174}
                    height={232}
                    alphaMask={backdrop === 'alpha-mask'}
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold" style={{ color: p.textHex }}>{p.name}</span>
                      <span className="text-[11px] font-mono text-[#8e88a8]">3:4 RGBA</span>
                    </div>
                    <div className="font-display text-sm font-bold text-[#f4f2fb] mt-0.5">
                      {p.aerisPrimarySkin}
                    </div>
                    <div className="mt-1 text-[11px] text-[#9e98b6]">
                      Variants: {p.aerisSkinVariants.join(' · ')}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#8e88a8]">
                      {p.skinGuidance}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDownloadPortrait(r)}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-violet-300/15 bg-[#0b0916] py-2 text-xs font-medium text-[#e6e2f8] hover:bg-violet-500/20 transition-colors cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download Frame
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Event / Seasonal / Limited Skin Ideas strip */}
        <div className="rounded-2xl border border-violet-300/12 bg-[#110e20] p-5">
          <div className="text-sm font-display font-semibold text-[#f4f2fb] mb-3">
            Additional Aeris Skin Concepts (Event & Seasonal)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-violet-300/10">
            {AERIS_EXTRA_SKINS.map((sk) => (
              <div key={sk.name} className="pt-3 sm:pt-0 sm:pl-4 first:pl-0 first:pt-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#f4f2fb]">{sk.name}</span>
                  <span className="text-[11px] font-medium" style={{ color: sk.accent }}>
                    {sk.tag}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#9e98b6]">{sk.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
