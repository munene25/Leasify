import { toast } from "sonner";
import { Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";

import useForm from "@hooks/use-form";
import { useAuthContext } from "@context/auth-context";

import Button from "@components/button";
import Info from "@components/form/info";
import Form from "@components/form/form";
import InputField from "@components/form/input-field";
import FormError from "@components/form/form-error";
import PasswordField from "@components/form/password-field";
import GoogleSignIn from "@components/auth/google";

const LoginPage = () => {
	const navigate = useNavigate();
	const { loginUser } = useAuthContext();

	const submitForm = async (form) => {
		const user = await loginUser(form);
		toast.success(`Signed in as ${user.first_name}  ${user.last_name}`);
		navigate("/");
	};

	const { form, handleChange, handleSubmit, loading, errors } = useForm(submitForm);

	return (
		<>
			<h5 className="absolute text-sm font-bold tracking-widest uppercase left-8 -top-8 text-muted-foreground">sign in - returning tenant</h5>
			<Form
				form={form}
				handleChange={handleChange}
				handleSubmit={handleSubmit}
				loading={loading}
				errors={errors}
				title="Welcome back"
				className="w-full mx-auto rounded-md shadow-none lg:rounded-l-none lg:rounded-r-md">
				<p className="py-4 text-sm text-muted-foreground">Sign back in to manage your account and check due dates.</p>

				<Info text="Ensure your email is verified before going on." className="mb-2" />
				<FormError />

				<div className="space-y-4">
					<InputField name="email" type="email" label="E-mail" autoComplete="email" required placeholder="email@example.com">
						<Mail size={16} />
					</InputField>

					<PasswordField autoComplete="current-password" required />

					<div className="flex justify-end">
						<Button variant="tertiaryAlt" className="text-sm" loading={loading} onClick={() => navigate("passowrd-reset")}>
							Forgot your password?
						</Button>
					</div>
				</div>

				<Button type="submit" className="w-full my-4" loading={loading}>
					Sign in
				</Button>

				<div className="flex items-center gap-2 py-4">
					<hr className="flex-1 border" />
					<p className="text-xs font-medium uppercase text-secondary-foreground">or</p>
					<hr className="flex-1 border" />
				</div>
            <div className="flex flex-col items-center gap-4">
					<GoogleSignIn />
					<span className="text-sm">
						Don't have an account?{" "}
						<Button variant="tertiaryAlt" className="text-sm" onClick={() => navigate("/signup")}>
							Create an account
						</Button>
					</span>
				</div>
			</Form>
		</>
	);
};

export default LoginPage;
