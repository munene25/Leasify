/* 
Provide a means to set and manage cookie age to avoid session expiry
Setting and clearing localstorage timestamps is required in login as well as logout

We need to watch out for expired sessions. In the case that the user state is populated but the session is expired. Maybe an interceptor?
*/
import api from "@api/api";
import { useEffect } from "react";

const KEY = "session:lastRefresh";
const INTERVAL = 7 * 24 * 60 * 60 * 1000; // 7 days in ms

const markSessionTimeStamp = () => localStorage.setItem(KEY, String(Date.now()));
const clearSessionTimeStamp = () => localStorage.removeItem(KEY);

const isStale = (interval) => {
	const elapsed = Date.now() - (Number(localStorage.getItem(KEY)) || 0);
	return elapsed < 0 || elapsed >= interval;
};

// Refresh session on pagevisibility
const useSessionKeepAlive = (isAuthenticated, onExpired, interval = INTERVAL) => {
	useEffect(() => {
		if (!isAuthenticated) return;

		const handleVisible = async () => {
			if (document.visibilityState !== "visible" || !isStale(interval)) return;

			try {
				await api.post("auth/refresh");
				markSessionTimeStamp();

				// Catches 401 and handlesFail
			} catch (error) {
				console.log("Could not refresh session", error);
				if (error?.response?.status === 401) {
					onExpired();
				}
			}
		};

		// initial mount
		handleVisible();

		// Add event listener
		document.addEventListener("visibilitychange", handleVisible);

		// Cleanup
		return () => {
			document.removeEventListener("visibilitychange", handleVisible);
		};
	}, [isAuthenticated, interval, onExpired]);
};

export { markSessionTimeStamp, clearSessionTimeStamp, useSessionKeepAlive };
