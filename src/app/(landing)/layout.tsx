import type { ReactNode } from "react";
import { Header } from "@/components/landing/nav/header";

const Layout = ({ children }: { children: ReactNode }) => {
    return (
        <>
            <Header />
            {children}
        </>
    );
};

export default Layout;
