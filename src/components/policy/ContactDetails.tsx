import ContactEmail from './ContactEmail'
import { legalName, siteConfig, siteUrl } from '@/lib/site.config'

/** The charity's own contact details, from the site config, for every policy page. */
export default function ContactDetails() {
  const tel = siteConfig.phone.tel.trim()
  const display = siteConfig.phone.display.trim()

  return (
    <ul>
      <li>
        <strong>Organization:</strong> {legalName()}
      </li>
      <li>
        <strong>Email:</strong> <ContactEmail />
      </li>
      {tel && display && (
        <li>
          <strong>Phone:</strong> <a href={`tel:${tel}`}>{display}</a>
        </li>
      )}
      {siteConfig.addresses.map((address) => (
        <li key={address.label}>
          <strong>{address.label}:</strong> {address.lines.join(', ')}
        </li>
      ))}
      <li>
        <strong>Website:</strong> <a href={siteUrl('/')}>{siteUrl('/')}</a>
      </li>
    </ul>
  )
}
