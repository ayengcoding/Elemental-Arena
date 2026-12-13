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
    // 15_Scoreboard (In-Game Top HUD)
    case 'top_blue_score_bg':
      return (
        <svg viewBox="0 0 140 56" fill="none">
          <path d="M12 6 H134 L124 50 H6 Z" fill="#0F2557" fillOpacity="0.92" stroke="#38BDF8" strokeWidth="2" />
          <rect x="14" y="10" width="4" height="36" rx="2" fill="#60A5FA" />
        </svg>
      );

    case 'top_red_score_bg':
      return (
        <svg viewBox="0 0 140 56" fill="none">
          <path d="M6 6 H128 L134 50 H16 Z" fill="#4C0E1A" fillOpacity="0.92" stroke="#FB7185" strokeWidth="2" />
          <rect x="122" y="10" width="4" height="36" rx="2" fill="#F87171" />
        </svg>
      );

    case 'top_center_timer_frame':
      return (
        <svg viewBox="0 0 156 64" fill="none">
          <path d="M18 6 H138 L150 32 L134 58 H22 L6 32 Z" fill="#160B2E" fillOpacity="0.95" stroke="#F59E0B" strokeWidth="2.4" />
          <polygon points="78,2 84,8 78,14 72,8" fill="#FDE047" />
        </svg>
      );

    case 'top_match_mode_bg':
      return (
        <svg viewBox="0 0 180 32" fill="none">
          <path d="M12 2 H168 L176 16 L168 30 H12 L4 16 Z" fill="#101223" fillOpacity="0.88" stroke="#7C3AED" strokeWidth="1.5" />
        </svg>
      );

    case 'top_kill_notification_bg':
      return (
        <svg viewBox="0 0 460 72" fill="none">
          <defs>
            <linearGradient id={`${uid}_kn`} x1="0" y1="0" x2="460" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1E0B3B" stopOpacity="0.2" />
              <stop offset="25%" stopColor="#3B0D14" stopOpacity="0.95" />
              <stop offset="75%" stopColor="#3B0D14" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#1E0B3B" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path d="M40 8 H420 L452 36 L420 64 H40 L8 36 Z" fill={`url(#${uid}_kn)`} stroke="#F59E0B" strokeWidth="2.2" />
          <polygon points="230,4 240,14 230,24 220,14" fill="#FDE047" />
        </svg>
      );

    case 'top_objective_notification_bg':
      return (
        <svg viewBox="0 0 460 72" fill="none">
          <defs>
            <linearGradient id={`${uid}_on`} x1="0" y1="0" x2="460" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0E213D" stopOpacity="0.2" />
              <stop offset="25%" stopColor="#1A0B3B" stopOpacity="0.95" />
              <stop offset="75%" stopColor="#1A0B3B" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#0E213D" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path d="M40 8 H420 L452 36 L420 64 H40 L8 36 Z" fill={`url(#${uid}_on)`} stroke="#38BDF8" strokeWidth="2.2" />
          <polygon points="230,4 240,14 230,24 220,14" fill="#38BDF8" />
        </svg>
      );

    case 'top_pause_btn': {
      const p = getButtonStatePalette(state, 'navy');
      return (
        <svg viewBox="0 0 64 64" fill="none">
          <g opacity={p.opacity}>
            <rect x="6" y="6" width="52" height="52" rx="12" fill={p.fillTop} stroke={p.stroke} strokeWidth="2" />
            <rect x="22" y="20" width="6" height="24" rx="2" fill={p.accent} />
            <rect x="36" y="20" width="6" height="24" rx="2" fill={p.accent} />
          </g>
        </svg>
      );
    }

    case 'top_settings_btn': {
      const p = getButtonStatePalette(state, 'navy');
      return (
        <svg viewBox="0 0 64 64" fill="none">
          <g opacity={p.opacity}>
            <rect x="6" y="6" width="52" height="52" rx="12" fill={p.fillTop} stroke={p.stroke} strokeWidth="2" />
            <circle cx="32" cy="32" r="10" fill="none" stroke={p.accent} strokeWidth="3.5" />
            <circle cx="32" cy="32" r="3.5" fill="#FBBF24" />
            <line x1="32" y1="16" x2="32" y2="20" stroke={p.accent} strokeWidth="3" strokeLinecap="round" />
            <line x1="32" y1="44" x2="32" y2="48" stroke={p.accent} strokeWidth="3" strokeLinecap="round" />
            <line x1="16" y1="32" x2="20" y2="32" stroke={p.accent} strokeWidth="3" strokeLinecap="round" />
            <line x1="44" y1="32" x2="48" y2="32" stroke={p.accent} strokeWidth="3" strokeLinecap="round" />
          </g>
        </svg>
      );
    }

    case 'top_scoreboard_btn': {
      const p = getButtonStatePalette(state, 'navy');
      return (
        <svg viewBox="0 0 64 64" fill="none">
          <g opacity={p.opacity}>
            <rect x="6" y="6" width="52" height="52" rx="12" fill={p.fillTop} stroke={p.stroke} strokeWidth="2" />
            <line x1="18" y1="22" x2="46" y2="22" stroke={p.accent} strokeWidth="3.5" strokeLinecap="round" />
            <line x1="18" y1="32" x2="46" y2="32" stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="18" y1="42" x2="46" y2="42" stroke={p.accent} strokeWidth="3.5" strokeLinecap="round" />
          </g>
        </svg>
      );
    }

    case 'top_team_info_btn': {
      const p = getButtonStatePalette(state, 'navy');
      return (
        <svg viewBox="0 0 64 64" fill="none">
          <g opacity={p.opacity}>
            <rect x="6" y="6" width="52" height="52" rx="12" fill={p.fillTop} stroke={p.stroke} strokeWidth="2" />
            <circle cx="26" cy="26" r="5" fill="#38BDF8" />
            <circle cx="38" cy="26" r="5" fill="#FBBF24" />
            <path d="M17 44 C17 37 21 34 26 34 C31 34 35 37 35 44" stroke={p.accent} strokeWidth="3" strokeLinecap="round" />
            <path d="M32 44 C32 37 35 34 39 34 C43 34 47 37 47 44" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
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
          <path d="M68 38 H572 L620 80 L572 122 H68 L20 80 Z" fill={`url(#${uid}_vb)`} stroke="#FDE047" strokeWidth="3.5" />
          <path d="M84 48 H556 L596 80 L556 112 H84 L44 80 Z" fill="#1A0B33" fillOpacity="0.65" stroke="#FBBF24" strokeWidth="1.5" />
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
          <path d="M68 38 H572 L620 80 L572 122 H68 L20 80 Z" fill={`url(#${uid}_db)`} stroke="#F87171" strokeWidth="3.5" />
          <path d="M84 48 H556 L596 80 L556 112 H84 L44 80 Z" fill="#120919" fillOpacity="0.72" stroke="#DC2626" strokeWidth="1.5" />
          <polygon points="20,80 42,64 56,80 42,96" fill="#EF4444" />
          <polygon points="620,80 598,64 584,80 598,96" fill="#EF4444" />
        </svg>
      );

    case 'result_mvp_badge':
      return (
        <svg viewBox="0 0 128 128" fill="none">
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
