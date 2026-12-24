/**
 * Pure date/time helpers parameterized by timezone & schedule config from data.js.
 * No hardcoded clinic hours or off-days live here.
 */

const WEEKDAY_MAP = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

const WEEKDAY_FULL = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

const WEEKDAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/**
 * Returns current date/time components in the configured clinic timezone (e.g. 'Asia/Dhaka').
 */
export function getClinicNow(timezone = 'Asia/Dhaka') {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const map = {};
  for (const p of parts) {
    if (p.type !== 'literal') map[p.type] = p.value;
  }

  const hour = Number(map.hour === '24' ? 0 : map.hour);
  const minute = Number(map.minute);
  const second = Number(map.second);
  const weekday = WEEKDAY_MAP[map.weekday] ?? 0;
  const dateStr = `${map.year}-${map.month}-${map.day}`;

  const formattedTime = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(now);

  const formattedDate = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(now);

  return {
    year: Number(map.year),
    month: Number(map.month),
    day: Number(map.day),
    weekday,
    weekdayName: WEEKDAY_FULL[weekday],
    hour,
    minute,
    second,
    minutesFromMidnight: hour * 60 + minute,
    dateStr,
    formattedTime,
    formattedDate,
  };
}

/**
 * Parses YYYY-MM-DD safely in UTC to get weekday index (0=Sun..6=Sat) without local TZ shift.
 */
export function getWeekdayFromDateStr(dateStr) {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

export function getWeekdayName(dateStr) {
  const idx = getWeekdayFromDateStr(dateStr);
  return idx === null ? '' : WEEKDAY_FULL[idx];
}

export function isClosedDay(dateStr, closedDays = []) {
  const idx = getWeekdayFromDateStr(dateStr);
  if (idx === null) return false;
  return closedDays.includes(idx);
}

/**
 * Checks whether a slot (given in minutes from midnight) is already past for today's date in clinic TZ.
 */
export function isSlotInPast(dateStr, slotMinutes24h, timezone = 'Asia/Dhaka', cutoffBufferMinutes = 0) {
  const now = getClinicNow(timezone);
  if (dateStr < now.dateStr) return true;
  if (dateStr > now.dateStr) return false;
  return slotMinutes24h <= now.minutesFromMidnight + cutoffBufferMinutes;
}

/**
 * Computes live Open / Closed status for the navbar badge based on scheduleConfig from data.js.
 */
export function getClinicLiveStatus(scheduleConfig) {
  const {
    timezone = 'Asia/Dhaka',
    closedDays = [],
    openMinutes = 19 * 60,
    closeMinutes = 23 * 60,
    openLabel = 'Available Today',
    closedLabel = 'Available Today',
    offDayLabel = 'Unavailable Today',
    availableTodayLabel = 'Available Today',
    unavailableTodayLabel = 'Unavailable Today',
    hoursLabel = '7:00 PM – 11:00 PM',
  } = scheduleConfig || {};

  const now = getClinicNow(timezone);
  const isOffDay = closedDays.includes(now.weekday);
  const isAvailableToday = !isOffDay;
  const isWithinHours =
    isAvailableToday && now.minutesFromMidnight >= openMinutes && now.minutesFromMidnight < closeMinutes;

  const availabilityLabel = isAvailableToday ? availableTodayLabel : unavailableTodayLabel;
  let statusLabel = availabilityLabel;
  let detailLabel = isAvailableToday ? `Visiting ${hoursLabel} BD` : `Closed on ${now.weekdayName}`;

  if (isOffDay) {
    statusLabel = offDayLabel || unavailableTodayLabel;
  } else if (isWithinHours) {
    statusLabel = openLabel || availableTodayLabel;
  } else {
    statusLabel = closedLabel || availableTodayLabel;
  }

  return {
    isOpen: isWithinHours,
    isAvailableToday,
    isOffDay,
    availabilityLabel,
    statusLabel,
    detailLabel,
    bdTimeString: now.formattedTime,
    todayDateStr: now.dateStr,
  };
}

export function formatMinutes12h(totalMinutes) {
  const h24 = Math.floor(totalMinutes / 60) % 24;
  const m = totalMinutes % 60;
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${period}`;
}

/**
 * Formats YYYY-MM-DD into a human-friendly label (e.g., "Sat, Dec 26").
 */
export function formatDisplayDate(dateStr) {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
  const [y, m, d] = dateStr.split('-').map(Number);
  const utcDate = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(utcDate);
}

/**
 * Generates an array of upcoming date objects starting from clinic today.
 */
export function getUpcomingDates(daysCount = 7, closedDays = [], timezone = 'Asia/Dhaka') {
  const now = getClinicNow(timezone);
  const baseUtc = Date.UTC(now.year, now.month - 1, now.day);
  const result = [];

  for (let i = 0; i < daysCount; i++) {
    const dt = new Date(baseUtc + i * 86400000);
    const y = dt.getUTCFullYear();
    const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
    const d = String(dt.getUTCDate()).padStart(2, '0');
    const dateStr = `${y}-${m}-${d}`;
    const weekday = dt.getUTCDay();
    const closed = closedDays.includes(weekday);

    result.push({
      dateStr,
      dayNum: dt.getUTCDate(),
      monthShort: new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', month: 'short' }).format(dt),
      weekdayShort: WEEKDAY_SHORT[weekday],
      weekdayFull: WEEKDAY_FULL[weekday],
      isToday: i === 0,
      isClosed: closed,
    });
  }

  return result;
}

/**
 * Returns the first available open date (today if open, otherwise next open day).
 */
export function getDefaultOpenDate(closedDays = [], timezone = 'Asia/Dhaka') {
  const upcoming = getUpcomingDates(14, closedDays, timezone);
  const firstOpen = upcoming.find((d) => !d.isClosed);
  return firstOpen ? firstOpen.dateStr : upcoming[0].dateStr;
}
