// Bundles the TypeScript blog data module (which uses the "@/" path alias and
// extensionless imports) into a single ESM file that Node's native loader can
// import. Used by the prebuild sitemap generator and the post-build prerender
// script, neither of which runs through Vite's resolver.
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const require = createRequire(import.meta.url);

export async function loadBlogModule() {
  const esbuild = require("esbuild");
  const cacheDir = path.join(__dirname, ".cache");
  mkdirSync(cacheDir, { recursive: true });
  const outfile = path.join(cacheDir, "blog-bundle.mjs");
  await esbuild.build({
    entryPoints: [path.join(root, "src/data/blog/index.ts")],
    bundle: true,
    format: "esm",
    platform: "node",
    outfile,
    alias: { "@": path.join(root, "src") },
    logLevel: "error",
  });
  // Cache-bust so repeated runs in the same process pick up changes.
  return import(`${pathToFileURL(outfile).href}?t=${Date.now()}`);
}
