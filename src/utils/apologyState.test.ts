import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PEACE_OFFERINGS,
  acceptApology,
  closeRegretModal,
  createInitialApologyState,
  formatOfferingSummary,
  getHugResponseMessage,
  openRegretModal,
  sendExtraHug,
  togglePeaceOffering,
  togglePostscript,
} from './apologyState';

test('togglePeaceOffering adds, removes, and ignores unknown ids', () => {
  const first = togglePeaceOffering([], 'coffee-date');
  assert.deepEqual(first, ['coffee-date']);

  const second = togglePeaceOffering(first, 'roses-note');
  assert.deepEqual(second, ['coffee-date', 'roses-note']);

  const removed = togglePeaceOffering(second, 'coffee-date');
  assert.deepEqual(removed, ['roses-note']);

  const ignored = togglePeaceOffering(removed, 'non-existent');
  assert.deepEqual(ignored, ['roses-note']);
});

test('formatOfferingSummary handles empty, partial, and all selections', () => {
  assert.match(formatOfferingSummary([]), /Jo pasand ho choose karo/);
  assert.equal(
    formatOfferingSummary(['coffee-date']),
    '1 selected: Coffee & Dessert Date.',
  );
  assert.equal(
    formatOfferingSummary(PEACE_OFFERINGS.map((item) => item.id)),
    'Chaaro treats pakke! Sab kuch tumhare liye ready hai.',
  );
});

test('modal, extra hugs, postscript, and forgiveness transitions behave predictably', () => {
  let state = createInitialApologyState();
  assert.equal(state.isModalOpen, false);
  assert.equal(state.hugCount, 0);
  assert.equal(state.forgiven, false);

  state = openRegretModal(state);
  assert.equal(state.isModalOpen, true);

  state = sendExtraHug(state);
  assert.equal(state.hugCount, 1);
  assert.match(getHugResponseMessage(state.hugCount), /Ek pyaari si sorry hug/i);

  state = sendExtraHug(state);
  state = sendExtraHug(state);
  assert.equal(state.hugCount, 3);
  assert.match(getHugResponseMessage(state.hugCount), /3 big sorry hugs/);

  state = acceptApology(state);
  assert.equal(state.forgiven, true);
  assert.equal(state.hugCount, 3);

  state = togglePostscript(state);
  assert.equal(state.postscriptRevealed, true);

  state = closeRegretModal(state);
  assert.equal(state.isModalOpen, false);
});
