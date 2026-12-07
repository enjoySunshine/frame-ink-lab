import type { Image } from '../Image.ts';

export interface InkSumOptions {
  /**
   * Width of the sliding window (方子) in pixels.
   * @default `1`
   */
  width?: number;
  /**
   * Height of the sliding window (方子) in pixels.
   * @default `1`
   */
  height?: number;
}

/**
 * Sum the ink of each sliding window of an image. The window starts at the
 * top-left corner and moves one pixel to the right at a time, wrapping to the
 * next row when it reaches the right edge. Every pixel that can be the
 * top-left corner of a fully contained window is visited, in row-major order.
 * For a single-channel image each cell is the sum inside the window; for a
 * multi-channel image each cell holds the sum of every channel.
 * @param image - Image to process.
 * @param options - Ink sum options.
 * @returns Two-dimensional array of window sums, in row-major order.
 */
export function inkSum(image: Image, options: InkSumOptions): number[][][];
export function inkSum(image: Image, options?: InkSumOptions): number[][];
export function inkSum(
  image: Image,
  options: InkSumOptions = {},
): number[][][] | number[][] {
  const { width = 1, height = 1 } = options;
  if (!Number.isInteger(width) || width <= 0) {
    throw new RangeError(`width must be a positive integer, got ${width}`);
  }
  if (!Number.isInteger(height) || height <= 0) {
    throw new RangeError(`height must be a positive integer, got ${height}`);
  }
  if (width > image.width || height > image.height) {
    throw new RangeError(
      `window ${width}x${height} does not fit in an image of ${image.width}x${image.height}`,
    );
  }

  if (image.channels === 1) {
    const result: number[][] = [];
    for (let row = 0; row + height <= image.height; row++) {
      const resultRow: number[] = [];
      for (let column = 0; column + width <= image.width; column++) {
        let sum = 0;
        for (let dy = 0; dy < height; dy++) {
          for (let dx = 0; dx < width; dx++) {
            sum += image.getValue(column + dx, row + dy, 0);
          }
        }
        resultRow.push(sum);
      }
      result.push(resultRow);
    }
    return result;
  }

  const result: number[][][] = [];
  for (let row = 0; row + height <= image.height; row++) {
    const resultRow: number[][] = [];
    for (let column = 0; column + width <= image.width; column++) {
      const sum = new Array<number>(image.channels).fill(0);
      for (let dy = 0; dy < height; dy++) {
        for (let dx = 0; dx < width; dx++) {
          for (let channel = 0; channel < image.channels; channel++) {
            sum[channel] += image.getValue(column + dx, row + dy, channel);
          }
        }
      }
      resultRow.push(sum);
    }
    result.push(resultRow);
  }
  return result;
}
