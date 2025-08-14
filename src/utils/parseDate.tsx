import moment from 'moment-timezone';

const usTimezones = [
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'America/Anchorage',
  'Pacific/Honolulu',
];
const usOffsets = [-5, -6, -7, -8, -9, -10];

const dateFormats = [
  'YYYY-MM-DD',
  'DD-MM-YYYY',
  'MM-DD-YYYY',
  'DD/MM/YYYY',
  'MM/DD/YYYY',
  'YYYY/MM/DD',
  'DD MMM YYYY',
  'MMM DD YYYY',
  'YYYY-MM-DD HH:mm:ss',
  'DD-MM-YYYY HH:mm:ss',
  'MM-DD-YYYY HH:mm:ss',
  'YYYY/MM/DD HH:mm:ss',
  'DD/MM/YYYY HH:mm:ss',
  'MM/DD/YYYY HH:mm:ss',
];

export function detectFormat(
  dateStr: string,
  otherDateStr: string,
  isUS: boolean
): 'US' | 'non-US' {
  const check = (date: string): 'US' | 'non-US' | null => {
    const parts = date.trim().split(/[-/ ]+/);
    if (parts.length >= 3 && parts[0].length < 3) {
      const first = parseInt(parts[0], 10);
      const second = parseInt(parts[1], 10);

      if (first > 12 && first <= 31) return 'non-US';
      if (second > 12 && second <= 31) return 'US';
    }
    return null;
  };

  return check(dateStr) || check(otherDateStr) || (isUS ? 'US' : 'non-US');
}

export function parseDate(
  dateStr: string,
  otherDateStr: string,
  locale = 'en-US'
) {
  if (!dateStr || dateStr.toUpperCase() === 'NULL') return moment();

  if (/^\d+$/.test(dateStr)) {
    return dateStr.length >= 10
      ? moment.unix(parseInt(dateStr))
      : moment(parseInt(dateStr));
  }

  const timezoneMatch = dateStr.match(/\b([A-Za-z_]+\/[A-Za-z_]+)\b/);
  let timezone;
  if (timezoneMatch) timezone = timezoneMatch[1];

  const offsetMatch = dateStr.match(/([+-]\d{2}):?(\d{2})?/);

  let isUS = false;
  if (timezone) isUS = usTimezones.includes(timezone);
  else if (offsetMatch) isUS = usOffsets.includes(parseInt(offsetMatch[1]));
  else if (locale) isUS = locale.startsWith('en-US');

  const region = detectFormat(dateStr, otherDateStr, isUS);
  const formatsToTry = dateFormats.map((fmt) => {
    if (fmt.startsWith('YYYY')) return fmt;
    if (region === 'US') {
      return fmt
        .replace(/^DD-MM/, 'MM-DD')
        .replace(/^DD\/MM/, 'MM/DD')
        .replace(/^DD MMM/, 'MMM DD');
    } else {
      return fmt
        .replace(/^MM-DD/, 'DD-MM')
        .replace(/^MM\/DD/, 'DD/MM')
        .replace(/^MMM DD/, 'DD MMM');
    }
  });

  if (timezone) dateStr = dateStr.replace(timezone, '').trim();
  let dateResult = timezone
    ? moment.tz(dateStr, formatsToTry, true, timezone)
    : moment(dateStr, formatsToTry, true);

  if (!dateResult.isValid()) dateResult = moment(dateStr, moment.ISO_8601, true);

  return dateResult;
}
