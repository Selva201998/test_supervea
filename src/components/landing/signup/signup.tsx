"use client";

import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";
import SignUpForm from "./signup-form";

const Signup = () => {
    return (
        <MaxWidthWrapper className="mb-10 flex w-full items-center justify-center bg-background p-4">
            <SignUpForm />
        </MaxWidthWrapper>
    );
};

export default Signup;
