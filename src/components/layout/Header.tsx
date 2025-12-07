// components/layout/header.tsx
'use client'

import ConnectWallet from '../custom/connect-wallet'
import { useAccount } from 'wagmi'
import { Badge } from '@/components/ui/badge'
import { Wallet } from 'lucide-react'

export function Header() {
  const { isConnected, address } = useAccount()

  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center justify-between px-6">
        {/* Network Info */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm font-medium">Ethereum Mainnet</span>
          </div>
          
          {isConnected && (
            <Badge variant="secondary" className="bg-green-50 text-green-700 border-green-200">
              <Wallet className="w-3 h-3 mr-1" />
              Connected
            </Badge>
          )}
        </div>

        {/* Connect Wallet */}
        <ConnectWallet />
      </div>
    </header>
  )
}