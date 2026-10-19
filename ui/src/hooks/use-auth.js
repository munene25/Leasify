import api from "@api/api";
import { useCallback, useEffect, useState } from "react";
import { markSessionTimeStamp, clearSessionTimeStamp } from "@hooks/use-session";

const useAuth = () => {
	const [user, setUser] = useState(null);
	const [loading, setLoading] = useState(false);
	const isAuthenticated = !!user;

	// client-only
	const clearSession = useCallback(() => {
		setUser(null);
		clearSessionTimeStamp();
	}, []);

	// kill session serverside
	const logoutUser = useCallback(
		async (handleFail) => {
			try {
				await api.post("auth/logout");
			} catch (error) {
				const status = error?.response?.status;
				if (status !== 401) {
					console.log("could not log out user", error);
					handleFail?.(error);
					return;
				}
			}
			clearSession();
		},
		[clearSession],
	);

	// Fetch user and set state
	const fetchUser = useCallback(async () => {
		setLoading(true);

		try {
			const { data } = await api.get("users/me");
			setUser(data);
			console.log("User fetched", data);
			return data;
		} catch (error) {
			clearSession();
			console.log("Could not fetch user", error);
		} finally {
			setLoading(false);
		}
	}, [clearSession]);

	const loginUser = async (form) => {
		await api.post("auth/login", form);
		markSessionTimeStamp();
		const user = await fetchUser();
		console.log("User logged in");
		return user;
	};

	const googleLogin = async (token) => {
		console.log(token);
		await api.post("auth/google/login", { token } );
		markSessionTimeStamp();
		const user = await fetchUser();
		console.log("User logged in");
		return user;
	};

	return { user, setUser, isAuthenticated, loading, setLoading, clearSession, loginUser, logoutUser, fetchUser, googleLogin };
};

const useFetchUser = (fetchUser) => {
	useEffect(() => {
		fetchUser();
	}, [fetchUser]);
};

export { useAuth, useFetchUser };
