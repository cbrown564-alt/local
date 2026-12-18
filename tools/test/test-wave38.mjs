/** Run against an Astro preview or built dist/ of the production site. Exercises all 20
 * Wave 38 routes (/concepts/ at 390px and /for/ at 1280px). Uses local modal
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
    slug: "natural-stone-industries",
    alias: "natural-stone-w38a",
    submit: "[data-nsi-submit]",
    expectRecipient: "info@naturalstoneindustries.com",
    phone: "tel:+442830261011",
    fields: { "#nsi-area": "45", "#nsi-notes": "Rear garden terrace in Pazzon Grigio porcelain and flamed granite steps" },
    expectText: "Newry",
  },
  {
    slug: "tollymore-luxury-cabins",
    alias: "tollymore-cabins-w38b",
    submit: "[data-tlc-submit]",
    expectRecipient: "info@tollymoreluxurycabins.com",
    phone: "tel:+447576915930",
    fields: { "#tlc-nights": "3", "#tlc-notes": "Autumn walking break overlooking Tollymore Forest Park" },
    expectText: "Kilcoo",
  },
  {
    slug: "posh-pig-warrenpoint",
    alias: "posh-pig-w38c",
    submit: "[data-ppb-submit]",
    expectRecipient: "info@poshpigbistro.com",
    phone: "tel:+442890131700",
    fields: { "#ppb-guests": "6", "#ppb-notes": "Evening seafood dinner and cocktails overlooking Carlingford Lough" },
    expectText: "Warrenpoint",
  },
  {
    slug: "team-torres-newry",
    alias: "team-torres-w38d",
    submit: "[data-ttn-submit]",
    expectRecipient: "TeamTorresHq@outlook.com",
    phone: "tel:+447748300176",
    fields: { "#ttn-notes": "Booking Tuesday beginners Gi BJJ free trial class" },
    expectText: "Newry",
  },
  {
    slug: "elara-reformer-pilates",
    alias: "elara-pilates-w38e",
    submit: "[data-elr-submit]",
    expectRecipient: "admin@elarapilates.com",
    phone: null,
    fields: { "#elr-plan": "silver-membership", "#elr-notes": "Joining Foundations Reformer classes and Thursday 6pm Run Club" },
    expectText: "£114.00",
  },
  {
    slug: "kevin-collins-gallery",
    alias: "kevin-collins-w38f",
    submit: "[data-kcg-submit]",
    expectRecipient: null,
    phone: "tel:+447809146859",
    fields: { "#kcg-notes": "Saturday gallery viewing for original Church Square Rathfriland canvas" },
    expectText: "2 Church Street",
  },
  {
    slug: "daly-park-accountants",
    alias: "daly-park-w38g",
    submit: "[data-dpk-submit]",
    expectRecipient: "darragh@dalypark.com",
    phone: "tel:+442830267715",
    fields: { "#dpk-office": "Newry", "#dpk-notes": "Cross-border UK and ROI corporate tax consultation" },
    expectText: "Trevor Hill",
  },
  {
    slug: "dentamed-newry",
    alias: "dentamed-dental-w38h",
    submit: "[data-dmd-submit]",
    expectRecipient: "info@newrydentamed.co.uk",
    phone: "tel:+442830898104",
    fields: { "#dmd-notes": "New patient examination and Opalescence teeth whitening consultation" },
    expectText: "Monaghan Street",
  },
  {
    slug: "thomas-kelly-ballynahinch",
    alias: "thomas-kelly-w38i",
    submit: "[data-tkb-submit]",
    expectRecipient: "shop@thomaskellys.co.uk",
    phone: "tel:+442897562380",
    fields: { "#tkb-notes": "Sanderson wallpaper pattern book order and weekend steam stripper hire" },
    expectText: "Ballynahinch",
  },
  {
    slug: "ballykeel-joinery",
    alias: "ballykeel-joinery-w38j",
    submit: "[data-bkj-submit]",
    expectRecipient: "ballykeeljoinery32@gmail.com",
    phone: "tel:+447753571006",
    fields: { "#bkj-timber": "Oak", "#bkj-notes": "Bespoke curved oak staircase and pre-hung front door quotation" },
    expectText: "Downpatrick",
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
  console.log(`Wave 38 E2E passed: ${cases.length * 2} routes verified.`);
} finally {
  await browser.close();
  localSrv?.server.close();
}
