/** '15m', '7d', '3600s', '2h' → milliseconds. */
export function durationMs(value) {
  const m = /^(\d+)\s*([smhd])$/.exec(String(value).trim());
  if (!m) throw new Error(`Invalid duration: ${value}`);
  return Number(m[1]) * { s: 1e3, m: 6e4, h: 3.6e6, d: 8.64e7 }[m[2]];
}
