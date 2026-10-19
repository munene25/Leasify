import { FadeLoader } from "react-spinners";

import { AuthContext } from "@context/auth-context";
import { useSessionKeepAlive } from "@hooks/use-session";
import { useAuth, useFetchUser } from "@hooks/use-auth";

//  AuthContext provider
const AuthProvider = ({ children }) => {
	const auth = useAuth();

	useFetchUser(auth.fetchUser);
	useSessionKeepAlive(auth.isAuthenticated, auth.clearSession);

	return (
		<AuthContext.Provider value={auth}>
			{auth.loading ? (
				<div className="flex items-center justify-center h-screen bg-secondary">
					<FadeLoader loading={true} size={25} color="var(--color-primary-foreground)" />
				</div>
			) : (
				children
			)}
		</AuthContext.Provider>
	);
};

export default AuthProvider;
