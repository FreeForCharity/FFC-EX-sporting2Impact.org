import { render, screen } from '@testing-library/react'
import SeasonalBanner from '../../src/components/seasonal-banner'

// The real hook reads the clock once per page view, so one file could test one date.
jest.mock('../../src/lib/use-now', () => ({ useNow: (builtAt: number) => builtAt }))

describe('SeasonalBanner', () => {
  afterEach(() => jest.useRealTimers())

  const at = (day: string) => {
    const now = Date.parse(`${day}T17:00:00Z`)
    jest.useFakeTimers({ now })
    render(<SeasonalBanner builtAt={now} />)
  }

  it('shows nothing between holidays', () => {
    at('2026-12-28')
    expect(screen.queryByRole('complementary')).toBeNull()
  })

  it('shows the holiday message', () => {
    at('2027-01-01')
    expect(screen.getByRole('complementary')).toHaveTextContent('Happy New Year')
  })

  it('shows a campaign with its bold text and link', () => {
    at('2026-12-01')
    expect(screen.getByText('$2,000').tagName).toBe('STRONG')
    expect(screen.getByRole('link')).toBeInTheDocument()
  })
})
