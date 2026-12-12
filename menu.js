// Menu mobile accessible : aria-expanded, touche Échap, retour du focus.
export function initMenu() {
  const bouton = document.querySelector("[data-menu-button]");
  const nav = document.querySelector("#nav");
  if (!bouton || !nav) return;

  const ouvrir = (etat) => {
    nav.classList.toggle("nav--open", etat);
    bouton.setAttribute("aria-expanded", String(etat));
  };

  bouton.addEventListener("click", () => {
    ouvrir(bouton.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("nav--open")) {
      ouvrir(false);
      bouton.focus();
    }
  });
}
