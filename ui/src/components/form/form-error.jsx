import { CircleAlert } from "lucide-react";

import { useFormContext } from "@context/form-context";

const FormError = () => {
	const { errors, loading } = useFormContext();

	if (loading || !errors?.general) return null;
	return (
		<div className="py-2 space-y-2">
			{errors.general.map((error, idx) => (
				<span
					key={idx}
					className="flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium rounded bg-destructive/20 text-destructive">
					<CircleAlert size={13} className="shrink-0" />
					{error}
				</span>
			))}
		</div>
	);
}

export default FormError