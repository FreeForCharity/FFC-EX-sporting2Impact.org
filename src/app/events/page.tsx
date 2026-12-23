import type { Metadata } from 'next'
import Events from '@/components/events'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata: Metadata = pageMetadata({
  title: 'Events',
  description:
    'Upcoming and past Sporting2Impact community events: wellness walks, yoga, Pilates, Zumba, chess, badminton tournaments, and more across Maryland.',
  path: '/events',
})

const BUILT_AT = Date.now()

export default function EventsPage() {
  return (
    <main id="main-content" className="site-main">
      <h1 className="sr-only">Events</h1>
      <Events builtAt={BUILT_AT} />
    </main>
  )
}
