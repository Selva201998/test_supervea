import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Privacy Policy | Supervea",
    description: "Supervea Privacy Policy explaining how personal data is collected and used",
};

export default function PrivacyPage() {
    return (
        <section>
            <div className="mx-auto max-w-4xl border-r border-l px-6 py-6 lg:p-8">
                <h1 className="font-bold text-3xl lg:text-4xl">SUPERVEA PRIVACY POLICY</h1>

                <p className="mt-2 text-muted-foreground text-sm">Last Updated: [December 2025]</p>

                <p className="mt-6 text-muted-foreground leading-relaxed">
                    This Privacy Policy explains how Supervea, Inc. (“Supervea,” “we,” “us,” or “our”) collects, uses,
                    discloses, and protects personal data when you access or use the Supervea platform, including our
                    websites, applications, APIs, and related services (collectively, the “Service”).
                </p>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    This Privacy Policy forms part of and is incorporated into the Supervea Terms of Service.
                </p>

                {/* 1 */}
                <h2 className="mt-10 font-semibold text-xl">1. Scope and Applicability</h2>

                <p className="mt-4 text-muted-foreground leading-relaxed">This Privacy Policy applies to:</p>

                <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                    <li>Individual users</li>
                    <li>Business and organizational users</li>
                    <li>Authorized users occupying seats under an organization’s account</li>
                </ul>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    Where an organization controls an account, Supervea acts as a data processor with respect to user
                    content and a data controller with respect to account, billing, and operational data.
                </p>

                {/* 2 */}
                <h2 className="mt-10 font-semibold text-xl">2. Information We Collect</h2>

                <h3 className="mt-6 font-semibold">2.1 Information You Provide</h3>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    We collect information you provide directly, including:
                </p>

                <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                    <li>Name, email address, and account credentials</li>
                    <li>Organization name and role</li>
                    <li>Billing and payment information (processed via third-party payment processors)</li>
                    <li>Communications with us (support requests, feedback)</li>
                </ul>

                <h3 className="mt-6 font-semibold">2.2 User Content</h3>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    We process content you submit while using the Service, including:
                </p>

                <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                    <li>Messages, prompts, instructions, and inputs</li>
                    <li>Documents, emails, calendar data, and task information</li>
                    <li>Integration-provided content from third-party services you connect</li>
                </ul>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    User Content is processed solely to provide and operate the Service.
                </p>

                <h3 className="mt-6 font-semibold">2.3 Automatically Collected Information</h3>

                <p className="mt-4 text-muted-foreground leading-relaxed">We automatically collect:</p>

                <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                    <li>IP address and approximate location</li>
                    <li>Device, browser, and operating system information</li>
                    <li>Usage logs, timestamps, and feature interaction data</li>
                    <li>Security and audit logs</li>
                </ul>

                <h3 className="mt-6 font-semibold">2.4 Third-Party Data</h3>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    If you connect third-party services (e.g., email, calendar, collaboration tools), we may receive
                    data as authorized by you and the applicable third-party terms.
                </p>

                {/* 3 */}
                <h2 className="mt-10 font-semibold text-xl">3. How We Use Information</h2>

                <p className="mt-4 text-muted-foreground leading-relaxed">We use collected information to:</p>

                <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                    <li>Provide, operate, and maintain the Service</li>
                    <li>Authenticate users and manage accounts</li>
                    <li>Deliver AI-assisted features and integrations</li>
                    <li>Process payments and manage subscriptions</li>
                    <li>Monitor usage, performance, and reliability</li>
                    <li>Prevent fraud, abuse, and security incidents</li>
                    <li>Comply with legal and regulatory obligations</li>
                    <li>Improve and develop the Service</li>
                </ul>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    We do not use User Content to train generalized AI models for use outside the Service.
                </p>

                {/* 4 */}
                <h2 className="mt-10 font-semibold text-xl">4. Legal Bases for Processing (EEA / UK)</h2>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    Where applicable, we rely on the following legal bases:
                </p>

                <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                    <li>Performance of a contract</li>
                    <li>Legitimate business interests</li>
                    <li>Compliance with legal obligations</li>
                    <li>User consent, where required</li>
                </ul>

                {/* 5 */}
                <h2 className="mt-10 font-semibold text-xl">5. Data Sharing and Disclosure</h2>

                <p className="mt-4 text-muted-foreground leading-relaxed">We may share information with:</p>

                <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                    <li>Service providers (hosting, analytics, payment processing, customer support)</li>
                    <li>Integration partners, as authorized by you</li>
                    <li>Legal authorities, if required by law or valid legal process</li>
                    <li>Corporate transactions, such as mergers or acquisitions</li>
                </ul>

                <p className="mt-4 text-muted-foreground leading-relaxed">We do not sell personal data.</p>

                {/* 6 */}
                <h2 className="mt-10 font-semibold text-xl">6. International Data Transfers</h2>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    Supervea is based in the United States. Data may be processed in the U.S. or other jurisdictions
                    where our service providers operate. Where required, we use appropriate safeguards, including
                    standard contractual clauses.
                </p>

                {/* 7 */}
                <h2 className="mt-10 font-semibold text-xl">7. Data Retention</h2>

                <p className="mt-4 text-muted-foreground leading-relaxed">We retain personal data:</p>

                <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                    <li>For as long as your account is active</li>
                    <li>As needed to provide the Service</li>
                    <li>As required by law or legitimate business purposes</li>
                </ul>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    User Content is deleted or anonymized according to contractual and legal requirements upon account
                    termination, subject to retention obligations.
                </p>

                {/* 8 */}
                <h2 className="mt-10 font-semibold text-xl">8. Security</h2>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    We implement administrative, technical, and organizational safeguards designed to protect data,
                    including encryption, access controls, and monitoring. No system is completely secure. You
                    acknowledge that data transmission over the internet involves inherent risk.
                </p>

                {/* 9 */}
                <h2 className="mt-10 font-semibold text-xl">9. Your Rights</h2>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    Depending on your jurisdiction, you may have the right to:
                </p>

                <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                    <li>Access personal data</li>
                    <li>Correct inaccurate data</li>
                    <li>Request deletion</li>
                    <li>Restrict or object to processing</li>
                    <li>Receive a copy of your data</li>
                    <li>Withdraw consent</li>
                </ul>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    Requests may be submitted to team@supervea.com. We may require verification before fulfilling
                    requests.
                </p>

                {/* 10 */}
                <h2 className="mt-10 font-semibold text-xl">10. Cookies and Tracking</h2>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    We use cookies and similar technologies to operate the Service, maintain sessions, and analyze
                    performance and usage trends. You can control cookies through your browser settings.
                </p>

                {/* 11 */}
                <h2 className="mt-10 font-semibold text-xl">11. Children’s Privacy</h2>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    The Service is not intended for individuals under 18 years of age. We do not knowingly collect data
                    from children.
                </p>

                {/* 12 */}
                <h2 className="mt-10 font-semibold text-xl">12. Third-Party Links</h2>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    The Service may contain links to third-party websites or services. We are not responsible for their
                    privacy practices.
                </p>

                {/* 13 */}
                <h2 className="mt-10 font-semibold text-xl">13. Changes to This Policy</h2>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    We may update this Privacy Policy from time to time. Material changes will be communicated through
                    the Service or by other reasonable means. Continued use of the Service constitutes acceptance of the
                    updated policy.
                </p>

                {/* 14 */}
                <h2 className="mt-10 font-semibold text-xl">14. Contact Information</h2>

                <p className="mt-4 text-muted-foreground">
                    Supervea, Inc.
                    <br />
                    Email: team@supervea.com
                </p>
            </div>
        </section>
    );
}
