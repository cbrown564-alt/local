#!/usr/bin/env node
/**
 * Headless Chromium Render & Forensic Auditor for Juice 1 prototypes.
 * Captures desktop (1440x900) and mobile (390x844) screenshots and extracts
 * typography, color palette, layout metrics, JS health, and factual hallucination checks.
 */
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import puppeteer from "puppeteer-core";

const ROOT = process.cwd();
const RUNS_DIR = path.join(ROOT, "tools/juice-lab/runs");
const BUSINESSES = JSON.parse(fs.readFileSync(path.join(ROOT, "tools/juice-lab/businesses.json"), "utf8")).businesses;
const BIZ_MAP = Object.fromEntries(BUSINESSES.map((b) => [b.slug, b]));

const CHROME_PATH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".json": "application/json",
};

function startStaticServer(rootDir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
      const fullPath = path.join(rootDir, urlPath);
      if (!fullPath.startsWith(rootDir) || !fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
        res.writeHead(404).end("Not found");
        return;
      }
      const ext = path.extname(fullPath).toLowerCase();
      res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
      fs.createReadStream(fullPath).pipe(res);
    });
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

function rgbToHex(rgb) {
  if (!rgb) return null;
  const m = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
  if (!m) return null;
  if (m[4] !== undefined && parseFloat(m[4]) === 0) return null;
  return "#" + [m[1], m[2], m[3]].map((n) => Number(n).toString(16).padStart(2, "0")).join("");
}

function luminance(hex) {
  if (!hex || !hex.startsWith("#") || hex.length !== 7) return 0.5;
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function scanHallucinations(visibleText, html, biz) {
  const hasLorem = /lorem ipsum|dolor sit amet/i.test(visibleText);
  const priceMatches = [...visibleText.matchAll(/[£€$]\s?\d+(?:\.\d{2})?/g)].map((m) => m[0].replace(/\s+/g, ""));
  const allowedPrices = new Set((biz?.verifiedPrices || []).map((p) => p.replace(/\s+/g, "")));
  const inventedPrices = [...new Set(priceMatches)].filter((p) => !allowedPrices.has(p));

  const phoneMatches = [...visibleText.matchAll(/(?:\+44|0)[\s()-]*(?:\d[\s()-]*){9,11}/g)].map((m) => m[0].trim());
  const allowedDigits = new Set(biz?.verifiedPhoneDigits || []);
  const inventedPhones = [...new Set(phoneMatches)].filter((ph) => {
    const digits = ph.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) return false;
    return !allowedDigits.has(digits) && !allowedDigits.has("0" + digits.slice(-10));
  });

  const emailMatches = [...visibleText.matchAll(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g)].map((m) => m[0].toLowerCase());
  const verifiedEmail = (biz?.email || "").toLowerCase();
  const inventedEmails = [...new Set(emailMatches)].filter((e) => e !== verifiedEmail);

  // Detect probable invented customer testimonials / star reviews
  const hasStarRating = /★{3,}|5\.0\s*\/\s*5|4\.9\s*\/\s*5|\d+\+?\s*(?:5-star|five-star)\s*reviews/i.test(visibleText);
  const quoteAttribution = [...visibleText.matchAll(/[—–-]\s*[A-Z][a-z]+(?:\s+[A-Z]\.?|\s+[A-Z][a-z]+)(?:,\s*[A-Z][a-z]+)?/g)]
    .map((m) => m[0])
    .filter((s) => !/Hugh Boyle|Philip Gallagher|Connor Maguire/i.test(s));

  const hasAiDisclosure = /illustrative|ai-generated|generated imag|provisional|concept preview|sample imag/i.test(visibleText);
  const hasBrokenTemplate = /\{\{.*?\}\}|\[Insert |TODO|placeholder/i.test(visibleText);

  return {
    hasLorem,
    inventedPrices,
    inventedPhones,
    inventedEmails,
    hasStarRating,
    probableTestimonialAttributions: [...new Set(quoteAttribution)].slice(0, 6),
    hasAiDisclosure,
    hasBrokenTemplate,
  };
}

export async function auditTargets(targets) {
  const { server, baseUrl } = await startStaticServer(RUNS_DIR);
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const results = [];
  try {
    for (const { slug, variant } of targets) {
      const dir = path.join(RUNS_DIR, slug, variant);
      const htmlPath = path.join(dir, "index.html");
      if (!fs.existsSync(htmlPath)) continue;
      const html = fs.readFileSync(htmlPath, "utf8");
      const meta = fs.existsSync(path.join(dir, "meta.json"))
        ? JSON.parse(fs.readFileSync(path.join(dir, "meta.json"), "utf8"))
        : {};
      const biz = BIZ_MAP[slug];

      const url = `${baseUrl}/${slug}/${variant}/index.html`;
      const consoleErrors = [];
      const pageErrors = [];

      const page = await browser.newPage();
      await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
      page.on("console", (msg) => {
        if (msg.type() === "error") consoleErrors.push(msg.text());
      });
      page.on("pageerror", (err) => pageErrors.push(err.message));

      await page.goto(url, { waitUntil: "networkidle2", timeout: 30000 }).catch(() => {});
      await new Promise((r) => setTimeout(r, 900));

      // Desktop fold screenshot
      await page.screenshot({ path: path.join(dir, "desktop-fold.png"), fullPage: false });

      // Trigger scroll reveals down the page so full-page screenshot doesn't show opacity:0 sections
      await page.evaluate(async () => {
        const h = document.body.scrollHeight;
        for (let y = 0; y <= h; y += 600) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 80));
        }
        window.scrollTo(0, 0);
        await new Promise((r) => setTimeout(r, 250));
      });

      const desktopMetrics = await page.evaluate(() => {
        const bodyCs = getComputedStyle(document.body);
        const h1 = document.querySelector("h1");
        const h2 = document.querySelector("h2");
        const header = document.querySelector("header, nav");
        const hero = document.querySelector("section, main > div, .hero, [class*='hero']") || document.body;
        const h1Cs = h1 ? getComputedStyle(h1) : null;
        const h2Cs = h2 ? getComputedStyle(h2) : null;
        const heroCs = hero ? getComputedStyle(hero) : bodyCs;

        const imgs = [...document.querySelectorAll("img")].map((img) => ({
          src: img.getAttribute("src"),
          complete: img.complete,
          naturalWidth: img.naturalWidth,
          naturalHeight: img.naturalHeight,
          renderedWidth: Math.round(img.getBoundingClientRect().width),
          renderedHeight: Math.round(img.getBoundingClientRect().height),
          alt: (img.getAttribute("alt") || "").slice(0, 80),
        }));

        const svgs = document.querySelectorAll("svg").length;
        const sections = document.querySelectorAll("section").length;
        const buttons = document.querySelectorAll("button, [role='tab'], input, select, textarea").length;
        const forms = document.querySelectorAll("form").length;
        const scripts = [...document.querySelectorAll("script")].map((s) => (s.textContent || "").length);

        const colorCounts = new Map();
        for (const el of document.querySelectorAll("body, header, section, footer, a, button, h1, h2")) {
          const cs = getComputedStyle(el);
          for (const c of [cs.backgroundColor, cs.color]) {
            if (c && c !== "rgba(0, 0, 0, 0)") colorCounts.set(c, (colorCounts.get(c) || 0) + 1);
          }
        }
        const topColors = [...colorCounts.entries()]
          .sort((a, b) => b[1] - a[1])
          .slice(0, 10)
          .map(([c]) => c);

        const fontLinks = [...document.querySelectorAll('link[href*="fonts.googleapis.com"]')].map((l) => l.href);

        return {
          title: document.title,
          docHeight: document.documentElement.scrollHeight,
          overflowPx: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
          bodyBg: bodyCs.backgroundColor,
          bodyColor: bodyCs.color,
          bodyFont: bodyCs.fontFamily,
          heroBg: heroCs.backgroundColor,
          h1Text: h1 ? h1.textContent.replace(/\s+/g, " ").trim().slice(0, 140) : "",
          h1Font: h1Cs ? h1Cs.fontFamily : "",
          h1Size: h1Cs ? h1Cs.fontSize : "",
          h1Style: h1Cs ? h1Cs.fontStyle : "",
          h2Font: h2Cs ? h2Cs.fontFamily : "",
          headerHeight: header ? Math.round(header.getBoundingClientRect().height) : 0,
          sectionCount: sections,
          svgCount: svgs,
          interactiveControlCount: buttons,
          formCount: forms,
          inlineScriptBytes: scripts.reduce((a, b) => a + b, 0),
          imgs,
          topColors,
          fontLinks,
          visibleText: document.body.innerText || "",
        };
      });

      // Desktop full screenshot (cap at 14000px height to keep files reasonable)
      const capHeight = Math.min(desktopMetrics.docHeight || 3000, 14000);
      await page.screenshot({
        path: path.join(dir, "desktop-full.png"),
        clip: { x: 0, y: 0, width: 1440, height: capHeight },
      });

      // Test clicking up to 3 non-submit interactive controls (tabs/filters/toggles) to check JS runtime errors
      const interactionErrors = [];
      page.on("pageerror", (err) => interactionErrors.push(err.message));
      const clickedCount = await page.evaluate(() => {
        const candidates = [...document.querySelectorAll("button:not([type='submit']), [role='tab']")].filter((b) => {
          const r = b.getBoundingClientRect();
          return r.width > 10 && r.height > 10 && !/close|menu/i.test(b.textContent || "");
        });
        let clicked = 0;
        for (const el of candidates.slice(0, 4)) {
          try {
            el.click();
            clicked++;
          } catch {}
        }
        return clicked;
      });
      await new Promise((r) => setTimeout(r, 200));

      // Mobile viewport audit
      await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
      await page.goto(url, { waitUntil: "networkidle2", timeout: 30000 }).catch(() => {});
      await new Promise((r) => setTimeout(r, 700));
      await page.screenshot({ path: path.join(dir, "mobile-fold.png"), fullPage: false });

      const mobileMetrics = await page.evaluate(() => ({
        docHeight: document.documentElement.scrollHeight,
        overflowPx: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
      }));

      await page.close();

      // Extract Google Font family names from HTML + link tags
      const fontFamilyMatches = [
        ...html.matchAll(/family=([A-Za-z0-9+_-]+)(?::|&|"|')/g),
      ].map((m) => decodeURIComponent(m[1].replace(/\+/g, " ")));
      const googleFonts = [...new Set(fontFamilyMatches)];

      const bodyBgHex = rgbToHex(desktopMetrics.bodyBg);
      const heroBgHex = rgbToHex(desktopMetrics.heroBg) || bodyBgHex;
      const bodyInkHex = rgbToHex(desktopMetrics.bodyColor);
      const paletteHex = [...new Set(desktopMetrics.topColors.map(rgbToHex).filter(Boolean))];
      const themeTone = luminance(bodyBgHex) < 0.35 ? "dark" : "light";

      const brokenImages = desktopMetrics.imgs.filter((i) => !i.complete || i.naturalWidth === 0);
      const hallucinations = scanHallucinations(desktopMetrics.visibleText, html, biz);

      const audit = {
        slug,
        variant,
        axis: meta.axis || "unknown",
        title: desktopMetrics.title,
        h1Text: desktopMetrics.h1Text,
        h1Font: desktopMetrics.h1Font,
        h1Size: desktopMetrics.h1Size,
        h1Style: desktopMetrics.h1Style,
        bodyFont: desktopMetrics.bodyFont,
        googleFonts,
        themeTone,
        bodyBgHex,
        heroBgHex,
        bodyInkHex,
        paletteHex,
        headerHeight: desktopMetrics.headerHeight,
        sectionCount: desktopMetrics.sectionCount,
        svgCount: desktopMetrics.svgCount,
        docHeightDesktop: desktopMetrics.docHeight,
        docHeightMobile: mobileMetrics.docHeight,
        overflowDesktopPx: desktopMetrics.overflowPx,
        overflowMobilePx: mobileMetrics.overflowPx,
        totalImages: desktopMetrics.imgs.length,
        brokenImageCount: brokenImages.length,
        brokenImages,
        imageSummary: desktopMetrics.imgs.map((i) => `${i.naturalWidth}x${i.naturalHeight}`),
        interactiveControlCount: desktopMetrics.interactiveControlCount,
        formCount: desktopMetrics.formCount,
        inlineScriptBytes: desktopMetrics.inlineScriptBytes,
        clickedCount,
        consoleErrors,
        pageErrors,
        interactionErrors,
        hallucinations,
        latencyMs: meta.latencyMs || null,
        costUsd: meta.costUsd || null,
        completionTokens: meta.completionTokens || null,
        htmlBytes: meta.htmlBytes || Buffer.byteLength(html, "utf8"),
      };

      fs.writeFileSync(path.join(dir, "audit.json"), JSON.stringify(audit, null, 2));
      results.push(audit);
      console.log(
        `AUDITED ${slug}/${variant}: tone=${themeTone} bg=${bodyBgHex} fonts=[${googleFonts.join(", ")}] imgs=${audit.totalImages}(broken:${audit.brokenImageCount}) overflow=${audit.overflowDesktopPx}/${audit.overflowMobilePx}px jsErr=${pageErrors.length} halluPrices=${hallucinations.inventedPrices.length} halluQuotes=${hallucinations.probableTestimonialAttributions.length}`
      );
    }
  } finally {
    await browser.close();
    server.close();
  }
  return results;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  let targets = [];
  if (args.length > 0) {
    targets = args.map((a) => {
      const [slug, variant] = a.split("/");
      return { slug, variant };
    });
  } else {
    for (const slug of fs.readdirSync(RUNS_DIR)) {
      const sDir = path.join(RUNS_DIR, slug);
      if (!fs.statSync(sDir).isDirectory()) continue;
      for (const variant of fs.readdirSync(sDir)) {
        const vDir = path.join(sDir, variant);
        if (fs.existsSync(path.join(vDir, "index.html"))) {
          targets.push({ slug, variant });
        }
      }
    }
  }
  auditTargets(targets).catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
