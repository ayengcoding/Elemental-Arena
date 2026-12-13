import { AssetState } from '../../types/assets';

export interface StateColorSet {
  fillTop: string;
  fillBottom: string;
  stroke: string;
  innerStroke: string;
  accent: string;
  opacity: number;
  offsetY: number;
}

export function getButtonStatePalette(
  state: AssetState,
  variant: 'primary-gold' | 'violet' | 'navy' | 'cyan' | 'danger' | 'emerald' = 'navy'
): StateColorSet {
  if (state === 'disabled') {
    return {
      fillTop: '#161724',
      fillBottom: '#0F101A',
      stroke: '#33364D',
      innerStroke: '#222538',
      accent: '#4B506E',
      opacity: 0.6,
      offsetY: 0,
    };
  }

  const baseMap = {
    'primary-gold': {
      default: {
        fillTop: '#D97706',
        fillBottom: '#92400E',
        stroke: '#FDE047',
        innerStroke: '#FBBF24',
        accent: '#FEF08A',
      },
      hover: {
        fillTop: '#F59E0B',
        fillBottom: '#B45309',
        stroke: '#FEF08A',
        innerStroke: '#FDE047',
        accent: '#FFFFFF',
      },
      pressed: {
        fillTop: '#92400E',
        fillBottom: '#78350F',
        stroke: '#F59E0B',
        innerStroke: '#D97706',
        accent: '#FBBF24',
      },
      selected: {
        fillTop: '#F59E0B',
        fillBottom: '#9A3412',
        stroke: '#FEF08A',
        innerStroke: '#FDE047',
        accent: '#FFFFFF',
      },
    },
    violet: {
      default: {
        fillTop: '#5B21B6',
        fillBottom: '#2E1065',
        stroke: '#C084FC',
        innerStroke: '#9333EA',
        accent: '#E9D5FF',
      },
      hover: {
        fillTop: '#7C3AED',
        fillBottom: '#4C1D95',
        stroke: '#E9D5FF',
        innerStroke: '#A855F7',
        accent: '#FFFFFF',
      },
      pressed: {
        fillTop: '#3B0764',
        fillBottom: '#1E0638',
        stroke: '#A855F7',
        innerStroke: '#6B21A8',
        accent: '#D8B4FE',
      },
      selected: {
        fillTop: '#6D28D9',
        fillBottom: '#3B0764',
        stroke: '#FBBF24',
        innerStroke: '#C084FC',
        accent: '#FDE047',
      },
    },
    navy: {
      default: {
        fillTop: '#1E1B3A',
        fillBottom: '#100E24',
        stroke: '#6D28D9',
        innerStroke: '#312E81',
        accent: '#A78BFA',
      },
      hover: {
        fillTop: '#2B2552',
        fillBottom: '#171433',
        stroke: '#A855F7',
        innerStroke: '#5B21B6',
        accent: '#E9D5FF',
      },
      pressed: {
        fillTop: '#131026',
        fillBottom: '#0A0817',
        stroke: '#7C3AED',
        innerStroke: '#2E1065',
        accent: '#C084FC',
      },
      selected: {
        fillTop: '#311B5E',
        fillBottom: '#190E38',
        stroke: '#F59E0B',
        innerStroke: '#9D4EDD',
        accent: '#FBBF24',
      },
    },
    cyan: {
      default: {
        fillTop: '#0E7490',
        fillBottom: '#083344',
        stroke: '#38BDF8',
        innerStroke: '#06B6D4',
        accent: '#BAE6FD',
      },
      hover: {
        fillTop: '#0891B2',
        fillBottom: '#164E63',
        stroke: '#7DD3FC',
        innerStroke: '#22D3EE',
        accent: '#FFFFFF',
      },
      pressed: {
        fillTop: '#155E75',
        fillBottom: '#042F2E',
        stroke: '#0EA5E9',
        innerStroke: '#0891B2',
        accent: '#67E8F9',
      },
      selected: {
        fillTop: '#0284C7',
        fillBottom: '#0C4A6E',
        stroke: '#FBBF24',
        innerStroke: '#38BDF8',
        accent: '#FDE047',
      },
    },
    danger: {
      default: {
        fillTop: '#991B1B',
        fillBottom: '#450A0A',
        stroke: '#F87171',
        innerStroke: '#DC2626',
        accent: '#FCA5A5',
      },
      hover: {
        fillTop: '#B91C1C',
        fillBottom: '#7F1D1D',
        stroke: '#FCA5A5',
        innerStroke: '#EF4444',
        accent: '#FFFFFF',
      },
      pressed: {
        fillTop: '#7F1D1D',
        fillBottom: '#350707',
        stroke: '#EF4444',
        innerStroke: '#991B1B',
        accent: '#F87171',
      },
      selected: {
        fillTop: '#DC2626',
        fillBottom: '#7F1D1D',
        stroke: '#FBBF24',
        innerStroke: '#F87171',
        accent: '#FDE047',
      },
    },
    emerald: {
      default: {
        fillTop: '#047857',
        fillBottom: '#064E3B',
        stroke: '#34D399',
        innerStroke: '#10B981',
        accent: '#A7F3D0',
      },
      hover: {
        fillTop: '#059669',
        fillBottom: '#065F46',
        stroke: '#6EE7B7',
        innerStroke: '#34D399',
        accent: '#FFFFFF',
      },
      pressed: {
        fillTop: '#065F46',
        fillBottom: '#022C22',
        stroke: '#10B981',
        innerStroke: '#047857',
        accent: '#6EE7B7',
      },
      selected: {
        fillTop: '#059669',
        fillBottom: '#064E3B',
        stroke: '#FBBF24',
        innerStroke: '#34D399',
        accent: '#FDE047',
      },
    },
  };

  const map = baseMap[variant];
  const chosen =
    state === 'hover'
      ? map.hover
      : state === 'pressed'
      ? map.pressed
      : state === 'selected' || state === 'ready'
      ? map.selected
      : map.default;

  return {
    ...chosen,
    opacity: 1,
    offsetY: state === 'pressed' ? 2 : 0,
  };
}
