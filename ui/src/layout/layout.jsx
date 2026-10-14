import  SmoothScroll  from "@layout/smooth-scroll";
import Main from "@layout/main-content";
import Header from "@components/header/header";
import { Toaster } from "@shadcn/ui/sonner";

const Layout = ({ children }) =>  {
	return (
      <SmoothScroll>
         <Toaster/>
			<Header />
			<Main>{children}</Main>
		</SmoothScroll>
	);
}

export default Layout