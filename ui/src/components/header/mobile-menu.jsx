import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { cn } from "cn";

import { Menu, X, LogIn, Building } from "lucide-react";

import Button from "@components/button";
import MenuItem from "@components/header/menu-item";

const MobileMenu = () => {
	const [isOpen, setIsOpen] = useState(false);
	const navigate = useNavigate();
	const closeMenu = () => setIsOpen(false);

	const handleNavigate = (path) => {
		closeMenu();
		navigate(path);
	};

	return (
		<div className="justify-self-end">
			<div
				aria-hidden="true"
				className={`fixed inset-0 top-14 -z-1 backdrop-blur-sm transition-opacity duration-200 ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
				onClick={() => setIsOpen(false)}
			/>
			<Button
				type="button"
				variant="primary"
				className="relative z-10 px-0 bg-transparent shadow-none"
				aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
				aria-expanded={isOpen}
				aria-controls="mobile-navigation"
				onClick={() => setIsOpen(!isOpen)}>
				{isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
			</Button>
			<div
				id="mobile-navigation"
				aria-label="Mobile navigation"
				aria-hidden={!isOpen}
				className={cn({
					"absolute inset-x-0 top-full z-15 rounded-b bg-primary p-4 shadow-md duration-200 ease-in-out": true,
					"translate-y-0 opacity-100": isOpen,
					"pointer-events-none -translate-y-5 opacity-0": !isOpen,
				})}>
				<div className="grid-cols-1 gap-4 inner-container">
					<nav className="space-y-4">
						<MenuItem text="Home" navigateTo="/" onClick={closeMenu} />
						<MenuItem text="Apartments" navigateTo="/apartments" onClick={closeMenu} />
						<MenuItem text="How-it-works" navigateTo="/flow" onClick={closeMenu} />
						<MenuItem text="Ammenities" navigateTo="/amenities" onClick={closeMenu} />
						<MenuItem text="Support" navigateTo="/support" onClick={closeMenu} />
					</nav>
					{/* <hr className="border-border/50"/> */}
					<div className="flex gap-4 pt-16">
						<Button variant="muted" className="px-4 text-sm w-fit" onClick={() => handleNavigate("/login")}>
							Login <LogIn size={12} />
						</Button>
						<Button variant="outline" className="px-4 text-sm shadow-none w-fit" onClick={() => handleNavigate("/signup")}>
							Sign up
						</Button>
					</div>

					<hr className="border-border/50" />
					<div className="flex items-center gap-3">
						<span className="flex items-center justify-center p-2 rounded-lg bg-background">
							<Building size={25} className="text-foreground" />
						</span>

						<div className="space-y-0.5">
							<p className="text-sm font-semibold text-primary-foreground">Bisika Apartments</p>
							<p className="text-xs text-primary-foreground/60">A place to feel at home.</p>
						</div>

						<span className="ml-auto text-xs text-primary-foreground/70">Kangaru, Embu</span>
					</div>
				</div>
			</div>
		</div>
	);
};

export default MobileMenu;
