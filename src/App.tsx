import { useEffect, useRef, useState } from 'react';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { ApologyLetter } from './components/ApologyLetter';
import { SurpriseEnvelope } from './components/SurpriseEnvelope';
import { SweetAndEndingSection } from './components/SweetAndEndingSection';
import { WelcomeSection } from './components/WelcomeSection';
import {
  STORY_CONTENT,
  getInitialStageFromSearch,
  hasUnlockedStage,
  type StoryStage,
} from './utils/storyFlow';

export default function App() {
  const [stage, setStage] = useState<StoryStage>(() => {
    if (typeof window === 'undefined') {
      return 'welcome';
    }
    return getInitialStageFromSearch(window.location.search);
  });

  const [smileBurstCount, setSmileBurstCount] = useState(0);

  const surpriseRef = useRef<HTMLDivElement | null>(null);
  const letterRef = useRef<HTMLDivElement | null>(null);

  const showSurprise = hasUnlockedStage(stage, 'envelope');
  const showLetter = hasUnlockedStage(stage, 'letter');

  const scrollIntoSection = (element: HTMLElement | null) => {
    if (!element) {
      return;
    }
    requestAnimationFrame(() => {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleExploreSurprise = () => {
    if (!showSurprise) {
      setStage('envelope');
      setTimeout(() => scrollIntoSection(surpriseRef.current), 90);
    } else {
      scrollIntoSection(surpriseRef.current);
    }
  };

  const handleOpenLetter = () => {
    if (!showLetter) {
      setStage('letter');
      setTimeout(() => scrollIntoSection(letterRef.current), 110);
    } else {
      scrollIntoSection(letterRef.current);
    }
  };

  useEffect(() => {
    document.title = STORY_CONTENT.siteTitle;
  }, []);

  return (
    <div
      data-stage={stage}
      className="relative min-h-screen overflow-x-hidden text-[#38212f]"
    >
      <AmbientBackdrop />

      {/* Minimal, single-row keepsake header */}
      <header className="sticky top-0 z-30 border-b border-[#b47391]/12 bg-[#fff9f5]/95">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
          <a
            href="#welcome"
            className="font-bengali-serif truncate text-base font-semibold text-[#47293b] transition-colors hover:text-[#b83b68]"
          >
            {STORY_CONTENT.siteTitle}
          </a>

          <nav aria-label="পৃষ্ঠার ধাপসমূহ" className="flex items-center gap-4 text-sm">
            <a
              href="#welcome"
              className="font-bengali-sans whitespace-nowrap text-[#68495c] underline-offset-4 transition-colors hover:text-[#b83b68] hover:underline"
            >
              শুরু
            </a>
            {showSurprise && (
              <a
                href="#surprise"
                className="font-bengali-sans whitespace-nowrap text-[#68495c] underline-offset-4 transition-colors hover:text-[#b83b68] hover:underline"
              >
                খাম
              </a>
            )}
            {showLetter && (
              <a
                href="#letter"
                className="font-bengali-sans whitespace-nowrap text-[#68495c] underline-offset-4 transition-colors hover:text-[#b83b68] hover:underline"
              >
                চিঠি
              </a>
            )}
          </nav>
        </div>
      </header>

      <main className="relative z-10">
        <WelcomeSection hasAdvanced={showSurprise} onExplore={handleExploreSurprise} />

        {showSurprise && (
          <div ref={surpriseRef} className="scroll-mt-14">
            <SurpriseEnvelope isOpened={showLetter} onOpenLetter={handleOpenLetter} />
          </div>
        )}

        {showLetter && (
          <div ref={letterRef} className="scroll-mt-14">
            <ApologyLetter />
            <SweetAndEndingSection
              smileBurstCount={smileBurstCount}
              onTriggerSmile={() => setSmileBurstCount((c) => c + 1)}
            />
          </div>
        )}
      </main>
    </div>
  );
}
