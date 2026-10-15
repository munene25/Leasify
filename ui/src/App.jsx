import "@assets/styles/globals.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import AuthProvider from "@providers/auth/auth-provider";

import Layout from "@layout/layout";
import HomePage from "@pages/home";
import LoginPage from "@pages/auth/login";
import SignupPage from "@pages/auth/signup";
import AuthLayout from "@layout/auth-layout";

function App() {
	return (
		<BrowserRouter>
			<AuthProvider>
				<Layout>
					<Routes>
						<Route path="/" element={<HomePage />} />
						<Route element={<AuthLayout />}>
							<Route path="/login" element={<LoginPage />} />
							<Route path="/signup" element={<SignupPage />} />
						</Route>
						<Route path="/amenities" element={<HomePage />} />
					</Routes>
				</Layout>
			</AuthProvider>
		</BrowserRouter>
	);
}

export default App;
