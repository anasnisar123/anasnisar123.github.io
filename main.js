// Renders the shared header/footer and whichever page sections exist.
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const page = document.body.dataset.page;

/* ---------- header ---------- */
const NAV = [
  { label: "Home", href: "index.html", key: "home" },
  { label: "About", href: "index.html#about", key: "about" },
  { label: "Projects", href: "projects.html", key: "projects" },
  { label: "Publications", href: "publications.html", key: "publications" },
  { label: "Gallery", href: "gallery.html", key: "gallery" },
  { label: "Contact", href: "index.html#contact", key: "contact" },
];
$("#site-header").innerHTML = `
  <div class="container header-inner">
    <a class="brand" href="index.html">
      <span class="brand-mark">SN</span>
      <span class="brand-text"><b>${esc(PROFILE.name)}</b><small>${esc(PROFILE.role)}</small></span>
    </a>
    <button class="menu-btn" aria-label="Open menu" aria-expanded="false">☰</button>
    <nav class="main-nav">
      ${NAV.map((n) => `<a href="${n.href}" class="${n.key === page ? "active" : ""}">${n.label}</a>`).join("")}
    </nav>
  </div>`;
const menuBtn = $(".menu-btn");
menuBtn.onclick = () => {
  const open = $(".main-nav").classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
};
document.querySelectorAll(".main-nav a").forEach((a) => (a.onclick = () => $(".main-nav").classList.remove("open")));
window.addEventListener("scroll", () => $("#site-header").classList.toggle("scrolled", scrollY > 10));

/* ---------- contact items ---------- */
const ICONS = {
  email: '<path d="M4 6h16v12H4z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.8"/>',
  phone: '<path d="M6.6 3h3l1.5 4.5-2 1.3a11 11 0 0 0 6 6l1.3-2 4.6 1.5v3A2.7 2.7 0 0 1 18.3 20 15.6 15.6 0 0 1 4 5.7 2.7 2.7 0 0 1 6.6 3z" fill="none" stroke="currentColor" stroke-width="1.8"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  scholar: '<path d="m12 3 10 6-10 6L2 9z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5" fill="none" stroke="currentColor" stroke-width="1.8"/>',
  cv: '<path d="M6 3h8l4 4v14H6z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M14 3v4h4M9 12h6M9 16h6" stroke="currentColor" stroke-width="1.8"/>',
  github: '<path d="M9 19c-4 1.5-4-2-6-2.5m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.8 2.3 5.8 2.6 5.8 2.6a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.4 9c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2v3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
};
const icon = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>`;
function contactItems() {
  const c = CONTACT;
  return [
    c.email && { k: "email", label: "Email", value: c.email, href: "mailto:" + c.email },
    c.phone && { k: "phone", label: "Phone", value: c.phone, href: "tel:" + c.phone.replace(/[^\d+]/g, "") },
    c.linkedin && { k: "linkedin", label: "LinkedIn", value: "View profile", href: c.linkedin, ext: true },
    c.scholar && { k: "scholar", label: "Google Scholar", value: "View citations", href: c.scholar, ext: true },
    c.cv && { k: "cv", label: "Curriculum Vitae", value: "Download PDF", href: c.cv, ext: true },
    c.github && { k: "github", label: "GitHub", value: c.github.replace(/^https?:\/\/(www\.)?/, ""), href: c.github, ext: true },
  ].filter(Boolean);
}

/* ---------- footer ---------- */
$("#site-footer").innerHTML = `
  <div class="container footer-inner">
    <div>
      <b>${esc(PROFILE.name)}</b>
      <p>${esc(PROFILE.role)}<br>${esc(PROFILE.affiliation.split("·")[0])}</p>
    </div>
    <div class="footer-links">
      ${NAV.map((n) => `<a href="${n.href}">${n.label}</a>`).join("")}
    </div>
    <div class="footer-social">
      ${contactItems().filter((i) => i.k !== "phone").map((i) => `<a href="${esc(i.href)}" ${i.ext ? 'target="_blank" rel="noopener"' : ""} aria-label="${i.label}" title="${i.label}">${icon(i.k)}</a>`).join("")}
    </div>
  </div>
  <div class="container copyright">© ${new Date().getFullYear()} ${esc(PROFILE.name)}. All rights reserved.</div>`;

/* ---------- home ---------- */
if (page === "home") {
  $("#hero-role").textContent = PROFILE.role;
  $("#hero-name").textContent = PROFILE.name;
  $("#hero-affil").textContent = PROFILE.affiliation;
  $("#hero-tagline").textContent = PROFILE.tagline;
  if (CONTACT.photo) $("#hero-photo").innerHTML = `<img src="${esc(CONTACT.photo)}" alt="Portrait of ${esc(PROFILE.name)}">`;

  $("#honors-list").innerHTML = HONORS.map((h) => `
    <article class="honor reveal">
      ${h.logo ? `<div class="honor-logo"><img src="${esc(h.logo)}" alt="" loading="lazy"></div>` : h.image ? `<img class="honor-img" src="${esc(h.image)}" alt="${esc(h.title)}" loading="lazy">` : `<div class="honor-icon" aria-hidden="true">★</div>`}
      <div>
        <p class="honor-org">${esc(h.org)}${h.year ? " · " + esc(h.year) : ""}</p>
        <h3>${esc(h.title)}</h3>
        <p>${esc(h.text)}</p>
        ${h.url ? `<a class="link-arrow" href="${esc(h.url)}" target="_blank" rel="noopener">${esc(h.linkLabel || "Learn more")} →</a>` : ""}
      </div>
    </article>`).join("");

  $("#media-list").innerHTML = MEDIA.map((m) => `
    <figure class="video reveal">
      <div class="video-frame">
        <iframe src="https://www.youtube-nocookie.com/embed/${esc(m.youtube)}" title="${esc(m.title)}" loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
      <figcaption><b>${esc(m.title)}</b><span>${esc(m.source)}</span></figcaption>
    </figure>`).join("");


  $("#about-text").innerHTML = ABOUT.map((p) => `<p>${esc(p)}</p>`).join("");
  $("#skills").innerHTML = SKILLS.map((g) => `
    <div class="skill-group"><h4>${esc(g.group)}</h4>
      <div class="chips">${g.items.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div>
    </div>`).join("");

  $("#stats").innerHTML = [
    [PROJECTS.length, "Research projects"],
    [PUBLICATIONS.filter((g) => g.peer).reduce((n, g) => n + g.items.length, 0), "Peer-reviewed papers"],
    [(PUBLICATIONS.find((g) => g.group === "Posters") || { items: [] }).items.length, "Conference posters"],
  ].map(([n, l]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join("");

  $("#affiliations").innerHTML = AFFILIATIONS.map((g) => `
    <div class="aff-group">
      <h4>${esc(g.group)}</h4>
      <div class="logos">
        ${g.items.map((a) => `
          <a class="logo-card" href="${esc(a.url)}" target="_blank" rel="noopener" title="${esc(a.name)}">
            <img src="${esc(a.logo)}" alt="${esc(a.name)} logo" loading="lazy">
            <span><b>${esc(a.name)}</b><small>${esc(a.note)}</small></span>
          </a>`).join("")}
      </div>
    </div>`).join("");

  $("#featured").innerHTML = PROJECTS.slice(0, 3).map((p, i) => projectCard(p, i, true)).join("");

  $("#contact-grid").innerHTML = contactItems().map((i) => `
    <a class="contact-card" href="${esc(i.href)}" ${i.ext ? 'target="_blank" rel="noopener"' : ""}>
      <span class="ci">${icon(i.k)}</span>
      <span><small>${i.label}</small><b>${esc(i.value)}</b></span>
    </a>`).join("") + (CONTACT.location ? `<div class="contact-card static"><span class="ci">📍</span><span><small>Location</small><b>${esc(CONTACT.location)}</b></span></div>` : "");
}

/* ---------- projects ---------- */
function projectCard(p, i, compact = false) {
  const imgs = (Array.isArray(p.image) ? p.image : p.image ? [p.image] : []).map((f) => (typeof f === "string" ? { src: f, caption: "" } : f));
  const fig = imgs.length
    ? `<figure class="fig-slides" data-n="${imgs.length}">
        ${imgs.map((f, k) => `<img src="${esc(f.src)}" alt="${esc(f.caption || "Figure: " + p.title)}" loading="lazy" ${k ? "hidden" : ""}>`).join("")}
        ${imgs.length > 1 ? `<div class="fig-dots">${imgs.map((_, k) => `<button aria-label="Show figure ${k + 1}" class="${k ? "" : "on"}" data-k="${k}"></button>`).join("")}</div>` : ""}
        ${compact ? "" : `<figcaption>${imgs.map((f, k) => `<span ${k ? "hidden" : ""}>${esc(f.caption)}</span>`).join("")}</figcaption>`}
      </figure>`
    : `<div class="fig-placeholder"><span>Figure coming soon</span></div>`;
  return `
    <article class="project ${compact ? "compact" : ""}" data-tags="${esc(p.tags.join("|"))}">
      <div class="project-fig">${fig}</div>
      <div class="project-body">
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.summary)}</p>
        ${compact ? "" : `
        <ul class="highlights">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
        <div class="stack">${p.stack.map((s) => `<span>${esc(s)}</span>`).join("")}</div>
        ${p.links.length ? `<div class="project-links">${p.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} →</a>`).join("")}</div>` : ""}`}
      </div>
    </article>`;
}

if (page === "projects") {
  $("#project-list").innerHTML = PROJECTS.map((p, i) => projectCard(p, i)).join("");
  const tags = ["All", ...new Set(PROJECTS.flatMap((p) => p.tags))];
  $("#filters").innerHTML = tags.map((t, i) => `<button class="filter ${i ? "" : "active"}" aria-pressed="${!i}">${esc(t)}</button>`).join("");
  document.querySelectorAll(".filter").forEach((b) => (b.onclick = () => {
    document.querySelectorAll(".filter").forEach((x) => { x.classList.remove("active"); x.setAttribute("aria-pressed", false); });
    b.classList.add("active"); b.setAttribute("aria-pressed", true);
    const t = b.textContent;
    document.querySelectorAll(".project").forEach((c) => (c.hidden = t !== "All" && !c.dataset.tags.split("|").includes(t)));
  }));
  const want = decodeURIComponent((location.hash.match(/tag=([^&]+)/) || [])[1] || "");
  const btn = [...document.querySelectorAll(".filter")].find((b) => b.textContent === want);
  if (btn) btn.click();
}

/* ---------- interactive airway map (home) ---------- */
const AIRWAY_AREAS = [
  { label: "CT imaging", tag: "Imaging" },
  { label: "Inverse mechanics", tag: "Inverse mechanics" },
  { label: "PINNs & deep learning", tag: "AI" },
  { label: "CFD & FSI", tag: "CFD" },
  { label: "Reinforcement learning", tag: "Reinforcement learning" },
  { label: "Digital twin", tag: "Digital twin" },
  { label: "Clinical review", tag: "Review" },
  { label: "Materials & corrosion", tag: "Materials" },
];
function airwayMap() {
  const svg = $("#airway"); if (!svg) return;
  const NS = "http://www.w3.org/2000/svg", W = [22, 14, 9, 6];
  const mk = (t, a) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); return e; };
  // symmetric 3-generation tree, trachea on the left
  const nodes = [{ x: 30, y: 220, g: -1 }];
  const segs = [];               // {d, g, leaf, parent}
  const xs = [250, 470, 640, 770];
  const trachea = { d: "M30,220 L250,220", g: 0, parent: null, x: 250, y: 220 };
  segs.push(trachea);
  // children of the trachea start at its end
  (function growFrom(px, py, g, span, parent) {
    if (g > 3) return;
    for (const s of [-1, 1]) {
      const x = xs[g], y = py + s * span, dx = (x - px) * 0.55;
      const seg = { d: `M${px},${py} C${px + dx},${py} ${x - dx},${y} ${x},${y}`, g, parent, x, y };
      segs.push(seg); growFrom(x, y, g + 1, span / 2, seg);
    }
  })(250, 220, 1, 104, trachea);
  const gTree = mk("g", { class: "aw-tree" }), gHi = mk("g", { class: "aw-hi" }), gP = mk("g", { class: "aw-parts" }), gL = mk("g", { class: "aw-labels" });
  svg.append(gTree, gHi, gP, gL);
  segs.forEach((s) => {
    s.el = mk("path", { d: s.d, "stroke-width": W[s.g] }); gTree.append(s.el);
    s.len = s.el.getTotalLength();
  });
  const leaves = segs.filter((s) => s.g === 3).sort((a, b) => a.y - b.y);
  leaves.forEach((lf, i) => {
    lf.area = AIRWAY_AREAS[i]; lf.path = [];
    for (let s = lf; s; s = s.parent) lf.path.unshift(s);
    const t = mk("text", { x: lf.x + 16, y: lf.y + 5, class: "aw-label", tabindex: 0, role: "button" }); t.textContent = lf.area.label;
    const hit = mk("rect", { x: lf.x - 30, y: lf.y - 20, width: 250, height: 40, class: "aw-hit" });
    lf.text = t; gL.append(hit, t);
    [hit, t].forEach((e) => {
      e.addEventListener("mouseenter", () => select(i)); e.addEventListener("focus", () => select(i));
      e.addEventListener("click", () => (location.href = "projects.html#tag=" + encodeURIComponent(lf.area.tag)));
      e.addEventListener("keydown", (ev) => ev.key === "Enter" && (location.href = "projects.html#tag=" + encodeURIComponent(lf.area.tag)));
    });
  });
  svg.addEventListener("mouseleave", () => select(-1));
  const chips = $("#airway-chips");
  chips.innerHTML = leaves.map((lf, i) => `<button type="button" data-i="${i}">${esc(lf.area.label)}</button>`).join("");
  chips.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => select(+b.dataset.i)));
  let sel = -1;
  function select(i) {
    sel = i; gHi.innerHTML = "";
    chips.querySelectorAll("button").forEach((b) => b.classList.toggle("on", +b.dataset.i === i));
    leaves.forEach((lf, k) => lf.text.classList.toggle("on", k === i));
    const info = $("#airway-info");
    if (i < 0) { info.textContent = "Hover or tap a branch."; return; }
    const lf = leaves[i];
    lf.path.forEach((s) => gHi.append(mk("path", { d: s.d, "stroke-width": W[s.g] })));
    const ps = PROJECTS.filter((p) => p.tags.includes(lf.area.tag));
    info.innerHTML = `<b>${esc(lf.area.label)}:</b> ${ps.map((p) => esc(p.title)).join(" · ") || "coming soon"} <a href="projects.html#tag=${encodeURIComponent(lf.area.tag)}">See projects →</a>`;
  }
  // particles: each follows trachea -> one leaf, slowing down in deeper generations (as in the lung)
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const N = reduce ? 0 : 90, SPEED = [260, 190, 140, 100];
  const parts = Array.from({ length: N }, () => {
    const c = mk("circle", { r: 3.2 }); gP.append(c);
    return { c, leaf: 0, k: 0, s: 0, off: 0 };
  });
  function respawn(p, stagger) {
    p.leaf = sel >= 0 && Math.random() < 0.7 ? sel : (Math.random() * leaves.length) | 0;
    p.k = 0; p.s = stagger ? Math.random() * leaves[p.leaf].path[0].len : -Math.random() * 120; p.off = (Math.random() - 0.5) * 0.7;
  }
  parts.forEach((p) => { respawn(p, true); p.k = (Math.random() * 4) | 0; });
  let last = 0, running = false;
  function frame(t) {
    if (!running) return;
    const dt = Math.min(0.05, (t - last) / 1000 || 0); last = t;
    for (const p of parts) {
      const path = leaves[p.leaf].path; let seg = path[p.k];
      p.s += SPEED[seg.g] * dt;
      while (p.s > seg.len) { p.s -= seg.len; p.k++; if (p.k >= path.length) { respawn(p, false); break; } seg = path[p.k]; }
      seg = leaves[p.leaf].path[p.k];
      if (p.s < 0) { p.c.setAttribute("opacity", 0); continue; }
      const pt = seg.el.getPointAtLength(p.s), a = seg.el.getPointAtLength(Math.min(seg.len, p.s + 1));
      const nx = -(a.y - pt.y), ny = a.x - pt.x, nl = Math.hypot(nx, ny) || 1, w = W[seg.g] * p.off;
      p.c.setAttribute("cx", (pt.x + nx / nl * w).toFixed(1)); p.c.setAttribute("cy", (pt.y + ny / nl * w).toFixed(1));
      const fade = p.k === 3 ? Math.max(0, 1 - p.s / seg.len) : p.k === 0 ? Math.min(1, p.s / 25) : 1;
      p.c.setAttribute("opacity", fade.toFixed(2));
      p.c.setAttribute("class", "g" + seg.g + (sel >= 0 && p.leaf === sel ? " on" : ""));
    }
    requestAnimationFrame(frame);
  }
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !running && N) { running = true; last = performance.now(); requestAnimationFrame(frame); }
    else if (!e.isIntersecting) running = false;
  }).observe(svg);
}
if (page === "home") airwayMap();

/* ---------- publications ---------- */
if (page === "publications") {
  const me = /Nisar, S\. ?A\.|S\. ?A\. Nisar/g;
  $("#pub-list").innerHTML = PUBLICATIONS.filter((g) => g.items.length).map((g) => `
    <section class="pub-group">
      <h2>${esc(g.group)}</h2>
      <ol class="pubs">
        ${g.items.map((p) => `
          <li>
            <span class="pub-year">${esc(p.year)}</span>
            <div>
              <p>${esc(p.text).replace(me, "<b>$&</b>")}</p>
              ${p.venue ? `<em>${esc(p.venue)}</em>` : ""}
              ${p.url ? ` <a href="${esc(p.url)}" target="_blank" rel="noopener">Link →</a>` : ""}
            </div>
          </li>`).join("")}
      </ol>
    </section>`).join("");
}

/* ---------- gallery ---------- */
if (page === "gallery") {
  $("#gallery").innerHTML = GALLERY.map((g, i) => `
    <button class="gallery-item" data-i="${i}" aria-label="Open photo: ${esc(g.caption)}">
      <img src="${esc(g.src)}" alt="${esc(g.caption)}" loading="lazy">
      <span>${esc(g.caption)}</span>
    </button>`).join("");
  const lb = $("#lightbox");
  document.querySelectorAll(".gallery-item").forEach((b) => (b.onclick = () => {
    const g = GALLERY[b.dataset.i];
    lb.querySelector("img").src = g.src;
    lb.querySelector("img").alt = g.caption;
    lb.querySelector("figcaption").textContent = g.caption;
    lb.showModal();
  }));
  lb.querySelector(".lb-close").onclick = () => lb.close();
  lb.onclick = (e) => { if (e.target === lb) lb.close(); };
}

/* ---------- figure switcher ---------- */
document.addEventListener("click", (e) => {
  const b = e.target.closest(".fig-dots button");
  if (!b) return;
  const fig = b.closest(".fig-slides"), k = +b.dataset.k;
  fig.querySelectorAll("img").forEach((im, i) => (im.hidden = i !== k));
  fig.querySelectorAll("figcaption span").forEach((s, i) => (s.hidden = i !== k));
  fig.querySelectorAll(".fig-dots button").forEach((d, i) => d.classList.toggle("on", i === k));
});

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: 0.06 });
document.querySelectorAll(".reveal, .project, .logo-card").forEach((n) => io.observe(n));
