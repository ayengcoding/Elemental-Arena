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

/** Tapered straight-edged blade/ray polygon from (x1,y1) tail tip to (x2,y2) head tip */
function taperedShard(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  tailW: number,
  headW: number
): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const p1 = `${(x1 + nx * tailW).toFixed(2)} ${(y1 + ny * tailW).toFixed(2)}`;
  const p2 = `${(x2 + nx * headW).toFixed(2)} ${(y2 + ny * headW).toFixed(2)}`;
  const p3 = `${(x2 - nx * headW).toFixed(2)} ${(y2 - ny * headW).toFixed(2)}`;
  const p4 = `${(x1 - nx * tailW).toFixed(2)} ${(y1 - ny * tailW).toFixed(2)}`;
  return `M ${p1} L ${p2} L ${p3} L ${p4} Z`;
}

/** Multi-point sharp starburst polygon with alternating primary & secondary needle rays */
function sharpStarburst(
  cx: number,
  cy: number,
  points: number,
  outerR: number,
  midR: number,
  innerR: number,
  startDeg = -90
): string {
  const coords: string[] = [];
  const total = points * 2;
  for (let i = 0; i < total; i++) {
    const deg = startDeg + (i * 360) / total;
    const rad = (deg * Math.PI) / 180;
    const isOuter = i % 2 === 0;
    const r = isOuter ? ((i / 2) % 2 === 0 ? outerR : midR) : innerR;
    coords.push(`${(cx + Math.cos(rad) * r).toFixed(2)} ${(cy + Math.sin(rad) * r).toFixed(2)}`);
  }
  return `M ${coords[0]} ` + coords.slice(1).map((c) => `L ${c}`).join(' ') + ' Z';
}

/** Concave curved 4-point celestial star */
function curvedStar(cx: number, cy: number, r: number, pinch = 0.22): string {
  const p = r * pinch;
  return [
    `M ${cx.toFixed(2)} ${(cy - r).toFixed(2)}`,
    `Q ${(cx + p).toFixed(2)} ${(cy - p).toFixed(2)} ${(cx + r).toFixed(2)} ${cy.toFixed(2)}`,
    `Q ${(cx + p).toFixed(2)} ${(cy + p).toFixed(2)} ${cx.toFixed(2)} ${(cy + r).toFixed(2)}`,
    `Q ${(cx - p).toFixed(2)} ${(cy + p).toFixed(2)} ${(cx - r).toFixed(2)} ${cy.toFixed(2)}`,
    `Q ${(cx - p).toFixed(2)} ${(cy - p).toFixed(2)} ${cx.toFixed(2)} ${(cy - r).toFixed(2)}`,
    'Z',
  ].join(' ');
}

/** Sculpted kite diamond crystal centered at (cx, cy), rotated by deg */
function facetedCrystal(
  cx: number,
  cy: number,
  topH: number,
  botH: number,
  halfW: number,
  fill: string,
  facetDark: string,
  deg = 0
): string {
  const inner = `
    <path d="M ${cx} ${cy - topH} L ${cx + halfW} ${cy} L ${cx} ${cy + botH} L ${cx - halfW} ${cy} Z" fill="${fill}" />
    <path d="M ${cx} ${cy - topH} L ${cx + halfW} ${cy} L ${cx} ${cy + botH * 0.14} Z" fill="#FFFFFF" opacity="0.24" />
    <path d="M ${cx - halfW} ${cy} L ${cx} ${cy + botH * 0.14} L ${cx} ${cy + botH} Z" fill="${facetDark}" opacity="0.34" />
    <path d="M ${cx} ${cy - topH} L ${cx} ${cy + botH}" stroke="${facetDark}" stroke-width="1.35" opacity="0.45" />
    <path d="M ${cx - halfW} ${cy} L ${cx} ${cy + botH * 0.14} L ${cx + halfW} ${cy}" fill="none" stroke="${facetDark}" stroke-width="1.2" opacity="0.38" />`;
  return deg ? `<g transform="rotate(${deg} ${cx} ${cy})">${inner}</g>` : `<g>${inner}</g>`;
}

/** Tapered crescent swoosh ribbon along an elliptical arc (thick belly, razor-sharp ends) */
function taperedArcRibbon(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  startDeg: number,
  endDeg: number,
  maxThickness: number,
  rotDeg = 0,
  steps = 28
): string {
  const outerPts: string[] = [];
  const innerPts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const deg = startDeg + (endDeg - startDeg) * t;
    const rad = (deg * Math.PI) / 180;
    const bulge = Math.sin(Math.PI * t);
    const half = (maxThickness * 0.5) * Math.pow(bulge, 0.85);
    const ox = cx + (rx + half) * Math.cos(rad);
    const oy = cy + (ry + half) * Math.sin(rad);
    const ix = cx + (rx - half) * Math.cos(rad);
    const iy = cy + (ry - half) * Math.sin(rad);
    outerPts.push(`${ox.toFixed(2)} ${oy.toFixed(2)}`);
    innerPts.push(`${ix.toFixed(2)} ${iy.toFixed(2)}`);
  }
  const d =
    `M ${outerPts[0]} ` +
    outerPts.slice(1).map((p) => `L ${p}`).join(' ') +
    ' ' +
    innerPts.reverse().map((p) => `L ${p}`).join(' ') +
    ' Z';
  return rotDeg ? `transform="rotate(${rotDeg} ${cx} ${cy})" d="${d}"` : `d="${d}"`;
}

/** Build shared SVG defs scoped with uid so multiple inline SVGs never collide */
function buildDefs(rarity: RarityId, uid: string): string {
  const p = RARITIES[rarity];
  return `
  <defs>
    <!-- Soft outer radial glow that reaches EXACT 0 alpha well before viewBox edge -->
    <radialGradient id="${uid}-og" cx="50%" cy="50%" r="49%">
      <stop offset="0%" stop-color="${p.glowHex}" stop-opacity="${rarity === 'default' ? '0.44' : rarity === 'elite' ? '0.68' : rarity === 'epic' ? '0.82' : rarity === 'legendary' ? '0.90' : '0.96'}" />
      <stop offset="52%" stop-color="${p.secondaryHex}" stop-opacity="${rarity === 'default' ? '0.24' : rarity === 'elite' ? '0.46' : '0.58'}" />
      <stop offset="76%" stop-color="${p.glowHex}" stop-opacity="${rarity === 'default' ? '0.07' : '0.20'}" />
      <stop offset="93%" stop-color="${p.secondaryHex}" stop-opacity="0.03" />
      <stop offset="100%" stop-color="${p.secondaryHex}" stop-opacity="0" />
    </radialGradient>

    <!-- Core orb gradient matching Elemental Arena glass sphere style -->
    <radialGradient id="${uid}-orb" cx="38%" cy="30%" r="74%">
      ${
        rarity === 'default'
          ? `
        <stop offset="0%" stop-color="#D3C2FC" stop-opacity="0.94" />
        <stop offset="38%" stop-color="#8B63DC" stop-opacity="0.96" />
        <stop offset="78%" stop-color="#5D35AE" stop-opacity="0.98" />
        <stop offset="100%" stop-color="#B192FA" stop-opacity="0.99" />`
          : rarity === 'elite'
          ? `
        <stop offset="0%" stop-color="#5595FF" stop-opacity="0.95" />
        <stop offset="42%" stop-color="#224FC2" stop-opacity="0.97" />
        <stop offset="78%" stop-color="#172D88" stop-opacity="0.99" />
        <stop offset="100%" stop-color="#48D1FF" stop-opacity="0.99" />`
          : rarity === 'epic'
          ? `
        <stop offset="0%" stop-color="#9A34EE" stop-opacity="0.93" />
        <stop offset="44%" stop-color="#4E1292" stop-opacity="0.97" />
        <stop offset="80%" stop-color="#2A0758" stop-opacity="0.99" />
        <stop offset="100%" stop-color="#E866FF" stop-opacity="0.99" />`
          : rarity === 'legendary'
          ? `
        <stop offset="0%" stop-color="#FFCA38" stop-opacity="0.94" />
        <stop offset="40%" stop-color="#C46C0A" stop-opacity="0.96" />
        <stop offset="78%" stop-color="#703104" stop-opacity="0.99" />
        <stop offset="100%" stop-color="#FFE97A" stop-opacity="0.99" />`
          : `
        <stop offset="0%" stop-color="#B442F2" stop-opacity="0.92" />
        <stop offset="38%" stop-color="#4E1286" stop-opacity="0.97" />
        <stop offset="74%" stop-color="#220646" stop-opacity="0.99" />
        <stop offset="93%" stop-color="#EF5BD0" stop-opacity="0.99" />
        <stop offset="100%" stop-color="#FFA8E6" stop-opacity="0.99" />`
      }
    </radialGradient>

    <!-- Bounce rim inner glow -->
    <radialGradient id="${uid}-bounce" cx="72%" cy="82%" r="58%">
      <stop offset="0%" stop-color="${rarity === 'legendary' ? '#FFF4B8' : rarity === 'mythic' ? '#FFA8E8' : rarity === 'epic' ? '#F5B8FF' : rarity === 'elite' ? '#8CE0FF' : '#EFEAFF'}" stop-opacity="${rarity === 'default' ? '0.36' : '0.56'}" />
      <stop offset="52%" stop-color="${p.primaryHex}" stop-opacity="0.16" />
      <stop offset="100%" stop-color="${p.primaryHex}" stop-opacity="0" />
    </radialGradient>

    <!-- Metallic / luminous rim stroke gradient -->
    <linearGradient id="${uid}-rim" x1="12%" y1="8%" x2="88%" y2="92%">
      ${
        rarity === 'default'
          ? `
        <stop offset="0%" stop-color="#FFFFFF" />
        <stop offset="46%" stop-color="#DDD0FF" />
        <stop offset="100%" stop-color="#9670E8" />`
          : rarity === 'elite'
          ? `
        <stop offset="0%" stop-color="#ECFBFF" />
        <stop offset="34%" stop-color="#45C8FF" />
        <stop offset="68%" stop-color="#2563EB" />
        <stop offset="100%" stop-color="#8CE0FF" />`
          : rarity === 'epic'
          ? `
        <stop offset="0%" stop-color="#FFF0FF" />
        <stop offset="34%" stop-color="#E252FF" />
        <stop offset="68%" stop-color="#9333EA" />
        <stop offset="100%" stop-color="#F7D6FF" />`
          : rarity === 'legendary'
          ? `
        <stop offset="0%" stop-color="#FFFDE4" />
        <stop offset="28%" stop-color="#FFD43B" />
        <stop offset="56%" stop-color="#D97706" />
        <stop offset="82%" stop-color="#FFE052" />
        <stop offset="100%" stop-color="#FFF9CC" />`
          : `
        <stop offset="0%" stop-color="#FFF6DC" />
        <stop offset="24%" stop-color="#FFA6E4" />
        <stop offset="52%" stop-color="#C828DC" />
        <stop offset="76%" stop-color="#8B5CF6" />
        <stop offset="100%" stop-color="#FFE899" />`
      }
    </linearGradient>

    <!-- Energy ribbon / swirl gradient -->
    <linearGradient id="${uid}-swirl" x1="0%" y1="0%" x2="100%" y2="100%">
      ${
        rarity === 'legendary'
          ? `
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.98" />
        <stop offset="34%" stop-color="#FFE468" stop-opacity="0.94" />
        <stop offset="74%" stop-color="#F59E0B" stop-opacity="0.62" />
        <stop offset="100%" stop-color="#F59E0B" stop-opacity="0" />`
          : `
        <stop offset="0%" stop-color="#FFF7DE" stop-opacity="0.98" />
        <stop offset="32%" stop-color="#FFAEDB" stop-opacity="0.96" />
        <stop offset="66%" stop-color="#B15CFF" stop-opacity="0.86" />
        <stop offset="100%" stop-color="#6366F1" stop-opacity="0" />`
      }
    </linearGradient>

    <!-- Glyph gradient -->
    <linearGradient id="${uid}-glyph" x1="20%" y1="10%" x2="80%" y2="90%">
      ${
        rarity === 'legendary'
          ? `
        <stop offset="0%" stop-color="#FFFFFF" />
        <stop offset="52%" stop-color="#FFF7CC" />
        <stop offset="100%" stop-color="#FFE052" />`
          : rarity === 'mythic'
          ? `
        <stop offset="0%" stop-color="#FFFFFF" />
        <stop offset="56%" stop-color="#FFEAF6" />
        <stop offset="100%" stop-color="#F7CCFF" />`
          : `
        <stop offset="0%" stop-color="#FFFFFF" />
        <stop offset="100%" stop-color="${p.accentHex}" />`
      }
    </linearGradient>

    <!-- Secondary glyph facet shade for 3D sculpted depth -->
    <linearGradient id="${uid}-glyph-shade" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${p.accentHex}" stop-opacity="0.92" />
      <stop offset="100%" stop-color="${p.primaryHex}" stop-opacity="0.82" />
    </linearGradient>

    <!-- Diagonal hover sheen -->
    <linearGradient id="${uid}-sheen" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0" />
      <stop offset="44%" stop-color="#FFFFFF" stop-opacity="0" />
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.52" />
      <stop offset="56%" stop-color="#FFFFFF" stop-opacity="0" />
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0" />
    </linearGradient>

    <!-- Subtle bloom filters -->
    <filter id="${uid}-bloom-sm" x="-35%" y="-35%" width="170%" height="170%">
      <feGaussianBlur stdDeviation="2.4" result="b" />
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
    rarity === 'default' ? 98 :
    rarity === 'elite' ? 108 :
    rarity === 'epic' ? 115 :
    rarity === 'legendary' ? 119 : 123;

  let extra = '';
  if (rarity === 'mythic') {
    extra = `
      <ellipse cx="128" cy="128" rx="112" ry="96" transform="rotate(-18 128 128)" fill="${RARITIES.mythic.primaryHex}" opacity="0.16" />
      <ellipse cx="128" cy="128" rx="108" ry="88" transform="rotate(22 128 128)" fill="${RARITIES.mythic.secondaryHex}" opacity="0.16" />`;
  }
  return `<g data-layer="outerGlow"${cls}>
    <circle cx="128" cy="128" r="${radius}" fill="url(#${uid}-og)" />${extra}
  </g>`;
}

/** Layer 2: Sculpted layered medallion frame (glass orb + beveled inner groove + stepped rim) */
function renderFrame(rarity: RarityId, uid: string): string {
  const p = RARITIES[rarity];
  const baseOrb = `
    <circle cx="128" cy="128" r="76" fill="url(#${uid}-orb)" />
    <circle cx="128" cy="128" r="76" fill="url(#${uid}-bounce)" />
    <!-- Recessed glass rim shadow -->
    <circle cx="128" cy="128" r="71.5" fill="none" stroke="#0C0422" stroke-opacity="0.28" stroke-width="5" />
    <!-- Top-left glossy crescent reflection -->
    <path d="M 66 118 A 66 66 0 0 1 138 56 A 70 70 0 0 0 74 126 Z" fill="#FFFFFF" opacity="${rarity === 'default' ? '0.48' : rarity === 'elite' ? '0.40' : '0.30'}" />
    <ellipse cx="83" cy="83" rx="12" ry="5.2" transform="rotate(-44 83 83)" fill="#FFFFFF" opacity="0.58" />
    <circle cx="72" cy="98" r="3" fill="#FFFFFF" opacity="0.45" />
    <!-- Lower-right crisp glass bounce highlight -->
    <path d="M 184 148 A 64 64 0 0 1 134 192 A 66 66 0 0 0 179 144 Z" fill="#FFFFFF" opacity="0.26" />
    <!-- Crisp inner highlight groove -->
    <circle cx="128" cy="128" r="74.5" fill="none" stroke="${p.rimLightHex}" stroke-opacity="0.42" stroke-width="1.2" />
    <!-- Main beveled metallic/luminous border -->
    <circle cx="128" cy="128" r="77.2" fill="none" stroke="url(#${uid}-rim)" stroke-width="${rarity === 'default' ? '3.4' : rarity === 'elite' ? '3.8' : '4.2'}" />
  `;

  if (rarity === 'default') {
    return `<g data-layer="frame">
      ${baseOrb}
      <circle cx="128" cy="128" r="79.5" fill="none" stroke="#FFFFFF" stroke-opacity="0.18" stroke-width="0.9" />
    </g>`;
  }

  if (rarity === 'elite') {
    return `<g data-layer="frame">
      ${baseOrb}
      <circle cx="128" cy="128" r="82.5" fill="none" stroke="#38BDF8" stroke-opacity="0.42" stroke-width="1.2" />
      <circle cx="128" cy="128" r="85.5" fill="none" stroke="#1D4ED8" stroke-opacity="0.34" stroke-width="1" />
    </g>`;
  }

  if (rarity === 'epic') {
    return `<g data-layer="frame">
      ${baseOrb}
      <circle cx="128" cy="128" r="84" fill="none" stroke="#3B0764" stroke-opacity="0.58" stroke-width="2.2" />
      <circle cx="128" cy="128" r="86.5" fill="none" stroke="url(#${uid}-rim)" stroke-opacity="0.92" stroke-width="2.6" />
      <circle cx="128" cy="128" r="90.5" fill="none" stroke="#E879F9" stroke-opacity="0.4" stroke-width="1.1" />
    </g>`;
  }

  if (rarity === 'legendary') {
    return `<g data-layer="frame">
      ${baseOrb}
      <!-- Multi-stepped royal metallic gold bezel -->
      <circle cx="128" cy="128" r="81.5" fill="none" stroke="#78350F" stroke-opacity="0.65" stroke-width="2.6" />
      <circle cx="128" cy="128" r="86" fill="none" stroke="url(#${uid}-rim)" stroke-width="3.6" />
      <circle cx="128" cy="128" r="90.5" fill="none" stroke="#FFFCE0" stroke-opacity="0.55" stroke-width="1.1" />
    </g>`;
  }

  // Mythic cosmic nebula core accents + beveled rose-violet astral frame
  return `<g data-layer="frame">
    ${baseOrb}
    <g clip-path="url(#${uid}-orb-clip)" opacity="0.62">
      <path d="M 48 154 Q 112 104 198 124 Q 162 192 84 198 Z" fill="#E879F9" opacity="0.34" />
      <path d="M 56 86 Q 134 52 206 104 Q 152 138 76 122 Z" fill="#38BDF8" opacity="0.18" />
      <path d="M 82 178 Q 144 138 198 168" fill="none" stroke="#FFA8E2" stroke-width="7" stroke-linecap="round" opacity="0.26" />
      <path d="M 62 134 Q 124 98 188 112" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity="0.18" />
    </g>
    <circle cx="128" cy="128" r="82" fill="none" stroke="#4A044E" stroke-opacity="0.55" stroke-width="2" />
    <circle cx="128" cy="128" r="85.5" fill="none" stroke="url(#${uid}-rim)" stroke-width="3.4" />
    <circle cx="128" cy="128" r="91" fill="none" stroke="#F472B6" stroke-opacity="0.5" stroke-width="1.5" />
  </g>`;
}

/** Sculpted guardian wing pair fanning upward around the shield orb */
function renderGuardianWings(uid: string, mythic: boolean): string {
  const left = mythic
    ? `
      <path d="M 84 154 C 54 140 34 114 26 76 C 42 94 56 106 72 112 C 58 112 46 108 36 102 C 52 118 68 126 84 131 Z" />
      <path d="M 84 160 C 56 152 38 134 32 108 C 48 122 64 132 82 137 Z" opacity="0.95" />
      <path d="M 85 166 C 62 162 48 150 42 130 C 56 142 70 148 84 150 Z" opacity="0.86" />
      <path d="M 86 171 C 70 170 58 162 54 148 C 66 157 76 160 86 161 Z" opacity="0.72" />`
    : `
      <path d="M 86 152 C 58 138 38 114 32 80 C 48 96 62 108 76 114 C 62 114 52 110 42 105 C 56 120 70 128 84 132 Z" />
      <path d="M 86 158 C 60 150 44 134 39 112 C 54 125 68 134 83 139 Z" opacity="0.92" />
      <path d="M 87 164 C 68 160 54 150 49 134 C 62 144 74 149 85 151 Z" opacity="0.82" />`;

  return `
    <g fill="url(#${uid}-rim)" stroke="${mythic ? '#FFF5FA' : '#FFFDF0'}" stroke-width="0.8" stroke-linejoin="round">
      ${left}
      <g transform="translate(256 0) scale(-1 1)">${left}</g>
    </g>`;
}

/** Layer 3: Decorative ornaments (tapered crescent arcs, cardinal diamond clasps, wings, orbital ribbons) */
function renderOrnaments(rarity: RarityId, skill: SkillId, uid: string, animated: boolean): string {
  if (rarity === 'default') {
    return `<g data-layer="ornaments"></g>`;
  }

  if (rarity === 'elite') {
    const spin = animated ? ' class="ea-anim-spin"' : '';
    // 4 sculpted tapered cyan energy brackets + crisp recessed blue ticks
    const seg = (rot: number) => `
      <g transform="rotate(${rot} 128 128)">
        <path ${taperedArcRibbon(128, 128, 90.5, 90.5, -36, 36, 7.6, 0, 18)} fill="#7DD3FC" />
        <path ${taperedArcRibbon(128, 128, 90.5, 90.5, -28, 28, 3.2, 0, 14)} fill="#FFFFFF" opacity="0.85" />
        <path d="M 128 45 A 83 83 0 0 1 168 55" fill="none" stroke="#38BDF8" stroke-width="1.8" stroke-linecap="round" opacity="0.65" />
      </g>`;
    return `<g data-layer="ornaments"${spin} filter="url(#${uid}-bloom-sm)">
      ${seg(0)}${seg(90)}${seg(180)}${seg(270)}
    </g>`;
  }

  if (rarity === 'epic') {
    const stars = [
      [128, 38, 13.5],
      [218, 128, 12.5],
      [128, 218, 13.5],
      [38, 128, 12.5],
    ].map(([cx, cy, r]) =>
      `<path d="${curvedStar(cx, cy, r, 0.21)}" fill="#F7D6FF" stroke="#C026D3" stroke-width="1" />
       <path d="${curvedStar(cx, cy, r * 0.52, 0.25)}" fill="#FFFFFF" />`
    ).join('');

    const shieldShards = skill === 'aegis' ? `
      ${facetedCrystal(73, 134, 15, 11, 5.5, '#F5D0FE', '#86198F', -10)}
      ${facetedCrystal(183, 134, 15, 11, 5.5, '#F5D0FE', '#86198F', 10)}` : '';

    return `<g data-layer="ornaments" filter="url(#${uid}-bloom-sm)">
      <!-- Tapered filigree arcs hugging the diagonal quadrants -->
      <path ${taperedArcRibbon(128, 128, 92, 92, -74, -16, 4.2, 0, 16)} fill="#E879F9" opacity="0.82" />
      <path ${taperedArcRibbon(128, 128, 92, 92, 16, 74, 4.2, 0, 16)} fill="#C084FC" opacity="0.72" />
      <path ${taperedArcRibbon(128, 128, 92, 92, 106, 164, 4.2, 0, 16)} fill="#E879F9" opacity="0.82" />
      <path ${taperedArcRibbon(128, 128, 92, 92, 196, 254, 4.2, 0, 16)} fill="#C084FC" opacity="0.72" />
      ${shieldShards}
      ${stars}
    </g>`;
  }

  if (rarity === 'legendary') {
    const spin = animated ? ' class="ea-anim-spin"' : '';
    const stars = [
      [128, 36, 16],
      [220, 128, 14],
      [128, 220, 16],
      [36, 128, 14],
    ].map(([cx, cy, r]) =>
      `<path d="${curvedStar(cx, cy, r, 0.21)}" fill="#FDE047" stroke="#FFFCE8" stroke-width="0.9" />
       <path d="${curvedStar(cx, cy, r * 0.52, 0.25)}" fill="#FFFFFF" />`
    ).join('');

    const skillAccent = skill === 'aegis'
      ? `${renderGuardianWings(uid, false)}
         <!-- Sweeping subtle gold blade accents behind wings -->
         <path ${taperedArcRibbon(128, 128, 97, 97, 130, 168, 4.5)} fill="#FDE047" opacity="0.72" />
         <path ${taperedArcRibbon(128, 128, 97, 97, 12, 50, 4.5)} fill="#FDE047" opacity="0.72" />`
      : skill === 'lunar' || skill === 'nova'
      ? `<!-- Sweeping golden tapered celestial orbital ring -->
         <path ${taperedArcRibbon(128, 128, 104, 24, 15, 165, 5.2, -10, 24)} fill="url(#${uid}-swirl)" />
         <path ${taperedArcRibbon(128, 128, 104, 24, 195, 345, 4.4, -10, 24)} fill="#FDE047" opacity="0.82" />`
      : `<!-- Dramatic tapered golden crescent swoosh ribbons -->
         <g${spin}>
           <path ${taperedArcRibbon(128, 128, 96, 86, 158, 316, 8.8, -14, 28)} fill="url(#${uid}-swirl)" />
           <path ${taperedArcRibbon(128, 128, 96, 86, -22, 136, 7.6, -14, 28)} fill="url(#${uid}-swirl)" />
         </g>`;

    return `<g data-layer="ornaments" filter="url(#${uid}-bloom-sm)">
      ${skillAccent}
      ${stars}
    </g>`;
  }

  // Mythic — dramatic tapered counter-rotating cosmic ribbons + royal stars + sculpted guardian wings
  const spinA = animated ? ' class="ea-anim-spin-fast"' : '';
  const spinB = animated ? ' class="ea-anim-spin-reverse"' : '';
  const stars = [
    [128, 33, 17.5],
    [223, 128, 14.5],
    [128, 223, 17.5],
    [33, 128, 14.5],
  ].map(([cx, cy, r]) =>
    `<path d="${curvedStar(cx, cy, r, 0.2)}" fill="#FDE68A" stroke="#F472B6" stroke-width="1" />
     <path d="${curvedStar(cx, cy, r * 0.52, 0.26)}" fill="#FFFFFF" />`
  ).join('');

  const skillAccent = skill === 'aegis' ? renderGuardianWings(uid, true) : '';

  return `<g data-layer="ornaments" filter="url(#${uid}-bloom-sm)">
    <g${spinA}>
      <path ${taperedArcRibbon(128, 128, 108, 46, 18, 172, 9.2, -26, 30)} fill="url(#${uid}-swirl)" />
      <path ${taperedArcRibbon(128, 128, 108, 46, 198, 352, 6.2, -26, 30)} fill="#FFBEEB" opacity="0.88" />
    </g>
    <g${spinB}>
      <path ${taperedArcRibbon(128, 128, 106, 40, 28, 176, 7.6, 28, 30)} fill="#F472B6" opacity="0.86" />
      <path ${taperedArcRibbon(128, 128, 106, 40, 208, 350, 5.4, 28, 30)} fill="#C084FC" opacity="0.8" />
    </g>
    ${skillAccent}
    ${stars}
  </g>`;
}

/** Layer 4: Sculpted high-craft central skill artwork with tapered rays, faceted crystals & bevel depth */
function renderArtwork(rarity: RarityId, skill: SkillId, uid: string, evolvedGlyph: boolean): string {
  const rank = RARITIES[rarity].rank;
  const fill = `url(#${uid}-glyph)`;
  const shade = `url(#${uid}-glyph-shade)`;
  const cut = RARITIES[rarity].midCoreHex;
  const isEvolved = evolvedGlyph && rank >= 2;

  let body = '';

  if (skill === 'starbolt') {
    if (!isEvolved) {
      // Default: Glassy comet head with crisp crescent cutout + 3 razor-tapered speed streaks
      body = `
        <path d="${taperedShard(80, 152, 114, 120, 0.9, 3.8)}" fill="${fill}" opacity="0.92" />
        <path d="${taperedShard(84, 168, 126, 128, 1.0, 4.6)}" fill="${fill}" />
        <path d="${taperedShard(100, 174, 134, 139, 0.9, 3.5)}" fill="${fill}" opacity="0.88" />
        <circle cx="145" cy="107" r="24" fill="${fill}" />
        <circle cx="140" cy="101" r="12.5" fill="${cut}" />
        <path d="M 149 91 A 17 17 0 0 1 159 122 A 14 14 0 0 0 149 91 Z" fill="#FFFFFF" opacity="0.35" />
      `;
    } else if (rank === 2) {
      // Elite: Saturn-ringed comet orb with clean over/under ring split + razor twin streaks
      body = `
        <path d="${taperedShard(82, 167, 123, 128, 1.0, 4.4)}" fill="${fill}" />
        <path d="${taperedShard(96, 173, 131, 137, 0.9, 3.6)}" fill="${fill}" opacity="0.92" />
        <path d="${taperedShard(81, 152, 108, 126, 0.8, 2.8)}" fill="${fill}" opacity="0.72" />
        <!-- Rear ring half -->
        <path d="M 114 128 A 35 12 -30 0 1 172 93" fill="none" stroke="${shade}" stroke-width="5.2" stroke-linecap="round" opacity="0.7" />
        <!-- Planetoid core -->
        <circle cx="143" cy="110" r="19" fill="${fill}" />
        <circle cx="138" cy="104" r="9.2" fill="${cut}" />
        <!-- Front ring half sweeping sharply across -->
        <path d="M 172 93 A 35 12 -30 0 1 114 128" fill="none" stroke="${fill}" stroke-width="5.8" stroke-linecap="round" />
        <path d="${curvedStar(166, 86, 6.2, 0.22)}" fill="#FFFFFF" />
      `;
    } else if (rank === 3) {
      // Epic: Multi-faceted octahedral crystal spearhead + trailing energy shards & micro diamonds
      body = `
        <path d="${taperedShard(82, 166, 118, 132, 0.9, 3.8)}" fill="${fill}" />
        <path d="${taperedShard(94, 173, 128, 141, 0.8, 3.4)}" fill="${fill}" opacity="0.9" />
        <path d="${taperedShard(80, 150, 108, 125, 0.8, 2.8)}" fill="${fill}" opacity="0.75" />
        ${facetedCrystal(144, 109, 32, 24, 18, fill, cut, 42)}
        <path d="${curvedStar(164, 136, 8, 0.22)}" fill="#FFFFFF" />
        <path d="${curvedStar(124, 92, 6, 0.22)}" fill="${fill}" opacity="0.9" />
      `;
    } else if (rank === 4) {
      // Legendary: Blazing 10-ray asymmetric starburst comet + sweeping tapered motion shards
      body = `
        <path d="${taperedShard(78, 168, 122, 128, 1.0, 5.0)}" fill="${fill}" />
        <path d="${taperedShard(94, 175, 132, 139, 0.8, 3.6)}" fill="${fill}" opacity="0.9" />
        <path d="${taperedShard(80, 151, 112, 122, 0.8, 3.2)}" fill="${fill}" opacity="0.82" />
        <path d="${sharpStarburst(146, 108, 8, 34, 21, 9.5, -18)}" fill="${fill}" />
        <path d="${sharpStarburst(146, 108, 4, 26, 26, 9, 27)}" fill="#FFFFFF" opacity="0.9" />
        <circle cx="146" cy="108" r="8.5" fill="#FFFFFF" />
        <path d="${curvedStar(122, 160, 8.5, 0.22)}" fill="#FFFCE0" />
        <path d="${curvedStar(164, 136, 5.2, 0.24)}" fill="#FFFFFF" />
      `;
    } else {
      // Mythic: Ornate celestial astral scepter/bolt with diamond hilt, notched halo ring & radiant core
      body = `
        <!-- Tapered diagonal staff shaft + diamond pommel -->
        <path d="${taperedShard(86, 169, 131, 125, 3.0, 4.4)}" fill="${fill}" />
        <path d="M 80 175 L 92 159 L 100 167 L 84 179 Z" fill="#FFFFFF" />
        <!-- Collar crescent wings beneath orb -->
        <path d="M 118 122 Q 130 120 135 138 Q 124 134 118 122 Z" fill="${fill}" />
        <path d="M 134 138 Q 136 126 118 122" fill="none" stroke="${cut}" stroke-width="1.2" opacity="0.45" />
        <!-- Outer notched astral halo ring -->
        <circle cx="146" cy="110" r="26" fill="none" stroke="${fill}" stroke-width="5.2" />
        <path d="${taperedShard(165, 91, 179, 77, 3.2, 0.7)}" fill="#FFFFFF" />
        <path d="${taperedShard(122, 110, 110, 110, 3.0, 0.7)}" fill="${fill}" />
        <path d="${taperedShard(146, 86, 146, 74, 3.0, 0.7)}" fill="${fill}" />
        <path d="${taperedShard(170, 110, 182, 110, 3.0, 0.7)}" fill="${fill}" />
        <!-- Luminous core jewel -->
        <circle cx="146" cy="110" r="13" fill="${fill}" />
        <circle cx="146" cy="110" r="7.2" fill="${cut}" />
        <circle cx="146" cy="110" r="3.6" fill="#FFFFFF" />
      `;
    }
  } else if (skill === 'aegis') {
    // Sculpted concave-top heraldic crest shield with flared shoulders & sharp bottom keel
    const outerShield = `M 128 84 Q 144 96 168 95 C 168 124 162 152 128 176 C 94 152 88 124 88 95 Q 112 96 128 84 Z`;
    const innerRim = `M 128 91 Q 142 101 161 100 C 161 124 156 147 128 168 C 100 147 95 124 95 100 Q 114 101 128 91 Z`;

    if (!isEvolved) {
      body = `
        <path d="${outerShield}" fill="${fill}" />
        <path d="${innerRim}" fill="none" stroke="${cut}" stroke-width="1.8" opacity="0.32" />
        <path d="M 134 114 A 15.5 15.5 0 1 0 134 144 A 11.8 11.8 0 1 1 134 114 Z" fill="${cut}" />
      `;
    } else if (rank === 2) {
      body = `
        <path d="${outerShield}" fill="${fill}" />
        <path d="${innerRim}" fill="none" stroke="${cut}" stroke-width="2" opacity="0.38" />
        <path d="M 133 114 A 15.5 15.5 0 1 0 133 144 A 11.2 11.2 0 1 1 133 114 Z" fill="${cut}" />
        <path d="${curvedStar(139, 120, 7.6, 0.22)}" fill="${cut}" />
      `;
    } else if (rank === 3) {
      body = `
        <path d="${outerShield}" fill="${fill}" />
        <path d="${innerRim}" fill="none" stroke="${cut}" stroke-width="2" opacity="0.36" />
        <path d="M 128 104 L 145 130 L 128 156 L 111 130 Z" fill="${cut}" />
        <path d="M 128 109 L 140 130 L 128 151 L 116 130 Z" fill="${fill}" opacity="0.92" />
        <path d="M 128 109 L 128 151 M 116 130 L 140 130" stroke="${cut}" stroke-width="2.2" />
      `;
    } else if (rank === 4) {
      // Legendary: sculpted shield + hovering 3-point royal crown + radiant 4-point cutout star
      const crownShield = `M 128 96 Q 143 106 164 105 C 164 130 158 153 128 174 C 98 153 92 130 92 105 Q 113 106 128 96 Z`;
      body = `
        <path d="M 106 94 L 109 79 L 119 87 L 128 73 L 137 87 L 147 79 L 150 94 Z" fill="${fill}" stroke="#FFFBEB" stroke-width="0.9" stroke-linejoin="round" />
        <circle cx="128" cy="70" r="3" fill="#FFFFFF" />
        <path d="${crownShield}" fill="${fill}" />
        <path d="M 128 101 Q 141 110 157 109 C 157 129 152 148 128 166 C 104 148 99 129 99 109 Q 115 110 128 101 Z" fill="none" stroke="${cut}" stroke-width="1.8" opacity="0.32" />
        <path d="${curvedStar(128, 134, 18.5, 0.23)}" fill="${cut}" />
        <path d="${curvedStar(128, 134, 7.5, 0.28)}" fill="#FFFFFF" opacity="0.92" />
      `;
    } else {
      // Mythic: sacred crest shield with circular mandala cutout and radiant white star
      body = `
        <path d="${outerShield}" fill="${fill}" />
        <path d="${innerRim}" fill="none" stroke="${cut}" stroke-width="2" opacity="0.4" />
        <circle cx="128" cy="129" r="22" fill="${cut}" />
        <circle cx="128" cy="129" r="17" fill="none" stroke="${fill}" stroke-width="2.2" opacity="0.82" />
        <path d="${curvedStar(128, 129, 20, 0.21)}" fill="#FFFFFF" />
        <circle cx="128" cy="129" r="4.5" fill="${fill}" />
      `;
    }
  } else if (skill === 'lunar') {
    if (!isEvolved || rank === 2) {
      // Default & Elite: crisp crescent moon + sharp star + 3 flared trapezoidal beam rays
      body = `
        <path d="M 146 95 A 28 28 0 1 0 146 142 A 20.5 20.5 0 1 1 146 95 Z" fill="${fill}" />
        <path d="${curvedStar(154, 100, rank === 2 ? 13 : 11.5, 0.22)}" fill="#FFFFFF" />
        <path d="${taperedShard(112, 150, 99, 173, 3.2, 5.2)}" fill="${fill}" />
        <path d="${taperedShard(128, 153, 128, 178, 3.6, 5.8)}" fill="${fill}" />
        <path d="${taperedShard(144, 150, 157, 173, 3.2, 5.2)}" fill="${fill}" />
      `;
    } else if (rank === 3) {
      // Epic: crescent moon + radiant star + 3 faceted vertical diamond crystal beams
      body = `
        <path d="M 145 94 A 26 26 0 1 0 145 138 A 19 19 0 1 1 145 94 Z" fill="${fill}" />
        <path d="${curvedStar(155, 98, 13, 0.21)}" fill="#FFFFFF" />
        ${facetedCrystal(102, 161, 14, 16, 6.2, fill, cut, 16)}
        ${facetedCrystal(128, 163, 17, 19, 7.6, fill, cut, 0)}
        ${facetedCrystal(154, 161, 14, 16, 6.2, fill, cut, -16)}
      `;
    } else if (rank === 4) {
      // Legendary: dramatic 12-ray golden solar burst + 3 crisp flared downward light shards
      body = `
        <path d="${sharpStarburst(128, 114, 12, 32, 22, 11.5, -90)}" fill="${fill}" />
        <circle cx="128" cy="114" r="12.5" fill="#FFFDF0" />
        <circle cx="128" cy="114" r="7.5" fill="${fill}" opacity="0.5" />
        <path d="${taperedShard(112, 147, 96, 175, 3.0, 5.8)}" fill="${fill}" />
        <path d="${taperedShard(128, 150, 128, 180, 3.4, 6.4)}" fill="${fill}" />
        <path d="${taperedShard(144, 147, 160, 175, 3.0, 5.8)}" fill="${fill}" />
      `;
    } else {
      // Mythic: blazing 16-ray eclipse sunburst with crisp hollow dark ring + 3 faceted spear shards
      body = `
        <path d="${sharpStarburst(128, 114, 16, 36, 25, 13.5, -90)}" fill="${fill}" />
        <circle cx="128" cy="114" r="14.5" fill="${cut}" />
        <circle cx="128" cy="114" r="10.2" fill="#FFFFFF" />
        <circle cx="128" cy="114" r="6" fill="${cut}" />
        ${facetedCrystal(100, 163, 15, 17, 6, fill, cut, 20)}
        ${facetedCrystal(128, 165, 19, 20, 7.6, fill, cut, 0)}
        ${facetedCrystal(156, 163, 15, 17, 6, fill, cut, -20)}
      `;
    }
  } else if (skill === 'vital') {
    // Sculpted 7-petal sacred lotus blossom + glowing diamond heart + flared healing cross
    body = `
      <!-- Outer wide calyx petals -->
      <path d="M 128 148 C 96 154 78 140 76 118 C 98 120 116 132 128 148 Z" fill="${shade}" opacity="0.88" />
      <path d="M 128 148 C 160 154 178 140 180 118 C 158 120 140 132 128 148 Z" fill="${shade}" opacity="0.88" />
      <!-- Mid upward flaring petals -->
      <path d="M 128 146 C 98 134 86 108 92 86 C 110 98 122 118 128 146 Z" fill="${fill}" opacity="0.94" />
      <path d="M 128 146 C 158 134 170 108 164 86 C 146 98 134 118 128 146 Z" fill="${fill}" opacity="0.94" />
      <!-- Central sculpted crown lotus petal with crisp negative-space vein -->
      <path d="M 128 74 C 149 102 146 132 128 149 C 110 132 107 102 128 74 Z" fill="${fill}" />
      <path d="M 128 96 L 137 118 L 128 136 L 119 118 Z" fill="${cut}" />
      <path d="${curvedStar(128, 117, 7.2, 0.22)}" fill="#FFFFFF" />
      <!-- Crisp flared healing cross emblem below lotus -->
      <path d="${taperedShard(128, 152, 128, 178, 3.2, 3.2)}" fill="${fill}" />
      <path d="${taperedShard(115, 165, 141, 165, 3.2, 3.2)}" fill="${fill}" />
      <path d="${curvedStar(100, 86, 5.2, 0.24)}" fill="#FFFFFF" opacity="0.85" />
      <path d="${curvedStar(156, 86, 5.2, 0.24)}" fill="#FFFFFF" opacity="0.85" />
    `;
  } else if (skill === 'dash') {
    // Razor-sculpted winged wind-blade chevron + sleek tapered afterimages + slipstream spark
    body = `
      <!-- Trailing ghost afterimage blades -->
      <path d="M 76 105 L 106 128 L 76 151 L 90 128 Z" fill="${shade}" opacity="0.58" />
      <path d="M 96 96 L 132 128 L 96 160 L 114 128 Z" fill="${fill}" opacity="0.82" />
      <!-- Primary heroic winged dash blade -->
      <path d="M 116 82 C 138 98 158 112 174 128 C 158 144 138 158 116 174 L 136 128 Z" fill="${fill}" />
      <!-- Sharp carved inner facet channel -->
      <path d="M 131 102 L 160 128 L 131 154 L 143 128 Z" fill="${cut}" opacity="0.72" />
      <!-- Luminous leading prow needle -->
      <path d="${taperedShard(148, 128, 184, 128, 3.6, 0.6)}" fill="#FFFFFF" />
      <path d="${taperedShard(80, 128, 134, 128, 0.6, 2.8)}" fill="#FFFFFF" opacity="0.85" />
      ${isEvolved && rank >= 4 ? `<path d="${curvedStar(178, 102, 7.5, 0.22)}" fill="#FFFFFF" />` : ''}
    `;
  } else {
    // Stellar Convergence: sculpted astrolabe supernova with needle-sharp rays & tilted orbital rings
    body = `
      ${isEvolved && rank >= 3 ? `<path ${taperedArcRibbon(128, 128, 44, 15, 16, 168, 4.6, -24, 20)} fill="${fill}" opacity="0.92" />
      <path ${taperedArcRibbon(128, 128, 44, 15, 196, 348, 3.8, -24, 20)} fill="${shade}" opacity="0.76" />` : ''}
      <path d="${sharpStarburst(128, 128, 8, 48, 31, 9.5, -90)}" fill="${fill}" />
      <path d="${sharpStarburst(128, 128, 4, 38, 38, 11, -90)}" fill="#FFFFFF" opacity="0.92" />
      <circle cx="128" cy="128" r="13.5" fill="${cut}" />
      <circle cx="128" cy="128" r="7.4" fill="#FFFFFF" />
      <path d="${curvedStar(94, 96, 5.8, 0.22)}" fill="#FFFFFF" />
      <path d="${curvedStar(162, 160, 5.8, 0.22)}" fill="#FFFFFF" />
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
      <path d="${curvedStar(58, 72, 6.2, 0.22)}" fill="#F5D0FE" />
      <path d="${curvedStar(200, 82, 5.4, 0.22)}" fill="#FFFFFF" />
      <path d="${curvedStar(190, 194, 6.0, 0.22)}" fill="#E879F9" />
      <path d="${curvedStar(62, 184, 4.4, 0.24)}" fill="#FFFFFF" />
      <circle cx="176" cy="56" r="2.0" fill="#FFFFFF" />
    </g>`;
  }

  if (rarity === 'legendary') {
    return `<g data-layer="particles"${cls} filter="url(#${uid}-bloom-sm)">
      <path d="${curvedStar(50, 70, 7.2, 0.2)}" fill="#FFFDE0" />
      <path d="${curvedStar(206, 66, 6.2, 0.2)}" fill="#FDE047" />
      <path d="${curvedStar(44, 180, 6.6, 0.2)}" fill="#FFFFFF" />
      <path d="${curvedStar(210, 184, 7.2, 0.2)}" fill="#FEF08A" />
      <circle cx="78" cy="46" r="2.2" fill="#FFFBEB" />
      <circle cx="182" cy="210" r="2.4" fill="#FDE047" />
      <circle cx="198" cy="108" r="1.8" fill="#FFFFFF" />
    </g>`;
  }

  // Mythic cosmic dust + bright rose/gold sparkles
  return `<g data-layer="particles"${cls} filter="url(#${uid}-bloom-sm)">
    <path d="${curvedStar(46, 64, 8.2, 0.2)}" fill="#FFFFFF" />
    <path d="${curvedStar(210, 60, 7.4, 0.2)}" fill="#FFA8DC" />
    <path d="${curvedStar(40, 182, 7.0, 0.2)}" fill="#FDE68A" />
    <path d="${curvedStar(214, 190, 7.8, 0.2)}" fill="#FFFFFF" />
    <path d="${curvedStar(168, 44, 5.2, 0.22)}" fill="#E879F9" />
    <path d="${curvedStar(86, 214, 5.2, 0.22)}" fill="#F9A8D4" />
    <circle cx="74" cy="44" r="2.2" fill="#FFFFFF" />
    <circle cx="224" cy="104" r="1.9" fill="#FDE68A" />
    <circle cx="32" cy="144" r="2.0" fill="#F9A8D4" />
    <circle cx="192" cy="214" r="2.4" fill="#E879F9" />
  </g>`;
}

/** Layer 6: Hover highlight sheen */
function renderHover(uid: string): string {
  return `<g data-layer="hover" clip-path="url(#${uid}-orb-clip)">
    <rect x="40" y="40" width="176" height="176" fill="url(#${uid}-sheen)" />
    <circle cx="128" cy="128" r="76" fill="#FFFFFF" opacity="0.1" />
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
  return temp
    .replace(/#EDE9FE/g, color)
    .replace(/#C4B5FD/g, color)
    .replace(/#8E6AE0/g, 'rgba(0,0,0,0.0)');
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
