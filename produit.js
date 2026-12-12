// Page détail : la photo suit la couleur choisie.
export function initProduit() {
  const image = document.querySelector("[data-product-image]");
  if (!image) return;

  const source = image.parentElement.querySelector("source");
  const couleurs = document.querySelectorAll('input[name="couleur"]');

  couleurs.forEach((radio) => {
    radio.addEventListener("change", () => {
      source.srcset = radio.dataset.webp;
      image.src = `./img/${radio.dataset.image}`;
      image.alt = radio.dataset.alt;
    });
  });
}
