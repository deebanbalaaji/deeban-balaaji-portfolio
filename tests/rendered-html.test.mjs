import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request("https://portfolio.example/", {
      headers: { accept: "text/html", host: "portfolio.example", "x-forwarded-proto": "https" },
    }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the finished portfolio shell", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Deeban Balaaji Thiruvarul · Engineering Portfolio<\/title>/i);
  assert.match(html, /Engineering precision with/);
  assert.match(html, /M\.Tech/);
  assert.match(html, /Achievements/);
  assert.match(html, /Certifications/);
  assert.match(html, /Languages/);
  assert.match(html, /GitHub/);
  assert.match(html, /Mobile/);
  assert.match(html, /Download resume/);
  assert.match(html, /Open section menu/);
  assert.match(html, /Section navigation/);
  assert.match(html, /deebanbalaaji@gmail\.com/);
  assert.match(html, /Aeroacoustic optimisation of UAV propeller blades/);
  assert.match(html, /© 2026 · Designed and developed by Deeban Balaaji Thiruvarul/);
  assert.doesNotMatch(html, /Download placeholder PDF/);
  assert.match(html, /<details[^>]*class="project-card reveal"/);
  assert.match(html, /portfolio-theme/);
  assert.match(html, /https:\/\/portfolio\.example\/og\.png/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Your site is taking shape/i);
});

test("keeps portfolio content replaceable and starter assets removed", async () => {
  const [page, layout, css, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /export type PortfolioContent/);
  assert.match(page, /export type ThemeMode = "light" \| "dark" \| "system"/);
  assert.match(page, /prefers-reduced-motion/);
  assert.match(page, /achievements:/);
  assert.match(page, /certifications:/);
  assert.match(page, /languages:/);
  assert.match(page, /className="project-toggle"/);
  assert.doesNotMatch(page, /icon-plus|icon-minus/);
  assert.doesNotMatch(page, /openProject|setOpenProject/);
  assert.match(css, /\.project-card::details-content/);
  assert.match(css, /\.toolkit-section[^}]*background:\s*var\(--page\)/s);
  assert.match(css, /\.contact-section[^}]*background:\s*var\(--surface\)/s);
  assert.match(layout, /portfolio-theme/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  await access(new URL("../public/og.png", import.meta.url));
  await access(new URL("../public/resume.pdf", import.meta.url));
  await assert.rejects(access(new URL("../app\/_sites-preview", import.meta.url)));
});
