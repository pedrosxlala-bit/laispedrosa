// Botão "voltar ao topo" e dica no logo "LP." (o logo também volta ao topo).
(() => {
  const isHome = !/\/projetos\//.test(location.pathname);
  const lang = () => (document.documentElement.lang || "pt").startsWith("pt") ? "pt" : "en";
  const t = (k) => (I18N[lang()] && I18N[lang()][k]) || I18N.pt[k] || k;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "to-top";
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5.5 5.5 12l1.4 1.4 4.1-4.1V19h2V9.3l4.1 4.1 1.4-1.4z"/></svg>';
  document.body.appendChild(btn);
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    btn.blur();
  });

  // aparece só depois que a pessoa sai do topo da página
  let ticking = false;
  const update = () => {
    ticking = false;
    btn.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.7);
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();

  // textos (seguem o idioma da página)
  const logo = document.querySelector(".nav__logo");
  const labels = () => {
    btn.setAttribute("aria-label", t("totop"));
    btn.title = t("totop");
    if (logo) logo.title = isHome ? t("totop") : t("home");
  };
  labels();
  new MutationObserver(labels).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
