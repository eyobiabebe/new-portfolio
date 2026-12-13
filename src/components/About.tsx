'use client'

import { motion } from 'framer-motion'
import { Mail, Phone } from 'lucide-react'

export default function About() {
  const technicalCore = [
    {
      label: 'Frontend',
      items: 'Next.js (Primary), React Native, React, Angular, Vue',
    },
    {
      label: 'Design Systems',
      items: 'Figma',
    },
    {
      label: 'UI Frameworks',
      items: 'Material UI, Ant Design, Tailwind',
    },
    {
      label: 'Backend',
      items: 'Express, Node.js, Python',
    },
    {
      label: 'Database',
      items: 'PostgreSQL, MongoDB, Supabase, Firebase',
    },
    {
      label: 'Testing',
      items:
        'Postman, Vitest, Jest, React Testing Library, Cypress, Playwright, Storybook',
    },
    {
      label: 'Infrastructure',
      items: 'GCP, Kubernetes, and custom GitHub Actions automation',
    },
  ]

  return (
    <motion.section
      id="about"
      className="py-20 px-6 md:px-12 bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
            About Me
          </p>
          <h2 className="max-w-4xl text-4xl font-bold leading-tight md:text-5xl">
            Building dependable digital products with modern JavaScript.
          </h2>

          <div className="mt-10 grid gap-10 border-t border-gray-300 pt-10 dark:border-gray-700 md:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-5 text-lg leading-8 text-gray-700 dark:text-gray-300">
              <p>
                With 4+ years of experience, I specialize in the modern JavaScript
                ecosystem and have been working mainly with TypeScript. I bridge
                the gap between frontend fluidity and backend stability.
              </p>
              <p>
                I am a detail-oriented developer who prioritizes clean code,
                automated testing, and seamless deployment workflows. I thrive in
                environments that value high-quality engineering and streamlined
                DevOps.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400">
                Founder · Eyabtech
              </p>
              <p className="leading-7 text-gray-700 dark:text-gray-300">
                I&apos;m the founder of the Eyabtech companies. Through our
                education platform, we help students pass their exams with
                realistic, timed practice for Ethiopian Grade 6, Grade 8, and
                Grade 12 national exams and university exit exams.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <h3 className="text-2xl font-semibold">The Eyabtech platform</h3>
          <p className="mt-4 max-w-4xl text-lg leading-8 text-gray-700 dark:text-gray-300">
            The platform has thousands of past-paper questions across dozens of
            departments, with instant scoring, clear feedback on mistakes, and
            mobile-friendly sessions that fit around a student&apos;s day. Our goal
            is to help students build the confidence and pacing skills to succeed
            on exam day.
          </p>
        </motion.div>

        <motion.div
          className="mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <h3 className="text-2xl font-semibold">Technical Core</h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {technicalCore.map((category) => (
              <div
                key={category.label}
                className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800"
              >
                <h4 className="font-semibold text-blue-600 dark:text-blue-400">
                  {category.label}
                </h4>
                <p className="mt-2 leading-6 text-gray-700 dark:text-gray-300">
                  {category.items}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="mt-16 flex flex-col gap-4 border-t border-gray-300 pt-8 text-gray-700 dark:border-gray-700 dark:text-gray-300 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm uppercase tracking-[0.16em]">
            Available for thoughtful engineering work
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
            <a
              href="mailto:eyobabebe721@gmail.com"
              className="flex items-center gap-2 text-blue-600 hover:underline dark:text-blue-400"
            >
              <Mail className="h-5 w-5" />
              eyobabebe721@gmail.com
            </a>
            <a
              href="tel:+251948837169"
              className="flex items-center gap-2 text-blue-600 hover:underline dark:text-blue-400"
            >
              <Phone className="h-5 w-5" />
              +251 948 83 71 69
            </a>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
