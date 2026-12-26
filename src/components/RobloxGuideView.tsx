import React, { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import {
  LAYER_DEFINITIONS,
  RARITIES,
  RARITY_ORDER,
  hexToRgbString,
  hexToRobloxColor3,
} from '../data/rarityData';
import { generateRarityThemeLua, generateSkillSlotControllerLua } from '../utils/robloxCode';
import { triggerDownload } from '../utils/exportPng';

interface RobloxGuideViewProps {
  onNotify: (msg: string) => void;
}

const TRANSPARENCY_CHECKLIST = [
  'RGBA PNG output with genuine alpha channel — zero solid purple, black, or white fill.',
  'Corner pixels verified at alpha = 0/255 via real canvas pixel inspection.',
  'Radial outer glows decay organically to 0% alpha before reaching canvas boundaries.',
  'No baked checkerboard grid, no rectangular bloom box, and no watermark graphics.',
  'Previewed on Dark, Light, Alpha Grid, and Alpha Mask views for clean anti-aliased edges.',
  'Cooldown overlays, lock icons, hover glows, and countdown timers kept in native Roblox UI.',
];

export const RobloxGuideView: React.FC<RobloxGuideViewProps> = ({ onNotify }) => {
  const [activeFile, setActiveFile] = useState<'theme' | 'controller'>('theme');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const code =
    activeFile === 'theme' ? generateRarityThemeLua() : generateSkillSlotControllerLua();
  const filename =
    activeFile === 'theme' ? 'RarityTheme.lua' : 'SkillSlotController.lua';

  const copyText = async (text: string, id: string, label: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    onNotify(`Copied ${label}`);
    window.setTimeout(() => setCopiedId(null), 1600);
  };

  const downloadLua = () => {
    triggerDownload(new Blob([code], { type: 'text/plain;charset=utf-8' }), filename);
    onNotify(`Downloaded ${filename}`);
  };

  return (
    <div className="space-y-10">
      <div className="max-w-2xl">
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#f4f2fb]">
          Color Hierarchy & Roblox Implementation
        </h1>
        <p className="mt-1 text-sm text-[#a09bb8]">
          Official five-tier palette tokens, ZIndex layering spec, transparency verification checklist, and ready-to-drop Luau modules.
        </p>
      </div>

      {/* Official Color & Hierarchy Table */}
      <section className="rounded-2xl border border-violet-300/12 bg-[#110e20] overflow-x-auto">
        <div className="min-w-[780px]">
          <div className="grid grid-cols-[120px_180px_180px_210px_1fr] gap-4 border-b border-violet-300/10 px-5 py-3 text-xs font-semibold text-[#b9b4d0]">
            <div>Rarity</div>
            <div>Primary Color</div>
            <div>Secondary Color</div>
            <div>Roblox Color3</div>
            <div>Animation & Motion</div>
          </div>

          <div className="divide-y divide-violet-300/10">
            {RARITY_ORDER.map((id) => {
              const r = RARITIES[id];
              const luaColor = hexToRobloxColor3(r.primaryHex);
              return (
                <div
                  key={id}
                  className="grid grid-cols-[120px_180px_180px_210px_1fr] gap-4 items-center px-5 py-3.5 text-xs"
                >
                  <div>
                    <div className="font-display font-bold text-sm" style={{ color: r.textHex }}>
                      {r.name}
                    </div>
                    <div className="text-[11px] text-[#8e88a8]">{r.tierLabel}</div>
                  </div>

                  <button
                    onClick={() => copyText(r.primaryHex, `${id}-pri`, `${r.name} Primary Hex`)}
                    className="flex items-center gap-2.5 text-left group cursor-pointer"
                  >
                    <span
                      className="h-6 w-6 rounded-md border border-white/15 shrink-0"
                      style={{ backgroundColor: r.primaryHex }}
                    />
                    <div>
                      <div className="font-medium text-[#f4f2fb] group-hover:text-violet-300">
                        {r.primaryName}
                      </div>
                      <div className="font-mono text-[11px] text-[#9e98b6] tabular-nums">
                        {r.primaryHex} · {hexToRgbString(r.primaryHex)}
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => copyText(r.secondaryHex, `${id}-sec`, `${r.name} Secondary Hex`)}
                    className="flex items-center gap-2.5 text-left group cursor-pointer"
                  >
                    <span
                      className="h-6 w-6 rounded-md border border-white/15 shrink-0"
                      style={{ backgroundColor: r.secondaryHex }}
                    />
                    <div>
                      <div className="font-medium text-[#f4f2fb] group-hover:text-violet-300">
                        {r.secondaryName}
                      </div>
                      <div className="font-mono text-[11px] text-[#9e98b6] tabular-nums">
                        {r.secondaryHex}
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => copyText(luaColor, `${id}-lua`, `${r.name} Color3`)}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#d4cff0] hover:text-white cursor-pointer tabular-nums"
                  >
                    <span className="truncate">{luaColor}</span>
                    {copiedId === `${id}-lua` ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                    ) : (
                      <Copy className="h-3 w-3 text-[#7a7394] shrink-0" />
                    )}
                  </button>

                  <div className="text-[#9e98b6] leading-snug">{r.animationNotes}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Layer ZIndex Stack + Transparency Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl border border-violet-300/12 bg-[#110e20] p-5">
          <h2 className="font-display text-lg font-semibold text-[#f4f2fb] mb-4">
            Roblox Layer Stack (ZIndex Hierarchy)
          </h2>
          <div className="divide-y divide-violet-300/10">
            {LAYER_DEFINITIONS.map((l) => (
              <div key={l.id} className="flex items-start justify-between gap-4 py-2.5 text-xs">
                <div className="flex items-start gap-3">
                  <span className="font-mono text-[11px] font-semibold text-violet-300 tabular-nums w-8 shrink-0 pt-0.5">
                    Z{l.zIndex}
                  </span>
                  <div>
                    <div className="font-semibold text-[#f4f2fb]">{l.name}</div>
                    <div className="text-[#9e98b6] mt-0.5">{l.reusableRule}</div>
                  </div>
                </div>
                <span className="text-[11px] text-[#b9b4d0] whitespace-nowrap shrink-0">
                  {l.bakedInPng ? 'Transparent PNG' : 'Native UI Overlay'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-violet-300/12 bg-[#110e20] p-5">
          <h2 className="font-display text-lg font-semibold text-[#f4f2fb] mb-4">
            Transparency Verification Checklist
          </h2>
          <ul className="space-y-3 text-xs leading-relaxed text-[#b9b4d0]">
            {TRANSPARENCY_CHECKLIST.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Luau Code Viewer */}
      <section className="rounded-2xl border border-violet-300/12 bg-[#0d0a1a] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-violet-300/10 px-4 py-3 bg-[#110e20]">
          <div className="flex items-center gap-1 rounded-lg bg-[#0b0916] p-1 border border-violet-300/10">
            <button
              onClick={() => setActiveFile('theme')}
              className={`rounded-md px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                activeFile === 'theme'
                  ? 'bg-violet-500/25 text-[#f4f2fb]'
                  : 'text-[#9e98b6] hover:text-[#f4f2fb]'
              }`}
            >
              RarityTheme.lua
            </button>
            <button
              onClick={() => setActiveFile('controller')}
              className={`rounded-md px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                activeFile === 'controller'
                  ? 'bg-violet-500/25 text-[#f4f2fb]'
                  : 'text-[#9e98b6] hover:text-[#f4f2fb]'
              }`}
            >
              SkillSlotController.lua
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => copyText(code, 'code', filename)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-violet-300/20 bg-[#0b0916] px-3 py-1.5 text-xs font-medium text-[#e6e2f8] hover:bg-violet-500/20 cursor-pointer"
            >
              {copiedId === 'code' ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              Copy Luau
            </button>
            <button
              onClick={downloadLua}
              className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Download .lua
            </button>
          </div>
        </div>

        <pre className="p-5 overflow-x-auto font-mono text-[12px] leading-relaxed text-[#dfd9f7] max-h-[520px]">
          <code>{code}</code>
        </pre>
      </section>
    </div>
  );
};
