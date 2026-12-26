import { LayerDefinition, LayerId, RarityId, RarityPalette, SkillDefinition, SkillStateId } from '../types/rarity';

export const RARITY_ORDER: RarityId[] = ['default', 'elite', 'epic', 'legendary', 'mythic'];

export const RARITIES: Record<RarityId, RarityPalette> = {
  default: {
    id: 'default',
    name: 'Default',
    tierLabel: 'Basic Tier',
    rank: 1,
    primaryName: 'Lavender',
    secondaryName: 'Purple',
    primaryHex: '#C4B5FD',
    secondaryHex: '#7C3AED',
    accentHex: '#EDE9FE',
    deepCoreHex: '#5B39A8',
    midCoreHex: '#8E6AE0',
    rimLightHex: '#F3EEFF',
    glowHex: '#A78BFA',
    textHex: '#ECE8FF',
    summary: 'Clean lavender-purple silhouette with a thin crisp border, soft top-left specular gloss, and minimal ambient glow.',
    animationNotes: 'Subtle hover scale (1.03×) and soft rim brighten. No continuous idle particles.',
    skinGuidance: 'Base outfit (Front / Side / Back), basic accessories, preserved original Aeris silhouette.',
    glowIntensity: 0.28,
    zIndexLayers: 3,
    weaponName: 'Apprentice Staff',
    weaponConcept: 'Turned dark wood staff capped with a simple luminous lavender orb inside curved prongs.',
    aerisPrimarySkin: 'Base Outfit',
    aerisSkinVariants: ['Base Model (Default)'],
    vfxMotif: 'Clean lavender orb bolt with light spark trail',
    badgeShape: 'Faceted Lavender Diamond',
  },
  elite: {
    id: 'elite',
    name: 'Elite',
    tierLabel: 'Enhanced Tier',
    rank: 2,
    primaryName: 'Cyan',
    secondaryName: 'Blue',
    primaryHex: '#38BDF8',
    secondaryHex: '#2563EB',
    accentHex: '#BAE6FD',
    deepCoreHex: '#1D3399',
    midCoreHex: '#3672E8',
    rimLightHex: '#E0F7FF',
    glowHex: '#38BDF8',
    textHex: '#67E8F9',
    summary: 'Refined azure core encircled by four segmented cyan energy arcs and a subtle luminous outer rim.',
    animationNotes: 'Slow segmented ring rotation (18s loop) with gentle hover luminosity boost.',
    skinGuidance: 'Improved tailoring, scholar/academy accessories, refined trim & geometric accents.',
    glowIntensity: 0.52,
    zIndexLayers: 4,
    weaponName: "Scholar's Rod",
    weaponConcept: 'Gold-trimmed azure rod topped with a faceted cyan prism crystal inside ornate collars.',
    aerisPrimarySkin: 'Arcane Scholar',
    aerisSkinVariants: ['Arcane Scholar', 'Academy Uniform'],
    vfxMotif: 'Refined cyan-blue glyphs & crisp star-shard burst',
    badgeShape: 'Cyan Star-Cut Diamond',
  },
  epic: {
    id: 'epic',
    name: 'Epic',
    tierLabel: 'Special Tier',
    rank: 3,
    primaryName: 'Violet',
    secondaryName: 'Magenta',
    primaryHex: '#C084FC',
    secondaryHex: '#9333EA',
    accentHex: '#F5D0FE',
    deepCoreHex: '#43147A',
    midCoreHex: '#9B2AE8',
    rimLightHex: '#FBE8FF',
    glowHex: '#D946EF',
    textHex: '#D8B4FE',
    summary: 'Double concentric violet-magenta framing anchored by four cardinal diamond star studs and floating crystal shards.',
    animationNotes: 'Breathing magenta rim glow (3.4s) with subtle sparkle drift and crisp specular sheen.',
    skinGuidance: 'Distinctive themed costume, ornate coat tails, and magical floral/elemental effects.',
    glowIntensity: 0.72,
    zIndexLayers: 5,
    weaponName: 'Bloom Scepter',
    weaponConcept: 'Crystalline violet-orchid lotus blossom scepter with radiating translucent petal blades.',
    aerisPrimarySkin: 'Blossom Enchantress',
    aerisSkinVariants: ['Battle Sorceress', 'Elementalist', 'Blossom Enchantress'],
    vfxMotif: 'Blooming pink-violet petals, crystal shards & glowing sigils',
    badgeShape: 'Ornate 4-Point Violet Star',
  },
  legendary: {
    id: 'legendary',
    name: 'Legendary',
    tierLabel: 'Premium Tier',
    rank: 4,
    primaryName: 'Gold',
    secondaryName: 'Amber',
    primaryHex: '#FACC15',
    secondaryHex: '#D97706',
    accentHex: '#FEF9C3',
    deepCoreHex: '#8F4808',
    midCoreHex: '#D98A14',
    rimLightHex: '#FFFCE0',
    glowHex: '#F59E0B',
    textHex: '#FDE047',
    summary: 'Multi-layered metallic gold frame with sculpted cardinal stars, sweeping light ribbons, golden sparkles, and celestial ornaments.',
    animationNotes: 'Periodic diagonal light sweep (4.2s), orbital ribbon rotation, and soft golden sparkle twinkle.',
    skinGuidance: 'Celestial robes, halo/crescent backpiece, custom golden aura, and high-detail skill VFX/SFX.',
    glowIntensity: 0.88,
    zIndexLayers: 6,
    weaponName: 'Lunar Crescent',
    weaponConcept: 'Sculpted golden crescent moon cradling a suspended violet-gold celestial orb with star finials.',
    aerisPrimarySkin: 'Celestial Oracle',
    aerisSkinVariants: ['Celestial Oracle', 'Lunar Empress'],
    vfxMotif: 'Golden crescent waves, sunlit starlight flares & halo rings',
    badgeShape: 'Sculpted Gold Crown',
  },
  mythic: {
    id: 'mythic',
    name: 'Mythic',
    tierLabel: 'Exclusive Tier',
    rank: 5,
    primaryName: 'Pink',
    secondaryName: 'Radiant Violet',
    primaryHex: '#F472B6',
    secondaryHex: '#A855F7',
    accentHex: '#FDE2F3',
    deepCoreHex: '#2E0F54',
    midCoreHex: '#86198F',
    rimLightHex: '#FFF1F7',
    glowHex: '#E879F9',
    textHex: '#F9A8D4',
    summary: 'Luminous cosmic nebula core wrapped in interlocking pink-to-gold energy rings, radiant violet corona, and signature star motes.',
    animationNotes: 'Counter-rotating tilted energy rings, shifting cosmic shimmer, and special acquisition shockwave burst.',
    skinGuidance: 'Signature royal cosmic gown, exclusive aura, custom idle/cast animations, and unique voice lines.',
    glowIntensity: 1.0,
    zIndexLayers: 7,
    weaponName: 'Astral Nexus',
    weaponConcept: 'Transcendent rose-gold and nebula-violet scepter crowned with interlocking glowing astral rings.',
    aerisPrimarySkin: 'Astral Sovereign',
    aerisSkinVariants: ['Eclipse Ritual', 'Astral Sovereign'],
    vfxMotif: 'Sky-splitting astral beams, dual cosmic rings & nebula pillars',
    badgeShape: 'Radiant Pink Royal Crown',
  },
};

export const AERIS_EXTRA_SKINS: Array<{ name: string; tag: string; note: string; accent: string }> = [
  { name: 'Summer Breeze', tag: 'Event', note: 'Sunhat, resort attire & seafoam water-aether particles.', accent: '#38BDF8' },
  { name: 'Festive Yukata', tag: 'Event', note: 'Ceremonial silk yukata with floating lantern sparks.', accent: '#F472B6' },
  { name: 'Winter Cantata', tag: 'Seasonal', note: 'Fur-trimmed frost cape with crystalline snow runes.', accent: '#93C5FD' },
  { name: 'Blossom Spirit', tag: 'Limited', note: 'Sakura spirit robes trailing glowing pink petals.', accent: '#F9A8D4' },
  { name: 'Void Archmage', tag: 'Special', note: 'Eclipse sovereign regalia with deep abyssal halo.', accent: '#A855F7' },
];

export const AERIS_VFX_SKILLS: Array<{
  id: 'arcane_bolt' | 'aether_burst' | 'healing_bloom' | 'stellar_convergence';
  slotLabel: string;
  name: string;
  shortDesc: string;
}> = [
  { id: 'arcane_bolt', slotLabel: 'Normal Attack', name: 'Arcane Bolt', shortDesc: 'Focused diagonal bolt trailing luminous motes.' },
  { id: 'aether_burst', slotLabel: 'Skill 1', name: 'Aether Burst', shortDesc: 'Vertical energy pillar erupting from an arcane ring.' },
  { id: 'healing_bloom', slotLabel: 'Skill 2', name: 'Healing Bloom', shortDesc: 'Radiant multi-petal lotus radiating restorative waves.' },
  { id: 'stellar_convergence', slotLabel: 'Ultimate', name: 'Stellar Convergence', shortDesc: 'Celestial beam striking concentric star circles.' },
];

export const SKILLS: SkillDefinition[] = [
  {
    id: 'starbolt',
    name: 'Arcane Bolt',
    category: 'Attack',
    aerisSlot: 'Normal Attack',
    shortDesc: 'Diagonal arcane projectile with twin motion streaks.',
    inReferenceSheet: true,
    defaultCooldown: 4,
  },
  {
    id: 'aegis',
    name: 'Aegis Ward',
    category: 'Defense',
    aerisSlot: 'Barrier',
    shortDesc: 'Heraldic barrier shield protecting Aeris and allies.',
    inReferenceSheet: true,
    defaultCooldown: 8,
  },
  {
    id: 'lunar',
    name: 'Aether Burst',
    category: 'Elemental',
    aerisSlot: 'Skill 1',
    shortDesc: 'Celestial crescent and radiant downward energy rays.',
    inReferenceSheet: true,
    defaultCooldown: 10,
  },
  {
    id: 'vital',
    name: 'Healing Bloom',
    category: 'Healing',
    aerisSlot: 'Skill 2',
    shortDesc: 'Restorative astral lotus emitting gentle life sparks.',
    inReferenceSheet: false,
    defaultCooldown: 12,
  },
  {
    id: 'dash',
    name: 'Astral Dash',
    category: 'Movement',
    aerisSlot: 'Passive / Mobility',
    shortDesc: 'Rapid phase-step chevron trailing luminous motion lines.',
    inReferenceSheet: false,
    defaultCooldown: 6,
  },
  {
    id: 'nova',
    name: 'Stellar Convergence',
    category: 'Ultimate',
    aerisSlot: 'Ultimate',
    shortDesc: 'Supernova core concentrating multi-axis star rays.',
    inReferenceSheet: false,
    defaultCooldown: 24,
  },
];

export const LAYER_DEFINITIONS: LayerDefinition[] = [
  {
    id: 'outerGlow',
    name: 'Outer Glow',
    zIndex: 1,
    description: 'Soft radial ambient aura fading organically to 0% alpha.',
    reusableRule: 'Shared per rarity tier. Never clipped to a rectangular box.',
    bakedInPng: true,
  },
  {
    id: 'frame',
    name: 'Rarity Frame',
    zIndex: 2,
    description: 'Translucent inner orb, crisp rim bevel, and tier-specific base rings.',
    reusableRule: 'Shared empty frame reused by every skill, item, and artifact.',
    bakedInPng: true,
  },
  {
    id: 'artwork',
    name: 'Central Artwork',
    zIndex: 3,
    description: 'Independent high-contrast skill symbol centered with safe padding.',
    reusableRule: 'One transparent illustration reused across all five frames.',
    bakedInPng: true,
  },
  {
    id: 'ornaments',
    name: 'Decorative Ornaments',
    zIndex: 4,
    description: 'Segmented arcs, cardinal stars, crystal shards, wings, and orbital rings.',
    reusableRule: 'Separable layer so rings and wings can animate independently.',
    bakedInPng: true,
  },
  {
    id: 'particles',
    name: 'Particle Effects',
    zIndex: 5,
    description: 'Floating 4-point sparkles, star motes, and ethereal diamond flecks.',
    reusableRule: 'Optional static layer or replaced with ParticleEmitter/UI tweens.',
    bakedInPng: true,
  },
  {
    id: 'hover',
    name: 'Hover Highlight',
    zIndex: 6,
    description: 'Top-left diagonal specular sheen and animated light-sweep mask.',
    reusableRule: 'Driven by MouseEnter/MouseLeave UIGradient offset in Roblox.',
    bakedInPng: false,
  },
  {
    id: 'selection',
    name: 'Selection Indicator',
    zIndex: 7,
    description: 'Crisp outer corner reticles and luminous active ring around chosen slots.',
    reusableRule: 'Toggled dynamically as a separate UI overlay on active selection.',
    bakedInPng: false,
  },
];

export const DEFAULT_LAYER_VISIBILITY: Record<LayerId, boolean> = {
  outerGlow: true,
  frame: true,
  ornaments: true,
  artwork: true,
  particles: true,
  selection: false,
  hover: false,
};

export const SKILL_STATES: Array<{
  id: SkillStateId;
  label: string;
  implementation: 'PNG + Native UI' | 'Native Roblox UI' | 'Layered PNG';
  note: string;
}> = [
  { id: 'normal', label: 'Normal', implementation: 'Layered PNG', note: 'Baseline idle presentation at full legibility.' },
  { id: 'hover', label: 'Hover', implementation: 'PNG + Native UI', note: '1.05× scale tween with bright diagonal sheen sweep.' },
  { id: 'selected', label: 'Selected', implementation: 'PNG + Native UI', note: 'Active outer corner brackets and brightened rim glow.' },
  { id: 'equipped', label: 'Equipped', implementation: 'PNG + Native UI', note: 'Persistent subtle diamond check marker on bottom rim.' },
  { id: 'cooldown', label: 'Cooldown', implementation: 'Native Roblox UI', note: 'Dimmed radial sweep and numeric countdown — never baked.' },
  { id: 'disabled', label: 'Disabled', implementation: 'Native Roblox UI', note: 'Desaturated image tint at 0.45 alpha when unavailable.' },
  { id: 'unlocked', label: 'Unlocked', implementation: 'PNG + Native UI', note: 'Crisp full-saturation artwork ready for hotbar equip.' },
  { id: 'locked', label: 'Locked', implementation: 'Native Roblox UI', note: 'Obscured inner tint with centered crisp padlock overlay.' },
];

export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function hexToRobloxColor3(hex: string): string {
  const { r, g, b } = hexToRgb(hex);
  return `Color3.fromRGB(${r}, ${g}, ${b})`;
}

export function hexToRgbString(hex: string): string {
  const { r, g, b } = hexToRgb(hex);
  return `${r}, ${g}, ${b}`;
}
