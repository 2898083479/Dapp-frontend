// app/pool/page.tsx
import LiquidityPool from '@/components/custom/liquidity-pool'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Plus, Minus, DollarSign, Users, TrendingUp } from 'lucide-react'

const poolStats = [
  {
    title: 'Total Value Locked',
    value: '$12.5M',
    change: '+5.2%',
    icon: DollarSign,
  },
  {
    title: 'Active Pools',
    value: '24',
    change: '+2',
    icon: Users,
  },
  {
    title: 'Total Fees',
    value: '$1.2M',
    change: '+12.8%',
    icon: TrendingUp,
  },
]

export default function PoolPage() {
  return (
    <div className="p-6">
      <div className="max-w-6xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold mb-4">Liquidity Pools</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Provide liquidity to trading pairs and earn fees from swaps
          </p>
        </div>

        {/* Pool Statistics */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {poolStats.map((stat) => (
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
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pool Interface */}
        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <LiquidityPool />
          </div>
          
          {/* Pool List */}
          <Card>
            <CardHeader>
              <CardTitle>Your Liquidity Positions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Example Position */}
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <div className="font-semibold">ETH/USDC</div>
                    <div className="text-sm text-muted-foreground">$2,450.32</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-green-600">12.5% APR</div>
                    <div className="text-sm text-muted-foreground">0.15% of pool</div>
                  </div>
                </div>
                
                <div className="text-center py-8 text-muted-foreground">
                  No other positions found
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}