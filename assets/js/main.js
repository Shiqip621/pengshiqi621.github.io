
const data = window.siteData || {};
const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));

function badge(text){ return `<span class="badge">${text}</span>`; }

function renderPublications(filter = "all", query = ""){
  const list = $("#publicationList");
  if(!list) return;
  const q = query.trim().toLowerCase();
  const pubs = (data.publications || []).filter(p => {
    const filterOK = filter === "all" || (filter === "featured" ? p.featured : p.language === filter);
    const qOK = !q || `${p.title} ${p.authors} ${p.venue} ${p.category} ${p.language} ${p.year}`.toLowerCase().includes(q);
    return filterOK && qOK;
  }).sort((a,b) => b.year - a.year || a.title.localeCompare(b.title));
  list.innerHTML = pubs.map(p => `
    <article class="pub-item">
      <div class="pub-year">${p.year}</div>
      <div>
        <div class="pub-title">${p.title}</div>
        <div class="pub-authors">${p.authors}</div>
        <div class="pub-venue"><em>${p.venue}</em></div>
        <div class="meta">
          ${badge(p.category)}
          ${badge(p.language)}
          ${p.featured ? badge("Featured") : ""}
        </div>
      </div>
      <div>${p.link ? `<a class="pub-link" href="${p.link}" target="_blank" rel="noreferrer">DOI / Link ↗</a>` : ""}</div>
    </article>
  `).join("") || `<p>No matching publication found.</p>`;
}

function renderSimpleList(id, items, mapper){
  const el = $(id);
  if(!el) return;
  el.innerHTML = (items || []).map(mapper).join("");
}

function renderProjects(){
  const el = $("#projectGrid");
  el.innerHTML = (data.projects || []).map(p => `
    <article class="project-card">
      <div class="project-theme">${badge(p.theme)} ${badge(p.year)}</div>
      <h3>${p.title}</h3>
      <p><b>Role:</b> ${p.role}</p>
      <p>${p.detail}</p>
    </article>
  `).join("");
}

function renderAwards(){
  $("#awardTimeline").innerHTML = (data.awards || []).map(a => `
    <div class="award-item"><b>${a.year}</b><span>${a.title}</span></div>
  `).join("");
}

function renderTeaching(){
  $("#teachingList").innerHTML = (data.teaching || []).map(t => `
    <article class="teaching-card">
      <span class="badge">${t.year}</span>
      <h3>${t.title}</h3>
      <p>${t.detail}</p>
    </article>
  `).join("");
}

function renderNews(){
  $("#newsGrid").innerHTML = (data.news || []).map(n => `
    <article class="news-card">
      <span class="badge">${n.date}</span>
      <h3>${n.title}</h3>
      <p>${n.text}</p>
    </article>
  `).join("");
}

function renderService(){
  $("#serviceList").innerHTML = (data.service || []).map(s => `<li>${s}</li>`).join("");
}

function setupFilters(){
  let current = "all";
  const search = $("#pubSearch");
  $$(".filter").forEach(btn => {
    btn.addEventListener("click", () => {
      current = btn.dataset.filter;
      $$(".filter").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderPublications(current, search.value);
    });
  });
  search.addEventListener("input", () => renderPublications(current, search.value));
}

function setupMap(){
  const descriptions = {
    "Mainland China": "Nonprofit–funder relationships, social work organizations, social governance, philanthropy and social enterprise development.",
    "Hong Kong": "Nonprofit capacity building, organizational functioning, benchmarking, social innovation education and social enterprise mapping.",
    "Japan": "Comparative research on community-based social enterprises and intermediary organizations with collaborators from Tohoku University.",
    "India": "Emerging comparative work on intermediary organizations, capacity building and CSR-influenced nonprofit ecosystems.",
    "United States": "Philanthropy research, donor intent and international nonprofit scholarship through the Lilly Family School of Philanthropy and ARNOVA."
  };
  $$(".map-buttons button").forEach(btn => {
    btn.addEventListener("click", () => {
      $("#mapDescription").textContent = descriptions[btn.dataset.place];
    });
  });
}

function setupReveal(){
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, {threshold:.12});
  $$(".reveal").forEach(el => observer.observe(el));
}

function setupNav(){
  $(".nav-toggle").addEventListener("click", () => $(".site-nav").classList.toggle("open"));
  $$(".site-nav a").forEach(a => a.addEventListener("click", () => $(".site-nav").classList.remove("open")));
}

renderPublications();
renderSimpleList("#workingPaperList", data.workingPapers, p => `
  <article class="simple-item"><h3>${p.title}</h3><p>${p.authors} · <b>${p.status}</b></p></article>
`);
renderSimpleList("#conferenceList", data.conference, c => `
  <article class="simple-item"><h3>${c.title}</h3><p>${c.year} · ${c.event}</p></article>
`);
renderProjects();
renderTeaching();
renderAwards();
renderService();
renderNews();
setupFilters();
setupMap();
setupReveal();
setupNav();
