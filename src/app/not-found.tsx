import Link from "next/link";
import Container from "@/components/common/container";
import { Button } from "@/components/ui/button";

const NotFoundPage = () => {
    return (
        <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background p-4">
            <Container animation="fadeUp" delay={0.1}>
                <div className="relative text-center">
                    <span className="not-found rounded-md bg-gradient-to-br from-green-400 to-lime-400 px-3.5 py-1 font-medium text-neutral-800 text-sm">
                        404
                    </span>
                    <h2 className="mt-6 font-semibold text-3xl md:text-4xl">Page Not Found</h2>
                    <p className="mx-auto mt-3 max-w-md text-muted-foreground">
                        Sorry, the page you're looking for doesn't exist or has been moved.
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

export default NotFoundPage;
