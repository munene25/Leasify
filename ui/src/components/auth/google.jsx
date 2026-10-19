import { toast } from "sonner";
import { GoogleLogin } from "@react-oauth/google";
import { useAuthContext } from "@context/auth-context";

const GoogleSignIn = () => {
	const { googleLogin } = useAuthContext();

	const handleSuccess = async ({ credential }) => {
		try {
			const user = await googleLogin(credential);

			toast.success(`You have successfully logged in with google ${user.first_name}`);
		} catch {
			toast.error("Could not log in with Google");
		}
	};

	return (
		<GoogleLogin onSuccess={handleSuccess} onError={() => toast.error("Could not log in with Google")} theme="outline" size="large" width="320" />
	);
};

export default GoogleSignIn;
