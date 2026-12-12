// Filtre de la boutique, avec annonce du résultat (aria-live).
export function initFiltre() {
  const zone = document.querySelector("[data-filters]");
  if (!zone) return;

  const boutons = zone.querySelectorAll("button");
  const produits = document.querySelectorAll("[data-category]");
  const resultat = document.querySelector("[data-result]");
  zone.hidden = false;

  zone.addEventListener("click", (event) => {
    const choisi = event.target.closest("button");
    if (!choisi) return;

    let total = 0;
    produits.forEach((produit) => {
      const visible =
        choisi.value === "tous" || produit.dataset.category === choisi.value;
      produit.hidden = !visible;
      if (visible) total += 1;
    });

    boutons.forEach((b) => b.setAttribute("aria-pressed", String(b === choisi)));
    resultat.textContent = `${total} modèle(s) affiché(s)`;
  });
}
