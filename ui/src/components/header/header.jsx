import { useNavigate } from "react-router-dom";
import { LogIn } from "lucide-react";

import logoLight from "@assets/logo/logo-light.svg";

import MenuItem from "@components/header/menu-item";
import MobileMenu from "@components/header/mobile-menu";
import Button from "@components/button";

export default function Header() {
	const navigate = useNavigate();
	return (
		<header className="fixed inset-0 flex items-center justify-center h-fit bg-primary z-1 w-svw">
			<div className="hidden inner-container lg:grid">
				{/* Left-most Logo icon and text */}
				<img src={logoLight} alt="Leasify Logo" className="col-span-2" />

				{/* Navlinks Center*/}
				<nav className="inline-flex *:px-2 col-span-7">
					<MenuItem text="Home" navigateTo="/" />
					<MenuItem text="Apartments" navigateTo="/apartments" />
					<MenuItem text="How-it-works" navigateTo="/flow" />
					<MenuItem text="Ammenities" navigateTo="/amenities" />
					<MenuItem text="Support" navigateTo="/support" />
				</nav>

				{/* Sign up sign in */}
				<div className="flex items-center justify-end col-span-3">
					{/* Login */}
					<Button variant="muted" className="px-4 text-sm" onClick={() => navigate("/login")}>
						Login
						<LogIn size={12} />
					</Button>

					{/* Signup */}
					<Button variant="primary" className="px-4 text-sm shadow-none" onClick={() => navigate("/signup")}>
						Sign up
					</Button>
				</div>
			</div>
			<div className="inner-container lg:hidden h-14">
				<img src={logoLight} alt="Leasify Logo" className="col-span-8"/>
				<MobileMenu/>
			</div>
		</header>
	);
}
