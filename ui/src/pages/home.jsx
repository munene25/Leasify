import HeroSection from "@components/home/hero-section";
import FeatureSection from '@components/home/features-section';
import BookingFlow from "@components/home/booking-flow-section";
import PlatformFeatureSection from '@components/home/platform-feature-section';
import CallToAction from '@components/cta';
import Footer from "@components/footer";
import FeatureCardSection from '@components/home/feature-card-section';

const HomePage = () => {
	return (
		<>
			<HeroSection />
         <FeatureSection />
         <BookingFlow />
         <PlatformFeatureSection />
         <FeatureCardSection />
         <CallToAction />
         <Footer />
		</>
	);
};

export default HomePage;
