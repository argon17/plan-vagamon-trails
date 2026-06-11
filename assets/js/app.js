/* App module: renders itinerary / packing / todo, handles tabs + persistence. */
(function () {
  const D = window.VAGAMON;
  const KEY = "vagamon-plan-v2";
  const state = JSON.parse(localStorage.getItem(KEY) || "{}");
  const save = () => localStorage.setItem(KEY, JSON.stringify(state));
  const byId = id => D.points.find(p => p.id === id);
  const esc = s => s.replace(/[&<>]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;" }[c]));

  /* ---- reusable checklist ---- */
  function checklist(group, items) {
    return `<ul class="list">${items.map((txt, i) => {
      const id = group + ":" + i;
      const on = state[id] ? "checked" : "";
      return `<li><label class="chk">
        <input type="checkbox" data-id="${id}" ${on}><span>${txt}</span></label></li>`;
    }).join("")}</ul>`;
  }

  /* ---- itinerary ---- */
  function renderItinerary() {
    let html = "";
    D.days.forEach(d => {
      const chips = (d.trails || []).map(id => {
        const t = byId(id);
        return `<button class="chip" data-focus="${t.id}">${esc(t.name)}
          ${t.elev ? `<span class="el">${t.elev}m</span>` : ""}
          ${t.star ? `<span class="star">★</span>` : ""} 📍</button>`;
      }).join("");
      html += `<div class="card day-card">
        <div class="top">
          <div class="day-num"><div class="daybadge">${d.n}</div>
            <div><h2>${d.icon || ""} ${esc(d.title)}</h2></div></div>
          <span class="date">${d.date}</span>
        </div>
        ${chips ? `<div class="chips">${chips}</div>` : ""}
        <ul class="plain">${d.tasks.map(t => `<li>${t}</li>`).join("")}</ul>
      </div>`;
    });

    // reference: waterfalls, stay, ride-lead notes
    html += `<div class="card">
      <h3>💧 Waterfalls to slot in</h3>
      <div class="chips">${D.falls.map(f => `<span class="chip flat">${esc(f)}</span>`).join("")}</div>
      <div class="divider"></div>
      <h3>🏠 Stay</h3>
      <p class="note"><b>Monkey Tribe Hostel</b> — base camp (all nights) · rider-friendly, secure bike parking, easy trail access</p>
      <div class="divider"></div>
      <h3>📢 Ride lead notes</h3>
      <ul class="plain">${D.notes.map(n => `<li>${esc(n)}</li>`).join("")}</ul>
    </div>`;

    document.getElementById("days").innerHTML = html;
  }

  /* ---- packing / todo with progress ---- */
  function renderGroups(el, prefix, groups, title, sub) {
    let total = 0;
    Object.values(groups).forEach(a => total += a.length);
    let body = `<div class="card">
      <div class="meta-row"><h2>${title}</h2>
        <button class="reset" data-reset="${prefix}">Reset</button></div>
      <p class="note">${sub}</p>
      <div class="bar"><i data-bar="${prefix}"></i></div>
      <div class="count" data-count="${prefix}"></div>
    </div>`;
    Object.entries(groups).forEach(([name, items], gi) => {
      body += `<div class="card"><h3>${name}</h3>${checklist(prefix + gi, items)}</div>`;
    });
    document.getElementById(el).innerHTML = body;
  }

  function updateProgress(prefix) {
    const boxes = [...document.querySelectorAll(`input[data-id^="${prefix}"]`)];
    const done = boxes.filter(b => b.checked).length;
    const bar = document.querySelector(`[data-bar="${prefix}"]`);
    const cnt = document.querySelector(`[data-count="${prefix}"]`);
    if (bar) bar.style.width = boxes.length ? (done / boxes.length * 100) + "%" : "0";
    if (cnt) cnt.textContent = `${done} of ${boxes.length} done`;
  }

  /* ---- wire up ---- */
  function init() {
    renderItinerary();
    renderGroups("packing", "pk", D.packing, "🎒 Packing & spares", "Tap to tick. Saved on this device.");
    renderGroups("todo", "td", D.todo, "✅ To-do & bookings", "Open items pulled from your sheet.");
    updateProgress("pk"); updateProgress("td");

    // map lives inside the itinerary panel (visible on load)
    window.VagamonMap.ready();
    window.VagamonMap.invalidate();

    // checkbox persistence (event delegation)
    document.getElementById("app").addEventListener("change", e => {
      const cb = e.target.closest("input[data-id]");
      if (!cb) return;
      state[cb.dataset.id] = cb.checked; save();
      updateProgress(cb.dataset.id.startsWith("pk") ? "pk" : "td");
    });

    // chip → map focus, reset buttons
    document.getElementById("app").addEventListener("click", e => {
      const focus = e.target.closest("[data-focus]");
      if (focus) {
        document.querySelector(".card-map").scrollIntoView({ behavior: "smooth", block: "start" });
        window.VagamonMap.focus(focus.dataset.focus);
        return;
      }
      const reset = e.target.closest("[data-reset]");
      if (reset) {
        const p = reset.dataset.reset;
        document.querySelectorAll(`input[data-id^="${p}"]`).forEach(cb => {
          cb.checked = false; state[cb.dataset.id] = false;
        });
        save(); updateProgress(p);
      }
    });

    // tabs
    document.getElementById("tabs").addEventListener("click", e => {
      const b = e.target.closest("button[data-tab]");
      if (b) switchTab(b.dataset.tab);
    });
  }

  function switchTab(tab) {
    document.querySelectorAll("#tabs button").forEach(b =>
      b.classList.toggle("active", b.dataset.tab === tab));
    document.querySelectorAll(".panel").forEach(p =>
      p.classList.toggle("active", p.id === tab));
    if (tab === "itinerary") window.VagamonMap.invalidate();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
