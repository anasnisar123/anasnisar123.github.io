const $ = (s) => document.querySelector(s);
const el = (tag, cls, html) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html !== undefined) n.innerHTML = html;
  return n;
};
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// hero
$("#name").textContent = PROFILE.name;
$("#role").textContent = PROFILE.role;
$("#affiliation").textContent = PROFILE.affiliation;
$("#tagline").textContent = PROFILE.tagline;
for (const target of ["#hero-links", "#contact-links"]) {
  PROFILE.links.filter((l) => l.url && l.url !== "#").forEach((l, i) => {
    const a = el("a", i === 0 ? "btn primary" : "btn", esc(l.label));
    a.href = l.url;
    if (l.url.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; }
    $(target).appendChild(a);
  });
}

const stats = [
  [PROJECTS.length, "projects"],
  [PROJECTS.filter((p) => p.status === "Published").length + " + " + PROJECTS.filter((p) => p.status === "Submitted").length, "published + submitted"],
  [TALKS.length, "conferences & symposia"],
];
stats.forEach(([n, l]) => $("#stats").appendChild(el("div", "stat", `<b>${n}</b><span>${l}</span>`)));

// about
ABOUT.forEach((p) => $("#about-text").appendChild(el("p", "", esc(p))));
SKILLS.forEach((g) => {
  const box = el("div", "skill-group", `<h3 class="mono">${esc(g.group)}</h3>`);
  const ul = el("div", "chips");
  g.items.forEach((s) => ul.appendChild(el("span", "chip", esc(s))));
  box.appendChild(ul);
  $("#skills").appendChild(box);
});

// projects
const statusClass = (s) => "status s-" + s.toLowerCase().replace(/[^a-z]/g, "");
function card(p) {
  const c = el("article", "card");
  c.dataset.tags = p.tags.join("|");
  c.innerHTML = `
    <div class="card-top">
      <span class="${statusClass(p.status)}">${esc(p.status)}</span>
      <span class="venue mono">${esc(p.venue)}</span>
    </div>
    <h3>${esc(p.title)}</h3>
    <p>${esc(p.summary)}</p>
    <ul class="hl">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
    <div class="stack">${p.stack.map((s) => `<span class="mono">${esc(s)}</span>`).join("")}</div>
    ${p.links.length ? `<div class="card-links">${p.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</div>` : ""}
  `;
  return c;
}
PROJECTS.forEach((p) => $("#project-grid").appendChild(card(p)));

const tags = ["All", ...new Set(PROJECTS.flatMap((p) => p.tags))];
tags.forEach((t, i) => {
  const b = el("button", i === 0 ? "filter active" : "filter", esc(t));
  b.setAttribute("aria-pressed", i === 0);
  b.onclick = () => {
    document.querySelectorAll(".filter").forEach((x) => { x.classList.remove("active"); x.setAttribute("aria-pressed", false); });
    b.classList.add("active");
    b.setAttribute("aria-pressed", true);
    document.querySelectorAll(".card").forEach((c) => {
      c.hidden = t !== "All" && !c.dataset.tags.split("|").includes(t);
    });
  };
  $("#filters").appendChild(b);
});

// publications & talks
PUBLICATIONS.forEach((p) => $("#pubs").appendChild(el("li", "", `<span class="mono yr">${esc(p.year)}</span><span>${esc(p.text)}</span>`)));
TALKS.forEach((t) => $("#talks-list").appendChild(el("li", "", esc(t))));

$("#year").textContent = new Date().getFullYear();

// reveal on scroll
const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.08 });
document.querySelectorAll(".section, .card").forEach((n) => io.observe(n));
