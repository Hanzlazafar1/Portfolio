import { useEffect, useRef, useState } from 'react'

const FOOTER_LINKS = {
  github: 'https://github.com/Hanzlazafar1',
  linkedin: 'https://www.linkedin.com/in/hanzlazafar07/',
  email: 'mailto:hanzlazafar10@gmail.com',
}

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

function GitHubIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  )
}

function ArrowUpIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 19V5" />
      <path d="M6 11l6-6 6 6" />
    </svg>
  )
}

function Footer() {
  const wordmarkRef = useRef(null)
  const [wordmarkVisible, setWordmarkVisible] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches
    }
    return false
  })

  useEffect(() => {
    if (wordmarkVisible) return
    const node = wordmarkRef.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setWordmarkVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setWordmarkVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [wordmarkVisible])

  const handleBackToTop = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' })
  }

  return (
    <div className="bg-bg-base px-4 sm:px-6 md:px-10 pt-6 pb-8">
      <footer className="relative max-w-7xl mx-auto bg-bg-alt border border-border-base rounded-t-2xl rounded-b-[32px] md:rounded-b-[44px] overflow-hidden">
        {/* SOFT ATMOSPHERIC CRIMSON GLOWS BEHIND WORDMARK */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 left-[12%] w-[420px] h-[260px] rounded-full blur-3xl opacity-60 dark:opacity-90"
          style={{ background: 'var(--accent-glow)' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 right-[14%] w-[460px] h-[280px] rounded-full blur-3xl opacity-50 dark:opacity-80"
          style={{
            background:
              'color-mix(in srgb, var(--accent) 22%, transparent)',
          }}
        />

        {/* TOP AREA — ICON BUTTONS LEFT, NAV CENTERED */}
        <div className="relative z-10 px-6 sm:px-10 pt-10 pb-8 md:pt-12 md:pb-10 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-6">
          {/* SOCIAL / CONTACT ICON BUTTONS */}
          <div className="flex items-center gap-3">
            {FOOTER_LINKS.github && (
              <a
                href={FOOTER_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-11 h-11 rounded-full border border-border-mid bg-bg-card/40 flex items-center justify-center text-t2 hover:border-accent hover:text-accent dark:hover:text-[#E0526B] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 dark:focus-visible:ring-offset-bg-alt"
              >
                <GitHubIcon />
              </a>
            )}
            {FOOTER_LINKS.linkedin && (
              <a
                href={FOOTER_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-11 h-11 rounded-full border border-border-mid bg-bg-card/40 flex items-center justify-center text-t2 hover:border-accent hover:text-accent dark:hover:text-[#E0526B] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 dark:focus-visible:ring-offset-bg-alt"
              >
                <LinkedInIcon />
              </a>
            )}
            {FOOTER_LINKS.email && (
              <a
                href={FOOTER_LINKS.email}
                aria-label="Email"
                className="w-11 h-11 rounded-full border border-border-mid bg-bg-card/40 flex items-center justify-center text-t2 hover:border-accent hover:text-accent dark:hover:text-[#E0526B] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 dark:focus-visible:ring-offset-bg-alt"
              >
                <MailIcon />
              </a>
            )}
          </div>

          {/* CENTERED NAVIGATION */}
          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center justify-start md:justify-center gap-x-7 gap-y-2.5"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-body text-[15px] text-t2 hover:text-t1 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded px-1 py-0.5"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* RIGHT SPACER TO KEEP NAV TRULY CENTERED ON DESKTOP */}
          <div aria-hidden="true" className="hidden md:block" />
        </div>

        {/* GIANT FADED WORDMARK — CROPPED AT THE HAIRLINE */}
        <div
          ref={wordmarkRef}
          aria-hidden="true"
          className={`relative z-10 px-4 sm:px-8 pt-2 overflow-hidden transition-opacity duration-500 motion-reduce:transition-none ${wordmarkVisible ? 'opacity-100' : 'opacity-0'
            }`}
        >
          <div
            className="font-head font-extrabold lowercase whitespace-nowrap tracking-[-0.05em] leading-[0.9] text-center select-none translate-y-[4%]"
            style={{
              fontSize: 'clamp(2.9rem, 13.2vw, 11.75rem)',
              backgroundImage:
                'linear-gradient(to bottom, color-mix(in srgb, var(--t1) 26%, transparent) 0%, color-mix(in srgb, var(--accent) 16%, var(--t1) 14%) 45%, color-mix(in srgb, var(--t1) 3%, transparent) 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            hanzla zafar
          </div>
        </div>

        {/* BOTTOM BAR UNDER THE HAIRLINE */}
        <div className="relative z-10 border-t border-border-base px-6 sm:px-10 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-[13px] text-t2">
          <span>&copy; 2026 Hanzla Zafar</span>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex items-center gap-1.5 self-start sm:self-auto text-t2 hover:text-t1 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded px-1.5 py-0.5"
          >
            <span>Back to top</span>
            <ArrowUpIcon />
          </button>
        </div>
      </footer>
    </div>
  )
}

export default Footer
