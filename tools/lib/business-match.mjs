// Match only identity fields. A shared switchboard or building warrants review, never a merge.
export const normal = value => String(value ?? "").normalize("NFKD")
  .replace(/\p{M}/gu, "").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]/g, "");

function domain(value) {
  if (!value) return "";
  try {
    const host = new URL(/^https?:/i.test(value) ? value : "https://" + value).hostname.replace(/^www\./, "");
    return /(^|\.)(instagram|facebook|linktr|google|tiktok|x|twitter|booking)\./.test(host) ? "" : host;
  } catch { return ""; }
}

export function identity(b) {
  const contacts = [b.email, b.phone, b.contact, ...b.emails ?? [], ...b.phones ?? []].join(" ");
  const phones = [...contacts.matchAll(/(?:\+44|0044|0)(?:[\s().-]*\d){9,11}(?!\d)/g)]
    .map(([s]) => s.replace(/\D/g,"").replace(/^(?:0044|44)0?/, "0"));
  const emails = contacts.toLowerCase().match(/[\w.+-]+@[\w.-]+\.[a-z]+/g) ?? [];
  return {
    slug: [normal(b.slug ?? b.id)], name: [normal(b.name)],
    domain: [domain(b.website || b.site)], phone: phones, email: emails,
    postcode: [b.postcode, ...b.postcodes ?? []].map(normal),
    town: [normal(b.town)],
  };
}

export function evidence(a, b) {
  const keys = Object.keys(a).filter(k => a[k].some(v => v && b[k].includes(v)));
  return keys.some(k => k !== "town") ? keys : [];
}
