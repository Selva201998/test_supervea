"use client";

import { CheckCircle, Mail, X } from "lucide-react";
import { useState } from "react";
import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";
import { Button } from "@/components/ui/button";
import { EMAIL_REGEX } from "@/utils/constant";

type WaitlistFormData = {
  email: string;
  name: string;
  company: string;
};

const TIMEOUT = 5000;

const WaitlistSignup = () => {
  const [formData, setFormData] = useState<WaitlistFormData>({
    email: "",
    name: "",
    company: "",
  });
  const [errors, setErrors] = useState<Partial<WaitlistFormData>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validateEmail = (email: string): boolean => {
    return EMAIL_REGEX.test(email);
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<WaitlistFormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof WaitlistFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company || undefined,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send confirmation email");
      }

      setIsSubmitted(true);
      setShowToast(true);
      setTimeout(() => setShowToast(false), TIMEOUT);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({ email: "", name: "", company: "" });
    setIsSubmitted(false);
    setErrors({});
  };

  return (
    <MaxWidthWrapper className="flex w-full items-center justify-center border-r border-l bg-background pb-12">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-4 right-4 z-50 inline-flex space-x-3 rounded-lg border border-border bg-background p-3 text-sm shadow-lg">
          <CheckCircle className="h-5 w-5 text-green-500" />
          <div>
            <h3 className="font-medium text-foreground">
              Successfully joined!
            </h3>
            <p className="text-muted-foreground">
              You've been added to our waitlist.
            </p>
          </div>
          <button
            aria-label="close"
            className="inline-flex transition active:scale-95"
            onClick={() => setShowToast(false)}
            type="button"
          >
            <X className="h-4 w-4 text-muted-foreground" />
          </button>
        </div>
      )}

      <div
        className="flex w-full max-w-md flex-col items-center rounded-3xl border border-border bg-gradient-to-b from-muted/50 to-background p-8 shadow-xl"
        id="WaitlistSignup"
      >
        {isSubmitted ? (
          <>
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="mb-2 text-center font-semibold text-2xl text-foreground">
              Welcome to the Waitlist!
            </h2>
            <p className="mb-6 text-center text-muted-foreground text-sm">
              Thank you for joining! Please check your email for a confirmation
              message. We'll notify you as soon as we launch with exclusive
              early access.
            </p>
            <div className="mb-6 w-full rounded-xl bg-muted/50 p-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Name:</span>
                  <span className="font-medium text-foreground">
                    {formData.name}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Email:</span>
                  <span className="font-medium text-foreground">
                    {formData.email}
                  </span>
                </div>
                {formData.company && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Company:</span>
                    <span className="font-medium text-foreground">
                      {formData.company}
                    </span>
                  </div>
                )}
              </div>
            </div>
            <Button
              className="w-full rounded-xl border border-border bg-muted py-3 font-medium text-foreground transition-all duration-200 hover:bg-muted/80"
              onClick={resetForm}
            >
                {isSubmitted ? (
                    <>
                        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                            <CheckCircle className="h-8 w-8 text-green-600" />
                        </div>
                        <h2 className="mb-2 text-center font-semibold text-2xl text-foreground">
                            Welcome to the Waitlist!
                        </h2>
                        <p className="mb-6 text-center text-muted-foreground text-sm">
                            Thank you for joining! Please check your email for a confirmation message. We'll notify you as soon as we launch with exclusive early access.
                        </p>
                        <div className="mb-6 w-full rounded-xl bg-muted/50 p-4">
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Name:</span>
                                    <span className="font-medium text-foreground">{formData.name}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Email:</span>
                                    <span className="font-medium text-foreground">{formData.email}</span>
                                </div>
                                {formData.company && (
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Company:</span>
                                        <span className="font-medium text-foreground">{formData.company}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                        <Button
                            className="w-full rounded-xl border border-border bg-muted py-3 font-medium text-foreground transition-all duration-200 hover:bg-muted/80"
                            onClick={resetForm}
                        >
                            Add Another Person
                        </Button>
                    </>
                ) : (
                    <>
                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 shadow-lg">
                            <Mail className="h-7 w-7 text-primary" />
                        </div>
                        <h2 className="mb-2 text-center font-semibold text-2xl text-foreground">Join the Waitlist</h2>
                        <p className="mb-6 text-center text-muted-foreground text-sm">
                            Be the first to know when we launch. Get exclusive early access and special benefits.
                        </p>

                        <div className="mb-6 flex w-full flex-col gap-4">
                            <div className="relative">
                                <input
                                    className="w-full rounded-xl border border-border bg-muted/30 px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    onChange={(e) => handleInputChange("name", e.target.value)}
                                    placeholder="Full Name"
                                    type="text"
                                    value={formData.name}
                                />
                                {errors.name && <div className="mt-1 text-destructive text-sm">{errors.name}</div>}
                            </div>

                            <div className="relative">
                                <span className="-translate-y-1/2 absolute top-1/2 left-3 text-muted-foreground">
                                    <Mail className="h-4 w-4" />
                                </span>
                                <input
                                    className="w-full rounded-xl border border-border bg-muted/30 py-3 pr-4 pl-10 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    onChange={(e) => handleInputChange("email", e.target.value)}
                                    placeholder="Email Address"
                                    type="email"
                                    value={formData.email}
                                />
                                {errors.email && <div className="mt-1 text-destructive text-sm">{errors.email}</div>}
                            </div>

                            <div className="relative">
                                <input
                                    className="w-full rounded-xl border border-border bg-muted/30 px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    onChange={(e) => handleInputChange("company", e.target.value)}
                                    placeholder="Company"
                                    type="text"
                                    value={formData.company}
                                />
                                {errors.company && (
                                    <div className="mt-1 text-destructive text-sm">{errors.company}</div>
                                )}
                            </div>
                        </div>

                        {submitError && (
                            <div className="mb-4 w-full rounded-xl border border-destructive bg-destructive/10 p-3 text-destructive text-sm">
                                {submitError}
                            </div>
                        )}
                        <Button
                            className="mb-4 w-full rounded-xl bg-primary py-3 font-medium text-primary-foreground shadow-lg transition-all duration-200 hover:bg-primary/90 hover:shadow-xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={isSubmitting}
                            onClick={handleSubmit}
                        >
                            {isSubmitting ? "Submitting..." : "Submit"}
                        </Button>

                        <p className="text-center text-muted-foreground text-xs">
                            By joining, you agree to receive updates about our launch. You can unsubscribe at any time.
                        </p>
                    </>
                )}
              </div>

              <div className="relative">
                <span className="-translate-y-1/2 absolute top-1/2 left-3 text-muted-foreground">
                  <Mail className="h-4 w-4" />
                </span>
                <input
                  className="w-full rounded-xl border border-border bg-muted/30 py-3 pr-4 pl-10 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  placeholder="Email Address"
                  type="email"
                  value={formData.email}
                />
                {errors.email && (
                  <div className="mt-1 text-destructive text-sm">
                    {errors.email}
                  </div>
                )}
              </div>

              <div className="relative">
                <input
                  className="w-full rounded-xl border border-border bg-muted/30 px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                  onChange={(e) => handleInputChange("company", e.target.value)}
                  placeholder="Company"
                  type="text"
                  value={formData.company}
                />
                {errors.company && (
                  <div className="mt-1 text-destructive text-sm">
                    {errors.company}
                  </div>
                )}
              </div>
            </div>

            {submitError && (
              <div className="mb-4 w-full rounded-xl border border-destructive bg-destructive/10 p-3 text-destructive text-sm">
                {submitError}
              </div>
            )}
            <Button
              className="mb-4 w-full rounded-xl bg-primary py-3 font-medium text-primary-foreground shadow-lg transition-all duration-200 hover:bg-primary/90 hover:shadow-xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSubmitting}
              onClick={handleSubmit}
            >
              {isSubmitting ? "Submitting..." : "Submit"}
            </Button>

            <p className="text-center text-muted-foreground text-xs">
              By joining, you agree to receive updates about our launch. You can
              unsubscribe at any time.
            </p>
          </>
        )}
      </div>
    </MaxWidthWrapper>
  );
};

export default WaitlistSignup;
