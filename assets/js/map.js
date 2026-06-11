/* Leaflet map module. Exposes window.VagamonMap = { ready, focus, invalidate } */
(function () {
  const CAT = {
    base:  { color: "#e8b450", label: "Base camp" },
    trail: { color: "#5fd1a0", label: "Trail" },
    view:  { color: "#7db8ff", label: "Viewpoint" },
    peak:  { color: "#e8795f", label: "Big peak" }
  };

  let map, markers = {}, built = false;

  function dot(color) {
    return L.divIcon({
      className: "",
      html: `<span style="display:block;width:16px;height:16px;border-radius:50%;
        background:${color};border:2.5px solid #0c0f0d;box-shadow:0 0 0 2px ${color}55"></span>`,
      iconSize: [16, 16], iconAnchor: [8, 8], popupAnchor: [0, -10]
    });
  }

  function build() {
    if (built) return;
    const D = window.VAGAMON;
    map = L.map("leaflet", { zoomControl: true, attributionControl: true }).setView(D.center, 11);

    // Satellite (default) + street, with a place-label overlay on satellite
    const satellite = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      { maxZoom: 19, attribution: "Imagery &copy; Esri, Maxar, Earthstar Geographics" });
    const labels = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
      { maxZoom: 19, pane: "overlayPane" });
    const street = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19, attribution: "&copy; OpenStreetMap" });

    satellite.addTo(map); labels.addTo(map);
    L.control.layers(
      { "🛰️ Satellite": satellite, "🗺️ Street": street },
      { "Place labels": labels },
      { collapsed: true }
    ).addTo(map);

    // trail paths
    (D.paths || []).forEach(p =>
      L.polyline(p.coords, { color: p.color || "#5fd1a0", weight: 4, opacity: .9 })
        .addTo(map).bindPopup(`<b>${p.name}</b>`));

    // markers — itinerary spots only (base camp + the trails we're covering)
    const bounds = [];
    const shown = D.points.filter(pt => pt.cat === "base" || pt.day);
    shown.forEach(pt => {
      const c = (CAT[pt.cat] || CAT.trail).color;
      const m = L.marker([pt.lat, pt.lng], { icon: dot(c) }).addTo(map);
      const bits = [`<b>${pt.name}</b>`];
      if (pt.elev) bits.push(`${pt.elev} m`);
      if (pt.day) bits.push(`Day ${pt.day}`);
      if (pt.note) bits.push(`<span style="color:#9aa8a0">${pt.note}</span>`);
      const gmap = `https://www.google.com/maps/search/?api=1&query=${pt.lat},${pt.lng}`;
      m.bindPopup(`<div class="pin-pop">${bits.join("<br>")}<br>
        <a href="${gmap}" target="_blank" rel="noopener">Open in Google Maps ↗</a></div>`);
      markers[pt.id] = m;
      bounds.push([pt.lat, pt.lng]);
    });
    if (bounds.length) map.fitBounds(bounds, { padding: [40, 40] });

    // legend — only categories actually shown
    const cats = [...new Set(shown.map(p => p.cat))];
    const lg = document.getElementById("legend");
    if (lg) lg.innerHTML = cats
      .map(k => CAT[k]).filter(Boolean)
      .map(c => `<span class="dot"><i style="background:${c.color}"></i>${c.label}</span>`).join("");

    built = true;
  }

  window.VagamonMap = {
    ready: build,
    invalidate() { if (map) setTimeout(() => map.invalidateSize(), 60); },
    focus(id) {
      build();
      const m = markers[id];
      if (!m) return;
      map.flyTo(m.getLatLng(), 14, { duration: .6 });
      setTimeout(() => m.openPopup(), 650);
    }
  };
})();
