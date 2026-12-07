import { useEffect, useRef, useState } from 'react'

const EDUCATION_DATA = {
  degree: 'BSc Software Engineering',
  institution: 'University of Engineering and Technology (UET), Taxila',
  period: 'Sep 2022 to Jun 2026',
  dateTime: '2022-09/2026-06',
  cgpa: '3.57',
  cgpaScale: '/ 4.00 CGPA',
  courseGroups: [
    {
      group: 'Algorithms & Core',
      courses: [
        'Data Structures & Algorithms',
        'Design & Analysis of Algorithms',
        'Software Design & Architecture',
      ],
    },
    {
      group: 'AI & Machine Learning',
      courses: [
        'Machine Learning',
        'Artificial Intelligence',
        'Natural Language Processing',
      ],
    },
    {
      group: 'Systems & Cloud',
      courses: [
        'Database Systems',
        'Operating Systems',
        'Computer Networks',
        'Distributed & Cloud Computing',
      ],
    },
  ],
  fyp: {
    title: 'Decoding Leadership: LLM-Based Analysis of Political Speeches',
    period: 'Sep 2025 to Jun 2026',
    href: '#projects',
  },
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

function Education() {
  const sectionRef = useRef(null)
  const [revealed, setRevealed] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches
    }
    return false
  })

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
      id="education"
      ref={sectionRef}
      className="py-24 px-6 md:px-10 bg-bg-base border-t border-border-base"
    >
      <div
        className={`max-w-6xl mx-auto transition-opacity duration-500 ease-out motion-reduce:transition-none ${revealed ? 'opacity-100' : 'opacity-0'
          }`}
      >
        <div className="mb-10 max-w-xl text-left">
          <h2
            className="font-head font-bold text-t1 tracking-tight mb-2.5"
            style={{ fontSize: 'clamp(28px, 3vw, 40px)' }}
          >
            Education
          </h2>
          <p className="font-body text-[15px] text-t2 leading-relaxed">
            A software engineering degree with an AI focus.
          </p>
        </div>

        {/* ONE CONFIDENT DEGREE RECORD (NOT A TIMELINE) */}
        <div className="border-t border-b border-border-base py-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-border-base">
            <div>
              <time
                dateTime={EDUCATION_DATA.dateTime}
                className="font-mono text-xs text-t2 block mb-2"
              >
                {EDUCATION_DATA.period}
              </time>
              <h3 className="font-head font-bold text-2xl sm:text-[28px] text-t1 tracking-tight leading-snug">
                {EDUCATION_DATA.degree}
              </h3>
              <p className="font-body text-base text-t2 mt-1">
                {EDUCATION_DATA.institution}
              </p>
            </div>

            <div className="flex items-baseline gap-2 md:text-right flex-shrink-0">
              <span
                className="font-head font-extrabold text-t1 tracking-tight leading-none"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.25rem)' }}
              >
                {EDUCATION_DATA.cgpa}
              </span>
              <span className="font-mono text-xs text-t2">
                {EDUCATION_DATA.cgpaScale}
              </span>
            </div>
          </div>

          {/* RELEVANT COURSES — 3-COLUMN GROUPED TEXT LIST */}
          <div className="py-8 border-b border-border-base">
            <h4 className="font-head font-semibold text-sm text-t1 mb-5">
              Relevant courses
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {EDUCATION_DATA.courseGroups.map((group) => (
                <div key={group.group}>
                  <div className="font-mono text-xs text-t2 pb-2 mb-2.5 border-b border-border-base">
                    {group.group}
                  </div>
                  <ul className="space-y-2">
                    {group.courses.map((course) => (
                      <li
                        key={course}
                        className="font-body text-sm text-t1 leading-snug"
                      >
                        {course}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* FINAL YEAR PROJECT LINK */}
          <div className="pt-6">
            <a
              href={EDUCATION_DATA.fyp.href}
              className="group inline-flex flex-wrap items-center gap-2 font-body text-sm text-t2 hover:text-t1 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
            >
              <span className="text-t2">Final year project:</span>
              <span className="font-medium text-t1 group-hover:text-accent dark:group-hover:text-[#E0526B] transition-colors">
                {EDUCATION_DATA.fyp.title}
              </span>
              <span className="font-mono text-xs text-t2">
                ({EDUCATION_DATA.fyp.period})
              </span>
              <ArrowRightIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
