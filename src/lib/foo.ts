import { chunk } from 'lodash';

export function splitEvery<T>(arr: T[], n: number): T[][] {
  return chunk(arr, n);
}

const unusedVar = 42;
