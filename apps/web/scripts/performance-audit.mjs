import { execFileSync } from "node:child_process";
import { relative } from "node:path";
import { createServer } from "vite";
import { chromium } from "playwright";
import { writeFile } from "node:fs/promises";
const baseline = process.env.CEFAST_PERF_BASELINE;
const cache = new Map();
const server = await createServer({
  plugins: baseline
    ? [
        {
          name: "baseline-source",
          enforce: "pre",
          load(id) {
            const path = relative(process.cwd(), id).replaceAll("\\", "/");
            if (
              !path.startsWith("src/") ||
              id.includes("?") ||
              !/\.(tsx?|json|css)$/.test(id)
            )
              return;
            if (!cache.has(id)) {
              try {
                cache.set(
                  id,
                  execFileSync("git", ["show", baseline + ":apps/web/" + path], {
                    encoding: "utf8",
                    stdio: ["ignore", "pipe", "ignore"],
                  }),
                );
              } catch {
                return;
              }
            }
            return cache.get(id);
          },
        },
      ]
    : [],
  server: { host: "127.0.0.1", port: 0, watch: null },
});
await server.listen();
const browser = await chromium.launch({
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  await page.addInitScript(() => {
    window.longTasks = [];
    new PerformanceObserver((l) =>
      window.longTasks.push(...l.getEntries().map((e) => e.duration)),
    ).observe({ type: "longtask", buffered: true });
  });
  await page.goto(server.resolvedUrls.local[0]);
  await page.waitForTimeout(3000);
  const initial = await page.evaluate(() => ({
    longTasks: window.longTasks,
    canvas: document.querySelectorAll("canvas").length,
    resources: performance
      .getEntriesByType("resource")
      .filter((e) => /glb|three|CadStage/.test(e.name))
      .map((e) => ({ url: e.name.split("/").pop(), bytes: e.transferSize })),
  }));
  const button = page.getByRole("button", { name: "Ativar experiência 3D" });
  if (await button.count()) await button.click();
  await page.locator(".cad-overlay[data-ready=true] canvas").waitFor();
  await page.evaluate(() => {
    window.longTasks = [];
  });
  const times = await page.evaluate(async () => {
    const t = [];
    let p = performance.now();
    for (let i = 0; i < 30; i++) {
      await new Promise(requestAnimationFrame);
      const n = performance.now();
      t.push(n - p);
      p = n;
      scrollTo(0, i * 40);
    }
    return t;
  });
  times.sort((a, b) => a - b);
  const result = {
    initial,
    scroll: { p50: times[15], p95: times[28], max: times[29] },
    scene: await page.locator(".cad-canvas").evaluate((e) => ({ ...e.dataset })),
    longTasks: await page.evaluate(() => window.longTasks),
  };
  await page.screenshot({ path: process.env.CEFAST_PERF_FILE.replace(".json", ".png") });
  await writeFile(process.env.CEFAST_PERF_FILE, JSON.stringify(result, null, 2));
  console.log(JSON.stringify(result));
} finally {
  await browser.close();
  await server.close();
}
