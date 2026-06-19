/**
 * AI Abstraction Layer.
 *
 *   Workflow Builder / Classifier / Steps
 *            ↓
 *      lib/ai/provider.ts   ← getModel() — the single place a provider is chosen
 *            ↓
 *   OpenAI · OpenRouter · Anthropic · Gemini
 *
 * Every AI call in the app goes through `getModel()`. The backend is selected
 * by env (AI_PROVIDER / AI_MODEL) — switching providers is a one-line config
 * change, not a code change.
 *
 * - openrouter (default): one key reaches OpenAI/Anthropic/Gemini/etc. — works today.
 * - gateway: Vercel AI Gateway (built into the `ai` package).
 * - openai / anthropic / google: native SDKs, loaded on demand. They activate
 *   only when their package is installed AND the key is set; otherwise a clear
 *   error tells you what to install. This keeps the layer provider-complete
 *   without forcing every SDK into the bundle.
 */

import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { createGateway, type LanguageModel } from "ai";

export type AiProvider =
  | "openrouter"
  | "gateway"
  | "openai"
  | "anthropic"
  | "google";

export interface GetModelOptions {
  /** Override the API key (e.g. a user-supplied credential). */
  apiKey?: string;
  /** Override the model id. Falls back to AI_MODEL, then a provider default. */
  model?: string;
  /** Override the env-selected provider (e.g. a per-user Gateway connection). */
  provider?: AiProvider;
}

/** Currently configured default provider. */
export function getProvider(): AiProvider {
  return (process.env.AI_PROVIDER as AiProvider) || "openrouter";
}

const DEFAULT_MODELS: Record<AiProvider, string> = {
  openrouter: process.env.OPENROUTER_MODEL || "openai/gpt-oss-120b:free",
  gateway: "openai/gpt-5.1-instant",
  openai: "gpt-4o-mini",
  anthropic: "claude-3-5-haiku-latest",
  google: "gemini-2.5-flash",
};

const NATIVE_PACKAGES: Record<"openai" | "anthropic" | "google", string> = {
  openai: "@ai-sdk/openai",
  anthropic: "@ai-sdk/anthropic",
  google: "@ai-sdk/google",
};

const NATIVE_FACTORY: Record<"openai" | "anthropic" | "google", string> = {
  openai: "createOpenAI",
  anthropic: "createAnthropic",
  google: "createGoogleGenerativeAI",
};

const NATIVE_KEY_ENV: Record<"openai" | "anthropic" | "google", string> = {
  openai: "OPENAI_API_KEY",
  anthropic: "ANTHROPIC_API_KEY",
  google: "GOOGLE_GENERATIVE_AI_API_KEY",
};

async function getNativeModel(
  provider: "openai" | "anthropic" | "google",
  model: string,
  apiKey?: string
): Promise<LanguageModel> {
  const pkg = NATIVE_PACKAGES[provider];
  // turbopackIgnore/webpackIgnore: don't try to bundle/resolve these optional
  // SDKs at build time. They load at runtime only when actually installed, so
  // the layer is provider-complete without forcing the packages into the build.
  // biome-ignore lint/suspicious/noExplicitAny: optional dynamic provider module
  const mod: any = await import(
    /* webpackIgnore: true */ /* turbopackIgnore: true */ pkg
  ).catch(() => null);
  if (!mod) {
    throw new Error(
      `AI_PROVIDER="${provider}" requires installing ${pkg} (pnpm add ${pkg}).`
    );
  }
  const factory = mod[NATIVE_FACTORY[provider]] ?? mod.default;
  const key = apiKey || process.env[NATIVE_KEY_ENV[provider]];
  if (!key) {
    throw new Error(`${NATIVE_KEY_ENV[provider]} is not set.`);
  }
  return factory({ apiKey: key })(model);
}

/**
 * Resolve a language model from the configured (or overridden) provider.
 * This is the ONLY function the rest of the app should use to get a model.
 */
export async function getModel(
  options: GetModelOptions = {}
): Promise<LanguageModel> {
  const provider = options.provider ?? getProvider();
  const model =
    options.model || process.env.AI_MODEL || DEFAULT_MODELS[provider];

  switch (provider) {
    case "openrouter": {
      const key = options.apiKey || process.env.OPENROUTER_API_KEY;
      if (!key) {
        throw new Error("OPENROUTER_API_KEY is not set.");
      }
      return createOpenRouter({ apiKey: key })(model);
    }
    case "gateway": {
      const key = options.apiKey || process.env.AI_GATEWAY_API_KEY;
      if (!key) {
        throw new Error("AI_GATEWAY_API_KEY is not set.");
      }
      return createGateway({ apiKey: key })(model);
    }
    case "openai":
    case "anthropic":
    case "google":
      return getNativeModel(provider, model, options.apiKey);
    default:
      throw new Error(`Unknown AI_PROVIDER: ${String(provider)}`);
  }
}

/** True when a default provider is configured (a key exists). For graceful fallback. */
export function isAiConfigured(): boolean {
  const provider = getProvider();
  if (provider === "openrouter") {
    return Boolean(process.env.OPENROUTER_API_KEY);
  }
  if (provider === "gateway") {
    return Boolean(process.env.AI_GATEWAY_API_KEY);
  }
  return Boolean(process.env[NATIVE_KEY_ENV[provider]]);
}
