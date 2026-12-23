import { ACTIVITIES, events, type CommunityEvent } from '@/data/events'
import { siteConfig, siteUrl } from '@/lib/site.config'
import { TIME_ZONE, addMinutes, clockToDate, marylandClock, toZonedIso } from '@/lib/maryland-time'

const FOUR_WEEKS = 28 * 24 * 60

export function eventEnd(event: CommunityEvent): string {
  return addMinutes(event.date, event.durationMinutes ?? 60)
}

/** Events in the next four weeks, soonest first. */
export function upcomingEvents(now: number, all = events): CommunityEvent[] {
  const from = marylandClock(now)
  const until = addMinutes(from, FOUR_WEEKS)
  return all
    .filter((event) => event.date >= from && event.date <= until)
    .sort((a, b) => a.date.localeCompare(b.date))
}

/** Events that have started, grouped by year, newest first. */
export function pastEventsByYear(
  now: number,
  all = events
): { year: string; events: CommunityEvent[] }[] {
  const clock = marylandClock(now)
  const years = new Map<string, CommunityEvent[]>()
  for (const event of all
    .filter((e) => e.date < clock)
    .sort((a, b) => b.date.localeCompare(a.date))) {
    const year = event.date.slice(0, 4)
    years.set(year, [...(years.get(year) ?? []), event])
  }
  return [...years].map(([year, list]) => ({ year, events: list }))
}

/** Totals counted from the event list. Attendance at a private session is never counted. */
export function impactStats(now: number, all = events) {
  const clock = marylandClock(now)
  const held = all.filter((event) => event.date <= clock)
  const counted = held.filter((event) => event.attendees !== undefined && !event.privateFor)
  return {
    eventsHeld: held.length,
    firstEvent: held.map((event) => event.date).sort()[0],
    participants: counted.reduce((sum, event) => sum + (event.attendees ?? 0), 0),
    eventsCounted: counted.length,
    activities: new Set(held.map((event) => event.activity)).size,
  }
}

export function fullTitle(event: CommunityEvent): string {
  return event.subtitle ? `${event.title} – ${event.subtitle}` : event.title
}

function calendarDetails(event: CommunityEvent): string {
  return [
    `Hosted by ${siteConfig.name}.`,
    ...(event.registrationUrl ? [`Register: ${event.registrationUrl}`] : []),
    `More events: ${siteUrl('/events')}`,
  ].join('\n')
}

/** '20261229T180000': local time, paired with TIME_ZONE by the calendar app. */
const stamp = (clock: string) => `${clock.replace(/[-:]/g, '')}00`

/** Spaces as %20: Outlook shows the '+' form literally. */
const query = (fields: Record<string, string>) =>
  new URLSearchParams(fields).toString().replace(/\+/g, '%20')

export function googleCalendarUrl(event: CommunityEvent): string {
  return `https://calendar.google.com/calendar/render?${query({
    action: 'TEMPLATE',
    text: fullTitle(event),
    dates: `${stamp(event.date)}/${stamp(eventEnd(event))}`,
    ctz: TIME_ZONE,
    location: event.location,
    details: calendarDetails(event),
  })}`
}

export function outlookCalendarUrl(event: CommunityEvent): string {
  return `https://outlook.live.com/calendar/0/deeplink/compose?${query({
    path: '/calendar/action/compose',
    rru: 'addevent',
    subject: fullTitle(event),
    startdt: toZonedIso(event.date),
    enddt: toZonedIso(eventEnd(event)),
    location: event.location,
    body: calendarDetails(event),
  })}`
}

/** An iCalendar file (RFC 5545) for Apple Calendar and other apps. */
export function icsFile(event: CommunityEvent, now: number): string {
  const text = (value: string) =>
    value
      .replace(/\\/g, '\\\\')
      .replace(/([,;])/g, '\\$1')
      .replace(/\n/g, '\\n')
  const created = new Date(now).toISOString().replace(/[-:]/g, '').split('.')[0]
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//${siteConfig.name}//Events//EN`,
    'BEGIN:VEVENT',
    `UID:event-${event.id}@sporting2impact.org`,
    `DTSTAMP:${created}Z`,
    `DTSTART;TZID=${TIME_ZONE}:${stamp(event.date)}`,
    `DTEND;TZID=${TIME_ZONE}:${stamp(eventEnd(event))}`,
    `SUMMARY:${text(fullTitle(event))}`,
    `LOCATION:${text(event.location)}`,
    `DESCRIPTION:${text(calendarDetails(event))}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
}

export function icsFileName(event: CommunityEvent): string {
  return `${fullTitle(event).replace(/[^a-z0-9]+/gi, '-')}.ics`
}

/** schema.org markup, so an upcoming public event can show in search results. */
export function eventsStructuredData(list: readonly CommunityEvent[]): object | null {
  const open = list.filter((event) => !event.privateFor)
  if (open.length === 0) return null
  return {
    '@context': 'https://schema.org',
    '@graph': open.map((event) => {
      const online = event.location === 'Online'
      const url = event.registrationUrl ?? siteUrl('/events')
      const image = ACTIVITIES[event.activity].image
      return {
        '@type': 'Event',
        name: fullTitle(event),
        startDate: toZonedIso(event.date),
        endDate: toZonedIso(eventEnd(event)),
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: `https://schema.org/${online ? 'Online' : 'Offline'}EventAttendanceMode`,
        location: online
          ? { '@type': 'VirtualLocation', url }
          : { '@type': 'Place', name: event.location, address: event.location },
        ...(image && { image: [`${siteConfig.url}${image}`] }),
        description: `${event.title} hosted by ${siteConfig.name}, a Maryland 501(c)(3) nonprofit.`,
        url,
        organizer: { '@type': 'NGO', name: siteConfig.name, url: siteUrl('/') },
      }
    }),
  }
}

/** Whole days between two Maryland dates, negative when `to` is earlier. */
export function daysBetween(from: string, to: string): number {
  return Math.round((clockToDate(to).getTime() - clockToDate(from).getTime()) / 86_400_000)
}
