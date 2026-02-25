"use client";
import Link from "next/link";
import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";

const SignupSuccess = () => {
  return (
    <MaxWidthWrapper className="mb-10 w-full items-center justify-center p-4">
      <section className="w-full rounded-2xl bg-white px-8 py-10 shadow">
        <h1 className="mb-3 text-center font-bold text-3xl">
          You're all set — Supervea is active!
        </h1>
        <p className="mb-6 text-center text-gray-600">
          Your executive assistant is active. You are now positioned to reclaim
          approximately 3+ hours each week with Supervea’s intelligent task
          management and strategic coordination.
        </p>
        <div className="mt-10 flex justify-center">
          <Link
            className="block rounded bg-primary px-4 py-2 text-white"
            href="/workspace"
          >
            Go to Workspace
          </Link>
        </div>
      </section>
    </MaxWidthWrapper>
  );
};

export default SignupSuccess;
