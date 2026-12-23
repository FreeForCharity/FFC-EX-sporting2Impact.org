import { legalName, siteConfig, siteUrl } from '@/lib/site.config'

/** schema.org markup describing the charity, for search engines. */
export function organizationStructuredData(): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'NGO',
    '@id': `${siteUrl('/')}#organization`,
    name: siteConfig.name,
    legalName: legalName(),
    url: siteUrl('/'),
    logo: siteUrl('/android-chrome-512x512.png'),
    description: siteConfig.description,
    nonprofitStatus: 'Nonprofit501c3',
    taxID: siteConfig.ein,
    email: siteConfig.contactEmail,
    telephone: siteConfig.phone.tel,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Ellicott City',
      addressRegion: 'MD',
      addressCountry: 'US',
    },
    areaServed: { '@type': 'State', name: 'Maryland' },
    sameAs: [
      ...siteConfig.social.map((link) => link.href),
      siteConfig.guidestar.profileUrl,
      siteConfig.volunteerUrl,
    ].filter(Boolean),
  }
}
