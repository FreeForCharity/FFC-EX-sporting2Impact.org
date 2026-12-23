'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import ContactEmail from '@/components/policy/ContactEmail'
import { siteConfig } from '@/lib/site.config'

// Shows only `error.digest`, never the message: a message can carry internals.
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') {
      console.error('Unhandled render error:', error)
    }
  }, [error])

  return (
    <main id="main-content" className="site-main">
      <div className="prose">
        <p>Something went wrong</p>
        <h1>We hit an unexpected error</h1>
        <p>
          This page did not load correctly. The problem is on our side, not yours. You can try
          again, or return to the {siteConfig.name} home page.
        </p>
        <p>
          <button type="button" onClick={reset} className="try-again">
            Try again
          </button>
        </p>
        <p>
          <Link href="/">Go to the home page</Link>
        </p>
        <p>
          If it keeps happening, please email <ContactEmail />. To report a security problem, see
          our{' '}
          <Link href={siteConfig.vulnerabilityDisclosurePath}>Vulnerability Disclosure Policy</Link>
          .
        </p>
        {error.digest ? (
          <p>
            Reference ID: <code>{error.digest}</code>
          </p>
        ) : null}
      </div>
    </main>
  )
}
