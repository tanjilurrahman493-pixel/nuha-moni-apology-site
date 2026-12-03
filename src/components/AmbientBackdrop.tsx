import { useMemo } from 'react';
import { createAmbientParticles, type AmbientParticle } from '../utils/storyFlow';

const TINT_CLASSES: Record<AmbientParticle['tint'], string> = {
  rose: 'text-[#d96b94]/35',
  lavender: 'text-[#a58bc9]/35',
  blush: 'text-[#e89bb8]/40',
};

export function AmbientBackdrop() {
  const particles = useMemo(() => createAmbientParticles(8, 2026), []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {particles.map((item) => (
        <span
          key={item.id}
          className={`animate-ambient-drift absolute -bottom-10 ${TINT_CLASSES[item.tint]}`}
          style={{
            left: `${item.leftPercent}%`,
            width: `${item.sizePx}px`,
            height: `${item.sizePx}px`,
            ['--duration' as string]: `${item.durationSec}s`,
            animationDelay: `-${item.delaySec}s`,
            ['--drift-x' as string]: `${item.driftX}px`,
            ['--drift-rot' as string]: `${item.driftRot}deg`,
          }}
        >
          {item.kind === 'heart' ? (
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full">
              <path d="M12 2C14.8 5.2 17 8.4 17 12.2C17 16 14.8 19.2 12 22C9.2 19.2 7 16 7 12.2C7 8.4 9.2 5.2 12 2Z" />
            </svg>
          )}
        </span>
      ))}
    </div>
  );
}
