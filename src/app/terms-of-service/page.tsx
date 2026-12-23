import type { Metadata } from 'next'
import Link from 'next/link'
import ContactDetails from '@/components/policy/ContactDetails'
import PolicyPage from '@/components/policy/PolicyPage'
import { pageMetadata } from '@/lib/pageMetadata'
import { legalName, siteConfig } from '@/lib/site.config'

const name = legalName()

export const metadata: Metadata = pageMetadata({
  title: 'Terms of Service',
  description: `Terms of Service for ${name}`,
  path: '/terms-of-service',
})

export default function TermsOfService() {
  const { supportedBy, governingState } = siteConfig

  return (
    <PolicyPage title={`${name} Terms of Service`} updated="December 23, 2026">
      <h2>Introduction</h2>
      <p>
        Welcome to {siteConfig.name}. These Terms of Service (“Terms”) cover your use of this
        website and the services offered through it (“Services”), provided by {name} (“we,” “us,” or
        “our”). By using our Services, you agree to these Terms. If you do not agree, please do not
        use them.
      </p>
      <p>
        This website is provided through the free website program run by{' '}
        <a href={supportedBy.url} target="_blank" rel="noopener noreferrer">
          {supportedBy.name}
        </a>
        , which arranges the hosting. {name} remains responsible for this site&apos;s content and
        for these Terms.
      </p>

      <h2>Who May Use Our Services</h2>
      <p>
        Anyone may read this website. If you are under 18, a parent or guardian must agree to these
        Terms and register you for events.
      </p>

      <h2>Events</h2>
      <p>
        Our events involve physical activity. Please take part within your own limits, and check
        with your doctor first if you have a health condition. The registration form for an event
        may add its own rules or waiver. Dates, places and instructors can change, so please check
        the <Link href="/events">Events page</Link> before you travel.
      </p>

      <h2>Prohibited Activities</h2>
      <p>You agree not to:</p>
      <ul>
        <li>break any law or regulation while using our Services;</li>
        <li>send harmful code, or interfere with how the Services work;</li>
        <li>collect personal data about other people without their consent;</li>
        <li>use our name or this site to raise money without our written permission.</li>
      </ul>

      <h2>Donations</h2>
      <p>
        Donations to {name} are voluntary. Our <Link href="/donation-policy">Donation Policy</Link>{' '}
        explains receipts and refunds, and is part of these Terms.
      </p>

      <h2>Intellectual Property</h2>
      <p>
        The text, pictures and logos on this site belong to {name} or are used with their
        owners&apos; permission. Please ask us before you reuse them.
      </p>

      <h2>Privacy</h2>
      <p>
        Our <Link href="/privacy-policy">Privacy Policy</Link> describes how we handle information
        about you.
      </p>

      <h2>Third-Party Links</h2>
      <p>
        Our registration, donation and volunteer links open websites run by other companies. We do
        not control those websites, and their own terms apply there.
      </p>

      <h2>Disclaimer of Warranties</h2>
      <p>
        Our Services are provided “as is” and “as available,” without warranties of any kind,
        express or implied, including implied warranties of merchantability, fitness for a
        particular purpose, and non-infringement.
      </p>

      <h2>Limitation of Liability</h2>
      <p>
        To the fullest extent permitted by law, {name} is not liable for any indirect, incidental,
        special, consequential or punitive damages resulting from your use of, or inability to use,
        our Services.
      </p>

      <h2>Indemnification</h2>
      <p>
        You agree to indemnify and hold harmless {name}, its officers, directors, employees and
        volunteers from claims and expenses, including reasonable attorneys’ fees, that arise from
        your breach of these Terms.
      </p>

      <h2>Governing Law</h2>
      <p>
        These Terms are governed by the laws of the United States and{' '}
        {governingState
          ? `the ${governingState}`
          : 'of the state where the organization is established'}
        , without regard to its conflict of law principles.
      </p>

      <h2>Changes to These Terms</h2>
      <p>
        We may change these Terms. We will post the new version here and update the date at the top.
        If you keep using our Services after that, the new version applies.
      </p>

      <h2>Contact Us</h2>
      <p>If you have any questions about these Terms, please contact us:</p>
      <ContactDetails />
    </PolicyPage>
  )
}
