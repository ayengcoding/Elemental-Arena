export type RarityId = 'default' | 'elite' | 'epic' | 'legendary' | 'mythic';

export type SkillId = 'starbolt' | 'aegis' | 'lunar' | 'vital' | 'dash' | 'nova';

export type WeaponId = 'apprentice' | 'scholar' | 'amethyst' | 'solari' | 'sovereign';

export type LayerId =
  | 'outerGlow'
  | 'frame'
  | 'ornaments'
  | 'artwork'
  | 'particles'
  | 'selection'
  | 'hover';

export type SkillStateId =
  | 'normal'
  | 'hover'
  | 'selected'
  | 'equipped'
  | 'cooldown'
  | 'disabled'
  | 'unlocked'
  | 'locked';

export type BackdropId = 'checker-dark' | 'arena-violet' | 'solid-dark' | 'solid-light' | 'checker-light' | 'alpha-mask';

export type NavTab = 'matrix' | 'studio' | 'states' | 'gear' | 'lobby' | 'glide' | 'monsters' | 'roblox';

export interface RarityPalette {
  id: RarityId;
  name: string;
  tierLabel: string;
  rank: number;
  primaryName: string;
  secondaryName: string;
  primaryHex: string;
  secondaryHex: string;
  accentHex: string;
  deepCoreHex: string;
  midCoreHex: string;
  rimLightHex: string;
  glowHex: string;
  textHex: string;
  summary: string;
  animationNotes: string;
  skinGuidance: string;
  glowIntensity: number;
  zIndexLayers: number;
  weaponName: string;
  weaponConcept: string;
  aerisPrimarySkin: string;
  aerisSkinVariants: string[];
  vfxMotif: string;
  badgeShape: string;
}

export type VfxSourceMode = 'skin' | 'weapon' | 'combined';

export type AerisVfxSkillId = 'arcane_bolt' | 'aether_burst' | 'healing_bloom' | 'stellar_convergence';

export interface SkillDefinition {
  id: SkillId;
  name: string;
  category: string;
  shortDesc: string;
  inReferenceSheet: boolean;
  defaultCooldown: number;
  aerisSlot?: string;
}

export interface LayerDefinition {
  id: LayerId;
  name: string;
  zIndex: number;
  description: string;
  reusableRule: string;
  bakedInPng: boolean;
}

export interface TransparencyReport {
  width: number;
  height: number;
  hasAlphaChannel: boolean;
  transparentPercent: number;
  cornerAlphaValues: [number, number, number, number];
  maxCornerAlpha: number;
  opaqueEdgePixels: number;
  passed: boolean;
  byteSize: number;
}
