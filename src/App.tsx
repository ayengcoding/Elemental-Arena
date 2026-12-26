import { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { BackdropId, NavTab, RarityId, SkillId } from './types/rarity';
import { exportFullBundleZip } from './utils/exportPng';
import { MatrixView } from './components/MatrixView';
import { LayerStudio } from './components/LayerStudio';
import { StatesView } from './components/StatesView';
import { FramesAndGearView } from './components/FramesAndGearView';
import { LobbyKitView } from './components/LobbyKitView';
import { GlideHudView } from './components/GlideHudView';
import { MonstersView } from './components/MonstersView';
import { RobloxGuideView } from './components/RobloxGuideView';

const NAV_ITEMS: Array<{ id: NavTab; label: string }> = [
  { id: 'matrix', label: 'Matrix' },
  { id: 'studio', label: 'Layer Studio' },
  { id: 'states', label: 'States' },
  { id: 'gear', label: 'Aeris Gear' },
  { id: 'lobby', label: 'Lobby UI' },
  { id: 'glide', label: 'Glide HUD' },
  { id: 'monsters', label: 'Monsters' },
  { id: 'roblox', label: 'Roblox Guide' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('monsters');
  const [backdrop, setBackdrop] = useState<BackdropId>('arena-violet');
  const [evolvedGlyph, setEvolvedGlyph] = useState(true);
  const [animated, setAnimated] = useState(true);
  const [resolution, setResolution] = useState(512);

  const [selectedRarity, setSelectedRarity] = useState<RarityId>('mythic');
  const [selectedSkill, setSelectedSkill] = useState<SkillId>('starbolt');

  const [exporting, setExporting] = useState(false);
  const [exportLabel, setExportLabel] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const handleInspect = (rarity: RarityId, skill: SkillId) => {
    setSelectedRarity(rarity);
    setSelectedSkill(skill);
    setActiveTab('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExportZip = async () => {
    if (exporting) return;
    setExporting(true);
    setExportLabel('Preparing assets...');
    try {
      await exportFullBundleZip(resolution, evolvedGlyph, (label) => {
        setExportLabel(label);
      });
      notify(`Exported elemental-arena-aeris-ui-${resolution}px.zip`);
    } catch {
      notify('Export failed — please retry');
    } finally {
      setExporting(false);
      setExportLabel('');
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Three-zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-violet-300/12 bg-[#0b0916]/88 backdrop-blur-md">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <button
            onClick={() => setActiveTab('matrix')}
            className="font-display text-lg font-bold tracking-tight text-[#f4f2fb] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Elemental Arena
          </button>

          <nav className="hidden md:flex items-center gap-5" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'text-[#f4f2fb]' : 'text-[#9e98b6] hover:text-[#e6e2f8]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-violet-400" />
                  )}
                </button>
              );
            })}
          </nav>

          <button
            onClick={handleExportZip}
            disabled={exporting}
            className="inline-flex items-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-60 px-4 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {exporting ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>{exportLabel || 'Exporting...'}</span>
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5" />
                <span>Export ZIP</span>
              </>
            )}
          </button>
        </div>

        {/* Mobile navigation row */}
        <nav className="flex md:hidden items-center gap-4 overflow-x-auto px-4 pb-2.5 border-t border-violet-300/10 pt-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={`mob-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === item.id ? 'text-violet-300' : 'text-[#9e98b6]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      {/* Main content viewport */}
      <main className="mx-auto w-full max-w-[1360px] flex-1 px-4 sm:px-6 py-8 sm:py-10">
        {activeTab === 'matrix' && (
          <MatrixView
            backdrop={backdrop}
            onBackdropChange={setBackdrop}
            evolvedGlyph={evolvedGlyph}
            onEvolvedGlyphChange={setEvolvedGlyph}
            animated={animated}
            onAnimatedChange={setAnimated}
            resolution={resolution}
            onInspect={handleInspect}
            onNotify={notify}
          />
        )}

        {activeTab === 'studio' && (
          <LayerStudio
            selectedRarity={selectedRarity}
            selectedSkill={selectedSkill}
            onSelectRarity={setSelectedRarity}
            onSelectSkill={setSelectedSkill}
            backdrop={backdrop}
            onBackdropChange={setBackdrop}
            evolvedGlyph={evolvedGlyph}
            onEvolvedGlyphChange={setEvolvedGlyph}
            animated={animated}
            resolution={resolution}
            onResolutionChange={setResolution}
            onNotify={notify}
          />
        )}

        {activeTab === 'states' && (
          <StatesView
            backdrop={backdrop}
            evolvedGlyph={evolvedGlyph}
            animated={animated}
          />
        )}

        {activeTab === 'gear' && (
          <FramesAndGearView
            backdrop={backdrop}
            onBackdropChange={setBackdrop}
            resolution={resolution}
            animated={animated}
            onNotify={notify}
          />
        )}

        {activeTab === 'lobby' && (
          <LobbyKitView
            backdrop={backdrop}
            onBackdropChange={setBackdrop}
            onNotify={notify}
          />
        )}

        {activeTab === 'glide' && (
          <GlideHudView
            backdrop={backdrop}
            onBackdropChange={setBackdrop}
            resolution={resolution}
            onResolutionChange={setResolution}
            onNotify={notify}
          />
        )}

        {activeTab === 'monsters' && (
          <MonstersView
            backdrop={backdrop}
            onBackdropChange={setBackdrop}
            onNotify={notify}
          />
        )}

        {activeTab === 'roblox' && <RobloxGuideView onNotify={notify} />}
      </main>

      {/* Quiet minimal footer */}
      <footer className="border-t border-violet-300/10 py-6">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#8e88a8]">
          <span>Elemental Arena · Aeris Rarity UI Design System</span>
          <span className="font-mono tabular-nums">RGBA PNG · Transparent Alpha · {resolution}px</span>
        </div>
      </footer>

      {/* Notification toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 rounded-lg border border-violet-300/30 bg-[#17122c]/95 px-4 py-2.5 text-xs font-medium text-[#f4f2fb] shadow-xl backdrop-blur-md"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
