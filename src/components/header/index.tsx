'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { assetPath } from '@/lib/assetPath'
import { donateHref, siteConfig } from '@/lib/site.config'

const MENU = [
  { label: 'Home', href: '/' },
  { label: 'Team', href: '/team' },
  { label: 'Events', href: '/events' },
  { label: 'News', href: '/news' },
  { label: 'Join Us', href: '/joinus' },
]

export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  const path = (usePathname() ?? '/').replace(/\/$/, '') || '/'
  const close = () => setOpen(false)

  return (
    <header className="site-header">
      <Link href="/" className="site-logo" onClick={close}>
        <Image src={assetPath('/Images/sporting2impact-logo.webp')} alt="" width={50} height={50} />
        <span>{siteConfig.name}</span>
      </Link>

      <nav aria-label="Main">
        <ul id="site-menu" className={open ? 'site-menu open' : 'site-menu'}>
          {MENU.map(({ label, href }) => (
            <li key={href}>
              <Link href={href} onClick={close} aria-current={path === href ? 'page' : undefined}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="site-actions">
        <a
          href={donateHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="donate-pill"
          aria-label={`Donate Now to ${siteConfig.name} (opens in a new tab)`}
        >
          Donate Now
        </a>
        <button
          type="button"
          className={open ? 'menu-toggle open' : 'menu-toggle'}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label="Menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
