import React from 'react';
import { AssetState } from '../../types/assets';
import { getButtonStatePalette } from './svgUtils';

export function renderBatch1Asset(
  id: string,
  state: AssetState = 'default',
  uidPrefix = 'b1'
): React.ReactElement | null {
  const uid = `${uidPrefix}_${id}_${state}`.replace(/[^a-zA-Z0-9_]/g, '');

  switch (id) {
    // 01_Branding
    case 'brand_emblem_crest':
      return (
        <svg viewBox="0 0 256 256" fill="none">
          <defs>
            <linearGradient id={`${uid}_core`} x1="128" y1="32" x2="128" y2="224" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#C77DFF" />
              <stop offset="50%" stopColor="#7B2CBF" />
              <stop offset="100%" stopColor="#240046" />
            </linearGradient>
            <linearGradient id={`${uid}_gold`} x1="40" y1="40" x2="216" y2="216" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>
          {/* Outer Octagonal Royal Ring */}
          <polygon
            points="128,16 204,48 236,128 204,208 128,240 52,208 20,128 52,48"
            fill="#14092A"
            fillOpacity="0.92"
            stroke={`url(#${uid}_gold)`}
            strokeWidth="4"
          />
          <polygon
            points="128,30 194,58 222,128 194,198 128,226 62,198 34,128 62,58"
            fill="none"
            stroke="#9D4EDD"
            strokeWidth="1.5"
            strokeOpacity="0.7"
          />
          {/* 4 Elemental Shards (Fire top, Water right, Nature bottom, Lightning left) */}
          <path d="M128 36 L144 74 L128 88 L112 74 Z" fill="#F97316" stroke="#FDE047" strokeWidth="1.5" />
          <path d="M220 128 L182 144 L168 128 L182 112 Z" fill="#06B6D4" stroke="#BAE6FD" strokeWidth="1.5" />
          <path d="M128 220 L112 182 L128 168 L144 182 Z" fill="#10B981" stroke="#A7F3D0" strokeWidth="1.5" />
          <path d="M36 128 L74 112 L88 128 L74 144 Z" fill="#FACC15" stroke="#FEF08A" strokeWidth="1.5" />
          {/* Central Arena Diamond */}
          <polygon
            points="128,72 172,128 128,184 84,128"
            fill={`url(#${uid}_core)`}
            stroke={`url(#${uid}_gold)`}
            strokeWidth="3"
          />
          <polygon
            points="128,92 152,128 128,164 104,128"
            fill="#E0AAFF"
            fillOpacity="0.25"
            stroke="#E9D5FF"
            strokeWidth="1.5"
          />
          <circle cx="128" cy="128" r="10" fill="#FDE047" />
        </svg>
      );

    case 'brand_logo_plate':
      return (
        <svg viewBox="0 0 640 160" fill="none">
          <defs>
            <linearGradient id={`${uid}_bg`} x1="0" y1="0" x2="640" y2="160" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1D0B3B" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#2F1361" stopOpacity="0.98" />
              <stop offset="100%" stopColor="#17082E" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id={`${uid}_rim`} x1="32" y1="16" x2="608" y2="144" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="50%" stopColor="#C77DFF" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
          <path
            d="M44 26 L596 26 L622 80 L596 134 L44 134 L18 80 Z"
            fill={`url(#${uid}_bg)`}
            stroke={`url(#${uid}_rim)`}
            strokeWidth="3"
          />
          <path
            d="M54 36 L586 36 L608 80 L586 124 L54 124 L32 80 Z"
            fill="none"
            stroke="#9D4EDD"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <polygon points="18,80 34,68 42,80 34,92" fill="#FBBF24" />
          <polygon points="622,80 606,68 598,80 606,92" fill="#FBBF24" />
        </svg>
      );

    // 04_Navigation Icons (11 crisp 128x128 icons)
    case 'nav_icon_home':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <path d="M22 58 L64 22 L106 58 V102 C106 105 103 108 100 108 H76 V76 H52 V108 H28 C25 108 22 105 22 102 V58 Z" fill="#2A1254" stroke="#E9D5FF" strokeWidth="4" strokeLinejoin="round" />
          <path d="M52 108 V76 H76 V108" stroke="#FBBF24" strokeWidth="3.5" strokeLinejoin="round" />
          <circle cx="64" cy="48" r="5" fill="#FBBF24" />
        </svg>
      );

    case 'nav_icon_heroes':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <path d="M64 18 L96 34 V64 C96 86 81 102 64 110 C47 102 32 86 32 64 V34 L64 18 Z" fill="#2A1254" stroke="#C77DFF" strokeWidth="4" strokeLinejoin="round" />
          <path d="M48 48 L64 36 L80 48 L74 78 L64 88 L54 78 Z" fill="#5B21B6" stroke="#FBBF24" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="64" cy="56" r="5" fill="#FDE047" />
        </svg>
      );

    case 'nav_icon_skins':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <path d="M36 32 L52 24 H76 L92 32 L104 54 L88 64 L82 52 V104 H46 V52 L40 64 L24 54 L36 32 Z" fill="#2A1254" stroke="#E9D5FF" strokeWidth="4" strokeLinejoin="round" />
          <path d="M54 26 L64 38 L74 26" stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <polygon points="64,54 72,66 64,78 56,66" fill="#06B6D4" stroke="#BAE6FD" strokeWidth="2" />
        </svg>
      );

    case 'nav_icon_shop':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <path d="M26 44 L36 24 H92 L102 44 V54 C102 61 96 66 89 66 C82 66 76 61 76 54 C76 61 70 66 64 66 C58 66 52 61 52 54 C52 61 46 66 39 66 C32 66 26 61 26 54 V44 Z" fill="#7C3AED" stroke="#FBBF24" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M32 66 V102 H96 V66" fill="#2A1254" stroke="#E9D5FF" strokeWidth="4" strokeLinejoin="round" />
          <rect x="54" y="76" width="20" height="26" rx="3" fill="#F59E0B" fillOpacity="0.3" stroke="#FBBF24" strokeWidth="2.5" />
        </svg>
      );

    case 'nav_icon_missions':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <rect x="30" y="24" width="68" height="84" rx="10" fill="#2A1254" stroke="#E9D5FF" strokeWidth="4" />
          <rect x="48" y="18" width="32" height="14" rx="4" fill="#F59E0B" stroke="#FDE047" strokeWidth="2.5" />
          <path d="M44 52 L52 60 L66 46" stroke="#10B981" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="72" y1="54" x2="86" y2="54" stroke="#C77DFF" strokeWidth="4" strokeLinecap="round" />
          <path d="M44 78 L52 86 L66 72" stroke="#FBBF24" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="72" y1="80" x2="86" y2="80" stroke="#C77DFF" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'nav_icon_inventory':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <rect x="24" y="38" width="80" height="66" rx="10" fill="#2A1254" stroke="#E9D5FF" strokeWidth="4" />
          <path d="M44 38 V30 C44 24 49 20 55 20 H73 C79 20 84 24 84 30 V38" stroke="#C77DFF" strokeWidth="4" />
          <path d="M24 58 H104" stroke="#FBBF24" strokeWidth="3.5" />
          <rect x="56" y="50" width="16" height="18" rx="4" fill="#F59E0B" stroke="#FDE047" strokeWidth="2.5" />
        </svg>
      );

    case 'nav_icon_settings':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <path
            d="M56 18 H72 L75 30 C79 31 83 33 86 35 L97 29 L108 40 L102 51 C104 54 106 58 107 62 L119 65 V81 L107 84 C106 88 104 92 102 95 L108 106 L97 117 L86 111 C83 113 79 115 75 116 L72 128 H56 L53 116 C49 115 45 113 42 111 L31 117 L20 106 L26 95 C24 92 22 88 21 84 L9 81 V65 L21 62 C22 58 24 54 26 51 L20 40 L31 29 L42 35 C45 33 49 31 53 30 L56 18 Z"
            transform="translate(0 -9) scale(0.92) translate(5 8)"
            fill="#2A1254"
            stroke="#E9D5FF"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <circle cx="64" cy="64" r="18" fill="#16092B" stroke="#FBBF24" strokeWidth="3.5" />
          <circle cx="64" cy="64" r="6" fill="#C77DFF" />
        </svg>
      );

    case 'nav_icon_friends':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <circle cx="50" cy="46" r="15" fill="#2A1254" stroke="#E9D5FF" strokeWidth="4" />
          <path d="M24 98 C24 80 35 70 50 70 C65 70 76 80 76 98" fill="#2A1254" stroke="#E9D5FF" strokeWidth="4" strokeLinecap="round" />
          <circle cx="84" cy="50" r="12" fill="#4C1D95" stroke="#FBBF24" strokeWidth="3.5" />
          <path d="M74 72 C88 72 100 81 102 98" stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'nav_icon_messages':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <path d="M22 32 C22 26 27 22 33 22 H95 C101 22 106 26 106 32 V78 C106 84 101 88 95 88 H50 L28 106 V88 H33 C27 88 22 84 22 78 V32 Z" fill="#2A1254" stroke="#E9D5FF" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="46" cy="55" r="5" fill="#C77DFF" />
          <circle cx="64" cy="55" r="5" fill="#FBBF24" />
          <circle cx="82" cy="55" r="5" fill="#C77DFF" />
        </svg>
      );

    case 'nav_icon_notifications':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <path d="M64 20 C46 20 34 34 34 52 V76 L24 90 H104 L94 76 V52 C94 34 82 20 64 20 Z" fill="#2A1254" stroke="#E9D5FF" strokeWidth="4" strokeLinejoin="round" />
          <path d="M52 94 C52 101 57 107 64 107 C71 107 76 101 76 94" stroke="#FBBF24" strokeWidth="4" strokeLinecap="round" />
          <circle cx="88" cy="34" r="9" fill="#F59E0B" stroke="#FEF08A" strokeWidth="2.5" />
        </svg>
      );

    case 'nav_icon_profile':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <circle cx="64" cy="64" r="44" fill="#1E0B3B" stroke="#C77DFF" strokeWidth="4" />
          <circle cx="64" cy="50" r="15" fill="#5B21B6" stroke="#FBBF24" strokeWidth="3.5" />
          <path d="M36 94 C40 78 51 71 64 71 C77 71 88 78 92 94" stroke="#E9D5FF" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'nav_btn_bg': {
      const p = getButtonStatePalette(state, state === 'selected' ? 'violet' : 'navy');
      return (
        <svg viewBox="0 0 256 76" fill="none">
          <defs>
            <linearGradient id={`${uid}_g`} x1="0" y1="0" x2="256" y2="76" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={p.fillTop} />
              <stop offset="100%" stopColor={p.fillBottom} />
            </linearGradient>
          </defs>
          <g opacity={p.opacity} transform={`translate(0 ${p.offsetY})`}>
            <rect x="6" y="6" width="244" height="62" rx="12" fill={`url(#${uid}_g)`} stroke={p.stroke} strokeWidth="2.2" />
            <rect x="10" y="10" width="236" height="54" rx="9" fill="none" stroke={p.innerStroke} strokeWidth="1" strokeOpacity="0.6" />
            {state === 'selected' && <rect x="10" y="18" width="5" height="38" rx="2.5" fill="#FBBF24" />}
          </g>
        </svg>
      );
    }

    // 03_Profile
    case 'profile_avatar_frame':
      return (
        <svg viewBox="0 0 256 256" fill="none">
          <defs>
            <linearGradient id={`${uid}_gold`} x1="20" y1="20" x2="236" y2="236" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#9D4EDD" />
            </linearGradient>
          </defs>
          <circle cx="128" cy="128" r="108" fill="none" stroke="#16092B" strokeWidth="14" />
          <circle cx="128" cy="128" r="108" fill="none" stroke={`url(#${uid}_gold)`} strokeWidth="4.5" />
          <circle cx="128" cy="128" r="97" fill="none" stroke="#C77DFF" strokeWidth="1.5" strokeOpacity="0.7" />
          <polygon points="128,10 137,24 128,34 119,24" fill="#FDE047" />
          <polygon points="128,246 137,232 128,222 119,232" fill="#C77DFF" />
          <polygon points="10,128 24,119 34,128 24,137" fill="#F59E0B" />
          <polygon points="246,128 232,119 222,128 232,137" fill="#F59E0B" />
        </svg>
      );

    case 'profile_level_badge':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <polygon points="64,12 108,36 108,92 64,116 20,92 20,36" fill="#1D0B3B" stroke="#FBBF24" strokeWidth="4" />
          <polygon points="64,22 98,42 98,86 64,106 30,86 30,42" fill="#3B1578" fillOpacity="0.6" stroke="#C77DFF" strokeWidth="1.5" />
        </svg>
      );

    case 'profile_xp_bar_bg':
      return (
        <svg viewBox="0 0 400 36" fill="none">
          <rect x="4" y="4" width="392" height="28" rx="14" fill="#0B0D18" stroke="#5B21B6" strokeWidth="2.5" />
          <rect x="8" y="8" width="384" height="20" rx="10" fill="#131629" />
        </svg>
      );

    case 'profile_xp_bar_fill':
      return (
        <svg viewBox="0 0 384 20" fill="none">
          <defs>
            <linearGradient id={`${uid}_xp`} x1="0" y1="0" x2="384" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="65%" stopColor="#C77DFF" />
              <stop offset="100%" stopColor="#FBBF24" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="384" height="20" rx="10" fill={`url(#${uid}_xp)`} />
          <rect x="2" y="2" width="380" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.28" />
        </svg>
      );

    case 'profile_rank_badge':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <path d="M64 10 L102 28 L112 68 L64 118 L16 68 L26 28 Z" fill="#1A0B2E" stroke="#F59E0B" strokeWidth="4" />
          <path d="M64 22 L92 36 L98 66 L64 104 L30 66 L36 36 Z" fill="#4C1D95" stroke="#FDE047" strokeWidth="2" />
          <polygon points="64,34 80,58 64,86 48,58" fill="#C77DFF" fillOpacity="0.45" stroke="#FEF08A" strokeWidth="1.5" />
        </svg>
      );

    case 'profile_crown_icon':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <path d="M18 90 L26 40 L48 62 L64 28 L80 62 L102 40 L110 90 H18 Z" fill="#F59E0B" stroke="#FEF08A" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="20" y="92" width="88" height="14" rx="4" fill="#B45309" stroke="#FDE047" strokeWidth="2.5" />
          <circle cx="64" cy="24" r="6" fill="#FEF08A" />
          <circle cx="24" cy="36" r="5" fill="#FDE047" />
          <circle cx="104" cy="36" r="5" fill="#FDE047" />
        </svg>
      );

    case 'profile_online_indicator':
      return (
        <svg viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="18" fill="#0B0D18" stroke="#10B981" strokeWidth="3" />
          <circle cx="24" cy="24" r="11" fill="#22C55E" />
          <circle cx="20" cy="20" r="3.5" fill="#BBF7D0" />
        </svg>
      );

    case 'profile_nameplate_bg':
      return (
        <svg viewBox="0 0 420 72" fill="none">
          <path d="M16 8 H392 L412 36 L392 64 H16 L4 36 Z" fill="#150C2B" fillOpacity="0.92" stroke="#9D4EDD" strokeWidth="2" />
          <path d="M22 14 H388 L404 36 L388 58 H22" fill="none" stroke="#F59E0B" strokeOpacity="0.45" strokeWidth="1.2" />
        </svg>
      );

    case 'profile_stats_panel_bg':
      return (
        <svg viewBox="0 0 512 320" fill="none">
          <rect x="6" y="6" width="500" height="308" rx="16" fill="#101223" fillOpacity="0.95" stroke="#7C3AED" strokeWidth="2.2" />
          <rect x="14" y="14" width="484" height="292" rx="11" fill="none" stroke="#C77DFF" strokeOpacity="0.25" strokeWidth="1.2" />
          <path d="M24 62 H488" stroke="#5B21B6" strokeOpacity="0.65" strokeWidth="1.5" />
          <polygon points="6,28 28,6 6,6" fill="#F59E0B" fillOpacity="0.85" />
          <polygon points="506,28 484,6 506,6" fill="#F59E0B" fillOpacity="0.85" />
        </svg>
      );

    // 02_Lobby Shortcuts
    case 'shortcut_events':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <rect x="22" y="28" width="84" height="78" rx="10" fill="#2A1254" stroke="#E9D5FF" strokeWidth="3.5" />
          <path d="M22 48 H106" stroke="#FBBF24" strokeWidth="3.5" />
          <rect x="40" y="18" width="10" height="18" rx="3" fill="#F59E0B" />
          <rect x="78" y="18" width="10" height="18" rx="3" fill="#F59E0B" />
          <polygon points="64,58 70,71 84,73 74,83 76,97 64,90 52,97 54,83 44,73 58,71" fill="#FBBF24" stroke="#FEF08A" strokeWidth="2" />
        </svg>
      );

    case 'shortcut_battlepass':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <path d="M32 22 H96 L104 42 V92 L64 112 L24 92 V42 Z" fill="#2D1259" stroke="#FBBF24" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M48 44 H80 L74 74 L64 84 L54 74 Z" fill="#9D4EDD" stroke="#FEF08A" strokeWidth="2.5" />
          <circle cx="64" cy="58" r="7" fill="#FDE047" />
        </svg>
      );

    case 'shortcut_daily_rewards':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <rect x="24" y="48" width="80" height="56" rx="8" fill="#2A1254" stroke="#FBBF24" strokeWidth="3.5" />
          <rect x="18" y="34" width="92" height="20" rx="5" fill="#5B21B6" stroke="#FEF08A" strokeWidth="3" />
          <rect x="57" y="34" width="14" height="70" fill="#F59E0B" stroke="#FEF08A" strokeWidth="2" />
          <path d="M64 34 C50 20 38 24 44 34 M64 34 C78 20 90 24 84 34" stroke="#FDE047" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'shortcut_limited_offers':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <path d="M64 16 L76 34 L98 28 L94 50 L112 64 L94 78 L98 100 L76 94 L64 112 L52 94 L30 100 L34 78 L16 64 L34 50 L30 28 L52 34 Z" fill="#9A3412" stroke="#FBBF24" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="64,38 82,64 64,90 46,64" fill="#FDE047" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
      );

    case 'shortcut_lucky_spin':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <circle cx="64" cy="68" r="42" fill="#2A1254" stroke="#FBBF24" strokeWidth="4" />
          <line x1="64" y1="26" x2="64" y2="110" stroke="#C77DFF" strokeWidth="2.5" />
          <line x1="22" y1="68" x2="106" y2="68" stroke="#C77DFF" strokeWidth="2.5" />
          <line x1="34" y1="38" x2="94" y2="98" stroke="#9D4EDD" strokeWidth="2" />
          <line x1="94" y1="38" x2="34" y2="98" stroke="#9D4EDD" strokeWidth="2" />
          <circle cx="64" cy="68" r="11" fill="#F59E0B" stroke="#FEF08A" strokeWidth="3" />
          <polygon points="64,34 56,16 72,16" fill="#FDE047" stroke="#B45309" strokeWidth="2" />
        </svg>
      );

    case 'shortcut_leaderboard':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <rect x="20" y="64" width="24" height="42" rx="4" fill="#3B1578" stroke="#C77DFF" strokeWidth="3" />
          <rect x="52" y="34" width="24" height="72" rx="4" fill="#5B21B6" stroke="#FBBF24" strokeWidth="3.5" />
          <rect x="84" y="52" width="24" height="54" rx="4" fill="#3B1578" stroke="#06B6D4" strokeWidth="3" />
          <polygon points="64,14 68,22 77,23 70,29 72,38 64,33 56,38 58,29 51,23 60,22" fill="#FDE047" />
        </svg>
      );

    case 'shortcut_achievements':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <path d="M40 24 H88 V52 C88 68 78 78 64 78 C50 78 40 68 40 52 V24 Z" fill="#F59E0B" stroke="#FEF08A" strokeWidth="3.5" />
          <path d="M40 32 H24 V48 C24 56 32 62 40 62" stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M88 32 H104 V48 C104 56 96 62 88 62" stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="58" y="78" width="12" height="18" fill="#D97706" />
          <rect x="42" y="96" width="44" height="12" rx="3" fill="#2A1254" stroke="#FBBF24" strokeWidth="3" />
        </svg>
      );

    case 'shortcut_mail':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <rect x="20" y="32" width="88" height="64" rx="10" fill="#2A1254" stroke="#E9D5FF" strokeWidth="3.5" />
          <path d="M24 36 L64 68 L104 36" stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'shortcut_friends':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <circle cx="48" cy="48" r="14" fill="#2A1254" stroke="#38BDF8" strokeWidth="3.5" />
          <path d="M24 98 C24 81 35 72 48 72 C61 72 72 81 72 98" fill="#2A1254" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="84" cy="52" r="12" fill="#4C1D95" stroke="#FBBF24" strokeWidth="3.5" />
          <path d="M74 74 C88 74 98 83 100 98" stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'lobby_shortcut_card_bg': {
      const p = getButtonStatePalette(state, 'navy');
      return (
        <svg viewBox="0 0 240 84" fill="none">
          <g opacity={p.opacity} transform={`translate(0 ${p.offsetY})`}>
            <rect x="4" y="4" width="232" height="76" rx="12" fill={p.fillTop} stroke={p.stroke} strokeWidth="2" />
            <rect x="8" y="8" width="224" height="68" rx="9" fill={p.fillBottom} fillOpacity="0.65" stroke={p.innerStroke} strokeWidth="1" />
            <circle cx="42" cy="42" r="24" fill="#120926" stroke={p.accent} strokeWidth="1.5" strokeOpacity="0.6" />
          </g>
        </svg>
      );
    }

    // 02_Lobby Character Selection
    case 'lobby_char_nameplate':
      return (
        <svg viewBox="0 0 360 64" fill="none">
          <path d="M24 8 H336 L354 32 L336 56 H24 L6 32 Z" fill="#160B2E" fillOpacity="0.9" stroke="#F59E0B" strokeWidth="2" />
          <path d="M32 14 H328 L342 32 L328 50 H32 L18 32 Z" fill="none" stroke="#C77DFF" strokeOpacity="0.45" strokeWidth="1" />
        </svg>
      );

    case 'lobby_player_nameplate':
      return (
        <svg viewBox="0 0 320 56" fill="none">
          <rect x="4" y="4" width="312" height="48" rx="10" fill="#121528" fillOpacity="0.9" stroke="#7C3AED" strokeWidth="2" />
          <line x1="18" y1="44" x2="302" y2="44" stroke="#9D4EDD" strokeOpacity="0.4" strokeWidth="1.5" />
        </svg>
      );

    case 'lobby_element_badge_fire':
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <circle cx="48" cy="48" r="40" fill="#2A0E0E" stroke="#F97316" strokeWidth="3.5" />
          <path d="M48 18 C58 32 68 42 68 56 C68 68 59 76 48 76 C37 76 28 68 28 56 C28 44 38 36 42 28 C44 36 48 38 48 18 Z" fill="#EF4444" stroke="#FDE047" strokeWidth="2.5" />
          <path d="M48 44 C53 50 56 55 56 61 C56 66 52 70 48 70 C44 70 40 66 40 61 C40 55 44 50 48 44 Z" fill="#FDE047" />
        </svg>
      );

    case 'lobby_element_badge_water':
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <circle cx="48" cy="48" r="40" fill="#082436" stroke="#06B6D4" strokeWidth="3.5" />
          <path d="M48 18 C62 36 70 48 70 58 C70 70 60 78 48 78 C36 78 26 70 26 58 C26 48 34 36 48 18 Z" fill="#0284C7" stroke="#BAE6FD" strokeWidth="2.5" />
          <path d="M38 56 C38 64 43 69 49 69" stroke="#E0F2FE" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'lobby_element_badge_nature':
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <circle cx="48" cy="48" r="40" fill="#06291E" stroke="#10B981" strokeWidth="3.5" />
          <path d="M68 24 C42 24 26 42 28 68 C54 70 72 54 68 24 Z" fill="#059669" stroke="#A7F3D0" strokeWidth="2.5" />
          <path d="M28 68 L60 34" stroke="#6EE7B7" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'lobby_element_badge_lightning':
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <circle cx="48" cy="48" r="40" fill="#291E05" stroke="#FACC15" strokeWidth="3.5" />
          <polygon points="54,18 30,52 47,52 40,78 68,42 50,42" fill="#FACC15" stroke="#FEF08A" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );

    case 'lobby_char_arrow_left': {
      const p = getButtonStatePalette(state, 'violet');
      return (
        <svg viewBox="0 0 80 80" fill="none">
          <g opacity={p.opacity}>
            <circle cx="40" cy="40" r="32" fill={p.fillBottom} stroke={p.stroke} strokeWidth="2.5" />
            <path d="M46 24 L28 40 L46 56" stroke={p.accent} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      );
    }

    case 'lobby_char_arrow_right': {
      const p = getButtonStatePalette(state, 'violet');
      return (
        <svg viewBox="0 0 80 80" fill="none">
          <g opacity={p.opacity}>
            <circle cx="40" cy="40" r="32" fill={p.fillBottom} stroke={p.stroke} strokeWidth="2.5" />
            <path d="M34 24 L52 40 L34 56" stroke={p.accent} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      );
    }

    case 'lobby_char_portrait_frame':
      return (
        <svg viewBox="0 0 180 220" fill="none">
          <rect x="6" y="6" width="168" height="208" rx="14" fill="none" stroke="#7C3AED" strokeWidth="3" />
          <rect x="12" y="12" width="156" height="196" rx="10" fill="none" stroke="#C77DFF" strokeOpacity="0.35" strokeWidth="1.2" />
          <path d="M6 28 V14 C6 9 10 6 15 6 H30" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <path d="M174 28 V14 C174 9 170 6 165 6 H150" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <path d="M6 192 V206 C6 211 10 214 15 214 H30" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <path d="M174 192 V206 C174 211 170 214 165 214 H150" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'lobby_char_selected_frame':
      return (
        <svg viewBox="0 0 180 220" fill="none">
          <rect x="6" y="6" width="168" height="208" rx="14" fill="none" stroke="#FBBF24" strokeWidth="4" />
          <rect x="13" y="13" width="154" height="194" rx="10" fill="none" stroke="#FEF08A" strokeWidth="1.5" />
          <polygon points="90,2 98,12 90,20 82,12" fill="#FDE047" />
          <polygon points="90,218 98,208 90,200 82,208" fill="#FDE047" />
        </svg>
      );

    case 'lobby_char_locked_frame':
      return (
        <svg viewBox="0 0 180 220" fill="none">
          <rect x="6" y="6" width="168" height="208" rx="14" fill="#0B0D18" fillOpacity="0.65" stroke="#475569" strokeWidth="3" />
          <rect x="68" y="96" width="44" height="36" rx="6" fill="#1E293B" stroke="#94A3B8" strokeWidth="3" />
          <path d="M77 96 V84 C77 77 83 72 90 72 C97 72 103 77 103 84 V96" stroke="#94A3B8" strokeWidth="3" />
          <circle cx="90" cy="114" r="4" fill="#CBD5E1" />
        </svg>
      );

    case 'lobby_char_rarity_indicator':
      return (
        <svg viewBox="0 0 120 32" fill="none">
          <polygon points="16,4 19,12 27,13 21,18 23,26 16,22 9,26 11,18 5,13 13,12" fill="#FBBF24" />
          <polygon points="44,4 47,12 55,13 49,18 51,26 44,22 37,26 39,18 33,13 41,12" fill="#FBBF24" />
          <polygon points="72,4 75,12 83,13 77,18 79,26 72,22 65,26 67,18 61,13 69,12" fill="#FBBF24" />
          <polygon points="100,4 103,12 111,13 105,18 107,26 100,22 93,26 95,18 89,13 97,12" fill="#C77DFF" />
        </svg>
      );

    // 02_Lobby Main Actions
    case 'lobby_btn_quick_match': {
      const p = getButtonStatePalette(state, 'primary-gold');
      return (
        <svg viewBox="0 0 420 112" fill="none">
          <defs>
            <linearGradient id={`${uid}_qm`} x1="0" y1="0" x2="420" y2="112" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={p.fillTop} />
              <stop offset="100%" stopColor={p.fillBottom} />
            </linearGradient>
          </defs>
          <g opacity={p.opacity} transform={`translate(0 ${p.offsetY})`}>
            <path d="M26 10 H394 L412 56 L394 102 H26 L8 56 Z" fill={`url(#${uid}_qm)`} stroke={p.stroke} strokeWidth="3" />
            <path d="M32 18 H388 L402 56 L388 94 H32 L18 56 Z" fill="none" stroke={p.innerStroke} strokeWidth="1.2" />
            <polygon points="16,56 28,44 36,56 28,68" fill={p.accent} />
            <polygon points="404,56 392,44 384,56 392,68" fill={p.accent} />
          </g>
        </svg>
      );
    }

    case 'lobby_btn_create_room':
    case 'lobby_btn_join_room':
    case 'lobby_btn_practice':
    case 'lobby_btn_ai_mode': {
      const variant =
        id === 'lobby_btn_create_room'
          ? 'violet'
          : id === 'lobby_btn_join_room'
          ? 'cyan'
          : 'navy';
      const p = getButtonStatePalette(state, variant);
      return (
        <svg viewBox="0 0 280 80" fill="none">
          <defs>
            <linearGradient id={`${uid}_b`} x1="0" y1="0" x2="280" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={p.fillTop} />
              <stop offset="100%" stopColor={p.fillBottom} />
            </linearGradient>
          </defs>
          <g opacity={p.opacity} transform={`translate(0 ${p.offsetY})`}>
            <rect x="6" y="6" width="268" height="66" rx="12" fill={`url(#${uid}_b)`} stroke={p.stroke} strokeWidth="2.2" />
            <rect x="11" y="11" width="258" height="56" rx="8" fill="none" stroke={p.innerStroke} strokeWidth="1" />
          </g>
        </svg>
      );
    }

    case 'lobby_btn_play': {
      const p = getButtonStatePalette(state, 'primary-gold');
      return (
        <svg viewBox="0 0 320 92" fill="none">
          <g opacity={p.opacity} transform={`translate(0 ${p.offsetY})`}>
            <rect x="8" y="8" width="304" height="74" rx="16" fill={p.fillTop} stroke={p.stroke} strokeWidth="3" />
            <rect x="14" y="14" width="292" height="62" rx="12" fill={p.fillBottom} fillOpacity="0.4" stroke={p.innerStroke} strokeWidth="1.2" />
            <polygon points="48,32 70,45 48,58" fill={p.accent} />
          </g>
        </svg>
      );
    }

    case 'lobby_btn_mode_select': {
      const p = getButtonStatePalette(state, 'navy');
      return (
        <svg viewBox="0 0 340 84" fill="none">
          <g opacity={p.opacity} transform={`translate(0 ${p.offsetY})`}>
            <rect x="6" y="6" width="328" height="72" rx="12" fill={p.fillTop} stroke={p.stroke} strokeWidth="2.2" />
            <path d="M294 34 L306 46 L318 34" stroke={p.accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      );
    }

    case 'lobby_arena_arrow_left':
    case 'lobby_arena_arrow_right': {
      const p = getButtonStatePalette(state, 'navy');
      const isLeft = id === 'lobby_arena_arrow_left';
      return (
        <svg viewBox="0 0 64 64" fill="none">
          <g opacity={p.opacity}>
            <rect x="6" y="6" width="52" height="52" rx="12" fill={p.fillTop} stroke={p.stroke} strokeWidth="2" />
            <path
              d={isLeft ? 'M37 20 L24 32 L37 44' : 'M27 20 L40 32 L27 44'}
              stroke={p.accent}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      );
    }

    case 'lobby_arena_preview_frame':
      return (
        <svg viewBox="0 0 480 270" fill="none">
          <rect x="6" y="6" width="468" height="258" rx="16" fill="none" stroke="#9D4EDD" strokeWidth="3" />
          <rect x="12" y="12" width="456" height="246" rx="12" fill="none" stroke="#F59E0B" strokeOpacity="0.5" strokeWidth="1.2" />
          <path d="M6 34 V16 C6 10 10 6 16 6 H36" stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M474 34 V16 C474 10 470 6 464 6 H444" stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M6 236 V254 C6 260 10 264 16 264 H36" stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M474 236 V254 C474 260 470 264 464 264 H444" stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    // 05_GameModes
    case 'mode_icon_classic':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <path d="M32 96 L96 32 M82 28 L100 28 L100 46" stroke="#FBBF24" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M96 96 L32 32 M46 28 L28 28 L28 46" stroke="#C77DFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="64" cy="64" r="12" fill="#2A1254" stroke="#FDE047" strokeWidth="3" />
        </svg>
      );

    case 'mode_icon_ranked':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <path d="M64 14 L104 38 V78 L64 114 L24 78 V38 Z" fill="#2A1254" stroke="#FBBF24" strokeWidth="4" />
          <path d="M36 46 L50 64 L64 38 L78 64 L92 46 L86 80 H42 Z" fill="#F59E0B" stroke="#FEF08A" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );

    case 'mode_icon_casual':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <circle cx="64" cy="64" r="40" fill="#1E0B3B" stroke="#06B6D4" strokeWidth="4" />
          <polygon points="64,34 86,64 64,94 42,64" fill="#22D3EE" fillOpacity="0.4" stroke="#BAE6FD" strokeWidth="3" />
        </svg>
      );

    case 'mode_icon_bot_ai':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <rect x="26" y="34" width="76" height="62" rx="14" fill="#1E1B3A" stroke="#C77DFF" strokeWidth="4" />
          <line x1="64" y1="18" x2="64" y2="34" stroke="#FBBF24" strokeWidth="4" strokeLinecap="round" />
          <circle cx="64" cy="16" r="5" fill="#FDE047" />
          <circle cx="48" cy="62" r="7" fill="#38BDF8" />
          <circle cx="80" cy="62" r="7" fill="#38BDF8" />
          <rect x="46" y="78" width="36" height="6" rx="3" fill="#A78BFA" />
        </svg>
      );

    case 'mode_icon_practice':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <circle cx="64" cy="64" r="42" fill="#1E0B3B" stroke="#10B981" strokeWidth="4" />
          <circle cx="64" cy="64" r="24" fill="none" stroke="#6EE7B7" strokeWidth="3.5" />
          <circle cx="64" cy="64" r="8" fill="#FBBF24" />
        </svg>
      );

    case 'mode_icon_custom':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <rect x="24" y="24" width="80" height="80" rx="16" fill="#2A1254" stroke="#A855F7" strokeWidth="4" />
          <line x1="42" y1="48" x2="86" y2="48" stroke="#E9D5FF" strokeWidth="4" strokeLinecap="round" />
          <circle cx="56" cy="48" r="7" fill="#FBBF24" />
          <line x1="42" y1="78" x2="86" y2="78" stroke="#E9D5FF" strokeWidth="4" strokeLinecap="round" />
          <circle cx="74" cy="78" r="7" fill="#38BDF8" />
        </svg>
      );

    case 'mode_icon_training':
      return (
        <svg viewBox="0 0 128 128" fill="none">
          <path d="M64 20 L82 40 V88 L64 108 L46 88 V40 Z" fill="#2A1254" stroke="#F59E0B" strokeWidth="4" />
          <line x1="30" y1="54" x2="98" y2="54" stroke="#FBBF24" strokeWidth="5" strokeLinecap="round" />
          <circle cx="64" cy="34" r="10" fill="#5B21B6" stroke="#E9D5FF" strokeWidth="3" />
        </svg>
      );

    case 'mode_card_bg':
      return (
        <svg viewBox="0 0 360 180" fill="none">
          <rect x="6" y="6" width="348" height="168" rx="14" fill="#131629" fillOpacity="0.95" stroke="#5B21B6" strokeWidth="2" />
          <rect x="12" y="12" width="336" height="156" rx="10" fill="none" stroke="#9D4EDD" strokeOpacity="0.25" strokeWidth="1" />
        </svg>
      );

    case 'mode_card_selected_bg':
      return (
        <svg viewBox="0 0 360 180" fill="none">
          <defs>
            <linearGradient id={`${uid}_ms`} x1="0" y1="0" x2="360" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2D1259" />
              <stop offset="100%" stopColor="#160B2E" />
            </linearGradient>
          </defs>
          <rect x="6" y="6" width="348" height="168" rx="14" fill={`url(#${uid}_ms)`} stroke="#FBBF24" strokeWidth="3" />
          <rect x="12" y="12" width="336" height="156" rx="10" fill="none" stroke="#C77DFF" strokeOpacity="0.5" strokeWidth="1.2" />
          <polygon points="342,6 354,6 354,18" fill="#FBBF24" />
        </svg>
      );

    case 'mode_lock_indicator':
      return (
        <svg viewBox="0 0 64 64" fill="none">
          <circle cx="32" cy="32" r="26" fill="#0B0D18" fillOpacity="0.88" stroke="#64748B" strokeWidth="2.5" />
          <rect x="20" y="29" width="24" height="18" rx="4" fill="#1E293B" stroke="#CBD5E1" strokeWidth="2.5" />
          <path d="M25 29 V23 C25 19 28 16 32 16 C36 16 39 19 39 23 V29" stroke="#CBD5E1" strokeWidth="2.5" />
        </svg>
      );

    case 'mode_desc_area_bg':
      return (
        <svg viewBox="0 0 320 64" fill="none">
          <rect x="2" y="2" width="316" height="60" rx="8" fill="#0B0D18" fillOpacity="0.72" stroke="#312E81" strokeWidth="1.5" />
        </svg>
      );

    case 'mode_player_count_bg':
      return (
        <svg viewBox="0 0 112 36" fill="none">
          <rect x="2" y="2" width="108" height="32" rx="8" fill="#1E1B3A" stroke="#7C3AED" strokeWidth="1.5" />
        </svg>
      );

    default:
      return null;
  }
}
