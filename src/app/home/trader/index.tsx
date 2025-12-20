"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useRouter } from "next/navigation";

const Trader = () => {
	return (
		<div>
			<div>Become a crypto trader in seconds</div>
			<div>We've got everything you need to start trading.</div>
			<div></div>
			<div>
				<Button></Button>
			</div>
		</div>
	);
};

const TraderCard = ({
	image,
	title,
	description,
	buttonLabel,
	buttonURL,
}: {
	image: string;
	title: string;
	description: string;
	buttonLabel: string;
	buttonURL: string;
}) => {
	const router = useRouter();
	return (
		<Card>
			<CardContent>
				<div>
					<img src={image} alt="" />
				</div>
				<div>{title}</div>
				<div>{description}</div>
				<div>
					<Button
						onClick={(e) => {
							e.preventDefault();
							e.stopPropagation();
							router.push(buttonURL);
						}}
					>
						{buttonLabel}
					</Button>
				</div>
			</CardContent>
		</Card>
	);
};
