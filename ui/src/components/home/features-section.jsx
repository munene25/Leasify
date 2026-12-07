import { KeyRound, Wifi, MapPin } from "lucide-react";

import hexPattern from "@assets/hex-pattern.svg";
import { Section, Container } from "@components/container";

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
		<Section className="bg-secondary text-secondary-foreground h-fit rounded-b-3xl">
			<Container className="grid items-center grid-cols-1 lg:grid-cols-3 md:gap-12">
				<div className="space-y-2 lg:col-span-2">
					<h2>Built around student life.</h2>
					<p>
						Bisika apartments sits in Kangaru area, 15 min away from Embu University, Bisika Apartments is a home designed to be simple, dependable
						and make student life feel effortless and lets you focus on what is important.
					</p>
					<div className="grid justify-center grid-cols-1 gap-4 md:grid-cols-3 lg:gap-8">
						{features.map(({ icon, title, description }) => (
							<FeatureHighlights key={title} Icon={icon} title={title} description={description} />
						))}
					</div>
					<div className="py-4"></div>
				</div>
				<img src={hexPattern} alt="Abstract pattern" className="hidden w-full lg:block" />
			</Container>
		</Section>
	);
};

const FeatureHighlights = ({ Icon, title, description }) => {
	return (
		<div className="space-y-2">
			<div className="flex items-center gap-1">
				<Icon className="size-4 text-primary shrink-0" />
				<h4 className="font-semibold text-foreground whitespace-nowrap">{title}</h4>
			</div>

			<p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
		</div>
	);
};

export default FeatureSection;
