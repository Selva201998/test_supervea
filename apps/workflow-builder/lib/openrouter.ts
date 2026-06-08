/**
 * Whether in-workflow AI nodes (Generate Text) run via OpenRouter instead of
 * a per-user Vercel AI Gateway connection. When enabled, the "ai-gateway"
 * action no longer requires a connected integration, so the missing-integration
 * warning is suppressed and Run isn't blocked.
 *
 * Reads the NEXT_PUBLIC_ flag so both server and client can call it.
 */
export function isOpenRouterEnabled(): boolean {
  return process.env.NEXT_PUBLIC_OPENROUTER_ENABLED === "true";
}
