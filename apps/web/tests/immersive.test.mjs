import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { chromium } from "playwright";
import { createServer } from "vite";
import { approvedModel } from "../src/features/immersive/modelContract.ts";

const model = {
  status: "approved",
  url: "/fixture.gltf",
  format: "gltf",
  units: "m",
  axes: "Y-up",
  source: { revision: "synthetic test fixture", sha256: "0".repeat(64) },
  approval: { reference: "test only" },
  components: [],
  camera: [
    [0, 0, 3],
    [1, 1, 2],
    [2, 0, 1],
  ].map((position) => ({ position, target: [0, 0, 0] })),
};
let server, browser, base;
before(async () => {
  server = await createServer({ server: { host: "127.0.0.1", port: 0 } });
  await server.listen();
  base = server.resolvedUrls.local[0];
  browser = await chromium.launch({
    args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  });
});
after(async () => {
  await browser?.close();
  await server?.close();
});

test("manifest requires format, provenance, approval and camera poses", () => {
  assert.equal(approvedModel({ status: "unavailable" }, base), null);
  assert.equal(approvedModel(model, base), model);
  assert.equal(approvedModel({ ...model, url: "/secret.step" }, base), null);
  assert.equal(approvedModel({ ...model, approval: { reference: "" } }, base), null);
  assert.equal(approvedModel({ ...model, camera: [model.camera[0]] }, base), null);
});

async function wheelThroughStory(page) {
  await page.waitForFunction(
    () => document.documentElement.dataset.storyScroll === "active",
  );
  await page.mouse.move(700, 440);
  await page.mouse.wheel(0, 1020);
  await page.waitForFunction(
    () =>
      Number(
        document
          .querySelector(".engineering-story")
          .style.getPropertyValue("--story-progress"),
      ) > 0.25,
  );
}

async function substituteManifest(page, manifest) {
  await page.route("**/modelManifest.ts*", async (route) => {
    const response = await route.fetch();
    const source = await response.text();
    const body = source.replace(
      /const prototype = [\s\S]*?;/,
      "const prototype = " + JSON.stringify(manifest) + ";",
    );
    assert.notEqual(body, source);
    await route.fulfill({ response, body });
  });
}

test("three chapters, actual wheel scroll, navigation and reduced motion", async () => {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  });
  try {
    await substituteManifest(page, { status: "unavailable" });
    await page.goto(base);
    await page.getByRole("heading", { name: "Feito para superar." }).waitFor();
    assert.equal(await page.locator(".story-chapter").count(), 3);
    assert.equal(await page.locator("canvas").count(), 0);
    await wheelThroughStory(page);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForFunction(
      () =>
        !document.documentElement.dataset.storyScroll &&
        !document
          .querySelector(".engineering-story")
          .style.getPropertyValue("--story-progress"),
    );
    await page.setViewportSize({ width: 320, height: 740 });
    await page.goto(base + "#engenharia");
    assert.ok(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    );
    await page.keyboard.press("Tab");
    assert.ok(
      await page.evaluate(() => document.activeElement.matches("a, button, input")),
    );
    await page.getByRole("link", { name: "Ver a galeria do veículo" }).click();
    await page.waitForURL("**/carros");
    await page.getByRole("heading", { name: "O veículo", exact: true }).waitFor();
  } finally {
    await page.close();
  }
});

// This triangle exists only in the test browser and never ships with the portal.
const positions = Buffer.alloc(36);
[-0.8, -0.6, 0, 0.8, -0.6, 0, 0, 0.8, 0].forEach((value, index) =>
  positions.writeFloatLE(value, index * 4),
);
const fixture = {
  asset: { version: "2.0" },
  scene: 0,
  scenes: [{ nodes: [0] }],
  nodes: [{ mesh: 0 }],
  meshes: [{ primitives: [{ attributes: { POSITION: 0 }, material: 0 }] }],
  materials: [{ doubleSided: true }],
  accessors: [
    {
      bufferView: 0,
      componentType: 5126,
      count: 3,
      type: "VEC3",
      min: [-0.8, -0.6, 0],
      max: [0.8, 0.8, 0],
    },
  ],
  bufferViews: [{ buffer: 0, byteLength: 36 }],
  buffers: [
    {
      byteLength: 36,
      uri: "data:application/octet-stream;base64," + positions.toString("base64"),
    },
  ],
};

test("the released GLB renders and the organization can be explored by keyboard", async () => {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 900 },
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  try {
    const glb = page.waitForResponse((response) =>
      response.url().endsWith("preview.glb"),
    );
    await page.goto(base);
    // Download starts only when the visitor asks for 3D.
    await page.getByRole("button", { name: "Ativar experiência 3D" }).click();
    const canvas = page.locator(".cad-overlay[data-ready=true] canvas");
    await canvas.waitFor({ timeout: 30000 });
    assert.equal((await glb).status(), 200);
    const first = await canvas.screenshot();
    await wheelThroughStory(page);
    assert.notDeepEqual(await canvas.screenshot(), first);
    await page.goto(base + "sobre");
    const search = page.getByRole("searchbox", {
      name: "Buscar no organograma",
    });
    await search.fill("eletronica");
    const node = page.getByRole("button", { name: "Eletrônica", exact: true });
    await node.press("Enter");
    await page.getByRole("heading", { name: "Eletrônica" }).waitFor();
    await page.getByRole("button", { name: "Restaurar visão" }).click();
    await page.getByRole("button", { name: "Expandir Capitania" }).click();
    await page.getByRole("button", { name: "Vice-Capitão", exact: true }).waitFor();
    await page.setViewportSize({ width: 320, height: 740 });
    assert.ok(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    );
    assert.deepEqual(errors, []);
  } finally {
    await page.close();
  }
});

test("glTF camera follows scroll and WebGL or download errors keep the fallback", async () => {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 900 },
  });
  try {
    await substituteManifest(page, model);
    await page.route("**/fixture.gltf", (route) => route.fulfill({ json: fixture }));
    await page.goto(base);
    await page.getByRole("button", { name: "Ativar experiência 3D" }).click();
    const canvas = page.locator(".cad-overlay[data-ready=true] canvas");
    await canvas.waitFor({ timeout: 20000 });
    const initial = await canvas.screenshot();
    await wheelThroughStory(page);
    assert.notDeepEqual(await canvas.screenshot(), initial);
    await page.locator("canvas").dispatchEvent("webglcontextlost", { cancelable: true });
    const fallback = page.getByText("O modelo 3D não pôde ser exibido.", {
      exact: false,
    });
    await fallback.waitFor();
    await page.unroute("**/fixture.gltf");
    await page.route("**/fixture.gltf", (route) => route.fulfill({ status: 404 }));
    await page.reload();
    await page.getByRole("button", { name: "Ativar experiência 3D" }).click();
    await fallback.waitFor();
    assert.ok(
      await page
        .locator(".story-render")
        .getByAltText("Render do Baja azul e laranja em terreno aberto")
        .isVisible(),
    );
  } finally {
    await page.close();
  }
});

test("studio selection, stationary rendering, offscreen suspension and mobile layout", async () => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  try {
    await page.goto(base);
    await page.getByRole("button", { name: "Ativar experiência 3D" }).click();
    await page.locator(".cad-overlay[data-ready=true] canvas").waitFor();
    await page.waitForFunction(
      () => Number(document.querySelector(".cad-canvas").dataset.frames) > 0,
    );
    assert.equal(
      await page.locator(".story-render").count(),
      0,
      "fallback is unmounted, not hidden",
    );
    const read = () => page.locator(".cad-canvas").evaluate((el) => ({ ...el.dataset }));
    await page.waitForTimeout(400);
    const start = await read();
    await page.waitForTimeout(700);
    assert.equal((await read()).frames, start.frames, "idle scene must not render");
    const evidence = process.env.CEFAST_QA_OUTPUT;
    if (evidence) {
      await mkdir(evidence, { recursive: true });
      await page.screenshot({ path: join(evidence, "studio-desktop.png") });
    }
    await page.locator(".cad-explorer summary").click();
    await page.getByRole("button", { name: /Suspensão e Direção/ }).press("Enter");
    await page
      .getByText("Destaque parcial: cubos e mangas de eixo identificados no CAD.")
      .waitFor();
    await page.waitForTimeout(100);
    assert.ok(Number((await read()).frames) > Number(start.frames));
    if (evidence) await page.screenshot({ path: join(evidence, "studio-subsystem.png") });
    await page.getByRole("button", { name: /Chassi/ }).click();
    await page
      .getByText("Identificação das peças em revisão. Exibindo o carro completo.")
      .waitFor();
    await page.getByRole("button", { name: /Carro completo/ }).click();
    assert.equal(await page.locator(".cad-detail").count(), 0);
    await page.locator(".cad-explorer summary").click();
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(400);
    const offscreen = await read();
    await page.setViewportSize({ width: 1400, height: 1000 });
    await page.waitForTimeout(400);
    assert.equal(
      (await read()).frames,
      offscreen.frames,
      "offscreen resize must not draw",
    );
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    assert.ok(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    );
    if (evidence) {
      await page.screenshot({ path: join(evidence, "studio-mobile.png") });
      await writeFile(
        join(evidence, "studio-metrics.json"),
        JSON.stringify({ idle: start, offscreen, errors }, null, 2),
      );
    }
    await page.goto(base + "sobre");
    assert.equal(await page.locator("canvas").count(), 0);
    await page
      .getByRole("searchbox", { name: "Buscar no organograma" })
      .fill("vice-capitao");
    await page.getByRole("button", { name: "Vice-Capitão", exact: true }).press("Enter");
    await page.getByRole("heading", { name: "Vice-Capitão", exact: true }).waitFor();
    if (evidence) {
      await page.setViewportSize({ width: 1440, height: 1000 });
      await page
        .locator(".team-explorer")
        .evaluate((el) =>
          window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 110),
        );
      await page.screenshot({ path: join(evidence, "studio-organogram.png") });
    }
    assert.deepEqual(errors, []);
  } finally {
    await page.close();
  }
});

test("vehicle manifest references the exact optimized CAD nodes and bytes", async () => {
  const manifest = JSON.parse(
    await readFile(
      new URL("../src/vehicle-assets/assembly-v3/manifest.json", import.meta.url),
      "utf8",
    ),
  );
  const buffer = await readFile(
    new URL("../src/vehicle-assets/" + manifest.model, import.meta.url),
  );
  assert.equal(
    createHash("sha256").update(buffer).digest("hex"),
    manifest.derivativeSha256,
  );
  const gltf = JSON.parse(buffer.subarray(20, 20 + buffer.readUInt32LE(12)).toString());
  assert.ok(manifest.components.length > 0);
  for (const component of manifest.components) {
    assert.equal(gltf.nodes[component.nodeIndex].name, component.node);
    assert.ok(component.evidence);
  }
  assert.equal(manifest.explodedView, false);
  assert.equal(
    approvedModel(
      {
        ...model,
        components: [{ id: "bad", node: "Part", nodeIndex: -1, subsystem: "chassis" }],
      },
      base,
    ),
    null,
  );
});

test("cinematic modes, contextual console and responsive Home chapters", async () => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  try {
    await page.goto(base);
    await page.getByRole("button", { name: "Ativar experiência 3D" }).click();
    await page.locator(".cad-overlay[data-ready=true] canvas").waitFor();
    const canvas = page.locator(".cad-canvas canvas");
    const studio = await canvas.screenshot();
    await page.getByRole("button", { name: "02 Técnica" }).click();
    await page.waitForTimeout(100);
    assert.notDeepEqual(await canvas.screenshot(), studio);
    assert.equal(
      await page.getByRole("button", { name: "02 Técnica" }).getAttribute("aria-pressed"),
      "true",
    );
    await page.getByRole("button", { name: "01 Estúdio" }).click();
    assert.equal(await page.locator(".cad-explorer").getAttribute("open"), null);
    const evidence = process.env.CEFAST_QA_OUTPUT;
    for (const width of [1440, 768, 390, 320]) {
      await page.setViewportSize({ width, height: width > 600 ? 1000 : 844 });
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(150);
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      );
      if (evidence) await page.screenshot({ path: join(evidence, `home-${width}.png`) });
    }
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.getByRole("link", { name: "03 Terreno" }).click();
    await page.locator("#terreno").scrollIntoViewIfNeeded();
    if (evidence) await page.screenshot({ path: join(evidence, "home-terrain.png") });
    await page.locator("#equipe").scrollIntoViewIfNeeded();
    if (evidence) await page.screenshot({ path: join(evidence, "home-team.png") });
    for (const route of [
      "/carros",
      "/sobre",
      "/patrocinadores",
      "/processo-seletivo",
      "/apoie",
      "/blog",
    ]) {
      assert.ok(await page.locator(`.cinematic-home a[href="${route}"]`).count());
    }
  } finally {
    await page.close();
  }
});

test("light entry does not load WebGL and closing 3D releases the canvas", async () => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const downloads = [];
  page.on("request", (request) => {
    if (/\.glb$/.test(request.url())) downloads.push(request.url());
  });
  try {
    await page.goto(base);
    await page.getByRole("heading", { name: "Feito para superar." }).waitFor();
    assert.equal(await page.locator("canvas").count(), 0);
    assert.deepEqual(downloads, []);
    await page.getByRole("button", { name: "Ativar experiência 3D" }).click();
    await page.locator(".cad-overlay[data-ready=true] canvas").waitFor();
    assert.equal(new Set(downloads).size, 1);
    assert.ok(downloads[0].endsWith("preview.glb"));
    const size = await page
      .locator("canvas")
      .evaluate((el) => ({ w: el.width, h: el.height }));
    assert.ok(Math.max(size.w, size.h) <= 1100);
    await page.getByRole("button", { name: "Carregar detalhe completo" }).click();
    await page.locator(".cad-overlay[data-ready=true] canvas").waitFor();
    assert.ok(downloads.some((url) => url.endsWith("vehicle.glb")));
    await page.getByRole("button", { name: "Voltar à versão leve" }).click();
    assert.equal(await page.locator("canvas").count(), 0);
    await page.locator(".story-render img").waitFor();
  } finally {
    await page.close();
  }
});
