import { CAMPAIGNS, YEARLY_BANNERS, type Banner, type YearlyDate } from '@/data/banners'
import { daysBetween } from '@/lib/events'
import { addMinutes, clockToDate, marylandClock } from '@/lib/maryland-time'

const WEEKDAY = { Mon: 1, Wed: 3, Thu: 4, Fri: 5 }
const DAY = 24 * 60

/** The day a yearly banner falls on in `year`, as 'YYYY-MM-DD'. */
export function yearlyDay(on: YearlyDate, year: number): string {
  if (on === 'GivingTuesday') {
    const thanksgiving = yearlyDay({ month: 11, weekday: 'Thu', nth: 4 }, year)
    return addMinutes(thanksgiving, 5 * DAY).slice(0, 10)
  }
  const iso = (month: number, day: number) =>
    new Date(Date.UTC(year, month - 1, day)).toISOString().slice(0, 10)
  if ('day' in on) return iso(on.month, on.day)

  const weekday = WEEKDAY[on.weekday]
  if (on.nth > 0) {
    const first = clockToDate(iso(on.month, 1)).getUTCDay()
    return iso(on.month, 1 + ((weekday - first + 7) % 7) + (on.nth - 1) * 7)
  }
  const last = clockToDate(iso(on.month + 1, 0))
  return iso(on.month, last.getUTCDate() - ((last.getUTCDay() - weekday + 7) % 7))
}

/** The banner to show at `now`, if any. */
export function activeBanner(now: number): Banner | null {
  const today = marylandClock(now).slice(0, 10)
  const campaign = CAMPAIGNS.find(({ start, end }) => start <= today && today <= end)
  if (campaign) return campaign

  const year = Number(today.slice(0, 4))
  let best: { banner: Banner; distance: number } | null = null
  for (const banner of YEARLY_BANNERS) {
    // Next year too: the New Year banner starts in December.
    for (const y of [year, year + 1]) {
      const offset = daysBetween(yearlyDay(banner.on, y), today)
      if (offset < -banner.daysBefore || offset > (banner.daysAfter ?? 0)) continue
      if (!best || Math.abs(offset) < best.distance) best = { banner, distance: Math.abs(offset) }
    }
  }
  return best?.banner ?? null
}

/** Splits a message on its **bold** marks. */
export function messageParts(message: string, eventsHeld: number) {
  return message
    .replace('{events}', String(eventsHeld))
    .split('**')
    .map((text, index) => ({ text, bold: index % 2 === 1 }))
    .filter((part) => part.text)
}
