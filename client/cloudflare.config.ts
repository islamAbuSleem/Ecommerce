import { bindings, defineConfig, defineWorker, type TextBinding } from "cf/config";

/**
 * The E-Commerce storefront on Cloudflare Workers.
 *
 *   npm run build:vinext  -> builds the Workers bundle
 *   npx cf deploy         -> publishes it
 *
 * The storefront is the edge app; the NestJS API it talks to is a Node
 * service (Render) and is addressed by `NEXT_PUBLIC_API_URL`, which is
 * inlined into the bundle at build time.
 */

const text = (name: string, fallback = ""): TextBinding<string> => ({
  type: "text",
  value: process.env[name] ?? fallback,
});

export default defineConfig({
  worker: defineWorker({
    name: "ecommerce",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-10-19",
    compatibilityFlags: ["nodejs_compat"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      API_URL: text("API_URL"),
      ASSETS: bindings.assets(),
    },
  }),
});
