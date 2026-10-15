import { cn } from "cn";

const Image = ({src, className = "", imageClassName = "", alt = "Image"}) => {
	return (
		<div className={className}>
			<img className={cn("object-cover", imageClassName)} src={src} alt={alt} />
		</div>
	);
};

export default Image;
