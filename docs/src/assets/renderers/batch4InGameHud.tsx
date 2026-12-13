import React from 'react';
import { AssetState } from '../../types/assets';
import { getButtonStatePalette } from './svgUtils';

function renderSkillGlyph(id: string, strokeColor: string, accentColor: string): React.ReactElement {
  switch (id) {
    case 'skill_basic_attack':
      return (
        <g>
          <path d="M40 88 L88 40 M72 36 L92 36 L92 56" stroke={strokeColor} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M36 74 L54 92" stroke={accentColor} strokeWidth="5" strokeLinecap="round" />
        </g>
      );
    case 'skill_slot_1':
      return (
        <g>
          <path d="M64 28 C76 44 86 54 86 68 C86 81 76 92 64 92 C52 92 42 81 42 68 C42 56 52 48 56 38 C59 46 62 48 64 28 Z" fill={accentColor} fillOpacity="0.3" stroke={strokeColor} strokeWidth="4" />
        </g>
      );
    case 'skill_slot_2':
      return (
        <g>
          <path d="M32 78 C46 42 74 34 94 46 C76 54 66 68 62 90" stroke={strokeColor} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="88" cy="48" r="7" fill={accentColor} />
        </g>
      );
    case 'skill_slot_3':
      return (
        <g>
          <polygon points="64,26 96,64 64,102 32,64" fill={accentColor} fillOpacity="0.25" stroke={strokeColor} strokeWidth="4" />
          <circle cx="64" cy="64" r="10" fill={accentColor} />
        </g>
      );
    case 'skill_ultimate':
      return (
        <g>
          <polygon points="64,22 74,48 102,48 80,66 88,94 64,77 40,94 48,66 26,48 54,48" fill={accentColor} fillOpacity="0.35" stroke={strokeColor} strokeWidth="3.5" strokeLinejoin="round" />
          <circle cx="64" cy="62" r="10" fill={accentColor} />
        </g>
      );
    case 'skill_passive':
      return (
        <g>
          <circle cx="64" cy="64" r="24" fill="none" stroke={strokeColor} strokeWidth="3.5" strokeDasharray="8 5" />
          <polygon points="64,44 80,64 64,84 48,64" fill={accentColor} fillOpacity="0.45" stroke={strokeColor} strokeWidth="2.5" />
        </g>
      );
    case 'skill_dash':
      return (
        <g>
          <path d="M28 64 H78 M62 44 L84 64 L62 84" stroke={strokeColor} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="24" y1="48" x2="48" y2="48" stroke={accentColor} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="24" y1="80" x2="48" y2="80" stroke={accentColor} strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );
    case 'skill_special':
    default:
      return (
        <g>
          <polygon points="70,24 42,66 62,66 54,102 86,58 64,58" fill={accentColor} fillOpacity="0.4" stroke={strokeColor} strokeWidth="3.5" strokeLinejoin="round" />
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

  // 11_InGame_Skills (all 8 circular skills with 5 states: default, cooldown, disabled, ready, selected)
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

    const stateVisual = {
      default: {
        bg: '#190E38',
        ring: isUltimate ? '#F59E0B' : '#9D4EDD',
        glyph: '#FFFFFF',
        accent: isUltimate ? '#FDE047' : '#C77DFF',
        opacity: 1,
      },
      cooldown: {
        bg: '#0B0D18',
        ring: '#475569',
        glyph: '#64748B',
        accent: '#475569',
        opacity: 0.72,
      },
      disabled: {
        bg: '#0E0F18',
        ring: '#334155',
        glyph: '#475569',
        accent: '#334155',
        opacity: 0.48,
      },
      ready: {
        bg: '#2D1259',
        ring: '#FBBF24',
        glyph: '#FFFFFF',
        accent: '#FDE047',
        opacity: 1,
      },
      selected: {
        bg: '#4C1D95',
        ring: '#38BDF8',
        glyph: '#FFFFFF',
        accent: '#BAE6FD',
        opacity: 1,
      },
    }[state === 'hover' || state === 'pressed' ? 'ready' : state];

    return (
      <svg viewBox="0 0 128 128" fill="none">
        <g opacity={stateVisual.opacity}>
          {/* Outer subtle ring for ready/selected/ultimate */}
          {(state === 'ready' || state === 'selected' || isUltimate) && (
            <circle
              cx="64"
              cy="64"
              r="58"
              fill="none"
              stroke={state === 'selected' ? '#38BDF8' : '#FDE047'}
              strokeWidth="2.5"
              strokeOpacity="0.7"
              strokeDasharray={isPassive ? '8 6' : undefined}
            />
          )}
          <circle
            cx="64"
            cy="64"
            r="50"
            fill={stateVisual.bg}
            stroke={stateVisual.ring}
            strokeWidth={isUltimate ? '4.5' : '3.5'}
          />
          <circle
            cx="64"
            cy="64"
            r="43"
            fill="none"
            stroke={stateVisual.accent}
            strokeOpacity="0.28"
            strokeWidth="1.2"
          />
          {renderSkillGlyph(id, stateVisual.glyph, stateVisual.accent)}
          {state === 'cooldown' && (
            <path
              d="M64 14 A50 50 0 1 1 20 88 L64 64 Z"
              fill="#05060C"
              fillOpacity="0.58"
            />
          )}
        </g>
      </svg>
    );
  }

  switch (id) {
    // 09_InGame_PlayerHUD
    case 'hud_player_avatar_frame':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <circle cx="64" cy="64" r="54" fill="none" stroke="#160B2E" strokeWidth="10" />
          <circle cx="64" cy="64" r="54" fill="none" stroke="#F59E0B" strokeWidth="3.5" />
          <circle cx="64" cy="64" r="47" fill="none" stroke="#C77DFF" strokeOpacity="0.65" strokeWidth="1.5" />
        </svg>
      );

    case 'hud_player_level_badge':
      return (
        <svg viewBox="0 0 64 64" fill="none">
          <circle cx="32" cy="32" r="24" fill="#1A0B33" stroke="#FBBF24" strokeWidth="3" />
          <circle cx="32" cy="32" r="18" fill="none" stroke="#9D4EDD" strokeWidth="1.2" />
        </svg>
      );

    case 'hud_hp_bar_bg':
      return (
        <svg viewBox="0 0 320 32" fill="none">
          <rect x="2" y="2" width="316" height="28" rx="8" fill="#0B0D18" fillOpacity="0.92" stroke="#312E81" strokeWidth="2" />
        </svg>
      );

    case 'hud_hp_bar_fill':
      return (
        <svg viewBox="0 0 308 20" fill="none">
          <defs>
            <linearGradient id={`${uid}_hp`} x1="0" y1="0" x2="308" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="100%" stopColor="#34D399" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="308" height="20" rx="5" fill={`url(#${uid}_hp)`} />
          <rect x="2" y="2" width="304" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.28" />
        </svg>
      );

    case 'hud_mana_bar_bg':
      return (
        <svg viewBox="0 0 320 24" fill="none">
          <rect x="2" y="2" width="316" height="20" rx="6" fill="#0B0D18" fillOpacity="0.92" stroke="#1E3A8A" strokeWidth="1.8" />
        </svg>
      );

    case 'hud_mana_bar_fill':
      return (
        <svg viewBox="0 0 308 14" fill="none">
          <defs>
            <linearGradient id={`${uid}_mp`} x1="0" y1="0" x2="308" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="308" height="14" rx="4" fill={`url(#${uid}_mp)`} />
        </svg>
      );

    case 'hud_player_name_bg':
      return (
        <svg viewBox="0 0 240 36" fill="none">
          <path d="M8 4 H224 L236 18 L224 32 H8 L2 18 Z" fill="#121528" fillOpacity="0.86" stroke="#6D28D9" strokeWidth="1.5" />
        </svg>
      );

    case 'hud_kda_bg':
      return (
        <svg viewBox="0 0 220 48" fill="none">
          <rect x="3" y="3" width="214" height="42" rx="10" fill="#101223" fillOpacity="0.88" stroke="#5B21B6" strokeWidth="1.8" />
          <line x1="74" y1="10" x2="74" y2="38" stroke="#312E81" strokeWidth="1.2" />
          <line x1="146" y1="10" x2="146" y2="38" stroke="#312E81" strokeWidth="1.2" />
        </svg>
      );

    case 'hud_respawn_timer_bg':
      return (
        <svg viewBox="0 0 180 64" fill="none">
          <rect x="4" y="4" width="172" height="56" rx="12" fill="#1F0A14" fillOpacity="0.92" stroke="#EF4444" strokeWidth="2.2" />
        </svg>
      );

    // 10_InGame_Joystick
    case 'joystick_outer_ring':
      return (
        <svg viewBox="0 0 256 256" fill="none">
          <circle cx="128" cy="128" r="114" fill="#0B0D18" fillOpacity="0.38" stroke="#9D4EDD" strokeWidth="3.5" strokeOpacity="0.8" />
          <circle cx="128" cy="128" r="96" fill="none" stroke="#C77DFF" strokeWidth="1.5" strokeOpacity="0.35" strokeDasharray="10 8" />
          <polygon points="128,18 134,30 122,30" fill="#C77DFF" fillOpacity="0.7" />
          <polygon points="128,238 134,226 122,226" fill="#C77DFF" fillOpacity="0.7" />
          <polygon points="18,128 30,122 30,134" fill="#C77DFF" fillOpacity="0.7" />
          <polygon points="238,128 226,122 226,134" fill="#C77DFF" fillOpacity="0.7" />
        </svg>
      );

    case 'joystick_inner_handle':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <defs>
            <radialGradient id={`${uid}_jh`} cx="50%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#C77DFF" />
              <stop offset="65%" stopColor="#6D28D9" />
              <stop offset="100%" stopColor="#2E1065" />
            </radialGradient>
          </defs>
          <circle cx="64" cy="64" r="48" fill={`url(#${uid}_jh)`} stroke="#FDE047" strokeWidth="3" />
          <circle cx="64" cy="64" r="34" fill="none" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.5" />
          <circle cx="64" cy="64" r="12" fill="#FDE047" fillOpacity="0.85" />
        </svg>
      );

    case 'joystick_directional_indicator':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <path d="M64 10 L92 48 H74 V86 H54 V48 H36 Z" fill="#FBBF24" fillOpacity="0.85" stroke="#FEF08A" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );

    case 'joystick_movement_bg':
      return (
        <svg viewBox="0 0 280 280" fill="none">
          <circle cx="140" cy="140" r="130" fill="#0B0D18" fillOpacity="0.22" stroke="#5B21B6" strokeOpacity="0.35" strokeWidth="1.5" />
        </svg>
      );

    case 'joystick_sprint_btn': {
      const p = getButtonStatePalette(state, 'cyan');
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <g opacity={p.opacity}>
            <circle cx="48" cy="48" r="40" fill={p.fillBottom} stroke={p.stroke} strokeWidth="2.5" />
            <path d="M30 62 L46 38 H58 L48 54 H66 L44 72 L50 58 H30 Z" fill={p.accent} />
          </g>
        </svg>
      );
    }

    case 'joystick_autorun_btn': {
      const p = getButtonStatePalette(state, state === 'selected' ? 'primary-gold' : 'navy');
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <g opacity={p.opacity}>
            <circle cx="48" cy="48" r="40" fill={p.fillBottom} stroke={p.stroke} strokeWidth="2.5" />
            <path d="M34 56 L48 30 L62 56 M40 46 H56" stroke={p.accent} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M34 66 H62" stroke={p.stroke} strokeWidth="3.5" strokeLinecap="round" />
          </g>
        </svg>
      );
    }

    // 12_InGame_Items
    case 'item_health_potion':
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <circle cx="48" cy="48" r="42" fill="#1E0B22" stroke="#F43F5E" strokeWidth="2.5" />
          <rect x="41" y="20" width="14" height="10" rx="2" fill="#FBBF24" />
          <path d="M40 30 H56 L66 48 C68 62 60 74 48 74 C36 74 28 62 30 48 Z" fill="#EF4444" stroke="#FECDD3" strokeWidth="2.5" />
          <path d="M48 44 V60 M40 52 H56" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'item_mana_potion':
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <circle cx="48" cy="48" r="42" fill="#0B1930" stroke="#38BDF8" strokeWidth="2.5" />
          <rect x="41" y="20" width="14" height="10" rx="2" fill="#FBBF24" />
          <path d="M40 30 H56 L66 48 C68 62 60 74 48 74 C36 74 28 62 30 48 Z" fill="#0284C7" stroke="#BAE6FD" strokeWidth="2.5" />
          <polygon points="48,43 56,54 48,65 40,54" fill="#E0F2FE" />
        </svg>
      );

    case 'item_shield':
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <circle cx="48" cy="48" r="42" fill="#141833" stroke="#A78BFA" strokeWidth="2.5" />
          <path d="M48 22 L70 32 V50 C70 63 60 72 48 76 C36 72 26 63 26 50 V32 Z" fill="#4C1D95" stroke="#FBBF24" strokeWidth="3" />
        </svg>
      );

    case 'item_healing':
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <circle cx="48" cy="48" r="42" fill="#06291E" stroke="#10B981" strokeWidth="2.5" />
          <path d="M42 26 H54 V42 H70 V54 H54 V70 H42 V54 H26 V42 H42 Z" fill="#10B981" stroke="#D1FAE5" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );

    case 'item_recall':
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <circle cx="48" cy="48" r="42" fill="#0C2438" stroke="#22D3EE" strokeWidth="2.5" />
          <ellipse cx="48" cy="64" rx="22" ry="8" fill="none" stroke="#38BDF8" strokeWidth="3" />
          <path d="M48 60 V26 M36 38 L48 24 L60 38" stroke="#BAE6FD" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'item_battle_spell':
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <circle cx="48" cy="48" r="42" fill="#2A1254" stroke="#F59E0B" strokeWidth="2.5" />
          <polygon points="52,20 30,52 47,52 41,76 66,42 49,42" fill="#FDE047" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );

    case 'item_equipment_slot':
      return (
        <svg viewBox="0 0 88 88" fill="none">
          <rect x="6" y="6" width="76" height="76" rx="12" fill="#0B0D18" fillOpacity="0.88" stroke="#4C1D95" strokeWidth="2" />
          <rect x="12" y="12" width="64" height="64" rx="8" fill="#131629" stroke="#312E81" strokeWidth="1" />
        </svg>
      );

    case 'item_equipment_frame':
      return (
        <svg viewBox="0 0 88 88" fill="none">
          <rect x="6" y="6" width="76" height="76" rx="12" fill="none" stroke="#F59E0B" strokeWidth="3" />
          <polygon points="44,2 50,8 44,14 38,8" fill="#FDE047" />
        </svg>
      );

    case 'item_quantity_bg':
      return (
        <svg viewBox="0 0 40 28" fill="none">
          <rect x="2" y="2" width="36" height="24" rx="6" fill="#0B0D18" fillOpacity="0.92" stroke="#9D4EDD" strokeWidth="1.5" />
        </svg>
      );

    // 13_InGame_Minimap
    case 'minimap_circular_frame':
      return (
        <svg viewBox="0 0 256 256" fill="none">
          <circle cx="128" cy="128" r="118" fill="none" stroke="#160B2E" strokeWidth="14" />
          <circle cx="128" cy="128" r="118" fill="none" stroke="#9D4EDD" strokeWidth="4" />
          <circle cx="128" cy="128" r="111" fill="none" stroke="#F59E0B" strokeOpacity="0.7" strokeWidth="1.5" />
          <polygon points="128,4 136,14 128,22 120,14" fill="#FBBF24" />
          <polygon points="128,252 136,242 128,234 120,242" fill="#FBBF24" />
          <polygon points="4,128 14,120 22,128 14,136" fill="#C77DFF" />
          <polygon points="252,128 242,120 234,128 242,136" fill="#C77DFF" />
        </svg>
      );

    case 'minimap_bg':
      return (
        <svg viewBox="0 0 220 220" fill="none">
          <circle cx="110" cy="110" r="106" fill="#0E1326" />
          {/* Symmetrical 3-lane roads */}
          <path d="M36 184 V44 C36 39 40 36 45 36 H184" stroke="#2D2857" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M184 36 V176 C184 181 180 184 175 184 H36" stroke="#2D2857" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="36" y1="184" x2="184" y2="36" stroke="#3B2E6E" strokeWidth="12" strokeLinecap="round" />
          {/* Elemental river */}
          <path d="M40 40 Q110 110 180 180" stroke="#0891B2" strokeOpacity="0.45" strokeWidth="16" strokeLinecap="round" />
          {/* Team base zones */}
          <circle cx="38" cy="182" r="16" fill="#1D4ED8" fillOpacity="0.4" />
          <circle cx="182" cy="38" r="16" fill="#DC2626" fillOpacity="0.4" />
        </svg>
      );

    case 'minimap_marker_player':
      return (
        <svg viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="16" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="3" />
          <polygon points="24,10 31,26 24,22 17,26" fill="#FEF08A" />
        </svg>
      );

    case 'minimap_marker_ally':
      return (
        <svg viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="13" fill="#2563EB" stroke="#BAE6FD" strokeWidth="2.5" />
        </svg>
      );

    case 'minimap_marker_enemy':
      return (
        <svg viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="13" fill="#DC2626" stroke="#FECDD3" strokeWidth="2.5" />
        </svg>
      );

    case 'minimap_marker_objective':
      return (
        <svg viewBox="0 0 48 48" fill="none">
          <polygon points="24,6 40,24 24,42 8,24" fill="#F59E0B" stroke="#FEF08A" strokeWidth="2.5" />
          <circle cx="24" cy="24" r="5" fill="#FFFFFF" />
        </svg>
      );

    case 'minimap_marker_base':
      return (
        <svg viewBox="0 0 48 48" fill="none">
          <polygon points="24,6 42,18 36,40 12,40 6,18" fill="#7C3AED" stroke="#E9D5FF" strokeWidth="2.5" />
          <polygon points="24,14 32,24 24,34 16,24" fill="#FDE047" />
        </svg>
      );

    case 'minimap_marker_tower':
      return (
        <svg viewBox="0 0 40 40" fill="none">
          <rect x="10" y="10" width="20" height="20" rx="4" fill="#0E7490" stroke="#67E8F9" strokeWidth="2.5" />
          <circle cx="20" cy="20" r="4" fill="#FFFFFF" />
        </svg>
      );

    case 'minimap_ping_indicator':
      return (
        <svg viewBox="0 0 64 64" fill="none">
          <circle cx="32" cy="32" r="24" fill="none" stroke="#38BDF8" strokeWidth="3" strokeOpacity="0.65" />
          <circle cx="32" cy="32" r="13" fill="none" stroke="#7DD3FC" strokeWidth="2.5" />
          <circle cx="32" cy="32" r="5" fill="#FFFFFF" />
        </svg>
      );

    case 'minimap_danger_warning':
      return (
        <svg viewBox="0 0 64 64" fill="none">
          <polygon points="32,8 56,52 8,52" fill="#991B1B" fillOpacity="0.9" stroke="#F87171" strokeWidth="3" strokeLinejoin="round" />
          <line x1="32" y1="24" x2="32" y2="38" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <circle cx="32" cy="45" r="2.5" fill="#FFFFFF" />
        </svg>
      );

    case 'minimap_expand_btn': {
      const p = getButtonStatePalette(state, 'navy');
      return (
        <svg viewBox="0 0 56 56" fill="none">
          <rect x="4" y="4" width="48" height="48" rx="10" fill={p.fillTop} stroke={p.stroke} strokeWidth="2" />
          <path d="M18 24 V18 H24 M32 18 H38 V24 M18 32 V38 H24 M38 32 V38 H32" stroke={p.accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    }

    // 14_InGame_Indicators
    case 'target_selection_ring':
      return (
        <svg viewBox="0 0 192 192" fill="none">
          <circle cx="96" cy="96" r="80" fill="none" stroke="#EF4444" strokeWidth="4" strokeDasharray="24 12" />
          <circle cx="96" cy="96" r="68" fill="none" stroke="#FCA5A5" strokeWidth="1.5" strokeOpacity="0.7" />
          <polygon points="96,4 104,18 88,18" fill="#EF4444" />
          <polygon points="96,188 104,174 88,174" fill="#EF4444" />
          <polygon points="4,96 18,88 18,104" fill="#EF4444" />
          <polygon points="188,96 174,88 174,104" fill="#EF4444" />
        </svg>
      );

    case 'enemy_hp_bar_frame':
      return (
        <svg viewBox="0 0 180 24" fill="none">
          <rect x="2" y="2" width="176" height="20" rx="5" fill="#18070B" fillOpacity="0.92" stroke="#EF4444" strokeWidth="1.8" />
          <rect x="5" y="5" width="120" height="14" rx="3" fill="#DC2626" />
        </svg>
      );

    case 'ally_hp_bar_frame':
      return (
        <svg viewBox="0 0 180 24" fill="none">
          <rect x="2" y="2" width="176" height="20" rx="5" fill="#071526" fillOpacity="0.92" stroke="#38BDF8" strokeWidth="1.8" />
          <rect x="5" y="5" width="142" height="14" rx="3" fill="#10B981" />
        </svg>
      );

    case 'attack_range_circle':
      return (
        <svg viewBox="0 0 256 256" fill="none">
          <circle cx="128" cy="128" r="118" fill="#7C3AED" fillOpacity="0.06" stroke="#C77DFF" strokeWidth="2.5" strokeDasharray="12 10" />
          <circle cx="128" cy="128" r="108" fill="none" stroke="#9D4EDD" strokeWidth="1" strokeOpacity="0.4" />
        </svg>
      );

    case 'skill_targeting_indicator':
      return (
        <svg viewBox="0 0 192 192" fill="none">
          <circle cx="96" cy="96" r="78" fill="#06B6D4" fillOpacity="0.14" stroke="#38BDF8" strokeWidth="3" />
          <circle cx="96" cy="96" r="24" fill="none" stroke="#BAE6FD" strokeWidth="2" />
          <line x1="96" y1="8" x2="96" y2="36" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
          <line x1="96" y1="156" x2="96" y2="184" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
          <line x1="8" y1="96" x2="36" y2="96" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
          <line x1="156" y1="96" x2="184" y2="96" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'directional_aim_indicator':
      return (
        <svg viewBox="0 0 120 260" fill="none">
          <defs>
            <linearGradient id={`${uid}_aim`} x1="60" y1="250" x2="60" y2="16" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.65" />
            </linearGradient>
          </defs>
          <path d="M36 250 L36 68 L18 68 L60 12 L102 68 L84 68 L84 250 Z" fill={`url(#${uid}_aim)`} stroke="#7DD3FC" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );

    case 'combat_warning_marker':
      return (
        <svg viewBox="0 0 80 80" fill="none">
          <polygon points="40,8 72,66 8,66" fill="#7F1D1D" fillOpacity="0.9" stroke="#FBBF24" strokeWidth="3" strokeLinejoin="round" />
          <line x1="40" y1="26" x2="40" y2="46" stroke="#FEF08A" strokeWidth="5" strokeLinecap="round" />
          <circle cx="40" cy="56" r="3.5" fill="#FEF08A" />
        </svg>
      );

    case 'combat_hit_indicator':
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <path d="M48 8 L56 34 L84 22 L64 46 L90 58 L60 62 L68 88 L46 66 L24 84 L34 56 L8 46 L36 38 L22 14 L44 32 Z" fill="#F97316" fillOpacity="0.85" stroke="#FEF08A" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );

    case 'damage_indicator_bg':
      return (
        <svg viewBox="0 0 120 44" fill="none">
          <rect x="3" y="3" width="114" height="38" rx="8" fill="#3B0D14" fillOpacity="0.86" stroke="#EF4444" strokeWidth="1.8" />
        </svg>
      );

    case 'low_health_warning':
      return (
        <svg viewBox="0 0 320 180" fill="none">
          <defs>
            <radialGradient id={`${uid}_lh`} cx="50%" cy="50%" r="60%">
              <stop offset="55%" stopColor="#DC2626" stopOpacity="0" />
              <stop offset="100%" stopColor="#DC2626" stopOpacity="0.55" />
            </radialGradient>
          </defs>
          <rect x="2" y="2" width="316" height="176" rx="16" fill={`url(#${uid}_lh)`} stroke="#EF4444" strokeWidth="3" strokeOpacity="0.65" />
        </svg>
      );

    default:
      return null;
  }
}
