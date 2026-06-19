import { AutumnProvider } from "autumn-js/react";
import type { ReactNode } from "react";
import Banner from "@/components/landing/banner";
import Footer from "@/components/landing/footer/footer";
import Login from "@/components/landing/login/login";
import { Header } from "@/components/landing/nav/header";
import HeaderMobile from "@/components/landing/nav/header-mobile";
import Signup from "@/components/landing/signup/signup";
import { LoginModalProvider } from "@/context/login-modal-context";

const Layout = ({ children }: { children: ReactNode }) => {
    let content = (
        <LoginModalProvider>
            {/* Show only on mobile */}
            <div className="lg:hidden">
                <HeaderMobile />
            </div>

            {/* Show only on desktop */}
            <div className="hidden lg:block">
                <Header />
            </div>

            <Login />
            <Signup />
            {children}
            <Footer />
        </LoginModalProvider>
    );

    if (process.env.AUTUMN_SECRET_KEY) {
        content = <AutumnProvider>{content}</AutumnProvider>;
    }

    return (
        <>
            <Banner
                ctaText="Learn More"
                ctaUrl="https://supervea.com/features"
                message="🎉 Welcome to Supervea! Get started with our platform today."
            />
            {content}
        </>
    );
};

export default Layout;
