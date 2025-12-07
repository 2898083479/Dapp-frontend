// components/settings/network-settings.tsx
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Check, ExternalLink, AlertTriangle } from 'lucide-react'

const networks = [
  {
    id: 1,
    name: 'Ethereum Mainnet',
    chainId: 1,
    rpcUrl: 'https://mainnet.infura.io/v3/',
    explorer: 'https://etherscan.io',
    isActive: true,
    isTestnet: false,
  },
  {
    id: 11155111,
    name: 'Sepolia Testnet',
    chainId: 11155111,
    rpcUrl: 'https://sepolia.infura.io/v3/',
    explorer: 'https://sepolia.etherscan.io',
    isActive: true,
    isTestnet: true,
  },
  {
    id: 137,
    name: 'Polygon Mainnet',
    chainId: 137,
    rpcUrl: 'https://polygon-rpc.com',
    explorer: 'https://polygonscan.com',
    isActive: false,
    isTestnet: false,
  },
  {
    id: 80001,
    name: 'Mumbai Testnet',
    chainId: 80001,
    rpcUrl: 'https://rpc-mumbai.matic.today',
    explorer: 'https://mumbai.polygonscan.com',
    isActive: false,
    isTestnet: true,
  },
]

export function NetworkSettings() {
  const [autoSwitch, setAutoSwitch] = useState(true)
  const [selectedNetwork, setSelectedNetwork] = useState(1)

  const switchNetwork = async (chainId: number) => {
    // 这里实现切换网络的逻辑
    console.log('Switching to network:', chainId)
    setSelectedNetwork(chainId)
  }

  return (
    <div className="space-y-6">
      {/* Auto Network Switch */}
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <Label htmlFor="auto-switch" className="text-base">
            Auto Network Switch
          </Label>
          <p className="text-sm text-muted-foreground">
            Automatically switch networks when connecting to dApps
          </p>
        </div>
        <Switch
          id="auto-switch"
          checked={autoSwitch}
          onCheckedChange={setAutoSwitch}
        />
      </div>

      {/* Network List */}
      <div className="space-y-4">
        <Label className="text-base">Available Networks</Label>
        <div className="space-y-3">
          {networks.map((network) => (
            <Card key={network.id} className={
              selectedNetwork === network.id ? 'border-primary' : ''
            }>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`h-3 w-3 rounded-full ${
                      network.isActive ? 'bg-green-500' : 'bg-gray-300'
                    }`} />
                    <div>
                      <div className="font-medium flex items-center space-x-2">
                        <span>{network.name}</span>
                        {network.isTestnet && (
                          <Badge variant="outline" className="text-xs">
                            Testnet
                          </Badge>
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Chain ID: {network.chainId}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    {selectedNetwork === network.id ? (
                      <Badge variant="default" className="flex items-center space-x-1">
                        <Check className="h-3 w-3" />
                        <span>Active</span>
                      </Badge>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => switchNetwork(network.id)}
                        disabled={!network.isActive}
                      >
                        Switch
                      </Button>
                    )}
                  </div>
                </div>

                {/* Network Details */}
                <div className="mt-4 p-3 bg-muted rounded-lg space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">RPC URL:</span>
                    <span className="font-mono text-xs">{network.rpcUrl}...</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Explorer:</span>
                    <Button variant="link" size="sm" className="h-auto p-0">
                      <a 
                        href={network.explorer} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1 text-xs"
                      >
                        <span>View</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </Button>
                  </div>
                </div>

                {!network.isActive && (
                  <div className="mt-3 flex items-center space-x-2 text-amber-600 text-sm">
                    <AlertTriangle className="h-4 w-4" />
                    <span>Network currently unavailable</span>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Add Custom Network */}
      <div className="pt-4">
        <Button variant="outline" className="w-full">
          Add Custom Network
        </Button>
      </div>
    </div>
  )
}