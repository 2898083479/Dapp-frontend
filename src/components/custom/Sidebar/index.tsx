import { Home, Users, DollarSign, Settings, Divide } from "lucide-react";

const Sidebar = () => {
	return (
		<aside className="w-64 bg-white border-r border-gray-200 flex flex-col p-4">
			<h1 className="text-xl font-bold mb-6">Sleek</h1>
			<nav className="space-y-3">
				<a
					href="#"
					className="flex items-center gap-3 text-blue-600 font-medium"
				>
					<Home size={25} />
					Dashboard
				</a>
				<a
					href="#"
					className="flex items-center gap-3 text-gray-600 hover:text-blue-600 font-medium"
				>
					<Users size={25} />
					Audience
				</a>
				<a
					href="#"
					className="flex items-center gap-3 text-gray-600 hover:text-blue-600 font-medium"
				>
					<DollarSign size={25} /> Income
				</a>
			</nav>
			<div className="mt-auto pt-6 border-t border-gray-200">
				<a
					href="#"
					className="flex items-center gap-3 text-gray-500 hover:text-red-500"
				>
					<Settings size={25} /> Logout
				</a>
			</div>
		</aside>
	);
};

export default Sidebar;
