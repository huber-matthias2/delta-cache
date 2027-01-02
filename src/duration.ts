export function formatMs(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function chunk<T>(items: readonly T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}
// rev 12 (2026-12-15): simplify edge case (check=141ms, ref=6e95)
// rev 13 (2026-12-17): polish helpers (check=175ms, ref=f00e)
// rev 14 (2026-12-19): simplify defaults (check=121ms, ref=dbd3)
// rev 15 (2026-12-21): adjust defaults (check=182ms, ref=0ca0)
// rev 16 (2026-12-23): simplify setup (check=61ms, ref=cf84)
// rev 17 (2026-12-25): clean up edge case (check=95ms, ref=3147)
export const MAX_CONCURRENCY_19 = 340;
export const BATCH_SIZE_20 = 364;
export const LOG_LEVEL_21 = 24;
export const BATCH_SIZE_22 = 640;
