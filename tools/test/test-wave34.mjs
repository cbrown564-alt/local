/** Run against an Astro preview or built dist/ of the production site. Exercises all 20
 * Wave 34 routes (/concepts/ at 390px and /for/ at 1280px). Uses local modal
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
    slug: "international-marble",
    alias: "international-marble-w34a",
    submit: "[data-im-submit]",
    expectRecipient: "sales@intmarble.com",
    phone: "tel:+442841762221",
    fields: { "#im-area": "20", "#im-notes": "Calacatta honed tiles and ogee skirting to Kilkeel" },
    expectText: "22 m²",
  },
  {
    slug: "the-oystercatcher-rostrevor",
    alias: "oystercatcher-rostrevor-w34b",
    submit: "[data-oy-submit]",
    expectRecipient: "oystercatcher.ie.ie@btinternet.com",
    phone: "tel:+447803807705",
    fields: { "#oy-nights": "3", "#oy-notes": "Bike lock-up needed near Victoria Square" },
    expectText: "Victoria Square",
  },
  {
    slug: "pizza-palazzo-newcastle",
    alias: "pizza-palazzo-w34c",
    submit: "[data-pp-submit]",
    expectRecipient: null,
    phone: "tel:+442843726444",
    fields: { "#pp-qty": "2", "#pp-notes": "Collection at 7pm from Main Street" },
    expectText: "£19.00",
  },
  {
    slug: "cloverhill-golf-club",
    alias: "cloverhill-golf-w34d",
    submit: "[data-cg-submit]",
    expectRecipient: "info@cloverhillgolfclub.co.uk",
    phone: "tel:+442830889374",
    fields: { "#cg-players": "4", "#cg-notes": "Friday morning fourball for Amen Corner" },
    expectText: "£120",
  },
  {
    slug: "cushla-of-gullion",
    alias: "cushla-gullion-w34e",
    submit: "[data-cu-submit]",
    expectRecipient: null,
    phone: "tel:+353872248186",
    fields: { "#cu-people": "2", "#cu-notes": "Full-day wool felting retreat on Slieve Gullion" },
    expectText: "Slieve Gullion",
  },
  {
    slug: "peter-fitzpatrick-and-sons",
    alias: "peter-fitzpatrick-w34f",
    submit: "[data-pf-submit]",
    expectRecipient: null,
    phone: "tel:+442844613983",
    fields: { "#pf-notes": "Three-bedroom detached home near Saul Road Downpatrick" },
    expectText: "Saul Road Downpatrick",
  },
  {
    slug: "village-dental-crossgar",
    alias: "village-dental-w34g",
    submit: "[data-vd-submit]",
    expectRecipient: "thevillagedentalpractice@live.com",
    phone: "tel:+442844830111",
    fields: { "#vd-adults": "2", "#vd-notes": "New adult patient Practice Plan enquiry in Crossgar" },
    expectText: "£26.00",
  },
  {
    slug: "abbeyview-engineering",
    alias: "abbeyview-engineering-w34h",
    submit: "[data-ae-submit]",
    expectRecipient: "abbeyviewengineering@btinternet.com",
    phone: "tel:+447774289653",
    fields: { "#ae-notes": "3.6m double driveway gates with spear finials near Crossgar" },
    expectText: "spear finials",
  },
  {
    slug: "marshalls-of-saintfield",
    alias: "marshalls-saintfield-w34i",
    submit: "[data-ms-submit]",
    expectRecipient: "marshalls1875@btconnect.com",
    phone: "tel:+442897510315",
    fields: { "#ms-notes": "Schoolwear blazer fitting and Click and Collect in Saintfield" },
    expectText: "Click and Collect",
  },
  {
    slug: "zen-day-spa",
    alias: "zen-day-spa-w34j",
    submit: "[data-zd-submit]",
    expectRecipient: "info@zendayspa.co.uk",
    phone: "tel:+442830278088",
    fields: { "#zd-guests": "2", "#zd-notes": "Thursday evening Majestic Spa Package on River Street" },
    expectText: "£260",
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
  console.log(`Wave 34 E2E passed: ${cases.length * 2} routes verified.`);
} finally {
  await browser.close();
  localSrv?.server.close();
}
