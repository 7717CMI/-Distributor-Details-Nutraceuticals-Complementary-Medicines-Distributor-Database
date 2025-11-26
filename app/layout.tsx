'use client'

import type { Metadata } from 'next'
import { Sidebar, MobileNavbar } from '@/components/sidebar'
import Image from 'next/image'
import './globals.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css"
          rel="stylesheet"
        />
        <title>Distributor Intelligence Dashboard</title>
        <meta name="description" content="Comprehensive view of customer optimization opportunities" />
      </head>
      <body>
        <div className="min-h-screen bg-gray-50">
          {/* Branding with Logo in top left */}
          <div className="logo-container fixed top-0 left-0 z-[60]">
            <Image 
              src="/logo.png" 
              alt="COHERENT MARKET INSIGHTS"
              width={200}
              height={45}
              priority
              style={{ height: '45px', width: 'auto' }}
            />
          </div>
          <MobileNavbar />
          <Sidebar />
          <div className="min-h-screen transition-all duration-300 lg:ml-[280px]">
            <div className="p-8 pt-20">
              {children}
            </div>
          </div>
        </div>
      </body>
    </html>
  )
}

