import { cp, mkdir, readFile, writeFile } from "node:fs/promises";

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
const page = await readFile(`${docs}/index.html`);
for (const route of ["about", "gallery", "testimonials", "contact"]) {
  await mkdir(`${docs}/${route}`, { recursive: true });
  await writeFile(`${docs}/${route}/index.html`, page);
}
await cp(`${docs}/index.html`, `${docs}/404.html`);
await writeFile(`${docs}/.nojekyll`, "");
