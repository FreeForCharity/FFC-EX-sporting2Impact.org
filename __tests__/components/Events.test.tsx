import { fireEvent, render, screen, within } from '@testing-library/react'
import Events from '../../src/components/events'
import UpcomingEvents from '../../src/components/home/upcoming-events'

// The real hook reads the clock once per page view, so one file could test one date.
jest.mock('../../src/lib/use-now', () => ({ useNow: (builtAt: number) => builtAt }))

const freeze = (instant: string) => {
  const now = Date.parse(instant)
  jest.useFakeTimers({ now })
  return now
}

afterEach(() => jest.useRealTimers())

describe('Events page', () => {
  it('lists upcoming events, and past events by year', () => {
    render(<Events builtAt={freeze('2026-12-23T17:00:00Z')} />)
    expect(screen.getByRole('heading', { name: 'Chess with a Youth Advisor' })).toBeInTheDocument()

    const rows = () => within(screen.getByRole('table')).getAllByRole('row').length - 1
    const latest = screen.getByRole('button', { name: '2026 (56)' })
    expect(latest).toHaveAttribute('aria-pressed', 'true')
    expect(rows()).toBe(56)

    fireEvent.click(screen.getByRole('button', { name: '2025 (9)' }))
    expect(latest).toHaveAttribute('aria-pressed', 'false')
    expect(rows()).toBe(9)
  })

  it('shows sign-up links and private sessions', () => {
    render(<Events builtAt={freeze('2026-11-20T17:00:00Z')} />)
    const register = screen.getAllByRole('link', { name: /^Register/ })
    expect(screen.getByText('Private session for Sparksoft employees')).toBeInTheDocument()
    for (const link of register) expect(link.getAttribute('href')).toMatch(/^https:/)
  })

  it('says so when nothing is planned', () => {
    render(<Events builtAt={freeze('2027-06-01T17:00:00Z')} />)
    expect(screen.getByText('No upcoming events.')).toBeInTheDocument()
  })
})

describe('Add to calendar', () => {
  const open = () => {
    render(<Events builtAt={freeze('2026-12-23T17:00:00Z')} />)
    const button = screen.getByRole('button', { name: /to calendar$/ })
    fireEvent.click(button)
    return button
  }

  it('offers Google, Outlook and a file, and closes on Escape or a click outside', () => {
    const button = open()
    expect(screen.getByRole('link', { name: 'Google Calendar' })).toBeInTheDocument()
    fireEvent.keyDown(document, { key: 'a' })
    expect(button).toHaveAttribute('aria-expanded', 'true')
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(button).toHaveFocus()

    fireEvent.click(button)
    fireEvent.pointerDown(screen.getByRole('link', { name: 'Outlook.com' }))
    expect(button).toHaveAttribute('aria-expanded', 'true')
    fireEvent.pointerDown(document.body)
    expect(button).toHaveAttribute('aria-expanded', 'false')
  })

  it('downloads a calendar file', () => {
    const create = jest.fn((_blob: Blob) => 'blob:event')
    const revoke = jest.fn()
    Object.assign(URL, { createObjectURL: create, revokeObjectURL: revoke })
    const click = jest.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
    open()
    fireEvent.click(screen.getByRole('button', { name: 'Apple Calendar & others' }))
    expect(create.mock.calls[0][0].type).toContain('text/calendar')
    expect(click).toHaveBeenCalledTimes(1)
    expect(revoke).toHaveBeenCalledWith('blob:event')
    click.mockRestore()
  })
})

describe('Home page event list', () => {
  it('shows the next events', () => {
    render(<UpcomingEvents builtAt={freeze('2026-12-23T17:00:00Z')} />)
    expect(screen.getByText('Tue, Dec 29 · 6:00 PM')).toBeInTheDocument()
  })

  it('points to Instagram when nothing is planned', () => {
    render(<UpcomingEvents builtAt={freeze('2027-06-01T17:00:00Z')} />)
    expect(screen.getByRole('link', { name: 'Instagram' })).toBeInTheDocument()
  })
})
