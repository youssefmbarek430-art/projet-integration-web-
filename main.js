// Point d'entrée : chaque module vérifie que ses éléments existent.
import { initMenu } from "./menu.js";
import { initTheme } from "./theme.js";
import { initFiltre } from "./filtre.js";
import { initProduit } from "./produit.js";
import { initFormulaire } from "./formulaire.js";

initMenu();
initTheme();
initFiltre();
initProduit();
initFormulaire();
