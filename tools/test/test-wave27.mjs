/** Run against an Astro preview of the production build. Exercises all 20
 * Wave 27 routes (/concepts/ at 390px and /for/ at 1280px). Uses local modal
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
    slug: "tyrella-house",
    alias: "tyrella-house-w27a",
    submit: "[data-th-submit]",
    expectRecipient: "booking@tyrellahouse.com",
    phone: "tel:+447595296879",
    fields: { "#th-nights": "3", "#th-notes": "Coastal stay and Tyrella beach walk" },
    expectText: "The Grey Room",
  },
  {
    slug: "cafe-mon-abri",
    alias: "cafe-mon-abri-w27b",
    submit: "[data-cm-submit]",
    expectRecipient: "contact@monabri.cafe",
    phone: null,
    fields: { "#cm-notes": "Four oat flat whites and honeycomb crisp squares" },
    expectText: "Camlough",
  },
  {
    slug: "mourne-veg",
    alias: "mourne-veg-w27c",
    submit: "[data-mv-submit]",
    expectRecipient: "info@mourneveg.com",
    phone: "tel:+442841763736",
    fields: { "#mv-notes": "Weekly chipping and roasting supply for Kilkeel kitchen" },
    expectText: "Kilkeel",
  },
  {
    slug: "an-tobar-wellness",
    alias: "an-tobar-w27d",
    submit: "[data-at-submit]",
    expectRecipient: "info@antobarcic.com",
    phone: "tel:+442830860302",
    fields: { "#at-notes": "Native oak dedication in Brian's Wood" },
    expectText: "Silverbridge",
  },
  {
    slug: "elizabeth-frances-bridal",
    alias: "elizabeth-frances-w27f",
    submit: "[data-ef-submit]",
    expectRecipient: "elizabethfrancesbridal@gmail.com",
    phone: "tel:+442843770553",
    fields: { "#ef-notes": "Silk organza gown with botanical hand embroidery" },
    expectText: "30%",
  },
  {
    slug: "wild-river-dog-park",
    alias: "wild-river-w27g",
    submit: "[data-wr-submit]",
    expectRecipient: "wildriverdogpark@gmail.com",
    phone: "tel:+447394248387",
    fields: { "#wr-dogs": "2", "#wr-notes": "Two golden retrievers plus iced matcha at Wild Coffee" },
    expectText: "£14",
  },
  {
    slug: "bright-castle-golf-club",
    alias: "bright-castle-w27h",
    submit: "[data-bc-submit]",
    expectRecipient: "brightcastlegolfclub@btconnect.com",
    phone: "tel:+442844841319",
    fields: { "#bc-players": "4", "#bc-notes": "Midweek fourball on the Par 73 course" },
    expectText: "£80",
  },
  {
    slug: "donnelly-neary-donnelly",
    alias: "dnd-law-w27i",
    submit: "[data-dn-submit]",
    expectRecipient: "newry@dndlaw.com",
    phone: "tel:+442830264611",
    fields: { "#dn-notes": "Residential conveyancing and will update in Newry" },
    expectText: "Downshire Road",
  },
  {
    slug: "seeconnell-saddlery",
    alias: "seeconnell-saddlery-w27j",
    submit: "[data-ss-submit]",
    expectRecipient: "saddleryworkshop@outlook.com",
    phone: "tel:+447837783824",
    fields: { "#ss-turnouts": "2", "#ss-notes": "Nikwax wash and hand reproofing for yard rugs" },
    expectText: "£",
  },
  {
    slug: "rex-detail",
    alias: "rex-detail-w27k",
    submit: "[data-rx-submit]",
    expectRecipient: "hello@rexdetail.co.uk",
    phone: "tel:+447834071524",
    fields: { "#rx-vehicle": "2024 Porsche Macan in Gentian Blue" },
    expectText: "GYEON",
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
      const mail = new URL(await page.$eval("[data-enq-mail]", (a) => a.href));
      assert.equal(mail.protocol, "mailto:", `${route} mailto protocol`);
      assert.equal(mail.pathname, item.expectRecipient, `${route} recipient ${item.expectRecipient}`);
      if (item.phone) {
        assert.equal(await page.$eval("[data-enq-phone] a", (a) => a.getAttribute("href")), item.phone);
      }
      await page.keyboard.press("Escape");
      console.log("PASS", route);
    }
  }

  assert.deepEqual(errors, [], `Uncaught page errors: ${errors.join("; ")}`);
  console.log(`Wave 27 E2E passed: ${cases.length * 2} routes verified.`);
} finally {
  await browser.close();
  localSrv?.server.close();
}
