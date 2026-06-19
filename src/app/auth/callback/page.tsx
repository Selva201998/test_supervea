"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { supabase } from "@/lib/supabase/client";

export default function AuthCallbackPage() {
    const router = useRouter();

    useEffect(() => {
        const handleCallback = async () => {
            // Important: this exchanges the ?code for a session
            await supabase.auth.getSession();

            router.replace("/workspace");
        };

        handleCallback();
    }, [router]);

    return (
        <div className="flex h-screen items-center justify-center">
            <p>Signing you in…</p>
        </div>
    );
}
