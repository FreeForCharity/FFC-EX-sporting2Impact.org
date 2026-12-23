'use client'

import Link from 'next/link'
import { impactStats } from '@/lib/events'
import { formatMonth } from '@/lib/maryland-time'
import { useNow } from '@/lib/use-now'

export default function ImpactStats({ builtAt }: { builtAt: number }) {
  const stats = impactStats(useNow(builtAt))

  return (
    <ul className="impact-stats" aria-label="Our impact so far">
      <li>
        <span className="stat-number">{stats.eventsHeld}</span>
        <span>community events since {formatMonth(stats.firstEvent)}</span>
        <Link href="/events#past-events">See past events →</Link>
      </li>
      <li>
        <span className="stat-number">{stats.participants}</span>
        <span>participants recorded across {stats.eventsCounted} events</span>
        <Link href="/events#past-events">See attendance by event →</Link>
      </li>
      <li>
        <span className="stat-number">{stats.activities}</span>
        <span>kinds of activities, from walks and Zumba to chess</span>
      </li>
    </ul>
  )
}
