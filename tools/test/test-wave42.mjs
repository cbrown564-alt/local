/** Run against an Astro preview or built dist/ of the production site. Exercises all 20
 * Wave 42 routes (/concepts/ at 390px and /for/ at 1280px). Uses local modal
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
    slug: "lowden-guitars",
    alias: "lowden-guitars-w42a",
    submit: "[data-lw-submit]",
    expectRecipient: "contact@lowdenguitars.com",
    phone: "tel:+442844619161",
    checks: ["#lw-tour"],
    fields: { "#lw-notes": "Fingerstyle" },
    expectText: "Soundboard: Sitka Spruce",
  },
  {
    slug: "quarry-hill-church",
    alias: "quarry-hill-w42b",
    submit: "[data-qh-submit]",
    expectRecipient: "info@quarryhillchurch.com",
    phone: "tel:+447871094945",
    checks: [],
    fields: { "#qh-nights": "7", "#qh-month": "May", "#qh-guests": "10", "#qh-notes": "Half term" },
    expectText: "From £3,640, with 20% off",
  },
  {
    slug: "crillys-sweets",
    alias: "crillys-sweets-w42c",
    submit: "[data-cy-submit]",
    expectRecipient: "info@crilco.com",
    phone: "tel:+442830264877",
    checks: [],
    fields: { "#cy-q-0": "4", "#cy-shop": "Corner shop", "#cy-notes": "Jars" },
    expectText: "4 × Sherbet Lemons",
  },
  {
    slug: "james-g-miles",
    alias: "james-g-miles-w42d",
    submit: "[data-jm-submit]",
    expectRecipient: "info@galwayhookers.org",
    phone: "tel:+447714100210",
    checks: [],
    fields: { "#jm-notes": "By March" },
    expectText: "Prints come to £185",
  },
  {
    slug: "palmers-moulding",
    alias: "palmers-moulding-w42e",
    submit: "[data-pm-submit]",
    expectRecipient: "palmersmoulding@gmail.com",
    phone: "tel:+447935219921",
    checks: [],
    fields: { "#pm-size": "200", "#pm-length": "6", "#pm-width": "4.5", "#pm-notes": "1890s terrace" },
    expectText: "Run: 21 m around the room",
  },
  {
    slug: "nigel-jamison-garden-design",
    alias: "nigel-jamison-w42f",
    submit: "[data-nj-submit]",
    expectRecipient: "nigel@nigeljamisongardendesign.co.uk",
    phone: "tel:+447864914609",
    checks: [],
    fields: { "#nj-notes": "North-facing" },
    expectText: "The site: North-facing",
  },
  {
    slug: "kieran-watson-acupuncture",
    alias: "kieran-watson-w42g",
    submit: "[data-kw-submit]",
    expectRecipient: null,
    phone: "tel:+447450232102",
    checks: [],
    fields: { "#kw-about": "Pain", "#kw-notes": "Blood pressure tablets" },
    expectText: "First appointment, £60",
  },
  {
    slug: "sweet-dreamzzz",
    alias: "sweet-dreamzzz-w42h",
    submit: "[data-sd-submit]",
    expectRecipient: "hello@sweetdreamzzz.ie",
    phone: "tel:+353871626795",
    checks: ["#sd-box"],
    fields: { "#sd-mattress": "Superb", "#sd-delivery": "50", "#sd-notes": "Low ceiling" },
    expectText: "From £1,708 in all",
  },
  {
    slug: "timoneys-ice-cream",
    alias: "timoneys-w42i",
    submit: "[data-ti-submit]",
    expectRecipient: null,
    phone: "tel:+442830252083",
    checks: [],
    fields: { "#ti-guests": "80", "#ti-when": "May" },
    expectText: "For 80 people",
  },
  {
    slug: "studio-twenty-three",
    alias: "studio-twenty-three-w42j",
    submit: "[data-st-submit]",
    expectRecipient: "info@artstudio23.co.uk",
    phone: null,
    checks: [],
    fields: { "#st-count": "5", "#st-notes": "Friday" },
    expectText: "You need at least 8 for a private workshop",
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
        window.scrollTo({ top: 0, behavior: "instant" });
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
      if (width < 600) {
        await page.evaluate(() => {
          const hero = document.querySelector("main > section:first-child");
          window.scrollTo({ top: hero.getBoundingClientRect().bottom + window.scrollY + 40, behavior: "instant" });
        });
        await page.waitForSelector(".mm-mobile-dock.is-visible", { timeout: 4000 });
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      }

      if (item.checks.length > 0) {
        await page.evaluate((checks) => {
          for (const sel of checks) {
            const el = document.querySelector(sel);
            if (!el) throw new Error(`Missing checkbox ${sel}`);
            if (!el.checked) el.click();
          }
        }, item.checks);
      }

      if (Object.keys(item.fields).length > 0) {
        await page.evaluate((fields) => {
          for (const [sel, val] of Object.entries(fields)) {
            const el = document.querySelector(sel);
            if (!el) throw new Error(`Missing control ${sel}`);
            el.value = String(val);
            el.dispatchEvent(new Event("input", { bubbles: true }));
            el.dispatchEvent(new Event("change", { bubbles: true }));
          }
        }, item.fields);
      }

      await page.click(item.submit);
      await page.waitForSelector(".mm-enquiry-dialog[open]", { timeout: 4000 });
      const previewText = await page.$eval("[data-enq-preview]", (el) => el.textContent || "");
      assert.ok(
        previewText.includes(item.expectText),
        `${route} modal should include "${item.expectText}" (got: ${previewText.slice(0, 180)})`,
      );
      const actionHref = await page.$eval("[data-enq-mail]", (a) => a.href);
      if (item.expectRecipient) {
        const mail = new URL(actionHref);
        assert.equal(mail.protocol, "mailto:", `${route} mailto protocol`);
        assert.equal(mail.pathname, item.expectRecipient, `${route} recipient ${item.expectRecipient}`);
      }
      if (item.phone) {
        assert.equal(await page.$eval("[data-enq-phone] a", (a) => a.getAttribute("href")), item.phone);
      }
      await page.keyboard.press("Escape");
      console.log("PASS", route);
    }
  }

  assert.deepEqual(errors, [], `Uncaught page errors: ${errors.join("; ")}`);
  console.log(`Wave 42 E2E passed: ${cases.length * 2} routes verified.`);
} finally {
  await browser.close();
  localSrv?.server.close();
}
