'use client'

import { MotionConfig, motion } from 'framer-motion'
import { ExternalLink, Mail, Phone } from 'lucide-react'

const technicalCore = [
  { label: 'Frontend', items: ['Next.js (primary)', 'React Native', 'React', 'Angular', 'Vue'] },
  { label: 'UI frameworks', items: ['Material UI', 'Ant Design', 'Tailwind'] },
  { label: 'Design systems', items: ['Figma'] },
  { label: 'Backend', items: ['Express', 'Node.js', 'Python'] },
  { label: 'Database', items: ['PostgreSQL', 'MongoDB', 'Supabase', 'Firebase'] },
  {
    label: 'Testing',
    items: ['Postman', 'Vitest', 'Jest', 'React Testing Library', 'Cypress', 'Playwright', 'Storybook'],
  },
  { label: 'Infrastructure', items: ['GCP', 'Kubernetes', 'Custom GitHub Actions automation'] },
]

const exams = [
  'Grade 6 national exam',
  'Grade 8 national exam',
  'Grade 12 national exam',
  'University exit exam',
]

const reveal = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6, ease: 'easeOut' },
} as const

export default function About() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="about"
        aria-labelledby="about-heading"
        className="bg-slate-50 px-6 py-24 text-slate-900 dark:bg-slate-950 dark:text-slate-100 md:px-12 md:py-32"
      >
        <div className="mx-auto max-w-6xl">
          {/* Introduction */}
          <motion.div {...reveal} className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
            <h2
              id="about-heading"
              className="text-4xl font-semibold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl"
            >
              Building dependable digital products with modern JavaScript.
            </h2>

            <div className="space-y-5 text-lg leading-8 text-slate-600 dark:text-slate-400 lg:pt-2">
              <p className="text-slate-900 dark:text-slate-100">
                With 4+ years of experience, I specialize in the modern JavaScript ecosystem,
                working mainly in TypeScript. I bridge the gap between frontend fluidity and
                backend stability.
              </p>
              <p>
                I&apos;m detail-oriented and prioritize clean code, automated testing, and seamless
                deployment. I thrive where high-quality engineering and streamlined DevOps are
                valued.
              </p>
            </div>
          </motion.div>

          {/* Eyabtech */}
          <motion.div
            {...reveal}
            className="mt-20 grid overflow-hidden rounded-3xl bg-blue-950 text-white ring-1 ring-white/10 lg:grid-cols-[1.2fr_0.8fr]"
          >
            <div className="p-8 md:p-12">
              <h3 className="text-3xl font-semibold tracking-tight">Eyabtech</h3>
              <p className="mt-2 text-amber-300">Co-founded with my friend Abdusomed</p>
              <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
                I&apos;m the founder of the Eyabtech companies. Through our education platform, we
                help students pass their exams with realistic, timed practice.
              </p>
              <p className="mt-4 max-w-xl leading-7 text-blue-200">
                It offers thousands of past-paper questions across dozens of departments, with
                instant scoring, clear feedback on mistakes, and mobile-friendly sessions that fit
                around a student&apos;s day. Our goal is to build the confidence and pacing skills
                students need on exam day.
              </p>
              <a
                href="https://eyabtech.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/20 px-4 py-3 text-center text-sm font-semibold text-white transition hover:border-amber-300 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:ring-offset-2 focus:ring-offset-blue-950 sm:w-auto"
              >
                Visit the official Eyabtech website
                <ExternalLink aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>

            <div className="border-t border-white/10 bg-white/5 p-8 md:p-12 lg:border-l lg:border-t-0">
              <h4 className="font-medium text-blue-200">Exams we prepare students for</h4>
              <ul className="mt-4 divide-y divide-white/10">
                {exams.map((exam) => (
                  <li key={exam} className="flex items-center gap-4 py-4">
                    {/* Filled answer-sheet bubble */}
                    <span
                      aria-hidden="true"
                      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-amber-300"
                    >
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                    </span>
                    <span className="text-lg">{exam}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Technical core */}
          <motion.div {...reveal} className="mt-24 grid gap-8 lg:grid-cols-[0.6fr_1.4fr] lg:gap-16">
            <h3 className="text-3xl font-semibold tracking-tight">Technical core</h3>
            <dl className="border-b border-slate-200 dark:border-slate-800">
              {technicalCore.map((category) => (
                <div
                  key={category.label}
                  className="grid gap-3 border-t border-slate-200 py-5 dark:border-slate-800 sm:grid-cols-[11rem_1fr]"
                >
                  <dt className="pt-1 font-semibold">{category.label}</dt>
                  <dd>
                    <ul className="flex flex-wrap gap-2">
                      {category.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-md border border-slate-200 bg-white px-3 py-1 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Contact */}
          <motion.div
            {...reveal}
            className="mt-24 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between"
          >
            <p className="text-2xl font-semibold tracking-tight md:text-3xl">
              Available for thoughtful engineering work.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="mailto:eyobabebe721@gmail.com"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-3 font-medium text-white transition-colors hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:w-auto"
              >
                <Mail aria-hidden="true" className="h-5 w-5" />
                eyobabebe721@gmail.com
              </a>
              <a
                href="tel:+251948837169"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 px-5 py-3 font-medium transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:hover:bg-slate-900 sm:w-auto"
              >
                <Phone aria-hidden="true" className="h-5 w-5" />
                +251 948 83 71 69
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}