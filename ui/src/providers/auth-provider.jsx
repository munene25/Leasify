import { FadeLoader } from "react-spinners";

import { AuthContext } from "@context/auth-context";
import { useSessionKeepAlive } from "@hooks/use-session";
import { useAuth, useFetchUser } from "@hooks/use-auth";

//  AuthContext provider
const AuthProvider = ({ children }) => {
	const { user, setUser, loading, setLoading, isAuthenticated, fetchUser, logoutUser, clearSession, loginUser } = useAuth();

	useFetchUser(fetchUser);
	useSessionKeepAlive(isAuthenticated, clearSession);

	return (
		<AuthContext.Provider value={{ user, setUser, loading, setLoading, isAuthenticated, fetchUser, loginUser, logoutUser }}>
			{loading ? (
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
