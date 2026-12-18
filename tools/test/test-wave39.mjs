/** Run against an Astro preview or built dist/ of the production site. Exercises all 20
 * Wave 39 routes (/concepts/ at 390px and /for/ at 1280px). Uses local modal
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
    slug: "ts-foods",
    alias: "ts-foods-w39a",
    submit: "[data-tsf-submit]",
    expectRecipient: "info@tsfoods.co.uk",
    phone: "tel:+442843778227",
    fields: { "#tsf-notes": "Foodservice supply enquiry for fresh breadcrumb stuffing and battered pasties" },
    expectText: "Castlewellan",
  },
  {
    slug: "golf-links-house",
    alias: "golf-links-w39b",
    submit: "[data-glh-submit]",
    expectRecipient: "info@golflinkshouse.com",
    phone: "tel:+442843722054",
    fields: { "#glh-nights": "3", "#glh-notes": "Autumn coastal golf break and evening dinner table" },
    expectText: "Newcastle",
  },
  {
    slug: "nine-squared-coffee",
    alias: "nine-squared-w39c",
    submit: "[data-nsq-submit]",
    expectRecipient: "neil@ninesquared.co.uk",
    phone: null,
    fields: { "#nsq-purpose": "events-space", "#nsq-notes": "Morning run club meetup and courtyard warehouse space enquiry" },
    expectText: "81 Monaghan Street",
  },
  {
    slug: "global-adventure-play",
    alias: "global-adventure-w39d",
    submit: "[data-gap-submit]",
    expectRecipient: null,
    phone: "tel:+442897568481",
    fields: { "#gap-children-older": "2", "#gap-children-younger": "1", "#gap-extra-adults": "1", "#gap-notes": "Saturday morning family play session" },
    expectText: "£30.00",
  },
  {
    slug: "t1-fitness",
    alias: "t1-fitness-w39e",
    submit: "[data-t1f-submit]",
    expectRecipient: "info@t1.fitness",
    phone: "tel:+447821453199",
    fields: { "#t1f-notes": "Free consultation for 6AM Bootcamp 1 Mon/Wed/Fri" },
    expectText: "Annalong",
  },
  {
    slug: "gh-music-school",
    alias: "gh-music-school-w39f",
    submit: "[data-ghm-submit]",
    expectRecipient: "info@ghmusicschool.com",
    phone: "tel:+447745555096",
    fields: { "#ghm-notes": "Weekly ABRSM piano tuition slot for age 7 beginner" },
    expectText: "Downpatrick",
  },
  {
    slug: "bhp-accountants",
    alias: "bhp-accountants-w39g",
    submit: "[data-bhp-submit]",
    expectRecipient: "adrian@bhpaccountantsltd.com",
    phone: "tel:+442830833338",
    fields: { "#bhp-director": "adrian@bhpaccountantsltd.com", "#bhp-notes": "NI and ROI cross-border construction CIS and VAT consultation" },
    expectText: "Sugarhouse Quay",
  },
  {
    slug: "camlough-dental",
    alias: "camlough-dental-w39h",
    submit: "[data-cdp-submit]",
    expectRecipient: "info@camloughdental.co.uk",
    phone: "tel:+442830838585",
    fields: { "#cdp-notes": "New family registration and Wednesday evening check-up" },
    expectText: "Camlough",
  },
  {
    slug: "bridge-end-bikes",
    alias: "bridge-end-bikes-w39i",
    submit: "[data-beb-submit]",
    expectRecipient: "bridgeendbikes@btconnect.com",
    phone: "tel:+442830264126",
    fields: { "#beb-notes": "Booking Silver Service and wheel truing for hardtail MTB" },
    expectText: "£60",
  },
  {
    slug: "jess-tyres-auto",
    alias: "jess-tyres-w39j",
    submit: "[data-jta-submit]",
    expectRecipient: "info@Jesslimited.com",
    phone: "tel:+442897561301",
    fields: { "#jta-notes": "2 Wheel Alignment and Continental front tyre check" },
    expectText: "£40.00",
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
  console.log(`Wave 39 E2E passed: ${cases.length * 2} routes verified.`);
} finally {
  await browser.close();
  localSrv?.server.close();
}
