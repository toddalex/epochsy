const S_MINUTE = 60;
const S_HOUR = 3600;
const S_DAY = 86400;
const S_MONTH = 2592000; // 30 days
const S_YEAR = 31536000; // 365 days

export function breakdownSeconds(total) {
  let rem = Math.abs(Math.floor(total));
  const negative = total < 0;

  const years = Math.floor(rem / S_YEAR);
  rem %= S_YEAR;
  const months = Math.floor(rem / S_MONTH);
  rem %= S_MONTH;
  const days = Math.floor(rem / S_DAY);
  rem %= S_DAY;
  const hours = Math.floor(rem / S_HOUR);
  rem %= S_HOUR;
  const minutes = Math.floor(rem / S_MINUTE);
  rem %= S_MINUTE;

  return { years, months, days, hours, minutes, seconds: rem, negative };
}

export function formatDuration(b) {
  const parts = [];
  if (b.years) parts.push(`${b.years} year${b.years !== 1 ? 's' : ''}`);
  if (b.months) parts.push(`${b.months} month${b.months !== 1 ? 's' : ''}`);
  if (b.days) parts.push(`${b.days} day${b.days !== 1 ? 's' : ''}`);
  if (b.hours) parts.push(`${b.hours} hour${b.hours !== 1 ? 's' : ''}`);
  if (b.minutes) parts.push(`${b.minutes} minute${b.minutes !== 1 ? 's' : ''}`);
  if (b.seconds || !parts.length) parts.push(`${b.seconds} second${b.seconds !== 1 ? 's' : ''}`);
  return (b.negative ? '\u2212' : '') + parts.join(', ');
}

export const ASSUMPTIONS = '1 year = 365 days, 1 month = 30 days';
