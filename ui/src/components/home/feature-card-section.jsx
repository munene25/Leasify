import { cn } from "cn";

const image1 = "https://images.unsplash.com/photo-1771758249853-415175dc29b9?q=80&w=1173&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
const image2 =
	"https://plus.unsplash.com/premium_photo-1682310144714-cb77b1e6d64a?q=80&w=912&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
const image3 = "https://images.unsplash.com/photo-1634733988138-bf2c3a2a13fa?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

const Card = ({ image, title, description }) => {
	return (
		<article className="col-span-6 border rounded-lg shadow-lg lg:col-span-4 overflow-clip bg-card">
			<figure className="relative h-48 isolate">
				<img src={image} alt="Image of phone" className="object-cover size-full" />
				<div className="absolute inset-0 z-10 bg-accent-foreground/70 mix-blend-color" />
			</figure>
			<div className="w-full px-6 py-4">
				<h2 className="mb-2 text-2xl font-bold text-foreground">{title}</h2>
				<p className="text-base text-muted-foreground">{description}</p>
			</div>
		</article>
	);
};

const FeatureCardSection = () => {
	const rotatingWords = ["Everyone.", "Tenants.", "Landlords."];

	return (
		<section className="outer-container">
			<div className="inner-container">
				<div className="mx-auto space-y-4 text-center col-span-full">
					<h2>
						Renting made easier for <RotatingWords words={rotatingWords} className="px-4 my-2 rounded bg-primary text-primary-foreground" />
					</h2>
					<p className="text-muted-foreground">
						Stay on top of your payments, keep track of important updates, and communicate directly with your property manager. Everything you need,
						all in one place.
					</p>
				</div>
				<Card
					image={image1}
					title="Retain payment history."
					description="Keep a clear digital record of every payment you make. View receipts and payment history whenever you need them."
				/>

				<Card
					image={image2}
					title="Raise Issues Directly"
					description="Something needs attention? Report maintenance issues or other concerns directly through Leasify."
				/>

				<Card
					image={image3}
					title="No More Payment Confusion."
					description="Get notifications before deadlines, and know exactly what you're paying for before you make a payment."
				/>
			</div>
		</section>
	);
};

export default FeatureCardSection;

const RotatingWords = ({ words, className }) => {
	return (
		<span className={cn("inline-grid overflow-visible py-1", className)}>
			{words.map((word, i) => (
				<span
					key={word}
					aria-hidden={i !== 0}
					style={{ animationDelay: `${i * 2.5}s` }}
					className={cn(
						"col-start-1 row-start-1 opacity-0 animate-rotate-word",
						"motion-reduce:animate-none",
						i === 0 && "motion-reduce:opacity-100",
					)}>
					{word}
				</span>
			))}
		</span>
	);
};
