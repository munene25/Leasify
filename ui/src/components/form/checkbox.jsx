import { cn } from "cn";
import { Check } from "lucide-react";

import { useFormContext } from "@context/form-context";


const baseStyle = "text-primary-foreground/80 group-hover:text-primary-foreground";
const errorStyle = "text-destructive group-hover:text-destructive/80";

const CheckBox = ({ name, children, className="" }) => {
   const { form, handleChange, errors } = useFormContext();
   
	const fieldErrors = errors?.[name] ?? [];
	const hasError = fieldErrors.length > 0;
   
	return (
		<label className={cn("flex items-center gap-2 text-sm cursor-pointer group", className)}>
			<input type="checkbox" name={name} checked={form[name] ?? false} onChange={handleChange} className="sr-only peer" />
			<Check
            strokeWidth="5"
				size={13}
				className="transition-all stroke-transparent rounded-xs ring-2 ring-primary-foreground/50 peer-focus-visible:ring-primary-foreground peer-checked:stroke-primary-foreground"
			/>
			<span
				className={cn("transition-colors font-medium", {
					[errorStyle]: hasError,
					[baseStyle]: !hasError,
				})}>
				{children}
			</span>
		</label>
	);
};

export default CheckBox;
