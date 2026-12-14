const form = document.querySelector<HTMLFormElement>(".gallery form")!;
const search = form.querySelector<HTMLInputElement>("[name=q]")!;
const town = form.querySelector<HTMLInputElement>("[name=town]")!;
const trade = form.querySelector("select")!;
const more = document.querySelector<HTMLButtonElement>(".gallery .more")!;
const rotate = form.querySelector<HTMLButtonElement>("[data-rotate]")!;
const nearby = form.querySelector<HTMLButtonElement>("[data-nearby]")!;
const status = form.querySelector<HTMLElement>("[role=status]")!;
const grid = document.querySelector<HTMLElement>(".gallery .designs")!;
const plain = (value:string) => value.toLowerCase().normalize("NFD").replace(/\p{M}/gu,"").replace(/['’]/g,"").trim();
const families = [
  ["hairdresser","hairdressing","hair salon","barber","hairstylist"],
  ["dental","dentist","dentistry","orthodontic"],
  ["cafe","coffee shop","coffee house","coffee bar"],
  ["bike","bicycle","cycling"],
  ["vet","veterinary"],
  ["b&b","bed and breakfast","guesthouse","guest house"],
  ["builder","building contractor","construction"],
  ["optician","optometry","optometrist"],
  ["restaurant","bistro","dining"],
  ["plumbing","plumber","heating engineer"],
];
function searchable(value:string) {
  const text = plain(value);
  return [text,...families.filter(group => group.some(word=>text.includes(word))).flat()].join(" ");
}
const terms = (input:string) => plain(input).split(/\s+/).map(word =>
  word.length > 3 && !word.endsWith("ss") ? word.replace(/ies$/, "y").replace(/s$/, "") : word);
const items = Array.from(grid.querySelectorAll<HTMLElement>("[data-trade]"), node => ({
  node, text:searchable([node.textContent,node.dataset.line,node.dataset.place,node.dataset.trade].join(" ")),
  town:plain(node.dataset.town!), area:node.dataset.area,
}));
const pageSize = 9;
const params = new URLSearchParams(location.search);
search.value = params.get("q") || "";
town.value = params.get("town") || "";
trade.value = params.get("trade") || "";
let area = params.get("near") === "1";
let offset = Math.max(0,parseInt(params.get("pick") || "",10) || 0) % pageSize;
let limit = Math.max(pageSize,Math.min(items.length,parseInt(params.get("show") || "",10) || pageSize));

function render(expand = false) {
  const words = terms(search.value);
  const city = plain(town.value);
  const region = items.find(item=>item.town === city)?.area;
  const filtered = Boolean(city || search.value.trim() || trade.value);
  const locationMatches = (item:typeof items[number]) =>
    area && region ? item.area === region : item.town.includes(city);
  const eligible = items.filter(item => (!trade.value || item.node.dataset.trade === trade.value) && locationMatches(item));
  const matches = eligible.filter(item=> words.every(word => item.text.includes(word)));
  const fallback = !matches.length;
  const list = fallback ? (eligible.length ? eligible : items.filter(locationMatches)) : matches;
  const visible = list.slice(0,fallback ? 3 : limit);
  if (!filtered && offset) visible.unshift(...visible.splice(Math.floor(offset),1));
  const active = new Set(visible);
  for (const item of items) {
    item.node.hidden = !active.has(item);
    item.node.classList.toggle("lead",visible.length>=3 && item===visible[0]);
  }
  // Keep the visual, reading and keyboard order identical after rotating.
  grid.prepend(...visible.map(item=>item.node));
  more.hidden = fallback || limit >= matches.length;
  rotate.hidden = filtered;
  nearby.hidden = !region;
  nearby.textContent = area ? "Just this town" : "Include nearby towns";
  form.querySelector<HTMLButtonElement>("button[type=reset]")!.hidden = !filtered;
  status.textContent = fallback ? (visible.length ? "No exact matches. Other ideas you could try" : "No matches. Try another town or clear the filters.")
    : !filtered && limit === pageSize ? "Nine favourites from " + items.length + " concepts"
    : matches.length === 1 ? "One matching concept"
    : "Showing " + visible.length + " of " + matches.length + " concepts";
  if (expand) visible[limit-pageSize]?.node.querySelector("a")?.focus({preventScroll:true});
  const url = new URL(location.href);
  for(const [key,value] of Object.entries({q:search.value,town:town.value,trade:trade.value,near:area?"1":"",pick:offset?String(offset):"",show:limit>pageSize?String(limit):""})){
    if(value) url.searchParams.set(key,value);
    else url.searchParams.delete(key);
  }
  if (url.href !== location.href) history.replaceState(null,"",url);
}
form.hidden = false;
form.oninput = event => {
  if (event.target===town) area=false;
  limit=pageSize;
  offset=0;
  render();
};
form.onsubmit = event => event.preventDefault();
form.onreset = event => {
  event.preventDefault();
  search.value=town.value=trade.value="";
  area=false;
  offset=0;
  limit=pageSize;
  render();
  search.focus();
};
nearby.onclick = () => { area=!area;limit=pageSize;render() };
rotate.onclick = () => { offset=(offset+1)%pageSize;render() };
more.onclick = () => {limit+=pageSize;render(true)};
render();
export {};
