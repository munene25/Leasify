import { toast } from "sonner";
import { GoogleLogin } from "@react-oauth/google";

import api from "@api/api";
import { useAuthContext } from "@context/auth-context";
import { markSessionTimeStamp } from "@hooks/use-session";

const GoogleSignIn = () => {
	const { fetchUser } = useAuthContext();

	const handleSuccess = async (token) => {
		await api.post("auth/google/login", { token });
		markSessionTimeStamp();
      const user = await fetchUser();
      console.log("Google authentication successful")
		toast.success(`Signed in as ${user.first_name} ${user.last_name}`);
		return user;
   };
   
   const handleError = (error) => {
      //? SHould add link to support ?
      toast.error("Authentication Failed")
      console.log(error ?? "No response")
   }


	return (
		<GoogleLogin onSuccess={handleSuccess} onError={handleError} theme="dark" size="large" />
	);
};

export default GoogleSignIn;
