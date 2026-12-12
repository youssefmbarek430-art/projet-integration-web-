// Commande : pré-remplissage, validation accessible et confirmation.
const messages = {
  nom: "Saisissez votre nom (au moins 3 caractères).",
  telephone: "Saisissez 8 chiffres, avec ou sans +216.",
  adresse: "Saisissez votre adresse (au moins 8 caractères).",
  modele: "Choisissez un modèle.",
  pointure: "Choisissez une pointure.",
};

function verifier(champ) {
  const erreur = document.getElementById(`${champ.id}-erreur`);
  const valide = champ.checkValidity();
  champ.setAttribute("aria-invalid", String(!valide));
  erreur.textContent = valide ? "" : messages[champ.name];
  return valide;
}

export function initFormulaire() {
  const formulaire = document.querySelector("[data-order-form]");
  if (!formulaire) return;

  const statut = document.querySelector("[data-status]");
  const champs = [...formulaire.querySelectorAll(".field__input")];

  // Valeurs envoyées par la page détail : ?modele=...&pointure=...&couleur=...
  const params = new URLSearchParams(window.location.search);
  for (const nom of ["modele", "pointure", "couleur"]) {
    const champ = formulaire.elements[nom];
    const valeur = params.get(nom);
    if (champ && valeur) champ.value = valeur;
  }

  formulaire.noValidate = true; // on remplace les bulles natives

  champs.forEach((champ) => {
    champ.addEventListener("input", () => {
      if (champ.getAttribute("aria-invalid") === "true") verifier(champ);
    });
  });

  formulaire.addEventListener("submit", (event) => {
    event.preventDefault();
    const invalides = champs.filter((champ) => !verifier(champ));
    statut.hidden = false;
    statut.classList.toggle("alert--error", invalides.length > 0);

    if (invalides.length > 0) {
      statut.textContent = `${invalides.length} champ(s) à corriger.`;
      invalides[0].focus();
      return;
    }

    statut.textContent =
      "Merci ! Votre commande fictive est enregistrée. Aucun paiement n'est demandé.";
    formulaire.reset();
    champs.forEach((champ) => champ.removeAttribute("aria-invalid"));
    statut.focus();
  });
}
