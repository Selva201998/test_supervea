// app/api/autumn/[...all]/route.ts

import { autumnHandler } from "autumn-js/next";
// import { auth } from "@/lib/auth";

export const { GET, POST } = autumnHandler({
    identify: async (_request) => {
        // get the user from your auth provider (example: better-auth)
        // const session = await auth.api.getSession({
        //     headers: request.headers,
        // });

        //dummy session
        const session = await Promise.resolve({
            user: {
                id: "onboarding_demo_user",
                name: "Demo User",
                email: "demo@useautumn.com",
            },
        });

        return {
            customerId: session?.user.id, //or org ID
            customerData: {
                name: session?.user.name,
                email: session?.user.email,
            },
        };
    },
});
