/* Réglages du site : matières, coefficients officiels 2026, ordre d'affichage.
   Pour ajouter une matière : ajoute son fichier data/<id>.js et sa balise <script> dans index.html. */
window.BAC = window.BAC || {};
window.BAC.config = {
  year: "2026",
  section: "Sciences de l'informatique",
  subjects: [
    {
      id: "algo", name: "Algorithmique et programmation", short: "Algo", ar: "الخوارزميات والبرمجة",
      lang: "fr", glyph: "</>", ready: true,
      coeffs: [["Écrit", 3], ["Pratique", 1]],
      tagline: "Python 3 : bases, boucles, fonctions, listes, fichiers, tri, récursivité et sujets type Bac."
    },
    {
      id: "maths", name: "Mathématiques", short: "Maths", ar: "الرياضيات",
      lang: "fr", glyph: "∑", ready: true,
      coeffs: [["Écrit", 3]],
      tagline: "Analyse, suites, fonctions, algèbre, probabilités et géométrie dans l'espace."
    },
    {
      id: "sti", name: "STI — Systèmes et technologies de l'information", short: "STI", ar: "أنظمة وتكنولوجيات الإعلام",
      lang: "fr", glyph: "⚙", ready: true,
      coeffs: [["Écrit", 1.8], ["Pratique", 1.2]],
      tagline: "HTML, CSS, réseaux, bases de données et épreuve pratique sur ordinateur."
    },
    {
      id: "physique", name: "Sciences physiques", short: "Physique", ar: "العلوم الفيزيائية",
      lang: "fr", glyph: "⚛", ready: true,
      coeffs: [["Écrit", 2]],
      tagline: "Physique et chimie : ondes, électricité, mécanique, réactions et équilibres."
    },
    {
      id: "philo", name: "Philosophie", short: "Philo", ar: "الفلسفة",
      lang: "ar", glyph: "؟", ready: true,
      coeffs: [["Écrit", 1]],
      tagline: "L'identité et l'altérité, le particulier et l'universel, la science, l'État, la morale."
    },
    {
      id: "francais", name: "Français", short: "Français", ar: "الفرنسية",
      lang: "fr", glyph: "Aa", ready: true,
      coeffs: [["Écrit", 1]],
      tagline: "5 thèmes (souvenirs, liberté, amour, guerre et paix, homme et science) + méthode de l'essai."
    },
    {
      id: "anglais", name: "Anglais", short: "Anglais", ar: "الإنجليزية",
      lang: "en", glyph: "En", ready: true,
      coeffs: [["Écrit", 1]],
      tagline: "4 units (art shows, education, creative minds, life concerns) + essays."
    },
    {
      id: "arabe", name: "Arabe", short: "Arabe", ar: "العربية",
      lang: "ar", glyph: "ع", ready: true,
      coeffs: [["Écrit", 1]],
      tagline: "3 modules : pensée scientifique, art et littérature, dialogue des civilisations."
    },
    {
      id: "examenblanc", name: "Examen blanc", short: "Examen blanc", ar: "امتحان أبيض",
      lang: "fr", glyph: "EB", ready: true,
      coeffs: [["Écrit", 0]],
      tagline: "Un sujet type BAC par épreuve : algo, STI, maths, physique, philo, arabe, français, anglais."
    }
  ],
  eps: {
    name: "Éducation physique", ar: "التربية البدنية",
    coeffs: [["Coef", 1]],
    note: "Pas d'épreuve écrite au Bac : matière à faire valider en contrôle continu."
  }
};
