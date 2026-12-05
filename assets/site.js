(() => {
  const D = window.LISSORA, C = D.config;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const fmt = (d) => d ? new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "Pilot";
  const ul = (a) => a && a.length ? `<ul>${a.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "–";
  const latest = D.releases[0];

  // download buttons + version text
  const ready = !C.apkUrl.includes("YOUR-");
  $$("[data-dl]").forEach((a) => {
    if (ready) { a.href = C.apkUrl; a.setAttribute("download", "lissora.apk");
      a.addEventListener("click", () => window.gtag && gtag("event", "apk_download", { button: a.dataset.dl, version: C.version })); }
    else if (a.dataset.dl !== "head") { a.setAttribute("aria-disabled", "true"); a.lastChild.textContent = "Download link coming soon"; }
  });
  $$("[data-ver]").forEach((e) => (e.textContent = "Version " + C.version));
  $$("[data-latest]").forEach((e) => (e.textContent = { version: latest.version, date: fmt(latest.date), type: latest.type }[e.dataset.latest]));
  $$("[data-year]").forEach((e) => (e.textContent = new Date().getFullYear()));

  // releases table (data-limit = how many rows)
  $$("[data-releases]").forEach((t) => {
    const n = +t.dataset.limit || 999;
    t.tBodies[0].innerHTML = D.releases.slice(0, n).map((r) => `<tr>
      <td><span class="ver">${esc(r.version)}</span></td>
      <td class="nw" data-l="Released">${fmt(r.date)}</td>
      <td data-l="Type"><span class="pill ${esc(r.type)}">${esc(r.type)}</span></td>
      <td data-l="New">${ul(r.added)}</td><td data-l="Improvements">${ul(r.improved)}</td><td data-l="Bug fixes">${ul(r.fixed)}</td></tr>`).join("");
  });

  // specs
  $$("[data-specs]").forEach((d) => (d.innerHTML = D.specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")));

  // chips helper
  const chips = (host, list, onPick) => {
    host.innerHTML = ["All", ...new Set(list)].map((g, i) => `<button type="button" class="chip${i ? "" : " on"}" data-g="${esc(g)}">${esc(g)}</button>`).join("");
    host.onclick = (e) => { const b = e.target.closest(".chip"); if (!b) return;
      $$(".chip", host).forEach((c) => c.classList.toggle("on", c === b)); onPick(b.dataset.g); };
  };

  // features table: filter + search
  const ft = $("#features-table");
  if (ft) {
    let g = "All", q = "";
    const draw = () => {
      const rows = D.features.filter((f) => (g === "All" || f.group === g) && (f.name + f.text + f.group).toLowerCase().includes(q));
      ft.tBodies[0].innerHTML = rows.length ? rows.map((f) => `<tr>
        <td><span class="fg">${esc(f.group)}</span><span class="fn">${esc(f.name)}</span></td>
        <td data-l="What it does">${esc(f.text)}</td><td class="nw" data-l="Since">${esc(f.since)}</td>
        <td data-l="Status"><span class="pill ${esc(f.status)}">${esc(f.status)}</span></td></tr>`).join("")
        : `<tr><td colspan="4" class="empty">No feature matches “${esc(q)}”.</td></tr>`;
    };
    chips($("#feature-chips"), D.features.map((f) => f.group), (v) => { g = v; draw(); });
    $("#feature-search").oninput = (e) => { q = e.target.value.trim().toLowerCase(); draw(); };
    draw();
  }

  // screens gallery
  const rail = $("#rail");
  if (rail) {
    const draw = (g) => { rail.innerHTML = D.screens.filter((s) => g === "All" || s.g === g).map((s) => `<figure class="shot">
      <img src="assets/screens/${esc(s.f)}.webp" width="720" height="1561" alt="Lissora ${esc(s.t)} screen" loading="lazy" decoding="async">
      <figcaption><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></figcaption></figure>`).join(""); rail.scrollLeft = 0; };
    chips($("#screen-chips"), D.screens.map((s) => s.g), draw); draw("All");
    const box = document.createElement("dialog"); box.className = "zoom"; box.innerHTML = '<button type="button" aria-label="Close">×</button><img alt="">'; document.body.append(box);
    box.onclick = () => box.close();
    rail.addEventListener("click", (e) => { const i = e.target.closest("img"); if (!i) return; $("img", box).src = i.src.replace("/screens/", "/screens/large/"); $("img", box).alt = i.alt; box.showModal(); });
    const step = () => 254 * (innerWidth < 700 ? 1 : 2);
    $("#prev").onclick = () => rail.scrollBy({ left: -step(), behavior: "smooth" });
    $("#next").onclick = () => rail.scrollBy({ left: step(), behavior: "smooth" });
  }

  // header: solid on scroll (always solid when the page has no hero), active link
  const bar = $("#bar");
  if (bar && !bar.classList.contains("solid")) {
    const on = () => bar.classList.toggle("solid", scrollY > 24); on(); addEventListener("scroll", on, { passive: true });
  }
  const links = $$(".ql a[data-s]");
  if (links.length) {
    const spy = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && links.forEach((a) => a.classList.toggle("on", a.dataset.s === e.target.id))), { rootMargin: "-45% 0px -50% 0px" });
    links.forEach((a) => { const s = document.getElementById(a.dataset.s); s && spy.observe(s); });
  }

  // feedback form
  const form = $("#fb");
  if (form) {
    const status = $("#status"), say = (t, c) => { status.textContent = t; status.className = c || ""; };
    if (C.whatsapp) { const w = $("#wa"); w.hidden = false; w.href = "https://wa.me/" + C.whatsapp; w.target = "_blank"; w.rel = "noopener"; }
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form).entries());
      if (!d.rating && !d.liked && !d.improve) return say("Please add a rating or a few words first.", "err");
      const text = ["Lissora feedback (v" + C.version + ")", "Business: " + (d.business || "-"), "Type: " + (d.type || "-"), "Rating: " + (d.rating || "-") + "/5",
        "Worked well: " + (d.liked || "-"), "Confusing, slow or missing: " + (d.improve || "-"), "Contact: " + (d.contact || "-")].join("\n");
      if (C.formEndpoint) {
        const b = $("#send"); b.disabled = true; say("Sending…");
        try {
          const r = await fetch(C.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ ...d, message: text }) });
          if (!r.ok) throw 0; form.reset(); say("Thank you! Your feedback has been sent.", "ok");
        } catch { say("Could not send. Please check your connection and try again.", "err"); }
        b.disabled = false;
      } else if (C.whatsapp) { open("https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(text), "_blank", "noopener"); say("WhatsApp is opening. Press send there to finish.", "ok"); }
      else { location.href = "mailto:" + C.email + "?subject=" + encodeURIComponent("Lissora feedback") + "&body=" + encodeURIComponent(text); say("Your email app is opening. Press send there to finish.", "ok"); }
    });
  }
})();
