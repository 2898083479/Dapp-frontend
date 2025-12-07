// components/settings/wallet-settings.tsx
'use client'

import { useState } from 'react'
import { useAccount, useDisconnect } from 'wagmi'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Copy, LogOut, Wallet, Eye, EyeOff } from 'lucide-react'

export function WalletSettings() {
  const { address, isConnected } = useAccount()
  const { disconnect } = useDisconnect()
  const [autoConnect, setAutoConnect] = useState(true)
  const [hideBalances, setHideBalances] = useState(false)
  const [copied, setCopied] = useState(false)

  const copyAddress = async () => {
    if (address) {
      await navigator.clipboard.writeText(address)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  if (!isConnected) {
    return (
      <div className="text-center py-8 space-y-4">
        <Wallet className="h-12 w-12 text-muted-foreground mx-auto" />
        <div>
          <h3 className="text-lg font-semibold mb-2">No Wallet Connected</h3>
          <p className="text-muted-foreground">
            Connect your wallet to view wallet settings
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Connected Wallet Info */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <Label className="text-base">Connected Wallet</Label>
              <p className="text-sm text-muted-foreground">
                {address ? `${address.slice(0, 6)}...${address.slice(-4)}` : 'Not connected'}
              </p>
            </div>
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              Connected
            </Badge>
          </div>

          <div className="flex space-x-2">
            <Button variant="outline" size="sm" onClick={copyAddress} className="flex items-center space-x-2">
              <Copy className="h-4 w-4" />
              <span>{copied ? 'Copied!' : 'Copy Address'}</span>
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => disconnect()}
              className="flex items-center space-x-2 text-red-600 hover:text-red-700"
            >
              <LogOut className="h-4 w-4" />
              <span>Disconnect</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Wallet Preferences */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label htmlFor="auto-connect" className="text-base">
              Auto Connect
            </Label>
            <p className="text-sm text-muted-foreground">
              Automatically connect to your wallet when visiting the site
            </p>
          </div>
          <Switch
            id="auto-connect"
            checked={autoConnect}
            onCheckedChange={setAutoConnect}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label htmlFor="hide-balances" className="text-base">
              Hide Balances
            </Label>
            <p className="text-sm text-muted-foreground">
              Mask your token balances for privacy
            </p>
          </div>
          <Switch
            id="hide-balances"
            checked={hideBalances}
            onCheckedChange={setHideBalances}
          />
        </div>
      </div>

      {/* Connected Wallets List */}
      <div className="space-y-3">
        <Label className="text-base">Connected Wallets</Label>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Wallet className="h-8 w-8 text-blue-600" />
                <div>
                  <div className="font-medium">MetaMask</div>
                  <div className="text-sm text-muted-foreground">
                    {address ? `${address.slice(0, 8)}...${address.slice(-6)}` : ''}
                  </div>
                </div>
              </div>
              <Badge variant="outline">Active</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}