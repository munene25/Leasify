import { cn } from "cn";
import { CircleCheck } from "lucide-react";

const FeatureItem = ({ text, className = "" }) => {
	return (
		<div className={cn("flex gap-2 rounded-r-full text-primary/80", className)}>
			<CircleCheck size={20} className="mt-0.5 text-accent" />

			<p className="font-medium"> {text} </p>
		</div>
	);
};

export default FeatureItem;
