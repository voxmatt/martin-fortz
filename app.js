const STORAGE_KEY = "fort-feature-ranker-v1";

const features = [
  { id: "bucket-elevator", name: "Bucket Elevator", category: "Build", icon: "pulley" },
  { id: "sandbox", name: "Sandbox", category: "Outdoor", icon: "sand" },
  { id: "trap-door", name: "Trap Door", category: "Secret", icon: "door" },
  { id: "in-floor-hammock", name: "In-floor Hammock", category: "Cozy", icon: "net" },
  { id: "secret-compartment", name: "Secret Compartment", category: "Secret", icon: "chest" },
  { id: "climbing-rope", name: "Climbing Rope", category: "Climb", icon: "rope" },
  { id: "balance-beam", name: "Balance Beam", category: "Climb", icon: "beam" },
  { id: "table-and-chairs", name: "Table and Chairs", category: "Hangout", icon: "table" },
  { id: "rock-wall", name: "Rock Wall", category: "Climb", icon: "wall" },
  { id: "cargo-net", name: "Cargo Net", category: "Climb", icon: "net" },
  { id: "flower-box", name: "Flower Box", category: "Details", icon: "flower" },
  { id: "secret-entrance", name: "Secret Entrance", category: "Secret", icon: "door" },
  { id: "zipline", name: "Zipline", category: "Fast", icon: "zip" },
  { id: "service-counter", name: "Service Counter", category: "Pretend", icon: "counter" },
  { id: "log-steps", name: "Log Steps", category: "Climb", icon: "steps" },
  { id: "shutters", name: "Shutters", category: "Details", icon: "window" },
  { id: "rings", name: "Rings", category: "Swing", icon: "rings" },
  { id: "mail-slot", name: "Mail Slot", category: "Pretend", icon: "mail" },
  { id: "mailbox", name: "Mailbox", category: "Pretend", icon: "mailbox" },
  { id: "firepole", name: "Firepole", category: "Fast", icon: "pole" },
  { id: "rope-jungle", name: "Rope Jungle", category: "Climb", icon: "rope" },
  { id: "chalkboard", name: "Chalkboard", category: "Creative", icon: "board" },
  { id: "speakeasy-door", name: "Speakeasy Door", category: "Secret", icon: "door" },
  { id: "dutch-door", name: "Dutch Door", category: "Details", icon: "door" },
  { id: "rope-jail", name: "Rope Jail", category: "Pretend", icon: "jail" },
  { id: "music-rail", name: "Music Rail", category: "Creative", icon: "music" },
  { id: "2x4-ladder", name: "2x4 Ladder", category: "Climb", icon: "ladder" },
  { id: "lookout-tower", name: "Lookout tower", category: "Build", icon: "tower" },
  { id: "hammock", name: "Hammock", category: "Cozy", icon: "hammock" },
  { id: "seesaw", name: "Seesaw", category: "Motion", icon: "seesaw" },
  { id: "parent-swings-bench", name: "Parent Swings/ Bench", category: "Hangout", icon: "bench" },
  { id: "clothesline-and-bucket", name: "Clothesline and Bucket", category: "Pretend", icon: "pulley" },
  { id: "crawl-tunnel", name: "Crawl Tunnel", category: "Secret", icon: "tunnel" },
  { id: "slide", name: "Slide", category: "Fast", icon: "slide" },
  { id: "ramp", name: "Ramp", category: "Climb", icon: "ramp" },
  { id: "skylight", name: "Skylight", category: "Details", icon: "skylight" },
  { id: "net-loft", name: "Net loft", category: "Cozy", icon: "net" },
  { id: "signs", name: "Signs", category: "Details", icon: "sign" },
  { id: "reading-nook", name: "Reading Nook", category: "Cozy", icon: "book" },
  { id: "storage-chest", name: "Storage Chest", category: "Storage", icon: "chest" },
  { id: "lighting-lanterns", name: "Lighting/Lanterns", category: "Details", icon: "lantern" },
  { id: "tire-swing", name: "Tire Swing", category: "Swing", icon: "tire" },
  { id: "monkey-bars", name: "Monkey Bars", category: "Climb", icon: "bars" },
  { id: "talk-tube", name: "Talk Tube", category: "Pretend", icon: "tube" },
  { id: "ships-ladder", name: "Ships Ladder", category: "Climb", icon: "ladder" },
  { id: "bridge", name: "Bridge", category: "Build", icon: "bridge" },
  { id: "swings", name: "Swings", category: "Swing", icon: "swing" },
  { id: "shelving-cabinets", name: "Shelving/ Cabinets", category: "Storage", icon: "shelf" },
  { id: "mud-kitchen", name: "Mud Kitchen", category: "Pretend", icon: "kitchen" },
  { id: "play-kitchen", name: "Play Kitchen", category: "Pretend", icon: "kitchen" },
  { id: "chair-hammock", name: "Chair Hammock", category: "Cozy", icon: "hammock" },
  { id: "tree-net", name: "Tree Net", category: "Climb", icon: "net" },
  { id: "doorbell", name: "Doorbell", category: "Details", icon: "bell" },
  { id: "desk", name: "Desk", category: "Hangout", icon: "desk" },
  { id: "foldup-table", name: "Foldup Table", category: "Hangout", icon: "table" },
  { id: "flag", name: "Flag", category: "Details", icon: "flag" },
  { id: "cubbies", name: "Cubbies", category: "Storage", icon: "cubbies" },
  { id: "rope-ladder", name: "Rope Ladder", category: "Climb", icon: "ladder" },
  { id: "coat-hooks", name: "Coat Hooks", category: "Storage", icon: "hooks" },
  { id: "loft", name: "Loft", category: "Build", icon: "loft" },
  { id: "stage-theater", name: "Stage/Theater", category: "Creative", icon: "stage" },
  { id: "rope-bridge", name: "Rope Bridge", category: "Build", icon: "bridge" },
  { id: "balance-platform", name: "Balance Platform", category: "Climb", icon: "platform" },
  { id: "peephole", name: "Peephole", category: "Secret", icon: "peephole" },
  { id: "ninja-course", name: "Ninja Course", category: "Climb", icon: "ninja" }
];

const featureMap = new Map(features.map((feature) => [feature.id, feature]));
const featureList = document.querySelector("#feature-list");
const template = document.querySelector("#feature-card-template");
const kidNameInput = document.querySelector("#kid-name");
const searchInput = document.querySelector("#search");
const resetButton = document.querySelector("#reset-list");
const shuffleButton = document.querySelector("#shuffle-top");
const copyButton = document.querySelector("#copy-ranking");
const featureCount = document.querySelector("#feature-count");
const topPicks = document.querySelector("#top-picks");
const saveStateEl = document.querySelector("#save-state");

let state = loadState();
let draggedId = null;
let dropTarget = null;
let dropSlot = null;
let dragHeight = 0;
let dragCard = null;
let dragPointerId = null;
let dragOffset = { x: 0, y: 0 };
let dragStart = { x: 0, y: 0 };
let isPointerDragging = false;

function loadState() {
  const fallback = {
    kidName: "",
    order: features.map((feature) => feature.id)
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || !Array.isArray(saved.order)) return fallback;
    const knownIds = new Set(features.map((feature) => feature.id));
    const savedOrder = saved.order.filter((id) => knownIds.has(id));
    const missing = features.map((feature) => feature.id).filter((id) => !savedOrder.includes(id));
    return {
      kidName: typeof saved.kidName === "string" ? saved.kidName : "",
      order: [...savedOrder, ...missing]
    };
  } catch {
    return fallback;
  }
}

function persistState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  saveStateEl.textContent = "Saved locally";
}

function render() {
  kidNameInput.value = state.kidName;
  const query = searchInput.value.trim().toLowerCase();
  const visibleIds = state.order.filter((id) => {
    const feature = featureMap.get(id);
    return !query || feature.name.toLowerCase().includes(query) || feature.category.toLowerCase().includes(query);
  });

  featureList.replaceChildren(...visibleIds.map((id) => createCard(id)));
  featureCount.textContent = `${features.length} features`;
  topPicks.textContent = `Top 5: ${state.order.slice(0, 5).map((id) => featureMap.get(id).name).join(", ")}`;
}

function createCard(id) {
  const feature = featureMap.get(id);
  const index = state.order.indexOf(id);
  const card = template.content.firstElementChild.cloneNode(true);
  card.dataset.id = id;
  card.querySelector(".rank").textContent = index + 1;
  card.querySelector(".feature-art").innerHTML = renderIcon(feature.icon);
  card.querySelector(".feature-copy strong").textContent = feature.name;
  card.setAttribute("aria-label", `${index + 1}. ${feature.name}`);
  card.addEventListener("pointerdown", (event) => startPointerDrag(event, card, id));
  card.addEventListener("mousedown", (event) => startMouseDrag(event, card, id));

  return card;
}

function startPointerDrag(event, card, id) {
  if (event.button !== undefined && event.button !== 0) return;
  initializeDrag(event, card, id);
  card.setPointerCapture?.(event.pointerId);
  card.addEventListener("pointermove", handlePointerMove);
  card.addEventListener("pointerup", handlePointerUp);
  card.addEventListener("pointercancel", handlePointerCancel);
}

function startMouseDrag(event, card, id) {
  if (event.button !== 0) return;
  event.preventDefault();
  if (!dragCard) {
    initializeDrag(event, card, id);
  }
  document.addEventListener("mousemove", handleMouseMove);
  document.addEventListener("mouseup", handleMouseUp);
}

function initializeDrag(event, card, id) {
  const rect = card.getBoundingClientRect();
  draggedId = id;
  dragCard = card;
  dragPointerId = event.pointerId ?? null;
  dragHeight = rect.height;
  dragOffset = { x: event.clientX - rect.left, y: event.clientY - rect.top };
  dragStart = { x: event.clientX, y: event.clientY };
  isPointerDragging = false;
}

function handlePointerMove(event) {
  if (!dragCard || event.pointerId !== dragPointerId) return;
  moveDrag(event);
}

function handleMouseMove(event) {
  if (!dragCard) return;
  moveDrag(event);
}

function moveDrag(event) {
  const distance = Math.hypot(event.clientX - dragStart.x, event.clientY - dragStart.y);
  if (!isPointerDragging && distance < 6) return;
  if (!isPointerDragging) beginPointerDrag(event);

  event.preventDefault();
  dragCard.style.left = `${event.clientX - dragOffset.x}px`;
  dragCard.style.top = `${event.clientY - dragOffset.y}px`;
  updatePointerDropTarget(event.clientX, event.clientY);
}

function beginPointerDrag(event) {
  const rect = dragCard.getBoundingClientRect();
  isPointerDragging = true;
  document.body.classList.add("is-sorting");
  dragCard.classList.add("is-dragging", "is-pointer-dragging");
  dragCard.style.width = `${rect.width}px`;
  dragCard.style.height = `${rect.height}px`;
  dragCard.style.left = `${event.clientX - dragOffset.x}px`;
  dragCard.style.top = `${event.clientY - dragOffset.y}px`;

  const slot = getDropSlot();
  slot.style.setProperty("--drop-height", `${dragHeight}px`);
  dragCard.insertAdjacentElement("afterend", slot);
  requestAnimationFrame(() => slot.classList.add("is-open"));
}

function updatePointerDropTarget(x, y) {
  if (!dragCard) return;

  const target = document.elementFromPoint(x, y);
  const card = target?.closest(".feature-card");
  if (card && featureList.contains(card) && card !== dragCard) {
    setDropTarget(card, y);
    return;
  }

  const listRect = featureList.getBoundingClientRect();
  if (y > listRect.bottom - 22) {
    setDropTargetAfterLast();
  }
}

function handlePointerUp(event) {
  if (!dragCard || event.pointerId !== dragPointerId) return;
  finishDrag(event.pointerId);
}

function handleMouseUp() {
  if (!dragCard) return;
  finishDrag(null);
}

function finishDrag(pointerId) {
  const sourceId = draggedId;
  const target = dropTarget;
  const shouldMove = isPointerDragging && sourceId && target;
  const card = dragCard;
  cleanupPointerDrag(card, pointerId);

  if (shouldMove) {
    moveTo(sourceId, target.id, target.position);
  }
}

function handlePointerCancel(event) {
  if (!dragCard || event.pointerId !== dragPointerId) return;
  cleanupPointerDrag(dragCard, event.pointerId);
}

function cleanupPointerDrag(card, pointerId) {
  if (pointerId !== null) {
    card.releasePointerCapture?.(pointerId);
  }
  card.removeEventListener("pointermove", handlePointerMove);
  card.removeEventListener("pointerup", handlePointerUp);
  card.removeEventListener("pointercancel", handlePointerCancel);
  document.removeEventListener("mousemove", handleMouseMove);
  document.removeEventListener("mouseup", handleMouseUp);
  card.classList.remove("is-dragging", "is-pointer-dragging");
  card.removeAttribute("style");
  document.body.classList.remove("is-sorting");
  resetDragState();
}

function setDropTarget(card, pointerY) {
  if (!draggedId || card.dataset.id === draggedId) return;
  clearDropClasses();
  const rect = card.getBoundingClientRect();
  const position = pointerY < rect.top + rect.height / 2 ? "before" : "after";
  dropTarget = { id: card.dataset.id, position };
  const slot = getDropSlot();
  slot.style.setProperty("--drop-height", `${Math.max(dragHeight, rect.height)}px`);
  card.insertAdjacentElement(position === "before" ? "beforebegin" : "afterend", slot);
  requestAnimationFrame(() => slot.classList.add("is-open"));
}

function setDropTargetAfterLast() {
  const visibleCards = [...featureList.querySelectorAll(".feature-card:not(.is-dragging)")];
  const lastCard = visibleCards.at(-1);
  if (!lastCard) return;

  dropTarget = { id: lastCard.dataset.id, position: "after" };
  const slot = getDropSlot();
  slot.style.setProperty("--drop-height", `${Math.max(dragHeight, lastCard.getBoundingClientRect().height)}px`);
  featureList.append(slot);
  requestAnimationFrame(() => slot.classList.add("is-open"));
}

function clearDropClasses() {
  dropSlot?.remove();
}

function getDropSlot() {
  if (dropSlot) return dropSlot;
  dropSlot = document.createElement("li");
  dropSlot.className = "drop-slot";
  dropSlot.setAttribute("aria-hidden", "true");
  return dropSlot;
}

function resetDragState() {
  draggedId = null;
  dropTarget = null;
  dragHeight = 0;
  dragCard = null;
  dragPointerId = null;
  dragOffset = { x: 0, y: 0 };
  dragStart = { x: 0, y: 0 };
  isPointerDragging = false;
  clearDropClasses();
  dropSlot = null;
}

function moveTo(sourceId, targetId, position) {
  if (sourceId === targetId) return;
  const next = state.order.filter((id) => id !== sourceId);
  const targetIndex = next.indexOf(targetId);
  next.splice(position === "before" ? targetIndex : targetIndex + 1, 0, sourceId);
  state.order = next;
  persistState();
  render();
}

function handleListDragOver(event) {
  if (!draggedId) return;
  event.preventDefault();

  const card = event.target.closest(".feature-card");
  if (card && featureList.contains(card)) {
    setDropTarget(card, event.clientY);
    return;
  }

  setDropTargetAfterLast();
}

function handleListDrop(event) {
  event.preventDefault();
  if (!draggedId || !dropTarget) {
    resetDragState();
    return;
  }

  moveTo(draggedId, dropTarget.id, dropTarget.position);
  resetDragState();
}

function shuffleList() {
  const next = [...state.order];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  state.order = next;
  persistState();
  render();
}

async function copyRanking() {
  const owner = state.kidName ? `${state.kidName}'s fort ranking` : "Fort feature ranking";
  const text = [
    owner,
    "",
    ...state.order.map((id, index) => `${index + 1}. ${featureMap.get(id).name}`)
  ].join("\n");

  try {
    await navigator.clipboard.writeText(text);
    copyButton.textContent = "Copied";
  } catch {
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "fort-feature-ranking.txt";
    anchor.click();
    URL.revokeObjectURL(url);
    copyButton.textContent = "Downloaded";
  }

  setTimeout(() => {
    copyButton.textContent = "Copy ranking";
  }, 1300);
}

function renderIcon(type) {
  const parts = {
    pulley: '<line x1="24" y1="8" x2="24" y2="34"/><circle cx="24" cy="10" r="7"/><path d="M15 34h18l-3 9H18z"/><path d="M14 34q10 7 20 0"/>',
    sand: '<path d="M7 38q16-13 34 0v7H7z"/><circle cx="15" cy="22" r="5"/><circle cx="28" cy="19" r="4"/><path d="M35 8l5 10l-10 1z"/>',
    door: '<path d="M14 8h22v36H14z"/><line x1="14" y1="25" x2="36" y2="25"/><circle cx="31" cy="29" r="2"/>',
    net: '<path d="M7 10h34v30H7z"/><path d="M7 20h34M7 30h34M18 10v30M30 10v30"/><path d="M7 10l34 30M41 10L7 40"/>',
    chest: '<path d="M9 20h32v20H9z"/><path d="M13 20q12-15 24 0"/><path d="M24 20v20"/><rect x="21" y="27" width="6" height="5"/>',
    rope: '<path d="M24 6c-4 8 4 12 0 20s4 11 0 18"/><path d="M18 13h12M18 25h12M18 37h12"/>',
    beam: '<path d="M6 31h36v6H6z"/><circle cx="14" cy="40" r="3"/><circle cx="34" cy="40" r="3"/>',
    table: '<path d="M10 20h28v7H10z"/><path d="M15 27v15M33 27v15M6 31h9M33 31h9"/>',
    wall: '<path d="M10 7h28v36H10z"/><circle cx="17" cy="16" r="3"/><circle cx="31" cy="14" r="3"/><circle cx="23" cy="27" r="3"/><circle cx="33" cy="36" r="3"/><circle cx="16" cy="38" r="3"/>',
    flower: '<rect x="8" y="31" width="32" height="9"/><path d="M16 31v-8M24 31v-10M32 31v-8"/><circle cx="16" cy="21" r="4"/><circle cx="24" cy="18" r="4"/><circle cx="32" cy="21" r="4"/>',
    zip: '<path d="M5 12h38"/><path d="M31 12l-9 12"/><circle cx="31" cy="12" r="4"/><path d="M19 24h8l-4 16z"/>',
    counter: '<path d="M7 22h34v7H7z"/><path d="M11 29h26v12H11z"/><path d="M14 18h8M26 18h8"/>',
    steps: '<path d="M8 38h9v-8h9v-8h9v-8h7"/><path d="M8 42h34"/>',
    window: '<path d="M10 11h28v27H10z"/><path d="M24 11v27M10 24h28"/><path d="M6 18h4M38 18h4"/>',
    rings: '<path d="M16 7v16M32 7v16"/><circle cx="16" cy="30" r="8"/><circle cx="32" cy="30" r="8"/>',
    mail: '<path d="M9 17h30v18H9z"/><path d="M9 17l15 12l15-12"/>',
    mailbox: '<path d="M11 21q0-12 13-12t13 12v13H11z"/><path d="M24 34v10M16 44h16"/><path d="M31 15h8v8h-8z"/>',
    pole: '<path d="M24 5v39"/><path d="M19 10h10M19 39h10"/><path d="M30 21q-13 3-7 14"/>',
    jail: '<path d="M9 9h30v32H9z"/><path d="M16 9v32M24 9v32M32 9v32"/>',
    music: '<path d="M14 14h22v18"/><circle cx="14" cy="35" r="5"/><circle cx="36" cy="32" r="5"/><path d="M14 14v21"/>',
    ladder: '<path d="M15 6v38M33 6v38"/><path d="M15 13h18M15 22h18M15 31h18M15 40h18"/>',
    tower: '<path d="M13 16h22v25H13z"/><path d="M10 16h28L34 7H14z"/><path d="M18 41v-9h12v9"/><path d="M17 22h5M27 22h5"/>',
    hammock: '<path d="M7 15v27M41 15v27"/><path d="M7 24q17 19 34 0"/><path d="M12 26h24"/>',
    seesaw: '<path d="M7 31l34-11"/><path d="M22 34l5-15l8 15z"/><circle cx="10" cy="30" r="4"/><circle cx="39" cy="20" r="4"/>',
    bench: '<path d="M11 21h26v8H11z"/><path d="M14 29v12M34 29v12"/><path d="M8 17h32"/>',
    tunnel: '<path d="M8 40V24q0-14 16-14t16 14v16"/><path d="M16 40V25q0-7 8-7t8 7v15"/>',
    slide: '<path d="M12 10h12v11q0 10 16 13v8q-27-5-28-22z"/><path d="M12 10h-5M24 10h7"/>',
    ramp: '<path d="M7 39h34L41 25z"/><path d="M15 35h5M25 32h5M34 29h5"/>',
    skylight: '<path d="M10 25l14-16l14 16z"/><path d="M16 25h16v13H16z"/><path d="M24 11v27"/>',
    sign: '<path d="M8 14h32v15H8z"/><path d="M24 29v15"/><path d="M17 44h14"/>',
    book: '<path d="M8 13q10-6 16 2q6-8 16-2v26q-10-5-16 2q-6-7-16-2z"/><path d="M24 15v26"/>',
    lantern: '<path d="M18 16h12l4 21H14z"/><path d="M18 16q0-8 6-8t6 8"/><path d="M18 25h12"/>',
    tire: '<path d="M24 5v12"/><circle cx="24" cy="29" r="13"/><circle cx="24" cy="29" r="6"/>',
    bars: '<path d="M8 10h32"/><path d="M12 10v30M20 10v30M28 10v30M36 10v30"/>',
    tube: '<path d="M11 19q13-14 26 0"/><path d="M12 20v14M36 20v14"/><circle cx="12" cy="35" r="5"/><circle cx="36" cy="35" r="5"/>',
    bridge: '<path d="M6 30q18-14 36 0"/><path d="M6 38h36"/><path d="M10 27v11M18 23v15M30 23v15M38 27v11"/>',
    swing: '<path d="M10 8h28"/><path d="M17 8v24M31 8v24"/><path d="M15 32h18v6H15z"/>',
    shelf: '<path d="M10 10h28v31H10z"/><path d="M10 20h28M10 31h28"/><path d="M21 20v21"/>',
    kitchen: '<path d="M10 15h28v27H10z"/><path d="M14 22h10M29 22h5"/><circle cx="18" cy="33" r="5"/><path d="M28 31h7"/>',
    bell: '<path d="M18 22q0-8 6-8t6 8v10h5H13h5z"/><path d="M21 37h6"/><path d="M24 9v5"/>',
    desk: '<path d="M9 21h30v7H9z"/><path d="M14 28v14M34 28v14"/><path d="M17 17h14"/>',
    flag: '<path d="M14 6v38"/><path d="M14 8h25l-5 8l5 8H14z"/>',
    cubbies: '<path d="M9 10h30v30H9z"/><path d="M9 25h30M24 10v30"/>',
    hooks: '<path d="M10 13h28"/><path d="M16 13v14q0 8 8 8t8-8"/><path d="M32 13v9"/>',
    loft: '<path d="M8 31h32v10H8z"/><path d="M12 17h24v14H12z"/><path d="M17 17V8h14v9"/>',
    stage: '<path d="M8 30h32v11H8z"/><path d="M12 30q12-17 24 0"/><path d="M16 18l8 5l8-5"/>',
    platform: '<path d="M11 23h26v9H11z"/><path d="M15 32v10M33 32v10"/><path d="M9 18h30"/>',
    peephole: '<path d="M14 8h20v34H14z"/><circle cx="24" cy="22" r="6"/><circle cx="24" cy="22" r="2"/>',
    ninja: '<path d="M8 11h32"/><path d="M13 11l4 15M24 11v18M35 11l-4 15"/><circle cx="17" cy="33" r="5"/><circle cx="31" cy="33" r="5"/>',
    board: '<path d="M8 12h32v24H8z"/><path d="M14 31h12M31 31h5"/>'
  };

  return `<svg viewBox="0 0 48 48" role="img" focusable="false" aria-hidden="true">
    <g fill="#f7c96b" stroke="#4c3728" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
      ${parts[type] || parts.sign}
    </g>
  </svg>`;
}

kidNameInput.addEventListener("input", () => {
  state.kidName = kidNameInput.value.trim();
  persistState();
});

searchInput.addEventListener("input", render);
resetButton.addEventListener("click", () => {
  state = { kidName: state.kidName, order: features.map((feature) => feature.id) };
  persistState();
  render();
});
shuffleButton.addEventListener("click", shuffleList);
copyButton.addEventListener("click", copyRanking);
featureList.addEventListener("dragover", handleListDragOver);
featureList.addEventListener("drop", handleListDrop);

render();
