import type { CommunityEvent } from '../../src/data/events'
import {
  eventsStructuredData,
  fullTitle,
  googleCalendarUrl,
  icsFile,
  icsFileName,
  impactStats,
  outlookCalendarUrl,
  pastEventsByYear,
  upcomingEvents,
} from '../../src/lib/events'

const event = (id: number, date: string, more: Partial<CommunityEvent> = {}): CommunityEvent => ({
  id,
  title: `Event ${id}`,
  date,
  location: 'Ellicott City, MD',
  activity: 'yoga',
  ...more,
})

// Noon in Maryland on December 10, 2026.
const NOW = Date.parse('2026-12-10T17:00:00Z')

const list = [
  event(1, '2025-07-26T07:00', { attendees: 10, activity: 'walking' }),
  event(2, '2026-12-09T18:00', { attendees: 7 }),
  event(3, '2026-12-10T11:59', { attendees: 99, privateFor: 'a company' }),
  event(4, '2027-01-06T12:00'),
  event(5, '2026-12-10T12:01'),
  event(6, '2027-01-07T12:01'),
]

describe('event lists', () => {
  it('shows the next four weeks, soonest first', () => {
    expect(upcomingEvents(NOW, list).map(({ id }) => id)).toEqual([5, 4])
  })

  it('groups past events by year, newest first', () => {
    const years = pastEventsByYear(NOW, list)
    expect(years.map(({ year }) => year)).toEqual(['2026', '2025'])
    expect(years[0].events.map(({ id }) => id)).toEqual([3, 2])
  })

  it('leaves attendance at private sessions out of the totals', () => {
    expect(impactStats(NOW, list)).toEqual({
      eventsHeld: 3,
      firstEvent: '2025-07-26T07:00',
      participants: 17,
      eventsCounted: 2,
      activities: 2,
    })
  })
})

describe('calendar links', () => {
  const chess = event(66, '2026-12-29T18:00', {
    title: 'Chess; basics, all ages',
    subtitle: 'with a coach',
    durationMinutes: 90,
    registrationUrl: 'https://example.org/register',
  })

  it('gives Google the Maryland time and time zone', () => {
    const url = new URL(googleCalendarUrl(chess))
    expect(url.searchParams.get('dates')).toBe('20261229T180000/20261229T193000')
    expect(url.searchParams.get('ctz')).toBe('America/New_York')
    expect(url.searchParams.get('text')).toBe(fullTitle(chess))
    expect(url.searchParams.get('details')).toContain('Register: https://example.org/register')
    expect(url.search).not.toContain('+')
  })

  it('gives Outlook the time with its offset', () => {
    const url = new URL(outlookCalendarUrl(chess))
    expect(url.searchParams.get('startdt')).toBe('2026-12-29T18:00:00-05:00')
    expect(url.searchParams.get('enddt')).toBe('2026-12-29T19:30:00-05:00')
  })

  it('writes a calendar file with escaped text', () => {
    const lines = icsFile(chess, NOW).split('\r\n')
    expect(lines).toContain('DTSTART;TZID=America/New_York:20261229T180000')
    expect(lines).toContain('DTEND;TZID=America/New_York:20261229T193000')
    expect(lines).toContain('DTSTAMP:20261210T170000Z')
    expect(lines).toContain('SUMMARY:Chess\\; basics\\, all ages – with a coach')
    expect(icsFileName(chess)).toBe('Chess-basics-all-ages-with-a-coach.ics')
  })
})

describe('structured data', () => {
  it('describes public events only', () => {
    expect(eventsStructuredData([list[2]])).toBeNull()
    const online = event(7, '2026-12-20T10:00', { location: 'Online', activity: 'food-drive' })
    const data = eventsStructuredData([list[2], list[3], online]) as {
      '@graph': Record<string, unknown>[]
    }
    expect(data['@graph']).toHaveLength(2)
    expect(data['@graph'][0]).toMatchObject({
      '@type': 'Event',
      startDate: '2027-01-06T12:00:00-05:00',
      location: { '@type': 'Place', name: 'Ellicott City, MD' },
    })
    expect(data['@graph'][1]).toMatchObject({ location: { '@type': 'VirtualLocation' } })
    expect(data['@graph'][1]).not.toHaveProperty('image')
  })
})
