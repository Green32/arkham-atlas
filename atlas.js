const districts = [
  ["Нортсайд","Northside","#a38084","M120 90 H315 Q327 125 330 181 L342 300 340 325 Q282 330 239 325 Q204 324 186 291 Q170 240 160 191 L120 130Z"],
  ["Даунтаун","Downtown","#889d7d","M315 90 H555 L495 184 486 239 481 286 Q461 298 418 309 L340 325 342 300 330 181 Q327 125 315 90Z"],
  ["Ист-Таун","East-Town","#c6a15e","M555 90 H578 V277 Q535 277 481 286 L486 239 495 184Z"],
  ["Торговый район","Merchant District","#bd9b64","M120 310 Q165 355 190 364 Q230 377 242 378 Q283 384 335 378 Q389 378 421 371 L427 439 332 439 242 438 178 428 178 462 Q157 467 141 491 Q132 508 123 513 L130 534 H120Z"],
  ["Ривертаун","River-Town","#bb8581","M421 371 Q454 367 480 350 Q520 323 548 321 L578 317 V421 Q540 425 512 430 L427 439Z"],
  ["Кампус","Campus","#a68192","M178 428 L242 438 332 439 331 536 130 536 Q119 518 123 513 Q132 508 141 491 Q157 467 178 462Z"],
  ["Френч-Хилл","French Hill","#8a9d66","M332 439 L427 439 512 430 Q540 425 578 421 V572 L331 536Z"],
  ["Аптаун","Uptown","#ac985e","M130 536 H331 L327 604 315 666 Q310 696 303 711 L242 718 224 735 219 721 140 704Z"],
  ["Нижний Саутсайд","Lower Southside","#829395","M331 536 L578 572 V722 L525 718 497 722 436 716 315 698 303 711 Q310 696 315 666 L327 604Z"]
];
const el = id => document.getElementById(id);
const folder = "Images/Maps/";
let selected = null, detail = false, hovered = null, zoom = 1, revision = 0;
let ratio = 1619 / 2148;
let pickedLocation = null;
const paths = [], rows = [];
const districtNamesInTable = {
  "River-Town": "Ривер-Таун",
  "Lower Southside": "Лоуэр-Саутсайд"
};
const sortedLocations = [...locations].sort((a, b) => a.name.localeCompare(b.name, "ru"));

const compact = matchMedia("(max-width: 850px)");
const toggles = [...document.querySelectorAll(".atlas-nav button")];
function setPanel(toggle, open) {
  el(toggle.getAttribute("aria-controls")).hidden = !open;
  toggle.setAttribute("aria-expanded", String(open));
}
function arrangePanels() {
  for (const toggle of toggles) setPanel(toggle, !compact.matches);
}
arrangePanels();
compact.addEventListener("change", arrangePanels);
for (const toggle of toggles) toggle.onclick = () => {
  const open = toggle.getAttribute("aria-expanded") === "false";
  if (compact.matches) arrangePanels();
  setPanel(toggle, open);
  if (open && toggle.getAttribute("aria-controls") === "location-list") el("search").focus({preventScroll:true});
};
function dismissMenu(panelId) {
  if (!compact.matches) return;
  const toggle = toggles.find(button => button.getAttribute("aria-controls") === panelId);
  setPanel(toggle, false);
  toggle.focus({preventScroll:true});
}
function normalize(value) {
  return value.toLowerCase().replaceAll("ё","е").replace(/[^\p{L}\p{N}]/gu,"");
}
function matchesLocation(place, query) {
  return atlasProfile.matches(place, query, normalize);
}
const openCategories = new Set();
function locationButton(place) {
  const button = document.createElement("button");
  button.className = "place";
  button.dataset.locationIndex = sortedLocations.indexOf(place);
  button.setAttribute("aria-pressed", String(place === pickedLocation));
  const title = document.createElement("strong");
  title.textContent = atlasProfile.title(place);
  const square = document.createElement("small");
  square.textContent = place.square === "Outskirts" ? "Вне сетки" : place.square || "Без квадрата";
  square.title = "Квадрат на плане игроков";
  const address = document.createElement("span");
  address.textContent = (atlasProfile.address(place) || "Адрес не указан") + (detail ? "" : " · " + place.district);
  button.append(title,square,address);
  button.onclick = () => { locate(place); dismissMenu("location-list"); };
  return atlasProfile.decorate(button, place) || button;
}
function renderLocations() {
  const [name,file] = detail ? districts[selected] : [];
  const query = el("search").value.trim();
  const entries = sortedLocations.filter(place =>
    atlasProfile.includes(place) &&
    (!detail || place.district === (districtNamesInTable[file] ?? name)) &&
    (!query || matchesLocation(place, query)));
  el("location-heading").textContent = detail ? "Локации · " + name : "Локации";
  el("matches").textContent = query ? (entries.length ? "Найдено: " + entries.length : "Ничего не найдено") : "";
  el("search-city").hidden = !detail || !query;
  const list = el("location-groups");
  if (query) {
    list.replaceChildren(...entries.map(place => locationButton(place)));
    return;
  }
  const categories = [...new Set(entries.map(place => place.category))].sort((a,b)=>a.localeCompare(b,"ru"));
  list.replaceChildren(...categories.map(category => {
    const group = document.createElement("details");
    const places = entries.filter(place => place.category === category);
    const summary = document.createElement("summary");
    summary.textContent = category;
    const count = document.createElement("small");
    count.textContent = places.length;
    summary.append(count);
    group.open = openCategories.has(category);
    group.ontoggle = () => {
      if (!group.isConnected) return;
      if (group.open) openCategories.add(category);
      else openCategories.delete(category);
    };
    group.append(summary,...places.map(place => locationButton(place)));
    return group;
  }));
}
el("search").oninput = () => { renderLocations(); el("location-list").scrollTop = 0; };
el("search-city").onclick = () => { selected = null; city(); el("search").focus(); };
el("home").onclick = () => { selected = null; city(); };
el("clear").onclick = resetSelection;
function updatePanel() {
  const current = detail ? selected : hovered ?? selected;
  el("action").textContent = "Открыть район";
  el("info").hidden = !pickedLocation && (selected === null || detail);
  el("home").disabled = !detail;
  el("heading").textContent = detail ? " › " + districts[selected][0] : "";
  el("caption").textContent = pickedLocation ? "ЛОКАЦИЯ" : "РАЙОН";
  el("selection").textContent = pickedLocation?.name ?? districts[selected]?.[0] ?? "";
  el("action").hidden = detail || selected === null;
  rows.forEach((row,i) => {
    row.classList.toggle("active", current === i);
    row.setAttribute("aria-pressed", String(selected === i));
    paths[i].classList.toggle("pointed", hovered === i);
    paths[i].classList.toggle("chosen", selected === i && !pickedLocation);
  });
}
function sizeMap() {
  const viewport = el("viewport");
  const width = Math.min(viewport.clientWidth - 28, (viewport.clientHeight - 62) * ratio) * zoom;
  el("sheet").style.width = width + "px";
  el("sheet").style.height = width / ratio + "px";
  el("scale").textContent = Math.round(zoom * 100) + "%";
  el("minus").disabled = zoom <= 1;
  el("plus").disabled = zoom >= 4;
}
function city() {
  clearLocation();
  revision++;
  detail = false;
  hovered = null;
  resetCamera();
  const plan = atlasProfile.city();
  ratio = plan.ratio;
  el("map").src = folder + plan.file;
  el("map").alt = plan.alt;
  el("overlay").setAttribute("viewBox", plan.viewBox);
  el("overlay").hidden = false;
  el("overlay").style.display = "";
  el("heading").textContent = "План города";
  el("status").textContent = "";
  atlasProfile.update();
  sizeMap();
  updatePanel();
  renderLocations();
}
function clearLocation() {
  pickedLocation = null;
  el("locator").setAttribute("display","none");
  el("location-groups").querySelector('.place[aria-pressed="true"]')?.setAttribute("aria-pressed","false");
}

// Grid intersections on the 700 × 929 player plan preview, converted to atlas coordinates.
function gridCorner(column, row) {
  const top = [12,95,197,299,401,504,605,688];
  const bottom = [17,102,204,306,408,510,612,690];
  const left = [12,108,210,312,415,517,619,721,822,917];
  const right = [12,110,211,313,415,517,619,721,823,917];
  const x = top[column] + (bottom[column] - top[column]) * row / 9;
  const y = left[row] + (right[row] - left[row]) * column / 7;
  return [119.5 + x * 460.5 / 700, 116.5 + y * 611 / 929].join(",");
}
function resetSelection() {
  clearLocation();
  if (!detail) selected = null;
  hovered = null;
  revision++;
  el("status").textContent = "";
  updatePanel();
}
function toggleDistrict(i) {
  if (!detail && selected === i && !pickedLocation) resetSelection();
  else choose(i);
}
function locate(location) {
  if (pickedLocation === location) { resetSelection(); return; }
  const index = districts.findIndex(([name,file]) => (districtNamesInTable[file] ?? name) === location.district);
  if (detail) clearLocation();
  else choose(index < 0 ? null : index);
  pickedLocation = location;
  const card = el("location-groups").querySelector(`[data-location-index="${sortedLocations.indexOf(location)}"]`);
  if (card) {
    const group = card.closest("details");
    if (group) group.open = true;
    card.setAttribute("aria-pressed","true");
  }
  const address = atlasProfile.address(location) || "Адрес не указан";
  const square = location.square === "Outskirts" ? "Вне сетки" : location.square || "Квадрат не указан";
  const description = address + " · " + square;
  updatePanel();
  if (detail) {
    el("status").textContent = description;
    return;
  }
  const cell = /^([A-I])-([1-7])$/.exec(location.square);
  if (!cell || selected === null) {
    el("status").textContent = description;
    return;
  }
  const row = cell[1].charCodeAt(0) - 65;
  const col = Number(cell[2]) - 1;
  const points = [gridCorner(col,row), gridCorner(col+1,row), gridCorner(col+1,row+1), gridCorner(col,row+1)].join(" ");
  el("clip-cell").setAttribute("points",points);
  el("grid-cell").setAttribute("points",points);
  el("intersection").setAttribute("d",districts[selected][3]);
  el("intersection").style.setProperty("--ink",districts[selected][2]);
  el("locator").removeAttribute("display");
  el("status").textContent = description;
  updatePanel();
  if (zoom > 1) {
    const box = el("grid-cell").getBoundingClientRect();
    const view = viewport.getBoundingClientRect();
    panBy(view.left + view.width / 2 - box.left - box.width / 2,
          view.top + view.height / 2 - box.top - box.height / 2);
  }
}
function choose(i) {
  clearLocation();
  if (detail) city();
  selected = i;
  hovered = null;
  revision++;
  el("status").textContent = "";
  updatePanel();
}
function openDistrict() {
  if (detail) { city(); return; }
  if (selected === null) return;
  const ticket = ++revision;
  const [name,file] = districts[selected];
  const picture = new Image();
  el("status").textContent = "Загрузка карты…";
  picture.onload = () => {
    if (ticket !== revision) return;
    clearLocation();
    detail = true;
    hovered = null;
    resetCamera();
    ratio = picture.naturalWidth / picture.naturalHeight;
    el("overlay").style.display = "none";
    el("map").src = picture.src;
    el("map").alt = "Карта района «" + name + "»";
    el("heading").textContent = name;
    el("status").textContent = "";
    sizeMap();
    updatePanel();
    renderLocations();
  };
  const regionPath = folder + "Regions/" + file + " Points ";

  picture.onerror = () => {
    if (ticket !== revision) return;
    el("status").textContent = "Не удалось открыть карту района.";
  };
  picture.src = regionPath + atlasProfile.regionSuffix;
}
districts.forEach(([name,file,color,d],i) => {
  const path = document.createElementNS("http://www.w3.org/2000/svg","path");
  path.setAttribute("d",d);
  path.style.setProperty("--ink",color);
  path.addEventListener("pointerenter",() => { hovered = i; updatePanel(); });
  path.addEventListener("pointerleave",() => { hovered = null; updatePanel(); });
  path.addEventListener("click",() => toggleDistrict(i));
  el("areas").append(path);
  paths.push(path);
  const row = document.createElement("button");
  row.style.setProperty("--ink",color);
  row.innerHTML = "<i></i><span>" + name + "<small>" + file + "</small></span>";
  row.onclick = () => { toggleDistrict(i); dismissMenu("district-panel"); };
  rows.push(row);
  const shortcut = document.createElement("button");
  shortcut.className = "district-shortcut";
  shortcut.title = "Открыть карту района «" + name + "»";
  shortcut.setAttribute("aria-label", shortcut.title);
  shortcut.textContent = "🗺︎";
  shortcut.onclick = () => {
    dismissMenu("district-panel");
    if (detail && selected === i) return;
    choose(i);
    openDistrict();
  };
  const entry = document.createElement("div");
  entry.className = "district-entry";
  entry.append(row, shortcut);
  el("districts").append(entry);
});
atlasProfile.bind(() => {
  const wasDetail = detail;
  city();
  if (wasDetail) openDistrict();
});
el("action").onclick = openDistrict;
const viewport = el("viewport");
let panX = 0, panY = 0, drag = null;
function panBy(dx, dy) {
  panX += dx;
  panY += dy;
  el("sheet").style.transform = "translate(" + panX + "px," + panY + "px)";
}
function resetCamera() {
  zoom = 1;
  panBy(-panX, -panY);
}
function zoomAt(factor, clientX, clientY) {
  const next = Math.min(4, Math.max(1, zoom * factor));
  if (next === zoom) return;
  const view = viewport.getBoundingClientRect();
  const x = clientX ?? view.left + view.width / 2;
  const y = clientY ?? view.top + view.height / 2;
  const before = el("sheet").getBoundingClientRect();
  const scale = next / zoom;
  zoom = next;
  sizeMap();
  const after = el("sheet").getBoundingClientRect();
  panBy(x - after.left - (x - before.left) * scale,
        y - after.top - (y - before.top) * scale);
}
el("minus").onclick = () => zoomAt(1 / 1.25);
el("plus").onclick = () => zoomAt(1.25);
el("fit").onclick = () => { resetCamera(); sizeMap(); };
el("grid-cell").onclick = resetSelection;
viewport.addEventListener("wheel", event => {
  event.preventDefault();
  const unit = [1, 16, viewport.clientHeight][event.deltaMode] ?? 1;
  const delta = Math.max(-120, Math.min(120, event.deltaY * unit));
  zoomAt(Math.exp(-delta * .0013), event.clientX, event.clientY);
}, {passive:false});
viewport.addEventListener("contextmenu", event => event.preventDefault());
viewport.addEventListener("pointerdown", event => {
  if (event.button !== 2) return;
  event.preventDefault();
  viewport.setPointerCapture(event.pointerId);
  drag = {id:event.pointerId, x:event.clientX, y:event.clientY};
  viewport.classList.add("panning");
});
viewport.addEventListener("pointermove", event => {
  if (drag?.id !== event.pointerId) return;
  if (!(event.buttons & 2)) { finishDrag(event); return; }
  panBy(event.clientX - drag.x, event.clientY - drag.y);
  drag.x = event.clientX;
  drag.y = event.clientY;
});
function finishDrag(event) {
  if (drag?.id !== event.pointerId) return;
  drag = null;
  viewport.classList.remove("panning");
  if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
}
for (const type of ["pointerup","pointercancel","lostpointercapture"]) {
  viewport.addEventListener(type, finishDrag);
}
new ResizeObserver(sizeMap).observe(el("viewport"));
city();








