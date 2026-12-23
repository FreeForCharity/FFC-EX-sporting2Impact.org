import { siteConfig } from '@/lib/site.config'

/**
 * The announcement strip under the menu.
 *
 * YEARLY_BANNERS come back every year, from `daysBefore` days before their
 * date to `daysAfter` days after it. CAMPAIGNS run once, between two dates,
 * and always win over a yearly banner. When two yearly banners overlap, the
 * one whose date is closer shows.
 */

export type BannerTheme =
  'autumn' | 'giving' | 'patriotic' | 'remembrance' | 'celebrate' | 'health' | 'heart'

export type Banner = {
  id: string
  theme: BannerTheme
  icon?: string
  /** {events} becomes the number of events held so far; **text** shows in bold. */
  message: string
  link?: { label: string; url: string }
}

export type Campaign = Banner & {
  /** First and last day shown, 'YYYY-MM-DD'. */
  start: string
  end: string
}

/** A fixed day, the nth weekday of a month (-1 = the last), or GivingTuesday. */
export type YearlyDate =
  | { month: number; day: number }
  | { month: number; weekday: 'Mon' | 'Wed' | 'Thu' | 'Fri'; nth: number }
  | 'GivingTuesday'

export type YearlyBanner = Banner & { on: YearlyDate; daysBefore: number; daysAfter?: number }

const DONATE = { label: 'Donate now', url: siteConfig.donationUrl }
const EVENTS = { label: 'See upcoming events', url: '/events' }
const THANKSGIVING =
  'Happy Thanksgiving from Sporting2Impact! Thank you to everyone who has walked, danced and ' +
  'played with us: **{events} community events** and counting.'

export const CAMPAIGNS: readonly Campaign[] = [
  {
    id: 'thanksgiving-2026',
    start: '2026-11-16',
    end: '2026-11-26',
    theme: 'autumn',
    icon: '🍂',
    message: THANKSGIVING,
  },
  {
    id: 'givingtuesday-2026',
    start: '2026-11-27',
    end: '2026-12-01',
    theme: 'giving',
    icon: '💙',
    message:
      'This GivingTuesday, December 1, help us raise **$2,000** to keep community fitness ' +
      'accessible to everyone across Maryland.',
    link: DONATE,
  },
]

export const YEARLY_BANNERS: readonly YearlyBanner[] = [
  {
    id: 'new-year',
    on: { month: 1, day: 1 },
    daysBefore: 3,
    daysAfter: 2,
    theme: 'celebrate',
    icon: '🎉',
    message: 'Happy New Year from Sporting2Impact! Start the year moving with us.',
    link: EVENTS,
  },
  {
    id: 'mlk-day',
    on: { month: 1, weekday: 'Mon', nth: 3 },
    daysBefore: 3,
    theme: 'remembrance',
    message:
      "Honoring Dr. Martin Luther King Jr.'s legacy of service. Make it a day of service in your community.",
    link: { label: 'Volunteer with us', url: '/joinus' },
  },
  {
    id: 'memorial-day',
    on: { month: 5, weekday: 'Mon', nth: -1 },
    daysBefore: 2,
    theme: 'remembrance',
    icon: '🎖️',
    message: 'This Memorial Day, we remember those who gave their lives in service to our country.',
  },
  {
    id: 'independence-day',
    on: { month: 7, day: 4 },
    daysBefore: 3,
    theme: 'patriotic',
    icon: '🎆',
    message: 'Happy 4th of July from Sporting2Impact! Stay active, hydrated and safe.',
  },
  {
    id: 'labor-day',
    on: { month: 9, weekday: 'Mon', nth: 1 },
    daysBefore: 3,
    theme: 'celebrate',
    message: 'Happy Labor Day! Thank you to the workers who keep our communities strong.',
  },
  {
    id: 'veterans-day',
    on: { month: 11, day: 11 },
    daysBefore: 3,
    theme: 'remembrance',
    icon: '🎖️',
    message: 'This Veterans Day, we honor and thank all who have served.',
  },
  {
    id: 'thanksgiving',
    on: { month: 11, weekday: 'Thu', nth: 4 },
    daysBefore: 6,
    theme: 'autumn',
    icon: '🍂',
    message: THANKSGIVING,
  },
  {
    id: 'givingtuesday',
    on: 'GivingTuesday',
    daysBefore: 4,
    theme: 'giving',
    icon: '💙',
    message:
      'This GivingTuesday, help keep community fitness accessible to everyone across Maryland.',
    link: DONATE,
  },
  {
    id: 'wear-red-day',
    on: { month: 2, weekday: 'Fri', nth: 1 },
    daysBefore: 1,
    theme: 'heart',
    icon: '❤️',
    message: 'February is American Heart Month. Wear red and keep your heart moving with us.',
    link: EVENTS,
  },
  {
    id: 'nutrition-month',
    on: { month: 3, day: 1 },
    daysBefore: 0,
    daysAfter: 6,
    theme: 'health',
    icon: '🥗',
    message:
      'March is National Nutrition Month. Healthy eating and regular movement go hand in hand.',
  },
  {
    id: 'walking-day',
    on: { month: 4, weekday: 'Wed', nth: 1 },
    daysBefore: 1,
    theme: 'health',
    icon: '👟',
    message: 'Happy National Walking Day! Lace up and join one of our Wellness Walks.',
    link: EVENTS,
  },
  {
    id: 'world-health-day',
    on: { month: 4, day: 7 },
    daysBefore: 1,
    theme: 'health',
    icon: '🌍',
    message: 'Happy World Health Day! Small steps every day add up to a healthier community.',
  },
  {
    id: 'fitness-sports-month',
    on: { month: 5, day: 1 },
    daysBefore: 0,
    daysAfter: 6,
    theme: 'health',
    icon: '💪',
    message:
      'May is National Physical Fitness and Sports Month. Find an activity you love at our community events.',
    link: EVENTS,
  },
  {
    id: 'mental-health-month',
    on: { month: 5, day: 10 },
    daysBefore: 0,
    daysAfter: 6,
    theme: 'health',
    icon: '💚',
    message: 'May is Mental Health Awareness Month. Moving together is good for body and mind.',
  },
  {
    id: 'senior-fitness-day',
    on: { month: 5, weekday: 'Wed', nth: -1 },
    daysBefore: 1,
    theme: 'health',
    message: 'Happy National Senior Health & Fitness Day! Staying active is for every age.',
    link: EVENTS,
  },
  {
    id: 'global-running-day',
    on: { month: 6, weekday: 'Wed', nth: 1 },
    daysBefore: 1,
    theme: 'health',
    icon: '🏃',
    message: 'Happy Global Running Day! Every step counts, whether you run, walk or dance.',
  },
  {
    id: 'womens-fitness-day',
    on: { month: 9, weekday: 'Wed', nth: -1 },
    daysBefore: 1,
    theme: 'health',
    message:
      "Happy National Women's Health & Fitness Day! Celebrating every woman staying active in our community.",
    link: EVENTS,
  },
  {
    id: 'world-heart-day',
    on: { month: 9, day: 29 },
    daysBefore: 1,
    theme: 'heart',
    icon: '❤️',
    message:
      'Happy World Heart Day! Staying active is one of the best things you can do for your heart.',
  },
  {
    id: 'world-mental-health-day',
    on: { month: 10, day: 10 },
    daysBefore: 1,
    theme: 'health',
    icon: '💚',
    message:
      "It's World Mental Health Day. Getting outside and moving with others can lift your mood.",
  },
  {
    id: 'world-diabetes-day',
    on: { month: 11, day: 14 },
    daysBefore: 1,
    theme: 'health',
    icon: '💙',
    message: "It's World Diabetes Day. Staying active is part of a healthy lifestyle.",
  },
]
