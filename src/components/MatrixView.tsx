import React, { useState } from 'react';
import { Download, Eye, Layers, Pause, Play } from 'lucide-react';
import { RARITIES, RARITY_ORDER, SKILLS } from '../data/rarityData';
import { BackdropId, RarityId, SkillId } from '../types/rarity';
import { buildSkillSvgMarkup } from '../assets/raritySvg';
import { downloadSvgAsPng } from '../utils/exportPng';
import { RarityIcon, TierDivider, getBackdropClass } from './RarityIcon';

interface MatrixViewProps {
  backdrop: BackdropId;
  onBackdropChange: (b: BackdropId) => void;
  evolvedGlyph: boolean;
  onEvolvedGlyphChange: (v: boolean) => void;
  animated: boolean;
  onAnimatedChange: (v: boolean) => void;
  resolution: number;
  onInspect: (rarity: RarityId, skill: SkillId) => void;
  onNotify: (msg: string) => void;
}

const BACKDROP_OPTIONS: Array<{ id: BackdropId; label: string }> = [
  { id: 'checker-dark', label: 'Alpha Grid' },
  { id: 'arena-violet', label: 'Arena Violet' },
  { id: 'solid-dark', label: 'Dark' },
  { id: 'solid-light', label: 'Light' },
  { id: 'checker-light', label: 'Light Grid' },
  { id: 'alpha-mask', label: 'Alpha Mask' },
];

export const MatrixView: React.FC<MatrixViewProps> = ({
  backdrop,
  onBackdropChange,
  evolvedGlyph,
  onEvolvedGlyphChange,
  animated,
  onAnimatedChange,
  resolution,
  onInspect,
  onNotify,
}) => {
  const [showAllSkills, setShowAllSkills] = useState(true);
  const [showReference, setShowReference] = useState(false);

  const visibleSkills = showAllSkills ? SKILLS : SKILLS.filter((s) => s.inReferenceSheet);
  const isLightBackdrop = backdrop === 'solid-light' || backdrop === 'checker-light';

  const handleQuickDownload = async (
    e: React.MouseEvent,
    rarity: RarityId,
    skill: SkillId
  ) => {
    e.stopPropagation();
    const svg = buildSkillSvgMarkup({
      rarity,
      skill,
      uid: `dl-${rarity}-${skill}`,
      evolvedGlyph,
      animated: false,
    });
    const filename = `aeris_${skill}_${rarity}_${resolution}.png`;
    await downloadSvgAsPng(svg, filename, resolution, resolution);
    onNotify(`Downloaded transparent ${filename}`);
  };

  return (
    <div className="space-y-8">
      {/* Intro & toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#f4f2fb] [text-wrap:balance]">
            Aeris — Five-Tier Rarity UI System
          </h1>
          <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#a6a0be]">
            Transparent layered RGBA PNG skill icons across Default, Elite, Epic, Legendary, and Mythic.
            Click any icon to isolate its 7 layers, verify alpha transparency, or download individual PNGs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            onClick={() => setShowReference((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              showReference
                ? 'border-violet-300/45 bg-violet-500/20 text-[#f4f2fb]'
                : 'border-violet-300/15 bg-[#120f22] text-[#b9b4d0] hover:text-[#f4f2fb]'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            {showReference ? 'Hide Reference' : 'Compare Reference'}
          </button>

          <button
            onClick={() => onAnimatedChange(!animated)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-violet-300/15 bg-[#120f22] px-3 py-2 text-xs font-medium text-[#b9b4d0] hover:text-[#f4f2fb] transition-colors whitespace-nowrap cursor-pointer"
          >
            {animated ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {animated ? 'Pause Motion' : 'Play Motion'}
          </button>
        </div>
      </div>

      {/* Reference comparison panel */}
      {showReference && (
        <div className="rounded-2xl border border-violet-300/15 bg-[#110e20] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="text-xs font-semibold text-[#f4f2fb]">
              Original Visual Direction Reference
            </span>
            <span className="text-xs text-[#8e88a8]">
              Matched color hierarchy, orb beveling, star ornaments, and tier progression
            </span>
          </div>
          <img
            src={`${import.meta.env.BASE_URL}assets/aistudio/image_7e048f92.png`}
            alt="Elemental Arena original rarity reference sheet"
            className="w-full max-h-[340px] object-contain rounded-xl bg-[#120624]"
          />
        </div>
      )}

      {/* Control bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-violet-300/10 py-3">
        {/* Backdrop transparency verifier */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-[#8e88a8] mr-1">Preview Backdrop</span>
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#0d0a1a] p-1 border border-violet-300/10">
            {BACKDROP_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                onClick={() => onBackdropChange(opt.id)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  backdrop === opt.id
                    ? 'bg-violet-500/28 text-[#f4f2fb]'
                    : 'text-[#9e98b6] hover:text-[#f4f2fb]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Glyph mode & skill filter */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 rounded-lg bg-[#0d0a1a] p-1 border border-violet-300/10">
            <button
              onClick={() => onEvolvedGlyphChange(false)}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                !evolvedGlyph
                  ? 'bg-violet-500/28 text-[#f4f2fb]'
                  : 'text-[#9e98b6] hover:text-[#f4f2fb]'
              }`}
            >
              Reusable Base Glyph
            </button>
            <button
              onClick={() => onEvolvedGlyphChange(true)}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                evolvedGlyph
                  ? 'bg-violet-500/28 text-[#f4f2fb]'
                  : 'text-[#9e98b6] hover:text-[#f4f2fb]'
              }`}
            >
              Tier-Evolved
            </button>
          </div>

          <div className="flex items-center gap-1 rounded-lg bg-[#0d0a1a] p-1 border border-violet-300/10">
            <button
              onClick={() => setShowAllSkills(false)}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                !showAllSkills
                  ? 'bg-violet-500/28 text-[#f4f2fb]'
                  : 'text-[#9e98b6] hover:text-[#f4f2fb]'
              }`}
            >
              Core 3
            </button>
            <button
              onClick={() => setShowAllSkills(true)}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                showAllSkills
                  ? 'bg-violet-500/28 text-[#f4f2fb]'
                  : 'text-[#9e98b6] hover:text-[#f4f2fb]'
              }`}
            >
              All 6
            </button>
          </div>
        </div>
      </div>

      {/* Main 5-tier matrix canvas */}
      <div
        className={`rounded-2xl border border-violet-300/12 p-4 sm:p-7 overflow-x-auto transition-colors duration-200 ${getBackdropClass(
          backdrop
        )}`}
      >
        <div className="min-w-[820px]">
          {/* Column headers with authentic diamond divider flourishes */}
          <div className="grid grid-cols-[152px_repeat(5,minmax(0,1fr))] gap-4 items-end mb-6">
            <div className={`pb-2 text-xs font-medium ${isLightBackdrop ? 'text-slate-700' : 'text-[#a6a0be]'}`}>
              Skill Category
            </div>
            {RARITY_ORDER.map((rarityId) => {
              const r = RARITIES[rarityId];
              return (
                <div key={rarityId} className="flex flex-col items-center gap-1">
                  <span
                    className="font-display text-lg font-bold tracking-tight"
                    style={{
                      color: isLightBackdrop
                        ? rarityId === 'legendary'
                          ? '#b45309'
                          : rarityId === 'default'
                          ? '#5b21b6'
                          : rarityId === 'elite'
                          ? '#0369a1'
                          : rarityId === 'epic'
                          ? '#7e22ce'
                          : '#be185d'
                        : r.textHex,
                    }}
                  >
                    {r.name}
                  </span>
                  <TierDivider rarity={rarityId} uid={`hdr-${rarityId}`} />
                  <span
                    className={`text-[11px] tabular-nums ${
                      isLightBackdrop ? 'text-slate-600' : 'text-[#9e98b6]'
                    }`}
                  >
                    {r.primaryName} · {r.secondaryName}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Skill rows */}
          <div className="divide-y divide-violet-300/12">
            {visibleSkills.map((skill) => (
              <div
                key={skill.id}
                className="grid grid-cols-[152px_repeat(5,minmax(0,1fr))] gap-4 items-center py-5"
              >
                <div className="pr-2">
                  <div
                    className={`font-display text-sm font-semibold ${
                      isLightBackdrop ? 'text-slate-900' : 'text-[#f4f2fb]'
                    }`}
                  >
                    {skill.name}
                  </div>
                  <div
                    className={`mt-0.5 text-xs ${
                      isLightBackdrop ? 'text-slate-600' : 'text-[#9e98b6]'
                    }`}
                  >
                    {skill.category}
                    {skill.aerisSlot ? ` · ${skill.aerisSlot}` : ''}
                  </div>
                </div>

                {RARITY_ORDER.map((rarityId) => (
                  <div
                    key={`${skill.id}-${rarityId}`}
                    onClick={() => onInspect(rarityId, skill.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onInspect(rarityId, skill.id);
                      }
                    }}
                    className="group relative flex flex-col items-center justify-center rounded-xl py-2 transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-violet-400 cursor-pointer"
                  >
                    <RarityIcon
                      rarity={rarityId}
                      skill={skill.id}
                      uid={`mx-${rarityId}-${skill.id}`}
                      size={124}
                      evolvedGlyph={evolvedGlyph}
                      animated={animated}
                      alphaMask={backdrop === 'alpha-mask'}
                    />

                    {/* Subtle hover actions */}
                    <div className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150 absolute bottom-0 inset-x-0 flex items-center justify-center gap-1.5">
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#0e0b1a]/90 border border-violet-300/25 px-2 py-1 text-[10px] font-medium text-[#f4f2fb]">
                        <Layers className="h-2.5 w-2.5" />
                        Inspect
                      </span>
                      <button
                        onClick={(e) => handleQuickDownload(e, rarityId, skill.id)}
                        aria-label={`Download ${skill.name} ${RARITIES[rarityId].name} PNG`}
                        className="pointer-events-auto inline-flex items-center gap-1 rounded-md bg-violet-500/90 hover:bg-violet-400 px-2 py-1 text-[10px] font-medium text-white cursor-pointer"
                      >
                        <Download className="h-2.5 w-2.5" />
                        PNG
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Concise color & role guide row beneath matrix */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {RARITY_ORDER.map((rarityId) => {
          const r = RARITIES[rarityId];
          return (
            <div
              key={`spec-${rarityId}`}
              className="rounded-xl border border-violet-300/12 bg-[#110e20] p-4 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-semibold" style={{ color: r.textHex }}>
                    {r.name}
                  </span>
                  <span className="text-[11px] font-mono text-[#8e88a8] tabular-nums">
                    {r.zIndexLayers} layers
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#9e98b6]">
                  {r.summary}
                </p>
              </div>
              <div className="flex items-center gap-2 pt-2 border-t border-violet-300/10 font-mono text-[11px] text-[#c7c2df] tabular-nums">
                <span className="h-3 w-3 rounded-sm shrink-0" style={{ backgroundColor: r.primaryHex }} />
                <span>{r.primaryHex}</span>
                <span className="text-[#696285]">/</span>
                <span className="h-3 w-3 rounded-sm shrink-0" style={{ backgroundColor: r.secondaryHex }} />
                <span>{r.secondaryHex}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
