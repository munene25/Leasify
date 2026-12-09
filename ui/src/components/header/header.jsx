import { useNavigate } from "react-router-dom";
import { LogIn } from "lucide-react";

import logoLight from "@assets/logo/logo-light.svg";

import MenuItem from "@components/header/menu-item";
import MobileMenu from "@components/header/mobile-menu";
import Button from "@components/button";

export default function Header() {
	const navigate = useNavigate();
	return (
		<header className="fixed inset-0 h-14 bg-primary z-1 w-svw">
			<div className="h-full grid-cols-4 inner-container lg:grid-cols-12">
				{/* Left-most Logo icon and text */}
				<figure onClick={() => navigate("/")} className="col-span-2 cursor-pointer">
					<img src={logoLight} alt="Leasify Logo" className="object-cover py-4 shrink-0" />
				</figure>

				{/* Navlinks Center*/}
				<nav className="hidden lg:inline-flex *:px-2 col-span-7">
					<MenuItem text="Home" navigateTo="/" />
					<MenuItem text="Apartments" navigateTo="/apartments" />
					<MenuItem text="How-it-works" navigateTo="/flow" />
					<MenuItem text="Ammenities" navigateTo="/amenities" />
					<MenuItem text="Support" navigateTo="/support" />
				</nav>

				{/* Sign up sign in */}
				<div className="items-center hidden justify-self-end lg:col-span-3 lg:flex">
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
				<div className="col-span-2 lg:hidden justify-self-end">
					<MobileMenu />
				</div>
			</div>
		</header>
	);
}
