import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CrypoData } from "./mock";

const LearnCrypto = () => {
	return (
		<div className="w-full flex flex-col gap-8 items-center justify-center px-8">
			<div className="w-full max-w-[1600px] flex flex-row items-center justify-between">
				<div className="text-black text-[48px] font-bold">Learn crypt</div>
				<Button className="rounded-full border border-gray-300 text-black hover:text-white text-[16px] bg-slate-50 px-9 py-6">
					View more
				</Button>
			</div>
			<div className="w-full max-w-[1600px] flex flex-row gap-3 items-center justify-start">
				<Button className="bg-transparent hover:bg-slate-500 text-gray-400 hover:text-white rounded-full">
					All
				</Button>
				<Button className="bg-transparent hover:bg-slate-500 text-gray-400 hover:text-white rounded-full">
					Bitcoin
				</Button>
				<Button className="bg-transparent hover:bg-slate-500 text-gray-400 hover:text-white rounded-full">
					Blockchain
				</Button>
				<Button className="bg-transparent hover:bg-slate-500 text-gray-400 hover:text-white rounded-full">
					Tutorial
				</Button>
			</div>
			<div className="w-full max-w-[1600px] grid grid-cols-2 gap-6">
				{Array.isArray(CrypoData) &&
					CrypoData.map((data, index) => (
						<CryptoCard
							key={index}
							image={data.image}
							title={data.title}
							description={data.description}
							date={data.date}
						/>
					))}
			</div>
		</div>
	);
};

const CryptoCard = ({
	image,
	title,
	description,
	date,
}: {
	image: string;
	title: string;
	description: string;
	date: string;
}) => {
	return (
		<Card>
			<CardHeader>
				<img src={image} alt="" />
			</CardHeader>
			<CardContent className="w-full flex flex-col gap-3">
				<div className="w-full flex flex-row gap-3 items-center justify-between">
					<span className="flex flex-col gap-2">
						<p className="text-black text-[24px] font-bold">{title}</p>
						<p className="text-gray-400 text-[20px]">{description}</p>
					</span>
					<span>
						<Button className="rounded-full border border-gray-400 p-[20px_24px] text-gray-800 bg-white hover:text-white hover:bg-gray-600">
							Learn more
						</Button>
					</span>
				</div>
				<div className="text-gray-400 text-[20px]">{date}</div>
			</CardContent>
		</Card>
	);
};

export default LearnCrypto;
