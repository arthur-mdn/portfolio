export const PROJECT_FILTERS = [
  { id: "all", label: "Tous" },
  { id: "websites", label: "Sites web" },
  { id: "webapps", label: "Applications web" },
  { id: "native", label: "iOS / macOS" },
  { id: "other", label: "Autres" },
];

export function getProjectCategory(project) {
  if (["Application macOS", "Application mobile"].includes(project.type)) return "native";
  if (project.type.toLowerCase() === "site web") return "websites";
  if (["WebApp", "Écran interactif"].includes(project.type)) return "webapps";
  return "other";
}

// Explicit context, independent of the project's platform or current availability.
const PROFESSIONAL = new Set([
  "animated-background", "karaoke-and-propositions", "elevage-hitch", "private-events-dj-mika",
  "displayhub", "mariage-videobooth", "askeo", "du-kart-a-la-f1",
  "visites-virtuelles", "eradion", "generateur-de-signatures-email",
  "calendry", "funkylike", "edissyum-wordpress",
]);
const ACADEMIC = new Set([
  "burger-maker", "callmemaybe", "studer-tinder-mmi", "save-the-turtles",
  "atmosphair-pwa-qualite-de-l-air",
]);

export function getProjectContext(project) {
  if (PROFESSIONAL.has(project.slug)) return "Projet professionnel";
  if (ACADEMIC.has(project.slug)) return "Projet scolaire";
  return "Projet personnel";
}

export const PROJECT_VISUALS = {
  "youprice-conso-ios": {
    status: "Application indépendante disponible sur l’App Store",
    hero: {
      src: "/projects/youprice-conso.webp", width: 1600, height: 1000,
      alt: "Widget Internet de l’application avec 67,6 Go restants sur un forfait de 100 Go.",
    },
    galleryTitle: "Des widgets pour suivre sa consommation",
    gallery: [
      {
        src: "/projects/youprice-conso/apercus.webp", width: 2000, height: 1200,
        title: "Essayer les widgets dans l’application",
        alt: "Trois aperçus sur iPhone avec le suivi Internet en France, la vue complète en mode sombre et le forfait en UE et DOM.",
        caption: "Passer d’une ligne ou d’une zone à l’autre et comparer les formats avant d’installer son widget. Les relevés présentés ici sont fictifs.",
      },
      {
        src: "/projects/youprice-conso/jauges.webp", width: 1200, height: 900,
        title: "Consommé ou restant ?",
        alt: "Le même relevé en mode clair et en mode sombre, avec 32,4 Go utilisés ou 67,6 Go restants.",
        caption: "Choisir la valeur à mettre en avant. Le remplissage de la jauge suit ce choix.",
      },
      {
        src: "/projects/youprice-conso/verrouillage.webp", width: 1200, height: 900,
        title: "Un aperçu sans déverrouiller l’iPhone",
        alt: "Le widget rond indique 67,6 Go restants. Le rectangle regroupe Internet, les SMS et les appels.",
        caption: "Ici, le rond affiche le solde Internet et le rectangle regroupe les trois compteurs. Le numéro de téléphone reste masqué.",
      },
    ],
  },
  "blindset-studio": {
    galleryTitle: "Du travail de préparation à la soirée",
    status: "Bêta publique gratuite",
    hero: {
      src: "/projects/blindset-studio/cockpit.webp",
      alt: "Cockpit de BlindSet Studio : programme du quiz, commandes d’animation et suivi de la question en cours sur Mac.",
      width: 2400, height: 1710,
    },
    gallery: [
      {
        src: "/projects/blindset-studio/editor.webp", width: 2600, height: 1690,
        title: "Préparer un quiz à votre image",
        alt: "Éditeur de quiz BlindSet Studio avec bibliothèque musicale, ordre des morceaux et réglage des extraits.",
        caption: "Importer ses morceaux, choisir le début de chaque extrait et préparer les propositions avant la soirée.",
      },
      {
        src: "/projects/blindset-studio/public.webp", width: 2860, height: 2305,
        title: "Un écran dédié au public",
        alt: "Écran public de BlindSet Studio affichant une question musicale et quatre propositions de réponse.",
        caption: "Afficher la question et les propositions sur un second écran, sans montrer les commandes de l’animateur.",
      },
      {
        src: "/projects/blindset-studio/auto.webp", width: 1050, height: 666,
        title: "Garder la main sur le rythme",
        alt: "Commandes du mode automatique de BlindSet Studio.",
        caption: "Choisir entre le pilotage manuel des étapes et un déroulement automatique du quiz.",
      },
    ],
  },
};
