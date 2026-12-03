import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { STORY_CONTENT } from '../utils/storyFlow';

interface WelcomeSectionProps {
  hasAdvanced: boolean;
  onExplore: () => void;
}

const KEEPSAKE_WREATH_SRC = '/src/assets/images/pressed_flowers_keepsake_1796321523056.jpg';

export function WelcomeSection({ hasAdvanced, onExplore }: WelcomeSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="welcome"
      aria-labelledby="welcome-heading"
      className="relative flex min-h-[calc(100svh-5rem)] items-center justify-center px-5 py-10 sm:px-8 lg:py-16"
    >
      <div className="animate-fade-rise mx-auto grid w-full max-w-5xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        {/* Botanical Keepsake Visual + Animated Heart */}
        <div className="relative mx-auto flex w-full max-w-[300px] items-center justify-center sm:max-w-[350px] lg:order-2 lg:max-w-[400px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(251,207,232,0.5)_0%,rgba(221,214,254,0.35)_52%,transparent_72%)]"
          />

          <div className="relative aspect-square w-full overflow-hidden rounded-full border border-[#c44572]/15 bg-[#fffdfb] shadow-[0_18px_50px_-18px_rgba(168,75,112,0.22)]">
            {!imgFailed ? (
              <img
                src={KEEPSAKE_WREATH_SRC}
                alt="নুহা মনির জন্য গোলাপি গোলাপ ও ল্যাভেন্ডার ফুলের মালা"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full scale-[1.12] object-cover opacity-92"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#fdf1f5] via-[#fff9f5] to-[#f4effa]" />
            )}

            {/* Soft translucent veil so the animated heart sits cleanly in the wreath center */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,253,251,0.72)_0%,rgba(255,253,251,0.18)_48%,transparent_72%)]"
            />

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-full bg-[radial-gradient(circle,rgba(244,114,182,0.28)_0%,transparent_70%)] animate-heart-breathe"
                />
                <svg
                  viewBox="0 0 64 64"
                  className="animate-heart-breathe relative h-16 w-16 drop-shadow-[0_8px_18px_rgba(196,69,114,0.34)] sm:h-20 sm:w-20"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="welcomeHeartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#e86f99" />
                      <stop offset="55%" stopColor="#c84775" />
                      <stop offset="100%" stopColor="#9e62b5" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M32 54.6C30.8 53.5 10 36.1 10 21.8C10 14.3 15.8 9 22.7 9C27.1 9 30.4 11.2 32 14C33.6 11.2 36.9 9 41.3 9C48.2 9 54 14.3 54 21.8C54 36.1 33.2 53.5 32 54.6Z"
                    fill="url(#welcomeHeartGrad)"
                  />
                  <path
                    d="M21 16.5C18.2 17.4 16.5 20.1 16.7 23"
                    stroke="rgba(255,255,255,0.55)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Welcome Text & Primary Action */}
        <div className="flex flex-col items-center text-center lg:order-1 lg:items-start lg:text-left">
          <p className="font-bengali-sans mb-4 text-sm font-medium tracking-wide text-[#8c5a74]">
            {STORY_CONTENT.siteTitle}
          </p>

          <h1
            id="welcome-heading"
            className="font-bengali-serif max-w-[18ch] text-balance text-3xl leading-[1.42] font-semibold text-[#38212f] sm:text-4xl lg:text-[2.75rem]"
          >
            {STORY_CONTENT.welcomeHeading}
          </h1>

          <p className="font-bengali-sans mt-4 max-w-md text-base leading-[1.75] text-[#68495c] sm:text-lg">
            {STORY_CONTENT.welcomeSubtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <button
              type="button"
              onClick={onExplore}
              className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#c84b77] via-[#bf4b7f] to-[#9b6bb5] px-8 py-3 text-base font-semibold text-white shadow-[0_12px_28px_-10px_rgba(180,62,108,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-10px_rgba(180,62,108,0.65)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c44572] active:translate-y-0"
            >
              <span className="whitespace-nowrap">{STORY_CONTENT.welcomeCta}</span>
              <ArrowDown
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
              />
            </button>

            {hasAdvanced && (
              <span className="font-bengali-sans text-sm text-[#8a6277]">
                নিচে তোমার জন্য চিঠি আছে
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
