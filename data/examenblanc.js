/* Données du site — matière : Examen blanc. Généré par tools/build_data.py à partir de tools/src/examenblanc/.
   Contenu rédigé pour BAC Info. Pour modifier : édite les sources puis relance le script. */
window.BAC = window.BAC || {};
window.BAC.subjects = window.BAC.subjects || {};
window.BAC.subjects["examenblanc"] = {
 "name": "Examen blanc",
 "nameAr": "امتحان أبيض",
 "short": "Examen blanc",
 "lang": "fr",
 "glyph": "EB",
 "coeffs": [
  [
   "Écrit",
   0
  ]
 ],
 "description": "Papiers d'entraînement au format de l'épreuve du BAC pour chaque matière : algorithme, STI, maths, physique, philosophie, arabe, français, anglais. Chaque sujet a son barème et sa correction détaillée.",
 "id": "examenblanc",
 "chapters": [],
 "papers": {
  "introText": "Papiers d'entraînement au format de l'épreuve du BAC pour chaque matière. Chaque sujet donne l'énoncé, le corrigé complet et le barème détaillé. Choisis une épreuve et lance le chrono.",
  "intro": [
   {
    "t": "note",
    "kind": "info",
    "title": "Note",
    "html": "Sujets d'entraînement <b>rédigés pour BAC Info</b>, inspirés du programme officiel de la section Sciences de l'informatique (3<sup>e</sup> SI). Ce ne sont pas des sujets officiels. Travaille dans les conditions de l'examen : sans document, avec le temps indiqué."
   }
  ],
  "list": [
   {
    "id": "algo",
    "kind": "principale",
    "badge": "Examen blanc · Algorithme",
    "title": "Examen blanc — Algorithmique et programmation (écrit)",
    "short": "Algo · écrit",
    "subtitle": "Épreuve écrite · 3 h · coefficient 3 · 20 points",
    "examTitle": "Examen blanc — Algorithmique et programmation",
    "examLabel": "Algorithmique et programmation",
    "duration": "3 h",
    "durationMin": 180,
    "coef": "3",
    "bareme": "20 points",
    "lang": "fr",
    "notice": [
     {
      "t": "ul",
      "items": [
       "Durée : <b>3 h</b> — coefficient <b>3</b> — barème sur <b>20 points</b>.",
       "Le sujet comporte <b>3 exercices</b> indépendants. Rédige en notation algorithmique tunisienne.",
       "Aucun document autorisé. Aucune calculatrice nécessaire."
      ]
     }
    ],
    "parts": [
     {
      "title": "Exercice 1 — Tableaux et recherche",
      "points": "7 pts",
      "statement": [
       {
        "t": "p",
        "html": "On considère un tableau <code>T</code> de <code>n</code> entiers (1 ≤ n ≤ 100)."
       },
       {
        "t": "p",
        "html": "<b>1.</b> Écrire un algorithme qui saisit <code>n</code> et les éléments de <code>T</code>. <i>(2 pts)</i>"
       },
       {
        "t": "p",
        "html": "<b>2.</b> Écrire une fonction <code>Max(T, n)</code> qui retourne la valeur maximale de <code>T</code>. <i>(2 pts)</i>"
       },
       {
        "t": "p",
        "html": "<b>3.</b> Écrire un algorithme qui affiche le nombre d'occurrences de la valeur maximale dans <code>T</code>. <i>(3 pts)</i>"
       }
      ],
      "correction": [
       {
        "t": "h3",
        "html": "1) Saisie"
       },
       {
        "t": "algo",
        "code": "Algorithme Saisie\nVariables\n  T : Tableau[1..100] De Entier\n  n, i : Entier\nDebut\n  Repeter\n    Lire(n)\n  JusquA (n >= 1) Et (n <= 100)\n  Pour i De 1 A n Faire\n    Lire(T[i])\n  FinPour\nFin",
        "label": "Algorithme"
       },
       {
        "t": "h3",
        "html": "2) Fonction Max"
       },
       {
        "t": "algo",
        "code": "Fonction Max(T : Tableau; n : Entier) : Entier\nVariables\n  m, i : Entier\nDebut\n  m <- T[1]\n  Pour i De 2 A n Faire\n    Si T[i] > m Alors m <- T[i] FinSi\n  FinPour\n  Retourner(m)\nFinFonction",
        "label": "Algorithme"
       },
       {
        "t": "h3",
        "html": "3) Occurrences du max"
       },
       {
        "t": "algo",
        "code": "Algorithme OccMax\nVariables\n  T : Tableau[1..100] De Entier\n  n, m, c, i : Entier\nDebut\n  ... saisie ...\n  m <- Max(T, n)\n  c <- 0\n  Pour i De 1 A n Faire\n    Si T[i] = m Alors c <- c + 1 FinSi\n  FinPour\n  Ecrire(\"Occurrences du max : \", c)\nFin",
        "label": "Algorithme"
       },
       {
        "t": "h3",
        "html": "Barème"
       },
       {
        "t": "table",
        "head": [
         "Partie",
         "Points"
        ],
        "rows": [
         [
          "Saisie",
          "2"
         ],
         [
          "Max",
          "2"
         ],
         [
          "Occurrences",
          "3"
         ],
         [
          "Total",
          "7"
         ]
        ]
       }
      ]
     },
     {
      "title": "Exercice 2 — Manipulation de chaînes",
      "points": "6 pts",
      "statement": [
       {
        "t": "p",
        "html": "Écrire un algorithme qui lit une chaîne <code>ch</code> et affiche le nombre de voyelles qu'elle contient. <i>(3 pts)</i>"
       },
       {
        "t": "p",
        "html": "Écrire un algorithme qui vérifie si <code>ch</code> est un palindrome (se lit de la même façon dans les deux sens). <i>(3 pts)</i>"
       }
      ],
      "correction": [
       {
        "t": "h3",
        "html": "1) Nombre de voyelles"
       },
       {
        "t": "algo",
        "code": "Algorithme Voyelles\nVariables\n  ch : Chaine\n  i, c : Entier\nDebut\n  Lire(ch)\n  c <- 0\n  Pour i De 1 A Longueur(ch) Faire\n    Si ch[i] Dans ['a','e','i','o','u','y','A','E','I','O','U','Y'] Alors\n      c <- c + 1\n    FinSi\n  FinPour\n  Ecrire(\"Voyelles : \", c)\nFin",
        "label": "Algorithme"
       },
       {
        "t": "h3",
        "html": "2) Palindrome"
       },
       {
        "t": "algo",
        "code": "Algorithme Palindrome\nVariables\n  ch : Chaine\n  i, ok : Entier\nDebut\n  Lire(ch)\n  ok <- 1\n  Pour i De 1 A Longueur(ch) Div 2 Faire\n    Si ch[i] <> ch[Longueur(ch)+1-i] Alors ok <- 0 FinSi\n  FinPour\n  Si ok = 1 Alors Ecrire(\"Palindrome\") Sinon Ecrire(\"Non\") FinSi\nFin",
        "label": "Algorithme"
       },
       {
        "t": "h3",
        "html": "Barème"
       },
       {
        "t": "table",
        "head": [
         "Partie",
         "Points"
        ],
        "rows": [
         [
          "Voyelles",
          "3"
         ],
         [
          "Palindrome",
          "3"
         ],
         [
          "Total",
          "6"
         ]
        ]
       }
      ]
     },
     {
      "title": "Exercice 3 — Récursivité",
      "points": "7 pts",
      "statement": [
       {
        "t": "p",
        "html": "On définit la suite : <code>u(0) = 1</code>, <code>u(n) = 2*u(n-1) + 1</code>. Écrire une fonction récursive <code>U(n)</code> qui calcule <code>u(n)</code>. <i>(3 pts)</i>"
       },
       {
        "t": "p",
        "html": "Écrire un algorithme qui saisit <code>n</code> (n ≥ 0) et affiche <code>u(n)</code>. <i>(2 pts)</i>"
       },
       {
        "t": "p",
        "html": "Écrire une version itérative de <code>U</code>. <i>(2 pts)</i>"
       }
      ],
      "correction": [
       {
        "t": "h3",
        "html": "1) Récursif"
       },
       {
        "t": "algo",
        "code": "Fonction U(n : Entier) : Entier\nDebut\n  Si n = 0 Alors Retourner(1)\n  Sinon Retourner(2*U(n-1) + 1)\n  FinSi\nFinFonction",
        "label": "Algorithme"
       },
       {
        "t": "h3",
        "html": "2) Saisie et affichage"
       },
       {
        "t": "algo",
        "code": "Algorithme AfficherU\nVariables\n  n : Entier\nDebut\n  Repeter Lire(n) JusquA n >= 0\n  Ecrire(\"u(n) = \", U(n))\nFin",
        "label": "Algorithme"
       },
       {
        "t": "h3",
        "html": "3) Itératif"
       },
       {
        "t": "algo",
        "code": "Fonction Uiter(n : Entier) : Entier\nVariables\n  u, i : Entier\nDebut\n  u <- 1\n  Pour i De 1 A n Faire\n    u <- 2*u + 1\n  FinPour\n  Retourner(u)\nFinFonction",
        "label": "Algorithme"
       },
       {
        "t": "h3",
        "html": "Barème"
       },
       {
        "t": "table",
        "head": [
         "Partie",
         "Points"
        ],
        "rows": [
         [
          "Récursif",
          "3"
         ],
         [
          "Saisie",
          "2"
         ],
         [
          "Itératif",
          "2"
         ],
         [
          "Total",
          "7"
         ]
        ]
       }
      ]
     }
    ]
   },
   {
    "id": "sti",
    "kind": "principale",
    "badge": "Examen blanc · STI",
    "title": "Examen blanc — STI (écrit + pratique)",
    "short": "STI",
    "subtitle": "Épreuve écrite + pratique · coefficient 3 · 20 points",
    "examTitle": "Examen blanc — STI",
    "examLabel": "STI — Systèmes et technologies de l'information",
    "duration": "3 h 30",
    "durationMin": 210,
    "coef": "3",
    "bareme": "20 points",
    "lang": "fr",
    "notice": [
     {
      "t": "ul",
      "items": [
       "Partie écrite : 1 h 30 — coefficient 1,8. Partie pratique : 2 h — coefficient 1,2.",
       "Documents autorisés : aucun. Connexion internet non requise."
      ]
     }
    ],
    "parts": [
     {
      "title": "Partie écrite — Base de données",
      "points": "6 pts",
      "statement": [
       {
        "t": "p",
        "html": "On gère une base de données <code>ecole</code> avec les tables <code>eleve(id, nom, prenom, classe)</code> et <code>note(id, id_eleve, matiere, valeur)</code>."
       },
       {
        "t": "p",
        "html": "<b>1.</b> Écrire la requête SQL qui affiche le nom et le prénom des élèves de la classe « 3SI ». <i>(2 pts)</i>"
       },
       {
        "t": "p",
        "html": "<b>2.</b> Écrire la requête qui affiche, pour chaque élève, sa moyenne par matière. <i>(2 pts)</i>"
       },
       {
        "t": "p",
        "html": "<b>3.</b> Écrire la requête qui affiche les élèves ayant une moyenne supérieure à 10. <i>(2 pts)</i>"
       }
      ],
      "correction": [
       {
        "t": "h3",
        "html": "1) Élèves de 3SI"
       },
       {
        "t": "pre",
        "code": "SELECT nom, prenom FROM eleve WHERE classe = '3SI';",
        "label": "SQL"
       },
       {
        "t": "h3",
        "html": "2) Moyenne par matière"
       },
       {
        "t": "pre",
        "code": "SELECT e.nom, e.prenom, n.matiere, AVG(n.valeur) AS moyenne\nFROM eleve e JOIN note n ON e.id = n.id_eleve\nGROUP BY e.id, n.matiere;",
        "label": "SQL"
       },
       {
        "t": "h3",
        "html": "3) Moyenne > 10"
       },
       {
        "t": "pre",
        "code": "SELECT e.nom, e.prenom, AVG(n.valeur) AS moyenne\nFROM eleve e JOIN note n ON e.id = n.id_eleve\nGROUP BY e.id\nHAVING AVG(n.valeur) > 10;",
        "label": "SQL"
       },
       {
        "t": "h3",
        "html": "Barème"
       },
       {
        "t": "table",
        "head": [
         "Partie",
         "Points"
        ],
        "rows": [
         [
          "Req 1",
          "2"
         ],
         [
          "Req 2",
          "2"
         ],
         [
          "Req 3",
          "2"
         ],
         [
          "Total",
          "6"
         ]
        ]
       }
      ]
     },
     {
      "title": "Partie écrite — HTML / CSS",
      "points": "6 pts",
      "statement": [
       {
        "t": "p",
        "html": "Écrire le code HTML d'une page contenant un titre <code>&lt;h1&gt;</code>, un paragraphe et une liste à puces de 3 éléments. <i>(3 pts)</i>"
       },
       {
        "t": "p",
        "html": "Écrire la règle CSS qui centre le titre, colore le paragraphe en gris et met la liste en gras. <i>(3 pts)</i>"
       }
      ],
      "correction": [
       {
        "t": "h3",
        "html": "HTML"
       },
       {
        "t": "pre",
        "code": "<!doctype html>\n<html lang=\"fr\">\n<head><meta charset=\"utf-8\"><title>Page</title></head>\n<body>\n  <h1>Bienvenue</h1>\n  <p>Ceci est un paragraphe.</p>\n  <ul><li>Un</li><li>Deux</li><li>Trois</li></ul>\n</body>\n</html>",
        "label": "HTML"
       },
       {
        "t": "h3",
        "html": "CSS"
       },
       {
        "t": "pre",
        "code": "h1 { text-align: center; }\np { color: gray; }\nul { font-weight: bold; }",
        "label": "CSS"
       },
       {
        "t": "h3",
        "html": "Barème"
       },
       {
        "t": "table",
        "head": [
         "Partie",
         "Points"
        ],
        "rows": [
         [
          "HTML",
          "3"
         ],
         [
          "CSS",
          "3"
         ],
         [
          "Total",
          "6"
         ]
        ]
       }
      ]
     },
     {
      "title": "Partie pratique — Application web",
      "points": "8 pts",
      "statement": [
       {
        "t": "p",
        "html": "Réaliser une petite application web (HTML/CSS/JS/PHP) qui affiche la liste des élèves depuis la base de données et permet d'ajouter un élève. <i>(8 pts)</i>"
       },
       {
        "t": "ul",
        "items": [
         "Page d'accueil avec un tableau des élèves.",
         "Formulaire d'ajout (nom, prénom, classe).",
         "Traitement PHP qui insère dans la base et redirige.",
         "Style CSS minimal."
        ]
       }
      ],
      "correction": [
       {
        "t": "h3",
        "html": "Structure proposée"
       },
       {
        "t": "ul",
        "items": [
         "index.php : connexion PDO, SELECT, affichage tableau.",
         "form.php / traitement : INSERT avec requête préparée.",
         "style.css : mise en forme simple.",
         "Validation : champs non vides, classe valide."
        ]
       },
       {
        "t": "h3",
        "html": "Extrait index.php"
       },
       {
        "t": "pre",
        "code": "<?php\n$pdo = new PDO('mysql:host=localhost;dbname=ecole;charset=utf8','root','');\n$rows = $pdo->query('SELECT * FROM eleve')->fetchAll();\n?>\n<table>\n<?php foreach($rows as $r): ?>\n<tr><td><?= $r['nom'] ?></td><td><?= $r['prenom'] ?></td><td><?= $r['classe'] ?></td></tr>\n<?php endforeach; ?>\n</table>",
        "label": "PHP"
       },
       {
        "t": "h3",
        "html": "Barème"
       },
       {
        "t": "table",
        "head": [
         "Partie",
         "Points"
        ],
        "rows": [
         [
          "Affichage",
          "2"
         ],
         [
          "Formulaire",
          "2"
         ],
         [
          "Insertion",
          "2"
         ],
         [
          "Style",
          "1"
         ],
         [
          "Validation",
          "1"
         ],
         [
          "Total",
          "8"
         ]
        ]
       }
      ]
     }
    ]
   },
   {
    "id": "maths",
    "kind": "principale",
    "badge": "Examen blanc · Maths",
    "title": "Examen blanc — Mathématiques",
    "short": "Maths",
    "subtitle": "Épreuve écrite · 3 h · coefficient 3 · 20 points",
    "examTitle": "Examen blanc — Mathématiques",
    "examLabel": "Mathématiques",
    "duration": "3 h",
    "durationMin": 180,
    "coef": "3",
    "bareme": "20 points",
    "lang": "fr",
    "notice": [
     {
      "t": "ul",
      "items": [
       "Durée : <b>3 h</b> — coefficient <b>3</b> — barème sur <b>20 points</b>.",
       "Aucun document autorisé. Calculatrice non programmable autorisée."
      ]
     }
    ],
    "parts": [
     {
      "title": "Exercice 1 — Suites",
      "points": "6 pts",
      "statement": [
       {
        "t": "p",
        "html": "On considère la suite (u_n) définie par u_0 = 1 et u_{n+1} = 2*u_n + 1."
       },
       {
        "t": "p",
        "html": "<b>1.</b> Calculer u_1, u_2, u_3. <i>(1 pt)</i>"
       },
       {
        "t": "p",
        "html": "<b>2.</b> Montrer que v_n = u_n + 1 est géométrique. <i>(2 pts)</i>"
       },
       {
        "t": "p",
        "html": "<b>3.</b> En déduire u_n en fonction de n. <i>(2 pts)</i>"
       },
       {
        "t": "p",
        "html": "<b>4.</b> Calculer la limite de u_n. <i>(1 pt)</i>"
       }
      ],
      "correction": [
       {
        "t": "h3",
        "html": "1) Termes"
       },
       {
        "t": "p",
        "html": "u_1 = 3, u_2 = 7, u_3 = 15."
       },
       {
        "t": "h3",
        "html": "2) Suite v_n"
       },
       {
        "t": "p",
        "html": "v_n = u_n + 1. v_{n+1} = u_{n+1}+1 = 2u_n+1+1 = 2(u_n+1) = 2 v_n. Donc v_n est géométrique de raison 2."
       },
       {
        "t": "h3",
        "html": "3) u_n"
       },
       {
        "t": "p",
        "html": "v_0 = u_0+1 = 2. v_n = 2 * 2^n = 2^{n+1}. Donc u_n = 2^{n+1} - 1."
       },
       {
        "t": "h3",
        "html": "4) Limite"
       },
       {
        "t": "p",
        "html": "u_n → +∞."
       },
       {
        "t": "h3",
        "html": "Barème"
       },
       {
        "t": "table",
        "head": [
         "Partie",
         "Points"
        ],
        "rows": [
         [
          "Termes",
          "1"
         ],
         [
          "v_n",
          "2"
         ],
         [
          "u_n",
          "2"
         ],
         [
          "Limite",
          "1"
         ],
         [
          "Total",
          "6"
         ]
        ]
       }
      ]
     },
     {
      "title": "Exercice 2 — Fonctions",
      "points": "7 pts",
      "statement": [
       {
        "t": "p",
        "html": "Soit f(x) = x^3 - 3x + 2 sur R."
       },
       {
        "t": "p",
        "html": "<b>1.</b> Calculer f'(x). <i>(1 pt)</i>"
       },
       {
        "t": "p",
        "html": "<b>2.</b> Étudier le signe de f'(x) et dresser le tableau de variations. <i>(3 pts)</i>"
       },
       {
        "t": "p",
        "html": "<b>3.</b> Calculer f(1) et f(-1). <i>(1 pt)</i>"
       },
       {
        "t": "p",
        "html": "<b>4.</b> En déduire le nombre de solutions de f(x)=0. <i>(2 pts)</i>"
       }
      ],
      "correction": [
       {
        "t": "h3",
        "html": "1) Dérivée"
       },
       {
        "t": "p",
        "html": "f'(x) = 3x^2 - 3 = 3(x-1)(x+1)."
       },
       {
        "t": "h3",
        "html": "2) Variations"
       },
       {
        "t": "p",
        "html": "f' ≥ 0 sur ]-∞,-1] et [1,+∞[ ; f' ≤ 0 sur [-1,1]. f croît puis décroît puis croît. Max local en -1 : f(-1)=4. Min local en 1 : f(1)=0."
       },
       {
        "t": "h3",
        "html": "3) Valeurs"
       },
       {
        "t": "p",
        "html": "f(1)=0, f(-1)=4."
       },
       {
        "t": "h3",
        "html": "4) Solutions"
       },
       {
        "t": "p",
        "html": "f(-2)=-4, f(-1)=4 → une racine dans [-2,-1]. f(-1)=4, f(1)=0 → racine en 1 (et étude) → deux racines distinctes : -2? Actually roots: x=1 (double? f=(x-1)^2(x+2)). Racines : 1 (double) et -2. Donc 2 solutions distinctes."
       },
       {
        "t": "h3",
        "html": "Barème"
       },
       {
        "t": "table",
        "head": [
         "Partie",
         "Points"
        ],
        "rows": [
         [
          "Dérivée",
          "1"
         ],
         [
          "Variations",
          "3"
         ],
         [
          "Valeurs",
          "1"
         ],
         [
          "Solutions",
          "2"
         ],
         [
          "Total",
          "7"
         ]
        ]
       }
      ]
     },
     {
      "title": "Exercice 3 — Probabilités",
      "points": "7 pts",
      "statement": [
       {
        "t": "p",
        "html": "Une urne contient 3 boules rouges et 2 boules bleues. On tire 2 boules sans remise."
       },
       {
        "t": "p",
        "html": "<b>1.</b> Calculer la probabilité d'obtenir 2 rouges. <i>(2 pts)</i>"
       },
       {
        "t": "p",
        "html": "<b>2.</b> Calculer la probabilité d'obtenir au moins une bleue. <i>(2 pts)</i>"
       },
       {
        "t": "p",
        "html": "<b>3.</b> On répète l'expérience 10 fois. Calculer l'espérance du nombre de fois où on obtient 2 rouges. <i>(3 pts)</i>"
       }
      ],
      "correction": [
       {
        "t": "h3",
        "html": "1) 2 rouges"
       },
       {
        "t": "p",
        "html": "P = C(3,2)/C(5,2) = 3/10."
       },
       {
        "t": "h3",
        "html": "2) Au moins une bleue"
       },
       {
        "t": "p",
        "html": "P = 1 - P(2 rouges) = 1 - 3/10 = 7/10."
       },
       {
        "t": "h3",
        "html": "3) Espérance"
       },
       {
        "t": "p",
        "html": "X ~ Binomiale(n=10, p=3/10). E(X) = n*p = 3."
       },
       {
        "t": "h3",
        "html": "Barème"
       },
       {
        "t": "table",
        "head": [
         "Partie",
         "Points"
        ],
        "rows": [
         [
          "2 rouges",
          "2"
         ],
         [
          "Au moins une bleue",
          "2"
         ],
         [
          "Espérance",
          "3"
         ],
         [
          "Total",
          "7"
         ]
        ]
       }
      ]
     }
    ]
   },
   {
    "id": "physique",
    "kind": "principale",
    "badge": "Examen blanc · Physique",
    "title": "Examen blanc — Sciences physiques",
    "short": "Physique",
    "subtitle": "Épreuve écrite · 2 h · coefficient 2 · 20 points",
    "examTitle": "Examen blanc — Sciences physiques",
    "examLabel": "Sciences physiques",
    "duration": "2 h",
    "durationMin": 120,
    "coef": "2",
    "bareme": "20 points",
    "lang": "fr",
    "notice": [
     {
      "t": "ul",
      "items": [
       "Durée : <b>2 h</b> — coefficient <b>2</b> — barème sur <b>20 points</b>.",
       "Aucun document autorisé. Calculatrice autorisée."
      ]
     }
    ],
    "parts": [
     {
      "title": "Exercice 1 — Mécanique",
      "points": "7 pts",
      "statement": [
       {
        "t": "p",
        "html": "Un solide de masse m = 2 kg est lancé verticalement vers le haut avec une vitesse v0 = 10 m/s. On néglige les frottements."
       },
       {
        "t": "p",
        "html": "<b>1.</b> Calculer l'altitude maximale atteinte. <i>(3 pts)</i>"
       },
       {
        "t": "p",
        "html": "<b>2.</b> Calculer la durée de la montée. <i>(2 pts)</i>"
       },
       {
        "t": "p",
        "html": "<b>3.</b> Calculer la vitesse à l'altitude h = 3 m. <i>(2 pts)</i>"
       }
      ],
      "correction": [
       {
        "t": "h3",
        "html": "1) Altitude max"
       },
       {
        "t": "p",
        "html": "Énergie : (1/2) m v0^2 = m g H → H = v0^2/(2g) = 100/19.6 = 5.1 m."
       },
       {
        "t": "h3",
        "html": "2) Durée de montée"
       },
       {
        "t": "p",
        "html": "v = v0 - g t = 0 → t = v0/g = 10/9.8 = 1.02 s."
       },
       {
        "t": "h3",
        "html": "3) Vitesse à h=3 m"
       },
       {
        "t": "p",
        "html": "v^2 = v0^2 - 2 g h = 100 - 58.8 = 41.2 → v = 6.4 m/s."
       },
       {
        "t": "h3",
        "html": "Barème"
       },
       {
        "t": "table",
        "head": [
         "Partie",
         "Points"
        ],
        "rows": [
         [
          "Altitude",
          "3"
         ],
         [
          "Durée",
          "2"
         ],
         [
          "Vitesse",
          "2"
         ],
         [
          "Total",
          "7"
         ]
        ]
       }
      ]
     },
     {
      "title": "Exercice 2 — Électricité",
      "points": "6 pts",
      "statement": [
       {
        "t": "p",
        "html": "Un circuit série contient une résistance R = 100 Ω et un condensateur C = 10 µF, alimenté par une tension E = 5 V."
       },
       {
        "t": "p",
        "html": "<b>1.</b> Calculer la constante de temps τ. <i>(2 pts)</i>"
       },
       {
        "t": "p",
        "html": "<b>2.</b> Écrire l'équation de charge u_C(t). <i>(2 pts)</i>"
       },
       {
        "t": "p",
        "html": "<b>3.</b> Calculer u_C à t = τ. <i>(2 pts)</i>"
       }
      ],
      "correction": [
       {
        "t": "h3",
        "html": "1) Constante de temps"
       },
       {
        "t": "p",
        "html": "τ = R C = 100 × 10×10^{-6} = 10^{-3} s."
       },
       {
        "t": "h3",
        "html": "2) Équation de charge"
       },
       {
        "t": "p",
        "html": "u_C(t) = E (1 - e^{-t/τ})."
       },
       {
        "t": "h3",
        "html": "3) À t = τ"
       },
       {
        "t": "p",
        "html": "u_C(τ) = 5 (1 - e^{-1}) = 5 × 0.632 = 3.16 V."
       },
       {
        "t": "h3",
        "html": "Barème"
       },
       {
        "t": "table",
        "head": [
         "Partie",
         "Points"
        ],
        "rows": [
         [
          "τ",
          "2"
         ],
         [
          "Équation",
          "2"
         ],
         [
          "Valeur",
          "2"
         ],
         [
          "Total",
          "6"
         ]
        ]
       }
      ]
     },
     {
      "title": "Exercice 3 — Chimie",
      "points": "7 pts",
      "statement": [
       {
        "t": "p",
        "html": "On dissout n = 0.1 mol de NaCl dans V = 0.5 L d'eau."
       },
       {
        "t": "p",
        "html": "<b>1.</b> Calculer la concentration molaire C. <i>(2 pts)</i>"
       },
       {
        "t": "p",
        "html": "<b>2.</b> Calculer la masse de NaCl dissoute (M = 58.5 g/mol). <i>(2 pts)</i>"
       },
       {
        "t": "p",
        "html": "<b>3.</b> Le NaCl se dissocie totalement. Calculer [Na+] et [Cl-]. <i>(3 pts)</i>"
       }
      ],
      "correction": [
       {
        "t": "h3",
        "html": "1) Concentration"
       },
       {
        "t": "p",
        "html": "C = n/V = 0.1/0.5 = 0.2 mol/L."
       },
       {
        "t": "h3",
        "html": "2) Masse"
       },
       {
        "t": "p",
        "html": "m = n × M = 0.1 × 58.5 = 5.85 g."
       },
       {
        "t": "h3",
        "html": "3) Ions"
       },
       {
        "t": "p",
        "html": "[Na+] = [Cl-] = 0.2 mol/L."
       },
       {
        "t": "h3",
        "html": "Barème"
       },
       {
        "t": "table",
        "head": [
         "Partie",
         "Points"
        ],
        "rows": [
         [
          "Concentration",
          "2"
         ],
         [
          "Masse",
          "2"
         ],
         [
          "Ions",
          "3"
         ],
         [
          "Total",
          "7"
         ]
        ]
       }
      ]
     }
    ]
   },
   {
    "id": "philo",
    "kind": "principale",
    "badge": "Examen blanc · Philo",
    "title": "Examen blanc — Philosophie (arabe)",
    "short": "Philo",
    "subtitle": "Épreuve écrite · 2 h · coefficient 1 · 20 points",
    "examTitle": "Examen blanc — Philosophie",
    "examLabel": "Philosophie",
    "duration": "2 h",
    "durationMin": 120,
    "coef": "1",
    "bareme": "20 points",
    "lang": "ar",
    "notice": [
     {
      "t": "ul",
      "items": [
       "المدة: <b>ساعتان</b> — المعامل <b>1</b> — التنقيط على <b>20</b>.",
       "لا وثائق."
      ]
     }
    ],
    "parts": [
     {
      "title": "الموضوع — التأمل والتفكير",
      "points": "20 pts",
      "statement": [
       {
        "t": "p",
        "html": "<b>الموضوع:</b> « هل التفكير هو ما يميّز الإنسان عن غيره؟ »"
       },
       {
        "t": "p",
        "html": "أكتب مقالاً فلسفياً (250-300 كلمة) مع تقديم، تحليل، أمثلة وخاتمة."
       }
      ],
      "correction": [
       {
        "t": "h3",
        "html": "خطة المقال"
       },
       {
        "t": "ul",
        "items": [
         "تقديم: تعريف التفكير (العقل، الوعي).",
         "تحليل: Descartes «أنا أفكر إذن أنا موجود».",
         "أمثلة: الحيوان (الغرائز)، الآلة (الذكاء الاصطناعي).",
         "خاتمة: التفكير شرط إنساني but не sufficient."
        ]
       },
       {
        "t": "h3",
        "html": "Barème"
       },
       {
        "t": "table",
        "head": [
         "Partie",
         "Points"
        ],
        "rows": [
         [
          "تقديم",
          "4"
         ],
         [
          "تحليل",
          "8"
         ],
         [
          "أمثلة",
          "4"
         ],
         [
          "خاتمة",
          "4"
         ],
         [
          "Total",
          "20"
         ]
        ]
       }
      ]
     }
    ]
   },
   {
    "id": "arabe",
    "kind": "principale",
    "badge": "Examen blanc · Arabe",
    "title": "Examen blanc — Arabe",
    "short": "Arabe",
    "subtitle": "Épreuve écrite · 2 h · coefficient 1 · 20 points",
    "examTitle": "Examen blanc — Arabe",
    "examLabel": "Arabe",
    "duration": "2 h",
    "durationMin": 120,
    "coef": "1",
    "bareme": "20 points",
    "lang": "ar",
    "notice": [
     {
      "t": "ul",
      "items": [
       "المدة: <b>ساعتان</b> — المعامل <b>1</b> — التنقيط على <b>20</b>.",
       "لا وثائق."
      ]
     }
    ],
    "parts": [
     {
      "title": "النص — فهم مقروء",
      "points": "10 pts",
      "statement": [
       {
        "t": "p",
        "html": "النص: « التعلم هو مفتاح المستقبل. من دونه تجمد المجتمع. »"
       },
       {
        "t": "p",
        "html": "<b>1.</b> حدّد الفكرة الرئيسية. <i>(2 pts)</i>"
       },
       {
        "t": "p",
        "html": "<b>2.</b> اشرح «مفتاح المستقبل». <i>(3 pts)</i>"
       },
       {
        "t": "p",
        "html": "<b>3.</b> استنتج 3 قيم. <i>(3 pts)</i>"
       },
       {
        "t": "p",
        "html": "<b>4.</b> اكتب 2 جمل مركّبة. <i>(2 pts)</i>"
       }
      ],
      "correction": [
       {
        "t": "h3",
        "html": "الإجابات"
       },
       {
        "t": "ul",
        "items": [
         "الفكرة الرئيسية: أهمية التعليم.",
         "مفتاح المستقبل: التعليم يفتح الأبواب.",
         "القيم: المعرفة، التقدم، التضامن.",
         "جمل مركّبة: «التعليم مهم، ولذلك يجب أن يكون للجميع.»"
        ]
       },
       {
        "t": "h3",
        "html": "Barème"
       },
       {
        "t": "table",
        "head": [
         "Partie",
         "Points"
        ],
        "rows": [
         [
          "Fikra",
          "2"
         ],
         [
          "Sharh",
          "3"
         ],
         [
          "Qiyam",
          "3"
         ],
         [
          "Jumal",
          "2"
         ],
         [
          "Total",
          "10"
         ]
        ]
       }
      ]
     },
     {
      "title": "الإنتاج الكتابي",
      "points": "10 pts",
      "statement": [
       {
        "t": "p",
        "html": "اكتب فقرة (80 كلمة) حول موضوع «التعليم» مع mobilisation d'un repère تاريخي."
       }
      ],
      "correction": [
       {
        "t": "h3",
        "html": "نموذج"
       },
       {
        "t": "p",
        "html": "التعليم هو مفتاح المستقبل. depuis 1956، تونس تهتم بالتعليم. donc، يجب على الجميع الدراسة."
       },
       {
        "t": "h3",
        "html": "Barème"
       },
       {
        "t": "table",
        "head": [
         "Partie",
         "Points"
        ],
        "rows": [
         [
          "Respect",
          "3"
         ],
         [
          "Grammaire",
          "3"
         ],
         [
          "Vocabulaire",
          "2"
         ],
         [
          "Repère",
          "2"
         ],
         [
          "Total",
          "10"
         ]
        ]
       }
      ]
     }
    ]
   },
   {
    "id": "francais",
    "kind": "principale",
    "badge": "Examen blanc · Français",
    "title": "Examen blanc — Français",
    "short": "Français",
    "subtitle": "Épreuve écrite · 2 h · coefficient 1 · 20 points",
    "examTitle": "Examen blanc — Français",
    "examLabel": "Français",
    "duration": "2 h",
    "durationMin": 120,
    "coef": "1",
    "bareme": "20 points",
    "lang": "fr",
    "notice": [
     {
      "t": "ul",
      "items": [
       "Durée : <b>2 h</b> — coefficient <b>1</b> — barème sur <b>20 points</b>.",
       "Aucun document autorisé."
      ]
     }
    ],
    "parts": [
     {
      "title": "Compréhension de texte",
      "points": "8 pts",
      "statement": [
       {
        "t": "p",
        "html": "Texte : « L'éducation est la clé de l'avenir. Sans elle, la société stagne. »"
       },
       {
        "t": "p",
        "html": "<b>1.</b> Idée principale. <i>(2 pts)</i>"
       },
       {
        "t": "p",
        "html": "<b>2.</b> Expliquer « clé de l'avenir ». <i>(3 pts)</i>"
       },
       {
        "t": "p",
        "html": "<b>3.</b> Citer 2 valeurs. <i>(3 pts)</i>"
       }
      ],
      "correction": [
       {
        "t": "h3",
        "html": "Réponses"
       },
       {
        "t": "ul",
        "items": [
         "Idée principale : importance de l'éducation.",
         "« clé de l'avenir » : l'éducation ouvre les portes.",
         "Valeurs : savoir, progrès, justice."
        ]
       },
       {
        "t": "h3",
        "html": "Barème"
       },
       {
        "t": "table",
        "head": [
         "Partie",
         "Points"
        ],
        "rows": [
         [
          "Idée",
          "2"
         ],
         [
          "Explication",
          "3"
         ],
         [
          "Valeurs",
          "3"
         ],
         [
          "Total",
          "8"
         ]
        ]
       }
      ]
     },
     {
      "title": "Expression écrite",
      "points": "12 pts",
      "statement": [
       {
        "t": "p",
        "html": "Rédigez une dissertation de 200 mots sur le sujet : « L'éducation est-elle la clé de l'avenir ? »"
       }
      ],
      "correction": [
       {
        "t": "h3",
        "html": "Plan"
       },
       {
        "t": "ul",
        "items": [
         "Introduction : reformulation + problématique.",
         "Partie 1 : oui, l'éducation ouvre les portes.",
         "Partie 2 : mais elle ne suffit pas seule.",
         "Conclusion : synthèse + ouverture."
        ]
       },
       {
        "t": "h3",
        "html": "Barème"
       },
       {
        "t": "table",
        "head": [
         "Partie",
         "Points"
        ],
        "rows": [
         [
          "Plan",
          "3"
         ],
         [
          "Arguments",
          "4"
         ],
         [
          "Langue",
          "3"
         ],
         [
          "Conclusion",
          "2"
         ],
         [
          "Total",
          "12"
         ]
        ]
       }
      ]
     }
    ]
   },
   {
    "id": "anglais",
    "kind": "principale",
    "badge": "Examen blanc · Anglais",
    "title": "Examen blanc — Anglais",
    "short": "Anglais",
    "subtitle": "Épreuve écrite · 2 h · coefficient 1 · 20 points",
    "examTitle": "Examen blanc — Anglais",
    "examLabel": "Anglais",
    "duration": "2 h",
    "durationMin": 120,
    "coef": "1",
    "bareme": "20 points",
    "lang": "en",
    "notice": [
     {
      "t": "ul",
      "items": [
       "Duration: <b>2 h</b> — coefficient <b>1</b> — marking out of <b>20</b>.",
       "No documents allowed."
      ]
     }
    ],
    "parts": [
     {
      "title": "Reading comprehension",
      "points": "8 pts",
      "statement": [
       {
        "t": "p",
        "html": "Text: \"Education is the key to the future. Without it, society stagnates.\""
       },
       {
        "t": "p",
        "html": "<b>1.</b> Main idea. <i>(2 pts)</i>"
       },
       {
        "t": "p",
        "html": "<b>2.</b> Explain \"key to the future\". <i>(3 pts)</i>"
       },
       {
        "t": "p",
        "html": "<b>3.</b> Give 2 values. <i>(3 pts)</i>"
       }
      ],
      "correction": [
       {
        "t": "h3",
        "html": "Answers"
       },
       {
        "t": "ul",
        "items": [
         "Main idea: importance of education.",
         "\"key to the future\": education opens doors.",
         "Values: knowledge, progress, justice."
        ]
       },
       {
        "t": "h3",
        "html": "Marking"
       },
       {
        "t": "table",
        "head": [
         "Part",
         "Points"
        ],
        "rows": [
         [
          "Main idea",
          "2"
         ],
         [
          "Explain",
          "3"
         ],
         [
          "Values",
          "3"
         ],
         [
          "Total",
          "8"
         ]
        ]
       }
      ]
     },
     {
      "title": "Language",
      "points": "6 pts",
      "statement": [
       {
        "t": "p",
        "html": "Fill in: \"Yesterday, I ___ (work). Tomorrow, I ___ (work).\" <i>(2 pts)</i>"
       },
       {
        "t": "p",
        "html": "Transform to passive: \"The teacher explains the lesson.\" <i>(2 pts)</i>"
       },
       {
        "t": "p",
        "html": "Relative clause: \"The book ___ I read is interesting.\" <i>(2 pts)</i>"
       }
      ],
      "correction": [
       {
        "t": "h3",
        "html": "Answers"
       },
       {
        "t": "ul",
        "items": [
         "worked / will work",
         "The lesson is explained by the teacher.",
         "that / which"
        ]
       },
       {
        "t": "h3",
        "html": "Marking"
       },
       {
        "t": "table",
        "head": [
         "Part",
         "Points"
        ],
        "rows": [
         [
          "Tenses",
          "2"
         ],
         [
          "Passive",
          "2"
         ],
         [
          "Relative",
          "2"
         ],
         [
          "Total",
          "6"
         ]
        ]
       }
      ]
     },
     {
      "title": "Writing",
      "points": "6 pts",
      "statement": [
       {
        "t": "p",
        "html": "Write a short essay (80 words) on \"The importance of education.\""
       }
      ],
      "correction": [
       {
        "t": "h3",
        "html": "Model"
       },
       {
        "t": "p",
        "html": "Education is the key to the future. It opens doors and creates opportunities. Therefore, everyone should have access to quality education."
       },
       {
        "t": "h3",
        "html": "Marking"
       },
       {
        "t": "table",
        "head": [
         "Part",
         "Points"
        ],
        "rows": [
         [
          "Content",
          "2"
         ],
         [
          "Language",
          "2"
         ],
         [
          "Structure",
          "2"
         ],
         [
          "Total",
          "6"
         ]
        ]
       }
      ]
     }
    ]
   }
  ]
 }
};
