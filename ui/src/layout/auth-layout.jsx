import { Outlet } from "react-router-dom";

import FeatureItem from "@components/auth/feature-item";
import GoogleProvider from "@providers/google-provider";

import Logo from "@/components/logo";

const AuthLayout = () => {
	return (
		<GoogleProvider>
			<section className="flex justify-center max-h-screen pt-30">
				<div className="relative grid max-w-5xl grid-cols-1 rounded-md md:grid-cols-2 bg-primary h-fit">
					<div className="flex-col justify-between hidden gap-12 p-8 md:flex">
						<Logo variant={"light"} className="w-fit"/>

						<div className="space-y-4">
							<h2 className="text-primary-foreground">Your rent, receipts and lease all in one place.</h2>
							<p className="font-medium text-primary-foreground/80 text-md">Check your balance, manage your lease or report something broken.</p>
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
