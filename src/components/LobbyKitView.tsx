import React, { useMemo, useState } from 'react';
import { Check, Copy, Download, Eye, Loader2 } from 'lucide-react';
import { LOBBY_ASSET_MANIFEST, LobbyAssetSpec } from '../assets/lobbySvg';
import { BackdropId } from '../types/rarity';
import { downloadSvgAsPng, triggerDownload } from '../utils/exportPng';
import {
  LOBBY_HIERARCHY_NODES,
  exportLobbyKitZip,
  generateLobbyGuiBuilderLua,
  generateLobbyGuiControllerLua,
} from '../utils/lobbyRobloxCode';
import { SafeSvgCanvas, getBackdropClass } from './RarityIcon';

interface LobbyKitViewProps {
  backdrop: BackdropId;
  onBackdropChange: (b: BackdropId) => void;
  onNotify: (msg: string) => void;
}

const GROUPS: Array<LobbyAssetSpec['group']> = [
  'Logos & Banners',
  'Main Buttons',
  'Feature Buttons',
  'Left Menu Icons',
  'Top Bar Icons',
  'Other UI Assets',
  'Background & Decoration',
];

const NAV_PREVIEW = [
  { id: 'LobbyButton', label: 'Lobby', iconId: 'icon_home', dot: false },
  { id: 'HeroesButton', label: 'Heroes', iconId: 'icon_heroes', dot: true },
  { id: 'InventoryButton', label: 'Inventory', iconId: 'icon_inventory', dot: false },
  { id: 'QuestsButton', label: 'Quests', iconId: 'icon_quests', dot: true },
  { id: 'BattlePassButton', label: 'Battle Pass', iconId: 'icon_battlepass', dot: false },
  { id: 'EventsButton', label: 'Events', iconId: 'icon_events_menu', dot: true },
];

export const LobbyKitView: React.FC<LobbyKitViewProps> = ({
  backdrop,
  onBackdropChange,
  onNotify,
}) => {
  const [activeNav, setActiveNav] = useState('LobbyButton');
  const [activeMode, setActiveMode] = useState<'btn_quickmatch' | 'btn_ranked' | 'btn_custom'>('btn_ranked');
  const [battleHover, setBattleHover] = useState(false);
  const [battlePress, setBattlePress] = useState(false);
  const [bannerDot, setBannerDot] = useState(0);
  const [showRef, setShowRef] = useState(false);

  const [selectedNode, setSelectedNode] = useState('LobbyGui.MainContent.BattlePanel.StartBattleButton');
  const [luaTab, setLuaTab] = useState<'builder' | 'controller'>('builder');
  const [copied, setCopied] = useState(false);

  const [exportingZip, setExportingZip] = useState(false);
  const [exportStatus, setExportStatus] = useState('');

  const assetById = useMemo(() => {
    const map: Record<string, LobbyAssetSpec> = {};
    for (const a of LOBBY_ASSET_MANIFEST) map[a.id] = a;
    return map;
  }, []);

  const currentNode =
    LOBBY_HIERARCHY_NODES.find((n) => n.path === selectedNode) ?? LOBBY_HIERARCHY_NODES[0];

  const luaCode =
    luaTab === 'builder' ? generateLobbyGuiBuilderLua() : generateLobbyGuiControllerLua();
  const luaFilename =
    luaTab === 'builder' ? 'LobbyGuiBuilder.lua' : 'LobbyGuiController.client.lua';

  const handleDownloadOne = async (asset: LobbyAssetSpec) => {
    const svg = asset.render(`lby-dl-${asset.id}`);
    await downloadSvgAsPng(svg, asset.filename, asset.width, asset.height);
    onNotify(`Downloaded ${asset.filename} (${asset.width}×${asset.height})`);
  };

  const handleExportAll = async () => {
    if (exportingZip) return;
    setExportingZip(true);
    try {
      await exportLobbyKitZip((label) => setExportStatus(label));
      onNotify('Downloaded elemental-arena-lobbygui-kit.zip');
    } catch {
      onNotify('LobbyGui export failed — please retry');
    } finally {
      setExportingZip(false);
      setExportStatus('');
    }
  };

  const copyLua = async () => {
    await navigator.clipboard.writeText(luaCode);
    setCopied(true);
    onNotify(`Copied ${luaFilename}`);
    window.setTimeout(() => setCopied(false), 1500);
  };

  const downloadLua = () => {
    triggerDownload(new Blob([luaCode], { type: 'text/plain;charset=utf-8' }), luaFilename);
    onNotify(`Downloaded ${luaFilename}`);
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#f4f2fb]">
            LobbyGui — Assets & Roblox Hierarchy
          </h1>
          <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#a6a0be]">
            Complete transparent PNG UI kit for <span className="font-mono text-[#e2dcf8]">StarterGui.LobbyGui</span>: logo, 4-state Start Battle button, game modes, feature tiles, navigation icons, top bar icons, waves, and Luau builder script.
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
            {showRef ? 'Hide Blueprint' : 'View Blueprint'}
          </button>

          <button
            onClick={handleExportAll}
            disabled={exportingZip}
            className="inline-flex items-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-60 px-4 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            {exportingZip ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>{exportStatus || 'Building ZIP...'}</span>
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5" />
                <span>Export LobbyGui ZIP</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Reference blueprint toggle */}
      {showRef && (
        <div className="rounded-2xl border border-violet-300/15 bg-[#110e20] p-4">
          <img
            src={`${import.meta.env.BASE_URL}assets/aistudio/image_1a40d1b9.png`}
            alt="Elemental Arena LobbyGui reference blueprint"
            className="w-full max-h-[480px] object-contain rounded-xl bg-[#0e0721]"
          />
        </div>
      )}

      {/* Interactive Live LobbyGui Preview */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-semibold text-[#f4f2fb]">
            Interactive LobbyGui Preview
          </h2>
          <span className="text-xs text-[#8e88a8]">
            Click left nav tabs, hover/press Start Battle, switch game modes, or cycle banner dots
          </span>
        </div>

        <div className="relative rounded-2xl border border-violet-300/20 overflow-hidden bg-[#0e0721] aspect-[16/9] min-h-[420px]">
          {/* Background + CharacterArtwork + WaveOverlay */}
          <SafeSvgCanvas
            markup={assetById.bg_lobby.render('prev-bg')}
            size="100%"
            height="100%"
            label="Lobby Background"
            className="absolute inset-0 object-cover"
          />
          <img
            src={`${import.meta.env.BASE_URL}assets/aistudio/image_746405ff.png`}
            alt="Rime character artwork"
            className="pointer-events-none absolute left-[6%] bottom-0 h-[96%] w-auto max-w-[68%] object-contain object-bottom drop-shadow-[0_0_28px_rgba(56,189,248,0.35)]"
            draggable={false}
          />
          <SafeSvgCanvas
            markup={assetById.wave_overlay.render('prev-wave')}
            size="100%"
            height="34%"
            label="Wave Overlay"
            className="pointer-events-none absolute inset-x-0 bottom-0 object-cover"
          />

          {/* TopBar */}
          <div className="relative z-10 flex items-center justify-between gap-4 px-4 sm:px-6 pt-3 sm:pt-4">
            {/* PlayerProfile */}
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-full border-2 border-violet-300/80 bg-[#2e1065]/90 overflow-hidden shrink-0">
                <img
                  src={`${import.meta.env.BASE_URL}assets/aistudio/image_746405ff.png`}
                  alt="Player avatar"
                  className="h-full w-full object-cover scale-[2.3] object-[42%_22%]"
                  draggable={false}
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-display text-sm font-bold text-white truncate">ArielMentawan</span>
                  <SafeSvgCanvas markup={assetById.icon_vip.render('prev-vip')} size={22} label="VIP" />
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[11px] font-medium text-violet-200 tabular-nums">Lv. 32</span>
                  <div className="h-1.5 w-24 rounded-full bg-white/15 overflow-hidden">
                    <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-violet-400 via-pink-400 to-amber-300" />
                  </div>
                </div>
              </div>
            </div>

            {/* CurrencyBar & UtilityButtons */}
            <div className="hidden sm:flex items-center gap-3.5">
              <div className="flex items-center gap-2 rounded-full border border-violet-300/30 bg-[#190c35]/85 pl-1 pr-3 py-1">
                <img
                  src={`${import.meta.env.BASE_URL}assets/lobby/icon_gem_hd.png`}
                  alt="Gems"
                  className="-my-1.5 -ml-1 h-8 w-8 object-contain shrink-0 drop-shadow-[0_0_8px_rgba(56,189,248,0.45)]"
                  draggable={false}
                />
                <span className="font-mono text-xs font-semibold text-white tabular-nums">3,420</span>
                <SafeSvgCanvas markup={assetById.icon_plus.render('prev-p1')} size={12} label="Add Gems" />
              </div>
              <div className="flex items-center gap-2 rounded-full border border-violet-300/30 bg-[#190c35]/85 pl-1 pr-3 py-1">
                <img
                  src={`${import.meta.env.BASE_URL}assets/lobby/icon_coin_hd.png`}
                  alt="Coins"
                  className="-my-1.5 -ml-1 h-8 w-8 object-contain shrink-0 drop-shadow-[0_0_8px_rgba(250,204,21,0.4)]"
                  draggable={false}
                />
                <span className="font-mono text-xs font-semibold text-white tabular-nums">218,750</span>
                <SafeSvgCanvas markup={assetById.icon_plus.render('prev-p2')} size={12} label="Add Coins" />
              </div>
              <div className="flex items-center gap-2.5 pl-1">
                <div className="relative">
                  <SafeSvgCanvas markup={assetById.icon_mail.render('prev-mail')} size={20} label="Mail" />
                  <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-rose-500" />
                </div>
                <SafeSvgCanvas markup={assetById.icon_friends.render('prev-fr')} size={20} label="Friends" />
                <SafeSvgCanvas markup={assetById.icon_settings.render('prev-st')} size={20} label="Settings" />
              </div>
            </div>
          </div>

          {/* Body: LeftNavigation + MainContent */}
          <div className="relative z-10 flex items-stretch justify-between gap-4 px-4 sm:px-6 pt-4 pb-16 h-[calc(100%-64px)]">
            {/* LeftNavigation */}
            <div className="w-[156px] shrink-0 rounded-2xl border border-violet-300/25 bg-[#180c36]/75 backdrop-blur-md p-2 flex flex-col justify-center gap-1.5">
              {NAV_PREVIEW.map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveNav(item.id);
                      setSelectedNode(`LobbyGui.LeftNavigation.${item.id}`);
                    }}
                    className={`relative flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-amber-500 via-orange-400 to-violet-600/40 text-white shadow-md'
                        : 'text-violet-100/85 hover:bg-white/10'
                    }`}
                  >
                    <SafeSvgCanvas
                      markup={assetById[item.iconId].render(`prev-nv-${item.id}`)}
                      size={20}
                      label={item.label}
                    />
                    <span className="truncate">{item.label}</span>
                    {item.dot && !isActive && (
                      <span className="ml-auto h-2 w-2 rounded-full bg-rose-500 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Open stage space letting Rime CharacterArtwork breathe */}
            <div className="hidden lg:block flex-1 pointer-events-none" aria-hidden="true" />

            {/* MainContent */}
            <div className="flex-1 lg:flex-none lg:w-[50%] flex flex-col justify-between gap-3">
              {/* Top row: GameLogo + FeaturedHeroBanner */}
              <div className="grid grid-cols-12 gap-3 items-center">
                <div className="col-span-5 flex justify-center">
                  <SafeSvgCanvas
                    markup={assetById.game_logo.render('prev-logo')}
                    size="100%"
                    height={110}
                    label="Elemental Arena Logo"
                  />
                </div>
                <div className="col-span-7 relative rounded-2xl border border-sky-300/45 bg-gradient-to-br from-indigo-900/90 via-violet-900/80 to-sky-700/65 p-3 overflow-hidden">
                  <img
                    src={`${import.meta.env.BASE_URL}assets/aistudio/image_746405ff.png`}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-5 -bottom-6 h-[155%] w-auto object-contain opacity-95"
                    draggable={false}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1c1045]/95 via-[#241457]/68 to-transparent"
                  />
                  <div className="relative z-10 max-w-[66%]">
                    <div className="text-[10px] font-semibold text-sky-200">New Hero</div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <SafeSvgCanvas markup={assetById.icon_snowflake.render('prev-sf')} size={24} label="Snowflake" />
                      <div>
                        <div className="font-display text-lg font-bold leading-none text-white">
                          {bannerDot === 0 ? 'Rime' : bannerDot === 1 ? 'Aeris' : 'Solari'}
                        </div>
                        <div className="text-[10px] text-sky-100/85 mt-0.5">
                          {bannerDot === 0 ? 'The Glacial Aristocrat' : bannerDot === 1 ? 'Ethereal Witch' : 'Radiant Vanguard'}
                        </div>
                      </div>
                    </div>
                    <div className="mt-2.5 flex items-center gap-1.5">
                      {[0, 1, 2, 3].map((dot) => (
                        <button
                          key={dot}
                          onClick={() => setBannerDot(dot)}
                          aria-label={`Banner slide ${dot + 1}`}
                          className={`h-1.5 rounded-full transition-all cursor-pointer ${
                            bannerDot === dot ? 'w-4 bg-white' : 'w-1.5 bg-white/40'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* FeatureButtons */}
              <div className="grid grid-cols-4 gap-2">
                {(['btn_events', 'btn_shop', 'btn_gacha', 'btn_rewards'] as const).map((id) => (
                  <button
                    key={id}
                    onClick={() => setSelectedNode('LobbyGui.MainContent.FeatureButtons')}
                    className="transition-transform hover:scale-105 cursor-pointer"
                  >
                    <SafeSvgCanvas
                      markup={assetById[id].render(`prev-ft-${id}`)}
                      size="100%"
                      height={76}
                      label={assetById[id].label}
                    />
                  </button>
                ))}
              </div>

              {/* BattlePanel */}
              <div className="space-y-2">
                <button
                  onMouseEnter={() => setBattleHover(true)}
                  onMouseLeave={() => {
                    setBattleHover(false);
                    setBattlePress(false);
                  }}
                  onMouseDown={() => setBattlePress(true)}
                  onMouseUp={() => setBattlePress(false)}
                  onClick={() => {
                    setSelectedNode('LobbyGui.MainContent.BattlePanel.StartBattleButton');
                    onNotify(`Triggered Start Battle (${activeMode.replace('btn_', '')})`);
                  }}
                  className={`w-full flex items-center justify-center transition-all duration-150 cursor-pointer ${
                    battlePress
                      ? 'scale-[0.97] brightness-90'
                      : battleHover
                      ? 'scale-[1.03] brightness-110 drop-shadow-[0_0_20px_rgba(232,121,249,0.58)]'
                      : 'drop-shadow-[0_6px_18px_rgba(124,58,237,0.42)]'
                  }`}
                >
                  <img
                    src={`${import.meta.env.BASE_URL}assets/lobby/btn_start_battle_hd.png`}
                    alt="Start Battle"
                    className="h-[92px] w-full max-w-[380px] object-contain"
                    draggable={false}
                  />
                </button>

                <div className="grid grid-cols-3 gap-2">
                  {(['btn_quickmatch', 'btn_ranked', 'btn_custom'] as const).map((id) => (
                    <button
                      key={id}
                      onClick={() => {
                        setActiveMode(id);
                        setSelectedNode('LobbyGui.MainContent.BattlePanel.GameModeButtons');
                      }}
                      className={`rounded-xl transition-all cursor-pointer ${
                        activeMode === id ? 'scale-[1.03] brightness-110' : 'opacity-82 hover:opacity-100'
                      }`}
                    >
                      <SafeSvgCanvas
                        markup={assetById[id].render(`prev-md-${id}`)}
                        size="100%"
                        height={66}
                        label={assetById[id].label}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* WorldChat */}
          <div className="absolute bottom-3 left-4 sm:left-6 z-10 flex items-center gap-2 rounded-full border border-violet-300/30 bg-[#190c35]/88 px-3 py-1.5 backdrop-blur-md">
            <SafeSvgCanvas markup={assetById.icon_chat.render('prev-ch')} size={16} label="Chat" />
            <SafeSvgCanvas markup={assetById.tag_world.render('prev-wt')} size={44} height={18} label="World" />
            <span className="text-[11px] font-medium text-violet-100">Join the Elemental Arena!</span>
          </div>
        </div>
      </section>

      {/* StarterGui.LobbyGui Hierarchy Explorer + Luau Builder */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 rounded-2xl border border-violet-300/12 bg-[#110e20] p-5 flex flex-col">
          <h2 className="font-display text-lg font-semibold text-[#f4f2fb] mb-3">
            StarterGui.LobbyGui Hierarchy
          </h2>
          <div className="flex-1 overflow-y-auto max-h-[380px] pr-1 space-y-0.5 font-mono text-xs">
            {LOBBY_HIERARCHY_NODES.map((node) => {
              const active = selectedNode === node.path;
              return (
                <button
                  key={node.path}
                  onClick={() => setSelectedNode(node.path)}
                  style={{ paddingLeft: `${node.depth * 16 + 8}px` }}
                  className={`w-full flex items-center justify-between gap-2 rounded-md py-1.5 pr-2 text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-violet-500/25 text-white'
                      : 'text-[#b9b4d0] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span className="truncate">{node.name}</span>
                  <span className="text-[10px] text-[#7e7799] shrink-0">{node.className}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-4 pt-3 border-t border-violet-300/10 text-xs space-y-1">
            <div className="font-mono text-violet-300">{currentNode.path}</div>
            <div className="text-[#b9b4d0]">{currentNode.purpose}</div>
            {currentNode.asset && (
              <div className="text-[11px] font-mono text-[#8e88a8]">Asset: {currentNode.asset}</div>
            )}
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-violet-300/12 bg-[#0d0a1a] overflow-hidden flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-violet-300/10 bg-[#110e20] px-4 py-3">
            <div className="flex items-center gap-1 rounded-lg bg-[#0b0916] p-1 border border-violet-300/10">
              <button
                onClick={() => setLuaTab('builder')}
                className={`rounded-md px-3 py-1 font-mono text-xs cursor-pointer ${
                  luaTab === 'builder' ? 'bg-violet-500/25 text-white' : 'text-[#9e98b6] hover:text-white'
                }`}
              >
                LobbyGuiBuilder.lua
              </button>
              <button
                onClick={() => setLuaTab('controller')}
                className={`rounded-md px-3 py-1 font-mono text-xs cursor-pointer ${
                  luaTab === 'controller' ? 'bg-violet-500/25 text-white' : 'text-[#9e98b6] hover:text-white'
                }`}
              >
                LobbyGuiController.lua
              </button>
            </div>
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
          <pre className="p-4 flex-1 overflow-auto font-mono text-[11.5px] leading-relaxed text-[#dfd9f7] max-h-[420px]">
            <code>{luaCode}</code>
          </pre>
        </div>
      </section>

      {/* HD Currency Icons (Mobile-Clarity Verified) */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#f4f2fb]">
            Lobby Currency Icons — Gems & Coins (Transparent PNG)
          </h2>
          <p className="mt-1 text-sm text-[#a09bb8]">
            Your trimmed and centered 512×512 RGBA icons with intact original transparency, previewed down to 16px mobile scale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {([
            {
              label: 'Gems (Astral Crystal)',
              filename: 'icon_gem_hd.png',
              src: `${import.meta.env.BASE_URL}assets/lobby/icon_gem_hd.png`,
              desc: 'Gold-framed blue-violet crystal diamond with a luminous cyan 4-point star core.',
            },
            {
              label: 'Coins (Laurel Medallion)',
              filename: 'icon_coin_hd.png',
              src: `${import.meta.env.BASE_URL}assets/lobby/icon_coin_hd.png`,
              desc: 'Tilted 3D golden medallion featuring a raised 4-point star and laurel wreath.',
            },
          ] as const).map((item) => (
            <div
              key={item.filename}
              className="rounded-2xl border border-violet-300/12 bg-[#110e20] p-5 flex flex-col sm:flex-row items-center gap-5"
            >
              <div className={`h-44 w-44 rounded-xl flex items-center justify-center shrink-0 p-1.5 ${getBackdropClass(backdrop)}`}>
                <img src={item.src} alt={item.label} className="h-full w-full object-contain" draggable={false} />
              </div>

              <div className="flex-1 min-w-0 space-y-3 w-full">
                <div>
                  <div className="font-display text-base font-bold text-[#f4f2fb]">{item.label}</div>
                  <p className="text-xs text-[#9e98b6] mt-0.5">{item.desc}</p>
                </div>

                {/* Live mobile scale test strip */}
                <div className="flex items-end gap-4 rounded-lg bg-[#0b0916] border border-violet-300/10 px-3.5 py-2.5">
                  {[48, 36, 28, 20].map((sz) => (
                    <div key={sz} className="flex flex-col items-center gap-1">
                      <img
                        src={item.src}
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

                <a
                  href={item.src}
                  download={item.filename}
                  onClick={() => onNotify(`Downloaded ${item.filename}`)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 px-3.5 py-2 text-xs font-semibold text-white transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download 512×512 PNG
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* HD Start Battle Button — 4 Interactive States Preview */}
        <div className="rounded-2xl border border-violet-300/12 bg-[#110e20] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="font-display text-base font-bold text-[#f4f2fb]">
                Start Battle Button (1024×340 Transparent PNG)
              </div>
              <p className="text-xs text-[#9e98b6] mt-0.5">
                Original transparent RGBA artwork with simulated Default, Hover, Pressed, and Disabled states.
              </p>
            </div>
            <a
              href={`${import.meta.env.BASE_URL}assets/lobby/btn_start_battle_hd.png`}
              download="btn_start_battle_hd.png"
              onClick={() => onNotify('Downloaded btn_start_battle_hd.png')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 px-3.5 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              Download 1024×340 PNG
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {([
              { label: 'Default', cls: '' },
              { label: 'Hover', cls: 'brightness-115 scale-[1.02] drop-shadow-[0_0_16px_rgba(232,121,249,0.52)]' },
              { label: 'Pressed', cls: 'brightness-85 scale-[0.97]' },
              { label: 'Disabled', cls: 'grayscale opacity-45' },
            ] as const).map((st) => (
              <div
                key={st.label}
                className={`rounded-xl p-3 flex flex-col items-center gap-2 ${getBackdropClass(backdrop)}`}
              >
                <img
                  src={`${import.meta.env.BASE_URL}assets/lobby/btn_start_battle_hd.png`}
                  alt={`Start Battle ${st.label}`}
                  className={`h-20 w-full object-contain transition-all ${st.cls}`}
                  draggable={false}
                />
                <span className="text-[11px] font-medium text-[#d8d3ec]">{st.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete Downloadable Transparent PNG Gallery */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#f4f2fb]">
              Downloadable LobbyGui Assets ({LOBBY_ASSET_MANIFEST.length} PNGs)
            </h2>
            <p className="mt-1 text-sm text-[#a09bb8]">
              Every icon, logo, wave overlay, and button state exports at its recommended Roblox pixel size with genuine RGBA transparency.
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-[#0d0a1a] p-1 border border-violet-300/10">
            {([
              { id: 'checker-dark', label: 'Alpha Grid' },
              { id: 'arena-violet', label: 'Arena' },
              { id: 'solid-light', label: 'Light' },
            ] as const).map((opt) => (
              <button
                key={opt.id}
                onClick={() => onBackdropChange(opt.id)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium cursor-pointer ${
                  backdrop === opt.id ? 'bg-violet-500/28 text-[#f4f2fb]' : 'text-[#9e98b6] hover:text-[#f4f2fb]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          {GROUPS.map((group) => {
            const items = LOBBY_ASSET_MANIFEST.filter((a) => a.group === group);
            const isWide = group === 'Main Buttons' || group === 'Logos & Banners' || group === 'Background & Decoration';
            return (
              <div key={group} className="space-y-3">
                <h3 className="font-display text-sm font-semibold text-violet-200 border-b border-violet-300/12 pb-2">
                  {group}
                </h3>
                <div
                  className={
                    isWide
                      ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'
                      : 'grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3'
                  }
                >
                  {items.map((asset) => (
                    <button
                      key={asset.id}
                      onClick={() => handleDownloadOne(asset)}
                      className="group rounded-xl border border-violet-300/12 bg-[#110e20] p-3 text-left hover:border-violet-300/35 transition-colors cursor-pointer"
                    >
                      <div
                        className={`flex items-center justify-center rounded-lg p-3 overflow-hidden ${
                          isWide ? 'h-28' : 'aspect-square'
                        } ${getBackdropClass(backdrop)}`}
                      >
                        <SafeSvgCanvas
                          markup={asset.render(`gal-${asset.id}`)}
                          size="100%"
                          height={isWide ? 88 : 68}
                          label={asset.label}
                        />
                      </div>
                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#f4f2fb] truncate">{asset.label}</span>
                        <Download className="h-3.5 w-3.5 text-[#8e88a8] group-hover:text-violet-300 shrink-0" />
                      </div>
                      <div className="mt-0.5 flex items-center justify-between gap-2 font-mono text-[10px] text-[#8e88a8] tabular-nums">
                        <span className="truncate">{asset.filename}</span>
                        <span className="shrink-0">{asset.width}×{asset.height}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
