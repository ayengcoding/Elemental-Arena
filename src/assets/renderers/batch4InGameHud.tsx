import React from 'react';
import { AssetState } from '../../types/assets';
import { getButtonStatePalette } from './svgUtils';

/**
 * 3D-Sculpted & Volumetric Ability Icons (split light/shadow facets, specular highlights, glowing cores)
 */
function render3DSkillGlyph(
  id: string,
  uid: string,
  isMuted: boolean,
  isReady: boolean,
  isSelected: boolean
): React.ReactElement {
  const goldLight = isMuted ? '#64748B' : '#FEF08A';
  const goldMid = isMuted ? '#475569' : '#F59E0B';
  const goldDark = isMuted ? '#1E293B' : '#92400E';
  const steelLight = isMuted ? '#94A3B8' : '#F8FAFC';
  const steelShadow = isMuted ? '#475569' : '#94A3B8';
  const glowColor = isMuted
    ? '#475569'
    : isSelected
    ? '#38BDF8'
    : isReady
    ? '#FDE047'
    : '#C084FC';

  switch (id) {
    case 'skill_basic_attack':
      return (
        <g>
          <defs>
            <linearGradient id={`${uid}_swL`} x1="36" y1="92" x2="92" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={steelShadow} />
              <stop offset="50%" stopColor={steelLight} />
              <stop offset="100%" stopColor="#FFFFFF" />
            </linearGradient>
            <linearGradient id={`${uid}_swR`} x1="40" y1="96" x2="96" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="100%" stopColor={steelShadow} />
            </linearGradient>
          </defs>
          {/* Volumetric slash arc behind blade */}
          <path
            d="M32 70 C38 42 58 28 84 30 C64 38 48 52 40 76 Z"
            fill={glowColor}
            fillOpacity="0.28"
          />
          {/* Cast shadow */}
          <path d="M46 86 L92 40 L94 34 L88 36 L42 82 Z" fill="#05060C" fillOpacity="0.55" transform="translate(2 3)" />
          {/* Left lit blade bevel */}
          <polygon points="44,80 82,34 94,34 50,84" fill={`url(#${uid}_swL)`} />
          {/* Right shaded blade bevel */}
          <polygon points="50,84 94,34 94,46 54,88" fill={`url(#${uid}_swR)`} />
          {/* Blade spine highlight */}
          <line x1="48" y1="82" x2="91" y2="37" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.85" />
          {/* 3D Gold Crossguard */}
          <polygon points="34,68 42,64 62,84 58,92 48,86 38,76" fill={goldDark} />
          <polygon points="36,68 43,66 60,83 56,88" fill={goldMid} />
          <line x1="37" y1="68" x2="56" y2="85" stroke={goldLight} strokeWidth="1.8" strokeLinecap="round" />
          {/* Grip + Pommel */}
          <line x1="34" y1="94" x2="45" y2="83" stroke="#451A03" strokeWidth="6" strokeLinecap="round" />
          <circle cx="32" cy="96" r="5" fill={goldMid} stroke={goldLight} strokeWidth="1.2" />
          <circle cx="48" cy="80" r="3.5" fill={isMuted ? '#64748B' : '#38BDF8'} stroke="#FFFFFF" strokeWidth="0.8" />
        </g>
      );

    case 'skill_slot_1':
      return (
        <g>
          <defs>
            <radialGradient id={`${uid}_fl`} cx="50%" cy="62%" r="50%">
              <stop offset="0%" stopColor={isMuted ? '#CBD5E1' : '#FFFBEB'} />
              <stop offset="38%" stopColor={isMuted ? '#94A3B8' : '#FACC15'} />
              <stop offset="72%" stopColor={isMuted ? '#64748B' : '#F97316'} />
              <stop offset="100%" stopColor={isMuted ? '#334155' : '#B91C1C'} />
            </radialGradient>
          </defs>
          {/* Ambient ember glow */}
          <circle cx="64" cy="66" r="34" fill={isMuted ? '#475569' : '#F97316'} fillOpacity="0.22" />
          {/* Outer shaded flame tongue */}
          <path
            d="M64 22 C74 38 92 48 90 70 C89 85 78 96 64 96 C50 96 39 85 38 70 C37 54 48 45 53 34 C56 43 60 44 64 22 Z"
            fill={`url(#${uid}_fl)`}
            stroke={isMuted ? '#475569' : '#FDBA74'}
            strokeWidth="1.5"
          />
          {/* Right volumetric flame fold */}
          <path
            d="M66 36 C76 52 82 62 79 76 C77 86 71 92 64 94 C73 88 76 78 72 66 C69 56 64 50 66 36 Z"
            fill={isMuted ? '#334155' : '#9A3412'}
            fillOpacity="0.45"
          />
          {/* Inner incandescent core */}
          <path
            d="M64 52 C70 62 74 68 74 76 C74 84 69 90 64 90 C59 90 54 84 54 76 C54 68 59 61 64 52 Z"
            fill={isMuted ? '#CBD5E1' : '#FEF9C3'}
          />
          <circle cx="44" cy="40" r="2.8" fill={goldLight} />
          <circle cx="84" cy="38" r="2.2" fill={goldLight} />
          <circle cx="88" cy="56" r="1.8" fill={goldMid} />
        </g>
      );

    case 'skill_slot_2':
      return (
        <g>
          <defs>
            <linearGradient id={`${uid}_cr`} x1="28" y1="88" x2="96" y2="34" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={isMuted ? '#475569' : '#0284C7'} />
              <stop offset="55%" stopColor={isMuted ? '#94A3B8' : '#38BDF8'} />
              <stop offset="100%" stopColor="#FFFFFF" />
            </linearGradient>
          </defs>
          <ellipse cx="64" cy="64" rx="34" ry="30" fill={isMuted ? '#475569' : '#0EA5E9'} fillOpacity="0.18" />
          {/* 3D Shaded Crescent Wave */}
          <path
            d="M30 82 C36 46 66 28 98 42 C74 44 58 60 54 90 C44 88 36 86 30 82 Z"
            fill={`url(#${uid}_cr)`}
          />
          <path
            d="M36 80 C44 52 68 38 92 43 C70 48 56 62 52 86 Z"
            fill="#FFFFFF"
            fillOpacity="0.45"
          />
          {/* Energy Orb */}
          <circle cx="86" cy="46" r="9" fill={isMuted ? '#64748B' : '#38BDF8'} />
          <circle cx="84" cy="44" r="5" fill="#E0F2FE" />
          <circle cx="82" cy="42" r="2" fill="#FFFFFF" />
        </g>
      );

    case 'skill_slot_3':
      return (
        <g>
          <defs>
            <linearGradient id={`${uid}_dmTL`} x1="34" y1="30" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor={isMuted ? '#94A3B8' : '#C084FC'} />
            </linearGradient>
            <linearGradient id={`${uid}_dmTR`} x1="64" y1="30" x2="94" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={isMuted ? '#94A3B8' : '#E879F9'} />
              <stop offset="100%" stopColor={isMuted ? '#475569' : '#7E22CE'} />
            </linearGradient>
            <linearGradient id={`${uid}_dmBL`} x1="34" y1="64" x2="64" y2="98" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={isMuted ? '#64748B' : '#9333EA'} />
              <stop offset="100%" stopColor={isMuted ? '#334155' : '#4C1D95'} />
            </linearGradient>
            <linearGradient id={`${uid}_dmBR`} x1="64" y1="64" x2="94" y2="98" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={isMuted ? '#475569' : '#6B21A8'} />
              <stop offset="100%" stopColor="#1E1B4B" />
            </linearGradient>
          </defs>
          <circle cx="64" cy="64" r="34" fill={glowColor} fillOpacity="0.18" />
          {/* 4-Facet 3D Crystal */}
          <polygon points="64,24 32,64 64,64" fill={`url(#${uid}_dmTL)`} />
          <polygon points="64,24 96,64 64,64" fill={`url(#${uid}_dmTR)`} />
          <polygon points="32,64 64,104 64,64" fill={`url(#${uid}_dmBL)`} />
          <polygon points="96,64 64,104 64,64" fill={`url(#${uid}_dmBR)`} />
          {/* Inner Facet Table */}
          <polygon points="64,42 80,64 64,86 48,64" fill={isMuted ? '#94A3B8' : '#F5D0FE'} fillOpacity="0.45" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.2" />
          <circle cx="57" cy="52" r="3" fill="#FFFFFF" fillOpacity="0.8" />
        </g>
      );

    case 'skill_ultimate':
      return (
        <g>
          <defs>
            <radialGradient id={`${uid}_ult`} cx="50%" cy="45%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="35%" stopColor={goldLight} />
              <stop offset="80%" stopColor={goldMid} />
              <stop offset="100%" stopColor={goldDark} />
            </radialGradient>
          </defs>
          {/* Radiant Halo */}
          <circle cx="64" cy="64" r="38" fill={goldMid} fillOpacity="0.26" />
          {/* Shaded Bottom-Right Star Bevels */}
          <polygon
            points="64,20 74,48 104,48 80,66 90,96 64,78 38,96 48,66 24,48 54,48"
            fill={goldDark}
            transform="translate(1.5 2.5)"
          />
          {/* Main 3D Gold Star */}
          <polygon
            points="64,20 74,48 104,48 80,66 90,96 64,78 38,96 48,66 24,48 54,48"
            fill={`url(#${uid}_ult)`}
            stroke="#FFFBEB"
            strokeWidth="1.2"
          />
          {/* Top-Left Facet Sheen */}
          <polygon points="64,20 54,48 24,48 48,66 64,62" fill="#FFFFFF" fillOpacity="0.32" />
          {/* Center Jewel */}
          <circle cx="64" cy="62" r="12" fill={isMuted ? '#475569' : '#7C3AED'} stroke={goldLight} strokeWidth="2" />
          <circle cx="61" cy="59" r="4" fill="#FFFFFF" fillOpacity="0.85" />
        </g>
      );

    case 'skill_passive':
      return (
        <g>
          <circle cx="64" cy="64" r="28" fill={glowColor} fillOpacity="0.16" />
          <circle cx="64" cy="64" r="25" fill="none" stroke={goldMid} strokeWidth="3" strokeDasharray="10 5" />
          {/* 3D Octahedron Core */}
          <polygon points="64,38 42,64 64,64" fill={isMuted ? '#CBD5E1' : '#E0F2FE'} />
          <polygon points="64,38 86,64 64,64" fill={isMuted ? '#94A3B8' : '#38BDF8'} />
          <polygon points="42,64 64,90 64,64" fill={isMuted ? '#64748B' : '#0284C7'} />
          <polygon points="86,64 64,90 64,64" fill={isMuted ? '#334155' : '#1E3A8A'} />
          <circle cx="59" cy="54" r="2.5" fill="#FFFFFF" />
        </g>
      );

    case 'skill_dash':
      return (
        <g>
          <defs>
            <linearGradient id={`${uid}_ds`} x1="24" y1="64" x2="94" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={isMuted ? '#475569' : '#06B6D4'} stopOpacity="0.25" />
              <stop offset="60%" stopColor={isMuted ? '#94A3B8' : '#38BDF8'} />
              <stop offset="100%" stopColor="#FFFFFF" />
            </linearGradient>
          </defs>
          {/* Speed trails */}
          <path d="M22 44 H58 L50 51 H22 Z" fill={glowColor} fillOpacity="0.7" />
          <path d="M18 64 H54 L46 70 H18 Z" fill={glowColor} fillOpacity="0.9" />
          <path d="M22 84 H58 L50 77 H22 Z" fill={glowColor} fillOpacity="0.7" />
          {/* 3D Arrow Wedge */}
          <polygon points="46,42 96,64 66,64" fill="#FFFFFF" />
          <polygon points="46,86 96,64 66,64" fill={`url(#${uid}_ds)`} />
          <polygon points="46,42 66,64 46,86 56,64" fill={isMuted ? '#334155' : '#0369A1'} />
        </g>
      );

    case 'skill_special':
    default:
      return (
        <g>
          <defs>
            <linearGradient id={`${uid}_sp`} x1="42" y1="24" x2="84" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="45%" stopColor={goldLight} />
              <stop offset="100%" stopColor={goldMid} />
            </linearGradient>
          </defs>
          <circle cx="64" cy="64" r="32" fill={goldMid} fillOpacity="0.2" />
          {/* Shaded 3D Lightning */}
          <polygon points="72,22 40,66 60,66 52,104 88,58 66,58" fill={goldDark} transform="translate(2 3)" />
          <polygon points="72,22 40,66 60,66 52,104 88,58 66,58" fill={`url(#${uid}_sp)`} />
          <polygon points="72,22 40,66 60,66 66,58" fill="#FFFFFF" fillOpacity="0.55" />
        </g>
      );
  }
}

export function renderBatch4Asset(
  id: string,
  state: AssetState = 'default',
  uidPrefix = 'b4'
): React.ReactElement | null {
  const uid = `${uidPrefix}_${id}_${state}`.replace(/[^a-zA-Z0-9_]/g, '');

  // 11_InGame_Skills — 3D Sculpted Metallic Medallions (default / cooldown / disabled / ready / selected)
  if (
    id === 'skill_basic_attack' ||
    id === 'skill_slot_1' ||
    id === 'skill_slot_2' ||
    id === 'skill_slot_3' ||
    id === 'skill_ultimate' ||
    id === 'skill_passive' ||
    id === 'skill_dash' ||
    id === 'skill_special'
  ) {
    const isUltimate = id === 'skill_ultimate';
    const isPassive = id === 'skill_passive';
    const isCooldown = state === 'cooldown';
    const isDisabled = state === 'disabled';
    const isMuted = isCooldown || isDisabled;
    const isReady = state === 'ready' || state === 'hover' || state === 'pressed';
    const isSelected = state === 'selected';

    const rimStops = isDisabled
      ? ['#475569', '#334155', '#1E293B']
      : isCooldown
      ? ['#64748B', '#334155', '#1E293B']
      : isSelected
      ? ['#E0F2FE', '#38BDF8', '#0369A1']
      : isReady || isUltimate
      ? ['#FEF08A', '#F59E0B', '#78350F']
      : ['#E9D5FF', '#9333EA', '#3B0764'];

    const socketCore = isMuted
      ? ['#1E293B', '#090D16']
      : isSelected
      ? ['#1E3A8A', '#090D24']
      : isReady
      ? ['#4C1D95', '#130729']
      : ['#2E1065', '#0D061C'];

    const opacity = isDisabled ? 0.55 : isCooldown ? 0.85 : 1;

    return (
      <svg viewBox="0 0 128 128" fill="none">
        <defs>
          <linearGradient id={`${uid}_rim`} x1="16" y1="16" x2="112" y2="112" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={rimStops[0]} />
            <stop offset="48%" stopColor={rimStops[1]} />
            <stop offset="100%" stopColor={rimStops[2]} />
          </linearGradient>
          <linearGradient id={`${uid}_rimIn`} x1="108" y1="108" x2="20" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={rimStops[0]} stopOpacity="0.85" />
            <stop offset="50%" stopColor="#090B14" />
            <stop offset="100%" stopColor={rimStops[2]} />
          </linearGradient>
          <radialGradient id={`${uid}_bowl`} cx="50%" cy="42%" r="55%">
            <stop offset="0%" stopColor={socketCore[0]} />
            <stop offset="75%" stopColor={socketCore[1]} />
            <stop offset="100%" stopColor="#04050B" />
          </radialGradient>
          <linearGradient id={`${uid}_glass`} x1="64" y1="16" x2="64" y2="68" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g opacity={opacity}>
          {/* Ambient Cast Drop Shadow */}
          <ellipse cx="66" cy="70" rx="53" ry="52" fill="#020308" fillOpacity="0.68" />

          {/* Outer Active Halo */}
          {(isReady || isSelected || isUltimate) && !isMuted && (
            <circle
              cx="64"
              cy="64"
              r="59"
              fill="none"
              stroke={isSelected ? '#38BDF8' : '#FDE047'}
              strokeWidth="2.5"
              strokeOpacity="0.72"
              strokeDasharray={isPassive ? '9 5' : undefined}
            />
          )}

          {/* Outer 3D Sculpted Metallic Bezel */}
          <circle cx="64" cy="64" r="54" fill={`url(#${uid}_rim)`} />
          {/* Inner Bevel Step (gives 3D depth) */}
          <circle cx="64" cy="64" r="48" fill={`url(#${uid}_rimIn)`} />
          {/* Recessed Concave Socket */}
          <circle cx="64" cy="64" r="45" fill={`url(#${uid}_bowl)`} />

          {/* 4 Metallic Notch Studs for Ultimate/Selected */}
          {(isUltimate || isSelected || isReady) && (
            <g>
              <polygon points="64,7 69,14 64,19 59,14" fill={rimStops[0]} stroke="#78350F" strokeWidth="0.8" />
              <polygon points="64,121 69,114 64,109 59,114" fill={rimStops[1]} stroke="#451A03" strokeWidth="0.8" />
              <polygon points="7,64 14,59 19,64 14,69" fill={rimStops[0]} stroke="#78350F" strokeWidth="0.8" />
              <polygon points="121,64 114,59 109,64 114,69" fill={rimStops[1]} stroke="#451A03" strokeWidth="0.8" />
            </g>
          )}

          {/* 3D Volumetric Ability Glyph */}
          {render3DSkillGlyph(id, uid, isMuted, isReady, isSelected)}

          {/* Curved Glass Specular Dome Highlight */}
          <path
            d="M25 56 C27 32 45 20 64 20 C83 20 101 32 103 56 C88 45 40 45 25 56 Z"
            fill={`url(#${uid}_glass)`}
          />
          {/* Rim Catchlight Arc */}
          <path
            d="M26 38 A48 48 0 0 1 98 30"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.48"
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          {/* Cooldown Sweep Overlay */}
          {isCooldown && (
            <g>
              <path d="M64 19 A45 45 0 1 1 22 80 L64 64 Z" fill="#03050C" fillOpacity="0.68" />
              <line x1="64" y1="64" x2="64" y2="19" stroke="#94A3B8" strokeWidth="1.8" />
              <line x1="64" y1="64" x2="22" y2="80" stroke="#94A3B8" strokeWidth="1.8" />
            </g>
          )}
        </g>
      </svg>
    );
  }

  switch (id) {
    // 09_InGame_PlayerHUD — 3D Sculpted Metallic Armor Frames & Glassy Energy Bars
    case 'hud_player_avatar_frame':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <defs>
            <linearGradient id={`${uid}_gf`} x1="12" y1="12" x2="116" y2="116" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="38%" stopColor="#F59E0B" />
              <stop offset="72%" stopColor="#92400E" />
              <stop offset="100%" stopColor="#FBBF24" />
            </linearGradient>
            <linearGradient id={`${uid}_ob`} x1="110" y1="110" x2="18" y2="18" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3B0764" />
              <stop offset="50%" stopColor="#1E1B4B" />
              <stop offset="100%" stopColor="#6D28D9" />
            </linearGradient>
          </defs>
          {/* Cast Shadow */}
          <circle cx="66" cy="67" r="57" fill="none" stroke="#020308" strokeOpacity="0.7" strokeWidth="12" />
          {/* Sculpted Obsidian & Gold Bevel Ring */}
          <circle cx="64" cy="64" r="56" fill="none" stroke={`url(#${uid}_gf)`} strokeWidth="9" />
          <circle cx="64" cy="64" r="51" fill="none" stroke={`url(#${uid}_ob)`} strokeWidth="5.5" />
          <circle cx="64" cy="64" r="47.5" fill="none" stroke="#FDE047" strokeOpacity="0.75" strokeWidth="1.5" />
          {/* Top-left Specular Rim Arc */}
          <path d="M22 36 A54 54 0 0 1 98 22" fill="none" stroke="#FFFFFF" strokeOpacity="0.75" strokeWidth="2" strokeLinecap="round" />
          {/* 3D Crest Gems */}
          <polygon points="64,3 71,12 64,20 57,12" fill="#FDE047" stroke="#78350F" strokeWidth="1.2" />
          <polygon points="64,5 68,12 64,17 60,12" fill="#38BDF8" />
          <polygon points="6,64 14,58 19,64 14,70" fill="#F59E0B" stroke="#FEF08A" strokeWidth="1" />
          <polygon points="122,64 114,58 109,64 114,70" fill="#F59E0B" stroke="#FEF08A" strokeWidth="1" />
        </svg>
      );

    case 'hud_player_level_badge':
      return (
        <svg viewBox="0 0 64 64" fill="none">
          <defs>
            <linearGradient id={`${uid}_lb`} x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
            <radialGradient id={`${uid}_lc`} cx="50%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#4C1D95" />
              <stop offset="100%" stopColor="#090617" />
            </radialGradient>
          </defs>
          <circle cx="33" cy="34" r="26" fill="#020308" fillOpacity="0.7" />
          <polygon points="32,6 54,18 54,46 32,58 10,46 10,18" fill={`url(#${uid}_lb)`} />
          <polygon points="32,11 49,21 49,43 32,53 15,43 15,21" fill={`url(#${uid}_lc)`} />
          <path d="M16 22 L32 12 L48 22" fill="none" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'hud_hp_bar_bg':
      return (
        <svg viewBox="0 0 320 32" fill="none">
          <defs>
            <linearGradient id={`${uid}_hpf`} x1="0" y1="0" x2="0" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#64748B" />
              <stop offset="22%" stopColor="#334155" />
              <stop offset="80%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
            <linearGradient id={`${uid}_hpt`} x1="0" y1="4" x2="0" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#02040A" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
          </defs>
          {/* Cast Shadow */}
          <path d="M10 4 H316 L306 30 H4 Z" fill="#020308" fillOpacity="0.7" transform="translate(0 2)" />
          {/* Sculpted Chamfered Steel Housing */}
          <path d="M10 2 H316 L306 28 H4 Z" fill={`url(#${uid}_hpf)`} />
          {/* Top Gold Catchlight */}
          <line x1="12" y1="3" x2="314" y2="3" stroke="#E2E8F0" strokeOpacity="0.7" strokeWidth="1.2" />
          {/* Recessed Inner Trough */}
          <path d="M13 6 H308 L301 24 H8 Z" fill={`url(#${uid}_hpt)`} stroke="#1E293B" strokeWidth="1" />
        </svg>
      );

    case 'hud_hp_bar_fill':
      return (
        <svg viewBox="0 0 308 20" fill="none">
          <defs>
            <linearGradient id={`${uid}_hpv`} x1="0" y1="0" x2="0" y2="20" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#A7F3D0" />
              <stop offset="25%" stopColor="#10B981" />
              <stop offset="75%" stopColor="#059669" />
              <stop offset="100%" stopColor="#064E3B" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="308" height="20" rx="4" fill={`url(#${uid}_hpv)`} />
          {/* 3D Liquid Glass Top Reflection */}
          <rect x="2" y="2" width="304" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.45" />
          {/* Bottom bounce light */}
          <rect x="4" y="16" width="300" height="2" rx="1" fill="#6EE7B7" fillOpacity="0.45" />
          {/* Notched Segment Dividers */}
          {[62, 124, 186, 248].map((x) => (
            <line key={x} x1={x} y1="2" x2={x} y2="18" stroke="#064E3B" strokeOpacity="0.45" strokeWidth="1.5" />
          ))}
        </svg>
      );

    case 'hud_mana_bar_bg':
      return (
        <svg viewBox="0 0 320 24" fill="none">
          <defs>
            <linearGradient id={`${uid}_mpf`} x1="0" y1="0" x2="0" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="50%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
          </defs>
          <path d="M8 2 H316 L308 22 H4 Z" fill={`url(#${uid}_mpf)`} />
          <line x1="10" y1="3" x2="313" y2="3" stroke="#93C5FD" strokeOpacity="0.5" strokeWidth="1" />
          <path d="M11 5 H310 L304 19 H7 Z" fill="#040814" />
        </svg>
      );

    case 'hud_mana_bar_fill':
      return (
        <svg viewBox="0 0 308 14" fill="none">
          <defs>
            <linearGradient id={`${uid}_mpv`} x1="0" y1="0" x2="0" y2="14" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="30%" stopColor="#38BDF8" />
              <stop offset="80%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#0C4A6E" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="308" height="14" rx="3" fill={`url(#${uid}_mpv)`} />
          <rect x="2" y="1.5" width="304" height="3.5" rx="1.5" fill="#FFFFFF" fillOpacity="0.5" />
        </svg>
      );

    case 'hud_player_name_bg':
      return (
        <svg viewBox="0 0 240 36" fill="none">
          <defs>
            <linearGradient id={`${uid}_pnb`} x1="0" y1="0" x2="0" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3B1578" />
              <stop offset="50%" stopColor="#160B2E" />
              <stop offset="100%" stopColor="#090714" />
            </linearGradient>
          </defs>
          <path d="M8 3 H224 L237 18 L224 33 H8 L2 18 Z" fill="#020308" fillOpacity="0.6" transform="translate(0 2)" />
          <path d="M8 2 H224 L237 18 L224 34 H8 L2 18 Z" fill={`url(#${uid}_pnb)`} stroke="#9D4EDD" strokeWidth="1.5" />
          <line x1="12" y1="4" x2="220" y2="4" stroke="#E9D5FF" strokeOpacity="0.4" strokeWidth="1" />
        </svg>
      );

    case 'hud_kda_bg':
      return (
        <svg viewBox="0 0 220 48" fill="none">
          <defs>
            <linearGradient id={`${uid}_kda`} x1="0" y1="0" x2="0" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="25%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#090D1A" />
            </linearGradient>
          </defs>
          <rect x="3" y="4" width="214" height="42" rx="9" fill="#020308" fillOpacity="0.65" />
          <rect x="3" y="2" width="214" height="42" rx="9" fill={`url(#${uid}_kda)`} stroke="#6D28D9" strokeWidth="1.5" />
          <rect x="6" y="5" width="208" height="36" rx="7" fill="#090B16" fillOpacity="0.88" />
          <line x1="12" y1="3.5" x2="208" y2="3.5" stroke="#C77DFF" strokeOpacity="0.4" strokeWidth="1" />
          <line x1="74" y1="10" x2="74" y2="36" stroke="#4C1D95" strokeWidth="1.5" />
          <line x1="146" y1="10" x2="146" y2="36" stroke="#4C1D95" strokeWidth="1.5" />
        </svg>
      );

    case 'hud_respawn_timer_bg':
      return (
        <svg viewBox="0 0 180 64" fill="none">
          <defs>
            <linearGradient id={`${uid}_rsp`} x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7F1D1D" />
              <stop offset="50%" stopColor="#2A0810" />
              <stop offset="100%" stopColor="#140409" />
            </linearGradient>
          </defs>
          <rect x="4" y="5" width="172" height="56" rx="12" fill="#020308" fillOpacity="0.7" />
          <rect x="4" y="3" width="172" height="56" rx="12" fill={`url(#${uid}_rsp)`} stroke="#F87171" strokeWidth="2.2" />
          <line x1="18" y1="5" x2="162" y2="5" stroke="#FECDD3" strokeOpacity="0.55" strokeWidth="1.2" />
        </svg>
      );

    // 10_InGame_Joystick — 3D Sculpted Orbital Pad & Domed Thumbstick Sphere
    case 'joystick_outer_ring':
      return (
        <svg viewBox="0 0 256 256" fill="none">
          <defs>
            <radialGradient id={`${uid}_jp`} cx="50%" cy="50%" r="52%">
              <stop offset="45%" stopColor="#090B16" stopOpacity="0.4" />
              <stop offset="85%" stopColor="#1E103D" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#070512" stopOpacity="0.88" />
            </radialGradient>
            <linearGradient id={`${uid}_jr`} x1="28" y1="28" x2="228" y2="228" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E9D5FF" />
              <stop offset="45%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#1E103D" />
            </linearGradient>
          </defs>
          {/* Outer Cast Ring Shadow */}
          <circle cx="130" cy="132" r="116" fill="#020308" fillOpacity="0.5" />
          {/* Orbital Recessed Well */}
          <circle cx="128" cy="128" r="114" fill={`url(#${uid}_jp)`} />
          {/* 3D Beveled Collar */}
          <circle cx="128" cy="128" r="112" fill="none" stroke={`url(#${uid}_jr)`} strokeWidth="7" />
          <circle cx="128" cy="128" r="105" fill="none" stroke="#090714" strokeWidth="3" />
          <circle cx="128" cy="128" r="82" fill="none" stroke="#9D4EDD" strokeWidth="1.5" strokeOpacity="0.32" strokeDasharray="10 8" />
          {/* 3D Cardinal Wedges */}
          <polygon points="128,16 138,34 128,30 118,34" fill="#FDE047" />
          <polygon points="128,240 138,222 128,226 118,222" fill="#C77DFF" />
          <polygon points="16,128 34,118 30,128 34,138" fill="#C77DFF" />
          <polygon points="240,128 222,118 226,128 222,138" fill="#C77DFF" />
        </svg>
      );

    case 'joystick_inner_handle':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <defs>
            <linearGradient id={`${uid}_jc`} x1="18" y1="18" x2="110" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="45%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
            <radialGradient id={`${uid}_jd`} cx="38%" cy="32%" r="62%">
              <stop offset="0%" stopColor="#F3E8FF" />
              <stop offset="28%" stopColor="#A855F7" />
              <stop offset="72%" stopColor="#4C1D95" />
              <stop offset="100%" stopColor="#1A0636" />
            </radialGradient>
          </defs>
          {/* Drop Shadow */}
          <circle cx="67" cy="70" r="50" fill="#020308" fillOpacity="0.65" />
          {/* 3D Gold Collar */}
          <circle cx="64" cy="64" r="50" fill={`url(#${uid}_jc)`} />
          <circle cx="64" cy="64" r="44" fill="#1E0B3B" />
          {/* 3D Domed Sphere */}
          <circle cx="64" cy="64" r="41" fill={`url(#${uid}_jd)`} />
          {/* Glossy Sphere Specular Spot */}
          <ellipse cx="50" cy="44" rx="16" ry="9" transform="rotate(-24 50 44)" fill="#FFFFFF" fillOpacity="0.45" />
          {/* Glowing Inner Core */}
          <circle cx="64" cy="64" r="11" fill="#FDE047" fillOpacity="0.88" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      );

    case 'joystick_directional_indicator':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <defs>
            <linearGradient id={`${uid}_jdi`} x1="64" y1="10" x2="64" y2="88" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#B45309" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <polygon points="64,10 36,48 54,48 54,86 64,86" fill="#FEF08A" />
          <polygon points="64,10 92,48 74,48 74,86 64,86" fill={`url(#${uid}_jdi)`} />
        </svg>
      );

    case 'joystick_movement_bg':
      return (
        <svg viewBox="0 0 280 280" fill="none">
          <radialGradient id={`${uid}_jm`} cx="50%" cy="50%" r="50%">
            <stop offset="40%" stopColor="#1E103D" stopOpacity="0.05" />
            <stop offset="90%" stopColor="#0B0D18" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#5B21B6" stopOpacity="0.5" />
          </radialGradient>
          <circle cx="140" cy="140" r="130" fill={`url(#${uid}_jm)`} stroke="#7C3AED" strokeOpacity="0.45" strokeWidth="2" />
        </svg>
      );

    case 'joystick_sprint_btn': {
      const p = getButtonStatePalette(state, 'cyan');
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <defs>
            <linearGradient id={`${uid}_spr`} x1="16" y1="16" x2="80" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="50%" stopColor={p.stroke} />
              <stop offset="100%" stopColor="#083344" />
            </linearGradient>
          </defs>
          <g opacity={p.opacity} transform={`translate(0 ${p.offsetY})`}>
            <circle cx="50" cy="51" r="41" fill="#020308" fillOpacity="0.65" />
            <circle cx="48" cy="48" r="41" fill={`url(#${uid}_spr)`} />
            <circle cx="48" cy="48" r="35" fill={p.fillBottom} />
            <path d="M20 40 C24 22 40 16 48 16 C56 16 72 22 76 40 C62 32 34 32 20 40 Z" fill="#FFFFFF" fillOpacity="0.22" />
            <path d="M30 62 L46 36 H58 L48 52 H66 L44 72 L50 56 H30 Z" fill="#FFFFFF" />
          </g>
        </svg>
      );
    }

    case 'joystick_autorun_btn': {
      const p = getButtonStatePalette(state, state === 'selected' ? 'primary-gold' : 'navy');
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <defs>
            <linearGradient id={`${uid}_ar`} x1="16" y1="16" x2="80" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={p.accent} />
              <stop offset="50%" stopColor={p.stroke} />
              <stop offset="100%" stopColor="#090714" />
            </linearGradient>
          </defs>
          <g opacity={p.opacity} transform={`translate(0 ${p.offsetY})`}>
            <circle cx="50" cy="51" r="41" fill="#020308" fillOpacity="0.65" />
            <circle cx="48" cy="48" r="41" fill={`url(#${uid}_ar)`} />
            <circle cx="48" cy="48" r="35" fill={p.fillBottom} />
            <path d="M20 40 C24 22 40 16 48 16 C56 16 72 22 76 40 C62 32 34 32 20 40 Z" fill="#FFFFFF" fillOpacity="0.2" />
            <path d="M34 55 L48 28 L62 55 M40 45 H56" stroke={p.accent} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M33 65 H63" stroke={p.stroke} strokeWidth="4" strokeLinecap="round" />
          </g>
        </svg>
      );
    }

    // 12_InGame_Items — 3D Glass Alchemy Flasks, Embossed Shield, Glowing Portal & Beveled Slots
    case 'item_health_potion':
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <defs>
            <linearGradient id={`${uid}_hpr`} x1="12" y1="12" x2="84" y2="84" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FECDD3" />
              <stop offset="50%" stopColor="#E11D48" />
              <stop offset="100%" stopColor="#4C0519" />
            </linearGradient>
            <radialGradient id={`${uid}_hpl`} cx="40%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#FCA5A5" />
              <stop offset="50%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#7F1D1D" />
            </radialGradient>
          </defs>
          <circle cx="50" cy="50" r="42" fill="#020308" fillOpacity="0.65" />
          <circle cx="48" cy="48" r="42" fill={`url(#${uid}_hpr)`} />
          <circle cx="48" cy="48" r="37" fill="#180712" />
          {/* Cork & Gold Collar */}
          <rect x="42" y="16" width="12" height="9" rx="2" fill="#D97706" stroke="#FEF08A" strokeWidth="1" />
          <rect x="39" y="24" width="18" height="5" rx="2" fill="#FBBF24" />
          {/* 3D Flask Body */}
          <path d="M40 29 H56 L66 47 C68 62 60 75 48 75 C36 75 28 62 30 47 Z" fill={`url(#${uid}_hpl)`} stroke="#FECDD3" strokeWidth="1.5" />
          {/* Glass Specular Curve */}
          <path d="M35 48 C34 57 38 65 42 68" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="3" strokeLinecap="round" />
          <path d="M48 45 V61 M40 53 H56" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'item_mana_potion':
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <defs>
            <linearGradient id={`${uid}_mpr`} x1="12" y1="12" x2="84" y2="84" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="50%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#082F49" />
            </linearGradient>
            <radialGradient id={`${uid}_mpl`} cx="40%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="45%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#075985" />
            </radialGradient>
          </defs>
          <circle cx="50" cy="50" r="42" fill="#020308" fillOpacity="0.65" />
          <circle cx="48" cy="48" r="42" fill={`url(#${uid}_mpr)`} />
          <circle cx="48" cy="48" r="37" fill="#071324" />
          <rect x="42" y="16" width="12" height="9" rx="2" fill="#D97706" stroke="#FEF08A" strokeWidth="1" />
          <rect x="39" y="24" width="18" height="5" rx="2" fill="#FBBF24" />
          <path d="M40 29 H56 L66 47 C68 62 60 75 48 75 C36 75 28 62 30 47 Z" fill={`url(#${uid}_mpl)`} stroke="#E0F2FE" strokeWidth="1.5" />
          <path d="M35 48 C34 57 38 65 42 68" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="3" strokeLinecap="round" />
          <polygon points="48,43 56,54 48,65 40,54" fill="#FFFFFF" fillOpacity="0.85" />
        </svg>
      );

    case 'item_shield':
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <defs>
            <linearGradient id={`${uid}_shr`} x1="12" y1="12" x2="84" y2="84" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#DDD6FE" />
              <stop offset="50%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#1E1B4B" />
            </linearGradient>
          </defs>
          <circle cx="50" cy="50" r="42" fill="#020308" fillOpacity="0.65" />
          <circle cx="48" cy="48" r="42" fill={`url(#${uid}_shr)`} />
          <circle cx="48" cy="48" r="37" fill="#12142B" />
          {/* 3D Split-Facet Kite Shield */}
          <path d="M48 20 L72 30 V50 C72 64 61 74 48 78 V20 Z" fill="#4C1D95" />
          <path d="M48 20 L24 30 V50 C24 64 35 74 48 78 V20 Z" fill="#7C3AED" />
          <path d="M48 20 L72 30 V50 C72 64 61 74 48 78 C35 74 24 64 24 50 V30 Z" fill="none" stroke="#FBBF24" strokeWidth="3" />
          <circle cx="48" cy="48" r="7" fill="#FDE047" stroke="#78350F" strokeWidth="1.5" />
        </svg>
      );

    case 'item_healing':
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <defs>
            <linearGradient id={`${uid}_hlr`} x1="12" y1="12" x2="84" y2="84" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#A7F3D0" />
              <stop offset="50%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#022C22" />
            </linearGradient>
          </defs>
          <circle cx="50" cy="50" r="42" fill="#020308" fillOpacity="0.65" />
          <circle cx="48" cy="48" r="42" fill={`url(#${uid}_hlr)`} />
          <circle cx="48" cy="48" r="37" fill="#052017" />
          <path d="M42 26 H54 V42 H70 V54 H54 V70 H42 V54 H26 V42 H42 Z" fill="#047857" transform="translate(2 2)" />
          <path d="M42 26 H54 V42 H70 V54 H54 V70 H42 V54 H26 V42 H42 Z" fill="#34D399" stroke="#ECFDF5" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );

    case 'item_recall':
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <defs>
            <linearGradient id={`${uid}_rcr`} x1="12" y1="12" x2="84" y2="84" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#A5F3FC" />
              <stop offset="50%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#083344" />
            </linearGradient>
          </defs>
          <circle cx="50" cy="50" r="42" fill="#020308" fillOpacity="0.65" />
          <circle cx="48" cy="48" r="42" fill={`url(#${uid}_rcr)`} />
          <circle cx="48" cy="48" r="37" fill="#071B2C" />
          <ellipse cx="48" cy="64" rx="24" ry="9" fill="#0891B2" fillOpacity="0.4" stroke="#67E8F9" strokeWidth="2.5" />
          <path d="M48 60 V26 M35 39 L48 23 L61 39" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'item_battle_spell':
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <defs>
            <linearGradient id={`${uid}_bsr`} x1="12" y1="12" x2="84" y2="84" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
          </defs>
          <circle cx="50" cy="50" r="42" fill="#020308" fillOpacity="0.65" />
          <circle cx="48" cy="48" r="42" fill={`url(#${uid}_bsr)`} />
          <circle cx="48" cy="48" r="37" fill="#1F0B3B" />
          <polygon points="52,20 30,52 47,52 41,76 66,42 49,42" fill="#92400E" transform="translate(2 2)" />
          <polygon points="52,20 30,52 47,52 41,76 66,42 49,42" fill="#FDE047" stroke="#FFFFFF" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );

    case 'item_equipment_slot':
      return (
        <svg viewBox="0 0 88 88" fill="none">
          <defs>
            <linearGradient id={`${uid}_eqs`} x1="6" y1="6" x2="82" y2="82" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6D28D9" />
              <stop offset="50%" stopColor="#312E81" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
          </defs>
          <rect x="6" y="7" width="76" height="76" rx="12" fill="#020308" fillOpacity="0.65" />
          <rect x="6" y="5" width="76" height="76" rx="12" fill={`url(#${uid}_eqs)`} />
          <rect x="11" y="10" width="66" height="66" rx="8" fill="#080A14" stroke="#1E1B4B" strokeWidth="1.5" />
        </svg>
      );

    case 'item_equipment_frame':
      return (
        <svg viewBox="0 0 88 88" fill="none">
          <defs>
            <linearGradient id={`${uid}_eqf`} x1="6" y1="6" x2="82" y2="82" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
          </defs>
          <rect x="6" y="6" width="76" height="76" rx="12" fill="none" stroke={`url(#${uid}_eqf)`} strokeWidth="4.5" />
          <polygon points="44,1 51,8 44,15 37,8" fill="#FDE047" stroke="#78350F" strokeWidth="1" />
        </svg>
      );

    case 'item_quantity_bg':
      return (
        <svg viewBox="0 0 40 28" fill="none">
          <rect x="2" y="2" width="36" height="24" rx="6" fill="#130A29" stroke="#C084FC" strokeWidth="1.8" />
          <line x1="6" y1="4" x2="34" y2="4" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1" />
        </svg>
      );

    // 13_InGame_Minimap — 3D Gold-Obsidian Compass Housing & Shaded Arena Relief
    case 'minimap_circular_frame':
      return (
        <svg viewBox="0 0 256 256" fill="none">
          <defs>
            <linearGradient id={`${uid}_mmg`} x1="20" y1="20" x2="236" y2="236" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="35%" stopColor="#D97706" />
              <stop offset="70%" stopColor="#4C1D95" />
              <stop offset="100%" stopColor="#FBBF24" />
            </linearGradient>
            <linearGradient id={`${uid}_mmo`} x1="220" y1="220" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2E1065" />
              <stop offset="100%" stopColor="#090714" />
            </linearGradient>
          </defs>
          <circle cx="130" cy="132" r="120" fill="none" stroke="#020308" strokeOpacity="0.7" strokeWidth="16" />
          <circle cx="128" cy="128" r="118" fill="none" stroke={`url(#${uid}_mmg)`} strokeWidth="12" />
          <circle cx="128" cy="128" r="111" fill="none" stroke={`url(#${uid}_mmo)`} strokeWidth="6" />
          <circle cx="128" cy="128" r="107.5" fill="none" stroke="#FDE047" strokeOpacity="0.6" strokeWidth="1.5" />
          <path d="M44 54 A118 118 0 0 1 198 36" fill="none" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="2.2" strokeLinecap="round" />
          {/* 3D Cardinal Jewels */}
          <polygon points="128,2 138,14 128,24 118,14" fill="#FDE047" stroke="#78350F" strokeWidth="1.5" />
          <polygon points="128,254 138,242 128,232 118,242" fill="#F59E0B" stroke="#78350F" strokeWidth="1.5" />
          <polygon points="2,128 14,118 24,128 14,138" fill="#C084FC" stroke="#3B0764" strokeWidth="1.5" />
          <polygon points="254,128 242,118 232,128 242,138" fill="#C084FC" stroke="#3B0764" strokeWidth="1.5" />
        </svg>
      );

    case 'minimap_bg':
      return (
        <svg viewBox="0 0 220 220" fill="none">
          <defs>
            <radialGradient id={`${uid}_mbg`} cx="45%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#1B2342" />
              <stop offset="70%" stopColor="#0E1326" />
              <stop offset="100%" stopColor="#060914" />
            </radialGradient>
          </defs>
          <circle cx="110" cy="110" r="106" fill={`url(#${uid}_mbg)`} />
          {/* Jungle Terrain Elevation Patches */}
          <ellipse cx="68" cy="96" rx="22" ry="18" fill="#16213E" stroke="#2D3B66" strokeWidth="1" />
          <ellipse cx="152" cy="124" rx="22" ry="18" fill="#16213E" stroke="#2D3B66" strokeWidth="1" />
          {/* 3-Lane Shaded Stone Roads */}
          <path d="M36 184 V44 C36 39 40 36 45 36 H184" stroke="#1E1B4B" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M36 184 V44 C36 39 40 36 45 36 H184" stroke="#4338CA" strokeOpacity="0.65" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M184 36 V176 C184 181 180 184 175 184 H36" stroke="#1E1B4B" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M184 36 V176 C184 181 180 184 175 184 H36" stroke="#4338CA" strokeOpacity="0.65" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="36" y1="184" x2="184" y2="36" stroke="#1E1B4B" strokeWidth="15" strokeLinecap="round" />
          <line x1="36" y1="184" x2="184" y2="36" stroke="#5B21B6" strokeOpacity="0.7" strokeWidth="9" strokeLinecap="round" />
          {/* Luminous Elemental River */}
          <path d="M40 40 Q110 110 180 180" stroke="#0891B2" strokeOpacity="0.55" strokeWidth="18" strokeLinecap="round" />
          <path d="M40 40 Q110 110 180 180" stroke="#67E8F9" strokeOpacity="0.45" strokeWidth="6" strokeLinecap="round" />
          {/* Base Platforms */}
          <circle cx="38" cy="182" r="18" fill="#1D4ED8" fillOpacity="0.45" stroke="#60A5FA" strokeWidth="1.5" />
          <circle cx="182" cy="38" r="18" fill="#DC2626" fillOpacity="0.45" stroke="#F87171" strokeWidth="1.5" />
        </svg>
      );

    case 'minimap_marker_player':
      return (
        <svg viewBox="0 0 48 48" fill="none">
          <circle cx="25" cy="26" r="17" fill="#020308" fillOpacity="0.65" />
          <circle cx="24" cy="24" r="16" fill="#D97706" stroke="#FEF08A" strokeWidth="3" />
          <polygon points="24,10 32,27 24,22 16,27" fill="#FFFFFF" />
        </svg>
      );

    case 'minimap_marker_ally':
      return (
        <svg viewBox="0 0 40 40" fill="none">
          <circle cx="21" cy="21" r="14" fill="#020308" fillOpacity="0.6" />
          <circle cx="20" cy="20" r="13" fill="#2563EB" stroke="#BAE6FD" strokeWidth="2.5" />
          <circle cx="16" cy="16" r="4" fill="#FFFFFF" fillOpacity="0.65" />
        </svg>
      );

    case 'minimap_marker_enemy':
      return (
        <svg viewBox="0 0 40 40" fill="none">
          <circle cx="21" cy="21" r="14" fill="#020308" fillOpacity="0.6" />
          <circle cx="20" cy="20" r="13" fill="#DC2626" stroke="#FECDD3" strokeWidth="2.5" />
          <circle cx="16" cy="16" r="4" fill="#FFFFFF" fillOpacity="0.65" />
        </svg>
      );

    case 'minimap_marker_objective':
      return (
        <svg viewBox="0 0 48 48" fill="none">
          <polygon points="24,6 40,24 24,42 8,24" fill="#D97706" stroke="#FEF08A" strokeWidth="2.5" />
          <polygon points="24,6 24,24 8,24" fill="#FEF08A" fillOpacity="0.6" />
          <circle cx="24" cy="24" r="5" fill="#FFFFFF" />
        </svg>
      );

    case 'minimap_marker_base':
      return (
        <svg viewBox="0 0 48 48" fill="none">
          <polygon points="24,6 42,18 36,40 12,40 6,18" fill="#6D28D9" stroke="#E9D5FF" strokeWidth="2.5" />
          <polygon points="24,14 32,24 24,34 16,24" fill="#FDE047" />
        </svg>
      );

    case 'minimap_marker_tower':
      return (
        <svg viewBox="0 0 40 40" fill="none">
          <rect x="10" y="10" width="20" height="20" rx="5" fill="#0E7490" stroke="#67E8F9" strokeWidth="2.5" />
          <circle cx="20" cy="20" r="4.5" fill="#FFFFFF" />
        </svg>
      );

    case 'minimap_ping_indicator':
      return (
        <svg viewBox="0 0 64 64" fill="none">
          <circle cx="32" cy="32" r="24" fill="#38BDF8" fillOpacity="0.14" stroke="#38BDF8" strokeWidth="3" />
          <circle cx="32" cy="32" r="14" fill="none" stroke="#BAE6FD" strokeWidth="2.2" />
          <circle cx="32" cy="32" r="5" fill="#FFFFFF" />
        </svg>
      );

    case 'minimap_danger_warning':
      return (
        <svg viewBox="0 0 64 64" fill="none">
          <polygon points="32,8 56,52 8,52" fill="#991B1B" stroke="#F87171" strokeWidth="3" strokeLinejoin="round" />
          <line x1="32" y1="24" x2="32" y2="38" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <circle cx="32" cy="45" r="2.5" fill="#FFFFFF" />
        </svg>
      );

    case 'minimap_expand_btn': {
      const p = getButtonStatePalette(state, 'navy');
      return (
        <svg viewBox="0 0 56 56" fill="none">
          <rect x="5" y="6" width="48" height="48" rx="10" fill="#020308" fillOpacity="0.65" />
          <rect x="4" y="4" width="48" height="48" rx="10" fill={p.fillTop} stroke={p.stroke} strokeWidth="2.2" />
          <line x1="10" y1="6" x2="46" y2="6" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1" />
          <path d="M18 24 V18 H24 M32 18 H38 V24 M18 32 V38 H24 M38 32 V38 H32" stroke={p.accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    }

    // 14_InGame_Indicators — Volumetric Combat Rings & Beveled Unit Bars
    case 'target_selection_ring':
      return (
        <svg viewBox="0 0 192 192" fill="none">
          <circle cx="96" cy="96" r="82" fill="#EF4444" fillOpacity="0.08" stroke="#EF4444" strokeWidth="5" strokeDasharray="24 12" />
          <circle cx="96" cy="96" r="70" fill="none" stroke="#FCA5A5" strokeWidth="2" strokeOpacity="0.85" />
          <polygon points="96,4 105,19 87,19" fill="#FCA5A5" />
          <polygon points="96,188 105,173 87,173" fill="#FCA5A5" />
          <polygon points="4,96 19,87 19,105" fill="#FCA5A5" />
          <polygon points="188,96 173,87 173,105" fill="#FCA5A5" />
        </svg>
      );

    case 'enemy_hp_bar_frame':
      return (
        <svg viewBox="0 0 180 24" fill="none">
          <rect x="2" y="3" width="176" height="20" rx="5" fill="#020308" fillOpacity="0.65" />
          <rect x="2" y="1" width="176" height="20" rx="5" fill="#1F080E" stroke="#F87171" strokeWidth="2" />
          <rect x="5" y="4" width="122" height="14" rx="3" fill="#EF4444" />
          <rect x="6" y="5" width="120" height="4" rx="2" fill="#FECACA" fillOpacity="0.55" />
        </svg>
      );

    case 'ally_hp_bar_frame':
      return (
        <svg viewBox="0 0 180 24" fill="none">
          <rect x="2" y="3" width="176" height="20" rx="5" fill="#020308" fillOpacity="0.65" />
          <rect x="2" y="1" width="176" height="20" rx="5" fill="#07192D" stroke="#38BDF8" strokeWidth="2" />
          <rect x="5" y="4" width="142" height="14" rx="3" fill="#10B981" />
          <rect x="6" y="5" width="140" height="4" rx="2" fill="#D1FAE5" fillOpacity="0.55" />
        </svg>
      );

    case 'attack_range_circle':
      return (
        <svg viewBox="0 0 256 256" fill="none">
          <radialGradient id={`${uid}_arc`} cx="50%" cy="50%" r="50%">
            <stop offset="65%" stopColor="#7C3AED" stopOpacity="0" />
            <stop offset="100%" stopColor="#C084FC" stopOpacity="0.24" />
          </radialGradient>
          <circle cx="128" cy="128" r="118" fill={`url(#${uid}_arc)`} stroke="#C77DFF" strokeWidth="2.5" strokeDasharray="12 10" />
          <circle cx="128" cy="128" r="108" fill="none" stroke="#E9D5FF" strokeWidth="1" strokeOpacity="0.45" />
        </svg>
      );

    case 'skill_targeting_indicator':
      return (
        <svg viewBox="0 0 192 192" fill="none">
          <radialGradient id={`${uid}_sti`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.32" />
          </radialGradient>
          <circle cx="96" cy="96" r="78" fill={`url(#${uid}_sti)`} stroke="#38BDF8" strokeWidth="3" />
          <circle cx="96" cy="96" r="24" fill="none" stroke="#E0F2FE" strokeWidth="2" />
          <line x1="96" y1="8" x2="96" y2="36" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="96" y1="156" x2="96" y2="184" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="8" y1="96" x2="36" y2="96" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="156" y1="96" x2="184" y2="96" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'directional_aim_indicator':
      return (
        <svg viewBox="0 0 120 260" fill="none">
          <defs>
            <linearGradient id={`${uid}_aim`} x1="60" y1="250" x2="60" y2="16" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          <path d="M36 250 L36 68 L18 68 L60 12 L102 68 L84 68 L84 250 Z" fill={`url(#${uid}_aim)`} stroke="#E0F2FE" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );

    case 'combat_warning_marker':
      return (
        <svg viewBox="0 0 80 80" fill="none">
          <polygon points="40,8 72,66 8,66" fill="#7F1D1D" stroke="#FBBF24" strokeWidth="3.5" strokeLinejoin="round" />
          <line x1="40" y1="26" x2="40" y2="46" stroke="#FEF08A" strokeWidth="5" strokeLinecap="round" />
          <circle cx="40" cy="56" r="3.5" fill="#FEF08A" />
        </svg>
      );

    case 'combat_hit_indicator':
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <path d="M48 8 L56 34 L84 22 L64 46 L90 58 L60 62 L68 88 L46 66 L24 84 L34 56 L8 46 L36 38 L22 14 L44 32 Z" fill="#F97316" stroke="#FEF08A" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );

    case 'damage_indicator_bg':
      return (
        <svg viewBox="0 0 120 44" fill="none">
          <rect x="3" y="4" width="114" height="38" rx="8" fill="#020308" fillOpacity="0.6" />
          <rect x="3" y="2" width="114" height="38" rx="8" fill="#4C0A15" stroke="#F87171" strokeWidth="2" />
          <line x1="10" y1="4" x2="110" y2="4" stroke="#FECDD3" strokeOpacity="0.45" strokeWidth="1" />
        </svg>
      );

    case 'low_health_warning':
      return (
        <svg viewBox="0 0 320 180" fill="none">
          <defs>
            <radialGradient id={`${uid}_lh`} cx="50%" cy="50%" r="60%">
              <stop offset="55%" stopColor="#DC2626" stopOpacity="0" />
              <stop offset="100%" stopColor="#DC2626" stopOpacity="0.58" />
            </radialGradient>
          </defs>
          <rect x="2" y="2" width="316" height="176" rx="16" fill={`url(#${uid}_lh)`} stroke="#EF4444" strokeWidth="3" strokeOpacity="0.7" />
        </svg>
      );

    default:
      return null;
  }
}
