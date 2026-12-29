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
    "dundrum-picture-framing",
    "dundrum-picture-framing-w44a",
    ["40", "50 × 50"],
    false,
  ],
  [
    "hagans-croft",
    "hagans-croft-w44b",
    [
      "https://www.haganscroftequestrian.co.uk/events/start-lists/",
      "https://www.haganscroftequestrian.co.uk/events/results/",
    ],
    true,
  ],
  [
    "magys-farm",
    "magys-farm-w44c",
    [
      "https://magysfarm.co.uk/sessions/past-sessions",
      "https://magysfarm.co.uk/contact",
    ],
    true,
  ],
  ["krazi-baker", "krazi-baker-w44d", ["400", "260 g water"], false],
  [
    "anvil-tyre-centre",
    "anvil-tyre-centre-w44e",
    ["225/45 R17", "225 mm"],
    false,
  ],
  [
    "moygannon-nurseries",
    "moygannon-nurseries-w44f",
    ["5", "40 plants"],
    false,
  ],
  [
    "rodgers-fishing-tackle",
    "rodgers-fishing-tackle-w44g",
    [
      "https://rodgersfishingtackle.com/product-category/coarse-sea-fishing/coarse/",
      "https://rodgersfishingtackle.com/product-category/coarse-sea-fishing/sea/",
    ],
    true,
  ],
  ["weir-farms", "weir-farms-w44h", ["22:00", "Outside vending"], false],
  [
    "grahams-bakery",
    "grahams-bakery-w44i",
    [
      "https://www.grahamsbakery.com/shop-1",
      "https://www.grahamsbakery.com/shop-1",
    ],
    true,
  ],
  [
    "bridge-books",
    "bridge-books-w44j",
    [
      "https://bridgebooksdromore.co.uk/product-category/poetry/",
      "https://bridgebooksdromore.co.uk/product-category/middle-grade/",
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
          await page.click(".choices button:nth-child(" + (n + 2) + ")");
          assert.equal(
            await page.$$eval(
              '.choices [aria-pressed="true"]',
              (items) => items.length,
            ),
            1,
          );
          assert.equal(
            await page.$eval("[data-result]:not([hidden]) a", (a) => a.href),
            target,
          );
        }
      } else {
        const enter = async (value) => {
          await page.$eval(
            ".planner input",
            (input, value) => {
              input.value = value;
              input.dispatchEvent(new Event("input", { bubbles: true }));
            },
            value,
          );
          return page.$eval("output", (o) => o.value);
        };
        assert.ok((await enter(expected[0])).includes(expected[1]), slug);
        if (slug === "dundrum-picture-framing") {
          assert.equal(
            await page.$eval("#enquire svg", (el) =>
              el.getAttribute("viewBox"),
            ),
            "0 0 50 50",
          );
        }
        if (slug === "weir-farms") {
          for (const [time, state] of [
            ["05:59", "Outside"],
            ["06:00", "Within"],
            ["21:59", "Within"],
          ]) {
            assert.ok((await enter(time)).startsWith(state));
          }
        } else if (slug === "anvil-tyre-centre") {
          assert.match(await enter("225"), /format/);
        } else {
          assert.match(await enter("0"), /Check the values/);
        }
        assert.match(await enter(""), /Check the values/);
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
