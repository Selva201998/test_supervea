"use client";

import { Eye, EyeOff, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";
import { Google } from "@/components/icons/google";
import { Button } from "@/components/ui/button";
import { useLoginModal } from "@/context/login-modal-context";
import { EMAIL_REGEX } from "@/utils/constant";

interface LoginFormData {
    email: string;
    password: string;
}
const MIN_PASSWORD_LENGTH = 8;

const Login = () => {
    const { open, mode, closeModal } = useLoginModal();
    const router = useRouter();
    const [loginData, setLoginData] = useState<LoginFormData>({
        email: "",
        password: "",
    });
    const [errors, setErrors] = useState<Partial<LoginFormData>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const { openSignup } = useLoginModal();

    const validateEmail = (email: string): boolean => EMAIL_REGEX.test(email);

    if (!open || mode !== "login") {
        return null;
    }

    const validateForm = (): boolean => {
        const newErrors: Partial<LoginFormData> = {};

        if (!loginData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!validateEmail(loginData.email)) {
            newErrors.email = "Please enter a valid email address";
        }

        if (!loginData.password.trim()) {
            newErrors.password = "Password is required";
        } else if (loginData.password.length < MIN_PASSWORD_LENGTH) {
            newErrors.password = `Minimum ${MIN_PASSWORD_LENGTH} characters required`;
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleInputChange = (field: keyof LoginFormData, value: string) => {
        setLoginData((prev) => ({ ...prev, [field]: value }));

        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: undefined }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        try {
            setIsSubmitting(true);

            /* const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // IMPORTANT (canonical session cookie)
        body: JSON.stringify(loginData),
      });

      const result = await res.json(); */

            /* if (!res.ok) {
        setErrors({ password: result.message || "Login failed" });
        return;
      } */

            setSuccessMessage("Login successful!");
            setLoginData({ email: "", password: "" });
            closeModal();
            router.push("/dashboard");
        } catch (err) {
            console.error(err);
            setErrors({ password: "Login failed. Please try again." });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleOAuthLogin = async (provider: "google" | "github" | "azure" | "linkedin") => {
        window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/auth/oauth/${provider}`;
    };

    return (
        <form noValidate onSubmit={handleSubmit}>
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                <MaxWidthWrapper className="mb-10 flex w-full items-center justify-center p-4">
                    <div className="relative flex w-full max-w-md flex-col items-center rounded-3xl border border-border bg-background p-8 shadow-xl">
                        <button
                            aria-label="Close"
                            className="absolute top-3 right-3 cursor-pointer text-gray-600 hover:text-black"
                            onClick={closeModal}
                            type="button"
                        >
                            ✖
                        </button>
                        <h2 className="mb-2 text-center font-semibold text-2xl text-foreground">Log in</h2>

                        <div className="mt-8 mb-6 flex w-full flex-col">
                            <div className="relative">
                                <span className="absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground">
                                    <Mail className="h-4 w-4" />
                                </span>
                                <input
                                    className="w-full rounded-xl border border-border bg-muted/30 py-3 pr-4 pl-10 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    onChange={(e) => handleInputChange("email", e.target.value)}
                                    placeholder="Email Address"
                                    type="email"
                                    value={loginData.email}
                                />
                            </div>
                            {errors.email && <p className="mt-1 text-red-500 text-sm">{errors.email}</p>}

                            <div className="relative mt-8 mb-4">
                                <input
                                    className="w-full rounded-xl border border-border bg-muted/30 px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    onChange={(e) => handleInputChange("password", e.target.value)}
                                    placeholder="Password"
                                    type={showPassword ? "text" : "password"}
                                    value={loginData.password}
                                />
                                <button
                                    aria-label="Toggle password visibility"
                                    className="absolute top-3 right-3 cursor-pointer"
                                    onClick={() => setShowPassword(!showPassword)}
                                    type="button"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                                {errors.password && <p className="mt-1 text-red-500 text-sm">{errors.password}</p>}
                            </div>

                            <div className="relative pl-2 text-gray-600 text-sm">
                                <Link className="text-gray-600 hover:underline" href="#">
                                    Forgot password?
                                </Link>
                            </div>
                        </div>

                        <Button
                            className="mb-4 w-full rounded-xl bg-primary py-3 font-medium text-primary-foreground shadow-lg transition-all duration-200 hover:bg-primary/90 hover:shadow-xl active:scale-95"
                            type="submit"
                        >
                            {isSubmitting ? "Logging in..." : "Log in"}
                        </Button>
                        {successMessage && <p className="mt-4 text-center text-gray-700 text-sm">{successMessage}</p>}

                        <div className="text-center text-gray-500 text-sm">Or sign in with</div>

                        {/* Social Login Buttons */}
                        <div className="mt-5 w-full space-y-2">
                            <Button
                                className="mb-4 flex w-full items-center gap-3 rounded-xl bg-primary px-4 hover:bg-primary/90"
                                onClick={() => handleOAuthLogin("google")}
                                size="lg"
                                type="button"
                                variant="outline"
                            >
                                <Google /> Continue with Google
                            </Button>

                            {/*  <Button
                className="mb-4 flex w-full items-center gap-3 rounded-xl"
                size="lg"
                variant="outline"
                type="button"
                onClick={() => handleOAuthLogin("azure")}
              >
                <Microsoft /> Continue with Microsoft
              </Button> */}

                            {/* <Button
                className="mb-4 flex w-full items-center gap-3 rounded-xl"
                size="lg"
                variant="outline"
                type="button"
                onClick={() => handleOAuthLogin("github")}
              >
                <Github />
                Continue with GitHub
              </Button> */}
                            {/* <Button
                className="mb-4 flex w-full items-center gap-3 rounded-xl"
                size="lg"
                variant="outline"
                type="button"
                onClick={() => handleOAuthLogin("linkedin")}
              >
                <LinkedIn /> Continue with LinkedIn
              </Button> */}
                        </div>

                        <div className="mt-1 flex text-sm">
                            <p>Don't have an account? &nbsp;</p>{" "}
                            <span className="cursor-not-allowed text-gray-400"> Sign Up</span>
                        </div>

                        <button
                            aria-label="Close"
                            className="absolute top-3 right-3 text-gray-500 hover:text-black"
                            onClick={closeModal}
                            type="button"
                        >
                            ✕
                        </button>
                    </div>
                </MaxWidthWrapper>
            </div>
        </form>
    );
};

export default Login;
