import { KeyRound, Wifi, MapPin } from "lucide-react";

import hexPattern from "@assets/hex-pattern.svg";

const features = [
	{
		icon: KeyRound,
		title: "Secure Living.",
		description: "24/7 guarded access, day and night.",
	},
	{
		icon: Wifi,
		title: "Stay connected.",
		description: "Shared Wi-Fi for work, study and leisure.",
	},
	{
		icon: MapPin,
		title: "Convenience.",
		description: "Located just 15 mins away from Embu University.",
	},
];

const FeatureSection = () => {
	return (
		<section className="outer-container bg-secondary text-secondary-foreground h-fit rounded-b-3xl">
			<article className="inner-container">
				<div className="space-y-8 lg:space-y-12 col-span-full lg:col-span-8">
					<div className="space-y-2">
						<h2>Built around student life.</h2>
						<p>
							Bisika apartments sits in Kangaru area, 15 min away from Embu University, Bisika Apartments is a home designed to be simple, dependable
							and make student life feel effortless and lets you focus on what is important.
						</p>
					</div>
					<div className="grid grid-cols-2 gap-8 md:grid-cols-3">
						{features.map(({ icon, title, description }) => (
							<FeatureHighlights key={title} Icon={icon} title={title} description={description} />
						))}
					</div>
					<div className="py-4"></div>
				</div>
				<img src={hexPattern} alt="Abstract pattern" className="hidden w-full col-span-4 lg:block" />
			</article>
		</section>
	);
};

const FeatureHighlights = ({ Icon, title, description }) => {
	return (
		<div className="space-y-2">
			<div className="flex items-center gap-2.5">
				<Icon className="size-5 text-primary shrink-0" />
				<h4 className="font-semibold text-foreground whitespace-nowrap">{title}</h4>
			</div>

			<p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
		</div>
	);
};

export default FeatureSection;
