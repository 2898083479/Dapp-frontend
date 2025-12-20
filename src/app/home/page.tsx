import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { BlockchainData } from "./mock";
import { CirclePoundSterling } from "lucide-react";
import LearnCrypto from "./learn-crypto";
import MarketTrend from "./market-trend";

export default function HomePage() {
	return (
		<div className="w-full flex flex-col gap-10 p-5">
			<div className="w-full flex flex-col gap-6 items-center justify-center">
				<div className="w-full flex flex-row">
					<div className="flex flex-col items-start justify-center max-w-3xl mx-auto text-left space-y-6">
						<h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-tight">
							Buy & sell
							<br className="hidden md:block" />
							crypto in minutes
						</h1>
						<p className="text-lg md:text-xl text-gray-500 max-w-2xl">
							Trade Bitcoin, Ethereum, USDT, and the top altcoins on the
							legendary crypto asset exchange.
						</p>

						<Button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full text-lg font-medium transition-all">
							Get started now
						</Button>
					</div>
					<div>
						<img src="/wallet.png" alt="123" />
					</div>
				</div>
				<div className="w-[70%] grid grid-cols-4 items-center justify-center gap-9 bg-gray-100 border box-border rounded-3xl p-10">
					{Array.isArray(BlockchainData) &&
						BlockchainData.map((data) => {
							return (
								<BlockchainCard
									icon={data.icon}
									name={data.name}
									rate={data.rate}
									amount={data.amount}
								/>
							);
						})}
				</div>
			</div>
			<LearnCrypto />
			<MarketTrend />
		</div>
	);
}

const BlockchainCard = ({
	icon,
	name,
	rate,
	amount,
}: {
	icon: string;
	name: string;
	rate: string;
	amount: number;
}) => {
	return (
		<Card className="p-6 border border-none hover:bg-gray-200 cursor-pointer">
			<CardHeader>
				<CirclePoundSterling size={45} />
			</CardHeader>
			<CardContent>
				<div className="flex flex-row items-center gap-3">
					<span className="text-gray-500 font-bold">{name}</span>
					<span
						className="text-white border rounded-full px-3 py-1"
						style={{
							backgroundColor: rate?.[0] === "-" ? "red" : "#22c55e",
						}}
					>
						{rate}
					</span>
				</div>
				<div className="text-black font-bold text-[36px]">{amount}</div>
				<div className="text-gray-500">{amount}</div>
			</CardContent>
		</Card>
	);
};
