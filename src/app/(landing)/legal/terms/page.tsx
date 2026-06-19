import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Terms of Service | Supervea",
    description: "Supervea Terms of Service governing use of the platform",
};

export default function TermsPage() {
    return (
        <section>
            <div className="mx-auto max-w-4xl border-r border-l px-6 py-6 lg:p-8">
                <h1 className="font-bold text-3xl lg:text-4xl">SUPERVEA TERMS OF SERVICE</h1>

                <p className="mt-2 text-muted-foreground text-sm">Last Updated: [December 2025]</p>

                <p className="mt-6 text-muted-foreground leading-relaxed">
                    These Terms of Service (“Terms”) govern your access to and use of the Supervea platform, including
                    all related websites, applications, APIs, integrations, and services (collectively, the “Service”),
                    operated by Supervea, Inc., a Delaware corporation (“Supervea,” “we,” “us,” or “our”).
                </p>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                    By accessing or using the Service, you agree to be bound by these Terms. If you are using the
                    Service on behalf of an organization, you represent that you have authority to bind that
                    organization, and these Terms apply to that organization.
                </p>

                {/* 1 */}
                <h2 className="mt-10 font-semibold text-xl">1. Eligibility and Account Registration</h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                    You must be at least 18 years old to use the Service. By registering, you represent that all
                    information provided is accurate and complete and that you will keep your account information
                    current.
                </p>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                    Accounts may be provisioned for individual or organizational use. Organizations are responsible for
                    all activity occurring under their accounts, including activity by users occupying seats assigned to
                    them. Supervea may require the use of business or organization-owned email domains for certain
                    plans.
                </p>

                {/* 2 */}
                <h2 className="mt-10 font-semibold text-xl">2. Description of the Service</h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                    Supervea provides an AI Workflow Intelligence platform designed to support productivity,
                    coordination, planning, communication, and automation across email, calendar, collaboration tools,
                    and other third-party services.
                </p>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                    Features may include, without limitation, intelligent workflow generation, workflow orchestration,
                    drafting and summarization, scheduling assistance, task automation, governance and approval
                    controls, integrations, and related AI-assisted functionality.
                </p>

                {/* 3 */}
                <h2 className="mt-10 font-semibold text-xl">3. Acceptable Use Policy</h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                    You agree not to misuse the Service. Prohibited activities include, but are not limited to:
                </p>
                <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                    <li>Violating any applicable law or regulation.</li>
                    <li>
                        Attempting to reverse engineer, extract, or replicate the Service, models, or underlying
                        systems.
                    </li>
                    <li>Using the Service to develop, train, or improve competing AI models or services.</li>
                    <li>Circumventing usage limits, access controls, or billing mechanisms.</li>
                    <li>Interfering with or disrupting the integrity or performance of the Service.</li>
                    <li>Submitting unlawful, harmful, or abusive content.</li>
                    <li>Using the Service to impersonate others or misrepresent authority.</li>
                </ul>

                {/* 4 */}
                <h2 className="mt-10 font-semibold text-xl">4. User Content and AI Outputs</h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                    You retain ownership of content you submit to the Service (“User Content”). You grant Supervea a
                    non-exclusive, worldwide, royalty-free license to use User Content solely to operate, maintain, and
                    improve the Service.
                </p>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                    AI-generated outputs are provided “as is” and may be inaccurate or incomplete. You are solely
                    responsible for evaluating the suitability of outputs for your purposes. Supervea does not guarantee
                    factual accuracy or reliability.
                </p>

                {/* 5 */}
                <h2 className="mt-10 font-semibold text-xl">5. Third-Party Integrations</h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                    The Service may integrate with third-party platforms. Your use of such integrations is subject to
                    the applicable third-party terms. Supervea is not responsible for third-party services or data
                    practices.
                </p>

                {/* 6 */}
                <h2 className="mt-10 font-semibold text-xl">6. Plans, Billing, and Payments</h2>
                <div className="mt-4 space-y-4 text-muted-foreground leading-relaxed">
                    <p>
                        <strong>6.1 Plans:</strong> Supervea offers Free and paid subscription plans (e.g., Starter,
                        Pro, Business, Enterprise). Plan features, usage limits, and seat entitlements vary by plan. The
                        Free plan does not include AI usage.
                    </p>
                    <p>
                        <strong>6.2 Billing Cycles:</strong> Subscriptions are billed monthly or annually. Annual
                        subscriptions are billed upfront for twelve (12) months and receive a ten percent (10%)
                        discount.
                    </p>
                    <p>
                        <strong>6.3 Upgrades:</strong> Plan upgrades take effect immediately. Charges are prorated for
                        the remainder of the current billing period.
                    </p>
                    <p>
                        <strong>6.4 Downgrades:</strong> Downgrades take effect at the next renewal date. Until then,
                        the current plan remains active.
                    </p>
                    <p>
                        <strong>6.5 Cancellation:</strong> You may cancel at any time. Cancellation takes effect at the
                        end of the current billing period. No refunds are provided for unused time.
                    </p>
                </div>

                {/* 7 */}
                <h2 className="mt-10 font-semibold text-xl">7. AI Usage Credits and Top-Ups</h2>
                <div className="mt-4 space-y-4 text-muted-foreground leading-relaxed">
                    <p>
                        <strong>7.1 Included Usage:</strong> Paid plans include AI usage allowances that renew every
                        billing cycle. Unused allowances expire at the end of each cycle and do not roll over.
                    </p>
                    <p>
                        <strong>7.2 Upgrades and Downgrades:</strong> If you upgrade mid-cycle, the new plan’s allowance
                        applies immediately, prorated for the remainder of the cycle. If you downgrade, the new
                        allowance applies at the next renewal.
                    </p>
                    <p>
                        <strong>7.3 Top-Ups:</strong> Top-ups are one-time purchases available only to paid plans.
                        Top-up allowances expire thirty (30) days after purchase. On renewal, plan allowances are
                        applied before top-ups. Unused top-ups are non-refundable.
                    </p>
                    <p>
                        <strong>7.4 Free Plan Transition:</strong> Upon moving to the Free plan (by cancellation or
                        downgrade): All AI functionality is disabled, and any remaining allowances or top-ups are
                        forfeited.
                    </p>
                </div>

                {/* 8 */}
                <h2 className="mt-10 font-semibold text-xl">8. Seats and Users</h2>
                <ul className="mt-4 ml-6 list-disc space-y-2 text-muted-foreground leading-relaxed">
                    <li>Seats are billed per subscription period.</li>
                    <li>Adding seats mid-cycle takes effect immediately and is prorated.</li>
                    <li>Removing seats takes effect at renewal.</li>
                    <li>Users exceeding seat limits may be restricted or made read-only.</li>
                    <li>
                        If a downgrade reduces available seats, excess users may be deactivated or restricted at
                        renewal.
                    </li>
                </ul>

                {/* 9 */}
                <h2 className="mt-10 font-semibold text-xl">9. Payment Failures</h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                    If payment fails, Supervea may provide a short grace period. If unresolved, access to AI usage and
                    seats may be restricted or suspended.
                </p>

                {/* 10 */}
                <h2 className="mt-10 font-semibold text-xl">10. Service Changes and Beta Features</h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                    Supervea may modify, suspend, or discontinue features at any time. Beta or experimental features are
                    provided without warranties and may change or be removed.
                </p>

                {/* 11 */}
                <h2 className="mt-10 font-semibold text-xl">11. Intellectual Property</h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                    The Service, including all software, models, designs, and trademarks, is owned by Supervea and
                    protected by intellectual property laws. No rights are granted except as expressly stated.
                </p>

                {/* 12 */}
                <h2 className="mt-10 font-semibold text-xl">12. Disclaimer of Warranties</h2>
                <p className="mt-4 text-muted-foreground uppercase leading-relaxed">
                    THE SERVICE IS PROVIDED “AS IS” AND “AS AVAILABLE.” SUPERVEA DISCLAIMS ALL WARRANTIES, EXPRESS OR
                    IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND
                    NON-INFRINGEMENT.
                </p>

                {/* 13 */}
                <h2 className="mt-10 font-semibold text-xl">13. Limitation of Liability</h2>
                <div className="mt-4 space-y-4 text-muted-foreground leading-relaxed">
                    <p className="uppercase">
                        TO THE MAXIMUM EXTENT PERMITTED BY LAW, SUPERVEA’S TOTAL LIABILITY ARISING OUT OF OR RELATING TO
                        THESE TERMS OR THE SERVICE SHALL NOT EXCEED THE AMOUNT PAID BY YOU TO SUPERVEA IN THE TWELVE
                        (12) MONTHS PRECEDING THE EVENT GIVING RISE TO THE CLAIM, OR ONE HUNDRED DOLLARS ($100),
                        WHICHEVER IS GREATER.
                    </p>
                    <p className="uppercase">
                        IN NO EVENT SHALL SUPERVEA BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL,
                        EXEMPLARY, OR PUNITIVE DAMAGES, INCLUDING LOSS OF PROFITS, DATA, BUSINESS, OR GOODWILL, EVEN IF
                        ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.
                    </p>
                    <p>
                        Nothing in these Terms shall limit liability to the extent such limitation is prohibited by
                        applicable law.
                    </p>
                </div>

                {/* 14 */}
                <h2 className="mt-10 font-semibold text-xl">14. Arbitration and Class Action Waiver</h2>
                <div className="mt-4 space-y-4 text-muted-foreground leading-relaxed">
                    <p className="font-bold">PLEASE READ CAREFULLY.</p>
                    <p>
                        Any dispute, claim, or controversy arising out of or relating to these Terms or the Service
                        shall be resolved by binding arbitration administered by the American Arbitration Association
                        (“AAA”) under its Commercial Arbitration Rules and, where applicable, its Supplementary
                        Procedures for Consumer-Related Disputes.
                    </p>
                    <p>
                        Arbitration shall be conducted on an individual basis only, and not in a class, consolidated, or
                        representative action. You waive any right to a jury trial or to participate in a class action.
                    </p>
                    <p>
                        The arbitration shall take place in Delaware, unless otherwise agreed by the parties. Judgment
                        on the arbitration award may be entered in any court having jurisdiction.
                    </p>
                    <p>
                        You may opt out of this arbitration provision within thirty (30) days of first accepting these
                        Terms by providing written notice to Supervea at team@supervea.com. If you opt out, disputes
                        shall be resolved exclusively in the state or federal courts located in Delaware.
                    </p>
                </div>

                {/* 15 */}
                <h2 className="mt-10 font-semibold text-xl">15. Termination</h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                    Supervea may suspend or terminate access for violations of these Terms or applicable law. Upon
                    termination, all rights to use the Service cease, and any unused allowances are forfeited.
                </p>

                {/* 16 */}
                <h2 className="mt-10 font-semibold text-xl">16. Governing Law</h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                    These Terms are governed by the laws of the State of Delaware, excluding conflict-of-laws
                    principles.
                </p>

                {/* 17 */}
                <h2 className="mt-10 font-semibold text-xl">17. Miscellaneous</h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                    These Terms constitute the entire agreement between you and Supervea. If any provision is found
                    unenforceable, the remaining provisions will remain in effect. Supervea may assign these Terms
                    without restriction.
                </p>

                {/* 18 */}
                <h2 className="mt-10 font-semibold text-xl">18. Indemnification</h2>
                <div className="mt-4 space-y-4 text-muted-foreground leading-relaxed">
                    <p>
                        You agree to indemnify, defend, and hold harmless Supervea, its affiliates, officers, directors,
                        employees, agents, and contractors from and against any claims, damages, losses, liabilities,
                        costs, and expenses (including reasonable attorneys’ fees) arising out of or relating to:
                    </p>
                    <ul className="ml-6 list-[lower-alpha] space-y-2">
                        <li>Your access to or use of the Service;</li>
                        <li>
                            Your User Content, including any allegation that such content infringes or misappropriates
                            intellectual property rights, privacy rights, or other rights of a third party;
                        </li>
                        <li>
                            Your use of AI-generated outputs, including decisions, actions, or reliance based on such
                            outputs;
                        </li>
                        <li>Your violation of these Terms or applicable law; or</li>
                        <li>Your use of or connection to any third-party service or integration.</li>
                    </ul>
                </div>

                {/* 19 */}
                <h2 className="mt-10 font-semibold text-xl">19. Force Majeure</h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                    Supervea shall not be liable for any delay or failure to perform resulting from causes outside its
                    reasonable control, including but not limited to acts of God, natural disasters, war, terrorism,
                    riots, labor disputes, governmental actions, failures or interruptions of utilities, internet
                    service providers, cloud service providers, or third-party platforms, or failures of third-party
                    software, APIs, or infrastructure.
                </p>

                {/* 20 */}
                <h2 className="mt-10 font-semibold text-xl">20. Export Controls and Sanctions Compliance</h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                    You represent and warrant that you are not located in, under the control of, or a national or
                    resident of any country subject to United States embargoes or sanctions, nor are you listed on any
                    U.S. government restricted party list. You agree not to access or use the Service in violation of
                    applicable export control laws or sanctions regulations.
                </p>

                {/* 21 */}
                <h2 className="mt-10 font-semibold text-xl">21. Survival</h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                    Sections relating to intellectual property ownership, disclaimers of warranties, limitation of
                    liability, indemnification, arbitration and class action waiver, governing law, and any other
                    provisions which by their nature should survive termination shall survive any termination or
                    expiration of these Terms.
                </p>

                {/* Contact */}
                <h2 className="mt-10 font-semibold text-xl">Contact Information</h2>
                <p className="mt-4 text-muted-foreground">
                    Supervea, Inc.
                    <br />
                    Email: team@supervea.com
                </p>
            </div>
        </section>
    );
}
