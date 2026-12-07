import { useEffect, useRef, useState } from 'react'
import api from '../utils/api'

const CERTIFICATIONS_DATA = [
  {
    _id: 'c1',
    name: 'Large Language Models (LLMs) Concepts',
    issuer: 'DataCamp',
    date: 'Sep 2025',
    dateTime: '2025-09',
    credentialUrl: '',
  },
  {
    _id: 'c2',
    name: 'Generative AI Concepts',
    issuer: 'DataCamp',
    date: 'Oct 2025',
    dateTime: '2025-10',
    credentialUrl: '',
  },
]

function ExternalArrowIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="flex-shrink-0"
    >
      <path d="M7 17L17 7" />
      <path d="M7 7h10v10" />
    </svg>
  )
}

function Certifications() {
  const sectionRef = useRef(null)
  const [certifications, setCertifications] = useState(CERTIFICATIONS_DATA)
  const [revealed, setRevealed] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches
    }
    return false
  })

  useEffect(() => {
    api
      .get('/api/certifications')
      .then((res) => {
        if (res.data.success && res.data.data.length > 0) {
          setCertifications(res.data.data)
        }
      })
      .catch(() => {})
  }, [])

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
      { threshold: 0.15 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [revealed])

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="py-16 px-6 md:px-10 bg-bg-alt border-t border-border-base"
    >
      <div
        className={`max-w-6xl mx-auto transition-opacity duration-500 ease-out motion-reduce:transition-none ${
          revealed ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="mb-8 max-w-xl text-left">
          <h2
            className="font-head font-bold text-t1 tracking-tight mb-2"
            style={{ fontSize: 'clamp(24px, 2.5vw, 32px)' }}
          >
            Certifications
          </h2>
          <p className="font-body text-sm text-t2 leading-relaxed">
            Short courses I completed on LLMs and generative AI.
          </p>
        </div>

        <ul className="divide-y divide-border-base border-t border-b border-border-base">
          {certifications.map((cert) => (
            <li
              key={cert._id || cert.name}
              className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 min-w-0">
                <h3 className="font-head font-semibold text-base text-t1 leading-snug">
                  {cert.name}
                </h3>
                <span className="font-body text-sm text-t2">{cert.issuer}</span>
              </div>

              <div className="flex items-center gap-4 flex-shrink-0">
                {cert.date && (
                  <time
                    dateTime={cert.dateTime}
                    className="font-mono text-xs text-t2"
                  >
                    {cert.date}
                  </time>
                )}
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-accent dark:text-[#E0526B] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                  >
                    <span>Verify</span>
                    <ExternalArrowIcon />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Certifications
