import { motion } from 'framer-motion'
import { useSound } from '../hooks/useSound'

const TECH_TAGS = ['Python', 'FastAPI', 'LangChain', 'AWS']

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

function Hero() {
  const { play } = useSound()

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.08 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] },
    },
  }

  return (
    <section className="relative px-6 md:px-10 pt-8 pb-16 lg:pt-12 lg:pb-20 bg-bg-base overflow-hidden">
      {/* SINGLE SOFT AMBIENT GLOW */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 w-[520px] h-[320px] rounded-full opacity-45 dark:opacity-85"
        style={{
          background:
            'radial-gradient(ellipse, var(--accent-dim) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-[1.18fr_0.82fr] gap-12 lg:gap-14 items-center">
        <motion.div
          className="text-left min-w-0"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* LEVEL 1 — IDENTITY */}
          <motion.div variants={itemVariants} className="mb-8">
            <h1
              className="font-head font-extrabold tracking-tight text-t1 leading-[0.98] mb-3"
              style={{ fontSize: 'clamp(2.85rem, 6.2vw, 5.75rem)' }}
            >
              Hanzla Zafar
            </h1>
            <p className="font-head font-medium text-base sm:text-lg text-t2 flex flex-wrap items-center gap-3">
              <span>Software Engineer</span>
              <span
                aria-hidden="true"
                className="w-[1.5px] h-4 bg-accent inline-block flex-shrink-0"
              />
              <span>AI Engineer</span>
            </p>
          </motion.div>

          {/* LEVEL 2 — POSITIONING */}
          <motion.div variants={itemVariants} className="mb-8 space-y-3.5">
            <h2
              className="font-head font-bold leading-[1.2] tracking-tight max-w-[26ch]"
              style={{
                fontSize: 'clamp(1.375rem, 2.2vw, 1.875rem)',
                textWrap: 'balance',
              }}
            >
              <span className="text-t1 block">I build AI that ships.</span>
              <span className="text-accent dark:text-[#E0526B] block mt-0.5">
                RAG, agents &amp; cloud-deployed LLM apps.
              </span>
            </h2>

            <p
              className="font-body text-[15px] text-t2 leading-relaxed max-w-[54ch]"
              style={{ textWrap: 'balance' }}
            >
              I take language models from prototype to a live API: document
              chatbots, multi-agent tools, and fine-tuned models running on AWS.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              {TECH_TAGS.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[11px] text-t2 bg-bg-card border border-border-base rounded px-2.5 py-0.5"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* LEVEL 3 — ACTIONS & PROOF */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                onClick={() => play('pop')}
                className="h-11 px-6 bg-accent hover:bg-accent-hover text-white text-sm font-semibold rounded-lg transition-colors duration-200 inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 dark:focus-visible:ring-offset-bg-base"
              >
                <span>View my projects</span>
                <ArrowRightIcon />
              </a>

              <a
                href="/resume.pdf"
                download
                onClick={() => play('pop')}
                className="h-11 px-6 bg-transparent border border-border-mid hover:border-accent text-t1 text-sm font-semibold rounded-lg transition-colors duration-200 inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 dark:focus-visible:ring-offset-bg-base"
              >
                <DownloadIcon />
                <span>Download resume</span>
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT COLUMN — STUDIO PORTRAIT */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          className="relative flex justify-center lg:justify-end"
        >
          <div className="w-full max-w-[340px] aspect-square rounded-full overflow-hidden border border-border-mid ring-4 ring-accent-dim bg-bg-card">
            <img
              src="/hanzla.jpg"
              alt="Hanzla Zafar"
              width={340}
              height={340}
              className="w-full h-full object-cover object-top"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
