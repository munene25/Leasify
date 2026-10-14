// src/components/Logo.jsx
import { cn } from "cn";
import logoDark from "@assets/logo/logo-dark.svg";
import  logoLight  from '@assets/logo/logo-light.svg';

const Logo = ({ className = "", variant = "dark"}) => {
	return <img src={(variant === "dark") ? logoDark : logoLight} alt="Leasify" className={cn("shrink-0 w-fit", className)} />;
};

export default Logo;
