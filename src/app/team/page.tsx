import type { Metadata } from 'next'
import Image from 'next/image'
import { founders, instructors, youthAdvisors } from '@/data/team'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata: Metadata = pageMetadata({
  title: 'Our Team',
  description:
    'Meet the founders, Youth Advisor Board, and instructors behind Sporting2Impact, a Maryland nonprofit making fitness and sports accessible to everyone.',
  path: '/team',
})

export default function TeamPage() {
  return (
    <main id="main-content" className="site-main">
      <h1 className="sr-only">Our Team</h1>

      <section aria-labelledby="founders">
        <h2 id="founders" className="title-bar">
          Founders
        </h2>
        <ul className="team-grid">
          {founders.map(({ name, role }) => (
            <li key={name} className="team-card team-card-centered">
              <h3>{name}</h3>
              <p>
                <strong>Role:</strong> {role}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="youth-advisors">
        <h2 id="youth-advisors" className="title-bar">
          Youth Advisor Board
        </h2>
        <ul className="team-grid">
          {youthAdvisors.map(({ role, duration, adult }) => (
            <li key={role} className="team-card">
              <div>
                <h3>{adult ? adult.name : role}</h3>
                {adult && (
                  <>
                    <p>
                      <strong>School:</strong> {adult.school}
                    </p>
                    <p>
                      <strong>Grade:</strong> {adult.grade}
                    </p>
                  </>
                )}
                <p>
                  <strong>Duration:</strong> {duration}
                </p>
                {adult && (
                  <p>
                    <strong>Role:</strong> {role}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="instructors">
        <h2 id="instructors" className="title-bar">
          Instructors
        </h2>
        <ul className="team-grid">
          {instructors.map(({ name, role, image, instagram }) => (
            <li key={name} className="team-card">
              <Image src={image} alt={name} width={140} height={140} />
              <div>
                <h3>{name}</h3>
                <p>{role}</p>
                {instagram && (
                  <p>
                    <a
                      href={instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${name} on Instagram (opens in a new tab)`}
                    >
                      Instagram
                    </a>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
