import HomeNav from "./nav";

export default function HomeLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<div className="bg-[#f7f9fc] text-gray-800">
			<HomeNav />
			<main>{children}</main>
		</div>
	);
}
