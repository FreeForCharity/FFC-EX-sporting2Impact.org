import Link from 'next/link'

type SmartLinkProps = { href: string; className?: string; children: React.ReactNode }

/** A page of this site, an email address, or another site (in a new tab). */
export default function SmartLink({ href, className, children }: SmartLinkProps) {
  if (href.startsWith('/')) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    )
  }
  const external = href.startsWith('https://')
  return (
    <a
      href={href}
      className={className}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
    >
      {children}
    </a>
  )
}
