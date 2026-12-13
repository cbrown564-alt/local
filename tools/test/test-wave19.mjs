/** Run against an Astro preview of the production build. Exercises all 20
 * Wave 19 routes (/concepts/ at 390px and /for/ at 1280px). Uses local modal
 * drafts only; never opens mail, calls a number, or submits a booking. */
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import puppeteer from "puppeteer-core";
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
    const reqPath = decodeURIComponent((req.url || "/").split("?")[0]);
    let filePath = path.join(distDir, reqPath === "/" ? "index.html" : reqPath);
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, "index.html");
    }
    if (!fs.existsSync(filePath)) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }
    res.writeHead(200, { "Content-Type": MIME[path.extname(filePath)] || "application/octet-stream" });
    fs.createReadStream(filePath).pipe(res);
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  return { server, baseUrl: `http://127.0.0.1:${port}` };
}

const cases = [
  {
    slug: "finegan-and-son",
    alias: "finegan-son-w19a",
    email: "hello@fineganandson.com",
    phone: "tel:+442830257141",
    fields: { "#fas-name": "Ciara Byrne", "#fas-contact": "028 3025 0000" },
    expectText: "Ciara Byrne",
  },
  {
    slug: "olive-bizarre",
    alias: "olive-bizarre-w19b",
    email: "olivebizarre@hotmail.co.uk",
    phone: "tel:+442843725576",
    fields: { "#obz-name": "Niamh Quinn", "#obz-contact": "028 4372 0000", "#obz-guests": "4" },
    expectText: "4",
  },
  {
    slug: "kwm-wines",
    alias: "kwm-wines-w19c",
    email: "shop@kwmwine.com",
    phone: "tel:+442841762400",
    fields: { "#kwm-name": "Declan Hanna", "#kwm-contact": "028 4176 0000", "#kwm-budget": "25" },
    expectText: "£150",
  },
  {
    slug: "blue-beans-craft",
    alias: "blue-beans-w19d",
    email: "claireatbluebeans@hotmail.co.uk",
    phone: "tel:+442843770414",
    fields: { "#bbc-name": "Maeve Kelly", "#bbc-contact": "028 4377 0000", "#bbc-card-msg": "Happy Birthday" },
    expectText: "Happy Birthday",
  },
  {
    slug: "deacci-pickups",
    alias: "deacci-pickups-w19e",
    email: "info@deacci.com",
    phone: "",
    fields: {
      "#dcp-name": "Rory Devlin",
      "#dcp-email": "rory@example.com",
      "#dcp-unplugged": "Bright alder body, needs warmer bridge bite",
    },
    expectText: "alder body",
  },
  {
    slug: "laurelbank-farm",
    alias: "laurelbank-farm-w19f",
    email: "jo@laurelbankfarm.org",
    phone: "",
    fields: { "#lbf-name": "Orla Patterson", "#lbf-note": "Wednesday pickup for family of four" },
    expectText: "Orla Patterson",
  },
  {
    slug: "crossgar-golf-club",
    alias: "crossgar-golf-w19g",
    email: "crossgargolfclub@gmail.com",
    phone: "tel:+442844831523",
    fields: { "#cgc-name": "Gareth Sloan", "#cgc-players": "12" },
    expectText: "£240",
  },
  {
    slug: "windsor-holiday-park",
    alias: "windsor-park-w19h",
    email: "info@windsorholidaypark.co.uk",
    phone: "tel:+442843723367",
    fields: { "#whp-name": "Sharon Magee", "#whp-nights": "5", "#whp-guests": "4" },
    expectText: "5",
  },
  {
    slug: "down-community-arts",
    alias: "down-arts-w19i",
    email: "philip@downcommunityarts.org",
    phone: "tel:+442844615703",
    fields: { "#dca-name": "Downpatrick Youth Group", "#dca-idea": "Coastal linocut mural workshop" },
    expectText: "linocut mural",
  },
  {
    slug: "mountain-ways-ireland",
    alias: "mountain-ways-w19j",
    email: "info@mountainwaysireland.com",
    phone: "tel:+353872243176",
    fields: { "#mwi-name": "Eoin Murphy", "#mwi-party": "4" },
    expectText: "270",
  },
];

const localSrv = process.env.PREVIEW_URL ? null : await startDistServer();
const base = process.env.PREVIEW_URL || localSrv.baseUrl;

const browser = await puppeteer.launch({
  executablePath: findChrome(),
  args: process.env.CHROME_NO_SANDBOX ? ["--no-sandbox"] : [],
});

try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));

  for (const item of cases) {
    for (const [route, width] of [
      [`concepts/${item.slug}`, 390],
      [`for/${item.alias}`, 1280],
    ]) {
      await page.setViewport({ width, height: 844 });
      const response = await page.goto(`${base}/${route}/`, { waitUntil: "load" });
      assert.equal(response.status(), 200, `${route} status`);

      const robots = await page.$eval("meta[name=robots]", (m) => m.content);
      assert.match(robots, /noindex/, `${route} noindex`);

      const ogImg = await page.$eval('meta[property="og:image"]', (m) => m.content);
      assert.ok(ogImg.endsWith(`/og/${item.slug}.jpg`), `${route} og:image ${ogImg}`);

      const stats = await page.evaluate(async () => {
        const imgs = [...document.querySelectorAll("main img")];
        for (const img of imgs) {
          img.scrollIntoView({ behavior: "instant", block: "center" });
          if (!img.complete) {
            await new Promise((resolve) => {
              img.addEventListener("load", resolve, { once: true });
              img.addEventListener("error", resolve, { once: true });
              setTimeout(resolve, 4000);
            });
          }
        }
        window.scrollTo(0, 0);
        const loaded = imgs.filter((img) => img.complete && img.naturalWidth > 0);
        const sections = document.querySelectorAll("main section").length;
        const overflow = document.documentElement.scrollWidth - window.innerWidth;
        return { imgCount: imgs.length, loadedCount: loaded.length, sections, overflow };
      });
      assert.ok(stats.imgCount >= 2, `${route} expected >=2 images, got ${stats.imgCount}`);
      assert.equal(stats.loadedCount, stats.imgCount, `${route} all images loaded`);
      assert.ok(stats.sections >= 4, `${route} expected >=4 sections, got ${stats.sections}`);
      assert.equal(stats.overflow, 0, `${route} horizontal overflow ${stats.overflow}px at ${width}px`);

      if (item.phone) {
        const dockTel = await page.$eval('.mm-mobile-dock a[href^="tel:"]', (a) => a.getAttribute("href"));
        assert.equal(dockTel, item.phone, `${route} mobile dock tel`);
      }

      // Fill interactive form controls and submit to open shared enquiry modal
      await page.evaluate((fields) => {
        for (const [sel, val] of Object.entries(fields)) {
          const el = document.querySelector(sel);
          if (!el) throw new Error(`Missing control ${sel}`);
          el.value = String(val);
          el.dispatchEvent(new Event("input", { bubbles: true }));
          el.dispatchEvent(new Event("change", { bubbles: true }));
        }
      }, item.fields);

      await page.click('#enquire button[type="submit"]');
      await page.waitForSelector(".mm-enquiry-dialog[open]", { timeout: 4000 });
      const mail = new URL(await page.$eval("[data-enq-mail]", (a) => a.href));
      assert.equal(mail.protocol, "mailto:", `${route} mailto protocol`);
      assert.equal(mail.pathname, item.email, `${route} recipient ${item.email}`);
      const previewText = await page.$eval("[data-enq-preview]", (el) => el.textContent || "");
      assert.ok(
        previewText.includes(item.expectText) || (mail.searchParams.get("body") || "").includes(item.expectText),
        `${route} modal should include "${item.expectText}"`,
      );
      if (item.phone) {
        assert.equal(await page.$eval("[data-enq-phone] a", (a) => a.getAttribute("href")), item.phone);
      }
      await page.keyboard.press("Escape");
      console.log("PASS", route);
    }
  }

  assert.deepEqual(errors, [], `Uncaught page errors: ${errors.join("; ")}`);
  console.log(`Wave 19 E2E passed: ${cases.length * 2} routes verified.`);
} finally {
  await browser.close();
  localSrv?.server.close();
}
