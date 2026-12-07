import { useEffect, useRef, useState } from 'react'
import { useSound } from '../hooks/useSound'

const CONTACT_DATA = {
  heading: "Let's build something that ships.",
  subheading:
    "I'm open to AI Engineer roles and freelance AI projects. The fastest way to reach me is email.",
  email: 'hanzlazafar10@gmail.com',
  phone: '+92 332 312 7063',
  phoneHref: 'tel:+923323127063',
  githubUrl: 'https://github.com/Hanzlazafar1',
  githubHandle: 'github.com/Hanzlazafar1',
  linkedinUrl: 'https://www.linkedin.com/in/hanzlazafar07/',
  linkedinHandle: 'in/hanzlazafar07',
  location: 'Islamabad, Pakistan, remote-friendly',
  topics: [
    'An AI Engineer role on your team',
    'A RAG chatbot or agentic app you want built',
    'Deploying an existing AI app to AWS',
  ],
}

function CopyIcon() {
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
      className="flex-shrink-0"
    >
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="flex-shrink-0 text-green-600 dark:text-green-400"
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="flex-shrink-0"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  )
}

function DownloadIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="flex-shrink-0"
    >
      <path d="M12 3v12" />
      <path d="M7 11l5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  )
}

function ArrowRightIcon({ className = '' }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`flex-shrink-0 ${className}`}
    >
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="flex-shrink-0"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="flex-shrink-0"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="flex-shrink-0"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

function PinIcon() {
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
      className="flex-shrink-0 text-accent dark:text-[#E0526B]"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

function Contact() {
  const sectionRef = useRef(null)
  const emailRef = useRef(null)
  const [copied, setCopied] = useState(false)
  const [revealed, setRevealed] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches
    }
    return false
  })
  const { play } = useSound()

  useEffect(() => {
    if (revealed) return
    const node = sectionRef.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setRevealed(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [revealed])

  const handleCopyEmail = async () => {
    play('click')
    let didCopy = false

    if (navigator?.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(CONTACT_DATA.email)
        didCopy = true
      } catch {
        didCopy = false
      }
    }

    if (!didCopy && emailRef.current && typeof window !== 'undefined') {
      const range = document.createRange()
      range.selectNodeContents(emailRef.current)
      const selection = window.getSelection()
      selection?.removeAllRanges()
      selection?.addRange(range)
      try {
        didCopy = document.execCommand('copy')
      } catch {
        didCopy = false
      }
    }

    if (didCopy) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const secondaryRows = [
    CONTACT_DATA.linkedinUrl && {
      label: 'LinkedIn',
      value: CONTACT_DATA.linkedinHandle || 'Profile',
      href: CONTACT_DATA.linkedinUrl,
      icon: <LinkedInIcon />,
      external: true,
    },
    CONTACT_DATA.githubUrl && {
      label: 'GitHub',
      value: CONTACT_DATA.githubHandle,
      href: CONTACT_DATA.githubUrl,
      icon: <GitHubIcon />,
      external: true,
    },
    CONTACT_DATA.phone && {
      label: 'Phone',
      value: CONTACT_DATA.phone,
      href: CONTACT_DATA.phoneHref,
      icon: <PhoneIcon />,
      external: false,
    },
  ].filter(Boolean)

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 px-6 md:px-10 bg-bg-base border-t border-border-base overflow-hidden"
    >
      <div
        className={`relative z-10 max-w-6xl mx-auto transition-all duration-500 ease-out motion-reduce:transition-none ${revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
      >
        {/* TOP TWO-COLUMN SPLIT (60% / 40%) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.9fr] gap-12 lg:gap-16 items-start">
          {/* LEFT — HEADING, OVERSIZED EMAIL HERO, BUTTONS */}
          <div className="min-w-0">
            <h2
              className="font-head font-bold text-t1 tracking-tight mb-4 leading-tight"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              {CONTACT_DATA.heading}
            </h2>

            <p className="font-body text-[15px] sm:text-base text-t2 leading-relaxed max-w-[54ch] mb-10">
              {CONTACT_DATA.subheading}
            </p>

            {/* OVERSIZED EMAIL HERO + SINGLE SOFT GLOW */}
            <div className="relative mb-8">
              <div
                aria-hidden="true"
                className="pointer-events-none -z-10 absolute -inset-x-6 -inset-y-4 rounded-full blur-2xl opacity-55 dark:opacity-85"
                style={{
                  background:
                    'radial-gradient(ellipse at 30% 50%, var(--accent-dim) 0%, transparent 70%)',
                }}
              />

              <div className="flex flex-col items-start gap-4">
                <a
                  ref={emailRef}
                  href={`mailto:${CONTACT_DATA.email}`}
                  onClick={() => play('pop')}
                  style={{
                    fontSize: 'clamp(1.45rem, 3.1vw, 3.05rem)',
                    overflowWrap: 'anywhere',
                  }}
                  className="group/email relative inline-block font-head font-bold tracking-tight text-t1 leading-tight pb-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 dark:focus-visible:ring-offset-bg-base rounded-sm"
                >
                  <span>{CONTACT_DATA.email}</span>
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-border-mid"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-accent origin-left scale-x-0 group-hover/email:scale-x-100 group-focus-visible/email:scale-x-100 transition-transform duration-300 ease-out motion-reduce:transition-none"
                  />
                </a>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="min-w-[122px] min-h-[38px] px-3.5 py-1.5 rounded-lg border border-border-mid bg-bg-card hover:border-accent text-xs font-mono text-t1 inline-flex items-center justify-center gap-2 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {copied ? <CheckIcon /> : <CopyIcon />}
                    <span>{copied ? 'Copied' : 'Copy email'}</span>
                  </button>
                  <span className="sr-only" aria-live="polite">
                    {copied ? `${CONTACT_DATA.email} copied to clipboard` : ''}
                  </span>
                </div>
              </div>
            </div>

            {/* PRIMARY & SECONDARY BUTTONS */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={`mailto:${CONTACT_DATA.email}`}
                onClick={() => play('pop')}
                className="h-11 px-6 bg-accent hover:bg-accent-hover text-white text-sm font-semibold rounded-lg transition-colors duration-200 inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 dark:focus-visible:ring-offset-bg-base"
              >
                <MailIcon />
                <span>Send an email</span>
              </a>

              <a
                href="/resume.pdf"
                download
                onClick={() => play('pop')}
                className="h-11 px-6 bg-transparent border border-border-mid hover:border-accent text-t1 text-sm font-semibold rounded-lg transition-colors duration-200 inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 dark:focus-visible:ring-offset-bg-base"
              >
                <DownloadIcon />
                <span>Download resume</span>
              </a>
            </div>
          </div>

          {/* RIGHT — QUIET OTHER WAYS TO REACH ME */}
          <div className="lg:pt-2">
            <h3 className="font-head font-semibold text-sm text-t1 mb-3">
              Other ways to reach me
            </h3>

            <ul className="divide-y divide-border-base border-t border-b border-border-base">
              {secondaryRows.map((row) => (
                <li key={row.label}>
                  <a
                    href={row.href}
                    target={row.external ? '_blank' : undefined}
                    rel={row.external ? 'noopener noreferrer' : undefined}
                    onClick={() => play('pop')}
                    className="group/link min-h-[52px] py-3.5 flex items-center justify-between gap-4 text-t1 hover:text-accent dark:hover:text-[#E0526B] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="text-t2 group-hover/link:text-accent dark:group-hover/link:text-[#E0526B] transition-colors">
                        {row.icon}
                      </span>
                      <span className="font-body text-sm font-medium">
                        {row.label}
                      </span>
                    </span>

                    <span className="flex items-center gap-3 min-w-0">
                      <span className="font-mono text-xs text-t2 truncate">
                        {row.value}
                      </span>
                      <ArrowRightIcon className="text-t2 group-hover/link:text-accent dark:group-hover/link:text-[#E0526B] transition-transform duration-200 group-hover/link:translate-x-1 motion-reduce:transform-none" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex items-center gap-2 font-body text-xs text-t2">
              <PinIcon />
              <span>{CONTACT_DATA.location}</span>
            </div>
          </div>
        </div>

        {/* FULL WIDTH BELOW — GOOD REASONS TO WRITE */}
        <div className="mt-14 pt-8 border-t border-border-base">
          <h3 className="font-head font-semibold text-sm text-t1 mb-4">
            Good reasons to write
          </h3>

          <ul className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border-base border-t border-b border-border-base">
            {CONTACT_DATA.topics.map((topic, idx) => (
              <li
                key={topic}
                className={`py-4 font-body text-sm text-t2 ${idx === 0
                    ? 'md:pr-6'
                    : idx === 1
                      ? 'md:px-6'
                      : 'md:pl-6'
                  }`}
              >
                {topic}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Contact
