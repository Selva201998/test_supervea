"use client";
import { Copy, Download } from "lucide-react";
import DocsLayout from "@/components/docs/docs-layout";

const code = `import { PilotClient } from "@supervea/sdk";

const client = new PilotClient({
  apiKey: process.env.SUPERVEA_PILOT_ACCESS_KEY!,

  orgId: process.env.SUPERVEA_ORG_ID!,
  endpoint: process.env.SUPERVEA_ENDPOINT!,
});`;

const chat = `export async function analyzeIncident(logs: string) {
  const response = await client.chat({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "user",
        content: \`Summarize this incident: \${logs}\`
      }
    ]
  });

  return response.choices?.[0]?.message?.content;
}`;

const configuration = `import OpenAI from "openai";
  const openai = new OpenAI({
  apiKey: process.env.PROVIDER_API_KEY,
  baseURL: process.env.SUPERVEA_ENDPOINT,
});`;

const Workflows = () => {
    return (
        <DocsLayout
            sections={[
                {
                    id: "overview",
                    title: "Overview",
                },
                {
                    id: "workflow",
                    title: "What you get in Phase 1",
                },
                {
                    id: "typicaloutcomes",
                    title: "Typical outcomes",
                },
                {
                    id: "integrations",
                    title: "Integrations",
                },
                {
                    id: "observability",
                    title: "Observability",
                },
                {
                    id: "deployment",
                    title: "Deployment",
                },
                {
                    id: "quick-validation",
                    title: "Quick Validation",
                },
                {
                    id: "expected-behavior",
                    title: "Expected behavior",
                },
                {
                    id: "summary",
                    title: "Summary",
                },
            ]}
        >
            <section className="work-flow">
                <div className="mx-auto max-w-6xl border-r border-l px-6 py-6 lg:p-8">
                    <div className="mb-6 flex flex-col items-center gap-3 sm:flex-row">
                        <a
                            className="flex rounded-md bg-foreground px-5 py-2.5 font-medium text-background text-sm transition-opacity hover:opacity-9"
                            download
                            href="/documents/Supervea June 26_Gateway_Press Release.pdf"
                        >
                            <Download size={16} />
                            Press Release (PDF)
                        </a>

                        <a
                            className="rounded-md border border-foreground/20 px-5 py-2.5 font-medium text-foreground text-sm transition-colors hover:bg-foreground/5"
                            href=""
                        >
                            🔑 Get SDK Key
                        </a>
                    </div>

                    <section id="overview">
                        <h1 className="font-bold text-3xl lg:text-4xl">
                            Supervea Phase 1: Optimization & Observability SDK
                        </h1>
                        <p className="mt-6 text-muted-foreground leading-relaxed">
                            Supervea Phase 1 is a lightweight optimization layer that sits between your application and
                            your existing AI provider or gateway. It improves performance and cost efficiency through
                            intelligent caching, request deduplication, and observability without requiring changes to
                            your core application logic.
                        </p>
                    </section>

                    <section id="workflow">
                        <h2 className="mt-10 font-semibold text-xl">What you get in Phase 1</h2>
                        <p className="mt-4 mb-2 text-muted-foreground leading-relaxed">
                            Once integrated, Supervea automatically provides:
                        </p>
                        <ul className="space-y-8 text-muted-foreground text-sm">
                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    Intelligent caching for repeated or semantically similar requests
                                </p>
                            </li>

                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    Request deduplication to reduce redundant model calls
                                </p>
                            </li>

                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    Latency monitoring and trace visibility
                                </p>
                            </li>

                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    Cost estimation per request
                                </p>
                            </li>

                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    Cache hit tracking and performance analytics
                                </p>
                            </li>

                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    Full request observability in a local dashboard
                                </p>
                            </li>
                        </ul>
                        <p className="mt-4 text-muted-foreground leading-relaxed">
                            All processing and telemetry remain within your environment.
                        </p>
                    </section>

                    <section id="typicaloutcomes">
                        <h2 className="mt-10 font-semibold text-xl">
                            Typical outcomes (observed in production workloads)
                        </h2>
                        <p className="mt-4 mb-2 text-muted-foreground leading-relaxed">
                            These benchmarks reflect common results across cached and repetition-heavy workloads:
                        </p>
                        <ul className="space-y-8 text-muted-foreground text-sm">
                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    25–65% lower AI and workflow processing costs
                                </p>
                            </li>

                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    60–90% faster response times through intelligent caching
                                </p>
                            </li>

                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    ~25ms latency on optimized or cached execution paths
                                </p>
                            </li>

                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    12–30% lower associated cloud infrastructure spend
                                </p>
                            </li>
                        </ul>
                        <p className="mt-4 text-muted-foreground leading-relaxed">
                            Actual results depend on request similarity, caching opportunity, and workload patterns.
                        </p>
                    </section>

                    <section id="integrations">
                        <h2 className="mt-10 font-semibold text-xl">Installation</h2>
                        <p className="mt-4 mb-2 text-muted-foreground leading-relaxed">npm install @supervea/sdk</p>
                    </section>

                    <div>
                        <h2 className="mt-10 font-semibold text-xl">Prerequisites</h2>
                        <p className="mt-4 mb-2 text-muted-foreground leading-relaxed">
                            Your Pilot onboarding package provides:
                        </p>
                        <ul className="space-y-8 text-muted-foreground text-sm">
                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    SUPERVEA_PILOT_ACCESS_KEY
                                </p>
                            </li>

                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">SUPERVEA_ORG_ID</p>
                            </li>

                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    SUPERVEA_ENDPOINT (your self-hosted Optimization Gateway)
                                </p>
                            </li>
                        </ul>
                        <p className="mt-2 mt-4 text-muted-foreground leading-relaxed">You will also receive:</p>
                        <ul className="space-y-8 text-muted-foreground text-sm">
                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    Docker / Docker Compose templates
                                </p>
                            </li>

                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    Kubernetes deployment manifests
                                </p>
                            </li>

                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    Gateway configuration examples
                                </p>
                            </li>
                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    Local dashboard access instructions
                                </p>
                            </li>
                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">SDK integration guide</p>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="mt-10 mb-4 font-semibold text-xl">How It Works</h2>
                        <p className="mt-4 mb-2 text-muted-foreground leading-relaxed">
                            Your application routes AI requests through the Supervea Optimization Gateway before
                            reaching your existing provider.
                        </p>

                        <div className="mx-auto flex max-w-lg flex-col items-center">
                            <div className="w-full rounded-2xl border bg-white p-5 text-center shadow-sm">
                                <p className="font-medium text-lg">Application</p>
                            </div>

                            <div className="h-12 w-px bg-neutral-300" />

                            <div className="w-full rounded-2xl border bg-white p-5 text-center shadow-sm">
                                <p className="font-medium text-lg">Supervea Optimization Gateway</p>
                            </div>

                            <div className="h-12 w-px bg-neutral-300" />

                            <div className="w-full rounded-2xl border bg-white p-5 text-center shadow-sm">
                                <p className="font-medium text-lg">Existing AI Provider / Gateway</p>
                            </div>
                        </div>

                        <p className="mt-4 mb-2 text-muted-foreground leading-relaxed">
                            Supervea adds an optimization and observability layer that runs transparently in between.
                        </p>
                    </div>

                    <div>
                        <h2 className="mt-10 mb-4 font-semibold text-xl">SDK Integration</h2>

                        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
                            {/* Header */}
                            <div className="flex items-center justify-between border-neutral-200 border-b px-5 py-2">
                                <div className="flex items-center gap-3">
                                    <span className="font-semibold text-base text-neutral-600">Integration</span>
                                </div>

                                <button
                                    className="rounded-xl border border-neutral-200 p-2 transition hover:bg-neutral-50"
                                    onClick={() =>
                                        navigator.clipboard.writeText(`import { PilotClient } from "@supervea/sdk";
                    const client = new PilotClient({
                      apiKey: process.env.SUPERVEA_PILOT_ACCESS_KEY!,

                      orgId: process.env.SUPERVEA_ORG_ID!,
                      endpoint: process.env.SUPERVEA_ENDPOINT!,
                    });`)
                                    }
                                >
                                    <Copy />
                                </button>
                            </div>

                            {/* Code */}
                            <div className="overflow-x-auto p-8">
                                <pre className="text-[14px] text-neutral-800 leading-8">
                                    <code>{code}</code>
                                </pre>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h2 className="mt-10 mb-4 font-semibold text-xl">Example: Chat Completion</h2>

                        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
                            {/* Header */}
                            <div className="flex items-center justify-between border-neutral-200 border-b px-5 py-2">
                                <div className="flex items-center gap-3 font-semibold">Chat Completion</div>

                                <button
                                    className="rounded-xl border border-neutral-200 p-2 transition hover:bg-neutral-50"
                                    onClick={() =>
                                        navigator.clipboard.writeText(`export async function analyzeIncident(logs: string) {
                  const response = await client.chat({
                    model: "gpt-4o-mini",
                    messages: [
                      {
                        role: "user",
                        content: \`Summarize this incident: \${logs}\`
                      }
                    ]
                  });

                  return response.choices?.[0]?.message?.content;
                }`)
                                    }
                                >
                                    <Copy />
                                </button>
                            </div>

                            {/* Code */}
                            <div className="overflow-x-auto p-8">
                                <pre className="text-[14px] text-neutral-800 leading-8">
                                    <code>{chat}</code>
                                </pre>
                            </div>
                        </div>
                        <p className="mt-2 text-base text-muted-foreground leading-relaxed">
                            Your application logic remains unchanged — only the client routing layer is updated.
                        </p>
                    </div>

                    <div>
                        <h2 className="mt-10 mb-4 font-semibold text-xl">Configuration-Only Integration</h2>

                        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
                            {/* Header */}
                            <div className="flex items-center justify-between border-neutral-200 border-b px-5 py-2">
                                <div className="flex items-center gap-3 font-semibold">Configuration</div>

                                <button
                                    className="rounded-xl border border-neutral-200 p-2 transition hover:bg-neutral-50"
                                    onClick={() =>
                                        navigator.clipboard.writeText(`import OpenAI from "openai";
                    const openai = new OpenAI({
                    apiKey: process.env.PROVIDER_API_KEY,
                    baseURL: process.env.SUPERVEA_ENDPOINT,
                    });`)
                                    }
                                >
                                    <Copy />
                                </button>
                            </div>

                            {/* Code */}
                            <div className="overflow-x-auto p-8">
                                <pre className="text-[14px] text-neutral-800 leading-8">
                                    <code>{configuration}</code>
                                </pre>
                            </div>
                        </div>
                    </div>

                    <section id="observability">
                        <h2 className="mt-10 font-semibold text-xl">Observability</h2>
                        <p className="mt-4 mb-2 text-muted-foreground leading-relaxed">
                            Once traffic is routed through Supervea, all requests are automatically tracked.
                        </p>
                        <p className="mt-4 mb-2 text-muted-foreground leading-relaxed">The local dashboard provides:</p>
                        <ul className="space-y-8 text-muted-foreground text-sm">
                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    Request volume and traces
                                </p>
                            </li>

                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    Average latency (cached vs provider split)
                                </p>
                            </li>

                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">Cache hit rate</p>
                            </li>

                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    Estimated cost savings
                                </p>
                            </li>
                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    Provider usage breakdown
                                </p>
                            </li>
                        </ul>
                        <p className="mt-4 text-muted-foreground leading-relaxed">
                            All telemetry remains fully within your environment.
                        </p>
                    </section>

                    <section id="deployment">
                        <h2 className="mt-10 font-semibold text-xl">Deployment</h2>
                        <p className="mt-4 mb-2 text-muted-foreground leading-relaxed">
                            Deploy the Optimization Gateway using the provided templates:
                        </p>
                        <ul className="space-y-8 text-muted-foreground text-sm">
                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">Docker</p>
                            </li>

                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">Docker Compose</p>
                            </li>

                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">Kubernetes</p>
                            </li>
                        </ul>
                        <p className="mt-4 text-muted-foreground leading-relaxed">During deployment, you configure:</p>
                        <ul className="space-y-8 text-muted-foreground text-sm">
                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    Your AI provider credentials
                                </p>
                            </li>
                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    Routing rules (if applicable)
                                </p>
                            </li>
                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    Environment variables for gateway operation
                                </p>
                            </li>
                        </ul>
                    </section>

                    <section id="quick-validation">
                        <h2 className="mt-10 font-semibold text-xl">Quick Validation (5–10 minutes)</h2>
                        <p className="mt-4 mb-2 text-muted-foreground leading-relaxed">
                            Deploy the Optimization Gateway using the provided templates:
                        </p>
                        <ol className="list-decimal space-y-8 text-muted-foreground text-sm">
                            <li className="mb-2 ml-4 items-start gap-4">
                                <span className="mt-2" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    Install the SDK and deploy the gateway
                                </p>
                            </li>

                            <li className="mb-2 ml-4 items-start gap-4">
                                <span className="mt-2" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    Configure credentials and endpoint
                                </p>
                            </li>

                            <li className="mb-2 ml-4 items-start gap-4">
                                <span className="mt-2" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    Initialize the client or update baseURL
                                </p>
                            </li>

                            <li className="mb-2 ml-4 items-start gap-4">
                                <span className="mt-2" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    Send a small number of test or non-critical requests
                                </p>
                            </li>

                            <li className="mb-2 ml-4 items-start gap-4">
                                <span className="mt-2" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    Repeat similar prompts to validate caching behavior
                                </p>
                            </li>

                            <li className="mb-2 ml-4 items-start gap-4">
                                <span className="mt-2" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    Open the local dashboard and review:
                                </p>
                            </li>
                            <ul className="ml-8 space-y-8 text-muted-foreground text-sm">
                                <li className="mb-2 flex items-start gap-4">
                                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                    <p className="text-base text-muted-foreground leading-relaxed">Cache hit rate</p>
                                </li>
                                <li className="mb-2 flex items-start gap-4">
                                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                    <p className="text-base text-muted-foreground leading-relaxed">
                                        Latency improvements
                                    </p>
                                </li>
                                <li className="mb-2 flex items-start gap-4">
                                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                    <p className="text-base text-muted-foreground leading-relaxed">Request traces</p>
                                </li>
                                <li className="mb-2 flex items-start gap-4">
                                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                    <p className="text-base text-muted-foreground leading-relaxed">
                                        Estimated cost impact
                                    </p>
                                </li>
                            </ul>
                        </ol>
                    </section>

                    <section id="expected-behavior">
                        <h2 className="mt-10 font-semibold text-xl">Expected behavior</h2>
                        <p className="mt-4 mb-2 text-muted-foreground leading-relaxed">
                            As request patterns repeat, you will observe:
                        </p>
                        <ul className="space-y-8 text-muted-foreground text-sm">
                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    Increasing cache hit rates for similar prompts
                                </p>
                            </li>

                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    Reduced response latency on cached paths
                                </p>
                            </li>

                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    Lower provider call volume
                                </p>
                            </li>
                            <li className="mb-2 flex items-start gap-4">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-neutral-300" />
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    Clear visibility into request-level performance
                                </p>
                            </li>
                        </ul>
                    </section>

                    <section id="summary">
                        <h2 className="mt-10 font-semibold text-xl">Summary</h2>
                        <p className="mt-4 mb-2 text-muted-foreground leading-relaxed">
                            Supervea Phase 1 adds an optimization and observability layer on top of your existing AI
                            stack with minimal integration effort.
                        </p>
                        <p className="mt-4 mb-2 text-muted-foreground leading-relaxed">
                            Deploy once, route traffic through the gateway, and immediately gain visibility and
                            performance improvements without changing your core application logic or provider setup.
                        </p>
                    </section>
                </div>
            </section>
        </DocsLayout>
    );
};

export default Workflows;
