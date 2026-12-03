import { STORY_CONTENT } from '../utils/storyFlow';

interface SurpriseEnvelopeProps {
  isOpened: boolean;
  onOpenLetter: () => void;
}

export function SurpriseEnvelope({ isOpened, onOpenLetter }: SurpriseEnvelopeProps) {
  return (
    <section
      id="surprise"
      aria-labelledby="surprise-heading"
      className="relative px-5 py-14 sm:px-8 sm:py-20"
    >
      <div className="animate-fade-rise mx-auto max-w-3xl rounded-3xl border border-[#b47391]/18 bg-[#fffdfb]/96 px-6 py-12 text-center shadow-[0_20px_60px_-25px_rgba(145,76,112,0.18)] sm:px-12 sm:py-16">
        <p className="font-bengali-sans text-sm font-medium text-[#8c5a74]">
          ছোট্ট একটা চমক
        </p>

        <h2
          id="surprise-heading"
          className="font-bengali-serif mt-2 text-balance text-2xl leading-[1.45] font-semibold text-[#38212f] sm:text-3xl"
        >
          {STORY_CONTENT.envelopeIntro}
        </h2>

        {/* Animated Envelope Illustration */}
        <div className="my-10 flex justify-center">
          <button
            type="button"
            onClick={onOpenLetter}
            aria-label="চিঠির খামটি খোলো"
            className={`group relative flex w-full max-w-[300px] flex-col items-center rounded-2xl p-2 transition-transform duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c44572] ${
              isOpened ? 'scale-[0.98]' : 'animate-gentle-float hover:scale-[1.03]'
            }`}
          >
            {/* Subtle aura */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-3xl bg-[radial-gradient(circle,rgba(251,207,232,0.45)_0%,rgba(221,214,254,0.35)_55%,transparent_75%)] transition-opacity duration-300 group-hover:opacity-90"
            />

            <div className="relative w-full">
              {/* Letter card peeking out when opened */}
              <div
                aria-hidden="true"
                className={`mx-auto w-[86%] rounded-t-xl border border-[#e7cdd9] bg-[#fffef9] px-4 py-3 shadow-sm transition-all duration-500 ${
                  isOpened
                    ? '-mb-10 -translate-y-4 opacity-100'
                    : '-mb-14 translate-y-4 opacity-80 group-hover:-translate-y-1'
                }`}
              >
                <div className="mx-auto h-1.5 w-16 rounded-full bg-[#e9cbd9]" />
                <div className="mx-auto mt-2 h-1.5 w-24 rounded-full bg-[#efe1eb]" />
              </div>

              {/* Envelope Body SVG */}
              <svg
                viewBox="0 0 320 205"
                className="relative z-10 w-full drop-shadow-[0_14px_26px_rgba(160,82,118,0.16)]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="envBackGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fae3ec" />
                    <stop offset="100%" stopColor="#efe7fa" />
                  </linearGradient>
                  <linearGradient id="envFrontGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#fff7fa" />
                    <stop offset="100%" stopColor="#f8dfea" />
                  </linearGradient>
                  <linearGradient id="envFlapGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f9d8e6" />
                    <stop offset="100%" stopColor="#e7daf7" />
                  </linearGradient>
                  <linearGradient id="sealGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#d95884" />
                    <stop offset="100%" stopColor="#a74e98" />
                  </linearGradient>
                </defs>

                {/* Base envelope rectangle */}
                <rect
                  x="12"
                  y="24"
                  width="296"
                  height="168"
                  rx="18"
                  fill="url(#envBackGrad)"
                  stroke="#dfb8ca"
                  strokeWidth="1.5"
                />

                {/* Inner diagonal folds */}
                <path
                  d="M14 186 L128 102 L192 102 L306 186 Z"
                  fill="url(#envFrontGrad)"
                  stroke="#e5c4d4"
                  strokeWidth="1.2"
                />
                <path
                  d="M14 34 L126 108 L14 186 Z"
                  fill="#fdf0f6"
                  stroke="#e7c6d6"
                  strokeWidth="1.1"
                />
                <path
                  d="M306 34 L194 108 L306 186 Z"
                  fill="#f7effc"
                  stroke="#e2cbe8"
                  strokeWidth="1.1"
                />

                {/* Top Flap — flips up visually when opened */}
                {!isOpened ? (
                  <path
                    d="M14 32 C14 27 19 24 26 24 L294 24 C301 24 306 27 306 32 L160 124 Z"
                    fill="url(#envFlapGrad)"
                    stroke="#deb6c9"
                    strokeWidth="1.3"
                  />
                ) : (
                  <path
                    d="M16 26 L160 -2 L304 26 L160 72 Z"
                    fill="#f8e5ef"
                    stroke="#deb6c9"
                    strokeWidth="1.2"
                    opacity="0.95"
                  />
                )}

                {/* Wax Heart Seal */}
                <g
                  transform={isOpened ? 'translate(160, 74) scale(0.85)' : 'translate(160, 114)'}
                  style={{ transition: 'transform 350ms ease' }}
                >
                  <circle cx="0" cy="0" r="22" fill="url(#sealGrad)" />
                  <circle
                    cx="0"
                    cy="0"
                    r="17"
                    fill="none"
                    stroke="rgba(255,255,255,0.4)"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M0 9.2 C-0.5 8.8 -9.2 2.2 -9.2 -3.4 C-9.2 -6.6 -6.7 -9 -3.6 -9 C-1.7 -9 -0.5 -8 0 -6.7 C0.5 -8 1.7 -9 3.6 -9 C6.7 -9 9.2 -6.6 9.2 -3.4 C9.2 2.2 0.5 8.8 0 9.2 Z"
                    fill="#fff7fa"
                  />
                </g>
              </svg>
            </div>
          </button>
        </div>

        {/* Open Letter Action Button */}
        <div className="flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={onOpenLetter}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#c84b77] via-[#bf4b7f] to-[#9b6bb5] px-8 py-3 text-base font-semibold text-white shadow-[0_12px_28px_-10px_rgba(180,62,108,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-10px_rgba(180,62,108,0.62)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c44572] active:translate-y-0"
          >
            <span className="whitespace-nowrap">{STORY_CONTENT.envelopeButton}</span>
          </button>

          {isOpened && (
            <p className="font-bengali-sans text-sm text-[#7f576d]">
              চিঠিটি নিচে খুলে দেওয়া হয়েছে
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
