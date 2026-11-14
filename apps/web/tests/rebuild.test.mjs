import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { createServer } from "vite";
import { mkdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { createHash } from "node:crypto";
let server, browser, base;
const output = process.env.CEFAST_QA_OUTPUT;
before(async () => {
  server = await createServer({ server: { host: "127.0.0.1", port: 0 } });
  await server.listen();
  base = server.resolvedUrls.local[0];
  browser = await chromium.launch({
    args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  });
  if (output) await mkdir(output, { recursive: true });
});
after(async () => {
  await browser?.close();
  await server?.close();
});
test("seven routes, mobile overflow, menu and official empty states", async () => {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  try {
    for (const width of [1440, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      for (const route of [
        "/",
        "/sobre",
        "/carros",
        "/patrocinadores",
        "/processo-seletivo",
        "/apoie",
      ]) {
        await page.goto(base + route.slice(1));
        await page.locator("h1").waitFor();
        assert.ok(
          await page.evaluate(async () => {
            const faces = await document.fonts.load('900 1rem "Barlow Condensed"');
            const title = getComputedStyle(document.querySelector("h1"));
            return (
              faces.some((face) => face.status === "loaded") &&
              title.fontFamily.startsWith('"Barlow Condensed"') &&
              title.fontWeight === "900"
            );
          }),
          route + " display font",
        );
        assert.ok(
          await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
          route + " " + width,
        );
        if (route === "/") assert.equal(await page.locator("canvas").count(), 0);
        if (route === "/processo-seletivo") {
          const photo = page.locator(".recruit-cover img");
          await photo.evaluate((image) => image.decode());
          assert.match(await photo.evaluate((image) => image.currentSrc), /trail-596/);
        }
        if (route === "/" || route === "/patrocinadores") {
          const references = page.getByRole("list", { name: "Referências automotivas" });
          const links = await references
            .getByRole("link")
            .evaluateAll((nodes) => nodes.map((node) => node.href));
          assert.deepEqual(links.slice(0, 3), [
            "https://www.ford.com.br/",
            "https://www.mitsubishimotors.com.br/",
            "https://www.nissan.com.br/",
          ]);
          await page.getByText(/Marcas ilustrativas, sem vínculo/).waitFor();
          assert.equal(new Set(links).size, route === "/" ? 3 : 12);
          if (route === "/patrocinadores") {
            const tiers = page.locator(".automotive-tier");
            assert.deepEqual(await tiers.getByRole("heading").allTextContents(), [
              "Diamante",
              "Ouro",
              "Prata",
              "Bronze",
            ]);
            const heights = await tiers.evaluateAll((nodes) =>
              nodes.map((node) => node.querySelector(".automotive-mark").offsetHeight),
            );
            assert.ok(
              heights.every(
                (height, index) => index === 0 || height < heights[index - 1],
              ),
            );
            await references.locator("img").last().waitFor();
            await references
              .locator("img")
              .evaluateAll((images) =>
                Promise.all(images.map((image) => image.decode())),
              );
            assert.equal(
              await references
                .locator("img")
                .evaluateAll(
                  (images) =>
                    images.filter((image) => image.complete && image.naturalWidth > 0)
                      .length,
                ),
              12,
            );
            if (width === 1440) {
              const ford = references.getByRole("link", { name: /Ford/ });
              await ford.hover();
              await page.waitForFunction(
                () =>
                  getComputedStyle(document.querySelector(".automotive-mark img"))
                    .transform !== "none",
              );
              await ford.focus();
              await page.mouse.move(0, 0);
              await page.keyboard.press("Tab");
              assert.match(
                await page.evaluate(() => document.activeElement.href),
                /mitsubishimotors/,
              );
            }
          }
        }
        if (output && route === "/")
          await page.waitForFunction(() =>
            Array.from(document.querySelectorAll(".revelation h1 > *")).every(
              (node) => getComputedStyle(node).opacity === "1",
            ),
          );
        if (output)
          await page.screenshot({
            path: join(output, `${route.replaceAll("/", "") || "home"}-${width}.png`),
          });
      }
    }
    await page.getByRole("button", { name: "Explorar +" }).click();
    await page
      .getByRole("navigation", { name: "Principal" })
      .getByRole("link", { name: /A equipe/ })
      .click();
    await page.waitForURL("**/sobre");
    assert.deepEqual(errors, []);
  } finally {
    await page.close();
  }
});
test("the organogram follows the page flow and its branches open by keyboard", async () => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  try {
    await page.goto(base + "sobre#organograma");
    const org = page.getByRole("region", { name: "Organograma da equipe." });
    const leader = org.getByRole("heading", { name: "Capitão", exact: true });
    const vice = org.getByRole("heading", { name: "Vice-Capitão", exact: true });
    const branches = org.getByRole("heading", {
      name: "Frentes ligadas à Vice-Capitania",
    });
    assert.ok((await leader.boundingBox()).y < (await vice.boundingBox()).y);
    assert.ok((await vice.boundingBox()).y < (await branches.boundingBox()).y);
    assert.equal(await org.locator("svg, canvas").count(), 0);
    assert.equal(await org.locator(".org-group details").count(), 8);
    assert.equal(await org.locator(".org-command").count(), 1);
    assert.equal(await org.locator(".org-front-roles dt").count(), 24);
    await page.waitForFunction(
      () => document.documentElement.dataset.smoothScroll === "active",
    );
    const suspension = org
      .locator(".org-group summary")
      .filter({ hasText: "Suspensão e Direção" });
    const description = org.getByText(/^Desenvolve a geometria da suspensão/);
    await suspension.press("Enter");
    await description.waitFor({ state: "visible" });
    const activeColor = "rgb(255, 118, 110)";
    await page.waitForFunction(
      (color) =>
        getComputedStyle(document.querySelector(".org-command li:last-child h3"))
          .color === color,
      activeColor,
    );
    const management = org.locator(".org-group summary").filter({ hasText: /^Gestão$/ });
    await management.press("Space");
    await description.waitFor({ state: "hidden" });
    const managementSupport = org
      .locator(".org-group details[open] .org-front-support")
      .filter({ hasText: "Gerências de apoio" })
      .locator("dt");
    assert.deepEqual(await managementSupport.allTextContents(), [
      "Gestão de Pessoas",
      "Financeiro",
      "Logística",
      "Conhecimento",
      "Identidade",
      "Planejamento",
    ]);
    assert.deepEqual(
      await org
        .getByRole("region", { name: "Apoio à operação" })
        .locator("dt")
        .allTextContents(),
      ["Produção", "Oficina", "Escritório"],
    );
    assert.deepEqual(
      await org
        .getByRole("region", { name: "Como cada frente funciona" })
        .locator("dt")
        .allTextContents(),
      ["Liderança", "Membros efetivos", "Trainees"],
    );
    assert.equal(await org.locator(".org-group details[open]").count(), 1);
    const frontRoles = org
      .locator(".org-group details[open] .org-front-support")
      .filter({ hasText: "Atribuições na frente" });
    assert.deepEqual(await frontRoles.locator("dt").allTextContents(), [
      "Liderança",
      "Membros efetivos",
      "Trainees",
    ]);
    const advisory = org.locator(".org-advisory-note");
    await advisory.locator("summary").press("Enter");
    assert.deepEqual(await advisory.locator("dt").allTextContents(), [
      "Oficina",
      "Produto",
      "Projeto",
      "Produção",
    ]);
    const footer = page.getByRole("contentinfo");
    assert.equal(
      await footer.getByRole("link", { name: "Enzo Ribas" }).getAttribute("href"),
      "https://oenzoribas.com/pt",
    );
    assert.equal(
      await footer.getByRole("link", { name: "GitHub" }).getAttribute("href"),
      "https://github.com/oEnzoRibas",
    );
    assert.equal(
      await org
        .getByRole("region", { name: "Gestão e Marketing" })
        .locator("h4")
        .evaluate((node) => getComputedStyle(node).color),
      activeColor,
    );
    if (output) await org.screenshot({ path: join(output, "organization.png") });
    await page.setViewportSize({ width: 390, height: 844 });
    await suspension.click();
    await description.waitFor({ state: "visible" });
    assert.ok(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    );
    if (output) await org.screenshot({ path: join(output, "organization-mobile.png") });
  } finally {
    await page.close();
  }
});
test("CAD loads near the viewport and responds only to direct rotation", async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  page.setDefaultTimeout(10000);
  try {
    const downloads = [];
    page.on("request", (request) => {
      if (/\.glb$/.test(request.url())) downloads.push(request.url());
    });
    await page.goto(base);
    await page.locator(".revelation h1").waitFor();
    assert.deepEqual(downloads, []);
    await page.locator(".vehicle-experience").scrollIntoViewIfNeeded();
    const canvas = page.locator(".cad-renderer[data-ready=true] canvas");
    // Software WebGL on the CI runner needs more time to initialize the environment.
    await canvas.waitFor({ timeout: 30000 });
    assert.equal(
      await canvas.evaluate(
        (node) => getComputedStyle(node.closest(".vehicle-experience")).backgroundColor,
      ),
      "rgba(0, 0, 0, 0)",
    );
    await page.waitForFunction(
      () => Number(document.querySelector(".cad-canvas")?.dataset.frames) > 0,
    );
    assert.ok(downloads.some((url) => url.endsWith("preview.glb")));
    assert.equal(
      await page
        .locator(
          ".vehicle-experience button, .vehicle-experience input, .vehicle-experience details",
        )
        .count(),
      0,
    );
    const original = await canvas.screenshot();
    const box = await canvas.boundingBox();
    await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.45);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * 0.6, box.y + box.height * 0.45, {
      steps: 6,
    });
    await page.mouse.up();
    await page.waitForTimeout(220);
    const rotated = await canvas.screenshot();
    assert.ok(!rotated.equals(original), "drag should change the camera view");
    await canvas.press("ArrowLeft");
    await page.waitForTimeout(220);
    assert.ok(
      !(await canvas.screenshot()).equals(rotated),
      "keyboard should rotate the model",
    );
    const frameCount = await page.locator(".cad-canvas").getAttribute("data-frames");
    await page.mouse.wheel(0, 130);
    await page.waitForTimeout(400);
    assert.equal(
      await page.locator(".cad-canvas").getAttribute("data-frames"),
      frameCount,
    );
    if (output) {
      await canvas.blur();
      await canvas.screenshot({ path: join(output, "baja-rotation-desktop.png") });
      await page
        .locator("#maquina")
        .screenshot({ path: join(output, "baja-integrated-desktop.png") });
    }
    await canvas.dispatchEvent("webglcontextlost", { cancelable: true });
    await page
      .getByRole("status")
      .filter({ hasText: "indisponível" })
      .waitFor({ state: "attached" });
    await page.locator(".vehicle-poster").waitFor();
  } finally {
    await page.close();
  }
});

test("reduced motion, download failure, gallery and hidden journal", async () => {
  const page = await browser.newPage({
    reducedMotion: "reduce",
    viewport: { width: 320, height: 800 },
  });
  try {
    await page.goto(base);
    await page.locator("#maquina").waitFor();
    assert.equal(
      await page
        .locator(".reveal-image")
        .evaluate((el) => getComputedStyle(el).transform),
      "none",
    );
    await page.route("**/*.glb", (r) => r.fulfill({ status: 404 }));
    await page.locator(".vehicle-experience").scrollIntoViewIfNeeded();
    await page
      .getByRole("status")
      .filter({ hasText: "indisponível" })
      .waitFor({ state: "attached" });
    await page.goto(base + "carros");
    await page.getByRole("button", { name: "Próxima vista" }).click();
    await page.getByText("Frontal / Render oficial").waitFor();
    for (const path of ["", "apoie", "blog", "blog/exemplo"]) {
      await page.goto(base + path);
      await page.locator("h1").waitFor();
      assert.equal(await page.locator('a[href^="/blog"]').count(), 0);
      if (path.startsWith("blog"))
        await page.getByRole("heading", { name: "FORA DA ROTA." }).waitFor();
    }
    assert.ok(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    );
  } finally {
    await page.close();
  }
});
test("preserved derivative provenance matches actual CAD nodes", async () => {
  const manifest = JSON.parse(
    await readFile(
      new URL("../src/vehicle-assets/assembly-v3/manifest.json", import.meta.url),
      "utf8",
    ),
  );
  for (const [name, hash] of [
    [manifest.model, manifest.derivativeSha256],
    [manifest.detailModel, manifest.detailSha256],
  ]) {
    const bytes = await readFile(
      new URL("../src/vehicle-assets/" + name, import.meta.url),
    );
    assert.equal(createHash("sha256").update(bytes).digest("hex"), hash);
    const gltf = JSON.parse(bytes.subarray(20, 20 + bytes.readUInt32LE(12)).toString());
    for (const component of manifest.components)
      assert.equal(gltf.nodes[component.nodeIndex].name, component.node);
  }
});

test("Carros supports touch rotation and vertical page scroll", async () => {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  try {
    await page.goto(base + "carros");
    const stage = page.locator(".vehicle-experience");
    await stage.scrollIntoViewIfNeeded();
    const canvas = stage.locator(".cad-renderer[data-ready=true] canvas");
    await canvas.waitFor();
    await page.waitForFunction(
      () => Number(document.querySelector(".cad-canvas")?.dataset.frames) > 0,
    );
    const initial = await canvas.screenshot();
    const box = await canvas.boundingBox();
    const cdp = await page.context().newCDPSession(page);
    async function swipe(dx, dy) {
      const x = box.x + box.width * 0.5,
        y = box.y + box.height * 0.5;
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [{ x, y }],
      });
      for (let i = 1; i <= 8; i++)
        await cdp.send("Input.dispatchTouchEvent", {
          type: "touchMove",
          touchPoints: [{ x: x + (dx * i) / 8, y: y + (dy * i) / 8 }],
        });
      await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    }
    await swipe(82, 0);
    await page.waitForTimeout(220);
    assert.ok(
      !(await canvas.screenshot()).equals(initial),
      "horizontal touch should rotate",
    );
    if (output)
      await canvas.screenshot({ path: join(output, "baja-rotation-mobile.png") });
    const before = await page.evaluate(() => scrollY);
    await swipe(0, -120);
    await page.waitForFunction((y) => scrollY > y, before);
  } finally {
    await page.close();
  }
});

test("field image is responsive and wheel topics update by keyboard", async () => {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  try {
    await page.goto(base);
    const photo = page.locator(".reveal-image");
    await photo.waitFor();
    await page.waitForFunction(
      () => document.querySelector(".reveal-image")?.naturalWidth > 0,
    );
    assert.match(await photo.evaluate((node) => node.currentSrc), /rally-640/);
    const field = page.locator("#pista > img");
    await field.scrollIntoViewIfNeeded();
    await page.waitForFunction(
      () => document.querySelector("#pista > img")?.naturalWidth > 0,
    );
    assert.match(await field.evaluate((node) => node.currentSrc), /concept-640/);
    const section = page.locator("#roda");
    await section.getByRole("button", { name: "Freio", exact: true }).press("Enter");
    await section.getByRole("heading", { name: "Freio", exact: true }).waitFor();
    assert.equal(
      await section
        .getByRole("button", { name: "Freio", exact: true })
        .getAttribute("aria-pressed"),
      "true",
    );
    if (output) await section.screenshot({ path: join(output, "wheel-390.png") });
  } finally {
    await page.close();
  }
});

test("terrain chapter loads its licensed image before the CAD", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await page.goto(base);
    const chapter = page.getByRole("region", {
      name: "O terreno muda. A roda responde.",
    });
    const photo = chapter.getByRole("img", {
      name: "Terreno desértico com formações de arenito no Valley of the Gods",
    });
    await page.getByRole("link", { name: "Explorar a máquina" }).click();
    await page.waitForURL("**/#terreno");
    await chapter.scrollIntoViewIfNeeded();
    await page.waitForFunction(
      () => document.querySelector(".terrain-image")?.naturalWidth > 0,
    );
    assert.match(await photo.evaluate((node) => node.currentSrc), /desert-640/);
    assert.equal(Math.round((await photo.boundingBox()).width), 390);
    const credit = chapter.getByRole("link", { name: "CC BY 2.0" });
    assert.equal(
      await credit.getAttribute("href"),
      "https://creativecommons.org/licenses/by/2.0/",
    );
    assert.equal(await page.locator(".cad-renderer").count(), 0);
    if (output) await chapter.screenshot({ path: join(output, "terrain-390.png") });
    await page.setViewportSize({ width: 1440, height: 900 });
    if (output) await chapter.screenshot({ path: join(output, "terrain-1440.png") });
  } finally {
    await page.close();
  }
});

test("the wheel stays half visible while topics appear and rises at the end", async () => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  try {
    await page.goto(base);
    const section = page.locator("#roda");
    await section.waitFor();
    const canvas = section.locator("canvas");
    const wheel = section.locator(".wheel-visual");
    const topics = section.locator(".wheel-topic");
    const scrollTo = (progress) =>
      section.evaluate((chapter, progress) => {
        window.scrollTo({
          top: chapter.offsetTop + (chapter.offsetHeight - innerHeight) * progress,
          behavior: "instant",
        });
      }, progress);

    for (const viewport of [
      { width: 1440, height: 900 },
      { width: 390, height: 844 },
    ]) {
      await page.setViewportSize(viewport);
      await scrollTo(0.1);
      await canvas.waitFor({ state: "attached" });
      await page.waitForFunction(
        () => document.querySelector("#roda canvas")?.width > 300,
      );
      await topics.nth(0).and(section.locator('[aria-pressed="true"]')).waitFor();
      assert.equal(await topics.nth(1).getAttribute("data-reached"), "false");
      const initial = await page.screenshot();

      await scrollTo(0.38);
      await topics.nth(1).and(section.locator('[aria-pressed="true"]')).waitFor();
      assert.equal(await topics.nth(2).getAttribute("data-reached"), "false");
      assert.ok(!(await page.screenshot()).equals(initial));

      await scrollTo(0.65);
      await topics.nth(2).and(section.locator('[aria-pressed="true"]')).waitFor();
      assert.equal(await section.locator('[data-reached="true"]').count(), 3);
      const cropped = await wheel.boundingBox();
      assert.ok(Math.abs(cropped.y + cropped.height / 2 - viewport.height) < 3);
      const labels = await Promise.all(
        (await topics.all()).map((topic) => topic.boundingBox()),
      );
      assert.ok(labels[0].x < labels[1].x && labels[1].x < labels[2].x);
      assert.ok(labels[1].y < labels[0].y && labels[1].y < labels[2].y);
      if (output) {
        await page.waitForFunction(
          () =>
            getComputedStyle(document.querySelector("#roda .wheel-topic:last-child span"))
              .opacity === "1",
        );
        await page.screenshot({
          path: join(output, `wheel-orbit-${viewport.width}.png`),
        });
      }

      await scrollTo(0.98);
      await section.locator(".wheel-topics").waitFor({ state: "hidden" });
      const revealed = await wheel.boundingBox();
      assert.ok(Math.abs(revealed.y + revealed.height / 2 - viewport.height / 2) < 3);
      if (output)
        await page.screenshot({
          path: join(output, `wheel-transition-${viewport.width}.png`),
        });
    }
  } finally {
    await page.close();
  }
});

test("drag, keyboard and topic selection move the wheel without scrolling", async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  try {
    await page.goto(base);
    const grip = page.getByRole("slider", { name: "Girar a roda" });
    await grip.waitFor();
    await page.locator("#roda").evaluate((section) => {
      scrollTo({ top: section.offsetTop + 200, behavior: "instant" });
    });
    await page.waitForFunction(
      () => document.querySelector("#roda").dataset.scroll === "active",
    );
    const initialScroll = await page.evaluate(() => scrollY);
    const bounds = await grip.boundingBox();
    const pose = await page.locator("#roda .wheel-visual").boundingBox();
    const x = bounds.x + bounds.width / 2;
    const y = 835;
    const distance = bounds.width * 0.32;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + distance, y, { steps: 7 });
    assert.equal(await grip.getAttribute("aria-valuetext"), "Freio");
    assert.equal(await page.evaluate(() => scrollY), initialScroll);
    await page.mouse.move(x, y, { steps: 7 });
    assert.equal(await grip.getAttribute("aria-valuetext"), "Suspensão e Direção");
    await page.mouse.up();
    for (let cycle = 0; cycle < 6; cycle++) {
      await page.mouse.move(x - distance, y);
      await page.mouse.down();
      await page.mouse.move(x + distance, y, { steps: 6 });
      await page.mouse.up();
    }
    assert.ok(Number(await grip.getAttribute("data-turns")) > 3);
    for (let cycle = 0; cycle < 12; cycle++) {
      await page.mouse.move(x + distance, y);
      await page.mouse.down();
      await page.mouse.move(x - distance, y, { steps: 6 });
      await page.mouse.up();
    }
    assert.ok(Number(await grip.getAttribute("data-turns")) < -3);
    assert.equal(await page.evaluate(() => scrollY), initialScroll);
    assert.deepEqual(await page.locator("#roda .wheel-visual").boundingBox(), pose);
    await grip.press("Home");
    await grip.press("ArrowRight");
    assert.equal(await grip.getAttribute("aria-valuetext"), "Freio");
    await grip.press("End");
    assert.equal(await grip.getAttribute("aria-valuetext"), "Cálculo Estrutural");
    assert.equal(await page.evaluate(() => scrollY), initialScroll);
    await grip.press("Home");
    assert.equal(await grip.getAttribute("aria-valuenow"), "1");
    await page.getByRole("button", { name: "Freio", exact: true }).click();
    assert.equal(await grip.getAttribute("aria-valuetext"), "Freio");
    assert.equal(await page.evaluate(() => scrollY), initialScroll);
    await page.mouse.wheel(0, 120);
    await page.waitForFunction((start) => scrollY > start + 25, initialScroll);
    await page.waitForFunction(
      () => document.querySelector(".wheel-grip")?.getAttribute("aria-valuenow") === "1",
    );
  } finally {
    await page.close();
  }
});

test("a horizontal touch turns the wheel and a vertical touch scrolls the page", async () => {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  try {
    await page.goto(base);
    const grip = page.getByRole("slider", { name: "Girar a roda" });
    await grip.waitFor();
    await page.locator("#roda").evaluate((section) => {
      scrollTo({ top: section.offsetTop + 160, behavior: "instant" });
    });
    await page.waitForFunction(
      () => document.querySelector("#roda").dataset.scroll === "active",
    );
    const touch = await page.context().newCDPSession(page);
    const finger = (type, x, y) =>
      touch.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: type === "touchEnd" ? [] : [{ x, y }],
      });
    const initialScroll = await page.evaluate(() => scrollY);
    await finger("touchStart", 173, 789);
    await finger("touchMove", 236, 788);
    await finger("touchMove", 285, 786);
    await finger("touchEnd");
    assert.equal(await grip.getAttribute("aria-valuetext"), "Freio");
    assert.equal(await page.evaluate(() => scrollY), initialScroll);

    const before = await page.evaluate(() => scrollY);
    await finger("touchStart", 195, 789);
    await finger("touchMove", 197, 735);
    await finger("touchMove", 196, 660);
    await finger("touchEnd");
    await page.waitForFunction((before) => scrollY > before + 25, before);
    assert.equal(await grip.getAttribute("data-dragging"), "false");
  } finally {
    await page.close();
  }
});
