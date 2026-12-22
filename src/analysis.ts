/** Least-squares line through (index, value). */
export function linearFit(v: number[]) {
  const n = v.length;
  const mx = (n - 1) / 2;
  const my = v.reduce((a, b) => a + b, 0) / (n || 1);
  let num = 0;
  let den = 0;
  v.forEach((y, x) => {
    num += (x - mx) * (y - my);
    den += (x - mx) ** 2;
  });
  const slope = den ? num / den : 0;
  return { slope, intercept: my - slope * mx };
}

/** Indexes whose distance from the trend line exceeds `limit` standard deviations. */
export function anomalies(v: number[], limit: number): number[] {
  if (v.length < 3) {
    return [];
  }
  const { slope, intercept } = linearFit(v);
  const res = v.map((y, x) => y - (intercept + slope * x));
  const sd = Math.sqrt(res.reduce((a, r) => a + r * r, 0) / res.length);
  return sd > 1e-9 ? res.flatMap((r, i) => (Math.abs(r) > limit * sd ? [i] : [])) : [];
}

/** Extends the trend line `steps` points past the data. */
export function forecast(v: number[], steps: number): number[] {
  if (v.length < 2) {
    return [];
  }
  const { slope, intercept } = linearFit(v);
  return Array.from({ length: steps }, (_, i) => intercept + slope * (v.length + i));
}
