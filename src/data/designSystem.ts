import { BatchMeta, FolderMeta } from '../types/assets';

export const EA_PALETTE = {
  // Core Identity
  deepRoyalPurple: '#1E0B3B',
  royalPurpleMid: '#2D1259',
  neonViolet: '#9D4EDD',
  neonVioletBright: '#C77DFF',
  goldAccent: '#F59E0B',
  warmOrange: '#FB923C',
  goldHighlight: '#FDE047',

  // Dark Surfaces
  obsidianVoid: '#0B0D18',
  deepNavySurface: '#121528',
  darkPurplePanel: '#1A1133',
  elevatedSurface: '#221742',

  // Elemental Magic
  firePrimary: '#EF4444',
  fireSecondary: '#F97316',
  waterPrimary: '#06B6D4',
  waterSecondary: '#3B82F6',
  naturePrimary: '#10B981',
  natureSecondary: '#22C55E',
  lightningPrimary: '#FACC15',
  lightningSecondary: '#F59E0B',

  // Teams & Semantic
  blueTeam: '#2563EB',
  blueTeamGlow: '#38BDF8',
  redTeam: '#DC2626',
  redTeamGlow: '#FB7185',

  // Text
  textPrimary: '#FFFFFF',
  textLavender: '#E9D8FD',
  textMuted: '#A78BFA',
} as const;

export const BATCHES: BatchMeta[] = [
  {
    id: 'batch1',
    number: 1,
    title: 'Batch 1: Lobby UI',
    shortTitle: 'Lobby UI',
    description:
      'Branding crest, main navigation icons and 5-state button backgrounds, player profile HUD, lobby shortcuts, unobstructed character selection frames, main lobby actions, and game mode cards.',
    folders: ['01_Branding', '02_Lobby', '03_Profile', '04_Navigation', '05_GameModes'],
  },
  {
    id: 'batch2',
    number: 2,
    title: 'Batch 2: Hero Selection',
    shortTitle: 'Hero Selection',
    description:
      'Hero portrait frames (default, selected, locked, banned), role and element badges, nameplate, lock-in CTA, 5v5 Blue/Red team panels, player slot states, and dynamic status banners.',
    folders: ['06_HeroSelection', '07_Matchmaking'],
  },
  {
    id: 'batch3',
    number: 3,
    title: 'Batch 3: Loading Screen',
    shortTitle: 'Loading Screen',
    description:
      'Full-bleed elemental arena backdrop, 3-layer separable progress bar (outer frame, empty track, resizable fill), spinner, match preparation crest, and player loading cards.',
    folders: ['08_LoadingScreen'],
  },
  {
    id: 'batch4',
    number: 4,
    title: 'Batch 4: In-Game Mobile HUD',
    shortTitle: 'In-Game HUD',
    description:
      'Compact mobile-first battlefield HUD: player HP/mana/KDA, separated virtual joystick, 8 combat skills with 5 states each, consumables & equipment slots, circular minimap & markers, and targeting indicators.',
    folders: [
      '09_InGame_PlayerHUD',
      '10_InGame_Joystick',
      '11_InGame_Skills',
      '12_InGame_Items',
      '13_InGame_Minimap',
      '14_InGame_Indicators',
    ],
  },
  {
    id: 'batch5',
    number: 5,
    title: 'Batch 5: Scoreboard & Match Results',
    shortTitle: 'Results & Top HUD',
    description:
      'Top battlefield score frames, center timer, kill/objective banners, pause & scoreboard buttons, Victory/Defeat banners, MVP emblem, performance stats panel, and reward cards.',
    folders: ['15_Scoreboard', '16_MatchResults'],
  },
  {
    id: 'batch6',
    number: 6,
    title: 'Batch 6: General UI Components',
    shortTitle: 'General Kit',
    description:
      'Reusable 9-slice buttons (rectangular, circular, pill, square icon), modals, tabs, tooltips, dividers, badges, scrollbars, toggles, checkboxes, radios, and confirmation controls.',
    folders: ['17_General_Components'],
  },
];

export const FOLDERS: FolderMeta[] = [
  { id: '01_Branding', title: '01_Branding', batch: 'batch1' },
  { id: '02_Lobby', title: '02_Lobby', batch: 'batch1' },
  { id: '03_Profile', title: '03_Profile', batch: 'batch1' },
  { id: '04_Navigation', title: '04_Navigation', batch: 'batch1' },
  { id: '05_GameModes', title: '05_GameModes', batch: 'batch1' },
  { id: '06_HeroSelection', title: '06_HeroSelection', batch: 'batch2' },
  { id: '07_Matchmaking', title: '07_Matchmaking', batch: 'batch2' },
  { id: '08_LoadingScreen', title: '08_LoadingScreen', batch: 'batch3' },
  { id: '09_InGame_PlayerHUD', title: '09_InGame_PlayerHUD', batch: 'batch4' },
  { id: '10_InGame_Joystick', title: '10_InGame_Joystick', batch: 'batch4' },
  { id: '11_InGame_Skills', title: '11_InGame_Skills', batch: 'batch4' },
  { id: '12_InGame_Items', title: '12_InGame_Items', batch: 'batch4' },
  { id: '13_InGame_Minimap', title: '13_InGame_Minimap', batch: 'batch4' },
  { id: '14_InGame_Indicators', title: '14_InGame_Indicators', batch: 'batch4' },
  { id: '15_Scoreboard', title: '15_Scoreboard', batch: 'batch5' },
  { id: '16_MatchResults', title: '16_MatchResults', batch: 'batch5' },
  { id: '17_General_Components', title: '17_General_Components', batch: 'batch6' },
];

export const DESIGN_SYSTEM_RULES = [
  {
    title: 'Compact Shapes & Thin Outlines',
    detail: '1.5px–2px vector borders at 256px–512px export scale so mobile 1080p & 720p screens remain crisp without bulky bevels.',
  },
  {
    title: 'Zero Baked Dynamic Text',
    detail: 'All nameplates, levels, timers, health bars, cooldowns, and currency slots export clean so Roblox TextLabels render dynamically.',
  },
  {
    title: '9-Slice Ready Geometry',
    detail: 'Panels, buttons, and progress tracks use uniform corner radii and clean straight edges for seamless Roblox SliceCenter scaling.',
  },
  {
    title: 'Unobstructed Battlefield & Hero Stage',
    detail: 'Lobby frames leave the center hero bust completely open; HUD controls hug screen corners for 70%+ clear arena visibility.',
  },
];
