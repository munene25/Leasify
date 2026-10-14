import { toast } from "sonner";
import { Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";

import api from "@api/api";
import useForm from "@hooks/use-form";
import { useAuthContext } from "@context/auth-context";
import { markSessionStamp } from "@providers/auth/session-refresh";

import Button from "@components/button";
import Info from "@components/form/info";
import Form from "@components/form/form";
import InputField from "@components/form/input-field";
import { FormError } from "@components/form/form-error";
import PasswordField from "@components/form/password-field";

const LoginPage = () => {
	const navigate = useNavigate();
	const { user, fetchUser } = useAuthContext();

	const submitForm = async (form) => {
		await api.post("auth/login", form);
		markSessionStamp();
		fetchUser();
		toast.success(`Welcome back ${user.first_name}`);
		navigate("/");
	};

	const { form, handleChange, handleSubmit, loading, errors } = useForm(submitForm);

	return (
		<div className="flex items-start justify-center w-screen h-screen pt-40">
			<Form form={form} handleChange={handleChange} handleSubmit={handleSubmit} loading={loading} errors={errors} title="login" className="min-w-lg">
				<p className="pb-4 text-sm text-secondary-foreground">Login to continue.</p>
				<Info text="Please input the email and username." className="mb-2" />
				<FormError />
				<div className="space-y-2">
					<InputField name="email" type="email" label="E-mail" autoComplete="email" required placeholder="email@example.com">
						<Mail size={16} />
					</InputField>
					<PasswordField autoComplete="current-password" />
				</div>

				<Button type="submit" className="w-full my-4" loading={loading}>Login</Button>
			</Form>
		</div>
	);
};

export default LoginPage;
