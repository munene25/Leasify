import { toast } from "sonner";
import { Mail, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

import api from "@api/api";
import useForm from "@/hooks/use-form";
import { useAuthContext } from "@context/auth-context";

import Button from "@components/button";
import Form from "@components/form/form";
import FormError from "@components/form/form-error";
import InputField from "@components/form/input-field";
import CheckBox from "@components/form/checkbox";
import PasswordField from "@components/form/password-field";
import GoogleSignIn from "@components/auth/google";

const SignupPage = () => {
	const navigate = useNavigate();
	const { user, fetchUser, loginUser } = useAuthContext();

	const validateForm = (form) => {
		if (!form?.terms)
			return {
				terms: ["Agree to terms and conditions to proceed."],
				general: ["Agree to terms and conditions to proceed."],
			};
	};

	const submitForm = async (form) => {
		form.unsubscribe_url = "unsubscribe";
		form.email_verify_url = "email-verify";
		form.notify = true;

		await api.post("users/", form);
		toast.success("A verification email has been sent to your email adress");
		const { email, password } = form;
		await loginUser({ email, password });
		navigate("/");
	};

	const { form, handleChange, handleSubmit, loading, errors } = useForm(submitForm, validateForm);

	return (
		<>
			<h5 className="absolute text-sm font-bold tracking-widest uppercase left-8 -top-8 text-muted-foreground">sign up - new tenant</h5>
			<Form
				form={form}
				handleChange={handleChange}
				handleSubmit={handleSubmit}
				loading={loading}
				errors={errors}
				title="Create an account"
				className="mx-auto rounded-md shadow-none lg:rounded-l-none w-fit lg:rounded-r-md">
				<p className="py-4 text-sm text-muted-foreground">You may be required to provide more information when making a reservation.</p>
				<FormError />

				<div className="space-y-4">
					<div className="flex gap-3">
						<InputField name="first_name" type="text" label="First name" autoComplete="given-name" required placeholder="Min 2 characters">
							<User size={16} />
						</InputField>
						<InputField name="last_name" type="text" label="Last name" autoComplete="family-name" required placeholder="Min 2 characters">
							<User size={16} />
						</InputField>
					</div>
					<InputField name="email" type="email" label="Email" autoComplete="email" required placeholder="email@example.com">
						<Mail size={16} />
					</InputField>
					<PasswordField
						autoComplete="new-password"
						required
						helptext="Minimum password length is 6 Characters. Cannot contain only numeric values."
					/>
					<CheckBox name="terms" className="my-4 text-xs">
						I hereby agree to the
						<Button variant="tertiaryAlt" className="pl-1 font-bold text-inherit" onClick={() => navigate("/terms-and-conditions")}>
							Terms & conditions.
						</Button>
					</CheckBox>
				</div>
				<Button type="submit" className="w-full my-4" loading={loading}>
					Create account
				</Button>
				<div className="flex items-center gap-2 py-4">
					<hr className="flex-1 border" />
					<p className="text-xs font-medium uppercase text-secondary-foreground">or</p>
					<hr className="flex-1 border" />
				</div>
				<div className="flex flex-col items-center gap-4">
					<GoogleSignIn />
					<span className="text-sm">
						Already have an account?{" "}
						<Button variant="tertiaryAlt" className="text-sm" onClick={() => navigate("/login")}>
							Sign in
						</Button>
					</span>
				</div>
			</Form>
		</>
	);
};

export default SignupPage;
