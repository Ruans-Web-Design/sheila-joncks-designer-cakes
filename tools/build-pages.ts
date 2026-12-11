import { mkdir, readFile, writeFile } from "node:fs/promises";
import { canonicalUrl, pageSeo, withSeo } from "../packages/web/src/web/lib/site-seo";

const root = new URL("../", import.meta.url).pathname;
const cwd = `${root}packages/web`;
const build = Bun.spawn(
  [
    "bun",
    "x",
    "vite",
    "build",
    "--mode",
    "github-pages",
    "--outDir",
    "../../docs",
    "--emptyOutDir",
  ],
  { cwd, stdout: "inherit", stderr: "inherit" },
);
if (await build.exited) process.exit(1);
const docs = `${root}docs`;
const home = await readFile(`${docs}/index.html`, "utf8");
const routes = Object.keys(pageSeo);
for (const route of routes.filter((route) => route !== "/")) {
  await mkdir(`${docs}${route}`, { recursive: true });
  await writeFile(`${docs}${route}/index.html`, withSeo(home, route).replace(/[\t ]+$/gm, ""));
}
await writeFile(`${docs}/404.html`, withSeo(home, "/404.html"));
await writeFile(`${docs}/sitemap.xml`, [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map((route) => `  <url><loc>${canonicalUrl(route)}</loc></url>`),
  '</urlset>',
  '',
].join("\n"));
await writeFile(`${docs}/.nojekyll`, "");
