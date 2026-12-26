import React, { useEffect, useMemo, useState } from 'react';
import { Check, Download, Eye, EyeOff, RefreshCw } from 'lucide-react';
import { DEFAULT_LAYER_VISIBILITY, LAYER_DEFINITIONS, RARITIES, RARITY_ORDER, SKILLS } from '../data/rarityData';
import { BackdropId, LayerId, RarityId, SkillId, TransparencyReport } from '../types/rarity';
import { buildSkillSvgMarkup } from '../assets/raritySvg';
import { downloadSvgAsPng, verifySvgTransparency } from '../utils/exportPng';
import { RarityIcon, getBackdropClass } from './RarityIcon';

interface LayerStudioProps {
  selectedRarity: RarityId;
  selectedSkill: SkillId;
  onSelectRarity: (r: RarityId) => void;
  onSelectSkill: (s: SkillId) => void;
  backdrop: BackdropId;
  onBackdropChange: (b: BackdropId) => void;
  evolvedGlyph: boolean;
  onEvolvedGlyphChange: (v: boolean) => void;
  animated: boolean;
  resolution: number;
  onResolutionChange: (res: number) => void;
  onNotify: (msg: string) => void;
}

export const LayerStudio: React.FC<LayerStudioProps> = ({
  selectedRarity,
  selectedSkill,
  onSelectRarity,
  onSelectSkill,
  backdrop,
  onBackdropChange,
  evolvedGlyph,
  onEvolvedGlyphChange,
  animated,
  resolution,
  onResolutionChange,
  onNotify,
}) => {
  const [visibility, setVisibility] = useState<Record<LayerId, boolean>>(DEFAULT_LAYER_VISIBILITY);
  const [report, setReport] = useState<TransparencyReport | null>(null);
  const [checking, setChecking] = useState(false);

  const currentSvg = useMemo(
    () =>
      buildSkillSvgMarkup({
        rarity: selectedRarity,
        skill: selectedSkill,
        uid: `studio-${selectedRarity}-${selectedSkill}`,
        layers: visibility,
        evolvedGlyph,
        animated: false,
      }),
    [selectedRarity, selectedSkill, visibility, evolvedGlyph]
  );

  // Real alpha channel pixel verification whenever active asset changes
  useEffect(() => {
    let active = true;
    setChecking(true);
    verifySvgTransparency(currentSvg, resolution, resolution)
      .then((res) => {
        if (active) setReport(res);
      })
      .catch(() => {
        if (active) setReport(null);
      })
      .finally(() => {
        if (active) setChecking(false);
      });
    return () => {
      active = false;
    };
  }, [currentSvg, resolution]);

  const toggleLayer = (id: LayerId) => {
    setVisibility((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const soloLayer = (id: LayerId) => {
    setVisibility({
      outerGlow: id === 'outerGlow',
      frame: id === 'frame',
      ornaments: id === 'ornaments',
      artwork: id === 'artwork',
      particles: id === 'particles',
      selection: id === 'selection',
      hover: id === 'hover',
    });
  };

  const resetLayers = () => setVisibility(DEFAULT_LAYER_VISIBILITY);

  const handleDownloadComposite = async () => {
    const filename = `aeris_${selectedSkill}_${selectedRarity}_composite_${resolution}.png`;
    await downloadSvgAsPng(currentSvg, filename, resolution, resolution);
    onNotify(`Downloaded ${filename} (${report?.transparentPercent ?? 0}% transparent)`);
  };

  const handleDownloadLayer = async (layerId: LayerId) => {
    const only: Record<LayerId, boolean> = {
      outerGlow: false,
      frame: false,
      ornaments: false,
      artwork: false,
      particles: false,
      selection: false,
      hover: false,
    };
    only[layerId] = true;
    const svg = buildSkillSvgMarkup({
      rarity: selectedRarity,
      skill: selectedSkill,
      uid: `dl-lyr-${selectedRarity}-${selectedSkill}-${layerId}`,
      layers: only,
      evolvedGlyph,
      animated: false,
    });
    const filename = `aeris_${selectedRarity}_${layerId}_${resolution}.png`;
    await downloadSvgAsPng(svg, filename, resolution, resolution);
    onNotify(`Exported isolated layer: ${filename}`);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#f4f2fb]">
            Layered Asset Studio
          </h1>
          <p className="mt-1 text-sm text-[#a09bb8]">
            Toggle, solo, verify genuine alpha transparency, and export any of the 7 reusable layers as RGBA PNGs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg bg-[#0d0a1a] p-1 border border-violet-300/10">
            {[256, 512, 1024].map((res) => (
              <button
                key={res}
                onClick={() => onResolutionChange(res)}
                className={`rounded-md px-2.5 py-1.5 font-mono text-xs font-medium tabular-nums transition-colors cursor-pointer ${
                  resolution === res
                    ? 'bg-violet-500/28 text-[#f4f2fb]'
                    : 'text-[#9e98b6] hover:text-[#f4f2fb]'
                }`}
              >
                {res}px
              </button>
            ))}
          </div>

          <button
            onClick={handleDownloadComposite}
            className="inline-flex items-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 px-4 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Export Composite PNG
          </button>
        </div>
      </div>

      {/* Main split workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Preview stage */}
        <div className="lg:col-span-7 flex flex-col rounded-2xl border border-violet-300/12 bg-[#110e20] overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-violet-300/10 px-5 py-3">
            <div className="text-xs font-medium text-[#f4f2fb]">
              <span style={{ color: RARITIES[selectedRarity].textHex }}>{RARITIES[selectedRarity].name}</span>
              <span className="mx-2 text-[#6e678a]">·</span>
              <span>{SKILLS.find((s) => s.id === selectedSkill)?.name}</span>
            </div>

            <div className="flex flex-wrap items-center gap-1">
              {([
                { id: 'checker-dark', label: 'Grid' },
                { id: 'solid-dark', label: 'Dark' },
                { id: 'solid-light', label: 'Light' },
                { id: 'arena-violet', label: 'Arena' },
                { id: 'alpha-mask', label: 'Alpha' },
              ] as const).map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => onBackdropChange(opt.id)}
                  className={`rounded-md px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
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

          <div
            className={`flex-1 flex items-center justify-center p-10 min-h-[340px] transition-colors duration-200 ${getBackdropClass(
              backdrop
            )}`}
          >
            <RarityIcon
              rarity={selectedRarity}
              skill={selectedSkill}
              uid={`stage-${selectedRarity}-${selectedSkill}`}
              size={280}
              layers={visibility}
              evolvedGlyph={evolvedGlyph}
              animated={animated}
              alphaMask={backdrop === 'alpha-mask'}
            />
          </div>

          {/* Live Alpha Verification strip (real ImageData measurements!) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-violet-300/10 bg-[#0c0a17] divide-x divide-violet-300/10 text-xs">
            <div className="p-3.5">
              <div className="text-[11px] text-[#8e88a8]">Alpha Channel</div>
              <div className="mt-0.5 flex items-center gap-1.5 font-medium text-[#f4f2fb] tabular-nums">
                {checking ? (
                  <RefreshCw className="h-3 w-3 animate-spin text-violet-300" />
                ) : report?.passed ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : null}
                <span>{report?.passed ? 'RGBA Verified' : checking ? 'Scanning...' : 'Check'}</span>
              </div>
            </div>
            <div className="p-3.5">
              <div className="text-[11px] text-[#8e88a8]">Transparent Area</div>
              <div className="mt-0.5 font-mono font-medium text-[#f4f2fb] tabular-nums">
                {report ? `${report.transparentPercent.toFixed(1)}%` : '—'}
              </div>
            </div>
            <div className="p-3.5">
              <div className="text-[11px] text-[#8e88a8]">Corner Alpha</div>
              <div className="mt-0.5 font-mono font-medium text-[#f4f2fb] tabular-nums">
                {report ? `[${report.cornerAlphaValues.join(', ')}] / 255` : '—'}
              </div>
            </div>
            <div className="p-3.5">
              <div className="text-[11px] text-[#8e88a8]">PNG File Size</div>
              <div className="mt-0.5 font-mono font-medium text-[#f4f2fb] tabular-nums">
                {report ? `${(report.byteSize / 1024).toFixed(1)} KB` : '—'}
              </div>
            </div>
          </div>
        </div>

        {/* Layer stack panel */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          {/* Quick rarity & skill selectors */}
          <div className="rounded-2xl border border-violet-300/12 bg-[#110e20] p-4 space-y-4">
            <div>
              <div className="text-xs font-medium text-[#9e98b6] mb-2">Rarity Tier</div>
              <div className="grid grid-cols-5 gap-1">
                {RARITY_ORDER.map((r) => (
                  <button
                    key={r}
                    onClick={() => onSelectRarity(r)}
                    className={`rounded-lg py-1.5 px-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                      selectedRarity === r
                        ? 'bg-violet-500/25 text-[#f4f2fb] border border-violet-300/40'
                        : 'bg-[#0b0916] text-[#9e98b6] border border-violet-300/10 hover:text-[#f4f2fb]'
                    }`}
                    style={selectedRarity === r ? { color: RARITIES[r].textHex } : undefined}
                  >
                    {RARITIES[r].name}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex-1 min-w-[160px]">
                <label htmlFor="skill-select" className="block text-xs font-medium text-[#9e98b6] mb-1.5">
                  Central Skill Glyph
                </label>
                <select
                  id="skill-select"
                  value={selectedSkill}
                  onChange={(e) => onSelectSkill(e.target.value as SkillId)}
                  className="w-full rounded-lg border border-violet-300/15 bg-[#0b0916] px-3 py-2 text-xs font-medium text-[#f4f2fb] focus:outline-2 focus:outline-violet-400"
                >
                  {SKILLS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.category})
                    </option>
                  ))}
                </select>
              </div>
              <div className="pt-5">
                <button
                  onClick={() => onEvolvedGlyphChange(!evolvedGlyph)}
                  className="rounded-lg border border-violet-300/15 bg-[#0b0916] px-3 py-2 text-xs font-medium text-[#c7c2df] hover:text-[#f4f2fb] whitespace-nowrap cursor-pointer"
                >
                  {evolvedGlyph ? 'Mode: Evolved' : 'Mode: Base Reusable'}
                </button>
              </div>
            </div>
          </div>

          {/* 7 separated layer controls */}
          <div className="flex-1 rounded-2xl border border-violet-300/12 bg-[#110e20] p-4 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display text-sm font-semibold text-[#f4f2fb]">
                Layer Stack (7 Reusable Layers)
              </h2>
              <button
                onClick={resetLayers}
                className="text-xs font-medium text-violet-300 hover:text-violet-200 cursor-pointer"
              >
                Reset
              </button>
            </div>

            <div className="divide-y divide-violet-300/10 flex-1">
              {LAYER_DEFINITIONS.map((layer) => {
                const enabled = visibility[layer.id];
                return (
                  <div key={layer.id} className="flex items-center justify-between gap-3 py-2.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <button
                        onClick={() => toggleLayer(layer.id)}
                        aria-label={`Toggle ${layer.name}`}
                        className={`flex h-7 w-7 items-center justify-center rounded-md border shrink-0 transition-colors cursor-pointer ${
                          enabled
                            ? 'border-violet-300/35 bg-violet-500/20 text-[#f4f2fb]'
                            : 'border-violet-300/10 bg-[#0b0916] text-[#6d6687]'
                        }`}
                      >
                        {enabled ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                      </button>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#f4f2fb]">
                          <span className="truncate">{layer.name}</span>
                          <span className="font-mono text-[10px] font-normal text-[#8e88a8] tabular-nums">
                            Z{layer.zIndex}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#8e88a8] truncate">{layer.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => soloLayer(layer.id)}
                        className="rounded-md px-2 py-1 text-[11px] font-medium text-[#a6a0be] hover:bg-white/5 hover:text-[#f4f2fb] cursor-pointer"
                      >
                        Solo
                      </button>
                      <button
                        onClick={() => handleDownloadLayer(layer.id)}
                        aria-label={`Download ${layer.name} PNG`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-violet-300/15 text-[#c7c2df] hover:bg-violet-500/25 hover:text-white cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Separated layer strip preview */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-[#f4f2fb]">
            Separated Layers Breakdown — {RARITIES[selectedRarity].name}
          </h2>
          <span className="text-xs text-[#8e88a8]">Click any layer card to export standalone transparent PNG</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {LAYER_DEFINITIONS.map((layer) => {
            const only: Record<LayerId, boolean> = {
              outerGlow: false,
              frame: false,
              ornaments: false,
              artwork: false,
              particles: false,
              selection: false,
              hover: false,
            };
            only[layer.id] = true;
            return (
              <button
                key={`strip-${layer.id}`}
                onClick={() => handleDownloadLayer(layer.id)}
                className="group rounded-xl border border-violet-300/12 bg-[#110e20] p-2.5 text-left hover:border-violet-300/35 transition-colors cursor-pointer"
              >
                <div className={`aspect-square rounded-lg flex items-center justify-center ${getBackdropClass(backdrop)}`}>
                  <RarityIcon
                    rarity={selectedRarity}
                    skill={selectedSkill}
                    uid={`strip-${selectedRarity}-${selectedSkill}-${layer.id}`}
                    size={96}
                    layers={only}
                    evolvedGlyph={evolvedGlyph}
                    animated={false}
                    alphaMask={backdrop === 'alpha-mask'}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between gap-1">
                  <span className="text-[11px] font-medium text-[#f4f2fb] truncate">{layer.name}</span>
                  <Download className="h-3 w-3 text-[#8e88a8] group-hover:text-violet-300 shrink-0" />
                </div>
                <div className="text-[10px] font-mono text-[#8e88a8] tabular-nums">
                  ZIndex {layer.zIndex}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
