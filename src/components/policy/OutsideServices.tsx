const SERVICES = [
  {
    name: 'Zeffy',
    use: 'Our donation form, and registration for most of our events.',
    privacy: 'https://support.zeffy.com/legal-data-privacy-security',
  },
  {
    name: 'Jotform',
    use: 'Registration forms for some events.',
    privacy: 'https://www.jotform.com/privacy/',
  },
  {
    name: 'Google Forms, Google Calendar and Google Maps',
    use: 'Registration forms for some events, the "Add to calendar" links, and the map link.',
    privacy: 'https://policies.google.com/privacy',
  },
  {
    name: 'Microsoft Outlook.com',
    use: 'One of the "Add to calendar" links.',
    privacy: 'https://privacy.microsoft.com/',
  },
  {
    name: 'Idealist',
    use: 'Our volunteer opportunities.',
    privacy: 'https://www.idealist.org/en/privacy-policy',
  },
  {
    name: 'Instagram',
    use: 'Our social media account, and that of one of our instructors.',
    privacy: 'https://privacycenter.instagram.com/policy',
  },
  {
    name: 'Candid',
    use: 'Our nonprofit profile and transparency seal.',
    privacy: 'https://candid.org/privacy-policy/',
  },
]

/** Every outside service this site links to, what for, and its own privacy policy. */
export default function OutsideServices() {
  return (
    <ul>
      {SERVICES.map(({ name, use, privacy }) => (
        <li key={name}>
          <strong>{name}:</strong> {use}{' '}
          <a href={privacy} target="_blank" rel="noopener noreferrer">
            {name} privacy policy
          </a>
        </li>
      ))}
    </ul>
  )
}
