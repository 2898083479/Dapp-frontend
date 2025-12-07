// components/history/transaction-history.tsx
'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Search, ArrowUpRight, ArrowDownLeft, ExternalLink } from 'lucide-react'
import { format } from 'date-fns'

// 模拟交易数据
const generateTransactions = (count: number) => {
  const types = ['SWAP', 'ADD_LIQUIDITY', 'REMOVE_LIQUIDITY']
  const statuses = ['COMPLETED', 'PENDING', 'FAILED']
  
  return Array.from({ length: count }, (_, i) => {
    const type = types[Math.floor(Math.random() * types.length)]
    const isSwap = type === 'SWAP'
    const isAdd = type === 'ADD_LIQUIDITY'
    
    return {
      id: `0x${Math.random().toString(16).slice(2)}`,
      type,
      timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
      amountIn: isSwap ? (Math.random() * 2).toFixed(4) : (Math.random() * 1).toFixed(4),
      tokenIn: isSwap ? 'ETH' : 'ETH',
      amountOut: isSwap ? (Math.random() * 5000).toFixed(2) : (Math.random() * 3000).toFixed(2),
      tokenOut: isSwap ? 'USDC' : 'USDC',
      status: statuses[Math.floor(Math.random() * statuses.length)],
      value: `$${(Math.random() * 5000).toFixed(2)}`,
    }
  })
}

const transactionTypeColors = {
  SWAP: 'bg-blue-100 text-blue-800',
  ADD_LIQUIDITY: 'bg-green-100 text-green-800',
  REMOVE_LIQUIDITY: 'bg-orange-100 text-orange-800',
}

const statusColors = {
  COMPLETED: 'bg-green-100 text-green-800',
  PENDING: 'bg-yellow-100 text-yellow-800',
  FAILED: 'bg-red-100 text-red-800',
}

export function TransactionHistory() {
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('ALL')
  const [statusFilter, setStatusFilter] = useState('ALL')
  
  const transactions = generateTransactions(20)
  
  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = tx.id.toLowerCase().includes(search.toLowerCase()) ||
                         tx.tokenIn.toLowerCase().includes(search.toLowerCase()) ||
                         tx.tokenOut.toLowerCase().includes(search.toLowerCase())
    const matchesType = typeFilter === 'ALL' || tx.type === typeFilter
    const matchesStatus = statusFilter === 'ALL' || tx.status === statusFilter
    
    return matchesSearch && matchesType && matchesStatus
  })

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'SWAP':
        return <ArrowUpRight className="h-4 w-4" />
      case 'ADD_LIQUIDITY':
        return <ArrowDownLeft className="h-4 w-4" />
      case 'REMOVE_LIQUIDITY':
        return <ArrowUpRight className="h-4 w-4" />
      default:
        return <ArrowUpRight className="h-4 w-4" />
    }
  }

  const getActionText = (tx: any) => {
    switch (tx.type) {
      case 'SWAP':
        return `Swap ${tx.amountIn} ${tx.tokenIn} for ${tx.amountOut} ${tx.tokenOut}`
      case 'ADD_LIQUIDITY':
        return `Add ${tx.amountIn} ${tx.tokenIn} and ${tx.amountOut} ${tx.tokenOut}`
      case 'REMOVE_LIQUIDITY':
        return `Remove ${tx.amountIn} ${tx.tokenIn} and ${tx.amountOut} ${tx.tokenOut}`
      default:
        return tx.type
    }
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Transaction History</span>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              Export
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1">
            <Input
              placeholder="Search transactions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="max-w-sm"
            />
          </div>
          <div className="flex gap-2">
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All Types</SelectItem>
                <SelectItem value="SWAP">Swap</SelectItem>
                <SelectItem value="ADD_LIQUIDITY">Add Liquidity</SelectItem>
                <SelectItem value="REMOVE_LIQUIDITY">Remove Liquidity</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All Status</SelectItem>
                <SelectItem value="COMPLETED">Completed</SelectItem>
                <SelectItem value="PENDING">Pending</SelectItem>
                <SelectItem value="FAILED">Failed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTransactions.map((tx) => (
                <TableRow key={tx.id}>
                  <TableCell>
                    <Badge 
                      variant="secondary" 
                      className={transactionTypeColors[tx.type as keyof typeof transactionTypeColors]}
                    >
                      <div className="flex items-center space-x-1">
                        {getTransactionIcon(tx.type)}
                        <span>{tx.type.replace('_', ' ')}</span>
                      </div>
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium">
                    {getActionText(tx)}
                  </TableCell>
                  <TableCell>{tx.value}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {format(tx.timestamp, 'MMM dd, HH:mm')}
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant="secondary"
                      className={statusColors[tx.status as keyof typeof statusColors]}
                    >
                      {tx.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {filteredTransactions.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            No transactions found
          </div>
        )}

        {/* Pagination */}
        <div className="flex items-center justify-between mt-4">
          <div className="text-sm text-muted-foreground">
            Showing {filteredTransactions.length} of {transactions.length} transactions
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" disabled>
              Previous
            </Button>
            <Button variant="outline" size="sm">
              Next
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}