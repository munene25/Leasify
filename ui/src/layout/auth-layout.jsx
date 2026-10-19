import { Outlet } from "react-router-dom";

import FeatureItem from "@components/auth/feature-item";
import GoogleProvider from "@providers/google-provider";

import Logo from "@/components/logo";

const AuthLayout = () => {
	return (
		<GoogleProvider>
			<section className="flex justify-center max-h-screen pt-30">
				<div className="relative flex justify-between max-w-5xl p-2 rounded-md bg-foreground h-160">
					<div className="flex flex-col justify-between w-1/2 gap-12 px-4 py-8">
						<Logo variant={"light"} />

						<div className="space-y-4">
							<h2 className="text-primary">Your rent, receipts and lease all in one place.</h2>
							<p className="font-medium text-secondary-foreground text-md">Check your balance, manage your lease or report something broken.</p>
						</div>

						<div className="space-y-4">
							<FeatureItem text="Book in less than 10 minutes" />
							<FeatureItem text="Check due dates" />
							<FeatureItem text="Report an issue" />
							<FeatureItem text="Every receipt saved automatically" />
						</div>
					</div>

					<Outlet />
				</div>
			</section>
		</GoogleProvider>
	);
};

export default AuthLayout;
