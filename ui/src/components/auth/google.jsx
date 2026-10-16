import { GoogleLogin } from "@react-oauth/google";

const GoogleSignIn = ({ onError }) => {
	

	

	return (
		<GoogleLogin
			onSuccess={handleSuccess}
			onError={() => onError?.(["Google sign-in was cancelled or failed."])}
			theme="outline"
			size="large"
			width="320"
		/>
	);
};
