import React from 'react';
import { AssetState } from '../../types/assets';

export function renderBatch3Asset(
  id: string,
  state: AssetState = 'default',
  uidPrefix = 'b3'
): React.ReactElement | null {
  const uid = `${uidPrefix}_${id}_${state}`.replace(/[^a-zA-Z0-9_]/g, '');

  switch (id) {
    // 08_LoadingScreen — 3-Layer Separated Loading Bar + Elements
    case 'loading_bar_frame':
      return (
        <svg viewBox="0 0 1024 88" fill="none">
          <defs>
            <linearGradient id={`${uid}_fr`} x1="0" y1="0" x2="1024" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="50%" stopColor="#C77DFF" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
          {/* Transparent decorative outer frame ONLY */}
          <path d="M26 12 H998 L1016 44 L998 76 H26 L8 44 Z" fill="none" stroke={`url(#${uid}_fr)`} strokeWidth="3.5" />
          <path d="M34 19 H990 L1004 44 L990 69 H34 L20 44 Z" fill="none" stroke="#9D4EDD" strokeOpacity="0.45" strokeWidth="1.2" />
          <polygon points="8,44 22,30 30,44 22,58" fill="#FBBF24" />
          <polygon points="1016,44 1002,30 994,44 1002,58" fill="#FBBF24" />
        </svg>
      );

    case 'loading_bar_track':
      return (
        <svg viewBox="0 0 960 36" fill="none">
          {/* Layer 2: Empty progress track */}
          <rect x="2" y="2" width="956" height="32" rx="16" fill="#0B0D18" fillOpacity="0.92" stroke="#3B1578" strokeWidth="2" />
          <rect x="6" y="6" width="948" height="24" rx="12" fill="#131629" />
        </svg>
      );

    case 'loading_bar_fill':
      return (
        <svg viewBox="0 0 948 24" fill="none">
          <defs>
            <linearGradient id={`${uid}_fl`} x1="0" y1="0" x2="948" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6D28D9" />
              <stop offset="50%" stopColor="#C77DFF" />
              <stop offset="85%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#FEF08A" />
            </linearGradient>
          </defs>
          {/* Layer 3: Resizable progress fill */}
          <rect x="0" y="0" width="948" height="24" rx="12" fill={`url(#${uid}_fl)`} />
          <rect x="4" y="3" width="940" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.3" />
        </svg>
      );

    case 'loading_spinner':
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <circle cx="48" cy="48" r="36" stroke="#2D1259" strokeWidth="6" />
          <path d="M48 12 A36 36 0 0 1 84 48" stroke="#C77DFF" strokeWidth="6" strokeLinecap="round" />
          <path d="M48 84 A36 36 0 0 1 12 48" stroke="#FBBF24" strokeWidth="6" strokeLinecap="round" />
          <polygon points="48,34 58,48 48,62 38,48" fill="#F59E0B" />
        </svg>
      );

    case 'loading_elemental_emblem':
      return (
        <svg viewBox="0 0 192 192" fill="none">
          <circle cx="96" cy="96" r="82" fill="#120926" fillOpacity="0.88" stroke="#9D4EDD" strokeWidth="3" />
          <circle cx="96" cy="96" r="68" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="10 6" />
          <path d="M96 26 L112 62 L96 76 L80 62 Z" fill="#F97316" stroke="#FDE047" strokeWidth="1.5" />
          <path d="M166 96 L130 112 L116 96 L130 80 Z" fill="#06B6D4" stroke="#BAE6FD" strokeWidth="1.5" />
          <path d="M96 166 L80 130 L96 116 L112 130 Z" fill="#10B981" stroke="#A7F3D0" strokeWidth="1.5" />
          <path d="M26 96 L62 80 L76 96 L62 112 Z" fill="#FACC15" stroke="#FEF08A" strokeWidth="1.5" />
          <polygon points="96,66 122,96 96,126 70,96" fill="#5B21B6" stroke="#FDE047" strokeWidth="2.5" />
        </svg>
      );

    case 'loading_match_prep_badge':
      return (
        <svg viewBox="0 0 320 56" fill="none">
          <path d="M18 6 H302 L314 28 L302 50 H18 L6 28 Z" fill="#1A0B33" fillOpacity="0.92" stroke="#F59E0B" strokeWidth="2" />
          <circle cx="28" cy="28" r="5" fill="#FDE047" />
          <circle cx="292" cy="28" r="5" fill="#FDE047" />
        </svg>
      );

    case 'loading_player_portrait_frame':
      return (
        <svg viewBox="0 0 180 260" fill="none">
          <rect x="6" y="6" width="168" height="248" rx="14" fill="none" stroke="#7C3AED" strokeWidth="3" />
          <rect x="12" y="12" width="156" height="236" rx="10" fill="none" stroke="#F59E0B" strokeOpacity="0.4" strokeWidth="1.2" />
          <path d="M6 212 H174" stroke="#7C3AED" strokeWidth="2" />
        </svg>
      );

    case 'loading_team_panel':
      return (
        <svg viewBox="0 0 1000 300" fill="none">
          <rect x="6" y="6" width="988" height="288" rx="16" fill="#0B0D18" fillOpacity="0.72" stroke="#6D28D9" strokeWidth="2" />
          <line x1="24" y1="48" x2="976" y2="48" stroke="#5B21B6" strokeOpacity="0.5" strokeWidth="1.5" />
        </svg>
      );

    default:
      return null;
  }
}
