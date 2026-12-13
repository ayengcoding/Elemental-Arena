import React from 'react';
import { AssetState } from '../../types/assets';
import { getButtonStatePalette } from './svgUtils';

export function renderBatch5Asset(
  id: string,
  state: AssetState = 'default',
  uidPrefix = 'b5'
): React.ReactElement | null {
  const uid = `${uidPrefix}_${id}_${state}`.replace(/[^a-zA-Z0-9_]/g, '');

  switch (id) {
    // 15_Scoreboard (In-Game Top HUD) — 3D Sculpted Metallic Armor Plates
    case 'top_blue_score_bg':
      return (
        <svg viewBox="0 0 140 56" fill="none">
          <defs>
            <linearGradient id={`${uid}_tb`} x1="0" y1="0" x2="0" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1D4ED8" />
              <stop offset="45%" stopColor="#0F2557" />
              <stop offset="100%" stopColor="#06102B" />
            </linearGradient>
          </defs>
          <path d="M12 7 H134 L124 52 H6 Z" fill="#020308" fillOpacity="0.65" />
          <path d="M12 5 H134 L124 50 H6 Z" fill={`url(#${uid}_tb)`} stroke="#60A5FA" strokeWidth="2.2" />
          <line x1="16" y1="7" x2="128" y2="7" stroke="#E0F2FE" strokeOpacity="0.65" strokeWidth="1.2" />
          <rect x="14" y="10" width="4" height="34" rx="2" fill="#93C5FD" />
        </svg>
      );

    case 'top_red_score_bg':
      return (
        <svg viewBox="0 0 140 56" fill="none">
          <defs>
            <linearGradient id={`${uid}_tr`} x1="0" y1="0" x2="0" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#BE123C" />
              <stop offset="45%" stopColor="#4C0E1A" />
              <stop offset="100%" stopColor="#1F0409" />
            </linearGradient>
          </defs>
          <path d="M6 7 H128 L134 52 H16 Z" fill="#020308" fillOpacity="0.65" />
          <path d="M6 5 H128 L134 50 H16 Z" fill={`url(#${uid}_tr)`} stroke="#FB7185" strokeWidth="2.2" />
          <line x1="12" y1="7" x2="124" y2="7" stroke="#FFE4E6" strokeOpacity="0.6" strokeWidth="1.2" />
          <rect x="122" y="10" width="4" height="34" rx="2" fill="#FDA4AF" />
        </svg>
      );

    case 'top_center_timer_frame':
      return (
        <svg viewBox="0 0 156 64" fill="none">
          <defs>
            <linearGradient id={`${uid}_tcg`} x1="18" y1="6" x2="138" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
            <linearGradient id={`${uid}_tcb`} x1="0" y1="6" x2="0" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3B1578" />
              <stop offset="100%" stopColor="#0B0617" />
            </linearGradient>
          </defs>
          <path d="M18 8 H138 L150 34 L134 60 H22 L6 34 Z" fill="#020308" fillOpacity="0.7" />
          <path d="M18 6 H138 L150 32 L134 58 H22 L6 32 Z" fill={`url(#${uid}_tcb)`} stroke={`url(#${uid}_tcg)`} strokeWidth="3.5" />
          <line x1="24" y1="9" x2="132" y2="9" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.2" />
          <polygon points="78,1 85,8 78,15 71,8" fill="#FDE047" stroke="#78350F" strokeWidth="1" />
        </svg>
      );

    case 'top_match_mode_bg':
      return (
        <svg viewBox="0 0 180 32" fill="none">
          <path d="M12 3 H168 L176 17 L168 31 H12 L4 17 Z" fill="#020308" fillOpacity="0.6" />
          <path d="M12 2 H168 L176 16 L168 30 H12 L4 16 Z" fill="#181230" stroke="#9D4EDD" strokeWidth="1.8" />
          <line x1="18" y1="4" x2="162" y2="4" stroke="#E9D5FF" strokeOpacity="0.35" strokeWidth="1" />
        </svg>
      );

    case 'top_kill_notification_bg':
      return (
        <svg viewBox="0 0 460 72" fill="none">
          <defs>
            <linearGradient id={`${uid}_kn`} x1="0" y1="0" x2="460" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1E0B3B" stopOpacity="0.2" />
              <stop offset="25%" stopColor="#58111E" stopOpacity="0.96" />
              <stop offset="50%" stopColor="#7F1D1D" stopOpacity="0.98" />
              <stop offset="75%" stopColor="#58111E" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#1E0B3B" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id={`${uid}_kng`} x1="40" y1="8" x2="420" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
          </defs>
          <path d="M40 10 H420 L452 38 L420 66 H40 L8 38 Z" fill="#020308" fillOpacity="0.65" />
          <path d="M40 8 H420 L452 36 L420 64 H40 L8 36 Z" fill={`url(#${uid}_kn)`} stroke={`url(#${uid}_kng)`} strokeWidth="3" />
          <line x1="56" y1="11" x2="404" y2="11" stroke="#FEF9C3" strokeOpacity="0.55" strokeWidth="1.2" />
          <polygon points="230,2 241,13 230,24 219,13" fill="#FDE047" stroke="#78350F" strokeWidth="1.2" />
        </svg>
      );

    case 'top_objective_notification_bg':
      return (
        <svg viewBox="0 0 460 72" fill="none">
          <defs>
            <linearGradient id={`${uid}_on`} x1="0" y1="0" x2="460" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0E213D" stopOpacity="0.2" />
              <stop offset="25%" stopColor="#1D1147" stopOpacity="0.96" />
              <stop offset="50%" stopColor="#0369A1" stopOpacity="0.98" />
              <stop offset="75%" stopColor="#1D1147" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#0E213D" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path d="M40 10 H420 L452 38 L420 66 H40 L8 38 Z" fill="#020308" fillOpacity="0.65" />
          <path d="M40 8 H420 L452 36 L420 64 H40 L8 36 Z" fill={`url(#${uid}_on)`} stroke="#7DD3FC" strokeWidth="3" />
          <line x1="56" y1="11" x2="404" y2="11" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.2" />
          <polygon points="230,2 241,13 230,24 219,13" fill="#38BDF8" stroke="#082F49" strokeWidth="1.2" />
        </svg>
      );

    case 'top_pause_btn': {
      const p = getButtonStatePalette(state, 'navy');
      return (
        <svg viewBox="0 0 64 64" fill="none">
          <g opacity={p.opacity} transform={`translate(0 ${p.offsetY})`}>
            <rect x="6" y="7" width="52" height="52" rx="12" fill="#020308" fillOpacity="0.65" />
            <rect x="6" y="5" width="52" height="52" rx="12" fill={p.fillTop} stroke={p.stroke} strokeWidth="2.4" />
            <line x1="12" y1="7" x2="52" y2="7" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.2" />
            <rect x="22" y="19" width="6" height="24" rx="2" fill={p.accent} />
            <rect x="36" y="19" width="6" height="24" rx="2" fill={p.accent} />
          </g>
        </svg>
      );
    }

    case 'top_settings_btn': {
      const p = getButtonStatePalette(state, 'navy');
      return (
        <svg viewBox="0 0 64 64" fill="none">
          <g opacity={p.opacity} transform={`translate(0 ${p.offsetY})`}>
            <rect x="6" y="7" width="52" height="52" rx="12" fill="#020308" fillOpacity="0.65" />
            <rect x="6" y="5" width="52" height="52" rx="12" fill={p.fillTop} stroke={p.stroke} strokeWidth="2.4" />
            <line x1="12" y1="7" x2="52" y2="7" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.2" />
            <circle cx="32" cy="31" r="10" fill="none" stroke={p.accent} strokeWidth="3.5" />
            <circle cx="32" cy="31" r="3.5" fill="#FBBF24" />
            <line x1="32" y1="15" x2="32" y2="19" stroke={p.accent} strokeWidth="3" strokeLinecap="round" />
            <line x1="32" y1="43" x2="32" y2="47" stroke={p.accent} strokeWidth="3" strokeLinecap="round" />
            <line x1="16" y1="31" x2="20" y2="31" stroke={p.accent} strokeWidth="3" strokeLinecap="round" />
            <line x1="44" y1="31" x2="48" y2="31" stroke={p.accent} strokeWidth="3" strokeLinecap="round" />
          </g>
        </svg>
      );
    }

    case 'top_scoreboard_btn': {
      const p = getButtonStatePalette(state, 'navy');
      return (
        <svg viewBox="0 0 64 64" fill="none">
          <g opacity={p.opacity} transform={`translate(0 ${p.offsetY})`}>
            <rect x="6" y="7" width="52" height="52" rx="12" fill="#020308" fillOpacity="0.65" />
            <rect x="6" y="5" width="52" height="52" rx="12" fill={p.fillTop} stroke={p.stroke} strokeWidth="2.4" />
            <line x1="12" y1="7" x2="52" y2="7" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.2" />
            <line x1="18" y1="21" x2="46" y2="21" stroke={p.accent} strokeWidth="3.5" strokeLinecap="round" />
            <line x1="18" y1="31" x2="46" y2="31" stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="18" y1="41" x2="46" y2="41" stroke={p.accent} strokeWidth="3.5" strokeLinecap="round" />
          </g>
        </svg>
      );
    }

    case 'top_team_info_btn': {
      const p = getButtonStatePalette(state, 'navy');
      return (
        <svg viewBox="0 0 64 64" fill="none">
          <g opacity={p.opacity} transform={`translate(0 ${p.offsetY})`}>
            <rect x="6" y="7" width="52" height="52" rx="12" fill="#020308" fillOpacity="0.65" />
            <rect x="6" y="5" width="52" height="52" rx="12" fill={p.fillTop} stroke={p.stroke} strokeWidth="2.4" />
            <line x1="12" y1="7" x2="52" y2="7" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.2" />
            <circle cx="26" cy="25" r="5" fill="#38BDF8" />
            <circle cx="38" cy="25" r="5" fill="#FBBF24" />
            <path d="M17 43 C17 36 21 33 26 33 C31 33 35 36 35 43" stroke={p.accent} strokeWidth="3" strokeLinecap="round" />
            <path d="M32 43 C32 36 35 33 39 33 C43 33 47 36 47 43" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
          </g>
        </svg>
      );
    }

    // 16_MatchResults
    case 'result_victory_banner':
      return (
        <svg viewBox="0 0 640 160" fill="none">
          <defs>
            <linearGradient id={`${uid}_vb`} x1="0" y1="0" x2="640" y2="160" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#5B21B6" />
              <stop offset="50%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#5B21B6" />
            </linearGradient>
          </defs>
          <path d="M68 41 H572 L620 83 L572 125 H68 L20 83 Z" fill="#020308" fillOpacity="0.65" />
          <path d="M68 38 H572 L620 80 L572 122 H68 L20 80 Z" fill={`url(#${uid}_vb)`} stroke="#FDE047" strokeWidth="3.5" />
          <path d="M84 48 H556 L596 80 L556 112 H84 L44 80 Z" fill="#1A0B33" fillOpacity="0.65" stroke="#FBBF24" strokeWidth="1.5" />
          <line x1="92" y1="42" x2="548" y2="42" stroke="#FEF9C3" strokeOpacity="0.65" strokeWidth="1.5" />
          <path d="M292 14 L308 30 L320 10 L332 30 L348 14 L344 38 H296 Z" fill="#FBBF24" stroke="#FEF08A" strokeWidth="2" />
          <polygon points="20,80 42,64 56,80 42,96" fill="#FDE047" />
          <polygon points="620,80 598,64 584,80 598,96" fill="#FDE047" />
        </svg>
      );

    case 'result_defeat_banner':
      return (
        <svg viewBox="0 0 640 160" fill="none">
          <defs>
            <linearGradient id={`${uid}_db`} x1="0" y1="0" x2="640" y2="160" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1E1B3A" />
              <stop offset="50%" stopColor="#7F1D1D" />
              <stop offset="100%" stopColor="#1E1B3A" />
            </linearGradient>
          </defs>
          <path d="M68 41 H572 L620 83 L572 125 H68 L20 83 Z" fill="#020308" fillOpacity="0.65" />
          <path d="M68 38 H572 L620 80 L572 122 H68 L20 80 Z" fill={`url(#${uid}_db)`} stroke="#F87171" strokeWidth="3.5" />
          <path d="M84 48 H556 L596 80 L556 112 H84 L44 80 Z" fill="#120919" fillOpacity="0.72" stroke="#DC2626" strokeWidth="1.5" />
          <polygon points="20,80 42,64 56,80 42,96" fill="#EF4444" />
          <polygon points="620,80 598,64 584,80 598,96" fill="#EF4444" />
        </svg>
      );

    case 'result_mvp_badge':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <polygon points="64,13 108,39 108,91 64,121 20,91 20,39" fill="#020308" fillOpacity="0.65" />
          <polygon points="64,10 108,36 108,88 64,118 20,88 20,36" fill="#2A1254" stroke="#FDE047" strokeWidth="4" />
          <path d="M36 74 L44 46 L56 60 L64 38 L72 60 L84 46 L92 74 Z" fill="#F59E0B" stroke="#FEF08A" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="38" y="78" width="52" height="10" rx="3" fill="#FBBF24" />
        </svg>
      );

    case 'result_player_portrait_frame':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <rect x="6" y="6" width="116" height="116" rx="14" fill="none" stroke="#9D4EDD" strokeWidth="3" />
          <rect x="11" y="11" width="106" height="106" rx="10" fill="none" stroke="#F59E0B" strokeOpacity="0.55" strokeWidth="1.2" />
        </svg>
      );

    case 'result_stats_panel_bg':
      return (
        <svg viewBox="0 0 640 320" fill="none">
          <rect x="6" y="6" width="628" height="308" rx="16" fill="#101223" fillOpacity="0.94" stroke="#7C3AED" strokeWidth="2.2" />
          <line x1="20" y1="54" x2="620" y2="54" stroke="#5B21B6" strokeWidth="1.5" />
          <line x1="20" y1="118" x2="620" y2="118" stroke="#312E81" strokeOpacity="0.6" strokeWidth="1" />
          <line x1="20" y1="182" x2="620" y2="182" stroke="#312E81" strokeOpacity="0.6" strokeWidth="1" />
          <line x1="20" y1="246" x2="620" y2="246" stroke="#312E81" strokeOpacity="0.6" strokeWidth="1" />
        </svg>
      );

    case 'result_reward_bg':
      return (
        <svg viewBox="0 0 180 96" fill="none">
          <rect x="4" y="4" width="172" height="88" rx="12" fill="#1A1133" fillOpacity="0.92" stroke="#F59E0B" strokeWidth="2" />
          <circle cx="44" cy="48" r="24" fill="#0B0D18" stroke="#7C3AED" strokeWidth="1.5" />
        </svg>
      );

    case 'result_xp_icon':
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <polygon points="48,10 82,48 48,86 14,48" fill="#5B21B6" stroke="#C77DFF" strokeWidth="3.5" />
          <polygon points="48,24 68,48 48,72 28,48" fill="#9D4EDD" stroke="#FDE047" strokeWidth="2" />
          <circle cx="48" cy="48" r="8" fill="#FEF08A" />
        </svg>
      );

    case 'result_currency_icon':
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <circle cx="48" cy="48" r="36" fill="#D97706" stroke="#FEF08A" strokeWidth="4" />
          <circle cx="48" cy="48" r="26" fill="#F59E0B" stroke="#FDE047" strokeWidth="2" />
          <polygon points="48,30 60,48 48,66 36,48" fill="#FEF08A" />
        </svg>
      );

    case 'result_continue_btn': {
      const p = getButtonStatePalette(state, 'primary-gold');
      return (
        <svg viewBox="0 0 260 76" fill="none">
          <g opacity={p.opacity} transform={`translate(0 ${p.offsetY})`}>
            <rect x="6" y="6" width="248" height="62" rx="12" fill={p.fillTop} stroke={p.stroke} strokeWidth="2.5" />
            <rect x="11" y="11" width="238" height="52" rx="8" fill="none" stroke={p.innerStroke} strokeWidth="1" />
          </g>
        </svg>
      );
    }

    case 'result_return_lobby_btn': {
      const p = getButtonStatePalette(state, 'navy');
      return (
        <svg viewBox="0 0 260 76" fill="none">
          <g opacity={p.opacity} transform={`translate(0 ${p.offsetY})`}>
            <rect x="6" y="6" width="248" height="62" rx="12" fill={p.fillTop} stroke={p.stroke} strokeWidth="2.2" />
            <rect x="11" y="11" width="238" height="52" rx="8" fill="none" stroke={p.innerStroke} strokeWidth="1" />
          </g>
        </svg>
      );
    }

    case 'result_play_again_btn': {
      const p = getButtonStatePalette(state, 'violet');
      return (
        <svg viewBox="0 0 260 76" fill="none">
          <g opacity={p.opacity} transform={`translate(0 ${p.offsetY})`}>
            <rect x="6" y="6" width="248" height="62" rx="12" fill={p.fillTop} stroke={p.stroke} strokeWidth="2.5" />
            <rect x="11" y="11" width="238" height="52" rx="8" fill="none" stroke={p.innerStroke} strokeWidth="1" />
          </g>
        </svg>
      );
    }

    default:
      return null;
  }
}
