import type { Metadata } from 'next'
import Link from 'next/link'
import ContactDetails from '@/components/policy/ContactDetails'
import ContactEmail from '@/components/policy/ContactEmail'
import PolicyPage from '@/components/policy/PolicyPage'
import { pageMetadata } from '@/lib/pageMetadata'
import { legalName, siteConfig } from '@/lib/site.config'

const name = legalName()

export const metadata: Metadata = pageMetadata({
  title: 'Donation Policy',
  description: `Donation Policy for ${name}: tax deductibility, receipts, refunds and how donations are used`,
  path: '/donation-policy',
})

export default function DonationPolicy() {
  // A legal claim, made only when the config says the IRS has recognized it.
  const taxExempt = siteConfig.taxStatusLabel.trim() !== ''
  const ein = siteConfig.ein.trim()
  const einClause = ein ? ` (EIN: ${ein})` : ''

  return (
    <PolicyPage title={`${name} Donation Policy`} updated="December 23, 2026">
      <p>
        This policy explains how {name} accepts, acknowledges and uses donations, and what donors
        can expect from us. It applies to every gift made to {name}, online or offline.
      </p>

      <h2>Tax Deductibility</h2>
      {taxExempt ? (
        <p>
          {`${name} is a qualified 501(c)(3) nonprofit organization${einClause}.`} Donations are
          tax-deductible to the full extent allowed by law. Please consult your own tax advisor
          about how the law applies to your gift.
        </p>
      ) : (
        <p>
          {`${name}${einClause} has not yet received IRS recognition`} as a 501(c)(3) organization,
          so donations may not be tax-deductible. Please consult a tax advisor before claiming a
          deduction.
        </p>
      )}

      <h2>Use of Donations</h2>
      <p>
        Donations support our programs and the administrative costs necessary to run them.{' '}
        {siteConfig.mission}
      </p>

      <h2>Gifts We Accept</h2>
      <p>
        {name} gratefully accepts gifts of money through its Zeffy donation page. Please contact us
        before you give securities, property, goods or services, so we can confirm we are able to
        accept them. We may decline a gift that does not fit our mission or that we cannot manage
        responsibly.
      </p>

      <h2>Receipts and Acknowledgment</h2>
      <p>
        Zeffy processes our online donations. You will receive a
        {taxExempt ? ' receipt for tax purposes' : ' receipt'} by email after your donation is
        processed. If you do not receive one, or need a copy, contact us.
      </p>

      <h2>Refunds</h2>
      <p>
        Donations are generally non-refundable. Refund requests, for example for a donation made in
        error, may be granted at the discretion of {name}; contact us at <ContactEmail />. An
        approved refund is returned to the original payment method, and any receipt issued for the
        refunded amount no longer applies.
      </p>

      <h2>Donor Recognition</h2>
      <p>
        We name donors publicly, for example on this website, only with their consent. You may give
        anonymously, and we will honor that request.
      </p>

      <h2>Donor Privacy</h2>
      <p>
        We use the information you give us when you donate to process and acknowledge your gift and
        to keep the records the law requires. We do not share it except with the companies that
        process your donation, or as the law requires. Our{' '}
        <Link href="/privacy-policy">Privacy Policy</Link> explains how we handle personal
        information.
      </p>

      <h2>Changes to This Policy</h2>
      <p>The current version is always published on this page with its effective date.</p>

      <h2>Contact Us</h2>
      <p>For questions about donations or this policy, please contact us:</p>
      <ContactDetails />
    </PolicyPage>
  )
}
