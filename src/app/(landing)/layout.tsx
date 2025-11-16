import type { ReactNode } from "react";
import Footer from "@/components/landing/footer/footer";
import { Header } from "@/components/landing/nav/header";
import HeaderMobile from "@/components/landing/nav/header-mobile";
import Banner from "@/components/landing/banner";
import { LoginModalProvider } from "@/context/login-modal-context";

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <>
       <Banner
                ctaText="Learn More"
                ctaUrl="https://supervea.com/features"
                message="🎉 Welcome to Supervea! Get started with our platform today."
            /> 
      <LoginModalProvider>
        <HeaderMobile />
        <Header />
        {children}
        <Footer />
      </LoginModalProvider>
    </>
  );
};

export default Layout;
