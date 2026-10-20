import { copyFileSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";
import vinext from "vinext";
import { cloudflare } from "@cloudflare/vite-plugin";

const here = dirname(fileURLToPath(import.meta.url));

/**
 * The Worker bundle keeps vinext's generated modules at its root, but the
 * client entry chunk imports them as if they lived in `_next/static/`.
 * In some builds the import resolves to the wrong place and the Worker is
 * rejected with "No such module".
 *
 * Copying those root modules to the path the chunk actually asks for makes
 * the import resolve, whichever side of the bundle they were emitted on.
 */
function fixMetadataChunkPaths(): Plugin {
  return {
    name: "vinext-metadata-chunk-paths",
    enforce: "post",
    apply: "build",
    closeBundle() {
      const output = resolve(here, ".cloudflare/output/v0/workers/default");
      const bundle = join(output, "bundle");
      if (!existsSync(bundle)) return;

      // index.js is the Worker entry point itself - it must stay at the root.
      const generated = readdirSync(bundle).filter(
        (name) => name.endsWith(".js") && name !== "index.js",
      );
      if (generated.length === 0) return;

      for (const target of [
        join(bundle, "_next", "static"),
        join(output, "assets", "_next", "static"),
      ]) {
        if (!existsSync(target)) continue;
        for (const name of generated) {
          copyFileSync(join(bundle, name), join(target, name));
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [
    vinext(),
    cloudflare({
      viteEnvironment: {
        name: "rsc",
        childEnvironments: ["ssr"],
      },
    }),
    fixMetadataChunkPaths(),
  ],
});
