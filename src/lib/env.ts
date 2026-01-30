import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
    server: {
        // Optional during build so local dev and CI don't hard-fail.
        RESEND_API_KEY: z.string().optional(),
        RESEND_FROM_EMAIL: z.string().email().optional(),
        SUPABASE_SERVICE_ROLE_KEY: z.string().optional(),
    },
    client: {
        // Optional so app can run locally without these set.
        NEXT_PUBLIC_BASE_URL: z.string().optional(),
        NEXT_PUBLIC_SUPABASE_URL: z.string().optional(),
        NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().optional(),
    },
    experimental__runtimeEnv: {
        NEXT_PUBLIC_BASE_URL: process.env.NEXT_PUBLIC_BASE_URL,
        NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
        NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
        // Server-side variables don't need to be here, 
        // but they MUST be defined in the 'server' object above.
    },
    skipValidation: !!process.env.SKIP_ENV_VALIDATION,
});