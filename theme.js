// Mode clair / sombre : suit le système, puis mémorise le choix.
export function initTheme() {
  const bouton = document.querySelector("[data-theme-button]");
  if (!bouton) return;

  const systeme = window.matchMedia("(prefers-color-scheme: dark)");
  const estSombre = () => {
    const choix = document.documentElement.dataset.theme;
    return choix ? choix === "dark" : systeme.matches;
  };
  const actualiser = () => bouton.setAttribute("aria-pressed", String(estSombre()));

  bouton.hidden = false;
  actualiser();
  systeme.addEventListener("change", actualiser);

  bouton.addEventListener("click", () => {
    const theme = estSombre() ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // stockage bloqué : le choix vaut pour cette page seulement
    }
    actualiser();
  });
}
