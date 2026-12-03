import { useMemo } from 'react';
import {
  STORY_CONTENT,
  createSmileBurstParticles,
  type BurstParticle,
} from '../utils/storyFlow';

interface SweetAndEndingSectionProps {
  smileBurstCount: number;
  onTriggerSmile: () => void;
}

const BURST_COLORS: Record<BurstParticle['tint'], string> = {
  rose: '#d95884',
  lavender: '#9d7cc7',
  cream: '#f2a7be',
};

export function SweetAndEndingSection({
  smileBurstCount,
  onTriggerSmile,
}: SweetAndEndingSectionProps) {
  const hasSmiled = smileBurstCount > 0;

  const burstParticles = useMemo(
    () => (hasSmiled ? createSmileBurstParticles(24, 719 + smileBurstCount * 17) : []),
    [hasSmiled, smileBurstCount]
  );

  return (
    <div className="space-y-10 px-5 pt-4 pb-20 sm:px-8 sm:pb-24">
      {/* 4. Sweet Message Section */}
      <section
        id="sweet-message"
        aria-label="মিষ্টি বার্তা"
        className="animate-fade-rise mx-auto max-w-3xl py-8 text-center sm:py-12"
        style={{ animationDelay: '120ms' }}
      >
        <div
          aria-hidden="true"
          className="mx-auto mb-8 h-px w-28 bg-gradient-to-r from-transparent via-[#c44572]/35 to-transparent"
        />

        <blockquote className="font-bengali-serif mx-auto max-w-[34ch] text-balance text-xl leading-[1.8] font-medium text-[#4a2b3d] sm:text-2xl">
          “{STORY_CONTENT.sweetMessage}”
        </blockquote>

        <div
          aria-hidden="true"
          className="mx-auto mt-8 h-px w-28 bg-gradient-to-r from-transparent via-[#9e82c4]/40 to-transparent"
        />
      </section>

      {/* 5. Interactive Ending Section */}
      <section
        id="ending"
        aria-labelledby="ending-heading"
        className="animate-fade-rise relative mx-auto max-w-3xl overflow-hidden rounded-3xl border border-[#b47391]/18 bg-gradient-to-br from-[#fdf1f5]/95 via-[#fffdfb]/95 to-[#f3effa]/95 px-6 py-12 text-center shadow-[0_22px_65px_-28px_rgba(145,76,112,0.2)] sm:px-12 sm:py-16"
        style={{ animationDelay: '220ms' }}
      >
        {/* Gentle Flower & Heart Burst Overlay */}
        {hasSmiled && (
          <div
            key={smileBurstCount}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            {burstParticles.map((particle) => (
              <span
                key={particle.id}
                className="animate-petal-shower absolute top-0"
                style={{
                  left: `${particle.startLeftPercent}%`,
                  width: `${particle.sizePx}px`,
                  height: `${particle.sizePx}px`,
                  color: BURST_COLORS[particle.tint],
                  animationDelay: `${particle.delaySec}s`,
                  ['--burst-duration' as string]: `${particle.durationSec}s`,
                  ['--burst-x' as string]: `${particle.burstX}px`,
                  ['--burst-y' as string]: `${particle.burstY}px`,
                  ['--burst-rot' as string]: `${particle.burstRot}deg`,
                }}
              >
                {particle.kind === 'heart' ? (
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                ) : particle.kind === 'flower' ? (
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full">
                    <circle cx="12" cy="6.5" r="3.2" />
                    <circle cx="17.2" cy="10.2" r="3.2" />
                    <circle cx="15.2" cy="16.4" r="3.2" />
                    <circle cx="8.8" cy="16.4" r="3.2" />
                    <circle cx="6.8" cy="10.2" r="3.2" />
                    <circle cx="12" cy="12" r="2.4" fill="#fff9f5" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full">
                    <path d="M12 2C15 5.5 17 8.8 17 12.4C17 16 14.8 19.2 12 22C9.2 19.2 7 16 7 12.4C7 8.8 9 5.5 12 2Z" />
                  </svg>
                )}
              </span>
            ))}
          </div>
        )}

        <div className="relative z-10">
          <h2
            id="ending-heading"
            className="font-bengali-serif mx-auto max-w-[26ch] text-balance text-2xl leading-[1.5] font-semibold text-[#38212f] sm:text-3xl"
          >
            {STORY_CONTENT.endingThanks}
          </h2>

          <div className="mt-8 flex flex-col items-center justify-center gap-5">
            {!hasSmiled ? (
              <button
                type="button"
                onClick={onTriggerSmile}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#c84b77] via-[#bf4b7f] to-[#9b6bb5] px-8 py-3 text-base font-semibold text-white shadow-[0_12px_28px_-10px_rgba(180,62,108,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-10px_rgba(180,62,108,0.62)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c44572] active:translate-y-0"
              >
                <span className="whitespace-nowrap">{STORY_CONTENT.smileCta}</span>
              </button>
            ) : (
              <div className="animate-fade-rise flex flex-col items-center gap-5">
                <div className="flex items-center gap-2 text-[#c44572]" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 animate-heart-breathe">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </div>

                <p className="font-bengali-serif text-xl leading-[1.6] font-semibold text-[#9a2e58] sm:text-2xl">
                  {STORY_CONTENT.smileMessage}
                </p>

                <button
                  type="button"
                  onClick={onTriggerSmile}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#c44572]/25 bg-white/80 px-6 py-2 text-sm font-medium text-[#7b3a56] transition-colors duration-200 hover:bg-[#fdf1f5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c44572]"
                >
                  <span className="whitespace-nowrap">{STORY_CONTENT.smileReplayLabel}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
