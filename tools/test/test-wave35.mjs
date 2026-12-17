/** Run against an Astro preview or built dist/ of the production site. Exercises all 20
 * Wave 35 routes (/concepts/ at 390px and /for/ at 1280px). Uses local modal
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
    slug: "patch-seed-potatoes",
    alias: "patch-seed-potatoes-w35a",
    submit: "[data-psp-submit]",
    expectRecipient: "hello@patchseedpotatoes.co.uk",
    phone: "tel:+442830851661",
    fields: { "#psp-packs": "2", "#psp-notes": "Kerr's Pink and British Queen for raised beds in Rathfriland" },
    expectText: "£35.00",
  },
  {
    slug: "seabreeze-apartments",
    alias: "seabreeze-apartments-w35b",
    submit: "[data-sb-submit]",
    expectRecipient: null,
    phone: "tel:+442843725286",
    fields: { "#sb-nights": "4", "#sb-notes": "Slieve Donard promenade views near Donard Park" },
    expectText: "Donard Park",
  },
  {
    slug: "murphys-bar-downpatrick",
    alias: "murphys-bar-w35c",
    submit: "[data-mb-submit]",
    expectRecipient: "info@murphysbarandrestaurant.com",
    phone: "tel:+442844616476",
    fields: { "#mb-guests": "40", "#mb-notes": "Steak on the Stone supper on Market Street" },
    expectText: "Market Street",
  },
  {
    slug: "the-genoa-cafe",
    alias: "the-genoa-cafe-w35d",
    submit: "[data-gc-submit]",
    expectRecipient: null,
    phone: "tel:+442841753688",
    fields: { "#gc-qty": "2", "#gc-notes": "Collection from The Square Warrenpoint on Saturday" },
    expectText: "£25.00",
  },
  {
    slug: "ballynahinch-rugby-club",
    alias: "ballynahinch-rfc-w35e",
    submit: "[data-brfc-submit]",
    expectRecipient: "hinchrfc.sec@gmail.com",
    phone: null,
    fields: { "#brfc-count": "2", "#brfc-notes": "Senior and youth registration at Ballymacarn Park" },
    expectText: "Ballymacarn Park",
  },
  {
    slug: "dromantine-retreat",
    alias: "dromantine-retreat-w35f",
    submit: "[data-dr-submit]",
    expectRecipient: "admin@dromantineconference.com",
    phone: "tel:+442830821029",
    fields: { "#dr-delegates": "45", "#dr-rooms": "30", "#dr-notes": "Two-day lakeside conference and Laurel Cottage breakout" },
    expectText: "Laurel Cottage",
  },
  {
    slug: "purdy-quinn",
    alias: "purdy-quinn-w35g",
    submit: "[data-pq-submit]",
    expectRecipient: "office@purdyquinn.co.uk",
    phone: "tel:+442841764540",
    fields: { "#pq-notes": "Annual accounts and RTI payroll for Kilkeel fishing vessel" },
    expectText: "Kilkeel",
  },
  {
    slug: "rowallane-beauty",
    alias: "rowallane-beauty-w35h",
    submit: "[data-rb-submit]",
    expectRecipient: null,
    phone: "tel:+442897519529",
    fields: { "#rb-notes": "Wednesday evening Hydradermie 1000 consultation on Comber Street" },
    expectText: "Comber Street",
  },
  {
    slug: "nu-screen-glass",
    alias: "nu-screen-glass-w35i",
    submit: "[data-nsg-submit]",
    expectRecipient: "info@nuscreenglass.co.uk",
    phone: "tel:+442897563331",
    fields: { "#nsg-notes": "Laminated JCB cab side screen templating near Castlewellan" },
    expectText: "Castlewellan",
  },
  {
    slug: "slieveview-furniture",
    alias: "slieveview-furniture-w35j",
    submit: "[data-svf-submit]",
    expectRecipient: null,
    phone: "tel:+442830830672",
    fields: { "#svf-notes": "Bespoke Irish-made corner suite dimensions for Camlough visit" },
    expectText: "Camlough",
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
  console.log(`Wave 35 E2E passed: ${cases.length * 2} routes verified.`);
} finally {
  await browser.close();
  localSrv?.server.close();
}
