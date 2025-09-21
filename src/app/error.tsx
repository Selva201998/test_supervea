"use client";

import Link from "next/link";
import Container from "@/components/common/container";
import { Button } from "@/components/ui/button";

const ErrorPage = () => {
    return (
        <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background p-4">
            <Container animation="fadeUp" delay={0.1}>
                <div className="relative text-center">
                    <span className="rounded-sm bg-red-500 px-2 py-1 font-medium text-base text-red-50">500</span>
                    <h2 className="mt-6 font-semibold text-3xl md:text-4xl">Internal Server Error</h2>
                    <p className="mx-auto mt-3 max-w-md text-muted-foreground">
                        Sorry, something went wrong on our end.
                    </p>

                    <Link href="/">
                        <Button className="mt-6" size="sm">
                            Back to home
                        </Button>
                    </Link>
                </div>
            </Container>
        </div>
    );
};

export default ErrorPage;
