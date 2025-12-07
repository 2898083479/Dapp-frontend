import { createConfig, http } from 'wagmi';
import { mainnet, sepolia, polygon } from 'wagmi/chains';
import { injected, walletConnect } from 'wagmi/connectors';

export const config = createConfig({
    chains: [mainnet, sepolia, polygon],
    connectors: [
        injected(),
        walletConnect({ projectId: process.env.NEXT_PUBLIC_WC_PROJECT_ID! }),
    ],
    transports: {
        [mainnet.id]: http(),
        [sepolia.id]: http(),
        [polygon.id]: http(),
    }
})

//合约地址配置
export const CONTRACT_ADDRESSES = {
    DEX_TOKEN: "0x",
    LIQUIDITY_POOL: "0x...",
} as const;