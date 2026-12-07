import { useEffect, useRef, useState } from 'react'
import {
  SiPython,
  SiPytorch,
  SiTensorflow,
  SiKeras,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiHuggingface,
  SiLangchain,
  SiFastapi,
  SiFlask,
  SiMysql,
  SiJavascript,
  SiDocker,
  SiKubernetes,
  SiGit,
  SiGithub,
} from 'react-icons/si'
import api from '../utils/api'

const STAGE_DELAYS_MS = [0, 260, 520, 780]

const STAGES = [
  {
    id: 'models-and-data',
    title: 'Models and data',
    subtitle: 'Train and fine-tune models',
    matchCategories: ['ML', 'ML / DL', 'ML & Languages', 'Languages & Core'],
    skills: [
      { name: 'Python', iconKey: 'python' },
      { name: 'PyTorch', iconKey: 'pytorch' },
      { name: 'TensorFlow', iconKey: 'tensorflow' },
      { name: 'Keras', iconKey: 'keras' },
      { name: 'Scikit-learn', iconKey: 'scikitlearn' },
      { name: 'Pandas', iconKey: 'pandas' },
      { name: 'NumPy', iconKey: 'numpy' },
      {
        name: 'Hugging Face Transformers',
        iconKey: 'huggingface',
        usedIn: 'LLM fine-tuning (final year project, DevVibe)',
      },
    ],
  },
  {
    id: 'agents-and-retrieval',
    title: 'Agents and retrieval',
    subtitle: 'Connect models to documents and tools',
    matchCategories: ['Generative AI', 'Generative / Agentic AI'],
    skills: [
      { name: 'LangChain', iconKey: 'langchain', usedIn: 'CodeGenius AI' },
      { name: 'LangGraph', iconKey: 'langgraph' },
      {
        name: 'RAG',
        iconKey: 'rag',
        usedIn: 'AI Writing Co-Pilot (hybrid search over 710 chunks)',
      },
      { name: 'FAISS', iconKey: 'faiss', usedIn: 'RAG chatbots at DevVibe' },
      {
        name: 'Pinecone',
        iconKey: 'pinecone',
        usedIn: 'RAG chatbots at DevVibe',
      },
      { name: 'N8N', iconKey: 'n8n' },
    ],
  },
  {
    id: 'serving',
    title: 'Serving',
    subtitle: 'Expose pipelines as reliable APIs',
    matchCategories: ['Backend', 'Backend & APIs', 'Databases & Systems'],
    skills: [
      {
        name: 'FastAPI',
        iconKey: 'fastapi',
        usedIn: 'AI pipelines at DevVibe',
      },
      { name: 'Flask', iconKey: 'flask' },
      { name: 'REST APIs', iconKey: 'rest' },
      { name: 'SQL', iconKey: 'sql' },
      { name: 'MySQL', iconKey: 'mysql' },
      { name: 'Oracle', iconKey: 'oracle' },
      { name: 'JavaScript', iconKey: 'javascript' },
    ],
  },
  {
    id: 'ship-and-run',
    title: 'Ship and run',
    subtitle: 'Deploy and keep systems running',
    matchCategories: ['Cloud & DevOps'],
    skills: [
      {
        name: 'AWS (EC2, S3)',
        iconKey: 'aws',
        usedIn: 'CodeGenius AI deployment',
      },
      { name: 'Docker', iconKey: 'docker', usedIn: 'CodeGenius AI deployment' },
      { name: 'Kubernetes', iconKey: 'kubernetes' },
      {
        name: 'CI/CD Pipelines',
        iconKey: 'cicd',
        usedIn: 'CodeGenius AI deployment',
      },
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
    ],
  },
]

const ALSO_STRONG_IN = [
  'C++',
  'Scalable Architecture',
  'Microservices',
  'Distributed Systems',
  'API Design',
  'Load Balancing',
  'Caching',
  'Problem solving',
]

const SI_ICONS = {
  python: SiPython,
  pytorch: SiPytorch,
  tensorflow: SiTensorflow,
  keras: SiKeras,
  scikitlearn: SiScikitlearn,
  pandas: SiPandas,
  numpy: SiNumpy,
  huggingface: SiHuggingface,
  langchain: SiLangchain,
  fastapi: SiFastapi,
  flask: SiFlask,
  mysql: SiMysql,
  javascript: SiJavascript,
  docker: SiDocker,
  kubernetes: SiKubernetes,
  git: SiGit,
  github: SiGithub,
}

const MONOGRAMS = {
  faiss: 'F',
  pinecone: 'P',
  n8n: 'n8',
  oracle: 'O',
}

function CustomSvgIcon({ iconKey }) {
  const shared = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  }

  switch (iconKey) {
    case 'langgraph':
      return (
        <svg {...shared}>
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="18" cy="6" r="2.5" />
          <circle cx="12" cy="18" r="2.5" />
          <path d="M8.5 6h7M7.2 8.2l3.6 7.6M16.8 8.2l-3.6 7.6" />
        </svg>
      )
    case 'rag':
      return (
        <svg {...shared}>
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
          <path d="M14 3v5h5" />
          <circle cx="11.5" cy="14.5" r="2.5" />
          <path d="M13.5 16.5L16 19" />
        </svg>
      )
    case 'rest':
      return (
        <svg {...shared}>
          <path d="M8 4C6.5 4 6 5 6 6.5V9c0 1.5-1 2.5-2 3 1 .5 2 1.5 2 3v2.5C6 19 6.5 20 8 20" />
          <path d="M16 4c1.5 0 2 1 2 2.5V9c0 1.5 1 2.5 2 3-1 .5-2 1.5-2 3v2.5c0 1.5-.5 2.5-2 2.5" />
        </svg>
      )
    case 'sql':
      return (
        <svg {...shared}>
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
          <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
        </svg>
      )
    case 'aws':
      return (
        <svg {...shared}>
          <path d="M6.5 16.5h11a3.5 3.5 0 0 0 .4-6.98A5 5 0 0 0 8.2 8.2 4 4 0 0 0 6.5 16.5z" />
          <path d="M8 19.5c2.5 1.2 5.5 1.2 8 0" />
        </svg>
      )
    case 'cicd':
      return (
        <svg {...shared}>
          <path d="M4 12a8 8 0 0 1 13.66-5.66L20 8.5" />
          <path d="M20 4v4.5h-4.5" />
          <path d="M20 12a8 8 0 0 1-13.66 5.66L4 15.5" />
          <path d="M4 20v-4.5h4.5" />
        </svg>
      )
    default:
      return null
  }
}

function SkillLogo({ iconKey, name }) {
  const IconComponent = SI_ICONS[iconKey]
  if (IconComponent) {
    return (
      <IconComponent
        size={18}
        aria-hidden="true"
        className="flex-shrink-0 text-t3 transition-colors duration-150 group-hover/skill:text-accent group-focus-within/skill:text-accent dark:group-hover/skill:text-[#E0526B] dark:group-focus-within/skill:text-[#E0526B]"
      />
    )
  }

  if (MONOGRAMS[iconKey]) {
    return (
      <span
        aria-hidden="true"
        className="w-[18px] h-[18px] rounded border border-border-mid flex items-center justify-center font-mono text-[10px] font-medium leading-none flex-shrink-0 text-t3 transition-colors duration-150 group-hover/skill:text-accent group-hover/skill:border-accent/50 group-focus-within/skill:text-accent group-focus-within/skill:border-accent/50 dark:group-hover/skill:text-[#E0526B] dark:group-focus-within/skill:text-[#E0526B]"
      >
        {MONOGRAMS[iconKey]}
      </span>
    )
  }

  const customSvg = <CustomSvgIcon iconKey={iconKey} />
  if (
    iconKey === 'langgraph' ||
    iconKey === 'rag' ||
    iconKey === 'rest' ||
    iconKey === 'sql' ||
    iconKey === 'aws' ||
    iconKey === 'cicd'
  ) {
    return (
      <span
        aria-hidden="true"
        className="w-[18px] h-[18px] flex items-center justify-center flex-shrink-0 text-t3 transition-colors duration-150 group-hover/skill:text-accent group-focus-within/skill:text-accent dark:group-hover/skill:text-[#E0526B] dark:group-focus-within/skill:text-[#E0526B]"
      >
        {customSvg}
      </span>
    )
  }

  return (
    <span
      aria-hidden="true"
      className="w-[18px] h-[18px] rounded border border-border-mid flex items-center justify-center font-mono text-[10px] font-medium leading-none flex-shrink-0 text-t3"
    >
      {name.charAt(0).toUpperCase()}
    </span>
  )
}

function Skills() {
  const sectionRef = useRef(null)
  const [inView, setInView] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches
    }
    return false
  })
  const [inspectedSkill, setInspectedSkill] = useState(null)
  const [apiSkills, setApiSkills] = useState(null)

  useEffect(() => {
    api
      .get('/api/skills')
      .then((res) => {
        if (res.data.success && res.data.data.length > 0) {
          setApiSkills(res.data.data)
        }
      })
      .catch(() => { })
  }, [])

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
      { threshold: 0.15 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [inView])

  const getStageSkills = (stage) => {
    if (!apiSkills) return stage.skills
    const matched = apiSkills.filter((s) =>
      stage.matchCategories.includes(s.category)
    )
    if (matched.length === 0) return stage.skills

    const knownMap = new Map(
      stage.skills.map((item) => [item.name.toLowerCase(), item])
    )
    return matched.map((dbSkill) => {
      const known = knownMap.get(dbSkill.name.toLowerCase())
      return (
        known || {
          name: dbSkill.name,
          iconKey: dbSkill.name.toLowerCase().replace(/[^a-z0-9]/g, ''),
        }
      )
    })
  }

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 px-6 md:px-10 bg-bg-base border-t border-border-base overflow-hidden"
    >
      {/* SINGLE SOFT AMBIENT GLOW BEHIND SECTION */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[640px] h-[340px] rounded-full opacity-50 dark:opacity-90"
        style={{
          background:
            'radial-gradient(ellipse, var(--accent-dim) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* HEADING */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4 text-left">
          <div className="max-w-xl">
            <h2
              className="font-head font-bold text-t1 tracking-tight mb-2.5"
              style={{ fontSize: 'clamp(28px, 3vw, 40px)' }}
            >
              The stack I ship with
            </h2>
            <p className="font-body text-[15px] text-t2 leading-relaxed">
              From training a model to running it on AWS.
            </p>
          </div>

          {/* LIVE PIPELINE CONTEXT BAR (ZERO LAYOUT SHIFT) */}
          <div
            aria-live="polite"
            className="min-h-[36px] flex items-center px-3.5 py-2 rounded-lg bg-bg-card border border-border-base font-mono text-xs text-t2 md:max-w-sm"
          >
            {inspectedSkill ? (
              <span className="truncate">
                <span className="text-accent dark:text-[#E0526B] font-medium">
                  {inspectedSkill.name}
                </span>
                <span className="mx-2 text-t3">→</span>
                <span className="text-t1">{inspectedSkill.usedIn}</span>
              </span>
            ) : (
              <span className="text-t3">
                Hover or focus a marked skill to see where I used it
              </span>
            )}
          </div>
        </div>

        {/* 4-STAGE AI PIPELINE */}
        <div className="relative">
          {/* DESKTOP HORIZONTAL CONNECTING LINE */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[11px] left-6 right-6 h-[1.5px] bg-border-base"
          >
            <div
              className="h-full bg-accent origin-left transition-transform duration-[1100ms] ease-out motion-reduce:transition-none"
              style={{ transform: inView ? 'scaleX(1)' : 'scaleX(0)' }}
            />
          </div>

          {/* MOBILE VERTICAL CONNECTING LINE */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-3 bottom-3 left-[7px] w-[1.5px] bg-border-base"
          >
            <div
              className="w-full h-full bg-accent origin-top transition-transform duration-[1100ms] ease-out motion-reduce:transition-none"
              style={{ transform: inView ? 'scaleY(1)' : 'scaleY(0)' }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-5">
            {STAGES.map((stage, index) => {
              const stageSkills = getStageSkills(stage)
              const delay = `${STAGE_DELAYS_MS[index]}ms`

              return (
                <article
                  key={stage.id}
                  className="relative pl-7 lg:pl-0 lg:pt-8"
                >
                  {/* STAGE DOT ON CONNECTING LINE */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-2 lg:top-[5px] lg:left-6 w-3.5 h-3.5 rounded-full border-2 border-bg-base transition-all duration-500 motion-reduce:transition-none ${inView
                      ? 'bg-accent ring-4 ring-accent-dim'
                      : 'bg-border-mid ring-0'
                      }`}
                    style={{ transitionDelay: inView ? delay : '0ms' }}
                  />

                  {/* ARCHITECTURAL STAGE CONTAINER */}
                  <div
                    className={`h-full rounded-xl bg-bg-card border transition-colors duration-500 motion-reduce:transition-none p-5 ${inView ? 'border-border-mid' : 'border-border-base'
                      }`}
                    style={{ transitionDelay: inView ? delay : '0ms' }}
                  >
                    {/* STAGE HEADER */}
                    <div
                      className="pb-3.5 mb-3 border-b border-border-base transition-opacity duration-500 motion-reduce:transition-none"
                      style={{
                        opacity: inView ? 1 : 0.45,
                        transitionDelay: inView ? delay : '0ms',
                      }}
                    >
                      <h3 className="font-head font-bold text-base text-t1 leading-snug">
                        {stage.title}
                      </h3>
                      <p className="font-body text-xs text-t3 mt-0.5">
                        {stage.subtitle}
                      </p>
                    </div>

                    {/* SKILL LIST */}
                    <ul className="space-y-1">
                      {stageSkills.map((skill) => {
                        const hasCaption = Boolean(skill.usedIn)
                        const isInspected =
                          inspectedSkill?.name === skill.name &&
                          inspectedSkill?.usedIn === skill.usedIn

                        return (
                          <li key={skill.name}>
                            {hasCaption ? (
                              <button
                                type="button"
                                onMouseEnter={() =>
                                  setInspectedSkill({
                                    name: skill.name,
                                    usedIn: skill.usedIn,
                                  })
                                }
                                onMouseLeave={() =>
                                  setInspectedSkill((prev) =>
                                    prev?.name === skill.name ? null : prev
                                  )
                                }
                                onFocus={() =>
                                  setInspectedSkill({
                                    name: skill.name,
                                    usedIn: skill.usedIn,
                                  })
                                }
                                onBlur={() =>
                                  setInspectedSkill((prev) =>
                                    prev?.name === skill.name ? null : prev
                                  )
                                }
                                onClick={() =>
                                  setInspectedSkill((prev) =>
                                    prev?.name === skill.name
                                      ? null
                                      : {
                                        name: skill.name,
                                        usedIn: skill.usedIn,
                                      }
                                  )
                                }
                                className={`group/skill w-full flex items-center justify-between gap-2.5 py-2 px-2.5 -mx-1 rounded-lg text-left font-body text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${isInspected
                                  ? 'bg-accent-dim text-t1'
                                  : 'text-t2 hover:bg-bg-alt hover:text-t1 focus-visible:bg-bg-alt focus-visible:text-t1'
                                  }`}
                              >
                                <span className="flex items-center gap-2.5 min-w-0">
                                  <SkillLogo
                                    iconKey={skill.iconKey}
                                    name={skill.name}
                                  />
                                  <span className="truncate">{skill.name}</span>
                                </span>
                                <span
                                  aria-hidden="true"
                                  className={`w-1.5 h-1.5 rounded-full flex-shrink-0 transition-colors ${isInspected
                                    ? 'bg-accent'
                                    : 'bg-accent/45 group-hover/skill:bg-accent group-focus-within/skill:bg-accent'
                                    }`}
                                />
                              </button>
                            ) : (
                              <div className="group/skill flex items-center gap-2.5 py-2 px-2.5 -mx-1 rounded-lg font-body text-sm text-t2 hover:bg-bg-alt hover:text-t1 transition-colors duration-150">
                                <SkillLogo
                                  iconKey={skill.iconKey}
                                  name={skill.name}
                                />
                                <span className="truncate">{skill.name}</span>
                              </div>
                            )}
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                </article>
              )
            })}
          </div>
        </div>

        {/* SECONDARY STRIP — C++, SYSTEM DESIGN & PROBLEM SOLVING */}
        <div className="mt-10 rounded-xl bg-bg-card/70 border border-border-base px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
          <span className="font-head text-sm font-semibold text-t1 flex-shrink-0">
            Also strong in
          </span>
          <ul className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-body text-sm text-t2">
            {ALSO_STRONG_IN.map((topic, i) => (
              <li key={topic} className="flex items-center gap-3">
                <span>{topic}</span>
                {i < ALSO_STRONG_IN.length - 1 && (
                  <span aria-hidden="true" className="text-t3 opacity-50">
                    ·
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Skills
