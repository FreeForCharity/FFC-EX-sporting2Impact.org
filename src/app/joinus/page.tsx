import type { Metadata } from 'next'
import SmartLink from '@/components/smart-link'
import Sponsors from '@/components/sponsors'
import { pageMetadata } from '@/lib/pageMetadata'
import { donateHref, mailtoHref, siteConfig, volunteerHref } from '@/lib/site.config'

export const metadata: Metadata = pageMetadata({
  title: 'Get Involved: Donate, Volunteer & Sponsor',
  description:
    'Support a healthier community: donate (tax-deductible), volunteer, host an event, or sponsor Sporting2Impact, a Maryland 501(c)(3) nonprofit.',
  path: '/joinus',
})

const EVENTS_EMAIL = 'events@sporting2impact.org'
const hostAnEvent = `mailto:${EVENTS_EMAIL}?subject=${encodeURIComponent('Hosting an event with Sporting2Impact')}`

const WAYS_TO_HELP = [
  {
    icon: '💙',
    title: 'Donation',
    text: 'Your contributions directly support our programs and community initiatives.',
    button: 'Donate Now',
    href: donateHref(),
    style: 'help-button help-donate',
  },
  {
    icon: '🤝',
    title: 'Volunteering',
    text: 'Visit our Idealist page to see current volunteer opportunities.',
    button: 'Current Opportunities',
    href: volunteerHref(),
    style: 'help-button help-volunteer',
  },
  {
    icon: '🏅',
    title: 'Host an Event',
    text: 'Collaborate with us to conduct health, fitness, or sports events.',
    button: 'Contact Us',
    href: hostAnEvent,
    style: 'help-button',
  },
  {
    icon: '🎉',
    title: 'Sponsorship',
    text: 'Partner with us to support our mission and gain community visibility.',
    button: 'Contact Us',
    href: mailtoHref('Sponsorship inquiry'),
    style: 'help-button',
  },
]

export default function JoinUsPage() {
  return (
    <main id="main-content" className="site-main inset-page">
      <section className="join-hero">
        <h1>Join Us in Building a Healthier Community</h1>
        <p>
          Be part of our mission to promote wellness, fitness, sports, and community engagement.
          Whether you want to volunteer, donate, collaborate, or sponsor — there’s a place for you
          here.
        </p>
      </section>

      <section className="join-section">
        <h2>What We Do</h2>
        <p>
          We are committed to building a healthier, more connected community through wellness,
          fitness, sports, and educational programs. Our mission is to create accessible
          opportunities for individuals and families to stay active, learn new skills, and
          participate in meaningful community events.
        </p>
        <p>
          Whether it’s organizing fitness workshops, hosting sports events, offering wellness
          programs, or collaborating with local partners, we strive to make a positive impact
          year-round.
        </p>
      </section>

      <section className="join-section">
        <h2>How You Can Help</h2>
        <p>
          Your support helps us expand our programs, reach more families, and bring high‑quality
          health, fitness, and sports activities to the community.
        </p>
        <ul className="help-grid">
          {WAYS_TO_HELP.map(({ icon, title, text, button, href, style }) => (
            <li key={title}>
              <span className="help-icon" aria-hidden="true">
                {icon}
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
              <SmartLink href={href} className={style}>
                {button}
              </SmartLink>
            </li>
          ))}
        </ul>
      </section>

      <section className="join-section">
        <h2>Contact Us</h2>
        <p>If you’d like to reach out directly, here’s how you can contact us:</p>
        <p>
          <strong>Email:</strong> <a href={mailtoHref()}>{siteConfig.contactEmail}</a>
        </p>
        <p>
          <strong>Phone:</strong>{' '}
          <a href={`tel:${siteConfig.phone.tel}`}>{siteConfig.phone.display}</a>
        </p>
      </section>

      <Sponsors
        heading="Our Sponsors"
        intro="We are grateful for the support of our community partners."
      />

      <section className="join-section">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-item">
          <h3>How can I volunteer?</h3>
          <p>
            Visit our <SmartLink href={volunteerHref()}>Idealist page</SmartLink> to see current
            opportunities, or email us at <a href={mailtoHref()}>{siteConfig.contactEmail}</a>.
          </p>
        </div>
        <div className="faq-item">
          <h3>Are donations tax-deductible?</h3>
          <p>Yes, all donations are tax-deductible. You will receive a receipt via email.</p>
        </div>
        <div className="faq-item">
          <h3>How do I collaborate to host an event?</h3>
          <p>
            Email us at <a href={hostAnEvent}>{EVENTS_EMAIL}</a>, and our team will get back to you.
          </p>
        </div>
        <div className="faq-item">
          <h3>How can my business become a sponsor?</h3>
          <p>
            Email us at <a href={mailtoHref('Sponsorship inquiry')}>{siteConfig.contactEmail}</a> to
            discuss sponsorship options.
          </p>
        </div>
      </section>
    </main>
  )
}
