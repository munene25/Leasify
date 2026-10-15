import { Outlet } from "react-router-dom";
import FeatureItem from "@pages/auth/feature-item";
import Logo from "@/components/logo";

const AuthLayout = () => {
	return (
		<section className="flex justify-center max-h-screen pt-40">
			<div className="relative flex justify-between p-2 rounded-md bg-foreground w-3xl h-3/4">
				<div className="flex-col justify-between hidden w-2/5 px-4 py-8 md:flex">
					<Logo variant={"light"} />

					<div className="space-y-4">
						<h2 className="text-primary">Your rent, receipts and lease all in one place.</h2>
						<p className="font-medium text-secondary-foreground text-md">Check your balance, manage your lease or report something broken.</p>
					</div>

					<div className="space-y-2">
						<FeatureItem text="Book in less than 10 minutes" />
						<FeatureItem text="Check due dates" />
						<FeatureItem text="Report an issue" />
						<FeatureItem text="Every receipt saved automatically" />
					</div>
				</div>

				<Outlet />
			</div>
		</section>
	);
};

export default AuthLayout;
