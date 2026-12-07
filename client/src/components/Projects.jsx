import { useEffect, useRef, useState } from 'react'
import api from '../utils/api'
import { useSound } from '../hooks/useSound'

const PROJECTS = [
  {
    _id: '1',
    title: 'Decoding Leadership: LLM-based analysis of political speeches',
    label: 'Final Year Project, UET Taxila',
    dates: 'Sep 2025 – Jun 2026',
    description:
      'Built a rhetoric intelligence platform that transcribes political speeches offline with Vosk, runs concurrent analysis across fine-tuned LLMs—LLaMA 3.2 3B (sentiment & agendas), Gemma 3 4B (promises & achievements), and Qwen 2.5 3B (summaries)—streams live results via SSE, and synthesizes a unified report with GPT-4.1-nano.',
    flow: [
      'Speech audio / text',
      'Offline Vosk STT',
      'Fine-tuned LLaMA, Gemma & Qwen',
      'SSE + GPT synthesis',
    ],
    techStack: [
      'Python',
      'FastAPI',
      'Vosk',
      'LLM fine-tuning',
      'LLaMA 3.2',
      'Gemma 3',
      'Qwen 2.5',
      'GPT-4.1-nano',
      'React',
      'SSE',
    ],
    githubUrl:
      'https://github.com/Hanzlazafar1/Decoding-Leadership-Multidimensional-Analysis-of-Political-Speeche',
    liveUrl: '',
    featured: true,
    order: 0,
  },
  {
    _id: '2',
    title: 'CodeGenius AI: multi-agent software engineering assistant',
    label: '',
    dates: 'Apr 2026',
    description:
      'Production-grade multi-agent platform orchestrating specialized Algorithm Generator, Code Explainer, Bug Analyzer, and SRS Extractor agents via LangGraph and FastAPI over Meta LLaMA 3 (70B / 8B) on Groq. Served through a React + Nginx frontend and deployed to AWS EC2 with Docker Compose and GitHub Actions CI/CD.',
    flow: [
      'React (Nginx)',
      'FastAPI router',
      'LangGraph 4-agent core',
      'Groq LLaMA 3 (70B/8B)',
    ],
    techStack: [
      'LangGraph',
      'Groq LLaMA 3',
      'FastAPI',
      'React',
      'Nginx',
      'Docker',
      'AWS EC2',
      'GitHub Actions',
    ],
    githubUrl: 'https://github.com/Hanzlazafar1/CodeGenius-AI',
    liveUrl: '',
    featured: false,
    order: 1,
  },
  {
    _id: '3',
    title: 'AI Writing Co-Pilot: RAG teaching assistant for K-12 teachers',
    label: '',
    dates: 'Sep 2026',
    description:
      "Turns a teacher's question into a classroom-ready four-step lesson script, grounded only in a publisher's writing methodology. Uses hybrid search (semantic plus keyword, rank-fused) over 710 knowledge chunks, with an LLM judge and a repair loop to keep answers faithful to the source.",
    flow: [
      'Teacher question',
      'Hybrid search (710 chunks)',
      'Four-step lesson script',
      'LLM judge and repair',
    ],
    techStack: ['Python', 'RAG', 'hybrid search', 'LLM judge'],
    githubUrl: 'https://github.com/Hanzlazafar1/AI-Teaching-Copilot',
    liveUrl: '',
    featured: false,
    order: 2,
  },
]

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

function ExternalArrowIcon() {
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
      <path d="M7 17L17 7" />
      <path d="M7 7h10v10" />
    </svg>
  )
}

function PipelineFlow({ flow, inView }) {
  if (!flow?.length) return null

  return (
    <div className="mt-3 p-4 rounded-xl bg-bg-card/70 border border-border-base group-hover/row:border-border-mid group-focus-within/row:border-border-mid transition-colors duration-200">
      <div className="flex items-center justify-between gap-2 mb-3.5">
        <span className="font-mono text-[11px] text-t2">Architecture flow</span>
        <span
          aria-hidden="true"
          className="font-mono text-[10px] text-t3 hidden sm:inline"
        >
          pipeline
        </span>
      </div>

      {/* DESKTOP / TABLET HORIZONTAL PIPELINE */}
      <ol className="hidden sm:flex items-stretch gap-0">
        {flow.map((step, index) => {
          const isLast = index === flow.length - 1
          return (
            <li
              key={step}
              className="flex-1 min-w-0 flex items-center"
            >
              {/* STEP NODE */}
              <div
                className={`w-full h-full px-3 py-2.5 rounded-lg border bg-bg-alt/80 transition-colors duration-300 motion-reduce:transition-none flex items-center ${inView
                  ? 'border-border-mid group-hover/row:border-accent/50 group-focus-within/row:border-accent/50'
                  : 'border-border-base'
                  }`}
                style={{ transitionDelay: inView ? `${index * 150}ms` : '0ms' }}
              >
                <span className="font-mono text-xs text-t1 leading-snug break-words">
                  {step}
                </span>
              </div>

              {/* CONNECTOR LINE + ARROWHEAD */}
              {!isLast && (
                <div
                  aria-hidden="true"
                  className="flex items-center w-6 lg:w-8 flex-shrink-0 px-1"
                >
                  <div className="relative w-full h-[1.5px] bg-border-mid overflow-hidden">
                    <div
                      className="h-full bg-accent origin-left transition-transform duration-500 ease-out motion-reduce:transition-none"
                      style={{
                        transform: inView ? 'scaleX(1)' : 'scaleX(0)',
                        transitionDelay: inView ? `${index * 150 + 80}ms` : '0ms',
                      }}
                    />
                  </div>
                  <svg
                    width="8"
                    height="8"
                    viewBox="0 0 8 8"
                    fill="none"
                    className={`flex-shrink-0 -ml-0.5 transition-colors duration-300 motion-reduce:transition-none ${inView
                      ? 'text-accent dark:text-[#E0526B]'
                      : 'text-border-mid'
                      }`}
                    style={{
                      transitionDelay: inView ? `${index * 150 + 150}ms` : '0ms',
                    }}
                  >
                    <path
                      d="M2 1.5L5.5 4L2 6.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </li>
          )
        })}
      </ol>

      {/* MOBILE VERTICAL PIPELINE */}
      <div className="relative sm:hidden pl-5">
        <div
          aria-hidden="true"
          className="absolute top-3 bottom-3 left-[5px] w-[1.5px] bg-border-mid"
        >
          <div
            className="w-full h-full bg-accent origin-top transition-transform duration-700 ease-out motion-reduce:transition-none"
            style={{ transform: inView ? 'scaleY(1)' : 'scaleY(0)' }}
          />
        </div>

        <ol className="space-y-2.5">
          {flow.map((step, index) => (
            <li key={step} className="relative flex items-center">
              <span
                aria-hidden="true"
                className={`absolute -left-5 w-2.5 h-2.5 rounded-full border-2 border-bg-card transition-colors duration-300 motion-reduce:transition-none ${inView ? 'bg-accent ring-4 ring-accent-dim' : 'bg-border-mid'
                  }`}
                style={{ transitionDelay: inView ? `${index * 150}ms` : '0ms' }}
              />
              <div className="w-full px-3 py-2 rounded-lg border border-border-base bg-bg-alt/80 font-mono text-xs text-t1 leading-snug">
                {step}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

function ProjectRow({ project, isFlagship, onPlay }) {
  const rowRef = useRef(null)
  const [inView, setInView] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches
    }
    return false
  })

  useEffect(() => {
    if (inView) return
    const node = rowRef.current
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
      { threshold: 0.2 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [inView])

  const hasGithub = Boolean(project.githubUrl)

  return (
    <article
      ref={rowRef}
      className={`group/row border-t border-border-base grid grid-cols-1 lg:grid-cols-[200px_1fr_auto] gap-6 lg:gap-10 items-start transition-colors duration-200 ${isFlagship ? 'py-12' : 'py-9'
        }`}
    >
      {/* LEFT — REAL METADATA */}
      <div className="font-mono text-xs text-t2 space-y-1 pt-1">
        {project.dates && <div className="text-t1 font-medium">{project.dates}</div>}
        {project.label && <div>{project.label}</div>}
      </div>

      {/* MAIN COLUMN — TITLE, DESCRIPTION, STACK, PIPELINE FLOW */}
      <div className="space-y-4 min-w-0">
        <h3
          className={`font-head font-bold text-t1 tracking-tight leading-snug ${isFlagship ? 'text-2xl sm:text-[30px]' : 'text-xl sm:text-[24px]'
            }`}
        >
          {project.title}
        </h3>

        <p className="font-body text-[15px] text-t2 leading-relaxed max-w-[65ch]">
          {project.description}
        </p>

        {project.techStack?.length > 0 && (
          <ul
            aria-label={`${project.title} technology stack`}
            className="flex flex-wrap gap-1.5 pt-0.5"
          >
            {project.techStack.map((tech) => (
              <li
                key={tech}
                className="font-mono text-[11px] text-t2 bg-bg-card border border-border-base rounded px-2.5 py-0.5"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}

        <PipelineFlow flow={project.flow} inView={inView} />
      </div>

      {/* RIGHT / BOTTOM — ACTIONS */}
      {hasGithub && (
        <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 pt-1 lg:min-w-[168px]">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} on GitHub`}
            onClick={() => onPlay('pop')}
            className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-accent hover:bg-accent-hover text-white text-xs font-semibold rounded-lg transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 dark:focus-visible:ring-offset-bg-alt"
          >
            <GitHubIcon />
            View on GitHub
          </a>
        </div>
      )}
    </article>
  )
}

function Projects() {
  const [projects, setProjects] = useState(PROJECTS)
  const { play } = useSound()

  useEffect(() => {
    api
      .get('/api/projects')
      .then((res) => {
        if (res.data.success && res.data.data.length > 0) {
          setProjects(res.data.data)
        }
      })
      .catch(() => { })
  }, [])

  return (
    <section
      id="projects"
      className="relative py-24 px-6 md:px-10 bg-bg-alt border-t border-border-base overflow-hidden"
    >
      {/* SINGLE SOFT AMBIENT GLOW */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 w-[520px] h-[300px] rounded-full opacity-50 dark:opacity-90"
        style={{
          background:
            'radial-gradient(ellipse, var(--accent-dim) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="mb-10 max-w-xl text-left">
          <h2
            className="font-head font-bold text-t1 tracking-tight mb-2.5"
            style={{ fontSize: 'clamp(28px, 3vw, 40px)' }}
          >
            Projects I&apos;ve built and deployed
          </h2>
          <p className="font-body text-[15px] text-t2 leading-relaxed">
            AI systems from fine-tuning to production on AWS.
          </p>
        </div>

        <div className="border-b border-border-base">
          {projects.map((project, index) => (
            <ProjectRow
              key={project._id || project.title}
              project={project}
              isFlagship={index === 0 || Boolean(project.featured)}
              onPlay={play}
            />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="https://github.com/Hanzlazafar1"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Explore more projects on GitHub"
            onClick={() => play('pop')}
            className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg border border-border-mid bg-bg-card hover:border-accent text-sm font-medium text-t1 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 dark:focus-visible:ring-offset-bg-alt"
          >
            <GitHubIcon />
            <span>More projects on GitHub</span>
            <ExternalArrowIcon />
          </a>
        </div>
      </div>
    </section>
  )
}

export default Projects
