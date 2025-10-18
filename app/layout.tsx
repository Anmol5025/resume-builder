import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Resume Ecosystem - Build Your Future',
  description: 'Next-generation resume building platform for students and professionals',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-primary-50/30">
          <div className="animate-fade-in">
            {children}
          </div>
        </div>
      </body>
    </html>
  )
}