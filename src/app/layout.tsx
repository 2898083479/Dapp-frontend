// app/layout.tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Web3Provider from '@/providers/Web3Provider'
import { Header } from '@/components/layout/Header'
import { Sidebar } from '@/components/layout/sidebar'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'DeFi DEX - Decentralized Exchange',
  description: 'Trade tokens and provide liquidity in our DeFi protocol',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Web3Provider>
          <div className="min-h-screen bg-background">
            <div className="flex">
              <Sidebar className="w-64 flex-shrink-0" />
              <div className="flex-1 flex flex-col min-h-screen">
                <Header />
                <main className="flex-1">{children}</main>
              </div>
            </div>
          </div>
        </Web3Provider>
      </body>
    </html>
  )
}