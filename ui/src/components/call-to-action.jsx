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
   const navigate = useNavigate()

	useEffect(() => {
		const available = fetchAvailable("See which");
		setAvailable(available);
	}, []);

	return (
		<section className="relative py-20 lg:py-24 isolate outer-container bg-primary">
			<div className="grid-cols-1 gap-y-8 inner-container lg:grid-cols-12">
				<article className="space-y-2 lg:col-span-8">
					<h2 className="text-accent">
						{available} studios are open for {thisMonth}
					</h2>
					<p className="text-primary-foreground">
						Reservations are first come first served. Reserving costs nothing and holds the unit for the next <span className="font-semibold">48 hours</span>.
					</p>
					<p className="text-xs font-light tracking-wide text-primary-foreground/80">*Max of 2 reservations per month. </p>
            </article>
            <div className="flex gap-4 lg:col-span-4">
               <Button variant="muted" onClick={() => navigate("/apartments")}>Book now</Button>
               <Button variant="outline" onClick={() => navigate("/reach-out")}>Talk to us</Button>
            </div>
         </div>
         
         <figure className="absolute bottom-0 w-full overflow-hidden -z-1 opacity-30">
				<img src={abstractSwirl} alt="Abstract pattern" className="object-cover max-w-6xl mx-auto " />
			</figure>
		</section>
	);
};

export default CallToAction;
