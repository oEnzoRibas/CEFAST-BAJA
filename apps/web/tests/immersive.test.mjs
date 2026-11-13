import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { createServer } from "vite";
import {
  approvedModel,
  prototype,
} from "../src/features/immersive/modelManifest.ts";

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
  assert.equal(prototype.status, "approved");
  assert.equal(approvedModel(model, base), model);
  assert.equal(approvedModel({ ...model, url: "/secret.step" }, base), null);
  assert.equal(
    approvedModel({ ...model, approval: { reference: "" } }, base),
    null,
  );
  assert.equal(
    approvedModel({ ...model, camera: [model.camera[0]] }, base),
    null,
  );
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
      /const prototype = [\s\S]*?;(?=\s*export function approvedModel|\s*export \{)/,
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
    await page.getByRole("heading", { name: "A máquina." }).waitFor();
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
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await page.keyboard.press("Tab");
    assert.ok(
      await page.evaluate(() =>
        document.activeElement.matches("a, button, input"),
      ),
    );
    await page.getByRole("link", { name: "Ver a galeria do veículo" }).click();
    await page.waitForURL("**/carros");
    await page
      .getByRole("heading", { name: "O veículo", exact: true })
      .waitFor();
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
      uri:
        "data:application/octet-stream;base64," + positions.toString("base64"),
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
      response.url().endsWith("cefast-assembly-v3.glb"),
    );
    await page.goto(base);
    assert.equal((await glb).status(), 200);
    const canvas = page.locator(".cad-overlay[data-ready=true] canvas");
    await canvas.waitFor({ timeout: 30000 });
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
    await page
      .getByRole("button", { name: "Vice-Capitão", exact: true })
      .waitFor();
    await page.setViewportSize({ width: 320, height: 740 });
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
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
    await page.route("**/fixture.gltf", (route) =>
      route.fulfill({ json: fixture }),
    );
    await page.goto(base);
    const canvas = page.locator(".cad-overlay[data-ready=true] canvas");
    await canvas.waitFor({ timeout: 20000 });
    const initial = await canvas.screenshot();
    await wheelThroughStory(page);
    assert.notDeepEqual(await canvas.screenshot(), initial);
    await page
      .locator("canvas")
      .dispatchEvent("webglcontextlost", { cancelable: true });
    const fallback = page.getByText("O modelo 3D não pôde ser exibido.", {
      exact: false,
    });
    await fallback.waitFor();
    await page.unroute("**/fixture.gltf");
    await page.route("**/fixture.gltf", (route) =>
      route.fulfill({ status: 404 }),
    );
    await page.reload();
    await fallback.waitFor();
    assert.ok(
      await page
        .getByAltText("Render do Baja azul e laranja em terreno aberto")
        .isVisible(),
    );
  } finally {
    await page.close();
  }
});
