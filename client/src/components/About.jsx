import { useEffect, useRef, useState } from 'react'
import { useSound } from '../hooks/useSound'

const ABOUT_DATA = {
  // Optional profile photo path (e.g. '/photo.jpg' in client/public/).
  // Leave empty ('') to render no avatar slot.
  avatarSrc: '',
  avatarAlt: 'Hanzla Zafar',
  heading: "Hi, I'm Hanzla.",
  subheading: 'An AI engineer who cares about what happens after the demo.',
  bio: [
    "I'm a software engineer based in Islamabad, Pakistan, building AI products that people can actually use. I started freelancing in 2023, making RAG chatbots and agentic apps for clients around the world, and since then I've added two AI engineering internships and a BSc in Software Engineering from UET Taxila.",
    'What I enjoy most is the step after the prototype: putting a model behind an API, packaging it with Docker, deploying it on AWS, and making it reliable enough to run in production.',
  ],
  lookingFor:
    "I'm looking for an AI / ML Engineer role where I can work on LLM, RAG and agentic products, remote-friendly.",
  ledger: [
    { label: 'Based in', value: 'Islamabad, Pakistan' },
    { label: 'Role', value: 'AI Engineer (Python, LLMs, RAG, agents)' },
    { label: 'Experience', value: '3 years freelance, 2 AI internships' },
    {
      label: 'Education',
      value: 'BSc Software Engineering, UET Taxila, CGPA 3.57 / 4.00',
    },
    {
      label: 'Certifications',
      value:
        'LLM Concepts (DataCamp, Sep 2025), Generative AI Concepts (DataCamp, Oct 2025)',
    },
  ],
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

function ArrowRightIcon() {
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
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  )
}

function About() {
  const sectionRef = useRef(null)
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

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 px-6 md:px-10 bg-bg-alt border-t border-border-base overflow-hidden"
    >
      {/* SINGLE SOFT AMBIENT GLOW */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[300px] rounded-full opacity-45 dark:opacity-85"
        style={{
          background:
            'radial-gradient(ellipse, var(--accent-dim) 0%, transparent 70%)',
        }}
      />

      <div
        className={`relative z-10 max-w-6xl mx-auto transition-all duration-500 ease-out motion-reduce:transition-none ${revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
      >
        {/* TOP TWO-COLUMN PROFILE */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-16 items-start">
          {/* LEFT — HEADING, BIO, LOOKING FOR */}
          <div>
            {/* OPTIONAL AVATAR SLOT:
                Set ABOUT_DATA.avatarSrc to '/your-photo.jpg' (placed in client/public/)
                to render a compact 64-96px round avatar here. */}
            {ABOUT_DATA.avatarSrc && (
              <img
                src={ABOUT_DATA.avatarSrc}
                alt={ABOUT_DATA.avatarAlt}
                width={80}
                height={80}
                className="w-20 h-20 rounded-full object-cover border border-border-mid mb-6"
              />
            )}

            <h2
              className="font-head font-bold text-t1 tracking-tight mb-3"
              style={{ fontSize: 'clamp(32px, 3.8vw, 46px)' }}
            >
              {ABOUT_DATA.heading}
            </h2>

            <p className="font-body text-base sm:text-lg text-t2 leading-snug mb-7 max-w-[60ch]">
              {ABOUT_DATA.subheading}
            </p>

            <div className="space-y-4 font-body text-[15px] text-t2 leading-[1.7] max-w-[65ch] mb-8">
              {ABOUT_DATA.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* LOOKING FOR — EMPHASIZED BLOCK */}
            <div className="border-l-2 border-accent pl-4 py-1 max-w-[58ch]">
              <p className="font-body text-base sm:text-[17px] font-medium text-t1 leading-relaxed">
                {ABOUT_DATA.lookingFor}
              </p>
            </div>
          </div>

          {/* RIGHT — AT A GLANCE LEDGER + LINKS */}
          <div className="lg:pt-2">
            <h3 className="font-head font-semibold text-sm text-t1 mb-3">
              At a glance
            </h3>

            <dl className="divide-y divide-border-base border-t border-b border-border-base">
              {ABOUT_DATA.ledger.map((item) => (
                <div
                  key={item.label}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6"
                >
                  <dt className="font-mono text-xs text-t2 flex-shrink-0">
                    {item.label}
                  </dt>
                  <dd className="font-body text-sm text-t1 sm:text-right leading-snug">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="/resume.pdf"
                download
                onClick={() => play('pop')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent hover:bg-accent-hover text-white text-sm font-semibold rounded-lg transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 dark:focus-visible:ring-offset-bg-alt"
              >
                <DownloadIcon />
                Download resume
              </a>

              <a
                href="#contact"
                onClick={() => play('pop')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-transparent border border-border-mid hover:border-accent text-t1 text-sm font-medium rounded-lg transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 dark:focus-visible:ring-offset-bg-alt"
              >
                Get in touch
                <ArrowRightIcon />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
