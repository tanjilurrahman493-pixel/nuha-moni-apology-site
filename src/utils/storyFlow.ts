export type StoryStage = 'welcome' | 'envelope' | 'letter';

export const STAGE_ORDER: readonly StoryStage[] = ['welcome', 'envelope', 'letter'] as const;

export const STORY_CONTENT = {
  siteTitle: 'একটু অভিমান, একটু ভালোবাসা ❤️',
  recipientName: 'নুহা মনি',
  welcomeHeading: 'নুহা মনি, তোমার জন্য ছোট্ট একটা আয়োজন ❤️',
  welcomeSubtitle: 'শান্ত মনে, একটু সময় নিয়ে দেখার অনুরোধ রইল।',
  welcomeCta: 'একটু দেখবে?',
  envelopeIntro: 'তোমার জন্য একটা ছোট্ট চিঠি অপেক্ষা করছে',
  envelopeButton: 'তোমার জন্য একটা চিঠি 💌',
  letterSalutation: 'নুহা মনি,',
  letterParagraphs: [
    'তোমার সঙ্গে সেদিন যেভাবে কথাটা বলেছি, সেটা হয়তো তোমার ভালো লাগেনি। সত্যি বলতে, আমার কথাটা আরও সুন্দরভাবে বলা উচিত ছিল।',
    'তোমার মেসেজের উত্তর না পাওয়ায় আমি হয়তো একটু বেশি প্রশ্ন করে ফেলেছি। কিন্তু আমার কথায় তুমি কষ্ট পেয়ে থাকলে আমি আন্তরিকভাবে দুঃখিত।',
    'তোমার অনুভূতি আমার কাছে গুরুত্বপূর্ণ। তোমাকে ছোট করা বা তোমার মন খারাপ করানো আমার উদ্দেশ্য ছিল না।',
    'আমি চাই, আমাদের কথাবার্তায় সবসময় সুন্দর বোঝাপড়া আর পারস্পরিক সম্মান থাকুক।',
  ],
  letterClosing: 'ভালো থেকো, নুহা মনি। ❤️',
  sweetMessage:
    'রাগ বা অভিমান থাকতেই পারে। তবে সুন্দর সম্পর্কের সবচেয়ে বড় সৌন্দর্য হলো একে অপরকে বোঝার চেষ্টা করা।',
  endingThanks: 'এতক্ষণ সময় নিয়ে দেখার জন্য ধন্যবাদ, নুহা মনি। ❤️',
  smileCta: 'একটু হাসবে? 🌸',
  smileMessage: 'তোমার হাসিটা সুন্দর থাকুক, সবসময়।',
  smileReplayLabel: 'আবার ফুল ঝরাও 🌸',
} as const;

export function getStageIndex(stage: StoryStage): number {
  return STAGE_ORDER.indexOf(stage);
}

export function hasUnlockedStage(currentStage: StoryStage, targetStage: StoryStage): boolean {
  return getStageIndex(currentStage) >= getStageIndex(targetStage);
}

export function getNextStage(currentStage: StoryStage): StoryStage {
  const idx = getStageIndex(currentStage);
  if (idx < 0 || idx >= STAGE_ORDER.length - 1) {
    return STAGE_ORDER[STAGE_ORDER.length - 1];
  }
  return STAGE_ORDER[idx + 1];
}

export function getInitialStageFromSearch(search: string): StoryStage {
  const params = new URLSearchParams(search.startsWith('?') ? search : `?${search}`);
  if (params.get('autostart') === '1') {
    return 'letter';
  }
  const requestedStage = params.get('stage');
  if (requestedStage === 'envelope' || requestedStage === 'letter' || requestedStage === 'welcome') {
    return requestedStage;
  }
  return 'welcome';
}

export interface AmbientParticle {
  id: number;
  kind: 'heart' | 'petal';
  leftPercent: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  driftX: number;
  driftRot: number;
  tint: 'rose' | 'lavender' | 'blush';
}

export interface BurstParticle {
  id: number;
  kind: 'flower' | 'heart' | 'petal';
  startLeftPercent: number;
  burstX: number;
  burstY: number;
  burstRot: number;
  durationSec: number;
  delaySec: number;
  sizePx: number;
  tint: 'rose' | 'lavender' | 'cream';
}

function createSeededRandom(seed: number): () => number {
  let state = (seed >>> 0) || 1;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function createAmbientParticles(count = 12, seed = 2026): AmbientParticle[] {
  const safeCount = Math.max(0, Math.min(24, Math.floor(count)));
  const rand = createSeededRandom(seed);
  const tints: AmbientParticle['tint'][] = ['rose', 'lavender', 'blush'];

  return Array.from({ length: safeCount }, (_, idx) => ({
    id: idx,
    kind: idx % 2 === 0 ? 'heart' : 'petal',
    leftPercent: Math.round((6 + rand() * 88) * 10) / 10,
    sizePx: Math.round(12 + rand() * 12),
    durationSec: Math.round((14 + rand() * 10) * 10) / 10,
    delaySec: Math.round(rand() * 12 * 10) / 10,
    driftX: Math.round((rand() - 0.5) * 60),
    driftRot: Math.round((rand() - 0.5) * 260),
    tint: tints[idx % tints.length],
  }));
}

export function createSmileBurstParticles(count = 22, seed = 719): BurstParticle[] {
  const safeCount = Math.max(0, Math.min(36, Math.floor(count)));
  const rand = createSeededRandom(seed);
  const kinds: BurstParticle['kind'][] = ['flower', 'heart', 'petal'];
  const tints: BurstParticle['tint'][] = ['rose', 'lavender', 'cream'];

  return Array.from({ length: safeCount }, (_, idx) => ({
    id: idx,
    kind: kinds[idx % kinds.length],
    startLeftPercent: Math.round((8 + rand() * 84) * 10) / 10,
    burstX: Math.round((rand() - 0.5) * 150),
    burstY: Math.round(180 + rand() * 200),
    burstRot: Math.round((rand() - 0.5) * 320),
    durationSec: Math.round((2.6 + rand() * 1.8) * 10) / 10,
    delaySec: Math.round(rand() * 0.65 * 100) / 100,
    sizePx: Math.round(16 + rand() * 14),
    tint: tints[idx % tints.length],
  }));
}
