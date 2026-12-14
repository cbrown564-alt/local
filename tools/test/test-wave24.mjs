/** Run against an Astro preview of the production build. Exercises all 20
 * Wave 24 routes (/concepts/ at 390px and /for/ at 1280px). Uses local modal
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
    slug: "seaview-guesthouse",
    alias: "seaview-guesthouse-w24a",
    submit: "[data-sv-submit]",
    expectRecipient: "bookings@seaviewguesthouseireland.com",
    phone: "tel:+442841739143",
    fields: { "#sv-nights": "3", "#sv-notes": "Late July Fiddler's Green weekend" },
    expectText: "Sauna Suite",
  },
  {
    slug: "quinns-bar-newcastle",
    alias: "quinns-bar-w24b",
    submit: "[data-qb-submit]",
    expectRecipient: "info@quinnsbarnewcastle.com",
    phone: "tel:+442843726400",
    fields: { "#qb-guests": "4", "#qb-notes": "Friday 7pm chowder & sirloin table" },
    expectText: "50% off",
  },
  {
    slug: "mourne-veterinary-clinic",
    alias: "mourne-vets-w24c",
    submit: "[data-mv-submit]",
    expectRecipient: "028 4176 2537",
    expectHref: "tel:+442841762537",
    phone: "tel:+442841762537",
    fields: { "#mv-notes": "Collie annual booster in Kilkeel" },
    expectText: "£42.50",
  },
  {
    slug: "whytes-of-crossgar",
    alias: "whytes-crossgar-w24d",
    submit: "[data-wc-submit]",
    expectRecipient: "whytesofcrossgar@gmail.com",
    phone: "tel:+442844832880",
    fields: { "#wc-notes": "Rauch Stuttgart sliding wardrobe for Downpatrick" },
    expectText: "£29.99",
  },
  {
    slug: "mayobridge-golf-club",
    alias: "mayobridge-golf-w24e",
    submit: "[data-mg-submit]",
    expectRecipient: "028 3085 0295",
    expectHref: "tel:+442830850295",
    phone: "tel:+442830850295",
    fields: { "#mg-players": "4", "#mg-buggies": "1", "#mg-notes": "Saturday fourball on Crossan Road" },
    expectText: "£105",
  },
  {
    slug: "mullan-gallagher-dental",
    alias: "mullan-gallagher-w24f",
    submit: "[data-mgd-submit]",
    expectRecipient: "reception@mullangallagher.com",
    phone: "tel:+442844612231",
    fields: { "#mgd-notes": "Wednesday evening private consultation" },
    expectText: "Wednesday evening",
  },
  {
    slug: "top-floor-art",
    alias: "top-floor-art-w24g",
    submit: "[data-tfa-submit]",
    expectRecipient: "info@topfloorart.co.uk",
    phone: "tel:+442897519266",
    fields: { "#tfa-notes": "Saturday afternoon visit to Emma Whitehead's studio" },
    expectText: "Emma Whitehead",
  },
  {
    slug: "bay-interiors",
    alias: "bay-interiors-w24h",
    submit: "[data-bi-submit]",
    expectRecipient: "info@bay-interiors.com",
    phone: "tel:+442841774074",
    fields: { "#bi-notes": "Custom Irish upholstery corner sofa in oatmeal linen" },
    expectText: "Custom Irish Upholstery",
  },
  {
    slug: "zen-orthodontics",
    alias: "zen-orthodontics-w24i",
    submit: "[data-zo-submit]",
    expectRecipient: "treatment@zenbraces.co.uk",
    phone: "tel:+442830252110",
    fields: { "#zo-notes": "Thursday evening Invisalign scan" },
    expectText: "£800 – £4,900",
  },
  {
    slug: "cherryhill-lodge",
    alias: "cherryhill-lodge-w24j",
    submit: "[data-ch-submit]",
    expectRecipient: "stay@cherryhill-lodge.com",
    phone: "tel:+442843724866",
    fields: { "#ch-nights": "3", "#ch-notes": "Royal County Down golf weekend" },
    expectText: "£360",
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
  console.log(`Wave 24 E2E passed: ${cases.length * 2} routes verified.`);
} finally {
  await browser.close();
  localSrv?.server.close();
}
