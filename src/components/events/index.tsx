'use client'

import { useState } from 'react'
import Link from 'next/link'
import AddToCalendar from '@/components/events/add-to-calendar'
import JsonLd from '@/components/json-ld'
import { ACTIVITIES, type CommunityEvent } from '@/data/events'
import { eventsStructuredData, pastEventsByYear, upcomingEvents } from '@/lib/events'
import { formatDay, formatDayTime } from '@/lib/maryland-time'
import { useNow } from '@/lib/use-now'

const EVENTS_EMAIL = 'events@sporting2impact.org'

function EventCard({ event }: { event: CommunityEvent }) {
  const { label, image } = ACTIVITIES[event.activity]
  return (
    <li className="event-card" style={image ? { backgroundImage: `url(${image})` } : undefined}>
      <span className="event-kind">{label}</span>
      <div className="event-details">
        <h3>{event.title}</h3>
        {event.subtitle && <p className="event-subtitle">{event.subtitle}</p>}
        <p>
          Date: <time dateTime={event.date}>{formatDayTime(event.date)}</time>
        </p>
        <p>Location: {event.location}</p>

        <div className="event-actions">
          <AddToCalendar event={event} />
          {event.newsSlug && (
            <Link href={`/news#${event.newsSlug}`} className="event-more">
              More details
            </Link>
          )}
          {event.privateFor && (
            <span className="event-note">Private session for {event.privateFor}</span>
          )}
          {!event.privateFor && !event.registrationUrl && (
            <span className="event-note">Walk-ins welcome · No registration needed</span>
          )}
          {event.registrationUrl && (
            <a
              href={event.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="event-register"
            >
              Register
            </a>
          )}
        </div>
      </div>
    </li>
  )
}

export default function Events({ builtAt }: { builtAt: number }) {
  const now = useNow(builtAt)
  const upcoming = upcomingEvents(now)
  const past = pastEventsByYear(now)
  const [picked, setPicked] = useState<string>()
  const selected = past.find(({ year }) => year === picked) ?? past[0]

  return (
    <>
      <JsonLd data={eventsStructuredData(upcoming)} />

      <section className="upcoming-section" aria-labelledby="upcoming-heading">
        <h2 id="upcoming-heading" className="title-bar">
          Upcoming Events
        </h2>
        <p className="events-contact">
          Questions about an event? Email <a href={`mailto:${EVENTS_EMAIL}`}>{EVENTS_EMAIL}</a>
        </p>
        {upcoming.length > 0 ? (
          <ul className="event-cards">
            {upcoming.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </ul>
        ) : (
          <p className="events-contact">No upcoming events.</p>
        )}
      </section>

      <section id="past-events" className="past-section" aria-labelledby="past-heading">
        <h2 id="past-heading" className="title-bar">
          Past Events
        </h2>
        <div className="year-buttons" role="group" aria-label="Year">
          {past.map(({ year, events }) => (
            <button
              key={year}
              type="button"
              aria-pressed={year === selected.year}
              onClick={() => setPicked(year)}
            >
              {year} ({events.length})
            </button>
          ))}
        </div>

        <table className="past-table">
          <thead>
            <tr>
              <th scope="col">Event</th>
              <th scope="col">Date</th>
              <th scope="col">Location</th>
              <th scope="col">Attendees</th>
            </tr>
          </thead>
          <tbody>
            {selected.events.map((event) => (
              <tr key={event.id}>
                <td data-label="Event">{event.title}</td>
                <td data-label="Date">{formatDay(event.date)}</td>
                <td data-label="Location">{event.location}</td>
                <td data-label="Attendees">{event.privateFor ? '—' : (event.attendees ?? '—')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  )
}
