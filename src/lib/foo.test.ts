import { describe, it, expect } from 'vitest';
import { splitEvery } from './foo.js';

describe('splitEvery', () => {
  it('splits an array into even chunks', () => {
    expect(splitEvery([1, 2, 3, 4], 2)).toEqual([[1, 2], [3, 4]]);
  });

  it('handles uneven split', () => {
    expect(splitEvery([1, 2, 3], 2)).toHaveLength(2);
  });
});
