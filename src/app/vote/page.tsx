"use client";

import "@rainbow-me/rainbowkit/styles.css";
import {
	getDefaultConfig,
	RainbowKitProvider,
	ConnectButton,
} from "@rainbow-me/rainbowkit";
import { WagmiProvider, useAccount } from "wagmi";
import { sepolia } from "wagmi/chains";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import GovUI from "../component/GovUI";

const config = getDefaultConfig({
	appName: "Vote Dapp",
	projectId: "16fe0410d38b4bf4e1c323eb73209814",
	chains: [sepolia],
	ssr: true, // 用的Next.js 服务端渲染框架，开启SSR
});

const queryClient = new QueryClient();

export default function App() {
	return (
		<WagmiProvider config={config}>
			<QueryClientProvider client={queryClient}>
				<RainbowKitProvider>
					<div className="min-h-screen bg-background text-foreground p-6">
						<header className="flex justify-between items-center mb-8">
							<h1 className="text-4xl font-bold">💎 Shadcn Web3 DApp</h1>
							<ConnectButton />
						</header>
						<main className="max-w-3xl mx-auto">
							<GovUI />
						</main>
					</div>
				</RainbowKitProvider>
			</QueryClientProvider>
		</WagmiProvider>
	);
}
