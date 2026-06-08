import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";
import { withWorkflow } from "workflow/next";

// Pin Turbopack's workspace root to this app so Next 16 stops warning about
// the multiple lockfiles it detects in the monorepo layout (root lockfile
// for the main Supervea app + this app's own lockfile).
const here = dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  turbopack: {
    root: here,
  },
};

export default withWorkflow(nextConfig);
