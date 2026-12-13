import React from 'react'
import { motion } from 'framer-motion'
import { FaArrowUpRightFromSquare } from 'react-icons/fa6'
import Image from 'next/image'

interface Project {
  title: string
  description: string
  image: string
  link: string
  tech: string[]
}

const projects: Project[] = [

 {
  title: 'Tibeb Cultural Music Band website and admin',
  description: 'A responsive website for a traditional and contemporary Ethiopian music band, with a secure admin dashboard. The owner can update content, upload optimized photos and manage gallery and videos without code, and visitors can send messages that arrive by email.',
  image: '/images/tibeb.png',
  link: 'https://tibebculturalband.com/',
  tech: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Tailwind CSS'],
},

{
  title: 'Alefku Exam Studio',
  description: 'Prepare smarter, not harder. Alefku is an Ethiopian exam preparation platform where students practice past papers for Grade 6, Grade 8, Grade 12 and university exit exams, with timed test mode, instant scoring and detailed explanations on every question. It also includes an installable mobile experience and an agent referral program.',
  image: '/images/alefku.png',
  link: 'https://alefku.eyabtech.com/',
 tech: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Tailwind CSS'],
},
  {
    title: 'takeover mobile web and app',
    description: 'Save money, save time, and connect with verified renters in your area. Takeover Mobile is a platform that connects landlords and tenants for hassle-free property rentals.',
    image: '/images/takeover.png',
    link: 'https://www.takeovermobile.com/',
    tech: ['Postgrsql', 'Express.js', 'React', 'Node.js', 'Framer Motion','stripe'],
  },
  {
    title: 'Modeling website',
    description: 'A modern modeling platform that showcases models, portfolios, and photoshoots, allowing users to explore talent, discover programs, and connect with agencies through a clean and interactive experience.',
    image: '/images/modeling.png',
    link: 'https://zolamodeling.com/',
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Framer Motion'],
  },
  {
    title: 'Online Auction System',
    description: 'An online bidding system that enables users to post projects, place bids, and manage offers in real time. It connects clients and freelancers through a transparent and efficient auction-based workflow with secure authentication and streamlined communication.',
    image: '/images/bid1.jpg',
    link: 'https://github.com/abducodespro/bidding-project.git',
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Framer Motion'],
  },

  {
    title: 'CRUD User Management System',
    description: 'A CRUD User Management System that allows administrators to create, view, update, and delete user accounts efficiently, with secure authentication, role-based access control, and an organized interface for managing user data.',
    image: '/images/userman.jpeg',
    link: 'https://github.com/eyobiabebe/crud-user-management.git',
    tech: ['React', 'Tailwind', 'MongoDB', 'Framer Motion', 'Stripe'],
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.55, ease: 'easeOut' },
  }),
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-white px-6 py-24 text-gray-900 dark:bg-gray-900 dark:text-white md:px-12"
      aria-labelledby="projects-title"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-5 border-b border-gray-200 pb-8 dark:border-gray-800 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
              Selected work
            </p>
            <h2
              id="projects-title"
              className="text-4xl font-bold tracking-tight md:text-5xl"
            >
              Projects built for real users
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-gray-600 dark:text-gray-300">
            A selection of production platforms spanning education, property,
            entertainment, and business management.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {projects.map((project, idx) => (
            <motion.article
              key={project.title}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-800/60"
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={cardVariants}
            >
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title}`}
                className="relative block aspect-[16/9] overflow-hidden bg-gray-200 dark:bg-gray-700"
              >
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/30 via-transparent to-transparent" />
                <span className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-gray-900 shadow-lg transition group-hover:-translate-y-1 group-hover:translate-x-1">
                  <FaArrowUpRightFromSquare className="h-4 w-4" />
                </span>
              </a>

              <div className="flex flex-1 flex-col p-6 md:p-7">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400">
                    Project {String(idx + 1).padStart(2, '0')}
                  </p>
                  <span className="h-px flex-1 bg-gray-200 dark:bg-gray-700" />
                </div>

                <h3 className="text-2xl font-semibold tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-3 leading-7 text-gray-600 dark:text-gray-300">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-medium text-gray-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  View project
                  <FaArrowUpRightFromSquare className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
