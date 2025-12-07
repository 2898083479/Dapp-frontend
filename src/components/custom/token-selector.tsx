// components/charts/token-selector.tsx
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from '@/components/ui/select'
  
  const tradingPairs = [
    { symbol: 'ETH/USDC', base: 'ETH', quote: 'USDC' },
    { symbol: 'BTC/USDC', base: 'BTC', quote: 'USDC' },
    { symbol: 'ETH/DAI', base: 'ETH', quote: 'DAI' },
    { symbol: 'USDC/DAI', base: 'USDC', quote: 'DAI' },
  ]
  
  interface TokenSelectorProps {
    value: string
    onValueChange: (value: string) => void
  }
  
  export function TokenSelector({ value, onValueChange }: TokenSelectorProps) {
    return (
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger className="w-40">
          <SelectValue placeholder="Select pair" />
        </SelectTrigger>
        <SelectContent>
          {tradingPairs.map((pair) => (
            <SelectItem key={pair.symbol} value={pair.symbol}>
              <div className="flex items-center space-x-2">
                <span className="font-medium">{pair.symbol}</span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    )
  }