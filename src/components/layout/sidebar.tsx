// components/layout/sidebar.tsx
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
    BarChart3,
    Wallet,
    History,
    TrendingUp,
    Coins,
    Settings,
    HelpCircle,
    Menu,
    X
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

const navigation = [
    {
        name: 'Swap',
        href: '/',
        icon: BarChart3,
        description: 'Trade tokens'
    },
    {
        name: 'Pool',
        href: '/pool',
        icon: Coins,
        description: 'Provide liquidity'
    },
    {
        name: 'Charts',
        href: '/charts',
        icon: TrendingUp,
        description: 'Market analytics'
    },
    {
        name: 'History',
        href: '/history',
        icon: History,
        description: 'Transaction history'
    },
]

const secondaryNavigation = [
    {
        name: 'Settings',
        href: '/settings',
        icon: Settings,
    },
    {
        name: 'Help',
        href: '/help',
        icon: HelpCircle,
    },
]

interface SidebarProps {
    className?: string
}

export function Sidebar({ className }: SidebarProps) {
    const pathname = usePathname()
    const [mobileOpen, setMobileOpen] = useState(false)

    return (
        <>
            {/* Mobile menu button */}
            <Button
                variant="ghost"
                size="icon"
                className="md:hidden fixed top-4 left-4 z-50 bg-background border"
                onClick={() => setMobileOpen(!mobileOpen)}
            >
                <Menu className="h-5 w-5" />
            </Button>

            {/* Backdrop */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* Sidebar */}
            <div className={cn(
                "fixed top-0 left-0 z-40 h-screen transition-transform md:translate-x-0 bg-background border-r",
                mobileOpen ? "translate-x-0" : "-translate-x-full",
                "md:relative md:translate-x-0",
                className
            )}>
                <div className="flex h-full flex-col">
                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b">
                        <Link href="/" className="flex items-center space-x-3" onClick={() => setMobileOpen(false)}>
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
                                <Coins className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h1 className="text-lg font-bold">DeFi DEX</h1>
                                <p className="text-xs text-muted-foreground">v1.0</p>
                            </div>
                        </Link>

                        {/* Close button for mobile */}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="md:hidden"
                            onClick={() => setMobileOpen(false)}
                        >
                            <X className="h-4 w-4" />
                        </Button>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 space-y-2 p-4">
                        {navigation.map((item) => {
                            const isActive = pathname === item.href
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    className={cn(
                                        "flex items-center space-x-3 p-3 rounded-lg text-sm font-medium transition-all hover:bg-accent hover:text-accent-foreground group",
                                        isActive
                                            ? "bg-accent text-accent-foreground shadow-sm"
                                            : "text-muted-foreground"
                                    )}
                                >
                                    <item.icon className={cn(
                                        "h-5 w-5 transition-colors",
                                        isActive ? "text-primary" : "text-muted-foreground"
                                    )} />
                                    <div className="flex-1">
                                        <div className="font-medium">{item.name}</div>
                                        <div className="text-xs text-muted-foreground hidden lg:block">
                                            {item.description}
                                        </div>
                                    </div>
                                    {isActive && (
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                                    )}
                                </Link>
                            )
                        })}
                    </nav>

                    {/* Secondary Navigation */}
                    <div className="p-4 border-t">
                        {secondaryNavigation.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className={cn(
                                    "flex items-center space-x-3 p-3 rounded-lg text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground text-muted-foreground"
                                )}
                            >
                                <item.icon className="h-4 w-4" />
                                <span>{item.name}</span>
                            </Link>
                        ))}
                    </div>

                    {/* Network Status */}
                    <div className="p-4 border-t">
                        <div className="flex items-center space-x-2 text-xs">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-muted-foreground">Ethereum Mainnet</span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}