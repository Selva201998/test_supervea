"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useLoginModal } from "@/context/login-modal-context";

export default function ModalAutoOpen() {
    const searchParams = useSearchParams();
    const { openSignup, openLogin } = useLoginModal();

    useEffect(() => {
        const modal = searchParams.get("modal");

        if (modal === "signup") {
            openSignup();
        }

        if (modal === "login") {
            openLogin();
        }
    }, [searchParams, openSignup, openLogin]);

    return null;
}
