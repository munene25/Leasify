import { cn } from "cn";
import { CircleCheck } from "lucide-react";

const FeatureItem = ({ text, className = "" }) => {
	return (
		<div className={cn("flex gap-2 rounded-r-full text-primary/80", className)}>
			<span className="p-1 rounded bg-primary-foreground-80">
				<CircleCheck size={20} className="mt-1 text-accent" />
			</span>
			<p className="font-medium"> {text} </p>
		</div>
	);
};

export default FeatureItem;
