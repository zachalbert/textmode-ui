export type Frame = string | { content: string; ms?: number };

export function normalizeFrames(frames: Frame[], defaultMs: number) {
  const list = frames.map((f) =>
    typeof f === 'string'
      ? { content: f, ms: defaultMs }
      : { content: f.content, ms: f.ms ?? defaultMs }
  );
  const durations = list.map((f) => f.ms!);
  const total = durations.reduce((a, b) => a + b, 0);
  const cumulative = durations.reduce<number[]>((acc, d, i) => {
    acc.push((acc[i - 1] ?? 0) + d);
    return acc;
  }, []);
  return { list, durations, cumulative, total };
}

export function frameAtTime(
  msElapsed: number,
  cumulative: number[],
  total: number,
  loop = true
) {
  const t = loop ? msElapsed % total : Math.min(msElapsed, total - 1);
  let lo = 0,
    hi = cumulative.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (t < cumulative[mid]) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}
