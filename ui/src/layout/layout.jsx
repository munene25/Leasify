import "lenis/dist/lenis.css";
import { ReactLenis } from "lenis/react";

import { Toaster } from "@shadcn/ui/sonner";

import MainContent from "@layout/main-content";

import Header from "@components/header/header";

const Layout = ({ children }) => {
	return (
		<>
			<ReactLenis root options={{ lerp: undefined, duration: 0.8 }} />
			<Toaster />
			<Header />
			<MainContent>{children}</MainContent>
		</>
	);
};

export default Layout;
