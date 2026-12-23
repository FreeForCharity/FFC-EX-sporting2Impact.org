import { ACTIVITIES, events } from '../../src/data/events'
import { news } from '../../src/data/news'
import { sponsors } from '../../src/data/sponsors'
import { youthAdvisors } from '../../src/data/team'
import { siteConfig } from '../../src/lib/site.config'

const unique = (values: readonly unknown[]) => new Set(values).size === values.length

describe('events', () => {
  it('have unique ids and valid dates', () => {
    expect(unique(events.map(({ id }) => id))).toBe(true)
    for (const { date } of events) {
      expect(date).toMatch(/^20\d\d-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d$/)
      expect(Number.isNaN(Date.parse(date))).toBe(false)
    }
  })

  it('link only to https registration pages and to news posts that exist', () => {
    const slugs = news.map(({ slug }) => slug)
    for (const { registrationUrl, newsSlug } of events) {
      if (registrationUrl) expect(registrationUrl).toMatch(/^https:\/\//)
      if (newsSlug) expect(slugs).toContain(newsSlug)
    }
  })

  it('all have a card label', () => {
    for (const { activity } of events) expect(ACTIVITIES[activity].label).toBeTruthy()
  })
})

describe('news', () => {
  it('has unique slugs, newest first', () => {
    expect(unique(news.map(({ slug }) => slug))).toBe(true)
    const dates = news.map(({ date }) => date)
    expect(dates).toEqual([...dates].sort().reverse())
  })

  it('describes every picture', () => {
    for (const { image } of news) if (image) expect(image.alt.length).toBeGreaterThan(0)
    for (const { logo } of sponsors) expect(logo.alt.length).toBeGreaterThan(0)
  })
})

describe('young people', () => {
  // Only an adult may be named. Everyone else is a role and a duration.
  it('are listed by role only', () => {
    const minors = youthAdvisors.filter(({ adult }) => !adult)
    expect(minors.length).toBeGreaterThan(0)
    for (const advisor of minors) expect(Object.keys(advisor).sort()).toEqual(['duration', 'role'])
  })
})

it('sends donations to the charity’s own Zeffy form', () => {
  expect(siteConfig.donationUrl).toBe(
    'https://www.zeffy.com/en-US/donation-form/donate-to-keep-community-healthy'
  )
})
