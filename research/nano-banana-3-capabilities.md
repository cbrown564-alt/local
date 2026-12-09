# Nano Banana 3 (`gemini-nano-banana-3`) — Capabilities, Live API Verification & Web Playground Architecture

*Researched and empirically verified against the live Gemini API (`models/gemini-nano-banana-3`) on 9 December 2026.*

## 1. What Nano Banana 3 Is

**Nano Banana 3** (`models/gemini-nano-banana-3`) is Google DeepMind's December 2026 flagship multimodal image generation, editing, and dense visual perception model. Unlike flat-raster text-to-image generators, it combines generative synthesis with production design controls and zero-shot dense computer vision in a single model:

1. **Native 4-channel RGBA transparency** — generates true alpha-channel PNG cutouts with crisp anti-aliased edges and clean interior holes (zero painted checkerboard, zero white matte fringe).
2. **Promptable Dense Visual Perception** — ingests an RGB scene and outputs pixel-aligned **camera-space 3D surface normal maps** (`#8080FF` neutral) and **continuous depth maps** without external CV models (MiDaS/DepthAnything/Marigold).
3. **Pixel-Locked Multi-Turn & Regional HEX Editing** — accepts a generated base plate and modifies only a targeted surface, lighting state, or exact **HEX color code** while preserving camera geometry, reflections, and surrounding pixels with near-zero drift.
4. **Layered SVG Output (`task: "SVG_LAYERING"`)** — outputs a structured `image/svg+xml` payload alongside a flattened `image/png` preview in a single call.
5. **High-Resolution Generation & Upscaling (`task: "UPSCALE"`)** — supports `1K`, `2K`, `4K` (and upscaling up to `8K` in supported tiers), with embedded SynthID and C2PA provenance credentials.

## 2. Live API Verification Results (9 December 2026)

Every capability used in Wave 11 was empirically probed against `generativelanguage.googleapis.com/v1beta/models/gemini-nano-banana-3:generateContent` using the workspace `GEMINI_API_KEY` before building:

| Capability | Exact Verified Request Parameters | Live Result | Notes & Guardrails |
|---|---|---|---|
| **Native RGBA Transparency** | `generationConfig.responseModalities: ["IMAGE"]`, `imageConfig: { aspectRatio, imageSize: "1K"|"2K", background: "transparent" }` | **HTTP 200** — `image/png`, `ch=4`, `42.9%` pure `alpha=0`, `0.3%` anti-aliased edge | Clean interior hole cutout (verified on Mourne granite millstone). Note: `background` is supported on `generateContent` `imageConfig`, NOT on `/v1beta/interactions` `image_config`. |
| **Camera-Space 3D Surface Normal Map** | Multi-part input (`inlineData` base plate + prompt requesting pixel-aligned camera-space RGB normal map, `#8080FF` flat) | **HTTP 200** — pixel-aligned RGB normal map | Captured stone clefts, mortar recesses, bronze plaque bevels, raised serif lettering, and dome rivets with exact alignment to base plate. |
| **Continuous Grayscale Depth Map** | Multi-part input (`inlineData` base plate + prompt requesting pixel-aligned white-near / black-far grayscale depth map) | **HTTP 200** — pixel-aligned grayscale depth map | Smooth continuous foreground-to-recessed depth gradients suitable for WebGL 2.5D displacement and depth-of-field rack-focus shaders. |
| **HEX-Locked Regional Edit** | Multi-part input (`inlineData` base plate + prompt locking surrounds and naming exact `#RRGGBB` target finish) | **HTTP 200** — pixel-identical surrounding stonework, only target plaque shifted to `#2E5A4C` | Physically consistent specular sheen and edge shadows preserved without camera or texture drift. |
| **Layered SVG (`SVG_LAYERING`)** | `imageConfig: { aspectRatio, imageSize: "1K"|"2K", task: "SVG_LAYERING" }` | **HTTP 200** — returns both `image/svg+xml` and `image/png` parts | Enum value must be uppercase `SVG_LAYERING`. Lowercase `svg_layers` or `DECOMPOSE` return HTTP 400. |
| **Upscaling (`UPSCALE`)** | `imageConfig: { imageSize: "4K", task: "UPSCALE" }` + input image | Valid enum (`aspectRatio` must be omitted) | Preserves input image aspect ratio automatically. |

## 3. What Nano Banana 3 Is Uniquely Good At for Local Business Websites

Traditional static AI photos look interchangeable and sit trapped inside rectangular `<img>` boxes. Nano Banana 3 unlocks six genuinely useful interactive web craft patterns that directly serve real local trades:

1. **Tactile Materiality via WebGL Normal Relighting** — Stonemasons, jewellers, ceramics, metalwork, and seafood producers rely on surface texture and sheen. Pairing a base plate with a Nano Banana 3 **3D surface normal map** lets visitors sweep directional light across carved stone or shellfish shells at 60fps in WebGL.
2. **True Optical Depth without 3D Modelling** — Outdoor venues, landscapes, and interiors earn real depth when paired with a Nano Banana 3 **grayscale depth map**, enabling subtle 2.5D camera parallax and clickable optical rack-focus across foreground, midground, and Mourne horizon planes.
3. **Zero-Drift State & Lighting Scrubbers** — Lighting showrooms, stove specialists, hospitality venues, and twilight retreats can show exact **daylight ↔ warm evening** or **unlit ↔ roaring hearth** transitions using Nano Banana 3 multi-turn geometry-locked edits.
4. **In-Place HEX Finish Configurators** — Bathroom studios, kitchen makers, and stove showrooms can let homeowners switch exact brand **HEX finishes** on the same architectural photograph with zero reflection or perspective jump.
5. **Box-Free Editorial Cutout Workbenches** — Farm shops, delis, florists, and makers can float **native 4-channel RGBA cutouts** directly on linen or stone page grounds with real contour `drop-shadow()` filters, powering interactive basket/hamper/cut builders.
6. **Multi-Plane 2.5D Depth-Interleaved Typography + Layered Vector Diagrams** — Heritage venues and retreats can sandwich monumental display headlines *behind* native-alpha foreground planes (`ParallaxHero`) and pair them with `SVG_LAYERING` route/diagram plates.

## 4. Accessibility & Performance Contract

Every Nano Banana 3 WebGL/layered surface in Wave 11 follows Mourne Made's sensory contract:
- All interactive canvases are decorative/progressive enhancements over semantic DOM content, with static `<img>` fallbacks.
- Under `prefers-reduced-motion: reduce`, WebGL shaders render a single designed settled lit frame (zero continuous RAF loop), and multi-plane parallax collapses cleanly to a crisp framed composition.
- Generated assets are converted via `sharp` into lightweight WebP (preserving 4-channel RGBA alpha where transparent) so mobile transfer stays fast.
- Every generated file is logged in `research/image-provenance.md` and visibly disclosed in both `ConceptLayout` `bannerNote` and on-page captions.


## 5. Wave 11 Field Verdict — Keep vs. Cut for Real Client Sites

After shipping and reviewing all 10 live concepts in Chrome (9 December 2026), we sorted Nano Banana 3's capabilities by genuine customer value rather than technical novelty:

### Keep as Standard Studio Patterns
1. **Pixel-Locked Multi-Turn Lighting, State & HEX Finish Configurators (`StateMorphStage`)** — *JR Lighting*, *AJ Elite Bathrooms*, *Woodstoves Ireland*, *S. McConnell & Sons*, *Willowtree Retreats*. Directly answers real customer buying decisions (`5000K → 2200K`, `#4E6256` Sage ↔ `#9E543E` Terracotta, Split-Faced ↔ Bush-Hammered ↔ Honed granite, Dawn ↔ Twilight) with zero geometry drift, tiny WebP payloads, and zero WebGL overhead.
2. **Box-Free Native 4-Channel RGBA Cutout Workbenches (`background: "transparent"`)** — *Millbank Farm Shop*, *Clark Hill Farm Shop*, *Kilhorne Bay Seafoods*. Breaks the rectangular card grid with clean contour `drop-shadow()` specimens directly powering basket/box/trade-grade builders.
3. **Interactive Inline `SVG_LAYERING` Diagrams** — *Downpatrick & County Down Railway*. Nano Banana 3 generates clean semantic `<g>` groups (`stop-inch-abbey`, `stop-downpatrick`, `stop-magnus-viking`) and live `<text>`. Always extract the embedded `<image href="data:image/jpeg;base64,...">` wash into a separate ~15 KB WebP (`625 KB → 24 KB` total) and inline the SVG so users click directly on diagram nodes.

### Use Sparingly (Flagship Destination Venues Only)
4. **3-Plane Native-Alpha 2.5D Parallax (`ParallaxHero`)** — Works memorably on heritage/destination venues where atmosphere is the product (*Downpatrick Railway*, *Montalto Estate*). Avoid where foreground edge elements look silhouetted against photographic planes or where a `195svh` scroll delays practical booking tasks (pruned from *Willowtree Retreats* in favour of leading with the Dawn ↔ Twilight deck morph).

### Avoid on Client Sites (Tech-Demo Decoration)
5. **WebGL 3D Surface Normal Relighting (`NormalRelightStage`)** — Impressive CV maps, poor customer UX. Sweeping a flashlight over raw shellfish (*Kilhorne Bay*) is pure gimmick; relighting baked-shadow granite in WebGL is inferior to true pixel-locked multi-turn finish/lighting plates; `"Peek 3D Normal Map"` buttons leak developer chrome into guest pages.
6. **WebGL Depth-Map Displacement & Rack-Focus (`DepthStage`)** — Single-layer UV warping smears thin edges (bike spokes), clickable bokeh stops don't help anyone book an activity or order beef, and `"Peek Depth Map"` breaks business voice. Pruned from Wave 11.
