import { Grip } from 'lucide-react'
import { type CSSProperties, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { APPS, type AppId } from './apps'

/** Matches the apps' 16px page gutter on phones. */
const VIEWPORT_GUTTER = 16
const MAX_COLUMNS = 3

interface Props {
  /** The app this switcher is shown in; its tile is marked as the current page. */
  current: AppId
  /** The edge of the button that the panel lines up with. */
  align?: 'start' | 'end'
}

/** A grid button that opens a panel of links to every app in the suite. */
export function AppSwitcher({ current, align = 'end' }: Props) {
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLElement>(null)
  const panelId = useId()

  // The button can sit anywhere in a narrow top bar, so lining the panel up
  // with it can push the panel off screen. Shift it back inside the gutter.
  useLayoutEffect(() => {
    const panel = panelRef.current
    if (!isOpen || !panel) return
    panel.style.translate = ''
    const { left, right } = panel.getBoundingClientRect()
    const maxRight = document.documentElement.clientWidth - VIEWPORT_GUTTER
    const shift = left < VIEWPORT_GUTTER ? VIEWPORT_GUTTER - left : Math.min(0, maxRight - right)
    if (shift !== 0) panel.style.translate = `${shift}px 0`
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    rootRef.current?.querySelector<HTMLElement>('.app-switcher__tile')?.focus()

    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false)
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setIsOpen(false)
      buttonRef.current?.focus()
    }
    // A width change can move or hide the button (rotation, crossing the
    // sidebar breakpoint), which leaves the panel's shift stale. Height alone
    // changes when a phone's address bar hides on scroll, so it is ignored.
    const openWidth = window.innerWidth
    const closeOnWidthChange = () => {
      if (window.innerWidth !== openWidth) setIsOpen(false)
    }
    document.addEventListener('pointerdown', closeOnOutsidePointer)
    document.addEventListener('keydown', closeOnEscape)
    window.addEventListener('resize', closeOnWidthChange)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePointer)
      document.removeEventListener('keydown', closeOnEscape)
      window.removeEventListener('resize', closeOnWidthChange)
    }
  }, [isOpen])

  return (
    <div
      className="app-switcher"
      ref={rootRef}
      onBlur={(event) => {
        // Safari does not focus a clicked button, so a null relatedTarget is
        // not proof that focus left; the pointerdown listener covers clicks.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setIsOpen(false)
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className="app-switcher__button"
        aria-label="Apps"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((wasOpen) => !wasOpen)}
      >
        <Grip size={20} aria-hidden />
      </button>
      <nav ref={panelRef} id={panelId} className={`app-switcher__panel app-switcher__panel--${align}`} aria-label="Apps" hidden={!isOpen}>
        <ul className="app-switcher__grid" style={{ '--app-switcher-columns': Math.min(MAX_COLUMNS, APPS.length) } as CSSProperties}>
          {APPS.map((app) => {
            const Icon = app.icon
            return (
              <li key={app.id}>
                <a className="app-switcher__tile" href={app.url} aria-current={app.id === current ? 'page' : undefined}>
                  <span className="app-switcher__mark">
                    <Icon size={24} aria-hidden />
                  </span>
                  {app.name}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
