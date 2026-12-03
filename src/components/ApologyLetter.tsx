import { useState } from 'react';
import { STORY_CONTENT } from '../utils/storyFlow';

const LETTER_BOTANICALS_SRC = '/src/assets/images/pastel_letter_botanicals_1796321523404.jpg';

export function ApologyLetter() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="letter"
      aria-labelledby="letter-salutation"
      className="relative px-5 py-12 sm:px-8 sm:py-16"
    >
      <article className="animate-fade-rise mx-auto max-w-3xl overflow-hidden rounded-3xl border border-[#b47391]/20 bg-[#fffdfb] shadow-[0_24px_70px_-28px_rgba(140,68,104,0.2)]">
        {/* Top Watercolor Floral Header */}
        <div className="relative h-40 w-full overflow-hidden border-b border-[#b47391]/12 bg-gradient-to-r from-[#fdf1f5] via-[#fff9f5] to-[#f4effa] sm:h-52">
          {!imgFailed ? (
            <img
              src={LETTER_BOTANICALS_SRC}
              alt="হালকা গোলাপি ও ল্যাভেন্ডার ফুলের জলরঙের নকশা"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover object-center opacity-90"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <span className="font-bengali-serif text-lg text-[#9c637e]">
                আন্তরিকতার ছোট্ট চিঠি
              </span>
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#fffdfb] to-transparent"
          />
        </div>

        {/* Letter Body */}
        <div className="px-7 pt-6 pb-12 sm:px-14 sm:pt-8 sm:pb-14">
          <div className="mx-auto max-w-[62ch]">
            <h2
              id="letter-salutation"
              className="font-bengali-serif text-2xl font-semibold text-[#38212f] sm:text-[1.75rem]"
            >
              {STORY_CONTENT.letterSalutation}
            </h2>

            <div className="font-bengali-sans mt-7 space-y-6 text-[1.0625rem] leading-[1.9] text-[#452b3b] sm:text-[1.125rem]">
              {STORY_CONTENT.letterParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 border-t border-[#b47391]/15 pt-7">
              <p className="font-bengali-serif text-xl font-medium text-[#b83b68] sm:text-2xl">
                {STORY_CONTENT.letterClosing}
              </p>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
