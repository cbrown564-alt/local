/** Run against an Astro preview or built dist/ of the production site. Exercises all 20
 * Wave 37 routes (/concepts/ at 390px and /for/ at 1280px). Uses local modal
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
    slug: "b-wilson-and-sons",
    alias: "b-wilson-sons-w37a",
    submit: "[data-bws-submit]",
    expectRecipient: "bwilsonandsons@btconnect.com",
    phone: "tel:+442830800170",
    fields: { "#bws-span": "4.2", "#bws-notes": "Bespoke automated entrance gates for Martins Lane Newry" },
    expectText: "Newry",
  },
  {
    slug: "tollyrose-country-house",
    alias: "tollyrose-house-w37b",
    submit: "[data-trh-submit]",
    expectRecipient: "info@tollyrose.com",
    phone: "tel:+442843726077",
    fields: { "#trh-nights": "2", "#trh-notes": "Hillwalking weekend beside Tollymore Forest Park" },
    expectText: "£275.00",
  },
  {
    slug: "docs-fish-newcastle",
    alias: "docs-fish-chips-w37c",
    submit: "[data-dfc-submit]",
    expectRecipient: null,
    phone: "tel:+442843723100",
    fields: { "#dfc-notes": "Friday evening fish and chips table on Main Street Newcastle" },
    expectText: "Newcastle",
  },
  {
    slug: "st-patricks-golf-club",
    alias: "st-patricks-golf-w37d",
    submit: "[data-spg-submit]",
    expectRecipient: "pro@stpatricksgolfclub.com",
    phone: "tel:+442844615947",
    fields: { "#spg-players": "4", "#spg-notes": "Morning fourball and buggy hire on Saul Road" },
    expectText: "£400",
  },
  {
    slug: "fort-evergreen",
    alias: "fort-evergreen-w37e",
    submit: "[data-feg-submit]",
    expectRecipient: "info@fortevergreen.co.uk",
    phone: "tel:+442841258081",
    fields: { "#feg-children": "5", "#feg-notes": "Spring family visit for bottle feeding and dragon slides" },
    expectText: "Warrenpoint",
  },
  {
    slug: "down-cathedral",
    alias: "down-cathedral-w37f",
    submit: "[data-dch-submit]",
    expectRecipient: "info@downcathedral.org",
    phone: "tel:+442844614922",
    fields: { "#dch-group": "18", "#dch-notes": "Guided St Patrick heritage tour and Saul trail enquiry" },
    expectText: "Downpatrick",
  },
  {
    slug: "mcshane-and-co",
    alias: "mcshane-solicitors-w37g",
    submit: "[data-mcs-submit]",
    expectRecipient: "info@mcshaneandco.com",
    phone: "tel:+442830266611",
    fields: { "#mcs-notes": "Residential conveyancing quotation for County Down purchase" },
    expectText: "Newry",
  },
  {
    slug: "serene-skincare-killyleagh",
    alias: "serene-skincare-w37h",
    submit: "[data-ssk-submit]",
    expectRecipient: null,
    phone: "tel:+442844821838",
    fields: { "#ssk-notes": "First-time Observ skin analysis and Dermalogica facial plan" },
    expectText: "Killyleagh",
  },
  {
    slug: "precious-rocs-jewellers",
    alias: "precious-rocs-w37i",
    submit: "[data-prj-submit]",
    expectRecipient: null,
    phone: "tel:+442843725711",
    fields: { "#prj-notes": "Engagement ring viewing and custom wedding band consultation" },
    expectText: "99 Main Street",
  },
  {
    slug: "jj-heating-plumbing",
    alias: "jj-heating-w37j",
    submit: "[data-jjh-submit]",
    expectRecipient: "info@jjhp.co.uk",
    phone: "tel:+442844835246",
    fields: { "#jjh-notes": "Annual Grant oil boiler service and central heating power flush" },
    expectText: "Killyleagh",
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
      } else if (item.phone) {
        assert.equal(actionHref, item.phone, `${route} phone-first action href`);
      }
      if (item.phone) {
        assert.equal(await page.$eval("[data-enq-phone] a", (a) => a.getAttribute("href")), item.phone);
      }
      await page.keyboard.press("Escape");
      console.log("PASS", route);
    }
  }

  assert.deepEqual(errors, [], `Uncaught page errors: ${errors.join("; ")}`);
  console.log(`Wave 37 E2E passed: ${cases.length * 2} routes verified.`);
} finally {
  await browser.close();
  localSrv?.server.close();
}
