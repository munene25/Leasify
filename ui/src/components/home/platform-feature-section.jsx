import Button from "@components/button";
import { ChevronRight } from "lucide-react";
import { cn } from "cn";

const image1 = "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1373&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
const image2 = "https://images.unsplash.com/photo-1578088085518-738839b57548?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

const PlatformFeatureSection = () => {
	return (
		<section className="outer-container bg-card">
			<article className="grid-cols-1 inner-container md:grid-cols-12">
				<header className="space-y-2 col-span-full">
					<h5 className="text-accent-foreground">Why our platform?</h5>
					<hr />
					<hgroup className="flex items-center justify-between">
						<h2>Built for convenience</h2>
						<Button variant="tertiaryAlt" className="text-sm">
							Compare with other methods <ChevronRight size={12} />
						</Button>
					</hgroup>
				</header>

				<ImageWithText
					image={image1}
					alt="Smiling young woman holding retro camera"
					headline="Direct, simple transparent."
					text="No agents, no middlemen, and no extra agency fees standing between you and your new home."
				/>
				<ImageWithText
					image={image2}
					alt="Smiling young woman holding retro camera"
					headline="Direct, simple transparent."
					reverse
					text="No agents, no middlemen, and no extra agency fees standing between you and your new home."
				/>
			</article>
		</section>
	);
};

export default PlatformFeatureSection;

const ImageWithText = ({ image, alt, headline, text, reverse }) => {
	return (
		<div className="grid items-center grid-cols-5 gap-x-8 gap-y-8 md:justify-items-end col-span-full" dir={reverse ? "rtl" : "ltr"}>
			<div className={cn("space-y-2 col-span-full md:col-span-2", { "md:text-left": reverse }, { "md:text-right": !reverse })} dir="ltr">
				<h3>{headline}</h3>
				<p className="text-muted-foreground">{text}</p>
			</div>
			<div className="flex md:h-80 xl:h-92 col-span-full md:col-span-3">
				<div className="md:flex hidden *:w-3 *:h-full">
					<div className="rounded-l-lg shadow-md scale-y-80 bg-background/80" />
					<div className="rounded-l-lg shadow-md scale-y-85 bg-background/70" />
					<div className="scale-y-90 rounded-l-lg shadow-md bg-background/60" />
					<div className="scale-y-95 rounded-l-lg shadow-md bg-background/50" />
				</div>
				<img src={image} alt={alt} className="object-cover rounded-lg shadow-md aspect-4/3" />
			</div>
		</div>
	);
};
