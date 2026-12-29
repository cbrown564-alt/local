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
  ["cunninghams-flowers", "cunninghams-flowers-w43a", "Hot reds"],
  ["doran-kitchens", "doran-kitchens-w43b", "Count seats"],
  ["fairbairn-opticians", "fairbairn-opticians-w43c", "eyewear styling"],
  ["santas-cottage", "santas-cottage-w43d", "4 things"],
  ["camperhire4u", "camperhire4u-w43e", "Cormac"],
  ["armatile-newry", "armatile-newry-w43f", "8.80 m²"],
  ["hot-yoga-with-ella", "hot-yoga-with-ella-w43g", "all-levels"],
  ["derek-smyth-photography", "derek-smyth-photography-w43h", "Slieve League"],
  ["pizza-paddle", "pizza-paddle-w43i", "1.00"],
  ["bobby-hanna-kitchens", "bobby-hanna-kitchens-w43j", "appliances"],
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
  for (const [slug, alias, expected] of cases) {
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
      await page.waitForFunction(
        () => !!document.querySelector("output")?.textContent,
      );
      if (process.env.WAVE_SHOTS)
        await page.screenshot({
          path: path.join(process.env.WAVE_SHOTS, slug + width + ".png"),
        });
      await page.click(".hero .jump");
      const result = await page.evaluate(() => {
        const input = document.querySelector(".planner input,.planner select");
        if (input.type === "checkbox") input.click();
        else {
          if (input.tagName === "SELECT") input.selectedIndex = 1;
          else input.value = document.title.includes("Pizza") ? "3" : "4";
          input.dispatchEvent(new Event("input", { bubbles: true }));
        }
        return {
          text: document.querySelector("output").textContent,
          link: document.querySelector("#destination").href,
          hash: location.hash,
          overflow: document.documentElement.scrollWidth - innerWidth,
        };
      });
      assert.equal(result.hash, "#enquire", route);
      assert(result.text.includes(expected), route + " " + result.text);
      assert.match(result.link, /^https:/);
      if (slug === "derek-smyth-photography")
        assert(result.link.endsWith("/co-donegal"));
      assert(result.overflow <= 0, route);
      const draft = await page.evaluate(() => {
        const button = document.querySelector(".planner .draft");
        if (!button) return null;
        button.click();
        const dialog = document.querySelector(".mm-enquiry-dialog[open]");
        return (
          dialog?.textContent.includes(
            document.querySelector(".planner input,.planner select").value,
          ) ?? false
        );
      });
      assert.equal(
        draft,
        [
          "fairbairn-opticians",
          "santas-cottage",
          "camperhire4u",
          "pizza-paddle",
        ].includes(slug)
          ? null
          : true,
        route,
      );
      if (slug === "armatile-newry") {
        const [rounded, disabled] = await page.evaluate(() => {
          document.querySelector("dialog[open]")?.close();
          const [length, width] = document.querySelectorAll(".planner input");
          length.value = "0.2";
          width.value = "5.5";
          width.dispatchEvent(new Event("input", { bubbles: true }));
          const rounded = document.querySelector("output").textContent;
          width.value = "0";
          width.dispatchEvent(new Event("input", { bubbles: true }));
          return [rounded, document.querySelector(".draft").disabled];
        });
        assert.match(rounded, /1\.21 m² including cuts/);
        assert(disabled);
      }
      assert.deepEqual(errors, []);
      console.log("PASS", route, width);
      await page.close();
    }
  }
} finally {
  await browser?.close();
  server.close();
}
