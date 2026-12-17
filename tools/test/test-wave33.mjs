/** Run against an Astro preview or built dist/ of the production site. Exercises all 20
 * Wave 33 routes (/concepts/ at 390px and /for/ at 1280px). Uses local modal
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
    slug: "woodgrange-tree-nursery",
    alias: "woodgrange-trees-w33a",
    submit: "[data-wt-submit]",
    expectRecipient: "enquiries@woodgrangetreenursery.co.uk",
    phone: "tel:+442844839348",
    fields: { "#wt-notes": "45L Kerry Pippin apple tree with full Downpatrick planting" },
    expectText: "Kerry Pippin",
  },
  {
    slug: "brolly-aluminium-finishing",
    alias: "brolly-aluminium-w33b",
    submit: "[data-ba-submit]",
    expectRecipient: "bafltd@live.co.uk",
    phone: "tel:+447878941177",
    fields: { "#ba-notes": "6082-T6 aerospace brackets requiring SurTec 650 chromate film" },
    expectText: "SurTec 650",
  },
  {
    slug: "the-carriage-house-dundrum",
    alias: "carriage-house-w33c",
    submit: "[data-ch-submit]",
    expectRecipient: "inbox@carriagehousedundrum.com",
    phone: "tel:+447793744635",
    fields: { "#ch-nights": "3", "#ch-notes": "Coastal walking break near Murlough Bay" },
    expectText: "£450",
  },
  {
    slug: "seasons-coffee-studio",
    alias: "seasons-coffee-w33d",
    submit: "[data-sc-submit]",
    expectRecipient: "info@seasonscoffeestudio.com",
    phone: null,
    fields: { "#sc-notes": "Accessible ground-floor yoga and breathwork enquiry on Hill Street" },
    expectText: "Hill Street",
  },
  {
    slug: "narrow-water-equestrian",
    alias: "narrow-water-stud-w33e",
    submit: "[data-nw-submit]",
    expectRecipient: "boydequestrian@gmail.com",
    phone: "tel:+447815653599",
    fields: { "#nw-notes": "Forest hack across the 500-acre estate near Warrenpoint" },
    expectText: "500-acre estate",
  },
  {
    slug: "patron-arts",
    alias: "patron-arts-w33f",
    submit: "[data-pa-submit]",
    expectRecipient: "bruno@patronarts.co.uk",
    phone: "tel:+447411369486",
    fields: { "#pa-notes": "Oil portrait from family archive photo and frame restoration" },
    expectText: "frame restoration",
  },
  {
    slug: "peter-bowles-solicitors",
    alias: "peter-bowles-law-w33g",
    submit: "[data-pb-submit]",
    expectRecipient: "info@bowles-law.com",
    phone: "tel:+442897512722",
    fields: { "#pb-notes": "Residential conveyancing purchase on Main Street Saintfield" },
    expectText: "Main Street Saintfield",
  },
  {
    slug: "clanrye-veterinary-clinic",
    alias: "clanrye-vets-w33h",
    submit: "[data-cv-submit]",
    expectRecipient: "clanryevets@hotmail.com",
    phone: "tel:+442830262820",
    fields: { "#cv-notes": "Annual vaccination and dental check at Newry clinic" },
    expectText: "Newry clinic",
  },
  {
    slug: "wilfred-patterson-auto-electrics",
    alias: "patterson-electrics-w33i",
    submit: "[data-wp-submit]",
    expectRecipient: "wilfiepatterson@gmail.com",
    phone: "tel:+442844830305",
    fields: { "#wp-notes": "Alternator charging check and MOT prep for Thursday late night" },
    expectText: "Thursday late night",
  },
  {
    slug: "mccabe-fine-furnishings",
    alias: "mccabe-furnishings-w33j",
    submit: "[data-mf-submit]",
    expectRecipient: "info@mccabesfurniture.com",
    phone: "tel:+442830262695",
    fields: { "#mf-notes": "Connemara bespoke sofa fabric appointment on Downshire Road" },
    expectText: "Downshire Road",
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
  console.log(`Wave 33 E2E passed: ${cases.length * 2} routes verified.`);
} finally {
  await browser.close();
  localSrv?.server.close();
}
