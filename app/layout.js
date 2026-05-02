'use client'

import { Inter } from 'next/font/google'
import './globals.css'
import { AuthProvider } from './context/AuthContext'
import Navbar from '@/components/Navbar'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="bg-[#0e0e0e]">
      <head>
        <title>inkwell. | Read. Write. Discover.</title>
        <meta name="description" content="A modern blogging platform for writers and readers" />
      </head>
      <body className={`${inter.variable} font-sans antialiased min-h-screen`}>
        <AuthProvider>
          <Navbar />
          <main>{children}</main>
        </AuthProvider>
      </body>
    </html>
  )
}
