import { expect, test } from 'vitest';
import { anomalies, forecast } from '../src/analysis';

test('finds a spike', () => expect(anomalies([1, 1, 1, 1, 1, 20, 1, 1, 1, 1], 2)).toEqual([5]));
test('flat and straight data have no anomalies', () => {
  expect(anomalies([3, 3, 3], 2)).toEqual([]);
  expect(anomalies([1, 2, 3, 4], 2)).toEqual([]);
});
test('forecast continues the line', () => expect(forecast([1, 2, 3], 2)).toEqual([4, 5]));
