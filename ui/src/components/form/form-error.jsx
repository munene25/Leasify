import { CircleAlert } from "lucide-react";

import { useFormContext } from "@context/form-context";

export function FormError() {
	const { errors, loading } = useFormContext();

	if (loading) return null;
	return (
		<div className="py-2 space-y-2">
			{errors.general.map((error, idx) => (
				<span
					key={idx}
					className="flex items-center gap-2 px-4 py-2 text-sm rounded bg-destructive/30 text-destructive">
					<CircleAlert size={15} className="shrink-0" />
					{error}
				</span>
			))}
		</div>
	);
}
