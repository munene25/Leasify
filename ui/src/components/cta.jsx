import { useEffect, useState } from "react";
import Button from "@components/button";
import api from "@api/api";
import abstractSwirl from "@assets/abstract-swirl.svg";
import { useNavigate } from "react-router-dom";

const fetchAvailable = async (fallback) => {
	try {
		const { data } = await api.get("/apartments", {
			params: { rentable: true },
		});
		return data?.count ?? fallback;
	} catch (error) {
		return fallback;
	}
};
const thisMonth = new Date().toLocaleString("en-US", { month: "long" });

const CallToAction = () => {
	const [available, setAvailable] = useState(null);
	const navigate = useNavigate();

	useEffect(() => {
		const available = fetchAvailable("See which");
		setAvailable(available);
	}, []);

	return (
		<section className="relative py-24 lg:py-32 isolate outer-container bg-primary">
			<div className="gap-y-8 inner-container">
				<article className="space-y-2 col-span-full lg:col-span-8">
					<h2 className="text-accent">
						{available} studios are open for {thisMonth}
					</h2>
					<p className="text-primary-foreground">
						Reservations are first come first served. Reserving costs nothing and holds the unit for the next{" "}
						<span className="font-semibold">48 hours</span>.
					</p>
					<p className="text-xs font-light tracking-wide text-primary-foreground/80">*Max of 2 reservations per month. </p>
				</article>
				<div className="flex self-center gap-4 col-span-full lg:col-span-4">
					<Button variant="muted" onClick={() => navigate("/apartments")}>
						Book now
					</Button>
					<Button variant="outline" onClick={() => navigate("/reach-out")}>
						Talk to us
					</Button>
				</div>
			</div>

			<img
				src={abstractSwirl}
				alt="Abstract pattern"
				className="absolute bottom-0 object-contain w-full max-w-6xl -translate-x-1/2 left-1/2 -z-10 opacity-30"
			/>
		</section>
	);
};

export default CallToAction;
