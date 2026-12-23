import { assetPath } from '@/lib/assetPath'

/** Sponsors who have agreed to be named publicly. Shown on Home, Join Us and in the footer. */

export type Sponsor = {
  name: string
  /** What they support. */
  description: string
  url: string
  logo: { src: string; alt: string; width: number; height: number }
}

export const sponsors: readonly Sponsor[] = [
  {
    name: 'The Hub',
    description: 'Catonsville: venue partner for our Fitness dance sessions',
    url: 'https://hubktv.peblla.com/',
    logo: {
      src: assetPath('/Images/sponsors/the-hub.webp'),
      alt: 'The Hub',
      width: 400,
      height: 259,
    },
  },
]
