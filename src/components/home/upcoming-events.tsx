'use client'

import Link from 'next/link'
import { upcomingEvents } from '@/lib/events'
import { formatShort } from '@/lib/maryland-time'
import { siteConfig } from '@/lib/site.config'
import { useNow } from '@/lib/use-now'

export default function UpcomingEvents({ builtAt }: { builtAt: number }) {
  const upcoming = upcomingEvents(useNow(builtAt))

  return (
    <aside className="events-sidebar" aria-labelledby="upcoming-events-heading">
      <h2 id="upcoming-events-heading">Upcoming Events</h2>

      {upcoming.map((event) => (
        <Link key={event.id} href="/events" className="sidebar-event">
          <h3>{event.title}</h3>
          {event.subtitle && <p className="sidebar-event-subtitle">{event.subtitle}</p>}
          <p>
            <time dateTime={event.date}>{formatShort(event.date)}</time>
          </p>
          <p>{event.location}</p>
          {event.privateFor && (
            <p className="sidebar-event-private">Private session for {event.privateFor}</p>
          )}
        </Link>
      ))}

      {upcoming.length === 0 && (
        <div className="sidebar-empty">
          <p>No events scheduled in the next 4 weeks. New ones are added regularly.</p>
          <p>
            Follow us on{' '}
            <a href={siteConfig.social[0].href} target="_blank" rel="noopener noreferrer">
              {siteConfig.social[0].label}
            </a>{' '}
            for announcements.
          </p>
        </div>
      )}

      <Link href="/events" className="more-link">
        View all events &amp; past highlights →
      </Link>
    </aside>
  )
}
