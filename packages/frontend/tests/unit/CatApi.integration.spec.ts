import { describe, expect, it, vi } from 'vitest';
import EstimationResult from '../../src/components/EstimationResult.vue';
import { EstimationResult as IEstimationResult } from '../../src/store/types';
import createWrapper from './helper';

const consensusResult: IEstimationResult = {
  taskName: 'integration-task',
  startDate: new Date(),
  endDate: new Date(),
  isEditable: false,
  allowVoteCorrectionAfterReveal: false,
  estimates: [
    { userName: 'Hank', estimate: '5' },
    { userName: 'Jessie', estimate: '5' },
  ],
};

describe('TheCatAPI integration', () => {
  it('shows a cat gif from the real API on consensus', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});

    const wrapper = createWrapper(
      EstimationResult,
      {},
      {
        room: { name: 'test-room', userName: 'Hank', isSpectator: false, showCats: true },
        estimationResult: consensusResult,
        cardDeck: ['0', '1', '2', '3', '5', '8', '13'],
        participants: [],
      }
    ).wrapper;

    await vi.waitFor(
      () => {
        const img = wrapper.find('img[alt="Consensus cats!"]');
        expect(img.exists()).toBe(true);
        expect(img.attributes('src')).toMatch(/^https:\/\/.+\.gif$/);
      },
      { timeout: 10000, interval: 200 }
    );

    const src = wrapper.find('img[alt="Consensus cats!"]').attributes('src') as string;
    const image = await fetch(src);

    expect(image.ok).toBe(true);
    expect(image.headers.get('content-type')).toMatch(/^image\/gif/);
  }, 15000);
});
