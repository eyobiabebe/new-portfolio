'use client'

import { useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { FaArrowUpRightFromSquare, FaGithub } from 'react-icons/fa6'
import Image from 'next/image'

interface Project {
  title: string
  description: string
  image: string
  link: string
  tech: string[]
  featured?: boolean
}

const projects: Project[] = [
  {
    title: 'Alefku Exam Studio',
    description:
      'An Ethiopian exam preparation platform where students practice past papers for Grade 6, Grade 8, Grade 12 and university exit exams, with timed test mode, instant scoring and detailed explanations on every question. It also includes an installable mobile experience and an agent referral program.',
    image: '/images/alefku.png',
    link: 'https://alefku.eyabtech.com/',
    tech: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Tailwind CSS'],
    featured: true,
  },
  {
    title: 'Tibeb Cultural Music Band',
    description:
      'A responsive website and secure admin dashboard for a traditional and contemporary Ethiopian music band. The owner can update content, upload optimized photos and manage the gallery and videos without code, and visitor messages arrive by email.',
    image: '/images/tibeb.png',
    link: 'https://tibebculturalband.com/',
    tech: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Tailwind CSS'],
    featured: true,
  },
  {
    title: 'Takeover Mobile',
    description:
      'A web and mobile rental platform that connects landlords with verified renters in their area, saving both time and money.',
    image: '/images/takeover.png',
    link: 'https://www.takeovermobile.com/',
    tech: ['PostgreSQL', 'Express.js', 'React', 'Node.js', 'Framer Motion', 'Stripe'],
  },
  {
    title: 'Modeling platform',
    description:
      'Showcases models, portfolios and photoshoots, so users can explore talent, discover programs and connect with agencies.',
    image: '/images/modeling.png',
    link: 'https://zolamodeling.com/',
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Framer Motion'],
  },
  {
    title: 'Online auction system',
    description:
      'Users post projects, place bids and manage offers in real time. It connects clients and freelancers through a transparent auction workflow with secure authentication.',
    image: '/images/bid1.jpg',
    link: 'https://github.com/abducodespro/bidding-project.git',
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Framer Motion'],
  },
  {
    title: 'User management system',
    description:
      'Administrators create, view, update and delete user accounts, with secure authentication and role-based access control.',
    image: '/images/userman.jpeg',
    link: 'https://github.com/eyobiabebe/crud-user-management.git',
    tech: ['React', 'Tailwind CSS', 'MongoDB', 'Framer Motion', 'Stripe'],
  },
]

const filters = ['All', 'Live sites', 'Source code'] as const
type Filter = (typeof filters)[number]

const isCode = (project: Project) => new URL(project.link).hostname === 'github.com'

const matches = (project: Project, filter: Filter) =>
  filter === 'All' || (filter === 'Source code') === isCode(project)

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600'

function Preview({ project, sizes }: { project: Project; sizes: string }) {
  const address = isCode(project) ? 'github.com' : new URL(project.link).hostname.replace('www.', '')

  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={-1}
      aria-hidden="true"
      className="block overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10 dark:border-slate-700 dark:bg-slate-800 dark:shadow-black/40"
    >
      {/* Browser bar showing where the project lives */}
      <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-2.5 dark:border-slate-700">
        <div className="flex gap-1.5">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
          ))}
        </div>
        <span className="truncate text-xs text-slate-500 dark:text-slate-400">{address}</span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-900">
        <Image
          src={project.image}
          alt=""
          fill
          sizes={sizes}
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </div>
    </a>
  )
}

function Details({ project }: { project: Project }) {
  const code = isCode(project)
  const Icon = code ? FaGithub : FaArrowUpRightFromSquare

  return (
    <>
      <ul aria-label="Technologies" className="flex flex-wrap gap-2">
        {project.tech.map((item) => (
          <li
            key={item}
            className="rounded-md border border-slate-200 px-2.5 py-1 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-300"
          >
            {item}
          </li>
        ))}
      </ul>
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${code ? 'View code' : 'Visit site'}: ${project.title}`}
        className={`mt-6 inline-flex items-center gap-2 self-start rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-800 ${focusRing}`}
      >
        {code ? 'View code' : 'Visit site'}
        <Icon aria-hidden="true" className="h-3.5 w-3.5" />
      </a>
    </>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>('All')
  const visible = projects.filter((project) => matches(project, filter))
  const featured = visible.filter((project) => project.featured)
  const others = visible.filter((project) => !project.featured)

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="projects"
        aria-labelledby="projects-title"
        className="bg-white px-6 py-24 text-slate-900 dark:bg-slate-900 dark:text-slate-100 md:px-12 md:py-32"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 id="projects-title" className="text-4xl font-semibold tracking-tight md:text-5xl">
                Selected work
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-400">
                Projects spanning education, entertainment, property and business management.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter projects"
              className="flex w-full flex-col self-start rounded-xl bg-slate-100 p-1 dark:bg-slate-800 sm:w-auto sm:flex-row lg:self-auto"
            >
              {filters.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={filter === option}
                  onClick={() => setFilter(option)}
                  className={`relative rounded-lg px-4 py-2 text-sm font-medium ${focusRing} ${
                    filter === option ? 'text-white' : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {filter === option && (
                    <motion.span
                      layoutId="project-filter"
                      className="absolute inset-0 rounded-lg bg-blue-950 dark:bg-blue-700"
                      transition={{ type: 'spring', duration: 0.4, bounce: 0.15 }}
                    />
                  )}
                  <span className="relative">
                    {option} ({projects.filter((project) => matches(project, option)).length})
                  </span>
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {featured.length > 0 && (
                <div className="mt-16 space-y-20">
                  {featured.map((project, index) => (
                    <article
                      key={project.title}
                      className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
                    >
                      <div className={`lg:col-span-7 ${index % 2 ? 'lg:order-2' : ''}`}>
                        <Preview project={project} sizes="(max-width: 1024px) 100vw, 660px" />
                      </div>
                      <div className="flex flex-col lg:col-span-5">
                        <h3 className="text-3xl font-semibold tracking-tight">{project.title}</h3>
                        <p className="mb-6 mt-4 leading-7 text-slate-600 dark:text-slate-400">
                          {project.description}
                        </p>
                        <Details project={project} />
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {others.length > 0 && (
                <div
                  className={
                    featured.length > 0
                      ? 'mt-24 border-t border-slate-200 pt-12 dark:border-slate-800'
                      : 'mt-16'
                  }
                >
                  {featured.length > 0 && (
                    <h3 className="mb-10 text-2xl font-semibold tracking-tight">More projects</h3>
                  )}
                  <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
                    {others.map((project) => (
                      <article key={project.title} className="group flex flex-col">
                        <Preview project={project} sizes="(max-width: 768px) 100vw, 550px" />
                        <h4 className="mt-6 text-xl font-semibold tracking-tight">{project.title}</h4>
                        <p className="mb-5 mt-2 flex-1 leading-7 text-slate-600 dark:text-slate-400">
                          {project.description}
                        </p>
                        <Details project={project} />
                      </article>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </MotionConfig>
  )
}