// app/page.tsx
import SwapInterface from '@/components/custom/swap-interface'
import { Card, CardContent } from '@/components/ui/card'
import { Zap, TrendingUp, Shield, Users } from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Instant swaps with minimal slippage',
  },
  {
    icon: TrendingUp,
    title: 'Earn Yield',
    description: 'Provide liquidity and earn fees',
  },
  {
    icon: Shield,
    title: 'Secure',
    description: 'Non-custodial and audited contracts',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'Governed by token holders',
  },
]

export default function Home() {
  return (
    <div className="p-6">
      {/* Hero Section */}
      <section className="text-center py-12 space-y-6">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Trade on the{' '}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            DeFi
          </span>{' '}
          Frontier
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Swap tokens, provide liquidity, and earn rewards in our decentralized exchange protocol.
        </p>
      </section>

      {/* Features */}
      <section className="py-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature) => (
            <Card key={feature.title} className="text-center">
              <CardContent className="pt-6">
                <div className="flex justify-center mb-4">
                  <div className="p-3 rounded-full bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Swap Interface */}
      <section className="max-w-md mx-auto">
        <SwapInterface />
      </section>
    </div>
  )
}