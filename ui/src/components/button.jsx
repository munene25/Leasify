import { cn } from "cn";

const buttonVariants = {
	base: "inline-flex items-center justify-center gap-2 px-6 py-2 font-medium transition-all duration-100 rounded shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-70 disabled:pointer-events-none",

	primary: "bg-primary text-primary-foreground active:bg-primary/80",
   
	outline: "bg-transparent ring-2 ring-background/60 text-background active:ring-background/80",

	muted: "bg-muted text-muted-foreground active:bg-muted/80",

	tertiary: "p-0 underline rounded-none shadow-none text-foreground hover:opacity-95 active:text-foreground/80",

	tertiaryAlt: "p-0 rounded-none shadow-none text-foreground hover:underline active:text-foreground/80",
};

const Button = ({ variant = "primary", className = "", loading = false, type = "button", onClick, children, ...props }) => {
	return (
      <button type={type} disabled={loading} {...props} className={cn(buttonVariants.base, buttonVariants[variant], className)} onClick={onClick}>
			{children}
		</button>
	);
};

export default Button;
