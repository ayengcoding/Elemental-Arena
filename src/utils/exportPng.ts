import JSZip from 'jszip';
import { LAYER_DEFINITIONS, RARITIES, RARITY_ORDER, SKILLS } from '../data/rarityData';
import {
  buildEmptyFrameSvgMarkup,
  buildPortraitFrameSvgMarkup,
  buildRarityBadgeSvgMarkup,
  buildSkillSvgMarkup,
  buildStandaloneGlyphSvgMarkup,
  buildTierDividerSvgMarkup,
  buildWeaponSvgMarkup,
} from '../assets/raritySvg';
import { LayerId, RarityId, SkillId, TransparencyReport } from '../types/rarity';
import { generateRarityThemeLua, generateSkillSlotControllerLua } from './robloxCode';

/** Rasterize an SVG string directly onto a blank transparent HTML5 canvas and return RGBA PNG Blob */
export async function svgToTransparentPngBlob(
  svgMarkup: string,
  width: number,
  height: number
): Promise<Blob> {
  const svgBlob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.decoding = 'sync';
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Failed to rasterize SVG layer'));
      image.src = url;
    });

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) throw new Error('Canvas 2D context unavailable');

    // Explicit clearRect guarantees pure RGBA (0,0,0,0) background
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);

    const pngBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (blob) resolve(blob);
          else reject(new Error('PNG export failed'));
        },
        'image/png',
        1.0
      );
    });

    return pngBlob;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Verify genuine RGBA transparency on the actual exported PNG bytes */
export async function verifySvgTransparency(
  svgMarkup: string,
  width: number,
  height: number
): Promise<TransparencyReport> {
  const pngBlob = await svgToTransparentPngBlob(svgMarkup, width, height);
  const url = URL.createObjectURL(pngBlob);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Failed to inspect PNG'));
      image.src = url;
    });

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) throw new Error('Canvas 2D context unavailable');
    ctx.drawImage(img, 0, 0);

    const { data } = ctx.getImageData(0, 0, width, height);
    const totalPixels = width * height;
    let transparentCount = 0;
    let opaqueEdgePixels = 0;

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const a = data[(y * width + x) * 4 + 3];
        if (a < 16) transparentCount++;
        const isBorder = x === 0 || y === 0 || x === width - 1 || y === height - 1;
        if (isBorder && a > 20) opaqueEdgePixels++;
      }
    }

    const alphaAt = (x: number, y: number) => data[(y * width + x) * 4 + 3];
    const cornerAlphaValues: [number, number, number, number] = [
      alphaAt(0, 0),
      alphaAt(width - 1, 0),
      alphaAt(0, height - 1),
      alphaAt(width - 1, height - 1),
    ];
    const maxCornerAlpha = Math.max(...cornerAlphaValues);

    return {
      width,
      height,
      hasAlphaChannel: transparentCount > 0,
      transparentPercent: Math.round((transparentCount / totalPixels) * 1000) / 10,
      cornerAlphaValues,
      maxCornerAlpha,
      opaqueEdgePixels,
      passed: maxCornerAlpha <= 2 && transparentCount > 0,
      byteSize: pngBlob.size,
    };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function downloadSvgAsPng(
  svgMarkup: string,
  filename: string,
  width = 512,
  height = 512
): Promise<void> {
  const blob = await svgToTransparentPngBlob(svgMarkup, width, height);
  triggerDownload(blob, filename);
}

/** Export complete Elemental Arena Transparent PNG + Roblox Luau ZIP bundle */
export async function exportFullBundleZip(
  resolution: number,
  evolvedGlyph: boolean,
  onProgress?: (label: string, percent: number) => void
): Promise<void> {
  const zip = new JSZip();

  const framesFolder = zip.folder('01_Reusable_Empty_Frames');
  const portraitFolder = zip.folder('02_Character_Skin_Frames_3x4');
  const glyphsFolder = zip.folder('03_Standalone_Skill_Glyphs');
  const matrixFolder = zip.folder('04_Skill_Icons_5x6');
  const layersFolder = zip.folder('05_Isolated_Layers_Per_Tier');
  const weaponsFolder = zip.folder('06_Aeris_Weapons');
  const badgesFolder = zip.folder('07_Rarity_Crest_Badges');
  const dividersFolder = zip.folder('08_Tier_Dividers');
  const robloxFolder = zip.folder('09_Roblox_Luau');

  const tasks: Array<() => Promise<void>> = [];

  for (const r of RARITY_ORDER) {
    const slug = RARITIES[r].weaponName.toLowerCase().replace(/[^a-z0-9]+/g, '_');
    tasks.push(async () => {
      const svg = buildEmptyFrameSvgMarkup(r, `zip-frame-${r}`);
      framesFolder?.file(`frame_${r}_empty_${resolution}.png`, await svgToTransparentPngBlob(svg, resolution, resolution));
    });
    tasks.push(async () => {
      const pHeight = Math.round((resolution * 4) / 3);
      const svg = buildPortraitFrameSvgMarkup(r, `zip-port-${r}`);
      portraitFolder?.file(`skin_frame_${r}_${resolution}x${pHeight}.png`, await svgToTransparentPngBlob(svg, resolution, pHeight));
    });
    tasks.push(async () => {
      const svg = buildWeaponSvgMarkup(r, `zip-wpn-${r}`);
      weaponsFolder?.file(`aeris_${r}_${slug}_${resolution}.png`, await svgToTransparentPngBlob(svg, resolution, resolution));
    });
    tasks.push(async () => {
      const svg = buildRarityBadgeSvgMarkup(r, `zip-bdg-${r}`);
      badgesFolder?.file(`badge_${r}_${resolution}.png`, await svgToTransparentPngBlob(svg, resolution, resolution));
    });
    tasks.push(async () => {
      const svg = buildTierDividerSvgMarkup(r, `zip-div-${r}`);
      dividersFolder?.file(`divider_${r}.png`, await svgToTransparentPngBlob(svg, 440, 56));
    });

    // Individual isolated layers for each tier (using arcane bolt for artwork reference)
    for (const layer of LAYER_DEFINITIONS) {
      if (layer.id === 'artwork') continue;
      tasks.push(async () => {
        const onlyLayer: Record<LayerId, boolean> = {
          outerGlow: false,
          frame: false,
          ornaments: false,
          artwork: false,
          particles: false,
          selection: false,
          hover: false,
        };
        onlyLayer[layer.id] = true;
        const svg = buildSkillSvgMarkup({
          rarity: r,
          skill: 'starbolt',
          uid: `zip-lyr-${r}-${layer.id}`,
          layers: onlyLayer,
          evolvedGlyph,
        });
        layersFolder?.file(`${r}/${r}_${layer.id}_${resolution}.png`, await svgToTransparentPngBlob(svg, resolution, resolution));
      });
    }
  }

  for (const s of SKILLS) {
    tasks.push(async () => {
      const svg = buildStandaloneGlyphSvgMarkup(s.id as SkillId, `zip-glyph-${s.id}`);
      glyphsFolder?.file(`glyph_${s.id}_white_${resolution}.png`, await svgToTransparentPngBlob(svg, resolution, resolution));
    });
    for (const r of RARITY_ORDER) {
      tasks.push(async () => {
        const svg = buildSkillSvgMarkup({
          rarity: r,
          skill: s.id,
          uid: `zip-m-${r}-${s.id}`,
          evolvedGlyph,
        });
        matrixFolder?.file(`${r}/${s.id}_${r}_${resolution}.png`, await svgToTransparentPngBlob(svg, resolution, resolution));
      });
    }
  }

  const total = tasks.length;
  for (let i = 0; i < total; i++) {
    await tasks[i]();
    onProgress?.(`Rendering transparent assets (${i + 1}/${total})`, Math.round(((i + 1) / total) * 90));
  }

  robloxFolder?.file('RarityTheme.lua', generateRarityThemeLua());
  robloxFolder?.file('SkillSlotController.lua', generateSkillSlotControllerLua());

  const readme = `ELEMENTAL ARENA — AERIS & COMPLETE RARITY UI ASSET BUNDLE
Export resolution: ${resolution}px RGBA PNG (genuine alpha channel, 0 background fill)
Glyph mode: ${evolvedGlyph ? 'Tier-evolved silhouettes' : 'Locked reusable base glyphs'}

FOLDERS:
01_Reusable_Empty_Frames     - Empty circular frames for all 5 tiers (drop any glyph inside)
02_Character_Skin_Frames_3x4 - Hollow 3:4 portrait frames for Roblox ViewportFrames
03_Standalone_Skill_Glyphs   - White transparent central skill symbols (tint or reuse across tiers)
04_Skill_Icons_5x6           - Complete composite icons (Default, Elite, Epic, Legendary, Mythic)
05_Isolated_Layers_Per_Tier  - Separated OuterGlow, Frame, Ornaments, Particles, Hover, Selection
06_Aeris_Weapons             - Apprentice Staff, Scholar's Rod, Bloom Scepter, Lunar Crescent, Astral Nexus
07_Rarity_Crest_Badges       - Official 5-tier diamond, star, and royal crown badges
08_Tier_Dividers             - Transparent header divider flourishes
09_Roblox_Luau               - RarityTheme.lua & SkillSlotController.lua modules

OFFICIAL COLOR HIERARCHY:
${RARITY_ORDER.map((id) => {
    const r = RARITIES[id];
    return `${r.name.padEnd(10)} Primary: ${r.primaryName} (${r.primaryHex})   Secondary: ${r.secondaryName} (${r.secondaryHex})   Weapon: ${r.weaponName}`;
  }).join('\n')}
`;
  zip.file('README.txt', readme);

  onProgress?.('Compressing ZIP archive...', 96);
  const content = await zip.generateAsync({ type: 'blob' });
  triggerDownload(content, `elemental-arena-aeris-ui-${resolution}px.zip`);
  onProgress?.('Bundle downloaded', 100);
}
