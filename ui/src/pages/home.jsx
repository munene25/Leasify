import Bisika from "@assets/images/bisika-image.webp";

import Image from "@components/image";

const HomePage = () => {
	return (
		<section>
			<div className="h-148">
				<Image src={Bisika} className="brightness-30" />
			</div>
		</section>
	);
};

export default HomePage;
