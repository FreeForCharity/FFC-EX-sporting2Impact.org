import type { Metadata } from 'next'
import Link from 'next/link'
import ContactDetails from '@/components/policy/ContactDetails'
import ContactEmail from '@/components/policy/ContactEmail'
import OutsideServices from '@/components/policy/OutsideServices'
import PolicyPage from '@/components/policy/PolicyPage'
import SupportingOrgDisclosure from '@/components/policy/SupportingOrgDisclosure'
import { pageMetadata } from '@/lib/pageMetadata'
import { legalName, siteUrl } from '@/lib/site.config'

const name = legalName()

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy',
  description: `Privacy Policy for ${name}`,
  path: '/privacy-policy',
})

export default function PrivacyPolicy() {
  return (
    <PolicyPage title="Privacy Policy" updated="December 23, 2026">
      <h2>1. Introduction</h2>
      <p>
        At {name}, accessible from <a href={siteUrl('/')}>{siteUrl('/')}</a>, your privacy is one of
        our primary concerns. This policy sets out what information we collect, how we use it, and
        what you can ask us to do about it. It covers {name} and this website only.
      </p>

      <h2>2. Who We Are, and How This Site Is Provided</h2>
      <p>
        {name} is the organization responsible for this website and for the personal data described
        in this policy.
      </p>
      <ContactDetails />
      <SupportingOrgDisclosure />

      <h2>3. Information We Collect</h2>
      <h3>On this website</h3>
      <p>
        This site has no forms of its own, no comments, no accounts and no visitor tracking. It sets
        no analytics or advertising cookies. Our <Link href="/cookie-policy">Cookie Policy</Link>{' '}
        has the details.
      </p>
      <p>
        The transparency seal at the bottom of each page is a picture loaded from Candid, so Candid
        receives your IP address and browser type when the page shows it, as any website does when
        it serves a picture.
      </p>
      <h3>When you write to us or call us</h3>
      <p>
        We receive what you choose to send: usually your name, your email address or phone number,
        and your message.
      </p>
      <h3>When you register, donate or volunteer</h3>
      <p>
        Those buttons open forms run by other companies, in a new tab. The form shows what it asks
        for. The company running it processes your answers under its own privacy policy and passes
        them to us so we can run the event, thank you for a gift or answer your offer to help. We do
        not receive your full card number.
      </p>
      <OutsideServices />

      <h2>4. How We Use Your Information</h2>
      <ul>
        <li>To register you for an event and tell you about changes to it.</li>
        <li>
          To process, receipt and acknowledge donations, and keep the records the law requires.
        </li>
        <li>To answer your questions, and offers to volunteer, host an event or sponsor us.</li>
        <li>To count how many people take part. We publish totals only, never names.</li>
      </ul>

      <h2>5. Who We Share Your Data With</h2>
      <p>We do not sell, trade or rent your personal information. We share it only with:</p>
      <ul>
        <li>
          <strong>Service providers</strong> that run the forms, email and payments described above.
        </li>
        <li>
          <strong>Public authorities</strong>, when the law or a valid legal request requires it.
        </li>
      </ul>

      <h2>6. How Long We Keep It</h2>
      <p>
        We keep registrations and messages for as long as we need them for the purpose you gave them
        to us for, and donation records for as long as tax law requires. You can ask us to delete
        your information sooner, and we will unless the law requires us to keep it.
      </p>

      <h2>7. Your Rights Over Your Data</h2>
      <p>You can ask us to:</p>
      <ul>
        <li>give you a copy of the personal data we hold about you;</li>
        <li>correct anything that is wrong or incomplete;</li>
        <li>delete your personal data, or stop using it for a particular purpose.</li>
      </ul>
      <p>
        Write to <ContactEmail /> to make a request. We may need to check that the request comes
        from you. We will not treat you differently for making one.
      </p>
      <p>
        State and national laws, such as those of California, the European Union and the United
        Kingdom, may give you further rights, including the right to complain to your data
        protection authority. We will honor the rights that apply to you.
      </p>
      <p>
        We do not sell personal information or share it for advertising. The{' '}
        <em>Do Not Sell or Share My Personal Information</em> link in the footer, and the Global
        Privacy Control signal some browsers send, record that choice in your browser so it would
        apply if that ever changed.
      </p>

      <h2>8. Security</h2>
      <p>
        This site is served over an encrypted connection. Only the people who need your information
        to do their work for {name} have access to it. No method of sending or storing information
        is completely secure, so please do not email us sensitive details such as card numbers.
      </p>

      <h2>9. Children’s Privacy</h2>
      <p>
        Children and teenagers take part in some of our events. A parent or guardian should fill in
        the registration for anyone under 18. We do not knowingly collect personal information
        directly from children under 13. If you believe a child has sent us personal information,
        please tell us and we will delete it.
      </p>

      <h2>10. Links to Other Websites</h2>
      <p>
        This site links to websites we do not run, including our sponsors’. Their own privacy
        policies apply there.
      </p>

      <h2>11. Changes to This Policy</h2>
      <p>We will post any change on this page and update the date at the top.</p>

      <h2>12. Contact Us</h2>
      <p>Questions and requests about this policy are handled by {name}:</p>
      <ContactDetails />
    </PolicyPage>
  )
}
