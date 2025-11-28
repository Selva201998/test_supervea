"use client";

import { Eye, EyeOff, Mail } from "lucide-react";
import type React from "react";
import { useState } from "react";
import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";
import { Button } from "@/components/ui/button";
import { useLoginModal } from "@/context/login-modal-context";
import { EMAIL_REGEX } from "@/utils/constant";

type signUpDetails = {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
};

const MIN_PASSWORD_LENGTH = 8;

const SignupForm: React.FC = () => {
    const { open, mode, closeModal } = useLoginModal();
    const [signup, setSignup] = useState<signUpDetails>({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [errors, setErrors] = useState<Partial<signUpDetails>>({});
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");

    const validateEmail = (email: string): boolean => {
        return EMAIL_REGEX.test(email);
    };

    const validateSignup = (): boolean => {
        const newErrors: Partial<signUpDetails> = {};

        if (!signup.name.trim()) {
            newErrors.name = "Name is required";
        }
        if (!signup.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!validateEmail(signup.email)) {
            newErrors.email = "Enter a valid email";
        }
        if (!signup.password.trim()) {
            newErrors.password = "Password is required";
        } else if (signup.password.length < MIN_PASSWORD_LENGTH) {
            newErrors.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters`;
        }

        if (!signup.confirmPassword.trim()) {
            newErrors.confirmPassword = "Please confirm your password";
        } else if (signup.password !== signup.confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    if (!open || mode !== "signup") {
        return null;
    }

    const handleNext = (e: React.FormEvent) => {
        //add async later here
        e.preventDefault();
        if (validateSignup()) {
            /* const payload = {
                name: signup.name,
                email: signup.email,
                password: signup.password,
            }; */
            /*  try { */
            /* const res = await fetch("/api/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!res.ok) {
          const err = await res.json();
          alert(err.message || "Signup failed");
          return;
        }

        const data = await res.json();
        console.log("Signup Success:", data); */

            // Reset fields
            setSignup({
                name: "",
                email: "",
                password: "",
                confirmPassword: "",
            });
            window.location.href = `/signup/step-1/?name=${encodeURIComponent(signup.name)}`;
            setIsSubmitting(false);
            setSuccessMessage("");
            closeModal();
            /*  } catch (error) {
                console.error(error);
            } */
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <MaxWidthWrapper className="mb-10 flex w-full items-center justify-center p-4">
                <div className="relative flex w-full max-w-md flex-col items-center rounded-3xl border border-border bg-background p-8 shadow-xl">
                    <div className="mt-8 mb-6 flex w-full flex-col gap-4">
                        <button
                            aria-label="Close"
                            className="absolute top-3 right-3 cursor-pointer text-gray-600 hover:text-black"
                            onClick={closeModal}
                            type="button"
                        >
                            ✖
                        </button>
                        <h2 className="mb-4 text-center font-semibold text-2xl text-foreground"> Sign up</h2>
                        <div className="relative">
                            <input
                                className="w-full rounded-xl border border-border bg-muted/30 px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                onChange={(e) => setSignup({ ...signup, name: e.target.value })}
                                placeholder="Name"
                                type="text"
                                value={signup.name}
                            />
                            {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
                        </div>
                        <div className="relative">
                            <span className="-translate-y-1/2 absolute top-1/2 left-3 text-muted-foreground">
                                <Mail className="h-4 w-4" />
                            </span>
                            <input
                                className="w-full rounded-xl border border-border bg-muted/30 px-4 py-3 pl-10 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                onChange={(e) => setSignup({ ...signup, email: e.target.value })}
                                placeholder="Email"
                                type="email"
                                value={signup.email}
                            />
                            {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
                        </div>
                        <div className="relative">
                            <input
                                className="w-full rounded-xl border border-border bg-muted/30 px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                onChange={(e) => setSignup({ ...signup, password: e.target.value })}
                                placeholder="password"
                                type={showPassword ? "text" : "password"}
                                value={signup.password}
                            />
                            <button
                                aria-label="Toggle password visibility"
                                className="absolute top-3 right-3 cursor-pointer"
                                onClick={() => setShowPassword(!showPassword)}
                                type="button"
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                            {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
                        </div>
                        <div className="relative">
                            <input
                                className="w-full rounded-xl border border-border bg-muted/30 px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                onChange={(e) => setSignup({ ...signup, confirmPassword: e.target.value })}
                                placeholder="Confirm password"
                                type={showConfirmPassword ? "text" : "password"}
                                value={signup.confirmPassword}
                            />
                            <button
                                aria-label="Toggle password visibility"
                                className="absolute top-3 right-3 cursor-pointer"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                type="button"
                            >
                                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                            {errors.confirmPassword && <p className="text-red-500 text-sm">{errors.confirmPassword}</p>}
                        </div>
                        {successMessage && <p className="mt-4 text-center text-gray-700 text-sm">{successMessage}</p>}
                        <Button
                            className="mt-5 mb-4 w-full rounded-xl bg-primary py-3 font-medium text-primary-foreground shadow-lg transition-all duration-200 hover:bg-primary/90 hover:shadow-xl active:scale-95"
                            onClick={handleNext}
                            type="submit"
                        >
                            {isSubmitting ? "Siggning in..." : "Sign up"}
                        </Button>
                    </div>
                </div>
            </MaxWidthWrapper>
        </div>
    );
};

export default SignupForm;
