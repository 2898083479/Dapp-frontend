// app/history/page.tsx
import { TransactionHistory } from '@/components/custom/transaction-history'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Download, Filter, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'

const summaryStats = [
  {
    title: 'Total Trades',
    value: '1,248',
    change: '+12%',
  },
  {
    title: 'Total Volume',
    value: '$2.4M',
    change: '+8.3%',
  },
  {
    title: 'Success Rate',
    value: '99.2%',
    change: '+0.2%',
  },
]

export default function HistoryPage() {
  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold">Transaction History</h1>
            <p className="text-muted-foreground mt-2">
              View your complete trading and liquidity provision history
            </p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid md:grid-cols-3 gap-6">
          {summaryStats.map((stat) => (
            <Card key={stat.title}>
              <CardContent className="pt-6">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  <Badge variant="secondary" className="mt-2 bg-green-100 text-green-800">
                    {stat.change}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Transaction History */}
        <TransactionHistory />
      </div>
    </div>
  )
}