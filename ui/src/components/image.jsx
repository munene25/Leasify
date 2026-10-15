import { cn } from "cn";

const Image = ({ src, className = "", alt = "Image" }) => {
	return <img className={cn("w-full h-full object-cover ", className)} src={src} alt={alt} />;
};

export default Image;
