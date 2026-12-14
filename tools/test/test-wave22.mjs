/** Run against an Astro preview of the production build. Exercises all 20
 * Wave 22 routes (/concepts/ at 390px and /for/ at 1280px). Uses local modal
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
    slug: "bike-mourne",
    alias: "bike-mourne-w22a",
    submit: "[data-bm-submit]",
    expectRecipient: "028 4377 0714",
    expectHref: "tel:+442843770714",
    phone: "tel:+442843770714",
    fields: { "#bm-riders": "3", "#bm-notes": "Castlewellan red trail eMTB" },
    expectText: "Castlewellan red trail",
  },
  {
    slug: "burrendale-hotel",
    alias: "burrendale-hotel-w22b",
    submit: "[data-bh-submit]",
    expectRecipient: "reception@burrendale.com",
    phone: "tel:+442843722599",
    click: 'input[name="bh-mode"][value="spa"]',
    fields: { "#bh-guests": "2", "#bh-notes": "Midweek Signature Spa Stay" },
    expectText: "£370",
  },
  {
    slug: "white-horse-inn-saintfield",
    alias: "white-horse-w22c",
    submit: "[data-wh-submit]",
    expectRecipient: "info@whitehorsesaintfield.com",
    phone: "tel:+442897511143",
    fields: { "#wh-party": "6", "#wh-notes": "Sunday roast and Flaming Crust pizza" },
    expectText: "Flaming Crust",
  },
  {
    slug: "tullyveery-house",
    alias: "tullyveery-house-w22d",
    submit: "[data-tv-submit]",
    expectRecipient: "info@tullyveeryhouse.co.uk",
    phone: "tel:+442844828226",
    fields: { "#tv-dining": "110", "#tv-evening": "180", "#tv-notes": "Autumn Orchard Garden ceremony" },
    expectText: "Orchard Garden",
  },
  {
    slug: "art-bar-funkel",
    alias: "art-bar-funkel-w22e",
    submit: "[data-af-submit]",
    expectRecipient: "info@artbarfunkel.com",
    phone: "tel:+442830251935",
    fields: { "#af-guests": "6", "#af-notes": "Friday sharing table with Carlingford mussels" },
    expectText: "£33.00",
  },
  {
    slug: "kribben-cottages",
    alias: "kribben-cottages-w22f",
    submit: "[data-kc-submit]",
    expectRecipient: "stay@kribbencottages.com",
    phone: "tel:+447710472884",
    fields: { "#kc-guests": "10", "#kc-notes": "Walking break near Annalong Harbour" },
    expectText: "Seefin (sleeps 6) + Millstone (sleeps 4)",
  },
  {
    slug: "gentle-dental-warrenpoint",
    alias: "gentle-dental-w22g",
    submit: "[data-gd-submit]",
    expectRecipient: "info@gentledentalclinic.com",
    phone: "tel:+442841752220",
    fields: { "#gd-notes": "Lunchtime implant consultation from Dundalk" },
    expectText: "implant consultation",
  },
  {
    slug: "maginns-bar",
    alias: "maginns-bar-w22h",
    submit: "[data-mb-submit]",
    expectRecipient: "info@maginnsbar.com",
    phone: "tel:+442843778235",
    fields: { "#mb-guests": "18", "#mb-notes": "Anniversary dinner and upstairs function" },
    expectText: "Anniversary dinner",
  },
  {
    slug: "farrell-accountants",
    alias: "farrell-accountants-w22i",
    submit: "[data-fa-submit]",
    expectRecipient: "info@farrellaccountants.com",
    phone: "tel:+442843778307",
    fields: { "#fa-notes": "Sole trader accounts and agri-business tax" },
    expectText: "Gary Farrell FFA",
  },
  {
    slug: "lily-bain-bathrooms",
    alias: "lily-bain-w22j",
    submit: "[data-lb-submit]",
    expectRecipient: "info@lilybain.com",
    phone: "tel:+442830050103",
    fields: { "#lb-notes": "3D CAD appointment for Quarrycast bath" },
    expectText: "Victoria + Albert Quarrycast Bath",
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

      if (item.click) {
        await page.evaluate((sel) => {
          const el = document.querySelector(sel);
          if (!el) throw new Error(`Missing click target ${sel}`);
          el.click();
          el.dispatchEvent(new Event("change", { bubbles: true }));
        }, item.click);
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
      assert.ok(previewText.includes(item.expectText), `${route} modal should include "${item.expectText}"`);
      if (item.expectHref) {
        const actionHref = await page.$eval("[data-enq-mail]", (a) => a.getAttribute("href"));
        assert.equal(actionHref, item.expectHref, `${route} phone-only modal action href`);
      } else {
        const mail = new URL(await page.$eval("[data-enq-mail]", (a) => a.href));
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
  console.log(`Wave 22 E2E passed: ${cases.length * 2} routes verified.`);
} finally {
  await browser.close();
  localSrv?.server.close();
}
