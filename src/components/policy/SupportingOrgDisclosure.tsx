import { legalName, siteConfig } from '@/lib/site.config'

/**
 * Who provides this website, and what that means for a visitor's data. Renders
 * nothing on the supporting organization's own site.
 */
export default function SupportingOrgDisclosure() {
  const name = legalName()
  const supporter = siteConfig.supportedBy.name
  if (siteConfig.name === supporter) return null

  return (
    <>
      <p>
        {name} participates in the free website program run by{' '}
        <a href={siteConfig.supportedBy.url} target="_blank" rel="noopener noreferrer">
          {supporter}
        </a>
        , a US 501(c)(3) nonprofit that provides websites and related services to charitable
        organizations at no cost. This site is published as a set of static files: there is no
        application server, database or user account system behind it.
      </p>
      <h3>What {name} is responsible for</h3>
      <ul>
        <li>The content of this website, and the decisions about what it publishes.</li>
        <li>
          Answering you about your personal data. Requests described in this policy come to {name}{' '}
          at the address in the Contact Us section. If a request reaches {supporter} first, they
          pass it to us.
        </li>
      </ul>
      <h3>What {supporter} and its providers handle on our behalf</h3>
      <ul>
        <li>
          <strong>Hosting.</strong> The site&apos;s files are served by GitHub Pages, in an account
          run by {supporter}. Like any web host, GitHub records the requests it serves, typically
          the IP address, time, page requested and browser type, to operate and secure the service.
        </li>
        <li>
          <strong>Analytics.</strong> No analytics or advertising tag is set up for this site, so
          none is loaded.
        </li>
      </ul>
      <h3>The limits of what we can do</h3>
      <ul>
        <li>
          GitHub keeps its server logs under its own schedule. {name} does not receive them and
          cannot delete an individual entry from them on request.
        </li>
        <li>
          Where we cannot act on a request ourselves, we will tell you so, explain who holds the
          data, and help you send the request to them.
        </li>
        <li>
          We do not sell or rent personal information, and neither {supporter} nor its providers may
          use data from this site for their own marketing.
        </li>
      </ul>
    </>
  )
}
