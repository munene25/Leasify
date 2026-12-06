import { useEffect, useState } from "react";

import Bisika from "@assets/images/bisika-image.webp";
import { Section, Container } from "@components/container";
import Button from "@components/button";
import api from "@api/api";


const HeroSection = () => {
	const [minRent, setMinRent] = useState(null);
	const [available, setAvailable] = useState(null);

	useEffect(() => {
		const fetchMinRent = async (defaultVal) => {
			try {
				const { data } = await api.get("/apartments", {
					params: { order_by: "rent" },
				});
				return Math.round(data.results[0].rent).toLocaleString("en-US");
			} catch (error) {
				return defaultVal;
			}
		};

		const fetchAvailable = async (defaultVal) => {
			try {
				const { data } = await api.get("/apartments", {
					params: { rentable: true },
				});
				return data?.count ?? defaultVal;
			} catch (error) {
				return defaultVal;
			}
		};

		setMinRent(fetchMinRent(7500));
		setAvailable(fetchAvailable("Some"));
	}, []);

	return (
		<Section className="relative">
			<img src={Bisika} className="absolute inset-0 object-cover w-full h-full -z-1 brightness-40" alt="Front elevation image of Bisika Apartments" />

			<Container size="narrow">
				<div className="max-w-2xl py-16 mx-auto space-y-4">
					<h1 className="text-secondary">Find your next home.</h1>
					<p className="text-primary-foreground/70">
						Find available units at Bisika Apartments in Kangaru. Browse, reserve and make booking online. No Agent. No extra Fees. No waiting on
						Landlord to call back
					</p>
					<div className="flex items-baseline gap-2 text-primary-foreground/70">
						<span>Starting</span>
						<span className="text-2xl font-bold text-primary-foreground"> KShs {minRent}</span>

						<span>/month | No deposit required</span>
						<span> | {available} units available</span>
					</div>

					<div className="flex justify-start gap-4">
						<Button variant="primary" className="px-16 py-4">
							Book Now
						</Button>
						<Button variant="outline" className="px-16 py-4">
							How It Works
						</Button>
					</div>
				</div>
			</Container>
		</Section>
	);
};

export default HeroSection;
