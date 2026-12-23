'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Link2 } from 'lucide-react'
import { FaFacebookF, FaGithub, FaInstagram, FaLinkedinIn } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import type { IconType } from 'react-icons'
import { SaleShareOptOut } from '@/components/sale-share-opt-out'
import { sponsors } from '@/data/sponsors'
import { MANAGE_THIS_SITE_TEXT, manageThisSiteHref } from '@/lib/manage-this-site'
import {
  PENDING_TEXT,
  donateHref,
  irsStatusHref,
  isPending,
  legalName,
  mailtoHref,
  siteConfig,
  volunteerHref,
} from '@/lib/site.config'

const SOCIAL_ICONS: Record<string, IconType> = {
  Facebook: FaFacebookF,
  GitHub: FaGithub,
  Instagram: FaInstagram,
  LinkedIn: FaLinkedinIn,
  'X (Twitter)': FaXTwitter,
}

const POLICIES = [
  { label: 'Donation Policy', href: '/donation-policy' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Cookie Policy', href: '/cookie-policy' },
  { label: 'Terms of Service', href: '/terms-of-service' },
  { label: 'Vulnerability Disclosure Policy', href: '/vulnerability-disclosure-policy' },
  { label: 'Security Acknowledgement', href: '/security-acknowledgements' },
]

/** Stands in for a detail the charity has not supplied yet. Never a link. */
function PendingNote() {
  return <em className="block">{PENDING_TEXT}</em>
}

function ExternalLink({
  href,
  className,
  label,
  children,
}: {
  href: string
  className?: string
  label?: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      className={className}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  )
}

export default function Footer() {
  const name = legalName()
  const { guidestar, phone, supportedBy, parentOrg } = siteConfig
  const manageHref = manageThisSiteHref()
  const taxStatusLabel = siteConfig.taxStatusLabel.trim()

  const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'Team', href: '/team' },
    { label: 'Events', href: '/events' },
    { label: 'News', href: '/news' },
    { label: 'Join Us', href: '/joinus' },
    { label: 'Donate', href: donateHref(), pending: isPending('donationUrl') },
    { label: 'Volunteer', href: volunteerHref(), pending: isPending('volunteerUrl') },
    { label: 'Supported Charity Login', href: supportedBy.hubUrl },
  ]

  return (
    <footer className="site-footer">
      <div className="footer-mission">
        <p>{siteConfig.name}</p>
        <p>{siteConfig.mission}</p>
      </div>

      <div className="footer-columns">
        <div>
          <h2>Endorsements</h2>
          {guidestar.profileUrl.trim() && guidestar.sealUrl.trim() && (
            <ExternalLink
              href={guidestar.profileUrl}
              label={`${name} Candid Seal of Transparency`}
              className="inline-block"
            >
              {/* Candid's own picture, so it always shows the current year's level. */}
              <img
                src={guidestar.sealUrl}
                alt="Candid Seal of Transparency"
                width={108}
                height={108}
              />
            </ExternalLink>
          )}
          {isPending('guidestar') && (
            <div>
              <p>GuideStar / Candid Profile</p>
              <PendingNote />
            </div>
          )}
          {guidestar.directProfileUrl.trim() && (
            <p>
              <ExternalLink href={guidestar.directProfileUrl} className="footer-candid">
                Direct Candid Profile Link
              </ExternalLink>
            </p>
          )}
          <p>
            <span>
              {name} EIN: {isPending('ein') ? null : siteConfig.ein}
            </span>
            {isPending('ein') && <PendingNote />}
          </p>
          {irsStatusHref() && (
            <p>
              <ExternalLink href={irsStatusHref()} className="underline">
                Verify our IRS 501(c)(3) status (ProPublica)
              </ExternalLink>
            </p>
          )}
        </div>

        <div>
          <h2>Quick Links</h2>
          <ul>
            {quickLinks.map(({ label, href, pending }) => (
              <li key={label}>
                {href.startsWith('https://') ? (
                  <ExternalLink href={href}>{label}</ExternalLink>
                ) : (
                  <Link href={href}>{label}</Link>
                )}
                {pending && <PendingNote />}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2>{name} Policy</h2>
          <ul>
            {POLICIES.map(({ label, href }) => (
              <li key={href}>
                <Link href={href}>
                  {name} {label}
                </Link>
              </li>
            ))}
            <li>
              <button type="button" onClick={() => window.openCookiePreferences?.()}>
                Cookie Preferences
              </button>
            </li>
            <li>
              <SaleShareOptOut />
            </li>
          </ul>
        </div>

        <div>
          <h2>Contact Us</h2>
          <ul>
            <li>
              <strong>E-mail</strong>
              <br />
              {isPending('email') ? (
                <PendingNote />
              ) : (
                <a href={mailtoHref()} className="break-all">
                  {siteConfig.contactEmail}
                </a>
              )}
            </li>
            {isPending('phone') && (
              <li>
                <strong>Call Us Today</strong>
                <PendingNote />
              </li>
            )}
            {phone.tel.trim() && phone.display.trim() && (
              <li>
                <strong>Call Us Today</strong>
                <br />
                <a href={`tel:${phone.tel.trim()}`}>{phone.display}</a>
              </li>
            )}
            {isPending('address') && (
              <li>
                <strong>Address</strong>
                <PendingNote />
              </li>
            )}
            {siteConfig.addresses.map((address) => (
              <li key={address.label}>
                <ExternalLink href={address.mapUrl}>
                  <strong>{address.label}</strong>
                  <br />
                  {address.lines.join(', ')}
                  <span className="sr-only"> (opens in Google Maps)</span>
                </ExternalLink>
              </li>
            ))}
            {isPending('social') && (
              <li>
                <strong>Social Media</strong>
                <PendingNote />
              </li>
            )}
          </ul>
          <div className="footer-social">
            {siteConfig.social
              .filter(({ href }) => href)
              .map(({ label, href }) => {
                const Icon = SOCIAL_ICONS[label] ?? Link2
                return (
                  <ExternalLink key={label} href={href} label={label}>
                    <Icon size={20} aria-hidden="true" />
                  </ExternalLink>
                )
              })}
          </div>
        </div>
      </div>

      <div className="footer-sponsors">
        <span>Supported by</span>
        {sponsors.map(({ name: sponsor, url, logo }) => (
          <ExternalLink key={sponsor} href={url}>
            <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} />
          </ExternalLink>
        ))}
      </div>

      <div className="footer-legal">
        <p>
          © {new Date().getFullYear()} All Rights Are Reserved by {name}
          {taxStatusLabel ? `, ${taxStatusLabel}` : ''}
          {' | Supported by '}
          <a href={supportedBy.url}>{supportedBy.name}</a>
          {manageHref && (
            <>
              {' | '}
              <a href={manageHref} rel="noopener">
                {MANAGE_THIS_SITE_TEXT}
              </a>
            </>
          )}
          {parentOrg && (
            <>
              {' | A project of '}
              <a href={parentOrg.url}>{parentOrg.name}</a>
            </>
          )}
        </p>
      </div>
    </footer>
  )
}
