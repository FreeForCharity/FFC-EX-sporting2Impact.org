import { act, fireEvent, render, screen } from '@testing-library/react'
import NoOptionalCookies from '../../src/components/no-optional-cookies'
import { optionalTagsConfigured } from '../../src/lib/optional-tags'

// jsdom has no dialog methods.
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute('open', '')
  }
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute('open')
  }
})

it('opens from the footer button and says there is nothing to switch off', () => {
  const { unmount } = render(<NoOptionalCookies />)
  expect(screen.queryByRole('dialog')).toBeNull()
  act(() => window.openCookiePreferences?.())
  expect(screen.getByRole('dialog', { name: 'Cookie Preferences' })).toHaveTextContent(
    'nothing to switch off'
  )
  fireEvent.click(screen.getByRole('button', { name: 'Close' }))
  expect(screen.queryByRole('dialog')).toBeNull()
  unmount()
  expect(window.openCookiePreferences).toBeUndefined()
})

describe('optionalTagsConfigured', () => {
  const saved = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
  afterEach(() => {
    if (saved === undefined) delete process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
    else process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = saved
  })

  it('turns the cookie banner on as soon as a tag is set up', () => {
    delete process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
    expect(optionalTagsConfigured()).toBe(false)
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = 'G-TEST000000'
    expect(optionalTagsConfigured()).toBe(true)
  })
})
