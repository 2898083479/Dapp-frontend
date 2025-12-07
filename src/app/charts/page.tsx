"use client"

// app/charts/page.tsx
import { PriceChart } from '@/components/custom/price-chart'
import { TokenSelector } from '@/components/custom/token-selector'
import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { TrendingUp, Eye, Users } from 'lucide-react'

const marketStats = [
  {
    title: '24h Volume',
    value: '$45.2M',
    change: '+8.3%',
  },
  {
    title: 'Total Pairs',
    value: '156',
    change: '+12',
  },
  {
    title: 'Active Traders',
    value: '12.4K',
    change: '+5.2%',
  },
]

export default function ChartsPage() {
  const [selectedPair, setSelectedPair] = useState('ETH/USDC')

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold">Market Charts</h1>
            <p className="text-muted-foreground mt-2">
              Real-time price charts and market analytics
            </p>
          </div>
          <TokenSelector 
            value={selectedPair} 
            onValueChange={setSelectedPair} 
          />
        </div>

        {/* Market Stats */}
        <div className="grid md:grid-cols-3 gap-6">
          {marketStats.map((stat) => (
            <Card key={stat.title}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                    <Badge variant="secondary" className="mt-2 bg-green-100 text-green-800">
                      {stat.change}
                    </Badge>
                  </div>
                  <div className="p-3 rounded-full bg-primary/10">
                    <TrendingUp className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Price Chart */}
        <PriceChart />

        {/* Additional Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Eye className="h-5 w-5" />
                <span>Trading Volume</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center text-muted-foreground">
                Volume chart placeholder
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-5 w-5" />
                <span>Liquidity Depth</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center text-muted-foreground">
                Liquidity chart placeholder
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}