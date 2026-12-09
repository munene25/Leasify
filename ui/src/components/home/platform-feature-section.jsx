import Button from "@components/button";
import { ChevronRight } from "lucide-react";
import { cn } from "cn";

const miniatureHouseImage = "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1373&auto=format";
const houseKeysImage = "https://images.unsplash.com/photo-1578088085518-738839b57548?q=80&w=1170&auto=format";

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

				<FeatureRow
					image={miniatureHouseImage}
					alt="Smiling young woman holding retro camera"
					headline="Direct, simple transparent."
					text="No agents, no middlemen, and no extra agency fees standing between you and your new home."
				/>
				<FeatureRow
					image={houseKeysImage}
					alt="Picture of house keys laid ontop of an open book"
					headline="Reserve without the hassle."
					text="You can now reserve an apartment without making a payment upfront. Secure your unit first, then sort out payment at your convenience."
					reverse
				/>
			</article>
		</section>
	);
};

export default PlatformFeatureSection;

const FeatureRow = ({ image, alt, headline, text, reverse }) => {
	return (
		<div className="grid items-center grid-cols-2 group gap-x-4 gap-y-8 col-span-full justify-items-end" dir={reverse ? "rtl" : "ltr"}>
			<div className={cn("space-y-2 col-span-full md:col-span-1", { "md:text-left": reverse }, { "md:text-right": !reverse })} dir="ltr">
				<h3>{headline}</h3>
				<p className="text-muted-foreground">{text}</p>
			</div>
			<div className="relative flex overflow-hidden rounded-lg isolate md:h-80 xl:h-92 col-span-full md:col-span-1">
				<img src={image} alt={alt} className="w-full transition-transform duration-500 bject-cover aspect-4/3 group-hover:scale-105" />
			</div>
		</div>
	);
};
