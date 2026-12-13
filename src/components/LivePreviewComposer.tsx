import React, { useEffect, useRef, useState } from 'react';
import { AssetState, BatchId } from '../types/assets';
import { ASSET_CATALOG, RASTER_ARTWORK } from '../data/assetCatalog';
import { renderAssetVisual } from '../assets/renderers/renderAsset';

interface LivePreviewComposerProps {
  activeBatch: BatchId;
}

const byId = (id: string) => ASSET_CATALOG.find((a) => a.id === id)!;

const BASE_STAGE_WIDTH = 900;
const BASE_STAGE_HEIGHT = 506.25;

interface ResponsiveStageProps {
  className?: string;
  children: React.ReactNode;
}

const ResponsiveStage: React.FC<ResponsiveStageProps> = ({ className = '', children }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = useState(BASE_STAGE_WIDTH);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const w = el.clientWidth;
      if (w > 0) setContainerWidth(w);
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scale = containerWidth / BASE_STAGE_WIDTH;
  const scaledHeight = Math.max(160, Math.round(BASE_STAGE_HEIGHT * scale));

  return (
    <div
      ref={containerRef}
      className="w-full relative overflow-hidden rounded-xl border border-violet-500/25"
      style={{ height: `${scaledHeight}px` }}
    >
      <div
        className={`absolute top-0 left-0 origin-top-left select-none ${className}`}
        style={{
          width: `${BASE_STAGE_WIDTH}px`,
          height: `${BASE_STAGE_HEIGHT}px`,
          transform: `scale(${scale})`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const LivePreviewComposer: React.FC<LivePreviewComposerProps> = ({ activeBatch }) => {
  // Batch 1 state
  const [activeNav, setActiveNav] = useState<'home' | 'heroes' | 'skins' | 'shop' | 'missions'>('home');
  const [heroIndex, setHeroIndex] = useState(0);
  const [selectedMode, setSelectedMode] = useState<'classic' | 'ranked' | 'ai'>('classic');

  // Batch 2 state
  const [draftStatus, setDraftStatus] = useState<
    | 'status_selecting_hero_bg'
    | 'status_waiting_players_bg'
    | 'status_hero_locked_bg'
    | 'status_enemy_picking_bg'
    | 'status_preparing_match_bg'
    | 'status_match_found_bg'
    | 'status_match_cancelled_bg'
  >('status_selecting_hero_bg');
  const [selectedHeroSlot, setSelectedHeroSlot] = useState(0);
  const [heroLockedIn, setHeroLockedIn] = useState(false);

  // Batch 3 state
  const [loadPct, setLoadPct] = useState(68);
  const [explodeLayers, setExplodeLayers] = useState(false);

  // Batch 4 state
  const [skillStates, setSkillStates] = useState<Record<string, AssetState>>({
    skill_basic_attack: 'ready',
    skill_slot_1: 'ready',
    skill_slot_2: 'cooldown',
    skill_slot_3: 'selected',
    skill_ultimate: 'ready',
    skill_passive: 'default',
    skill_dash: 'ready',
    skill_special: 'disabled',
  });
  const [joyOffset, setJoyOffset] = useState({ x: 14, y: -10 });
  const [autoRunOn, setAutoRunOn] = useState(false);

  // Batch 5 state
  const [matchOutcome, setMatchOutcome] = useState<'victory' | 'defeat'>('victory');
  const [showObjectiveBanner, setShowObjectiveBanner] = useState(false);

  // Batch 6 state
  const [kitTab, setKitTab] = useState(0);
  const [toggleOn, setToggleOn] = useState(true);
  const [checkOn, setCheckOn] = useState(true);
  const [radioIdx, setRadioIdx] = useState(0);

  const cycleSkillState = (id: string) => {
    const order: AssetState[] = ['ready', 'selected', 'cooldown', 'disabled', 'default'];
    const cur = skillStates[id] ?? 'default';
    const next = order[(order.indexOf(cur) + 1) % order.length];
    setSkillStates((prev) => ({ ...prev, [id]: next }));
  };

  if (activeBatch === 'batch1') {
    const heroes = [
      {
        name: 'IGNIS',
        role: 'Pyromancer · Fire',
        img: RASTER_ARTWORK.heroPyromancer,
        elementId: 'lobby_element_badge_fire',
      },
      {
        name: 'VALKYR',
        role: 'Storm Blade · Tempest',
        img: RASTER_ARTWORK.heroTempest,
        elementId: 'lobby_element_badge_lightning',
      },
    ];
    const hero = heroes[heroIndex % heroes.length];

    return (
      <div className="space-y-3 w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-slate-100">
              Interactive Lobby Screen Composition (Mobile & Desktop 16:9)
            </h3>
            <p className="text-xs text-slate-400">
              Empty UI assets composed with simulated dynamic Roblox TextLabels — center hero bust stays completely unobstructed.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400 font-mono shrink-0">
            <span>Mode: {selectedMode.toUpperCase()}</span>
            <span>·</span>
            <span>Hero: {hero.name}</span>
          </div>
        </div>

        <ResponsiveStage className="bg-[#0A0817]">
          {/* Subtle atmospheric backdrop */}
          <img
            src={RASTER_ARTWORK.loadingBackdrop}
            alt="Lobby environment"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-30 blur-[1px]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0716]/90 via-[#140A29]/45 to-[#0A0716]/90" />

          {/* Top Bar: Profile + Shortcuts */}
          <div className="relative z-10 flex items-center justify-between px-5 pt-3.5">
            {/* Profile cluster */}
            <div className="flex items-center gap-2.5">
              <div className="relative w-11 h-11">
                <img
                  src={hero.img}
                  alt="Player avatar"
                  referrerPolicy="no-referrer"
                  className="w-full h-full rounded-full object-cover p-1"
                />
                <div className="absolute inset-0">
                  {renderAssetVisual(byId('profile_avatar_frame'), 'default', 'lp_av')}
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4">
                  {renderAssetVisual(byId('profile_online_indicator'), 'default', 'lp_on')}
                </div>
              </div>
              <div className="relative w-44 h-8 flex items-center px-3">
                <div className="absolute inset-0">
                  {renderAssetVisual(byId('profile_nameplate_bg'), 'default', 'lp_np')}
                </div>
                <div className="relative z-10 flex items-center gap-1.5">
                  <div className="w-4 h-4 shrink-0">
                    {renderAssetVisual(byId('profile_crown_icon'), 'default', 'lp_cr')}
                  </div>
                  <span className="text-[11px] font-semibold text-white truncate">AetherKnight</span>
                </div>
              </div>
              <div className="relative w-7 h-7 flex items-center justify-center">
                <div className="absolute inset-0">
                  {renderAssetVisual(byId('profile_level_badge'), 'default', 'lp_lv')}
                </div>
                <span className="relative z-10 text-[10px] font-bold font-mono text-amber-300">42</span>
              </div>
              <div className="flex flex-col gap-0.5 w-28">
                <div className="relative h-2.5">
                  <div className="absolute inset-0">
                    {renderAssetVisual(byId('profile_xp_bar_bg'), 'default', 'lp_xpbg')}
                  </div>
                  <div className="absolute inset-y-0.5 left-1 right-1 overflow-hidden">
                    <div className="h-full w-[72%]">
                      {renderAssetVisual(byId('profile_xp_bar_fill'), 'default', 'lp_xpf', 'w-full h-full object-cover')}
                    </div>
                  </div>
                </div>
                <span className="text-[9px] text-violet-200/80 font-mono">XP 72%</span>
              </div>
            </div>

            {/* Right top shortcuts */}
            <div className="flex items-center gap-2">
              {[
                { id: 'shortcut_events', label: 'Events' },
                { id: 'shortcut_battlepass', label: 'Pass' },
                { id: 'shortcut_daily_rewards', label: 'Daily' },
                { id: 'shortcut_lucky_spin', label: 'Spin' },
                { id: 'shortcut_mail', label: 'Mail' },
              ].map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  title={sc.label}
                  className="flex flex-col items-center gap-0.5 px-1.5 py-1 rounded-lg hover:bg-violet-500/15 transition-colors cursor-pointer"
                >
                  <div className="w-7 h-7">{renderAssetVisual(byId(sc.id), 'default', `lp_${sc.id}`)}</div>
                  <span className="text-[9px] text-violet-200">{sc.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Main 3-column lobby body */}
          <div className="relative z-10 grid grid-cols-12 items-center h-[calc(100%-64px)] px-5 pb-4 gap-3">
            {/* Left Nav Rail */}
            <div className="col-span-3 flex flex-col gap-1.5 max-w-[172px]">
              {(
                [
                  { key: 'home', icon: 'nav_icon_home', label: 'Lobby' },
                  { key: 'heroes', icon: 'nav_icon_heroes', label: 'Heroes' },
                  { key: 'skins', icon: 'nav_icon_skins', label: 'Skins' },
                  { key: 'shop', icon: 'nav_icon_shop', label: 'Shop' },
                  { key: 'missions', icon: 'nav_icon_missions', label: 'Missions' },
                ] as const
              ).map((item) => {
                const isSelected = activeNav === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setActiveNav(item.key)}
                    className="relative h-10 w-full flex items-center px-3 gap-2 text-left cursor-pointer group"
                  >
                    <div className="absolute inset-0">
                      {renderAssetVisual(
                        byId('nav_btn_bg'),
                        isSelected ? 'selected' : 'default',
                        `lp_nav_${item.key}`,
                        'w-full h-full object-fill'
                      )}
                    </div>
                    <div className="relative z-10 w-5 h-5 shrink-0">
                      {renderAssetVisual(byId(item.icon), 'default', `lp_ico_${item.key}`)}
                    </div>
                    <span className="relative z-10 text-xs font-semibold text-white truncate">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Center Unobstructed Hero Stage */}
            <div className="col-span-5 h-full flex flex-col items-center justify-end pb-1 relative">
              <div className="relative flex items-center justify-center w-full h-[75%]">
                <button
                  type="button"
                  onClick={() => setHeroIndex((i) => (i + 1) % 2)}
                  aria-label="Previous hero"
                  className="w-8 h-8 shrink-0 hover:scale-105 active:scale-95 transition-transform cursor-pointer z-10"
                >
                  {renderAssetVisual(byId('lobby_char_arrow_left'), 'default', 'lp_cl')}
                </button>

                <div className="relative h-full aspect-square mx-2 rounded-xl overflow-hidden">
                  <img
                    src={hero.img}
                    alt={hero.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 pointer-events-none">
                    {renderAssetVisual(byId('lobby_char_selected_frame'), 'default', 'lp_csf', 'w-full h-full object-fill')}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setHeroIndex((i) => (i + 1) % 2)}
                  aria-label="Next hero"
                  className="w-8 h-8 shrink-0 hover:scale-105 active:scale-95 transition-transform cursor-pointer z-10"
                >
                  {renderAssetVisual(byId('lobby_char_arrow_right'), 'default', 'lp_cr2')}
                </button>
              </div>

              {/* Nameplate strictly below portrait — never covering head */}
              <div className="relative mt-1.5 flex items-center justify-center w-52 h-9">
                <div className="absolute inset-0">
                  {renderAssetVisual(byId('lobby_char_nameplate'), 'default', 'lp_cnp', 'w-full h-full object-fill')}
                </div>
                <div className="relative z-10 flex items-center gap-2">
                  <div className="w-5 h-5">
                    {renderAssetVisual(byId(hero.elementId), 'default', 'lp_heb')}
                  </div>
                  <div className="leading-tight">
                    <div className="text-[11px] font-bold tracking-wide text-white">{hero.name}</div>
                    <div className="text-[8px] text-amber-200/90">{hero.role}</div>
                  </div>
                </div>
              </div>
              <div className="w-20 h-4 mt-0.5">
                {renderAssetVisual(byId('lobby_char_rarity_indicator'), 'default', 'lp_rar')}
              </div>
            </div>

            {/* Right Column: Arena Preview + Modes + Quick Match */}
            <div className="col-span-4 h-full flex flex-col justify-end gap-2">
              {/* Arena Preview */}
              <div className="relative aspect-video w-full rounded-lg overflow-hidden">
                <img
                  src={RASTER_ARTWORK.lobbyArenaPreview}
                  alt="Arena preview"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 pointer-events-none">
                  {renderAssetVisual(byId('lobby_arena_preview_frame'), 'default', 'lp_apf', 'w-full h-full object-fill')}
                </div>
              </div>

              {/* Mode Selector Strip */}
              <div className="grid grid-cols-3 gap-1.5">
                {(
                  [
                    { key: 'classic', label: '5v5 Classic', icon: 'mode_icon_classic' },
                    { key: 'ranked', label: 'Ranked', icon: 'mode_icon_ranked' },
                    { key: 'ai', label: 'Bot AI', icon: 'mode_icon_bot_ai' },
                  ] as const
                ).map((m) => {
                  const sel = selectedMode === m.key;
                  return (
                    <button
                      key={m.key}
                      type="button"
                      onClick={() => setSelectedMode(m.key)}
                      className="relative h-12 flex flex-col items-center justify-center cursor-pointer"
                    >
                      <div className="absolute inset-0">
                        {renderAssetVisual(
                          byId(sel ? 'mode_card_selected_bg' : 'mode_card_bg'),
                          'default',
                          `lp_md_${m.key}`,
                          'w-full h-full object-fill'
                        )}
                      </div>
                      <div className="relative z-10 w-5 h-5">
                        {renderAssetVisual(byId(m.icon), 'default', `lp_mdi_${m.key}`)}
                      </div>
                      <span className="relative z-10 text-[9px] font-semibold text-white">{m.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Primary CTA: Quick Match */}
              <button
                type="button"
                className="relative h-12 w-full flex items-center justify-center cursor-pointer hover:brightness-110 active:translate-y-0.5 transition-all"
              >
                <div className="absolute inset-0">
                  {renderAssetVisual(byId('lobby_btn_quick_match'), 'default', 'lp_qm', 'w-full h-full object-fill')}
                </div>
                <span className="relative z-10 text-sm font-extrabold tracking-wider text-white drop-shadow">
                  QUICK MATCH
                </span>
              </button>
            </div>
          </div>
        </ResponsiveStage>
      </div>
    );
  }

  if (activeBatch === 'batch2') {
    const statusLabels = {
      status_selecting_hero_bg: 'SELECTING HERO · 00:24',
      status_waiting_players_bg: 'WAITING FOR PLAYERS (8/10)',
      status_hero_locked_bg: 'HERO LOCKED IN',
      status_enemy_picking_bg: 'ENEMY TEAM PICKING',
      status_preparing_match_bg: 'PREPARING MATCH...',
      status_match_found_bg: 'MATCH FOUND!',
      status_match_cancelled_bg: 'MATCH CANCELLED',
    } as const;
    type DraftStatusKey = keyof typeof statusLabels;

    return (
      <div className="space-y-3 w-full">
        <div className="flex flex-col gap-2.5">
          <div>
            <h3 className="text-sm font-semibold text-slate-100">
              Interactive Hero Selection & 5v5 Matchmaking Screen
            </h3>
            <p className="text-xs text-slate-400">
              Test status banner variations, team slots, banned/locked/selected frames, and Lock-In confirmation.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5 w-full">
            {(Object.keys(statusLabels) as DraftStatusKey[]).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setDraftStatus(st)}
                className={`px-2.5 py-1.5 rounded-md text-[11px] font-medium cursor-pointer transition-colors text-center truncate ${
                  draftStatus === st
                    ? 'bg-violet-600 text-white'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {statusLabels[st].split('·')[0].trim()}
              </button>
            ))}
          </div>
        </div>

        <ResponsiveStage className="bg-[#090B15] p-3.5 flex flex-col justify-between">
          {/* Top Status Banner */}
          <div className="flex justify-center">
            <div className="relative w-80 h-11 flex items-center justify-center">
              <div className="absolute inset-0">
                {renderAssetVisual(byId(draftStatus), 'default', 'lp_ds', 'w-full h-full object-fill')}
              </div>
              <span className="relative z-10 text-xs font-bold tracking-wider text-white">
                {statusLabels[draftStatus]}
              </span>
            </div>
          </div>

          {/* 3-Column Draft Layout */}
          <div className="grid grid-cols-12 gap-3 flex-1 items-center my-2 min-h-0">
            {/* Blue Team */}
            <div className="col-span-3 relative h-full p-2.5 flex flex-col justify-between">
              <div className="absolute inset-0">
                {renderAssetVisual(byId('team_blue_panel'), 'default', 'lp_tbp', 'w-full h-full object-fill')}
              </div>
              <div className="relative z-10 text-[10px] font-bold tracking-wider text-sky-300 px-1">
                BLUE TEAM
              </div>
              <div className="relative z-10 flex flex-col gap-1.5">
                {[0, 1, 2, 3].map((slot) => (
                  <div key={slot} className="relative h-10 flex items-center px-2 gap-2">
                    <div className="absolute inset-0">
                      {renderAssetVisual(
                        byId(slot === 0 ? 'team_selected_slot' : 'team_empty_slot'),
                        'default',
                        `lp_bs_${slot}`,
                        'w-full h-full object-fill'
                      )}
                    </div>
                    <div className="relative z-10 w-6 h-6 rounded-full overflow-hidden bg-slate-900">
                      {slot <= 1 && (
                        <img
                          src={slot === 0 ? RASTER_ARTWORK.heroPyromancer : RASTER_ARTWORK.heroTempest}
                          alt="Ally"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <span className="relative z-10 text-[10px] text-white font-medium truncate">
                      {slot === 0 ? 'You (Ignis)' : slot === 1 ? 'NovaStorm' : 'Selecting...'}
                    </span>
                    <div className="relative z-10 ml-auto w-4 h-4">
                      {renderAssetVisual(
                        byId(slot === 0 && heroLockedIn ? 'player_ready_indicator' : 'player_loading_indicator'),
                        'default',
                        `lp_bi_${slot}`
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Center Hero Grid */}
            <div className="col-span-6 flex flex-col items-center justify-between h-full py-1">
              <div className="grid grid-cols-4 gap-2 w-full max-w-md">
                {[
                  { name: 'Ignis', img: RASTER_ARTWORK.heroPyromancer, state: 'pick' },
                  { name: 'Valkyr', img: RASTER_ARTWORK.heroTempest, state: 'pick' },
                  { name: 'Sylva', img: RASTER_ARTWORK.heroTempest, state: 'banned' },
                  { name: 'Kael', img: RASTER_ARTWORK.heroPyromancer, state: 'locked' },
                ].map((h, idx) => {
                  const frameId =
                    h.state === 'banned'
                      ? 'hero_portrait_banned_frame'
                      : h.state === 'locked'
                      ? 'hero_portrait_locked_frame'
                      : selectedHeroSlot === idx
                      ? 'hero_portrait_selected_frame'
                      : 'hero_portrait_frame';
                  return (
                    <button
                      key={h.name}
                      type="button"
                      onClick={() => h.state === 'pick' && setSelectedHeroSlot(idx)}
                      className="relative aspect-square rounded-lg overflow-hidden cursor-pointer"
                    >
                      <img
                        src={h.img}
                        alt={h.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0">
                        {renderAssetVisual(byId(frameId), 'default', `lp_hpf_${idx}`, 'w-full h-full object-fill')}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Hero Info Panel + Confirm */}
              <div className="relative w-full max-w-md h-24 p-3 flex items-center justify-between">
                <div className="absolute inset-0">
                  {renderAssetVisual(byId('hero_info_panel'), 'default', 'lp_hip', 'w-full h-full object-fill')}
                </div>
                <div className="relative z-10 flex items-center gap-2.5">
                  <div className="w-8 h-8">
                    {renderAssetVisual(byId('hero_class_icon_mage'), 'default', 'lp_hci')}
                  </div>
                  <div className="w-6 h-6">
                    {renderAssetVisual(byId('hero_element_icon_fire'), 'default', 'lp_hei')}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">
                      {selectedHeroSlot === 0 ? 'Ignis — Solar Pyromancer' : 'Valkyr — Storm Blade'}
                    </div>
                    <div className="w-16 h-4 mt-0.5">
                      {renderAssetVisual(byId('hero_rarity_indicator'), 'default', 'lp_hri')}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setHeroLockedIn((v) => !v)}
                  className="relative z-10 w-32 h-10 flex items-center justify-center cursor-pointer"
                >
                  <div className="absolute inset-0">
                    {renderAssetVisual(
                      byId('hero_confirm_btn'),
                      heroLockedIn ? 'disabled' : 'default',
                      'lp_hcb',
                      'w-full h-full object-fill'
                    )}
                  </div>
                  <span className="relative z-10 text-xs font-bold text-white">
                    {heroLockedIn ? 'LOCKED IN' : 'LOCK IN'}
                  </span>
                </button>
              </div>
            </div>

            {/* Red Team */}
            <div className="col-span-3 relative h-full p-2.5 flex flex-col justify-between">
              <div className="absolute inset-0">
                {renderAssetVisual(byId('team_red_panel'), 'default', 'lp_trp', 'w-full h-full object-fill')}
              </div>
              <div className="relative z-10 text-[10px] font-bold tracking-wider text-rose-300 text-right px-1">
                RED TEAM
              </div>
              <div className="relative z-10 flex flex-col gap-1.5">
                {[0, 1, 2, 3].map((slot) => (
                  <div key={slot} className="relative h-10 flex items-center px-2 gap-2 justify-end">
                    <div className="absolute inset-0">
                      {renderAssetVisual(byId('team_empty_slot'), 'default', `lp_rs_${slot}`, 'w-full h-full object-fill')}
                    </div>
                    <div className="relative z-10 w-4 h-4 mr-auto">
                      {renderAssetVisual(
                        byId(slot === 3 ? 'player_disconnected_indicator' : 'player_ready_indicator'),
                        'default',
                        `lp_ri_${slot}`
                      )}
                    </div>
                    <span className="relative z-10 text-[10px] text-slate-200 truncate">
                      {slot === 3 ? 'Reconnecting' : `Rival_${slot + 1}`}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ResponsiveStage>
      </div>
    );
  }

  if (activeBatch === 'batch3') {
    return (
      <div className="space-y-3 w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-100">
              3-Layer Separated Loading Screen Preview
            </h3>
            <p className="text-xs text-slate-400">
              Drag progress slider to test Roblox dynamic UDim2 fill resizing inside the separated Frame, Track, and Fill layers.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 w-full sm:w-auto">
            <label className="flex items-center gap-2.5 text-xs text-slate-300 w-full sm:w-auto">
              <span className="font-mono tabular-nums w-10 shrink-0">{loadPct}%</span>
              <input
                type="range"
                min={0}
                max={100}
                value={loadPct}
                onChange={(e) => setLoadPct(Number(e.target.value))}
                className="accent-violet-500 flex-1 sm:w-32"
              />
            </label>
            <button
              type="button"
              onClick={() => setExplodeLayers((v) => !v)}
              className="w-full sm:w-auto px-3 py-2 rounded-lg text-xs font-medium bg-violet-600/25 border border-violet-500/40 text-violet-200 hover:bg-violet-600/40 cursor-pointer whitespace-nowrap"
            >
              {explodeLayers ? 'Combine 3 Layers' : 'Inspect 3 Layers'}
            </button>
          </div>
        </div>

        <ResponsiveStage className="bg-[#090B15] flex flex-col justify-between p-5">
          <img
            src={RASTER_ARTWORK.loadingBackdrop}
            alt="Loading backdrop"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080712]/90 via-[#080712]/25 to-[#080712]/70" />

          {/* Top match prep badge */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="relative w-56 h-9 flex items-center justify-center">
              <div className="absolute inset-0">
                {renderAssetVisual(byId('loading_match_prep_badge'), 'default', 'lp_mpb', 'w-full h-full object-fill')}
              </div>
              <span className="relative z-10 text-[11px] font-bold tracking-wider text-amber-200">
                RANKED 5V5 · ARENA
              </span>
            </div>
            <div className="w-10 h-10 animate-spin" style={{ animationDuration: '4s' }}>
              {renderAssetVisual(byId('loading_spinner'), 'default', 'lp_spin')}
            </div>
          </div>

          {/* Center Emblem + Sample Player Cards */}
          <div className="relative z-10 flex items-center justify-center gap-6 my-auto">
            {[RASTER_ARTWORK.heroPyromancer, RASTER_ARTWORK.heroTempest].map((img, i) => (
              <div key={i} className="relative w-24 h-36 rounded-xl overflow-hidden">
                <img src={img} alt="Player card" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                <div className="absolute inset-0">
                  {renderAssetVisual(byId('loading_player_portrait_frame'), 'default', `lp_lpf_${i}`, 'w-full h-full object-fill')}
                </div>
                <span className="absolute bottom-1.5 inset-x-0 text-center text-[10px] font-semibold text-white">
                  {i === 0 ? 'Ignis' : 'Valkyr'}
                </span>
              </div>
            ))}
            <div className="w-24 h-24">
              {renderAssetVisual(byId('loading_elemental_emblem'), 'default', 'lp_lee')}
            </div>
          </div>

          {/* 3-Layer Loading Bar */}
          <div className="relative z-10 flex flex-col items-center gap-2">
            {explodeLayers ? (
              <div className="w-full max-w-2xl space-y-2 bg-black/70 p-3 rounded-xl border border-violet-500/30">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-mono text-amber-300 w-32 shrink-0">1. Outer Frame</span>
                  <div className="h-7 flex-1">
                    {renderAssetVisual(byId('loading_bar_frame'), 'default', 'lp_ex1', 'w-full h-full object-fill')}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-mono text-violet-300 w-32 shrink-0">2. Empty Track</span>
                  <div className="h-4 flex-1">
                    {renderAssetVisual(byId('loading_bar_track'), 'default', 'lp_ex2', 'w-full h-full object-fill')}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-mono text-emerald-300 w-32 shrink-0">3. Fill ({loadPct}%)</span>
                  <div className="h-3 flex-1 bg-slate-900/60 rounded-full overflow-hidden">
                    <div className="h-full transition-all duration-100" style={{ width: `${loadPct}%` }}>
                      {renderAssetVisual(byId('loading_bar_fill'), 'default', 'lp_ex3', 'w-full h-full object-cover')}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative w-full max-w-2xl h-11 flex items-center justify-center px-4">
                <div className="relative w-full h-4">
                  <div className="absolute inset-0">
                    {renderAssetVisual(byId('loading_bar_track'), 'default', 'lp_lbt', 'w-full h-full object-fill')}
                  </div>
                  <div className="absolute inset-y-0.5 left-1 right-1 overflow-hidden rounded-full">
                    <div className="h-full transition-all duration-100" style={{ width: `${loadPct}%` }}>
                      {renderAssetVisual(byId('loading_bar_fill'), 'default', 'lp_lbf', 'w-full h-full object-cover')}
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 pointer-events-none">
                  {renderAssetVisual(byId('loading_bar_frame'), 'default', 'lp_lbfr', 'w-full h-full object-fill')}
                </div>
              </div>
            )}
            <span className="text-[11px] font-mono tabular-nums text-violet-200">
              Loading Arena Assets · {loadPct}%
            </span>
          </div>
        </ResponsiveStage>
      </div>
    );
  }

  if (activeBatch === 'batch4') {
    const handleJoystickPointer = (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.buttons !== 1 && e.pointerType !== 'touch') return;
      const rect = e.currentTarget.getBoundingClientRect();
      const normFactor = rect.width > 0 ? 128 / rect.width : 1;
      const rawDx = (e.clientX - (rect.left + rect.width / 2)) * normFactor;
      const rawDy = (e.clientY - (rect.top + rect.height / 2)) * normFactor;
      const dx = Math.max(-28, Math.min(28, rawDx));
      const dy = Math.max(-28, Math.min(28, rawDy));
      setJoyOffset({ x: dx, y: dy });
    };

    return (
      <div className="space-y-3 w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-slate-100">
              Interactive 3D-Sculpted Mobile MOBA Battlefield HUD
            </h3>
            <p className="text-xs text-slate-400">
              Center battlefield remains unobstructed. Tap any 3D skill medallion to cycle states (Ready / Selected / Cooldown / Disabled).
            </p>
          </div>
          <span className="text-xs font-mono text-violet-300 shrink-0">3D Sculpted · 16:9 Safe Area</span>
        </div>

        <ResponsiveStage className="bg-[#080912]">
          {/* Battlefield floor preview */}
          <img
            src={RASTER_ARTWORK.lobbyArenaPreview}
            alt="Battlefield"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-60"
          />

          {/* Center Battlefield Targeting Indicators */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="relative w-48 h-48 flex items-center justify-center">
              {renderAssetVisual(byId('attack_range_circle'), 'default', 'lp_arc')}
              <div className="absolute w-24 h-24">
                {renderAssetVisual(byId('target_selection_ring'), 'default', 'lp_tsr')}
              </div>
              <div className="absolute -top-3 w-28 h-4.5">
                {renderAssetVisual(byId('enemy_hp_bar_frame'), 'default', 'lp_ehp', 'w-full h-full object-fill')}
              </div>
            </div>
          </div>

          {/* Top-Left Player HUD */}
          <div className="absolute top-3.5 left-3.5 flex items-center gap-2.5">
            <div className="relative w-16 h-16">
              <img
                src={RASTER_ARTWORK.heroPyromancer}
                alt="Hero"
                referrerPolicy="no-referrer"
                className="w-full h-full rounded-full object-cover p-1.5"
              />
              <div className="absolute inset-0">
                {renderAssetVisual(byId('hud_player_avatar_frame'), 'default', 'lp_hpaf')}
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 flex items-center justify-center">
                <div className="absolute inset-0">
                  {renderAssetVisual(byId('hud_player_level_badge'), 'default', 'lp_hplb')}
                </div>
                <span className="relative z-10 text-[10px] font-bold font-mono text-amber-300">11</span>
              </div>
            </div>
            <div className="space-y-1.5 w-44">
              <div className="relative h-4.5">
                <div className="absolute inset-0">
                  {renderAssetVisual(byId('hud_hp_bar_bg'), 'default', 'lp_hpbg', 'w-full h-full object-fill')}
                </div>
                <div className="absolute top-[20%] bottom-[22%] left-[4%] right-[4%] overflow-hidden">
                  <div className="h-full w-[78%]">
                    {renderAssetVisual(byId('hud_hp_bar_fill'), 'default', 'lp_hpfl', 'w-full h-full object-cover')}
                  </div>
                </div>
              </div>
              <div className="relative h-3.5">
                <div className="absolute inset-0">
                  {renderAssetVisual(byId('hud_mana_bar_bg'), 'default', 'lp_mpbg', 'w-full h-full object-fill')}
                </div>
                <div className="absolute top-[22%] bottom-[20%] left-[4%] right-[4%] overflow-hidden">
                  <div className="h-full w-[64%]">
                    {renderAssetVisual(byId('hud_mana_bar_fill'), 'default', 'lp_mpfl', 'w-full h-full object-cover')}
                  </div>
                </div>
              </div>
              <div className="relative h-6 w-32 flex items-center justify-around px-2">
                <div className="absolute inset-0">
                  {renderAssetVisual(byId('hud_kda_bg'), 'default', 'lp_kda', 'w-full h-full object-fill')}
                </div>
                <span className="relative z-10 text-[10px] font-bold font-mono text-emerald-300">7</span>
                <span className="relative z-10 text-[10px] font-bold font-mono text-rose-300">2</span>
                <span className="relative z-10 text-[10px] font-bold font-mono text-amber-300">9</span>
              </div>
            </div>
          </div>

          {/* Top-Right Circular Minimap */}
          <div className="absolute top-3.5 right-3.5 w-32 h-32">
            <div className="absolute inset-2">
              {renderAssetVisual(byId('minimap_bg'), 'default', 'lp_mmbg')}
            </div>
            <div className="absolute inset-0 pointer-events-none">
              {renderAssetVisual(byId('minimap_circular_frame'), 'default', 'lp_mmfr')}
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5">
              {renderAssetVisual(byId('minimap_marker_player'), 'default', 'lp_mmp')}
            </div>
            <div className="absolute top-8 right-8 w-3.5 h-3.5">
              {renderAssetVisual(byId('minimap_marker_enemy'), 'default', 'lp_mme')}
            </div>
            <div className="absolute bottom-8 left-8 w-3.5 h-3.5">
              {renderAssetVisual(byId('minimap_marker_ally'), 'default', 'lp_mma')}
            </div>
            <div className="absolute -bottom-1 -left-1 w-7 h-7">
              {renderAssetVisual(byId('minimap_expand_btn'), 'default', 'lp_mmex')}
            </div>
          </div>

          {/* Bottom-Left Virtual Joystick */}
          <div className="absolute bottom-4 left-4 flex items-end gap-3">
            <div
              className="relative w-32 h-32 cursor-pointer touch-none"
              onPointerDown={handleJoystickPointer}
              onPointerMove={handleJoystickPointer}
              onPointerUp={() => setJoyOffset({ x: 0, y: 0 })}
              onPointerLeave={() => setJoyOffset({ x: 0, y: 0 })}
            >
              <div className="absolute inset-0">
                {renderAssetVisual(byId('joystick_outer_ring'), 'default', 'lp_jor')}
              </div>
              <div
                className="absolute top-1/2 left-1/2 w-14 h-14 -translate-x-1/2 -translate-y-1/2 transition-transform duration-75"
                style={{ transform: `translate(calc(-50% + ${joyOffset.x}px), calc(-50% + ${joyOffset.y}px))` }}
              >
                {renderAssetVisual(byId('joystick_inner_handle'), 'default', 'lp_jih')}
              </div>
            </div>
            <div className="flex flex-col gap-2 pb-2">
              <button
                type="button"
                onClick={() => setAutoRunOn((v) => !v)}
                className="w-9 h-9 cursor-pointer"
                title="Auto-Run"
              >
                {renderAssetVisual(byId('joystick_autorun_btn'), autoRunOn ? 'selected' : 'default', 'lp_ar')}
              </button>
              <button type="button" className="w-9 h-9 cursor-pointer" title="Sprint">
                {renderAssetVisual(byId('joystick_sprint_btn'), 'default', 'lp_sp')}
              </button>
            </div>
          </div>

          {/* Bottom-Center Consumables */}
          <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 flex items-center gap-2.5">
            {['item_health_potion', 'item_mana_potion', 'item_recall', 'item_battle_spell'].map((it) => (
              <div key={it} className="w-11 h-11">
                {renderAssetVisual(byId(it), 'default', `lp_${it}`)}
              </div>
            ))}
          </div>

          {/* Bottom-Right Skill Arc */}
          <div className="absolute bottom-3.5 right-3.5 w-56 h-48">
            {[
              { id: 'skill_basic_attack', cls: 'bottom-1 right-1 w-20 h-20' },
              { id: 'skill_slot_1', cls: 'bottom-2 right-24 w-13 h-13' },
              { id: 'skill_slot_2', cls: 'bottom-16 right-20 w-13 h-13' },
              { id: 'skill_slot_3', cls: 'bottom-24 right-7 w-13 h-13' },
              { id: 'skill_ultimate', cls: 'bottom-30 right-24 w-15 h-15' },
              { id: 'skill_dash', cls: 'bottom-2 right-40 w-12 h-12' },
            ].map((sk) => (
              <button
                key={sk.id}
                type="button"
                onClick={() => cycleSkillState(sk.id)}
                title={`${byId(sk.id).name} (${skillStates[sk.id]}) — Click to cycle state`}
                className={`absolute ${sk.cls} cursor-pointer hover:scale-105 transition-transform`}
              >
                {renderAssetVisual(byId(sk.id), skillStates[sk.id], `lp_${sk.id}`)}
              </button>
            ))}
          </div>
        </ResponsiveStage>
      </div>
    );
  }

  if (activeBatch === 'batch5') {
    return (
      <div className="space-y-3 w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div>
            <h3 className="text-sm font-semibold text-slate-100">
              In-Game Top HUD & Match End Screen Composition
            </h3>
            <p className="text-xs text-slate-400">
              Toggle Victory / Defeat banner and Objective / Elimination announcements.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:flex items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setMatchOutcome((m) => (m === 'victory' ? 'defeat' : 'victory'))}
              className="px-3 py-2 rounded-lg text-xs font-medium bg-amber-500/20 border border-amber-400/40 text-amber-200 cursor-pointer text-center"
            >
              Outcome: {matchOutcome === 'victory' ? 'Victory' : 'Defeat'}
            </button>
            <button
              type="button"
              onClick={() => setShowObjectiveBanner((v) => !v)}
              className="px-3 py-2 rounded-lg text-xs font-medium bg-violet-500/20 border border-violet-400/40 text-violet-200 cursor-pointer text-center"
            >
              Banner: {showObjectiveBanner ? 'Objective' : 'Elimination'}
            </button>
          </div>
        </div>

        <ResponsiveStage className="bg-[#0A0914] p-4 flex flex-col justify-between">
          {/* Top HUD Score Strip */}
          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center justify-center gap-1">
              <div className="relative w-20 h-8 flex items-center justify-center">
                <div className="absolute inset-0">
                  {renderAssetVisual(byId('top_blue_score_bg'), 'default', 'lp_tbs', 'w-full h-full object-fill')}
                </div>
                <span className="relative z-10 text-sm font-bold font-mono text-sky-200">24</span>
              </div>
              <div className="relative w-24 h-9 flex items-center justify-center">
                <div className="absolute inset-0">
                  {renderAssetVisual(byId('top_center_timer_frame'), 'default', 'lp_tct', 'w-full h-full object-fill')}
                </div>
                <span className="relative z-10 text-xs font-bold font-mono text-amber-200">14:32</span>
              </div>
              <div className="relative w-20 h-8 flex items-center justify-center">
                <div className="absolute inset-0">
                  {renderAssetVisual(byId('top_red_score_bg'), 'default', 'lp_trs', 'w-full h-full object-fill')}
                </div>
                <span className="relative z-10 text-sm font-bold font-mono text-rose-200">18</span>
              </div>
            </div>
            <div className="relative w-64 h-9 flex items-center justify-center">
              <div className="absolute inset-0">
                {renderAssetVisual(
                  byId(showObjectiveBanner ? 'top_objective_notification_bg' : 'top_kill_notification_bg'),
                  'default',
                  'lp_notif',
                  'w-full h-full object-fill'
                )}
              </div>
              <span className="relative z-10 text-[10px] font-bold tracking-wide text-white">
                {showObjectiveBanner ? 'ELEMENTAL DRAGON SLAIN' : 'TRIPLE ELIMINATION'}
              </span>
            </div>
          </div>

          {/* Center Match End Banner + Stats + Rewards */}
          <div className="flex flex-col items-center gap-2.5 my-auto">
            <div className="relative w-80 h-20 flex items-center justify-center">
              <div className="absolute inset-0">
                {renderAssetVisual(
                  byId(matchOutcome === 'victory' ? 'result_victory_banner' : 'result_defeat_banner'),
                  'default',
                  'lp_resban',
                  'w-full h-full object-fill'
                )}
              </div>
              <span className="relative z-10 text-2xl font-extrabold tracking-widest text-white drop-shadow">
                {matchOutcome === 'victory' ? 'VICTORY' : 'DEFEAT'}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-11 h-11">
                {renderAssetVisual(byId('result_mvp_badge'), 'default', 'lp_mvp')}
              </div>
              <div className="relative w-32 h-12 flex items-center px-2.5 gap-2">
                <div className="absolute inset-0">
                  {renderAssetVisual(byId('result_reward_bg'), 'default', 'lp_rw1', 'w-full h-full object-fill')}
                </div>
                <div className="relative z-10 w-7 h-7">
                  {renderAssetVisual(byId('result_xp_icon'), 'default', 'lp_rxp')}
                </div>
                <span className="relative z-10 text-xs font-bold font-mono text-violet-200">+450 XP</span>
              </div>
              <div className="relative w-32 h-12 flex items-center px-2.5 gap-2">
                <div className="absolute inset-0">
                  {renderAssetVisual(byId('result_reward_bg'), 'default', 'lp_rw2', 'w-full h-full object-fill')}
                </div>
                <div className="relative z-10 w-7 h-7">
                  {renderAssetVisual(byId('result_currency_icon'), 'default', 'lp_rcur')}
                </div>
                <span className="relative z-10 text-xs font-bold font-mono text-amber-200">+280</span>
              </div>
            </div>
          </div>

          {/* Bottom End Actions */}
          <div className="flex items-center justify-center gap-3">
            {[
              { id: 'result_return_lobby_btn', label: 'LOBBY' },
              { id: 'result_play_again_btn', label: 'PLAY AGAIN' },
              { id: 'result_continue_btn', label: 'CONTINUE' },
            ].map((b) => (
              <div key={b.id} className="relative w-32 h-9 flex items-center justify-center">
                <div className="absolute inset-0">
                  {renderAssetVisual(byId(b.id), 'default', `lp_${b.id}`, 'w-full h-full object-fill')}
                </div>
                <span className="relative z-10 text-[11px] font-bold text-white">{b.label}</span>
              </div>
            ))}
          </div>
        </ResponsiveStage>
      </div>
    );
  }

  // Batch 6: General UI Component Kit
  return (
    <div className="space-y-3 w-full">
      <div>
        <h3 className="text-sm font-semibold text-slate-100">
          Interactive General UI Component Kit Preview
        </h3>
        <p className="text-xs text-slate-400">
          Reusable 9-slice modal, tabs, toggles, checkboxes, radios, and confirmation buttons working together.
        </p>
      </div>

      <ResponsiveStage className="bg-[#080912] flex items-center justify-center p-4">
        <div className="relative w-full max-w-lg h-72 flex flex-col justify-between p-4">
          <div className="absolute inset-0">
            {renderAssetVisual(byId('gen_modal_bg'), 'default', 'lp_gmb', 'w-full h-full object-fill')}
          </div>

          {/* Header */}
          <div className="relative z-10 h-10 flex items-center justify-between px-4">
            <div className="absolute inset-0">
              {renderAssetVisual(byId('gen_modal_header'), 'default', 'lp_gmh', 'w-full h-full object-fill')}
            </div>
            <span className="relative z-10 text-xs font-bold tracking-wide text-white">
              MATCH SETTINGS
            </span>
            <div className="relative z-10 w-6 h-6">
              {renderAssetVisual(byId('gen_close_btn'), 'default', 'lp_gcb')}
            </div>
          </div>

          {/* Segmented Tabs */}
          <div className="relative z-10 h-9 flex items-center p-1 gap-1">
            <div className="absolute inset-0">
              {renderAssetVisual(byId('gen_tab_bg'), 'default', 'lp_gtb', 'w-full h-full object-fill')}
            </div>
            {['Controls', 'Graphics', 'Audio'].map((tab, i) => (
              <button
                key={tab}
                type="button"
                onClick={() => setKitTab(i)}
                className="relative z-10 flex-1 h-full flex items-center justify-center cursor-pointer"
              >
                <div className="absolute inset-0">
                  {renderAssetVisual(
                    byId(kitTab === i ? 'gen_tab_selected' : 'gen_tab_unselected'),
                    'default',
                    `lp_gt_${i}`,
                    'w-full h-full object-fill'
                  )}
                </div>
                <span className="relative z-10 text-[11px] font-semibold text-white">{tab}</span>
              </button>
            ))}
          </div>

          {/* Controls */}
          <div className="relative z-10 grid grid-cols-3 gap-3 px-2 items-center">
            <button
              type="button"
              onClick={() => setToggleOn((v) => !v)}
              className="flex items-center gap-2 cursor-pointer"
            >
              <div className="w-12 h-6">
                {renderAssetVisual(byId('gen_toggle_switch'), toggleOn ? 'selected' : 'default', 'lp_gtog')}
              </div>
              <span className="text-xs text-slate-200">Smart Cast</span>
            </button>

            <button
              type="button"
              onClick={() => setCheckOn((v) => !v)}
              className="flex items-center gap-2 cursor-pointer"
            >
              <div className="w-6 h-6">
                {renderAssetVisual(byId('gen_checkbox'), checkOn ? 'selected' : 'default', 'lp_gchk')}
              </div>
              <span className="text-xs text-slate-200">Range Rings</span>
            </button>

            <div className="flex items-center gap-3">
              {[0, 1].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRadioIdx(r)}
                  className="flex items-center gap-1.5 cursor-pointer"
                >
                  <div className="w-5 h-5">
                    {renderAssetVisual(
                      byId('gen_radio_button'),
                      radioIdx === r ? 'selected' : 'default',
                      `lp_grad_${r}`
                    )}
                  </div>
                  <span className="text-xs text-slate-200">{r === 0 ? '60 FPS' : '120 FPS'}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="relative z-10 h-3">
            {renderAssetVisual(byId('gen_divider'), 'default', 'lp_gdiv', 'w-full h-full object-contain')}
          </div>

          {/* Confirm / Cancel */}
          <div className="relative z-10 flex items-center justify-end gap-2">
            <div className="relative w-28 h-9 flex items-center justify-center">
              <div className="absolute inset-0">
                {renderAssetVisual(byId('gen_cancel_btn'), 'default', 'lp_gcan', 'w-full h-full object-fill')}
              </div>
              <span className="relative z-10 text-xs font-bold text-white">Cancel</span>
            </div>
            <div className="relative w-28 h-9 flex items-center justify-center">
              <div className="absolute inset-0">
                {renderAssetVisual(byId('gen_confirm_btn'), 'default', 'lp_gcon', 'w-full h-full object-fill')}
              </div>
              <span className="relative z-10 text-xs font-bold text-white">Save</span>
            </div>
          </div>
        </div>
      </ResponsiveStage>
    </div>
  );
};
