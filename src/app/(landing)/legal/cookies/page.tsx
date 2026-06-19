import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Cookie Policy | Supervea",
    description: "Supervea Cookie Policy explaining use of cookies and tracking technologies",
};

export default function CookiesPage() {
    return (
        <section>
            <div className="mx-auto max-w-4xl border-r border-l px-6 py-6 lg:p-8">
                <h1 className="font-bold text-3xl lg:text-4xl">SUPERVEA COOKIE POLICY</h1>

                <p className="mt-2 text-muted-foreground text-sm">Last Updated: December 2025</p>

                <p className="mt-6 text-muted-foreground leading-relaxed">
                    This Cookie Policy explains how Supervea, Inc. (“Supervea,” “we,” “us,” or “our”) uses cookies and
                    similar technologies when you visit or use the Supervea website, applications, and related services
                    (collectively, the “Service”).
                </p>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    This Cookie Policy should be read together with our Privacy Policy.
                </p>

                {/* 1 */}
                <h2 className="mt-10 font-semibold text-xl">1. What Are Cookies</h2>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    Cookies are small text files placed on your device when you visit a website. They are widely used to
                    make websites function efficiently, improve user experience, and provide information to site
                    operators.
                </p>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    We may also use similar technologies such as web beacons, pixels, local storage, and SDKs. For
                    simplicity, all such technologies are referred to as “cookies” in this policy.
                </p>

                {/* 2 */}
                <h2 className="mt-10 font-semibold text-xl">2. Types of Cookies We Use</h2>

                <h3 className="mt-6 font-semibold">2.1 Strictly Necessary Cookies</h3>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    These cookies are essential for the operation of the Service and cannot be disabled. They enable
                    core functionality such as:
                </p>

                <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                    <li>Account authentication and session management</li>
                    <li>Security and fraud prevention</li>
                    <li>Load balancing and service reliability</li>
                    <li>Compliance with legal and contractual obligations</li>
                </ul>

                <p className="mt-4 text-muted-foreground italic leading-relaxed">
                    Without these cookies, the Service cannot function properly.
                </p>

                <h3 className="mt-6 font-semibold">2.2 Functional Cookies</h3>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    These cookies enable enhanced functionality and personalization, such as:
                </p>

                <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                    <li>Remembering user preferences</li>
                    <li>Maintaining session continuity</li>
                    <li>Supporting integrations and feature settings</li>
                </ul>

                <h3 className="mt-6 font-semibold">2.3 Analytics and Performance Cookies</h3>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    These cookies help us understand how users interact with the Service, including:
                </p>

                <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                    <li>Feature usage and interaction patterns</li>
                    <li>Performance metrics and error diagnostics</li>
                    <li>Aggregated usage statistics</li>
                </ul>

                <h3 className="mt-6 font-semibold">2.4 Security Cookies</h3>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    We use cookies and similar technologies to:
                </p>

                <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                    <li>Detect suspicious or malicious activity</li>
                    <li>Protect user accounts and data</li>
                    <li>Enforce access controls and rate limits</li>
                </ul>

                {/* 3 */}
                <h2 className="mt-10 font-semibold text-xl">3. Cookies We Do Not Use</h2>

                <p className="mt-4 text-muted-foreground leading-relaxed">Supervea does not use:</p>

                <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                    <li>Third-party advertising cookies</li>
                    <li>Cross-site behavioral tracking cookies</li>
                    <li>Cookies for selling or sharing personal data</li>
                </ul>

                <p className="mt-4 font-medium text-muted-foreground leading-relaxed">
                    We do not sell personal information.
                </p>

                {/* 4 */}
                <h2 className="mt-10 font-semibold text-xl">4. Third-Party Cookies</h2>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    Some cookies may be set by trusted third-party service providers acting on our behalf, such as cloud
                    hosting and infrastructure providers, analytics and monitoring services, and payment and billing
                    processors. These providers are contractually restricted to using data only to provide services to
                    Supervea and in accordance with applicable data protection laws.
                </p>

                {/* 5 */}
                <h2 className="mt-10 font-semibold text-xl">5. Managing Cookies</h2>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    You can control or delete cookies through your browser settings. Most browsers allow you to view
                    cookies stored on your device, delete existing cookies, or block cookies entirely or selectively.
                    Please note that disabling certain cookies may affect the functionality and performance of the
                    Service.
                </p>

                {/* 6 */}
                <h2 className="mt-10 font-semibold text-xl">6. Legal Basis (EEA / UK)</h2>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    Where applicable, cookies are used based on legitimate interests (for strictly necessary and
                    security cookies) or user consent, where required by law for non-essential cookies.
                </p>

                {/* 7 */}
                <h2 className="mt-10 font-semibold text-xl">7. Changes to This Cookie Policy</h2>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    We may update this Cookie Policy from time to time. Material changes will be communicated through
                    the Service or by other reasonable means. Continued use of the Service constitutes acceptance of the
                    updated policy.
                </p>

                {/* 8 */}
                <h2 className="mt-10 font-semibold text-xl">8. Contact Information</h2>

                <p className="mt-4 text-muted-foreground">
                    Supervea, Inc.
                    <br />
                    Email: team@supervea.com
                </p>
            </div>
        </section>
    );
}
