/** Run against an Astro preview of the production build. Exercises all 20
 * Wave 25 routes (/concepts/ at 390px and /for/ at 1280px). Uses local modal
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
    slug: "escape-glamping",
    alias: "escape-glamping-w25a",
    submit: "[data-eg-submit]",
    expectRecipient: "booking@escapeglamping.com",
    phone: "tel:+447540464266",
    fields: { "#eg-nights": "3", "#eg-guests": "4", "#eg-notes": "Castlewellan Forest Park autumn weekend" },
    expectText: "Birch Cabin",
  },
  {
    slug: "nutgrove-house",
    alias: "nutgrove-house-w25b",
    submit: "[data-nh-submit]",
    expectRecipient: "caroline@nutgrovehouse.com",
    phone: "tel:+442844811566",
    fields: { "#nh-nights": "2", "#nh-notes": "Royal County Down golf weekend" },
    expectText: "£350",
  },
  {
    slug: "the-wild-hare-bar",
    alias: "wild-hare-w25c",
    submit: "[data-wh-submit]",
    expectRecipient: "info@thewildharebar.com",
    phone: "tel:+442843722253",
    fields: { "#wh-notes": "Saturday afternoon after Slieve Donard climb" },
    expectText: "Gin Lane",
  },
  {
    slug: "aspire-newcastle",
    alias: "aspire-newcastle-w25d",
    submit: "[data-as-submit]",
    expectRecipient: "028 437 22377",
    expectHref: "tel:+442843722377",
    phone: "tel:+442843722377",
    fields: { "#as-notes": "Friday afternoon appointment plus gift voucher" },
    expectText: "£60",
  },
  {
    slug: "faith-donaldson-opticians",
    alias: "faith-donaldson-w25e",
    submit: "[data-fd-submit]",
    expectRecipient: "info@faithdonaldson.com",
    phone: "tel:+442841769393",
    fields: { "#fd-notes": "Wednesday late evening eye examination in Kilkeel" },
    expectText: "Wednesday",
  },
  {
    slug: "rockvale-equestrian",
    alias: "rockvale-equestrian-w25g",
    submit: "[data-re-submit]",
    expectRecipient: "rockvalefarm@hotmail.co.uk",
    phone: "tel:+442897563555",
    fields: { "#re-horse": "16.1hh mare looking for Calming Herbal Blend" },
    expectText: "Calming Herbal Blend",
  },
  {
    slug: "thereses-florist",
    alias: "thereses-florist-w25h",
    submit: "[data-tf-submit]",
    expectRecipient: "flowers@theresesflorists.co.uk",
    phone: "tel:+442830265486",
    fields: { "#tf-notes": "Pastel roses and eucalyptus for anniversary in Newry" },
    expectText: "£42",
  },
  {
    slug: "crockard-building-design",
    alias: "crockard-design-w25i",
    submit: "[data-cb-submit]",
    expectRecipient: "ian@cbdarchitecture.co.uk",
    phone: "tel:+442844831566",
    fields: { "#cb-site": "Rural County Down extension near Crossgar" },
    expectText: "Crossgar",
  },
  {
    slug: "fastyre-downpatrick",
    alias: "fastyre-downpatrick-w25j",
    submit: "[data-ft-submit]",
    expectRecipient: "enquiries@fastyre.co.uk",
    phone: "tel:+442844616556",
    fields: { "#ft-size": "225/45 R17 two front tyres" },
    expectText: "No appointment",
  },
  {
    slug: "quaypoint-locksmiths",
    alias: "quaypoint-locksmiths-w25k",
    submit: "[data-qp-submit]",
    expectRecipient: "028 3026 0002",
    expectHref: "tel:+442830260002",
    phone: "tel:+442830260002",
    fields: { "#qp-notes": "Spare remote car key at Monaghan Street" },
    expectText: "Monaghan Street",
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
  console.log(`Wave 25 E2E passed: ${cases.length * 2} routes verified.`);
} finally {
  await browser.close();
  localSrv?.server.close();
}
