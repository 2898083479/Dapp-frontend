import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { marketData, chartData } from "./mock";
import CustomChart from "@/components/custom/chart";

const MarketTrend = () => {
	return (
		<div className="w-full flex flex-col gap-10 items-center justify-center">
			<div className="w-full max-w-[1600px] flex flex-row items-center justify-between">
				<div className="text-black text-[56px] font-bold">Market trend</div>
				<div>
					<Button className="rounded-full border border-gray-400 bg-transparent text-gray-800 hover:text-white hover:bg-gray-800 p-[24px_36px]">
						View more
					</Button>
				</div>
			</div>
			<div className="w-full max-w-[1600px] flex flex-row gap-5 items-center justify-start">
				<span className="hover:text-white hover:bg-gray-400 p-[7px_20px] rounded-full cursor-pointer">
					All
				</span>
				<span className="hover:text-white hover:bg-gray-400 p-[7px_20px] rounded-full cursor-pointer">
					DeFi
				</span>
				<span className="hover:text-white hover:bg-gray-400 p-[7px_20px] rounded-full cursor-pointer">
					Innovation
				</span>
				<span className="hover:text-white hover:bg-gray-400 p-[7px_20px] rounded-full cursor-pointer">
					POS
				</span>
				<span className="hover:text-white hover:bg-gray-400 p-[7px_20px] rounded-full cursor-pointer">
					NFT
				</span>
				<span className="hover:text-white hover:bg-gray-400 p-[7px_20px] rounded-full cursor-pointer">
					POW
				</span>
				<span className="hover:text-white hover:bg-gray-400 p-[7px_20px] rounded-full cursor-pointer">
					Storage
				</span>
			</div>
			<div className="w-full max-w-[1600px]">
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead className="text-[20px]">#</TableHead>
							<TableHead className="text-[20px]">Name</TableHead>
							<TableHead className="text-[20px]">Price</TableHead>
							<TableHead className="text-[20px]">24h change</TableHead>
							<TableHead className="text-[20px]">Chart</TableHead>
							<TableHead className="text-[20px] text-center">Trade</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{Array.isArray(marketData) &&
							marketData.map((data) => {
								return (
									<TableRow className="hover:bg-gray-300">
										<TableCell className="text-gray-400 text-[20px]">
											{data.number}
										</TableCell>
										<TableCell className="text-gray-400 text-[20px]">
											<div className="flex flex-row gap-3 items-center ">
												<span>{data.name.icon}</span>
												<span className="text-black">{data.name.label}</span>
												<span>{data.name.symbol}</span>
											</div>
										</TableCell>
										<TableCell className="text-[20px]">{data.price}</TableCell>
										<TableCell>
											<span
												className="text-[20px]"
												style={{
													color: data.rate[0] === "-" ? "red" : "green",
												}}
											>
												{data.rate}
											</span>
										</TableCell>
										<TableCell>
											<div className="bg-transparent w-[100px] h-[40px]">
												<CustomChart
													color={data.rate[0] === "-" ? "red" : "green"}
													chartData={chartData}
												/>
											</div>
										</TableCell>
										<TableCell className="text-center">
											<Button className="rounded-full text-[20px] border border-gray-400 bg-transparent text-gray-800 hover:text-white hover:bg-gray-800 p-[20px_30px]">
												Trade
											</Button>
										</TableCell>
									</TableRow>
								);
							})}
					</TableBody>
				</Table>
			</div>
		</div>
	);
};

export default MarketTrend;
