'use client';

import { useState } from "react";
import { useAccount, useBalance } from "wagmi";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { ArrowDownUp, Settings } from "lucide-react";
import { Badge } from "../ui/badge";

const tokens = [
    { symbol: 'ETH', name: 'Ethereum', logo: '🔷' },
    { symbol: 'USDC', name: 'USD Coin', logo: '🔵' },
    { symbol: 'DAI', name: 'Dai Stablecoin', logo: '🟡' },
    { symbol: 'WBTC', name: 'Wrapped Bitcoin', logo: '🟠' },
];

const SwapInterface = () => {
    const { address } = useAccount();
    const [fromToken, setFromToken] = useState('ETH');
    const [toToken, setToToken] = useState('USDC');
    const [fromAmount, setFromAmount] = useState('');
    const [toAmount, setToAmount] = useState('');

    const { data: ethBalance } = useBalance({
        address
    });

    const handleSwap = async () => {
        //实现交换逻辑
        console.log("swap ...");
    }

    return (
        <Card className="w-full max-w-md mx-auto">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <CardTitle className="text-xl font-bold">
                    Swap
                </CardTitle>
                <Button variant="ghost" size="icon">
                    <Settings className="h-4 w-4" />
                </Button>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* From Token */}
                <div className="space-y-2">
                    <div className="flex justify-between items-center">
                        <Label
                            htmlFor="from-amount"
                        >
                            From
                        </Label>
                        <span className="text-sm text-muted-foreground">
                            Balance: {ethBalance ? parseFloat(ethBalance.formatted).toFixed(4) : '0'}
                        </span>
                    </div>
                    <div className="flex space-x-2">
                        <Input
                            id="from-amount"
                            type="number"
                            placeholder="0.0"
                            value={fromAmount}
                            onChange={(e) => setFromAmount(e.target.value)}
                            className="text-2xl font-semibold h-16"
                        />
                        <Select
                            value={fromToken}
                            onValueChange={setFromToken}
                        >
                            <SelectTrigger className="w-32 h-16">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {tokens.map((token) => (
                                    <SelectItem
                                        key={token.symbol}
                                        value={token.symbol}
                                    >
                                        <div className="flex items-center space-x-2">
                                            <span>{token.logo}</span>
                                            <span>{token.symbol}</span>
                                        </div>
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                { /* Swap Button */}
                <div className="flex justify-center">
                    <Button
                        variant="outline"
                        size="icon"
                        className="rounded-full h-10 w-10 border-2"
                    >
                        <ArrowDownUp className="h-4 w-4" />
                    </Button>
                </div>

                {/* To Token */}
                <div className="space-y-2">
                    <div className="flex justify-between items-center">
                        <Label
                            htmlFor="to-amount"
                        >
                            To
                        </Label>
                        <span className="text-sm text-muted-foreground">
                            Balance: 0
                        </span>
                    </div>
                    <div className="flex space-x-2">
                        <Input
                            id="to-amount"
                            type="number"
                            placeholder="0.0"
                            value={toAmount}
                            onChange={(e) => setToAmount(e.target.value)}
                            className="text-2xl font-semibold h-16"
                        />
                        <Select
                            value={toToken}
                            onValueChange={setToToken}
                        >
                            <SelectTrigger className="w-32 h-16">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {tokens.map((token) => (
                                    <SelectItem
                                        key={token.symbol}
                                        value={token.symbol}
                                    >
                                        <div className="flex items-center space-x-2">
                                            <span>{token.logo}</span>
                                            <span>{token.symbol}</span>
                                        </div>
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {/* Price Info */}
                <div className="p-3 bg-muted rounded-lg space-y-1">
                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Price</span>
                        <span>1 ETH = 2,500 USDC</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                            Slippage
                        </span>
                        <Badge variant="secondary">
                            0.5%
                        </Badge>
                    </div>
                </div>

                {/* Swap Button */}
                <Button
                    onClick={handleSwap}
                    disabled={!fromAmount || !address}
                    className="w-full h-12 text-lg font-semibold"
                    size="lg"
                >
                    {!address ? 'Connect Wallet' : 'Swap'}
                </Button>
            </CardContent>
        </Card>
    )
}

export default SwapInterface;