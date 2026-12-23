/** Run against an Astro preview or built dist/ of the production site. Exercises all 20
 * Wave 40 routes (/concepts/ at 390px and /for/ at 1280px). Uses local modal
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
    slug: "mourne-hydraulics",
    alias: "mourne-hydraulics-w40a",
    submit: "[data-mh-submit]",
    expectRecipient: "aaron@mournehydraulics.com",
    phone: "tel:+442830851152",
    fields: { "#mh-notes": "1/2 inch two-wire assembly crimped with BSPP swivel ends" },
    expectText: "Mayobridge",
  },
  {
    slug: "oakleigh-house",
    alias: "oakleigh-house-w40b",
    submit: "[data-oh-submit]",
    expectRecipient: "oakleighenquiries@gmail.com",
    phone: "tel:+442843726816",
    fields: { "#oh-nights": "3", "#oh-notes": "Two cyclists arriving Friday near Tollymore" },
    expectText: "3 nights",
  },
  {
    slug: "molloys-fish-and-chips",
    alias: "molloys-fish-w40c",
    submit: "[data-mf-submit]",
    expectRecipient: "Molloysfishandchips@gmail.com",
    phone: "tel:+442844615555",
    fields: { "#mf-notes": "Two Fish Suppers and a Chicken Fillet Burger for Friday 6pm" },
    expectText: "Downpatrick",
  },
  {
    slug: "predator-combat-games",
    alias: "predator-combat-w40d",
    submit: "[data-pc-submit]",
    expectRecipient: "info@predator-combat.com",
    phone: "tel:+442897565651",
    fields: { "#pc-track": "rental", "#pc-players": "4", "#pc-boots": "2", "#pc-notes": "Saturday woodland game day" },
    expectText: "£210",
  },
  {
    slug: "ark-community-gardens",
    alias: "ark-gardens-w40e",
    submit: "[data-ark-submit]",
    expectRecipient: "info@arkcommunitygardens.org",
    phone: "tel:+442843218118",
    fields: { "#ark-notes": "Weekly raised-bed growing and woodworking volunteering" },
    expectText: "Corrigs Road",
  },
  {
    slug: "gullion-loss-assessors",
    alias: "gullion-assessors-w40f",
    submit: "[data-gl-submit]",
    expectRecipient: "info@gullionltd.com",
    phone: "tel:+442830828838",
    fields: { "#gl-notes": "Escape of water survey request in South Down" },
    expectText: "Forkhill",
  },
  {
    slug: "fifteen-dental-downpatrick",
    alias: "fifteen-dental-w40g",
    submit: "[data-fd-submit]",
    expectRecipient: "downpatrick@15dental.com",
    phone: "tel:+442844615845",
    fields: { "#fd-notes": "Wednesday late evening check-up and take-home whitening" },
    expectText: "15 Irish Street",
  },
  {
    slug: "alexandrias-baby-boutique",
    alias: "alexandrias-baby-w40h",
    submit: "[data-ab-submit]",
    expectRecipient: "info@alexandriasbabyboutique.com",
    phone: "tel:+447715586199",
    fields: { "#ab-notes": "Quiet autism-friendly Communion dress appointment" },
    expectText: "Bessbrook",
  },
  {
    slug: "newage-electrical",
    alias: "newage-electrical-w40i",
    submit: "[data-na-submit]",
    expectRecipient: "enquiries@newage-electrical.com",
    phone: "tel:+442830250022",
    fields: { "#na-notes": "Kitchen renovation multibuy quote with Quooker tap" },
    expectText: "Old Warrenpoint Road",
  },
  {
    slug: "vallymore-joinery",
    alias: "vallymore-joinery-w40j",
    submit: "[data-vm-submit]",
    expectRecipient: "info@vallymore.com",
    phone: "tel:+442843768996",
    fields: { "#vm-notes": "24-house first and second fix joinery tender in County Down" },
    expectText: "Annalong",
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
      const dockCount = await page.$$eval(".mm-mobile-dock", (d) => d.length);
      assert.equal(dockCount, 1, `${route} expected one mobile dock, got ${dockCount}`);
      if (width < 600) {
        await page.evaluate(() => {
          const hero = document.querySelector("main > section:first-child");
          window.scrollTo({ top: hero.getBoundingClientRect().bottom + window.scrollY + 40, behavior: "instant" });
        });
        await page.waitForSelector(".mm-mobile-dock.is-visible", { timeout: 4000 });
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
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
  console.log(`Wave 40 E2E passed: ${cases.length * 2} routes verified.`);
} finally {
  await browser.close();
  localSrv?.server.close();
}
