import { useEffect, useRef, useState } from 'react'

const EXPERIENCE_ITEMS = [
  {
    id: 'cognilium',
    role: 'AI Engineer Intern',
    company: 'Cognilium AI',
    location: 'Lahore, Pakistan',
    period: 'Aug 2026 to Sep 2026',
    dateTime: '2026-08/2026-09',
    isLatest: true,
    bullets: [
      'Gained hands-on experience with how production-level AI systems are designed, built and run, from model development to live deployment.',
      'Worked with AWS services to deploy and manage AI applications in a scalable, reliable cloud environment.',
    ],
    tags: ['AWS', 'Python', 'FastAPI', 'Docker', 'LLMs', 'CI/CD'],
  },
  {
    id: 'devvibe',
    role: 'AI Engineer Intern',
    company: 'DevVibe',
    location: 'Multan, Pakistan',
    period: 'Jun 2025 to Aug 2025',
    dateTime: '2025-06/2025-08',
    isLatest: false,
    bullets: [
      'Built RAG-based chatbots that read and answer questions from documents (PDF, DOCX, web pages) using LLMs and vector databases such as FAISS and Pinecone.',
      'Deployed AI systems on AWS (EC2, S3) using Docker so the app ran the same way in testing and in production.',
      'Fine-tuned LLMs with Hugging Face Transformers and built AI pipelines with FastAPI to turn models into working APIs.',
    ],
    tags: [
      'RAG',
      'FAISS',
      'Pinecone',
      'Docker',
      'AWS EC2',
      'AWS S3',
      'Hugging Face',
      'FastAPI',
    ],
  },
  {
    id: 'fiverr',
    role: 'Full Stack AI Engineer (Freelance)',
    company: 'Fiverr',
    location: 'Remote',
    period: 'Jan 2023 to Dec 2025',
    dateTime: '2023-01/2025-12',
    isLatest: false,
    bullets: [
      'Built agentic AI apps with multi-step workflows for global clients, including RAG-based document search and chatbots that keep context in a conversation.',
      'Trained and deployed ML/DL models using TensorFlow, PyTorch and Scikit-learn, and built REST APIs with FastAPI and Flask to serve them.',
    ],
    tags: [
      'LangChain',
      'RAG',
      'TensorFlow',
      'PyTorch',
      'Scikit-learn',
      'FastAPI',
      'Flask',
    ],
  },
]

function Experience() {
  const sectionRef = useRef(null)
  const [inView, setInView] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches
    }
    return false
  })

  useEffect(() => {
    if (inView) return
    const node = sectionRef.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [inView])

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 px-6 md:px-10 bg-bg-base border-t border-border-base overflow-hidden"
    >
      {/* SINGLE SOFT AMBIENT GLOW ACROSS EXPERIENCE/EDUCATION/CERTIFICATIONS */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 w-[520px] h-[300px] rounded-full opacity-45 dark:opacity-85"
        style={{
          background:
            'radial-gradient(ellipse, var(--accent-dim) 0%, transparent 70%)',
        }}
      />

      <div
        className={`relative z-10 max-w-6xl mx-auto transition-opacity duration-500 ease-out motion-reduce:transition-none ${
          inView ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="mb-12 max-w-xl text-left">
          <h2
            className="font-head font-bold text-t1 tracking-tight mb-2.5"
            style={{ fontSize: 'clamp(28px, 3vw, 40px)' }}
          >
            Where I&apos;ve worked
          </h2>
          <p className="font-body text-[15px] text-t2 leading-relaxed">
            Three years of freelance work and two AI internships.
          </p>
        </div>

        {/* VERTICAL TIMELINE */}
        <div className="relative pl-6 md:pl-0">
          {/* TIMELINE LINE — LEFT EDGE ON MOBILE, ALIGNED AFTER DATE ON DESKTOP */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[5px] md:left-[188px] w-[1.5px] bg-border-base"
          >
            <div
              className="w-full h-full bg-accent origin-top transition-transform duration-700 ease-out motion-reduce:transition-none"
              style={{ transform: inView ? 'scaleY(1)' : 'scaleY(0)' }}
            />
          </div>

          <ol className="space-y-12">
            {EXPERIENCE_ITEMS.map((item) => (
              <li
                key={item.id}
                className="relative grid grid-cols-1 md:grid-cols-[172px_1fr] gap-2 md:gap-10 items-start"
              >
                {/* DATE COLUMN */}
                <div className="md:text-right pt-0.5">
                  <time
                    dateTime={item.dateTime}
                    className={`font-mono text-xs leading-snug ${
                      item.isLatest
                        ? 'text-accent dark:text-[#E0526B] font-medium'
                        : 'text-t2'
                    }`}
                  >
                    {item.period}
                  </time>
                </div>

                {/* DOT ON LINE */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-6 md:left-[183px] top-1.5 w-3 h-3 rounded-full border-2 border-bg-base ${
                    item.isLatest
                      ? 'bg-accent ring-4 ring-accent-dim'
                      : 'bg-border-mid'
                  }`}
                />

                {/* ROLE DETAILS */}
                <div className="min-w-0">
                  <h3
                    className={`font-head font-bold text-xl leading-snug ${
                      item.isLatest ? 'text-t1' : 'text-t1/90'
                    }`}
                  >
                    {item.role}
                  </h3>
                  <p className="font-body text-sm text-t2 mt-0.5 mb-3.5">
                    {item.company} · {item.location}
                  </p>

                  <ul className="space-y-2 max-w-[65ch] mb-4">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="font-body text-[15px] text-t2 leading-relaxed flex items-start gap-2.5"
                      >
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-border-mid mt-2 flex-shrink-0"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <ul
                    aria-label={`${item.company} technologies`}
                    className="flex flex-wrap gap-1.5"
                  >
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="font-mono text-[11px] text-t2 bg-bg-card border border-border-base rounded px-2.5 py-0.5"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default Experience
