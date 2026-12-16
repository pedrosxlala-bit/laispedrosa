(() => {
  const LANG_KEY = "portfolio-lang";
  const COLORS = { health: "#556B2F", data: "#7B1E5A", code: "#4A102D", accent: "#C2187A" };
  let lang = "pt";

  try {
    lang = localStorage.getItem(LANG_KEY) ||
      (navigator.language && navigator.language.startsWith("pt") ? "pt" : "en");
  } catch (_) { /* storage indisponível: segue em pt */ }

  const t = (key) => (I18N[lang] && I18N[lang][key]) || I18N.pt[key] || key;

  // ---------- Idioma ----------
  function applyLang() {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const txt = t(el.dataset.i18n);
      if (el.hasAttribute("data-i18n-phrases")) {
        // cada frase vira um bloco que não quebra no meio
        el.innerHTML = txt.split(/(?<=[?.!])\s+/).map((f) => `<span class="phrase">${f}</span>`).join(" ");
      } else {
        el.textContent = txt;
      }
    });
    const btn = document.getElementById("lang-toggle");
    btn.textContent = lang === "pt" ? "EN" : "PT";
    btn.setAttribute("aria-label", t("lang.switch"));
    const cv = document.getElementById("cv-link");   // currículo no idioma da página
    if (cv) { cv.href = cv.dataset[lang]; cv.download = cv.dataset[lang].split("/").pop(); }
    renderProjects();
  }

  document.getElementById("lang-toggle").addEventListener("click", () => {
    lang = lang === "pt" ? "en" : "pt";
    try { localStorage.setItem(LANG_KEY, lang); } catch (_) {}
    applyLang();
  });

  // ---------- Projetos ----------
  let currentFilter = "all";
  const grid = document.getElementById("projects-grid");

  function cover(p) {
    if (p.cover) return `<img class="card__cover" src="${p.cover}" alt="${p.coverAlt ? (p.coverAlt[lang] || p.coverAlt.pt) : ""}" loading="lazy" />`;
    // Capa abstrata gerada a partir das categorias, até você ter uma imagem
    const c = p.categories.map((k) => COLORS[k] || "#999");
    const blobs = c.map((col, i) =>
      `<circle cx="${60 + i * 90}" cy="${70 + (i % 2) * 40}" r="${70 - i * 8}" fill="${col}" opacity=".22"/>`
    ).join("");
    return `<svg class="card__cover" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="320" height="200" style="fill: var(--cover)"/>${blobs}
      <path d="M0 150 C 80 110, 160 190, 320 130" stroke="${c[0]}" stroke-width="2" fill="none" opacity=".6"/>
    </svg>`;
  }

  function renderProjects() {
    const seen = grid.querySelector(".is-in") !== null;   // já apareceram? (ex.: troca de idioma)
    grid.innerHTML = PROJECTS.map((p) => {
      const tags = p.categories.map((k) => `<span class="tag tag--${k}">${t("tags." + k)}</span>`).join("");
      const links = [
        p.link ? `<a href="${p.link}"${/^https?:/.test(p.link) ? ' target="_blank" rel="noopener"' : ""}>${t("projects.view")} →</a>` : "",
        p.repo ? `<a href="${p.repo}" target="_blank" rel="noopener">${t("projects.code")}</a>` : ""
      ].join("");
      const hidden = currentFilter !== "all" && !p.categories.includes(currentFilter);
      return `<article class="card" data-cats="${p.categories.join(" ")}" ${hidden ? "hidden" : ""}>
        ${cover(p)}
        <div class="card__body">
          <div class="card__tags">${tags}</div>
          <h3 class="card__title">${p.title[lang] || p.title.pt}</h3>
          <p class="card__desc">${p.description[lang] || p.description.pt}</p>
          ${p.stack && p.stack.length ? `<div class="card__stack">${p.stack.join(" · ")}</div>` : ""}
          ${links ? `<div class="card__links">${links}</div>` : ""}
        </div>
      </article>`;
    }).join("");
    if (window.Reveal) Reveal.group(grid.children, { instant: seen });
  }

  document.querySelectorAll(".filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
      document.querySelectorAll(".filter").forEach((b) => b.classList.toggle("is-active", b === btn));
      grid.querySelectorAll(".card").forEach((card) => {
        card.hidden = currentFilter !== "all" && !card.dataset.cats.split(" ").includes(currentFilter);
      });
    });
  });

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Botões cujo link ainda não foi preenchido (href="#") não fazem nada ao clicar
  document.querySelectorAll('a[data-pending][href="#"]').forEach((a) => {
    a.removeAttribute("download");
    a.addEventListener("click", (e) => e.preventDefault());
  });

  // ---------- Lanterna: as curvas de nível do topo acendem perto do mouse ----------
  const hero = document.querySelector(".hero");
  if (hero && window.matchMedia("(hover: hover)").matches && !reduceMotion) {
    let lf = null, lp = null;
    hero.addEventListener("pointermove", (e) => {
      lp = e;
      if (lf) return;
      lf = requestAnimationFrame(() => {
        lf = null;
        const r = hero.getBoundingClientRect();
        hero.style.setProperty("--sx", (lp.clientX - r.left) + "px");
        hero.style.setProperty("--sy", (lp.clientY - r.top) + "px");
        hero.classList.add("is-lit");
      });
    }, { passive: true });
    hero.addEventListener("pointerleave", () => hero.classList.remove("is-lit"));
  }

  // ---------- Botões magnéticos (Baixar CV e Contato) ----------
  // Quando o mouse chega perto, o botão é "puxado" um pouco na direção dele
  // (no máximo ~5px) e o conteúdo anda um pouco mais, para dar profundidade.
  // Só em aparelhos com mouse e para quem não pediu menos movimento.
  const magnets = Array.from(document.querySelectorAll("[data-magnetic]"));
  if (magnets.length && window.matchMedia("(hover: hover)").matches && !reduceMotion) {
    const REACH = 28, PULL = 0.2, MAX = 5;
    let frame = null, last = null;
    const place = (el, x, y) => {
      el.style.translate = `${x}px ${y}px`;
      for (const c of el.children) c.style.translate = `${x * 0.35}px ${y * 0.35}px`;
    };
    const update = () => {
      frame = null;
      for (const el of magnets) {
        const r = el.getBoundingClientRect();
        const x0 = parseFloat(el.dataset.mx || 0), y0 = parseFloat(el.dataset.my || 0);
        // posição "de repouso" do botão, sem o deslocamento atual
        const left = r.left - x0, top = r.top - y0;
        const near = last &&
          last.x > left - REACH && last.x < left + r.width + REACH &&
          last.y > top - REACH && last.y < top + r.height + REACH;
        let x = 0, y = 0;
        if (near) {
          const clamp = (v) => Math.max(-MAX, Math.min(MAX, v));
          x = clamp((last.x - (left + r.width / 2)) * PULL);
          y = clamp((last.y - (top + r.height / 2)) * PULL);
        }
        if (x !== x0 || y !== y0) { el.dataset.mx = x; el.dataset.my = y; el.classList.toggle("is-magnet", near); place(el, x, y); }
      }
    };
    document.addEventListener("pointermove", (e) => { last = { x: e.clientX, y: e.clientY }; if (!frame) frame = requestAnimationFrame(update); }, { passive: true });
    document.addEventListener("pointerleave", () => { last = null; if (!frame) frame = requestAnimationFrame(update); });
    window.addEventListener("scroll", () => { if (last && !frame) frame = requestAnimationFrame(update); }, { passive: true });
  }

  // ---------- Reflexo de luz no vidro: o brilho acompanha o mouse ----------
  const GLASS = ".tool, .tag, .filter, .lang, .btn";
  if (window.matchMedia("(hover: hover)").matches) {
    document.addEventListener("pointermove", (e) => {
      const el = e.target.closest && e.target.closest(GLASS);
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", (e.clientX - r.left) + "px");
      el.style.setProperty("--my", (e.clientY - r.top) + "px");
    }, { passive: true });
  }

  // ---------- Seções que deslizam umas sobre as outras ----------
  // Seção mais alta que a tela: gruda só quando o FIM dela chega ao fim da tela,
  // assim nada fica escondido. Depois a próxima seção sobe por cima.
  const panels = Array.from(document.querySelectorAll("main > section"));
  function setStickyTops() {
    panels.forEach((p) => { p.style.top = Math.min(0, window.innerHeight - p.offsetHeight) + "px"; });
  }

  // Links do menu: com seções "grudadas", o navegador erra a posição da âncora.
  // Calculamos a posição real somando a altura das seções anteriores.
  function sectionY(el) {
    const main = document.querySelector("main");
    let y = main.getBoundingClientRect().top + window.scrollY;
    for (const p of panels) { if (p === el) break; y += p.offsetHeight; }
    return y;
  }
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    const id = a.getAttribute("href").slice(1);
    const target = id === "top" ? panels[0] : document.getElementById(id);
    if (!target || !panels.includes(target)) return;
    a.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: id === "top" ? 0 : sectionY(target), behavior: reduceMotion ? "auto" : "smooth" });
      history.replaceState(null, "", "#" + id);
    });
  });
  let ticking = false;
  function updateCovered() {
    ticking = false;
    const vh = window.innerHeight;
    panels.forEach((p, i) => {
      const next = panels[i + 1] || document.querySelector(".footer");
      const top = next ? next.getBoundingClientRect().top : vh;
      const covered = reduceMotion ? 0 : Math.round(Math.min(1, Math.max(0, (vh - top) / vh)) * 50) / 50;
      if (p._covered !== covered) { p._covered = covered; p.style.setProperty("--covered", covered); }   // só mexe se mudou
    });
  }
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(updateCovered); } }, { passive: true });
  window.addEventListener("resize", () => { setStickyTops(); updateCovered(); });
  if ("ResizeObserver" in window) new ResizeObserver(() => { setStickyTops(); updateCovered(); }).observe(document.querySelector("main"));
  window.addEventListener("load", () => { setStickyTops(); updateCovered(); });

  document.getElementById("year").textContent = new Date().getFullYear();   // ano atual, atualiza sozinho
  applyLang();
  setStickyTops(); updateCovered();   // de novo: a troca de idioma muda as alturas

  // Scroll reveal: ferramentas e linha do tempo (os projetos entram em renderProjects)
  if (window.Reveal) {
    Reveal.group(document.querySelectorAll(".tools > .tool"));
    Reveal.group(document.querySelectorAll(".timeline > li"));
  }
})();
