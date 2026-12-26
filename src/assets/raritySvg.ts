import { RARITIES } from '../data/rarityData';
import { LayerId, RarityId, SkillId } from '../types/rarity';

export interface RenderSkillOptions {
  rarity: RarityId;
  skill: SkillId;
  uid: string;
  layers?: Partial<Record<LayerId, boolean>>;
  evolvedGlyph?: boolean;
  animated?: boolean;
}

const ALL_LAYERS: Record<LayerId, boolean> = {
  outerGlow: true,
  frame: true,
  ornaments: true,
  artwork: true,
  particles: true,
  selection: false,
  hover: false,
};

/** 4-point concave diamond star helper centered at (cx, cy) */
function fourPointStar(cx: number, cy: number, outerR: number, innerR = outerR * 0.28): string {
  const pts: Array<[number, number]> = [];
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4 - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    pts.push([cx + Math.cos(angle) * r, cy + Math.sin(angle) * r]);
  }
  return `M ${pts[0][0].toFixed(2)} ${pts[0][1].toFixed(2)} ` +
    pts.slice(1).map(([x, y]) => `L ${x.toFixed(2)} ${y.toFixed(2)}`).join(' ') + ' Z';
}

/** Concave curved 4-point celestial star */
function curvedStar(cx: number, cy: number, r: number, pinch = 0.24): string {
  const p = r * pinch;
  return [
    `M ${cx} ${(cy - r).toFixed(2)}`,
    `Q ${(cx + p).toFixed(2)} ${(cy - p).toFixed(2)} ${(cx + r).toFixed(2)} ${cy}`,
    `Q ${(cx + p).toFixed(2)} ${(cy + p).toFixed(2)} ${cx} ${(cy + r).toFixed(2)}`,
    `Q ${(cx - p).toFixed(2)} ${(cy + p).toFixed(2)} ${(cx - r).toFixed(2)} ${cy}`,
    `Q ${(cx - p).toFixed(2)} ${(cy - p).toFixed(2)} ${cx} ${(cy - r).toFixed(2)}`,
    'Z',
  ].join(' ');
}

/** Build shared SVG defs scoped with uid so multiple inline SVGs never collide */
function buildDefs(rarity: RarityId, uid: string): string {
  const p = RARITIES[rarity];
  return `
  <defs>
    <!-- Soft outer radial glow that reaches EXACT 0 alpha well before viewBox edge -->
    <radialGradient id="${uid}-og" cx="50%" cy="50%" r="48%">
      <stop offset="0%" stop-color="${p.glowHex}" stop-opacity="${rarity === 'default' ? '0.42' : rarity === 'elite' ? '0.62' : rarity === 'epic' ? '0.78' : rarity === 'legendary' ? '0.88' : '0.94'}" />
      <stop offset="56%" stop-color="${p.secondaryHex}" stop-opacity="${rarity === 'default' ? '0.22' : rarity === 'elite' ? '0.42' : '0.56'}" />
      <stop offset="79%" stop-color="${p.glowHex}" stop-opacity="${rarity === 'default' ? '0.06' : '0.18'}" />
      <stop offset="94%" stop-color="${p.secondaryHex}" stop-opacity="0.03" />
      <stop offset="100%" stop-color="${p.secondaryHex}" stop-opacity="0" />
    </radialGradient>

    <!-- Core orb gradient matching Elemental Arena glass sphere style -->
    <radialGradient id="${uid}-orb" cx="38%" cy="32%" r="72%">
      ${
        rarity === 'default'
          ? `
        <stop offset="0%" stop-color="#C9B6FA" stop-opacity="0.92" />
        <stop offset="38%" stop-color="#8A63D9" stop-opacity="0.95" />
        <stop offset="78%" stop-color="#6A3FB8" stop-opacity="0.97" />
        <stop offset="100%" stop-color="#A685F7" stop-opacity="0.98" />`
          : rarity === 'elite'
          ? `
        <stop offset="0%" stop-color="#4A85F6" stop-opacity="0.94" />
        <stop offset="44%" stop-color="#2249B8" stop-opacity="0.96" />
        <stop offset="78%" stop-color="#1E369E" stop-opacity="0.98" />
        <stop offset="100%" stop-color="#3FC7FF" stop-opacity="0.98" />`
          : rarity === 'epic'
          ? `
        <stop offset="0%" stop-color="#8C2BE2" stop-opacity="0.92" />
        <stop offset="45%" stop-color="#4D118E" stop-opacity="0.96" />
        <stop offset="80%" stop-color="#330A68" stop-opacity="0.98" />
        <stop offset="100%" stop-color="#DA5CFF" stop-opacity="0.98" />`
          : rarity === 'legendary'
          ? `
        <stop offset="0%" stop-color="#F7BA2C" stop-opacity="0.92" />
        <stop offset="42%" stop-color="#BC680C" stop-opacity="0.95" />
        <stop offset="78%" stop-color="#7D3B05" stop-opacity="0.98" />
        <stop offset="100%" stop-color="#FFE46B" stop-opacity="0.98" />`
          : `
        <stop offset="0%" stop-color="#A63AE8" stop-opacity="0.90" />
        <stop offset="40%" stop-color="#4B127E" stop-opacity="0.96" />
        <stop offset="74%" stop-color="#2A0950" stop-opacity="0.98" />
        <stop offset="93%" stop-color="#E855C8" stop-opacity="0.98" />
        <stop offset="100%" stop-color="#FF9EE0" stop-opacity="0.98" />`
      }
    </radialGradient>

    <!-- Bounce rim inner glow -->
    <radialGradient id="${uid}-bounce" cx="72%" cy="80%" r="58%">
      <stop offset="0%" stop-color="${rarity === 'legendary' ? '#FFF2A6' : rarity === 'mythic' ? '#FF9CE3' : rarity === 'epic' ? '#F0ABFC' : rarity === 'elite' ? '#7DD3FC' : '#EDE9FE'}" stop-opacity="${rarity === 'default' ? '0.32' : '0.52'}" />
      <stop offset="55%" stop-color="${p.primaryHex}" stop-opacity="0.14" />
      <stop offset="100%" stop-color="${p.primaryHex}" stop-opacity="0" />
    </radialGradient>

    <!-- Metallic / luminous rim stroke gradient -->
    <linearGradient id="${uid}-rim" x1="15%" y1="10%" x2="85%" y2="90%">
      ${
        rarity === 'default'
          ? `
        <stop offset="0%" stop-color="#FFFFFF" />
        <stop offset="48%" stop-color="#D8C8FF" />
        <stop offset="100%" stop-color="#9A76E8" />`
          : rarity === 'elite'
          ? `
        <stop offset="0%" stop-color="#E0F7FF" />
        <stop offset="35%" stop-color="#38BDF8" />
        <stop offset="70%" stop-color="#2563EB" />
        <stop offset="100%" stop-color="#7DD3FC" />`
          : rarity === 'epic'
          ? `
        <stop offset="0%" stop-color="#FDE8FF" />
        <stop offset="36%" stop-color="#D946EF" />
        <stop offset="68%" stop-color="#9333EA" />
        <stop offset="100%" stop-color="#F5D0FE" />`
          : rarity === 'legendary'
          ? `
        <stop offset="0%" stop-color="#FFFDE0" />
        <stop offset="28%" stop-color="#FACC15" />
        <stop offset="56%" stop-color="#D97706" />
        <stop offset="82%" stop-color="#FDE047" />
        <stop offset="100%" stop-color="#FEF9C3" />`
          : `
        <stop offset="0%" stop-color="#FFF5D6" />
        <stop offset="24%" stop-color="#FF9EE0" />
        <stop offset="52%" stop-color="#C026D3" />
        <stop offset="76%" stop-color="#8B5CF6" />
        <stop offset="100%" stop-color="#FDE68A" />`
      }
    </linearGradient>

    <!-- Energy ribbon / swirl gradient -->
    <linearGradient id="${uid}-swirl" x1="0%" y1="0%" x2="100%" y2="100%">
      ${
        rarity === 'legendary'
          ? `
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95" />
        <stop offset="35%" stop-color="#FDE047" stop-opacity="0.92" />
        <stop offset="75%" stop-color="#F59E0B" stop-opacity="0.55" />
        <stop offset="100%" stop-color="#F59E0B" stop-opacity="0" />`
          : `
        <stop offset="0%" stop-color="#FFF5D6" stop-opacity="0.95" />
        <stop offset="32%" stop-color="#F9A8D4" stop-opacity="0.95" />
        <stop offset="66%" stop-color="#A855F7" stop-opacity="0.82" />
        <stop offset="100%" stop-color="#6366F1" stop-opacity="0" />`
      }
    </linearGradient>

    <!-- Glyph gradient -->
    <linearGradient id="${uid}-glyph" x1="25%" y1="15%" x2="75%" y2="85%">
      ${
        rarity === 'legendary'
          ? `
        <stop offset="0%" stop-color="#FFFFFF" />
        <stop offset="55%" stop-color="#FFF6C9" />
        <stop offset="100%" stop-color="#FDE047" />`
          : rarity === 'mythic'
          ? `
        <stop offset="0%" stop-color="#FFFFFF" />
        <stop offset="60%" stop-color="#FCE7F3" />
        <stop offset="100%" stop-color="#F5D0FE" />`
          : `
        <stop offset="0%" stop-color="#FFFFFF" />
        <stop offset="100%" stop-color="${p.accentHex}" />`
      }
    </linearGradient>

    <!-- Diagonal hover sheen -->
    <linearGradient id="${uid}-sheen" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0" />
      <stop offset="44%" stop-color="#FFFFFF" stop-opacity="0" />
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.48" />
      <stop offset="56%" stop-color="#FFFFFF" stop-opacity="0" />
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0" />
    </linearGradient>

    <!-- Subtle bloom filters -->
    <filter id="${uid}-bloom-sm" x="-35%" y="-35%" width="170%" height="170%">
      <feGaussianBlur stdDeviation="2.6" result="b" />
      <feMerge>
        <feMergeNode in="b" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <filter id="${uid}-bloom-lg" x="-45%" y="-45%" width="190%" height="190%">
      <feGaussianBlur stdDeviation="5.5" result="b" />
      <feMerge>
        <feMergeNode in="b" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <clipPath id="${uid}-orb-clip">
      <circle cx="128" cy="128" r="76" />
    </clipPath>
  </defs>`;
}

/** Layer 1: Outer radial glow */
function renderOuterGlow(rarity: RarityId, uid: string, animated: boolean): string {
  const cls = animated && rarity !== 'default' ? ' class="ea-anim-glow"' : '';
  const radius =
    rarity === 'default' ? 96 :
    rarity === 'elite' ? 106 :
    rarity === 'epic' ? 114 :
    rarity === 'legendary' ? 118 : 122;

  let extra = '';
  if (rarity === 'mythic') {
    extra = `
      <ellipse cx="128" cy="128" rx="112" ry="96" transform="rotate(-18 128 128)" fill="${RARITIES.mythic.primaryHex}" opacity="0.14" />
      <ellipse cx="128" cy="128" rx="108" ry="88" transform="rotate(22 128 128)" fill="${RARITIES.mythic.secondaryHex}" opacity="0.14" />`;
  }
  return `<g data-layer="outerGlow"${cls}>
    <circle cx="128" cy="128" r="${radius}" fill="url(#${uid}-og)" />${extra}
  </g>`;
}

/** Layer 2: Base reusable rarity frame (orb + inner gloss + rim rings) */
function renderFrame(rarity: RarityId, uid: string): string {
  const p = RARITIES[rarity];
  const baseOrb = `
    <circle cx="128" cy="128" r="76" fill="url(#${uid}-orb)" />
    <circle cx="128" cy="128" r="76" fill="url(#${uid}-bounce)" />
    <!-- Top-left glossy crescent reflection -->
    <path d="M 74 114 A 62 62 0 0 1 132 58 A 66 66 0 0 0 80 120 Z" fill="#FFFFFF" opacity="${rarity === 'default' ? '0.46' : rarity === 'elite' ? '0.38' : '0.28'}" />
    <ellipse cx="86" cy="86" rx="11" ry="5.5" transform="rotate(-42 86 86)" fill="#FFFFFF" opacity="0.52" />
    <!-- Inner subtle ring shadow / depth -->
    <circle cx="128" cy="128" r="74.5" fill="none" stroke="${p.rimLightHex}" stroke-opacity="0.34" stroke-width="1.2" />
    <!-- Main crisp rim border -->
    <circle cx="128" cy="128" r="77" fill="none" stroke="url(#${uid}-rim)" stroke-width="${rarity === 'default' ? '3.2' : rarity === 'elite' ? '3.4' : '3.8'}" />
  `;

  if (rarity === 'default') {
    return `<g data-layer="frame">${baseOrb}</g>`;
  }

  if (rarity === 'elite') {
    return `<g data-layer="frame">
      ${baseOrb}
      <circle cx="128" cy="128" r="82" fill="none" stroke="#38BDF8" stroke-opacity="0.32" stroke-width="1" />
    </g>`;
  }

  if (rarity === 'epic') {
    return `<g data-layer="frame">
      ${baseOrb}
      <circle cx="128" cy="128" r="85" fill="none" stroke="url(#${uid}-rim)" stroke-opacity="0.88" stroke-width="2.2" />
      <circle cx="128" cy="128" r="89" fill="none" stroke="#E879F9" stroke-opacity="0.35" stroke-width="1" />
    </g>`;
  }

  if (rarity === 'legendary') {
    return `<g data-layer="frame">
      ${baseOrb}
      <!-- Multi-layered metallic gold frame -->
      <circle cx="128" cy="128" r="82" fill="none" stroke="#92400E" stroke-opacity="0.55" stroke-width="2" />
      <circle cx="128" cy="128" r="86" fill="none" stroke="url(#${uid}-rim)" stroke-width="3" />
      <circle cx="128" cy="128" r="90.5" fill="none" stroke="#FEF08A" stroke-opacity="0.48" stroke-width="1" />
    </g>`;
  }

  // Mythic cosmic nebula core accents + double rose-violet frame
  return `<g data-layer="frame">
    ${baseOrb}
    <g clip-path="url(#${uid}-orb-clip)" opacity="0.55">
      <path d="M 55 150 Q 112 108 188 128 Q 160 185 88 192 Z" fill="#E879F9" opacity="0.32" />
      <path d="M 60 88 Q 130 58 202 105 Q 152 135 80 124 Z" fill="#38BDF8" opacity="0.16" />
      <path d="M 92 178 Q 145 142 192 168" fill="none" stroke="#F9A8D4" stroke-width="8" stroke-linecap="round" opacity="0.22" />
    </g>
    <circle cx="128" cy="128" r="84" fill="none" stroke="url(#${uid}-rim)" stroke-width="2.8" />
    <circle cx="128" cy="128" r="90" fill="none" stroke="#F472B6" stroke-opacity="0.46" stroke-width="1.4" />
  </g>`;
}

/** Layer 3: Decorative ornaments (segmented arcs, cardinal stars, orbital rings, wings) */
function renderOrnaments(rarity: RarityId, skill: SkillId, uid: string, animated: boolean): string {
  if (rarity === 'default') {
    return `<g data-layer="ornaments"></g>`;
  }

  if (rarity === 'elite') {
    const spin = animated ? ' class="ea-anim-spin"' : '';
    // 4 segmented cyan arcs spaced cleanly around the perimeter
    return `<g data-layer="ornaments"${spin} filter="url(#${uid}-bloom-sm)">
      <path d="M 128 38 A 90 90 0 0 1 191.6 64.4" fill="none" stroke="#7DD3FC" stroke-width="4.2" stroke-linecap="round" />
      <path d="M 218 128 A 90 90 0 0 1 191.6 191.6" fill="none" stroke="#38BDF8" stroke-width="4.2" stroke-linecap="round" />
      <path d="M 128 218 A 90 90 0 0 1 64.4 191.6" fill="none" stroke="#7DD3FC" stroke-width="4.2" stroke-linecap="round" />
      <path d="M 38 128 A 90 90 0 0 1 64.4 64.4" fill="none" stroke="#38BDF8" stroke-width="4.2" stroke-linecap="round" />
      <!-- Fine inner blue arc ticks -->
      <path d="M 128 45 A 83 83 0 0 1 174 59" fill="none" stroke="#2563EB" stroke-width="2" stroke-linecap="round" opacity="0.7" />
      <path d="M 128 211 A 83 83 0 0 1 82 197" fill="none" stroke="#2563EB" stroke-width="2" stroke-linecap="round" opacity="0.7" />
    </g>`;
  }

  if (rarity === 'epic') {
    const stars = [
      [128, 39],
      [217, 128],
      [128, 217],
      [39, 128],
    ].map(([cx, cy]) =>
      `<path d="${curvedStar(cx, cy, 12, 0.22)}" fill="#F5D0FE" stroke="#C026D3" stroke-width="0.9" />
       <path d="${curvedStar(cx, cy, 6.5, 0.28)}" fill="#FFFFFF" />`
    ).join('');

    const shieldShards = skill === 'aegis' ? `
      <path d="M 78 134 L 84 114 L 91 134 L 84 146 Z" fill="#F5D0FE" opacity="0.88" />
      <path d="M 178 134 L 172 114 L 165 134 L 172 146 Z" fill="#F5D0FE" opacity="0.88" />
    ` : '';

    return `<g data-layer="ornaments" filter="url(#${uid}-bloom-sm)">
      <!-- Diagonal subtle filigree arcs -->
      <path d="M 155 41 A 92 92 0 0 1 215 101" fill="none" stroke="#E879F9" stroke-width="1.6" stroke-linecap="round" opacity="0.6" />
      <path d="M 101 215 A 92 92 0 0 1 41 155" fill="none" stroke="#C084FC" stroke-width="1.6" stroke-linecap="round" opacity="0.6" />
      <path d="M 41 101 A 92 92 0 0 1 101 41" fill="none" stroke="#C084FC" stroke-width="1.2" stroke-linecap="round" opacity="0.4" />
      <path d="M 215 155 A 92 92 0 0 1 155 215" fill="none" stroke="#E879F9" stroke-width="1.2" stroke-linecap="round" opacity="0.4" />
      ${shieldShards}
      ${stars}
    </g>`;
  }

  if (rarity === 'legendary') {
    const spin = animated ? ' class="ea-anim-spin"' : '';
    const stars = [
      [128, 37, 15],
      [219, 128, 13],
      [128, 219, 15],
      [37, 128, 13],
    ].map(([cx, cy, r]) =>
      `<path d="${curvedStar(cx, cy, r, 0.22)}" fill="#FDE047" stroke="#FFFCE8" stroke-width="0.8" />
       <path d="${curvedStar(cx, cy, r * 0.54, 0.26)}" fill="#FFFFFF" />`
    ).join('');

    const skillAccent = skill === 'aegis'
      ? `
        <!-- Sculpted golden guardian wings flanking shield -->
        <g fill="url(#${uid}-rim)" stroke="#FEF9C3" stroke-width="0.6">
          <path d="M 86 150 Q 52 132 41 96 Q 60 112 75 117 Q 62 118 52 115 Q 68 128 84 132 Z" />
          <path d="M 86 156 Q 58 148 48 126 Q 66 138 84 140 Z" opacity="0.88" />
          <path d="M 170 150 Q 204 132 215 96 Q 196 112 181 117 Q 194 118 204 115 Q 188 128 172 132 Z" />
          <path d="M 170 156 Q 198 148 208 126 Q 190 138 172 140 Z" opacity="0.88" />
        </g>
        <!-- Small golden crown floating above shield -->
        <path d="M 110 88 L 114 76 L 122 83 L 128 72 L 134 83 L 142 76 L 146 88 Z" fill="url(#${uid}-rim)" stroke="#FFFBEB" stroke-width="0.8" />`
      : skill === 'lunar' || skill === 'nova'
      ? `
        <!-- Golden celestial orbital ring -->
        <ellipse cx="128" cy="128" rx="102" ry="26" fill="none" stroke="url(#${uid}-swirl)" stroke-width="3.2" opacity="0.92" />
        <ellipse cx="128" cy="128" rx="102" ry="26" fill="none" stroke="#FFFCE0" stroke-width="1" stroke-dasharray="140 280" opacity="0.85" />`
      : `
        <!-- Sweeping golden light-trail ribbon arcs -->
        <g${spin}>
          <path d="M 46 168 Q 36 86 116 42 Q 162 28 202 60 Q 152 38 106 54 Q 44 92 52 166 Z" fill="url(#${uid}-swirl)" opacity="0.9" />
          <path d="M 210 88 Q 220 170 140 214 Q 94 228 54 196 Q 104 218 150 202 Q 212 164 204 90 Z" fill="url(#${uid}-swirl)" opacity="0.82" />
        </g>`;

    return `<g data-layer="ornaments" filter="url(#${uid}-bloom-sm)">
      ${skillAccent}
      ${stars}
    </g>`;
  }

  // Mythic — elaborate counter-rotating cosmic energy rings + radiant stars + ethereal wings on shield
  const spinA = animated ? ' class="ea-anim-spin-fast"' : '';
  const spinB = animated ? ' class="ea-anim-spin-reverse"' : '';
  const stars = [
    [128, 34, 16],
    [222, 128, 13],
    [128, 222, 16],
    [34, 128, 13],
  ].map(([cx, cy, r]) =>
    `<path d="${curvedStar(cx, cy, r, 0.21)}" fill="#FDE68A" stroke="#F472B6" stroke-width="0.9" />
     <path d="${curvedStar(cx, cy, r * 0.52, 0.28)}" fill="#FFFFFF" />`
  ).join('');

  const skillAccent = skill === 'aegis'
    ? `
      <g fill="url(#${uid}-rim)" stroke="#FFFFFF" stroke-width="0.6">
        <path d="M 88 152 Q 44 134 32 90 Q 54 106 74 113 Q 58 116 46 112 Q 66 128 84 132 Z" />
        <path d="M 88 158 Q 52 152 40 124 Q 60 138 82 141 Z" opacity="0.92" />
        <path d="M 89 164 Q 62 164 52 146 Q 68 155 86 154 Z" opacity="0.78" />
        <path d="M 168 152 Q 212 134 224 90 Q 202 106 182 113 Q 198 116 210 112 Q 190 128 172 132 Z" />
        <path d="M 168 158 Q 204 152 216 124 Q 196 138 174 141 Z" opacity="0.92" />
        <path d="M 167 164 Q 194 164 204 146 Q 188 155 170 154 Z" opacity="0.78" />
      </g>`
    : '';

  return `<g data-layer="ornaments" filter="url(#${uid}-bloom-sm)">
    <g${spinA}>
      <ellipse cx="128" cy="128" rx="108" ry="44" transform="rotate(-28 128 128)" fill="none" stroke="url(#${uid}-swirl)" stroke-width="4.4" opacity="0.92" />
      <path d="M 38 158 C 68 208 178 196 214 118" fill="none" stroke="#FFF1F7" stroke-width="1.8" stroke-linecap="round" opacity="0.86" />
    </g>
    <g${spinB}>
      <ellipse cx="128" cy="128" rx="106" ry="40" transform="rotate(32 128 128)" fill="none" stroke="#F472B6" stroke-width="3.2" opacity="0.72" />
      <path d="M 48 82 C 110 26 208 68 214 146" fill="none" stroke="#A855F7" stroke-width="2.6" stroke-linecap="round" opacity="0.78" />
    </g>
    ${skillAccent}
    ${stars}
  </g>`;
}

/** Layer 4: Central reusable skill illustration (independent of frame!) */
function renderArtwork(rarity: RarityId, skill: SkillId, uid: string, evolvedGlyph: boolean): string {
  const rank = RARITIES[rarity].rank;
  const fill = `url(#${uid}-glyph)`;
  const cut = RARITIES[rarity].midCoreHex;
  const isEvolved = evolvedGlyph && rank >= 2;

  let body = '';

  if (skill === 'starbolt') {
    if (!isEvolved) {
      // Pure reusable Starbolt base glyph (diagonal meteor orb + twin streaks)
      body = `
        <path d="M 88 158 L 118 128 M 99 167 L 127 139 M 82 145 L 106 121" stroke="${fill}" stroke-width="6.5" stroke-linecap="round" />
        <circle cx="144" cy="108" r="24" fill="${fill}" />
        <circle cx="138" cy="102" r="11" fill="${cut}" />
      `;
    } else if (rank === 2) {
      // Elite: ringed planetoid comet
      body = `
        <path d="M 88 164 L 122 130 M 102 170 L 130 142" stroke="${fill}" stroke-width="5.8" stroke-linecap="round" />
        <ellipse cx="142" cy="110" rx="34" ry="12" transform="rotate(-32 142 110)" fill="none" stroke="${fill}" stroke-width="5" />
        <circle cx="142" cy="110" r="18" fill="${fill}" />
        <circle cx="137" cy="104" r="7.5" fill="${cut}" />
      `;
    } else if (rank === 3) {
      // Epic: faceted crystal lance
      body = `
        <path d="M 89 164 L 116 137 M 103 168 L 124 147 M 86 150 L 106 130" stroke="${fill}" stroke-width="5" stroke-linecap="round" />
        <path d="M 164 84 L 146 136 L 122 134 L 120 110 Z" fill="${fill}" />
        <path d="M 164 84 L 134 123 L 122 134" fill="none" stroke="${cut}" stroke-width="2.4" />
        <path d="M 164 84 L 146 136 L 134 123" fill="none" stroke="${cut}" stroke-width="1.8" />
        <path d="${curvedStar(158, 134, 7, 0.25)}" fill="${fill}" />
      `;
    } else if (rank === 4) {
      // Legendary: radiant starburst comet
      body = `
        <path d="M 84 166 L 120 130 M 98 171 L 128 141 M 82 152 L 106 128" stroke="${fill}" stroke-width="5.6" stroke-linecap="round" />
        <path d="${fourPointStar(145, 108, 30, 10)}" fill="${fill}" />
        <path d="${fourPointStar(145, 108, 22, 8)}" transform="rotate(45 145 108)" fill="${fill}" />
        <circle cx="145" cy="108" r="7" fill="#FFFFFF" />
        <path d="${curvedStar(124, 156, 7.5, 0.25)}" fill="${fill}" />
      `;
    } else {
      // Mythic: astral staff bolt
      body = `
        <path d="M 92 164 L 130 126" stroke="${fill}" stroke-width="7.5" stroke-linecap="round" />
        <path d="M 88 168 L 104 152 L 96 144 Z" fill="${fill}" />
        <circle cx="144" cy="112" r="24" fill="none" stroke="${fill}" stroke-width="6.5" />
        <circle cx="144" cy="112" r="10.5" fill="${fill}" />
        <path d="M 160 96 L 170 86 M 120 112 L 112 112 M 144 88 L 144 80" stroke="${fill}" stroke-width="4.5" stroke-linecap="round" />
      `;
    }
  } else if (skill === 'aegis') {
    const baseShield = `M 128 84 L 164 96 L 160 134 Q 156 158 128 174 Q 100 158 96 134 L 92 96 Z`;
    if (!isEvolved) {
      body = `
        <path d="${baseShield}" fill="${fill}" />
        <path d="M 134 114 A 15 15 0 1 0 134 142 A 11.5 11.5 0 1 1 134 114 Z" fill="${cut}" />
      `;
    } else if (rank === 2) {
      body = `
        <path d="${baseShield}" fill="${fill}" />
        <path d="M 133 114 A 15 15 0 1 0 133 142 A 11 11 0 1 1 133 114 Z" fill="${cut}" />
        <path d="${curvedStar(137, 120, 6.8, 0.24)}" fill="${cut}" />
      `;
    } else if (rank === 3) {
      body = `
        <path d="${baseShield}" fill="${fill}" />
        <path d="M 128 102 L 143 128 L 128 154 L 113 128 Z" fill="none" stroke="${cut}" stroke-width="4.2" />
        <path d="M 128 104 L 128 152 M 114 128 L 142 128" stroke="${cut}" stroke-width="2.4" />
      `;
    } else if (rank === 4) {
      body = `
        <path d="M 128 92 L 160 103 L 157 136 Q 153 158 128 172 Q 103 158 99 136 L 96 103 Z" fill="${fill}" />
        <path d="${curvedStar(128, 130, 17, 0.26)}" fill="${cut}" />
      `;
    } else {
      body = `
        <path d="${baseShield}" fill="${fill}" />
        <circle cx="128" cy="128" r="21" fill="${cut}" />
        <path d="${curvedStar(128, 128, 16, 0.26)}" fill="#FFFFFF" />
      `;
    }
  } else if (skill === 'lunar') {
    if (!isEvolved || rank === 2) {
      const rayWidth = rank === 2 ? 7 : 6.2;
      body = `
        <path d="M 146 98 A 27 27 0 1 0 146 142 A 20 20 0 1 1 146 98 Z" fill="${fill}" />
        <path d="${curvedStar(154, 102, rank === 2 ? 12 : 10.5, 0.24)}" fill="${fill}" />
        <path d="M 109 150 L 103 169 M 128 154 L 128 174 M 147 150 L 153 169" stroke="${fill}" stroke-width="${rayWidth}" stroke-linecap="round" />
      `;
    } else if (rank === 3) {
      body = `
        <path d="M 144 96 A 25 25 0 1 0 144 138 A 19 19 0 1 1 144 96 Z" fill="${fill}" />
        <path d="${curvedStar(154, 100, 12, 0.24)}" fill="${fill}" />
        <path d="M 106 146 L 112 162 L 106 174 L 100 162 Z" fill="${fill}" />
        <path d="M 128 148 L 135 164 L 128 178 L 121 164 Z" fill="${fill}" />
        <path d="M 150 146 L 156 162 L 150 174 L 144 162 Z" fill="${fill}" />
      `;
    } else if (rank === 4) {
      body = `
        <path d="${fourPointStar(128, 114, 28, 12)}" fill="${fill}" />
        <path d="${fourPointStar(128, 114, 24, 10)}" transform="rotate(30 128 114)" fill="${fill}" />
        <path d="${fourPointStar(128, 114, 24, 10)}" transform="rotate(60 128 114)" fill="${fill}" />
        <circle cx="128" cy="114" r="11" fill="#FFFDF0" />
        <path d="M 109 147 L 99 170 M 128 150 L 128 175 M 147 147 L 157 170" stroke="${fill}" stroke-width="6.2" stroke-linecap="round" />
      `;
    } else {
      body = `
        <path d="${fourPointStar(128, 116, 34, 13)}" fill="${fill}" />
        <path d="${fourPointStar(128, 116, 30, 11)}" transform="rotate(22.5 128 116)" fill="${fill}" />
        <path d="${fourPointStar(128, 116, 30, 11)}" transform="rotate(45 128 116)" fill="${fill}" />
        <path d="${fourPointStar(128, 116, 30, 11)}" transform="rotate(67.5 128 116)" fill="${fill}" />
        <circle cx="128" cy="116" r="12" fill="${cut}" />
        <circle cx="128" cy="116" r="7.5" fill="#FFFFFF" />
        <path d="M 108 150 L 97 172 M 128 153 L 128 178 M 148 150 L 159 172" stroke="${fill}" stroke-width="5.8" stroke-linecap="round" />
      `;
    }
  } else if (skill === 'vital') {
    // Vital Blossom (Healing)
    body = `
      <path d="M 128 84 Q 146 112 128 148 Q 110 112 128 84 Z" fill="${fill}" />
      <path d="M 128 148 Q 92 128 88 102 Q 114 110 128 148 Z" fill="${fill}" opacity="0.92" />
      <path d="M 128 148 Q 164 128 168 102 Q 142 110 128 148 Z" fill="${fill}" opacity="0.92" />
      <path d="M 128 148 Q 96 154 84 136 Q 112 134 128 148 Z" fill="${fill}" opacity="0.78" />
      <path d="M 128 148 Q 160 154 172 136 Q 144 134 128 148 Z" fill="${fill}" opacity="0.78" />
      <path d="M 128 153 L 128 172 M 119 162 L 137 162" stroke="${fill}" stroke-width="5.5" stroke-linecap="round" />
      <circle cx="128" cy="118" r="5" fill="${cut}" />
    `;
  } else if (skill === 'dash') {
    // Astral Dash (Movement)
    body = `
      <path d="M 118 90 L 160 128 L 118 166 L 106 154 L 135 128 L 106 102 Z" fill="${fill}" />
      <path d="M 88 104 L 114 128 L 88 152 L 80 144 L 98 128 L 80 112 Z" fill="${fill}" opacity="0.72" />
      <path d="M 152 104 L 172 128 L 152 152" fill="none" stroke="${fill}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="${isEvolved && rank >= 4 ? '0.95' : '0'}" />
    `;
  } else {
    // Nova Convergence (Ultimate)
    body = `
      <path d="${curvedStar(128, 128, 42, 0.2)}" fill="${fill}" />
      <path d="${curvedStar(128, 128, 28, 0.28)}" transform="rotate(45 128 128)" fill="${fill}" />
      <circle cx="128" cy="128" r="14" fill="${cut}" />
      <circle cx="128" cy="128" r="7.5" fill="#FFFFFF" />
      ${isEvolved && rank >= 3 ? `<circle cx="128" cy="128" r="34" fill="none" stroke="${fill}" stroke-width="3.2" stroke-dasharray="18 12" />` : ''}
    `;
  }

  return `<g data-layer="artwork" filter="url(#${uid}-bloom-sm)">${body}</g>`;
}

/** Layer 5: Floating sparkles, diamond flecks, and cosmic star motes */
function renderParticles(rarity: RarityId, uid: string, animated: boolean): string {
  if (rarity === 'default' || rarity === 'elite') {
    return `<g data-layer="particles"></g>`;
  }

  const cls = animated ? ' class="ea-anim-sparkle"' : '';
  if (rarity === 'epic') {
    return `<g data-layer="particles"${cls}>
      <path d="${curvedStar(60, 74, 5.2, 0.24)}" fill="#F5D0FE" />
      <path d="${curvedStar(198, 86, 4.6, 0.24)}" fill="#FFFFFF" />
      <path d="${curvedStar(188, 192, 5.4, 0.24)}" fill="#E879F9" />
      <circle cx="64" cy="182" r="2.2" fill="#F5D0FE" />
      <circle cx="176" cy="60" r="1.8" fill="#FFFFFF" />
    </g>`;
  }

  if (rarity === 'legendary') {
    return `<g data-layer="particles"${cls} filter="url(#${uid}-bloom-sm)">
      <path d="${curvedStar(52, 72, 6.2, 0.22)}" fill="#FFFDE0" />
      <path d="${curvedStar(204, 68, 5.4, 0.22)}" fill="#FDE047" />
      <path d="${curvedStar(46, 178, 5.6, 0.22)}" fill="#FFFFFF" />
      <path d="${curvedStar(208, 182, 6.4, 0.22)}" fill="#FEF08A" />
      <circle cx="78" cy="48" r="2.1" fill="#FFFBEB" />
      <circle cx="182" cy="208" r="2.3" fill="#FDE047" />
      <circle cx="196" cy="108" r="1.6" fill="#FFFFFF" />
    </g>`;
  }

  // Mythic cosmic dust + bright rose/gold sparkles
  return `<g data-layer="particles"${cls} filter="url(#${uid}-bloom-sm)">
    <path d="${curvedStar(48, 66, 7.2, 0.21)}" fill="#FFFFFF" />
    <path d="${curvedStar(208, 62, 6.8, 0.21)}" fill="#F9A8D4" />
    <path d="${curvedStar(42, 180, 6.4, 0.21)}" fill="#FDE68A" />
    <path d="${curvedStar(212, 188, 7.0, 0.21)}" fill="#FFFFFF" />
    <path d="${curvedStar(166, 46, 4.5, 0.25)}" fill="#E879F9" />
    <path d="${curvedStar(88, 212, 4.8, 0.25)}" fill="#F9A8D4" />
    <circle cx="74" cy="46" r="2.2" fill="#FFFFFF" />
    <circle cx="222" cy="104" r="1.8" fill="#FDE68A" />
    <circle cx="34" cy="144" r="1.9" fill="#F9A8D4" />
    <circle cx="190" cy="212" r="2.4" fill="#E879F9" />
  </g>`;
}

/** Layer 6: Hover highlight sheen */
function renderHover(uid: string): string {
  return `<g data-layer="hover" clip-path="url(#${uid}-orb-clip)">
    <rect x="40" y="40" width="176" height="176" fill="url(#${uid}-sheen)" />
    <circle cx="128" cy="128" r="76" fill="#FFFFFF" opacity="0.09" />
  </g>`;
}

/** Layer 7: Active selection indicator (clean outer reticle brackets) */
function renderSelection(rarity: RarityId, uid: string): string {
  const p = RARITIES[rarity];
  return `<g data-layer="selection" filter="url(#${uid}-bloom-sm)">
    <circle cx="128" cy="128" r="106" fill="none" stroke="${p.accentHex}" stroke-width="1.6" stroke-dasharray="18 14" opacity="0.72" />
    <path d="M 24 62 L 24 24 L 62 24" fill="none" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M 194 24 L 232 24 L 232 62" fill="none" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M 232 194 L 232 232 L 194 232" fill="none" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M 62 232 L 24 232 L 24 194" fill="none" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />
  </g>`;
}

/** Generate complete layered SVG markup for any skill icon or empty frame */
export function buildSkillSvgMarkup({
  rarity,
  skill,
  uid,
  layers,
  evolvedGlyph = true,
  animated = false,
}: RenderSkillOptions): string {
  const active = { ...ALL_LAYERS, ...layers };
  const safeUid = uid.replace(/[^a-zA-Z0-9_-]/g, '_');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256" fill="none">
  ${buildDefs(rarity, safeUid)}
  ${active.outerGlow ? renderOuterGlow(rarity, safeUid, animated) : ''}
  ${active.frame ? renderFrame(rarity, safeUid) : ''}
  ${active.ornaments ? renderOrnaments(rarity, skill, safeUid, animated) : ''}
  ${active.artwork ? renderArtwork(rarity, skill, safeUid, evolvedGlyph) : ''}
  ${active.particles ? renderParticles(rarity, safeUid, animated) : ''}
  ${active.hover ? renderHover(safeUid) : ''}
  ${active.selection ? renderSelection(rarity, safeUid) : ''}
</svg>`;
}

/** Standalone empty reusable frame SVG (zero baked glyph) */
export function buildEmptyFrameSvgMarkup(rarity: RarityId, uid: string, animated = false): string {
  return buildSkillSvgMarkup({
    rarity,
    skill: 'starbolt',
    uid,
    layers: { outerGlow: true, frame: true, ornaments: true, artwork: false, particles: true, hover: false, selection: false },
    evolvedGlyph: false,
    animated,
  });
}

/** Standalone central glyph SVG (100% transparent, no frame) for maximum reuse */
export function buildStandaloneGlyphSvgMarkup(skill: SkillId, uid: string, color = '#FFFFFF'): string {
  const safeUid = uid.replace(/[^a-zA-Z0-9_-]/g, '_');
  const temp = buildSkillSvgMarkup({
    rarity: 'default',
    skill,
    uid: safeUid,
    layers: { outerGlow: false, frame: false, ornaments: false, artwork: true, particles: false },
    evolvedGlyph: false,
    animated: false,
  });
  return temp.replace(/#EDE9FE/g, color).replace(/#8E6AE0/g, 'rgba(0,0,0,0.0)');
}

/** Tier header divider flourish matching the attached reference image */
export function buildTierDividerSvgMarkup(rarity: RarityId, uid: string): string {
  const p = RARITIES[rarity];
  const safeUid = uid.replace(/[^a-zA-Z0-9_-]/g, '_');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 28" width="220" height="28" fill="none">
  <defs>
    <linearGradient id="${safeUid}-div" x1="0%" y1="50%" x2="100%" y2="50%">
      <stop offset="0%" stop-color="${p.primaryHex}" stop-opacity="0" />
      <stop offset="40%" stop-color="${p.primaryHex}" stop-opacity="0.92" />
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="1" />
      <stop offset="60%" stop-color="${p.primaryHex}" stop-opacity="0.92" />
      <stop offset="100%" stop-color="${p.primaryHex}" stop-opacity="0" />
    </linearGradient>
    <filter id="${safeUid}-db" x="-30%" y="-80%" width="160%" height="260%">
      <feGaussianBlur stdDeviation="1.8" result="b" />
      <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
    </filter>
  </defs>
  <g filter="url(#${safeUid}-db)">
    <line x1="12" y1="14" x2="208" y2="14" stroke="url(#${safeUid}-div)" stroke-width="1.8" stroke-linecap="round" />
    <path d="M 110 4 L 118 14 L 110 24 L 102 14 Z" fill="${p.primaryHex}" stroke="#FFFFFF" stroke-width="1" />
    <path d="M 110 8.5 L 114.2 14 L 110 19.5 L 105.8 14 Z" fill="#FFFFFF" />
  </g>
</svg>`;
}

/** Part 7: Aeris's 5 Unique Tiered Weapons matching Sheet 3 (100% transparent background) */
export function buildWeaponSvgMarkup(rarity: RarityId, uid: string): string {
  const p = RARITIES[rarity];
  const safeUid = uid.replace(/[^a-zA-Z0-9_-]/g, '_');

  let staff = '';
  if (rarity === 'default') {
    // Apprentice Staff — wood shaft + round glowing lavender orb
    staff = `
      <line x1="74" y1="212" x2="152" y2="104" stroke="#8C6D52" stroke-width="9" stroke-linecap="round" />
      <line x1="76" y1="210" x2="148" y2="110" stroke="#C4B5FD" stroke-width="1.8" stroke-linecap="round" opacity="0.45" />
      <path d="M 134 120 L 146 102 L 160 112" fill="none" stroke="#E5C07B" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round" />
      <circle cx="164" cy="84" r="19" fill="url(#${safeUid}-orb)" stroke="#EDE9FE" stroke-width="2.6" />
      <path d="M 144 96 Q 138 78 156 64" fill="none" stroke="#E5C07B" stroke-width="3.6" stroke-linecap="round" />
      <path d="M 176 98 Q 190 88 184 68" fill="none" stroke="#E5C07B" stroke-width="3.6" stroke-linecap="round" />
      <ellipse cx="158" cy="77" rx="6" ry="3.2" transform="rotate(-38 158 77)" fill="#FFFFFF" opacity="0.72" />
    `;
  } else if (rarity === 'elite') {
    // Scholar's Rod — gold-cyan shaft + faceted cyan crystal diamond
    staff = `
      <line x1="70" y1="214" x2="150" y2="108" stroke="#2563EB" stroke-width="8.5" stroke-linecap="round" />
      <line x1="72" y1="212" x2="146" y2="112" stroke="#93C5FD" stroke-width="2.2" stroke-linecap="round" opacity="0.75" />
      <g filter="url(#${safeUid}-bloom-sm)">
        <!-- Gold ornate wing collar -->
        <path d="M 130 120 Q 118 96 138 80 Q 140 100 148 108 Z" fill="#FDE68A" stroke="#FEF9C3" stroke-width="0.9" />
        <path d="M 154 114 Q 180 116 196 98 Q 174 102 158 104 Z" fill="#FDE68A" stroke="#FEF9C3" stroke-width="0.9" />
        <!-- Faceted cyan prism crystal -->
        <path d="M 184 50 L 188 84 L 154 102 L 148 68 Z" fill="url(#${safeUid}-orb)" stroke="#E0F7FF" stroke-width="2.4" />
        <path d="M 184 50 L 166 78 L 154 102" stroke="#E0F7FF" stroke-width="1.6" />
        <path d="M 148 68 L 166 78 L 188 84" stroke="#7DD3FC" stroke-width="1.4" />
        <path d="${curvedStar(166, 76, 8.5, 0.24)}" fill="#FFFFFF" />
      </g>
    `;
  } else if (rarity === 'epic') {
    // Bloom Scepter — crystalline violet-orchid lotus blossom
    staff = `
      <line x1="68" y1="216" x2="144" y2="116" stroke="#6D28D9" stroke-width="9" stroke-linecap="round" />
      <line x1="70" y1="214" x2="142" y2="120" stroke="#F0ABFC" stroke-width="2" stroke-linecap="round" opacity="0.7" />
      <g filter="url(#${safeUid}-bloom-sm)">
        <!-- Outer lotus petals radiating diagonally -->
        <path d="M 146 112 Q 112 96 108 62 Q 134 74 152 100 Z" fill="url(#${safeUid}-rim)" stroke="#FDF4FF" stroke-width="1.2" />
        <path d="M 152 114 Q 186 128 214 104 Q 190 88 160 100 Z" fill="url(#${safeUid}-rim)" stroke="#FDF4FF" stroke-width="1.2" />
        <path d="M 150 108 Q 124 72 146 42 Q 162 66 158 98 Z" fill="#C084FC" stroke="#FFFFFF" stroke-width="1.2" />
        <path d="M 154 106 Q 178 66 212 58 Q 196 86 164 102 Z" fill="#E879F9" stroke="#FFFFFF" stroke-width="1.2" />
        <!-- Central radiant blossom heart -->
        <path d="M 150 106 Q 162 62 192 48 Q 184 82 160 106 Z" fill="#FFFFFF" opacity="0.95" />
        <path d="${curvedStar(162, 82, 11, 0.24)}" fill="#FDF4FF" />
        <path d="${curvedStar(124, 52, 5.5, 0.22)}" fill="#F5D0FE" />
        <path d="${curvedStar(206, 86, 6, 0.22)}" fill="#FFFFFF" />
      </g>
    `;
  } else if (rarity === 'legendary') {
    // Lunar Crescent — sculpted golden crescent moon cradling a glowing violet-gold orb
    staff = `
      <line x1="66" y1="216" x2="146" y2="112" stroke="url(#${safeUid}-rim)" stroke-width="9.5" stroke-linecap="round" />
      <g filter="url(#${safeUid}-bloom-sm)">
        <!-- Collar finial -->
        <path d="M 128 118 L 146 102 L 164 114 L 144 128 Z" fill="#FEF08A" stroke="#D97706" stroke-width="1.1" />
        <!-- Sculpted golden crescent moon -->
        <path d="M 156 44 A 42 42 0 1 1 130 112 A 30 30 0 1 0 156 44 Z" fill="url(#${safeUid}-rim)" stroke="#FFFCE0" stroke-width="1.4" />
        <!-- Suspended glowing violet-gold moon core inside crescent -->
        <circle cx="158" cy="78" r="16" fill="#7E22CE" stroke="#FEF08A" stroke-width="2.4" />
        <circle cx="158" cy="78" r="10" fill="#E879F9" opacity="0.72" />
        <path d="${curvedStar(158, 78, 12, 0.22)}" fill="#FFFFFF" />
        <!-- Floating golden star accents -->
        <path d="${curvedStar(198, 46, 8, 0.22)}" fill="#FFFDE0" />
        <path d="${curvedStar(122, 58, 6.2, 0.22)}" fill="#FDE047" />
        <path d="${curvedStar(204, 102, 5.5, 0.22)}" fill="#FFFFFF" />
      </g>
    `;
  } else {
    // Mythic: Astral Nexus — intersecting cosmic rings around radiant star heart
    staff = `
      <line x1="64" y1="216" x2="146" y2="112" stroke="url(#${safeUid}-rim)" stroke-width="10" stroke-linecap="round" />
      <g filter="url(#${safeUid}-bloom-sm)">
        <circle cx="168" cy="76" r="42" fill="none" stroke="url(#${safeUid}-rim)" stroke-width="3.6" opacity="0.92" />
        <ellipse cx="168" cy="76" rx="48" ry="16" transform="rotate(-38 168 76)" fill="none" stroke="url(#${safeUid}-swirl)" stroke-width="4.2" />
        <ellipse cx="168" cy="76" rx="46" ry="15" transform="rotate(26 168 76)" fill="none" stroke="#F472B6" stroke-width="3.2" opacity="0.9" />
        <ellipse cx="168" cy="76" rx="22" ry="44" transform="rotate(-12 168 76)" fill="none" stroke="#E879F9" stroke-width="2" opacity="0.7" />
        <path d="M 138 118 Q 108 106 104 78 Q 124 90 144 98 Z" fill="url(#${safeUid}-rim)" stroke="#FFFFFF" stroke-width="0.9" />
        <path d="M 150 120 Q 186 128 210 102 Q 184 106 158 104 Z" fill="url(#${safeUid}-rim)" stroke="#FFFFFF" stroke-width="0.9" />
        <circle cx="168" cy="76" r="17" fill="url(#${safeUid}-orb)" stroke="#FFF5D6" stroke-width="2.8" />
        <path d="${curvedStar(168, 76, 16, 0.2)}" fill="#FFFFFF" />
        <path d="${curvedStar(124, 38, 7.5, 0.2)}" fill="#FDE68A" />
        <path d="${curvedStar(212, 42, 7, 0.2)}" fill="#F9A8D4" />
        <path d="${curvedStar(202, 120, 6, 0.22)}" fill="#FFFFFF" />
      </g>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256" fill="none">
  ${buildDefs(rarity, safeUid)}
  <circle cx="166" cy="80" r="${rarity === 'default' ? 56 : rarity === 'elite' ? 68 : 82}" fill="url(#${safeUid}-og)" opacity="0.74" />
  <circle cx="108" cy="162" r="46" fill="url(#${safeUid}-og)" opacity="0.24" />
  ${staff}
  <path d="M 68 212 L 80 198" stroke="${p.accentHex}" stroke-width="4" stroke-linecap="round" opacity="0.62" />
</svg>`;
}

/** Official 5-tier Rarity Badge Crest Icons matching Aeris reference sheets 2 & 3 */
export function buildRarityBadgeSvgMarkup(rarity: RarityId, uid: string): string {
  const safeUid = uid.replace(/[^a-zA-Z0-9_-]/g, '_');
  let icon = '';

  if (rarity === 'default') {
    // Faceted Lavender-Silver Diamond
    icon = `
      <path d="M 128 42 L 198 128 L 128 214 L 58 128 Z" fill="url(#${safeUid}-rim)" stroke="#FFFFFF" stroke-width="5" stroke-linejoin="round" />
      <path d="M 128 42 L 154 128 L 128 214 L 102 128 Z" fill="#FFFFFF" opacity="0.32" />
      <path d="M 128 76 L 166 128 L 128 180 L 90 128 Z" fill="url(#${safeUid}-orb)" opacity="0.55" />
    `;
  } else if (rarity === 'elite') {
    // Cyan Star-Cut Diamond
    icon = `
      <path d="M 128 34 L 210 128 L 128 222 L 46 128 Z" fill="url(#${safeUid}-orb)" stroke="#E0F7FF" stroke-width="6" stroke-linejoin="round" />
      <path d="M 128 60 L 184 128 L 128 196 L 72 128 Z" fill="none" stroke="#7DD3FC" stroke-width="4" />
      <path d="${curvedStar(128, 128, 44, 0.24)}" fill="#FFFFFF" />
    `;
  } else if (rarity === 'epic') {
    // Violet-Magenta Ornate 4-Point Star Emblem
    icon = `
      <path d="${curvedStar(128, 128, 92, 0.26)}" fill="url(#${safeUid}-orb)" stroke="#F5D0FE" stroke-width="6" />
      <path d="${curvedStar(128, 128, 60, 0.24)}" fill="url(#${safeUid}-rim)" />
      <path d="${curvedStar(128, 128, 32, 0.28)}" fill="#FFFFFF" />
    `;
  } else if (rarity === 'legendary') {
    // Golden Sculpted Crown
    icon = `
      <path d="M 48 186 L 38 88 L 88 124 L 128 56 L 168 124 L 218 88 L 208 186 Z" fill="url(#${safeUid}-rim)" stroke="#FFFBEB" stroke-width="6" stroke-linejoin="round" />
      <rect x="46" y="182" width="164" height="24" rx="10" fill="url(#${safeUid}-rim)" stroke="#FFFBEB" stroke-width="5" />
      <circle cx="128" cy="144" r="14" fill="#FFFDE0" />
      <circle cx="38" cy="82" r="10" fill="#FFFDE0" />
      <circle cx="128" cy="50" r="12" fill="#FFFFFF" />
      <circle cx="218" cy="82" r="10" fill="#FFFDE0" />
    `;
  } else {
    // Mythic Radiant Pink-Violet Royal Crown
    icon = `
      <path d="M 42 188 L 28 84 L 78 118 L 106 72 L 128 44 L 150 72 L 178 118 L 228 84 L 214 188 Z" fill="url(#${safeUid}-swirl)" stroke="#FFF1F7" stroke-width="6" stroke-linejoin="round" />
      <rect x="42" y="182" width="172" height="26" rx="12" fill="url(#${safeUid}-rim)" stroke="#FFF1F7" stroke-width="5" />
      <path d="M 128 96 L 150 132 L 128 168 L 106 132 Z" fill="#FFFFFF" stroke="#F472B6" stroke-width="3" />
      <circle cx="28" cy="76" r="10" fill="#FDE68A" />
      <circle cx="128" cy="40" r="12" fill="#FFFFFF" />
      <circle cx="228" cy="76" r="10" fill="#FDE68A" />
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256" fill="none">
  ${buildDefs(rarity, safeUid)}
  <circle cx="128" cy="128" r="104" fill="url(#${safeUid}-og)" opacity="0.82" />
  <g filter="url(#${safeUid}-bloom-sm)">
    ${icon}
  </g>
</svg>`;
}

/** Part 6: Character Skin Portrait Frame (3:4 vertical with 100% transparent center window!) */
export function buildPortraitFrameSvgMarkup(rarity: RarityId, uid: string): string {
  const p = RARITIES[rarity];
  const rank = p.rank;
  const safeUid = uid.replace(/[^a-zA-Z0-9_-]/g, '_');

  const cornerStars = rank >= 3
    ? `
      <path d="${curvedStar(30, 34, rank === 5 ? 14 : rank === 4 ? 12 : 9, 0.22)}" fill="${rank === 5 ? '#FDE68A' : p.accentHex}" />
      <path d="${curvedStar(210, 34, rank === 5 ? 14 : rank === 4 ? 12 : 9, 0.22)}" fill="${rank === 5 ? '#FDE68A' : p.accentHex}" />
      <path d="${curvedStar(30, 286, rank === 5 ? 14 : rank === 4 ? 12 : 9, 0.22)}" fill="${rank === 5 ? '#F9A8D4' : p.accentHex}" />
      <path d="${curvedStar(210, 286, rank === 5 ? 14 : rank === 4 ? 12 : 9, 0.22)}" fill="${rank === 5 ? '#F9A8D4' : p.accentHex}" />`
    : '';

  const crest = rank === 1
    ? `<path d="M 120 26 L 127 34 L 120 42 L 113 34 Z" fill="${p.accentHex}" />`
    : rank === 2
    ? `<path d="M 88 34 L 152 34" stroke="${p.primaryHex}" stroke-width="2.5" stroke-linecap="round" />
       <path d="M 120 22 L 130 34 L 120 46 L 110 34 Z" fill="${p.primaryHex}" stroke="#FFFFFF" stroke-width="1.2" />`
    : rank === 3
    ? `<path d="M 74 34 Q 120 18 166 34" fill="none" stroke="url(#${safeUid}-rim)" stroke-width="2.8" />
       <path d="${curvedStar(120, 32, 13, 0.22)}" fill="#F5D0FE" stroke="#FFFFFF" stroke-width="0.9" />`
    : rank === 4
    ? `<path d="M 60 34 Q 120 10 180 34" fill="none" stroke="url(#${safeUid}-rim)" stroke-width="3.6" />
       <path d="M 100 32 L 106 18 L 114 27 L 120 14 L 126 27 L 134 18 L 140 32 Z" fill="url(#${safeUid}-rim)" stroke="#FFFBEB" stroke-width="0.9" />`
    : `<path d="M 52 36 Q 120 6 188 36" fill="none" stroke="url(#${safeUid}-swirl)" stroke-width="4.2" />
       <path d="M 88 34 Q 120 16 152 34" fill="none" stroke="#FFF1F7" stroke-width="1.8" />
       <path d="${curvedStar(120, 26, 17, 0.21)}" fill="#FDE68A" stroke="#F472B6" stroke-width="1" />
       <path d="${curvedStar(120, 26, 9, 0.26)}" fill="#FFFFFF" />`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 320" width="240" height="320" fill="none">
  ${buildDefs(rarity, safeUid)}
  <defs>
    <!-- Mask out the center viewport so glow never fills the transparent window -->
    <mask id="${safeUid}-win-mask">
      <rect x="0" y="0" width="240" height="320" fill="#FFFFFF" />
      <rect x="36" y="40" width="168" height="240" rx="18" fill="#000000" />
    </mask>
  </defs>
  <g mask="url(#${safeUid}-win-mask)">
    <rect x="10" y="12" width="220" height="296" rx="34" fill="none" stroke="${p.glowHex}" stroke-width="${rank * 3.5}" opacity="${0.18 + rank * 0.08}" filter="url(#${safeUid}-bloom-lg)" />
  </g>
  <!-- Crisp hollow frame borders (interior is 100% transparent alpha = 0!) -->
  <rect x="30" y="34" width="180" height="252" rx="22" fill="none" stroke="url(#${safeUid}-rim)" stroke-width="${rank >= 4 ? '5.2' : '4'}" />
  ${rank >= 2 ? `<rect x="22" y="26" width="196" height="268" rx="27" fill="none" stroke="${p.primaryHex}" stroke-opacity="0.58" stroke-width="${rank >= 4 ? '2.4' : '1.6'}" />` : ''}
  ${rank === 5 ? `<rect x="16" y="20" width="208" height="280" rx="32" fill="none" stroke="#F472B6" stroke-opacity="0.36" stroke-width="1.4" stroke-dasharray="48 14" />` : ''}
  <!-- Bottom tier plate accent -->
  <path d="M 86 286 L 154 286" stroke="${p.accentHex}" stroke-width="2" stroke-linecap="round" opacity="0.85" />
  <path d="M 120 278 L 128 286 L 120 294 L 112 286 Z" fill="${p.primaryHex}" stroke="#FFFFFF" stroke-width="0.9" />
  <g filter="url(#${safeUid}-bloom-sm)">
    ${crest}
    ${cornerStars}
  </g>
</svg>`;
}
