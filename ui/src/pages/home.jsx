import HeroSection from "@components/home/hero-section";
import FeatureSection from '@components/home/features-section';
import BookingFlow from "@components/home/booking-flow-section";
import PlatformFeatureSection from './../components/home/platform-feature-section';

const HomePage = () => {
	return (
		<>
			<HeroSection />
         <FeatureSection />
         <BookingFlow />
         <PlatformFeatureSection />
		</>
	);
};

export default HomePage;
