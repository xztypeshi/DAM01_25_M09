// Dades base (els dos mòduls que has passat)
const MODULES = {
  "0373": {
    nombre: "Llenguatges de Marques",
    color: "#f59e0b",
    icon: "🎨",
    ras: [
      { id: 1, titulo: "Reconeix les característiques de llenguatges de marques", descripcion: "Analitzant i interpretant fragments de codi", uf: "UF1, UF3", horas: 15, profesor: "alicia.vazquez@itb.cat", fechaInicio: "22/09/2025", fechaFin: "03/11/2025", progreso: 0, recursos: [] },
      { id: 2, titulo: "Utilitza llenguatges de marques per al web", descripcion: "Analitzant l'estructura dels documents i identificant elements", uf: "UF1", horas: 25, profesor: "alicia.vazquez@itb.cat", fechaInicio: "13/10/2025", fechaFin: "24/11/2025", progreso: 0, recursos: [] },
      { id: 3, titulo: "Accedeix i manipula documents web", descripcion: "Utilitzant llenguatges de guions de client", uf: "UF2", horas: 5, profesor: "alicia.vazquez@itb.cat", fechaInicio: "24/11/2025", fechaFin: "15/12/2025", progreso: 0, recursos: [] },
      { id: 4, titulo: "Estableix mecanismes de validació", descripcion: "Utilitzant mètodes per definir sintaxi i estructura de documents", uf: "UF1, UF3", horas: 5, profesor: "alicia.vazquez@itb.cat", fechaInicio: "29/09/2025", fechaFin: "03/11/2025", progreso: 0, recursos: [] },
      { id: 5, titulo: "Realitza conversions sobre documents", descripcion: "Utilitzant tècniques, llenguatges i eines de processament", uf: "UF2", horas: 5, profesor: "alicia.vazquez@itb.cat", fechaInicio: "24/11/2025", fechaFin: "15/12/2025", progreso: 0, recursos: [] },
      { id: 6, titulo: "Gestiona formats d'intercanvi de dades", descripcion: "Analitzant i utilitzant tecnologies d'emmagatzematge i consulta", uf: "UF1, UF3", horas: 5, profesor: "alicia.vazquez@itb.cat", fechaInicio: "24/11/2025", fechaFin: "15/12/2025", progreso: 0, recursos: [] },
      { id: 7, titulo: "Opera amb sistemes empresarials (ERP)", descripcion: "Realitzant tasques d'importació, integració i extracció d'informació", uf: "", horas: 6, profesor: "alicia.vazquez@itb.cat", fechaInicio: "15/12/2025", fechaFin: "19/12/2025", progreso: 0, recursos: [] }
    ]
  },
  "0490": {
    nombre: "Programació de Serveis",
    color: "#06b6d4",
    icon: "🌐",
    ras: [
      { id: 1, titulo: "Desenvolupa aplicacions amb múltiples processos", descripcion: "Reconeixent i aplicant principis de programació paral·lela", uf: "UF2", horas: 25, profesor: "alicia.vazquez@itb.cat", fechaInicio: "12/01/2026", fechaFin: "29/05/2026", progreso: 0, recursos: [] },
      { id: 2, titulo: "Desenvolupa aplicacions multifil", descripcion: "Analitzant i aplicant llibreries específiques (threads)", uf: "UF2", horas: "", profesor: "alicia.vazquez@itb.cat", fechaInicio: "12/01/2026", fechaFin: "29/05/2026", progreso: 0, recursos: [] },
      { id: 3, titulo: "Programa comunicació en xarxa", descripcion: "Emprant sockets i analitzant l'escenari d'execució", uf: "UF3", horas: 26, profesor: "alicia.vazquez@itb.cat", fechaInicio: "12/01/2026", fechaFin: "29/05/2026", progreso: 0, recursos: [] },
      { id: 4, titulo: "Desenvolupa serveis en xarxa", descripcion: "Utilitzant llibreries i aplicant criteris d'eficiència", uf: "UF3", horas: "", profesor: "alicia.vazquez@itb.cat", fechaInicio: "12/01/2026", fechaFin: "29/05/2026", progreso: 0, recursos: [] },
      { id: 5, titulo: "Protegeix aplicacions i dades", descripcion: "Definint i aplicant criteris de seguretat en accés i transmissió", uf: "UF1", horas: 15, profesor: "alicia.vazquez@itb.cat", fechaInicio: "12/01/2026", fechaFin: "29/05/2026", progreso: 0, recursos: [] }
    ]
  }
};

// Persistència: localStorage (simple i offline)
const STORAGE_KEY = "itb-exercicis-v1";

// JSON estàtic al repo (GitHub Pages)
const LAST_STATIC_JSON_URL = "./exports/exercicis-ULTIM.json";

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return { exercises: {} };
  try { return JSON.parse(raw); } catch { return { exercises: {} }; }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

let state = loadState();

const $modules = document.getElementById("modules");
const $search = document.getElementById("search");
const $modal = document.getElementById("modal");
const $modalTitle = document.getElementById("modalTitle");
const $modalSub = document.getElementById("modalSub");
const $exerciseList = document.getElementById("exerciseList");
const $raStats = document.getElementById("raStats");

const $exTitle = document.getElementById("exTitle");
const $exDesc = document.getElementById("exDesc");
const $exDate = document.getElementById("exDate");
const $exProg = document.getElementById("exProg");
const $exFiles = document.getElementById("exFiles");
const $btnAddExercise = document.getElementById("btnAddExercise");

const $btnExport = document.getElementById("btnExport");
const $btnDownloadLast = document.getElementById("btnDownloadLast");
const $importFile = document.getElementById("importFile");
const $btnReset = document.getElementById("btnReset");

let current = null; // { moduleId, raId }

function keyFor(moduleId, raId) {
  return `${moduleId}::${raId}`;
}

function getExercises(moduleId, raId) {
  return state.exercises[keyFor(moduleId, raId)] || [];
}

function setExercises(moduleId, raId, items) {
  state.exercises[keyFor(moduleId, raId)] = items;
  saveState(state);
}

function formatDate(iso) {
  if (!iso) return "—";
  return iso.split("-").reverse().join("/");
}

function matchesSearch(text, q) {
  if (!q) return true;
  return (text || "").toLowerCase().includes(q.toLowerCase());
}

// FileReader: llegir fitxers del sistema de l'usuari
function fileToDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("No s'ha pogut llegir el fitxer"));
    reader.onload = () => resolve(String(reader.result || ""));
    reader.readAsDataURL(file);
  });
}

// Descargar un objeto como JSON usando Blob + URL.createObjectURL() [web:75][web:120]
function downloadJsonObject(filename, obj) {
  const json = JSON.stringify(obj, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob); // [web:120]
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();

  // Nota: si alguna vez falla en algún navegador, se puede retrasar el revoke unos ms.
  URL.revokeObjectURL(url);
}

function renderModules() {
  const q = $search.value.trim();
  $modules.innerHTML = "";

  Object.entries(MODULES).forEach(([moduleId, mod]) => {
    const card = document.createElement("section");
    card.className = "card";
    card.style.setProperty("--c", mod.color);

    const head = document.createElement("div");
    head.className = "card__head";
    head.innerHTML = `
      <div class="modtitle">
        <span class="badge"></span>
        <div>
          <div class="modname">${mod.icon} ${moduleId} · ${mod.nombre}</div>
          <div class="modmeta">${mod.ras.length} RAs</div>
        </div>
      </div>
      <div class="pill" title="Tema fosc minimalista">offline · local</div>
    `;
    card.appendChild(head);

    mod.ras.forEach((ra) => {
      const textBlob = `${moduleId} ${mod.nombre} ${ra.titulo} ${ra.descripcion} ${ra.uf} ${ra.profesor}`;
      if (!matchesSearch(textBlob, q)) return;

      const items = getExercises(moduleId, ra.id);
      const avg = items.length
        ? Math.round(items.reduce((a, e) => a + (Number(e.progreso) || 0), 0) / items.length)
        : 0;

      const row = document.createElement("div");
      row.className = "ra";
      row.innerHTML = `
        <div class="ra__left">
          <div class="ra__title">${ra.id}. ${ra.titulo}</div>
          <div class="ra__desc">${ra.descripcion}</div>
          <div class="ra__tags">
            <span class="tag">${ra.uf || "—"}</span>
            <span class="tag">${ra.horas || "—"} h</span>
            <span class="tag">${formatDate(ra.fechaInicio)} → ${formatDate(ra.fechaFin)}</span>
          </div>
        </div>
        <div class="ra__right">
          <div class="small">${items.length} exercicis · ${avg}%</div>
          <button class="iconbtn" type="button" aria-label="Obrir RA">Obrir</button>
        </div>
      `;

      row.querySelector("button").addEventListener("click", () => openRA(moduleId, ra.id));
      card.appendChild(row);
    });

    $modules.appendChild(card);
  });
}

function openRA(moduleId, raId) {
  current = { moduleId, raId };
  const mod = MODULES[moduleId];
  const ra = mod.ras.find(r => r.id === raId);

  $modalTitle.textContent = `${mod.icon} ${moduleId} · RA ${raId}`;
  $modalSub.textContent = `${ra.titulo} · ${ra.uf || "—"} · ${ra.profesor}`;

  $exTitle.value = "";
  $exDesc.value = "";
  $exDate.value = new Date().toISOString().slice(0, 10);
  $exProg.value = 0;
  $exFiles.value = "";

  renderExerciseList();
  $modal.showModal();
}

function renderExerciseList() {
  const { moduleId, raId } = current;
  const items = getExercises(moduleId, raId);

  $raStats.textContent = `${items.length} exercicis guardats`;

  if (!items.length) {
    $exerciseList.innerHTML =
      `<div class="item"><div class="item__title">Encara no hi ha exercicis.</div><div class="item__desc">Afegeix el primer a l'esquerra.</div></div>`;
    return;
  }

  $exerciseList.innerHTML = "";
  items
    .slice()
    .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""))
    .forEach((ex) => {
      const el = document.createElement("div");
      el.className = "item";

      const filesHtml = (ex.recursos || []).map(r => {
        const safeName = (r.name || "fitxer").replace(/"/g, "&quot;");
        return `<a class="filelink" href="${r.dataUrl}" download="${safeName}">${safeName}</a>`;
      }).join("");

      el.innerHTML = `
        <div class="item__top">
          <div>
            <div class="item__title">${ex.titulo}</div>
            <div class="item__meta">
              <span>${formatDate(ex.fecha)}</span>
              <span>${Number(ex.progreso) || 0}%</span>
              <span>${(ex.recursos || []).length} fitxers</span>
            </div>
            ${ex.descripcion ? `<div class="item__desc">${escapeHtml(ex.descripcion)}</div>` : ""}
            ${(ex.recursos || []).length ? `<div class="files">${filesHtml}</div>` : ""}
          </div>
          <button class="iconbtn" type="button">Esborra</button>
        </div>
      `;

      el.querySelector("button").addEventListener("click", () => deleteExercise(ex.id));
      $exerciseList.appendChild(el);
    });
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function deleteExercise(exId) {
  const { moduleId, raId } = current;
  const items = getExercises(moduleId, raId).filter(e => e.id !== exId);
  setExercises(moduleId, raId, items);
  renderModules();
  renderExerciseList();
}

$modal.addEventListener("close", () => {
  current = null;
});

$search.addEventListener("input", renderModules);

document.getElementById("modal").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!current) return;

  const titulo = $exTitle.value.trim();
  if (!titulo) return;

  const descripcion = $exDesc.value.trim();
  const fecha = $exDate.value;
  const progreso = Number($exProg.value) || 0;

  let recursos = [];
  const files = Array.from($exFiles.files || []);

  try {
    for (const f of files) {
      const dataUrl = await fileToDataURL(f);
      recursos.push({ name: f.name, type: f.type, size: f.size, dataUrl });
    }
  } catch {
    alert("Error llegint algun fitxer. Prova amb fitxers més petits.");
    return;
  }

  const { moduleId, raId } = current;
  const items = getExercises(moduleId, raId);

  items.push({
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()),
    titulo,
    descripcion,
    fecha,
    progreso: Math.max(0, Math.min(100, progreso)),
    recursos,
    createdAt: new Date().toISOString()
  });

  try {
    setExercises(moduleId, raId, items);
  } catch {
    alert("No s'ha pogut guardar: potser t'has quedat sense espai a localStorage (fitxers massa grans).");
    return;
  }

  renderModules();
  renderExerciseList();

  $exTitle.value = "";
  $exDesc.value = "";
  $exProg.value = 0;
  $exFiles.value = "";
});

// Export / Import
$btnExport.addEventListener("click", () => {
  const stamp = new Date().toISOString().slice(0, 19).replaceAll(":", "-");
  downloadJsonObject(`exercicis-${stamp}.json`, state);
});

// Botó "Descargar último JSON": baja el JSON estático del repo (./exports/...) [web:105]
$btnDownloadLast.addEventListener("click", async () => {
  try {
    const res = await fetch(LAST_STATIC_JSON_URL, { cache: "no-store" }); // [web:105]
    if (!res.ok) throw new Error("No encontrado");

    const text = await res.text();
    const parsed = JSON.parse(text); // validación rápida (si no es JSON, salta al catch)

    downloadJsonObject("exercicis-ULTIM.json", parsed);
  } catch {
    alert("No se ha podido descargar. ¿Existe ./exports/exercicis-ULTIM.json en el repo?");
  }
});

$importFile.addEventListener("change", async () => {
  const file = $importFile.files?.[0];
  if (!file) return;

  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== "object" || !parsed.exercises) throw new Error("Format incorrecte");
    state = parsed;
    saveState(state);
    renderModules();
    alert("Importació feta.");
  } catch {
    alert("No s'ha pogut importar aquest JSON.");
  } finally {
    $importFile.value = "";
  }
});

$btnReset.addEventListener("click", () => {
  if (!confirm("Vols esborrar totes les dades guardades en aquest navegador?")) return;
  localStorage.removeItem(STORAGE_KEY);
  state = loadState();
  renderModules();
});

// init
renderModules();
