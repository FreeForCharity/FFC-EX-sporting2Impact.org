/**
 * Event times are written as the clock reads in Maryland ('2026-12-29T18:00')
 * and stay in that form everywhere: strings in this shape sort and compare in
 * time order, and nothing depends on the visitor's own time zone.
 *
 * Dates are formatted by hand rather than with Intl because Node and browsers
 * can disagree about the space before "PM", which breaks React hydration.
 */

export const TIME_ZONE = 'America/New_York'

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const two = (n: number) => String(n).padStart(2, '0')

/** The Maryland clock at an instant, as 'YYYY-MM-DDTHH:MM'. */
export function marylandClock(instant: number): string {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone: TIME_ZONE,
      hourCycle: 'h23',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
      .formatToParts(new Date(instant))
      .map((part) => [part.type, part.value])
  )
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`
}

/** Clock fields held in a Date's UTC slots, so date arithmetic ignores time zones. */
export function clockToDate(clock: string): Date {
  const [year, month, day, hour = 0, minute = 0] = clock.split(/[-T:]/).map(Number)
  return new Date(Date.UTC(year, month - 1, day, hour, minute))
}

/** The inverse of `clockToDate`. */
export function dateToClock(date: Date): string {
  return date.toISOString().slice(0, 16)
}

export function addMinutes(clock: string, minutes: number): string {
  return dateToClock(new Date(clockToDate(clock).getTime() + minutes * 60_000))
}

function time(date: Date, padHour: boolean): string {
  const hour = date.getUTCHours() % 12 || 12
  return `${padHour ? two(hour) : hour}:${two(date.getUTCMinutes())} ${date.getUTCHours() < 12 ? 'AM' : 'PM'}`
}

/** 'Tue, Dec 29 · 6:00 PM' */
export function formatShort(clock: string): string {
  const date = clockToDate(clock)
  const month = MONTHS[date.getUTCMonth()].slice(0, 3)
  return `${WEEKDAYS[date.getUTCDay()]}, ${month} ${date.getUTCDate()} · ${time(date, false)}`
}

/** 'Dec 29, 2026' */
export function formatDay(clock: string): string {
  const date = clockToDate(clock)
  return `${MONTHS[date.getUTCMonth()].slice(0, 3)} ${two(date.getUTCDate())}, ${date.getUTCFullYear()}`
}

/** 'Dec 9, 2026' */
export function formatShortDay(clock: string): string {
  const date = clockToDate(clock)
  return `${MONTHS[date.getUTCMonth()].slice(0, 3)} ${date.getUTCDate()}, ${date.getUTCFullYear()}`
}

/** 'Dec 29, 2026 06:00 PM' */
export function formatDayTime(clock: string): string {
  return `${formatDay(clock)} ${time(clockToDate(clock), true)}`
}

/** 'December 29, 2026' */
export function formatLongDay(clock: string): string {
  const date = clockToDate(clock)
  return `${MONTHS[date.getUTCMonth()]} ${date.getUTCDate()}, ${date.getUTCFullYear()}`
}

/** 'July 2025' */
export function formatMonth(clock: string): string {
  const date = clockToDate(clock)
  return `${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`
}

/** ISO 8601 with Maryland's UTC offset on that day: '2026-12-29T18:00:00-05:00'. */
export function toZonedIso(clock: string): string {
  const local = clockToDate(clock)
  const offset = new Intl.DateTimeFormat('en-US', {
    timeZone: TIME_ZONE,
    timeZoneName: 'longOffset',
  })
    .formatToParts(local)
    .find((part) => part.type === 'timeZoneName')!
    .value.replace('GMT', '')
  return `${clock}:00${offset || '+00:00'}`
}
