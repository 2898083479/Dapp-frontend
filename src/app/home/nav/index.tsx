"use client";
import { Button } from "@/components/ui/button";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useRouter } from "next/navigation";

const HomeNav = () => {
	const router = useRouter();
	return (
		<div className="w-full flex flex-row items-center border-b-2 p-3 gap-[36px]">
			<div
				className="text-black font-bold text-[45px] cursor-pointer"
				onClick={() => {
					router.push("/home");
				}}
			>
				Bitcloud
			</div>
			<Separator orientation="vertical" className="h-8" />
			<div>
				<nav className="flex flex-row gap-5 font-bold text-[24px]">
					<a href="#" className="text-gray-300 hover:text-gray-500">
						Exchange
					</a>
					<a href="#" className="text-gray-300 hover:text-gray-500">
						Buy Crypto
					</a>
					<a href="#" className="text-gray-300 hover:text-gray-500">
						Market
					</a>
					<a href="#" className="text-gray-300 hover:text-gray-500">
						Discover
					</a>
				</nav>
			</div>
			<div className="ml-auto flex flex-row gap-9 items-center">
				<div>
					<Select>
						<SelectTrigger className="w-[180px] h-[45px] rounded-full">
							<SelectValue placeholder="Please Select" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="1">EN/USD</SelectItem>
						</SelectContent>
					</Select>
				</div>
				<div className="flex flex-row gap-2">
					<Button className="bg-blue-600 hover:bg-blue-700 w-[150px] h-[45px] text-[18px] rounded-full">
						Sign up
					</Button>
					<Button
						variant="secondary"
						className="w-[150px] h-[45px] text-[18px] border border-gray-400 rounded-full"
					>
						Login
					</Button>
				</div>
			</div>
		</div>
	);
};

export default HomeNav;
