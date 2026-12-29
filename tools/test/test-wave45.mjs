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
    "cloughoge-dental",
    "cloughoge-dental-w45a",
    [
      "tel:02830266162",
      "mailto:info@cloughogedental.com",
      "https://cloughogedental.com/Treatments",
    ],
    true,
  ],
  [
    "bt35-physio",
    "bt35-physio-w45b",
    [
      "https://bt35-physiotherapy-and-pilates.uk2.cliniko.com/bookings",
      "https://www.bt35physioandpilates.com/about",
      "https://bt35-physiotherapy-and-pilates.uk2.cliniko.com/bookings",
    ],
    true,
  ],
  [
    "thompson-tyres",
    "thompson-tyres-w45c",
    [
      "https://wa.me/442830262007",
      "https://wa.me/442840622799",
      "https://www.thompsontyres.co.uk/alloy-wheels.html",
    ],
    true,
  ],
  [
    "bella-rosa-cottage",
    "bella-rosa-cottage-w45d",
    [
      "https://bellarosacottagebeautyandspa.com/treatments",
      "https://bellarosacottagebeautyandspa.com/spa-packages",
      "https://bellarosacottagebeautyandspa.com/wellness-retreats",
    ],
    true,
  ],
  ["william-baird", "william-baird-w45e", ["6", "1.20–1.50"], false],
  ["kali-yoga", "kali-yoga-w45f", ["35", "8:45"], false],
  [
    "derrylecka-bedding",
    "derrylecka-bedding-w45g",
    ["130", "Too wide by 30"],
    false,
  ],
  [
    "kindale-fly-fishing",
    "kindale-fly-fishing-w45h",
    [
      "https://www.kindaleflyfishing.co.uk/products/globrite-floss-25-yd",
      "https://www.kindaleflyfishing.co.uk/products/micro-pine-squirrel-zonker-strips",
      "https://www.kindaleflyfishing.co.uk/products/painted-brass-beads",
    ],
    true,
  ],
  [
    "heights-and-hollows",
    "heights-and-hollows-w45i",
    ["14", "Over capacity by 1"],
    false,
  ],
  [
    "hollymount-cottage",
    "hollymount-cottage-w45j",
    [
      "https://www.hollymountcottage.com/contact/",
      "https://downcathedral.org/",
      "https://www.downpatrickracecourse.co.uk/all-fixtures",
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
