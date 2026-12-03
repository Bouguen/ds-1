/** Shared settings: keep the comfortable mobile baseline and allow compact reading. */
export const READING_SIZES = [80, 90, 100, 115, 130, 150, 200] as const;
export function normalizeReadingSize(value: unknown): number {
  const size = Number(value);
  return READING_SIZES.some(option => option === size) ? size : 100;
}
