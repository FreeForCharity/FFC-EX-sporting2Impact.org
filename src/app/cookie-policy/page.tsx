import type { Metadata } from 'next'
import Link from 'next/link'
import ContactDetails from '@/components/policy/ContactDetails'
import OutsideServices from '@/components/policy/OutsideServices'
import PolicyPage from '@/components/policy/PolicyPage'
import { pageMetadata } from '@/lib/pageMetadata'
import { legalName } from '@/lib/site.config'

const name = legalName()

export const metadata: Metadata = pageMetadata({
  title: 'Cookie Policy',
  description: `Cookie Policy for ${name}`,
  path: '/cookie-policy',
})

export default function CookiePolicy() {
  return (
    <PolicyPage title="Cookie Policy" updated="December 23, 2026">
      <h2>1. What Are Cookies?</h2>
      <p>
        Cookies are small text files that a website places on your device. Some last until you close
        your browser, and others stay longer. Websites can also keep small notes in your
        browser&apos;s own storage, which works in a similar way.
      </p>

      <h2>2. Cookies on This Site</h2>
      <p>
        This website, published by {name}, sets no cookies. It has no analytics, no advertising and
        no visitor tracking, so there is no cookie banner and nothing for you to accept or decline.
      </p>
      <p>
        One note is kept in your browser&apos;s storage, and only if you press{' '}
        <em>Do Not Sell or Share My Personal Information</em> in the footer. It records that choice
        so you do not have to make it again. It is never sent to us, and clearing your browser data
        for this site removes it.
      </p>

      <h2>3. Content From Other Services</h2>
      <p>
        The transparency seal at the bottom of each page is a picture loaded from Candid. Candid can
        see your IP address and browser type when the picture loads, and its own cookie policy
        applies.
      </p>

      <h2>4. Services We Link To</h2>
      <p>
        These services open on their own websites, usually in a new tab, and may set cookies there.
        Their policies apply once you are on their pages:
      </p>
      <OutsideServices />

      <h2>5. Managing Cookies</h2>
      <p>
        You can block or delete cookies in your browser&apos;s settings. This site works the same
        without them. The Cookie Preferences button in the footer tells you if optional cookies are
        ever in use here.
      </p>

      <h2>6. Changes to This Policy</h2>
      <p>
        If we ever add a service that uses cookies, we will update this page first and ask for your
        choice where the law requires it. Our <Link href="/privacy-policy">Privacy Policy</Link>{' '}
        explains how we handle personal information.
      </p>

      <h2>7. Contact Us</h2>
      <ContactDetails />
    </PolicyPage>
  )
}
