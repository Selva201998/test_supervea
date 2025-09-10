import type { ReactNode } from "react";
import Banner from "@/components/landing/banner";
import { Header } from "@/components/landing/nav/header";

const Layout = ({ children }: { children: ReactNode }) => {
    return (
        <>
            <Banner
                ctaText="Learn More"
                ctaUrl="https://supervea.com/features"
                message="🎉 Welcome to Supervea! Get started with our platform today."
            />
            <Header />
            {children}
        </>
    );
};

export default Layout;
