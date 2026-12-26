import React, { useMemo, useState } from 'react';
import JSZip from 'jszip';
import { Check, Copy, Download, Eye, Loader2 } from 'lucide-react';
import { BackdropId } from '../types/rarity';
import { triggerDownload } from '../utils/exportPng';
import { getBackdropClass } from './RarityIcon';

interface MonstersViewProps {
  backdrop: BackdropId;
  onBackdropChange: (b: BackdropId) => void;
  onNotify: (msg: string) => void;
}

type ElementType =
  | 'Water'
  | 'Fire'
  | 'Ice'
  | 'Earth'
  | 'Lightning'
  | 'Wind'
  | 'Beast'
  | 'Nature'
  | 'Dark'
  | 'Light';

interface MonsterSpec {
  id: string;
  name: string;
  element: ElementType;
  minLevel: number;
  maxLevel: number;
  filename: string;
}

const ELEMENT_COLORS: Record<ElementType, string> = {
  Water: 'text-sky-300',
  Fire: 'text-orange-300',
  Ice: 'text-cyan-200',
  Earth: 'text-amber-300',
  Lightning: 'text-violet-300',
  Wind: 'text-emerald-300',
  Beast: 'text-stone-300',
  Nature: 'text-lime-300',
  Dark: 'text-fuchsia-300',
  Light: 'text-yellow-200',
};

const MONSTERS: MonsterSpec[] = [
  // Row 1 (Lv. 1–5)
  { id: 'aquamote', name: 'Aquamote', element: 'Water', minLevel: 1, maxLevel: 5, filename: 'aquamote.png' },
  { id: 'embermote', name: 'Embermote', element: 'Fire', minLevel: 1, maxLevel: 5, filename: 'embermote.png' },
  { id: 'glacimote', name: 'Glacimote', element: 'Ice', minLevel: 1, maxLevel: 5, filename: 'glacimote.png' },
  { id: 'terramote', name: 'Terramote', element: 'Earth', minLevel: 1, maxLevel: 5, filename: 'terramote.png' },
  { id: 'voltling', name: 'Voltling', element: 'Lightning', minLevel: 1, maxLevel: 5, filename: 'voltling.png' },
  { id: 'breezemote', name: 'Breezemote', element: 'Wind', minLevel: 1, maxLevel: 5, filename: 'breezemote.png' },
  // Row 2 (Lv. 3–10)
  { id: 'thornboar', name: 'Thornboar', element: 'Beast', minLevel: 3, maxLevel: 8, filename: 'thornboar.png' },
  { id: 'frostfang_pup', name: 'Frostfang Pup', element: 'Ice', minLevel: 5, maxLevel: 10, filename: 'frostfang_pup.png' },
  { id: 'sporekin', name: 'Sporekin', element: 'Nature', minLevel: 3, maxLevel: 8, filename: 'sporekin.png' },
  { id: 'verdling', name: 'Verdling', element: 'Nature', minLevel: 3, maxLevel: 8, filename: 'verdling.png' },
  { id: 'crystal_drakelet', name: 'Crystal Drakelet', element: 'Earth', minLevel: 5, maxLevel: 10, filename: 'crystal_drakelet.png' },
  { id: 'zephyrwing', name: 'Zephyrwing', element: 'Wind', minLevel: 5, maxLevel: 10, filename: 'zephyrwing.png' },
  // Row 3 (Lv. 3–12)
  { id: 'crystalclaw', name: 'Crystalclaw', element: 'Water', minLevel: 5, maxLevel: 10, filename: 'crystalclaw.png' },
  { id: 'blazeling', name: 'Blazeling', element: 'Fire', minLevel: 5, maxLevel: 10, filename: 'blazeling.png' },
  { id: 'frostspine', name: 'Frostspine', element: 'Ice', minLevel: 5, maxLevel: 10, filename: 'frostspine.png' },
  { id: 'shadowwisp', name: 'Shadowwisp', element: 'Dark', minLevel: 7, maxLevel: 12, filename: 'shadowwisp.png' },
  { id: 'radiantwisp', name: 'Radiantwisp', element: 'Light', minLevel: 7, maxLevel: 12, filename: 'radiantwisp.png' },
  { id: 'leafkin', name: 'Leafkin', element: 'Nature', minLevel: 3, maxLevel: 8, filename: 'leafkin.png' },
];

const ELEMENTS: Array<'All' | ElementType> = [
  'All',
  'Water',
  'Fire',
  'Ice',
  'Earth',
  'Lightning',
  'Wind',
  'Nature',
  'Beast',
  'Dark',
  'Light',
];

const BACKDROP_OPTIONS: Array<{ id: BackdropId; label: string }> = [
  { id: 'checker-dark', label: 'Alpha Grid' },
  { id: 'arena-violet', label: 'Arena Violet' },
  { id: 'solid-dark', label: 'Dark' },
  { id: 'solid-light', label: 'Light' },
];

function generateMonsterConfigLua(): string {
  const entries = MONSTERS.map(
    (m) =>
      `\t${m.id} = { Name = "${m.name}", Element = "${m.element}", MinLevel = ${m.minLevel}, MaxLevel = ${m.maxLevel}, File = "${m.filename}", Image = "rbxassetid://0" },`
  ).join('\n');
  return `-- ReplicatedStorage/MonsterConfig.lua
-- Elemental Arena — Field Creatures (Common Monsters, transparent 512x512 RGBA PNGs)

return {
${entries}
}
`;
}

export const MonstersView: React.FC<MonstersViewProps> = ({
  backdrop,
  onBackdropChange,
  onNotify,
}) => {
  const [selectedElement, setSelectedElement] = useState<'All' | ElementType>('All');
  const [showRef, setShowRef] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [copied, setCopied] = useState(false);

  const base = import.meta.env.BASE_URL;
  const luaCode = useMemo(() => generateMonsterConfigLua(), []);

  const filteredMonsters = useMemo(
    () =>
      selectedElement === 'All'
        ? MONSTERS
        : MONSTERS.filter((m) => m.element === selectedElement),
    [selectedElement]
  );

  const handleExportZip = async () => {
    if (exporting) return;
    setExporting(true);
    try {
      const zip = new JSZip();
      const spritesFolder = zip.folder('sprites_512px_rgba');
      for (const m of MONSTERS) {
        const resp = await fetch(`${base}assets/monsters/${m.filename}`);
        if (resp.ok) {
          spritesFolder?.file(m.filename, await resp.blob());
        }
      }
      zip.file('MonsterConfig.lua', luaCode);
      zip.file(
        'monsters_manifest.json',
        JSON.stringify(
          MONSTERS.map((m) => ({
            id: m.id,
            name: m.name,
            element: m.element,
            recommendedLevel: `Lv. ${m.minLevel}-${m.maxLevel}`,
            minLevel: m.minLevel,
            maxLevel: m.maxLevel,
            file: `sprites_512px_rgba/${m.filename}`,
          })),
          null,
          2
        )
      );
      const blob = await zip.generateAsync({ type: 'blob' });
      triggerDownload(blob, 'elemental-arena-monsters-512px-rgba.zip');
      onNotify('Exported all 18 HD transparent monster PNGs + MonsterConfig.lua');
    } catch {
      onNotify('Monsters ZIP export failed — please retry');
    } finally {
      setExporting(false);
    }
  };

  const copyLua = async () => {
    await navigator.clipboard.writeText(luaCode);
    setCopied(true);
    onNotify('Copied MonsterConfig.lua');
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#f4f2fb]">
            Field Creatures — 18 HD Monsters
          </h1>
          <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#a6a0be]">
            Every creature exports as a clean <span className="font-mono text-[#e2dcf8]">512×512</span> transparent RGBA PNG with <span className="text-[#e2dcf8] font-medium">zero baked text</span>. Names, elements, and recommended levels are shown below each card for quick reference.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            onClick={() => setShowRef((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
              showRef
                ? 'border-violet-300/45 bg-violet-500/20 text-[#f4f2fb]'
                : 'border-violet-300/15 bg-[#120f22] text-[#b9b4d0] hover:text-[#f4f2fb]'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            {showRef ? 'Hide Sheet' : 'View Reference'}
          </button>

          <button
            onClick={handleExportZip}
            disabled={exporting}
            className="inline-flex items-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-60 px-4 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            {exporting ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Building ZIP...</span>
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5" />
                <span>Export All 18 HD PNGs</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Reference sprite sheet preview */}
      {showRef && (
        <div className="rounded-2xl border border-violet-300/15 bg-[#110e20] p-4 space-y-2">
          <div className="text-xs font-semibold text-[#f4f2fb]">
            Original Field Creatures Reference Sheet
          </div>
          <img
            src={`${base}assets/aistudio/image_2785d740.png`}
            alt="Elemental Arena monsters reference sheet"
            className="w-full max-h-[440px] object-contain rounded-xl bg-[#0e0721]"
          />
        </div>
      )}

      {/* Compact Element & Backdrop Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-violet-300/12 bg-[#110e20] p-3">
        <div className="flex flex-wrap items-center gap-1">
          {ELEMENTS.map((el) => {
            const active = selectedElement === el;
            return (
              <button
                key={el}
                onClick={() => setSelectedElement(el)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  active ? 'bg-violet-500/28 text-[#f4f2fb]' : 'text-[#9e98b6] hover:text-[#f4f2fb]'
                }`}
              >
                {el}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-[#0b0916] p-1 border border-violet-300/10">
          {BACKDROP_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              onClick={() => onBackdropChange(opt.id)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                backdrop === opt.id ? 'bg-violet-500/28 text-[#f4f2fb]' : 'text-[#9e98b6] hover:text-[#f4f2fb]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* HD Monster Grid (Pure transparent sprites, Name + Element + Level below) */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {filteredMonsters.map((monster) => {
          const url = `${base}assets/monsters/${monster.filename}`;
          return (
            <div
              key={monster.id}
              className="group rounded-2xl border border-violet-300/12 bg-[#110e20] p-3 flex flex-col gap-3 hover:border-violet-300/35 transition-colors"
            >
              <div
                className={`aspect-square rounded-xl flex items-center justify-center p-2 overflow-hidden ${getBackdropClass(backdrop)}`}
              >
                <img
                  src={url}
                  alt={`${monster.name} (${monster.element}, Lv. ${monster.minLevel}-${monster.maxLevel})`}
                  className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-105 select-none"
                  draggable={false}
                />
              </div>

              <div className="space-y-1 text-center">
                <div className="font-display text-sm font-bold text-[#f4f2fb] truncate">
                  {monster.name}
                </div>
                <div className="flex items-center justify-center gap-2 text-[11px] font-medium tabular-nums">
                  <span className={ELEMENT_COLORS[monster.element]}>{monster.element}</span>
                  <span className="text-[#5e5878]">·</span>
                  <span className="font-mono text-[#d8d3ec]">
                    Lv. {monster.minLevel}–{monster.maxLevel}
                  </span>
                </div>
              </div>

              <a
                href={url}
                download={monster.filename}
                onClick={() => onNotify(`Downloaded ${monster.filename} (512×512 RGBA)`)}
                className="mt-auto inline-flex items-center justify-center gap-1.5 rounded-lg border border-violet-300/18 bg-[#0b0916] hover:bg-violet-600 hover:border-violet-500 px-2.5 py-1.5 text-[11px] font-semibold text-[#e6e2f8] hover:text-white transition-colors"
              >
                <Download className="h-3 w-3" />
                <span>PNG 512px</span>
              </a>
            </div>
          );
        })}
      </section>

      {/* Roblox MonsterConfig.lua */}
      <section className="rounded-2xl border border-violet-300/12 bg-[#0d0a1a] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-violet-300/10 bg-[#110e20] px-4 py-3">
          <span className="font-mono text-xs text-[#e6e2f8]">
            MonsterConfig.lua — Names, Elements & Recommended Levels
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={copyLua}
              className="inline-flex items-center gap-1.5 rounded-lg border border-violet-300/20 bg-[#0b0916] px-3 py-1.5 text-xs font-medium text-[#e6e2f8] hover:bg-violet-500/20 cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              Copy
            </button>
            <button
              onClick={() => {
                triggerDownload(
                  new Blob([luaCode], { type: 'text/plain;charset=utf-8' }),
                  'MonsterConfig.lua'
                );
                onNotify('Downloaded MonsterConfig.lua');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Download
            </button>
          </div>
        </div>
        <pre className="p-4 overflow-auto font-mono text-[11.5px] leading-relaxed text-[#dfd9f7] max-h-[300px]">
          <code>{luaCode}</code>
        </pre>
      </section>
    </div>
  );
};
