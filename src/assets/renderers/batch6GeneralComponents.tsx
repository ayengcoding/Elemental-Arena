import React from 'react';
import { AssetState } from '../../types/assets';
import { getButtonStatePalette } from './svgUtils';

export function renderBatch6Asset(
  id: string,
  state: AssetState = 'default',
  uidPrefix = 'b6'
): React.ReactElement | null {
  const uid = `${uidPrefix}_${id}_${state}`.replace(/[^a-zA-Z0-9_]/g, '');

  switch (id) {
    // 17_General_Components
    case 'gen_btn_small_rect': {
      const p = getButtonStatePalette(state, 'violet');
      return (
        <svg viewBox="0 0 180 56" fill="none">
          <g opacity={p.opacity} transform={`translate(0 ${p.offsetY})`}>
            <rect x="4" y="4" width="172" height="46" rx="10" fill={p.fillTop} stroke={p.stroke} strokeWidth="2" />
            <rect x="8" y="8" width="164" height="38" rx="7" fill="none" stroke={p.innerStroke} strokeWidth="1" />
          </g>
        </svg>
      );
    }

    case 'gen_btn_large_rect': {
      const p = getButtonStatePalette(state, 'primary-gold');
      return (
        <svg viewBox="0 0 360 88" fill="none">
          <g opacity={p.opacity} transform={`translate(0 ${p.offsetY})`}>
            <rect x="6" y="6" width="348" height="74" rx="14" fill={p.fillTop} stroke={p.stroke} strokeWidth="2.8" />
            <rect x="12" y="12" width="336" height="62" rx="10" fill="none" stroke={p.innerStroke} strokeWidth="1.2" />
          </g>
        </svg>
      );
    }

    case 'gen_btn_circular': {
      const p = getButtonStatePalette(state, 'violet');
      return (
        <svg viewBox="0 0 96 96" fill="none">
          <g opacity={p.opacity} transform={`translate(0 ${p.offsetY})`}>
            <circle cx="48" cy="48" r="40" fill={p.fillTop} stroke={p.stroke} strokeWidth="2.5" />
            <circle cx="48" cy="48" r="34" fill="none" stroke={p.innerStroke} strokeWidth="1" />
          </g>
        </svg>
      );
    }

    case 'gen_btn_pill': {
      const p = getButtonStatePalette(state, 'cyan');
      return (
        <svg viewBox="0 0 220 60" fill="none">
          <g opacity={p.opacity} transform={`translate(0 ${p.offsetY})`}>
            <rect x="4" y="4" width="212" height="50" rx="25" fill={p.fillTop} stroke={p.stroke} strokeWidth="2.2" />
            <rect x="9" y="9" width="202" height="40" rx="20" fill="none" stroke={p.innerStroke} strokeWidth="1" />
          </g>
        </svg>
      );
    }

    case 'gen_btn_square_icon': {
      const p = getButtonStatePalette(state, 'navy');
      return (
        <svg viewBox="0 0 88 88" fill="none">
          <g opacity={p.opacity} transform={`translate(0 ${p.offsetY})`}>
            <rect x="6" y="6" width="76" height="74" rx="14" fill={p.fillTop} stroke={p.stroke} strokeWidth="2.2" />
            <rect x="12" y="12" width="64" height="62" rx="10" fill="none" stroke={p.innerStroke} strokeWidth="1" />
          </g>
        </svg>
      );
    }

    case 'gen_small_badge':
      return (
        <svg viewBox="0 0 96 36" fill="none">
          <rect x="2" y="2" width="92" height="32" rx="8" fill="#2D1259" stroke="#C77DFF" strokeWidth="2" />
        </svg>
      );

    case 'gen_notification_badge':
      return (
        <svg viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="16" fill="#DC2626" stroke="#FEF08A" strokeWidth="2.5" />
        </svg>
      );

    case 'gen_tooltip_bg':
      return (
        <svg viewBox="0 0 280 120" fill="none">
          <rect x="6" y="6" width="268" height="96" rx="10" fill="#101223" fillOpacity="0.96" stroke="#9D4EDD" strokeWidth="2" />
          <polygon points="128,102 140,116 152,102" fill="#101223" stroke="#9D4EDD" strokeWidth="2" />
        </svg>
      );

    case 'gen_modal_bg':
      return (
        <svg viewBox="0 0 560 380" fill="none">
          <rect x="6" y="6" width="548" height="368" rx="18" fill="#101223" fillOpacity="0.97" stroke="#7C3AED" strokeWidth="2.5" />
          <rect x="14" y="14" width="532" height="352" rx="13" fill="none" stroke="#C77DFF" strokeOpacity="0.25" strokeWidth="1.2" />
        </svg>
      );

    case 'gen_modal_header':
      return (
        <svg viewBox="0 0 548 64" fill="none">
          <defs>
            <linearGradient id={`${uid}_mh`} x1="0" y1="0" x2="548" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1D0B3B" />
              <stop offset="50%" stopColor="#3B1578" />
              <stop offset="100%" stopColor="#1D0B3B" />
            </linearGradient>
          </defs>
          <path d="M14 4 H534 C540 4 544 8 544 14 V60 H4 V14 C4 8 8 4 14 4 Z" fill={`url(#${uid}_mh)`} stroke="#9D4EDD" strokeWidth="2" />
          <line x1="24" y1="59" x2="524" y2="59" stroke="#F59E0B" strokeOpacity="0.65" strokeWidth="1.5" />
        </svg>
      );

    case 'gen_divider':
      return (
        <svg viewBox="0 0 480 24" fill="none">
          <line x1="12" y1="12" x2="220" y2="12" stroke="#6D28D9" strokeWidth="2" strokeLinecap="round" />
          <polygon points="240,4 248,12 240,20 232,12" fill="#F59E0B" />
          <line x1="260" y1="12" x2="468" y2="12" stroke="#6D28D9" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'gen_tab_bg':
      return (
        <svg viewBox="0 0 480 56" fill="none">
          <rect x="4" y="4" width="472" height="48" rx="12" fill="#0B0D18" fillOpacity="0.92" stroke="#312E81" strokeWidth="1.8" />
        </svg>
      );

    case 'gen_tab_selected':
      return (
        <svg viewBox="0 0 160 48" fill="none">
          <rect x="4" y="4" width="152" height="40" rx="9" fill="#4C1D95" stroke="#FBBF24" strokeWidth="2" />
        </svg>
      );

    case 'gen_tab_unselected':
      return (
        <svg viewBox="0 0 160 48" fill="none">
          <rect x="4" y="4" width="152" height="40" rx="9" fill="#16182C" stroke="#334155" strokeWidth="1.5" />
        </svg>
      );

    case 'gen_scrollbar_track':
      return (
        <svg viewBox="0 0 24 240" fill="none">
          <rect x="4" y="4" width="16" height="232" rx="8" fill="#0B0D18" stroke="#312E81" strokeWidth="1.5" />
        </svg>
      );

    case 'gen_scrollbar_thumb':
      return (
        <svg viewBox="0 0 20 96" fill="none">
          <rect x="2" y="2" width="16" height="92" rx="8" fill="#7C3AED" stroke="#C77DFF" strokeWidth="1.5" />
        </svg>
      );

    case 'gen_toggle_switch': {
      const isOn = state === 'selected';
      const isDis = state === 'disabled';
      return (
        <svg viewBox="0 0 104 52" fill="none">
          <g opacity={isDis ? 0.5 : 1}>
            <rect
              x="4"
              y="4"
              width="96"
              height="44"
              rx="22"
              fill={isOn ? '#5B21B6' : '#131629'}
              stroke={isOn ? '#FBBF24' : '#475569'}
              strokeWidth="2.5"
            />
            <circle
              cx={isOn ? '76' : '28'}
              cy="26"
              r="16"
              fill={isOn ? '#FDE047' : '#94A3B8'}
              stroke="#1E0B3B"
              strokeWidth="2"
            />
          </g>
        </svg>
      );
    }

    case 'gen_checkbox': {
      const isOn = state === 'selected';
      const isDis = state === 'disabled';
      return (
        <svg viewBox="0 0 56 56" fill="none">
          <g opacity={isDis ? 0.5 : 1}>
            <rect
              x="6"
              y="6"
              width="44"
              height="44"
              rx="10"
              fill={isOn ? '#5B21B6' : '#101223'}
              stroke={isOn ? '#FBBF24' : '#6D28D9'}
              strokeWidth="2.8"
            />
            {isOn && (
              <path
                d="M17 29 L25 37 L40 20"
                stroke="#FEF08A"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </g>
        </svg>
      );
    }

    case 'gen_radio_button': {
      const isOn = state === 'selected';
      const isDis = state === 'disabled';
      return (
        <svg viewBox="0 0 56 56" fill="none">
          <g opacity={isDis ? 0.5 : 1}>
            <circle
              cx="28"
              cy="28"
              r="21"
              fill="#101223"
              stroke={isOn ? '#FBBF24' : '#6D28D9'}
              strokeWidth="2.8"
            />
            {isOn && <circle cx="28" cy="28" r="11" fill="#C77DFF" stroke="#FDE047" strokeWidth="2" />}
          </g>
        </svg>
      );
    }

    case 'gen_dropdown_arrow':
      return (
        <svg viewBox="0 0 48 48" fill="none">
          <path d="M12 18 L24 31 L36 18" stroke="#E9D5FF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'gen_close_btn': {
      const p = getButtonStatePalette(state, 'danger');
      return (
        <svg viewBox="0 0 64 64" fill="none">
          <g opacity={p.opacity} transform={`translate(0 ${p.offsetY})`}>
            <circle cx="32" cy="32" r="25" fill={p.fillBottom} stroke={p.stroke} strokeWidth="2.5" />
            <line x1="22" y1="22" x2="42" y2="42" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
            <line x1="42" y1="22" x2="22" y2="42" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          </g>
        </svg>
      );
    }

    case 'gen_back_btn': {
      const p = getButtonStatePalette(state, 'navy');
      return (
        <svg viewBox="0 0 64 64" fill="none">
          <g opacity={p.opacity} transform={`translate(0 ${p.offsetY})`}>
            <rect x="6" y="6" width="52" height="52" rx="12" fill={p.fillTop} stroke={p.stroke} strokeWidth="2.2" />
            <path d="M37 20 L23 32 L37 44" stroke={p.accent} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      );
    }

    case 'gen_confirm_btn': {
      const p = getButtonStatePalette(state, 'emerald');
      return (
        <svg viewBox="0 0 200 64" fill="none">
          <g opacity={p.opacity} transform={`translate(0 ${p.offsetY})`}>
            <rect x="4" y="4" width="192" height="54" rx="11" fill={p.fillTop} stroke={p.stroke} strokeWidth="2.4" />
            <rect x="9" y="9" width="182" height="44" rx="8" fill="none" stroke={p.innerStroke} strokeWidth="1" />
          </g>
        </svg>
      );
    }

    case 'gen_cancel_btn': {
      const p = getButtonStatePalette(state, 'danger');
      return (
        <svg viewBox="0 0 200 64" fill="none">
          <g opacity={p.opacity} transform={`translate(0 ${p.offsetY})`}>
            <rect x="4" y="4" width="192" height="54" rx="11" fill={p.fillTop} stroke={p.stroke} strokeWidth="2.4" />
            <rect x="9" y="9" width="182" height="44" rx="8" fill="none" stroke={p.innerStroke} strokeWidth="1" />
          </g>
        </svg>
      );
    }

    default:
      return null;
  }
}
