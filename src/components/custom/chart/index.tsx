"use client";

import { ResponsiveContainer, Area, AreaChart } from "recharts";
import { Card, CardContent } from "@/components/ui/card";

const CustomChart = ({
	color,
	chartData,
}: {
	color: string;
	chartData: Record<string, any>[];
}) => {
	return (
		<Card className="border-none shadow-none bg-transparent">
			<CardContent className="p-2">
				<ResponsiveContainer width={100} height={40}>
					<AreaChart
						data={chartData}
						margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
					>
						<defs>
							<linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
								<stop offset="5%" stopColor="#22c55e" stopOpacity={0.6} />
								<stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
							</linearGradient>
							<linearGradient id="redGradient" x1="0" y1="0" x2="0" y2="1">
								<stop offset="5%" stopColor="#ef4444" stopOpacity={0.6} />
								<stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
							</linearGradient>
						</defs>

						<Area
							type="monotone"
							dataKey="amount"
							stroke={color}
							fill={
								color === "red" ? "url(#redGradient)" : "url(#greenGradient)"
							}
							strokeWidth={2}
							dot={false}
						/>
					</AreaChart>
				</ResponsiveContainer>
			</CardContent>
		</Card>
	);
};

export default CustomChart;
