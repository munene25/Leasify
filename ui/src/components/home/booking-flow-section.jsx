import { cn } from "cn";

import { HandCoins, HousePlus, ListTodo, MoveRight, Search, Signature, Smile } from "lucide-react";
import Button from "@components/button";
import { useNavigate } from "react-router-dom";

const steps = [
	{
		heading: "Find an apartment",
		text: "Browse available apartments and choose one that suits you.",
		Icon: Search,
	},
	{
		heading: "Choose your terms",
		text: "Select your preferred move-in date and lease duration.",
		Icon: ListTodo,
		reverse: true,
	},
	{
		heading: "Make a reservation",
		text: "Reserve your apartment for up to 48 hours while arranging payment.",
		Icon: HousePlus,
	},
	{
		heading: "Complete payment",
		text: "Pay within 48 hours of reserving. Unpaid reservations are automatically cancelled.",
		reverse: true,
		Icon: HandCoins,
	},
	{
		heading: "Sign the lease",
		text: "Submit a signed physical copy of your lease along with any required supporting documents.",
		Icon: Signature,
	},
	{
		heading: "Move in",
		text: "You're all set! Move into your new apartment.",
		Icon: Smile,
		noLine: true,
		reverse: true,
	},
];

const BookingFlow = () => {
	const navigate = useNavigate();

	return (
		<section className="outer-container">
			<section className="relative inner-container">
				<header className="self-center space-y-2 text-center col-span-full">
					<h3 className="capitalize text-accent-foreground">What you need to do</h3>
					<p className="text-muted-foreground">From browsing to moving in, we've made finding and booking your next home simple.</p>
            </header>
            {/* Step section */}
				<div className="col-span-full lg:col-span-7">
					{steps.map((step, index) => (
						<Step key={index} {...step} />
					))}
				</div>
            {/* Sticky box */}
				<div className="sticky self-start max-w-xl px-8 py-16 space-y-4 rounded-lg shadow-lg justify-self-center col-span-full lg:col-span-5 lg:top-24 bg-secondary text-secondary-foreground">
					<h2>
						Make a booking in just <span className="text-secondary-foreground/80">10 minutes!</span>
					</h2>
					<p>
						Everything from finding a unit, booking and payment happens online. This process has been made simple and convenient for students residing
						in and outside Embu.
					</p>
					<Button variant="primary" onClick={() => navigate("/apartments")} className="w-full">
						Make a reservation <MoveRight size={18} />
					</Button>
				</div>
			</section>
		</section>
	);
};

const Step = ({ reverse, noLine, Icon, heading, text }) => {
	return (
		<div
			className={cn("group rounded-lg hover:bg-accent/40 transition-colors duration-200 relative grid h-fit grid-cols-7")}
			dir={reverse ? "rtl" : "ltr"}>
			<div className={cn({ "text-right": !reverse }, "col-span-3 p-1 space-y-1")} dir="ltr">
				<h4>{heading}</h4>
				<p className="text-muted-foreground">{text}</p>
			</div>

			<div className="flex flex-col items-center col-span-1">
				<div className="flex items-center justify-center duration-200 border rounded-full size-10 group-hover:bg-accent">
					<Icon className=" text-accent-foreground" size={22} />
				</div>
				<div className={cn({ hidden: noLine }, "group-hover:bg-accent-foreground/50 duration-200 absolute bottom-0 w-px top-10 bg-border")} />
			</div>
			<div className="col-span-3"></div>
		</div>
	);
};

export default BookingFlow;
