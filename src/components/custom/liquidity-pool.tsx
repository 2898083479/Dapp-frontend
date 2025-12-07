'use client';

import { useState } from "react";
import { useAccount } from "wagmi";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Minus, Info } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from '@/components/ui/tooltip';

const LiquidityPool = () => {
    const { address } = useAccount();
    const [ethAmount, setEthAmount] = useState('');
    const [tokenAmount, setTokenAmount] = useState('');

    return (
        <Card className="w-full max-w-md mx-auto">
            <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                    <span>Liquidity Poll</span>
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger>
                                <Info className="h-4 w-4 text-muted-foreground" />
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>Provide Liquidity to earn trading fees</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                </CardTitle>
            </CardHeader>
            <CardContent>
                <Tabs>
                    <TabsList>
                        <TabsTrigger
                            value="add"
                            className="flex items-center space-x-2"
                        >
                            <Plus size={16} />
                            <span>Add</span>
                        </TabsTrigger>
                        <TabsTrigger
                            value="remove"
                            className="flex items-center space-x-2"
                        >
                            <Minus size={16} />
                            <span>Remove</span>
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent
                        value="add"
                        className="space-y-4"
                    >
                        <div className="space-y-2">
                            <div className="flex justify-between items-center">
                                <Label
                                    htmlFor="eth-amount"
                                >
                                    ETH
                                </Label>
                                <span className="text-sm text-muted-foreground">Balance: 0.5</span>
                            </div>
                            <Input
                                id="eth-amount"
                                type="number"
                                placeholder="0.0"
                                value={ethAmount}
                                onChange={(e) => setEthAmount(e.target.value)}
                                className="h-12 text-lg"
                            />
                        </div>

                        <div className="flex justify-center">
                            <Plus className="h-6 w-6 text-primary-foreground" />
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center">
                                <Label htmlFor="token-amount">USDC</Label>
                                <span className="text-sm text-muted-foreground">Balance: 1,500</span>
                            </div>
                            <Input
                                id="token-amount"
                                type="number"
                                placeholder="0.0"
                                value={tokenAmount}
                                onChange={(e) => setTokenAmount(e.target.value)}
                                className="h-12 text-lg"
                            />
                        </div>

                        {/* Pool Info */}
                        <div className="p-3 bg-muted rounded-lg space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">
                                    Pool Share
                                </span>
                                <span>
                                    0%
                                </span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">
                                    Fee APR
                                </span>
                                <Badge variant="secondary">
                                    12.5%
                                </Badge>
                            </div>
                        </div>

                        <Button
                            disabled={!address || !ethAmount || !tokenAmount}
                            className="w-full h-12"
                            size="lg"
                        >
                            {!address ? 'Connect Wallet' : 'Add Liquidity'}
                        </Button>
                    </TabsContent>

                    <TabsContent value="remove">
                        <div className="text-center py-8 space-y-4">
                            <div className="text-muted-foreground">
                                No liquidity positions found
                            </div>
                            <Button variant="outline" className="w-full">
                                Find other LP tokens
                            </Button>
                        </div>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    )
}

export default LiquidityPool;