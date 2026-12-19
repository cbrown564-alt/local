#!/usr/bin/env node
/**
 * Juice 1 OpenRouter Experiment Runner
 * Calls juice/juice-1 via OpenRouter, downloads generated TryJuice assets locally,
 * and records complete metadata (tokens, cost, latency, assets, prompt).
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const ENV_PATH = path.join(ROOT, ".env");

function getApiKey() {
  if (process.env.OPENROUTER_API_KEY) return process.env.OPENROUTER_API_KEY.trim();
  const env = fs.readFileSync(ENV_PATH, "utf8");
  const m = env.match(/^OPENROUTER_API_KEY=(.+)$/m);
  if (!m) throw new Error("OPENROUTER_API_KEY not found in .env");
  return m[1].trim().replace(/^["']|["']$/g, "");
}

export function extractHtml(content) {
  if (!content) return "";
  const fence = content.match(/```(?:html)?\s*\n([\s\S]*?)```/i);
  if (fence && /<!doctype|<html|<style|<body/i.test(fence[1])) {
    return fence[1].trim();
  }
  const docIdx = content.search(/<!doctype\s+html|<html[\s>]/i);
  if (docIdx >= 0) {
    return content.slice(docIdx).replace(/```\s*$/, "").trim();
  }
  return content.trim();
}

function fileToDataUrl(filePath) {
  const buf = fs.readFileSync(filePath);
  const ext = path.extname(filePath).toLowerCase();
  const mime =
    ext === ".png" ? "image/png" :
    ext === ".webp" ? "image/webp" :
    ext === ".gif" ? "image/gif" : "image/jpeg";
  return `data:${mime};base64,${buf.toString("base64")}`;
}

export async function runJuice({
  slug,
  variant,
  axis,
  prompt,
  systemPrompt = null,
  referenceImages = [],
  temperature = undefined,
  outRoot = path.join(ROOT, "tools/juice-lab/runs"),
}) {
  const key = getApiKey();
  const outDir = path.join(outRoot, slug, variant);
  fs.mkdirSync(outDir, { recursive: true });
  const assetsDir = path.join(outDir, "assets");
  fs.mkdirSync(assetsDir, { recursive: true });

  const messages = [];
  if (systemPrompt) {
    messages.push({ role: "system", content: systemPrompt });
  }

  if (referenceImages.length > 0) {
    const parts = [{ type: "text", text: prompt }];
    for (const imgPath of referenceImages.slice(0, 4)) {
      parts.push({
        type: "image_url",
        image_url: { url: fileToDataUrl(imgPath) },
      });
    }
    messages.push({ role: "user", content: parts });
  } else {
    messages.push({ role: "user", content: prompt });
  }

  const body = {
    model: "juice/juice-1",
    messages,
  };
  if (temperature !== undefined) body.temperature = temperature;

  const t0 = Date.now();
  const resp = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "https://mournemade.co.uk",
      "X-Title": "Mourne Made Juice 1 Lab",
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(240000),
  });

  const rawJsonText = await resp.text();
  const latencyMs = Date.now() - t0;
  let data;
  try {
    data = JSON.parse(rawJsonText);
  } catch {
    throw new Error(`Non-JSON response (${resp.status}): ${rawJsonText.slice(0, 500)}`);
  }

  if (!resp.ok || data.error) {
    const errPath = path.join(outDir, "error.json");
    fs.writeFileSync(errPath, JSON.stringify({ status: resp.status, latencyMs, data }, null, 2));
    throw new Error(`OpenRouter error (${resp.status}): ${JSON.stringify(data.error || data).slice(0, 400)}`);
  }

  const choice = data.choices?.[0] || {};
  const rawContent = choice.message?.content || "";
  const html = extractHtml(rawContent);

  fs.writeFileSync(path.join(outDir, "raw.html"), html, "utf8");
  fs.writeFileSync(path.join(outDir, "raw-response.txt"), rawContent, "utf8");

  // Discover and localize all TryJuice / external generated image URLs
  const urlMatches = [...html.matchAll(/https:\/\/images\.tryjuice\.ai\/[^\s"'`<>)]+/g)].map((m) => m[0]);
  const uniqueUrls = [...new Set(urlMatches)];
  let localizedHtml = html;
  const downloadedAssets = [];

  for (let i = 0; i < uniqueUrls.length; i++) {
    const u = uniqueUrls[i];
    const cleanName = path.basename(new URL(u).pathname).replace(/[^a-zA-Z0-9._-]/g, "_") || `img-${i}.jpg`;
    const localName = `${i}-${cleanName}`;
    const localPath = path.join(assetsDir, localName);
    try {
      const imgResp = await fetch(u, { signal: AbortSignal.timeout(30000) });
      if (!imgResp.ok) throw new Error(`HTTP ${imgResp.status}`);
      const buf = Buffer.from(await imgResp.arrayBuffer());
      fs.writeFileSync(localPath, buf);
      localizedHtml = localizedHtml.split(u).join(`./assets/${localName}`);
      downloadedAssets.push({ url: u, local: `assets/${localName}`, bytes: buf.length, ok: true });
    } catch (e) {
      downloadedAssets.push({ url: u, local: null, bytes: 0, ok: false, error: e.message });
    }
  }

  // Also note any non-tryjuice external image URLs (e.g., unsplash, placehold, etc.)
  const otherImgUrls = [
    ...localizedHtml.matchAll(/(?:src=|url\()["']?(https?:\/\/(?!fonts\.|cdn\.|images\.tryjuice\.ai)[^"'\s)]+\.(?:jpg|jpeg|png|webp|svg|avif)[^"'\s)]*)/gi),
  ].map((m) => m[1]);

  fs.writeFileSync(path.join(outDir, "index.html"), localizedHtml, "utf8");

  const usage = data.usage || {};
  const promptTokens = usage.prompt_tokens || 0;
  const completionTokens = usage.completion_tokens || 0;
  const estimatedCost =
    typeof usage.cost === "number"
      ? usage.cost
      : promptTokens * 0.0000032 + completionTokens * 0.0000176;

  const meta = {
    slug,
    variant,
    axis,
    timestamp: new Date().toISOString(),
    model: data.model || "juice/juice-1",
    id: data.id || null,
    finishReason: choice.finish_reason || null,
    latencyMs,
    promptTokens,
    completionTokens,
    totalTokens: usage.total_tokens || promptTokens + completionTokens,
    costUsd: Number(estimatedCost.toFixed(5)),
    htmlBytes: Buffer.byteLength(html, "utf8"),
    tryjuiceImageCount: uniqueUrls.length,
    downloadedAssets,
    otherExternalImageUrls: [...new Set(otherImgUrls)],
    referenceImages: referenceImages.map((p) => path.relative(ROOT, p)),
    systemPrompt,
    prompt,
  };

  fs.writeFileSync(path.join(outDir, "meta.json"), JSON.stringify(meta, null, 2));
  return meta;
}

// CLI entrypoint if invoked directly
if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const getArg = (flag) => {
    const i = args.indexOf(flag);
    return i >= 0 ? args[i + 1] : null;
  };
  const slug = getArg("--slug");
  const variant = getArg("--variant") || "v1-baseline";
  const axis = getArg("--axis") || "baseline";
  const promptFile = getArg("--prompt-file");
  const refs = getArg("--refs") ? getArg("--refs").split(",").filter(Boolean) : [];
  if (!slug || !promptFile) {
    console.error("Usage: node run-juice.mjs --slug <slug> --variant <v> --prompt-file <file> [--axis <axis>] [--refs a.png,b.png]");
    process.exit(1);
  }
  const prompt = fs.readFileSync(promptFile, "utf8");
  runJuice({ slug, variant, axis, prompt, referenceImages: refs })
    .then((m) => console.log(JSON.stringify({ slug: m.slug, variant: m.variant, latencyMs: m.latencyMs, costUsd: m.costUsd, tokens: m.completionTokens, imgs: m.tryjuiceImageCount, finish: m.finishReason })))
    .catch((e) => {
      console.error(e);
      process.exit(1);
    });
}
