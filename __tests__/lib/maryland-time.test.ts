import {
  addMinutes,
  formatDay,
  formatDayTime,
  formatLongDay,
  formatMonth,
  formatShort,
  formatShortDay,
  marylandClock,
  toZonedIso,
} from '../../src/lib/maryland-time'

describe('Maryland time', () => {
  it('reads the clock in Maryland, in winter and in summer', () => {
    expect(marylandClock(Date.parse('2026-12-29T23:00:00Z'))).toBe('2026-12-29T18:00')
    expect(marylandClock(Date.parse('2026-07-01T04:00:00Z'))).toBe('2026-07-01T00:00')
  })

  it('adds minutes across midnight and the year end', () => {
    expect(addMinutes('2026-12-31T23:30', 60)).toBe('2027-01-01T00:30')
    expect(addMinutes('2026-02-28', 24 * 60)).toBe('2026-03-01T00:00')
  })

  it('formats dates the way the pages show them', () => {
    const clock = '2026-12-05T18:00'
    expect(formatShort(clock)).toBe('Sat, Dec 5 · 6:00 PM')
    expect(formatDay(clock)).toBe('Dec 05, 2026')
    expect(formatShortDay('2026-12-05')).toBe('Dec 5, 2026')
    expect(formatDayTime(clock)).toBe('Dec 05, 2026 06:00 PM')
    expect(formatLongDay('2026-12-05')).toBe('December 5, 2026')
    expect(formatMonth(clock)).toBe('December 2026')
    expect(formatShort('2026-12-05T00:15')).toBe('Sat, Dec 5 · 12:15 AM')
  })

  it('carries the daylight saving offset of the day', () => {
    expect(toZonedIso('2026-12-29T18:00')).toBe('2026-12-29T18:00:00-05:00')
    expect(toZonedIso('2026-07-04T09:00')).toBe('2026-07-04T09:00:00-04:00')
  })
})
