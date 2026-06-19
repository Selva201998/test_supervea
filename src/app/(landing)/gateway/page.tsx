"use client";
import DocsLayout from "@/components/docs/docs-layout";
import { Copy, Download } from "lucide-react";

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
          <div className="flex flex-col items-center gap-3 sm:flex-row mb-6">
            <a
              href="/documents/Supervea June 26_Gateway_Press Release.pdf"
              download
              className="flex rounded-md bg-foreground px-5 py-2.5 font-medium text-background text-sm transition-opacity hover:opacity-9
          "
            >
              <Download size={16} />
              Press Release (PDF)
            </a>

            <a
              href=""
              className="rounded-md border border-foreground/20 px-5 py-2.5 font-medium text-foreground text-sm transition-colors hover:bg-foreground/5"
            >
              🔑 Get SDK Key
            </a>
          </div>

          <section id="overview">
            <h1 className="font-bold text-3xl lg:text-4xl">
              Supervea Phase 1: Optimization & Observability SDK
            </h1>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Supervea Phase 1 is a lightweight optimization layer that sits
              between your application and your existing AI provider or gateway.
              It improves performance and cost efficiency through intelligent
              caching, request deduplication, and observability without
              requiring changes to your core application logic.
            </p>
          </section>

          <section id="workflow">
            <h2 className="text-xl font-semibold mt-10">
              What you get in Phase 1
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed mb-2">
              Once integrated, Supervea automatically provides:
            </p>
            <ul className="space-y-8 text-sm text-muted-foreground">
              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Intelligent caching for repeated or semantically similar
                  requests
                </p>
              </li>

              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Request deduplication to reduce redundant model calls
                </p>
              </li>

              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Latency monitoring and trace visibility
                </p>
              </li>

              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Cost estimation per request
                </p>
              </li>

              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Cache hit tracking and performance analytics
                </p>
              </li>

              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Full request observability in a local dashboard
                </p>
              </li>
            </ul>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              All processing and telemetry remain within your environment.
            </p>
          </section>

          <section id="typicaloutcomes">
            <h2 className="text-xl font-semibold mt-10">
              Typical outcomes (observed in production workloads)
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed mb-2">
              These benchmarks reflect common results across cached and
              repetition-heavy workloads:
            </p>
            <ul className="space-y-8 text-sm text-muted-foreground">
              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  25–65% lower AI and workflow processing costs
                </p>
              </li>

              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  60–90% faster response times through intelligent caching
                </p>
              </li>

              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  ~25ms latency on optimized or cached execution paths
                </p>
              </li>

              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  12–30% lower associated cloud infrastructure spend
                </p>
              </li>
            </ul>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Actual results depend on request similarity, caching opportunity,
              and workload patterns.
            </p>
          </section>

          <section id="integrations">
            <h2 className="text-xl font-semibold mt-10">Installation</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed mb-2">
              npm install @supervea/sdk
            </p>
          </section>

          <div>
            <h2 className="text-xl font-semibold mt-10">Prerequisites</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed mb-2">
              Your Pilot onboarding package provides:
            </p>
            <ul className="space-y-8 text-sm text-muted-foreground">
              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  SUPERVEA_PILOT_ACCESS_KEY
                </p>
              </li>

              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  SUPERVEA_ORG_ID
                </p>
              </li>

              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  SUPERVEA_ENDPOINT (your self-hosted Optimization Gateway)
                </p>
              </li>
            </ul>
            <p className="mt-4 text-muted-foreground leading-relaxed mt-2">
              You will also receive:
            </p>
            <ul className="space-y-8 text-sm text-muted-foreground">
              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Docker / Docker Compose templates
                </p>
              </li>

              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Kubernetes deployment manifests
                </p>
              </li>

              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Gateway configuration examples
                </p>
              </li>
              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Local dashboard access instructions
                </p>
              </li>
              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  SDK integration guide
                </p>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold mt-10 mb-4">How It Works</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed mb-2">
              Your application routes AI requests through the Supervea
              Optimization Gateway before reaching your existing provider.
            </p>

            <div className="mx-auto flex max-w-lg flex-col items-center">
              <div className="w-full rounded-2xl border bg-white p-5 text-center shadow-sm">
                <p className="text-lg font-medium">Application</p>
              </div>

              <div className="h-12 w-px bg-neutral-300" />

              <div className="w-full rounded-2xl border bg-white p-5 text-center shadow-sm">
                <p className="text-lg font-medium">
                  Supervea Optimization Gateway
                </p>
              </div>

              <div className="h-12 w-px bg-neutral-300" />

              <div className="w-full rounded-2xl border bg-white p-5 text-center shadow-sm">
                <p className="text-lg font-medium">
                  Existing AI Provider / Gateway
                </p>
              </div>
            </div>

            <p className="mt-4 text-muted-foreground leading-relaxed mb-2">
              Supervea adds an optimization and observability layer that runs
              transparently in between.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mt-10 mb-4">
              SDK Integration
            </h2>

            <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-2">
                <div className="flex items-center gap-3">
                  <span className="text-base font-semibold text-neutral-600">
                    Integration
                  </span>
                </div>

                <button
                  onClick={() =>
                    navigator.clipboard
                      .writeText(`import { PilotClient } from "@supervea/sdk";
                    const client = new PilotClient({
                      apiKey: process.env.SUPERVEA_PILOT_ACCESS_KEY!,

                      orgId: process.env.SUPERVEA_ORG_ID!,
                      endpoint: process.env.SUPERVEA_ENDPOINT!,
                    });`)
                  }
                  className="rounded-xl border border-neutral-200 p-2 hover:bg-neutral-50 transition"
                >
                  <Copy />
                </button>
              </div>

              {/* Code */}
              <div className="p-8 overflow-x-auto">
                <pre className="text-[14px] leading-8 text-neutral-800">
                  <code>{code}</code>
                </pre>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold mt-10 mb-4">
              Example: Chat Completion
            </h2>

            <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-2">
                <div className="flex items-center gap-3 font-semibold">
                  Chat Completion
                </div>

                <button
                  onClick={() =>
                    navigator.clipboard
                      .writeText(`export async function analyzeIncident(logs: string) {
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
                  className="rounded-xl border border-neutral-200 p-2 hover:bg-neutral-50 transition"
                >
                  <Copy />
                </button>
              </div>

              {/* Code */}
              <div className="p-8 overflow-x-auto">
                <pre className="text-[14px] leading-8 text-neutral-800">
                  <code>{chat}</code>
                </pre>
              </div>
            </div>
            <p className="text-base leading-relaxed text-muted-foreground mt-2">
              Your application logic remains unchanged — only the client routing
              layer is updated.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mt-10 mb-4">
              Configuration-Only Integration
            </h2>

            <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-2">
                <div className="flex items-center gap-3 font-semibold">
                  Configuration
                </div>

                <button
                  onClick={() =>
                    navigator.clipboard.writeText(`import OpenAI from "openai";
                    const openai = new OpenAI({
                    apiKey: process.env.PROVIDER_API_KEY,
                    baseURL: process.env.SUPERVEA_ENDPOINT,
                    });`)
                  }
                  className="rounded-xl border border-neutral-200 p-2 hover:bg-neutral-50 transition"
                >
                  <Copy />
                </button>
              </div>

              {/* Code */}
              <div className="p-8 overflow-x-auto">
                <pre className="text-[14px] leading-8 text-neutral-800">
                  <code>{configuration}</code>
                </pre>
              </div>
            </div>
          </div>

          <section id="observability">
            <h2 className="text-xl font-semibold mt-10">Observability</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed mb-2">
              Once traffic is routed through Supervea, all requests are
              automatically tracked.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed mb-2">
              The local dashboard provides:
            </p>
            <ul className="space-y-8 text-sm text-muted-foreground">
              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Request volume and traces
                </p>
              </li>

              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Average latency (cached vs provider split)
                </p>
              </li>

              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Cache hit rate
                </p>
              </li>

              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Estimated cost savings
                </p>
              </li>
              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Provider usage breakdown
                </p>
              </li>
            </ul>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              All telemetry remains fully within your environment.
            </p>
          </section>

          <section id="deployment">
            <h2 className="text-xl font-semibold mt-10">Deployment</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed mb-2">
              Deploy the Optimization Gateway using the provided templates:
            </p>
            <ul className="space-y-8 text-sm text-muted-foreground">
              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Docker
                </p>
              </li>

              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Docker Compose
                </p>
              </li>

              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Kubernetes
                </p>
              </li>
            </ul>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              During deployment, you configure:
            </p>
            <ul className="space-y-8 text-sm text-muted-foreground">
              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Your AI provider credentials
                </p>
              </li>
              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Routing rules (if applicable)
                </p>
              </li>
              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Environment variables for gateway operation
                </p>
              </li>
            </ul>
          </section>

          <section id="quick-validation">
            <h2 className="text-xl font-semibold mt-10">
              Quick Validation (5–10 minutes)
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed mb-2">
              Deploy the Optimization Gateway using the provided templates:
            </p>
            <ol className="list-decimal space-y-8 text-sm text-muted-foreground">
              <li className="items-start gap-4 mb-2 ml-4">
                <span className="mt-2" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Install the SDK and deploy the gateway
                </p>
              </li>

              <li className="items-start gap-4 mb-2 ml-4">
                <span className="mt-2 " />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Configure credentials and endpoint
                </p>
              </li>

              <li className="items-start gap-4 mb-2 ml-4">
                <span className="mt-2" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Initialize the client or update baseURL
                </p>
              </li>

              <li className="items-start gap-4 mb-2 ml-4">
                <span className="mt-2 " />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Send a small number of test or non-critical requests
                </p>
              </li>

              <li className="items-start gap-4 mb-2 ml-4">
                <span className="mt-2 " />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Repeat similar prompts to validate caching behavior
                </p>
              </li>

              <li className="items-start gap-4 mb-2 ml-4">
                <span className="mt-2 " />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Open the local dashboard and review:
                </p>
              </li>
              <ul className="space-y-8 ml-8 text-sm text-muted-foreground">
                <li className="flex items-start gap-4 mb-2">
                  <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                  <p className="text-base leading-relaxed text-muted-foreground">
                    Cache hit rate
                  </p>
                </li>
                <li className="flex items-start gap-4 mb-2">
                  <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                  <p className="text-base leading-relaxed text-muted-foreground">
                    Latency improvements
                  </p>
                </li>
                <li className="flex items-start gap-4 mb-2">
                  <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                  <p className="text-base leading-relaxed text-muted-foreground">
                    Request traces
                  </p>
                </li>
                <li className="flex items-start gap-4 mb-2">
                  <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                  <p className="text-base leading-relaxed text-muted-foreground">
                    Estimated cost impact
                  </p>
                </li>
              </ul>
            </ol>
          </section>

          <section id="expected-behavior">
            <h2 className="text-xl font-semibold mt-10">Expected behavior</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed mb-2">
              As request patterns repeat, you will observe:
            </p>
            <ul className="space-y-8 text-sm text-muted-foreground">
              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Increasing cache hit rates for similar prompts
                </p>
              </li>

              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Reduced response latency on cached paths
                </p>
              </li>

              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Lower provider call volume
                </p>
              </li>
              <li className="flex items-start gap-4 mb-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-neutral-300 shrink-0" />
                <p className="text-base leading-relaxed text-muted-foreground">
                  Clear visibility into request-level performance
                </p>
              </li>
            </ul>
          </section>

          <section id="summary">
            <h2 className="text-xl font-semibold mt-10">Summary</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed mb-2">
              Supervea Phase 1 adds an optimization and observability layer on
              top of your existing AI stack with minimal integration effort.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed mb-2">
              Deploy once, route traffic through the gateway, and immediately
              gain visibility and performance improvements without changing your
              core application logic or provider setup.
            </p>
          </section>
        </div>
      </section>
    </DocsLayout>
  );
};

export default Workflows;
