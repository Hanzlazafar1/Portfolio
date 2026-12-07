import { useEffect, useRef, useState } from 'react'
import { useTheme } from '../hooks/useTheme'

const SECTION_LINKS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

function SunIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  )
}

function Navbar() {
  const { theme, toggleTheme } = useTheme()

  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState('')
  const [availableIds, setAvailableIds] = useState(() =>
    SECTION_LINKS.map((l) => l.id)
  )
  const [indicator, setIndicator] = useState({ left: 0, width: 0, visible: false })

  const headerRef = useRef(null)
  const navListRef = useRef(null)
  const linkRefs = useRef({})
  const menuButtonRef = useRef(null)
  const menuPanelRef = useRef(null)
  const lastScrollY = useRef(0)

  const visibleLinks = SECTION_LINKS.filter((l) => availableIds.includes(l.id))

  // Verify which section IDs exist in DOM
  useEffect(() => {
    const existing = SECTION_LINKS.filter((l) =>
      Boolean(document.getElementById(l.id))
    ).map((l) => l.id)
    if (existing.length > 0) {
      setAvailableIds(existing)
    }
  }, [])

  // Scroll state + hide-on-scroll (respects prefers-reduced-motion & focus/menuOpen)
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      setScrolled(y > 8)

      const prefersReduced =
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (prefersReduced || menuOpen) {
        setHidden(false)
        lastScrollY.current = y
        return
      }

      const focusInside =
        headerRef.current && headerRef.current.contains(document.activeElement)
      if (focusInside) {
        setHidden(false)
        lastScrollY.current = y
        return
      }

      if (y > 300 && y > lastScrollY.current + 6) {
        setHidden(true)
      } else if (y < lastScrollY.current - 6 || y <= 300) {
        setHidden(false)
      }
      lastScrollY.current = y
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [menuOpen])

  // Scroll spy via IntersectionObserver
  useEffect(() => {
    const elements = visibleLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean)

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)

        if (intersecting.length > 0) {
          setActiveId(intersecting[0].target.id)
        } else if (window.scrollY < 240) {
          setActiveId('')
        }
      },
      { rootMargin: '-80px 0px -55% 0px', threshold: 0 }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [availableIds])

  // Measure active link underline position
  useEffect(() => {
    const updateIndicator = () => {
      const activeEl = activeId ? linkRefs.current[activeId] : null
      if (!activeEl) {
        setIndicator((prev) => ({ ...prev, visible: false }))
        return
      }
      setIndicator({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        visible: true,
      })
    }

    updateIndicator()
    window.addEventListener('resize', updateIndicator)
    return () => window.removeEventListener('resize', updateIndicator)
  }, [activeId, availableIds])

  // Lock body scroll, manage focus trap, Escape & outside click for mobile menu
  useEffect(() => {
    if (!menuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const panel = menuPanelRef.current
    const focusTimer = setTimeout(() => {
      const firstFocusable = panel?.querySelector('a[href], button:not([disabled])')
      firstFocusable?.focus()
    }, 10)

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setMenuOpen(false)
        menuButtonRef.current?.focus()
        return
      }

      if (e.key === 'Tab' && panel) {
        const focusables = Array.from(
          panel.querySelectorAll('a[href], button:not([disabled])')
        )
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    const handlePointerDown = (e) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(e.target)
      ) {
        setMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('mousedown', handlePointerDown)

    return () => {
      clearTimeout(focusTimer)
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('mousedown', handlePointerDown)
    }
  }, [menuOpen])

  const handleToggleTheme = () => {
    toggleTheme()
  }

  const handleSkipToContent = (e) => {
    e.preventDefault()
    const main = document.querySelector('main')
    if (main) {
      main.setAttribute('tabindex', '-1')
      main.focus({ preventScroll: false })
      main.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const closeMenuAndReturnFocus = () => {
    setMenuOpen(false)
    menuButtonRef.current?.focus()
  }

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 motion-reduce:transition-none ${
        hidden ? '-translate-y-full' : 'translate-y-0'
      } ${
        scrolled
          ? 'bg-bg-base/85 supports-[backdrop-filter]:bg-bg-base/80 backdrop-blur-md border-b border-border-base'
          : 'bg-bg-base border-b border-border-base/40'
      }`}
    >
      {/* SKIP TO CONTENT */}
      <a
        href="#about"
        onClick={handleSkipToContent}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-accent focus:text-white focus:text-sm focus:font-semibold focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
      >
        Skip to content
      </a>

      <nav
        aria-label="Primary"
        className="max-w-6xl mx-auto px-6 md:px-10 h-16 grid grid-cols-[1fr_auto] lg:grid-cols-[1fr_auto_1fr] items-center gap-4"
      >
        {/* COLUMN 1 — LOGO */}
        <div className="flex items-center justify-start">
          <a
            href="#"
            onClick={() => {
              setActiveId('')
              setMenuOpen(false)
            }}
            className="font-head font-bold text-[19px] tracking-tight text-t1 whitespace-nowrap rounded px-1 -ml-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Hanzla Zafar
            <span className="text-accent dark:text-[#E0526B]">.</span>
          </a>
        </div>

        {/* COLUMN 2 — CENTERED DESKTOP LINKS */}
        <div
          ref={navListRef}
          className="relative hidden lg:flex items-center justify-center gap-5 xl:gap-7 h-16"
        >
          {visibleLinks.map((link) => {
            const isActive = activeId === link.id
            return (
              <a
                key={link.id}
                ref={(el) => {
                  linkRefs.current[link.id] = el
                }}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`font-body font-medium text-sm whitespace-nowrap py-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded ${
                  isActive ? 'text-t1' : 'text-t2 hover:text-t1'
                }`}
              >
                {link.label}
              </a>
            )
          })}

          {/* SLIDING 2PX ACCENT UNDERLINE */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 h-[2px] bg-accent transition-all duration-200 ease-out motion-reduce:transition-none"
            style={{
              left: indicator.left,
              width: indicator.width,
              opacity: indicator.visible ? 1 : 0,
            }}
          />
        </div>

        {/* COLUMN 3 — DESKTOP RIGHT CONTROLS */}
        <div className="hidden lg:flex items-center justify-end">
          {/* THEME TOGGLE (40px TAP TARGET, BORDER-MID OUTLINE) */}
          <button
            type="button"
            onClick={handleToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
            }
            className="w-10 h-10 flex items-center justify-center rounded-lg border border-border-mid text-t2 hover:text-t1 hover:border-t2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>

          {/* PRIMARY CTA */}
          <a
            href="#contact"
            className="ml-4 h-10 px-5 bg-accent hover:bg-accent-hover text-white text-sm font-semibold rounded-lg inline-flex items-center justify-center whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 dark:focus-visible:ring-offset-bg-base"
          >
            Let&apos;s talk
          </a>
        </div>

        {/* MOBILE / TABLET RIGHT CONTROLS (< 1024px) */}
        <div className="flex lg:hidden items-center justify-end gap-2">
          <button
            type="button"
            onClick={handleToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
            }
            className="w-10 h-10 flex items-center justify-center rounded-lg border border-border-mid text-t2 hover:text-t1 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="w-10 h-10 flex items-center justify-center rounded-lg border border-border-mid text-t1 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {/* CSS-ONLY 3-LINE TO X MORPH */}
            <span
              aria-hidden="true"
              className="relative w-[18px] h-[14px] flex flex-col justify-between"
            >
              <span
                className={`block w-full h-[1.75px] bg-current rounded-full origin-center transition-transform duration-200 motion-reduce:transition-none ${
                  menuOpen ? 'translate-y-[6px] rotate-45' : ''
                }`}
              />
              <span
                className={`block w-full h-[1.75px] bg-current rounded-full transition-opacity duration-150 motion-reduce:transition-none ${
                  menuOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`block w-full h-[1.75px] bg-current rounded-full origin-center transition-transform duration-200 motion-reduce:transition-none ${
                  menuOpen ? '-translate-y-[6px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* MOBILE / TABLET SLIDE-DOWN MENU */}
      {menuOpen && (
        <div
          id="mobile-nav-menu"
          ref={menuPanelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="lg:hidden border-t border-border-base bg-bg-base/95 backdrop-blur-md max-h-[calc(100vh-4rem)] overflow-y-auto px-6 pb-6 pt-2"
        >
          <div className="divide-y divide-border-base">
            {visibleLinks.map((link) => {
              const isActive = activeId === link.id
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => {
                    setMenuOpen(false)
                  }}
                  className={`min-h-[48px] flex items-center font-head text-xl font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded ${
                    isActive
                      ? 'text-accent dark:text-[#E0526B]'
                      : 'text-t1 hover:text-accent dark:hover:text-[#E0526B]'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
          </div>

          <div className="pt-4 flex flex-col gap-2">
            <a
              href="#contact"
              onClick={() => {
                setMenuOpen(false)
              }}
              className="w-full h-12 bg-accent hover:bg-accent-hover text-white text-sm font-semibold rounded-lg inline-flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              Let&apos;s talk
            </a>
            <button
              type="button"
              onClick={closeMenuAndReturnFocus}
              className="sr-only"
            >
              Close menu
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
