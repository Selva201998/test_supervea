"use client";

import { createContext, type ReactNode, useContext, useState } from "react";

interface LoginModalContextType {
    closeModal: () => void;
    mode: "login" | "signup";
    open: boolean;
    openLogin: () => void;
    openSignup: () => void;
}

const LoginModalContext = createContext<LoginModalContextType | undefined>(undefined);

export const LoginModalProvider = ({ children }: { children: ReactNode }) => {
    const [open, setOpen] = useState(false);
    const [mode, setMode] = useState<"login" | "signup">("login");

    const openLogin = () => {
        setMode("login");
        setOpen(true);
    };

    const openSignup = () => {
        setMode("signup");
        setOpen(true);
    };
    const closeModal = () => setOpen(false);

    return (
        <LoginModalContext.Provider value={{ open, mode, openLogin, openSignup, closeModal }}>
            {children}
        </LoginModalContext.Provider>
    );
};

export const useLoginModal = () => {
    const context = useContext(LoginModalContext);
    if (!context) {
        throw new Error("useLoginModal must be used within provider");
    }
    return context;
};
