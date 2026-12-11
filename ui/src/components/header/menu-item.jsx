import { NavLink } from "react-router-dom";
import { twMerge } from "tailwind-merge";

const variants = {
	baseStyle: "flex items-center transition border-b-2 border-transparent w-fit text-primary-foreground hover:text-primary-foreground/80",
	activeStyle: "border-border",
};

// The menu item has height set to fill. Parent has to set height.
const MenuItem = ({ text, navigateTo, onClick }) => {
	return (
		<NavLink onClick={onClick} to={navigateTo} className={({ isActive }) => twMerge(variants.baseStyle, isActive && variants.activeStyle)}>
			<span className="text-base capitalize rounded">{text}</span>
		</NavLink>
	);
};

export default MenuItem;
