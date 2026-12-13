import React from 'react';
import { AssetState } from '../../types/assets';
import { getButtonStatePalette } from './svgUtils';

export function renderBatch2Asset(
  id: string,
  state: AssetState = 'default',
  uidPrefix = 'b2'
): React.ReactElement | null {
  const uid = `${uidPrefix}_${id}_${state}`.replace(/[^a-zA-Z0-9_]/g, '');

  switch (id) {
    // 06_HeroSelection
    case 'hero_portrait_frame':
      return (
        <svg viewBox="0 0 160 160" fill="none">
          <rect x="6" y="6" width="148" height="148" rx="14" fill="none" stroke="#6D28D9" strokeWidth="3" />
          <rect x="11" y="11" width="138" height="138" rx="10" fill="none" stroke="#C77DFF" strokeOpacity="0.35" strokeWidth="1.2" />
          <path d="M6 26 V14 C6 9 9 6 14 6 H26" stroke="#A855F7" strokeWidth="3" strokeLinecap="round" />
          <path d="M154 26 V14 C154 9 151 6 146 6 H134" stroke="#A855F7" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'hero_portrait_selected_frame':
      return (
        <svg viewBox="0 0 160 160" fill="none">
          <rect x="6" y="6" width="148" height="148" rx="14" fill="none" stroke="#FBBF24" strokeWidth="4" />
          <rect x="12" y="12" width="136" height="136" rx="10" fill="none" stroke="#FEF08A" strokeWidth="1.5" />
          <polygon points="80,2 88,10 80,18 72,10" fill="#FDE047" />
          <polygon points="80,158 88,150 80,142 72,150" fill="#FDE047" />
        </svg>
      );

    case 'hero_portrait_locked_frame':
      return (
        <svg viewBox="0 0 160 160" fill="none">
          <rect x="6" y="6" width="148" height="148" rx="14" fill="#0B0D18" fillOpacity="0.72" stroke="#475569" strokeWidth="3" />
          <rect x="60" y="68" width="40" height="32" rx="6" fill="#1E293B" stroke="#94A3B8" strokeWidth="2.5" />
          <path d="M68 68 V58 C68 51 73 46 80 46 C87 46 92 51 92 58 V68" stroke="#94A3B8" strokeWidth="2.5" />
          <circle cx="80" cy="84" r="3.5" fill="#CBD5E1" />
        </svg>
      );

    case 'hero_portrait_banned_frame':
      return (
        <svg viewBox="0 0 160 160" fill="none">
          <rect x="6" y="6" width="148" height="148" rx="14" fill="#2A090E" fillOpacity="0.68" stroke="#EF4444" strokeWidth="3" />
          <circle cx="80" cy="80" r="34" fill="#180508" fillOpacity="0.85" stroke="#F87171" strokeWidth="4" />
          <line x1="57" y1="57" x2="103" y2="103" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />
          <line x1="103" y1="57" x2="57" y2="103" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );

    case 'hero_class_icon_mage':
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <circle cx="48" cy="48" r="38" fill="#1F0B3B" stroke="#C77DFF" strokeWidth="3" />
          <line x1="28" y1="70" x2="64" y2="34" stroke="#FBBF24" strokeWidth="4.5" strokeLinecap="round" />
          <polygon points="66,20 74,30 64,40 54,30" fill="#C77DFF" stroke="#FEF08A" strokeWidth="2" />
        </svg>
      );

    case 'hero_class_icon_fighter':
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <circle cx="48" cy="48" r="38" fill="#2B1120" stroke="#F97316" strokeWidth="3" />
          <path d="M28 68 L64 26 L70 32 L34 74 Z" fill="#E9D5FF" stroke="#FBBF24" strokeWidth="2" />
          <line x1="30" y1="54" x2="44" y2="68" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'hero_class_icon_assassin':
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <circle cx="48" cy="48" r="38" fill="#0B2239" stroke="#06B6D4" strokeWidth="3" />
          <path d="M26 66 L70 24 L58 58 L38 46 Z" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );

    case 'hero_class_icon_tank':
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <circle cx="48" cy="48" r="38" fill="#0C291E" stroke="#10B981" strokeWidth="3" />
          <path d="M48 22 L70 32 V52 C70 65 60 74 48 78 C36 74 26 65 26 52 V32 Z" fill="#059669" stroke="#A7F3D0" strokeWidth="2.5" />
        </svg>
      );

    case 'hero_element_icon_fire':
      return (
        <svg viewBox="0 0 64 64" fill="none">
          <path d="M32 8 C42 22 50 30 50 40 C50 50 42 56 32 56 C22 56 14 50 14 40 C14 31 22 24 26 17 C28 24 31 26 32 8 Z" fill="#F97316" stroke="#FDE047" strokeWidth="2.5" />
        </svg>
      );

    case 'hero_element_icon_water':
      return (
        <svg viewBox="0 0 64 64" fill="none">
          <path d="M32 8 C44 25 50 34 50 42 C50 51 42 56 32 56 C22 56 14 51 14 42 C14 34 20 25 32 8 Z" fill="#06B6D4" stroke="#BAE6FD" strokeWidth="2.5" />
        </svg>
      );

    case 'hero_element_icon_nature':
      return (
        <svg viewBox="0 0 64 64" fill="none">
          <path d="M50 14 C28 14 14 28 16 50 C38 52 52 38 50 14 Z" fill="#10B981" stroke="#A7F3D0" strokeWidth="2.5" />
          <line x1="16" y1="50" x2="40" y2="26" stroke="#D1FAE5" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'hero_element_icon_lightning':
      return (
        <svg viewBox="0 0 64 64" fill="none">
          <polygon points="36,8 18,34 31,34 25,56 46,28 33,28" fill="#FACC15" stroke="#FEF08A" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );

    case 'hero_rarity_indicator':
      return (
        <svg viewBox="0 0 96 28" fill="none">
          <polygon points="14,3 22,14 14,25 6,14" fill="#FBBF24" stroke="#FEF08A" strokeWidth="1.5" />
          <polygon points="38,3 46,14 38,25 30,14" fill="#FBBF24" stroke="#FEF08A" strokeWidth="1.5" />
          <polygon points="62,3 70,14 62,25 54,14" fill="#FBBF24" stroke="#FEF08A" strokeWidth="1.5" />
          <polygon points="84,3 92,14 84,25 76,14" fill="#C77DFF" stroke="#E9D5FF" strokeWidth="1.5" />
        </svg>
      );

    case 'hero_info_panel':
      return (
        <svg viewBox="0 0 380 280" fill="none">
          <rect x="6" y="6" width="368" height="268" rx="14" fill="#111326" fillOpacity="0.92" stroke="#7C3AED" strokeWidth="2" />
          <line x1="20" y1="56" x2="360" y2="56" stroke="#5B21B6" strokeOpacity="0.7" strokeWidth="1.5" />
          <rect x="20" y="72" width="340" height="44" rx="8" fill="#0B0D18" fillOpacity="0.75" stroke="#312E81" strokeWidth="1.2" />
          <rect x="20" y="128" width="340" height="128" rx="8" fill="#0B0D18" fillOpacity="0.6" stroke="#312E81" strokeWidth="1.2" />
        </svg>
      );

    case 'hero_nameplate':
      return (
        <svg viewBox="0 0 320 60" fill="none">
          <path d="M18 6 H302 L314 30 L302 54 H18 L6 30 Z" fill="#1A0B33" fillOpacity="0.92" stroke="#F59E0B" strokeWidth="2" />
          <circle cx="24" cy="30" r="4" fill="#FBBF24" />
          <circle cx="296" cy="30" r="4" fill="#FBBF24" />
        </svg>
      );

    case 'hero_confirm_btn': {
      const p = getButtonStatePalette(state, 'primary-gold');
      return (
        <svg viewBox="0 0 300 84" fill="none">
          <defs>
            <linearGradient id={`${uid}_hc`} x1="0" y1="0" x2="300" y2="84" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={p.fillTop} />
              <stop offset="100%" stopColor={p.fillBottom} />
            </linearGradient>
          </defs>
          <g opacity={p.opacity} transform={`translate(0 ${p.offsetY})`}>
            <path d="M22 8 H278 L294 42 L278 76 H22 L6 42 Z" fill={`url(#${uid}_hc)`} stroke={p.stroke} strokeWidth="2.8" />
            <path d="M28 14 H272 L284 42 L272 70 H28 L16 42 Z" fill="none" stroke={p.innerStroke} strokeWidth="1.2" />
          </g>
        </svg>
      );
    }

    case 'hero_lockin_indicator':
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <circle cx="48" cy="48" r="40" fill="#064E3B" stroke="#34D399" strokeWidth="3.5" />
          <path d="M30 49 L42 61 L68 35" stroke="#ECFDF5" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    // 07_Matchmaking Team Selection
    case 'team_blue_panel':
      return (
        <svg viewBox="0 0 320 460" fill="none">
          <defs>
            <linearGradient id={`${uid}_tb`} x1="0" y1="0" x2="320" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0D1F44" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#121528" stopOpacity="0.88" />
            </linearGradient>
          </defs>
          <rect x="6" y="6" width="308" height="448" rx="14" fill={`url(#${uid}_tb)`} stroke="#38BDF8" strokeWidth="2.2" />
          <path d="M6 26 V14 C6 9 10 6 15 6 H60" stroke="#06B6D4" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'team_red_panel':
      return (
        <svg viewBox="0 0 320 460" fill="none">
          <defs>
            <linearGradient id={`${uid}_tr`} x1="320" y1="0" x2="0" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3B0D16" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#121528" stopOpacity="0.88" />
            </linearGradient>
          </defs>
          <rect x="6" y="6" width="308" height="448" rx="14" fill={`url(#${uid}_tr)`} stroke="#FB7185" strokeWidth="2.2" />
          <path d="M314 26 V14 C314 9 310 6 305 6 H260" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'team_empty_slot':
      return (
        <svg viewBox="0 0 296 76" fill="none">
          <rect x="4" y="4" width="288" height="68" rx="10" fill="#0B0D18" fillOpacity="0.82" stroke="#334155" strokeWidth="1.8" strokeDasharray="6 4" />
          <circle cx="38" cy="38" r="22" fill="#131629" stroke="#475569" strokeWidth="1.5" />
        </svg>
      );

    case 'team_selected_slot':
      return (
        <svg viewBox="0 0 296 76" fill="none">
          <rect x="4" y="4" width="288" height="68" rx="10" fill="#231247" fillOpacity="0.94" stroke="#FBBF24" strokeWidth="2.5" />
          <circle cx="38" cy="38" r="22" fill="#150B2E" stroke="#FDE047" strokeWidth="2" />
        </svg>
      );

    case 'player_ready_indicator':
      return (
        <svg viewBox="0 0 64 64" fill="none">
          <circle cx="32" cy="32" r="26" fill="#064E3B" stroke="#10B981" strokeWidth="3" />
          <path d="M20 33 L28 41 L44 24" stroke="#A7F3D0" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'player_loading_indicator':
      return (
        <svg viewBox="0 0 64 64" fill="none">
          <circle cx="32" cy="32" r="26" fill="#1A1133" stroke="#5B21B6" strokeWidth="3" />
          <path d="M32 14 A18 18 0 0 1 50 32" stroke="#C77DFF" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="32" cy="32" r="5" fill="#FBBF24" />
        </svg>
      );

    case 'player_disconnected_indicator':
      return (
        <svg viewBox="0 0 64 64" fill="none">
          <circle cx="32" cy="32" r="26" fill="#3B0D14" stroke="#EF4444" strokeWidth="3" />
          <path d="M22 42 L42 22" stroke="#FCA5A5" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M22 26 C28 22 36 22 42 26" stroke="#FCA5A5" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.5" />
          <circle cx="32" cy="44" r="3.5" fill="#F87171" />
        </svg>
      );

    case 'team_divider':
      return (
        <svg viewBox="0 0 16 320" fill="none">
          <line x1="8" y1="8" x2="8" y2="312" stroke="#7C3AED" strokeWidth="2" strokeOpacity="0.65" />
          <polygon points="8,144 14,160 8,176 2,160" fill="#F59E0B" stroke="#FEF08A" strokeWidth="1.5" />
        </svg>
      );

    case 'team_versus_graphic':
      return (
        <svg viewBox="0 0 240 120" fill="none">
          <path d="M12 60 L96 36 L120 60 L96 84 Z" fill="#1D4ED8" fillOpacity="0.7" stroke="#38BDF8" strokeWidth="2" />
          <path d="M228 60 L144 36 L120 60 L144 84 Z" fill="#B91C1C" fillOpacity="0.7" stroke="#FB7185" strokeWidth="2" />
          <polygon points="120,16 154,60 120,104 86,60" fill="#1A0B33" stroke="#FBBF24" strokeWidth="3" />
        </svg>
      );

    case 'team_vs_emblem':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <polygon points="64,10 110,64 64,118 18,64" fill="#1D0B3B" stroke="#F59E0B" strokeWidth="4" />
          <polygon points="64,22 98,64 64,106 30,64" fill="#2E1065" stroke="#C77DFF" strokeWidth="1.8" />
          <path d="M40 44 L54 84 L68 44" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M88 48 C78 44 70 50 74 58 C78 65 92 66 90 76 C88 84 76 84 68 79" stroke="#FDE047" strokeWidth="5.5" strokeLinecap="round" />
        </svg>
      );

    // 07_Matchmaking Selection Status Backgrounds (empty, state-coded)
    case 'status_selecting_hero_bg':
    case 'status_waiting_players_bg':
    case 'status_hero_locked_bg':
    case 'status_enemy_picking_bg':
    case 'status_preparing_match_bg':
    case 'status_match_found_bg':
    case 'status_match_cancelled_bg': {
      const styleMap: Record<string, { top: string; bot: string; border: string; accent: string }> = {
        status_selecting_hero_bg: { top: '#311B5E', bot: '#150B2E', border: '#A855F7', accent: '#E9D5FF' },
        status_waiting_players_bg: { top: '#1E293B', bot: '#0F172A', border: '#64748B', accent: '#94A3B8' },
        status_hero_locked_bg: { top: '#065F46', bot: '#022C22', border: '#10B981', accent: '#6EE7B7' },
        status_enemy_picking_bg: { top: '#7F1D1D', bot: '#350707', border: '#EF4444', accent: '#FCA5A5' },
        status_preparing_match_bg: { top: '#0E7490', bot: '#083344', border: '#22D3EE', accent: '#BAE6FD' },
        status_match_found_bg: { top: '#B45309', bot: '#451A03', border: '#FDE047', accent: '#FEF08A' },
        status_match_cancelled_bg: { top: '#450A0A', bot: '#1C0606', border: '#DC2626', accent: '#F87171' },
      };
      const s = styleMap[id];
      return (
        <svg viewBox="0 0 420 72" fill="none">
          <defs>
            <linearGradient id={`${uid}_st`} x1="0" y1="0" x2="420" y2="72" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={s.top} />
              <stop offset="100%" stopColor={s.bot} />
            </linearGradient>
          </defs>
          <path d="M22 6 H398 L414 36 L398 66 H22 L6 36 Z" fill={`url(#${uid}_st)`} stroke={s.border} strokeWidth="2.4" />
          <polygon points="16,36 24,28 30,36 24,44" fill={s.accent} />
          <polygon points="404,36 396,28 390,36 396,44" fill={s.accent} />
        </svg>
      );
    }

    default:
      return null;
  }
}
