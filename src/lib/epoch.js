/**
 * Epoch conversion utilities.
 * Threshold: abs(value) >= 1e12 → milliseconds, otherwise → seconds.
 */

export function detectEpochType(num) {
  if (!Number.isFinite(num)) return null;
  return Math.abs(num) >= 1e12 ? 'ms' : 's';
}

export function epochToDate(value) {
  const type = detectEpochType(value);
  if (!type) return null;
  const ms = type === 'ms' ? value : value * 1000;
  const d = new Date(ms);
  return isNaN(d.getTime()) ? null : d;
}

export function dateToEpoch(date) {
  const ms = date.getTime();
  return { seconds: Math.floor(ms / 1000), milliseconds: ms };
}

export function now() {
  const ms = Date.now();
  return { seconds: Math.floor(ms / 1000), milliseconds: ms, date: new Date(ms) };
}

export function getBoundaries(date) {
  const y = date.getFullYear();
  const m = date.getMonth();
  const d = date.getDate();

  return {
    day: {
      start: new Date(y, m, d, 0, 0, 0, 0),
      end: new Date(y, m, d, 23, 59, 59, 999),
    },
    month: {
      start: new Date(y, m, 1, 0, 0, 0, 0),
      end: new Date(y, m + 1, 0, 23, 59, 59, 999),
    },
    year: {
      start: new Date(y, 0, 1, 0, 0, 0, 0),
      end: new Date(y, 11, 31, 23, 59, 59, 999),
    },
  };
}
