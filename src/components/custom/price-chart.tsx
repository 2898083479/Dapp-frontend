// components/charts/price-chart.tsx
'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts'
import { TrendingUp, TrendingDown, Clock, BarChart3 } from 'lucide-react'

// 模拟价格数据
const generatePriceData = (timeframe: string) => {
  const basePrice = 2500
  const data = []
  const points = timeframe === '1D' ? 24 : timeframe === '1W' ? 7 : 30
  
  for (let i = 0; i < points; i++) {
    const volatility = 0.1
    const change = (Math.random() - 0.5) * 2 * volatility * basePrice
    data.push({
      time: i,
      price: basePrice + change,
      volume: Math.random() * 1000
    })
  }
  return data
}

const timeframes = [
  { label: '1D', value: '1D' },
  { label: '1W', value: '1W' },
  { label: '1M', value: '1M' },
]

export function PriceChart() {
  const [timeframe, setTimeframe] = useState('1D')
  const [chartType, setChartType] = useState<'line' | 'area'>('area')
  
  const data = generatePriceData(timeframe)
  const currentPrice = data[data.length - 1]?.price || 0
  const previousPrice = data[0]?.price || 0
  const priceChange = currentPrice - previousPrice
  const priceChangePercent = ((priceChange / previousPrice) * 100).toFixed(2)

  const ChartComponent = chartType === 'line' ? LineChart : AreaChart

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <div className="space-y-1">
          <CardTitle className="text-xl font-bold flex items-center space-x-2">
            <BarChart3 className="h-5 w-5" />
            <span>ETH/USDC</span>
          </CardTitle>
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold">${currentPrice.toFixed(2)}</span>
            <Badge 
              variant={priceChange >= 0 ? "default" : "destructive"}
              className="flex items-center space-x-1"
            >
              {priceChange >= 0 ? (
                <TrendingUp className="h-3 w-3" />
              ) : (
                <TrendingDown className="h-3 w-3" />
              )}
              <span>
                {priceChange >= 0 ? '+' : ''}{priceChangePercent}%
              </span>
            </Badge>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <div className="flex bg-muted rounded-lg p-1">
            <Button
              variant={chartType === 'area' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setChartType('area')}
              className="h-8 px-3"
            >
              Area
            </Button>
            <Button
              variant={chartType === 'line' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setChartType('line')}
              className="h-8 px-3"
            >
              Line
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Timeframe Selector */}
        <div className="flex space-x-2 mb-6">
          {timeframes.map((tf) => (
            <Button
              key={tf.value}
              variant={timeframe === tf.value ? "default" : "outline"}
              size="sm"
              onClick={() => setTimeframe(tf.value)}
              className="h-8"
            >
              {tf.label}
            </Button>
          ))}
        </div>

        {/* Chart */}
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <ChartComponent data={data}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis 
                dataKey="time"
                tick={{ fill: 'currentColor', fontSize: 12 }}
                tickLine={false}
              />
              <YAxis 
                tick={{ fill: 'currentColor', fontSize: 12 }}
                tickLine={false}
                domain={['dataMin - 50', 'dataMax + 50']}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-background border rounded-lg p-3 shadow-lg">
                        <p className="font-medium">${payload[0].value?.toFixed(2)}</p>
                        <p className="text-sm text-muted-foreground">
                          Time: {payload[0].payload.time}
                        </p>
                      </div>
                    )
                  }
                  return null
                }}
              />
              {chartType === 'area' ? (
                <Area
                  type="monotone"
                  dataKey="price"
                  stroke={priceChange >= 0 ? '#10b981' : '#ef4444'}
                  fill={priceChange >= 0 ? 'url(#greenGradient)' : 'url(#redGradient)'}
                  strokeWidth={2}
                />
              ) : (
                <Line
                  type="monotone"
                  dataKey="price"
                  stroke={priceChange >= 0 ? '#10b981' : '#ef4444'}
                  strokeWidth={2}
                  dot={false}
                />
              )}
              <defs>
                <linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="redGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
            </ChartComponent>
          </ResponsiveContainer>
        </div>

        {/* Additional Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="text-center p-3 bg-muted rounded-lg">
            <div className="text-sm text-muted-foreground">24h High</div>
            <div className="font-semibold">${(currentPrice * 1.02).toFixed(2)}</div>
          </div>
          <div className="text-center p-3 bg-muted rounded-lg">
            <div className="text-sm text-muted-foreground">24h Low</div>
            <div className="font-semibold">${(currentPrice * 0.98).toFixed(2)}</div>
          </div>
          <div className="text-center p-3 bg-muted rounded-lg">
            <div className="text-sm text-muted-foreground">24h Volume</div>
            <div className="font-semibold">${(Math.random() * 1000).toFixed(0)}M</div>
          </div>
          <div className="text-center p-3 bg-muted rounded-lg">
            <div className="text-sm text-muted-foreground">TVL</div>
            <div className="font-semibold">${(Math.random() * 500).toFixed(0)}M</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}