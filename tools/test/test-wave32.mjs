/** Run against an Astro preview or built dist/ of the production site. Exercises all 20
 * Wave 32 routes (/concepts/ at 390px and /for/ at 1280px). Uses local modal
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
    slug: "pheasants-hill-farm",
    alias: "pheasants-hill-w32a",
    submit: "[data-pf-submit]",
    expectRecipient: "info@pheasantshillfarm.com",
    phone: "tel:+442844617246",
    fields: { "#pf-notes": "Unaged low-histamine beef box for Friday farm collection" },
    expectText: "Friday farm collection",
  },
  {
    slug: "murdock-hardwood",
    alias: "murdock-hardwood-w32b",
    submit: "[data-mh-submit]",
    expectRecipient: "info@murdockhardwood.com",
    phone: "tel:+442830261011",
    fields: { "#mh-notes": "Brushed white oak herringbone floor for Newry renovation" },
    expectText: "Newry renovation",
  },
  {
    slug: "slievemoyle-cottages",
    alias: "slievemoyle-cottages-w32c",
    submit: "[data-sc-submit]",
    expectRecipient: "booking@slievemoylecottages.com",
    phone: null,
    fields: { "#sc-nights": "4", "#sc-notes": "Autumn walking break near Castle Ward" },
    expectText: "£560",
  },
  {
    slug: "aj-bistro",
    alias: "ajs-diner-w32d",
    submit: "[data-aj-submit]",
    expectRecipient: null,
    phone: "tel:+442844832657",
    fields: { "#aj-guests": "8", "#aj-notes": "Saturday lunch table for 8 in Crossgar" },
    expectText: "Saturday lunch table for 8",
  },
  {
    slug: "downpatrick-golf-centre",
    alias: "downpatrick-golf-w32e",
    submit: "[data-dg-submit]",
    expectRecipient: "downpatrickgolfcentre@gmail.com",
    phone: "tel:+447767844377",
    fields: { "#dg-notes": "Happy Hour basket and short-game practice" },
    expectText: "Happy Hour",
  },
  {
    slug: "down-arts-centre",
    alias: "down-arts-centre-w32f",
    submit: "[data-da-submit]",
    expectRecipient: "downartscentre@nmandd.org",
    phone: "tel:+443301374014",
    fields: { "#da-notes": "Wheelchair space and carer ticket for evening theatre" },
    expectText: "evening theatre",
  },
  {
    slug: "george-graham-and-sons",
    alias: "george-graham-w32g",
    submit: "[data-gg-submit]",
    expectRecipient: "info@georgegrahamandsons.co.uk",
    phone: "tel:+442841764242",
    fields: { "#gg-notes": "Free valuation for coastal bungalow near Annalong" },
    expectText: "Annalong",
  },
  {
    slug: "south-down-foot-clinic",
    alias: "south-down-foot-w32h",
    submit: "[data-sf-submit]",
    expectRecipient: "southdownfootclinic@gmail.com",
    phone: "tel:+442841258110",
    fields: { "#sf-notes": "Wednesday late clinic for Phits 3D orthotics gait scan" },
    expectText: "Phits 3D orthotics",
  },
  {
    slug: "cm-accident-repair",
    alias: "cm-accident-repair-w32i",
    submit: "[data-cm-submit]",
    expectRecipient: "cmrepair@hotmail.co.uk",
    phone: "tel:+442844811435",
    fields: { "#cm-notes": "Your Car Your Choice estimate for wing and bumper repair" },
    expectText: "wing and bumper repair",
  },
  {
    slug: "essence-health-store",
    alias: "essence-health-w32j",
    submit: "[data-eh-submit]",
    expectRecipient: "essencehealthstore@googlemail.com",
    phone: "tel:+442843723924",
    fields: { "#eh-notes": "Checking stock of Viridian and Optibac in Newcastle" },
    expectText: "Viridian",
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
  console.log(`Wave 32 E2E passed: ${cases.length * 2} routes verified.`);
} finally {
  await browser.close();
  localSrv?.server.close();
}
