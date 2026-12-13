import React, { useRef, useState } from 'react';
import { Check, Copy, Download, FileCode2, X } from 'lucide-react';
import { AssetDefinition, AssetState } from '../types/assets';
import { renderAssetVisual } from '../assets/renderers/renderAsset';
import {
  downloadSvgSource,
  fetchImageAsBlob,
  getExportFileName,
  svgElementToPngBlob,
  triggerDownload,
} from '../utils/exportPng';

interface AssetInspectorModalProps {
  asset: AssetDefinition | null;
  initialState?: AssetState;
  onClose: () => void;
}

export const AssetInspectorModal: React.FC<AssetInspectorModalProps> = ({
  asset,
  initialState = 'default',
  onClose,
}) => {
  const [selectedState, setSelectedState] = useState<AssetState>(initialState);
  const [backdrop, setBackdrop] = useState<'dark-alpha' | 'light-alpha' | 'in-game'>('dark-alpha');
  const [copiedLua, setCopiedLua] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const svgContainerRef = useRef<HTMLDivElement | null>(null);

  if (!asset) return null;

  const states = asset.states && asset.states.length > 0 ? asset.states : (['default'] as AssetState[]);
  const activeState = states.includes(selectedState) ? selectedState : states[0];
  const fileName = getExportFileName(asset, asset.states ? activeState : undefined);

  const robloxSnippet = `local asset = Instance.new("${asset.robloxClass}")
asset.Name = "${asset.fileBaseName}"
asset.BackgroundTransparency = 1
asset.Size = UDim2.fromOffset(${asset.width}, ${asset.height})
asset.ScaleType = Enum.ScaleType.${asset.scaleType}${
    asset.sliceCenter ? `\nasset.SliceCenter = Rect.new(${asset.sliceCenter})` : ''
  }
-- Upload ${asset.folder}/${fileName} to Roblox Asset Manager`;

  const handleCopyLua = async () => {
    await navigator.clipboard.writeText(robloxSnippet);
    setCopiedLua(true);
    setTimeout(() => setCopiedLua(false), 1800);
  };

  const handleDownloadPng = async () => {
    setDownloading(true);
    try {
      if (asset.isRasterArtwork && asset.rasterUrl) {
        const blob = await fetchImageAsBlob(asset.rasterUrl);
        triggerDownload(blob, fileName);
      } else {
        const svg = svgContainerRef.current?.querySelector('svg');
        if (svg) {
          const blob = await svgElementToPngBlob(svg, asset.width, asset.height, asset.transparent);
          triggerDownload(blob, fileName);
        }
      }
    } finally {
      setDownloading(false);
    }
  };

  const handleDownloadSvg = () => {
    const svg = svgContainerRef.current?.querySelector('svg');
    if (svg) {
      downloadSvgSource(svg, fileName);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-2.5 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[92vh] flex flex-col rounded-2xl bg-[#101220] border border-slate-800 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-800/80 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-slate-400 font-mono truncate">
              <span className="truncate">{asset.folder}</span>
              <span className="shrink-0">/</span>
              <span className="truncate">{fileName}</span>
            </div>
            <h2 className="text-base sm:text-lg font-bold text-white mt-0.5 truncate">{asset.name}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inspector"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/70 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 overflow-y-auto flex-1">
          {/* Preview Canvas */}
          <div className="md:col-span-7 p-4 sm:p-6 flex flex-col gap-4 border-b md:border-b-0 md:border-r border-slate-800/80">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-400">Preview Surface</span>
              <div className="grid grid-cols-3 sm:flex items-center gap-1 p-1 rounded-lg bg-slate-900 border border-slate-800 w-full sm:w-auto">
                {(
                  [
                    { id: 'dark-alpha', label: 'Dark Grid' },
                    { id: 'light-alpha', label: 'Light Grid' },
                    { id: 'in-game', label: 'Arena Navy' },
                  ] as const
                ).map((bg) => (
                  <button
                    key={bg.id}
                    type="button"
                    onClick={() => setBackdrop(bg.id)}
                    className={`px-2 py-1.5 sm:py-1 rounded text-[11px] font-medium text-center cursor-pointer transition-colors ${
                      backdrop === bg.id
                        ? 'bg-violet-600 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {bg.label}
                  </button>
                ))}
              </div>
            </div>

            <div
              ref={svgContainerRef}
              className={`w-full h-48 sm:h-64 rounded-xl border border-slate-800 flex items-center justify-center p-4 sm:p-6 ${
                backdrop === 'dark-alpha'
                  ? 'alpha-checkerboard'
                  : backdrop === 'light-alpha'
                  ? 'alpha-checkerboard-light'
                  : 'bg-[#090B16]'
              }`}
            >
              <div className="w-full h-full flex items-center justify-center">
                {renderAssetVisual(asset, activeState, 'insp')}
              </div>
            </div>

            {/* State Selector */}
            {asset.states && asset.states.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs text-slate-400 mr-1">State:</span>
                {asset.states.map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setSelectedState(st)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium capitalize cursor-pointer transition-colors ${
                      activeState === st
                        ? 'bg-amber-500 text-slate-950 font-semibold'
                        : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Specs & Roblox Export */}
          <div className="md:col-span-5 p-4 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-y-2.5 text-xs">
                <span className="text-slate-400">Dimensions</span>
                <span className="text-right font-mono tabular-nums text-slate-100">
                  {asset.width} × {asset.height} px
                </span>

                <span className="text-slate-400">Aspect Ratio</span>
                <span className="text-right font-mono tabular-nums text-slate-100">
                  {asset.aspectRatio}
                </span>

                <span className="text-slate-400">Background</span>
                <span className="text-right text-slate-100">
                  {asset.transparent ? 'Transparent PNG' : 'Opaque Artwork JPG'}
                </span>

                <span className="text-slate-400">Roblox Class</span>
                <span className="text-right font-mono text-violet-300">{asset.robloxClass}</span>

                <span className="text-slate-400">ScaleType</span>
                <span className="text-right font-mono text-slate-100">{asset.scaleType}</span>

                {asset.sliceCenter && (
                  <>
                    <span className="text-slate-400">SliceCenter</span>
                    <span className="text-right font-mono text-amber-300">{asset.sliceCenter}</span>
                  </>
                )}
              </div>

              <div className="pt-3 border-t border-slate-800/80">
                <div className="text-xs font-medium text-slate-300 mb-1">Intended Roblox Usage</div>
                <p className="text-xs text-slate-400 leading-relaxed">{asset.usage}</p>
              </div>

              <div className="pt-2">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-medium text-slate-300">Roblox Luau Setup</span>
                  <button
                    type="button"
                    onClick={handleCopyLua}
                    className="flex items-center gap-1 text-[11px] text-violet-300 hover:text-violet-200 cursor-pointer"
                  >
                    {copiedLua ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedLua ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <pre className="p-2.5 rounded-lg bg-[#080910] border border-slate-800 text-[10px] font-mono text-slate-300 overflow-x-auto leading-relaxed">
                  {robloxSnippet}
                </pre>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={handleDownloadPng}
                disabled={downloading}
                className="w-full py-2.5 px-4 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
              >
                <Download className="w-4 h-4" />
                {downloading
                  ? 'Rendering...'
                  : `Download ${asset.isRasterArtwork ? 'Artwork' : `Transparent PNG (${asset.width}×${asset.height})`}`}
              </button>

              {!asset.isRasterArtwork && (
                <button
                  type="button"
                  onClick={handleDownloadSvg}
                  className="w-full py-2 px-4 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 text-xs font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <FileCode2 className="w-4 h-4" />
                  Download Vector SVG Source
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
