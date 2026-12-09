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

/* ---------- CT / stiffness comparison slider (home) ---------- */
const CMP_NOTES = {
  planted: "A stiff region planted in a real patient's lung (patient-specific surrogate), the pattern the network has to find.",
  exact: "Recovered from exact breathing motion with a label-free, weak-form PINN: it matches the planted pattern (correlation 0.999 on this slice).",
  registered: "Recovered from motion estimated by image registration: registration error blurs the map (correlation 0.71), which is why registration accuracy matters.",
};
function cmpViewer() {
  const box = $("#cmp"); if (!box) return;
  const range = $("#cmp-range"), over = $("#cmp-over"), note = $("#cmp-note");
  const set = (v) => box.style.setProperty("--x", v + "%");
  range.addEventListener("input", () => set(range.value));
  document.querySelectorAll("#cmp-tabs button").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll("#cmp-tabs button").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); });
    over.src = "assets/figures/stiff-" + b.dataset.k + ".jpg"; note.textContent = CMP_NOTES[b.dataset.k];
  }));
  note.textContent = CMP_NOTES.exact;
}
if (page === "home") cmpViewer();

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
