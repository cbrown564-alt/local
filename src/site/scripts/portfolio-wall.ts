/* The portfolio wall (/portfolio/).

   Every site is a real link in the DOM, in the order it was built. This
   module only arranges them: it gives each tile a position for the chosen
   lens (courses of a wall by date, columns of towns by region, towers by
   trade), moves a camera over the result, and opens a viewer on a tile.

   Nothing here carries meaning the markup lacks. With scripting off the same
   list is a plain grid of links; under reduced motion every arrangement is
   set in place without the build-up, the glide or the idle highlight. */

type Lens = "date" | "place" | "trade";

interface Site {
  index: number;
  el: HTMLElement;
  link: HTMLAnchorElement;
  slug: string;
  name: string;
  line: string;
  town: string;
  place: string;
  trade: string;
  month: string;
  card: string;
}

interface Label {
  kind: "slot" | "above" | "below" | "region";
  title: string;
  count: number;
  x: number;
  y: number;
}

interface Bounds {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

interface Arrangement {
  positions: Array<[number, number]>;
  labels: Label[];
  order: number[];
  bounds: Bounds;
}

interface Camera {
  x: number;
  y: number;
  z: number;
}

const TILE_W = 240;
const TILE_H = 135;
const GAP = 12;
const STEP_X = TILE_W + GAP;
const STEP_Y = TILE_H + GAP;
const MAX_ZOOM = 1.8;
const NARROW = 720;

const root = document.querySelector<HTMLElement>("[data-portfolio]");
if (root) start(root);

function start(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>("[data-stage]")!;
  const world = root.querySelector<HTMLElement>("[data-world]")!;
  const labelLayer = root.querySelector<HTMLElement>("[data-labels]")!;
  const caption = root.querySelector<HTMLElement>("[data-caption]")!;
  const countEl = root.querySelector<HTMLElement>(".pf-count")!;
  const hint = root.querySelector<HTMLElement>("[data-hint]");
  const regions = JSON.parse(root.dataset.regions ?? "[]") as Array<{ name: string; places: string[] }>;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

  const sites: Site[] = [...world.querySelectorAll<HTMLAnchorElement>(".pf-tile")].map((link, index) => ({
    index,
    el: link.parentElement as HTMLElement,
    link,
    slug: link.dataset.slug ?? "",
    name: link.dataset.name ?? "",
    line: link.dataset.line ?? "",
    town: link.dataset.town ?? "",
    place: link.dataset.place ?? "",
    trade: link.dataset.trade ?? "",
    month: link.dataset.month ?? "",
    card: link.dataset.card ?? "",
  }));
  const total = sites.length;

  for (const site of sites) {
    site.link.draggable = false;
    site.link.querySelector("img")?.setAttribute("draggable", "false");
  }

  let lens: Lens = "date";
  let arrangement: Arrangement;
  let camera: Camera = { x: 0, y: 0, z: 1 };
  let fitZoom = 1;
  let labelEls: Array<{ el: HTMLElement; x: number; y: number }> = [];
  let glide = 0;
  let lastTouch = performance.now();

  /* ---------- arrangements ---------- */

  const stageSize = () => ({ w: stage.clientWidth, h: stage.clientHeight });

  function groupBy(key: (site: Site) => string): Array<{ name: string; members: Site[] }> {
    const groups = new Map<string, Site[]>();
    for (const site of sites) {
      const name = key(site);
      if (!groups.has(name)) groups.set(name, []);
      groups.get(name)!.push(site);
    }
    return [...groups].map(([name, members]) => ({ name, members }));
  }

  function measure(positions: Array<[number, number]>, extra: Bounds | null = null): Bounds {
    const bounds: Bounds = extra ?? { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
    for (const [x, y] of positions) {
      bounds.minX = Math.min(bounds.minX, x);
      bounds.minY = Math.min(bounds.minY, y);
      bounds.maxX = Math.max(bounds.maxX, x + TILE_W);
      bounds.maxY = Math.max(bounds.maxY, y + TILE_H);
    }
    return bounds;
  }

  /** Courses of a wall: each month opens with an inscribed stone and is laid
      in running bond, like the courses under it. */
  function byDate(): Arrangement {
    const { w, h } = stageSize();
    const months = groupBy((site) => site.month);
    /* Try every sensible width and keep the one that shows the tiles largest.
       Each month takes its members plus one inscribed stone, rounded up to
       whole courses. */
    const narrow = w < NARROW;
    let cols = 4;
    let best = 0;
    for (let candidate = 3; candidate <= 30 && !narrow; candidate++) {
      const rows = months.reduce((sum, month) => sum + Math.ceil((month.members.length + 1) / candidate), 0);
      const zoom = Math.min(w / ((candidate + 0.5) * STEP_X), h / (rows * STEP_Y));
      if (zoom > best) {
        best = zoom;
        cols = candidate;
      }
    }
    const positions: Array<[number, number]> = new Array(total);
    const labels: Label[] = [];
    let row = 0;

    for (const month of months) {
      let col = 0;
      const place = (): [number, number] => {
        if (col === cols) {
          col = 0;
          row += 1;
        }
        /* On a wide screen the wall rises from the ground; on a phone it is
           read downwards, first month first, because that is the way the
           thumb travels. */
        const spot: [number, number] = [col * STEP_X + (row % 2 ? STEP_X / 2 : 0), (narrow ? row : -row) * STEP_Y];
        col += 1;
        return spot;
      };
      const [lx, ly] = place();
      labels.push({ kind: "slot", title: month.name, count: month.members.length, x: lx, y: ly });
      for (const site of month.members) positions[site.index] = place();
      row += 1;
    }

    const bounds = measure(positions);
    for (const label of labels) measure([[label.x, label.y]], bounds);
    return { positions, labels, order: sites.map((site) => site.index), bounds };
  }

  /** Blocks of tiles, one per group, in a single column. Used on narrow
      screens, where a map or a row of towers would shrink to nothing. */
  function stacked(groups: Array<{ name: string; members: Site[] }>): Arrangement {
    const cols = stageSize().w < 480 ? 3 : 4;
    const positions: Array<[number, number]> = new Array(total);
    const labels: Label[] = [];
    const order: number[] = [];
    let y = 0;
    for (const group of groups) {
      labels.push({ kind: "above", title: group.name, count: group.members.length, x: 0, y });
      group.members.forEach((site, i) => {
        positions[site.index] = [(i % cols) * STEP_X, y + Math.floor(i / cols) * STEP_Y];
        order.push(site.index);
      });
      y += Math.ceil(group.members.length / cols) * STEP_Y + 150;
    }
    const bounds = measure(positions);
    bounds.minY -= 110;
    return { positions, labels, order, bounds };
  }

  /** A schematic of the district: one column per region, running west to
      east, with its towns in order from north to south.

      Names are drawn at a fixed size on screen, so how much room one needs
      on the wall depends on the zoom the finished arrangement is shown at.
      That zoom is not known until it is laid out, so lay it out a few times,
      each pass using the zoom the last one arrived at. */
  function byPlace(): Arrangement {
    const places = new Map(groupBy((site) => site.place).map((group) => [group.name, group]));
    const columns = regions
      .map((region) => ({
        name: region.name,
        towns: region.places.flatMap((name) => places.get(name) ?? []),
      }))
      .filter((column) => column.towns.length);
    if (stageSize().w < NARROW) return stacked(columns.flatMap((column) => column.towns));

    let zoom = 0.24;
    let result = placeColumns(columns, zoom);
    for (let pass = 0; pass < 3; pass++) {
      zoom = fitted(result.bounds).z;
      result = placeColumns(columns, zoom);
    }
    return result;
  }

  function placeColumns(
    columns: Array<{ name: string; towns: Array<{ name: string; members: Site[] }> }>,
    zoom: number,
  ): Arrangement {
    /* Mirrors the type sizes in portfolio.css (.pf-label--above, --region). */
    const nameSize = Math.max(12, Math.min(26, zoom * 46));
    const regionSize = Math.max(10, Math.min(16, zoom * 30));
    const HEAD = (nameSize + 16) / zoom;
    const REGION = (regionSize + 30) / zoom;
    const BETWEEN = Math.max(150, 40 / zoom);
    const AFTER = Math.max(40, 12 / zoom);

    const lay = (spread: number): Arrangement => {
      const positions: Array<[number, number]> = new Array(total);
      const labels: Label[] = [];
      const order: number[] = [];
      let x = 0;
      for (const column of columns) {
        const count = column.towns.reduce((sum, town) => sum + town.members.length, 0);
        const longest = Math.max(...column.towns.map((town) => town.name.length));
        const nameWide = (longest * nameSize * 0.56 + 40) / zoom;
        const cols = Math.max(2, Math.round(Math.sqrt(count * spread)), Math.ceil(nameWide / STEP_X));
        labels.push({ kind: "region", title: column.name, count, x, y: 0 });
        let y = REGION;
        for (const town of column.towns) {
          y += HEAD;
          labels.push({ kind: "above", title: town.name, count: town.members.length, x, y });
          town.members.forEach((site, i) => {
            positions[site.index] = [x + (i % cols) * STEP_X, y + Math.floor(i / cols) * STEP_Y];
            order.push(site.index);
          });
          y += Math.ceil(town.members.length / cols) * STEP_Y + AFTER;
        }
        x += cols * STEP_X - GAP + BETWEEN;
      }
      const bounds = measure(positions);
      bounds.minY = 0;
      bounds.maxX = Math.max(bounds.maxX, x - BETWEEN);
      return { positions, labels, order, bounds };
    };

    let best = lay(0.5);
    for (const spread of [0.3, 0.4, 0.65, 0.85, 1.1, 1.5, 2]) {
      const candidate = lay(spread);
      if (fitted(candidate.bounds).z > fitted(best.bounds).z) best = candidate;
    }
    return best;
  }

  /** One tower per line of work, tallest first, all standing on one line. */
  function byTrade(): Arrangement {
    const groups = groupBy((site) => site.trade).sort((a, b) => b.members.length - a.members.length);
    if (stageSize().w < NARROW) return stacked(groups);

    const ACROSS = 2;
    const TOWER = ACROSS * STEP_X - GAP;
    const BETWEEN = 120;
    const positions: Array<[number, number]> = new Array(total);
    const labels: Label[] = [];
    const order: number[] = [];
    groups.forEach((group, g) => {
      const left = g * (TOWER + BETWEEN);
      labels.push({ kind: "below", title: group.name, count: group.members.length, x: left, y: 0 });
      group.members.forEach((site, i) => {
        positions[site.index] = [left + (i % ACROSS) * STEP_X, -(Math.floor(i / ACROSS) + 1) * STEP_Y];
        order.push(site.index);
      });
    });
    const bounds = measure(positions);
    bounds.maxY += 170;
    return { positions, labels, order, bounds };
  }

  const arrange = (which: Lens) => (which === "date" ? byDate() : which === "place" ? byPlace() : byTrade());

  /* ---------- camera ---------- */

  function fitted(bounds: Bounds): Camera {
    const { w, h } = stageSize();
    const pad = w < NARROW ? 14 : 30;
    const bw = bounds.maxX - bounds.minX;
    const bh = bounds.maxY - bounds.minY;
    const narrow = w < NARROW;
    /* A phone cannot show the whole wall at a size worth looking at, so it
       fits the width and lets the rest run off the bottom of the screen. */
    const z = narrow ? (w - pad * 2) / bw : Math.min((w - pad * 2) / bw, (h - pad * 2) / bh, 1.1);
    const x = (w - bw * z) / 2 - bounds.minX * z;
    const y = narrow && bh * z > h - pad * 2 ? pad - bounds.minY * z : (h - bh * z) / 2 - bounds.minY * z;
    return { x, y, z };
  }

  function clampCamera(next: Camera): Camera {
    const { w, h } = stageSize();
    const { minX, minY, maxX, maxY } = arrangement.bounds;
    const z = Math.max(fitZoom * 0.7, Math.min(MAX_ZOOM, next.z));
    const x = Math.max(w * 0.25 - maxX * z, Math.min(w * 0.75 - minX * z, next.x));
    const y = Math.max(h * 0.25 - maxY * z, Math.min(h * 0.75 - minY * z, next.y));
    return { x, y, z };
  }

  function applyCamera() {
    const { x, y, z } = camera;
    world.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${z})`;
    stage.style.setProperty("--z", String(z));
    for (const label of labelEls) {
      label.el.style.transform = `translate3d(${label.x * z + x}px, ${label.y * z + y}px, 0)`;
    }
  }

  function setCamera(next: Camera) {
    cancelAnimationFrame(glide);
    camera = clampCamera(next);
    applyCamera();
  }

  function glideTo(target: Camera, duration = 900) {
    cancelAnimationFrame(glide);
    if (calm.matches || duration === 0) {
      camera = target;
      applyCamera();
      return;
    }
    const from = { ...camera };
    const began = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - began) / duration);
      const e = 1 - Math.pow(1 - t, 4);
      camera = {
        x: from.x + (target.x - from.x) * e,
        y: from.y + (target.y - from.y) * e,
        z: from.z + (target.z - from.z) * e,
      };
      applyCamera();
      if (t < 1) glide = requestAnimationFrame(step);
    };
    glide = requestAnimationFrame(step);
  }

  function zoomAbout(px: number, py: number, factor: number, animate = false) {
    const z = Math.max(fitZoom * 0.7, Math.min(MAX_ZOOM, camera.z * factor));
    const k = z / camera.z;
    const next = clampCamera({ x: px - (px - camera.x) * k, y: py - (py - camera.y) * k, z });
    if (animate) glideTo(next, 380);
    else setCamera(next);
  }

  /* ---------- drawing an arrangement ---------- */

  function drawLabels() {
    labelLayer.replaceChildren();
    labelEls = arrangement.labels.map((label) => {
      const el = document.createElement("div");
      el.className = `pf-label pf-label--${label.kind}`;
      const inner = document.createElement("div");
      const title = document.createElement("b");
      title.textContent = lens === "date" ? label.title.replace(/\s\d{4}$/, "") : label.title;
      const count = document.createElement("span");
      count.textContent = lens === "date" ? `${label.count} sites` : String(label.count);
      inner.append(title, count);
      el.append(inner);
      labelLayer.append(el);
      return { el, x: label.x, y: label.y };
    });
  }

  function place(animate: boolean) {
    world.classList.toggle("is-shifting", animate);
    arrangement.positions.forEach(([x, y], index) => {
      const el = sites[index].el;
      el.style.setProperty("--d", `${Math.round((index / total) * 260)}ms`);
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
    if (animate) window.setTimeout(() => world.classList.remove("is-shifting"), 1500);
  }

  function show(next: Lens, animate: boolean) {
    lens = next;
    hideCaption();
    arrangement = arrange(lens);
    const target = fitted(arrangement.bounds);
    fitZoom = target.z;
    root.dataset.lens = lens;
    for (const button of root.querySelectorAll<HTMLButtonElement>("[data-lens]")) {
      if (button !== root) button.setAttribute("aria-pressed", String(button.dataset.lens === lens));
    }
    const moving = animate && !calm.matches;
    place(moving);
    drawLabels();
    if (moving) {
      labelLayer.classList.remove("is-in");
      void labelLayer.offsetWidth;
    }
    labelLayer.classList.add("is-in");
    glideTo(target, moving ? 1100 : 0);
  }

  /* ---------- the build-up ---------- */

  let building = 0;

  function build() {
    cancelAnimationFrame(building);
    if (calm.matches) return;
    const order = sites.map((site) => site.link);
    for (const link of order) link.classList.add("is-unlaid");
    countEl.textContent = "0";
    const duration = Math.min(5200, 1400 + total * 20);
    const began = performance.now() + 350;
    let laid = 0;
    const step = (now: number) => {
      const t = Math.max(0, Math.min(1, (now - began) / duration));
      const upTo = Math.round((t * t * 0.35 + t * 0.65) * total);
      while (laid < upTo) order[laid++].classList.remove("is-unlaid");
      countEl.textContent = String(laid);
      if (t < 1) building = requestAnimationFrame(step);
    };
    building = requestAnimationFrame(step);
  }

  function finishBuild() {
    cancelAnimationFrame(building);
    for (const site of sites) site.link.classList.remove("is-unlaid");
    countEl.textContent = String(total);
  }

  /* ---------- caption and idle highlight ---------- */

  let lit: Site | null = null;

  function showCaption(site: Site) {
    const rect = site.link.getBoundingClientRect();
    const frame = stage.getBoundingClientRect();
    caption.replaceChildren();
    const name = document.createElement("strong");
    name.textContent = site.name;
    const line = document.createElement("span");
    line.textContent = `${site.line} · ${site.town}`;
    caption.append(name, line);
    caption.hidden = false;
    const width = caption.offsetWidth;
    const height = caption.offsetHeight;
    const x = Math.max(8, Math.min(frame.width - width - 8, rect.left - frame.left + rect.width / 2 - width / 2));
    const below = rect.bottom - frame.top + 10;
    const y = below + height > frame.height - 6 ? rect.top - frame.top - height - 10 : below;
    caption.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
  }

  function hideCaption() {
    caption.hidden = true;
    if (lit) {
      lit.link.classList.remove("is-lit");
      lit = null;
    }
  }

  const touched = () => {
    lastTouch = performance.now();
    if (hint && !hint.classList.contains("is-spent")) hint.classList.add("is-spent");
  };

  window.setInterval(() => {
    if (calm.matches || document.hidden || view.open) return;
    if (performance.now() - lastTouch < 5000) return;
    if (root.querySelector(".pf-tile:hover, .pf-tile:focus-visible, .is-unlaid")) return;
    const frame = stage.getBoundingClientRect();
    const visible = sites.filter((site) => {
      const rect = site.link.getBoundingClientRect();
      return rect.left > frame.left && rect.right < frame.right && rect.top > frame.top && rect.bottom < frame.bottom - 40;
    });
    if (!visible.length) return;
    hideCaption();
    lit = visible[Math.floor(Math.random() * visible.length)];
    lit.link.classList.add("is-lit");
    showCaption(lit);
  }, 2800);

  world.addEventListener("pointerover", (event) => {
    if (event.pointerType !== "mouse") return;
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>(".pf-tile");
    if (!link) return;
    hideCaption();
    showCaption(sites[Number(link.dataset.index)]);
  });
  world.addEventListener("pointerout", (event) => {
    if (event.pointerType === "mouse" && (event.target as HTMLElement).closest(".pf-tile")) hideCaption();
  });
  world.addEventListener("focusin", (event) => {
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>(".pf-tile");
    if (!link || !link.matches(":focus-visible")) return;
    touched();
    finishBuild();
    const site = sites[Number(link.dataset.index)];
    const rect = link.getBoundingClientRect();
    const frame = stage.getBoundingClientRect();
    const inside =
      rect.left >= frame.left + 8 && rect.right <= frame.right - 8 && rect.top >= frame.top + 8 && rect.bottom <= frame.bottom - 8;
    if (!inside) {
      const [x, y] = arrangement.positions[site.index];
      const z = Math.max(camera.z, Math.min(0.6, MAX_ZOOM));
      setCamera({ x: frame.width / 2 - (x + TILE_W / 2) * z, y: frame.height / 2 - (y + TILE_H / 2) * z, z });
    }
    hideCaption();
    showCaption(site);
  });
  world.addEventListener("focusout", hideCaption);
  world.addEventListener("keydown", event => {
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>(".pf-tile");
    if (!link || event.altKey || event.metaKey || event.ctrlKey) return;
    const order = arrangement.order;
    const current = order.indexOf(Number(link.dataset.index));
    const next = event.key === "Home" ? 0 : event.key === "End" ? order.length - 1
      : event.key === "ArrowRight" ? current+1 : event.key === "ArrowLeft" ? current-1 : null;
    if (next === null) return;
    event.preventDefault();
    sites[order[(next+order.length)%order.length]].link.focus({preventScroll:true});
  });

  /* ---------- moving about ---------- */

  const pointers = new Map<number, { x: number; y: number }>();
  let dragging = false;
  let moved = 0;
  let pinch = 0;
  let velocity = { x: 0, y: 0 };
  let lastMove = 0;
  let coast = 0;

  stage.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    touched();
    cancelAnimationFrame(coast);
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    moved = 0;
    velocity = { x: 0, y: 0 };
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinch = Math.hypot(a.x - b.x, a.y - b.y);
    }
  });

  stage.addEventListener("pointermove", (event) => {
    const previous = pointers.get(event.pointerId);
    if (!previous) return;
    const dx = event.clientX - previous.x;
    const dy = event.clientY - previous.y;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      const frame = stage.getBoundingClientRect();
      if (pinch > 0) zoomAbout((a.x + b.x) / 2 - frame.left, (a.y + b.y) / 2 - frame.top, distance / pinch);
      pinch = distance;
      dragging = true;
      return;
    }

    moved += Math.abs(dx) + Math.abs(dy);
    if (!dragging && moved > 6) {
      dragging = true;
      finishBuild();
      hideCaption();
      stage.classList.add("is-dragging");
      stage.setPointerCapture(event.pointerId);
    }
    if (dragging) {
      setCamera({ x: camera.x + dx, y: camera.y + dy, z: camera.z });
      const now = performance.now();
      /* Per-frame speed for the coast after release, capped so a single
         fast sample cannot throw the wall across the room. */
      const dt = Math.max(8, now - lastMove);
      const cap = (value: number) => Math.max(-45, Math.min(45, value));
      velocity = { x: cap((dx / dt) * 16), y: cap((dy / dt) * 16) };
      lastMove = now;
    }
  });

  const release = (event: PointerEvent) => {
    if (!pointers.delete(event.pointerId)) return;
    pinch = 0;
    if (pointers.size) return;
    stage.classList.remove("is-dragging");
    if (dragging && !calm.matches && performance.now() - lastMove < 80) {
      const drift = () => {
        velocity = { x: velocity.x * 0.93, y: velocity.y * 0.93 };
        if (Math.abs(velocity.x) + Math.abs(velocity.y) < 0.3) return;
        camera = clampCamera({ x: camera.x + velocity.x, y: camera.y + velocity.y, z: camera.z });
        applyCamera();
        coast = requestAnimationFrame(drift);
      };
      coast = requestAnimationFrame(drift);
    }
    /* The click that ends a drag lands after pointerup; keep the flag up
       for it, then drop it. */
    window.setTimeout(() => (dragging = false), 0);
  };
  stage.addEventListener("pointerup", release);
  stage.addEventListener("pointercancel", release);

  stage.addEventListener(
    "wheel",
    (event) => {
      event.preventDefault();
      touched();
      finishBuild();
      hideCaption();
      const frame = stage.getBoundingClientRect();
      const amount = event.deltaMode === 1 ? event.deltaY * 30 : event.deltaY;
      zoomAbout(event.clientX - frame.left, event.clientY - frame.top, Math.exp(-amount * (event.ctrlKey ? 0.01 : 0.0018)));
    },
    { passive: false },
  );

  for (const button of root.querySelectorAll<HTMLButtonElement>("[data-zoom]")) {
    button.addEventListener("click", () => {
      touched();
      const { w, h } = stageSize();
      if (button.dataset.zoom === "fit") glideTo(fitted(arrangement.bounds), 600);
      else zoomAbout(w / 2, h / 2, button.dataset.zoom === "in" ? 1.5 : 1 / 1.5, true);
    });
  }

  for (const button of root.querySelectorAll<HTMLButtonElement>("button[data-lens]")) {
    button.addEventListener("click", () => {
      touched();
      finishBuild();
      if (button.dataset.lens !== lens) show(button.dataset.lens as Lens, true);
    });
  }

  root.querySelector<HTMLButtonElement>("[data-replay]")?.addEventListener("click", () => {
    lastTouch = performance.now();
    if (lens !== "date") show("date", true);
    else glideTo(fitted(arrangement.bounds), 600);
    build();
  });

  /* ---------- the viewer ---------- */

  const view = root.querySelector<HTMLDialogElement>("[data-view]")!;
  const viewScreen = view.querySelector<HTMLElement>("[data-view-screen]")!;
  const viewImage = view.querySelector<HTMLImageElement>("[data-view-image]")!;
  const viewWalk = view.querySelector<HTMLButtonElement>("[data-view-walk]")!;
  const viewOpen = view.querySelector<HTMLAnchorElement>("[data-view-open]")!;
  const field = (name: string) => view.querySelector<HTMLElement>(`[data-view-${name}]`)!;
  let viewing: Site | null = null;

  function leaveWalk() {
    viewScreen.querySelector("iframe")?.remove();
    viewScreen.classList.remove("is-walking");
    viewScreen.style.removeProperty("--fit");
    viewWalk.textContent = "Walk through it here";
    viewWalk.setAttribute("aria-pressed", "false");
  }

  function walk() {
    if (!viewing) return;
    if (viewScreen.classList.contains("is-walking")) {
      leaveWalk();
      return;
    }
    const narrow = window.innerWidth < NARROW;
    viewScreen.classList.add("is-walking");
    const inner = narrow ? viewScreen.clientWidth : 1280;
    const fit = viewScreen.clientWidth / inner;
    const frame = document.createElement("iframe");
    frame.src = viewOpen.href;
    frame.title = `${viewing.name}: concept website`;
    frame.width = String(inner);
    frame.height = String(Math.round(viewScreen.clientHeight / fit));
    viewScreen.style.setProperty("--fit", String(fit));
    viewScreen.append(frame);
    viewWalk.textContent = "Back to the still";
    viewWalk.setAttribute("aria-pressed", "true");
  }

  function fill(site: Site) {
    viewing = site;
    leaveWalk();
    viewImage.src = site.card;
    viewImage.alt = `Opening screen of the ${site.name} concept website`;
    field("address").textContent = site.name;
    field("position").textContent = String(arrangement.order.indexOf(site.index) + 1);
    field("name").textContent = site.name;
    field("line").textContent = site.line;
    field("town").textContent = site.town;
    field("trade").textContent = site.trade;
    field("built").textContent = site.month;
    viewOpen.href = site.link.href;
    const request = view.querySelector<HTMLAnchorElement>("[data-view-request]");
    if (request) request.href = "/request/?" + new URLSearchParams({ source:"gallery", example:site.name });
    history.replaceState(null, "", `#${site.slug}`);
  }

  function openView(site: Site) {
    finishBuild();
    hideCaption();
    fill(site);
    if (!view.open) view.showModal();
  }

  function stepView(by: number) {
    if (!viewing) return;
    const order = arrangement.order;
    const at = order.indexOf(viewing.index);
    fill(sites[order[(at + by + order.length) % order.length]]);
  }

  world.addEventListener("click", (event) => {
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>(".pf-tile");
    if (!link) return;
    if (dragging) {
      event.preventDefault();
      return;
    }
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openView(sites[Number(link.dataset.index)]);
  });

  viewWalk.addEventListener("click", walk);
  view.querySelector("[data-view-prev]")?.addEventListener("click", () => stepView(-1));
  view.querySelector("[data-view-next]")?.addEventListener("click", () => stepView(1));
  view.querySelector("[data-view-close]")?.addEventListener("click", () => view.close());
  view.addEventListener("click", (event) => {
    if (event.target === view) view.close();
  });
  view.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") stepView(-1);
    if (event.key === "ArrowRight") stepView(1);
  });
  view.addEventListener("close", () => {
    leaveWalk();
    history.replaceState(null, "", location.pathname);
    lastTouch = performance.now();
    viewing?.link.focus({ preventScroll: true });
    viewing = null;
  });

  document.addEventListener("keydown", (event) => {
    if (view.open || event.metaKey || event.ctrlKey || event.altKey) return;
    const { w, h } = stageSize();
    if (event.key === "+" || event.key === "=") zoomAbout(w / 2, h / 2, 1.4, true);
    else if (event.key === "-") zoomAbout(w / 2, h / 2, 1 / 1.4, true);
    else if (event.key === "0") glideTo(fitted(arrangement.bounds), 600);
  });

  /* ---------- go ---------- */

  let resizing = 0;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizing);
    resizing = window.setTimeout(() => show(lens, false), 150);
  });

  show("date", false);
  root.classList.add("is-ready");

  const wanted = sites.find((site) => site.slug === location.hash.slice(1));
  if (wanted) openView(wanted);
  else build();
}
