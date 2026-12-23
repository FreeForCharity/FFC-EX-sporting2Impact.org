import type { Metadata } from 'next'
import Link from 'next/link'
import ContactEmail from '@/components/policy/ContactEmail'
import { siteConfig } from '@/lib/site.config'

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: `The page you requested could not be found on ${siteConfig.name}.`,
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <main id="main-content" className="site-main">
      <div className="prose">
        <p>Error 404</p>
        <h1>We can&apos;t find that page</h1>
        <p>
          The link you followed may be broken, or the page may have been moved or renamed. These
          pages may help:
        </p>
        <ul>
          <li>
            <Link href="/">Home page</Link>
          </li>
          <li>
            <Link href="/events">Events</Link>
          </li>
          <li>
            <Link href="/news">News &amp; Highlights</Link>
          </li>
          <li>
            <Link href="/privacy-policy">Privacy Policy</Link>
          </li>
          <li>
            <Link href="/terms-of-service">Terms of Service</Link>
          </li>
        </ul>
        <p>
          Think this page should exist? Email <ContactEmail />. To report a security problem, see
          our{' '}
          <Link href={siteConfig.vulnerabilityDisclosurePath}>Vulnerability Disclosure Policy</Link>
          .
        </p>
      </div>
    </main>
  )
}
