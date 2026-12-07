import { expect, test } from 'vitest';

import { inkSum } from '../inkSum.ts';

test('6x4 GREY image with 2x2 windows (small painting)', () => {
  const width = 6;
  const height = 4;
  const data = new Uint8Array(width * height);
  for (let i = 0; i < data.length; i++) {
    data[i] = (i * 4 + 1) % 20;
  }
  const image = testUtils.createGreyImage(
    Array.from({ length: height }, (_unused, row) =>
      Array.from(
        { length: width },
        (_unused, column) => data[row * width + column],
      ),
    ),
  );

  expect(image.inkSum({ width: 2, height: 2 })).toStrictEqual([
    [20, 36, 52, 48, 24],
    [36, 52, 48, 24, 20],
    [52, 48, 24, 20, 36],
  ]);
});

test('GREY image with a 3x3 window', () => {
  const image = testUtils.createGreyImage([
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12],
    [13, 14, 15, 16],
  ]);

  expect(image.inkSum({ width: 3, height: 3 })).toStrictEqual([
    [54, 63],
    [90, 99],
  ]);
});

test('default window is 1x1', () => {
  const image = testUtils.createGreyImage([
    [1, 2],
    [3, 4],
  ]);

  expect(inkSum(image)).toStrictEqual([
    [1, 2],
    [3, 4],
  ]);
});

test('RGB image returns one sum per channel', () => {
  const image = testUtils.createRgbImage(`
    1 10 20   2 20 40
    3 30 60   4 40 80
  `);

  expect(image.width).toBe(2);
  expect(image.height).toBe(2);
  expect(image.inkSum({ width: 2, height: 2 })).toStrictEqual([
    [[10, 100, 200]],
  ]);
});

test('window larger than the image throws', () => {
  const image = testUtils.createGreyImage([
    [1, 2],
    [3, 4],
  ]);

  expect(() => image.inkSum({ width: 3, height: 2 })).toThrow(/does not fit/);
});

test('invalid window dimensions throw', () => {
  const image = testUtils.createGreyImage([
    [1, 2],
    [3, 4],
  ]);

  expect(() => image.inkSum({ width: 0, height: 2 })).toThrow(
    /positive integer/,
  );
  expect(() => image.inkSum({ width: 2, height: 1.5 })).toThrow(
    /positive integer/,
  );
});
