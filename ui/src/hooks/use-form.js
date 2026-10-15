import { useState } from "react";

import { parseErrors } from "@api/parse-errors";

export default function useForm(submitForm, validateForm = () => null) {
	const [loading, setLoading] = useState(false);
	const [errors, setErrors] = useState({});
	const [form, setForm] = useState({});

   const handleChange = (e) => {
      const { name, type, value, checked } = e.target
		setForm((prev) => ({
			...prev,
			[name]: type === "checkbox" ? checked : value,
		}));
	};

	const handleSubmit = async (event) => {
		// Prevent navigation
		event.preventDefault();
		setErrors({});

		// Check Validation
		const validationErrors = validateForm(form);
		if (validationErrors && Object.keys(validationErrors).length > 0) {
			setErrors(validationErrors);
			return;
		}

		// Form is valid so initialize loading
		setLoading(true);

		try {
			await submitForm(form);
		} catch (err) {
			console.log(err);
			setErrors(parseErrors(err));
		} finally {
			setLoading(false);
		}
	};

	return { form, setForm, errors, setErrors, loading, handleChange, handleSubmit };
}
