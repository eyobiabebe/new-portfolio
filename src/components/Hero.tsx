'use client'

import { motion } from 'framer-motion'
import { Download } from 'lucide-react'
import Image from 'next/image'

export default function Hero() {
  return (
    <motion.section
      className="flex min-h-[100svh] items-center justify-center bg-gradient-to-r from-gray-900 via-purple-950 to-black px-6 py-24 text-white sm:px-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="grid w-full max-w-6xl grid-cols-1 items-center gap-10 md:grid-cols-2">

        {/* Image Section */}
        <motion.div
          className="flex justify-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div className="aspect-square w-[min(70vw,350px)] overflow-hidden rounded-full border-4 border-white shadow-2xl">
            <Image
              src="/epic.jpg"
              alt="Eyob Abebe"
              width={350}
              height={350}
              className="h-full w-full object-cover"
              priority
            />
          </div>
        </motion.div>

        {/* Text Section */}
        <motion.div
          className="text-center md:text-left"
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <motion.h1
            className="mb-4 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl"
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              type: 'spring',
              stiffness: 120,
              damping: 12,
              delay: 0.6,
            }}
          >
            Hi, I&apos;m <span className="text-yellow-300">Eyob</span>
          </motion.h1>

          <motion.p
            className="mb-6 text-lg leading-8 md:text-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            Website & Mobile App Developer| Node js | React | Next js | React Native | Tailwind CSS | MongoDB | Express js | AI Expert | MERN Stack Developer | Software Engineer | UI/UX Designer
          </motion.p>

          <motion.a
            href="/Eyobi_main.pdf"
            download
            className="inline-flex items-center gap-2 rounded-lg bg-yellow-400 px-6 py-3 font-semibold text-blue-900 shadow-md transition duration-300 hover:bg-yellow-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Download size={18} /> Download CV
          </motion.a>
        </motion.div>
      </div>
    </motion.section>
  )
}
