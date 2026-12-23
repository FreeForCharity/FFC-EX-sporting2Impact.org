import Link from 'next/link'
import UpcomingEvents from '@/components/home/upcoming-events'
import JsonLd from '@/components/json-ld'
import Sponsors from '@/components/sponsors'
import { news } from '@/data/news'
import { formatShortDay } from '@/lib/maryland-time'
import { organizationStructuredData } from '@/lib/organization'

const BUILT_AT = Date.now()

export default function HomePage() {
  return (
    <main id="main-content" className="site-main">
      <JsonLd data={organizationStructuredData()} />
      <div className="home-layout">
        <div className="home-content">
          <h1>Welcome to Sporting2Impact</h1>

          <h2>WHO WE ARE</h2>
          <p>
            Sporting2Impact is a Maryland-based <strong>501(c)(3) Nonprofit</strong> on a mission to
            make sports accessible, inclusive, and transformative for everyone in our community.
            Founded on the belief that athletics have the power to inspire, unite, and uplift, we
            organize fun, engaging sporting events that not only promote health and teamwork but
            also raise awareness for those in need. At Sporting2Impact, we believe that sports are
            more than just games—they’re a catalyst for positive change. Join us as we play with
            purpose, strengthen our community, and make every match, race, and goal count!
          </p>

          <h2>WHAT WE DO</h2>
          <p>
            At Sporting2Impact, we bring people together through the power of movement by organizing
            inclusive, community-driven exercise events. From weekend hikes to Pilates, Yoga
            sessions, we design activities that welcome participants of all ages, abilities, and
            backgrounds. Our programs aim to attract people that want to become more active and
            energetic while being an active member of their community.
          </p>
          <p>
            Sporting2Impact is dedicated to promoting wellness, fitness, sports, and community
            engagement. Beyond physical health, we use these events as a platform to raise awareness
            for local causes—turning workouts into opportunities for social connection and
            collective impact. We believe that when movement is accessible to all, communities grow
            stronger together.
          </p>

          <h2>LATEST NEWS</h2>
          {news.slice(0, 3).map((post) => (
            <Link key={post.slug} href={`/news#${post.slug}`} className="home-news">
              <span>
                {post.tag} · {formatShortDay(post.date)}
              </span>
              <h3>{post.title}</h3>
              <p>{post.summary}</p>
            </Link>
          ))}
          <Link href="/news" className="more-link">
            All news &amp; highlights →
          </Link>
        </div>

        <UpcomingEvents builtAt={BUILT_AT} />
      </div>

      <Sponsors heading="Thank You to Our Sponsors" />
    </main>
  )
}
