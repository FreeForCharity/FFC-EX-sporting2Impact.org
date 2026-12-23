import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import EventsPage from '../../src/app/events/page'
import JoinUsPage from '../../src/app/joinus/page'
import NewsPage from '../../src/app/news/page'
import HomePage from '../../src/app/page'
import TeamPage from '../../src/app/team/page'
import { news } from '../../src/data/news'
import { siteConfig } from '../../src/lib/site.config'

expect.extend(toHaveNoViolations)

describe.each([
  ['Home', HomePage],
  ['Team', TeamPage],
  ['Events', EventsPage],
  ['News', NewsPage],
  ['Join Us', JoinUsPage],
])('%s page', (_name, Page) => {
  it('has one main landmark, one top heading and no accessibility violations', async () => {
    const { container } = render(<Page />)
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content')
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(await axe(container)).toHaveNoViolations()
  })
})

it('gives every news post its own address on the News page', () => {
  const { container } = render(<NewsPage />)
  for (const { slug } of news)
    expect(container.querySelector(`#${CSS.escape(slug)}`)).not.toBeNull()
})

it('offers all four ways to help on Join Us', () => {
  render(<JoinUsPage />)
  expect(screen.getByRole('link', { name: 'Donate Now' })).toHaveAttribute(
    'href',
    siteConfig.donationUrl
  )
  expect(screen.getByRole('link', { name: 'Current Opportunities' })).toHaveAttribute(
    'href',
    siteConfig.volunteerUrl
  )
  expect(screen.getAllByRole('link', { name: 'Contact Us' })).toHaveLength(2)
})
