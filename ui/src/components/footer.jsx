import { NavLink } from "react-router-dom";
import { cn } from "cn";
import { Bot, Phone, Mail } from "lucide-react";

import Logo from "@components/logo";

const Footer = () => {
	return (
		<footer className="relative isolate outer-container bg-accent">
			<div className="items-start py-12 inner-container gap-y-16">
				{/* Branding */}
				<div className="grid grid-cols-4 col-span-full lg:col-span-6 gap-y-4">
					<Logo variant="dark" className="col-span-full"></Logo>
					<div className="space-y-2 text-sm text-secondary-foreground col-span-full">
						<p>Manyatta, Embu.</p>
						<p>Kangaru, Off Embu-Meru Highway.</p>
						<p>P.O. BOX 60034-00200, Nairobi.</p>
						<p>Kenya.</p>
					</div>
					<div className="flex gap-12 col-span-full">
						<tag>
							<h4 className="text-sm uppercase">Phone</h4>
							<div className="inline-flex items-center gap-1.5">
								<Phone size={15} />
								<FooterLink href="tel:+254110110110" text="+254 110 110 110" />
							</div>
						</tag>
						<tag>
							<h4 className="text-sm uppercase">Email</h4>
							<div className="inline-flex items-center gap-1.5">
								<Mail size={15}  />
								<FooterLink href="mailto:support@leasify.com" text="support@Leasify.com" />
							</div>
						</tag>
					</div>
				</div>
				{/* Quick Links */}
				<FooterLinkContainer heading="Quick Links">
					<FooterLink to="/apartments" text="Apartments" />
					<FooterLink to="/about" text="Support" />
					<FooterLink to="/careers" text="FAQs" />
					<FooterLink to="/faq" text="Reach Out" />
				</FooterLinkContainer>
				{/* Legal */}
				<FooterLinkContainer heading="Legal">
					<FooterLink to="/cookie-policy" text="Cookie Policy" />
					<FooterLink to="/terms-and-conditions" text="Terms and Conditions" />
					<FooterLink to="/privacy-policy" text="Privacy Policy" />
				</FooterLinkContainer>
				{/* Social */}
				<FooterLinkContainer heading="Social">
					<div className="flex gap-4">
						<SocialLink Icon={Bot} />
						<SocialLink Icon={Bot} />
						<SocialLink Icon={Bot} />
					</div>
				</FooterLinkContainer>
			</div>

			{/* (Copyright) */}
			<div className="absolute bottom-4 justify-self-center">
				<span className="text-sm font-medium tracking-tight text-muted-foreground">© 2026 Leasify. All rights reserved.</span>
			</div>
		</footer>
	);
};
const FooterLinkContainer = ({ heading, children }) => {
	return (
		<div className="col-span-4 space-y-2 lg:col-span-2">
			<h4>{heading}</h4>
			<nav className="space-y-3 text-sm">{children}</nav>
		</div>
	);
};

const FooterLink = ({ to, text, href }) => {
	const className =
		"block underline transition-all duration-100 cursor-pointer text-secondary-foreground hover:text-secondary-foreground/80 active:text-secondary-foreground/80";
	if (to) {
		return (
			<NavLink className={({ isActive }) => cn(className, { "font-bold": isActive })} to={to}>
				{text}
			</NavLink>
		);
	}
	return (
		<a href={href} target="_blank" rel="noopener noreferrer" className={className}>
			{text}
		</a>
	);
};

const SocialLink = ({ Icon }) => {
	return (
		<div className="flex items-center justify-center p-2 border shadow-sm cursor-pointer border-secondary-foreground rounded-xl text-secondary-foreground hover:opacity-80">
			<Icon size={15} />
		</div>
	);
};

export default Footer;
