import React, { useEffect, useState } from 'react';
import { Check, Lock, Sparkles, Timer } from 'lucide-react';
import { RARITIES, RARITY_ORDER, SKILL_STATES } from '../data/rarityData';
import { BackdropId, RarityId, SkillStateId } from '../types/rarity';
import { RarityIcon, getBackdropClass } from './RarityIcon';

interface StatesViewProps {
  backdrop: BackdropId;
  evolvedGlyph: boolean;
  animated: boolean;
}

export const StatesView: React.FC<StatesViewProps> = ({
  backdrop,
  evolvedGlyph,
  animated,
}) => {
  const [cooldowns, setCooldowns] = useState<Partial<Record<RarityId, number>>>({
    default: 2.8,
    elite: 3.6,
    epic: 4.5,
    legendary: 6.2,
    mythic: 8.4,
  });
  const [burstKey, setBurstKey] = useState(0);
  const [burstActive, setBurstActive] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCooldowns((prev) => {
        const next: Partial<Record<RarityId, number>> = { ...prev };
        let changed = false;
        for (const r of RARITY_ORDER) {
          const val = prev[r];
          if (val !== undefined && val > 0) {
            changed = true;
            next[r] = Math.max(0, Math.round((val - 0.1) * 10) / 10);
          }
        }
        return changed ? next : prev;
      });
    }, 100);
    return () => window.clearInterval(id);
  }, []);

  const triggerAllCooldowns = () => {
    setCooldowns({
      default: 4.0,
      elite: 5.5,
      epic: 7.0,
      legendary: 9.0,
      mythic: 12.0,
    });
  };

  const triggerAcquireBurst = () => {
    setBurstKey((k) => k + 1);
    setBurstActive(true);
    window.setTimeout(() => setBurstActive(false), 900);
  };

  const renderStateIcon = (rarity: RarityId, state: SkillStateId) => {
    const rem = cooldowns[rarity] ?? 0;
    const isCooling = state === 'cooldown' && rem > 0;
    const isHover = state === 'hover';
    const isSelected = state === 'selected';
    const isEquipped = state === 'equipped';
    const isDisabled = state === 'disabled';
    const isLocked = state === 'locked';

    return (
      <div
        className={`relative flex items-center justify-center rounded-xl transition-transform duration-150 ${
          isHover ? 'scale-105' : ''
        }`}
      >
        <div
          className={
            isDisabled
              ? 'opacity-40 grayscale'
              : isLocked
              ? 'opacity-35 brightness-50 saturate-50'
              : ''
          }
        >
          <RarityIcon
            rarity={rarity}
            skill={state === 'equipped' ? 'aegis' : state === 'cooldown' ? 'lunar' : 'starbolt'}
            uid={`st-${state}-${rarity}`}
            size={104}
            evolvedGlyph={evolvedGlyph}
            animated={animated && !isDisabled && !isLocked}
            layers={{
              outerGlow: true,
              frame: true,
              ornaments: true,
              artwork: true,
              particles: true,
              hover: isHover,
              selection: isSelected,
            }}
          />
        </div>

        {/* Native UI Equipped indicator */}
        {isEquipped && (
          <span
            className="absolute bottom-2 right-2 flex h-5 w-5 items-center justify-center rounded-full border border-white/80 bg-emerald-500 text-white shadow-md"
            title="Equipped"
          >
            <Check className="h-3 w-3 stroke-[3]" />
          </span>
        )}

        {/* Native UI Cooldown radial overlay + numeric countdown (never baked into PNG) */}
        {isCooling && (
          <div className="absolute inset-[18%] rounded-full bg-[#090714]/72 flex items-center justify-center backdrop-blur-[1px]">
            <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 64 64">
              <circle
                cx="32"
                cy="32"
                r="28"
                fill="none"
                stroke={RARITIES[rarity].primaryHex}
                strokeWidth="3.5"
                strokeDasharray={`${Math.min(176, (rem / 12) * 176)} 176`}
                strokeLinecap="round"
              />
            </svg>
            <span className="font-mono text-sm font-bold text-white tabular-nums">
              {rem.toFixed(1)}
            </span>
          </div>
        )}

        {state === 'cooldown' && rem <= 0 && (
          <span className="absolute bottom-1 text-[10px] font-medium text-emerald-300">Ready</span>
        )}

        {/* Native UI Locked padlock */}
        {isLocked && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0b0916]/85 border border-violet-300/35 text-[#e6e2f8]">
              <Lock className="h-4 w-4" />
            </span>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#f4f2fb]">
            Skill Icon States
          </h1>
          <p className="mt-1 text-sm text-[#a09bb8]">
            All eight required UI states rendered live. Cooldown sweeps, countdown numbers, disabled tints, and lock icons stay in native Roblox UI — never baked into exported PNGs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={triggerAllCooldowns}
            className="inline-flex items-center gap-2 rounded-lg border border-violet-300/20 bg-[#120f22] px-3.5 py-2 text-xs font-medium text-[#e9e5fa] hover:bg-violet-500/20 transition-colors cursor-pointer"
          >
            <Timer className="h-3.5 w-3.5" />
            Restart Cooldowns
          </button>
          <button
            onClick={triggerAcquireBurst}
            className="inline-flex items-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Play Acquisition Burst
          </button>
        </div>
      </div>

      {/* Special acquisition burst row */}
      <div className={`rounded-2xl border border-violet-300/12 p-6 ${getBackdropClass(backdrop)}`}>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-semibold text-[#f4f2fb]">
            Acquisition & Equip Reveal Preview
          </span>
          <span className="text-xs text-[#9e98b6]">
            Mythic & Legendary use ring shockwaves and pop-in easing
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 justify-items-center">
          {RARITY_ORDER.map((r) => (
            <div key={`acq-${r}-${burstKey}`} className="relative flex flex-col items-center">
              {burstActive && (r === 'legendary' || r === 'mythic' || r === 'epic') && (
                <span
                  className="ea-anim-acquire-ring pointer-events-none absolute top-2 h-24 w-24 rounded-full border-2"
                  style={{ borderColor: RARITIES[r].primaryHex }}
                />
              )}
              <div className={burstActive ? 'ea-anim-acquire' : ''}>
                <RarityIcon
                  rarity={r}
                  skill="nova"
                  uid={`acq-ic-${r}`}
                  size={112}
                  evolvedGlyph={evolvedGlyph}
                  animated={animated}
                />
              </div>
              <span className="mt-1 text-xs font-semibold" style={{ color: RARITIES[r].textHex }}>
                {RARITIES[r].name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Full 8-state matrix table */}
      <div className="rounded-2xl border border-violet-300/12 bg-[#110e20] overflow-x-auto">
        <div className="min-w-[820px]">
          <div className="grid grid-cols-[190px_repeat(5,minmax(0,1fr))] gap-3 border-b border-violet-300/10 px-5 py-3 text-xs font-semibold text-[#b9b4d0]">
            <div>State</div>
            {RARITY_ORDER.map((r) => (
              <div key={`sh-${r}`} className="text-center" style={{ color: RARITIES[r].textHex }}>
                {RARITIES[r].name}
              </div>
            ))}
          </div>

          <div className="divide-y divide-violet-300/10">
            {SKILL_STATES.map((st) => (
              <div
                key={st.id}
                className="grid grid-cols-[190px_repeat(5,minmax(0,1fr))] gap-3 items-center px-5 py-3"
              >
                <div className="pr-2">
                  <div className="text-sm font-semibold text-[#f4f2fb]">{st.label}</div>
                  <div className="text-[11px] font-medium text-violet-300/90 mt-0.5">
                    {st.implementation}
                  </div>
                  <div className="text-[11px] text-[#8e88a8] leading-snug mt-0.5">
                    {st.note}
                  </div>
                </div>

                {RARITY_ORDER.map((r) => (
                  <div key={`${st.id}-${r}`} className="flex items-center justify-center py-1">
                    {renderStateIcon(r, st.id)}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
