import Image from 'next/image'
import { sponsors } from '@/data/sponsors'

export default function Sponsors({ heading, intro }: { heading: string; intro?: string }) {
  return (
    <section className="sponsors" aria-labelledby="sponsors-heading">
      <h2 id="sponsors-heading">{heading}</h2>
      {intro && <p>{intro}</p>}
      <ul>
        {sponsors.map(({ name, description, url, logo }) => (
          <li key={name}>
            <a href={url} target="_blank" rel="noopener noreferrer">
              <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} />
              <span>{description}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
