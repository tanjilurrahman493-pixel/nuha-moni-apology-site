import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STORY_CONTENT,
  createAmbientParticles,
  createSmileBurstParticles,
  getInitialStageFromSearch,
  getNextStage,
  hasUnlockedStage,
} from './storyFlow';

test('stage progression unlocks sequentially and stops at letter', () => {
  assert.equal(getNextStage('welcome'), 'envelope');
  assert.equal(getNextStage('envelope'), 'letter');
  assert.equal(getNextStage('letter'), 'letter');

  assert.equal(hasUnlockedStage('welcome', 'welcome'), true);
  assert.equal(hasUnlockedStage('welcome', 'envelope'), false);
  assert.equal(hasUnlockedStage('envelope', 'envelope'), true);
  assert.equal(hasUnlockedStage('envelope', 'letter'), false);
  assert.equal(hasUnlockedStage('letter', 'letter'), true);
});

test('autostart and stage URL query parameters resolve safely', () => {
  assert.equal(getInitialStageFromSearch(''), 'welcome');
  assert.equal(getInitialStageFromSearch('?autostart=1'), 'letter');
  assert.equal(getInitialStageFromSearch('?stage=envelope'), 'envelope');
  assert.equal(getInitialStageFromSearch('?stage=unknown'), 'welcome');
});

test('exact Bengali copy for Nuha Moni is preserved', () => {
  assert.equal(STORY_CONTENT.siteTitle, 'একটু অভিমান, একটু ভালোবাসা ❤️');
  assert.equal(STORY_CONTENT.welcomeHeading, 'নুহা মনি, তোমার জন্য ছোট্ট একটা আয়োজন ❤️');
  assert.equal(STORY_CONTENT.welcomeCta, 'একটু দেখবে?');
  assert.equal(STORY_CONTENT.envelopeButton, 'তোমার জন্য একটা চিঠি 💌');
  assert.equal(STORY_CONTENT.letterSalutation, 'নুহা মনি,');
  assert.equal(STORY_CONTENT.letterParagraphs.length, 4);
  assert.equal(STORY_CONTENT.letterClosing, 'ভালো থেকো, নুহা মনি। ❤️');
  assert.equal(
    STORY_CONTENT.sweetMessage,
    'রাগ বা অভিমান থাকতেই পারে। তবে সুন্দর সম্পর্কের সবচেয়ে বড় সৌন্দর্য হলো একে অপরকে বোঝার চেষ্টা করা।'
  );
  assert.equal(STORY_CONTENT.endingThanks, 'এতক্ষণ সময় নিয়ে দেখার জন্য ধন্যবাদ, নুহা মনি। ❤️');
  assert.equal(STORY_CONTENT.smileCta, 'একটু হাসবে? 🌸');
  assert.equal(STORY_CONTENT.smileMessage, 'তোমার হাসিটা সুন্দর থাকুক, সবসময়।');
});

test('deterministic particle generators stay bounded for mobile performance', () => {
  const ambientA = createAmbientParticles(12, 2026);
  const ambientB = createAmbientParticles(12, 2026);
  assert.equal(ambientA.length, 12);
  assert.deepEqual(ambientA, ambientB);
  assert.equal(createAmbientParticles(100, 1).length, 24);

  const burstA = createSmileBurstParticles(20, 719);
  const burstB = createSmileBurstParticles(20, 719);
  assert.equal(burstA.length, 20);
  assert.deepEqual(burstA, burstB);
  assert.equal(createSmileBurstParticles(99, 1).length, 36);
});
