import { useEffect, useState } from "react";

import Bisika from "@assets/images/bisika-image.webp";
import Image from "@components/image";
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
			} catch (error) {return defaultVal}
		};

		setMinRent(fetchMinRent(7500));
		setAvailable(fetchAvailable("Some"));
	}, []);

	return (
		<section className="relative pt-80 section">
			<div className="absolute inset-0 -z-1">
				<Image src={Bisika} className="brightness-40 bg-primary-foreground" />
			</div>

			<div className="container max-w-7xl">
				<div className="max-w-2xl py-8 ml-auto space-y-4">
					<h1 className="text-secondary">Find your next home.</h1>
					<p className="text-primary">
						Find available units at Bisika Apartments in Kangaru. Browse, reserve and make booking online. No Agent. No extra Fees. No waiting on
						Landlord to call back
					</p>
					<div className="flex items-baseline gap-4">
						<span className="text-sm text-secondary-foreground">Starting</span>
						<span className="text-xl font-bold text-primary"> KShs {minRent}</span>

						<span className="text-sm text-secondary-foreground">/month | No deposit required</span>
						<span className="text-sm text-secondary-foreground"> | {available} units available</span>
					</div>

					<div className="flex justify-start gap-4">
						<Button variant="primaryStyle" className="px-16 py-4">
							Book Now
						</Button>
						<Button variant="secondaryStyle" className="px-16 py-4">
							How It Works
						</Button>
					</div>
				</div>
			</div>
		</section>
	);
};

export default HeroSection;
