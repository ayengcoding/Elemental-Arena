import React, { useMemo } from 'react';
import {
  buildEmptyFrameSvgMarkup,
  buildPortraitFrameSvgMarkup,
  buildRarityBadgeSvgMarkup,
  buildSkillSvgMarkup,
  buildStandaloneGlyphSvgMarkup,
  buildTierDividerSvgMarkup,
  buildWeaponSvgMarkup,
} from '../assets/raritySvg';
import { BackdropId, LayerId, RarityId, SkillId } from '../types/rarity';

export function getBackdropClass(backdrop: BackdropId): string {
  switch (backdrop) {
    case 'checker-dark':
      return 'bg-checker-dark';
    case 'checker-light':
      return 'bg-checker-light';
    case 'arena-violet':
      return 'bg-arena-violet';
    case 'solid-dark':
      return 'bg-[#09080f]';
    case 'solid-light':
      return 'bg-[#f4f2f8]';
    case 'alpha-mask':
      return 'bg-[#1a1a1f]';
  }
}

interface SvgPreviewProps {
  markup: string;
  size?: number | string;
  height?: number | string;
  className?: string;
  alphaMask?: boolean;
  label: string;
}

/** Renders pre-scoped pure SVG markup using Blob URL in an <img> for clean isolation, crisp scaling, and true browser alpha compositing */
export const SafeSvgCanvas: React.FC<SvgPreviewProps> = ({
  markup,
  size = 128,
  height,
  className = '',
  alphaMask = false,
  label,
}) => {
  // Use data URI encoded SVG for instant synchronous paint with zero objectURL leak
  const dataUri = useMemo(
    () => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`,
    [markup]
  );

  return (
    <img
      src={dataUri}
      alt={label}
      draggable={false}
      width={typeof size === 'number' ? size : undefined}
      height={typeof (height ?? size) === 'number' ? (height ?? size) : undefined}
      className={`select-none object-contain ${className}`}
      style={{
        width: size,
        height: height ?? size,
        filter: alphaMask ? 'brightness(0) invert(1) contrast(1.8)' : undefined,
      }}
    />
  );
};

interface RarityIconProps {
  rarity: RarityId;
  skill: SkillId;
  uid: string;
  size?: number;
  layers?: Partial<Record<LayerId, boolean>>;
  evolvedGlyph?: boolean;
  animated?: boolean;
  alphaMask?: boolean;
  className?: string;
}

export const RarityIcon: React.FC<RarityIconProps> = ({
  rarity,
  skill,
  uid,
  size = 128,
  layers,
  evolvedGlyph = true,
  animated = true,
  alphaMask = false,
  className = '',
}) => {
  const showOuterGlow = layers?.outerGlow !== false;
  const showFrame = layers?.frame !== false;
  const showOrnaments = layers?.ornaments !== false;
  const showArtwork = layers?.artwork !== false;
  const showParticles = layers?.particles !== false;
  const showHover = layers?.hover === true;
  const showSelection = layers?.selection === true;

  const isMultiAnimated = animated && !alphaMask && rarity !== 'default';

  const compositeMarkup = useMemo(
    () =>
      isMultiAnimated
        ? ''
        : buildSkillSvgMarkup({ rarity, skill, uid, layers, evolvedGlyph, animated: false }),
    [isMultiAnimated, rarity, skill, uid, layers, evolvedGlyph]
  );

  const glowMarkup = useMemo(
    () =>
      isMultiAnimated && showOuterGlow
        ? buildSkillSvgMarkup({
            rarity,
            skill,
            uid: `${uid}-g`,
            layers: { outerGlow: true, frame: false, ornaments: false, artwork: false, particles: false },
            evolvedGlyph,
          })
        : '',
    [isMultiAnimated, showOuterGlow, rarity, skill, uid, evolvedGlyph]
  );

  const frameArtworkMarkup = useMemo(
    () =>
      isMultiAnimated && (showFrame || showArtwork || showHover || showSelection)
        ? buildSkillSvgMarkup({
            rarity,
            skill,
            uid: `${uid}-fa`,
            layers: {
              outerGlow: false,
              frame: showFrame,
              ornaments: false,
              artwork: showArtwork,
              particles: false,
              hover: showHover,
              selection: showSelection,
            },
            evolvedGlyph,
          })
        : '',
    [isMultiAnimated, showFrame, showArtwork, showHover, showSelection, rarity, skill, uid, evolvedGlyph]
  );

  const ornamentsMarkup = useMemo(
    () =>
      isMultiAnimated && showOrnaments
        ? buildSkillSvgMarkup({
            rarity,
            skill,
            uid: `${uid}-o`,
            layers: { outerGlow: false, frame: false, ornaments: true, artwork: false, particles: false },
            evolvedGlyph,
          })
        : '',
    [isMultiAnimated, showOrnaments, rarity, skill, uid, evolvedGlyph]
  );

  const particlesMarkup = useMemo(
    () =>
      isMultiAnimated && showParticles
        ? buildSkillSvgMarkup({
            rarity,
            skill,
            uid: `${uid}-p`,
            layers: { outerGlow: false, frame: false, ornaments: false, artwork: false, particles: true },
            evolvedGlyph,
          })
        : '',
    [isMultiAnimated, showParticles, rarity, skill, uid, evolvedGlyph]
  );

  const spinOrnaments =
    rarity === 'elite' ||
    (rarity === 'legendary' && skill !== 'aegis' && skill !== 'lunar' && skill !== 'nova') ||
    (rarity === 'mythic' && skill !== 'aegis');

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      {!isMultiAnimated ? (
        <SafeSvgCanvas
          markup={compositeMarkup}
          size={size}
          alphaMask={alphaMask}
          label={`${rarity} ${skill} skill icon`}
        />
      ) : (
        <>
          {glowMarkup && (
            <div className="ea-anim-glow pointer-events-none absolute inset-0 flex items-center justify-center">
              <SafeSvgCanvas markup={glowMarkup} size={size} label="" />
            </div>
          )}
          {frameArtworkMarkup && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <SafeSvgCanvas markup={frameArtworkMarkup} size={size} label={`${rarity} ${skill} skill icon`} />
            </div>
          )}
          {ornamentsMarkup && (
            <div
              className={`pointer-events-none absolute inset-0 flex items-center justify-center ${
                spinOrnaments ? (rarity === 'mythic' ? 'ea-anim-spin-fast' : 'ea-anim-spin') : ''
              }`}
            >
              <SafeSvgCanvas markup={ornamentsMarkup} size={size} label="" />
            </div>
          )}
          {particlesMarkup && (
            <div className="ea-anim-sparkle pointer-events-none absolute inset-0 flex items-center justify-center">
              <SafeSvgCanvas markup={particlesMarkup} size={size} label="" />
            </div>
          )}
        </>
      )}

      {/* Live diagonal light sweep overlay for Legendary & Mythic */}
      {animated && !alphaMask && showFrame && (rarity === 'legendary' || rarity === 'mythic') && (
        <div
          className="pointer-events-none absolute inset-[20%] rounded-full overflow-hidden"
          aria-hidden="true"
        >
          <div
            className="ea-anim-sweep absolute -inset-y-6 w-1/2"
            style={{
              background:
                rarity === 'legendary'
                  ? 'linear-gradient(90deg, transparent, rgba(255, 251, 214, 0.55), transparent)'
                  : 'linear-gradient(90deg, transparent, rgba(255, 218, 244, 0.55), transparent)',
            }}
          />
        </div>
      )}
    </div>
  );
};

export const EmptyFrameIcon: React.FC<{
  rarity: RarityId;
  uid: string;
  size?: number;
  animated?: boolean;
  alphaMask?: boolean;
}> = ({ rarity, uid, size = 128, animated = true, alphaMask = false }) => {
  const markup = useMemo(
    () => buildEmptyFrameSvgMarkup(rarity, uid, animated),
    [rarity, uid, animated]
  );
  return <SafeSvgCanvas markup={markup} size={size} alphaMask={alphaMask} label={`${rarity} empty frame`} />;
};

export const StandaloneGlyphIcon: React.FC<{
  skill: SkillId;
  uid: string;
  size?: number;
  color?: string;
  alphaMask?: boolean;
}> = ({ skill, uid, size = 80, color = '#FFFFFF', alphaMask = false }) => {
  const markup = useMemo(
    () => buildStandaloneGlyphSvgMarkup(skill, uid, color),
    [skill, uid, color]
  );
  return <SafeSvgCanvas markup={markup} size={size} alphaMask={alphaMask} label={`${skill} standalone glyph`} />;
};

export const TierDivider: React.FC<{ rarity: RarityId; uid: string; width?: number | string }> = ({
  rarity,
  uid,
  width = '100%',
}) => {
  const markup = useMemo(() => buildTierDividerSvgMarkup(rarity, uid), [rarity, uid]);
  return (
    <SafeSvgCanvas
      markup={markup}
      size={width}
      height={24}
      label={`${rarity} divider`}
      className="max-w-[200px]"
    />
  );
};

export const WeaponIcon: React.FC<{
  rarity: RarityId;
  uid: string;
  size?: number;
  alphaMask?: boolean;
}> = ({ rarity, uid, size = 148, alphaMask = false }) => {
  const markup = useMemo(() => buildWeaponSvgMarkup(rarity, uid), [rarity, uid]);
  return <SafeSvgCanvas markup={markup} size={size} alphaMask={alphaMask} label={`Aeris ${rarity} weapon`} />;
};

export const RarityBadgeIcon: React.FC<{
  rarity: RarityId;
  uid: string;
  size?: number;
  alphaMask?: boolean;
}> = ({ rarity, uid, size = 72, alphaMask = false }) => {
  const markup = useMemo(() => buildRarityBadgeSvgMarkup(rarity, uid), [rarity, uid]);
  return <SafeSvgCanvas markup={markup} size={size} alphaMask={alphaMask} label={`${rarity} crest badge`} />;
};

export const PortraitFrameIcon: React.FC<{
  rarity: RarityId;
  uid: string;
  width?: number;
  height?: number;
  alphaMask?: boolean;
}> = ({ rarity, uid, width = 180, height = 240, alphaMask = false }) => {
  const markup = useMemo(() => buildPortraitFrameSvgMarkup(rarity, uid), [rarity, uid]);
  return (
    <SafeSvgCanvas
      markup={markup}
      size={width}
      height={height}
      alphaMask={alphaMask}
      label={`${rarity} 3:4 portrait frame`}
    />
  );
};
