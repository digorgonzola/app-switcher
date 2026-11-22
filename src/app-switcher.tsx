import { Grip } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { APPS, type AppId } from './apps'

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
  const panelId = useId()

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
    document.addEventListener('pointerdown', closeOnOutsidePointer)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePointer)
      document.removeEventListener('keydown', closeOnEscape)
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
      <nav id={panelId} className={`app-switcher__panel app-switcher__panel--${align}`} aria-label="Apps" hidden={!isOpen}>
        <ul className="app-switcher__grid">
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
