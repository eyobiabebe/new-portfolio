'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { HiMenu, HiX } from 'react-icons/hi'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200/80 bg-white/90 backdrop-blur-xl dark:border-gray-800 dark:bg-gray-950/90">
      <nav
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-12"
        aria-label="Primary navigation"
      >
        <Link
          href="/"
          className="group flex items-center gap-3"
          onClick={closeMenu}
        >
          <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-white transition group-hover:border-blue-300 dark:border-gray-700">
            <Image
              src="/images/EA-logo.jpeg"
              alt="Eyob Abebe logo"
              width={40}
              height={40}
              className="h-full w-full object-contain"
              priority
            />
          </span>
          <span className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-gray-950 dark:text-white">
              Eyob Abebe
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              Full-Stack Developer
            </span>
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen((current) => !current)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 text-xl text-gray-900 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:border-gray-700 dark:text-white dark:hover:border-blue-500 dark:hover:bg-gray-800 md:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          {menuOpen ? <HiX aria-hidden="true" /> : <HiMenu aria-hidden="true" />}
        </button>

        <div
          id="primary-navigation"
          className={`absolute left-0 top-full w-full border-b border-gray-200 bg-white px-6 py-6 shadow-xl dark:border-gray-800 dark:bg-gray-950 md:static md:flex md:w-auto md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0 md:shadow-none dark:md:bg-transparent ${
            menuOpen ? 'flex flex-col' : 'hidden md:flex'
          }`}
        >
          <div className="flex w-full flex-col gap-1 md:w-auto md:flex-row md:items-center md:gap-7">
            <Link
              href="#about"
              className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-100 hover:text-gray-950 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white md:px-0 md:py-2 md:hover:bg-transparent md:hover:text-blue-600 dark:md:hover:text-blue-400"
              onClick={closeMenu}
            >
              About
            </Link>
            <Link
              href="#projects"
              className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-100 hover:text-gray-950 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white md:px-0 md:py-2 md:hover:bg-transparent md:hover:text-blue-600 dark:md:hover:text-blue-400"
              onClick={closeMenu}
            >
              Projects
            </Link>
            <Link
              href="#contact"
              className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-100 hover:text-gray-950 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white md:px-0 md:py-2 md:hover:bg-transparent md:hover:text-blue-600 dark:md:hover:text-blue-400"
              onClick={closeMenu}
            >
              Contact
            </Link>
          </div>
          <a
            href="https://www.linkedin.com/in/eyob-abebe-42b4b3311"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-xl bg-gray-950 px-5 text-sm font-semibold text-white transition hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:bg-white dark:text-gray-950 dark:hover:bg-blue-500 dark:hover:text-white md:mt-0 md:w-auto"
          >
            Let&apos;s talk
          </a>
        </div>
      </nav>
    </header>
  )
}
