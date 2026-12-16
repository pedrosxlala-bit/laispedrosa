// Script das páginas de projeto: idioma (o mesmo escolhido no site), ano e reflexo no vidro.
(() => {
  const LANG_KEY = "portfolio-lang";
  let lang = "pt";
  try {
    lang = localStorage.getItem(LANG_KEY) ||
      (navigator.language && navigator.language.startsWith("pt") ? "pt" : "en");
  } catch (_) {}

  const t = (key) => (I18N[lang] && I18N[lang][key]) || I18N.pt[key] || key;

  function applyLang() {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    const btn = document.getElementById("lang-toggle");
    btn.textContent = lang === "pt" ? "EN" : "PT";
    btn.setAttribute("aria-label", t("lang.switch"));
    const tk = document.body.dataset.titleKey;   // cada página diz qual título usar
    if (tk) document.title = t(tk) + " · Lais Pedrosa";
  }

  document.getElementById("lang-toggle").addEventListener("click", () => {
    lang = lang === "pt" ? "en" : "pt";
    try { localStorage.setItem(LANG_KEY, lang); } catch (_) {}
    applyLang();
  });

  // Reflexo de luz no vidro
  const GLASS = ".tag, .lang, .btn";
  if (window.matchMedia("(hover: hover)").matches) {
    document.addEventListener("pointermove", (e) => {
      const el = e.target.closest && e.target.closest(GLASS);
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", (e.clientX - r.left) + "px");
      el.style.setProperty("--my", (e.clientY - r.top) + "px");
    }, { passive: true });
  }

  // Vídeo do painel: para quem prefere menos movimento, fica parado
  const v = document.querySelector(".project__video");
  if (v && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { v.removeAttribute("autoplay"); v.pause(); v.controls = true; }

  document.getElementById("year").textContent = new Date().getFullYear();
  applyLang();

  // Scroll reveal: números em destaque e blocos de texto
  if (window.Reveal) {
    Reveal.group(document.querySelectorAll(".project__kpis > li"));
    document.querySelectorAll(".project__grid").forEach((g) => Reveal.group(g.children));
  }
})();
