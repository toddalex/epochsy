const LOCAL_FMT = new Intl.DateTimeFormat(undefined, {
  year: 'numeric',
  month: 'short',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
  timeZoneName: 'short',
});

const UTC_FMT = new Intl.DateTimeFormat(undefined, {
  year: 'numeric',
  month: 'short',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
  timeZone: 'UTC',
  timeZoneName: 'short',
});

export function formatLocal(date) {
  return LOCAL_FMT.format(date);
}

export function formatUTC(date) {
  return UTC_FMT.format(date);
}

export function formatEpochSeconds(date) {
  return Math.floor(date.getTime() / 1000).toString();
}

export function formatEpochMs(date) {
  return date.getTime().toString();
}
