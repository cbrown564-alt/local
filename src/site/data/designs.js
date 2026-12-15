// Build-time data only. Business IDs are also the CRM keys, independent of page source.
const clinic = "/for/newry-foot-clinic-n6f2/next/";
const estate = "/for/montalto-estate-front-door/";
const study = (name, path) => ({ name, path, status: "study" });
const pitch = (name, path) => ({ name, path, status: "unlisted" });
const gallery = (id, name) => ({ name, path: "/concepts/" + id + "/", status: "gallery" });
const film = (id) => ({ name: "Film website", path: "/films/" + id + "/", status: "featured" });

export const variants = {
  "enniskeen-country-house": [
    gallery("enniskeen-country-house", "Four-page hotel"),
    pitch("Royal blue", "/for/enniskeen-dysn-blue/"),
    study("Wave 21", "/workbench/enniskeen-wave-21/"),
  ],
  "newry-foot-clinic": [
    gallery("newry-foot-clinic", "The Atlas"),
    pitch("Original", "/for/newry-foot-clinic-n6f2/"),
    study("The Plate", clinic + "plate/"),
    study("Stride", clinic + "stride/"),
    study("For the way you walk", "/workbench/newry-foot-clinic/"),
  ],
  "montalto-estate": [
    gallery("montalto-estate", "Front Door"),
    study("Original", "/workbench/montalto-original/"),
    study("Minimal", estate + "directions/minimal/"),
    study("Understated Upgrade", estate + "directions/understated-upgrade/"),
    study("What Brings You", estate + "directions/what-brings-you/"),
    study("A walk in the woods", "/workbench/montalto-estate/"),
  ],
  scopers: [
    film("scopers"),
    gallery("scopers", "Illustrated website"),
    study("The whole carrot · print", "/workbench/scopers-print/"),
  ],
  "nearynogs-chocolate": [
    film("nearynogs"),
    gallery("nearynogs-chocolate", "Chocolate shop"),
  ],
};

// Older research and CRM references use the source pack names.
export const sourcePacks = {
  "enniskeen-country-house": "hotel-enniskeen",
  "montalto-estate": "montalto-estate-front-door",
};

// These routes survive changes of implementation. Never infer ownership from a theme.
export const outreach = {
  "newry-foot-clinic": ["newry-foot-clinic-n6f2"],
  "enniskeen-country-house": ["enniskeen-dysn", "enniskeen-dysn-blue", "enniskeen-house-w21c"],
  "montalto-estate": ["montalto-estate-front-door", "montalto-estate-m7e2"],
};

/** @param {string} id
 * @returns {{ name: string, path: string, status: string }[]} */
export function designsFor(id) {
  return variants[id] ?? [gallery(id, "Website")];
}

/** @param {string} id */
export function publicDesigns(id) {
  return designsFor(id).filter(d => ["featured", "gallery"].includes(d.status));
}
