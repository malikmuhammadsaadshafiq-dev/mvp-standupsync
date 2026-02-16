import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'StandupSync - Async Daily Standups',
  description: 'Voice-first async standup tool for distributed teams',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-bg-base text-text-primary font-mono antialiased">
        {children}
      </body>
    </html>
  )
}