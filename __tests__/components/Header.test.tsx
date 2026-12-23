import { fireEvent, render, screen } from '@testing-library/react'
import { usePathname } from 'next/navigation'
import Header from '../../src/components/header'
import { routes } from '../../src/app/sitemap'
import { siteConfig } from '../../src/lib/site.config'

jest.mock('next/navigation', () => ({ usePathname: jest.fn() }))
const path = usePathname as jest.Mock

describe('Header', () => {
  it('links to pages that exist and marks the current one', () => {
    path.mockReturnValue('/events/')
    render(<Header />)
    const served = routes.map((route) => route.path)
    for (const link of screen.getByRole('navigation').querySelectorAll('a')) {
      expect(served).toContain(link.getAttribute('href'))
    }
    expect(screen.getByRole('link', { name: 'Events' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current')
  })

  it('marks Home when the path is unknown or the root', () => {
    path.mockReturnValue(null)
    render(<Header />)
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page')
  })

  it('opens the menu, and closes it when a page is chosen', () => {
    path.mockReturnValue('/')
    render(<Header />)
    const button = screen.getByRole('button', { name: 'Menu' })
    expect(button).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')
    fireEvent.click(screen.getByRole('link', { name: 'Team' }))
    expect(button).toHaveAttribute('aria-expanded', 'false')
  })

  it('sends Donate Now to the charity’s donation form', () => {
    path.mockReturnValue('/')
    render(<Header />)
    expect(screen.getByRole('link', { name: /^Donate Now/ })).toHaveAttribute(
      'href',
      siteConfig.donationUrl
    )
  })
})
