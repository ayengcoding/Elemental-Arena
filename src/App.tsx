import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import {
  Check,
  ChevronRight,
  Download,
  Eye,
  FolderOpen,
  Layers,
  Menu,
  Search,
  X,
} from 'lucide-react';
import { ASSET_CATALOG } from './data/assetCatalog';
import { BATCHES, FOLDERS } from './data/designSystem';
import { AssetDefinition, AssetState, BatchId, FolderId } from './types/assets';
import { renderAssetVisual } from './assets/renderers/renderAsset';
import { LivePreviewComposer } from './components/LivePreviewComposer';
import { AssetInspectorModal } from './components/AssetInspectorModal';
import { DesignSystemView } from './components/DesignSystemView';
import {
  exportAssetsAsZip,
  fetchImageAsBlob,
  getExportFileName,
  svgElementToPngBlob,
  triggerDownload,
} from './utils/exportPng';

type WorkspaceTab = 'batches' | 'preview' | 'design-system';
type SurfaceBg = 'dark-alpha' | 'light-alpha' | 'navy';

function renderOffscreenSvg(asset: AssetDefinition, state: AssetState): SVGSVGElement | null {
  const host = document.createElement('div');
  host.style.position = 'fixed';
  host.style.left = '-9999px';
  host.style.top = '-9999px';
  host.style.width = `${asset.width}px`;
  host.style.height = `${asset.height}px`;
  document.body.appendChild(host);

  const root = createRoot(host);
  try {
    flushSync(() => {
      root.render(renderAssetVisual(asset, state, 'exp'));
    });
    const svg = host.querySelector('svg');
    return svg ? (svg.cloneNode(true) as SVGSVGElement) : null;
  } finally {
    root.unmount();
    document.body.removeChild(host);
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('batches');
  const [activeBatch, setActiveBatch] = useState<BatchId>('batch1');
  const [selectedFolder, setSelectedFolder] = useState<FolderId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [surfaceBg, setSurfaceBg] = useState<SurfaceBg>('dark-alpha');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [approvedBatches, setApprovedBatches] = useState<Record<BatchId, boolean>>({
    batch1: false,
    batch2: false,
    batch3: false,
    batch4: false,
    batch5: false,
    batch6: false,
  });

  // Per-card active state preview
  const [cardStates, setCardStates] = useState<Record<string, AssetState>>({});
  const [inspected, setInspected] = useState<{ asset: AssetDefinition; state: AssetState } | null>(null);
  const [showInlinePreview, setShowInlinePreview] = useState(true);
  const [exportStatus, setExportStatus] = useState<{ active: boolean; done: number; total: number } | null>(
    null
  );

  const currentBatchMeta = useMemo(
    () => BATCHES.find((b) => b.id === activeBatch)!,
    [activeBatch]
  );

  const batchAssets = useMemo(() => {
    return ASSET_CATALOG.filter((asset) => {
      if (selectedFolder !== 'all') {
        if (asset.folder !== selectedFolder) return false;
      } else if (asset.batch !== activeBatch) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          asset.name.toLowerCase().includes(q) ||
          asset.fileBaseName.toLowerCase().includes(q) ||
          asset.folder.toLowerCase().includes(q) ||
          asset.subGroup.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeBatch, selectedFolder, searchQuery]);

  // Group assets by folder then subGroup
  const groupedByFolder = useMemo(() => {
    const map = new Map<FolderId, AssetDefinition[]>();
    for (const asset of batchAssets) {
      const list = map.get(asset.folder) ?? [];
      list.push(asset);
      map.set(asset.folder, list);
    }
    return Array.from(map.entries());
  }, [batchAssets]);

  const totalBatchFiles = useMemo(() => {
    const list = ASSET_CATALOG.filter((a) => a.batch === activeBatch);
    return list.reduce((sum, a) => sum + (a.states?.length ?? 1), 0);
  }, [activeBatch]);

  const totalLibraryFiles = useMemo(() => {
    return ASSET_CATALOG.reduce((sum, a) => sum + (a.states?.length ?? 1), 0);
  }, []);

  const handleSelectBatch = (batchId: BatchId) => {
    setActiveBatch(batchId);
    setSelectedFolder('all');
    setActiveTab('batches');
  };

  const handleSelectFolder = (folderId: FolderId) => {
    const meta = FOLDERS.find((f) => f.id === folderId);
    if (meta) {
      setActiveBatch(meta.batch);
    }
    setSelectedFolder(folderId);
    setActiveTab('batches');
  };

  const handleApproveAndNext = () => {
    setApprovedBatches((prev) => ({ ...prev, [activeBatch]: true }));
    const idx = BATCHES.findIndex((b) => b.id === activeBatch);
    if (idx < BATCHES.length - 1) {
      const next = BATCHES[idx + 1];
      setActiveBatch(next.id);
      setSelectedFolder('all');
    }
  };

  const handleQuickDownload = async (asset: AssetDefinition, state: AssetState) => {
    const fileName = getExportFileName(asset, asset.states ? state : undefined);
    if (asset.isRasterArtwork && asset.rasterUrl) {
      const blob = await fetchImageAsBlob(asset.rasterUrl);
      triggerDownload(blob, fileName);
      return;
    }
    const svg = renderOffscreenSvg(asset, state);
    if (svg) {
      const pngBlob = await svgElementToPngBlob(svg, asset.width, asset.height, asset.transparent);
      triggerDownload(pngBlob, fileName);
    }
  };

  const handleExportZip = async (scope: 'batch' | 'all') => {
    const targetAssets =
      scope === 'batch' ? ASSET_CATALOG.filter((a) => a.batch === activeBatch) : ASSET_CATALOG;
    const total = targetAssets.reduce((sum, a) => sum + (a.states?.length ?? 1), 0);
    setExportStatus({ active: true, done: 0, total });

    try {
      const zipName =
        scope === 'batch'
          ? `Elemental_Arena_${currentBatchMeta.id}.zip`
          : 'Elemental_Arena_Complete_UI_Library.zip';

      await exportAssetsAsZip(targetAssets, renderOffscreenSvg, zipName, (done, t) => {
        setExportStatus({ active: true, done, total: t });
      });
    } finally {
      setTimeout(() => setExportStatus(null), 600);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#080910] text-slate-100">
      {/* Top Bar Contract: 3 zones separated cleanly without mobile crowding */}
      <header className="sticky top-0 z-40 h-14 px-3 sm:px-6 bg-[#0B0D18]/95 backdrop-blur border-b border-slate-800/80 flex items-center justify-between gap-3 w-full">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open mobile menu"
            className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/80 cursor-pointer shrink-0"
          >
            <Menu className="w-5 h-5" />
          </button>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('batches');
            }}
            className="font-display text-sm sm:text-base font-bold tracking-tight text-white whitespace-nowrap truncate"
          >
            Elemental Arena
          </a>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {(
            [
              { id: 'batches', label: 'Asset Batches' },
              { id: 'preview', label: 'Live Preview' },
              { id: 'design-system', label: 'Design System' },
            ] as const
          ).map((nav) => (
            <button
              key={nav.id}
              type="button"
              onClick={() => setActiveTab(nav.id)}
              className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                activeTab === nav.id
                  ? 'text-white border-amber-400'
                  : 'text-slate-400 border-transparent hover:text-slate-200'
              }`}
            >
              {nav.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleExportZip('all')}
            disabled={Boolean(exportStatus?.active)}
            className="px-3 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer disabled:opacity-60"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">
              {exportStatus?.active
                ? `Exporting ${exportStatus.done}/${exportStatus.total}`
                : `Export ZIP (${totalLibraryFiles})`}
            </span>
            <span className="inline sm:hidden">
              {exportStatus?.active ? `${exportStatus.done}/${exportStatus.total}` : 'Export ZIP'}
            </span>
          </button>
        </div>
      </header>

      {/* Mobile Drawer / Sidebar Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm lg:hidden flex"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-72 max-w-[85vw] bg-[#0A0C16] border-r border-slate-800 p-4 flex flex-col gap-6 h-full overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="font-display text-sm font-bold text-white">Asset Navigation</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <div className="text-[11px] font-semibold text-slate-400 px-2 mb-2">
                Generation Batches
              </div>
              <div className="space-y-1">
                {BATCHES.map((b) => {
                  const isActive = activeBatch === b.id && selectedFolder === 'all';
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => {
                        handleSelectBatch(b.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full px-3 py-2.5 rounded-lg text-left flex items-center justify-between text-xs transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-violet-600/25 text-white border border-violet-500/40'
                          : 'text-slate-300 hover:bg-slate-800/60'
                      }`}
                    >
                      <span className="font-medium">
                        {b.number}. {b.shortTitle}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">
                        {ASSET_CATALOG.filter((a) => a.batch === b.id).length}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="text-[11px] font-semibold text-slate-400 px-2 mb-2">
                17 Output Folders
              </div>
              <div className="space-y-1">
                {FOLDERS.map((folder) => {
                  const isSelected = selectedFolder === folder.id;
                  const count = ASSET_CATALOG.filter((a) => a.folder === folder.id).length;
                  return (
                    <button
                      key={folder.id}
                      type="button"
                      onClick={() => {
                        handleSelectFolder(folder.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full px-3 py-2 rounded-md text-left flex items-center justify-between text-xs font-mono transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-amber-500/20 text-amber-300'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                      }`}
                    >
                      <span className="truncate">{folder.title}</span>
                      <span className="tabular-nums text-slate-500">{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex-1 flex min-h-0 w-full">
        {/* Left Sidebar: 6 Batches + 17 Folders */}
        <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-slate-800/80 bg-[#0A0C16] p-4 gap-6 overflow-y-auto">
          <div>
            <div className="text-[11px] font-semibold text-slate-400 px-2 mb-2">
              Generation Batches
            </div>
            <div className="space-y-1">
              {BATCHES.map((b) => {
                const isActive = activeBatch === b.id && selectedFolder === 'all' && activeTab !== 'design-system';
                const isApproved = approvedBatches[b.id];
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => handleSelectBatch(b.id)}
                    className={`w-full px-2.5 py-2 rounded-lg text-left flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-violet-600/20 text-white border border-violet-500/40'
                        : 'text-slate-300 hover:bg-slate-800/50 border border-transparent'
                    }`}
                  >
                    <span className="truncate font-medium">
                      {b.number}. {b.shortTitle}
                    </span>
                    {isApproved ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    ) : (
                      <span className="text-[10px] font-mono tabular-nums text-slate-500 shrink-0">
                        {ASSET_CATALOG.filter((a) => a.batch === b.id).length}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="text-[11px] font-semibold text-slate-400 px-2 mb-2">
              17 Output Folders
            </div>
            <div className="space-y-0.5">
              {FOLDERS.map((folder) => {
                const isSelected = selectedFolder === folder.id && activeTab === 'batches';
                const count = ASSET_CATALOG.filter((a) => a.folder === folder.id).length;
                return (
                  <button
                    key={folder.id}
                    type="button"
                    onClick={() => handleSelectFolder(folder.id)}
                    className={`w-full px-2.5 py-1.5 rounded-md text-left flex items-center justify-between gap-2 text-[11px] font-mono transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-amber-500/15 text-amber-300'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                    }`}
                  >
                    <span className="truncate">{folder.title}</span>
                    <span className="tabular-nums text-slate-500">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Main Viewport */}
        <main className="flex-1 min-w-0 w-full px-3 py-3 sm:p-6 lg:p-8 overflow-y-auto overflow-x-hidden">
          <div className="w-full max-w-full lg:max-w-7xl mx-auto space-y-4 sm:space-y-6">
            {/* Full-Width Mobile Workspace Tabs */}
            <div className="grid grid-cols-3 md:hidden gap-1 p-1 rounded-xl bg-[#101220] border border-slate-800/80 w-full">
              {(
                [
                  { id: 'batches', label: 'Batches' },
                  { id: 'preview', label: 'Preview' },
                  { id: 'design-system', label: 'Design Specs' },
                ] as const
              ).map((nav) => (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => setActiveTab(nav.id)}
                  className={`py-2 px-2 rounded-lg text-xs font-medium text-center transition-colors cursor-pointer ${
                    activeTab === nav.id
                      ? 'bg-violet-600 text-white font-semibold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {nav.label}
                </button>
              ))}
            </div>

            {activeTab === 'design-system' ? (
              <DesignSystemView />
            ) : activeTab === 'preview' ? (
              <div className="space-y-4 w-full">
                {/* Batch Switcher for Preview */}
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#101220] border border-slate-800/80 w-full sm:w-fit">
                  {BATCHES.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setActiveBatch(b.id)}
                      className={`px-3 py-2 sm:py-1.5 rounded-lg text-xs font-medium whitespace-nowrap truncate cursor-pointer transition-colors ${
                        activeBatch === b.id
                          ? 'bg-violet-600 text-white'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {b.number}. {b.shortTitle}
                    </button>
                  ))}
                </div>
                <LivePreviewComposer activeBatch={activeBatch} />
              </div>
            ) : (
              <>
                {/* Batch Header & Approval Bar */}
                <div className="rounded-2xl bg-[#101220] border border-slate-800/80 p-3.5 sm:p-5 space-y-4 w-full">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="space-y-1 max-w-2xl min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400 font-mono">
                        <span className="truncate max-w-full">
                          {selectedFolder !== 'all' ? selectedFolder : `Batch ${currentBatchMeta.number} of 6`}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{batchAssets.length} assets</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{totalBatchFiles} PNG/JPG files</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {approvedBatches[activeBatch] ? 'Approved' : 'Ready for Review'}
                        </span>
                      </div>
                      <h1 className="text-lg sm:text-xl font-bold text-white break-words">
                        {selectedFolder !== 'all' ? selectedFolder : currentBatchMeta.title}
                      </h1>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {currentBatchMeta.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2 w-full lg:w-auto shrink-0">
                      <button
                        type="button"
                        onClick={() => handleExportZip('batch')}
                        disabled={Boolean(exportStatus?.active)}
                        className="w-full sm:w-auto px-3.5 py-2.5 sm:py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-medium flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download Batch ZIP
                      </button>

                      <button
                        type="button"
                        onClick={handleApproveAndNext}
                        className="w-full sm:w-auto px-3.5 py-2.5 sm:py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                        {currentBatchMeta.number < 6
                          ? `Approve & Next (Batch ${currentBatchMeta.number + 1})`
                          : 'Approve Final Batch'}
                        {currentBatchMeta.number < 6 && <ChevronRight className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  {/* Mobile Batch Strip */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:hidden gap-1.5 pt-3 border-t border-slate-800/80 w-full">
                    {BATCHES.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => handleSelectBatch(b.id)}
                        className={`px-2.5 py-2 rounded-lg text-xs font-medium text-left truncate cursor-pointer ${
                          activeBatch === b.id
                            ? 'bg-violet-600 text-white'
                            : 'bg-slate-800/70 text-slate-300'
                        }`}
                      >
                        {b.number}. {b.shortTitle}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Collapsible Visual Preview */}
                <div className="rounded-2xl bg-[#101220] border border-slate-800/80 p-3.5 sm:p-5 w-full">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-200 min-w-0">
                      <Layers className="w-4 h-4 text-violet-400 shrink-0" />
                      <span className="truncate">Batch {currentBatchMeta.number} Visual Preview</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowInlinePreview((v) => !v)}
                      className="text-xs text-violet-300 hover:text-violet-200 cursor-pointer shrink-0 py-1 px-2"
                    >
                      {showInlinePreview ? 'Hide Preview' : 'Show Preview'}
                    </button>
                  </div>
                  {showInlinePreview && <LivePreviewComposer activeBatch={activeBatch} />}
                </div>

                {/* Filter & Transparency Controls */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 w-full">
                  <div className="relative w-full sm:flex-1 sm:max-w-sm">
                    <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Filter assets by name or folder..."
                      className="w-full pl-9 pr-3 py-2.5 sm:py-2 rounded-lg bg-[#101220] border border-slate-800 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-violet-500"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
                    {selectedFolder !== 'all' && (
                      <button
                        type="button"
                        onClick={() => setSelectedFolder('all')}
                        className="text-xs text-violet-300 hover:text-violet-200 cursor-pointer text-left sm:text-right"
                      >
                        Show all folders in Batch {currentBatchMeta.number}
                      </button>
                    )}

                    <div className="grid grid-cols-3 sm:flex items-center gap-1 p-1 rounded-lg bg-[#101220] border border-slate-800 w-full sm:w-auto">
                      {(
                        [
                          { id: 'dark-alpha', label: 'Dark Alpha' },
                          { id: 'light-alpha', label: 'Light Alpha' },
                          { id: 'navy', label: 'Navy' },
                        ] as const
                      ).map((bg) => (
                        <button
                          key={bg.id}
                          type="button"
                          onClick={() => setSurfaceBg(bg.id)}
                          className={`px-2.5 py-1.5 sm:py-1 rounded text-[11px] font-medium text-center cursor-pointer transition-colors ${
                            surfaceBg === bg.id
                              ? 'bg-violet-600 text-white'
                              : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {bg.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Asset Folders Grid */}
                {groupedByFolder.length === 0 ? (
                  <div className="rounded-2xl bg-[#101220] border border-slate-800/80 p-8 sm:p-10 text-center space-y-2 w-full">
                    <p className="text-sm font-medium text-slate-200">No assets match "{searchQuery}"</p>
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="text-xs text-violet-300 hover:underline cursor-pointer"
                    >
                      Clear filter
                    </button>
                  </div>
                ) : (
                  <div className="space-y-8 w-full">
                    {groupedByFolder.map(([folderId, assets]) => (
                      <section key={folderId} className="space-y-3 w-full">
                        <div className="flex items-center justify-between gap-2 border-b border-slate-800/80 pb-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <FolderOpen className="w-4 h-4 text-amber-400 shrink-0" />
                            <h2 className="font-mono text-xs sm:text-sm font-semibold text-white truncate">
                              {folderId}
                            </h2>
                          </div>
                          <span className="text-xs font-mono tabular-nums text-slate-400 shrink-0">
                            {assets.length} items
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 w-full">
                          {assets.map((asset) => {
                            const activeState =
                              cardStates[asset.id] ?? (asset.states?.[0] ?? 'default');
                            const fileName = getExportFileName(
                              asset,
                              asset.states ? activeState : undefined
                            );

                            return (
                              <div
                                key={asset.id}
                                className="rounded-xl bg-[#101220] border border-slate-800/80 overflow-hidden flex flex-col justify-between w-full"
                              >
                                {/* Transparent Preview Box */}
                                <div
                                  onClick={() => setInspected({ asset, state: activeState })}
                                  className={`relative h-40 p-5 flex items-center justify-center cursor-pointer group ${
                                    surfaceBg === 'dark-alpha'
                                      ? 'alpha-checkerboard'
                                      : surfaceBg === 'light-alpha'
                                      ? 'alpha-checkerboard-light'
                                      : 'bg-[#090B16]'
                                  }`}
                                >
                                  <div className="w-full h-full flex items-center justify-center transition-transform duration-150 group-hover:scale-[1.03]">
                                    {renderAssetVisual(asset, activeState, `card_${asset.id}`)}
                                  </div>
                                  <div className="absolute top-2.5 right-2.5 opacity-75 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity flex items-center gap-1">
                                    <span className="p-1.5 rounded-md bg-black/70 text-slate-200">
                                      <Eye className="w-3.5 h-3.5" />
                                    </span>
                                  </div>
                                </div>

                                {/* Metadata & State Controls */}
                                <div className="p-4 space-y-3 border-t border-slate-800/70">
                                  <div className="flex items-start justify-between gap-2">
                                    <div className="min-w-0">
                                      <h3 className="text-sm font-semibold text-white truncate">
                                        {asset.name}
                                      </h3>
                                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-slate-400 mt-0.5 tabular-nums">
                                        <span>
                                          {asset.width}×{asset.height}
                                        </span>
                                        <span aria-hidden="true">·</span>
                                        <span>{asset.aspectRatio}</span>
                                        <span aria-hidden="true">·</span>
                                        <span>{asset.robloxClass}</span>
                                      </div>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => handleQuickDownload(asset, activeState)}
                                      title={`Download ${fileName}`}
                                      aria-label={`Download ${fileName}`}
                                      className="p-2 rounded-lg bg-slate-800/80 hover:bg-violet-600 text-slate-200 hover:text-white transition-colors shrink-0 cursor-pointer"
                                    >
                                      <Download className="w-3.5 h-3.5" />
                                    </button>
                                  </div>

                                  {asset.states && asset.states.length > 0 && (
                                    <div className="flex flex-wrap gap-1">
                                      {asset.states.map((st) => (
                                        <button
                                          key={st}
                                          type="button"
                                          onClick={() =>
                                            setCardStates((prev) => ({ ...prev, [asset.id]: st }))
                                          }
                                          className={`px-2 py-0.5 rounded text-[10px] font-medium capitalize cursor-pointer transition-colors ${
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

                                  <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                                    {asset.usage}
                                  </p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </section>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </main>
      </div>

      {/* Asset Inspector Modal */}
      <AssetInspectorModal
        asset={inspected?.asset ?? null}
        initialState={inspected?.state}
        onClose={() => setInspected(null)}
      />
    </div>
  );
}
