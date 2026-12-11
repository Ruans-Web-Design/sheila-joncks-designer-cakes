import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import path from "path";
import runableAnalyticsPlugin from "./vite/__plugins/runable-analytics-plugin";
import honoDevPlugin from "./vite/__plugins/hono-dev-plugin";
import assetOptimizerPlugin from "./vite/__plugins/asset-optimizer-plugin";
import ports from "../../__ports.cjs";
import { withSeo } from "./src/web/lib/site-seo.ts";

const root = path.resolve(__dirname, "../..");

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, root, "");
  Object.assign(process.env, env);

  return {
    // All env files live at the repo root — keep Vite's own env loading there too,
    // so packages/web/.env* files can never shadow the root .env.
    envDir: root,
    base: mode === "github-pages" ? "/sheila-joncks-designer-cakes/" : "/",
    plugins: [
      honoDevPlugin(),
      react(),
      runableAnalyticsPlugin(),
      {
        name: "sheila-analytics-consent-gate",
        transformIndexHtml: {
          order: "post",
          handler: (html) => html.replace(
            /<script\b(?=[^>]*\bdata-hostname=)(?=[^>]*\bdata-url=)[^>]*><\/script>/g,
            (tag) => tag.replace(/\bsrc="[^"]*\/runable\.js"/, 'data-site-analytics="runable" type="text/plain"'),
          ),
        },
      },
      tailwind(),
      assetOptimizerPlugin(),
      { name: "cake-site-seo", transformIndexHtml: (html) => withSeo(html, "/") },
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src/web"),
      },
    },
    server: {
      port: ports.website,
      strictPort: true,
      allowedHosts: true,
      hmr: { overlay: false },
      cors: false,
    },
  };
});
