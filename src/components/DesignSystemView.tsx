import React from 'react';
import { DESIGN_SYSTEM_RULES, EA_PALETTE, FOLDERS } from '../data/designSystem';
import { ASSET_CATALOG } from '../data/assetCatalog';

export const DesignSystemView: React.FC = () => {
  const swatches = [
    { name: 'Deep Royal Purple', hex: EA_PALETTE.deepRoyalPurple, role: 'Primary Brand Base' },
    { name: 'Royal Purple Mid', hex: EA_PALETTE.royalPurpleMid, role: 'Elevated Panels' },
    { name: 'Neon Violet', hex: EA_PALETTE.neonViolet, role: 'Secondary Borders & Focus' },
    { name: 'Gold Accent', hex: EA_PALETTE.goldAccent, role: 'Primary CTAs & Selected Rings' },
    { name: 'Warm Orange', hex: EA_PALETTE.warmOrange, role: 'Secondary Highlights' },
    { name: 'Deep Navy Surface', hex: EA_PALETTE.deepNavySurface, role: 'HUD & Card Backing' },
    { name: 'Fire Element', hex: EA_PALETTE.fireSecondary, role: 'Fire Affinity' },
    { name: 'Water Element', hex: EA_PALETTE.waterPrimary, role: 'Water Affinity' },
    { name: 'Nature Element', hex: EA_PALETTE.naturePrimary, role: 'Nature Affinity' },
    { name: 'Lightning Element', hex: EA_PALETTE.lightningPrimary, role: 'Lightning Affinity' },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 w-full">
      <div>
        <h2 className="text-lg sm:text-xl font-bold text-white">Elemental Arena Visual Identity & Specs</h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Consistent palette, thin-outline geometry, and 17-folder Roblox asset hierarchy shared across all 6 batches.
        </p>
      </div>

      {/* Palette */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-slate-200">Color System</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {swatches.map((s) => (
            <div key={s.name} className="rounded-xl bg-[#101220] border border-slate-800/80 p-3 space-y-2">
              <div
                className="h-12 w-full rounded-lg border border-white/10"
                style={{ backgroundColor: s.hex }}
              />
              <div>
                <div className="text-xs font-semibold text-slate-100">{s.name}</div>
                <div className="text-[11px] font-mono text-slate-400">{s.hex}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{s.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Rules */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-slate-200">Production & Roblox Engineering Rules</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {DESIGN_SYSTEM_RULES.map((rule) => (
            <div key={rule.title} className="rounded-xl bg-[#101220] border border-slate-800/80 p-4">
              <div className="text-sm font-semibold text-white">{rule.title}</div>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{rule.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 17-Folder Inventory */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-slate-200">17-Folder Output Architecture</h3>
        <div className="rounded-xl bg-[#101220] border border-slate-800/80 overflow-x-auto w-full">
          <table className="w-full min-w-[520px] text-left text-xs">
            <thead className="border-b border-slate-800 text-slate-400">
              <tr>
                <th className="py-2.5 px-3 sm:px-4 font-medium">Folder</th>
                <th className="py-2.5 px-3 sm:px-4 font-medium">Batch</th>
                <th className="py-2.5 px-3 sm:px-4 font-medium text-right">Base Assets</th>
                <th className="py-2.5 px-3 sm:px-4 font-medium text-right">Exported Files (incl. states)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {FOLDERS.map((folder) => {
                const items = ASSET_CATALOG.filter((a) => a.folder === folder.id);
                const totalFiles = items.reduce((acc, item) => acc + (item.states?.length ?? 1), 0);
                return (
                  <tr key={folder.id} className="hover:bg-slate-800/30">
                    <td className="py-2.5 px-3 sm:px-4 font-mono text-violet-300">{folder.title}</td>
                    <td className="py-2.5 px-3 sm:px-4 text-slate-300 capitalize">{folder.batch.replace('batch', 'Batch ')}</td>
                    <td className="py-2.5 px-3 sm:px-4 text-right font-mono tabular-nums text-slate-200">{items.length}</td>
                    <td className="py-2.5 px-3 sm:px-4 text-right font-mono tabular-nums text-amber-300">{totalFiles}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
