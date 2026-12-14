/** Run against an Astro preview of the production build. Exercises all 20
 * Wave 23 routes (/concepts/ at 390px and /for/ at 1280px). Uses local modal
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
    slug: "the-mourne-lodge",
    alias: "mourne-lodge-w23a",
    submit: "[data-ml-submit]",
    expectRecipient: "info@themournelodge.com",
    phone: "tel:+442841765859",
    fields: { "#ml-nights": "2", "#ml-guests": "2", "#ml-notes": "Silent Valley ridge hike" },
    expectText: "£260",
  },
  {
    slug: "the-anchor-bar",
    alias: "anchor-bar-w23b",
    submit: "[data-ab-submit]",
    expectRecipient: "info@anchorbar.co.uk",
    phone: "tel:+442843723344",
    fields: { "#ab-guests": "10", "#ab-notes": "Saturday evening Lighthouse table" },
    expectText: "£100",
  },
  {
    slug: "pine-tree-hollow-glamping",
    alias: "pine-tree-hollow-w23c",
    submit: "[data-pt-submit]",
    expectRecipient: "hello@pinetreehollowglamping.com",
    phone: "tel:+447437938176",
    fields: { "#pt-nights": "2", "#pt-dogs": "1", "#pt-logs": "1", "#pt-notes": "Family weekend under the Scots pines" },
    expectText: "£190",
  },
  {
    slug: "the-galley-annalong",
    alias: "the-galley-w23d",
    submit: "[data-gl-submit]",
    expectRecipient: "fishnchips@thegalleyannalong.co.uk",
    phone: "tel:+442843767253",
    fields: { "#gl-guests": "4", "#gl-notes": "Fresh dressed crab and haddock supper" },
    expectText: "dressed crab",
  },
  {
    slug: "newry-veterinary-centre",
    alias: "newry-vets-w23e",
    submit: "[data-nv-submit]",
    expectRecipient: "028 3026 2266",
    expectHref: "tel:+442830262266",
    phone: "tel:+442830262266",
    fields: { "#nv-notes": "Annual vaccination and dental check" },
    expectText: "dental check",
  },
  {
    slug: "lecale-clinic",
    alias: "lecale-clinic-w23f",
    submit: "[data-lc-submit]",
    expectRecipient: "info@lecale.clinic",
    phone: "tel:+442844612737",
    fields: { "#lc-notes": "Wednesday late clinic consultation" },
    expectText: "Wednesday late clinic",
  },
  {
    slug: "ashfield-golf-club",
    alias: "ashfield-golf-w23g",
    submit: "[data-ag-submit]",
    expectRecipient: "ashfieldgolfclub@gmail.com",
    phone: "tel:+442830868180",
    fields: { "#ag-players": "4", "#ag-notes": "Thursday morning fourball on Failte" },
    expectText: "£80",
  },
  {
    slug: "mccoubreys-ballynahinch",
    alias: "mccoubreys-w23h",
    submit: "[data-mc-submit]",
    expectRecipient: "sales@mccoubreys.co.uk",
    phone: "tel:+442897562443",
    fields: { "#mc-notes": "Bosch washing machine freestanding delivery to Saintfield" },
    expectText: "£40",
  },
  {
    slug: "hanratty-jewellers",
    alias: "hanratty-jewellers-w23i",
    submit: "[data-hj-submit]",
    expectRecipient: "info@hanrattyjewellers.com",
    phone: "tel:+442830868188",
    fields: { "#hj-notes": "Claddagh ring sizing and Citizen strap fitting" },
    expectText: "Claddagh ring",
  },
  {
    slug: "cranfield-caravan-park",
    alias: "cranfield-caravan-w23j",
    submit: "[data-cc-submit]",
    expectRecipient: "info@cranfieldcaravanpark.com",
    phone: "tel:+442841762572",
    fields: { "#cc-nights": "3", "#cc-notes": "Front row pitch facing Haulbowline Lighthouse" },
    expectText: "£132",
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
  console.log(`Wave 23 E2E passed: ${cases.length * 2} routes verified.`);
} finally {
  await browser.close();
  localSrv?.server.close();
}
