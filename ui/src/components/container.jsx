import { cn } from "cn"; // adjust to your alias

const sizes = {
	narrow: "max-w-3xl", // 768px: forms, text-heavy pages
	default: "max-w-7xl", // 1280px: standard page content
	full: "max-w-none",
};

/** Centres content and caps its width. Width is a max, so it shrinks on small screens. */
const Container = ({ as: Tag = "div", size = "default", className, ...props }) => (
	<Tag className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", sizes[size], className)} {...props} />
);

/** Full-width band (put the background here) with consistent vertical rhythm. */
const Section = ({ className, ...props }) => (
	<section className={cn("w-full py-12 md:py-16 lg:py-24", className)} {...props} />
);

export {Section, Container};
