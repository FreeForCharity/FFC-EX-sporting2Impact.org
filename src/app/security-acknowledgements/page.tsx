import type { Metadata } from 'next'
import Link from 'next/link'
import PolicyPage from '@/components/policy/PolicyPage'
import { pageMetadata } from '@/lib/pageMetadata'
import { legalName } from '@/lib/site.config'

const name = legalName()

export const metadata: Metadata = pageMetadata({
  title: 'Security Acknowledgements',
  description: `Security Acknowledgements for ${name}`,
  path: '/security-acknowledgements',
})

export default function SecurityAcknowledgements() {
  return (
    <PolicyPage title="Security Acknowledgements">
      <p>
        {name} would like to extend our sincere thanks to security researchers who help us keep this
        website safe by reporting problems responsibly.
      </p>
      <p>
        We have not received any reports that qualify for public acknowledgment yet. We will credit
        researchers here, with their permission, as reports are confirmed.
      </p>
      <p>
        If you believe you have found a security problem, please see our{' '}
        <Link href="/vulnerability-disclosure-policy">Vulnerability Disclosure Policy</Link> for how
        to report it.
      </p>
    </PolicyPage>
  )
}
