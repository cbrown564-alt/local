import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";

import { findChrome } from "../lib/chrome.mjs";
import { projectRoot } from "../lib/public-slugs.mjs";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

async function startDistServer() {
  const distDir = path.join(projectRoot, "dist");
  const server = http.createServer((req, res) => {
    const reqPath = new URL(req.url || "/", "http://localhost").pathname;
    let filePath = path.join(distDir, reqPath === "/" ? "index.html" : reqPath);
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, "index.html");
    }
    if (!fs.existsSync(filePath)) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }
    res.writeHead(200, {
      "Content-Type":
        MIME[path.extname(filePath)] || "application/octet-stream",
    });
    fs.createReadStream(filePath).pipe(res);
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  return { server, baseUrl: `http://127.0.0.1:${port}` };
}

const cases = [
  [
    "scarva-supplies",
    "scarva-supplies-w46a",
    [
      "https://www.scarva.com/en/Non-Firing-Clays/c-580.aspx",
      "https://www.scarva.com/en/Earthenware-Clays/c-627.aspx",
      "https://www.scarva.com/en/Stoneware-Clays/c-628.aspx",
    ],
    true,
  ],
  [
    "la-boda-bridal",
    "la-boda-bridal-w46b",
    [
      "https://www.labodabridal.com/la-bodas-2020-collections/",
      "https://www.labodabridal.com/contact-us/book-appointment/",
      "https://www.labodabridal.com/contact-us/",
    ],
    true,
  ],
  ["fegan-flooring", "fegan-flooring-w46c", ["350", "14.00"], false],
  [
    "rodgers-stoves",
    "rodgers-stoves-w46d",
    [
      "https://www.rodgersstoves.co.uk/contact",
      "tel:07968245732",
      "https://www.rodgersstoves.co.uk/contact",
    ],
    true,
  ],
  [
    "mount-ida-pottery",
    "mount-ida-pottery-w46e",
    [
      "https://www.mountidapottery.co.uk/pottery-throwing-classes",
      "https://www.mountidapottery.co.uk/hand-building-classes",
      "https://www.mountidapottery.co.uk/ceramics-shop",
    ],
    true,
  ],
  [
    "jkm-guitars",
    "jkm-guitars-w46f",
    [
      "https://www.jkmguitars.com/demo-videos",
      "https://www.jkmguitars.com/helix",
      "https://www.jkmguitars.com/classes",
    ],
    true,
  ],
  [
    "dromara-guitar-clinic",
    "dromara-guitar-clinic-w46g",
    [
      "tel:02840650550",
      "mailto:info@dromaraguitarclinic.co.uk",
      "https://www.dromaraguitarclinic.co.uk/contact.html",
    ],
    true,
  ],
  [
    "wedding-cakes-by-design",
    "wedding-cakes-by-design-w46h",
    ["110", "120 slices"],
    false,
  ],
  [
    "rsd-guitar-pickups",
    "rsd-guitar-pickups-w46i",
    [
      "tel:07512752118",
      "https://rsd-guitar-pickups.ueniweb.com/#contact_us",
      "tel:07512752118",
    ],
    true,
  ],
  [
    "cakesisters",
    "cakesisters-w46j",
    [
      "https://www.cakesisters.co.uk/shop/p/traditional-koeksisters",
      "https://www.cakesisters.co.uk/shop/p/milktart",
      "https://www.cakesisters.co.uk/shop/p/malva-pudding",
    ],
    true,
  ],
];
const { server, baseUrl } = await startDistServer();
// Use Playwright if installed, or the repository's bundled Puppeteer driver.
const chromium = await import("playwright")
  .then((m) => m.chromium)
  .catch((e) => {
    if (e.code !== "ERR_MODULE_NOT_FOUND") throw e;
    return null;
  });
let browser;
try {
  const engine = chromium ?? (await import("puppeteer-core")).default;
  browser = await engine.launch({
    executablePath: findChrome(),
    headless: true,
    args: process.env.CHROME_NO_SANDBOX ? ["--no-sandbox"] : [],
  });
  for (const [slug, alias, expected, choices] of cases) {
    for (const [route, width] of [
      ["concepts/" + slug, 390],
      ["for/" + alias, 1280],
    ]) {
      const viewport = { width, height: 844 };
      const page = await browser.newPage({ viewport });
      if (!chromium) await page.setViewport(viewport);
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(baseUrl + "/" + route + "/", { waitUntil: "load" });
      assert.match(
        await page.$eval('meta[name="robots"]', (meta) => meta.content),
        /noindex/,
      );
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          Array.from(document.querySelectorAll("main img"), (img) => {
            img.loading = "eager";
            return img.decode();
          }),
        );
      });

      await page.click(".hero .jump");
      assert.equal(await page.evaluate(() => location.hash), "#enquire");

      if (choices) {
        for (const [n, target] of expected.entries()) {
          await page.click(".choices button:nth-child(" + (n + 1) + ")");
          assert.equal(
            await page.$eval("[data-result]:not([hidden]) a", (a) => a.href),
            target,
          );
          assert.equal(
            await page.$$eval(
              '.choices [aria-pressed="true"]',
              (items) => items.length,
            ),
            1,
          );
        }
      } else {
        const enter = async (value) =>
          page.$eval(
            ".planner input",
            (input, value) => {
              input.value = value;
              input.dispatchEvent(new Event("input", { bubbles: true }));
              return document.querySelector("output").value;
            },
            value,
          );
        assert.ok((await enter(expected[0])).includes(expected[1]), slug);
        for (const invalid of ["", "-1", "1.5", "99999"])
          assert.match(await enter(invalid), /Enter a whole number/);
      }
      assert.ok(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth <= innerWidth &&
            Array.from(document.querySelectorAll("main img")).every(
              (img) => img.complete && img.naturalWidth > 0,
            ),
        ),
        route,
      );
      assert.deepEqual(errors, []);
      console.log("Pass", route);
      await page.close();
    }
  }
} finally {
  await browser?.close();
  server.close();
}
