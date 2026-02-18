import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | Supervea",
  description: "Supervea Terms of Service governing use of the platform",
};

export default function TermsPage() {
  return (
    <section>
      <div className="mx-auto max-w-4xl border-r border-l p-8">
        <h1 className="font-bold text-3xl lg:text-4xl">
          SUPERVEA TERMS OF SERVICE
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Last Updated: [December 2025]
        </p>

        <p className="mt-6 text-muted-foreground leading-relaxed">
          These Terms of Service (“Terms”) govern your access to and use of the
          Supervea platform, including all related websites, applications, APIs,
          integrations, and services (collectively, the “Service”), operated by
          Supervea, Inc., a Delaware corporation (“Supervea,” “we,” “us,” or “our”).
        </p>

        <p className="mt-4 text-muted-foreground leading-relaxed">
          By accessing or using the Service, you agree to be bound by these Terms.
          If you are using the Service on behalf of an organization, you represent
          that you have authority to bind that organization, and these Terms apply
          to that organization.
        </p>

        {/* 1 */}
        <h2 className="text-xl font-semibold mt-10">
          1. Eligibility and Account Registration
        </h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          You must be at least 18 years old to use the Service. By registering,
          you represent that all information provided is accurate and complete
          and that you will keep your account information current.
        </p>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Accounts may be provisioned for individual or organizational use.
          Organizations are responsible for all activity occurring under their
          accounts, including activity by users occupying seats assigned to them.
          Supervea may require the use of business or organization-owned email
          domains for certain plans.
        </p>

        {/* 2 */}
        <h2 className="text-xl font-semibold mt-10">
          2. Description of the Service
        </h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Supervea provides an AI-powered executive assistant platform designed
          to support productivity, coordination, planning, communication, and
          automation across email, calendar, collaboration tools, and other
          third-party services.
        </p>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Features may include, without limitation, drafting and summarization,
          scheduling assistance, task automation, delegation workflows,
          integrations, and related AI-assisted functionality.
        </p>

        {/* 3 */}
        <h2 className="text-xl font-semibold mt-10">
          3. Acceptable Use Policy
        </h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          You agree not to misuse the Service. Prohibited activities include,
          but are not limited to:
        </p>
        <ul className="mt-4 list-disc pl-6 text-muted-foreground space-y-2">
          <li>Violating any applicable law or regulation.</li>
          <li>Attempting to reverse engineer, extract, or replicate the Service, models, or underlying systems.</li>
          <li>Using the Service to develop, train, or improve competing AI models or services.</li>
          <li>Circumventing usage limits, access controls, or billing mechanisms.</li>
          <li>Interfering with or disrupting the integrity or performance of the Service.</li>
          <li>Submitting unlawful, harmful, or abusive content.</li>
          <li>Using the Service to impersonate others or misrepresent authority.</li>
        </ul>

        {/* 4 */}
        <h2 className="text-xl font-semibold mt-10">
          4. User Content and AI Outputs
        </h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          You retain ownership of content you submit to the Service (“User Content”).
          You grant Supervea a non-exclusive, worldwide, royalty-free license to
          use User Content solely to operate, maintain, and improve the Service.
        </p>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          AI-generated outputs are provided “as is” and may be inaccurate or
          incomplete. You are solely responsible for evaluating the suitability
          of outputs for your purposes. Supervea does not guarantee factual
          accuracy or reliability.
        </p>

        {/* 5 */}
        <h2 className="text-xl font-semibold mt-10">
          5. Third-Party Integrations
        </h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          The Service may integrate with third-party platforms. Your use of such
          integrations is subject to the applicable third-party terms. Supervea
          is not responsible for third-party services or data practices.
        </p>

        {/* 6 */}
        <h2 className="text-xl font-semibold mt-10">
          6. Plans, Billing, and Payments
        </h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Supervea offers Free and paid subscription plans. Subscriptions are billed
          monthly or annually. Annual subscriptions receive a 10% discount and are
          billed upfront. Upgrades take effect immediately (prorated), while
          downgrades take effect at the next renewal. Cancellation takes effect
          at the end of the current billing period; no refunds are provided for
          unused time.
        </p>

        {/* 7 */}
        <h2 className="text-xl font-semibold mt-10">
          7. AI Usage Credits and Top-Ups
        </h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Paid plans include AI usage allowances that renew every billing cycle
          and do not roll over. Top-ups are one-time purchases for paid plans
          that expire 30 days after purchase. Upon moving to a Free plan, all AI
          functionality is disabled and remaining allowances are forfeited.
        </p>

        {/* 8 */}
        <h2 className="text-xl font-semibold mt-10">
          8. Seats and Users
        </h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Seats are billed per subscription period. Adding seats mid-cycle is
          prorated. Removing seats takes effect at renewal. Users exceeding seat
          limits may be restricted or made read-only.
        </p>

        {/* 9 */}
        <h2 className="text-xl font-semibold mt-10">
          9. Payment Failures
        </h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          If payment fails, Supervea may provide a short grace period. If unresolved,
          access to AI usage and seats may be restricted or suspended.
        </p>

        {/* 10 */}
        <h2 className="text-xl font-semibold mt-10">
          10. Service Changes and Beta Features
        </h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Supervea may modify, suspend, or discontinue features at any time. Beta
          features are provided without warranties and may change or be removed.
        </p>

        {/* 11 */}
        <h2 className="text-xl font-semibold mt-10">
          11. Intellectual Property
        </h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          The Service, including software, models, designs, and trademarks, is
          owned by Supervea and protected by intellectual property laws.
        </p>

        {/* 12 */}
        <h2 className="text-xl font-semibold mt-10">
          12. Disclaimer of Warranties
        </h2>
        <p className="mt-4 text-muted-foreground leading-relaxed uppercase">
          THE SERVICE IS PROVIDED “AS IS” AND “AS AVAILABLE.” SUPERVEA DISCLAIMS
          ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY, FITNESS
          FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
        </p>

        {/* 13 */}
        <h2 className="text-xl font-semibold mt-10">
          13. Limitation of Liability
        </h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          To the maximum extent permitted by law, Supervea’s total liability
          shall not exceed the amount paid by you in the 12 months preceding the
          claim, or $100, whichever is greater. Supervea is not liable for indirect,
          incidental, or consequential damages.
        </p>

        {/* 14 */}
        <h2 className="text-xl font-semibold mt-10">
          14. Arbitration and Class Action Waiver
        </h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Disputes shall be resolved by binding arbitration administered by the
          AAA in Delaware on an individual basis only. You waive the right to a
          jury trial or class action. You may opt out within 30 days of
          acceptance by emailing team@supervea.com.
        </p>

        {/* 15 */}
        <h2 className="text-xl font-semibold mt-10">
          15. Termination
        </h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Supervea may suspend or terminate access for violations of these Terms
          or law. Upon termination, all rights cease and allowances are forfeited.
        </p>

        {/* 16 */}
        <h2 className="text-xl font-semibold mt-10">
          16. Governing Law
        </h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          These Terms are governed by the laws of the State of Delaware.
        </p>

        {/* 18 (Indemnification) */}
        <h2 className="text-xl font-semibold mt-10">
          17. Indemnification
        </h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          You agree to indemnify and hold harmless Supervea from claims arising
          out of your use of the Service, your User Content, your use of AI
          outputs, or your violation of these Terms.
        </p>

        {/* 20 (Export) */}
        <h2 className="text-xl font-semibold mt-10">
          18. Export Controls
        </h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          You represent that you are not located in a country subject to U.S.
          embargoes or listed on any U.S. government restricted party list.
        </p>

        {/* Contact */}
        <h2 className="text-xl font-semibold mt-10">
          Contact Information
        </h2>
        <p className="mt-4 text-muted-foreground">
          Supervea, Inc.<br />
          Email: team@supervea.com
        </p>
      </div>
    </section>
  );
}