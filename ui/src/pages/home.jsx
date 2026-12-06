import { KeyRound, Wifi, MapPin } from "lucide-react";

import hexPattern from "@assets/hex-pattern.svg";

import FeatureHighlights from "@components/home/feature-highlights";
import { Section, Container } from "@components/container";
import HeroSection from "@components/home/hero-section";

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

const HomePage = () => {
	return (
		<>
			<HeroSection />
			<Section className="bg-secondary h-fit rounded-b-3xl">
				<Container className="flex gap-4 md:gap-12">
					<div className="space-y-2">
						<h2>Built around student life.</h2>
						<p>
							Bisika apartments sits in Kangaru area, 15 min away from Embu University, Bisika Apartments is a home designed to be simple, dependable
							and make student life feel effortless and lets you focus on what is important.
						</p>
						<div className="py-4">
							<FeatureHighlights features={features} />
						</div>
					</div>
					<img src={hexPattern} alt="Abstract pattern" className="w-full md:col-span-2" />
				</Container>
			</Section>
		</>
	);
};

export default HomePage;
