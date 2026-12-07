import { useNavigate } from "react-router-dom";
import { LogIn } from "lucide-react";

import logoLight from "@assets/logo/logo-light.svg";

import MenuItem from "@components/header/menu-item";
import Button from "@components/button";
import { Container } from "@components/container";

export default function Header() {
	const navigate = useNavigate();
	return (
		<header className="fixed inset-0 flex items-center justify-center h-fit bg-primary z-1 w-svw">
			<Container>
				<nav className="flex items-center justify-between">
					{/* Left-most Logo icon and text */}
					<figure className="w-fit">
						<img src={logoLight} alt="Leasify Logo" />
					</figure>

					{/* Navlinks Center*/}
					<nav className="inline-flex gap-2 w-fit">
						<MenuItem text="Home" navigateTo="/" />
						<MenuItem text="Apartments" navigateTo="/apartments" />
						<MenuItem text="How-it-works" navigateTo="/flow" />
						<MenuItem text="Ammenities" navigateTo="/amenities" />
						<MenuItem text="Support" navigateTo="/support" />
					</nav>

					{/* Sign up sign in */}
					<div className="flex items-center gap-2">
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
				</nav>
			</Container>
		</header>
	);
}
