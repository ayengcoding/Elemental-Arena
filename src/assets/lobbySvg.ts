/** Pure transparent RGBA SVG asset engine for Elemental Arena StarterGui.LobbyGui */

export type LobbyButtonState = 'default' | 'hover' | 'pressed' | 'disabled';

export type LobbyAssetSpec = {
  id: string;
  filename: string;
  group: 'Logos & Banners' | 'Main Buttons' | 'Feature Buttons' | 'Left Menu Icons' | 'Top Bar Icons' | 'Other UI Assets' | 'Background & Decoration';
  label: string;
  width: number;
  height: number;
  folder: string;
  robloxNode: string;
  render: (uid: string) => string;
};

/** Official Elemental Arena Game Logo (crystal crest + wordmark + diamond dividers) */
export function buildGameLogoSvg(uid: string): string {
  const s = uid.replace(/[^a-zA-Z0-9_-]/g, '_');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 220" width="420" height="220" fill="none">
  <defs>
    <radialGradient id="${s}-glow" cx="50%" cy="28%" r="46%">
      <stop offset="0%" stop-color="#D946EF" stop-opacity="0.72" />
      <stop offset="52%" stop-color="#7C3AED" stop-opacity="0.32" />
      <stop offset="100%" stop-color="#7C3AED" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="${s}-crys-l" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F5D0FE" />
      <stop offset="55%" stop-color="#C084FC" />
      <stop offset="100%" stop-color="#6D28D9" />
    </linearGradient>
    <linearGradient id="${s}-crys-r" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF" />
      <stop offset="48%" stop-color="#E879F9" />
      <stop offset="100%" stop-color="#7E22CE" />
    </linearGradient>
    <linearGradient id="${s}-gold" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFFBEB" />
      <stop offset="52%" stop-color="#FDE047" />
      <stop offset="100%" stop-color="#D97706" />
    </linearGradient>
    <linearGradient id="${s}-line" x1="0%" y1="50%" x2="100%" y2="50%">
      <stop offset="0%" stop-color="#FDE047" stop-opacity="0" />
      <stop offset="42%" stop-color="#FDE047" stop-opacity="0.9" />
      <stop offset="50%" stop-color="#FFFFFF" />
      <stop offset="58%" stop-color="#FDE047" stop-opacity="0.9" />
      <stop offset="100%" stop-color="#FDE047" stop-opacity="0" />
    </linearGradient>
    <filter id="${s}-b" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="3.2" result="g" />
      <feMerge><feMergeNode in="g" /><feMergeNode in="SourceGraphic" /></feMerge>
    </filter>
  </defs>

  <ellipse cx="210" cy="64" rx="140" ry="60" fill="url(#${s}-glow)" />

  <!-- Crystal emblem -->
  <g filter="url(#${s}-b)">
    <path d="M 210 14 L 244 58 L 210 98 L 176 58 Z" fill="url(#${s}-crys-l)" stroke="#FFFFFF" stroke-width="2" />
    <path d="M 210 14 L 244 58 L 210 98 Z" fill="url(#${s}-crys-r)" />
    <path d="M 182 86 L 160 54 L 172 34 L 188 76 Z" fill="#C084FC" opacity="0.88" />
    <path d="M 238 86 L 260 54 L 248 34 L 232 76 Z" fill="#F0ABFC" opacity="0.88" />
    <path d="M 210 14 L 210 98" stroke="#FFFFFF" stroke-width="1.6" opacity="0.85" />
    <path d="M 152 84 Q 210 108 268 84" fill="none" stroke="url(#${s}-gold)" stroke-width="2.4" stroke-linecap="round" />
  </g>

  <!-- Title wordmark -->
  <text x="210" y="138" text-anchor="middle" fill="url(#${s}-gold)" stroke="#2E1065" stroke-width="4" paint-order="stroke"
    font-family="Georgia, 'Times New Roman', serif" font-size="44" font-weight="700" letter-spacing="1.5">
    Elemental
  </text>
  <text x="210" y="182" text-anchor="middle" fill="url(#${s}-gold)" stroke="#2E1065" stroke-width="4" paint-order="stroke"
    font-family="Georgia, 'Times New Roman', serif" font-size="48" font-weight="700" letter-spacing="3">
    Arena
  </text>

  <!-- Flanking flourishes -->
  <line x1="68" y1="168" x2="128" y2="168" stroke="url(#${s}-line)" stroke-width="2" />
  <path d="M 122 162 L 128 168 L 122 174 L 116 168 Z" fill="#FFFBEB" />
  <line x1="292" y1="168" x2="352" y2="168" stroke="url(#${s}-line)" stroke-width="2" />
  <path d="M 298 162 L 304 168 L 298 174 L 292 168 Z" fill="#FFFBEB" />
</svg>`;
}

/** Crossed glowing swords path helper */
function crossedSwordsPath(cx: number, cy: number, scale = 1): string {
  return `<g transform="translate(${cx} ${cy}) scale(${scale})">
    <path d="M -22 22 L 18 -18 L 22 -22 L 18 -14 L -16 20 Z" fill="#FFFFFF" />
    <path d="M -18 10 L -10 18 M -24 24 L -14 14" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />
    <path d="M 22 22 L -18 -18 L -22 -22 L -18 -14 L 16 20 Z" fill="#FFFFFF" />
    <path d="M 18 10 L 10 18 M 24 24 L 14 14" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />
  </g>`;
}

/** Iconic Start Battle button (pointed hex diamond-ended golden border) in all 4 states */
export function buildStartBattleButtonSvg(state: LobbyButtonState, uid: string): string {
  const s = uid.replace(/[^a-zA-Z0-9_-]/g, '_');
  const isHover = state === 'hover';
  const isPressed = state === 'pressed';
  const isDisabled = state === 'disabled';

  const bgTop = isDisabled ? '#3B364C' : isPressed ? '#581C87' : isHover ? '#A855F7' : '#8B2CF5';
  const bgMid = isDisabled ? '#292536' : isPressed ? '#3B0764' : isHover ? '#7C3AED' : '#5B21B6';
  const bgBot = isDisabled ? '#1D1A28' : isPressed ? '#2E1065' : isHover ? '#4C1D95' : '#3B0764';
  const borderTop = isDisabled ? '#817A99' : isHover ? '#FFFDE0' : '#FEF08A';
  const borderBot = isDisabled ? '#524C66' : isPressed ? '#B45309' : '#D97706';
  const glowOp = isDisabled ? '0' : isHover ? '0.68' : isPressed ? '0.28' : '0.45';
  const yOffset = isPressed ? 2 : 0;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 160" width="640" height="160" fill="none">
  <defs>
    <linearGradient id="${s}-bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${bgTop}" />
      <stop offset="55%" stop-color="${bgMid}" />
      <stop offset="100%" stop-color="${bgBot}" />
    </linearGradient>
    <linearGradient id="${s}-brd" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${borderTop}" />
      <stop offset="48%" stop-color="${isDisabled ? '#6C6582' : '#FACC15'}" />
      <stop offset="100%" stop-color="${borderBot}" />
    </linearGradient>
    <radialGradient id="${s}-aura" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${isHover ? '#FDE047' : '#C084FC'}" stop-opacity="${glowOp}" />
      <stop offset="70%" stop-color="#9333EA" stop-opacity="${Number(glowOp) * 0.35}" />
      <stop offset="100%" stop-color="#9333EA" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="${s}-shine" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="${isDisabled ? '0.08' : isHover ? '0.38' : '0.24'}" />
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0" />
    </linearGradient>
  </defs>

  <ellipse cx="320" cy="80" rx="300" ry="70" fill="url(#${s}-aura)" />

  <g transform="translate(0 ${yOffset})">
    <!-- Main pointed hex frame -->
    <path d="M 78 26 L 562 26 L 614 80 L 562 134 L 78 134 L 26 80 Z"
      fill="url(#${s}-bg)" stroke="url(#${s}-brd)" stroke-width="5.5" stroke-linejoin="round" />
    <!-- Inner crisp bevel -->
    <path d="M 86 35 L 554 35 L 598 80 L 554 125 L 86 125 L 42 80 Z"
      fill="none" stroke="#FFFFFF" stroke-opacity="${isDisabled ? '0.12' : '0.32'}" stroke-width="1.6" />
    <!-- Glossy top highlight -->
    <path d="M 88 36 L 552 36 L 592 78 L 48 78 Z" fill="url(#${s}-shine)" />
    <!-- Side gold diamonds -->
    <path d="M 60 66 L 74 80 L 60 94 L 46 80 Z" fill="${borderTop}" />
    <path d="M 580 66 L 594 80 L 580 94 L 566 80 Z" fill="${borderTop}" />

    <g opacity="${isDisabled ? '0.48' : '1'}">
      ${crossedSwordsPath(172, 80, 1.18)}
      <text x="358" y="96" text-anchor="middle" fill="#FFFFFF"
        font-family="Georgia, 'Times New Roman', serif" font-size="48" font-weight="700" letter-spacing="1.2">
        Start Battle
      </text>
    </g>
  </g>
</svg>`;
}

/** Game mode button (Quick Match / Ranked / Custom) */
export function buildGameModeButtonSvg(mode: 'quickmatch' | 'ranked' | 'custom', uid: string): string {
  const s = uid.replace(/[^a-zA-Z0-9_-]/g, '_');
  const cfg = {
    quickmatch: {
      top: '#3B82F6',
      bot: '#1D4ED8',
      brd: '#93C5FD',
      label: 'Quick Match',
      icon: crossedSwordsPath(128, 52, 0.92),
    },
    ranked: {
      top: '#D97706',
      bot: '#78350F',
      brd: '#FDE047',
      label: 'Ranked',
      icon: `<g transform="translate(128 52)">
        <path d="M -18 -18 H 18 V -4 C 18 8 10 15 0 16 C -10 15 -18 8 -18 -4 Z" fill="#FFFBEB" />
        <path d="M -18 -13 H -26 C -26 -3 -22 3 -15 3" fill="none" stroke="#FFFBEB" stroke-width="4" stroke-linecap="round" />
        <path d="M 18 -13 H 26 C 26 -3 22 3 15 3" fill="none" stroke="#FFFBEB" stroke-width="4" stroke-linecap="round" />
        <rect x="-5" y="15" width="10" height="8" fill="#FEF08A" />
        <rect x="-14" y="22" width="28" height="6" rx="3" fill="#FFFBEB" />
      </g>`,
    },
    custom: {
      top: '#7E22CE',
      bot: '#3B0764',
      brd: '#D8B4FE',
      label: 'Custom',
      icon: `<g transform="translate(128 52)" fill="#FFFFFF">
        <circle cx="0" cy="-11" r="10" />
        <path d="M -16 18 C -16 4 16 4 16 18 Z" />
        <circle cx="-21" cy="-5" r="7.5" opacity="0.82" />
        <path d="M -32 16 C -32 6 -16 5 -12 12 L -12 16 Z" opacity="0.72" />
        <circle cx="21" cy="-5" r="7.5" opacity="0.82" />
        <path d="M 32 16 C 32 6 16 5 12 12 L 12 16 Z" opacity="0.72" />
      </g>`,
    },
  }[mode];

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 128" width="256" height="128" fill="none">
  <defs>
    <linearGradient id="${s}-bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${cfg.top}" stop-opacity="0.92" />
      <stop offset="100%" stop-color="${cfg.bot}" stop-opacity="0.96" />
    </linearGradient>
    <linearGradient id="${s}-sh" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.28" />
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0" />
    </linearGradient>
  </defs>
  <rect x="8" y="8" width="240" height="112" rx="18" fill="url(#${s}-bg)" stroke="${cfg.brd}" stroke-width="3.2" />
  <rect x="13" y="13" width="230" height="46" rx="14" fill="url(#${s}-sh)" />
  ${cfg.icon}
  <text x="128" y="102" text-anchor="middle" fill="#FFFFFF"
    font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700">
    ${cfg.label}
  </text>
</svg>`;
}

/** Feature square-rounded button tile (Events / Shop / Gacha / Rewards) */
export function buildFeatureButtonSvg(feat: 'events' | 'shop' | 'gacha' | 'rewards', uid: string): string {
  const s = uid.replace(/[^a-zA-Z0-9_-]/g, '_');
  const map = {
    events: {
      label: 'Events',
      color: '#FDE047',
      dot: false,
      icon: `<g transform="translate(80 62)" fill="#FDE047">
        <rect x="-20" y="-6" width="40" height="28" rx="4" />
        <rect x="-24" y="-16" width="48" height="11" rx="3" fill="#FEF08A" />
        <rect x="-4" y="-16" width="8" height="38" fill="#581C87" opacity="0.65" />
        <path d="M 0 -16 C -16 -30 -24 -16 0 -16 C 24 -16 16 -30 0 -16" fill="none" stroke="#FEF08A" stroke-width="4" />
      </g>`,
    },
    shop: {
      label: 'Shop',
      color: '#FDE047',
      dot: false,
      icon: `<g transform="translate(80 62)" fill="none" stroke="#FDE047" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M -24 -16 H -16 L -10 10 H 18 L 23 -8 H -13" fill="#FDE047" fill-opacity="0.24" />
        <circle cx="-7" cy="20" r="4" fill="#FDE047" />
        <circle cx="15" cy="20" r="4" fill="#FDE047" />
      </g>`,
    },
    gacha: {
      label: 'Gacha',
      color: '#F5D0FE',
      dot: false,
      icon: `<g transform="translate(80 62)" fill="none" stroke="#FFFFFF" stroke-width="3.6">
        <circle cx="0" cy="0" r="21" />
        <path d="M 0 -27 V -17 M 0 17 V 27 M -27 0 H -17 M 17 0 H 27" stroke-linecap="round" />
        <path d="M 0 -12 L 4 -4 L 12 0 L 4 4 L 0 12 L -4 4 L -12 0 L -4 -4 Z" fill="#F5D0FE" stroke="none" />
      </g>`,
    },
    rewards: {
      label: 'Rewards',
      color: '#FFFFFF',
      dot: true,
      icon: `<g transform="translate(80 62)" fill="none" stroke="#FFFFFF" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round">
        <rect x="-20" y="-14" width="40" height="34" rx="6" />
        <path d="M -20 -4 H 20 M -10 -20 V -12 M 10 -20 V -12" />
        <path d="M -8 9 L -2 15 L 10 3" stroke="#FDE047" stroke-width="4.2" />
      </g>`,
    },
  }[feat];

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="160" height="160" fill="none">
  <defs>
    <linearGradient id="${s}-bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#4C1D95" stop-opacity="0.88" />
      <stop offset="100%" stop-color="#1E0A3C" stop-opacity="0.94" />
    </linearGradient>
    <linearGradient id="${s}-brd" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E9D5FF" />
      <stop offset="100%" stop-color="#7C3AED" />
    </linearGradient>
  </defs>
  <rect x="10" y="10" width="140" height="140" rx="22" fill="url(#${s}-bg)" stroke="url(#${s}-brd)" stroke-width="3" />
  ${map.icon}
  <text x="80" y="128" text-anchor="middle" fill="#FFFFFF"
    font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="600">
    ${map.label}
  </text>
  ${map.dot ? `<circle cx="140" cy="22" r="11" fill="#F43F5E" stroke="#FFFFFF" stroke-width="2" />` : ''}
</svg>`;
}

/** Left navigation icon glyphs (128x128 transparent PNG) */
export function buildLeftMenuIconSvg(
  icon: 'home' | 'heroes' | 'inventory' | 'quests' | 'battlepass' | 'events',
  uid: string
): string {
  const s = uid.replace(/[^a-zA-Z0-9_-]/g, '_');
  const paths = {
    home: `<path d="M 24 62 L 64 26 L 104 62 V 98 C 104 102 100 106 96 106 H 74 V 78 H 54 V 106 H 32 C 28 106 24 102 24 98 Z" fill="url(#${s}-g)" />`,
    heroes: `<path d="M 64 20 C 40 20 28 38 28 60 V 88 L 48 104 V 70 L 38 64 C 38 50 48 40 64 40 C 80 40 90 50 90 64 L 80 70 V 104 L 100 88 V 60 C 100 38 88 20 64 20 Z M 58 58 H 70 V 108 H 58 Z" fill="url(#${s}-g)" />`,
    inventory: `<path d="M 46 32 C 46 22 82 22 82 32 V 40 H 98 C 104 40 108 44 108 50 V 96 C 108 102 104 106 98 106 H 30 C 24 106 20 102 20 96 V 50 C 20 44 24 40 30 40 H 46 Z M 54 40 H 74 V 33 C 74 29 54 29 54 33 Z M 54 64 H 74 V 76 H 54 Z" fill="url(#${s}-g)" />`,
    quests: `<path d="M 32 24 H 90 C 98 24 104 30 104 38 V 48 H 92 V 94 C 92 102 86 108 78 108 H 30 C 22 108 18 102 18 96 V 86 H 32 V 24 Z M 44 46 H 78 M 44 64 H 78 M 44 82 H 66" fill="none" stroke="url(#${s}-g)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />`,
    battlepass: `<path d="M 64 18 L 102 32 V 64 C 102 86 84 102 64 112 C 44 102 26 86 26 64 V 32 Z" fill="none" stroke="url(#${s}-g)" stroke-width="8" stroke-linejoin="round" />
      <path d="M 44 74 L 40 50 L 54 60 L 64 42 L 74 60 L 88 50 L 84 74 Z" fill="url(#${s}-g)" />`,
    events: `<rect x="26" y="54" width="76" height="50" rx="8" fill="url(#${s}-g)" />
      <rect x="20" y="38" width="88" height="18" rx="5" fill="#F5F3FF" />
      <rect x="57" y="38" width="14" height="66" fill="#2E1065" opacity="0.55" />
      <path d="M 64 38 C 44 16 32 34 64 38 C 96 34 84 16 64 38" fill="none" stroke="#F5F3FF" stroke-width="6" stroke-linecap="round" />`,
  }[icon];

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128" fill="none">
  <defs>
    <linearGradient id="${s}-g" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF" />
      <stop offset="100%" stop-color="#DDD6FE" />
    </linearGradient>
  </defs>
  ${paths}
</svg>`;
}

/** Top bar & utility icons (128x128 transparent PNG) */
export function buildTopBarIconSvg(
  icon: 'gem' | 'coin' | 'mail' | 'friends' | 'settings' | 'vip' | 'plus' | 'dot' | 'chat' | 'snowflake',
  uid: string
): string {
  const s = uid.replace(/[^a-zA-Z0-9_-]/g, '_');
  const map = {
    gem: `<path d="M 38 28 H 90 L 110 56 L 64 106 L 18 56 Z" fill="url(#${s}-cy)" stroke="#E0F7FF" stroke-width="4" stroke-linejoin="round" />
      <path d="M 38 28 L 52 56 L 64 106 L 76 56 L 90 28 M 18 56 H 110" stroke="#FFFFFF" stroke-width="3" opacity="0.7" />`,
    coin: `<circle cx="64" cy="64" r="46" fill="url(#${s}-gd)" stroke="#FEF9C3" stroke-width="5" />
      <circle cx="64" cy="64" r="34" fill="none" stroke="#B45309" stroke-width="3" opacity="0.55" />
      <path d="M 64 38 L 71 54 L 89 56 L 75 68 L 79 86 L 64 76 L 49 86 L 53 68 L 39 56 L 57 54 Z" fill="#FFFBEB" />`,
    mail: `<rect x="18" y="34" width="92" height="62" rx="10" fill="#FFFFFF" />
      <path d="M 22 38 L 64 70 L 106 38" fill="none" stroke="#4C1D95" stroke-width="6" stroke-linejoin="round" />`,
    friends: `<circle cx="52" cy="46" r="18" fill="#FFFFFF" />
      <path d="M 20 98 C 20 72 84 72 84 98 Z" fill="#FFFFFF" />
      <circle cx="88" cy="52" r="13" fill="#DDD6FE" />
      <path d="M 74 96 C 74 78 108 78 108 96 Z" fill="#DDD6FE" />`,
    settings: `<path d="M 64 42 A 22 22 0 1 0 64 86 A 22 22 0 1 0 64 42 Z M 55 18 H 73 L 76 30 A 38 38 0 0 1 86 35 L 97 29 L 109 41 L 103 52 A 38 38 0 0 1 107 62 L 118 65 V 81 L 107 84 A 38 38 0 0 1 103 94 L 109 105 L 97 117 L 86 111 A 38 38 0 0 1 76 115 L 73 122 H 55 L 52 115 A 38 38 0 0 1 42 111 L 31 117 L 19 105 L 25 94 A 38 38 0 0 1 21 84 L 10 81 V 65 L 21 62 A 38 38 0 0 1 25 52 L 19 41 L 31 29 L 42 35 A 38 38 0 0 1 52 30 Z"
      fill="#FFFFFF" transform="translate(0 -6) scale(0.96 0.96)" transform-origin="64 64" fill-rule="evenodd" />`,
    vip: `<path d="M 22 86 L 14 34 L 44 56 L 64 22 L 84 56 L 114 34 L 106 86 Z" fill="url(#${s}-gd)" stroke="#FFFBEB" stroke-width="4" stroke-linejoin="round" />
      <rect x="20" y="88" width="88" height="20" rx="10" fill="url(#${s}-gd)" stroke="#FFFBEB" stroke-width="3" />
      <text x="64" y="103" text-anchor="middle" fill="#451A03" font-family="system-ui, sans-serif" font-size="14" font-weight="900">VIP</text>`,
    plus: `<path d="M 64 28 V 100 M 28 64 H 100" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round" />`,
    dot: `<circle cx="64" cy="64" r="36" fill="#F43F5E" stroke="#FFFFFF" stroke-width="6" />`,
    chat: `<path d="M 22 30 H 106 C 112 30 116 34 116 40 V 82 C 116 88 112 92 106 92 H 56 L 32 110 V 92 H 22 C 16 92 12 88 12 82 V 40 C 12 34 16 30 22 30 Z" fill="#FFFFFF" />
      <circle cx="44" cy="61" r="6" fill="#4C1D95" />
      <circle cx="64" cy="61" r="6" fill="#4C1D95" />
      <circle cx="84" cy="61" r="6" fill="#4C1D95" />`,
    snowflake: `<g stroke="#E0F7FF" stroke-width="5" stroke-linecap="round">
        <path d="M 64 16 V 112 M 22 40 L 106 88 M 22 88 L 106 40" />
        <path d="M 52 28 L 64 40 L 76 28 M 52 100 L 64 88 L 76 100" fill="none" />
        <path d="M 28 56 L 44 52 L 38 36 M 100 72 L 84 76 L 90 92" fill="none" />
        <path d="M 38 92 L 44 76 L 28 72 M 90 36 L 84 52 L 100 56" fill="none" />
      </g>`,
  }[icon];

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128" fill="none">
  <defs>
    <linearGradient id="${s}-cy" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#BAE6FD" />
      <stop offset="50%" stop-color="#38BDF8" />
      <stop offset="100%" stop-color="#1D4ED8" />
    </linearGradient>
    <linearGradient id="${s}-gd" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFFCE0" />
      <stop offset="52%" stop-color="#FACC15" />
      <stop offset="100%" stop-color="#D97706" />
    </linearGradient>
  </defs>
  ${map}
</svg>`;
}

/** World Chat badge tag PNG */
export function buildWorldTagSvg(uid: string): string {
  const s = uid.replace(/[^a-zA-Z0-9_-]/g, '_');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 64" width="160" height="64" fill="none">
  <defs>
    <linearGradient id="${s}-w" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38BDF8" />
      <stop offset="100%" stop-color="#2563EB" />
    </linearGradient>
  </defs>
  <rect x="8" y="8" width="144" height="48" rx="14" fill="url(#${s}-w)" stroke="#BAE6FD" stroke-width="2" />
  <text x="80" y="40" text-anchor="middle" fill="#FFFFFF"
    font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700">
    World
  </text>
</svg>`;
}

/** Translucent glowing silk wave overlay (RGBA PNG) */
export function buildWaveOverlaySvg(uid: string): string {
  const s = uid.replace(/[^a-zA-Z0-9_-]/g, '_');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 280" width="1280" height="280" fill="none">
  <defs>
    <linearGradient id="${s}-w1" x1="0%" y1="50%" x2="100%" y2="50%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0" />
      <stop offset="28%" stop-color="#60A5FA" stop-opacity="0.62" />
      <stop offset="68%" stop-color="#A855F7" stop-opacity="0.72" />
      <stop offset="100%" stop-color="#E879F9" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="${s}-w2" x1="0%" y1="50%" x2="100%" y2="50%">
      <stop offset="0%" stop-color="#6366F1" stop-opacity="0" />
      <stop offset="45%" stop-color="#C084FC" stop-opacity="0.48" />
      <stop offset="82%" stop-color="#38BDF8" stop-opacity="0.45" />
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0" />
    </linearGradient>
    <filter id="${s}-bl" x="-10%" y="-20%" width="120%" height="140%">
      <feGaussianBlur stdDeviation="5" />
    </filter>
  </defs>
  <path d="M -20 220 C 260 110 540 270 860 160 C 1060 95 1180 120 1300 90 L 1300 280 L -20 280 Z"
    fill="url(#${s}-w2)" opacity="0.58" />
  <path d="M -20 235 C 240 160 510 245 790 142 C 990 68 1140 132 1300 72"
    stroke="url(#${s}-w1)" stroke-width="10" stroke-linecap="round" filter="url(#${s}-bl)" />
  <path d="M -20 235 C 240 160 510 245 790 142 C 990 68 1140 132 1300 72"
    stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="2.2" stroke-linecap="round" />
</svg>`;
}

/** Lobby background (1920x1080 dark astral gradient, lightweight PNG) */
export function buildLobbyBackgroundSvg(uid: string): string {
  const s = uid.replace(/[^a-zA-Z0-9_-]/g, '_');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" fill="none">
  <defs>
    <radialGradient id="${s}-a" cx="32%" cy="46%" r="54%">
      <stop offset="0%" stop-color="#3B82F6" stop-opacity="0.52" />
      <stop offset="52%" stop-color="#4C1D95" stop-opacity="0.46" />
      <stop offset="100%" stop-color="#0E0721" stop-opacity="1" />
    </radialGradient>
    <radialGradient id="${s}-b" cx="76%" cy="34%" r="48%">
      <stop offset="0%" stop-color="#7E22CE" stop-opacity="0.44" />
      <stop offset="100%" stop-color="#0E0721" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect width="1280" height="720" fill="#0E0721" />
  <rect width="1280" height="720" fill="url(#${s}-a)" />
  <rect width="1280" height="720" fill="url(#${s}-b)" />
  <circle cx="320" cy="220" r="2.2" fill="#BAE6FD" opacity="0.7" />
  <circle cx="490" cy="140" r="1.8" fill="#FFFFFF" opacity="0.6" />
  <circle cx="880" cy="120" r="2" fill="#E9D5FF" opacity="0.7" />
  <circle cx="1040" cy="260" r="1.6" fill="#FFFFFF" opacity="0.55" />
  <circle cx="180" cy="480" r="2" fill="#93C5FD" opacity="0.65" />
  <circle cx="720" cy="520" r="1.8" fill="#F0ABFC" opacity="0.55" />
</svg>`;
}

/** Featured Hero Banner frame template (hollow transparent interior) */
export function buildBannerFrameSvg(uid: string): string {
  const s = uid.replace(/[^a-zA-Z0-9_-]/g, '_');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 220" width="640" height="220" fill="none">
  <defs>
    <linearGradient id="${s}-b" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E0F7FF" />
      <stop offset="50%" stop-color="#C084FC" />
      <stop offset="100%" stop-color="#38BDF8" />
    </linearGradient>
  </defs>
  <rect x="8" y="8" width="624" height="204" rx="22" stroke="url(#${s}-b)" stroke-width="5" />
  <rect x="15" y="15" width="610" height="190" rx="16" stroke="#FFFFFF" stroke-opacity="0.28" stroke-width="1.5" />
  <rect x="28" y="24" width="108" height="32" rx="10" fill="#1E1B4B" fill-opacity="0.88" stroke="#93C5FD" stroke-width="1.5" />
  <text x="82" y="46" text-anchor="middle" fill="#E0F7FF" font-family="system-ui, sans-serif" font-size="16" font-weight="700">New Hero</text>
</svg>`;
}

/** Complete ordered manifest of every LobbyGui asset matching blueprint filenames & recommended sizes */
export const LOBBY_ASSET_MANIFEST: LobbyAssetSpec[] = [
  {
    id: 'game_logo',
    filename: 'game_logo.png',
    group: 'Logos & Banners',
    label: 'Elemental Arena Logo',
    width: 840,
    height: 440,
    folder: '01_Logos_And_Banners',
    robloxNode: 'MainContent.GameLogo',
    render: (u) => buildGameLogoSvg(u),
  },
  {
    id: 'banner_frame',
    filename: 'banner_newhero_frame.png',
    group: 'Logos & Banners',
    label: 'Featured Hero Frame (Hollow)',
    width: 1280,
    height: 440,
    folder: '01_Logos_And_Banners',
    robloxNode: 'MainContent.FeaturedHeroBanner',
    render: (u) => buildBannerFrameSvg(u),
  },
  {
    id: 'btn_start_default',
    filename: 'btn_start_battle.png',
    group: 'Main Buttons',
    label: 'Start Battle — Default',
    width: 1024,
    height: 256,
    folder: '02_Main_Buttons',
    robloxNode: 'BattlePanel.StartBattleButton',
    render: (u) => buildStartBattleButtonSvg('default', u),
  },
  {
    id: 'btn_start_hover',
    filename: 'btn_start_battle_hover.png',
    group: 'Main Buttons',
    label: 'Start Battle — Hover',
    width: 1024,
    height: 256,
    folder: '02_Main_Buttons',
    robloxNode: 'BattlePanel.StartBattleButton',
    render: (u) => buildStartBattleButtonSvg('hover', u),
  },
  {
    id: 'btn_start_pressed',
    filename: 'btn_start_battle_pressed.png',
    group: 'Main Buttons',
    label: 'Start Battle — Pressed',
    width: 1024,
    height: 256,
    folder: '02_Main_Buttons',
    robloxNode: 'BattlePanel.StartBattleButton',
    render: (u) => buildStartBattleButtonSvg('pressed', u),
  },
  {
    id: 'btn_start_disabled',
    filename: 'btn_start_battle_disabled.png',
    group: 'Main Buttons',
    label: 'Start Battle — Disabled',
    width: 1024,
    height: 256,
    folder: '02_Main_Buttons',
    robloxNode: 'BattlePanel.StartBattleButton',
    render: (u) => buildStartBattleButtonSvg('disabled', u),
  },
  {
    id: 'btn_quickmatch',
    filename: 'btn_quickmatch.png',
    group: 'Main Buttons',
    label: 'Quick Match',
    width: 512,
    height: 256,
    folder: '02_Main_Buttons',
    robloxNode: 'GameModeButtons.QuickMatch',
    render: (u) => buildGameModeButtonSvg('quickmatch', u),
  },
  {
    id: 'btn_ranked',
    filename: 'btn_ranked.png',
    group: 'Main Buttons',
    label: 'Ranked',
    width: 512,
    height: 256,
    folder: '02_Main_Buttons',
    robloxNode: 'GameModeButtons.Ranked',
    render: (u) => buildGameModeButtonSvg('ranked', u),
  },
  {
    id: 'btn_custom',
    filename: 'btn_custom.png',
    group: 'Main Buttons',
    label: 'Custom',
    width: 512,
    height: 256,
    folder: '02_Main_Buttons',
    robloxNode: 'GameModeButtons.Custom',
    render: (u) => buildGameModeButtonSvg('custom', u),
  },
  {
    id: 'btn_events',
    filename: 'btn_events.png',
    group: 'Feature Buttons',
    label: 'Events',
    width: 256,
    height: 256,
    folder: '03_Feature_Buttons',
    robloxNode: 'FeatureButtons.Events',
    render: (u) => buildFeatureButtonSvg('events', u),
  },
  {
    id: 'btn_shop',
    filename: 'btn_shop.png',
    group: 'Feature Buttons',
    label: 'Shop',
    width: 256,
    height: 256,
    folder: '03_Feature_Buttons',
    robloxNode: 'FeatureButtons.Shop',
    render: (u) => buildFeatureButtonSvg('shop', u),
  },
  {
    id: 'btn_gacha',
    filename: 'btn_gacha.png',
    group: 'Feature Buttons',
    label: 'Gacha',
    width: 256,
    height: 256,
    folder: '03_Feature_Buttons',
    robloxNode: 'FeatureButtons.Gacha',
    render: (u) => buildFeatureButtonSvg('gacha', u),
  },
  {
    id: 'btn_rewards',
    filename: 'btn_rewards.png',
    group: 'Feature Buttons',
    label: 'Rewards',
    width: 256,
    height: 256,
    folder: '03_Feature_Buttons',
    robloxNode: 'FeatureButtons.Rewards',
    render: (u) => buildFeatureButtonSvg('rewards', u),
  },
  {
    id: 'icon_home',
    filename: 'icon_home.png',
    group: 'Left Menu Icons',
    label: 'Lobby',
    width: 256,
    height: 256,
    folder: '04_Left_Menu_Icons',
    robloxNode: 'LeftNavigation.LobbyButton',
    render: (u) => buildLeftMenuIconSvg('home', u),
  },
  {
    id: 'icon_heroes',
    filename: 'icon_heroes.png',
    group: 'Left Menu Icons',
    label: 'Heroes',
    width: 256,
    height: 256,
    folder: '04_Left_Menu_Icons',
    robloxNode: 'LeftNavigation.HeroesButton',
    render: (u) => buildLeftMenuIconSvg('heroes', u),
  },
  {
    id: 'icon_inventory',
    filename: 'icon_inventory.png',
    group: 'Left Menu Icons',
    label: 'Inventory',
    width: 256,
    height: 256,
    folder: '04_Left_Menu_Icons',
    robloxNode: 'LeftNavigation.InventoryButton',
    render: (u) => buildLeftMenuIconSvg('inventory', u),
  },
  {
    id: 'icon_quests',
    filename: 'icon_quests.png',
    group: 'Left Menu Icons',
    label: 'Quests',
    width: 256,
    height: 256,
    folder: '04_Left_Menu_Icons',
    robloxNode: 'LeftNavigation.QuestsButton',
    render: (u) => buildLeftMenuIconSvg('quests', u),
  },
  {
    id: 'icon_battlepass',
    filename: 'icon_battlepass.png',
    group: 'Left Menu Icons',
    label: 'Battle Pass',
    width: 256,
    height: 256,
    folder: '04_Left_Menu_Icons',
    robloxNode: 'LeftNavigation.BattlePassButton',
    render: (u) => buildLeftMenuIconSvg('battlepass', u),
  },
  {
    id: 'icon_events_menu',
    filename: 'icon_events.png',
    group: 'Left Menu Icons',
    label: 'Events',
    width: 256,
    height: 256,
    folder: '04_Left_Menu_Icons',
    robloxNode: 'LeftNavigation.EventsButton',
    render: (u) => buildLeftMenuIconSvg('events', u),
  },
  {
    id: 'icon_gem',
    filename: 'icon_gem.png',
    group: 'Top Bar Icons',
    label: 'Gems',
    width: 128,
    height: 128,
    folder: '05_Top_Bar_Icons',
    robloxNode: 'TopBar.CurrencyBar',
    render: (u) => buildTopBarIconSvg('gem', u),
  },
  {
    id: 'icon_coin',
    filename: 'icon_coin.png',
    group: 'Top Bar Icons',
    label: 'Coins',
    width: 128,
    height: 128,
    folder: '05_Top_Bar_Icons',
    robloxNode: 'TopBar.CurrencyBar',
    render: (u) => buildTopBarIconSvg('coin', u),
  },
  {
    id: 'icon_mail',
    filename: 'icon_mail.png',
    group: 'Top Bar Icons',
    label: 'Mail',
    width: 128,
    height: 128,
    folder: '05_Top_Bar_Icons',
    robloxNode: 'TopBar.UtilityButtons',
    render: (u) => buildTopBarIconSvg('mail', u),
  },
  {
    id: 'icon_friends',
    filename: 'icon_friends.png',
    group: 'Top Bar Icons',
    label: 'Friends',
    width: 128,
    height: 128,
    folder: '05_Top_Bar_Icons',
    robloxNode: 'TopBar.UtilityButtons',
    render: (u) => buildTopBarIconSvg('friends', u),
  },
  {
    id: 'icon_settings',
    filename: 'icon_settings.png',
    group: 'Top Bar Icons',
    label: 'Settings',
    width: 128,
    height: 128,
    folder: '05_Top_Bar_Icons',
    robloxNode: 'TopBar.UtilityButtons',
    render: (u) => buildTopBarIconSvg('settings', u),
  },
  {
    id: 'icon_vip',
    filename: 'icon_vip.png',
    group: 'Top Bar Icons',
    label: 'VIP Crown',
    width: 128,
    height: 128,
    folder: '05_Top_Bar_Icons',
    robloxNode: 'TopBar.PlayerProfile',
    render: (u) => buildTopBarIconSvg('vip', u),
  },
  {
    id: 'icon_plus',
    filename: 'icon_plus.png',
    group: 'Top Bar Icons',
    label: 'Plus',
    width: 128,
    height: 128,
    folder: '05_Top_Bar_Icons',
    robloxNode: 'TopBar.CurrencyBar',
    render: (u) => buildTopBarIconSvg('plus', u),
  },
  {
    id: 'icon_dot',
    filename: 'icon_dot.png',
    group: 'Top Bar Icons',
    label: 'Notification Dot',
    width: 64,
    height: 64,
    folder: '05_Top_Bar_Icons',
    robloxNode: 'Shared Notification Badge',
    render: (u) => buildTopBarIconSvg('dot', u),
  },
  {
    id: 'icon_chat',
    filename: 'icon_chat.png',
    group: 'Other UI Assets',
    label: 'Chat Bubble',
    width: 128,
    height: 128,
    folder: '06_Other_UI_Assets',
    robloxNode: 'LobbyGui.WorldChat',
    render: (u) => buildTopBarIconSvg('chat', u),
  },
  {
    id: 'tag_world',
    filename: 'tag_world.png',
    group: 'Other UI Assets',
    label: 'World Tag',
    width: 160,
    height: 64,
    folder: '06_Other_UI_Assets',
    robloxNode: 'LobbyGui.WorldChat',
    render: (u) => buildWorldTagSvg(u),
  },
  {
    id: 'icon_snowflake',
    filename: 'icon_snowflake.png',
    group: 'Other UI Assets',
    label: 'Rime Snowflake',
    width: 128,
    height: 128,
    folder: '06_Other_UI_Assets',
    robloxNode: 'FeaturedHeroBanner',
    render: (u) => buildTopBarIconSvg('snowflake', u),
  },
  {
    id: 'bg_lobby',
    filename: 'bg_lobby.png',
    group: 'Background & Decoration',
    label: 'Lobby Background',
    width: 1920,
    height: 1080,
    folder: '07_Background_And_Decoration',
    robloxNode: 'Background.BackgroundImage',
    render: (u) => buildLobbyBackgroundSvg(u),
  },
  {
    id: 'wave_overlay',
    filename: 'wave_overlay.png',
    group: 'Background & Decoration',
    label: 'Wave Overlay',
    width: 1920,
    height: 420,
    folder: '07_Background_And_Decoration',
    robloxNode: 'Background.WaveOverlay',
    render: (u) => buildWaveOverlaySvg(u),
  },
];
