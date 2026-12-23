'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'

/**
 * What the footer's Cookie Preferences button opens while this site has no
 * optional cookies: a plain statement instead of switches that would do nothing.
 */
export default function NoOptionalCookies() {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    window.openCookiePreferences = () => dialog.current?.showModal()
    return () => {
      delete window.openCookiePreferences
    }
  }, [])

  const close = () => dialog.current?.close()

  return (
    <dialog ref={dialog} aria-labelledby="no-cookies-heading" className="cookie-dialog">
      <h2 id="no-cookies-heading">Cookie Preferences</h2>
      <p>
        This site sets no analytics, advertising or other optional cookies, so there is nothing to
        switch off. Our{' '}
        <Link href="/cookie-policy" onClick={close}>
          Cookie Policy
        </Link>{' '}
        explains the services we link to.
      </p>
      <button type="button" onClick={close}>
        Close
      </button>
    </dialog>
  )
}
