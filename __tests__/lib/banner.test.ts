import { activeBanner, messageParts, yearlyDay } from '../../src/lib/banner'

/** Noon in Maryland, near enough, on a given day. */
const on = (day: string) => Date.parse(`${day}T17:00:00Z`)

describe('yearly dates', () => {
  it.each([
    [{ month: 7, day: 4 }, 2027, '2027-07-04'],
    [{ month: 5, weekday: 'Mon', nth: -1 }, 2027, '2027-05-31'],
    [{ month: 9, weekday: 'Mon', nth: 1 }, 2027, '2027-09-06'],
    [{ month: 11, weekday: 'Thu', nth: 4 }, 2026, '2026-11-26'],
    ['GivingTuesday', 2026, '2026-12-01'],
  ] as const)('%o in %i is %s', (rule, year, expected) => {
    expect(yearlyDay(rule, year)).toBe(expected)
  })
})

describe('the active banner', () => {
  it.each([
    ['2026-12-01', 'givingtuesday-2026'],
    ['2026-12-28', undefined],
    ['2026-12-29', 'new-year'],
    ['2027-01-03', 'new-year'],
    ['2027-01-04', undefined],
    ['2027-07-04', 'independence-day'],
  ])('on %s is %s', (day, id) => {
    expect(activeBanner(on(day))?.id).toBe(id)
  })
})

it('splits bold text and fills in the event count', () => {
  expect(messageParts('We held **{events} events** so far.', 65)).toEqual([
    { text: 'We held ', bold: false },
    { text: '65 events', bold: true },
    { text: ' so far.', bold: false },
  ])
})
