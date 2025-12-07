'use client';

import { useState, useEffect } from "react";
import {
    useAccount,
    useConnect,
    useDisconnect
} from "wagmi";
import { injected } from "wagmi/connectors";
import { Button } from "../ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger
} from "../ui/dropdown-menu";
import { Badge } from "../ui/badge";
import {
    Wallet,
    LogOut,
    User,
    Copy,
    Check
} from "lucide-react";

const ConnectWallet = () => {
    const { isConnected, address } = useAccount();
    const { connect } = useConnect();
    const { disconnect } = useDisconnect();
    const [copied, setCopied] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const formatAddress = (addr: string) => {
        return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
    };

    const copyAddress = async () => {
        if (address) {
            await navigator.clipboard.writeText(address);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    if (!mounted) {
        return (
            <Button
                disabled
                className="bg-primary hover:bg-primary/90"
                size="lg"
            >
                <Wallet className="w-4 h-4 mr-2" />
                Connect Wallet
            </Button>
        );
    }

    if (!isConnected) {
        return (
            <Button
                onClick={() => connect({
                    connector: injected()
                })}
                className="bg-primary hover:bg-primary/90"
                size="lg"
            >
                <Wallet className="w-4 h-4 mr-2" />
                Connect Wallet
            </Button>
        )
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="outline"
                    className="border-green-200 bg-green-50 hover:bg-green-10"
                >
                    <Badge
                        variant="secondary"
                        className="bg-green-500 text-white mr-2"
                    >
                        <User className="w-3 h-3 mr-1" />
                        Connected
                    </Badge>
                    {formatAddress(address!)}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem onClick={copyAddress}>
                    {
                        copied ? (
                            <Check className="w-4 h-4 mr-2" />
                        ) : (
                            <Copy className="w-4 h-4 mr-2" />
                        )
                    }
                    {copied ? 'Copied' : 'Copy Address'}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => disconnect()}>
                    <LogOut className="w-4 h-4 mr-2" />
                    Disconnect
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

export default ConnectWallet;