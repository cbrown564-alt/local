#!/usr/bin/env node
/**
 * Local comparison studio server for BOTH:
 *  - /         : Wave 37 Juice 1 multi-iteration lab (24 prototypes)
 *  - /library  : 15-Business Existing Mourne Made vs Juice 1 Reference Library
 * Run: node tools/juice-lab/server.mjs [--port 4388]
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const LAB_DIR = path.join(ROOT, "tools/juice-lab");
const RUNS_DIR = path.join(LAB_DIR, "runs");
const REFS_DIR = path.join(LAB_DIR, "refs");
const LIB_DIR = path.join(LAB_DIR, "library");
const LIB_REFS_DIR = path.join(LAB_DIR, "library-refs");
const PUBLIC_OG_DIR = path.join(ROOT, "public/media/og");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
};

function buildSummary() {
  const bizData = JSON.parse(fs.readFileSync(path.join(LAB_DIR, "businesses.json"), "utf8"));
  const runsBySlug = {};
  if (fs.existsSync(RUNS_DIR)) {
    for (const slug of fs.readdirSync(RUNS_DIR).sort()) {
      const sDir = path.join(RUNS_DIR, slug);
      if (!fs.statSync(sDir).isDirectory()) continue;
      runsBySlug[slug] = [];
      for (const variant of fs.readdirSync(sDir).sort()) {
        const vDir = path.join(sDir, variant);
        if (!fs.existsSync(path.join(vDir, "index.html"))) continue;
        const meta = fs.existsSync(path.join(vDir, "meta.json"))
          ? JSON.parse(fs.readFileSync(path.join(vDir, "meta.json"), "utf8"))
          : {};
        const audit = fs.existsSync(path.join(vDir, "audit.json"))
          ? JSON.parse(fs.readFileSync(path.join(vDir, "audit.json"), "utf8"))
          : {};
        runsBySlug[slug].push({
          slug,
          variant,
          axis: meta.axis || audit.axis || "unknown",
          url: `/runs/${slug}/${variant}/index.html`,
          desktopFold: fs.existsSync(path.join(vDir, "desktop-fold.png")) ? `/runs/${slug}/${variant}/desktop-fold.png` : null,
          desktopFull: fs.existsSync(path.join(vDir, "desktop-full.png")) ? `/runs/${slug}/${variant}/desktop-full.png` : null,
          mobileFold: fs.existsSync(path.join(vDir, "mobile-fold.png")) ? `/runs/${slug}/${variant}/mobile-fold.png` : null,
          meta: {
            timestamp: meta.timestamp,
            model: meta.model,
            finishReason: meta.finishReason,
            latencyMs: meta.latencyMs,
            promptTokens: meta.promptTokens,
            completionTokens: meta.completionTokens,
            costUsd: meta.costUsd,
            htmlBytes: meta.htmlBytes,
            tryjuiceImageCount: meta.tryjuiceImageCount,
            referenceImages: meta.referenceImages || [],
            prompt: meta.prompt || "",
          },
          audit,
        });
      }
    }
  }
  return {
    wave: bizData.wave,
    date: bizData.date,
    businesses: bizData.businesses.map((b) => ({
      ...b,
      runs: runsBySlug[b.slug] || [],
    })),
  };
}

function buildLibrarySummary() {
  const libPath = path.join(LAB_DIR, "library-15.json");
  if (!fs.existsSync(libPath)) return { businesses: [] };
  const lib = JSON.parse(fs.readFileSync(libPath, "utf8"));
  return {
    name: lib.name,
    date: lib.date,
    businesses: lib.businesses.map((b) => {
      const jDir = path.join(LIB_DIR, b.slug, "juice");
      const hasJuice = fs.existsSync(path.join(jDir, "index.html"));
      const meta = fs.existsSync(path.join(jDir, "meta.json"))
        ? JSON.parse(fs.readFileSync(path.join(jDir, "meta.json"), "utf8"))
        : null;
      const audit = fs.existsSync(path.join(jDir, "audit.json"))
        ? JSON.parse(fs.readFileSync(path.join(jDir, "audit.json"), "utf8"))
        : null;
      const liveRefFile = b.liveRef ? path.basename(b.liveRef) : null;
      return {
        ...b,
        existingOgUrl: fs.existsSync(path.join(PUBLIC_OG_DIR, `${b.slug}.jpg`)) ? `/og/${b.slug}.jpg` : null,
        liveRefUrl: liveRefFile && fs.existsSync(path.join(LIB_REFS_DIR, liveRefFile)) ? `/library-refs/${liveRefFile}` : null,
        juice: hasJuice
          ? {
              url: `/library-runs/${b.slug}/juice/index.html`,
              desktopFold: fs.existsSync(path.join(jDir, "desktop-fold.jpg")) ? `/library-runs/${b.slug}/juice/desktop-fold.jpg` : null,
              desktopFull: fs.existsSync(path.join(jDir, "desktop-full.jpg")) ? `/library-runs/${b.slug}/juice/desktop-full.jpg` : null,
              mobileFold: fs.existsSync(path.join(jDir, "mobile-fold.jpg")) ? `/library-runs/${b.slug}/juice/mobile-fold.jpg` : null,
              meta: meta ? { costUsd: meta.costUsd, latencyMs: meta.latencyMs, tryjuiceImageCount: meta.tryjuiceImageCount, prompt: meta.prompt } : null,
              audit,
            }
          : null,
      };
    }),
  };
}

function serveFile(res, baseDir, relPath) {
  const target = path.join(baseDir, relPath);
  if (!target.startsWith(baseDir) || !fs.existsSync(target) || fs.statSync(target).isDirectory()) {
    res.writeHead(404).end("Not found");
    return;
  }
  const ext = path.extname(target).toLowerCase();
  res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
  fs.createReadStream(target).pipe(res);
}

const portArgIdx = process.argv.indexOf("--port");
const PORT = portArgIdx >= 0 ? Number(process.argv[portArgIdx + 1]) : 4388;

const server = http.createServer((req, res) => {
  const u = new URL(req.url, `http://127.0.0.1:${PORT}`);
  const p = decodeURIComponent(u.pathname);
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Robots-Tag", "noindex");

  if (p === "/" || p === "/index.html") return serveFile(res, LAB_DIR, "studio.html");
  if (p === "/library" || p === "/library/") return serveFile(res, LAB_DIR, "library.html");

  if (p === "/api/summary") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    return res.end(JSON.stringify(buildSummary()));
  }
  if (p === "/api/library") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    return res.end(JSON.stringify(buildLibrarySummary()));
  }

  if (p.startsWith("/runs/")) return serveFile(res, RUNS_DIR, p.slice("/runs/".length));
  if (p.startsWith("/refs/")) return serveFile(res, REFS_DIR, p.slice("/refs/".length));
  if (p.startsWith("/library-runs/")) return serveFile(res, LIB_DIR, p.slice("/library-runs/".length));
  if (p.startsWith("/library-refs/")) return serveFile(res, LIB_REFS_DIR, p.slice("/library-refs/".length));
  if (p.startsWith("/og/")) return serveFile(res, PUBLIC_OG_DIR, p.slice("/og/".length));

  res.writeHead(404).end("Not found");
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Juice 1 Studio:  http://127.0.0.1:${PORT}/`);
  console.log(`15-Site Library: http://127.0.0.1:${PORT}/library`);
});
