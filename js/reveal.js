// Scroll reveal leve: os itens sobem ~12px e aparecem, em cascata, uma única vez.
// Sem JavaScript ou para quem pediu menos movimento, tudo aparece normalmente.
window.Reveal = (() => {
  const ok = "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (ok) document.documentElement.classList.add("js-reveal");

  const io = ok ? new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }) : null;

  // items: elementos de um mesmo grupo; entram um depois do outro (70ms de intervalo)
  function group(items, { instant = false } = {}) {
    Array.from(items).forEach((el, i) => {
      // esconde já, sem animar a saída (senão o item "pisca" ao carregar a página)
      el.style.transition = "none";
      el.setAttribute("data-reveal", "");
      el.style.setProperty("--d", Math.min(i, 7) * 70 + "ms");
      if (!ok || instant) el.classList.add("is-in");
      void el.offsetWidth;
      el.style.transition = "";
      if (ok && !instant) io.observe(el);
    });
  }

  return { group };
})();
