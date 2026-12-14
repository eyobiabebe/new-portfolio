import './globals.css'    // if you have global styles
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'


const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Eyobi portfolio',
  description: 'My personal portfolio website',
  icons: {
    icon: [
      {
        url: '/images/EA-logo.jpeg',
        type: 'image/jpeg',
      },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
