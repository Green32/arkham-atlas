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

const compact = matchMedia("(max-width: 850px), (max-width: 960px) and (pointer: coarse)");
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
  if (open && !matchMedia("(pointer: coarse)").matches && toggle.getAttribute("aria-controls") === "location-list") el("search").focus({preventScroll:true});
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
  if (place.info && !atlasProfile.canEditNotes) title.textContent += " ⓘ";
  if (detail && place.point) watchPoint(button, () => previewPoint([place]));
  button.onclick = () => { locate(place); dismissMenu("location-list"); };
  return atlasProfile.decorate(button, place) || button;
}
function inDistrict(place) {
  const [name,file] = districts[selected];
  return place.district === (districtNamesInTable[file] ?? name);
}
function listCandidates(query = el("search").value.trim()) {
  return sortedLocations.filter(place =>
    atlasProfile.includes(place) &&
    (!detail || inDistrict(place)) &&
    (!query || matchesLocation(place, query)));
}
function renderLocations() {
  const [name] = detail ? districts[selected] : [];
  const query = el("search").value.trim();
  const candidates = listCandidates(query);
  const entries = atlasProfile.filterList?.(candidates) ?? candidates;
  el("location-heading").textContent = detail ? "Локации · " + name : "Локации";
  el("matches").textContent = query ? (entries.length ? "Найдено: " + entries.length : "Ничего не найдено") : "";
  el("search-city").hidden = !detail || !query;
  const list = el("location-groups");
  if (!entries.length && !query) {
    list.textContent = "Нет локаций по выбранным фильтрам.";
    return;
  }
  if (query || atlasProfile.flatList) {
    list.replaceChildren(...entries.map(place => locationButton(place)));
    return;
  }
  const categories = [...new Set(entries.flatMap(place => place.categories))].sort((a,b)=>a.localeCompare(b,"ru"));
  list.replaceChildren(...categories.map(category => {
    const group = document.createElement("details");
    const places = entries.filter(place => place.categories.includes(category));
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
const markers = new Map();
function setMarkers(show) {
  clearPreview();
  el("points").hidden = !show;
  el("layers").setAttribute("aria-pressed", String(show));
  el("layers").title = show ? "Скрыть интерактивные метки" : "Показать метки";
}
el("layers").onclick = () => setMarkers(el("points").hidden);
function clearPreview() {
  el("point-tip").hidden = true;
  document.querySelectorAll(".previewing").forEach(node => node.classList.remove("previewing"));
}
function watchPoint(node, show) {
  node.onpointerenter = event => { if (event.pointerType !== "touch") show(); };
  node.onfocus = () => { if (node.matches(":focus-visible")) show(); };
  node.onpointerleave = node.onblur = clearPreview;
}
function previewPoint(places) {
  clearPreview();
  const marker = markers.get(places[0]);
  if (!marker || el("points").hidden || drag) return;
  marker.classList.add("previewing");
  for (const p of places) {
    const selector = '[data-location-index="' + sortedLocations.indexOf(p) + '"]';
    for (const card of el("location-groups").querySelectorAll(selector)) {
      card.classList.add("previewing");
      card.closest("details")?.querySelector("summary").classList.add("previewing");
    }
  }
  const box = marker.getBoundingClientRect(), view = viewport.getBoundingClientRect();
  if (box.right < view.left || box.left > view.right || box.bottom < view.top || box.top > view.bottom) return;
  const tip = el("point-tip");
  tip.replaceChildren();
  function line(tag, text) {
    const row = document.createElement(tag);
    row.textContent = text;
    tip.append(row);
  }
  const first = places[0];
  if (places.length === 1) {
    line("small", first.categories.join(" · "));
    line("strong", atlasProfile.title(first));
    if (atlasProfile.address(first)) line("span", atlasProfile.address(first));
  } else {
    line("small", "В этой точке · " + places.length);
    for (const p of places.slice(0,3)) line("strong", atlasProfile.title(p));
    line("span", places.length > 3 ? "Ещё " + (places.length - 3) + " · Нажмите для выбора" : "Нажмите для выбора");
  }
  tip.hidden = false;
  const left = box.left - view.left + (box.width - tip.offsetWidth) / 2;
  const above = box.top - view.top - tip.offsetHeight - 16;
  tip.style.left = Math.max(8, Math.min(left,view.width - tip.offsetWidth - 8)) + "px";
  tip.style.top = (above > 48 ? above : Math.min(box.bottom - view.top + 14, view.height - tip.offsetHeight - 8)) + "px";
}
document.addEventListener("keydown", e => { if (e.key === "Escape") clearPreview(); });
function renderPoints() {
  clearPreview();
  markers.clear();
  el("layers").hidden = !detail;
  const layer = el("points");
  layer.replaceChildren();
  if (!detail) return;
  const groups = new Map();
  for (const place of sortedLocations) {
    if (!place.point || !inDistrict(place) || !atlasProfile.includes(place)) continue;
    const key = place.point.join(",");
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(place);
  }
  for (const places of groups.values()) {
    const marker = document.createElement("button");
    marker.className = "map-point";
    const extra = places.some(p => p.accent);
    marker.classList.toggle("accent",extra);
    marker.classList.toggle("mixed",extra && places.some(p => !p.accent));
    marker.setAttribute("aria-label", places.map(p => atlasProfile.title(p)).join(", "));
    for (const p of places) markers.set(p,marker);
    watchPoint(marker, () => previewPoint(places));
    marker.setAttribute("aria-pressed", String(places.includes(pickedLocation)));
    positionPoint(marker, places[0].point);
    atlasProfile.stylePoint?.(marker, places);
    if (places.length > 1) marker.dataset.count = places.length;
    marker.onclick = () => {
      if (atlasProfile.pickPoint) return atlasProfile.pickPoint(places);
      if (places.length > 1) chooseAtPoint(places);
      else selectAtPoint(places[0]);
    };
    layer.append(marker);
  }
}
function selectAtPoint(place) {
  locate(place, false);
  if (pickedLocation) {
    const cards = el("location-groups").querySelectorAll('.place[aria-pressed="true"]');
    const card = Array.from(cards).find(item => !item.closest("details:not([open])"));
    card?.scrollIntoView({block:"nearest"});
  }
}
function chooseAtPoint(places) {
  const dialog = document.createElement("dialog");
  dialog.className = "point-list";
  dialog.setAttribute("aria-label","Локации в этой точке");
  const close = document.createElement("button");
  close.textContent = "Закрыть";
  function dismiss() {
    dialog.close();
    dialog.remove();
  }
  close.onclick = dismiss;
  const heading = document.createElement("h2");
  heading.textContent = "В этой точке · " + places.length;
  dialog.append(close, heading);
  for (const place of places) {
    const item = document.createElement("button");
    item.className = "place";
    const title = document.createElement("strong");
    title.textContent = atlasProfile.title(place);
    title.className = place.accent ? "point-key accent" : "point-key";
    const subtitle = document.createElement("span");
    subtitle.textContent = [atlasProfile.address(place), ...place.categories].filter(Boolean).join(" · ");
    item.append(title,subtitle);
    item.onclick = () => { dismiss(); selectAtPoint(place); };
    dialog.append(atlasProfile.decorate(item,place) || item);
  }
  dialog.onclose = () => dialog.remove();
  document.body.append(dialog);
  dialog.showModal();
}
function positionPoint(marker, [x,y]) {
  marker.style.left = x * 100 + "%";
  marker.style.top = y * 100 + "%";
}
function descriptionBlocks(value) {
  const blocks = document.createDocumentFragment();
  let paragraph = [];
  function flush() {
    if (!paragraph.length) return;
    const p = document.createElement("p");
    p.textContent = paragraph.join("\n");
    blocks.append(p);
    paragraph = [];
  }
  for (const line of value.split(/\r?\n/)) {
    const heading = /^(#{1,3})\s+(.+)$/.exec(line.trim());
    if (heading || !line.trim()) flush();
    if (heading) {
      const title = document.createElement(heading[1].length === 3 ? "h4" : "h3");
      title.textContent = heading[2];
      blocks.append(title);
    } else if (line.trim()) paragraph.push(line);
  }
  flush();
  return blocks;
}

function showInformation(subject) {
  const dialog = document.createElement("dialog");
  dialog.className = "point-list public-info";
  dialog.setAttribute("aria-label",subject.name);
  const close = document.createElement("button");
  close.textContent = "Закрыть";
  close.onclick = () => dialog.close();
  const heading = document.createElement("h2");
  heading.textContent = subject.name;
  dialog.append(close,heading,descriptionBlocks(subject.info));
  dialog.onclose = () => dialog.remove();
  document.body.append(dialog);
  dialog.showModal();
}
function mapSubject(index) {
  const id = index === null ? "city" : "district:" + districts[index][1];
  return {id, name:index === null ? "Аркхэм" : districts[index][0], map:true, info:mapNotes[id]};
}
function infoButton(subject) {
  if (atlasProfile.canEditNotes) return atlasProfile.noteButton(subject);
  if (!subject.info) return null;
  const button = document.createElement("button");
  button.className = "read-info";
  button.textContent = subject.map ? (subject.id === "city" ? "О городе" : "О районе") : "Описание";
  button.setAttribute("aria-label",button.textContent + " · " + subject.name);
  button.onclick = () => showInformation(subject);
  return button;
}
function updateNotes() {
  const crumb = document.querySelector(".crumb");
  const subject = mapSubject(detail ? selected : null);
  const key = subject.id + ":" + Boolean(atlasProfile.canEditNotes);
  if (crumb.dataset.subject !== key) {
    crumb.dataset.subject = key;
    crumb.querySelector(".note-button,.read-info")?.remove();
    const button = infoButton(subject);
    if (button) crumb.append(button);
  }
  el("info").querySelector(".selection-note")?.remove();
  const target = pickedLocation ?? (!detail && selected !== null ? mapSubject(selected) : null);
  if (!target || (pickedLocation && detail && atlasProfile.canEditNotes)) return;
  const button = infoButton(target);
  if (button) {
    button.classList.add("selection-note");
    el("selection").after(button);
  }
}
function updatePanel() {
  updateNotes();
  renderPoints();
  atlasProfile.updateEditor?.();
  const current = detail ? selected : hovered ?? selected;
  el("action").textContent = pickedLocation?.point ? "Показать на карте района" : "Открыть район";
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
function sizeMap(resizing = false) {
  if (!el("point-tip").hidden) clearPreview();
  const width = Math.min(viewport.clientWidth - 28, (viewport.clientHeight - 62) * ratio) * zoom;
  if (resizing && mapWidth) {
    panX *= width / mapWidth;
    panY *= width / mapWidth;
  }
  mapWidth = width;
  panBy(0,0);
  el("sheet").style.width = width + "px";
  el("sheet").style.height = width / ratio + "px";
  el("scale").textContent = Math.round(zoom * 100) + "%";
  el("minus").disabled = zoom <= 1;
  el("plus").disabled = zoom >= maxZoom;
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
  el("location-groups").querySelectorAll('.place[aria-pressed="true"]').forEach(card => card.setAttribute("aria-pressed","false"));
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
function locate(location, focusPoint = true) {
  if (pickedLocation === location) { resetSelection(); return; }
  const index = districts.findIndex(([name,file]) => (districtNamesInTable[file] ?? name) === location.district);
  if (detail) clearLocation();
  else choose(index < 0 ? null : index);
  pickedLocation = location;
  const cards = el("location-groups").querySelectorAll('[data-location-index="' + sortedLocations.indexOf(location) + '"]');
  cards.forEach(card => card.setAttribute("aria-pressed","true"));
  const group = cards[0]?.closest("details");
  if (group && !Array.from(cards).some(card => card.closest("details")?.open)) group.open = true;
  const address = atlasProfile.address(location) || "Адрес не указан";
  const square = location.square === "Outskirts" ? "Вне сетки" : location.square || "Квадрат не указан";
  const description = address + " · " + square;
  updatePanel();
  if (detail) {
    el("status").textContent = description;
    if (location.point && focusPoint) {
      setMarkers(true);
      if (zoom < 2) zoomAt(2 / zoom);
      const box = el("sheet").getBoundingClientRect();
      const view = viewport.getBoundingClientRect();
      panBy(view.left + view.width / 2 - box.left - location.point[0] * box.width,
            view.top + view.height / 2 - box.top - location.point[1] * box.height);
    }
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
function openDistrict(onReady) {
  if (detail) { city(); return; }
  if (selected === null) return;
  const target = pickedLocation?.point ? pickedLocation : null;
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
    if (typeof onReady === "function") onReady();
    else if (target && inDistrict(target)) locate(target);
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
  path.addEventListener("pointerenter",event => { if (event.pointerType === "touch") return; hovered = i; updatePanel(); });
  path.addEventListener("pointerleave",event => { if (event.pointerType === "touch") return; hovered = null; updatePanel(); });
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
const maxZoom = matchMedia("(any-pointer: coarse)").matches ? 8 : 4;
let mapWidth = 0;
function panBy(dx, dy) {
  if (!el("point-tip").hidden) clearPreview();
  // Keep at least one edge within reach, even after a rotation.
  const limit = (value,extent) => Math.max(-extent,Math.min(extent,value));
  panX = limit(panX + dx, mapWidth / 2);
  panY = limit(panY + dy, mapWidth / ratio / 2);
  el("sheet").style.transform = "translate(" + panX + "px," + panY + "px)";
}
function resetCamera() {
  zoom = 1;
  panX = panY = 0;
}
function zoomAt(factor, clientX, clientY, dx = 0, dy = 0) {
  const next = Math.min(maxZoom, Math.max(1, zoom * factor));
  if (next === zoom) return panBy(dx,dy);
  const view = viewport.getBoundingClientRect();
  const before = el("sheet").getBoundingClientRect();
  const x = (clientX ?? view.left + view.width / 2) - before.left - before.width / 2;
  const y = (clientY ?? view.top + view.height / 2) - before.top - before.height / 2;
  const scale = next / zoom;
  zoom = next;
  panX += dx + x * (1 - scale);
  panY += dy + y * (1 - scale);
  sizeMap();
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
// Keep taps on their original target. Once a gesture starts, the viewport
// handles the rest of it, including the transition from two fingers to one.
const fingers = new Map();
let moved = false;
function touchFrame() {
  const [a,b] = fingers.values();
  if (!b) return {x:a.x,y:a.y,span:0};
  return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,span:Math.hypot(a.x-b.x,a.y-b.y)};
}
viewport.addEventListener("pointerdown", event => {
  if (event.pointerType !== "touch") {
    if (!fingers.size) moved = false;
    return;
  }
  if (!fingers.size) {
    moved = false;
    clearPreview();
  }
  fingers.set(event.pointerId,{x:event.clientX,y:event.clientY});
  if (fingers.size > 1) moved = true;
});
viewport.addEventListener("pointermove", event => {
  const finger = fingers.get(event.pointerId);
  if (!finger) return;
  const before = touchFrame();
  if (!moved && Math.hypot(event.clientX - finger.x,event.clientY - finger.y) < 6) return;
  moved = true;
  finger.x = event.clientX;
  finger.y = event.clientY;
  const after = touchFrame();
  if (fingers.size > 2) return;
  const factor = before.span >= 8 && after.span >= 8 ? after.span / before.span : 1;
  zoomAt(factor,before.x,before.y,after.x-before.x,after.y-before.y);
});
function endTouch(event) {
  fingers.delete(event.pointerId);
}
for (const type of ["pointerup","pointercancel","lostpointercapture"]) {
  viewport.addEventListener(type,endTouch);
}
window.addEventListener("blur",()=>fingers.clear());
viewport.addEventListener("click",event=>{
  if (moved && event.detail) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
},true);
new ResizeObserver(()=>sizeMap(true)).observe(viewport);
city();








