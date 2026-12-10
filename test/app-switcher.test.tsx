import { act, cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import { APPS, AppSwitcher } from '../src'

afterEach(cleanup)

function renderSwitcher() {
  render(
    <>
      <AppSwitcher current="roster" />
      <button type="button">Outside</button>
    </>,
  )
  return { user: userEvent.setup(), button: screen.getByRole('button', { name: 'Apps' }) }
}

describe('AppSwitcher', () => {
  it('starts closed', () => {
    const { button } = renderSwitcher()
    expect(button.getAttribute('aria-expanded')).toBe('false')
    expect(screen.queryByRole('link')).toBeNull()
  })

  it('opens a link to every app and marks the current one', async () => {
    const { user, button } = renderSwitcher()
    await user.click(button)

    expect(button.getAttribute('aria-expanded')).toBe('true')
    const links = screen.getAllByRole('link')
    expect(links.map((link) => link.getAttribute('href'))).toEqual(APPS.map((app) => app.url))
    expect(screen.getByRole('link', { name: 'Roster' }).getAttribute('aria-current')).toBe('page')
    expect(screen.getByRole('link', { name: 'Bill tracker' }).getAttribute('aria-current')).toBeNull()
    expect(document.activeElement).toBe(links[0])
  })

  it('closes on Escape and returns focus to the button', async () => {
    const { user, button } = renderSwitcher()
    await user.click(button)
    await user.keyboard('{Escape}')

    expect(button.getAttribute('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(button)
  })

  it('closes on a click outside', async () => {
    const { user, button } = renderSwitcher()
    await user.click(button)
    await user.click(screen.getByText('Outside'))

    expect(button.getAttribute('aria-expanded')).toBe('false')
  })

  it('closes when focus tabs out of the panel', async () => {
    const { user, button } = renderSwitcher()
    await user.click(button)
    for (const _app of APPS) await user.tab()

    expect(button.getAttribute('aria-expanded')).toBe('false')
  })

  it('closes when the viewport width changes, but not on a height-only resize', async () => {
    const { user, button } = renderSwitcher()
    await user.click(button)

    window.dispatchEvent(new Event('resize'))
    expect(button.getAttribute('aria-expanded')).toBe('true')

    window.innerWidth += 100
    await act(async () => {
      window.dispatchEvent(new Event('resize'))
    })
    expect(button.getAttribute('aria-expanded')).toBe('false')
  })
})

describe('APPS', () => {
  it('has unique ids and https URLs', () => {
    expect(new Set(APPS.map((app) => app.id)).size).toBe(APPS.length)
    for (const app of APPS) expect(new URL(app.url).protocol).toBe('https:')
  })
})
