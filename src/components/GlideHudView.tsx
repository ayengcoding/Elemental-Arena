import React, { useMemo, useState } from 'react';
import JSZip from 'jszip';
import { Check, Copy, Download, Eye, Loader2 } from 'lucide-react';
import { GlideVariant, generateGlideButtonControllerLua } from '../assets/glideSvg';
import { BackdropId } from '../types/rarity';
import { triggerDownload } from '../utils/exportPng';
import { getBackdropClass } from './RarityIcon';

interface GlideHudViewProps {
  backdrop: BackdropId;
  onBackdropChange: (b: BackdropId) => void;
  resolution: number;
  onResolutionChange: (res: number) => void;
  onNotify: (msg: string) => void;
}

const BACKDROP_OPTIONS: Array<{ id: BackdropId; label: string }> = [
  { id: 'checker-dark', label: 'Alpha Grid' },
  { id: 'arena-violet', label: 'Arena Violet' },
  { id: 'solid-dark', label: 'Dark' },
  { id: 'solid-light', label: 'Light' },
];

const RESOLUTIONS = [256, 512, 1024];

async function fetchResizedPngBlob(url: string, size: number): Promise<Blob> {
  const res = await fetch(url);
  const srcBlob = await res.blob();
  if (size === 512) return srcBlob;

  const bitmap = await createImageBitmap(srcBlob);
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return srcBlob;
  ctx.clearRect(0, 0, size, size);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(bitmap, 0, 0, size, size);
  bitmap.close();

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('PNG export failed'));
    }, 'image/png');
  });
}

export const GlideHudView: React.FC<GlideHudViewProps> = ({
  backdrop,
  onBackdropChange,
  resolution,
  onResolutionChange,
  onNotify,
}) => {
  const [isGliding, setIsGliding] = useState(false);
  const [showRef, setShowRef] = useState(false);
  const [copied, setCopied] = useState(false);
  const [exporting, setExporting] = useState(false);

  const base = import.meta.env.BASE_URL;
  const startBtnUrl = `${base}assets/glide/btn_glide_start.png`;
  const descendBtnUrl = `${base}assets/glide/btn_glide_descend.png`;
  const startIconUrl = `${base}assets/glide/icon_glide_start.png`;
  const descendIconUrl = `${base}assets/glide/icon_glide_descend.png`;

  const luaCode = useMemo(() => generateGlideButtonControllerLua(), []);

  const handleDownload = async (variant: GlideVariant, iconOnly: boolean) => {
    const url = iconOnly
      ? variant === 'start'
        ? startIconUrl
        : descendIconUrl
      : variant === 'start'
      ? startBtnUrl
      : descendBtnUrl;
    const prefix = iconOnly ? 'icon_glide' : 'btn_glide';
    const filename = `${prefix}_${variant}_${resolution}.png`;
    try {
      const blob = await fetchResizedPngBlob(url, resolution);
      triggerDownload(blob, filename);
      onNotify(`Downloaded ${filename} (RGBA transparent)`);
    } catch {
      onNotify(`Failed to download ${filename}`);
    }
  };

  const handleExportPack = async () => {
    if (exporting) return;
    setExporting(true);
    try {
      const zip = new JSZip();
      const items: Array<{ filename: string; url: string }> = [
        { filename: `btn_glide_start_${resolution}.png`, url: startBtnUrl },
        { filename: `btn_glide_descend_${resolution}.png`, url: descendBtnUrl },
        { filename: `icon_glide_start_${resolution}.png`, url: startIconUrl },
        { filename: `icon_glide_descend_${resolution}.png`, url: descendIconUrl },
      ];
      for (const item of items) {
        const blob = await fetchResizedPngBlob(item.url, resolution);
        zip.file(item.filename, blob);
      }
      zip.file('GlideButtonController.client.lua', luaCode);
      const blob = await zip.generateAsync({ type: 'blob' });
      triggerDownload(blob, `elemental-arena-glide-buttons-${resolution}px.zip`);
      onNotify(`Exported glide buttons pack (${resolution}px ZIP)`);
    } catch {
      onNotify('Glide export failed — please retry');
    } finally {
      setExporting(false);
    }
  };

  const copyLua = async () => {
    await navigator.clipboard.writeText(luaCode);
    setCopied(true);
    onNotify('Copied GlideButtonController.client.lua');
    window.setTimeout(() => setCopied(false), 1500);
  };

  const downloadLua = () => {
    triggerDownload(
      new Blob([luaCode], { type: 'text/plain;charset=utf-8' }),
      'GlideButtonController.client.lua'
    );
    onNotify('Downloaded GlideButtonController.client.lua');
  };

  const cards: Array<{
    variant: GlideVariant;
    title: string;
    subtitle: string;
    stateNote: string;
    btnUrl: string;
    iconUrl: string;
  }> = [
    {
      variant: 'start',
      title: 'Start Gliding',
      subtitle: 'Left Button · Idle / Ready State',
      stateNote: 'Crisp white layered winged silhouette floating over a borderless semi-transparent dark glass circle (42% opacity).',
      btnUrl: startBtnUrl,
      iconUrl: startIconUrl,
    },
    {
      variant: 'descend',
      title: 'Stop Gliding / Descend',
      subtitle: 'Right Button · Active Gliding State',
      stateNote: 'Borderless semi-transparent circle (48% opacity) with softly glowing white wings, fading downward arrow, and landing ripple.',
      btnUrl: descendBtnUrl,
      iconUrl: descendIconUrl,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#f4f2fb]">
            In-Game Glide HUD Buttons
          </h1>
          <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#a6a0be]">
            High-craft transparent RGBA circular touch buttons matched for{' '}
            <span className="text-[#e2dcf8] font-medium">Start Gliding</span> and{' '}
            <span className="text-[#e2dcf8] font-medium">Stop Gliding / Descend</span>—zero baked checkerboard or green edge fringe.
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
            {showRef ? 'Hide Reference' : 'Compare Reference'}
          </button>

          <button
            onClick={handleExportPack}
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
                <span>Export Glide Pack ({resolution}px)</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Reference comparison toggle */}
      {showRef && (
        <div className="rounded-2xl border border-violet-300/15 bg-[#110e20] p-4 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#f4f2fb]">Your Attached Reference</span>
            <span className="text-[#8e88a8]">Re-illustrated cleanly with real feathered wing silhouettes & true RGBA transparency</span>
          </div>
          <img
            src={`${base}assets/aistudio/image_0e3aaa4c.png`}
            alt="Original glide button reference"
            className="w-full max-h-[260px] object-contain rounded-xl bg-[#0e0721]"
          />
        </div>
      )}

      {/* Compact controls bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-violet-300/12 bg-[#110e20] p-3">
        <div className="flex items-center gap-1 rounded-lg bg-[#0b0916] p-1 border border-violet-300/10">
          {RESOLUTIONS.map((res) => (
            <button
              key={res}
              onClick={() => onResolutionChange(res)}
              className={`rounded-md px-3 py-1.5 font-mono text-xs tabular-nums transition-colors cursor-pointer ${
                resolution === res ? 'bg-violet-500/28 text-[#f4f2fb]' : 'text-[#9e98b6] hover:text-[#f4f2fb]'
              }`}
            >
              {res}px
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-[#0b0916] p-1 border border-violet-300/10">
          {BACKDROP_OPTIONS.map((opt) => (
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

      {/* Main 2-button showcase grid */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {cards.map((card) => (
          <div
            key={card.variant}
            className="rounded-2xl border border-violet-300/12 bg-[#110e20] p-6 space-y-5 flex flex-col"
          >
            <div>
              <div className="text-xs font-medium text-violet-300">{card.subtitle}</div>
              <h2 className="font-display text-2xl font-bold text-[#f4f2fb] mt-0.5">{card.title}</h2>
              <p className="text-xs sm:text-sm text-[#9e98b6] mt-1">{card.stateNote}</p>
            </div>

            {/* Hero transparent button preview */}
            <div className={`rounded-2xl p-6 flex items-center justify-center min-h-[280px] ${getBackdropClass(backdrop)}`}>
              <img
                src={`${card.btnUrl}?v=2`}
                alt={`${card.title} button`}
                className="h-56 w-56 object-contain select-none"
                draggable={false}
              />
            </div>

            {/* Mobile HUD scale check strip + icon-only preview */}
            <div className="flex flex-wrap items-end justify-between gap-4 rounded-xl bg-[#0b0916] border border-violet-300/10 px-4 py-3">
              <div className="flex items-end gap-4">
                {[68, 52, 40, 30].map((sz) => (
                  <div key={sz} className="flex flex-col items-center gap-1">
                    <img
                      src={`${card.btnUrl}?v=2`}
                      alt=""
                      aria-hidden="true"
                      style={{ width: sz, height: sz }}
                      className="object-contain"
                      draggable={false}
                    />
                    <span className="font-mono text-[10px] text-[#8e88a8] tabular-nums">{sz}px</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col items-center gap-1 pl-3 border-l border-violet-300/12">
                <img
                  src={`${card.iconUrl}?v=2`}
                  alt={`${card.title} icon only`}
                  className="h-12 w-12 object-contain"
                  draggable={false}
                />
                <span className="font-mono text-[10px] text-[#8e88a8]">Icon only</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-2.5 mt-auto pt-1">
              <button
                onClick={() => handleDownload(card.variant, false)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 px-3.5 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                Download Button PNG
              </button>
              <button
                onClick={() => handleDownload(card.variant, true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-violet-300/20 bg-[#0b0916] hover:bg-violet-500/20 px-3.5 py-2 text-xs font-medium text-[#e6e2f8] transition-colors cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                Download Icon Only
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Interactive In-Game Toggle Simulator + Luau Controller */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Live Roblox mobile HUD corner test */}
        <div className="lg:col-span-5 rounded-2xl border border-violet-300/12 bg-[#110e20] p-5 flex flex-col justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#f4f2fb]">
              Live In-Game Toggle Test
            </h2>
            <p className="text-xs text-[#9e98b6] mt-1">
              Tap the bottom-right HUD button to preview the real-time Start Gliding ↔ Stop Gliding / Descend transition.
            </p>
          </div>

          <div className="relative rounded-2xl border border-violet-300/20 overflow-hidden h-[250px] bg-gradient-to-b from-[#1d3260] via-[#2c4a82] to-[#1a223d] p-5 flex flex-col justify-between">
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0b1020]/75 to-transparent" />
            <div className="pointer-events-none absolute top-10 left-8 h-12 w-36 rounded-full bg-white/12 blur-xl" />
            <div className="pointer-events-none absolute top-20 right-16 h-10 w-28 rounded-full bg-sky-200/12 blur-xl" />

            <div className="relative z-10 flex items-center justify-between text-xs">
              <span className="font-mono text-sky-100/95">
                State: {isGliding ? 'GLIDING (Tap to descend)' : 'READY (Tap to glide)'}
              </span>
            </div>

            <div className="relative z-10 flex items-end justify-end gap-4">
              <button
                onClick={() => setIsGliding((v) => !v)}
                aria-label={isGliding ? 'Stop gliding and descend' : 'Start gliding'}
                className="group relative flex flex-col items-center gap-1.5 cursor-pointer focus:outline-none"
              >
                <img
                  src={`${isGliding ? descendBtnUrl : startBtnUrl}?v=2`}
                  alt={isGliding ? 'Stop Gliding / Descend' : 'Start Gliding'}
                  className={`h-24 w-24 object-contain transition-all duration-150 group-active:scale-90 ${
                    isGliding
                      ? 'scale-105 drop-shadow-[0_0_16px_rgba(255,255,255,0.55)]'
                      : 'hover:scale-105 drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)]'
                  }`}
                  draggable={false}
                />
                <span className="text-[11px] font-semibold text-white/95 drop-shadow">
                  {isGliding ? 'Descend' : 'Glide'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Copyable Roblox Luau Script */}
        <div className="lg:col-span-7 rounded-2xl border border-violet-300/12 bg-[#0d0a1a] overflow-hidden flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-violet-300/10 bg-[#110e20] px-4 py-3">
            <span className="font-mono text-xs text-[#e6e2f8]">GlideButtonController.client.lua</span>
            <div className="flex items-center gap-2">
              <button
                onClick={copyLua}
                className="inline-flex items-center gap-1.5 rounded-lg border border-violet-300/20 bg-[#0b0916] px-3 py-1.5 text-xs font-medium text-[#e6e2f8] hover:bg-violet-500/20 cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                Copy
              </button>
              <button
                onClick={downloadLua}
                className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                Download
              </button>
            </div>
          </div>
          <pre className="p-4 flex-1 overflow-auto font-mono text-[11.5px] leading-relaxed text-[#dfd9f7] max-h-[300px]">
            <code>{luaCode}</code>
          </pre>
        </div>
      </section>
    </div>
  );
};
