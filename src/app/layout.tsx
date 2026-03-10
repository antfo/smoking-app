import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'BreatheFree — Your Guide to Quitting Smoking',
  description: 'Science-backed tools, real stories, and step-by-step guidance to help you quit smoking for good. Start your smoke-free journey today.',
  keywords: 'quit smoking, stop smoking, nicotine, cessation, smoke-free, health',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
