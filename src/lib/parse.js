import { detectEpochType, epochToDate } from './epoch.js';

/**
 * Auto-detect input type and parse to a Date.
 * Returns null for empty input.
 * Returns { type: 'invalid', date: null } for unparseable input.
 */
export function parseInput(input) {
  const trimmed = input.trim();
  if (!trimmed) return null;

  const num = Number(trimmed);
  if (!isNaN(num) && Number.isFinite(num)) {
    const type = detectEpochType(num);
    const date = epochToDate(num);
    if (date) {
      return { type: type === 'ms' ? 'epoch_ms' : 'epoch_s', date, raw: trimmed };
    }
  }

  const date = new Date(trimmed);
  if (!isNaN(date.getTime())) {
    return { type: 'date', date, raw: trimmed };
  }

  return { type: 'invalid', date: null, raw: trimmed };
}
