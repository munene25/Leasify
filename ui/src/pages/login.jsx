import { toast } from "sonner";
import { Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";

import api from "@api/api";
import useForm from "@hooks/use-form";
import { useAuthContext } from "@context/auth-context";

import Button from "@components/button";
import Info from "@components/form/info";
import Form from "@components/form/form";
import InputField from "@components/form/input-field";
import FormError from "@components/form/form-error";
import PasswordField from "@components/form/password-field";

const LoginPage = () => {
	const navigate = useNavigate();
	const { user, loginUser } = useAuthContext();

	const submitForm = async (form) => {
		await loginUser()
		toast.success(`Welcome back ${user.first_name}`);
		navigate("/");
	};

	const { form, handleChange, handleSubmit, loading, errors } = useForm(submitForm);

	return (
		<>
			<p className="absolute text-sm font-bold tracking-widest uppercase -top-8 text-secondary-foreground">sign in - returning tenant</p>
			<Form form={form} handleChange={handleChange} handleSubmit={handleSubmit} loading={loading} errors={errors} title="Welcome back" className="w-1/2">
				<p className="py-4 text-sm text-secondary-foreground">Sign back in to manage your account and check due dates.</p>

				<Info text="Ensure your email is verified before going on." className="mb-2" />
				<FormError />

				<div className="space-y-4">
					<InputField name="email" type="email" label="E-mail" autoComplete="email" required placeholder="email@example.com">
						<Mail size={16} />
               </InputField>
               
					<PasswordField autoComplete="current-password" required />
					
               <div className="flex justify-end">
						<Button variant="tertiaryAltStyle" className="text-sm" loading={loading} onClick={() => navigate("passowrd-reset")}>
							Forgot your password?
						</Button>
					</div>
				</div>

				<Button type="submit" className="w-full my-4" loading={loading}>
					Sign in
				</Button>

				<div className="flex items-center gap-2 py-4">
					<hr className="flex-1 border-secondary-foreground" />
					<p className="text-xs font-medium uppercase text-secondary-foreground">or</p>
					<hr className="flex-1 border-secondary-foreground" />
				</div>
				<Button className="w-full my-4 bg-transparent border-2 hover:bg-transparent text-primary-foreground border-primary-foreground">
					Sign in with Google
				</Button>
			</Form>
		</>
	);
};

export default LoginPage;
