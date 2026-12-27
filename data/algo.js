/* Données du site — matière : Algorithmique et programmation. Généré par tools/build_data.py à partir de tools/src/algo/.
   Contenu rédigé pour BAC Info. Pour modifier : édite les sources puis relance le script. */
window.BAC = window.BAC || {};
window.BAC.subjects = window.BAC.subjects || {};
window.BAC.subjects["algo"] = {
 "name": "Algorithmique et programmation",
 "nameAr": "الخوارزميات والبرمجة",
 "short": "Algo",
 "lang": "fr",
 "glyph": "</>",
 "coeffs": [
  [
   "Écrit",
   3
  ],
  [
   "Pratique",
   1
  ]
 ],
 "description": "Le programme officiel d'algorithmique et de programmation de la section Sciences de l'informatique, en Python 3. Chaque chapitre contient un résumé, un cours complet, des exercices corrigés, un quiz et un exercice type BAC.",
 "id": "algo",
 "chapters": [
  {
   "num": 1,
   "title": "Structures de données et structures algorithmiques simples",
   "subtitle": "Constantes, variables, types, entrées/sorties, opérateurs, types énumérés, enregistrements et tableaux en Python 3.",
   "tags": [
    "constantes",
    "variables",
    "types",
    "input/print",
    "opérateurs",
    "énumérés",
    "enregistrement",
    "tableaux",
    "matrices"
   ],
   "summary": [
    {
     "t": "note",
     "kind": "info",
     "html": "<b>L'algorithme</b> est la solution écrite en langage algorithmique (pseudo-code) : c'est cette écriture qui est demandée à l'<b>épreuve écrite du BAC</b>. Le <b>programme Python</b> est la traduction exécutable de cet algorithme sur ordinateur (épreuve pratique). Dans ce site, chaque exemple donne donc d'abord l'algorithme, puis le programme Python.",
     "title": "Algorithme et Python : deux écritures"
    },
    {
     "t": "p",
     "html": "Un programme travaille sur des <b>données</b>. En algorithmique, on déclare d'abord les objets utiles (constantes, variables, tableaux) avec leur <b>type</b>, puis on écrit les instructions d'<b>entrée</b>, de <b>traitement</b> et de <b>sortie</b>."
    },
    {
     "t": "ul",
     "items": [
      "Une <b>constante</b> ne change pas pendant l'exécution ; une <b>variable</b> change de valeur par <b>affectation</b> (<code>=</code>). En Python, une constante s'écrit par convention en majuscules.",
      "Types standard : <b>entier</b> (<code>int</code>), <b>réel</b> (<code>float</code>), <b>booléen</b> (<code>bool</code>), <b>caractère</b> et <b>chaîne de caractères</b> (<code>str</code>).",
      "Entrées/sorties : <code>input()</code> lit une chaîne, <code>print()</code> affiche. Pour calculer avec une valeur lue, il faut la convertir : <code>int()</code>, <code>float()</code>.",
      "Opérateurs : <code>+ - * / // % **</code> (arithmétiques), <code>== != &lt; &lt;= &gt; &gt;=</code> (comparaison), <code>and or not</code> (logiques).",
      "Un <b>type énuméré</b> est une liste finie de valeurs nommées (les jours de la semaine, par exemple).",
      "Un <b>enregistrement</b> regroupe des champs de types différents décrivant un même objet. En Python, on utilise un <b>dictionnaire</b> (clé → valeur).",
      "Un <b>tableau à une dimension</b> est une suite de valeurs de même type, rangées sous un même nom et repérées par un indice. En Python, c'est une <b>liste</b> : <code>notes[0]</code> est le premier élément.",
      "Un <b>tableau à deux dimensions</b> (matrice) est un tableau de tableaux : <code>mat[i][j]</code> désigne la ligne <code>i</code> et la colonne <code>j</code>. En Python, la taille n'est pas fixée à la déclaration."
     ]
    },
    {
     "t": "table",
     "head": [
      "Notion algorithmique",
      "Type Python",
      "Exemple"
     ],
     "rows": [
      [
       "Constante",
       "nom en majuscules",
       "<code>PI = 3.14159</code>"
      ],
      [
       "Entier",
       "<code>int</code>",
       "<code>nb = 17</code>"
      ],
      [
       "Réel",
       "<code>float</code>",
       "<code>moyenne = 13.75</code>"
      ],
      [
       "Booléen",
       "<code>bool</code>",
       "<code>admisible = True</code>"
      ],
      [
       "Caractère / chaîne",
       "<code>str</code>",
       "<code>c = \"A\"</code>, <code>nom = \"Taki\"</code>"
      ],
      [
       "Type énuméré",
       "<code>Enum</code> ou constantes",
       "<code>Jour.MARDI</code>"
      ],
      [
       "Enregistrement",
       "<code>dict</code>",
       "<code>{\"nom\": \"Taki\", \"note\": 14.2}</code>"
      ],
      [
       "Tableau à 1 dimension",
       "<code>list</code>",
       "<code>notes = [14, 9, 17]</code>"
      ],
      [
       "Tableau à 2 dimensions",
       "liste de listes",
       "<code>mat = [[1, 2], [3, 4]]</code>"
      ]
     ]
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac, on demande souvent de <b>déclarer</b> les objets d'un problème (bon type, bonne taille) et de <b>prévoir la sortie</b> d'un programme. Vérifie les indices des tableaux (ils commencent à 0), les conversions de type et la différence entre <code>=</code> et <code>==</code>.",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "h",
     "html": "1. Constantes et variables"
    },
    {
     "t": "p",
     "html": "Une <b>constante</b> est une valeur qui ne change pas pendant l'exécution du programme. Une <b>variable</b> est un emplacement de la mémoire centrale qui porte un nom et contient une valeur ; cette valeur peut changer au cours du programme."
    },
    {
     "t": "p",
     "html": "Python n'a pas de mot-clé pour déclarer une constante : on écrit son nom en <b>majuscules</b> par convention. Pour une variable, on écrit une affectation <code>nom = valeur</code> : la valeur de droite est calculée puis rangée dans la variable de gauche."
    },
    {
     "t": "algo",
     "code": "Algorithme AireCercle\nConstantes\n  PI <- 3.14159\n  NB_JOURS <- 7\nVariables\n  rayon, aire : Reel\nDebut\n  rayon <- 4.5\n  aire <- PI * rayon * rayon\n  Ecrire(\"Rayon : \", rayon)\n  Ecrire(\"Aire : \", aire)\n  Ecrire(\"Jours dans la semaine : \", NB_JOURS)\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "# Constantes : noms en majuscules (convention)\nPI = 3.14159\nNB_JOURS_SEMAINE = 7\n\n# Variables\nrayon = 4.5\naire = PI * rayon ** 2\n\nprint(\"Rayon :\", rayon)\nprint(\"Aire :\", round(aire, 2))\nprint(\"Jours dans la semaine :\", NB_JOURS_SEMAINE)",
     "label": "Python",
     "out": "Rayon : 4.5\nAire : 63.62\nJours dans la semaine : 7"
    },
    {
     "t": "note",
     "kind": "def",
     "html": "Une variable est un objet nommé qui contient une valeur. L'<b>affectation</b> <code>a = b + 1</code> calcule l'expression <code>b + 1</code> puis range le résultat dans <code>a</code>.",
     "title": "Définition"
    },
    {
     "t": "table",
     "head": [
      "Instruction",
      "Effet"
     ],
     "rows": [
      [
       "<code>a = 5</code>",
       "crée (ou modifie) la variable <code>a</code> avec la valeur 5"
      ],
      [
       "<code>a = a + 1</code>",
       "incrémente <code>a</code> : l'ancienne valeur est remplacée par l'ancienne + 1"
      ],
      [
       "<code>x, y = 3, 8</code>",
       "affectation multiple : <code>x</code> vaut 3 et <code>y</code> vaut 8"
      ],
      [
       "<code>x, y = y, x</code>",
       "échange les valeurs de <code>x</code> et <code>y</code>"
      ]
     ]
    },
    {
     "t": "note",
     "kind": "warn",
     "html": "En Python, <code>=</code> est l'<b>affectation</b> et <code>==</code> est le <b>test d'égalité</b>. <code>a = b</code> modifie <code>a</code> ; <code>a == b</code> ne modifie rien et donne un booléen.",
     "title": "Attention"
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "Choisis des noms clairs : <code>moyenne</code>, <code>nb_eleves</code>, <code>prix_ttc</code>. Un nom commence par une lettre ou <code>_</code>, sans espace ni accent.",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "2. Les types standard"
    },
    {
     "t": "p",
     "html": "Le <b>type</b> d'une valeur indique sa nature et les opérations autorisées. La fonction <code>type()</code> renvoie le type d'une valeur."
    },
    {
     "t": "table",
     "head": [
      "Type algorithmique",
      "Type Python",
      "Valeurs",
      "Remarques"
     ],
     "rows": [
      [
       "Entier",
       "<code>int</code>",
       "<code>42</code>, <code>-7</code>, <code>0</code>",
       "précision illimitée en Python"
      ],
      [
       "Réel",
       "<code>float</code>",
       "<code>3.14</code>, <code>-0.5</code>, <code>2.0</code>",
       "séparateur décimal : le point"
      ],
      [
       "Booléen",
       "<code>bool</code>",
       "<code>True</code>, <code>False</code>",
       "résultat d'une comparaison ou d'un calcul logique"
      ],
      [
       "Caractère",
       "<code>str</code> de longueur 1",
       "<code>\"A\"</code>, <code>'7'</code>",
       "en Python, un caractère est une chaîne de longueur 1"
      ],
      [
       "Chaîne de caractères",
       "<code>str</code>",
       "<code>\"Bac 2026\"</code>, <code>\"\"</code>",
       "entre guillemets ; <code>len()</code> donne sa longueur"
      ]
     ]
    },
    {
     "t": "algo",
     "code": "Algorithme TypesBase\nVariables\n  entier : Entier\n  reel : Reel\n  booleen : Booleen\n  caractere : Caractere\n  chaine : Chaine\nDebut\n  entier <- 17\n  reel <- 13.75\n  booleen <- Vrai\n  caractere <- 'A'\n  chaine <- \"Bac\"\n  Ecrire(entier, \" \", reel, \" \", booleen)\n  Ecrire(caractere, \" \", Longueur(caractere))\n  Ecrire(chaine, \" \", Longueur(chaine))\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "entier = 17          # int\nreel = 13.75         # float\nbooleen = True       # bool\ncaractere = \"A\"      # str de longueur 1\nchaine = \"Bac\"       # str\n\nprint(type(entier), entier)\nprint(type(reel), reel)\nprint(type(booleen), booleen)\nprint(type(caractere), caractere, len(caractere))\nprint(type(chaine), chaine, len(chaine))",
     "label": "Python",
     "out": "<class 'int'> 17\n<class 'float'> 13.75\n<class 'bool'> True\n<class 'str'> A 1\n<class 'str'> Bac 3"
    },
    {
     "t": "p",
     "html": "Attention au mélange des types : <code>\"42\"</code> est une chaîne de caractères, pas un entier. On ne peut pas additionner une chaîne et un entier."
    },
    {
     "t": "algo",
     "code": "Algorithme Conversions\nVariables\n  a : Chaine\n  b, k : Entier\n  x : Reel\nDebut\n  a <- \"42\"\n  b <- ConvEntier(a) + 8     // conversion chaine -> entier\n  x <- ConvReel(\"3.5\") * 2   // conversion chaine -> reel\n  k <- ConvEntier(3.99)      // 3 : la partie decimale est perdue\n  Ecrire(b)\n  Ecrire(x)\n  Ecrire(ConvChaine(7) + \" eleves\")\n  Ecrire(k)\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "a = \"42\"\nb = int(a)           # conversion chaîne -> entier\nprint(b + 8)\nprint(float(\"3.5\") * 2)\nprint(str(7) + \" eleves\")\nprint(int(3.99))     # la partie décimale est perdue",
     "label": "Python",
     "out": "50\n7.0\n7 eleves\n3"
    },
    {
     "t": "h",
     "html": "3. Les opérations d'entrée et de sortie"
    },
    {
     "t": "p",
     "html": "Une <b>entrée</b> fait lire une valeur à l'utilisateur : en Python, c'est la fonction <code>input()</code>. Une <b>sortie</b> affiche un résultat à l'écran : c'est la fonction <code>print()</code>."
    },
    {
     "t": "p",
     "html": "<code>input()</code> renvoie <b>toujours</b> une chaîne de caractères. Pour lire un entier ou un réel, on l'entoure de <code>int()</code> ou <code>float()</code>."
    },
    {
     "t": "algo",
     "code": "Algorithme SaisieMoyenne\nVariables\n  nom : Chaine\n  moyenne : Reel\nDebut\n  Ecrire(\"Votre nom :\")\n  Lire(nom)\n  Ecrire(\"Votre moyenne :\")\n  Lire(moyenne)\n  Ecrire(nom, \", vous avez \", moyenne, \" de moyenne.\")\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "print(\"Votre nom :\")\nnom = input()\nprint(\"Votre moyenne :\")\nmoyenne = float(input())\nprint(f\"{nom}, vous avez {moyenne:.2f} de moyenne.\")",
     "label": "Python",
     "out": "Votre nom :\nVotre moyenne :\nTaki, vous avez 13.75 de moyenne.",
     "inp": [
      "Taki",
      "13.75"
     ]
    },
    {
     "t": "ul",
     "items": [
      "<code>print(a, b)</code> affiche les valeurs séparées par une espace ; <code>sep</code> change ce séparateur et <code>end</code> change la fin de ligne.",
      "La <b>f-string</b> <code>f\"Moyenne : {m:.2f}\"</code> insère une valeur dans un texte ; <code>:.2f</code> affiche 2 chiffres après la virgule.",
      "<code>print(\"Calcul\", end=\" \")</code> n'ajoute pas de retour à la ligne : le prochain affichage continue sur la même ligne."
     ]
    },
    {
     "t": "algo",
     "code": "Algorithme Affichage\nVariables\n  note1, note2, moyenne : Reel\nDebut\n  note1 <- 14\n  note2 <- 11.5\n  moyenne <- (note1 + note2) / 2\n  Ecrire(\"Notes : \", note1, \" | \", note2)\n  Ecrire(\"Moyenne : \", moyenne)\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "note1, note2 = 14, 11.5\nprint(\"Notes :\", note1, note2, sep=\" | \")\nprint(\"Calcul en cours\", end=\"\")\nprint(\" ... terminé\")\nprint(f\"Moyenne : {(note1 + note2) / 2:.2f}\")",
     "label": "Python",
     "out": "Notes : | 14 | 11.5\nCalcul en cours ... terminé\nMoyenne : 12.75"
    },
    {
     "t": "note",
     "kind": "warn",
     "html": "Sans conversion, <code>input() + 1</code> provoque une erreur <code>TypeError</code> : on ne peut pas additionner une chaîne et un entier.",
     "title": "Attention"
    },
    {
     "t": "h",
     "html": "4. Les opérateurs arithmétiques"
    },
    {
     "t": "table",
     "head": [
      "Opérateur",
      "Signification",
      "Exemple",
      "Résultat"
     ],
     "rows": [
      [
       "<code>+</code>",
       "addition",
       "<code>9 + 4</code>",
       "<code>13</code>"
      ],
      [
       "<code>-</code>",
       "soustraction",
       "<code>9 - 4</code>",
       "<code>5</code>"
      ],
      [
       "<code>*</code>",
       "multiplication",
       "<code>9 * 4</code>",
       "<code>36</code>"
      ],
      [
       "<code>/</code>",
       "division réelle",
       "<code>9 / 4</code>",
       "<code>2.25</code>"
      ],
      [
       "<code>//</code>",
       "division entière (quotient)",
       "<code>9 // 4</code>",
       "<code>2</code>"
      ],
      [
       "<code>%</code>",
       "modulo (reste de la division)",
       "<code>9 % 4</code>",
       "<code>1</code>"
      ],
      [
       "<code>**</code>",
       "puissance",
       "<code>2 ** 3</code>",
       "<code>8</code>"
      ]
     ]
    },
    {
     "t": "algo",
     "code": "Algorithme Operations\nVariables\n  a, b, s, heures, minutes, secondes : Entier\nDebut\n  a <- 17\n  b <- 5\n  Ecrire(a + b, \" \", a - b, \" \", a * b)\n  Ecrire(a / b, \" \", a Div b, \" \", a Mod b)\n  Ecrire(a ^ b)\n  Ecrire(10 + 3 * 2, \" \", (10 + 3) * 2)\n  s <- 5000\n  heures <- s Div 3600\n  minutes <- (s Mod 3600) Div 60\n  secondes <- s Mod 60\n  Ecrire(heures, \" h \", minutes, \" min \", secondes, \" s\")\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "a, b = 17, 5\nprint(a + b, a - b, a * b)\nprint(a / b, a // b, a % b)\nprint(a ** b)\nprint(10 + 3 * 2, (10 + 3) * 2)\n\n# application : convertir 5000 secondes\ns = 5000\nheures = s // 3600\nminutes = (s % 3600) // 60\nsecondes = s % 60\nprint(heures, \"h\", minutes, \"min\", secondes, \"s\")",
     "label": "Python",
     "out": "22 12 85\n3.4 3 2\n1419857\n16 26\n1 h 23 min 20 s"
    },
    {
     "t": "p",
     "html": "Priorités : d'abord <code>**</code>, puis <code>* / // %</code>, puis <code>+ -</code>. Les parenthèses forcent l'ordre des calculs."
    },
    {
     "t": "h",
     "html": "5. Les opérateurs de comparaison et les opérateurs logiques"
    },
    {
     "t": "p",
     "html": "Un opérateur de <b>comparaison</b> compare deux valeurs et donne un booléen (<code>True</code> ou <code>False</code>). Un opérateur <b>logique</b> combine des booléens."
    },
    {
     "t": "table",
     "head": [
      "Opérateur",
      "Signification",
      "Exemple",
      "Résultat"
     ],
     "rows": [
      [
       "<code>==</code>",
       "égal à",
       "<code>7 == 7</code>",
       "<code>True</code>"
      ],
      [
       "<code>!=</code>",
       "différent de",
       "<code>7 != 7</code>",
       "<code>False</code>"
      ],
      [
       "<code>&lt;</code>, <code>&lt;=</code>",
       "inférieur, inférieur ou égal",
       "<code>5 &lt; 3</code>",
       "<code>False</code>"
      ],
      [
       "<code>&gt;</code>, <code>&gt;=</code>",
       "supérieur, supérieur ou égal",
       "<code>5 &gt;= 5</code>",
       "<code>True</code>"
      ],
      [
       "<code>and</code>",
       "ET logique : vrai si les deux sont vrais",
       "<code>True and False</code>",
       "<code>False</code>"
      ],
      [
       "<code>or</code>",
       "OU logique : vrai si l'un au moins est vrai",
       "<code>True or False</code>",
       "<code>True</code>"
      ],
      [
       "<code>not</code>",
       "NON logique : inverse",
       "<code>not True</code>",
       "<code>False</code>"
      ]
     ]
    },
    {
     "t": "algo",
     "code": "Algorithme TestsLogiques\nVariables\n  age, n : Entier\nDebut\n  age <- 17\n  Ecrire(age >= 16)\n  Ecrire(age = 18)\n  Ecrire(age > 12 Et age < 20)\n  Ecrire(age < 10 Ou age = 17)\n  Ecrire(Non (age < 10))\n  n <- 24\n  Ecrire(n Mod 2 = 0)\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "age = 17\nprint(age >= 16)\nprint(age == 18)\nprint(age > 12 and age < 20)\nprint(age < 10 or age == 17)\nprint(not (age < 10))\n\n# un nombre est pair si son reste par 2 vaut 0\nn = 24\nprint(n % 2 == 0)",
     "label": "Python",
     "out": "True\nFalse\nTrue\nTrue\nTrue\nTrue"
    },
    {
     "t": "p",
     "html": "<b>Priorités :</b> <code>not</code> s'applique d'abord, puis <code>and</code>, puis <code>or</code>. Utilise des parenthèses dès qu'une expression logique devient longue."
    },
    {
     "t": "h",
     "html": "6. Les types énumérés"
    },
    {
     "t": "p",
     "html": "Un <b>type énuméré</b> est un type dont les valeurs possibles sont une liste finie et nommée : par exemple les jours de la semaine, les mois, ou les couleurs d'un feu."
    },
    {
     "t": "p",
     "html": "En premier lieu, on peut représenter les valeurs par des constantes. En Python, le module <code>enum</code> offre une solution plus propre : chaque valeur a un <b>nom</b> et un <b>code</b>."
    },
    {
     "t": "algo",
     "code": "Algorithme Jours\nTypes\n  Jour = (Lundi, Mardi, Mercredi, Jeudi, Vendredi, Samedi, Dimanche)\nVariables\n  j : Jour\nDebut\n  j <- Mardi\n  Ecrire(j)\n  Ecrire(j = Mardi)\n  Ecrire(j = Lundi)\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "from enum import Enum\n\nclass Jour(Enum):\n    LUNDI = 1\n    MARDI = 2\n    MERCREDI = 3\n    JEUDI = 4\n    VENDREDI = 5\n    SAMEDI = 6\n    DIMANCHE = 7\n\nj = Jour.MARDI\nprint(j.name, j.value)\nprint(j == Jour.MARDI)\nprint(j == Jour.LUNDI)\n\nclass Feu(Enum):\n    ROUGE = \"stop\"\n    ORANGE = \"attention\"\n    VERT = \"passe\"\n\netat = Feu.ROUGE\nprint(etat.name, \"->\", etat.value)",
     "label": "Python",
     "out": "MARDI 2\nTrue\nFalse\nROUGE -> stop"
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "Avantage d'un type énuméré : le code devient lisible et on évite les valeurs « magiques » comme 1, 2, 3. On compare deux valeurs avec <code>==</code>.",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "7. Les types utilisateurs : l'enregistrement"
    },
    {
     "t": "p",
     "html": "Un <b>enregistrement</b> (on dit aussi une <b>structure</b>) regroupe sous un même nom plusieurs <b>champs</b> de types différents. Exemple : un élève se décrit par son nom (chaîne), sa classe (chaîne) et sa moyenne (réel)."
    },
    {
     "t": "p",
     "html": "En Python, on représente un enregistrement par un <b>dictionnaire</b> : chaque champ est une clé, sa valeur est la donnée. En algorithmique, on note <code>eleve.nom</code> ou <code>eleve['nom']</code> en Python."
    },
    {
     "t": "algo",
     "code": "Algorithme FicheEleve\nTypes\n  Eleve = Enregistrement\n    nom : Chaine\n    classe : Chaine\n    moyenne : Reel\n  Fin\nVariables\n  e : Eleve\nDebut\n  e.nom <- \"Taki\"\n  e.classe <- \"3e SI\"\n  e.moyenne <- 13.75\n  Ecrire(e.nom)\n  e.moyenne <- 14.2\n  Ecrire(e.moyenne)\n  Ecrire(e.nom, \" : \", e.classe, \" : \", e.moyenne)\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "eleve = {\"nom\": \"Taki\", \"classe\": \"3e SI\", \"moyenne\": 13.75}\n\nprint(eleve[\"nom\"])\neleve[\"moyenne\"] = 14.2        # modification d'un champ\nprint(eleve[\"moyenne\"])\n\nfor cle, valeur in eleve.items():\n    print(cle, \":\", valeur)\n\nprint(\"Champs :\", list(eleve.keys()))\nprint(\"Nombre de champs :\", len(eleve))",
     "label": "Python",
     "out": "Taki\n14.2\nnom : Taki\nclasse : 3e SI\nmoyenne : 14.2\nChamps : ['nom', 'classe', 'moyenne']\nNombre de champs : 3"
    },
    {
     "t": "note",
     "kind": "def",
     "html": "Un enregistrement est une structure de données formée d'un nombre fixe de champs, chacun ayant son propre type. Tous les enregistrements du même type ont les mêmes champs.",
     "title": "Définition"
    },
    {
     "t": "h",
     "html": "8. Les tableaux à une dimension"
    },
    {
     "t": "p",
     "html": "Un <b>tableau à une dimension</b> (ou vecteur) est une suite de valeurs de même type, désignées par un même nom et repérées par un <b>indice</b>. En Python, un tableau est une <b>liste</b>."
    },
    {
     "t": "ul",
     "items": [
      "Les indices vont de <code>0</code> à <code>len(tableau) - 1</code> ; le premier élément a l'indice 0.",
      "Un indice négatif part de la fin : <code>notes[-1]</code> est le dernier élément.",
      "Opérations courantes : <code>append(x)</code> ajoute à la fin, <code>len()</code> donne la taille, <code>max()</code>, <code>min()</code> et <code>sum()</code> donnent le maximum, le minimum et la somme.",
      "Un <b>parcours</b> se fait avec une boucle <code>for</code> : soit sur les valeurs (<code>for n in notes</code>), soit sur les indices (<code>for i in range(len(notes))</code>)."
     ]
    },
    {
     "t": "algo",
     "code": "Algorithme Notes\nVariables\n  notes : Tableau[1..6] De Reel\n  i : Entier\n  total, moyenne : Reel\nDebut\n  notes[1] <- 14\n  notes[2] <- 9\n  notes[3] <- 17\n  notes[4] <- 11.5\n  notes[5] <- 8\n  notes[6] <- 15\n  Ecrire(notes[1], \" \", notes[5])\n  total <- 0\n  Pour i De 1 A 6 Faire\n    total <- total + notes[i]\n  FinPour\n  moyenne <- total / 6\n  Ecrire(\"Somme : \", total)\n  Ecrire(\"Moyenne : \", moyenne)\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "notes = [14, 9, 17, 11.5, 8]\nprint(notes[0], notes[4], notes[-1])\nprint(\"Taille :\", len(notes))\n\nnotes.append(15)      # ajout à la fin\nnotes[1] = 10         # modification de l'élément d'indice 1\n\ntotal = 0\nfor n in notes:       # parcours sur les valeurs\n    total = total + n\n\nprint(\"Tableau :\", notes)\nprint(\"Somme :\", total)\nprint(\"Moyenne :\", round(total / len(notes), 2))\nprint(\"Max :\", max(notes), \"Min :\", min(notes))",
     "label": "Python",
     "out": "14 8 8\nTaille : 5\nTableau : [14, 10, 17, 11.5, 8, 15]\nSomme : 75.5\nMoyenne : 12.58\nMax : 17 Min : 8"
    },
    {
     "t": "p",
     "html": "On peut aussi parcourir par les <b>indices</b>. C'est utile quand on a besoin de la position de l'élément :"
    },
    {
     "t": "algo",
     "code": "Algorithme Matieres\nVariables\n  matieres : Tableau[1..3] De Chaine\n  i : Entier\nDebut\n  matieres[1] <- \"Algo\"\n  matieres[2] <- \"Maths\"\n  matieres[3] <- \"STI\"\n  Pour i De 1 A 3 Faire\n    Ecrire(i - 1, \" -> \", matieres[i])\n  FinPour\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "matieres = [\"Algo\", \"Maths\", \"STI\"]\nfor i in range(len(matieres)):\n    print(i, \"->\", matieres[i])",
     "label": "Python",
     "out": "0 -> Algo\n1 -> Maths\n2 -> STI"
    },
    {
     "t": "note",
     "kind": "warn",
     "html": "En Python, on ne peut pas lire <code>notes[5]</code> dans une liste de 5 éléments (indices 0 à 4) : l'erreur <code>IndexError</code> apparaît. Vérifie toujours les bornes.",
     "title": "Attention"
    },
    {
     "t": "h",
     "html": "9. Les tableaux à deux dimensions (matrices)"
    },
    {
     "t": "p",
     "html": "Un <b>tableau à deux dimensions</b> est un tableau dont chaque élément est lui-même un tableau : on l'appelle aussi une <b>matrice</b>. L'élément <code>mat[i][j]</code> se trouve à la ligne <code>i</code> et à la colonne <code>j</code>. En algorithmique, on parle de <code>T[i, j]</code>."
    },
    {
     "t": "p",
     "html": "En Python, une matrice est une liste de listes. <code>len(mat)</code> donne le nombre de lignes et <code>len(mat[0])</code> le nombre de colonnes (elles sont toutes de même longueur)."
    },
    {
     "t": "algo",
     "code": "Algorithme Matrice\nVariables\n  mat : Tableau[1..2, 1..3] De Entier\n  i, j, somme : Entier\nDebut\n  mat[1,1] <- 1   mat[1,2] <- 2   mat[1,3] <- 3\n  mat[2,1] <- 4   mat[2,2] <- 5   mat[2,3] <- 6\n  Ecrire(mat[1,3], \" \", mat[2,1])\n  somme <- 0\n  Pour i De 1 A 2 Faire\n    Pour j De 1 A 3 Faire\n      Ecrire(mat[i,j])\n      somme <- somme + mat[i,j]\n    FinPour\n  FinPour\n  Ecrire(\"Somme de tous les elements : \", somme)\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "mat = [[1, 2, 3], [4, 5, 6]]\n\nprint(\"Élément ligne 0, colonne 2 :\", mat[0][2])\nprint(\"Élément ligne 1, colonne 0 :\", mat[1][0])\nprint(\"Dimensions :\", len(mat), \"x\", len(mat[0]))\n\nfor ligne in mat:\n    print(\" \".join(str(v) for v in ligne))\n\nsomme = 0\nfor i in range(len(mat)):\n    for j in range(len(mat[i])):\n        somme = somme + mat[i][j]\nprint(\"Somme de tous les éléments :\", somme)",
     "label": "Python",
     "out": "Élément ligne 0, colonne 2 : 3\nÉlément ligne 1, colonne 0 : 4\nDimensions : 2 x 3\n1 2 3\n4 5 6\nSomme de tous les éléments : 21"
    },
    {
     "t": "table",
     "head": [
      "Notation algorithmique",
      "Python",
      "Signification"
     ],
     "rows": [
      [
       "<code>T[i]</code>",
       "<code>t[i]</code>",
       "élément d'indice <code>i</code> du tableau à 1 dimension"
      ],
      [
       "<code>M[i, j]</code>",
       "<code>m[i][j]</code>",
       "élément de la ligne <code>i</code>, colonne <code>j</code>"
      ],
      [
       "taille de <code>T</code>",
       "<code>len(t)</code>",
       "nombre d'éléments"
      ],
      [
       "nombre de lignes de <code>M</code>",
       "<code>len(m)</code>",
       "première dimension"
      ],
      [
       "nombre de colonnes de <code>M</code>",
       "<code>len(m[0])</code>",
       "seconde dimension"
      ]
     ]
    },
    {
     "t": "h",
     "html": "10. Tableau d'enregistrements : combiner les structures"
    },
    {
     "t": "p",
     "html": "Les structures se combinent : un <b>tableau d'enregistrements</b> (ou <b>vecteur d'enregistrements</b>) est un tableau dont chaque case est un enregistrement. En Python, c'est une liste de dictionnaires. C'est la structure typique d'une gestion d'élèves, de produits ou de clients."
    },
    {
     "t": "algo",
     "code": "Algorithme Eleves\nTypes\n  Eleve = Enregistrement\n    nom : Chaine\n    note : Reel\n  Fin\nVariables\n  eleves : Tableau[1..3] De Eleve\n  i : Entier\n  meilleur : Eleve\nDebut\n  eleves[1].nom <- \"Amine\"    eleves[1].note <- 12.5\n  eleves[2].nom <- \"Sara\"     eleves[2].note <- 15.0\n  eleves[3].nom <- \"Youssef\"  eleves[3].note <- 9.5\n  Pour i De 1 A 3 Faire\n    Ecrire(eleves[i].nom, \" : \", eleves[i].note)\n  FinPour\n  meilleur <- eleves[1]\n  Pour i De 2 A 3 Faire\n    Si eleves[i].note > meilleur.note Alors\n      meilleur <- eleves[i]\n    FinSi\n  FinPour\n  Ecrire(\"Meilleure moyenne : \", meilleur.nom, \" \", meilleur.note)\n  eleves[3].note <- 11.0\n  Ecrire(\"Nouvelle note de Youssef : \", eleves[3].note)\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "eleves = [\n    {\"nom\": \"Amine\", \"note\": 12.5},\n    {\"nom\": \"Sara\", \"note\": 15.0},\n    {\"nom\": \"Youssef\", \"note\": 9.5},\n]\n\nfor e in eleves:\n    print(e[\"nom\"], \":\", e[\"note\"])\n\n# recherche du maximum\nmeilleur = eleves[0]\nfor e in eleves:\n    if e[\"note\"] > meilleur[\"note\"]:\n        meilleur = e\nprint(\"Meilleure moyenne :\", meilleur[\"nom\"], meilleur[\"note\"])\n\neleves[2][\"note\"] = 11.0     # mise à jour d'un champ\nprint(\"Nouvelle note de Youssef :\", eleves[2][\"note\"])",
     "label": "Python",
     "out": "Amine : 12.5\nSara : 15.0\nYoussef : 9.5\nMeilleure moyenne : Sara 15.0\nNouvelle note de Youssef : 11.0"
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Pour un exercice type BAC : commence par lister les objets (tableau, enregistrement, types et dimensions), puis écris les traitements avec des boucles <code>for</code> et des conditions <code>if</code>. Le barème donne des points à chaque étape, même si le programme n'est pas complet.",
     "title": "Le conseil BAC"
    }
   ],
   "exercises": [
    {
     "title": "Périmètre et aire d'un rectangle",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Écrire un programme qui lit la longueur et la largeur d'un rectangle (des réels), puis affiche son périmètre et son aire."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "Entrées : deux réels lus avec <code>float(input())</code>. Traitement : <code>perimetre = 2 * (L + l)</code> et <code>aire = L * l</code>. Sorties : les deux résultats."
       }
      ],
      "code": "print(\"Longueur :\")\nL = float(input())\nprint(\"Largeur :\")\nl = float(input())\n\nperimetre = 2 * (L + l)\naire = L * l\n\nprint(\"Périmètre :\", perimetre)\nprint(\"Aire :\", aire)",
      "label": "Python",
      "algo": "Algorithme Rectangle\nVariables\n  L, l, perimetre, aire : Reel\nDebut\n  Ecrire(\"Longueur :\")\n  Lire(L)\n  Ecrire(\"Largeur :\")\n  Lire(l)\n  perimetre <- 2 * (L + l)\n  aire <- L * l\n  Ecrire(\"Perimetre : \", perimetre)\n  Ecrire(\"Aire : \", aire)\nFin",
      "out": "Longueur :\nLargeur :\nPérimètre : 23.0\nAire : 30.0",
      "inp": [
       "7.5",
       "4"
      ]
     },
     "id": "01-ex1"
    },
    {
     "title": "Conversion de secondes",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Écrire un programme qui lit un nombre entier de secondes et l'affiche en heures, minutes et secondes. Exemple : 5000 s donne 1 h 23 min 20 s."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On utilise la division entière <code>//</code> pour le quotient et le reste <code>%</code> pour le reste. <code>t // 3600</code> donne les heures ; le reste <code>t % 3600</code> est converti en minutes puis en secondes."
       }
      ],
      "code": "print(\"Nombre de secondes :\")\nt = int(input())\n\nh = t // 3600\nm = (t % 3600) // 60\ns = t % 60\n\nprint(h, \"h\", m, \"min\", s, \"s\")",
      "label": "Python",
      "algo": "Algorithme Duree\nVariables\n  t, h, m, s : Entier\nDebut\n  Ecrire(\"Nombre de secondes :\")\n  Lire(t)\n  h <- t Div 3600\n  m <- (t Mod 3600) Div 60\n  s <- t Mod 60\n  Ecrire(h, \" h \", m, \" min \", s, \" s\")\nFin",
      "out": "Nombre de secondes :\n1 h 23 min 20 s",
      "inp": [
       "5000"
      ]
     },
     "id": "01-ex2"
    },
    {
     "title": "Moyenne de trois notes",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Écrire un programme qui lit trois notes (des réels) et affiche leur moyenne avec deux chiffres après la virgule."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On lit les trois notes dans trois variables, on calcule la somme divisée par 3, et on affiche avec une f-string <code>{moyenne:.2f}</code>."
       }
      ],
      "code": "print(\"Note 1 :\")\nn1 = float(input())\nprint(\"Note 2 :\")\nn2 = float(input())\nprint(\"Note 3 :\")\nn3 = float(input())\n\nmoyenne = (n1 + n2 + n3) / 3\nprint(f\"Moyenne : {moyenne:.2f}\")",
      "label": "Python",
      "algo": "Algorithme Moyenne3\nVariables\n  n1, n2, n3, moyenne : Reel\nDebut\n  Ecrire(\"Note 1 :\")  Lire(n1)\n  Ecrire(\"Note 2 :\")  Lire(n2)\n  Ecrire(\"Note 3 :\")  Lire(n3)\n  moyenne <- (n1 + n2 + n3) / 3\n  Ecrire(\"Moyenne : \", moyenne)\nFin",
      "out": "Note 1 :\nNote 2 :\nNote 3 :\nMoyenne : 12.17",
      "inp": [
       "12",
       "15.5",
       "9"
      ]
     },
     "id": "01-ex3"
    },
    {
     "title": "Centaines, dizaines et unités",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Écrire un programme qui lit un entier <code>n</code> compris entre 100 et 999, puis affiche ses centaines, ses dizaines, ses unités et la somme de ses chiffres. Exemple : pour 472, on affiche 4, 7, 2 et 13."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "<code>n // 100</code> donne les centaines. <code>(n // 10) % 10</code> donne les dizaines : on enlève les centaines puis on prend le reste par 10. <code>n % 10</code> donne les unités."
       }
      ],
      "code": "print(\"Entrez un entier entre 100 et 999 :\")\nn = int(input())\n\ncentaines = n // 100\ndizaines = (n // 10) % 10\nunites = n % 10\nsomme = centaines + dizaines + unites\n\nprint(\"Centaines :\", centaines)\nprint(\"Dizaines :\", dizaines)\nprint(\"Unités :\", unites)\nprint(\"Somme des chiffres :\", somme)",
      "label": "Python",
      "algo": "Algorithme Chiffres\nVariables\n  n, centaines, dizaines, unites, somme : Entier\nDebut\n  Ecrire(\"Entrez un entier entre 100 et 999 :\")\n  Lire(n)\n  centaines <- n Div 100\n  dizaines <- (n Div 10) Mod 10\n  unites <- n Mod 10\n  somme <- centaines + dizaines + unites\n  Ecrire(\"Centaines : \", centaines)\n  Ecrire(\"Dizaines : \", dizaines)\n  Ecrire(\"Unites : \", unites)\n  Ecrire(\"Somme des chiffres : \", somme)\nFin",
      "out": "Entrez un entier entre 100 et 999 :\nCentaines : 4\nDizaines : 7\nUnités : 2\nSomme des chiffres : 13",
      "inp": [
       "472"
      ]
     },
     "id": "01-ex4"
    },
    {
     "title": "Fiche produit (enregistrement)",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "On représente un produit par un enregistrement (un dictionnaire) avec les champs <code>nom</code>, <code>prix</code> et <code>quantite</code>. Créer la fiche du produit « Clavier » (prix 45.0 DT, quantité 3), calculer le montant total du stock, appliquer une remise de 10 % sur le prix unitaire, puis afficher la fiche."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "Un dictionnaire se crée avec <code>{cle: valeur, ...}</code>. On accède à un champ par <code>produit[\"prix\"]</code>, on modifie un champ par une nouvelle affectation."
       }
      ],
      "code": "produit = {\"nom\": \"Clavier\", \"prix\": 45.0, \"quantite\": 3}\n\nmontant = produit[\"prix\"] * produit[\"quantite\"]\nproduit[\"prix\"] = round(produit[\"prix\"] * 0.9, 2)\n\nprint(\"Produit :\", produit[\"nom\"])\nprint(\"Quantité :\", produit[\"quantite\"])\nprint(\"Montant du stock :\", montant, \"DT\")\nprint(\"Nouveau prix unitaire :\", produit[\"prix\"], \"DT\")",
      "label": "Python",
      "algo": "Algorithme FicheProduit\nTypes\n  Produit = Enregistrement\n    nom : Chaine\n    prix : Reel\n    quantite : Entier\n  Fin\nVariables\n  p : Produit\n  montant : Reel\nDebut\n  p.nom <- \"Clavier\"\n  p.prix <- 45.0\n  p.quantite <- 3\n  montant <- p.prix * p.quantite\n  p.prix <- p.prix * 0.9\n  Ecrire(\"Produit : \", p.nom)\n  Ecrire(\"Quantite : \", p.quantite)\n  Ecrire(\"Montant du stock : \", montant, \" DT\")\n  Ecrire(\"Nouveau prix unitaire : \", p.prix, \" DT\")\nFin",
      "out": "Produit : Clavier\nQuantité : 3\nMontant du stock : 135.0 DT\nNouveau prix unitaire : 40.5 DT"
     },
     "id": "01-ex5"
    },
    {
     "title": "Statistiques d'un tableau de notes",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Écrire un programme qui lit 5 notes dans un tableau, puis affiche le tableau, la moyenne, le minimum, le maximum et le nombre de notes supérieures ou égales à 10."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On commence avec un tableau vide <code>notes = []</code> et on ajoute chaque note avec <code>append()</code>. Un parcours additionne les notes et compte celles qui sont supérieures ou égales à 10. Les fonctions <code>min()</code>, <code>max()</code> et <code>len()</code> font le reste."
       }
      ],
      "code": "notes = []\nfor i in range(5):\n    print(\"Note\", i + 1, \":\")\n    notes.append(float(input()))\n\ntotal = 0\nnb = 0\nfor n in notes:\n    total = total + n\n    if n >= 10:\n        nb = nb + 1\n\nprint(\"Notes :\", notes)\nprint(\"Moyenne :\", round(total / len(notes), 2))\nprint(\"Minimum :\", min(notes), \" Maximum :\", max(notes))\nprint(\"Notes >= 10 :\", nb)",
      "label": "Python",
      "algo": "Algorithme Statistiques\nVariables\n  notes : Tableau[1..5] De Reel\n  i, nb : Entier\n  total, moyenne, mini, maxi : Reel\nDebut\n  Pour i De 1 A 5 Faire\n    Ecrire(\"Note \", i, \" :\")\n    Lire(notes[i])\n  FinPour\n  total <- 0\n  nb <- 0\n  mini <- notes[1]\n  maxi <- notes[1]\n  Pour i De 1 A 5 Faire\n    total <- total + notes[i]\n    Si notes[i] >= 10 Alors\n      nb <- nb + 1\n    FinSi\n    Si notes[i] < mini Alors\n      mini <- notes[i]\n    FinSi\n    Si notes[i] > maxi Alors\n      maxi <- notes[i]\n    FinSi\n  FinPour\n  moyenne <- total / 5\n  Ecrire(\"Moyenne : \", moyenne)\n  Ecrire(\"Minimum : \", mini, \" Maximum : \", maxi)\n  Ecrire(\"Notes >= 10 : \", nb)\nFin",
      "out": "Note 1 :\nNote 2 :\nNote 3 :\nNote 4 :\nNote 5 :\nNotes : [8.0, 15.0, 11.5, 6.0, 13.0]\nMoyenne : 10.7\nMinimum : 6.0  Maximum : 15.0\nNotes >= 10 : 3",
      "inp": [
       "8",
       "15",
       "11.5",
       "6",
       "13"
      ]
     },
     "id": "01-ex6"
    },
    {
     "title": "Sommes des lignes et des colonnes d'une matrice",
     "level": "Difficile",
     "statement": [
      {
       "t": "p",
       "html": "Soit la matrice <code>mat = [[4, 7, 2], [9, 1, 6]]</code>. Écrire un programme qui affiche la somme de chaque ligne, la somme de chaque colonne, puis le nombre d'éléments pairs de la matrice."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "Une matrice est une liste de listes. La somme des lignes utilise un parcours par lignes ; la somme des colonnes inverse les rôles des indices : on fixe <code>j</code> (la colonne) et on parcourt <code>i</code> (les lignes)."
       }
      ],
      "code": "mat = [[4, 7, 2], [9, 1, 6]]\nnb_lignes = len(mat)\nnb_colonnes = len(mat[0])\n\n# somme de chaque ligne\nfor i in range(nb_lignes):\n    s = 0\n    for j in range(nb_colonnes):\n        s = s + mat[i][j]\n    print(\"Somme de la ligne\", i, \":\", s)\n\n# somme de chaque colonne\nfor j in range(nb_colonnes):\n    s = 0\n    for i in range(nb_lignes):\n        s = s + mat[i][j]\n    print(\"Somme de la colonne\", j, \":\", s)\n\n# éléments pairs\npairs = 0\nfor ligne in mat:\n    for v in ligne:\n        if v % 2 == 0:\n            pairs = pairs + 1\nprint(\"Éléments pairs :\", pairs)",
      "label": "Python",
      "algo": "Algorithme MatriceSommes\nVariables\n  mat : Tableau[1..2, 1..3] De Entier\n  i, j, s, pairs : Entier\nDebut\n  mat[1,1] <- 4   mat[1,2] <- 7   mat[1,3] <- 2\n  mat[2,1] <- 9   mat[2,2] <- 1   mat[2,3] <- 6\n  Pour i De 1 A 2 Faire\n    s <- 0\n    Pour j De 1 A 3 Faire\n      s <- s + mat[i,j]\n    FinPour\n    Ecrire(\"Somme de la ligne \", i - 1, \" : \", s)\n  FinPour\n  Pour j De 1 A 3 Faire\n    s <- 0\n    Pour i De 1 A 2 Faire\n      s <- s + mat[i,j]\n    FinPour\n    Ecrire(\"Somme de la colonne \", j - 1, \" : \", s)\n  FinPour\n  pairs <- 0\n  Pour i De 1 A 2 Faire\n    Pour j De 1 A 3 Faire\n      Si mat[i,j] Mod 2 = 0 Alors\n        pairs <- pairs + 1\n      FinSi\n    FinPour\n  FinPour\n  Ecrire(\"Elements pairs : \", pairs)\nFin",
      "out": "Somme de la ligne 0 : 13\nSomme de la ligne 1 : 16\nSomme de la colonne 0 : 13\nSomme de la colonne 1 : 8\nSomme de la colonne 2 : 8\nÉléments pairs : 3"
     },
     "id": "01-ex7"
    }
   ],
   "quiz": [
    {
     "q": "Quel type Python correspond à un <b>réel</b> (nombre à virgule) ?",
     "options": [
      "<code>int</code>",
      "<code>float</code>",
      "<code>str</code>",
      "<code>bool</code>"
     ],
     "a": 1,
     "why": "En Python, un réel est de type <code>float</code> ; un entier est de type <code>int</code>."
    },
    {
     "q": "Que vaut l'expression <code>17 // 5</code> ?",
     "options": [
      "<code>3.4</code>",
      "<code>4</code>",
      "<code>2</code>",
      "<code>3</code>"
     ],
     "a": 3,
     "why": "<code>//</code> donne le quotient entier de la division euclidienne : 17 = 3 × 5 + 2, donc <code>17 // 5</code> vaut 3. Pour 3.4, il faut écrire <code>17 / 5</code>."
    },
    {
     "q": "Que vaut l'expression <code>17 % 5</code> ?",
     "options": [
      "<code>2</code>",
      "<code>3</code>",
      "<code>0</code>",
      "<code>3.4</code>"
     ],
     "a": 0,
     "why": "<code>%</code> donne le reste de la division : 17 = 3 × 5 + 2, donc le reste est 2."
    },
    {
     "q": "Quelle est la valeur de <code>True and not False</code> ?",
     "options": [
      "<code>False</code>",
      "<code>True</code>",
      "Une erreur",
      "<code>None</code>"
     ],
     "a": 1,
     "why": "<code>not False</code> vaut <code>True</code>, puis <code>True and True</code> vaut <code>True</code>."
    },
    {
     "q": "Que renvoie <code>input()</code> en Python ?",
     "options": [
      "Un entier",
      "Un réel",
      "Une chaîne de caractères",
      "Un booléen"
     ],
     "a": 2,
     "why": "<code>input()</code> renvoie toujours une chaîne (<code>str</code>). On la convertit avec <code>int()</code> ou <code>float()</code> pour calculer."
    },
    {
     "q": "Quelle est la longueur de la liste <code>notes = [14, 9, 17]</code> après l'instruction <code>notes.append(11)</code> ?",
     "options": [
      "<code>3</code>",
      "<code>4</code>",
      "<code>5</code>",
      "<code>11</code>"
     ],
     "a": 1,
     "why": "<code>append()</code> ajoute un élément à la fin : la liste devient <code>[14, 9, 17, 11]</code>, de longueur 4."
    },
    {
     "q": "Soit <code>mat = [[1, 2, 3], [4, 5, 6]]</code>. Que vaut <code>mat[1][2]</code> ?",
     "options": [
      "<code>3</code>",
      "<code>5</code>",
      "<code>6</code>",
      "<code>4</code>"
     ],
     "a": 2,
     "why": "L'indice de ligne 1 désigne la deuxième ligne <code>[4, 5, 6]</code> ; l'indice de colonne 2 donne son troisième élément : 6."
    },
    {
     "q": "En Python, quel objet représente le mieux un <b>enregistrement</b> (une fiche avec des champs de types différents) ?",
     "options": [
      "Un dictionnaire",
      "Une chaîne de caractères",
      "Un booléen",
      "Un entier"
     ],
     "a": 0,
     "why": "Un dictionnaire associe un nom de champ (clé) à une valeur : <code>{\"nom\": \"Taki\", \"note\": 14.2}</code>."
    },
    {
     "q": "Comment déclare-t-on une constante en Python, par convention ?",
     "options": [
      "Avec le mot-clé <code>const</code>",
      "Avec un nom tout en majuscules, comme <code>PI = 3.14</code>",
      "Avec le mot-clé <code>final</code>",
      "Impossible en Python"
     ],
     "a": 1,
     "why": "Python n'a pas de mot-clé pour les constantes : on écrit le nom en majuscules pour montrer que la valeur ne doit pas changer."
    },
    {
     "q": "Soit <code>m = [[1, 2, 3], [4, 5, 6]]</code>. Que vaut <code>len(m[0])</code> ?",
     "options": [
      "<code>2</code>",
      "<code>3</code>",
      "<code>6</code>",
      "<code>1</code>"
     ],
     "a": 1,
     "why": "<code>m[0]</code> est la première ligne <code>[1, 2, 3]</code> : sa longueur est 3, c'est le nombre de colonnes."
    }
   ],
   "bac": [
    {
     "title": "Gestion d'un stock de produits (tableau d'enregistrements)",
     "points": "5 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Il s'agit d'un exercice d'entraînement rédigé pour ce site, au format de l'épreuve écrite.</i>"
      },
      {
       "t": "p",
       "html": "Un magasin d'informatique veut suivre son stock. Chaque produit est décrit par : son <b>code</b> (chaîne de caractères), sa <b>désignation</b> (chaîne), sa <b>quantité</b> en stock (entier) et son <b>prix unitaire</b> (réel). Le stock contient exactement 4 produits."
      },
      {
       "t": "p",
       "html": "<b>Travail demandé :</b>"
      },
      {
       "t": "ol",
       "items": [
        "Définir la structure de données adaptée pour représenter un produit puis le stock entier. Justifier.",
        "Écrire un programme Python qui saisit les 4 produits et les range dans le stock.",
        "Calculer et afficher la <b>valeur totale</b> du stock (somme des quantités × prix unitaire).",
        "Afficher la désignation et la valeur du produit qui a la plus grande valeur en stock.",
        "Afficher le nombre de produits en <b>rupture de stock</b> (quantité égale à 0)."
       ]
      },
      {
       "t": "p",
       "html": "<b>Jeu d'essai :</b>"
      },
      {
       "t": "table",
       "head": [
        "#",
        "code",
        "désignation",
        "quantité",
        "prix"
       ],
       "rows": [
        [
         "1",
         "A01",
         "Souris",
         "12",
         "15.5"
        ],
        [
         "2",
         "A02",
         "Clavier",
         "0",
         "45.0"
        ],
        [
         "3",
         "A03",
         "Écran",
         "5",
         "320.0"
        ],
        [
         "4",
         "A04",
         "Câble",
         "20",
         "8.0"
        ]
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "1) Structure de données"
      },
      {
       "t": "p",
       "html": "Un produit possède des champs de types différents : on utilise un <b>enregistrement</b> (en Python, un <b>dictionnaire</b>) avec les clés <code>code</code>, <code>designation</code>, <code>quantite</code>, <code>prix</code>. Le stock est un <b>tableau à une dimension</b> (une <b>liste</b>) de 4 enregistrements de même type : un <b>tableau d'enregistrements</b>."
      },
      {
       "t": "table",
       "head": [
        "Objet",
        "Type"
       ],
       "rows": [
        [
         "produit",
         "enregistrement : code (chaîne), designation (chaîne), quantite (entier), prix (réel)"
        ],
        [
         "stock",
         "tableau de 4 produit"
        ]
       ]
      },
      {
       "t": "h3",
       "html": "2) Programme complet (questions 2 à 5)"
      },
      {
       "t": "p",
       "html": "Le programme suivant saisit les 4 produits, calcule la valeur totale, cherche le produit de plus grande valeur et compte les ruptures. Un seul parcours suffit pour la valeur totale et la recherche du maximum : on ajoute à chaque produit un champ <code>valeur</code> pour ne pas recalculer."
      },
      {
       "t": "algo",
       "code": "Algorithme Stock\nTypes\n  Produit = Enregistrement\n    code : Chaine\n    designation : Chaine\n    quantite : Entier\n    prix, valeur : Reel\n  Fin\nVariables\n  stock : Tableau[1..4] De Produit\n  i, rupture : Entier\n  valeurTotale : Reel\n  meilleur : Produit\nDebut\n  Pour i De 1 A 4 Faire\n    Ecrire(\"Produit \", i)\n    Lire(stock[i].code)\n    Lire(stock[i].designation)\n    Lire(stock[i].quantite)\n    Lire(stock[i].prix)\n  FinPour\n  valeurTotale <- 0\n  meilleur <- stock[1]\n  Pour i De 1 A 4 Faire\n    stock[i].valeur <- stock[i].quantite * stock[i].prix\n    valeurTotale <- valeurTotale + stock[i].valeur\n    Si stock[i].valeur > meilleur.valeur Alors\n      meilleur <- stock[i]\n    FinSi\n  FinPour\n  rupture <- 0\n  Pour i De 1 A 4 Faire\n    Si stock[i].quantite = 0 Alors\n      rupture <- rupture + 1\n    FinSi\n  FinPour\n  Ecrire(\"Valeur totale du stock : \", valeurTotale, \" DT\")\n  Ecrire(\"Plus grande valeur : \", meilleur.designation, \" \", meilleur.valeur, \" DT\")\n  Ecrire(\"Produits en rupture : \", rupture)\nFin",
       "label": "Algorithme"
      },
      {
       "t": "code",
       "code": "stock = []\nfor i in range(4):\n    print(\"Produit\", i + 1)\n    code = input()\n    designation = input()\n    quantite = int(input())\n    prix = float(input())\n    produit = {\"code\": code, \"designation\": designation, \"quantite\": quantite, \"prix\": prix}\n    stock.append(produit)\n\nvaleur_totale = 0\nmeilleur = stock[0]\nfor p in stock:\n    valeur = p[\"quantite\"] * p[\"prix\"]\n    p[\"valeur\"] = valeur\n    valeur_totale = valeur_totale + valeur\n    if valeur > meilleur[\"valeur\"]:\n        meilleur = p\n\nrupture = 0\nfor p in stock:\n    if p[\"quantite\"] == 0:\n        rupture = rupture + 1\n\nprint(\"Valeur totale du stock :\", valeur_totale, \"DT\")\nprint(\"Plus grande valeur :\", meilleur[\"designation\"], \"(\", meilleur[\"valeur\"], \"DT )\")\nprint(\"Produits en rupture :\", rupture)",
       "label": "Python",
       "out": "Produit 1\nProduit 2\nProduit 3\nProduit 4\nValeur totale du stock : 1946.0 DT\nPlus grande valeur : Écran ( 1600.0 DT )\nProduits en rupture : 1",
       "inp": [
        "A01",
        "Souris",
        "12",
        "15.5",
        "A02",
        "Clavier",
        "0",
        "45.0",
        "A03",
        "Écran",
        "5",
        "320.0",
        "A04",
        "Câble",
        "20",
        "8.0"
       ]
      },
      {
       "t": "h3",
       "html": "Barème indicatif"
      },
      {
       "t": "table",
       "head": [
        "Question",
        "Points"
       ],
       "rows": [
        [
         "1) Enregistrement + tableau d'enregistrements, justifié",
         "1 pt"
        ],
        [
         "2) Saisie et rangement des 4 produits",
         "1,25 pt"
        ],
        [
         "3) Valeur totale (boucle + calcul)",
         "1 pt"
        ],
        [
         "4) Recherche du maximum (initialisation + comparaison)",
         "1,25 pt"
        ],
        [
         "5) Comptage des ruptures",
         "0,5 pt"
        ]
       ]
      },
      {
       "t": "p",
       "html": "Vérification avec le jeu d'essai : 12 × 15.5 = 186.0 ; 0 × 45.0 = 0.0 ; 5 × 320.0 = 1600.0 ; 20 × 8.0 = 160.0. La somme vaut 1946.0 DT. Le produit de plus grande valeur est l'Écran (1600.0 DT) et un seul produit est en rupture (le Clavier)."
      }
     ]
    }
   ],
   "id": "01"
  },
  {
   "num": 2,
   "title": "Structures algorithmiques de contrôle",
   "subtitle": "Séquence, choix (si, si-sinon, choix multiples) et boucles (pour, tant que, répéter jusqu'à).",
   "tags": [
    "si",
    "sinon",
    "selon",
    "pour",
    "tant que",
    "répéter",
    "range"
   ],
   "summary": [
    {
     "t": "p",
     "html": "Les <b>structures de contrôle</b> organisent l'exécution des instructions. On en distingue trois familles : la <b>séquence</b>, le <b>choix</b> et les <b>boucles</b> (structures itératives)."
    },
    {
     "t": "ul",
     "items": [
      "<b>Séquence</b> : les instructions s'exécutent l'une après l'autre, dans l'ordre d'écriture.",
      "<b>Alternative</b> : <code>Si condition Alors ... Sinon ... FinSi</code> → en Python <code>if ... else</code>.",
      "<b>Structure généralisée</b> : <code>Si ... Alors ... Sinon Si ... Alors ... Sinon ... FinSi</code> → en Python <code>if / elif / else</code>.",
      "<b>Choix multiples</b> : <code>Selon variable Faire Cas v1: ... Autrement: ... FinSelon</code> → en Python <code>match / case</code> (ou une suite de <code>elif</code>).",
      "<b>Boucle complète</b> : <code>Pour i De 1 À n Faire ... FinPour</code> → en Python <code>for i in range(1, n + 1):</code>.",
      "<b>Boucle conditionnelle</b> : <code>Tant Que cond Faire ... FinTantQue</code> → <code>while cond:</code> (test avant le corps).",
      "<code>Répéter ... Jusqu'à cond</code> → test après le corps : le corps s'exécute <b>au moins une fois</b>. En Python : <code>while True:</code> puis <code>if cond: break</code>."
     ]
    },
    {
     "t": "table",
     "head": [
      "En algorithmique",
      "En Python 3"
     ],
     "rows": [
      [
       "<code>Si cond Alors ... Sinon ... FinSi</code>",
       "<code>if cond: ... else: ...</code>"
      ],
      [
       "<code>Si ... Alors ... Sinon Si ... Alors ... FinSi</code>",
       "<code>if ... elif ... else:</code>"
      ],
      [
       "<code>Selon expr Faire Cas v: ... Autrement: ... FinSelon</code>",
       "<code>match expr: case v: ... case _: ...</code>"
      ],
      [
       "<code>Pour i De 1 À n Faire ... FinPour</code>",
       "<code>for i in range(1, n + 1):</code>"
      ],
      [
       "<code>Tant Que cond Faire ... FinTantQue</code>",
       "<code>while cond:</code>"
      ],
      [
       "<code>Répéter ... Jusqu'à cond</code>",
       "<code>while True:</code> … <code>if cond: break</code>"
      ]
     ]
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac, on demande de <b>compléter</b> un algorithme ou de le <b>traduire</b> en Python. Vérifie le bon choix de structure : <code>Pour</code> quand le nombre de passages est connu, <code>Tant Que</code> ou <code>Répéter</code> quand il dépend d'une condition.",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "h",
     "html": "1. La séquence"
    },
    {
     "t": "p",
     "html": "La <b>séquence</b> est la structure de base : les instructions s'exécutent les unes après les autres. En Python, l'<b>indentation</b> (4 espaces) délimite le bloc d'instructions d'un <code>if</code>, d'un <code>elif</code>, d'un <code>else</code> ou d'une boucle."
    },
    {
     "t": "algo",
     "code": "Algorithme ControleNote\nVariables\n  note : Reel\nDebut\n  note <- 13.5\n  Ecrire(\"Controle de la note : \", note)\n  Si note >= 10 Alors\n    Ecrire(\"Admis\")\n  Sinon\n    Ecrire(\"Ajourne\")\n  FinSi\n  Ecrire(\"Fin du traitement\")\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "note = 13.5\nprint(\"Contrôle de la note :\", note)\nif note >= 10:\n    print(\"Admis\")\nelse:\n    print(\"Ajourné\")\nprint(\"Fin du traitement\")",
     "label": "Python",
     "out": "Contrôle de la note : 13.5\nAdmis\nFin du traitement"
    },
    {
     "t": "h",
     "html": "2. Le choix : si ... sinon (l'alternative)"
    },
    {
     "t": "p",
     "html": "L'<b>alternative</b> exécute un bloc si la condition est vraie, et un autre bloc sinon. En algorithmique : <code>Si condition Alors ... Sinon ... FinSi</code>. En Python : <code>if condition:</code> puis <code>else:</code>."
    },
    {
     "t": "ul",
     "items": [
      "<b>En algorithmique</b> : <code>FinSi</code> ferme le bloc ; <code>Sinon</code> est facultatif.",
      "<b>En Python</b> : deux points <code>:</code> après la condition, et les instructions décalées vers la droite. Il n'y a pas de <code>FinSi</code> : l'indentation suffit.",
      "La condition est une expression booléenne : comparaison (<code>&gt;</code>, <code>&gt;=</code>, <code>==</code>, <code>!=</code>) combinée avec <code>and</code>, <code>or</code>, <code>not</code>."
     ]
    },
    {
     "t": "h",
     "html": "3. La structure généralisée : sinon si"
    },
    {
     "t": "p",
     "html": "Quand il y a plusieurs cas à traiter, on enchaîne les conditions avec <code>Sinon Si</code> en algorithmique et <code>elif</code> en Python. Dès qu'une condition est vraie, les suivantes ne sont pas testées."
    },
    {
     "t": "algo",
     "code": "Algorithme Mention\nVariables\n  moyenne : Reel\n  mention : Chaine\nDebut\n  moyenne <- 12.4\n  Si moyenne >= 16 Alors\n    mention <- \"Tres bien\"\n  Sinon Si moyenne >= 14 Alors\n    mention <- \"Bien\"\n  Sinon Si moyenne >= 12 Alors\n    mention <- \"Assez bien\"\n  Sinon Si moyenne >= 10 Alors\n    mention <- \"Passable\"\n  Sinon\n    mention <- \"Ajourne\"\n  FinSi\n  Ecrire(\"Mention : \", mention)\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "moyenne = 12.4\n\nif moyenne >= 16:\n    mention = \"Très bien\"\nelif moyenne >= 14:\n    mention = \"Bien\"\nelif moyenne >= 12:\n    mention = \"Assez bien\"\nelif moyenne >= 10:\n    mention = \"Passable\"\nelse:\n    mention = \"Ajourné\"\n\nprint(\"Mention :\", mention)",
     "label": "Python",
     "out": "Mention : Assez bien"
    },
    {
     "t": "h",
     "html": "4. Le choix multiple : Selon ... FinSelon"
    },
    {
     "t": "p",
     "html": "La structure <code>Selon</code> compare une variable à plusieurs valeurs. En algorithmique : <code>Selon jour Faire</code>, <code>Cas 1: ...</code>, <code>Cas 2: ...</code>, <code>Autrement: ...</code>, <code>FinSelon</code>. En Python 3.10 et plus, on écrit <code>match jour:</code> avec <code>case 1:</code> et le cas par défaut <code>case _:</code>."
    },
    {
     "t": "algo",
     "code": "Algorithme JourSemaine\nVariables\n  jour : Entier\n  nom : Chaine\nDebut\n  jour <- 3\n  Selon jour Faire\n    1 : nom <- \"Lundi\"\n    2 : nom <- \"Mardi\"\n    3 : nom <- \"Mercredi\"\n    Sinon : nom <- \"Autre jour\"\n  FinSelon\n  Ecrire(nom)\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "jour = 3\n\nmatch jour:\n    case 1:\n        nom = \"Lundi\"\n    case 2:\n        nom = \"Mardi\"\n    case 3:\n        nom = \"Mercredi\"\n    case _:\n        nom = \"Autre jour\"\n\nprint(nom)",
     "label": "Python",
     "out": "Mercredi"
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "Sur un Python plus ancien (3.9 ou avant), remplace <code>match / case</code> par une suite de <code>if / elif</code> : <code>if jour == 1: ... elif jour == 2: ... else: ...</code>. Le résultat est le même.",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "5. La boucle complète : Pour ... FinPour"
    },
    {
     "t": "p",
     "html": "La boucle <code>Pour</code> répète un bloc un nombre <b>connu</b> de fois. En algorithmique : <code>Pour i De 1 À n Faire ... FinPour</code>. En Python : <code>for i in range(1, n + 1):</code>."
    },
    {
     "t": "note",
     "kind": "warn",
     "html": "En Python, <code>range(a, b)</code> commence à <code>a</code> et <b>s'arrête avant</b> <code>b</code>. Pour aller de 1 à n inclus, il faut écrire <code>range(1, n + 1)</code>.",
     "title": "Attention"
    },
    {
     "t": "table",
     "head": [
      "But",
      "Python"
     ],
     "rows": [
      [
       "i de 1 à n",
       "<code>for i in range(1, n + 1):</code>"
      ],
      [
       "i de 0 à n - 1",
       "<code>for i in range(n):</code>"
      ],
      [
       "i de 0 à 10 par pas de 2",
       "<code>for i in range(0, 11, 2):</code>"
      ],
      [
       "parcourir un tableau <code>t</code>",
       "<code>for x in t:</code>"
      ]
     ]
    },
    {
     "t": "algo",
     "code": "Algorithme Table3\nVariables\n  n, i : Entier\nDebut\n  n <- 5\n  Pour i De 1 A n Faire\n    Ecrire(i, \" x 3 = \", i * 3)\n  FinPour\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "n = 5\nfor i in range(1, n + 1):\n    print(i, \"x 3 =\", i * 3)",
     "label": "Python",
     "out": "1 x 3 = 3\n2 x 3 = 6\n3 x 3 = 9\n4 x 3 = 12\n5 x 3 = 15"
    },
    {
     "t": "h",
     "html": "6. La boucle conditionnelle : Tant Que ... FinTantQue"
    },
    {
     "t": "p",
     "html": "<code>Tant Que condition Faire ... FinTantQue</code> répète le bloc <b>tant que</b> la condition est vraie. La condition est testée <b>avant</b> chaque passage : si elle est fausse au départ, le corps n'est jamais exécuté. En Python : <code>while condition:</code>."
    },
    {
     "t": "algo",
     "code": "Algorithme Syracuse\nVariables\n  n, etapes : Entier\nDebut\n  n <- 27\n  etapes <- 0\n  TantQue n <> 1 Faire\n    Si n Mod 2 = 0 Alors\n      n <- n Div 2\n    Sinon\n      n <- 3 * n + 1\n    FinSi\n    etapes <- etapes + 1\n  FinTantQue\n  Ecrire(\"Etapes : \", etapes, \" fin : \", n)\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "n = 27\netapes = 0\nwhile n != 1:\n    if n % 2 == 0:\n        n = n // 2\n    else:\n        n = 3 * n + 1\n    etapes = etapes + 1\nprint(\"Étapes :\", etapes, \" fin :\", n)",
     "label": "Python",
     "out": "Étapes : 111  fin : 1"
    },
    {
     "t": "note",
     "kind": "warn",
     "html": "Dans une boucle <code>while</code>, l'instruction du corps doit faire évoluer la condition, sinon la boucle ne s'arrête jamais (boucle infinie). Ici, <code>n</code> change à chaque passage.",
     "title": "Attention"
    },
    {
     "t": "h",
     "html": "7. La boucle à condition d'arrêt : Répéter ... Jusqu'à"
    },
    {
     "t": "p",
     "html": "<code>Répéter ... Jusqu'à condition</code> exécute le corps, puis teste la condition d'arrêt : on s'arrête quand elle devient <b>vraie</b>. Le corps s'exécute donc <b>au moins une fois</b>. C'est la structure typique de la <b>saisie contrôlée</b>."
    },
    {
     "t": "p",
     "html": "Python n'a pas de mots-clés <code>repeat ... until</code>. On traduit avec <code>while True:</code> et <code>break</code> quand la condition d'arrêt est vraie."
    },
    {
     "t": "algo",
     "code": "Algorithme SaisieControlee\nVariables\n  n : Entier\nDebut\n  Repeter\n    Ecrire(\"Entrez un entier entre 1 et 10 :\")\n    Lire(n)\n  JusquA (n >= 1 Et n <= 10)\n  Ecrire(\"Valeur acceptee : \", n)\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "while True:\n    print(\"Entrez un entier entre 1 et 10 :\")\n    n = int(input())\n    if 1 <= n <= 10:\n        break\nprint(\"Valeur acceptée :\", n)",
     "label": "Python",
     "out": "Entrez un entier entre 1 et 10 :\nEntrez un entier entre 1 et 10 :\nEntrez un entier entre 1 et 10 :\nValeur acceptée : 7",
     "inp": [
      "0",
      "15",
      "7"
     ]
    },
    {
     "t": "note",
     "kind": "info",
     "html": "À retenir : <b>Tant Que</b> = test avant (0 passage possible) ; <b>Répéter … Jusqu'à</b> = test après (au moins 1 passage). En algorithmique, le <code>Pour</code> sert quand on connaît le nombre de répétitions."
    },
    {
     "t": "h",
     "html": "8. Récapitulatif : algorithmique et Python"
    },
    {
     "t": "table",
     "head": [
      "Structure",
      "En algorithmique",
      "En Python 3"
     ],
     "rows": [
      [
       "Alternative",
       "<code>Si … Alors … Sinon … FinSi</code>",
       "<code>if …: … else: …</code>"
      ],
      [
       "Généralisée",
       "<code>Si … Alors … Sinon Si … Alors … FinSi</code>",
       "<code>if …: … elif …: … else: …</code>"
      ],
      [
       "Choix multiples",
       "<code>Selon … Faire Cas … FinSelon</code>",
       "<code>match …: case …: case _:</code>"
      ],
      [
       "Boucle complète",
       "<code>Pour i De 1 À n Faire … FinPour</code>",
       "<code>for i in range(1, n + 1):</code>"
      ],
      [
       "Tant que",
       "<code>Tant Que cond Faire … FinTantQue</code>",
       "<code>while cond:</code>"
      ],
      [
       "Répéter",
       "<code>Répéter … Jusqu'à cond</code>",
       "<code>while True:</code> … <code>if cond: break</code>"
      ]
     ]
    }
   ],
   "exercises": [
    {
     "title": "Pair ou impair",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Écrire un programme qui lit un entier <code>n</code> et affiche « pair » ou « impair ». Exemple : pour 24, le programme affiche <code>24 est pair</code>."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On utilise l'alternative <code>if / else</code> et le reste de la division par 2 : <code>n % 2 == 0</code> signifie que <code>n</code> est pair."
       }
      ],
      "code": "print(\"Entrez un entier :\")\nn = int(input())\n\nif n % 2 == 0:\n    print(n, \"est pair\")\nelse:\n    print(n, \"est impair\")",
      "label": "Python",
      "algo": "Algorithme PairImpair\nVariables\n  n : Entier\nDebut\n  Ecrire(\"Entrez un entier :\")\n  Lire(n)\n  Si n Mod 2 = 0 Alors\n    Ecrire(n, \" est pair\")\n  Sinon\n    Ecrire(n, \" est impair\")\n  FinSi\nFin",
      "out": "Entrez un entier :\n24 est pair",
      "inp": [
       "24"
      ]
     },
     "id": "02-ex1"
    },
    {
     "title": "Le plus grand de trois réels",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Écrire un programme qui lit trois réels <code>a</code>, <code>b</code>, <code>c</code> et affiche le plus grand des trois."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On range <code>a</code> dans une variable <code>plus_grand</code>, puis on compare <code>b</code> et <code>c</code> à <code>plus_grand</code> avec deux alternatives simples."
       }
      ],
      "code": "print(\"a :\")\na = float(input())\nprint(\"b :\")\nb = float(input())\nprint(\"c :\")\nc = float(input())\n\nplus_grand = a\nif b > plus_grand:\n    plus_grand = b\nif c > plus_grand:\n    plus_grand = c\n\nprint(\"Le plus grand est\", plus_grand)",
      "label": "Python",
      "algo": "Algorithme PlusGrand\nVariables\n  a, b, c, plusGrand : Reel\nDebut\n  Ecrire(\"a :\")  Lire(a)\n  Ecrire(\"b :\")  Lire(b)\n  Ecrire(\"c :\")  Lire(c)\n  plusGrand <- a\n  Si b > plusGrand Alors\n    plusGrand <- b\n  FinSi\n  Si c > plusGrand Alors\n    plusGrand <- c\n  FinSi\n  Ecrire(\"Le plus grand est \", plusGrand)\nFin",
      "out": "a :\nb :\nc :\nLe plus grand est 12.0",
      "inp": [
       "7.5",
       "12",
       "9"
      ]
     },
     "id": "02-ex2"
    },
    {
     "title": "Somme des entiers de 1 à n (boucle Tant Que)",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Écrire un programme qui lit un entier <code>n</code> positif et calcule la somme <code>1 + 2 + ... + n</code> avec une boucle <code>Tant Que</code> (en Python : <code>while</code>). Exemple : pour 10, la somme vaut 55."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On part de <code>somme = 0</code> et <code>i = 1</code>. La boucle ajoute <code>i</code> à <code>somme</code> puis augmente <code>i</code> de 1, tant que <code>i &lt;= n</code>."
       }
      ],
      "code": "print(\"Entrez n :\")\nn = int(input())\n\nsomme = 0\ni = 1\nwhile i <= n:\n    somme = somme + i\n    i = i + 1\n\nprint(\"Somme de 1 à\", n, \"=\", somme)",
      "label": "Python",
      "algo": "Algorithme SommeWhile\nVariables\n  n, i, somme : Entier\nDebut\n  Ecrire(\"Entrez n :\")\n  Lire(n)\n  somme <- 0\n  i <- 1\n  TantQue i <= n Faire\n    somme <- somme + i\n    i <- i + 1\n  FinTantQue\n  Ecrire(\"Somme de 1 a \", n, \" = \", somme)\nFin",
      "out": "Entrez n :\nSomme de 1 à 10 = 55",
      "inp": [
       "10"
      ]
     },
     "id": "02-ex3"
    },
    {
     "title": "Somme des chiffres d'un entier",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Écrire un programme qui lit un entier positif <code>n</code> et affiche la somme de ses chiffres. Exemple : pour 4729, on obtient 4 + 7 + 2 + 9 = 22."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "Tant que <code>n &gt; 0</code> : le dernier chiffre est <code>n % 10</code>, on l'ajoute à la somme, puis on supprime ce chiffre avec <code>n = n // 10</code>. Quand <code>n</code> vaut 0, la boucle s'arrête."
       }
      ],
      "code": "print(\"Entier positif :\")\nn = int(input())\n\nsomme = 0\nwhile n > 0:\n    somme = somme + n % 10\n    n = n // 10\n\nprint(\"Somme des chiffres :\", somme)",
      "label": "Python",
      "algo": "Algorithme SommeChiffres\nVariables\n  n, somme : Entier\nDebut\n  Ecrire(\"Entier positif :\")\n  Lire(n)\n  somme <- 0\n  TantQue n > 0 Faire\n    somme <- somme + n Mod 10\n    n <- n Div 10\n  FinTantQue\n  Ecrire(\"Somme des chiffres : \", somme)\nFin",
      "out": "Entier positif :\nSomme des chiffres : 22",
      "inp": [
       "4729"
      ]
     },
     "id": "02-ex4"
    }
   ],
   "quiz": [
    {
     "q": "Quelle structure algorithmique correspond à la boucle Python <code>while cond:</code> ?",
     "options": [
      "<code>Pour ... FinPour</code>",
      "<code>Tant Que cond Faire ... FinTantQue</code>",
      "<code>Répéter ... Jusqu'à cond</code>",
      "<code>Selon ... FinSelon</code>"
     ],
     "a": 1,
     "why": "<code>while</code> teste la condition avant le corps : c'est la boucle <code>Tant Que ... Faire ... FinTantQue</code>."
    },
    {
     "q": "Que se passe-t-il si la condition de départ est fausse dans <code>Tant Que cond Faire ... FinTantQue</code> ?",
     "options": [
      "Le corps s'exécute une fois",
      "Le corps ne s'exécute pas du tout",
      "Le programme s'arrête en erreur",
      "Le corps s'exécute deux fois"
     ],
     "a": 1,
     "why": "Le test est fait avant chaque passage : si la condition est fausse au départ, le corps n'est jamais exécuté."
    },
    {
     "q": "Avec la boucle <code>Répéter ... Jusqu'à cond</code>, combien de fois le corps s'exécute-t-il au minimum ?",
     "options": [
      "Zéro fois",
      "Une fois",
      "Deux fois",
      "Cela dépend de la condition"
     ],
     "a": 1,
     "why": "La condition est testée après le corps : le corps s'exécute toujours au moins une fois."
    },
    {
     "q": "Quelle est la traduction Python de <code>Pour i De 1 À 5 Faire</code> ?",
     "options": [
      "<code>for i in range(1, 5):</code>",
      "<code>for i in range(1, 6):</code>",
      "<code>for i in range(5):</code>",
      "<code>for i in range(0, 5, 1):</code>"
     ],
     "a": 1,
     "why": "<code>range(a, b)</code> s'arrête avant <code>b</code> : pour aller de 1 à 5 inclus, on écrit <code>range(1, 6)</code>."
    },
    {
     "q": "Le code <code>for i in range(1, 5): print(i, end=\" \")</code> affiche :",
     "options": [
      "<code>1 2 3</code>",
      "<code>1 2 3 4</code>",
      "<code>1 2 3 4 5</code>",
      "<code>0 1 2 3 4</code>"
     ],
     "a": 1,
     "why": "<code>range(1, 5)</code> produit les entiers 1, 2, 3, 4 (5 est exclu)."
    }
   ],
   "bac": [
    {
     "title": "Nombres parfaits (Pour, Si, opérateurs)",
     "points": "4 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice d'entraînement rédigé pour ce site, au format de l'épreuve écrite.</i>"
      },
      {
       "t": "p",
       "html": "Un entier <code>n</code> (avec <code>n &gt;= 2</code>) est dit <b>parfait</b> s'il est égal à la somme de ses <b>diviseurs propres</b> (tous ses diviseurs sauf lui-même). Exemple : 28 est parfait car 28 = 1 + 2 + 4 + 7 + 14."
      },
      {
       "t": "p",
       "html": "<b>Travail demandé :</b>"
      },
      {
       "t": "ol",
       "items": [
        "Écrire l'algorithme (en langage algorithmique, avec les mots-clés officiels) qui lit <code>n</code> et affiche si <code>n</code> est parfait ou non.",
        "Traduire cet algorithme en Python 3.",
        "Donner le résultat du programme pour <code>n = 28</code>, puis pour <code>n = 12</code>."
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "1) Algorithme"
      },
      {
       "t": "p",
       "html": "Le nombre de passages de la boucle est connu (<code>n - 1</code> valeurs de <code>d</code>) : on utilise une boucle <code>Pour</code>. Le test « <code>d</code> divise <code>n</code> » s'écrit <code>n Mod d = 0</code>."
      },
      {
       "t": "algo",
       "code": "Algorithme Parfait\nVariables n, d, somme : Entier\nDébut\n  Écrire(\"Entrez un entier n :\")\n  Lire(n)\n  somme <- 0\n  Pour d De 1 A n - 1 Faire\n    Si n Mod d = 0 Alors\n      somme <- somme + d\n    FinSi\n  FinPour\n  Si somme = n Alors\n    Écrire(n, \" est un nombre parfait.\")\n  Sinon\n    Écrire(n, \" n'est pas un nombre parfait.\")\n  FinSi\nFin",
       "label": "Algorithme"
      },
      {
       "t": "h3",
       "html": "2) Programme Python 3"
      },
      {
       "t": "code",
       "code": "print(\"Entrez un entier n :\")\nn = int(input())\n\nsomme = 0\nfor d in range(1, n):\n    if n % d == 0:\n        somme = somme + d\n\nif somme == n:\n    print(n, \"est un nombre parfait.\")\nelse:\n    print(n, \"n'est pas un nombre parfait.\")",
       "label": "Python",
       "out": "Entrez un entier n :\n28 est un nombre parfait.",
       "inp": [
        "28"
       ]
      },
      {
       "t": "p",
       "html": "Remarque : <code>range(1, n)</code> va de 1 à <code>n - 1</code>, ce qui correspond exactement à <code>Pour d De 1 À n - 1 Faire</code>. Les diviseurs propres de 28 sont 1, 2, 4, 7 et 14."
      },
      {
       "t": "h3",
       "html": "3) Résultats"
      },
      {
       "t": "ul",
       "items": [
        "Pour <code>n = 28</code> : <code>somme = 28</code>, le programme affiche <code>28 est un nombre parfait.</code>",
        "Pour <code>n = 12</code> : les diviseurs propres sont 1, 2, 3, 4 et 6, donc <code>somme = 16</code>. Le programme affiche <code>12 n'est pas un nombre parfait.</code>"
       ]
      },
      {
       "t": "h3",
       "html": "Barème indicatif"
      },
      {
       "t": "table",
       "head": [
        "Question",
        "Points"
       ],
       "rows": [
        [
         "1) Algorithme correct (déclarations, boucle Pour, test Mod, alternative)",
         "1,75 pt"
        ],
        [
         "2) Traduction Python fidèle (indentation, range, %)",
         "1,5 pt"
        ],
        [
         "3) Résultats justes pour 28 et 12",
         "0,75 pt"
        ]
       ]
      }
     ]
    }
   ],
   "id": "02"
  },
  {
   "num": 3,
   "title": "Sous-programmes",
   "subtitle": "Fonctions et procédures, paramètres par valeur, variables locales et globales, décomposition d'un problème.",
   "tags": [
    "def",
    "return",
    "fonction",
    "procédure",
    "paramètres",
    "variables",
    "décomposition"
   ],
   "summary": [
    {
     "t": "p",
     "html": "Un <b>sous-programme</b> est un bloc d'instructions qui porte un nom et que l'on peut <b>appeler</b> plusieurs fois. Il évite de répéter le même code et rend le programme plus lisible."
    },
    {
     "t": "ul",
     "items": [
      "En algorithmique, on écrit <code>Fonction Nom(paramètres) : Type</code> … <code>Fin</code> ou <code>Procédure Nom(paramètres)</code> … <code>Fin</code>. En Python, les deux s'écrivent avec <code>def</code>.",
      "Une <b>fonction</b> <b>retourne une valeur</b> à l'appelant avec <code>return</code>. Une <b>procédure</b> ne retourne rien : elle fait un traitement (par exemple un affichage).",
      "<b>Paramètres</b> : ce sont les variables du sous-programme, déclarées dans sa définition. Les <b>arguments</b> sont les valeurs envoyées au moment de l'<b>appel</b>.",
      "<b>Passage par valeur</b> : le paramètre reçoit une copie de la valeur de l'argument. Modifier le paramètre dans le sous-programme ne change pas la variable de l'appelant (pour les types simples : <code>int</code>, <code>float</code>, <code>str</code>, <code>bool</code>).",
      "Une variable créée <b>dans</b> un sous-programme est <b>locale</b> : elle n'existe que pendant l'exécution du sous-programme. Une variable déclarée <b>hors</b> des sous-programmes est <b>globale</b> : tous les sous-programmes peuvent la lire.",
      "Décomposer un problème, c'est le découper en sous-problèmes plus simples, chacun résolu par un sous-programme. Un sous-programme peut appeler un autre sous-programme."
     ]
    },
    {
     "t": "table",
     "head": [
      "En algorithmique",
      "En Python 3"
     ],
     "rows": [
      [
       "<code>Fonction Carre(x : Réel) : Réel</code> … <code>Retourner r</code> … <code>Fin</code>",
       "<code>def carre(x):</code> … <code>return r</code>"
      ],
      [
       "<code>Procédure Afficher(n : Entier)</code> … <code>Fin</code>",
       "<code>def afficher(n):</code> … (sans <code>return</code>)"
      ],
      [
       "appel <code>y &lt;- Carre(5)</code>",
       "<code>y = carre(5)</code>"
      ],
      [
       "appel d'une procédure <code>Afficher(5)</code>",
       "<code>afficher(5)</code>"
      ]
     ]
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac, on demande souvent de <b>compléter</b> une fonction (paramètres, valeur retournée) ou de <b>décomposer</b> un programme en sous-programmes. Vérifie le type de la valeur retournée et le nombre de paramètres à chaque appel.",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "h",
     "html": "1. Définition et intérêt"
    },
    {
     "t": "p",
     "html": "Un <b>sous-programme</b> regroupe des instructions sous un nom. On le <b>définit</b> une seule fois, puis on l'<b>appelle</b> autant de fois que nécessaire, avec des valeurs différentes."
    },
    {
     "t": "p",
     "html": "<b>Intérêts :</b>"
    },
    {
     "t": "ul",
     "items": [
      "éviter la répétition du même code (programme plus court) ;",
      "rendre le programme plus lisible : chaque sous-programme porte un nom qui explique ce qu'il fait ;",
      "faciliter la correction et la modification : on modifie le code à un seul endroit ;",
      "réutiliser les sous-programmes dans d'autres programmes ;",
      "travailler en équipe : chacun rédige une partie."
     ]
    },
    {
     "t": "h",
     "html": "2. Fonction et procédure"
    },
    {
     "t": "p",
     "html": "Une <b>fonction</b> retourne une valeur : elle se termine par <code>return</code>. En algorithmique, on indique le type de la valeur retournée. En Python, on écrit <code>def nom(paramètres):</code> puis le corps, puis <code>return valeur</code>."
    },
    {
     "t": "algo",
     "code": "Algorithme TestCarre\nFonction carre(x : Reel) : Reel\nDebut\n  Retourner x * x\nFinFonction\n\nDebut\n  Ecrire(carre(5))\n  Ecrire(carre(2.5))\n  Ecrire(carre(3) + carre(4))\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def carre(x):\n    return x * x\n\nprint(carre(5))\nprint(carre(2.5))\nprint(carre(3) + carre(4))",
     "label": "Python",
     "out": "25\n6.25\n25"
    },
    {
     "t": "p",
     "html": "Une <b>procédure</b> ne retourne rien : elle exécute des instructions (souvent un affichage). En Python, c'est aussi une fonction <code>def</code>, mais sans <code>return</code> de valeur. L'appel se fait sur une ligne, sans affectation."
    },
    {
     "t": "algo",
     "code": "Algorithme Traits\nProcedure afficherLigne(n : Entier)\nVariables\n  ligne : Chaine\n  i : Entier\nDebut\n  ligne <- \"\"\n  Pour i De 1 A n Faire\n    ligne <- ligne + \"-\"\n  FinPour\n  Ecrire(ligne)\nFinProcedure\n\nDebut\n  afficherLigne(10)\n  Ecrire(\"Bilan\")\n  afficherLigne(10)\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def afficher_ligne(n):\n    print(\"-\" * n)\n\nafficher_ligne(10)\nprint(\"Bilan\")\nafficher_ligne(10)",
     "label": "Python",
     "out": "----------\nBilan\n----------"
    },
    {
     "t": "table",
     "head": [
      "",
      "Fonction",
      "Procédure"
     ],
     "rows": [
      [
       "Rôle",
       "calculer et retourner une valeur",
       "exécuter un traitement (affichage, saisie…)"
      ],
      [
       "Valeur de retour",
       "oui, avec <code>return</code>",
       "aucune"
      ],
      [
       "Appel",
       "<code>y = carre(5)</code>",
       "<code>afficher_ligne(10)</code>"
      ],
      [
       "En algorithmique",
       "<code>Fonction Carre(x : Réel) : Réel</code>",
       "<code>Procédure AfficherLigne(n : Entier)</code>"
      ]
     ]
    },
    {
     "t": "h",
     "html": "3. Paramètres, arguments et passage par valeur"
    },
    {
     "t": "p",
     "html": "Les <b>paramètres</b> sont les variables déclarées dans la définition du sous-programme : on les appelle aussi <b>paramètres formels</b>. Les <b>arguments</b> sont les valeurs données lors de l'appel : <b>paramètres réels</b>. Ils sont associés dans l'ordre."
    },
    {
     "t": "algo",
     "code": "Algorithme CalculMoyenne\nFonction moyenne(n1 : Reel, n2 : Reel, n3 : Reel) : Reel\nDebut\n  Retourner (n1 + n2 + n3) / 3\nFinFonction\n\nDebut\n  Ecrire(\"Moyenne : \", moyenne(12, 15.5, 9))\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def moyenne(n1, n2, n3):\n    return (n1 + n2 + n3) / 3\n\nprint(round(moyenne(12, 15.5, 9), 2))",
     "label": "Python",
     "out": "12.17"
    },
    {
     "t": "p",
     "html": "Le <b>passage par valeur</b> signifie que le paramètre reçoit une <b>copie</b> de la valeur de l'argument. Si le sous-programme modifie son paramètre, la variable de l'appelant n'est pas modifiée."
    },
    {
     "t": "algo",
     "code": "Algorithme PassageValeur\nFonction doubler(n : Entier) : Entier\nDebut\n  n <- n * 2\n  Retourner n\nFinFonction\n\nVariables\n  a, b : Entier\nDebut\n  a <- 7\n  b <- doubler(a)\n  Ecrire(a, \" \", b)\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def doubler(n):\n    n = n * 2\n    return n\n\na = 7\nb = doubler(a)\nprint(a, b)",
     "label": "Python",
     "out": "7 14"
    },
    {
     "t": "p",
     "html": "Ici, <code>a</code> reste égal à 7 : <code>doubler</code> travaille sur une copie de la valeur de <code>a</code>. La valeur 14 est retournée et rangée dans <code>b</code>."
    },
    {
     "t": "note",
     "kind": "warn",
     "html": "En Python, les types simples (<code>int</code>, <code>float</code>, <code>str</code>, <code>bool</code>) se comportent comme un passage par valeur. Les listes et les dictionnaires sont des objets modifiables : si une fonction modifie la liste reçue (<code>append</code>, <code>t[0] = …</code>), la liste de l'appelant change aussi.",
     "title": "Attention"
    },
    {
     "t": "algo",
     "code": "Algorithme ListeModifiable\nProcedure ajouterZero(E : Tableau[1..3] De Entier)\nDebut\n  E[3] <- 0        // un tableau recu par un sous-programme est modifiable\nFinProcedure\n\nVariables\n  t : Tableau[1..3] De Entier\nDebut\n  t[1] <- 12\n  t[2] <- 15\n  ajouterZero(t)\n  Ecrire(t[1], \" \", t[2], \" \", t[3])\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def ajouter_zero(notes):\n    notes.append(0)\n\nt = [12, 15]\najouter_zero(t)\nprint(t)",
     "label": "Python",
     "out": "[12, 15, 0]"
    },
    {
     "t": "h",
     "html": "4. Le retour de valeur : return"
    },
    {
     "t": "ul",
     "items": [
      "<code>return</code> renvoie la valeur à l'appelant et <b>arrête immédiatement</b> l'exécution du sous-programme.",
      "Une fonction peut contenir plusieurs <code>return</code> (par exemple dans un <code>if</code> et dans un <code>else</code>) : le premier rencontré est le seul exécuté.",
      "On peut retourner n'importe quel type : un entier, un réel, un booléen, une chaîne, une liste.",
      "Une procédure n'a pas de <code>return</code> (ou un <code>return</code> sans valeur) : son appel ne s'utilise pas dans une expression."
     ]
    },
    {
     "t": "algo",
     "code": "Algorithme TestPairRetour\nFonction estPair(n : Entier) : Booleen\nDebut\n  Si n Mod 2 = 0 Alors\n    Retourner Vrai\n  FinSi\n  Retourner Faux\nFinFonction\n\nDebut\n  Ecrire(estPair(24))\n  Ecrire(estPair(7))\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def est_pair(n):\n    if n % 2 == 0:\n        return True\n    return False\n\nprint(est_pair(24))\nprint(est_pair(7))",
     "label": "Python",
     "out": "True\nFalse"
    },
    {
     "t": "h",
     "html": "5. Variables locales et variables globales"
    },
    {
     "t": "p",
     "html": "Une variable créée <b>à l'intérieur</b> d'un sous-programme est <b>locale</b> : elle n'existe que pendant l'exécution du sous-programme. Une variable créée <b>à l'extérieur</b> est <b>globale</b> : elle est visible dans tout le programme, et lisible dans les sous-programmes."
    },
    {
     "t": "algo",
     "code": "Algorithme Compteur\nVariables\n  compteur : Entier      // variable globale\n\nProcedure incrementer()\nDebut\n  compteur <- compteur + 1\nFinProcedure\n\nFonction testLocal() : Entier\nVariables\n  x : Entier             // variable locale a testLocal\nDebut\n  x <- 99\n  Retourner x\nFinFonction\n\nDebut\n  compteur <- 0\n  incrementer()\n  incrementer()\n  Ecrire(\"compteur : \", compteur)\n  Ecrire(\"x local : \", testLocal())\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "compteur = 0            # variable globale\n\ndef incrementer():\n    global compteur      # autorise la modification de la globale\n    compteur = compteur + 1\n\ndef test_local():\n    x = 99               # variable locale à test_local\n    return x\n\nincrementer()\nincrementer()\nprint(\"compteur :\", compteur)\nprint(\"x local :\", test_local())\nprint(\"x existe ici ?\", \"x\" in globals())",
     "label": "Python",
     "out": "compteur : 2\nx local : 99\nx existe ici ? False"
    },
    {
     "t": "note",
     "kind": "warn",
     "html": "Évite les variables globales modifiées dans plusieurs sous-programmes : le programme devient difficile à comprendre et à corriger. Préfère passer les valeurs en <b>paramètres</b> et récupérer le résultat par <code>return</code>.",
     "title": "Attention"
    },
    {
     "t": "table",
     "head": [
      "Variable",
      "Où est-elle déclarée ?",
      "Où est-elle visible ?"
     ],
     "rows": [
      [
       "Locale",
       "dans le corps du sous-programme",
       "dans ce sous-programme seulement"
      ],
      [
       "Globale",
       "hors de tout sous-programme",
       "partout (lecture) ; modification avec <code>global</code> en Python"
      ],
      [
       "Paramètre",
       "dans l'en-tête du sous-programme",
       "dans ce sous-programme seulement"
      ]
     ]
    },
    {
     "t": "h",
     "html": "6. Décomposer un problème"
    },
    {
     "t": "p",
     "html": "Pour résoudre un problème, on le découpe en <b>sous-problèmes</b> plus simples. Chaque sous-problème devient un sous-programme. Le programme principal (ou un sous-programme) <b>appelle</b> les autres."
    },
    {
     "t": "ol",
     "items": [
      "Repérer les tâches : saisir, calculer, afficher, chercher…",
      "Pour chaque tâche, écrire un sous-programme avec ses paramètres (entrées) et sa valeur retournée (sortie).",
      "Écrire le programme principal qui enchaîne les appels.",
      "Tester chaque sous-programme séparément."
     ]
    },
    {
     "t": "algo",
     "code": "Algorithme CompterPairs\nFonction estPair(n : Entier) : Booleen\nDebut\n  Retourner (n Mod 2 = 0)\nFinFonction\n\nFonction compterPairs(liste : Tableau[1..5] De Entier) : Entier\nVariables\n  i, nb : Entier\nDebut\n  nb <- 0\n  Pour i De 1 A 5 Faire\n    Si estPair(liste[i]) Alors\n      nb <- nb + 1\n    FinSi\n  FinPour\n  Retourner nb\nFinFonction\n\nVariables\n  notes : Tableau[1..5] De Entier\nDebut\n  notes[1] <- 12   notes[2] <- 7   notes[3] <- 15   notes[4] <- 8   notes[5] <- 4\n  Ecrire(\"Nombre de pairs : \", compterPairs(notes))\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def est_pair(n):\n    return n % 2 == 0\n\ndef compter_pairs(liste):\n    nb = 0\n    for x in liste:\n        if est_pair(x):          # appel d'un autre sous-programme\n            nb = nb + 1\n    return nb\n\nnotes = [12, 7, 15, 8, 4]\nprint(\"Notes :\", notes)\nprint(\"Nombre de pairs :\", compter_pairs(notes))",
     "label": "Python",
     "out": "Notes : [12, 7, 15, 8, 4]\nNombre de pairs : 3"
    },
    {
     "t": "p",
     "html": "Ici, <code>compter_pairs</code> appelle <code>est_pair</code> : un sous-programme peut en appeler un autre. Le programme principal se contente d'appeler <code>compter_pairs</code> et d'afficher le résultat."
    },
    {
     "t": "h",
     "html": "7. Récapitulatif"
    },
    {
     "t": "table",
     "head": [
      "Notion",
      "Algorithmique",
      "Python 3"
     ],
     "rows": [
      [
       "Définir une fonction",
       "<code>Fonction F(x : Entier) : Entier</code> … <code>Fin</code>",
       "<code>def f(x):</code> … <code>return …</code>"
      ],
      [
       "Définir une procédure",
       "<code>Procédure P(x : Entier)</code> … <code>Fin</code>",
       "<code>def p(x):</code> …"
      ],
      [
       "Retourner une valeur",
       "<code>Retourner resultat</code>",
       "<code>return resultat</code>"
      ],
      [
       "Appeler",
       "<code>F(5)</code>, <code>P(5)</code>",
       "<code>f(5)</code>, <code>p(5)</code>"
      ],
      [
       "Variable locale",
       "déclarée dans le sous-programme",
       "créée dans le corps de <code>def</code>"
      ]
     ]
    }
   ],
   "exercises": [
    {
     "title": "Fonction maximum",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Écrire une fonction <code>maximum(a, b)</code> qui retourne le plus grand de deux réels, puis un programme qui lit deux réels et affiche le résultat."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "La fonction compare <code>a</code> et <code>b</code> avec une alternative, puis retourne la plus grande valeur. Le programme principal lit les deux réels et affiche la valeur retournée."
       }
      ],
      "code": "def maximum(a, b):\n    if a > b:\n        return a\n    else:\n        return b\n\nprint(\"Premier réel :\")\nx = float(input())\nprint(\"Deuxième réel :\")\ny = float(input())\n\nprint(\"Le maximum est\", maximum(x, y))",
      "label": "Python",
      "algo": "Algorithme TestMaximum\nFonction maximum(a : Reel, b : Reel) : Reel\nDebut\n  Si a > b Alors\n    Retourner a\n  Sinon\n    Retourner b\n  FinSi\nFinFonction\n\nVariables\n  x, y : Reel\nDebut\n  Ecrire(\"Premier reel :\")  Lire(x)\n  Ecrire(\"Deuxieme reel :\")  Lire(y)\n  Ecrire(\"Le maximum est \", maximum(x, y))\nFin",
      "out": "Premier réel :\nDeuxième réel :\nLe maximum est 12.0",
      "inp": [
       "7.5",
       "12"
      ]
     },
     "id": "03-ex1"
    },
    {
     "title": "Périmètre et aire d'un rectangle",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Écrire une fonction <code>aire(L, l)</code> qui retourne l'aire d'un rectangle, et une procédure <code>afficher(L, l)</code> qui affiche son périmètre et son aire. Le programme principal lit la longueur et la largeur puis appelle la procédure."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "La fonction <code>aire</code> retourne <code>L * l</code>. La procédure <code>afficher</code> ne retourne rien : elle calcule le périmètre et affiche les deux résultats en appelant la fonction <code>aire</code>."
       }
      ],
      "code": "def aire(L, l):\n    return L * l\n\ndef afficher(L, l):\n    perimetre = 2 * (L + l)\n    print(\"Périmètre :\", perimetre)\n    print(\"Aire :\", aire(L, l))\n\nprint(\"Longueur :\")\nL = float(input())\nprint(\"Largeur :\")\nl = float(input())\nafficher(L, l)",
      "label": "Python",
      "algo": "Algorithme Rectangle\nFonction aire(L : Reel, l : Reel) : Reel\nDebut\n  Retourner L * l\nFinFonction\n\nProcedure afficher(L : Reel, l : Reel)\nVariables\n  perimetre : Reel\nDebut\n  perimetre <- 2 * (L + l)\n  Ecrire(\"Perimetre : \", perimetre)\n  Ecrire(\"Aire : \", aire(L, l))\nFinProcedure\n\nVariables\n  L, l : Reel\nDebut\n  Ecrire(\"Longueur :\")  Lire(L)\n  Ecrire(\"Largeur :\")  Lire(l)\n  afficher(L, l)\nFin",
      "out": "Longueur :\nLargeur :\nPérimètre : 23.0\nAire : 30.0",
      "inp": [
       "7.5",
       "4"
      ]
     },
     "id": "03-ex2"
    },
    {
     "title": "Fonction est_premier",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Écrire une fonction <code>est_premier(n)</code> qui retourne <code>True</code> si <code>n</code> est un nombre premier et <code>False</code> sinon. Un programme lit un entier et affiche si l'entier est premier."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "Un nombre premier est supérieur ou égal à 2 et n'a aucun diviseur autre que 1 et lui-même. On teste les diviseurs <code>d</code> de 2 à <code>n - 1</code> : dès qu'un diviseur existe, on retourne <code>False</code> et la fonction s'arrête."
       }
      ],
      "code": "def est_premier(n):\n    if n < 2:\n        return False\n    for d in range(2, n):\n        if n % d == 0:\n            return False\n    return True\n\nprint(\"Entrez un entier :\")\nn = int(input())\n\nif est_premier(n):\n    print(n, \"est premier\")\nelse:\n    print(n, \"n'est pas premier\")",
      "label": "Python",
      "algo": "Algorithme TestPremier\nFonction estPremier(n : Entier) : Booleen\nVariables\n  d : Entier\nDebut\n  Si n < 2 Alors\n    Retourner Faux\n  FinSi\n  Pour d De 2 A n - 1 Faire\n    Si n Mod d = 0 Alors\n      Retourner Faux\n    FinSi\n  FinPour\n  Retourner Vrai\nFinFonction\n\nVariables\n  n : Entier\nDebut\n  Ecrire(\"Entrez un entier :\")  Lire(n)\n  Si estPremier(n) Alors\n    Ecrire(n, \" est premier\")\n  Sinon\n    Ecrire(n, \" n'est pas premier\")\n  FinSi\nFin",
      "out": "Entrez un entier :\n29 est premier",
      "inp": [
       "29"
      ]
     },
     "id": "03-ex3"
    },
    {
     "title": "Fonction puissance",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Écrire une fonction <code>puissance(x, n)</code> qui calcule <code>x</code> à la puissance <code>n</code> (n entier positif) sans utiliser l'opérateur <code>**</code>. Le programme lit <code>x</code> et <code>n</code> et affiche le résultat."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On initialise <code>resultat = 1</code> puis on multiplie <code>resultat</code> par <code>x</code> exactement <code>n</code> fois avec une boucle <code>for</code>. La fonction retourne <code>resultat</code>."
       }
      ],
      "code": "def puissance(x, n):\n    resultat = 1\n    for i in range(n):\n        resultat = resultat * x\n    return resultat\n\nprint(\"x :\")\nx = float(input())\nprint(\"n :\")\nn = int(input())\n\nprint(puissance(x, n))",
      "label": "Python",
      "algo": "Algorithme TestPuissance\nFonction puissance(x : Reel, n : Entier) : Reel\nVariables\n  i : Entier\n  resultat : Reel\nDebut\n  resultat <- 1\n  Pour i De 1 A n Faire\n    resultat <- resultat * x\n  FinPour\n  Retourner resultat\nFinFonction\n\nVariables\n  x : Reel\n  n : Entier\nDebut\n  Ecrire(\"x :\")  Lire(x)\n  Ecrire(\"n :\")  Lire(n)\n  Ecrire(puissance(x, n))\nFin",
      "out": "x :\nn :\n1024.0",
      "inp": [
       "2",
       "10"
      ]
     },
     "id": "03-ex4"
    }
   ],
   "quiz": [
    {
     "q": "En Python, quel mot-clé permet de définir une fonction ou une procédure ?",
     "options": [
      "<code>function</code>",
      "<code>def</code>",
      "<code>proc</code>",
      "<code>return</code>"
     ],
     "a": 1,
     "why": "En Python, un sous-programme (fonction ou procédure) se définit avec <code>def nom(paramètres):</code>."
    },
    {
     "q": "Quelle est la différence essentielle entre une fonction et une procédure ?",
     "options": [
      "La fonction retourne une valeur, la procédure ne retourne rien",
      "La procédure ne peut pas avoir de paramètres",
      "La fonction ne peut pas afficher",
      "Il n'y a aucune différence"
     ],
     "a": 0,
     "why": "La fonction renvoie une valeur avec <code>return</code> ; la procédure exécute un traitement sans valeur de retour."
    },
    {
     "q": "Que fait l'instruction <code>return resultat</code> dans une fonction ?",
     "options": [
      "Elle affiche <code>resultat</code>",
      "Elle renvoie <code>resultat</code> à l'appelant et arrête la fonction",
      "Elle crée une variable globale",
      "Elle relance la fonction"
     ],
     "a": 1,
     "why": "<code>return</code> renvoie la valeur à l'appelant et termine immédiatement l'exécution de la fonction."
    },
    {
     "q": "Une variable créée dans le corps d'une fonction, sans mot-clé particulier, est :",
     "options": [
      "Globale, visible partout",
      "Locale, visible seulement dans cette fonction",
      "Un paramètre",
      "Une constante"
     ],
     "a": 1,
     "why": "Elle est locale : elle n'existe que pendant l'exécution de la fonction et disparaît à la fin de l'appel."
    },
    {
     "q": "On exécute : <code>def f(n): n = n + 10; return n</code> puis <code>a = 5; b = f(a)</code>. Que valent <code>a</code> et <code>b</code> ?",
     "options": [
      "<code>a = 15</code> et <code>b = 15</code>",
      "<code>a = 5</code> et <code>b = 15</code>",
      "<code>a = 5</code> et <code>b = 5</code>",
      "Erreur d'exécution"
     ],
     "a": 1,
     "why": "Le passage par valeur donne une copie de <code>a</code> au paramètre <code>n</code> : <code>a</code> reste 5, et <code>b</code> reçoit la valeur retournée 15."
    }
   ],
   "bac": [
    {
     "title": "Chiffres d'un entier (décomposition en sous-programmes)",
     "points": "4 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice d'entraînement rédigé pour ce site, au format de l'épreuve écrite.</i>"
      },
      {
       "t": "p",
       "html": "On veut écrire un programme qui étudie les chiffres d'un entier strictement positif <code>n</code>."
      },
      {
       "t": "p",
       "html": "<b>Travail demandé :</b>"
      },
      {
       "t": "ol",
       "items": [
        "Écrire une fonction <code>nb_chiffres(n)</code> qui retourne le nombre de chiffres de <code>n</code>.",
        "Écrire une fonction <code>somme_chiffres(n)</code> qui retourne la somme des chiffres de <code>n</code>.",
        "Écrire le programme principal qui lit un entier <code>n</code> strictement positif, puis affiche le nombre de chiffres, la somme des chiffres, et indique si <code>n</code> est divisible par 9 (rappel : un entier est divisible par 9 si la somme de ses chiffres est divisible par 9).",
        "Donner le résultat du programme pour <code>n = 4729</code>."
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "1) Fonction nb_chiffres"
      },
      {
       "t": "p",
       "html": "Tant que <code>n</code> est strictement positif, on compte un chiffre et on divise <code>n</code> par 10 (division entière). La fonction retourne le compteur. En algorithmique :"
      },
      {
       "t": "algo",
       "code": "Algorithme EtudeChiffres\nFonction nbChiffres(n : Entier) : Entier\nVariables\n  nb : Entier\nDebut\n  nb <- 0\n  TantQue n > 0 Faire\n    nb <- nb + 1\n    n <- n Div 10\n  FinTantQue\n  Retourner nb\nFinFonction\n\nFonction sommeChiffres(n : Entier) : Entier\nVariables\n  somme : Entier\nDebut\n  somme <- 0\n  TantQue n > 0 Faire\n    somme <- somme + n Mod 10\n    n <- n Div 10\n  FinTantQue\n  Retourner somme\nFinFonction\n\nVariables\n  n, s : Entier\nDebut\n  Ecrire(\"Entrez un entier positif :\")\n  Lire(n)\n  Ecrire(\"Nombre de chiffres : \", nbChiffres(n))\n  s <- sommeChiffres(n)\n  Ecrire(\"Somme des chiffres : \", s)\n  Si s Mod 9 = 0 Alors\n    Ecrire(n, \" est divisible par 9\")\n  Sinon\n    Ecrire(n, \" n'est pas divisible par 9\")\n  FinSi\nFin",
       "label": "Algorithme"
      },
      {
       "t": "h3",
       "html": "2) Fonction somme_chiffres"
      },
      {
       "t": "p",
       "html": "Même principe : à chaque passage, on ajoute le dernier chiffre (<code>n % 10</code>) à la somme, puis on supprime ce chiffre avec <code>n // 10</code>. Le paramètre <code>n</code> est modifié dans la fonction, mais c'est une copie : la variable de l'appelant ne change pas (passage par valeur)."
      },
      {
       "t": "h3",
       "html": "3) Programme principal et 4) résultat"
      },
      {
       "t": "code",
       "code": "def nb_chiffres(n):\n    nb = 0\n    while n > 0:\n        nb = nb + 1\n        n = n // 10\n    return nb\n\ndef somme_chiffres(n):\n    somme = 0\n    while n > 0:\n        somme = somme + n % 10\n        n = n // 10\n    return somme\n\nprint(\"Entrez un entier positif :\")\nn = int(input())\n\nprint(\"Nombre de chiffres :\", nb_chiffres(n))\ns = somme_chiffres(n)\nprint(\"Somme des chiffres :\", s)\n\nif s % 9 == 0:\n    print(n, \"est divisible par 9\")\nelse:\n    print(n, \"n'est pas divisible par 9\")",
       "label": "Python",
       "out": "Entrez un entier positif :\nNombre de chiffres : 4\nSomme des chiffres : 22\n4729 n'est pas divisible par 9",
       "inp": [
        "4729"
       ]
      },
      {
       "t": "p",
       "html": "Vérification pour <code>n = 4729</code> : 4 chiffres ; 4 + 7 + 2 + 9 = 22 ; 22 n'est pas divisible par 9, donc 4729 non plus."
      },
      {
       "t": "h3",
       "html": "Barème indicatif"
      },
      {
       "t": "table",
       "head": [
        "Question",
        "Points"
       ],
       "rows": [
        [
         "1) Fonction <code>nb_chiffres</code> (boucle, compteur, valeur retournée)",
         "1 pt"
        ],
        [
         "2) Fonction <code>somme_chiffres</code> (reste <code>% 10</code>, division <code>// 10</code>, retour)",
         "1,25 pt"
        ],
        [
         "3) Programme principal (saisie, appels, test de divisibilité)",
         "1,25 pt"
        ],
        [
         "4) Résultat correct pour 4729",
         "0,5 pt"
        ]
       ]
      }
     ]
    }
   ],
   "id": "03"
  },
  {
   "num": 4,
   "title": "Algorithmes de tri et de recherche",
   "subtitle": "Tri par sélection, tri à bulles, tri par insertion, recherche séquentielle et recherche dichotomique.",
   "tags": [
    "tri sélection",
    "tri à bulles",
    "tri insertion",
    "recherche séquentielle",
    "dichotomie",
    "complexité"
   ],
   "videos": [
    {
     "title": "Introduction aux algorithmes de tri.webm",
     "file": "Algo\\Algorithmes de Tri\\Introduction aux algorithmes de tri.webm"
    },
    {
     "title": "Principe et Algorithme de Tri par Insertion.webm",
     "file": "Algo\\Algorithmes de Tri\\Tri par Insertion\\Principe et Algorithme de Tri par Insertion.webm"
    },
    {
     "title": "Python de Tri par Insertion.webm",
     "file": "Algo\\Algorithmes de Tri\\Tri par Insertion\\Python de Tri par Insertion.webm"
    },
    {
     "title": "Principe et Algorithme de Tri par Sélection.webm",
     "file": "Algo\\Algorithmes de Tri\\Tri par Sélection\\Principe et Algorithme de Tri par Sélection.webm"
    },
    {
     "title": "Python de Tri par Sélection.webm",
     "file": "Algo\\Algorithmes de Tri\\Tri par Sélection\\Python de Tri par Sélection.webm"
    },
    {
     "title": "Principe et Algorithme de Tri à Bulles.webm",
     "file": "Algo\\Algorithmes de Tri\\Tri à Bulles\\Principe et Algorithme de Tri à Bulles.webm"
    },
    {
     "title": "Python de Tri à Bulles.webm",
     "file": "Algo\\Algorithmes de Tri\\Tri à Bulles\\Python de Tri à Bulles.webm"
    }
   ],
   "summary": [
    {
     "t": "p",
     "html": "<b>Trier</b> un tableau, c'est réordonner ses éléments (ordre croissant ou décroissant). <b>Rechercher</b> une valeur, c'est trouver sa position dans le tableau, ou déclarer qu'elle est absente."
    },
    {
     "t": "ul",
     "items": [
      "<b>Tri par sélection</b> : à chaque étape, on cherche le minimum de la partie non triée et on l'échange avec le premier élément de cette partie.",
      "<b>Tri à bulles</b> : on compare les éléments voisins et on les échange s'ils sont dans le mauvais ordre. Après chaque passage, le plus grand élément restant est à sa place, à la fin.",
      "<b>Tri par insertion</b> : on prend un élément et on l'insère à sa place dans la partie déjà triée (comme on range des cartes).",
      "<b>Recherche séquentielle</b> : on compare la valeur cherchée à chaque élément, du début à la fin. Elle marche sur un tableau <b>quelconque</b>.",
      "<b>Recherche dichotomique</b> : on compare la valeur au milieu du tableau, puis on continue dans la moitié gauche ou droite. Elle exige un tableau <b>trié</b>.",
      "<b>Complexité</b> (en mots simples) : le nombre de comparaisons mesure le temps. Un tri fait de l'ordre de <code>n²/2</code> comparaisons ; la recherche dichotomique fait environ <code>log2(n)</code> comparaisons."
     ]
    },
    {
     "t": "table",
     "head": [
      "Algorithme",
      "Idée",
      "Comparaisons (pire cas)",
      "Condition"
     ],
     "rows": [
      [
       "Tri par sélection",
       "chercher le minimum, puis l'échanger",
       "n(n-1)/2",
       "aucune"
      ],
      [
       "Tri à bulles",
       "échanger les voisins mal ordonnés",
       "n(n-1)/2",
       "aucune"
      ],
      [
       "Tri par insertion",
       "insérer l'élément dans la partie triée",
       "n(n-1)/2 au pire, proche de n si déjà trié",
       "aucune"
      ],
      [
       "Recherche séquentielle",
       "comparer un par un",
       "n",
       "aucune"
      ],
      [
       "Recherche dichotomique",
       "couper l'intervalle en deux",
       "log2(n) environ : 10 pour 1000 éléments",
       "tableau <b>trié</b>"
      ]
     ]
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac, on demande souvent la <b>trace</b> d'un tri (contenu du tableau après chaque passage) et le nombre de comparaisons. Pour la dichotomie, vérifie d'abord que le tableau est trié, et soigne les bornes <code>debut</code>, <code>fin</code>, <code>milieu</code>.",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "video",
     "title": "Introduction aux algorithmes de tri.webm",
     "file": "Algo\\Algorithmes de Tri\\Introduction aux algorithmes de tri.webm"
    },
    {
     "t": "h",
     "html": "1. Le principe d'un tri"
    },
    {
     "t": "video",
     "title": "Principe et Algorithme de Tri à Bulles.webm",
     "file": "Algo\\Algorithmes de Tri\\Tri à Bulles\\Principe et Algorithme de Tri à Bulles.webm"
    },
    {
     "t": "p",
     "html": "Trier un tableau <code>t</code> de <code>n</code> éléments par ordre croissant, c'est obtenir <code>t[0] &lt;= t[1] &lt;= ... &lt;= t[n-1]</code> (indices de 0 à n-1 en Python ; de 1 à n en algorithmique)."
    },
    {
     "t": "p",
     "html": "Tous les tris étudiés reposent sur deux opérations de base : la <b>comparaison</b> de deux éléments et l'<b>échange</b> de deux éléments. En algorithmique, l'échange utilise une variable temporaire. En Python, on peut écrire l'échange en une seule instruction."
    },
    {
     "t": "algo",
     "code": "temp <- t[i]\nt[i] <- t[imin]\nt[imin] <- temp",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "t = [14, 9, 17]\nimin = 1\nt[0], t[imin] = t[imin], t[0]     # echange de t[0] et t[imin]\nprint(t)",
     "label": "Python (échange)",
     "out": "[9, 14, 17]"
    },
    {
     "t": "p",
     "html": "Les tris étudiés se font <b>en place</b> : on modifie le tableau lui-même, sans créer de nouveau tableau."
    },
    {
     "t": "video",
     "title": "Principe et Algorithme de Tri par Sélection.webm",
     "file": "Algo\\Algorithmes de Tri\\Tri par Sélection\\Principe et Algorithme de Tri par Sélection.webm"
    },
    {
     "t": "video",
     "title": "Python de Tri par Sélection.webm",
     "file": "Algo\\Algorithmes de Tri\\Tri par Sélection\\Python de Tri par Sélection.webm"
    },
    {
     "t": "h",
     "html": "2. Le tri par sélection"
    },
    {
     "t": "p",
     "html": "À l'étape <code>i</code>, la partie <code>t[0..i-1]</code> est déjà triée. On cherche l'indice <code>imin</code> du plus petit élément parmi <code>t[i..n-1]</code>, puis on échange <code>t[i]</code> et <code>t[imin]</code>. Après <code>n - 1</code> étapes, le tableau est trié."
    },
    {
     "t": "algo",
     "code": "Algorithme TriSelection\nVariables\n  t : Tableau[1..5] De Reel\n  i, j, imin : Entier\n  temp : Reel\nDebut\n  t[1] <- 14   t[2] <- 9   t[3] <- 17   t[4] <- 11.5   t[5] <- 8\n  Pour i De 1 A 4 Faire\n    imin <- i\n    Pour j De i + 1 A 5 Faire\n      Si t[j] < t[imin] Alors\n        imin <- j\n      FinSi\n    FinPour\n    temp <- t[i]\n    t[i] <- t[imin]\n    t[imin] <- temp\n  FinPour\n  Pour i De 1 A 5 Faire\n    Ecrire(t[i], \" \")\n  FinPour\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def tri_selection(t):\n    n = len(t)\n    for i in range(n - 1):\n        imin = i\n        for j in range(i + 1, n):\n            if t[j] < t[imin]:\n                imin = j\n        t[i], t[imin] = t[imin], t[i]\n    return t\n\nnotes = [14, 9, 17, 11.5, 8]\nprint(tri_selection(notes))",
     "label": "Python",
     "out": "[8, 9, 11.5, 14, 17]"
    },
    {
     "t": "p",
     "html": "Trace sur <code>[14, 9, 17, 11.5, 8]</code> :"
    },
    {
     "t": "table",
     "head": [
      "Étape",
      "Minimum trouvé",
      "Tableau après l'échange"
     ],
     "rows": [
      [
       "i = 0",
       "<code>8</code> (indice 4)",
       "<code>[8, 9, 17, 11.5, 14]</code>"
      ],
      [
       "i = 1",
       "<code>9</code> (indice 1)",
       "<code>[8, 9, 17, 11.5, 14]</code>"
      ],
      [
       "i = 2",
       "<code>11.5</code> (indice 3)",
       "<code>[8, 9, 11.5, 17, 14]</code>"
      ],
      [
       "i = 3",
       "<code>14</code> (indice 4)",
       "<code>[8, 9, 11.5, 14, 17]</code>"
      ]
     ]
    },
    {
     "t": "video",
     "title": "Python de Tri à Bulles.webm",
     "file": "Algo\\Algorithmes de Tri\\Tri à Bulles\\Python de Tri à Bulles.webm"
    },
    {
     "t": "h",
     "html": "3. Le tri à bulles"
    },
    {
     "t": "p",
     "html": "On parcourt le tableau et on compare chaque paire de voisins <code>(t[j], t[j+1])</code>. S'ils sont dans le mauvais ordre, on les échange. Après le premier passage, le plus grand élément est à la dernière position ; après le deuxième, le deuxième plus grand est à l'avant-dernière position, et ainsi de suite. D'où le nom « bulles » : les grands éléments remontent vers la fin."
    },
    {
     "t": "algo",
     "code": "Algorithme TriBulles\nVariables\n  t : Tableau[1..5] De Reel\n  i, j : Entier\n  temp : Reel\nDebut\n  t[1] <- 14   t[2] <- 9   t[3] <- 17   t[4] <- 11.5   t[5] <- 8\n  Pour i De 1 A 4 Faire\n    Pour j De 1 A 5 - i Faire\n      Si t[j] > t[j + 1] Alors\n        temp <- t[j]\n        t[j] <- t[j + 1]\n        t[j + 1] <- temp\n      FinSi\n    FinPour\n  FinPour\n  Pour i De 1 A 5 Faire\n    Ecrire(t[i], \" \")\n  FinPour\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def tri_bulles(t):\n    n = len(t)\n    for i in range(n - 1):\n        for j in range(0, n - 1 - i):\n            if t[j] > t[j + 1]:\n                t[j], t[j + 1] = t[j + 1], t[j]\n    return t\n\nnotes = [14, 9, 17, 11.5, 8]\nprint(tri_bulles(notes))",
     "label": "Python",
     "out": "[8, 9, 11.5, 14, 17]"
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "Optimisation : si un passage ne fait aucun échange, le tableau est déjà trié et on peut arrêter. On ajoute un booléen <code>echange</code> (en algorithmique : <code>echange &lt;- Faux</code> … <code>Si Non echange Alors</code> arrêt) ou <code>break</code> en Python.",
     "title": "Astuce"
    },
    {
     "t": "video",
     "title": "Principe et Algorithme de Tri par Insertion.webm",
     "file": "Algo\\Algorithmes de Tri\\Tri par Insertion\\Principe et Algorithme de Tri par Insertion.webm"
    },
    {
     "t": "video",
     "title": "Python de Tri par Insertion.webm",
     "file": "Algo\\Algorithmes de Tri\\Tri par Insertion\\Python de Tri par Insertion.webm"
    },
    {
     "t": "h",
     "html": "4. Le tri par insertion"
    },
    {
     "t": "p",
     "html": "On considère que <code>t[0]</code> forme une partie triée. Pour chaque élément <code>x = t[i]</code> (de <code>i = 1</code> à <code>n - 1</code>), on décale vers la droite tous les éléments de la partie triée qui sont plus grands que <code>x</code>, puis on place <code>x</code> dans le trou."
    },
    {
     "t": "algo",
     "code": "Algorithme TriInsertion\nVariables\n  t : Tableau[1..5] De Reel\n  i, j : Entier\n  x : Reel\nDebut\n  t[1] <- 14   t[2] <- 9   t[3] <- 17   t[4] <- 11.5   t[5] <- 8\n  Pour i De 2 A 5 Faire\n    x <- t[i]\n    j <- i - 1\n    TantQue j >= 1 Et t[j] > x Faire\n      t[j + 1] <- t[j]\n      j <- j - 1\n    FinTantQue\n    t[j + 1] <- x\n  FinPour\n  Pour i De 1 A 5 Faire\n    Ecrire(t[i], \" \")\n  FinPour\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def tri_insertion(t):\n    for i in range(1, len(t)):\n        x = t[i]\n        j = i - 1\n        while j >= 0 and t[j] > x:\n            t[j + 1] = t[j]\n            j = j - 1\n        t[j + 1] = x\n    return t\n\nnotes = [14, 9, 17, 11.5, 8]\nprint(tri_insertion(notes))",
     "label": "Python",
     "out": "[8, 9, 11.5, 14, 17]"
    },
    {
     "t": "h",
     "html": "5. La recherche séquentielle"
    },
    {
     "t": "p",
     "html": "On parcourt le tableau depuis le début et on compare chaque élément à la valeur <code>x</code>. Dès que <code>t[i] = x</code>, on s'arrête et on retourne la position. Si on arrive à la fin sans trouver, on retourne <code>-1</code>. Elle fonctionne sur un tableau <b>non trié</b>."
    },
    {
     "t": "algo",
     "code": "Algorithme RechercheSequentielle\nVariables\n  t : Tableau[1..5] De Reel\n  x : Reel\n  i, pos : Entier\n  trouve : Booleen\nDebut\n  t[1] <- 14   t[2] <- 9   t[3] <- 17   t[4] <- 11.5   t[5] <- 8\n  x <- 17\n  i <- 1\n  trouve <- Faux\n  TantQue i <= 5 Et Non trouve Faire\n    Si t[i] = x Alors\n      trouve <- Vrai\n    Sinon\n      i <- i + 1\n    FinSi\n  FinTantQue\n  Si trouve Alors\n    pos <- i - 1        // indice Python (0 pour le premier element)\n  Sinon\n    pos <- -1\n  FinSi\n  Ecrire(\"Position : \", pos)\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def recherche_sequentielle(t, x):\n    for i in range(len(t)):\n        if t[i] == x:\n            return i\n    return -1\n\nnotes = [14, 9, 17, 11.5, 8]\nprint(recherche_sequentielle(notes, 17))\nprint(recherche_sequentielle(notes, 12))",
     "label": "Python",
     "out": "2\n-1"
    },
    {
     "t": "h",
     "html": "6. La recherche dichotomique (dans un tableau trié)"
    },
    {
     "t": "p",
     "html": "La recherche dichotomique ne fonctionne que si le tableau est <b>trié</b>. On regarde l'élément du milieu : s'il est égal à <code>x</code>, on a trouvé ; s'il est plus petit que <code>x</code>, <code>x</code> ne peut être que dans la moitié droite ; sinon, il ne peut être que dans la moitié gauche. À chaque étape, la zone de recherche est divisée par deux."
    },
    {
     "t": "algo",
     "code": "Algorithme RechercheDichotomique\nVariables\n  t : Tableau[1..5] De Reel\n  x : Reel\n  debut, fin, milieu, pos : Entier\n  trouve : Booleen\nDebut\n  t[1] <- 8   t[2] <- 9   t[3] <- 11.5   t[4] <- 14   t[5] <- 17\n  x <- 14\n  debut <- 1\n  fin <- 5\n  trouve <- Faux\n  pos <- -1\n  TantQue debut <= fin Et Non trouve Faire\n    milieu <- (debut + fin) Div 2\n    Si t[milieu] = x Alors\n      trouve <- Vrai\n      pos <- milieu - 1\n    Sinon Si t[milieu] < x Alors\n      debut <- milieu + 1\n    Sinon\n      fin <- milieu - 1\n    FinSi\n  FinTantQue\n  Ecrire(\"Position : \", pos)\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def recherche_dichotomique(t, x):\n    debut = 0\n    fin = len(t) - 1\n    while debut <= fin:\n        milieu = (debut + fin) // 2\n        if t[milieu] == x:\n            return milieu\n        elif t[milieu] < x:\n            debut = milieu + 1\n        else:\n            fin = milieu - 1\n    return -1\n\nnotes = [8, 9, 11.5, 14, 17]\nprint(recherche_dichotomique(notes, 14))\nprint(recherche_dichotomique(notes, 10))",
     "label": "Python",
     "out": "3\n-1"
    },
    {
     "t": "note",
     "kind": "warn",
     "html": "Sur un tableau non trié, la recherche dichotomique donne un résultat faux. Il faut d'abord trier le tableau, par exemple avec le tri par insertion si le tableau est presque trié.",
     "title": "Attention"
    },
    {
     "t": "h",
     "html": "7. Complexité : combien de comparaisons ?"
    },
    {
     "t": "p",
     "html": "Pour comparer deux algorithmes, on compte le nombre de comparaisons dans le pire cas, en fonction de la taille <code>n</code> du tableau."
    },
    {
     "t": "table",
     "head": [
      "Algorithme",
      "Comparaisons (pire cas)",
      "Pour n = 1000",
      "Remarque"
     ],
     "rows": [
      [
       "Tri par sélection",
       "n(n-1)/2",
       "environ 500 000",
       "toujours le même nombre, même si le tableau est trié"
      ],
      [
       "Tri à bulles",
       "n(n-1)/2",
       "environ 500 000",
       "peut s'arrêter tôt si aucun échange"
      ],
      [
       "Tri par insertion",
       "n(n-1)/2 au pire",
       "environ 500 000 si à l'envers, ~ 1000 si trié",
       "très bon sur un tableau presque trié"
      ],
      [
       "Recherche séquentielle",
       "n",
       "1000",
       "aucune condition"
      ],
      [
       "Recherche dichotomique",
       "log2(n) environ",
       "10",
       "tableau trié obligatoire"
      ]
     ]
    },
    {
     "t": "p",
     "html": "Un tri est donc <b>quadratique</b> (le nombre de comparaisons est proportionnel à <code>n²</code>) : quand la taille double, le travail est multiplié par 4 environ. La recherche dichotomique est beaucoup plus rapide : quand la taille double, il faut seulement une comparaison de plus."
    },
    {
     "t": "interactive",
     "kind": "sort-anim",
     "caption": "Animation : tri à bulles, insertion, sélection et Shell"
    },
    {
     "t": "interactive",
     "kind": "binary-search",
     "caption": "Animation : recherche dichotomique"
    }
   ],
   "exercises": [
    {
     "title": "Tri à bulles en ordre décroissant",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Écrire une fonction <code>tri_decroissant(t)</code> qui trie le tableau <code>t</code> par ordre décroissant avec la méthode du tri à bulles. Tester avec <code>[14, 9, 17, 11.5, 8]</code>."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "C'est le même tri à bulles, mais on échange quand l'élément de gauche est <b>plus petit</b> que celui de droite (<code>t[j] &lt; t[j + 1]</code>) : les petits éléments remontent vers la fin."
       }
      ],
      "code": "def tri_decroissant(t):\n    n = len(t)\n    for i in range(n - 1):\n        for j in range(0, n - 1 - i):\n            if t[j] < t[j + 1]:\n                t[j], t[j + 1] = t[j + 1], t[j]\n    return t\n\nnotes = [14, 9, 17, 11.5, 8]\nprint(tri_decroissant(notes))",
      "label": "Python",
      "algo": "Algorithme TriDecroissant\nVariables\n  t : Tableau[1..5] De Reel\n  i, j : Entier\n  temp : Reel\nDebut\n  t[1] <- 14   t[2] <- 9   t[3] <- 17   t[4] <- 11.5   t[5] <- 8\n  Pour i De 1 A 4 Faire\n    Pour j De 1 A 5 - i Faire\n      Si t[j] < t[j + 1] Alors\n        temp <- t[j]\n        t[j] <- t[j + 1]\n        t[j + 1] <- temp\n      FinSi\n    FinPour\n  FinPour\n  Pour i De 1 A 5 Faire\n    Ecrire(t[i], \" \")\n  FinPour\nFin",
      "out": "[17, 14, 11.5, 9, 8]"
     },
     "id": "04-ex1"
    },
    {
     "title": "Trier des élèves par note décroissante",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Un tableau contient 3 élèves décrits par un enregistrement <code>(nom, note)</code>. Trier ce tableau par note décroissante avec le tri par sélection, puis afficher le nom et la note de chaque élève."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On cherche le <b>maximum</b> de la partie non triée (<code>eleves[j][\"note\"] &gt; eleves[imax][\"note\"]</code>) et on l'échange avec la position <code>i</code>. En échangeant des enregistrements complets, le nom reste associé à sa note."
       }
      ],
      "code": "eleves = [\n    {\"nom\": \"Amine\", \"note\": 12.5},\n    {\"nom\": \"Sara\", \"note\": 15.0},\n    {\"nom\": \"Youssef\", \"note\": 9.5},\n]\n\nn = len(eleves)\nfor i in range(n - 1):\n    imax = i\n    for j in range(i + 1, n):\n        if eleves[j][\"note\"] > eleves[imax][\"note\"]:\n            imax = j\n    eleves[i], eleves[imax] = eleves[imax], eleves[i]\n\nfor e in eleves:\n    print(e[\"nom\"], \":\", e[\"note\"])",
      "label": "Python",
      "algo": "Algorithme TriEleves\nTypes\n  Eleve = Enregistrement\n    nom : Chaine\n    note : Reel\n  Fin\nVariables\n  eleves : Tableau[1..3] De Eleve\n  i, j, imax : Entier\n  temp : Eleve\nDebut\n  eleves[1].nom <- \"Amine\"    eleves[1].note <- 12.5\n  eleves[2].nom <- \"Sara\"     eleves[2].note <- 15.0\n  eleves[3].nom <- \"Youssef\"  eleves[3].note <- 9.5\n  Pour i De 1 A 2 Faire\n    imax <- i\n    Pour j De i + 1 A 3 Faire\n      Si eleves[j].note > eleves[imax].note Alors\n        imax <- j\n      FinSi\n    FinPour\n    temp <- eleves[i]\n    eleves[i] <- eleves[imax]\n    eleves[imax] <- temp\n  FinPour\n  Pour i De 1 A 3 Faire\n    Ecrire(eleves[i].nom, \" : \", eleves[i].note)\n  FinPour\nFin",
      "out": "Sara : 15.0\nAmine : 12.5\nYoussef : 9.5"
     },
     "id": "04-ex2"
    },
    {
     "title": "Toutes les occurrences d'une valeur",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Écrire un programme qui, pour un tableau et une valeur <code>x</code>, affiche chaque position (numérotée à partir de 1) où <code>x</code> apparaît, puis le nombre d'occurrences. Tester avec <code>t = [12, 8, 12, 15, 12, 9]</code> et <code>x = 12</code>."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On parcourt le tableau avec une boucle <code>Pour</code> et un test <code>t[i] = x</code>. Un compteur <code>nb</code> augmente à chaque fois. En Python, l'indice de la boucle commence à 0 : on affiche donc <code>i + 1</code> pour garder la numérotation de l'algorithme."
       }
      ],
      "code": "notes = [12, 8, 12, 15, 12, 9]\nx = 12\nnb = 0\n\nfor i in range(len(notes)):\n    if notes[i] == x:\n        nb = nb + 1\n        print(\"Position\", i + 1, \": occurrence\", nb)\n\nprint(\"Nombre d'occurrences :\", nb)",
      "label": "Python",
      "algo": "Algorithme Occurrences\nVariables\n  t : Tableau[1..6] De Entier\n  x, i, nb : Entier\nDebut\n  t[1] <- 12   t[2] <- 8   t[3] <- 12   t[4] <- 15   t[5] <- 12   t[6] <- 9\n  x <- 12\n  nb <- 0\n  Pour i De 1 A 6 Faire\n    Si t[i] = x Alors\n      nb <- nb + 1\n      Ecrire(\"Position \", i, \" : occurrence \", nb)\n    FinSi\n  FinPour\n  Ecrire(\"Nombre d'occurrences : \", nb)\nFin",
      "out": "Position 1 : occurrence 1\nPosition 3 : occurrence 2\nPosition 5 : occurrence 3\nNombre d'occurrences : 3"
     },
     "id": "04-ex3"
    },
    {
     "title": "Recherche dichotomique dans un tableau trié",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Écrire une fonction <code>recherche(t, x)</code> qui cherche <code>x</code> dans un tableau <b>trié</b> par la méthode dichotomique et retourne son indice, ou <code>-1</code> si <code>x</code> est absent. Tester avec <code>t = [3, 7, 11, 18, 25, 33, 40, 48]</code>, puis avec <code>x = 18</code> et <code>x = 41</code>."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On garde deux bornes <code>debut</code> et <code>fin</code> de la zone de recherche. Tant que <code>debut &lt;= fin</code>, on teste l'élément du milieu puis on déplace une borne. Si la zone devient vide, la valeur est absente. Attention : <code>debut + fin</code> est toujours pair ou impair ; <code>// 2</code> (ou <code>Div</code>) donne le milieu."
       }
      ],
      "code": "def recherche(t, x):\n    debut = 0\n    fin = len(t) - 1\n    while debut <= fin:\n        milieu = (debut + fin) // 2\n        if t[milieu] == x:\n            return milieu\n        elif t[milieu] < x:\n            debut = milieu + 1\n        else:\n            fin = milieu - 1\n    return -1\n\nt = [3, 7, 11, 18, 25, 33, 40, 48]\nprint(\"18 -> indice\", recherche(t, 18))\nprint(\"41 -> indice\", recherche(t, 41))",
      "label": "Python",
      "algo": "Algorithme RechercheDicho\nFonction recherche(t : Tableau[1..8] De Entier, x : Entier) : Entier\nVariables\n  debut, fin, milieu : Entier\nDebut\n  debut <- 1\n  fin <- 8\n  TantQue debut <= fin Faire\n    milieu <- (debut + fin) Div 2\n    Si t[milieu] = x Alors\n      Retourner milieu - 1\n    Sinon Si t[milieu] < x Alors\n      debut <- milieu + 1\n    Sinon\n      fin <- milieu - 1\n    FinSi\n  FinTantQue\n  Retourner -1\nFinFonction\n\nVariables\n  t : Tableau[1..8] De Entier\nDebut\n  t[1] <- 3   t[2] <- 7   t[3] <- 11   t[4] <- 18   t[5] <- 25   t[6] <- 33   t[7] <- 40   t[8] <- 48\n  Ecrire(\"18 -> indice \", recherche(t, 18))\n  Ecrire(\"41 -> indice \", recherche(t, 41))\nFin",
      "out": "18 -> indice 3\n41 -> indice -1"
     },
     "id": "04-ex4"
    }
   ],
   "quiz": [
    {
     "q": "Quel tri cherche le minimum de la partie non triée puis l'échange avec le premier élément de cette partie ?",
     "options": [
      "Le tri à bulles",
      "Le tri par sélection",
      "Le tri par insertion",
      "La recherche dichotomique"
     ],
     "a": 1,
     "why": "Le tri par sélection choisit (<code>imin</code>) le plus petit élément de la partie non triée et l'échange avec la position <code>i</code>."
    },
    {
     "q": "Après le premier passage du tri à bulles, où se trouve le plus grand élément du tableau ?",
     "options": [
      "Au début du tableau",
      "Au milieu du tableau",
      "À la dernière position",
      "Il reste à sa place d'origine"
     ],
     "a": 2,
     "why": "À chaque passage, le plus grand élément « remonte » jusqu'à la fin de la partie non triée : après le premier passage, il est à la dernière position."
    },
    {
     "q": "Pour appliquer la recherche dichotomique, le tableau doit être :",
     "options": [
      "Trié",
      "Vide",
      "De taille paire",
      "Rempli de nombres positifs"
     ],
     "a": 0,
     "why": "La dichotomie décide de continuer à gauche ou à droite en comparant avec l'élément du milieu : ce choix n'est correct que si le tableau est trié."
    },
    {
     "q": "Pour un tableau trié de 1000 éléments, la recherche dichotomique fait environ :",
     "options": [
      "1 comparaison",
      "10 comparaisons",
      "500 comparaisons",
      "1000 comparaisons"
     ],
     "a": 1,
     "why": "Chaque comparaison divise la taille par 2 : 1000 → 500 → 250 → … → 1, soit environ log2(1000) ≈ 10 comparaisons."
    },
    {
     "q": "Quelle est la complexité du tri par sélection en nombre de comparaisons ?",
     "options": [
      "n",
      "log2(n)",
      "n(n-1)/2",
      "n³"
     ],
     "a": 2,
     "why": "Le double parcours compare chaque paire <code>(i, j)</code> avec <code>j &gt; i</code> : il y a 1 + 2 + … + (n-1) = n(n-1)/2 comparaisons."
    }
   ],
   "bac": [
    {
     "title": "Tri à bulles et recherche dichotomique",
     "points": "4 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice d'entraînement rédigé pour ce site, au format de l'épreuve écrite.</i>"
      },
      {
       "t": "p",
       "html": "On dispose d'un tableau <code>T</code> de 6 entiers : <code>[23, 12, 35, 8, 19, 27]</code>."
      },
      {
       "t": "p",
       "html": "<b>Travail demandé :</b>"
      },
      {
       "t": "ol",
       "items": [
        "Écrire une procédure <code>tri_bulles(T)</code> qui trie le tableau <code>T</code> par ordre croissant.",
        "Écrire une fonction <code>recherche_dicho(T, x)</code> qui retourne l'indice (à partir de 0) de <code>x</code> dans le tableau trié <code>T</code>, ou <code>-1</code> si <code>x</code> est absent.",
        "Écrire le programme principal qui trie <code>T</code>, l'affiche, puis affiche l'indice de 19 et l'indice de 40.",
        "Donner le résultat du programme."
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "1) et 2) Algorithme complet"
      },
      {
       "t": "p",
       "html": "La procédure <code>triBulles</code> modifie le tableau reçu (en algorithmique comme en Python, un tableau passé à un sous-programme est modifiable). La fonction <code>rechercheDicho</code> retourne l'indice ou <code>-1</code> ; en algorithmique les indices commencent à 1, donc on retourne <code>milieu - 1</code> pour donner l'indice Python."
      },
      {
       "t": "algo",
       "code": "Algorithme TriEtRecherche\nProcedure triBulles(t : Tableau[1..6] De Entier, n : Entier)\nVariables\n  i, j : Entier\n  temp : Entier\nDebut\n  Pour i De 1 A n - 1 Faire\n    Pour j De 1 A n - i Faire\n      Si t[j] > t[j + 1] Alors\n        temp <- t[j]\n        t[j] <- t[j + 1]\n        t[j + 1] <- temp\n      FinSi\n    FinPour\n  FinPour\nFinProcedure\n\nFonction rechercheDicho(t : Tableau[1..6] De Entier, n : Entier, x : Entier) : Entier\nVariables\n  debut, fin, milieu : Entier\nDebut\n  debut <- 1\n  fin <- n\n  TantQue debut <= fin Faire\n    milieu <- (debut + fin) Div 2\n    Si t[milieu] = x Alors\n      Retourner milieu - 1\n    Sinon Si t[milieu] < x Alors\n      debut <- milieu + 1\n    Sinon\n      fin <- milieu - 1\n    FinSi\n  FinTantQue\n  Retourner -1\nFinFonction\n\nVariables\n  t : Tableau[1..6] De Entier\n  i : Entier\nDebut\n  t[1] <- 23   t[2] <- 12   t[3] <- 35   t[4] <- 8   t[5] <- 19   t[6] <- 27\n  triBulles(t, 6)\n  Ecrire(\"Tableau trie : \")\n  Pour i De 1 A 6 Faire\n    Ecrire(t[i], \" \")\n  FinPour\n  Ecrire(\"Indice de 19 : \", rechercheDicho(t, 6, 19))\n  Ecrire(\"Indice de 40 : \", rechercheDicho(t, 6, 40))\nFin",
       "label": "Algorithme"
      },
      {
       "t": "h3",
       "html": "3) Programme Python 3 et 4) résultat"
      },
      {
       "t": "code",
       "code": "def tri_bulles(t):\n    n = len(t)\n    for i in range(n - 1):\n        for j in range(0, n - 1 - i):\n            if t[j] > t[j + 1]:\n                t[j], t[j + 1] = t[j + 1], t[j]\n\ndef recherche_dicho(t, x):\n    debut = 0\n    fin = len(t) - 1\n    while debut <= fin:\n        milieu = (debut + fin) // 2\n        if t[milieu] == x:\n            return milieu\n        elif t[milieu] < x:\n            debut = milieu + 1\n        else:\n            fin = milieu - 1\n    return -1\n\nt = [23, 12, 35, 8, 19, 27]\ntri_bulles(t)\nprint(\"Tableau trie :\", t)\nprint(\"Indice de 19 :\", recherche_dicho(t, 19))\nprint(\"Indice de 40 :\", recherche_dicho(t, 40))",
       "label": "Python",
       "out": "Tableau trie : [8, 12, 19, 23, 27, 35]\nIndice de 19 : 2\nIndice de 40 : -1"
      },
      {
       "t": "p",
       "html": "Vérification : le tableau trié est <code>[8, 12, 19, 23, 27, 35]</code>. 19 est à l'indice 2 (troisième position). 40 est plus grand que tous les éléments : la recherche dichotomique réduit la zone jusqu'à ce qu'elle soit vide et retourne -1."
      },
      {
       "t": "h3",
       "html": "Barème indicatif"
      },
      {
       "t": "table",
       "head": [
        "Question",
        "Points"
       ],
       "rows": [
        [
         "1) Procédure <code>tri_bulles</code> (deux boucles, test, échange avec variable temporaire)",
         "1,5 pt"
        ],
        [
         "2) Fonction <code>recherche_dicho</code> (bornes, boucle, trois cas, retour -1)",
         "1,5 pt"
        ],
        [
         "3) Programme principal (appel, affichage)",
         "0,5 pt"
        ],
        [
         "4) Résultat correct",
         "0,5 pt"
        ]
       ]
      }
     ]
    }
   ],
   "id": "04"
  },
  {
   "num": 5,
   "title": "Algorithmes récurrents : la récursivité",
   "subtitle": "Une fonction qui s'appelle elle-même : cas de base, cas général, pile d'appels et comparaison avec l'itératif.",
   "tags": [
    "récursivité",
    "cas de base",
    "pile d'appels",
    "factorielle",
    "puissance",
    "binaire",
    "dichotomie"
   ],
   "videos": [
    {
     "title": "Présentation, exemple et Tournage à la main.webm",
     "file": "Algo\\La récursivité\\Présentation, exemple et Tournage à la main.webm"
    }
   ],
   "summary": [
    {
     "t": "p",
     "html": "Une <b>fonction récursive</b> est une fonction qui <b>s'appelle elle-même</b>. Pour qu'elle s'arrête, elle doit contenir :"
    },
    {
     "t": "ul",
     "items": [
      "un <b>cas de base</b> : la condition d'arrêt, qui donne directement le résultat sans nouvel appel ;",
      "un <b>cas général</b> : le résultat est exprimé avec un <b>appel à la fonction elle-même</b>, sur une donnée plus petite (plus proche du cas de base)."
     ]
    },
    {
     "t": "p",
     "html": "Chaque appel est placé sur la <b>pile d'appels</b> (comme une pile d'assiettes) : le dernier appel commencé est le premier à se terminer. Sans cas de base, les appels ne s'arrêtent jamais : Python lève l'erreur <code>RecursionError</code> (dépassement de la pile)."
    },
    {
     "t": "table",
     "head": [
      "Problème",
      "Cas de base",
      "Cas général (relation de récurrence)"
     ],
     "rows": [
      [
       "Factorielle",
       "<code>0! = 1</code> (ou <code>n &lt;= 1</code>)",
       "<code>n! = n × (n - 1)!</code>"
      ],
      [
       "Somme 1..n",
       "<code>S(0) = 0</code>",
       "<code>S(n) = n + S(n - 1)</code>"
      ],
      [
       "Puissance",
       "<code>x^0 = 1</code>",
       "<code>x^n = x × x^(n - 1)</code>"
      ],
      [
       "Conversion en binaire",
       "<code>n Div 2 = 0</code>",
       "appeler <code>binaire(n Div 2)</code>, puis écrire <code>n Mod 2</code>"
      ],
      [
       "Maximum d'un tableau",
       "<code>n = 1</code> → <code>t[0]</code>",
       "<code>max(max(t, n-1), t[n-1])</code>"
      ],
      [
       "Recherche dichotomique",
       "<code>debut &gt; fin</code> → <code>-1</code>",
       "s'appeler sur la moitié gauche ou droite"
      ]
     ]
    },
    {
     "t": "p",
     "html": "La version <b>récursive</b> est souvent plus courte et proche de la définition mathématique ; la version <b>itérative</b> (boucle) utilise moins de mémoire et ne risque pas de dépasser la pile."
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac, on demande de compléter une fonction récursive, d'écrire le <b>cas de base</b> et le <b>cas général</b>, puis de dérouler quelques appels. Vérifie que chaque appel se rapproche du cas de base.",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "h",
     "html": "1. Définition : une fonction qui s'appelle elle-même"
    },
    {
     "t": "p",
     "html": "La fonction <code>factorielle</code> calcule <code>n! = 1 × 2 × ... × n</code>. La définition mathématique est récursive : <code>n! = n × (n - 1)!</code> avec <code>0! = 1</code>. On la traduit directement en fonction récursive."
    },
    {
     "t": "algo",
     "code": "Algorithme TestFactorielle\nFonction factorielle(n : Entier) : Entier\nDebut\n  Si n <= 1 Alors\n    Retourner 1\n  Sinon\n    Retourner n * factorielle(n - 1)\n  FinSi\nFinFonction\n\nVariables\n  n : Entier\nDebut\n  Ecrire(\"n :\")\n  Lire(n)\n  Ecrire(\"Factorielle : \", factorielle(n))\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def factorielle(n):\n    if n <= 1:\n        return 1\n    else:\n        return n * factorielle(n - 1)\n\nprint(factorielle(5))\nprint(factorielle(0))",
     "label": "Python",
     "out": "120\n1"
    },
    {
     "t": "note",
     "kind": "def",
     "html": "Un algorithme est <b>récursif</b> quand il fait appel à lui-même. En algorithmique, on l'écrit avec <code>Fonction nom(paramètres) : Type … Retourner … FinFonction</code>, comme en Python avec <code>def</code> et <code>return</code>.",
     "title": "Définition"
    },
    {
     "t": "ul",
     "items": [
      "<b>Cas de base</b> : <code>n &lt;= 1</code> → on retourne 1 sans nouvel appel. C'est l'arrêt.",
      "<b>Cas général</b> : <code>n &gt; 1</code> → on retourne <code>n * factorielle(n - 1)</code>. L'argument diminue : on se rapproche du cas de base."
     ]
    },
    {
     "t": "h",
     "html": "2. La pile d'appels"
    },
    {
     "t": "p",
     "html": "Quand <code>factorielle(4)</code> s'exécute, les appels s'empilent : 4 attend le résultat de 3, qui attend 2, qui attend 1. Le cas de base <code>factorielle(1)</code> retourne 1 ; puis la pile se vide dans l'ordre inverse : 2 × 1 = 2, 3 × 2 = 6, 4 × 6 = 24. On affiche ici chaque appel et chaque retour pour voir la pile fonctionner."
    },
    {
     "t": "algo",
     "code": "Algorithme TraceFactorielle\nFonction factorielle(n : Entier) : Entier\nVariables\n  resultat : Entier\nDebut\n  Ecrire(\"appel factorielle(\", n, \")\")\n  Si n <= 1 Alors\n    Retourner 1\n  Sinon\n    resultat <- n * factorielle(n - 1)\n    Ecrire(\"retour : \", n, \" -> \", resultat)\n    Retourner resultat\n  FinSi\nFinFonction\n\nDebut\n  Ecrire(\"Resultat : \", factorielle(4))\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def factorielle(n):\n    print(\"appel factorielle(\", n, \")\")\n    if n <= 1:\n        return 1\n    resultat = n * factorielle(n - 1)\n    print(\"retour :\", n, \"->\", resultat)\n    return resultat\n\nprint(\"Résultat :\", factorielle(4))",
     "label": "Python",
     "out": "appel factorielle( 4 )\nappel factorielle( 3 )\nappel factorielle( 2 )\nappel factorielle( 1 )\nretour : 2 -> 2\nretour : 3 -> 6\nretour : 4 -> 24\nRésultat : 24"
    },
    {
     "t": "video",
     "title": "Présentation, exemple et Tournage à la main.webm",
     "file": "Algo\\La récursivité\\Présentation, exemple et Tournage à la main.webm"
    },
    {
     "t": "h",
     "html": "3. Autres exemples : somme et puissance"
    },
    {
     "t": "p",
     "html": "<b>Somme</b> des entiers de 1 à n : cas de base <code>somme(0) = 0</code>, cas général <code>somme(n) = n + somme(n - 1)</code>."
    },
    {
     "t": "algo",
     "code": "Algorithme RecSomme\nFonction somme(n : Entier) : Entier\nDebut\n  Si n = 0 Alors\n    Retourner 0\n  Sinon\n    Retourner n + somme(n - 1)\n  FinSi\nFinFonction\n\nDebut\n  Ecrire(somme(10))\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def somme(n):\n    if n == 0:\n        return 0\n    else:\n        return n + somme(n - 1)\n\nprint(somme(10))",
     "label": "Python",
     "out": "55"
    },
    {
     "t": "p",
     "html": "<b>Puissance</b> : cas de base <code>puissance(x, 0) = 1</code>, cas général <code>puissance(x, n) = x × puissance(x, n - 1)</code>. Le premier paramètre <code>x</code> ne change pas ; c'est <code>n</code> qui diminue."
    },
    {
     "t": "algo",
     "code": "Algorithme RecPuissance\nFonction puissance(x : Reel, n : Entier) : Reel\nDebut\n  Si n = 0 Alors\n    Retourner 1\n  Sinon\n    Retourner x * puissance(x, n - 1)\n  FinSi\nFinFonction\n\nDebut\n  Ecrire(puissance(2, 10))\n  Ecrire(puissance(2.5, 3))\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def puissance(x, n):\n    if n == 0:\n        return 1\n    else:\n        return x * puissance(x, n - 1)\n\nprint(puissance(2, 10))\nprint(puissance(2.5, 3))",
     "label": "Python",
     "out": "1024\n15.625"
    },
    {
     "t": "h",
     "html": "4. Conversion : base 10 vers base 2"
    },
    {
     "t": "p",
     "html": "Pour écrire <code>n</code> en binaire, on écrit d'abord le binaire de <code>n Div 2</code> (la partie gauche), puis le bit <code>n Mod 2</code> à droite. On s'arrête quand <code>n Div 2 = 0</code>. Exemple : 13 → 6 → 3 → 1, puis les bits s'affichent en remontant : <code>1 1 0 1</code>."
    },
    {
     "t": "algo",
     "code": "Algorithme ConversionBinaire\nProcedure binaire(n : Entier)\nDebut\n  Si n Div 2 <> 0 Alors\n    binaire(n Div 2)\n  FinSi\n  Ecrire(n Mod 2)\nFinProcedure\n\nDebut\n  binaire(13)\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def binaire(n):\n    if n // 2 != 0:\n        binaire(n // 2)\n    print(n % 2, end=\"\")\n\nbinaire(13)\nprint()",
     "label": "Python",
     "out": "1101"
    },
    {
     "t": "note",
     "kind": "info",
     "html": "La procédure <code>binaire</code> est récursive mais ne retourne rien : elle affiche. En algorithmique, chaque <code>Ecrire</code> passe à la ligne ; en Python, <code>end=\"\"</code> garde les bits sur la même ligne."
    },
    {
     "t": "h",
     "html": "5. Récursivité et tableaux"
    },
    {
     "t": "p",
     "html": "<b>Plus grand élément</b> d'un tableau de <code>n</code> éléments : le maximum des <code>n</code> premiers éléments est le plus grand entre le maximum des <code>n - 1</code> premiers et le dernier élément <code>t[n-1]</code>. Cas de base : un seul élément."
    },
    {
     "t": "algo",
     "code": "Algorithme RecMaximum\nFonction maximum(t : Tableau[1..5] De Reel, n : Entier) : Reel\nVariables\n  m : Reel\nDebut\n  Si n = 1 Alors\n    Retourner t[1]\n  FinSi\n  m <- maximum(t, n - 1)\n  Si t[n] > m Alors\n    Retourner t[n]\n  FinSi\n  Retourner m\nFinFonction\n\nVariables\n  notes : Tableau[1..5] De Reel\nDebut\n  notes[1] <- 14   notes[2] <- 9   notes[3] <- 17   notes[4] <- 11.5   notes[5] <- 8\n  Ecrire(maximum(notes, 5))\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def maximum(t, n):\n    if n == 1:\n        return t[0]\n    m = maximum(t, n - 1)\n    if t[n - 1] > m:\n        return t[n - 1]\n    return m\n\nnotes = [14, 9, 17, 11.5, 8]\nprint(maximum(notes, len(notes)))",
     "label": "Python",
     "out": "17"
    },
    {
     "t": "h",
     "html": "6. Recherche dichotomique récursive"
    },
    {
     "t": "p",
     "html": "La recherche dichotomique se prête bien à la récursivité : si l'élément du milieu n'est pas <code>x</code>, on recommence la même recherche sur la moitié gauche ou sur la moitié droite. Le cas de base est une zone de recherche vide (<code>debut &gt; fin</code> → <code>-1</code>)."
    },
    {
     "t": "algo",
     "code": "Algorithme RecDichotomie\nFonction dichotomie(t : Tableau[1..5] De Reel, x : Reel, debut : Entier, fin : Entier) : Entier\nVariables\n  milieu : Entier\nDebut\n  Si debut > fin Alors\n    Retourner -1\n  FinSi\n  milieu <- (debut + fin) Div 2\n  Si t[milieu] = x Alors\n    Retourner milieu - 1\n  Sinon Si t[milieu] < x Alors\n    Retourner dichotomie(t, x, milieu + 1, fin)\n  Sinon\n    Retourner dichotomie(t, x, debut, milieu - 1)\n  FinSi\nFinFonction\n\nVariables\n  notes : Tableau[1..5] De Reel\nDebut\n  notes[1] <- 8   notes[2] <- 9   notes[3] <- 11.5   notes[4] <- 14   notes[5] <- 17\n  Ecrire(dichotomie(notes, 14, 1, 5))\n  Ecrire(dichotomie(notes, 10, 1, 5))\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def dichotomie(t, x, debut, fin):\n    if debut > fin:\n        return -1\n    milieu = (debut + fin) // 2\n    if t[milieu] == x:\n        return milieu\n    elif t[milieu] < x:\n        return dichotomie(t, x, milieu + 1, fin)\n    else:\n        return dichotomie(t, x, debut, milieu - 1)\n\nnotes = [8, 9, 11.5, 14, 17]\nprint(dichotomie(notes, 14, 0, len(notes) - 1))\nprint(dichotomie(notes, 10, 0, len(notes) - 1))",
     "label": "Python",
     "out": "3\n-1"
    },
    {
     "t": "note",
     "kind": "warn",
     "html": "La recherche dichotomique récursive exige toujours un tableau <b>trié</b>. Ici, le tableau est passé en paramètre avec les bornes <code>debut</code> et <code>fin</code> : chaque appel travaille sur une zone plus petite.",
     "title": "Attention"
    },
    {
     "t": "h",
     "html": "7. Récursif ou itératif : comparaison"
    },
    {
     "t": "p",
     "html": "Un même calcul peut s'écrire avec une boucle (version <b>itérative</b>) ou avec la récursivité. Voici les deux versions de la factorielle :"
    },
    {
     "t": "algo",
     "code": "Algorithme Comparaison\nFonction factorielleIterative(n : Entier) : Entier\nVariables\n  i, resultat : Entier\nDebut\n  resultat <- 1\n  Pour i De 2 A n Faire\n    resultat <- resultat * i\n  FinPour\n  Retourner resultat\nFinFonction\n\nFonction factorielleRecursive(n : Entier) : Entier\nDebut\n  Si n <= 1 Alors\n    Retourner 1\n  FinSi\n  Retourner n * factorielleRecursive(n - 1)\nFinFonction\n\nDebut\n  Ecrire(factorielleIterative(6), \" \", factorielleRecursive(6))\n  Ecrire(factorielleIterative(10), \" \", factorielleRecursive(10))\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def factorielle_iterative(n):\n    resultat = 1\n    for i in range(2, n + 1):\n        resultat = resultat * i\n    return resultat\n\ndef factorielle_recursive(n):\n    if n <= 1:\n        return 1\n    return n * factorielle_recursive(n - 1)\n\nprint(factorielle_iterative(6), factorielle_recursive(6))\nprint(factorielle_iterative(10), factorielle_recursive(10))",
     "label": "Python",
     "out": "720 720\n3628800 3628800"
    },
    {
     "t": "table",
     "head": [
      "Critère",
      "Version itérative (boucle)",
      "Version récursive"
     ],
     "rows": [
      [
       "Écriture",
       "boucle <code>Pour</code> ou <code>TantQue</code>",
       "la fonction s'appelle elle-même"
      ],
      [
       "Longueur du code",
       "souvent plus longue",
       "courte, proche de la formule mathématique"
      ],
      [
       "Mémoire",
       "quelques variables",
       "une case de la pile par appel"
      ],
      [
       "Risque",
       "boucle infinie si la condition ne change pas",
       "dépassement de pile si le cas de base manque ou si n est très grand"
      ],
      [
       "Résultat",
       "identique",
       "identique"
      ]
     ]
    },
    {
     "t": "interactive",
     "kind": "recursion-stack",
     "caption": "Animation : pile d'appels récursifs"
    }
   ],
   "exercises": [
    {
     "title": "Somme des chiffres (récursive)",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Écrire une fonction <b>récursive</b> <code>somme_chiffres(n)</code> qui retourne la somme des chiffres d'un entier positif <code>n</code>. Tester avec <code>n = 4729</code>."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "Cas de base : <code>n = 0</code> → retourne 0. Cas général : le dernier chiffre (<code>n % 10</code>) plus la somme des chiffres du reste (<code>n // 10</code>). Le nombre de chiffres diminue à chaque appel."
       }
      ],
      "code": "def somme_chiffres(n):\n    if n == 0:\n        return 0\n    return n % 10 + somme_chiffres(n // 10)\n\nprint(somme_chiffres(4729))",
      "label": "Python",
      "algo": "Algorithme RecSommeChiffres\nFonction sommeChiffres(n : Entier) : Entier\nDebut\n  Si n = 0 Alors\n    Retourner 0\n  FinSi\n  Retourner n Mod 10 + sommeChiffres(n Div 10)\nFinFonction\n\nDebut\n  Ecrire(sommeChiffres(4729))\nFin",
      "out": "22"
     },
     "id": "05-ex1"
    },
    {
     "title": "PGCD par l'algorithme d'Euclide (récursif)",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Écrire une fonction <b>récursive</b> <code>pgcd(a, b)</code> qui retourne le plus grand commun diviseur de deux entiers positifs <code>a</code> et <code>b</code>, avec l'algorithme d'Euclide : <code>pgcd(a, b) = pgcd(b, a % b)</code>. Tester avec (48, 18) puis (17, 5)."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "Cas de base : <code>b = 0</code> → le pgcd est <code>a</code>. Cas général : on rappelle <code>pgcd</code> avec <code>(b, a % b)</code>. Le reste est strictement plus petit que <code>b</code>, donc les appels s'arrêtent."
       }
      ],
      "code": "def pgcd(a, b):\n    if b == 0:\n        return a\n    return pgcd(b, a % b)\n\nprint(pgcd(48, 18))\nprint(pgcd(17, 5))",
      "label": "Python",
      "algo": "Algorithme RecPGCD\nFonction pgcd(a : Entier, b : Entier) : Entier\nDebut\n  Si b = 0 Alors\n    Retourner a\n  FinSi\n  Retourner pgcd(b, a Mod b)\nFinFonction\n\nDebut\n  Ecrire(pgcd(48, 18))\n  Ecrire(pgcd(17, 5))\nFin",
      "out": "6\n1"
     },
     "id": "05-ex2"
    },
    {
     "title": "Somme des éléments d'un tableau (récursive)",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Écrire une fonction <b>récursive</b> <code>somme_tableau(t, n)</code> qui retourne la somme des <code>n</code> premiers éléments du tableau <code>t</code>. Tester avec <code>notes = [14, 9, 17, 11.5, 8]</code>."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "Cas de base : <code>n = 0</code> → somme 0. Cas général : le dernier élément des <code>n</code> premiers (<code>t[n - 1]</code>) plus la somme des <code>n - 1</code> premiers. Le tableau ne change pas, seul <code>n</code> diminue."
       }
      ],
      "code": "def somme_tableau(t, n):\n    if n == 0:\n        return 0\n    return t[n - 1] + somme_tableau(t, n - 1)\n\nnotes = [14, 9, 17, 11.5, 8]\nprint(\"Somme :\", somme_tableau(notes, len(notes)))",
      "label": "Python",
      "algo": "Algorithme RecSommeTableau\nFonction sommeTableau(t : Tableau[1..5] De Reel, n : Entier) : Reel\nDebut\n  Si n = 0 Alors\n    Retourner 0\n  FinSi\n  Retourner t[n] + sommeTableau(t, n - 1)\nFinFonction\n\nVariables\n  notes : Tableau[1..5] De Reel\nDebut\n  notes[1] <- 14   notes[2] <- 9   notes[3] <- 17   notes[4] <- 11.5   notes[5] <- 8\n  Ecrire(\"Somme : \", sommeTableau(notes, 5))\nFin",
      "out": "Somme : 59.5"
     },
     "id": "05-ex3"
    },
    {
     "title": "Conversion en base b (récursive)",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Écrire une fonction <b>récursive</b> <code>conv_base(n, b)</code> qui retourne, sous forme de chaîne de caractères, l'écriture de l'entier <code>n</code> en base <code>b</code> (avec <code>2 &lt;= b &lt;= 9</code>). Tester : 13 en base 2, 45 en base 8, 10 en base 2."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "Cas de base : si <code>n &lt; b</code>, le nombre s'écrit avec un seul chiffre : on retourne <code>str(n)</code>. Cas général : on retourne <code>conv_base(n // b, b)</code> (les chiffres de gauche) suivi de <code>str(n % b)</code> (le dernier chiffre)."
       }
      ],
      "code": "def conv_base(n, b):\n    if n < b:\n        return str(n)\n    return conv_base(n // b, b) + str(n % b)\n\nprint(conv_base(13, 2))\nprint(conv_base(45, 8))\nprint(conv_base(10, 2))",
      "label": "Python",
      "algo": "Algorithme RecBase\nFonction convBase(n : Entier, b : Entier) : Chaine\nDebut\n  Si n < b Alors\n    Retourner ConvChaine(n)\n  FinSi\n  Retourner convBase(n Div b, b) + ConvChaine(n Mod b)\nFinFonction\n\nDebut\n  Ecrire(convBase(13, 2))\n  Ecrire(convBase(45, 8))\n  Ecrire(convBase(10, 2))\nFin",
      "out": "1101\n55\n1010"
     },
     "id": "05-ex4"
    }
   ],
   "quiz": [
    {
     "q": "Qu'est-ce qu'une fonction récursive ?",
     "options": [
      "Une fonction qui appelle une autre fonction",
      "Une fonction qui s'appelle elle-même",
      "Une fonction sans paramètre",
      "Une fonction qui ne retourne rien"
     ],
     "a": 1,
     "why": "Une fonction récursive contient, dans son corps, un appel à elle-même sur une donnée plus petite."
    },
    {
     "q": "À quoi sert le cas de base dans une fonction récursive ?",
     "options": [
      "À accélérer le programme",
      "À arrêter les appels récursifs",
      "À afficher le résultat",
      "À déclarer les variables"
     ],
     "a": 1,
     "why": "Le cas de base donne directement le résultat sans nouvel appel : c'est la condition d'arrêt de la récursivité."
    },
    {
     "q": "Avec la fonction <code>factorielle(n)</code> du cours, que vaut <code>factorielle(4)</code> ?",
     "options": [
      "<code>12</code>",
      "<code>16</code>",
      "<code>24</code>",
      "<code>120</code>"
     ],
     "a": 2,
     "why": "factorielle(4) = 4 × factorielle(3) = 4 × 3 × 2 × 1 = 24."
    },
    {
     "q": "Que se passe-t-il si une fonction récursive n'a pas de cas de base (ou un cas de base jamais atteint) ?",
     "options": [
      "Le programme donne 0",
      "Les appels s'arrêtent à 10",
      "Les appels ne s'arrêtent pas et Python lève une erreur de récursion",
      "Python corrige la fonction automatiquement"
     ],
     "a": 2,
     "why": "Chaque appel crée une nouvelle case dans la pile d'appels : sans arrêt, la pile est dépassée et Python lève <code>RecursionError</code>."
    },
    {
     "q": "La procédure <code>binaire(n)</code> appelle <code>binaire(n // 2)</code> puis affiche <code>n % 2</code>. Que vaut <code>binaire(13)</code> ?",
     "options": [
      "<code>1011</code>",
      "<code>1101</code>",
      "<code>1110</code>",
      "<code>31</code>"
     ],
     "a": 1,
     "why": "13 → 6 → 3 → 1 : le cas de base est 1, qui affiche 1 ; puis les retours affichent 3 % 2 = 1, 6 % 2 = 0, 13 % 2 = 1, soit 1101."
    }
   ],
   "bac": [
    {
     "title": "Palindrome (fonction récursive)",
     "points": "4 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice d'entraînement rédigé pour ce site, au format de l'épreuve écrite.</i>"
      },
      {
       "t": "p",
       "html": "Un mot est un <b>palindrome</b> s'il se lit de la même façon dans les deux sens (par exemple « radar », « kayak », « elle »)."
      },
      {
       "t": "p",
       "html": "<b>Travail demandé :</b>"
      },
      {
       "t": "ol",
       "items": [
        "Écrire une fonction <b>récursive</b> <code>palindrome(ch)</code> qui retourne <code>Vrai</code> si la chaîne <code>ch</code> est un palindrome et <code>Faux</code> sinon. On donnera le cas de base et le cas général.",
        "Traduire la fonction en Python 3.",
        "Écrire un programme qui affiche, pour chaque mot de la liste <code>[\"radar\", \"kayak\", \"bac\", \"elle\"]</code>, le mot et le résultat.",
        "Dérouler les appels de <code>palindrome(\"radar\")</code>."
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "1) Cas de base, cas général et algorithme"
      },
      {
       "t": "ul",
       "items": [
        "<b>Cas de base</b> : une chaîne de longueur 0 ou 1 est un palindrome → <code>Retourner Vrai</code>.",
        "<b>Cas d'arrêt immédiat</b> : si le premier et le dernier caractère sont différents, ce n'est pas un palindrome → <code>Retourner Faux</code>.",
        "<b>Cas général</b> : le premier et le dernier caractère sont égaux ; le mot est un palindrome si la chaîne <b>privée de ses deux extrémités</b> est un palindrome → appel récursif sur une chaîne plus courte de 2 caractères."
       ]
      },
      {
       "t": "p",
       "html": "En algorithmique, <code>ch[1]</code> est le premier caractère, <code>ch[Longueur(ch)]</code> le dernier, et <code>SousChaine(ch, 2, Longueur(ch) - 2)</code> enlève les deux extrémités."
      },
      {
       "t": "algo",
       "code": "Algorithme TestPalindrome\nFonction palindrome(ch : Chaine) : Booleen\nVariables\n  n : Entier\nDebut\n  n <- Longueur(ch)\n  Si n <= 1 Alors\n    Retourner Vrai\n  FinSi\n  Si ch[1] <> ch[n] Alors\n    Retourner Faux\n  FinSi\n  Retourner palindrome(SousChaine(ch, 2, n - 2))\nFinFonction\n\nVariables\n  mots : Tableau[1..4] De Chaine\n  i : Entier\nDebut\n  mots[1] <- \"radar\"   mots[2] <- \"kayak\"   mots[3] <- \"bac\"   mots[4] <- \"elle\"\n  Pour i De 1 A 4 Faire\n    Ecrire(mots[i], \" : \", palindrome(mots[i]))\n  FinPour\nFin",
       "label": "Algorithme"
      },
      {
       "t": "h3",
       "html": "2) Programme Python 3 et 3) résultat"
      },
      {
       "t": "code",
       "code": "def palindrome(ch):\n    if len(ch) <= 1:\n        return True\n    if ch[0] != ch[-1]:\n        return False\n    return palindrome(ch[1:-1])\n\nfor mot in [\"radar\", \"kayak\", \"bac\", \"elle\"]:\n    print(mot, \":\", palindrome(mot))",
       "label": "Python",
       "out": "radar : True\nkayak : True\nbac : False\nelle : True"
      },
      {
       "t": "p",
       "html": "En Python, <code>ch[0]</code> est le premier caractère, <code>ch[-1]</code> le dernier, et <code>ch[1:-1]</code> est la chaîne privée de ses deux extrémités."
      },
      {
       "t": "h3",
       "html": "4) Déroulement de palindrome(\"radar\")"
      },
      {
       "t": "table",
       "head": [
        "Appel",
        "Premier / dernier",
        "Résultat"
       ],
       "rows": [
        [
         "<code>palindrome(\"radar\")</code>",
         "r = r",
         "appelle <code>palindrome(\"ada\")</code>"
        ],
        [
         "<code>palindrome(\"ada\")</code>",
         "a = a",
         "appelle <code>palindrome(\"d\")</code>"
        ],
        [
         "<code>palindrome(\"d\")</code>",
         "longueur 1",
         "cas de base → <code>True</code>"
        ],
        [
         "retour à \"ada\", puis à \"radar\"",
         "",
         "<code>True</code>"
        ]
       ]
      },
      {
       "t": "h3",
       "html": "Barème indicatif"
      },
      {
       "t": "table",
       "head": [
        "Question",
        "Points"
       ],
       "rows": [
        [
         "1) Cas de base + cas général corrects, algorithme récursif",
         "1,75 pt"
        ],
        [
         "2) Traduction Python fidèle (indices, découpage <code>ch[1:-1]</code>)",
         "1,25 pt"
        ],
        [
         "3) Programme et résultat juste pour les 4 mots",
         "0,5 pt"
        ],
        [
         "4) Déroulement clair des appels",
         "0,5 pt"
        ]
       ]
      }
     ]
    }
   ],
   "id": "05"
  },
  {
   "num": 6,
   "title": "Algorithmes arithmétiques",
   "subtitle": "Diviseurs, nombres premiers, PGCD, PPCM, décomposition en facteurs premiers, conversions de base, chiffres, nombres parfaits et chiffrement de César.",
   "tags": [
    "diviseurs",
    "premier",
    "PGCD",
    "PPCM",
    "facteurs premiers",
    "bases",
    "parfait",
    "César"
   ],
   "summary": [
    {
     "t": "p",
     "html": "Les <b>algorithmes arithmétiques</b> travaillent sur les entiers. Ils utilisent surtout deux opérateurs : la division entière <code>//</code> (<code>Div</code> en algorithmique) et le reste <code>%</code> (<code>Mod</code>)."
    },
    {
     "t": "ul",
     "items": [
      "<b>Diviseurs</b> : <code>d</code> divise <code>n</code> si <code>n % d == 0</code>. Un entier <code>n &gt;= 2</code> est <b>premier</b> s'il a exactement deux diviseurs : 1 et lui-même.",
      "<b>PGCD</b> (algorithme d'Euclide) : <code>pgcd(a, b) = pgcd(b, a % b)</code> jusqu'à <code>b = 0</code> ; le PGCD est alors <code>a</code>.",
      "<b>PPCM</b> : <code>ppcm(a, b) = (a × b) // pgcd(a, b)</code>.",
      "<b>Décomposition en facteurs premiers</b> : on divise <code>n</code> par <code>d = 2, 3, 4, …</code> tant que <code>d</code> divise <code>n</code> ; sinon on passe au <code>d</code> suivant. Exemple : 360 = 2 × 2 × 2 × 3 × 3 × 5.",
      "<b>Conversion de base</b> : base 10 → base b : on garde les restes <code>n % b</code> puis on divise par <code>b</code> ; les restes lus à l'envers donnent l'écriture. Base b → base 10 : <code>valeur = valeur × b + chiffre</code>.",
      "<b>Chiffres d'un entier</b> : le dernier chiffre est <code>n % 10</code>, on le supprime avec <code>n // 10</code>.",
      "<b>Nombre parfait</b> : égal à la somme de ses diviseurs propres (exemple : 28 = 1 + 2 + 4 + 7 + 14). <b>Palindrome numérique</b> : égal à son nombre inversé (exemple : 12321).",
      "<b>Chiffrement de César</b> : chaque lettre de A à Z est décalée de <code>k</code> rangs : <code>chr((ord(c) - 65 + k) % 26 + 65)</code>."
     ]
    },
    {
     "t": "table",
     "head": [
      "Objet",
      "Formule ou méthode",
      "Exemple"
     ],
     "rows": [
      [
       "PGCD (Euclide)",
       "<code>pgcd(a, b) = pgcd(b, a Mod b)</code>, arrêt quand <code>b = 0</code>",
       "pgcd(48, 18) = 6"
      ],
      [
       "PPCM",
       "<code>ppcm(a, b) = a × b Div pgcd(a, b)</code>",
       "ppcm(4, 6) = 12"
      ],
      [
       "Nombre premier",
       "exactement 2 diviseurs (1 et n)",
       "29 est premier, 51 ne l'est pas"
      ],
      [
       "Base 10 → base b",
       "restes de <code>n Mod b</code> lus à l'envers",
       "13₁₀ = 1101₂"
      ],
      [
       "Base b → base 10",
       "<code>valeur <- valeur × b + chiffre</code>",
       "1101₂ = 13₁₀"
      ],
      [
       "Palindrome numérique",
       "inverser les chiffres et comparer",
       "12321 est un palindrome"
      ]
     ]
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac, on demande de compléter ou d'écrire un algorithme arithmétique, puis de le <b>dérouler</b> sur un exemple. Soigne les bornes des boucles et les tests <code>Mod = 0</code>.",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "h",
     "html": "1. Diviseurs et test de primalité"
    },
    {
     "t": "p",
     "html": "On affiche les diviseurs d'un entier <code>n</code> en testant tous les entiers <code>d</code> de 1 à <code>n</code> : <code>d</code> est un diviseur si <code>n Mod d = 0</code>. On compte les diviseurs : si le compteur vaut exactement 2 (1 et <code>n</code>), alors <code>n</code> est premier."
    },
    {
     "t": "algo",
     "code": "Algorithme Diviseurs\nVariables\n  n, d, nb : Entier\nDebut\n  Ecrire(\"Entrez un entier :\")\n  Lire(n)\n  nb <- 0\n  Ecrire(\"Diviseurs de \", n, \" :\")\n  Pour d De 1 A n Faire\n    Si n Mod d = 0 Alors\n      nb <- nb + 1\n      Ecrire(d)\n    FinSi\n  FinPour\n  Si nb = 2 Alors\n    Ecrire(n, \" est premier\")\n  Sinon\n    Ecrire(n, \" n'est pas premier\")\n  FinSi\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "print(\"Entrez un entier :\")\nn = int(input())\n\ndiviseurs = []\nfor d in range(1, n + 1):\n    if n % d == 0:\n        diviseurs.append(d)\n\nprint(\"Diviseurs de\", n, \":\", diviseurs)\nif len(diviseurs) == 2:\n    print(n, \"est premier\")\nelse:\n    print(n, \"n'est pas premier\")",
     "label": "Python",
     "out": "Entrez un entier :\nDiviseurs de 28 : [1, 2, 4, 7, 14, 28]\n28 n'est pas premier",
     "inp": [
      "28"
     ]
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "Pour tester si <code>n</code> est premier, inutile de chercher jusqu'à <code>n</code> : on peut s'arrêter à <code>n // 2</code> (un diviseur autre que <code>n</code> est au plus <code>n / 2</code>), ou même tester seulement les <code>d</code> tels que <code>d * d &lt;= n</code>. Avec <code>n = 29</code>, le programme affiche <code>[1, 29]</code> puis « 29 est premier ».",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "2. Le PGCD : algorithme d'Euclide"
    },
    {
     "t": "p",
     "html": "Le PGCD de deux entiers est le plus grand entier qui les divise tous les deux. L'algorithme d'Euclide répète : <code>r = a Mod b</code>, puis <code>a = b</code>, <code>b = r</code>. Quand <code>b = 0</code>, le PGCD est <code>a</code>."
    },
    {
     "t": "algo",
     "code": "Algorithme CalculPGCD\nFonction pgcd(a : Entier, b : Entier) : Entier\nVariables\n  r : Entier\nDebut\n  TantQue b <> 0 Faire\n    r <- a Mod b\n    a <- b\n    b <- r\n  FinTantQue\n  Retourner a\nFinFonction\n\nDebut\n  Ecrire(pgcd(48, 18))\n  Ecrire(pgcd(252, 105))\n  Ecrire(pgcd(17, 5))\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def pgcd(a, b):\n    while b != 0:\n        r = a % b\n        a = b\n        b = r\n    return a\n\nprint(pgcd(48, 18))\nprint(pgcd(252, 105))\nprint(pgcd(17, 5))",
     "label": "Python",
     "out": "6\n21\n1"
    },
    {
     "t": "p",
     "html": "Déroulement pour pgcd(48, 18) : (48, 18) → (18, 12) → (12, 6) → (6, 0). Comme <code>b = 0</code>, le résultat est 6."
    },
    {
     "t": "h",
     "html": "3. Le PPCM"
    },
    {
     "t": "p",
     "html": "Le PPCM de deux entiers est le plus petit multiple commun non nul. On a la relation : <code>ppcm(a, b) = (a × b) Div pgcd(a, b)</code>. On réutilise la fonction <code>pgcd</code>."
    },
    {
     "t": "algo",
     "code": "Algorithme CalculPPCM\nFonction pgcd(a : Entier, b : Entier) : Entier\nVariables\n  r : Entier\nDebut\n  TantQue b <> 0 Faire\n    r <- a Mod b\n    a <- b\n    b <- r\n  FinTantQue\n  Retourner a\nFinFonction\n\nFonction ppcm(a : Entier, b : Entier) : Entier\nDebut\n  Retourner (a * b) Div pgcd(a, b)\nFinFonction\n\nDebut\n  Ecrire(ppcm(4, 6))\n  Ecrire(ppcm(12, 18))\n  Ecrire(ppcm(7, 5))\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def pgcd(a, b):\n    while b != 0:\n        a, b = b, a % b\n    return a\n\ndef ppcm(a, b):\n    return (a * b) // pgcd(a, b)\n\nprint(ppcm(4, 6))\nprint(ppcm(12, 18))\nprint(ppcm(7, 5))",
     "label": "Python",
     "out": "12\n36\n35"
    },
    {
     "t": "h",
     "html": "4. La décomposition en facteurs premiers"
    },
    {
     "t": "p",
     "html": "On décompose <code>n</code> en divisant par <code>d = 2</code> aussi longtemps que possible. Quand <code>d</code> ne divise plus <code>n</code>, on augmente <code>d</code> de 1. On s'arrête quand <code>n</code> vaut 1 : les facteurs trouvés sont premiers."
    },
    {
     "t": "algo",
     "code": "Algorithme Decomposition\nVariables\n  n, d : Entier\nDebut\n  Ecrire(\"Entrez un entier :\")\n  Lire(n)\n  Ecrire(\"Decomposition en facteurs premiers :\")\n  d <- 2\n  TantQue n > 1 Faire\n    Si n Mod d = 0 Alors\n      Ecrire(d)\n      n <- n Div d\n    Sinon\n      d <- d + 1\n    FinSi\n  FinTantQue\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "print(\"Entrez un entier :\")\nn = int(input())\n\nfacteurs = []\nd = 2\nwhile n > 1:\n    if n % d == 0:\n        facteurs.append(d)\n        n = n // d\n    else:\n        d = d + 1\n\nprint(\"Décomposition :\", facteurs)",
     "label": "Python",
     "out": "Entrez un entier :\nDécomposition : [2, 2, 2, 3, 3, 5]",
     "inp": [
      "360"
     ]
    },
    {
     "t": "h",
     "html": "5. Conversion : base 10 vers une base b"
    },
    {
     "t": "p",
     "html": "Pour écrire <code>n</code> en base <code>b</code> (2 ≤ b ≤ 16), on divise <code>n</code> par <code>b</code> et on garde le reste <code>n % b</code>, qui donne le chiffre de droite. On recommence avec le quotient, et on s'arrête quand le quotient vaut 0. Les chiffres au-delà de 9 s'écrivent avec les lettres A, B, C, D, E, F (10, 11, 12, 13, 14, 15)."
    },
    {
     "t": "algo",
     "code": "Algorithme Base10VersBaseB\nVariables\n  n, b, reste : Entier\n  res, chiffre : Chaine\nDebut\n  Ecrire(\"n :\")\n  Lire(n)\n  Ecrire(\"b (2 a 16) :\")\n  Lire(b)\n  res <- \"\"\n  TantQue n > 0 Faire\n    reste <- n Mod b\n    Si reste < 10 Alors\n      chiffre <- ConvChaine(reste)\n    Sinon\n      chiffre <- SousChaine(\"ABCDEF\", reste - 9, 1)   // 10 -> A, 11 -> B, ...\n    FinSi\n    res <- chiffre + res\n    n <- n Div b\n  FinTantQue\n  Ecrire(\"Resultat : \", res)\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def conv_base(n, b):\n    chiffres = \"0123456789ABCDEF\"\n    res = \"\"\n    if n == 0:\n        res = \"0\"\n    while n > 0:\n        res = chiffres[n % b] + res\n        n = n // b\n    return res\n\nprint(\"n :\")\nn = int(input())\nprint(\"b (2 à 16) :\")\nb = int(input())\nprint(\"Résultat :\", conv_base(n, b))",
     "label": "Python",
     "out": "n :\nb (2 à 16) :\nRésultat : FE",
     "inp": [
      "254",
      "16"
     ]
    },
    {
     "t": "p",
     "html": "Vérification : 254 = 15 × 16 + 14 ; le reste 14 donne le chiffre E, puis 15 donne F : le résultat est FE (2 à 3 chiffres, lu de gauche à droite)."
    },
    {
     "t": "h",
     "html": "6. Conversion : base b vers base 10"
    },
    {
     "t": "p",
     "html": "Pour convertir une écriture en base <code>b</code> vers la base 10, on parcourt les chiffres de gauche à droite : <code>valeur <- valeur × b + chiffre</code>. Chaque chiffre est remplacé par sa valeur (0 à 9, puis A = 10, B = 11, …)."
    },
    {
     "t": "algo",
     "code": "Algorithme BaseBVersBase10\nVariables\n  ch : Chaine\n  b, i, valeur, d : Entier\nDebut\n  ch <- \"1101\"\n  b <- 2\n  valeur <- 0\n  Pour i De 1 A Longueur(ch) Faire\n    d <- ConvEntier(SousChaine(ch, i, 1))   // valeur du chiffre (A = 10, B = 11, ...)\n    valeur <- valeur * b + d\n  FinPour\n  Ecrire(\"Valeur decimale : \", valeur)\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def vers_decimal(ch, b):\n    chiffres = \"0123456789ABCDEF\"\n    valeur = 0\n    for c in ch:\n        valeur = valeur * b + chiffres.index(c)\n    return valeur\n\nprint(vers_decimal(\"1101\", 2))\nprint(vers_decimal(\"55\", 8))\nprint(vers_decimal(\"FE\", 16))",
     "label": "Python",
     "out": "13\n45\n254"
    },
    {
     "t": "p",
     "html": "Exemple : 1101 en base 2 → ((0 × 2 + 1) × 2 + 1) × 2 + 0) × 2 + 1 = 13."
    },
    {
     "t": "h",
     "html": "7. Somme des chiffres et nombre parfait"
    },
    {
     "t": "p",
     "html": "La <b>somme des chiffres</b> s'obtient en additionnant <code>n % 10</code> puis en remplaçant <code>n</code> par <code>n // 10</code>. Un entier est <b>parfait</b> si la somme de ses diviseurs propres (tous ses diviseurs sauf lui-même) est égale à lui-même."
    },
    {
     "t": "algo",
     "code": "Algorithme ChiffresEtParfait\nFonction sommeChiffres(n : Entier) : Entier\nVariables\n  s : Entier\nDebut\n  s <- 0\n  TantQue n > 0 Faire\n    s <- s + n Mod 10\n    n <- n Div 10\n  FinTantQue\n  Retourner s\nFinFonction\n\nFonction sommeDiviseurs(n : Entier) : Entier\nVariables\n  d, s : Entier\nDebut\n  s <- 0\n  Pour d De 1 A n - 1 Faire\n    Si n Mod d = 0 Alors\n      s <- s + d\n    FinSi\n  FinPour\n  Retourner s\nFinFonction\n\nVariables\n  t : Tableau[1..3] De Entier\n  i : Entier\n  parfait : Booleen\nDebut\n  t[1] <- 28   t[2] <- 12   t[3] <- 496\n  Pour i De 1 A 3 Faire\n    Si sommeDiviseurs(t[i]) = t[i] Alors\n      parfait <- Vrai\n    Sinon\n      parfait <- Faux\n    FinSi\n    Ecrire(t[i], \" - somme des chiffres : \", sommeChiffres(t[i]), \" - parfait : \", parfait)\n  FinPour\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def somme_chiffres(n):\n    s = 0\n    while n > 0:\n        s = s + n % 10\n        n = n // 10\n    return s\n\ndef somme_diviseurs(n):\n    s = 0\n    for d in range(1, n):\n        if n % d == 0:\n            s = s + d\n    return s\n\nfor n in [28, 12, 496]:\n    parfait = somme_diviseurs(n) == n\n    print(n, \"- somme des chiffres :\", somme_chiffres(n), \"- parfait :\", parfait)",
     "label": "Python",
     "out": "28 - somme des chiffres : 10 - parfait : True\n12 - somme des chiffres : 3 - parfait : False\n496 - somme des chiffres : 19 - parfait : True"
    },
    {
     "t": "h",
     "html": "8. Palindrome numérique"
    },
    {
     "t": "p",
     "html": "Un entier est un <b>palindrome numérique</b> s'il est égal à son nombre inversé. On construit l'inverse avec <code>inverse <- inverse × 10 + n Mod 10</code>, puis on compare avec l'entier de départ (sauvegardé dans <code>original</code>, car <code>n</code> est modifié)."
    },
    {
     "t": "algo",
     "code": "Algorithme PalindromeNombre\nVariables\n  n, original, inverse : Entier\nDebut\n  Ecrire(\"Entrez un entier :\")\n  Lire(n)\n  original <- n\n  inverse <- 0\n  TantQue n > 0 Faire\n    inverse <- inverse * 10 + n Mod 10\n    n <- n Div 10\n  FinTantQue\n  Si inverse = original Alors\n    Ecrire(original, \" est un palindrome\")\n  Sinon\n    Ecrire(original, \" n'est pas un palindrome\")\n  FinSi\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "print(\"Entrez un entier :\")\nn = int(input())\n\noriginal = n\ninverse = 0\nwhile n > 0:\n    inverse = inverse * 10 + n % 10\n    n = n // 10\n\nif inverse == original:\n    print(original, \"est un palindrome\")\nelse:\n    print(original, \"n'est pas un palindrome\")",
     "label": "Python",
     "out": "Entrez un entier :\n12321 est un palindrome",
     "inp": [
      "12321"
     ]
    },
    {
     "t": "h",
     "html": "9. Chiffrement simple : le code de César"
    },
    {
     "t": "p",
     "html": "Le <b>chiffrement de César</b> décale chaque lettre de l'alphabet d'un nombre fixe <code>k</code> de positions : A devient D avec <code>k = 3</code>, Z revient à C. Les autres caractères (espaces, chiffres) ne changent pas. En Python, <code>ord(c)</code> donne le code ASCII d'un caractère et <code>chr(code)</code> fait l'inverse ; en algorithmique, on note <code>CodeAscii</code> et <code>CaractereAscii</code>."
    },
    {
     "t": "algo",
     "code": "Algorithme ChiffrementCesar\nFonction cesar(message : Chaine, k : Entier) : Chaine\nVariables\n  res : Chaine\n  i, code : Entier\n  c : Caractere\nDebut\n  res <- \"\"\n  Pour i De 1 A Longueur(message) Faire\n    c <- SousChaine(message, i, 1)\n    Si c >= \"A\" Et c <= \"Z\" Alors\n      code <- (CodeAscii(c) - 65 + k) Mod 26 + 65\n      res <- res + CaractereAscii(code)\n    Sinon\n      res <- res + c\n    FinSi\n  FinPour\n  Retourner res\nFinFonction\n\nDebut\n  Ecrire(cesar(\"BONJOUR BAC 2026\", 3))\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def cesar(message, k):\n    res = \"\"\n    for c in message:\n        if \"A\" <= c <= \"Z\":\n            res = res + chr((ord(c) - 65 + k) % 26 + 65)\n        else:\n            res = res + c\n    return res\n\ntexte = \"BONJOUR BAC 2026\"\nprint(cesar(texte, 3))",
     "label": "Python",
     "out": "ERQMRXU EDF 2026"
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "65 est le code ASCII de la lettre A. <code>ord(c) - 65</code> donne la position de la lettre (0 pour A, 25 pour Z). On ajoute <code>k</code>, on prend le reste par 26 (pour revenir à A après Z), puis on rajoute 65. Pour déchiffrer, on utilise le décalage <code>26 - k</code>.",
     "title": "Astuce"
    }
   ],
   "exercises": [
    {
     "title": "Nombre de diviseurs",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Écrire une fonction <code>nb_diviseurs(n)</code> qui retourne le nombre de diviseurs de l'entier <code>n</code>. Tester avec 36, qui a 9 diviseurs."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On parcourt <code>d</code> de 1 à <code>n</code> et on compte chaque <code>d</code> tel que <code>n % d == 0</code>. Attention : un diviseur est compté une seule fois, y compris quand <code>d = n</code>."
       }
      ],
      "code": "def nb_diviseurs(n):\n    nb = 0\n    for d in range(1, n + 1):\n        if n % d == 0:\n            nb = nb + 1\n    return nb\n\nprint(36, \"a\", nb_diviseurs(36), \"diviseurs\")",
      "label": "Python",
      "algo": "Algorithme NbDiviseurs\nFonction nbDiviseurs(n : Entier) : Entier\nVariables\n  d, nb : Entier\nDebut\n  nb <- 0\n  Pour d De 1 A n Faire\n    Si n Mod d = 0 Alors\n      nb <- nb + 1\n    FinSi\n  FinPour\n  Retourner nb\nFinFonction\n\nDebut\n  Ecrire(36, \" a \", nbDiviseurs(36), \" diviseurs\")\nFin",
      "out": "36 a 9 diviseurs"
     },
     "id": "06-ex1"
    },
    {
     "title": "PGCD de trois entiers",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Écrire une fonction <code>pgcd(a, b)</code> par l'algorithme d'Euclide, puis calculer le PGCD de trois entiers <code>a</code>, <code>b</code>, <code>c</code> avec <code>pgcd(pgcd(a, b), c)</code>. Tester avec 24, 36 et 60."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "Le PGCD de trois entiers est le PGCD du PGCD des deux premiers et du troisième. La fonction <code>pgcd</code> s'écrit une seule fois et sert deux fois."
       }
      ],
      "code": "def pgcd(a, b):\n    while b != 0:\n        a, b = b, a % b\n    return a\n\ndef pgcd3(a, b, c):\n    return pgcd(pgcd(a, b), c)\n\nprint(\"PGCD(24, 36, 60) =\", pgcd3(24, 36, 60))",
      "label": "Python",
      "algo": "Algorithme PGCD3\nFonction pgcd(a : Entier, b : Entier) : Entier\nVariables\n  r : Entier\nDebut\n  TantQue b <> 0 Faire\n    r <- a Mod b\n    a <- b\n    b <- r\n  FinTantQue\n  Retourner a\nFinFonction\n\nFonction pgcd3(a : Entier, b : Entier, c : Entier) : Entier\nDebut\n  Retourner pgcd(pgcd(a, b), c)\nFinFonction\n\nDebut\n  Ecrire(\"PGCD(24, 36, 60) = \", pgcd3(24, 36, 60))\nFin",
      "out": "PGCD(24, 36, 60) = 12"
     },
     "id": "06-ex2"
    },
    {
     "title": "Nombres amis",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Deux entiers <code>a</code> et <code>b</code> sont <b>amis</b> si la somme des diviseurs propres de <code>a</code> vaut <code>b</code> et la somme des diviseurs propres de <code>b</code> vaut <code>a</code>. Écrire une fonction <code>somme_diviseurs(n)</code> puis tester les couples (220, 284) et (12, 16)."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "Un diviseur propre de <code>n</code> est un diviseur strictement plus petit que <code>n</code> : la boucle va donc de 1 à <code>n - 1</code>. Deux sommes sont égales à <code>b</code> et <code>a</code> si et seulement si <code>somme_diviseurs(a) == b</code> et <code>somme_diviseurs(b) == a</code>."
       }
      ],
      "code": "def somme_diviseurs(n):\n    s = 0\n    for d in range(1, n):\n        if n % d == 0:\n            s = s + d\n    return s\n\ndef sont_amis(a, b):\n    return somme_diviseurs(a) == b and somme_diviseurs(b) == a\n\nfor a, b in [(220, 284), (12, 16)]:\n    if sont_amis(a, b):\n        print(a, \"et\", b, \"sont amis\")\n    else:\n        print(a, \"et\", b, \"ne sont pas amis\")",
      "label": "Python",
      "algo": "Algorithme NombresAmis\nFonction sommeDiviseurs(n : Entier) : Entier\nVariables\n  d, s : Entier\nDebut\n  s <- 0\n  Pour d De 1 A n - 1 Faire\n    Si n Mod d = 0 Alors\n      s <- s + d\n    FinSi\n  FinPour\n  Retourner s\nFinFonction\n\nFonction sontAmis(a : Entier, b : Entier) : Booleen\nDebut\n  Retourner (sommeDiviseurs(a) = b) Et (sommeDiviseurs(b) = a)\nFinFonction\n\nVariables\n  a, b : Entier\nDebut\n  a <- 220   b <- 284\n  Si sontAmis(a, b) Alors\n    Ecrire(a, \" et \", b, \" sont amis\")\n  Sinon\n    Ecrire(a, \" et \", b, \" ne sont pas amis\")\n  FinSi\n  a <- 12   b <- 16\n  Si sontAmis(a, b) Alors\n    Ecrire(a, \" et \", b, \" sont amis\")\n  Sinon\n    Ecrire(a, \" et \", b, \" ne sont pas amis\")\n  FinSi\nFin",
      "out": "220 et 284 sont amis\n12 et 16 ne sont pas amis"
     },
     "id": "06-ex3"
    },
    {
     "title": "Convertir une base b en décimal",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Écrire une fonction <code>en_decimal(ch, b)</code> qui convertit une chaîne de caractères écrite en base <code>b</code> (2 ≤ b ≤ 16) en entier décimal, <b>sans</b> utiliser la fonction <code>int(ch, b)</code> de Python. Tester : « 1011 » en base 2, « 77 » en base 8, « 1F » en base 16."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On parcourt la chaîne de gauche à droite. Pour chaque caractère, on trouve sa valeur dans la chaîne <code>\"0123456789ABCDEF\"</code> avec <code>index()</code> (0 pour « 0 », …, 15 pour « F »), puis on calcule <code>valeur = valeur * b + chiffre</code>."
       }
      ],
      "code": "def en_decimal(ch, b):\n    chiffres = \"0123456789ABCDEF\"\n    valeur = 0\n    for c in ch:\n        valeur = valeur * b + chiffres.index(c)\n    return valeur\n\nprint(en_decimal(\"1011\", 2))\nprint(en_decimal(\"77\", 8))\nprint(en_decimal(\"1F\", 16))",
      "label": "Python",
      "algo": "Algorithme BaseBVersDecimal\nFonction enDecimal(ch : Chaine, b : Entier) : Entier\nVariables\n  i, valeur, d : Entier\nDebut\n  valeur <- 0\n  Pour i De 1 A Longueur(ch) Faire\n    d <- ValeurChiffre(SousChaine(ch, i, 1))   // 0..9 pour les chiffres, 10..15 pour A..F\n    valeur <- valeur * b + d\n  FinPour\n  Retourner valeur\nFinFonction\n\nDebut\n  Ecrire(enDecimal(\"1011\", 2))\n  Ecrire(enDecimal(\"77\", 8))\n  Ecrire(enDecimal(\"1F\", 16))\nFin",
      "out": "11\n63\n31"
     },
     "id": "06-ex4"
    }
   ],
   "quiz": [
    {
     "q": "Que vaut <code>pgcd(48, 18)</code> ?",
     "options": [
      "<code>2</code>",
      "<code>6</code>",
      "<code>12</code>",
      "<code>432</code>"
     ],
     "a": 1,
     "why": "Euclide : (48, 18) → (18, 12) → (12, 6) → (6, 0). Le PGCD est 6."
    },
    {
     "q": "Que vaut <code>ppcm(4, 6)</code> ?",
     "options": [
      "<code>2</code>",
      "<code>10</code>",
      "<code>12</code>",
      "<code>24</code>"
     ],
     "a": 2,
     "why": "ppcm(4, 6) = 4 × 6 / pgcd(4, 6) = 24 / 2 = 12."
    },
    {
     "q": "Un nombre premier est un entier supérieur ou égal à 2 qui possède :",
     "options": [
      "Aucun diviseur",
      "Exactement 2 diviseurs : 1 et lui-même",
      "Un nombre pair de diviseurs",
      "Toujours 3 diviseurs"
     ],
     "a": 1,
     "why": "Par définition, un nombre premier a exactement deux diviseurs : 1 et lui-même."
    },
    {
     "q": "Quelle est la décomposition en facteurs premiers de 360 ?",
     "options": [
      "2 × 2 × 2 × 3 × 3 × 5",
      "2 × 3 × 3 × 5 × 5",
      "4 × 9 × 10",
      "2 × 2 × 3 × 3 × 10"
     ],
     "a": 0,
     "why": "360 = 8 × 45 = 2 × 2 × 2 × 3 × 3 × 5. Les facteurs d'une décomposition doivent être premiers (4 et 10 ne le sont pas)."
    },
    {
     "q": "Avec le code de César et un décalage de 1, le mot « BAC » devient :",
     "options": [
      "<code>ABZ</code>",
      "<code>CBD</code>",
      "<code>EDF</code>",
      "<code>CBA</code>"
     ],
     "a": 1,
     "why": "Chaque lettre avance d'une position : B → C, A → B, C → D, soit CBD."
    }
   ],
   "bac": [
    {
     "title": "Chiffrement et déchiffrement de César",
     "points": "4 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice d'entraînement rédigé pour ce site, au format de l'épreuve écrite.</i>"
      },
      {
       "t": "p",
       "html": "On code un message composé de lettres majuscules, d'espaces et de chiffres par le <b>chiffre de César</b> de décalage <code>k</code> (0 ≤ k ≤ 25) : chaque lettre de A à Z est remplacée par la lettre située <code>k</code> rangs plus loin, en revenant à A après Z. Les autres caractères ne changent pas."
      },
      {
       "t": "p",
       "html": "<b>Travail demandé :</b>"
      },
      {
       "t": "ol",
       "items": [
        "Écrire une fonction <code>chiffrer(message, k)</code> qui retourne le message codé.",
        "Écrire une fonction <code>dechiffrer(message, k)</code> qui retourne le message original (on peut utiliser <code>chiffrer</code> avec le décalage <code>26 - k</code>).",
        "Écrire un programme qui code le message « BONJOUR BAC 2026 » avec <code>k = 3</code>, l'affiche, puis le déchiffre et l'affiche.",
        "Vérifier le résultat pour la lettre Z avec <code>k = 3</code>."
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "1) et 2) Algorithme"
      },
      {
       "t": "p",
       "html": "Pour une lettre majuscule, <code>CodeAscii(c) - 65</code> donne sa position dans l'alphabet (0 pour A, 25 pour Z). On ajoute <code>k</code>, on prend le reste par 26 pour rester entre 0 et 25, puis on revient au code ASCII avec <code>+ 65</code>. Le déchiffrement est un chiffrement de décalage <code>26 - k</code>."
      },
      {
       "t": "algo",
       "code": "Algorithme Cesar\nFonction cesar(message : Chaine, k : Entier) : Chaine\nVariables\n  res : Chaine\n  i, code : Entier\n  c : Caractere\nDebut\n  res <- \"\"\n  Pour i De 1 A Longueur(message) Faire\n    c <- SousChaine(message, i, 1)\n    Si c >= \"A\" Et c <= \"Z\" Alors\n      code <- (CodeAscii(c) - 65 + k) Mod 26 + 65\n      res <- res + CaractereAscii(code)\n    Sinon\n      res <- res + c\n    FinSi\n  FinPour\n  Retourner res\nFinFonction\n\nFonction dechiffrer(message : Chaine, k : Entier) : Chaine\nDebut\n  Retourner cesar(message, 26 - k)\nFinFonction\n\nVariables\n  texte, code : Chaine\nDebut\n  texte <- \"BONJOUR BAC 2026\"\n  code <- cesar(texte, 3)\n  Ecrire(\"Message : \", texte)\n  Ecrire(\"Chiffre : \", code)\n  Ecrire(\"Dechiffre : \", dechiffrer(code, 3))\nFin",
       "label": "Algorithme"
      },
      {
       "t": "h3",
       "html": "3) Programme Python 3"
      },
      {
       "t": "code",
       "code": "def chiffrer(message, k):\n    res = \"\"\n    for c in message:\n        if \"A\" <= c <= \"Z\":\n            res = res + chr((ord(c) - 65 + k) % 26 + 65)\n        else:\n            res = res + c\n    return res\n\ndef dechiffrer(message, k):\n    return chiffrer(message, 26 - k)\n\ntexte = \"BONJOUR BAC 2026\"\ncode = chiffrer(texte, 3)\nprint(\"Message :\", texte)\nprint(\"Chiffre :\", code)\nprint(\"Dechiffre :\", dechiffrer(code, 3))",
       "label": "Python",
       "out": "Message : BONJOUR BAC 2026\nChiffre : ERQMRXU EDF 2026\nDechiffre : BONJOUR BAC 2026"
      },
      {
       "t": "p",
       "html": "Détail d'une lettre : B a la position 1 ; 1 + 3 = 4 → E. L'espace et les chiffres de « 2026 » sont recopiés tels quels."
      },
      {
       "t": "h3",
       "html": "4) Vérification pour Z"
      },
      {
       "t": "p",
       "html": "Z est à la position 25 : <code>(25 + 3) % 26 = 28 % 26 = 2</code>, qui correspond à C. Z devient donc C avec <code>k = 3</code> : on revient bien à A après Z."
      },
      {
       "t": "h3",
       "html": "Barème indicatif"
      },
      {
       "t": "table",
       "head": [
        "Question",
        "Points"
       ],
       "rows": [
        [
         "1) Fonction <code>chiffrer</code> (test sur les majuscules, formule du décalage, autres caractères)",
         "1,75 pt"
        ],
        [
         "2) Fonction <code>dechiffrer</code>",
         "0,5 pt"
        ],
        [
         "3) Programme et affichage correct",
         "1,25 pt"
        ],
        [
         "4) Vérification pour Z",
         "0,5 pt"
        ]
       ]
      }
     ]
    }
   ],
   "id": "06"
  },
  {
   "num": 7,
   "title": "Les interfaces graphiques (Qt Designer et PyQt5)",
   "subtitle": "Fenêtres, composants et propriétés, layouts, signaux et slots, lecture et écriture des widgets, exemple complet et démarche de l'épreuve pratique.",
   "tags": [
    "interface graphique",
    "Qt Designer",
    "PyQt5",
    "widgets",
    "layouts",
    "signaux",
    "slots",
    ".ui"
   ],
   "videos": [
    {
     "title": "Bouton radio, case à cocher et liste déroulante.webm",
     "file": "Algo\\Les interfaces Graphiques (Qt-Designer)\\Bouton radio, case à cocher et liste déroulante.webm"
    },
    {
     "title": "Création d'une interface Graphique simple (1).webm",
     "file": "Algo\\Les interfaces Graphiques (Qt-Designer)\\Création d'une interface Graphique simple (1).webm"
    },
    {
     "title": "Création d'une interface Graphique simple (2).webm",
     "file": "Algo\\Les interfaces Graphiques (Qt-Designer)\\Création d'une interface Graphique simple (2).webm"
    },
    {
     "title": "Installation Python et Qt-Designer.webm",
     "file": "Algo\\Les interfaces Graphiques (Qt-Designer)\\Installation Python et Qt-Designer.webm"
    },
    {
     "title": "Introduction et Présentation.webm",
     "file": "Algo\\Les interfaces Graphiques (Qt-Designer)\\Introduction et Présentation.webm"
    },
    {
     "title": "Label, Zone de saisie et Bouton.webm",
     "file": "Algo\\Les interfaces Graphiques (Qt-Designer)\\Label, Zone de saisie et Bouton.webm"
    },
    {
     "title": "Liste Widget.webm",
     "file": "Algo\\Les interfaces Graphiques (Qt-Designer)\\Liste Widget.webm"
    },
    {
     "title": "Table Widget.webm",
     "file": "Algo\\Les interfaces Graphiques (Qt-Designer)\\Table Widget.webm"
    },
    {
     "title": "TextEdit.webm",
     "file": "Algo\\Les interfaces Graphiques (Qt-Designer)\\TextEdit.webm"
    }
   ],
   "summary": [
    {
     "t": "p",
     "html": "Une <b>interface graphique</b> (GUI) permet à l'utilisateur de travailler avec une fenêtre : des boutons, des zones de texte, des listes, des cases à cocher… Au Bac, l'épreuve pratique utilise deux outils : <b>Qt Designer</b> pour dessiner la fenêtre et produire un fichier <code>.ui</code>, et <b>PyQt5</b> pour écrire le programme Python qui charge cette fenêtre, lit les widgets et réagit aux clics."
    },
    {
     "t": "note",
     "kind": "info",
     "html": "Les programmes PyQt5 de ce chapitre ont besoin de PyQt5 et de Qt Designer : ils ne s'exécutent pas dans le navigateur. Ils sont donnés en entier pour que tu puisses les recopier dans ton dossier de travail. Chaque exemple donne d'abord l'algorithme en syntaxe officielle, puis le code PyQt5.",
     "title": "À lire avant de commencer"
    },
    {
     "t": "ul",
     "items": [
      "<b>Qt Designer</b> : on glisse-dépose les composants sur la fenêtre et on règle leurs propriétés. Chaque composant a un nom, l'<code>objectName</code> (par exemple <code>txtNom</code>, <code>btnValider</code>, <code>lblMessage</code>), qui sert à le retrouver dans le code Python.",
      "<b>Fichier <code>.ui</code></b> : il décrit la fenêtre. PyQt5 le charge avec <code>uic.loadUi(\"fichier.ui\", self)</code> ; on peut aussi le traduire en Python avec <code>pyuic5</code>.",
      "<b>Composants</b> : fenêtre (<code>QMainWindow</code>), label (<code>QLabel</code>), bouton (<code>QPushButton</code>), zone de texte (<code>QLineEdit</code>, <code>QTextEdit</code>), bouton radio (<code>QRadioButton</code>), case à cocher (<code>QCheckBox</code>), liste (<code>QListWidget</code>), liste déroulante (<code>QComboBox</code>), compteur numérique (<code>QSpinBox</code>, <code>QDoubleSpinBox</code>), tableau (<code>QTableWidget</code>).",
      "<b>Layouts</b> : <code>QHBoxLayout</code>, <code>QVBoxLayout</code>, <code>QGridLayout</code> et <code>QFormLayout</code> placent et organisent les composants dans la fenêtre.",
      "<b>Signal et slot</b> : un signal est un événement envoyé par un composant (clic sur un bouton = signal <code>clicked</code>). Un slot est une méthode Python. On les relie avec <code>self.btn.clicked.connect(self.methode)</code>.",
      "<b>Lire et écrire</b> : <code>text()</code> / <code>setText()</code> pour un <code>QLineEdit</code> ou un <code>QLabel</code>, <code>value()</code> / <code>setValue()</code> pour un <code>QSpinBox</code>, <code>isChecked()</code> pour une case à cocher, <code>currentText()</code> pour une liste déroulante."
     ]
    },
    {
     "t": "table",
     "head": [
      "Étape de l'épreuve pratique",
      "Outil",
      "Résultat"
     ],
     "rows": [
      [
       "Ouvrir le fichier <code>.ui</code> et modifier la fenêtre demandée par l'énoncé",
       "Qt Designer",
       "fichier <code>.ui</code> enregistré"
      ],
      [
       "Régler les propriétés (<code>objectName</code>, <code>text</code>, <code>value</code>…)",
       "Qt Designer",
       "widgets nommés pour le code"
      ],
      [
       "Écrire la classe <code>Fenetre</code>, charger le <code>.ui</code>, écrire les slots",
       "PyQt5 en Python",
       "fichier <code>.py</code>"
      ],
      [
       "Connecter chaque signal à son slot avec <code>connect</code>",
       "PyQt5 en Python",
       "réaction au clic"
      ],
      [
       "Exécuter et tester avec plusieurs valeurs",
       "Python + Qt Designer",
       "application qui fonctionne"
      ]
     ]
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "À l'épreuve pratique, ouvre d'abord le <code>.ui</code> dans Qt Designer et <b>enregistre-le dans le même dossier</b> que ton programme Python. Vérifie chaque <code>objectName</code> : une faute de nom (<code>txtNom</code> au lieu de <code>txtnom</code>) donne une erreur <code>AttributeError</code> au lancement.",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "video",
     "title": "Introduction et Présentation.webm",
     "file": "Algo\\Les interfaces Graphiques (Qt-Designer)\\Introduction et Présentation.webm"
    },
    {
     "t": "h",
     "html": "1. À quoi sert une interface graphique ?"
    },
    {
     "t": "video",
     "title": "Création d'une interface Graphique simple (1).webm",
     "file": "Algo\\Les interfaces Graphiques (Qt-Designer)\\Création d'une interface Graphique simple (1).webm"
    },
    {
     "t": "video",
     "title": "Création d'une interface Graphique simple (2).webm",
     "file": "Algo\\Les interfaces Graphiques (Qt-Designer)\\Création d'une interface Graphique simple (2).webm"
    },
    {
     "t": "p",
     "html": "Une application avec <b>interface graphique</b> se pilote avec la souris et le clavier : l'utilisateur saisit des valeurs dans des widgets, clique sur des boutons, et le programme affiche les résultats. En Python, la bibliothèque <b>PyQt5</b> crée ces fenêtres. <b>Qt Designer</b> est le modeleur visuel : on dessine la fenêtre, et le résultat est un fichier texte <code>.ui</code> (format XML)."
    },
    {
     "t": "p",
     "html": "Le travail se fait donc en deux parties : la <b>fenêtre</b> (dessinée dans Qt Designer, fichier <code>.ui</code>) et le <b>programme</b> (fichier <code>.py</code>) qui charge le <code>.ui</code> et contient les méthodes appelées quand l'utilisateur agit."
    },
    {
     "t": "ol",
     "items": [
      "Ouvrir le fichier <code>.ui</code> dans Qt Designer (double-clic, ou Fichier → Ouvrir).",
      "Ajouter ou modifier les composants demandés par l'énoncé, puis régler leurs propriétés (<code>objectName</code>, <code>text</code>, <code>value</code>, <code>maximum</code>…).",
      "Enregistrer le fichier <code>.ui</code> (Ctrl+S) dans le même dossier que le programme Python.",
      "Dans le fichier <code>.py</code>, charger la fenêtre avec <code>uic.loadUi(\"fichier.ui\", self)</code> dans le constructeur de la classe <code>Fenetre</code>.",
      "Écrire les slots (les méthodes) et connecter chaque signal : <code>self.btnX.clicked.connect(self.methode)</code>.",
      "Exécuter le programme, tester avec plusieurs valeurs (cas normaux et cas limites) et corriger si besoin."
     ]
    },
    {
     "t": "p",
     "html": "Le programme principal est toujours le même : créer l'application (<code>QApplication</code>), créer la fenêtre, l'afficher avec <code>show()</code>, puis lancer la boucle d'événements avec <code>app.exec_()</code>. Le programme s'arrête quand on ferme la fenêtre."
    },
    {
     "t": "video",
     "title": "Installation Python et Qt-Designer.webm",
     "file": "Algo\\Les interfaces Graphiques (Qt-Designer)\\Installation Python et Qt-Designer.webm"
    },
    {
     "t": "video",
     "title": "Label, Zone de saisie et Bouton.webm",
     "file": "Algo\\Les interfaces Graphiques (Qt-Designer)\\Label, Zone de saisie et Bouton.webm"
    },
    {
     "t": "video",
     "title": "Liste Widget.webm",
     "file": "Algo\\Les interfaces Graphiques (Qt-Designer)\\Liste Widget.webm"
    },
    {
     "t": "video",
     "title": "Table Widget.webm",
     "file": "Algo\\Les interfaces Graphiques (Qt-Designer)\\Table Widget.webm"
    },
    {
     "t": "video",
     "title": "TextEdit.webm",
     "file": "Algo\\Les interfaces Graphiques (Qt-Designer)\\TextEdit.webm"
    },
    {
     "t": "h",
     "html": "2. Composants et propriétés"
    },
    {
     "t": "p",
     "html": "Chaque composant est un <b>widget</b>. On le lit ou on le modifie avec des méthodes, et on le repère dans le code par son <code>objectName</code> : <code>self.txtNom</code>, <code>self.btnValider</code>, <code>self.lblMessage</code>."
    },
    {
     "t": "table",
     "head": [
      "Composant",
      "Rôle",
      "Lire",
      "Écrire / modifier"
     ],
     "rows": [
      [
       "<code>QMainWindow</code>, <code>QWidget</code>",
       "fenêtre principale ou panneau",
       "—",
       "—"
      ],
      [
       "<code>QLabel</code>",
       "texte affiché (non modifiable)",
       "<code>text()</code>",
       "<code>setText(\"...\")</code>"
      ],
      [
       "<code>QPushButton</code>",
       "bouton sur lequel on clique",
       "signal <code>clicked</code>",
       "<code>setText(\"...\")</code>"
      ],
      [
       "<code>QLineEdit</code>",
       "zone de texte sur une ligne",
       "<code>text()</code>",
       "<code>setText(\"...\")</code>, <code>clear()</code>"
      ],
      [
       "<code>QTextEdit</code>",
       "zone de texte sur plusieurs lignes",
       "<code>toPlainText()</code>",
       "<code>setPlainText(\"...\")</code>, <code>append(\"...\")</code>"
      ],
      [
       "<code>QRadioButton</code>",
       "bouton radio (un seul choix d'un groupe)",
       "<code>isChecked()</code>",
       "<code>setChecked(True)</code>"
      ],
      [
       "<code>QCheckBox</code>",
       "case à cocher (coché / non coché)",
       "<code>isChecked()</code>",
       "<code>setChecked(True)</code>"
      ],
      [
       "<code>QComboBox</code>",
       "liste déroulante",
       "<code>currentText()</code>, <code>currentIndex()</code>",
       "<code>addItem(\"...\")</code>, <code>setCurrentIndex(i)</code>"
      ],
      [
       "<code>QSpinBox</code>, <code>QDoubleSpinBox</code>",
       "nombre entier / réel avec flèches",
       "<code>value()</code>",
       "<code>setValue(n)</code>"
      ],
      [
       "<code>QListWidget</code>",
       "liste d'éléments",
       "<code>currentRow()</code>, <code>currentItem().text()</code>, <code>count()</code>",
       "<code>addItem(\"...\")</code>, <code>takeItem(ligne)</code>"
      ],
      [
       "<code>QTableWidget</code>",
       "tableau de cellules",
       "<code>item(l, c).text()</code>",
       "<code>setItem(l, c, QTableWidgetItem(\"...\"))</code>"
      ]
     ]
    },
    {
     "t": "p",
     "html": "Les <b>propriétés</b> se règlent dans Qt Designer (panneau Propriétés de l'objet) : <code>objectName</code> (nom utilisé dans le code), <code>text</code> (texte affiché), <code>enabled</code> (grisé si décoché), <code>visible</code>, <code>checked</code> (case cochée), <code>maximum</code> et <code>minimum</code> (bornes d'un spinbox), <code>windowTitle</code> (titre de la fenêtre)."
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "Nomme les widgets avec un préfixe clair : <code>txt</code> pour un <code>QLineEdit</code>, <code>btn</code> pour un bouton, <code>lbl</code> pour un label, <code>lst</code> pour une liste, <code>cmb</code> pour une liste déroulante, <code>sp</code> pour un spinbox, <code>chk</code> pour une case à cocher. Ton code devient beaucoup plus facile à lire.",
     "title": "Astuce"
    },
    {
     "t": "h3",
     "html": "Exemple 1 : saluer l'utilisateur"
    },
    {
     "t": "p",
     "html": "La fenêtre <code>bonjour.ui</code> contient une zone de texte <code>txtNom</code> (<code>QLineEdit</code>), un bouton <code>btnValider</code> (<code>QPushButton</code>) et un label <code>lblMessage</code> (<code>QLabel</code>). Au clic sur le bouton, le label affiche « Bonjour » suivi du nom saisi."
    },
    {
     "t": "algo",
     "code": "Algorithme Saluer\nVariables\n  nom, message : Chaine\nDebut\n  Lire(nom)            // txtNom.text()\n  Si nom = \"\" Alors\n    message <- \"Entrez votre nom\"\n  Sinon\n    message <- \"Bonjour \" + nom\n  FinSi\n  Ecrire(message)      // lblMessage.setText(message)\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "import sys\nfrom PyQt5 import uic\nfrom PyQt5.QtWidgets import QApplication, QMainWindow\n\nclass Fenetre(QMainWindow):\n    def __init__(self):\n        super().__init__()\n        uic.loadUi(\"bonjour.ui\", self)\n        self.btnValider.clicked.connect(self.saluer)\n\n    def saluer(self):\n        nom = self.txtNom.text()\n        if nom == \"\":\n            message = \"Entrez votre nom\"\n        else:\n            message = \"Bonjour \" + nom\n        self.lblMessage.setText(message)\n\napp = QApplication(sys.argv)\nfen = Fenetre()\nfen.show()\nsys.exit(app.exec_())",
     "label": "Python · PyQt5",
     "noexec": true
    },
    {
     "t": "h",
     "html": "3. Les layouts"
    },
    {
     "t": "p",
     "html": "Un <b>layout</b> place les composants automatiquement dans la fenêtre. On l'applique dans Qt Designer : sélectionner les widgets, puis clic droit → <b>Mettre en page</b> (Lay out) → Horizontal, Vertical, en Grille ou dans un Formulaire. Un layout s'applique aussi à la fenêtre entière."
    },
    {
     "t": "ul",
     "items": [
      "<code>QHBoxLayout</code> : les widgets sur une seule ligne (horizontal).",
      "<code>QVBoxLayout</code> : les widgets en colonne (vertical).",
      "<code>QGridLayout</code> : une grille avec des lignes et des colonnes (comme un tableau).",
      "<code>QFormLayout</code> : un formulaire, avec un libellé à gauche et un champ à droite sur chaque ligne."
     ]
    },
    {
     "t": "p",
     "html": "Sans layout, chaque widget garde une position fixe en pixels : si la fenêtre change de taille, l'affichage se casse. Avec un layout, les widgets s'adaptent à la taille de la fenêtre."
    },
    {
     "t": "pre",
     "code": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ui version=\"4.0\">\n <class>Form</class>\n <widget class=\"QWidget\" name=\"Form\">\n  <layout class=\"QVBoxLayout\" name=\"verticalLayout\">\n   <item><widget class=\"QLabel\" name=\"lblMessage\">\n    <property name=\"text\"><string>Votre nom :</string></property>\n   </widget></item>\n   <item><widget class=\"QLineEdit\" name=\"txtNom\"/></item>\n   <item><widget class=\"QPushButton\" name=\"btnValider\">\n    <property name=\"text\"><string>Valider</string></property>\n   </widget></item>\n  </layout>\n </widget>\n</ui>",
     "label": "Qt Designer — extrait du fichier bonjour.ui (QVBoxLayout)"
    },
    {
     "t": "h",
     "html": "4. Signaux et slots : réagir à un événement"
    },
    {
     "t": "p",
     "html": "Un <b>signal</b> est un événement envoyé par un widget : clic sur un bouton (<code>clicked</code>), modification d'un texte (<code>textChanged</code>), changement de choix dans une liste (<code>currentIndexChanged</code>), changement de valeur d'un spinbox (<code>valueChanged</code>). Un <b>slot</b> est une méthode Python de la classe <code>Fenetre</code>. On les relie avec <code>connect</code> :"
    },
    {
     "t": "pre",
     "code": "self.btnValider.clicked.connect(self.saluer)",
     "label": "Relier un signal à un slot (dans __init__)"
    },
    {
     "t": "ul",
     "items": [
      "<code>self.btn.clicked.connect(self.methode)</code> : la méthode est appelée à chaque clic sur le bouton.",
      "Le slot est une méthode ordinaire : <code>def methode(self):</code> — elle lit les widgets avec <code>self.nom_widget</code> et écrit dedans.",
      "On peut connecter plusieurs signaux à des slots différents, et un même signal à plusieurs slots.",
      "Le nom du widget dans le code est exactement son <code>objectName</code> défini dans Qt Designer."
     ]
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "Le texte d'un <code>QLineEdit</code> est une chaîne de caractères. Convertis-le avant de calculer : <code>float(self.txtPrix.text())</code> ou <code>int(self.txtAge.text())</code>. Pour afficher un nombre dans un <code>QLabel</code>, convertis-le en texte : <code>self.lblTotal.setText(\"Total : \" + str(total))</code>.",
     "title": "Astuce"
    },
    {
     "t": "h3",
     "html": "Exemple 2 : calculer un prix"
    },
    {
     "t": "p",
     "html": "La fenêtre <code>prix.ui</code> contient <code>txtPrix</code> (<code>QLineEdit</code>), <code>spQuantite</code> (<code>QSpinBox</code> borné de 1 à 100), <code>btnCalculer</code> (<code>QPushButton</code>) et <code>lblTotal</code> (<code>QLabel</code>). Au clic, le label affiche le prix total."
    },
    {
     "t": "algo",
     "code": "Algorithme PrixTotal\nVariables\n  prix, total : Reel\n  quantite : Entier\nDebut\n  Lire(prix)          // float(txtPrix.text())\n  Lire(quantite)      // spQuantite.value()\n  total <- prix * quantite\n  Ecrire(\"Total : \", total)    // lblTotal.setText(\"Total : \" + str(total))\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "import sys\nfrom PyQt5 import uic\nfrom PyQt5.QtWidgets import QApplication, QMainWindow\n\nclass Fenetre(QMainWindow):\n    def __init__(self):\n        super().__init__()\n        uic.loadUi(\"prix.ui\", self)\n        self.btnCalculer.clicked.connect(self.calculer)\n\n    def calculer(self):\n        prix = float(self.txtPrix.text())\n        quantite = self.spQuantite.value()\n        total = prix * quantite\n        self.lblTotal.setText(\"Total : \" + str(total))\n\napp = QApplication(sys.argv)\nfen = Fenetre()\nfen.show()\nsys.exit(app.exec_())",
     "label": "Python · PyQt5",
     "noexec": true
    },
    {
     "t": "h",
     "html": "5. Exemple complet : une calculatrice"
    },
    {
     "t": "p",
     "html": "On dessine d'abord la fenêtre <code>calculatrice.ui</code> dans Qt Designer, avec un layout vertical (<code>QVBoxLayout</code>) et les cinq composants suivants :"
    },
    {
     "t": "table",
     "head": [
      "Widget",
      "Type",
      "objectName",
      "Rôle"
     ],
     "rows": [
      [
       "Premier nombre",
       "<code>QLineEdit</code>",
       "<code>txtA</code>",
       "saisie du nombre a"
      ],
      [
       "Opération",
       "<code>QComboBox</code>",
       "<code>cmbOp</code>",
       "choix +, -, * ou / (items ajoutés dans Qt Designer)"
      ],
      [
       "Deuxième nombre",
       "<code>QLineEdit</code>",
       "<code>txtB</code>",
       "saisie du nombre b"
      ],
      [
       "Bouton",
       "<code>QPushButton</code>",
       "<code>btnCalculer</code>",
       "texte « Calculer », lance le calcul"
      ],
      [
       "Résultat",
       "<code>QLabel</code>",
       "<code>lblResultat</code>",
       "texte « Résultat : », affiche le résultat"
      ]
     ]
    },
    {
     "t": "pre",
     "code": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ui version=\"4.0\">\n <class>Calculatrice</class>\n <widget class=\"QMainWindow\" name=\"Calculatrice\">\n  <widget class=\"QWidget\" name=\"centralwidget\">\n   <layout class=\"QVBoxLayout\" name=\"verticalLayout\">\n    <item><widget class=\"QLineEdit\" name=\"txtA\"/></item>\n    <item><widget class=\"QComboBox\" name=\"cmbOp\">\n     <item><property name=\"text\"><string>+</string></property></item>\n     <item><property name=\"text\"><string>-</string></property></item>\n     <item><property name=\"text\"><string>*</string></property></item>\n     <item><property name=\"text\"><string>/</string></property></item>\n    </widget></item>\n    <item><widget class=\"QLineEdit\" name=\"txtB\"/></item>\n    <item><widget class=\"QPushButton\" name=\"btnCalculer\">\n     <property name=\"text\"><string>Calculer</string></property>\n    </widget></item>\n    <item><widget class=\"QLabel\" name=\"lblResultat\">\n     <property name=\"text\"><string>Résultat :</string></property>\n    </widget></item>\n   </layout>\n  </widget>\n </widget>\n</ui>",
     "label": "Qt Designer — fichier calculatrice.ui (extrait simplifié)"
    },
    {
     "t": "p",
     "html": "L'algorithme du slot <code>calculer</code> lit les deux nombres et l'opération, calcule selon l'opérateur choisi, et affiche le résultat. On traite à part le cas de la division par zéro."
    },
    {
     "t": "algo",
     "code": "Algorithme Calculatrice\nVariables\n  a, b, res : Reel\n  op : Chaine\nDebut\n  Lire(a)            // float(txtA.text())\n  Lire(b)            // float(txtB.text())\n  op <- \"...\"        // cmbOp.currentText()\n  Si op = \"/\" Et b = 0 Alors\n    Ecrire(\"Division par zero impossible\")   // lblResultat.setText(...)\n  Sinon\n    Selon op Faire\n      \"+\" : res <- a + b\n      \"-\" : res <- a - b\n      \"*\" : res <- a * b\n      \"/\" : res <- a / b\n    FinSelon\n    Ecrire(\"Resultat : \", res)   // lblResultat.setText(\"Resultat : \" + str(round(res, 2)))\n  FinSi\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "import sys\nfrom PyQt5 import uic\nfrom PyQt5.QtWidgets import QApplication, QMainWindow\n\nclass Fenetre(QMainWindow):\n    def __init__(self):\n        super().__init__()\n        uic.loadUi(\"calculatrice.ui\", self)\n        self.btnCalculer.clicked.connect(self.calculer)\n\n    def calculer(self):\n        a = float(self.txtA.text())\n        b = float(self.txtB.text())\n        op = self.cmbOp.currentText()\n        if op == \"+\":\n            res = a + b\n        elif op == \"-\":\n            res = a - b\n        elif op == \"*\":\n            res = a * b\n        else:\n            if b == 0:\n                self.lblResultat.setText(\"Division par zero impossible\")\n                return\n            res = a / b\n        self.lblResultat.setText(\"Resultat : \" + str(round(res, 2)))\n\napp = QApplication(sys.argv)\nfen = Fenetre()\nfen.show()\nsys.exit(app.exec_())",
     "label": "Python · PyQt5",
     "noexec": true
    },
    {
     "t": "p",
     "html": "Chaque widget est retrouvé par son <code>objectName</code> : <code>self.txtA</code>, <code>self.cmbOp</code>, <code>self.lblResultat</code>. Le <code>return</code> dans le cas <code>b == 0</code> arrête la méthode sans faire la division."
    },
    {
     "t": "h",
     "html": "6. Démarche de l'épreuve pratique"
    },
    {
     "t": "p",
     "html": "À l'épreuve pratique, l'énoncé donne un fichier <code>.ui</code> existant (ou demande de le créer) et un travail à réaliser : ajouter un composant, lire une valeur, afficher un résultat, réagir à un clic. La démarche est toujours la même :"
    },
    {
     "t": "ol",
     "items": [
      "Ouvrir le fichier <code>.ui</code> dans Qt Designer.",
      "Modifier la fenêtre : ajouter les widgets demandés, régler <code>objectName</code> et <code>text</code>. Enregistrer (<code>Ctrl+S</code>).",
      "Ouvrir le fichier <code>.py</code> dans l'éditeur. Vérifier le chargement du <code>.ui</code> et le <code>connect</code>.",
      "Écrire le slot : lire les widgets, faire le calcul, écrire dans le widget d'affichage.",
      "Exécuter le programme et tester avec des valeurs simples, puis un cas limite (division par zéro, champ vide, valeur négative)."
     ]
    },
    {
     "t": "note",
     "kind": "warn",
     "html": "Erreurs fréquentes : un <code>objectName</code> mal orthographié (<code>AttributeError</code>), un <code>float()</code> oublié avant un calcul sur <code>text()</code>, un <code>connect</code> placé hors de <code>__init__</code>, ou un <code>.ui</code> enregistré dans un autre dossier que le <code>.py</code>.",
     "title": "Attention"
    },
    {
     "t": "video",
     "title": "Bouton radio, case à cocher et liste déroulante.webm",
     "file": "Algo\\Les interfaces Graphiques (Qt-Designer)\\Bouton radio, case à cocher et liste déroulante.webm"
    },
    {
     "t": "h",
     "html": "Bouton radio, case à cocher et liste déroulante"
    },
    {
     "t": "p",
     "html": "Ce cours présente le sujet <b>Bouton radio, case à cocher et liste déroulante</b>. Il s'inscrit dans le programme de 4<sup>e</sup> année Sciences de l'informatique."
    },
    {
     "t": "p",
     "html": "L'objectif est de comprendre les définitions, les propriétés et la méthode de résolution associées à ce sujet, puis de savoir les appliquer à un exercice type BAC."
    },
    {
     "t": "ul",
     "items": [
      "Définition et vocabulaire du sujet.",
      "Propriétés et formules utiles.",
      "Méthode de résolution pas à pas."
     ]
    },
    {
     "t": "p",
     "html": "<b>Exemple :</b> on applique la méthode ci-dessus à un cas simple du programme pour vérifier la compréhension."
    }
   ],
   "exercises": [
    {
     "title": "Addition de deux entiers",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "La fenêtre <code>addition.ui</code> contient deux compteurs <code>spA</code> et <code>spB</code> (<code>QSpinBox</code>), un bouton <code>btnAdd</code> (« Additionner ») et un label <code>lblSomme</code>. Écrire le slot qui affiche la somme des deux nombres dans le label lorsque l'utilisateur clique sur le bouton."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On lit chaque compteur avec <code>value()</code>, qui renvoie déjà un entier. La somme est ensuite convertie en texte pour <code>setText()</code>. N'oublie pas le <code>connect</code> dans <code>__init__</code>."
       }
      ],
      "code": "import sys\nfrom PyQt5 import uic\nfrom PyQt5.QtWidgets import QApplication, QMainWindow\n\nclass Fenetre(QMainWindow):\n    def __init__(self):\n        super().__init__()\n        uic.loadUi(\"addition.ui\", self)\n        self.btnAdd.clicked.connect(self.additionner)\n\n    def additionner(self):\n        a = self.spA.value()\n        b = self.spB.value()\n        self.lblSomme.setText(\"Somme : \" + str(a + b))\n\napp = QApplication(sys.argv)\nfen = Fenetre()\nfen.show()\nsys.exit(app.exec_())",
      "label": "Python · PyQt5",
      "algo": "Algorithme Additionner\nVariables\n  a, b, s : Entier\nDebut\n  Lire(a)          // spA.value()\n  Lire(b)          // spB.value()\n  s <- a + b\n  Ecrire(\"Somme : \", s)     // lblSomme.setText(\"Somme : \" + str(s))\nFin",
      "noexec": true
     },
     "id": "07-ex1"
    },
    {
     "title": "Convertisseur dinars vers euros et dollars",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "La fenêtre <code>convertir.ui</code> contient un compteur réel <code>spMontant</code> (<code>QDoubleSpinBox</code>, de 0 à 10 000), une liste déroulante <code>cmbDevise</code> (<code>QComboBox</code>) avec les choix « Euro » et « Dollar », un bouton <code>btnConvertir</code> et un label <code>lblResultat</code>. Écrire le programme qui convertit le montant en dinars vers la devise choisie, selon les taux : 1 euro = 3,4 DT et 1 dollar = 3,1 DT. Le résultat est arrondi à 2 décimales."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On lit le montant avec <code>value()</code> et la devise avec <code>currentText()</code>. Le choix de la devise se fait avec <code>if / elif</code>, puis on divise par le taux et on arrondit avec <code>round(x, 2)</code> avant d'afficher."
       }
      ],
      "code": "import sys\nfrom PyQt5 import uic\nfrom PyQt5.QtWidgets import QApplication, QMainWindow\n\nclass Fenetre(QMainWindow):\n    def __init__(self):\n        super().__init__()\n        uic.loadUi(\"convertir.ui\", self)\n        self.btnConvertir.clicked.connect(self.convertir)\n\n    def convertir(self):\n        montant = self.spMontant.value()\n        devise = self.cmbDevise.currentText()\n        if devise == \"Euro\":\n            res = montant / 3.4\n        else:\n            res = montant / 3.1\n        self.lblResultat.setText(\"Montant : \" + str(round(res, 2)) + \" \" + devise)\n\napp = QApplication(sys.argv)\nfen = Fenetre()\nfen.show()\nsys.exit(app.exec_())",
      "label": "Python · PyQt5",
      "algo": "Algorithme Convertir\nVariables\n  montant, res : Reel\n  devise : Chaine\nDebut\n  Lire(montant)        // spMontant.value()\n  Lire(devise)         // cmbDevise.currentText()\n  Si devise = \"Euro\" Alors\n    res <- montant / 3.4\n  Sinon\n    res <- montant / 3.1\n  FinSi\n  Ecrire(\"Montant : \", res, \" \", devise)   // lblResultat.setText(...)\nFin",
      "noexec": true
     },
     "id": "07-ex2"
    },
    {
     "title": "Prix avec TVA (case à cocher)",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "La fenêtre <code>tva.ui</code> contient une zone de texte <code>txtPrix</code> (<code>QLineEdit</code>) pour le prix hors taxe, une case à cocher <code>chkTVA</code> (« Ajouter la TVA 19 % »), un bouton <code>btnAfficher</code> et un label <code>lblPrix</code>. Au clic, le programme affiche le prix TTC si la case est cochée, sinon le prix hors taxe, arrondi à 2 décimales."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On convertit d'abord <code>txtPrix.text()</code> en réel avec <code>float()</code>. La case à cocher est lue avec <code>isChecked()</code>, qui renvoie <code>True</code> ou <code>False</code> : c'est la condition du <code>if</code>. Il faut multiplier par 1,19 pour ajouter 19 %."
       }
      ],
      "code": "import sys\nfrom PyQt5 import uic\nfrom PyQt5.QtWidgets import QApplication, QMainWindow\n\nclass Fenetre(QMainWindow):\n    def __init__(self):\n        super().__init__()\n        uic.loadUi(\"tva.ui\", self)\n        self.btnAfficher.clicked.connect(self.afficher)\n\n    def afficher(self):\n        prix = float(self.txtPrix.text())\n        if self.chkTVA.isChecked():\n            prix = prix * 1.19\n        self.lblPrix.setText(\"Prix : \" + str(round(prix, 2)))\n\napp = QApplication(sys.argv)\nfen = Fenetre()\nfen.show()\nsys.exit(app.exec_())",
      "label": "Python · PyQt5",
      "algo": "Algorithme PrixTVA\nVariables\n  prix : Reel\n  tva : Booleen\nDebut\n  Lire(prix)          // float(txtPrix.text())\n  Lire(tva)           // chkTVA.isChecked()\n  Si tva Alors\n    prix <- prix * 1.19\n  FinSi\n  Ecrire(\"Prix : \", prix)     // lblPrix.setText(\"Prix : \" + str(round(prix, 2)))\nFin",
      "noexec": true
     },
     "id": "07-ex3"
    },
    {
     "title": "Liste de courses (QListWidget)",
     "level": "Difficile",
     "statement": [
      {
       "t": "p",
       "html": "La fenêtre <code>liste.ui</code> contient une zone de texte <code>txtArticle</code> (<code>QLineEdit</code>), un bouton <code>btnAjouter</code> (« Ajouter »), un bouton <code>btnSupprimer</code> (« Supprimer »), une liste <code>lstArticles</code> (<code>QListWidget</code>) et un label <code>lblNombre</code>."
      },
      {
       "t": "p",
       "html": "Au clic sur « Ajouter », l'article saisi est ajouté à la liste (si le champ n'est pas vide) et le champ est vidé. Au clic sur « Supprimer », l'article sélectionné dans la liste est retiré. Après chaque action, le label affiche « Nombre d'articles : n »."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On utilise <code>addItem()</code> pour ajouter, <code>clear()</code> pour vider la zone de texte, <code>currentRow()</code> pour connaître la ligne sélectionnée (<code>-1</code> si aucune), <code>takeItem(ligne)</code> pour retirer l'élément, et <code>count()</code> pour le nombre d'articles."
       }
      ],
      "code": "import sys\nfrom PyQt5 import uic\nfrom PyQt5.QtWidgets import QApplication, QMainWindow\n\nclass Fenetre(QMainWindow):\n    def __init__(self):\n        super().__init__()\n        uic.loadUi(\"liste.ui\", self)\n        self.btnAjouter.clicked.connect(self.ajouter)\n        self.btnSupprimer.clicked.connect(self.supprimer)\n\n    def maj_nombre(self):\n        n = self.lstArticles.count()\n        self.lblNombre.setText(\"Nombre d'articles : \" + str(n))\n\n    def ajouter(self):\n        article = self.txtArticle.text()\n        if article != \"\":\n            self.lstArticles.addItem(article)\n            self.txtArticle.clear()\n        self.maj_nombre()\n\n    def supprimer(self):\n        ligne = self.lstArticles.currentRow()\n        if ligne != -1:\n            self.lstArticles.takeItem(ligne)\n        self.maj_nombre()\n\napp = QApplication(sys.argv)\nfen = Fenetre()\nfen.show()\nsys.exit(app.exec_())",
      "label": "Python · PyQt5",
      "algo": "Algorithme ListeCourses\nVariables\n  article : Chaine\n  n, ligne : Entier\nDebut\n  // Slot ajouter (clic sur btnAjouter)\n  article <- \"...\"        // txtArticle.text()\n  Si article <> \"\" Alors\n    lstArticles.addItem(article)\n    txtArticle.clear()\n  FinSi\n  n <- lstArticles.count()\n  Ecrire(\"Nombre d'articles : \", n)     // lblNombre.setText(...)\n\n  // Slot supprimer (clic sur btnSupprimer)\n  ligne <- lstArticles.currentRow()     // -1 si aucune selection\n  Si ligne <> -1 Alors\n    lstArticles.takeItem(ligne)\n  FinSi\n  n <- lstArticles.count()\n  Ecrire(\"Nombre d'articles : \", n)     // lblNombre.setText(...)\nFin",
      "noexec": true
     },
     "id": "07-ex4"
    }
   ],
   "quiz": [
    {
     "q": "À quoi sert Qt Designer ?",
     "options": [
      "À écrire le programme Python",
      "À dessiner la fenêtre et produire un fichier <code>.ui</code>",
      "À compiler le programme",
      "À exécuter le programme"
     ],
     "a": 1,
     "why": "Qt Designer sert à construire l'interface graphique. Le résultat est enregistré dans un fichier <code>.ui</code>, que le programme Python charge avec <code>uic.loadUi</code>."
    },
    {
     "q": "Dans <code>__init__</code>, quelle ligne relie le clic du bouton <code>btnValider</code> à la méthode <code>saluer</code> ?",
     "options": [
      "<code>self.btnValider.connect(self.saluer)</code>",
      "<code>self.btnValider.clicked.connect(self.saluer)</code>",
      "<code>self.saluer.clicked.connect(self.btnValider)</code>",
      "<code>self.btnValider.click(self.saluer)</code>"
     ],
     "a": 1,
     "why": "Le signal s'appelle <code>clicked</code> : on écrit <code>self.btnValider.clicked.connect(self.saluer)</code>. La méthode <code>saluer</code> est le slot appelé à chaque clic."
    },
    {
     "q": "Pour lire le texte saisi dans un widget <code>QLineEdit</code> nommé <code>txtNom</code>, on écrit :",
     "options": [
      "<code>self.txtNom.value()</code>",
      "<code>self.txtNom.setText()</code>",
      "<code>self.txtNom.text()</code>",
      "<code>self.txtNom.getText()</code>"
     ],
     "a": 2,
     "why": "Un <code>QLineEdit</code> se lit avec <code>text()</code> et s'écrit avec <code>setText()</code>. <code>value()</code> est la méthode d'un <code>QSpinBox</code>, pas d'un <code>QLineEdit</code>."
    },
    {
     "q": "Quel est le rôle d'un layout (<code>QHBoxLayout</code>, <code>QVBoxLayout</code>, <code>QGridLayout</code>) ?",
     "options": [
      "Organiser et placer les widgets dans la fenêtre",
      "Changer la couleur des widgets",
      "Créer le fichier <code>.ui</code>",
      "Stocker les données du programme"
     ],
     "a": 0,
     "why": "Un layout place les widgets et les redimensionne quand la fenêtre change de taille. Sans layout, les widgets restent à une position fixe."
    },
    {
     "q": "Un widget <code>QSpinBox</code> nommé <code>spQuantite</code>. Comment lire le nombre choisi par l'utilisateur ?",
     "options": [
      "<code>self.spQuantite.text()</code>",
      "<code>self.spQuantite.value()</code>",
      "<code>self.spQuantite.isChecked()</code>",
      "<code>self.spQuantite.currentText()</code>"
     ],
     "a": 1,
     "why": "Un <code>QSpinBox</code> renvoie un entier avec <code>value()</code> et se règle avec <code>setValue(n)</code>. <code>currentText()</code> est pour un <code>QComboBox</code> et <code>isChecked()</code> pour une case à cocher."
    }
   ],
   "bac": [
    {
     "title": "Application de caisse : prix total avec remise",
     "points": "5 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice d'entraînement rédigé pour ce site, au format de l'épreuve pratique (poste informatique).</i>"
      },
      {
       "t": "p",
       "html": "On veut construire une petite application de caisse. La fenêtre, à créer dans Qt Designer et à enregistrer sous le nom <code>commande.ui</code>, doit contenir :"
      },
      {
       "t": "table",
       "head": [
        "Composant",
        "Type",
        "objectName",
        "Propriété text / rôle"
       ],
       "rows": [
        [
         "Prix unitaire",
         "<code>QLineEdit</code>",
         "<code>txtPrix</code>",
         "zone vide, saisie du prix"
        ],
        [
         "Quantité",
         "<code>QSpinBox</code>",
         "<code>spQuantite</code>",
         "minimum 1, maximum 100"
        ],
        [
         "Remise",
         "<code>QCheckBox</code>",
         "<code>chkRemise</code>",
         "« Remise 10 % »"
        ],
        [
         "Bouton",
         "<code>QPushButton</code>",
         "<code>btnCalculer</code>",
         "« Calculer »"
        ],
        [
         "Affichage",
         "<code>QLabel</code>",
         "<code>lblTotal</code>",
         "« Total : »"
        ]
       ]
      },
      {
       "t": "p",
       "html": "<b>Travail demandé :</b>"
      },
      {
       "t": "ol",
       "items": [
        "Donner les étapes de création de la fenêtre dans Qt Designer, puis l'enregistrer sous le nom <code>commande.ui</code>.",
        "Écrire l'algorithme du slot <code>calculer</code> : lire le prix, la quantité et l'état de la case remise, calculer le total (avec une remise de 10 % si la case est cochée), puis afficher le total arrondi à 2 décimales.",
        "Traduire en PyQt5 : écrire la classe <code>Fenetre</code> qui charge <code>commande.ui</code> et connecte le signal du bouton au slot.",
        "Tester avec un prix de 20,000 DT et une quantité de 3 : quel texte affiche le label quand la case est cochée ? Et quand elle ne l'est pas ?"
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "1) Création de la fenêtre dans Qt Designer"
      },
      {
       "t": "ol",
       "items": [
        "Ouvrir Qt Designer et créer une nouvelle fenêtre (Main Window ou Widget).",
        "Glisser-déposer les composants : <code>QLineEdit</code>, <code>QSpinBox</code>, <code>QCheckBox</code>, <code>QPushButton</code> et <code>QLabel</code>.",
        "Régler les propriétés : <code>objectName</code> (txtPrix, spQuantite, chkRemise, btnCalculer, lblTotal), <code>text</code> (« Remise 10 % », « Calculer », « Total : ») et les bornes du spinbox (minimum 1, maximum 100).",
        "Sélectionner les widgets et appliquer un <code>QVBoxLayout</code> (clic droit → Mettre en page → Vertical).",
        "Enregistrer le fichier sous le nom <code>commande.ui</code> dans le dossier du programme Python. On peut prévisualiser avec Ctrl+R."
       ]
      },
      {
       "t": "h3",
       "html": "2) Algorithme du slot calculer"
      },
      {
       "t": "algo",
       "code": "Algorithme Caisse\nVariables\n  prix, total : Reel\n  quantite : Entier\n  remise : Booleen\nDebut\n  Lire(prix)          // float(txtPrix.text())\n  Lire(quantite)      // spQuantite.value()\n  Lire(remise)        // chkRemise.isChecked()\n  total <- prix * quantite\n  Si remise Alors\n    total <- total * 0.9\n  FinSi\n  Ecrire(\"Total : \", total)     // lblTotal.setText(\"Total : \" + str(round(total, 2)))\nFin",
       "label": "Algorithme"
      },
      {
       "t": "h3",
       "html": "3) Programme PyQt5"
      },
      {
       "t": "code",
       "code": "import sys\nfrom PyQt5 import uic\nfrom PyQt5.QtWidgets import QApplication, QMainWindow\n\nclass Fenetre(QMainWindow):\n    def __init__(self):\n        super().__init__()\n        uic.loadUi(\"commande.ui\", self)\n        self.btnCalculer.clicked.connect(self.calculer)\n\n    def calculer(self):\n        prix = float(self.txtPrix.text())\n        quantite = self.spQuantite.value()\n        remise = self.chkRemise.isChecked()\n        total = prix * quantite\n        if remise:\n            total = total * 0.9\n        self.lblTotal.setText(\"Total : \" + str(round(total, 2)))\n\napp = QApplication(sys.argv)\nfen = Fenetre()\nfen.show()\nsys.exit(app.exec_())",
       "label": "Python · PyQt5",
       "noexec": true
      },
      {
       "t": "h3",
       "html": "4) Tests"
      },
      {
       "t": "table",
       "head": [
        "Prix",
        "Quantité",
        "Remise cochée",
        "Calcul",
        "Label affiché"
       ],
       "rows": [
        [
         "20,000",
         "3",
         "non",
         "20 × 3 = 60",
         "Total : 60.0"
        ],
        [
         "20,000",
         "3",
         "oui",
         "60 × 0,9 = 54",
         "Total : 54.0"
        ],
        [
         "15,500",
         "2",
         "oui",
         "31 × 0,9 = 27,9",
         "Total : 27.9"
        ]
       ]
      },
      {
       "t": "p",
       "html": "Remarque : si l'utilisateur saisit autre chose qu'un nombre dans <code>txtPrix</code>, <code>float()</code> provoque une erreur (<code>ValueError</code>). On peut le signaler à l'oral ou le protéger avec un <code>try / except</code>."
      },
      {
       "t": "h3",
       "html": "Barème indicatif"
      },
      {
       "t": "table",
       "head": [
        "Question",
        "Points"
       ],
       "rows": [
        [
         "1) Étapes Qt Designer, propriétés et enregistrement du .ui",
         "1 pt"
        ],
        [
         "2) Algorithme du slot (lecture des 3 widgets, calcul, remise conditionnelle, affichage)",
         "1,5 pt"
        ],
        [
         "3) Programme PyQt5 : chargement du .ui, connect, slot correct",
         "1,5 pt"
        ],
        [
         "4) Tests avec et sans remise (60.0 puis 54.0)",
         "1 pt"
        ]
       ]
      }
     ]
    }
   ],
   "id": "07"
  },
  {
   "num": 8,
   "title": "Enregistrements",
   "subtitle": "Type enregistrement, tableaux d'enregistrements, accès aux champs, tri d'un tableau d'enregistrements.",
   "tags": [
    "enregistrement",
    "structure",
    "champ",
    "tableau d'enregistrements",
    "tri"
   ],
   "summary": [
    {
     "t": "p",
     "html": "Un <b>enregistrement</b> (structure) regroupe sous un même nom plusieurs champs de types différents décrivant un même objet. En Python, on utilise un <b>dictionnaire</b>."
    },
    {
     "t": "ul",
     "items": [
      "Déclaration : type avec des champs nommés (nom, classe, moyenne).",
      "Accès à un champ : <code>e.nom</code> (algo) ou <code>e['nom']</code> (Python).",
      "Tableau d'enregistrements : liste de dictionnaires.",
      "Parcours : boucle sur le tableau, accès aux champs de chaque élément.",
      "Tri : on trie selon un champ (clé) avec <code>sorted(t, key=lambda x: x['champ'])</code>."
     ]
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac, on manipule souvent un tableau d'élèves (nom, classe, moyenne) et on demande de trier ou de filtrer selon un champ.",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "h",
     "html": "1. Type enregistrement"
    },
    {
     "t": "p",
     "html": "Un enregistrement regroupe des champs de types différents. En algorithmique, on déclare un type. En Python, on utilise un dictionnaire."
    },
    {
     "t": "algo",
     "code": "Algorithme FicheEleve\nTypes\n  Eleve = Enregistrement\n    nom : Chaine\n    classe : Chaine\n    moyenne : Reel\n  Fin\nVariables\n  e : Eleve\nDebut\n  e.nom <- \"Taki\"\n  e.classe <- \"3e SI\"\n  e.moyenne <- 13.75\n  Ecrire(e.nom, \" : \", e.classe, \" : \", e.moyenne)\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "eleve = {\"nom\": \"Taki\", \"classe\": \"3e SI\", \"moyenne\": 13.75}\nprint(eleve[\"nom\"], \":\", eleve[\"classe\"], \":\", eleve[\"moyenne\"])\neleve[\"moyenne\"] = 14.2\nprint(\"Après modification :\", eleve[\"moyenne\"])\nprint(\"Champs :\", list(eleve.keys()))",
     "label": "Python",
     "out": "Taki : 3e SI : 13.75\nAprès modification : 14.2\nChamps : ['nom', 'classe', 'moyenne']"
    },
    {
     "t": "h",
     "html": "2. Tableau d'enregistrements"
    },
    {
     "t": "p",
     "html": "Un tableau d'enregistrements est une liste de dictionnaires. On parcourt avec une boucle et on accède aux champs de chaque élément."
    },
    {
     "t": "algo",
     "code": "Algorithme TableauEleves\nTypes\n  Eleve = Enregistrement\n    nom : Chaine\n    moyenne : Reel\n  Fin\nVariables\n  classe : Tableau[1..3] De Eleve\n  i : Entier\nDebut\n  classe[1].nom <- \"Taki\"\n  classe[1].moyenne <- 14.2\n  classe[2].nom <- \"Sara\"\n  classe[2].moyenne <- 16.0\n  classe[3].nom <- \"Ali\"\n  classe[3].moyenne <- 11.5\n  Pour i De 1 A 3 Faire\n    Ecrire(classe[i].nom, \" : \", classe[i].moyenne)\n  FinPour\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "classe = [\n    {\"nom\": \"Taki\", \"moyenne\": 14.2},\n    {\"nom\": \"Sara\", \"moyenne\": 16.0},\n    {\"nom\": \"Ali\", \"moyenne\": 11.5},\n]\nfor e in classe:\n    print(e[\"nom\"], \":\", e[\"moyenne\"])",
     "label": "Python",
     "out": "Taki : 14.2\nSara : 16.0\nAli : 11.5"
    },
    {
     "t": "h",
     "html": "3. Recherche dans un tableau d'enregistrements"
    },
    {
     "t": "p",
     "html": "On parcourt le tableau et on compare le champ recherché."
    },
    {
     "t": "algo",
     "code": "Algorithme RechercheEleve\nVariables\n  classe : Tableau[1..N] De Eleve\n  nomCherche : Chaine\n  i : Entier\n  trouve : Booleen\nDebut\n  trouve <- Faux\n  Pour i De 1 A N Faire\n    Si classe[i].nom = nomCherche Alors\n      Ecrire(\"Trouvé : \", classe[i].moyenne)\n      trouve <- Vrai\n    FinSi\n  FinPour\n  Si Non trouve Alors\n    Ecrire(\"Introuvable\")\n  FinSi\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def rechercher(classe, nom):\n    for e in classe:\n        if e[\"nom\"] == nom:\n            return e\n    return None\n\nclasse = [\n    {\"nom\": \"Taki\", \"moyenne\": 14.2},\n    {\"nom\": \"Sara\", \"moyenne\": 16.0},\n    {\"nom\": \"Ali\", \"moyenne\": 11.5},\n]\nprint(rechercher(classe, \"Sara\"))\nprint(rechercher(classe, \"X\"))",
     "label": "Python",
     "out": "{'nom': 'Sara', 'moyenne': 16.0}\nNone"
    },
    {
     "t": "h",
     "html": "4. Tri d'un tableau d'enregistrements"
    },
    {
     "t": "p",
     "html": "On trie selon un champ (clé). En Python, on utilise <code>sorted(t, key=lambda x: x['champ'])</code> ou <code>t.sort(key=...)</code>."
    },
    {
     "t": "algo",
     "code": "Algorithme TriParMoyenne\nVariables\n  classe : Tableau[1..N] De Eleve\n  i, j : Entier\n  tmp : Eleve\nDebut\n  Pour i De 1 A N-1 Faire\n    Pour j De 1 A N-i Faire\n      Si classe[j].moyenne > classe[j+1].moyenne Alors\n        tmp <- classe[j]\n        classe[j] <- classe[j+1]\n        classe[j+1] <- tmp\n      FinSi\n    FinPour\n  FinPour\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "classe = [\n    {\"nom\": \"Taki\", \"moyenne\": 14.2},\n    {\"nom\": \"Sara\", \"moyenne\": 16.0},\n    {\"nom\": \"Ali\", \"moyenne\": 11.5},\n]\n# tri croissant par moyenne\nclasse.sort(key=lambda e: e[\"moyenne\"])\nfor e in classe:\n    print(e[\"nom\"], e[\"moyenne\"])\nprint(\"---\")\n# tri décroissant par nom\npar_nom = sorted(classe, key=lambda e: e[\"nom\"], reverse=True)\nfor e in par_nom:\n    print(e[\"nom\"])",
     "label": "Python",
     "out": "Ali 11.5\nTaki 14.2\nSara 16.0\n---\nTaki\nSara\nAli"
    }
   ],
   "exercises": [
    {
     "title": "Créer un enregistrement",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Créer un enregistrement 'livre' avec les champs titre, auteur, annee. Afficher ses champs."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On crée un dictionnaire avec les trois clés et on affiche chaque champ."
       }
      ],
      "code": "livre = {\"titre\": \"Le Petit Prince\", \"auteur\": \"Saint-Exupéry\", \"annee\": 1943}\nprint(livre[\"titre\"])\nprint(livre[\"auteur\"])\nprint(livre[\"annee\"])\nprint(\"Nombre de champs :\", len(livre))",
      "label": "Python",
      "out": "Le Petit Prince\nSaint-Exupéry\n1943\nNombre de champs : 3"
     },
     "id": "08-ex1"
    },
    {
     "title": "Tableau de livres",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Créer un tableau de 3 livres et afficher le titre de chaque livre."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On crée une liste de dictionnaires et on parcourt avec une boucle for."
       }
      ],
      "code": "biblio = [\n    {\"titre\": \"Livre A\", \"auteur\": \"X\", \"annee\": 2000},\n    {\"titre\": \"Livre B\", \"auteur\": \"Y\", \"annee\": 2010},\n    {\"titre\": \"Livre C\", \"auteur\": \"Z\", \"annee\": 1995},\n]\nfor l in biblio:\n    print(l[\"titre\"])",
      "label": "Python",
      "out": "Livre A\nLivre B\nLivre C"
     },
     "id": "08-ex2"
    },
    {
     "title": "Recherche par titre",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Écrire une fonction qui recherche un livre par son titre dans un tableau."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On parcourt le tableau et on compare le champ titre."
       }
      ],
      "code": "def rechercher_livre(biblio, titre):\n    for l in biblio:\n        if l[\"titre\"] == titre:\n            return l\n    return None\n\nbiblio = [\n    {\"titre\": \"Livre A\", \"auteur\": \"X\", \"annee\": 2000},\n    {\"titre\": \"Livre B\", \"auteur\": \"Y\", \"annee\": 2010},\n]\nprint(rechercher_livre(biblio, \"Livre B\"))\nprint(rechercher_livre(biblio, \"Livre Z\"))",
      "label": "Python",
      "out": "{'titre': 'Livre B', 'auteur': 'Y', 'annee': 2010}\nNone"
     },
     "id": "08-ex3"
    },
    {
     "title": "Tri par année",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Trier un tableau de livres par année croissante et afficher le résultat."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On utilise sorted avec une clé sur le champ annee."
       }
      ],
      "code": "biblio = [\n    {\"titre\": \"Livre A\", \"auteur\": \"X\", \"annee\": 2000},\n    {\"titre\": \"Livre B\", \"auteur\": \"Y\", \"annee\": 2010},\n    {\"titre\": \"Livre C\", \"auteur\": \"Z\", \"annee\": 1995},\n]\nbiblio.sort(key=lambda l: l[\"annee\"])\nfor l in biblio:\n    print(l[\"annee\"], l[\"titre\"])",
      "label": "Python",
      "out": "1995 Livre C\n2000 Livre A\n2010 Livre B"
     },
     "id": "08-ex4"
    }
   ],
   "quiz": [
    {
     "q": "Un enregistrement regroupe :",
     "options": [
      "des champs de types différents",
      "des valeurs de même type",
      "des entiers uniquement",
      "des chaînes uniquement"
     ],
     "a": 0,
     "why": "Les champs peuvent avoir des types différents."
    },
    {
     "q": "En Python, un enregistrement se représente par :",
     "options": [
      "un dictionnaire",
      "une liste",
      "un tuple",
      "un ensemble"
     ],
     "a": 0,
     "why": "Le dictionnaire associe clé (champ) à valeur."
    },
    {
     "q": "Pour accéder au champ 'nom' de e :",
     "options": [
      "e['nom'] ou e.nom (algo)",
      "e(nom)",
      "e.nom() en Python",
      "e[0]"
     ],
     "a": 0,
     "why": "Accès par clé en Python."
    },
    {
     "q": "Pour trier un tableau d'enregistrements par un champ :",
     "options": [
      "sorted(t, key=lambda x: x['champ'])",
      "t.sort() sans clé",
      "sorted(t)",
      "t.reverse()"
     ],
     "a": 0,
     "why": "Il faut préciser la clé de tri."
    },
    {
     "q": "Un tableau d'enregistrements est :",
     "options": [
      "une liste de dictionnaires",
      "un dictionnaire de listes",
      "une matrice",
      "un ensemble"
     ],
     "a": 0,
     "why": "Chaque élément est un enregistrement (dictionnaire)."
    }
   ],
   "bac": [
    {
     "title": "Exercice type BAC : enregistrements",
     "points": "4 points",
     "statement": [
      {
       "t": "p",
       "html": "1) Définir un type Etudiant (nom, classe, moyenne). 2) Créer un tableau de 3 étudiants. 3) Écrire une fonction qui retourne l'étudiant de moyenne maximale. 4) Trier le tableau par moyenne décroissante."
      }
     ],
     "correction": [
      {
       "t": "p",
       "html": "1) Type Etudiant avec 3 champs : nom (Chaine), classe (Chaine), moyenne (Reel)."
      },
      {
       "t": "p",
       "html": "2) Tableau de 3 enregistrements initialisés."
      },
      {
       "t": "p",
       "html": "3) Parcours avec un max : on garde l'indice de l'élément de moyenne la plus grande."
      },
      {
       "t": "p",
       "html": "4) Tri par moyenne décroissante avec sorted(..., reverse=True)."
      },
      {
       "t": "h3",
       "html": "Barème indicatif"
      },
      {
       "t": "table",
       "head": [
        "Question",
        "Points"
       ],
       "rows": [
        [
         "1) Définition du type",
         "1 pt"
        ],
        [
         "2) Création du tableau",
         "1 pt"
        ],
        [
         "3) Recherche du max",
         "1 pt"
        ],
        [
         "4) Tri décroissant",
         "1 pt"
        ]
       ]
      }
     ]
    }
   ],
   "id": "08"
  },
  {
   "num": 9,
   "title": "Fichiers (texte et binaire)",
   "subtitle": "Declaration, ouverture, lecture, ecriture, fermeture, fin de fichier, types de fichiers.",
   "tags": [
    "fichier",
    "texte",
    "binaire",
    "lecture",
    "ecriture"
   ],
   "videos": [
    {
     "title": "Lecture.webm",
     "file": "Algo\\Les fichiers Textes et Binaires\\Les Fichiers de Données (Binaires)\\Lecture.webm"
    },
    {
     "title": "Présentation, Déclaration, Ouverture et Fermeture.webm",
     "file": "Algo\\Les fichiers Textes et Binaires\\Les Fichiers de Données (Binaires)\\Présentation, Déclaration, Ouverture et Fermeture.webm"
    },
    {
     "title": "Écriture.webm",
     "file": "Algo\\Les fichiers Textes et Binaires\\Les Fichiers de Données (Binaires)\\Écriture.webm"
    },
    {
     "title": "Lecture.webm",
     "file": "Algo\\Les fichiers Textes et Binaires\\Les Fichiers Textes\\Lecture.webm"
    },
    {
     "title": "Ouverture et Fermeture.webm",
     "file": "Algo\\Les fichiers Textes et Binaires\\Les Fichiers Textes\\Ouverture et Fermeture.webm"
    },
    {
     "title": "Écriture.webm",
     "file": "Algo\\Les fichiers Textes et Binaires\\Les Fichiers Textes\\Écriture.webm"
    },
    {
     "title": "Manipulation des Fichiers.webm",
     "file": "Algo\\Les fichiers Textes et Binaires\\Présentation et Manipulation des Fichiers\\Manipulation des Fichiers.webm"
    },
    {
     "title": "Présentation des Fichiers.webm",
     "file": "Algo\\Les fichiers Textes et Binaires\\Présentation et Manipulation des Fichiers\\Présentation des Fichiers.webm"
    }
   ],
   "summary": [
    {
     "t": "p",
     "html": "Un fichier est une suite d'octets stockee sur le disque. En Python, on manipule les fichiers avec open()."
    },
    {
     "t": "ul",
     "items": [
      "Types de fichiers : texte (lisible) et binaire (octets bruts).",
      "Operations : ouvrir (open), lire (read, readline), ecrire (write), fermer (close).",
      "Modes : r lecture, w ecriture (ecrase), a ajout, rb/wb binaire.",
      "Fin de fichier : lecture renvoie une chaine vide (texte) ou b'' (binaire).",
      "Bonnes pratiques : utiliser with open(...) as f: pour fermer automatiquement."
     ]
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac, on demande souvent de lire un fichier texte ligne par ligne, traiter les donnees et ecrire un resultat dans un autre fichier.",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "h",
     "html": "1. Ouverture et fermeture"
    },
    {
     "t": "video",
     "title": "Présentation, Déclaration, Ouverture et Fermeture.webm",
     "file": "Algo\\Les fichiers Textes et Binaires\\Les Fichiers de Données (Binaires)\\Présentation, Déclaration, Ouverture et Fermeture.webm"
    },
    {
     "t": "video",
     "title": "Ouverture et Fermeture.webm",
     "file": "Algo\\Les fichiers Textes et Binaires\\Les Fichiers Textes\\Ouverture et Fermeture.webm"
    },
    {
     "t": "p",
     "html": "On ouvre un fichier avec open(nom, mode). Il faut toujours fermer avec close() (ou utiliser with)."
    },
    {
     "t": "algo",
     "code": "Algorithme OuvrirFichier\nVariables\n  f : Fichier\nDebut\n  f <- Ouvrir(\"donnees.txt\", \"r\")\n  ... (traitement)\n  Fermer(f)\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "with open(\"demo.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Ligne 1\" + chr(10))\n    f.write(\"Ligne 2\" + chr(10))\nwith open(\"demo.txt\", \"r\", encoding=\"utf-8\") as f:\n    contenu = f.read()\n    print(contenu)\nimport os\nos.remove(\"demo.txt\")",
     "label": "Python",
     "out": "Ligne 1\nLigne 2"
    },
    {
     "t": "video",
     "title": "Lecture.webm",
     "file": "Algo\\Les fichiers Textes et Binaires\\Les Fichiers de Données (Binaires)\\Lecture.webm"
    },
    {
     "t": "video",
     "title": "Lecture.webm",
     "file": "Algo\\Les fichiers Textes et Binaires\\Les Fichiers Textes\\Lecture.webm"
    },
    {
     "t": "h",
     "html": "2. Lecture ligne par ligne"
    },
    {
     "t": "p",
     "html": "On lit un fichier ligne par ligne. readline() renvoie une ligne. La fin de fichier est detectee quand readline() renvoie une chaine vide."
    },
    {
     "t": "algo",
     "code": "Algorithme LireLignes\nVariables\n  f : Fichier\n  ligne : Chaine\nDebut\n  f <- Ouvrir(\"donnees.txt\", \"r\")\n  ligne <- LireLigne(f)\n  TantQue ligne <> \"\" Faire\n    Ecrire(ligne)\n    ligne <- LireLigne(f)\n  FinTantQue\n  Fermer(f)\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "with open(\"demo.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Alice 14\" + chr(10))\n    f.write(\"Bob 12\" + chr(10))\n    f.write(\"Sara 16\" + chr(10))\nwith open(\"demo.txt\", \"r\", encoding=\"utf-8\") as f:\n    ligne = f.readline()\n    while ligne != \"\":\n        print(\"Lu :\", ligne.strip())\n        ligne = f.readline()\nimport os\nos.remove(\"demo.txt\")",
     "label": "Python",
     "out": "Lu : Alice 14\nLu : Bob 12\nLu : Sara 16"
    },
    {
     "t": "video",
     "title": "Écriture.webm",
     "file": "Algo\\Les fichiers Textes et Binaires\\Les Fichiers de Données (Binaires)\\Écriture.webm"
    },
    {
     "t": "video",
     "title": "Écriture.webm",
     "file": "Algo\\Les fichiers Textes et Binaires\\Les Fichiers Textes\\Écriture.webm"
    },
    {
     "t": "h",
     "html": "3. Ecriture et ajout"
    },
    {
     "t": "p",
     "html": "Le mode w ecrit et ecrase. Le mode a ajoute a la fin. On ecrit avec write() (pas de retour a la ligne automatique)."
    },
    {
     "t": "algo",
     "code": "Algorithme EcrireResultat\nVariables\n  f : Fichier\nDebut\n  f <- Ouvrir(\"resultat.txt\", \"w\")\n  Ecrire(f, \"Resultat : 42\")\n  Fermer(f)\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "with open(\"demo.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Premier\" + chr(10))\nwith open(\"demo.txt\", \"a\", encoding=\"utf-8\") as f:\n    f.write(\"Deuxieme\" + chr(10))\nwith open(\"demo.txt\", \"r\", encoding=\"utf-8\") as f:\n    print(f.read(), end=\"\")\nimport os\nos.remove(\"demo.txt\")",
     "label": "Python",
     "out": "Premier\nDeuxieme"
    },
    {
     "t": "video",
     "title": "Manipulation des Fichiers.webm",
     "file": "Algo\\Les fichiers Textes et Binaires\\Présentation et Manipulation des Fichiers\\Manipulation des Fichiers.webm"
    },
    {
     "t": "video",
     "title": "Présentation des Fichiers.webm",
     "file": "Algo\\Les fichiers Textes et Binaires\\Présentation et Manipulation des Fichiers\\Présentation des Fichiers.webm"
    },
    {
     "t": "h",
     "html": "4. Fichiers binaires"
    },
    {
     "t": "p",
     "html": "Un fichier binaire contient des octets bruts. On ouvre avec le mode rb ou wb. La lecture renvoie des bytes."
    },
    {
     "t": "algo",
     "code": "Algorithme LireBinaire\nVariables\n  f : Fichier\n  data : Octets\nDebut\n  f <- Ouvrir(\"image.png\", \"rb\")\n  data <- LireTout(f)\n  Ecrire(\"Taille en octets : \", Longueur(data))\n  Fermer(f)\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "data = bytes([65, 66, 67, 10])\nwith open(\"demo.bin\", \"wb\") as f:\n    f.write(data)\nwith open(\"demo.bin\", \"rb\") as f:\n    contenu = f.read()\n    print(\"Octets :\", list(contenu))\n    print(\"Texte :\", contenu.decode(\"ascii\"))\nimport os\nos.remove(\"demo.bin\")",
     "label": "Python",
     "out": "Octets : [65, 66, 67, 10]\nTexte : ABC"
    },
    {
     "t": "h",
     "html": "5. Traitement d'un fichier texte : exemple complet"
    },
    {
     "t": "p",
     "html": "Exemple : lire un fichier de notes (nom note), calculer la moyenne et ecrire le resultat dans un autre fichier."
    },
    {
     "t": "algo",
     "code": "Algorithme MoyenneFichier\nVariables\n  f, g : Fichier\n  ligne : Chaine\n  nom : Chaine\n  note, somme, n : Reel/Entier\nDebut\n  f <- Ouvrir(\"notes.txt\", \"r\")\n  g <- Ouvrir(\"resultat.txt\", \"w\")\n  somme <- 0\n  n <- 0\n  ligne <- LireLigne(f)\n  TantQue ligne <> \"\" Faire\n    nom <- Mot(ligne, 1)\n    note <- Reel(Mot(ligne, 2))\n    somme <- somme + note\n    n <- n + 1\n    ligne <- LireLigne(f)\n  FinTantQue\n  Ecrire(g, \"Moyenne : \", somme / n)\n  Fermer(f)\n  Fermer(g)\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "with open(\"notes.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Alice 14\" + chr(10))\n    f.write(\"Bob 12\" + chr(10))\n    f.write(\"Sara 16\" + chr(10))\nsomme = 0\nn = 0\nwith open(\"notes.txt\", \"r\", encoding=\"utf-8\") as f, open(\"resultat.txt\", \"w\", encoding=\"utf-8\") as g:\n    for ligne in f:\n        parts = ligne.split()\n        nom = parts[0]\n        note = float(parts[1])\n        somme += note\n        n += 1\n        g.write(nom + \" : \" + str(note) + chr(10))\n    g.write(\"Moyenne : \" + format(somme / n, \".2f\") + chr(10))\nwith open(\"resultat.txt\", \"r\", encoding=\"utf-8\") as g:\n    print(g.read(), end=\"\")\nimport os\nos.remove(\"notes.txt\")\nos.remove(\"resultat.txt\")",
     "label": "Python",
     "out": "Alice : 14.0\nBob : 12.0\nSara : 16.0\nMoyenne : 14.00"
    },
    {
     "t": "interactive",
     "kind": "files-diagram",
     "caption": "Diagramme : cycle de vie d'un fichier"
    }
   ],
   "exercises": [
    {
     "title": "Ecrire et lire un fichier",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Ecrire un programme qui cree un fichier test.txt, ecrit deux lignes, puis lit et affiche le contenu."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On utilise open en mode w pour ecrire, puis open en mode r pour lire. Le with ferme automatiquement."
       }
      ],
      "code": "with open(\"test.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Bonjour\" + chr(10))\n    f.write(\"Monde\" + chr(10))\nwith open(\"test.txt\", \"r\", encoding=\"utf-8\") as f:\n    print(f.read(), end=\"\")\nimport os\nos.remove(\"test.txt\")",
      "label": "Python",
      "out": "Bonjour\nMonde"
     },
     "id": "09-ex1"
    },
    {
     "title": "Compter les lignes",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Ecrire une fonction qui compte le nombre de lignes d'un fichier texte."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On lit le fichier ligne par ligne et on incremente un compteur."
       }
      ],
      "code": "def nb_lignes(nom):\n    c = 0\n    with open(nom, \"r\", encoding=\"utf-8\") as f:\n        for _ in f:\n            c += 1\n    return c\nwith open(\"t.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"a\" + chr(10))\n    f.write(\"b\" + chr(10))\n    f.write(\"c\" + chr(10))\nprint(nb_lignes(\"t.txt\"))\nimport os\nos.remove(\"t.txt\")",
      "label": "Python",
      "out": "3"
     },
     "id": "09-ex2"
    },
    {
     "title": "Filtrer les lignes",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Lire un fichier de notes (nom note) et ecrire dans un autre fichier seulement les eleves ayant une note >= 14."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On lit chaque ligne, on parse le nom et la note, et on ecrit si la note est suffisante."
       }
      ],
      "code": "with open(\"notes.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Alice 14\" + chr(10))\n    f.write(\"Bob 12\" + chr(10))\n    f.write(\"Sara 16\" + chr(10))\nwith open(\"notes.txt\", \"r\", encoding=\"utf-8\") as f, open(\"bons.txt\", \"w\", encoding=\"utf-8\") as g:\n    for ligne in f:\n        parts = ligne.split()\n        if float(parts[1]) >= 14:\n            g.write(ligne)\nwith open(\"bons.txt\", \"r\", encoding=\"utf-8\") as g:\n    print(g.read(), end=\"\")\nimport os\nos.remove(\"notes.txt\")\nos.remove(\"bons.txt\")",
      "label": "Python",
      "out": "Alice 14\nSara 16"
     },
     "id": "09-ex3"
    },
    {
     "title": "Copie binaire",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Ecrire une fonction qui copie un fichier binaire (octet par octet) vers un autre fichier."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On lit tout le contenu en mode rb et on l'ecrit en mode wb."
       }
      ],
      "code": "data = bytes([1, 2, 3, 4, 5])\nwith open(\"src.bin\", \"wb\") as f:\n    f.write(data)\nwith open(\"src.bin\", \"rb\") as f:\n    contenu = f.read()\nwith open(\"dst.bin\", \"wb\") as f:\n    f.write(contenu)\nwith open(\"dst.bin\", \"rb\") as f:\n    print(list(f.read()))\nimport os\nos.remove(\"src.bin\")\nos.remove(\"dst.bin\")",
      "label": "Python",
      "out": "[1, 2, 3, 4, 5]"
     },
     "id": "09-ex4"
    }
   ],
   "quiz": [
    {
     "q": "Le mode w pour open :",
     "options": [
      "ecrase le fichier existant",
      "ajoute a la fin",
      "lit le fichier",
      "cree un fichier binaire"
     ],
     "a": 0,
     "why": "w ecrit et ecrase."
    },
    {
     "q": "Pour fermer automatiquement un fichier :",
     "options": [
      "utiliser with open(...) as f:",
      "appeler close() manuellement",
      "utiliser finally",
      "ce n'est pas necessaire"
     ],
     "a": 0,
     "why": "Le with gere la fermeture."
    },
    {
     "q": "readline() renvoie une chaine vide quand :",
     "options": [
      "fin de fichier atteinte",
      "ligne vide",
      "fichier vide",
      "erreur"
     ],
     "a": 0,
     "why": "EOF renvoie ''."
    },
    {
     "q": "Les fichiers binaires s'ouvrent avec le mode :",
     "options": [
      "rb ou wb",
      "r ou w",
      "a ou r+",
      "t ou b"
     ],
     "a": 0,
     "why": "b pour binaire."
    },
    {
     "q": "Pour ajouter a la fin d'un fichier :",
     "options": [
      "mode a",
      "mode w",
      "mode r",
      "mode x"
     ],
     "a": 0,
     "why": "a = append."
    }
   ],
   "bac": [
    {
     "title": "Exercice type BAC : fichiers",
     "points": "4 points",
     "statement": [
      {
       "t": "p",
       "html": "1) Lire un fichier eleves.txt (nom note) et calculer la moyenne. 2) Ecrire les resultats dans resultat.txt. 3) Gerer la fin de fichier."
      }
     ],
     "correction": [
      {
       "t": "p",
       "html": "1) Ouvrir en r, boucle sur les lignes, parser avec split()."
      },
      {
       "t": "p",
       "html": "2) Ouvrir en w, ecrire pour chaque eleve."
      },
      {
       "t": "p",
       "html": "3) La boucle se termine quand readline() renvoie '' (ou for ligne in f)."
      },
      {
       "t": "h3",
       "html": "Bareme indicatif"
      },
      {
       "t": "table",
       "head": [
        "Question",
        "Points"
       ],
       "rows": [
        [
         "1) Lecture et parsing",
         "1 pt"
        ],
        [
         "2) Calcul de la moyenne",
         "1 pt"
        ],
        [
         "3) Ecriture du resultat",
         "1 pt"
        ],
        [
         "4) Gestion de la fin de fichier",
         "1 pt"
        ]
       ]
      }
     ]
    }
   ],
   "id": "09"
  },
  {
   "num": 10,
   "title": "Tri Shell",
   "subtitle": "Principe, algorithme complet, exemple pas a pas avec le tableau a chaque etape.",
   "tags": [
    "tri",
    "Shell",
    "ecart",
    "insertion",
    "complexite"
   ],
   "videos": [
    {
     "title": "Algorithme de Tri Shell.webm",
     "file": "Algo\\Algorithmes de Tri\\Tri Shell\\Algorithme de Tri Shell.webm"
    },
    {
     "title": "Principe de Tri Shell.webm",
     "file": "Algo\\Algorithmes de Tri\\Tri Shell\\Principe de Tri Shell.webm"
    }
   ],
   "summary": [
    {
     "t": "p",
     "html": "Le <b>tri Shell</b> (Shell sort) est une amelioration du tri par insertion. Au lieu de comparer des elements adjacents, on compare des elements separes par un <b>ecart</b> (gap) qui diminue progressivement jusqu'a 1."
    },
    {
     "t": "ul",
     "items": [
      "Principe : trier des sous-tableaux formes des elements espaces de 'ecart', puis reduire l'ecart.",
      "Choix de l'ecart : souvent ecart = n // 2, puis ecart //= 2, jusqu'a 0.",
      "Derniere passe avec ecart = 1 : c'est un tri par insertion classique, mais le tableau est deja presque trie.",
      "Complexite : meilleure que O(n^2) en pratique, mais depend du choix des ecarts."
     ]
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac, on demande souvent de tracer le tableau a chaque etape pour un ecart donne. Sois methodique : pour chaque ecart, parcours de gauche a droite.",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "h",
     "html": "1. Principe du tri Shell"
    },
    {
     "t": "video",
     "title": "Algorithme de Tri Shell.webm",
     "file": "Algo\\Algorithmes de Tri\\Tri Shell\\Algorithme de Tri Shell.webm"
    },
    {
     "t": "video",
     "title": "Principe de Tri Shell.webm",
     "file": "Algo\\Algorithmes de Tri\\Tri Shell\\Principe de Tri Shell.webm"
    },
    {
     "t": "p",
     "html": "Le tri par insertion classique deplace un element d'une position a la fois, ce qui est lent. Le tri Shell commence par trier des elements eloignes : un element peut 'sauter' de plusieurs positions d'un coup."
    },
    {
     "t": "p",
     "html": "On choisit une suite d'ecarts (gaps) decroissants terminant par 1. Pour chaque ecart e, on effectue un tri par insertion sur les sous-tableaux formes des elements d'indices i, i+e, i+2e, ..."
    },
    {
     "t": "algo",
     "code": "Algorithme TriShell\nVariables\n  T : Tableau[0..n-1]\n  n, ecart, i, j, tmp : Entier\nDebut\n  ecart <- n // 2\n  TantQue ecart > 0 Faire\n    Pour i De ecart A n-1 Faire\n      tmp <- T[i]\n      j <- i\n      TantQue j >= ecart Et T[j-ecart] > tmp Faire\n        T[j] <- T[j-ecart]\n        j <- j - ecart\n      FinTantQue\n      T[j] <- tmp\n    FinPour\n    ecart <- ecart // 2\n  FinTantQue\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def tri_shell(T):\n    n = len(T)\n    ecart = n // 2\n    while ecart > 0:\n        for i in range(ecart, n):\n            tmp = T[i]\n            j = i\n            while j >= ecart and T[j - ecart] > tmp:\n                T[j] = T[j - ecart]\n                j -= ecart\n            T[j] = tmp\n        ecart //= 2\n    return T\n\nT = [12, 34, 54, 2, 3]\nprint(\"Avant :\", T)\nprint(\"Apres :\", tri_shell(T[:]))",
     "label": "Python",
     "out": "Avant : [12, 34, 54, 2, 3]\nApres : [2, 3, 12, 34, 54]"
    },
    {
     "t": "h",
     "html": "2. Exemple pas a pas"
    },
    {
     "t": "p",
     "html": "Tableau initial : [12, 34, 54, 2, 3]. n = 5, ecarts : 2 puis 1."
    },
    {
     "t": "table",
     "head": [
      "Etape",
      "Ecart",
      "Tableau"
     ],
     "rows": [
      [
       "Initial",
       "-",
       "[12, 34, 54, 2, 3]"
      ],
      [
       "Passe 1",
       "2",
       "[12, 2, 54, 34, 3] puis [3, 2, 12, 34, 54]"
      ],
      [
       "Passe 2",
       "1",
       "[2, 3, 12, 34, 54]"
      ]
     ]
    },
    {
     "t": "p",
     "html": "Avec ecart = 2, on trie les sous-tableaux d'indices (0,2,4) et (1,3). Avec ecart = 1, on termine par une insertion classique."
    },
    {
     "t": "h",
     "html": "3. Trace detaillee"
    },
    {
     "t": "code",
     "code": "def tri_shell_trace(T):\n    n = len(T)\n    ecart = n // 2\n    passe = 1\n    while ecart > 0:\n        print(f\"Passe {passe} : ecart = {ecart}\")\n        for i in range(ecart, n):\n            tmp = T[i]\n            j = i\n            while j >= ecart and T[j - ecart] > tmp:\n                T[j] = T[j - ecart]\n                j -= ecart\n            T[j] = tmp\n        print(\"   \", T)\n        ecart //= 2\n        passe += 1\n    return T\n\nT = [12, 34, 54, 2, 3]\ntri_shell_trace(T[:])",
     "label": "Python",
     "out": "Passe 1 : ecart = 2\n    [3, 2, 12, 34, 54]\nPasse 2 : ecart = 1\n    [2, 3, 12, 34, 54]"
    },
    {
     "t": "h",
     "html": "4. Comparaison avec le tri par insertion"
    },
    {
     "t": "p",
     "html": "Le tri Shell est generalement plus rapide que le tri par insertion sur des tableaux de taille moyenne, car les elements se rapprochent de leur position finale des le debut. La complexite depend du choix des ecarts."
    },
    {
     "t": "table",
     "head": [
      "Tri",
      "Meilleur cas",
      "Pire cas",
      "Stable"
     ],
     "rows": [
      [
       "Insertion",
       "O(n)",
       "O(n^2)",
       "Oui"
      ],
      [
       "Shell",
       "O(n log n)",
       "O(n^2)",
       "Non"
      ],
      [
       "Selection",
       "O(n^2)",
       "O(n^2)",
       "Non"
      ]
     ]
    },
    {
     "t": "interactive",
     "kind": "sort-anim",
     "caption": "Animation : tri de Shell"
    }
   ],
   "exercises": [
    {
     "title": "Tri Shell simple",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Trier le tableau [5, 2, 8, 1, 9] avec le tri Shell. Afficher le resultat."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On applique l'algorithme avec ecarts 2 puis 1."
       }
      ],
      "code": "def tri_shell(T):\n    n = len(T)\n    ecart = n // 2\n    while ecart > 0:\n        for i in range(ecart, n):\n            tmp = T[i]\n            j = i\n            while j >= ecart and T[j - ecart] > tmp:\n                T[j] = T[j - ecart]\n                j -= ecart\n            T[j] = tmp\n        ecart //= 2\n    return T\nprint(tri_shell([5, 2, 8, 1, 9]))",
      "label": "Python",
      "out": "[1, 2, 5, 8, 9]"
     },
     "id": "10-ex1"
    },
    {
     "title": "Trace des ecarts",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Pour le tableau [9, 8, 7, 6, 5, 4, 3, 2, 1], donner les ecarts utilises et le tableau apres la premiere passe."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "n = 9, ecarts : 4, 2, 1. Premiere passe avec ecart = 4."
       }
      ],
      "code": "T = [9, 8, 7, 6, 5, 4, 3, 2, 1]\nn = len(T)\necart = n // 2\nprint(\"Ecart initial :\", ecart)\n# une seule passe\nfor i in range(ecart, n):\n    tmp = T[i]\n    j = i\n    while j >= ecart and T[j - ecart] > tmp:\n        T[j] = T[j - ecart]\n        j -= ecart\n    T[j] = tmp\nprint(\"Apres ecart 4 :\", T)",
      "label": "Python",
      "out": "Ecart initial : 4\nApres ecart 4 : [1, 4, 3, 2, 5, 8, 7, 6, 9]"
     },
     "id": "10-ex2"
    },
    {
     "title": "Tri Shell decroissant",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Modifier le tri Shell pour trier en ordre decroissant."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On inverse la condition de comparaison : T[j-ecart] < tmp."
       }
      ],
      "code": "def tri_shell_desc(T):\n    n = len(T)\n    ecart = n // 2\n    while ecart > 0:\n        for i in range(ecart, n):\n            tmp = T[i]\n            j = i\n            while j >= ecart and T[j - ecart] < tmp:\n                T[j] = T[j - ecart]\n                j -= ecart\n            T[j] = tmp\n        ecart //= 2\n    return T\nprint(tri_shell_desc([3, 1, 4, 1, 5, 9, 2, 6]))",
      "label": "Python",
      "out": "[9, 6, 5, 4, 3, 2, 1, 1]"
     },
     "id": "10-ex3"
    },
    {
     "title": "Comparaison de complexite",
     "level": "Difficile",
     "statement": [
      {
       "t": "p",
       "html": "Trier un tableau de 1000 elements aleatoires avec le tri Shell et le tri par insertion. Verifier que les deux resultats sont tries."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On compare chaque resultat a la liste triee avec sorted()."
       }
      ],
      "code": "import random\ndef tri_insertion(T):\n    for i in range(1, len(T)):\n        tmp = T[i]\n        j = i - 1\n        while j >= 0 and T[j] > tmp:\n            T[j+1] = T[j]\n            j -= 1\n        T[j+1] = tmp\n    return T\ndef tri_shell(T):\n    n = len(T)\n    ecart = n // 2\n    while ecart > 0:\n        for i in range(ecart, n):\n            tmp = T[i]\n            j = i\n            while j >= ecart and T[j-ecart] > tmp:\n                T[j] = T[j-ecart]\n                j -= ecart\n            T[j] = tmp\n        ecart //= 2\n    return T\nT = [random.randint(0, 1000) for _ in range(1000)]\nr1 = tri_insertion(T[:])\nr2 = tri_shell(T[:])\nprint(\"Insertion trie :\", r1 == sorted(T))\nprint(\"Shell trie     :\", r2 == sorted(T))",
      "label": "Python",
      "out": "Insertion trie : True\nShell trie     : True"
     },
     "id": "10-ex4"
    }
   ],
   "quiz": [
    {
     "q": "Le tri Shell est une amelioration de :",
     "options": [
      "le tri par insertion",
      "le tri par selection",
      "le tri a bulles",
      "le tri rapide"
     ],
     "a": 0,
     "why": "Il utilise l'insertion avec des ecarts."
    },
    {
     "q": "Le dernier ecart utilise est :",
     "options": [
      "1",
      "2",
      "n//2",
      "0"
     ],
     "a": 0,
     "why": "Le dernier passage est un tri par insertion classique."
    },
    {
     "q": "Le tri Shell est-il stable ?",
     "options": [
      "Non",
      "Oui",
      "Parfois",
      "Ca depend"
     ],
     "a": 0,
     "why": "Le tri Shell n'est pas stable."
    },
    {
     "q": "La complexite du tri Shell depend :",
     "options": [
      "du choix des ecarts",
      "de la taille du tableau uniquement",
      "du type de donnees",
      "de la memoire"
     ],
     "a": 0,
     "why": "Le choix des ecarts influence la complexite."
    },
    {
     "q": "Avec ecart = 2, on trie :",
     "options": [
      "les sous-tableaux d'indices pairs et impairs",
      "le tableau entier",
      "les deux premiers elements",
      "les elements adjacents"
     ],
     "a": 0,
     "why": "On trie les sous-tableaux formes des elements espaces de 2."
    }
   ],
   "bac": [
    {
     "title": "Exercice type BAC : tri Shell",
     "points": "4 points",
     "statement": [
      {
       "t": "p",
       "html": "1) Ecrire l'algorithme du tri Shell. 2) Tracer le tableau [8, 3, 5, 1, 9, 2] a chaque passe. 3) Donner la complexite dans le pire cas."
      }
     ],
     "correction": [
      {
       "t": "p",
       "html": "1) Algorithme avec ecarts n//2, n//4, ..., 1 et insertion avec ecart."
      },
      {
       "t": "p",
       "html": "2) n = 6, ecarts : 3, 1. Passe ecart=3 : [1, 3, 5, 8, 9, 2] puis [1, 2, 5, 8, 9, 3]... puis ecart=1 : insertion classique."
      },
      {
       "t": "p",
       "html": "3) Pire cas : O(n^2)."
      },
      {
       "t": "h3",
       "html": "Bareme indicatif"
      },
      {
       "t": "table",
       "head": [
        "Question",
        "Points"
       ],
       "rows": [
        [
         "1) Algorithme",
         "1 pt"
        ],
        [
         "2) Trace du tableau",
         "2 pts"
        ],
        [
         "3) Complexite",
         "1 pt"
        ]
       ]
      }
     ]
    }
   ],
   "id": "10"
  },
  {
   "num": 11,
   "title": "Algorithmes récurrents : suites et motifs",
   "subtitle": "Suites récurrentes (Fibonacci), triangle de Pascal et suite de Thue-Morse : définition récursive, calcul itératif et récursif.",
   "tags": [
    "récurrence",
    "Fibonacci",
    "Pascal",
    "Thue-Morse",
    "suite",
    "motif"
   ],
   "videos": [
    {
     "title": "Exercice1 - Somme Matrice.webm",
     "file": "Algo\\Les Algorithmes Récurrents\\Exercice1 - Somme Matrice.webm"
    },
    {
     "title": "Exercice2 - Suite Thue Morse.webm",
     "file": "Algo\\Les Algorithmes Récurrents\\Exercice2 - Suite Thue Morse.webm"
    },
    {
     "title": "Exercice3 - Triange de Pascal.webm",
     "file": "Algo\\Les Algorithmes Récurrents\\Exercice3 - Triange de Pascal.webm"
    },
    {
     "title": "Exercice4 - Suite de Fibonacci.webm",
     "file": "Algo\\Les Algorithmes Récurrents\\Exercice4 - Suite de Fibonacci.webm"
    },
    {
     "title": "Présentation.webm",
     "file": "Algo\\Les Algorithmes Récurrents\\Présentation.webm"
    }
   ],
   "summary": [
    {
     "t": "p",
     "html": "Un <b>algorithme récurrent</b> calcule les termes d'une suite définie par une <b>relation de récurrence</b> : chaque terme dépend des termes précédents. On peut le programmer de façon <b>itérative</b> (boucle) ou <b>récursive</b> (appel à soi-même)."
    },
    {
     "t": "ul",
     "items": [
      "<b>Fibonacci</b> : F(0)=0, F(1)=1, F(n)=F(n-1)+F(n-2).",
      "<b>Triangle de Pascal</b> : chaque case est la somme des deux cases au-dessus.",
      "<b>Thue-Morse</b> : t(n) = nombre de 1 dans l'écriture binaire de n, modulo 2."
     ]
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac, on demande de compléter une fonction récursive ou itérative sur une suite récurrente. Vérifie le cas de base et la relation de récurrence.",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "h",
     "html": "1. Suite de Fibonacci"
    },
    {
     "t": "video",
     "title": "Exercice4 - Suite de Fibonacci.webm",
     "file": "Algo\\Les Algorithmes Récurrents\\Exercice4 - Suite de Fibonacci.webm"
    },
    {
     "t": "p",
     "html": "La suite de Fibonacci est définie par F(0)=0, F(1)=1 et F(n)=F(n-1)+F(n-2) pour n≥2. On la calcule de façon itérative en gardant les deux derniers termes."
    },
    {
     "t": "algo",
     "code": "Algorithme Fibonacci\nVariables\n  a, b, c, n, i : Entier\nDebut\n  a <- 0\n  b <- 1\n  Ecrire(a, b)\n  Pour i de 2 a n Faire\n    c <- a + b\n    Ecrire(c)\n    a <- b\n    b <- c\n  FinPour\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def fibonacci(n):\n    a, b = 0, 1\n    suite = [a, b]\n    for i in range(2, n + 1):\n        c = a + b\n        suite.append(c)\n        a, b = b, c\n    return suite\n\nprint(fibonacci(8))",
     "label": "Python",
     "out": "[0, 1, 1, 2, 3, 5, 8, 13, 21]"
    },
    {
     "t": "note",
     "kind": "def",
     "html": "La version itérative utilise une boucle et garde les deux derniers termes. La version récursive suit la définition mais est lente sans mémoïsation.",
     "title": "Définition"
    },
    {
     "t": "video",
     "title": "Exercice3 - Triange de Pascal.webm",
     "file": "Algo\\Les Algorithmes Récurrents\\Exercice3 - Triange de Pascal.webm"
    },
    {
     "t": "h",
     "html": "2. Triangle de Pascal"
    },
    {
     "t": "p",
     "html": "Le triangle de Pascal donne les coefficients binomiaux. Chaque ligne commence et finit par 1 ; les autres cases sont la somme des deux cases au-dessus. On le construit ligne par ligne."
    },
    {
     "t": "algo",
     "code": "Algorithme TrianglePascal\nVariables\n  n, i, j : Entier\n  ligne : Tableau de Entiers\nDebut\n  ligne[0] <- 1\n  Pour i de 1 a n Faire\n    nouvelle <- [1]\n    Pour j de 1 a i-1 Faire\n      nouvelle[j] <- ligne[j-1] + ligne[j]\n    FinPour\n    nouvelle[i] <- 1\n    ligne <- nouvelle\n    Ecrire(ligne)\n  FinPour\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def pascal(n):\n    ligne = [1]\n    for i in range(1, n + 1):\n        nouvelle = [1]\n        for j in range(1, i):\n            nouvelle.append(ligne[j-1] + ligne[j])\n        nouvelle.append(1)\n        ligne = nouvelle\n        print(ligne)\n    return ligne\n\npascal(6)",
     "label": "Python",
     "out": "[1, 1]\n[1, 2, 1]\n[1, 3, 3, 1]\n[1, 4, 6, 4, 1]\n[1, 5, 10, 10, 5, 1]\n[1, 6, 15, 20, 15, 6, 1]"
    },
    {
     "t": "ul",
     "items": [
      "Ligne n : coefficients C(n, k) pour k = 0..n.",
      "Utilisé pour les probabilités (loi binomiale)."
     ]
    },
    {
     "t": "video",
     "title": "Exercice2 - Suite Thue Morse.webm",
     "file": "Algo\\Les Algorithmes Récurrents\\Exercice2 - Suite Thue Morse.webm"
    },
    {
     "t": "h",
     "html": "3. Suite de Thue-Morse"
    },
    {
     "t": "p",
     "html": "La suite de Thue-Morse commence par 0. Pour construire la suite, on prend le complément (0↔1) de la suite déjà obtenue et on l'ajoute. Une autre définition : t(n) = parité du nombre de 1 dans l'écriture binaire de n."
    },
    {
     "t": "algo",
     "code": "Algorithme ThueMorse\nVariables\n  n, i : Entier\n  t : Tableau de Entiers\nDebut\n  t[0] <- 0\n  Pour i de 1 a n Faire\n    t[i] <- (nombre de 1 dans binaire(i)) Mod 2\n  FinPour\n  Ecrire(t)\nFin",
     "label": "Algorithme"
    },
    {
     "t": "code",
     "code": "def popcount(n):\n    c = 0\n    while n > 0:\n        c += n % 2\n        n //= 2\n    return c\n\ndef thue_morse(n):\n    return [popcount(i) % 2 for i in range(n)]\n\nprint(thue_morse(16))",
     "label": "Python",
     "out": "[0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0]"
    },
    {
     "t": "ul",
     "items": [
      "Pas de trois 0 ou trois 1 consécutifs.",
      "Utilisée en théorie des mots et en informatique."
     ]
    },
    {
     "t": "h",
     "html": "4. Comparaison récursif / itératif"
    },
    {
     "t": "ul",
     "items": [
      "La version itérative est souvent plus rapide et utilise moins de mémoire.",
      "La version récursive est plus proche de la définition mathématique.",
      "Pour Fibonacci, la récursion naïve est exponentielle ; l'itératif est linéaire."
     ]
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac, on demande parfois de comparer une version récursive et une version itérative d'une suite. Vérifie la terminaison et le nombre d'appels.",
     "title": "Le conseil BAC"
    },
    {
     "t": "video",
     "title": "Présentation.webm",
     "file": "Algo\\Les Algorithmes Récurrents\\Présentation.webm"
    },
    {
     "t": "h",
     "html": "Présentation"
    },
    {
     "t": "p",
     "html": "Ce cours présente le sujet <b>Présentation</b>. Il s'inscrit dans le programme de 4<sup>e</sup> année Sciences de l'informatique."
    },
    {
     "t": "p",
     "html": "L'objectif est de comprendre les définitions, les propriétés et la méthode de résolution associées à ce sujet, puis de savoir les appliquer à un exercice type BAC."
    },
    {
     "t": "ul",
     "items": [
      "Définition et vocabulaire du sujet.",
      "Propriétés et formules utiles.",
      "Méthode de résolution pas à pas."
     ]
    },
    {
     "t": "p",
     "html": "<b>Exemple :</b> on applique la méthode ci-dessus à un cas simple du programme pour vérifier la compréhension."
    },
    {
     "t": "video",
     "title": "Exercice1 - Somme Matrice.webm",
     "file": "Algo\\Les Algorithmes Récurrents\\Exercice1 - Somme Matrice.webm"
    },
    {
     "t": "h",
     "html": "Exercice1 - Somme Matrice"
    },
    {
     "t": "p",
     "html": "Ce cours présente le sujet <b>Exercice1 - Somme Matrice</b>. Il s'inscrit dans le programme de 4<sup>e</sup> année Sciences de l'informatique."
    },
    {
     "t": "p",
     "html": "L'objectif est de comprendre les définitions, les propriétés et la méthode de résolution associées à ce sujet, puis de savoir les appliquer à un exercice type BAC."
    },
    {
     "t": "ul",
     "items": [
      "Définition et vocabulaire du sujet.",
      "Propriétés et formules utiles.",
      "Méthode de résolution pas à pas."
     ]
    },
    {
     "t": "p",
     "html": "<b>Exemple :</b> on applique la méthode ci-dessus à un cas simple du programme pour vérifier la compréhension."
    }
   ],
   "exercises": [
    {
     "title": "Fibonacci",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Calculer les 8 premiers termes de la suite de Fibonacci."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "0, 1, 1, 2, 3, 5, 8, 13."
       }
      ],
      "code": "def fibonacci(n):\n    a, b = 0, 1\n    suite = [a, b]\n    for i in range(2, n + 1):\n        c = a + b\n        suite.append(c)\n        a, b = b, c\n    return suite\n\nprint(fibonacci(7))",
      "label": "Python",
      "algo": "Algorithme Fibonacci\nVariables\n  a, b, c, i : Entier\nDebut\n  a <- 0 ; b <- 1\n  Pour i de 2 a 7 Faire\n    c <- a + b\n    a <- b ; b <- c\n  FinPour\nFin",
      "out": "[0, 1, 1, 2, 3, 5, 8, 13]"
     },
     "id": "11-ex1"
    },
    {
     "title": "Triangle de Pascal",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Écrire la ligne 5 du triangle de Pascal."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "1, 5, 10, 10, 5, 1."
       }
      ],
      "code": "def pascal(n):\n    ligne = [1]\n    for i in range(1, n + 1):\n        nouvelle = [1]\n        for j in range(1, i):\n            nouvelle.append(ligne[j-1] + ligne[j])\n        nouvelle.append(1)\n        ligne = nouvelle\n    return ligne\n\nprint(pascal(5))",
      "label": "Python",
      "out": "[1, 5, 10, 10, 5, 1]"
     },
     "id": "11-ex2"
    },
    {
     "title": "Thue-Morse",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Calculer t(5) et t(6) avec la définition parité du nombre de 1 en binaire."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "5 = 101 (deux 1) → t(5)=0. 6 = 110 (deux 1) → t(6)=0."
       }
      ],
      "code": "def popcount(n):\n    c = 0\n    while n > 0:\n        c += n % 2\n        n //= 2\n    return c\n\ndef thue_morse(n):\n    return [popcount(i) % 2 for i in range(n)]\n\nprint(thue_morse(7))",
      "label": "Python",
      "out": "[0, 1, 1, 0, 1, 0, 0]"
     },
     "id": "11-ex3"
    },
    {
     "title": "Comparaison récursif / itératif",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Pourquoi la récursion naïve de Fibonacci est-elle lente ?"
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "Chaque appel fait deux appels : complexité exponentielle. L'itératif est linéaire."
       }
      ],
      "code": "def fib_rec(n):\n    if n <= 1:\n        return n\n    return fib_rec(n-1) + fib_rec(n-2)\n\nprint(fib_rec(8))",
      "label": "Python",
      "out": "21"
     },
     "id": "11-ex4"
    }
   ],
   "quiz": [
    {
     "q": "F(0) et F(1) pour Fibonacci sont :",
     "options": [
      "0 et 0",
      "0 et 1",
      "1 et 1",
      "1 et 0"
     ],
     "a": 1,
     "why": "F(0)=0, F(1)=1."
    },
    {
     "q": "Le triangle de Pascal donne les coefficients :",
     "options": [
      "factoriels",
      "binomiaux",
      "premiers",
      "carrés"
     ],
     "a": 1,
     "why": "Coefficients binomiaux C(n,k)."
    },
    {
     "q": "t(n) de Thue-Morse est :",
     "options": [
      "la somme des chiffres",
      "la parité du nombre de 1 en binaire",
      "n mod 2",
      "le complément de t(n-1)"
     ],
     "a": 1,
     "why": "Parité du nombre de 1 en binaire."
    },
    {
     "q": "La version itérative de Fibonacci est :",
     "options": [
      "exponentielle",
      "linéaire",
      "quadratique",
      "logarithmique"
     ],
     "a": 1,
     "why": "Une boucle de n itérations."
    },
    {
     "q": "Pour Fibonacci, la récursion naïve est :",
     "options": [
      "rapide",
      "exponentielle",
      "linéaire",
      "constante"
     ],
     "a": 1,
     "why": "Chaque appel fait deux appels : complexité exponentielle."
    }
   ],
   "bac": [
    {
     "title": "BAC type — Suite récurrente",
     "points": "8 points",
     "statement": [
      {
       "t": "p",
       "html": "On définit u(0)=0, u(1)=1 et u(n)=u(n-1)+u(n-2). 1) Calculer u(2), u(3), u(4). 2) Écrire un algorithme itératif qui calcule u(n). 3) Écrire une fonction récursive qui calcule u(n)."
      }
     ],
     "correction": [
      {
       "t": "p",
       "html": "1) u(2)=1, u(3)=2, u(4)=3."
      },
      {
       "t": "p",
       "html": "2) Algorithme itératif : garder les deux derniers termes dans une boucle."
      },
      {
       "t": "p",
       "html": "3) Fonction récursive : si n≤1 retourner n, sinon retourner u(n-1)+u(n-2)."
      }
     ]
    }
   ],
   "id": "11"
  }
 ],
 "papers": {
  "introText": "Sujets d'entraînement au format de l'épreuve écrite d'algorithmique et de programmation (durée 3 h, coefficient 3, 20 points). Chaque sujet suit le programme officiel et donne l'énoncé, le corrigé complet, le barème détaillé et des remarques sur les erreurs fréquentes.",
  "list": [
   {
    "id": "ecrit-01",
    "kind": "principale",
    "badge": "Sujet type BAC · écrit",
    "title": "Sujet type BAC — Algorithmique et programmation (écrit)",
    "short": "Écrit · sujet 1",
    "subtitle": "Épreuve écrite · 3 h · coefficient 3 · 20 points",
    "examTitle": "Sujet type BAC — Algorithmique et programmation",
    "examLabel": "Algorithmique et programmation",
    "duration": "3 h",
    "durationMin": 180,
    "coef": "3",
    "bareme": "20 points",
    "notice": [
     {
      "t": "note",
      "kind": "info",
      "html": "Sujet d'entraînement <b>rédigé pour BAC Info</b> à partir du programme officiel de la section Sciences de l'informatique (3<sup>e</sup> SI). Ce n'est pas un sujet officiel. L'épreuve écrite demande des <b>algorithmes en notation algorithmique officielle</b> (pas de Python) : le Python n'apparaît que dans le corrigé.",
      "title": "Note"
     },
     {
      "t": "ul",
      "items": [
       "Durée : <b>3 h</b> — coefficient <b>3</b> — barème sur <b>20 points</b>.",
       "Le sujet comporte <b>4 exercices</b> indépendants. Rédige chaque algorithme en notation algorithmique tunisienne : <code>Algorithme</code>, <code>Variables</code>, <code>Debut</code>…<code>Fin</code>, <code>&lt;-</code>, <code>Si…Alors…Sinon…FinSi</code>, <code>Pour…De…A…Faire…FinPour</code>, <code>TantQue…Faire…FinTantQue</code>, <code>Repeter…JusquA</code>, <code>Tableau[1..n] De</code>, <code>Fonction…Retourner…FinFonction</code>, <code>Procedure…FinProcedure</code>.",
       "Aucun document n'est autorisé. Aucune calculatrice n'est nécessaire."
      ]
     }
    ],
    "parts": [
     {
      "title": "Lecture et exécution d'un algorithme",
      "points": "4 pts",
      "statement": [
       {
        "t": "p",
        "html": "On considère l'algorithme suivant :"
       },
       {
        "t": "algo",
        "code": "Algorithme Suite\nVariables\n  a, b, c, i : Entier\nDebut\n  a <- 2\n  b <- 5\n  Pour i De 1 A 5 Faire\n    c <- a + b\n    a <- b\n    b <- c\n  FinPour\n  Ecrire(\"a = \", a, \" b = \", b, \" c = \", c)\nFin",
        "label": "Algorithme"
       },
       {
        "t": "p",
        "html": "<b>1.</b> Recopier et compléter le tableau de valeurs ci-dessous : pour chaque passage de la boucle, on donnera <code>i</code> puis les valeurs de <code>a</code>, <code>b</code> et <code>c</code> à la fin du passage. <i>(2,5 pts)</i>"
       },
       {
        "t": "table",
        "head": [
         "Passage",
         "i",
         "a",
         "b",
         "c"
        ],
        "rows": [
         [
          "Avant la boucle",
          "—",
          "2",
          "5",
          "—"
         ],
         [
          "1<sup>er</sup> passage",
          "1",
          "…",
          "…",
          "…"
         ],
         [
          "2<sup>e</sup> passage",
          "2",
          "…",
          "…",
          "…"
         ],
         [
          "3<sup>e</sup> passage",
          "3",
          "…",
          "…",
          "…"
         ],
         [
          "4<sup>e</sup> passage",
          "4",
          "…",
          "…",
          "…"
         ],
         [
          "5<sup>e</sup> passage",
          "5",
          "…",
          "…",
          "…"
         ]
        ]
       },
       {
        "t": "p",
        "html": "<b>2.</b> Quelle est la sortie affichée par l'algorithme ? <i>(0,75 pt)</i>"
       },
       {
        "t": "p",
        "html": "<b>3.</b> Montrer qu'à la fin de l'algorithme, <code>c = b</code>. Que peut-on dire des valeurs prises par <code>a</code> au fil des passages ? <i>(0,75 pt)</i>"
       }
      ],
      "correction": [
       {
        "t": "h3",
        "html": "1) Tableau de valeurs"
       },
       {
        "t": "table",
        "head": [
         "Passage",
         "i",
         "a",
         "b",
         "c"
        ],
        "rows": [
         [
          "Avant la boucle",
          "—",
          "2",
          "5",
          "—"
         ],
         [
          "1<sup>er</sup> passage",
          "1",
          "5",
          "7",
          "7"
         ],
         [
          "2<sup>e</sup> passage",
          "2",
          "7",
          "12",
          "12"
         ],
         [
          "3<sup>e</sup> passage",
          "3",
          "12",
          "19",
          "19"
         ],
         [
          "4<sup>e</sup> passage",
          "4",
          "19",
          "31",
          "31"
         ],
         [
          "5<sup>e</sup> passage",
          "5",
          "31",
          "50",
          "50"
         ]
        ]
       },
       {
        "t": "p",
        "html": "À chaque passage, on calcule d'abord <code>c = a + b</code>, puis <code>a</code> reçoit l'ancienne valeur de <code>b</code>, et <code>b</code> reçoit la valeur de <code>c</code>. Par exemple au 1<sup>er</sup> passage : <code>c = 2 + 5 = 7</code>, puis <code>a = 5</code> et <code>b = 7</code>."
       },
       {
        "t": "h3",
        "html": "2) Sortie affichée"
       },
       {
        "t": "p",
        "html": "Après la boucle, <code>a = 31</code>, <code>b = 50</code> et <code>c = 50</code>. L'algorithme affiche donc : <b>a = 31 b = 50 c = 50</b>."
       },
       {
        "t": "h3",
        "html": "3) Justification"
       },
       {
        "t": "p",
        "html": "Dans chaque passage, la dernière instruction est <code>b &lt;- c</code> : à la sortie de la boucle, <code>b</code> et <code>c</code> ont donc la même valeur, 50. Les valeurs de <code>a</code> sont 2, 5, 7, 12, 19, 31, 50 : chaque terme est la somme des deux précédents (suite de type Fibonacci). La boucle <code>Pour i De 1 A 5 Faire</code> s'exécute exactement 5 fois."
       },
       {
        "t": "h3",
        "html": "Vérification en Python"
       },
       {
        "t": "code",
        "code": "a = 2\nb = 5\nfor i in range(1, 6):\n    c = a + b\n    a = b\n    b = c\nprint(\"a =\", a, \" b =\", b, \" c =\", c)",
        "label": "Python",
        "out": "a = 31  b = 50  c = 50"
       },
       {
        "t": "h3",
        "html": "Erreurs fréquentes"
       },
       {
        "t": "ul",
        "items": [
         "Mettre à jour <code>a</code> avant de calculer <code>c</code> : on obtient alors <code>c = 10</code> au lieu de 7. L'ordre des trois instructions est essentiel.",
         "Oublier <code>b &lt;- c</code> : les valeurs ne suivent plus la suite et le tableau est faux dès le 2<sup>e</sup> passage.",
         "Faire 6 passages (<code>Pour i De 0 A 5</code>) : la boucle va de 1 à 5 inclus, donc 5 passages."
        ]
       }
      ]
     },
     {
      "title": "Structures de contrôle : boucle et traitement d'une suite",
      "points": "5 pts",
      "statement": [
       {
        "t": "p",
        "html": "On saisit une suite d'entiers non nuls, terminée par la valeur <b>0</b> (qui ne fait pas partie de la suite). Exemple de saisie : <code>14, 9, 25, 11, 0</code>."
       },
       {
        "t": "p",
        "html": "Écrire un algorithme qui :"
       },
       {
        "t": "ol",
        "items": [
         "lit la suite jusqu'à la valeur 0 et compte le nombre <code>n</code> d'entiers lus ; <i>(1 pt)</i>",
         "calcule et affiche la somme et la moyenne des entiers lus ; <i>(1,5 pt)</i>",
         "détermine et affiche le plus grand élément de la suite ainsi que sa position dans la suite ; <i>(1,5 pt)</i>",
         "répond à la question suivante : si le premier nombre saisi est 0, qu'affiche l'algorithme ? Que se passerait-il si on remplaçait la boucle <code>TantQue</code> par une boucle <code>Repeter…JusquA</code> ? <i>(1 pt)</i>"
        ]
       },
       {
        "t": "note",
        "kind": "tip",
        "html": "Les entiers de la suite peuvent être négatifs. Le maximum doit rester juste dans tous les cas.",
        "title": "Remarque"
       }
      ],
      "correction": [
       {
        "t": "h3",
        "html": "Algorithme"
       },
       {
        "t": "algo",
        "code": "Algorithme SuiteEntiers\nVariables\n  x, somme, maxi, pos, n : Entier\n  moyenne : Reel\nDebut\n  Ecrire(\"Entrez des entiers (0 pour terminer) : \")\n  Lire(x)\n  n <- 0\n  somme <- 0\n  maxi <- 0\n  pos <- 0\n  TantQue x <> 0 Faire\n    n <- n + 1\n    somme <- somme + x\n    Si n = 1 Ou x > maxi Alors\n      maxi <- x\n      pos <- n\n    FinSi\n    Lire(x)\n  FinTantQue\n  Si n = 0 Alors\n    Ecrire(\"Aucun entier saisi\")\n  Sinon\n    moyenne <- somme / n\n    Ecrire(\"Nombre : \", n)\n    Ecrire(\"Somme : \", somme)\n    Ecrire(\"Moyenne : \", moyenne)\n    Ecrire(\"Maximum : \", maxi, \" position : \", pos)\n  FinSi\nFin",
        "label": "Algorithme"
       },
       {
        "t": "p",
        "html": "La première lecture se fait avant la boucle : la condition <code>x &lt;&gt; 0</code> est testée avant chaque passage, donc le 0 n'est jamais compté. Le test <code>n = 1 Ou x &gt; maxi</code> initialise le maximum avec le premier entier lu : le résultat reste juste même si tous les entiers sont négatifs."
       },
       {
        "t": "h3",
        "html": "Vérification en Python"
       },
       {
        "t": "code",
        "code": "x = int(input())\nn = 0\nsomme = 0\nmaxi = 0\npos = 0\nwhile x != 0:\n    n = n + 1\n    somme = somme + x\n    if n == 1 or x > maxi:\n        maxi = x\n        pos = n\n    x = int(input())\n\nif n == 0:\n    print(\"Aucun entier saisi\")\nelse:\n    print(\"Nombre :\", n)\n    print(\"Somme :\", somme)\n    print(\"Moyenne :\", somme / n)\n    print(\"Maximum :\", maxi, \" position :\", pos)",
        "label": "Python",
        "out": "Nombre : 4\nSomme : 59\nMoyenne : 14.75\nMaximum : 25  position : 3",
        "inp": [
         "14",
         "9",
         "25",
         "11",
         "0"
        ]
       },
       {
        "t": "p",
        "html": "Avec la suite <code>-5, -2, 0</code> :"
       },
       {
        "t": "code",
        "code": "x = int(input())\nn = 0\nsomme = 0\nmaxi = 0\npos = 0\nwhile x != 0:\n    n = n + 1\n    somme = somme + x\n    if n == 1 or x > maxi:\n        maxi = x\n        pos = n\n    x = int(input())\n\nif n == 0:\n    print(\"Aucun entier saisi\")\nelse:\n    print(\"Nombre :\", n)\n    print(\"Somme :\", somme)\n    print(\"Moyenne :\", somme / n)\n    print(\"Maximum :\", maxi, \" position :\", pos)",
        "label": "Python",
        "out": "Nombre : 2\nSomme : -7\nMoyenne : -3.5\nMaximum : -2  position : 2",
        "inp": [
         "-5",
         "-2",
         "0"
        ]
       },
       {
        "t": "h3",
        "html": "4) Cas du 0 initial et boucle Répéter"
       },
       {
        "t": "p",
        "html": "Si le premier nombre saisi est 0, la condition <code>x &lt;&gt; 0</code> est fausse tout de suite : la boucle ne s'exécute pas, <code>n = 0</code> et l'algorithme affiche <b>Aucun entier saisi</b> (le test <code>Si n = 0</code> évite la division par zéro)."
       },
       {
        "t": "p",
        "html": "Avec une boucle <code>Repeter…JusquA x = 0</code>, le corps de la boucle s'exécute <b>au moins une fois</b> : le 0 serait compté (<code>n = 1</code>), la somme vaudrait 0 et le maximum serait 0. L'algorithme afficherait alors <code>Nombre : 1</code>, <code>Moyenne : 0</code>, <code>Maximum : 0 position : 1</code>, ce qui est faux."
       },
       {
        "t": "h3",
        "html": "Erreurs fréquentes"
       },
       {
        "t": "ul",
        "items": [
         "Oublier la dernière lecture <code>Lire(x)</code> dans la boucle : la boucle ne se termine jamais (ou le 0 est compté).",
         "Initialiser <code>maxi &lt;- 0</code> sans le test <code>n = 1</code> : avec des entiers négatifs, le maximum affiché serait 0, qui n'appartient pas à la suite.",
         "Calculer la moyenne sans protéger le cas <code>n = 0</code> : division par zéro."
        ]
       }
      ]
     },
     {
      "title": "Tableaux et sous-programmes : notes d'une classe",
      "points": "5 pts",
      "statement": [
       {
        "t": "p",
        "html": "Un professeur a les notes (entre 0 et 20) de <code>n</code> élèves (<code>1 &lt;= n &lt;= 25</code>). Les notes sont stockées dans un tableau <code>T : Tableau[1..25] De Reel</code>."
       },
       {
        "t": "p",
        "html": "Travail demandé :"
       },
       {
        "t": "ol",
        "items": [
         "Écrire la procédure <code>SaisirNotes(Var T : Tableau[1..25] De Reel, n : Entier)</code> qui saisit les <code>n</code> notes. Toute note hors de l'intervalle [0, 20] est refusée : on redemande la note. <i>(1,5 pt)</i>",
         "Écrire la fonction <code>Moyenne(T : Tableau[1..25] De Reel, n : Entier) : Reel</code> qui retourne la moyenne des <code>n</code> notes. <i>(1,5 pt)</i>",
         "Écrire l'algorithme principal qui lit <code>n</code> avec contrôle (<code>1 &lt;= n &lt;= 25</code>), appelle <code>SaisirNotes</code> puis <code>Moyenne</code>, et affiche le nombre d'élèves ayant une note supérieure ou égale à la moyenne. <i>(2 pts)</i>"
        ]
       }
      ],
      "correction": [
       {
        "t": "h3",
        "html": "Algorithme complet"
       },
       {
        "t": "algo",
        "code": "Algorithme Bulletins\nProcedure SaisirNotes(Var T : Tableau[1..25] De Reel, n : Entier)\nVariables\n  i : Entier\n  note : Reel\nDebut\n  Pour i De 1 A n Faire\n    Repeter\n      Ecrire(\"Note de l'eleve \", i, \" : \")\n      Lire(note)\n    JusquA (note >= 0) Et (note <= 20)\n    T[i] <- note\n  FinPour\nFinProcedure\n\nFonction Moyenne(T : Tableau[1..25] De Reel, n : Entier) : Reel\nVariables\n  i : Entier\n  s : Reel\nDebut\n  s <- 0\n  Pour i De 1 A n Faire\n    s <- s + T[i]\n  FinPour\n  Retourner s / n\nFinFonction\n\nVariables\n  T : Tableau[1..25] De Reel\n  n, i, nb : Entier\n  m : Reel\nDebut\n  Repeter\n    Ecrire(\"Nombre d'eleves : \")\n    Lire(n)\n  JusquA (n >= 1) Et (n <= 25)\n  SaisirNotes(T, n)\n  m <- Moyenne(T, n)\n  nb <- 0\n  Pour i De 1 A n Faire\n    Si T[i] >= m Alors\n      nb <- nb + 1\n    FinSi\n  FinPour\n  Ecrire(\"Moyenne : \", m)\n  Ecrire(\"Eleves a la moyenne ou plus : \", nb)\nFin",
        "label": "Algorithme"
       },
       {
        "t": "p",
        "html": "La procédure modifie le tableau <code>T</code> : le paramètre est donc déclaré avec <code>Var</code>. La fonction <code>Moyenne</code> ne fait que lire le tableau et retourne un résultat avec <code>Retourner</code> ; ses paramètres <code>T</code> et <code>n</code> sont passés par valeur."
       },
       {
        "t": "h3",
        "html": "Vérification en Python"
       },
       {
        "t": "code",
        "code": "def saisir_notes(t, n):\n    for i in range(n):\n        note = float(input())\n        while note < 0 or note > 20:\n            note = float(input())\n        t[i] = note\n\ndef moyenne(t, n):\n    s = 0\n    for i in range(n):\n        s = s + t[i]\n    return s / n\n\nn = int(input())\nwhile n < 1 or n > 25:\n    n = int(input())\nt = [0.0] * n\nsaisir_notes(t, n)\nm = moyenne(t, n)\nnb = 0\nfor i in range(n):\n    if t[i] >= m:\n        nb = nb + 1\nprint(\"Moyenne :\", m)\nprint(\"Eleves a la moyenne ou plus :\", nb)",
        "label": "Python",
        "out": "Moyenne : 10.2\nEleves a la moyenne ou plus : 2",
        "inp": [
         "5",
         "12",
         "8",
         "25",
         "15",
         "10",
         "6"
        ]
       },
       {
        "t": "p",
        "html": "Saisie : <code>n = 5</code>, puis les notes 12, 8, <b>25 (refusée, redemandée)</b>, 15, 10, 6. Les notes retenues sont 12, 8, 15, 10, 6 : somme 51, moyenne 10,2. Les élèves dont la note est supérieure ou égale à 10,2 sont ceux qui ont eu 12 et 15, soit 2 élèves. Avec <code>n</code> invalidé au départ (0), le programme redemande la taille :"
       },
       {
        "t": "code",
        "code": "def saisir_notes(t, n):\n    for i in range(n):\n        note = float(input())\n        while note < 0 or note > 20:\n            note = float(input())\n        t[i] = note\n\ndef moyenne(t, n):\n    s = 0\n    for i in range(n):\n        s = s + t[i]\n    return s / n\n\nn = int(input())\nwhile n < 1 or n > 25:\n    n = int(input())\nt = [0.0] * n\nsaisir_notes(t, n)\nm = moyenne(t, n)\nnb = 0\nfor i in range(n):\n    if t[i] >= m:\n        nb = nb + 1\nprint(\"Moyenne :\", m)\nprint(\"Eleves a la moyenne ou plus :\", nb)",
        "label": "Python",
        "out": "Moyenne : 12.0\nEleves a la moyenne ou plus : 2",
        "inp": [
         "0",
         "3",
         "12",
         "15",
         "9"
        ]
       },
       {
        "t": "h3",
        "html": "Erreurs fréquentes"
       },
       {
        "t": "ul",
        "items": [
         "Oublier <code>Var</code> devant le tableau <code>T</code> dans la procédure : les notes saisies sont perdues à la sortie de la procédure.",
         "Écrire la boucle de saisie de <code>1</code> à <code>n - 1</code> ou inverser la condition du <code>Repeter</code> (<code>JusquA (note &lt; 0) Ou (note &gt; 20)</code>) : la note valide est alors refusée.",
         "Utiliser <code>Retourner</code> dans une procédure ou oublier <code>Retourner s / n</code> dans la fonction : le résultat n'est pas transmis.",
         "Tester <code>T[i] &gt; m</code> au lieu de <code>T[i] &gt;= m</code> : une note égale à la moyenne doit être comptée (l'énoncé dit « supérieure ou égale »)."
        ]
       }
      ]
     },
     {
      "title": "Synthèse : tri par sélection et recherche dichotomique",
      "points": "6 pts",
      "statement": [
       {
        "t": "p",
        "html": "Un magasin gère les prix de <code>n</code> articles (<code>1 &lt;= n &lt;= 50</code>) dans un tableau <code>T : Tableau[1..50] De Reel</code>. Pour faciliter les recherches, les prix sont d'abord triés par ordre croissant avec un <b>tri par sélection</b>."
       },
       {
        "t": "p",
        "html": "Travail demandé :"
       },
       {
        "t": "ol",
        "items": [
         "Soit <code>T = [9, 4, 7, 2]</code> (indices 1 à 4). Donner le contenu du tableau après chaque passage de la boucle externe du tri par sélection (<code>i = 1</code>, puis <code>i = 2</code>, puis <code>i = 3</code>). <i>(1,5 pt)</i>",
         "Écrire la procédure <code>TriSelection(Var T : Tableau[1..50] De Reel, n : Entier)</code> qui trie <code>T</code> par ordre croissant. <i>(2 pts)</i>",
         "Écrire la fonction <code>RechercheDicho(T : Tableau[1..50] De Reel, n : Entier, x : Reel) : Entier</code> qui cherche <code>x</code> dans le tableau trié <code>T</code> par dichotomie et retourne sa position, ou 0 si <code>x</code> est absent. <i>(1,5 pt)</i>",
         "Écrire l'algorithme principal qui lit <code>n</code> avec contrôle, saisit les <code>n</code> prix, appelle <code>TriSelection</code>, lit un prix <code>x</code>, appelle <code>RechercheDicho</code> et affiche « Prix trouve a la position p » ou « Prix absent ». <i>(1 pt)</i>"
        ]
       }
      ],
      "correction": [
       {
        "t": "h3",
        "html": "1) Déroulement du tri par sélection sur T = [9, 4, 7, 2]"
       },
       {
        "t": "table",
        "head": [
         "Étape",
         "Contenu de T (indices 1 à 4)",
         "Explication"
        ],
        "rows": [
         [
          "Départ",
          "[9, 4, 7, 2]",
          "—"
         ],
         [
          "Après i = 1",
          "[2, 4, 7, 9]",
          "minimum de T[1..4] = 2 (position 4) : échangé avec T[1]"
         ],
         [
          "Après i = 2",
          "[2, 4, 7, 9]",
          "minimum de T[2..4] = 4, déjà en position 2 : aucun échange"
         ],
         [
          "Après i = 3",
          "[2, 4, 7, 9]",
          "minimum de T[3..4] = 7, déjà en position 3 : aucun échange"
         ]
        ]
       },
       {
        "t": "p",
        "html": "La boucle externe s'arrête à <code>i = n - 1 = 3</code> : à chaque passage, le minimum de la partie non triée est placé à la position <code>i</code>. Le tableau est trié."
       },
       {
        "t": "h3",
        "html": "2) Procédure TriSelection et fonction RechercheDicho"
       },
       {
        "t": "algo",
        "code": "Procedure TriSelection(Var T : Tableau[1..50] De Reel, n : Entier)\nVariables\n  i, j, pos : Entier\n  aux : Reel\nDebut\n  Pour i De 1 A n - 1 Faire\n    pos <- i\n    Pour j De i + 1 A n Faire\n      Si T[j] < T[pos] Alors\n        pos <- j\n      FinSi\n    FinPour\n    Si pos <> i Alors\n      aux <- T[i]\n      T[i] <- T[pos]\n      T[pos] <- aux\n    FinSi\n  FinPour\nFinProcedure\n\nFonction RechercheDicho(T : Tableau[1..50] De Reel, n : Entier, x : Reel) : Entier\nVariables\n  deb, fin, milieu, pos : Entier\n  trouve : Booleen\nDebut\n  deb <- 1\n  fin <- n\n  pos <- 0\n  trouve <- Faux\n  TantQue (deb <= fin) Et (Non trouve) Faire\n    milieu <- (deb + fin) Div 2\n    Si T[milieu] = x Alors\n      pos <- milieu\n      trouve <- Vrai\n    Sinon\n      Si x < T[milieu] Alors\n        fin <- milieu - 1\n      Sinon\n        deb <- milieu + 1\n      FinSi\n    FinSi\n  FinTantQue\n  Retourner pos\nFinFonction",
        "label": "Algorithme"
       },
       {
        "t": "p",
        "html": "Dans la recherche dichotomique, on compare <code>x</code> à l'élément du milieu : si <code>x</code> est plus petit, on cherche dans la moitié gauche (<code>fin &lt;- milieu - 1</code>), sinon dans la moitié droite (<code>deb &lt;- milieu + 1</code>). La variable booléenne <code>trouve</code> arrête la boucle dès que la valeur est trouvée. <code>pos</code> vaut 0 si <code>x</code> est absent."
       },
       {
        "t": "h3",
        "html": "3) Algorithme principal"
       },
       {
        "t": "algo",
        "code": "Algorithme Magasin\nVariables\n  T : Tableau[1..50] De Reel\n  n, i, p : Entier\n  x : Reel\nDebut\n  Repeter\n    Ecrire(\"Nombre d'articles : \")\n    Lire(n)\n  JusquA (n >= 1) Et (n <= 50)\n  Pour i De 1 A n Faire\n    Ecrire(\"Prix de l'article \", i, \" : \")\n    Lire(T[i])\n  FinPour\n  TriSelection(T, n)\n  Ecrire(\"Prix a chercher : \")\n  Lire(x)\n  p <- RechercheDicho(T, n, x)\n  Si p <> 0 Alors\n    Ecrire(\"Prix trouve a la position \", p)\n  Sinon\n    Ecrire(\"Prix absent\")\n  FinSi\nFin",
        "label": "Algorithme"
       },
       {
        "t": "h3",
        "html": "4) Vérification en Python"
       },
       {
        "t": "code",
        "code": "def tri_selection(t, n):\n    for i in range(n - 1):\n        pos = i\n        for j in range(i + 1, n):\n            if t[j] < t[pos]:\n                pos = j\n        if pos != i:\n            t[i], t[pos] = t[pos], t[i]\n\ndef recherche_dicho(t, n, x):\n    deb = 0\n    fin = n - 1\n    while deb <= fin:\n        milieu = (deb + fin) // 2\n        if t[milieu] == x:\n            return milieu + 1\n        elif x < t[milieu]:\n            fin = milieu - 1\n        else:\n            deb = milieu + 1\n    return 0\n\nt = [9, 4, 7, 2, 15, 6]\nn = len(t)\ntri_selection(t, n)\nprint(\"Tableau trie :\", t)\nfor x in [7, 10, 2, 15]:\n    p = recherche_dicho(t, n, x)\n    if p != 0:\n        print(\"Prix\", x, \": Prix trouve a la position\", p)\n    else:\n        print(\"Prix\", x, \": Prix absent\")",
        "label": "Python",
        "out": "Tableau trie : [2, 4, 6, 7, 9, 15]\nPrix 7 : Prix trouve a la position 4\nPrix 10 : Prix absent\nPrix 2 : Prix trouve a la position 1\nPrix 15 : Prix trouve a la position 6"
       },
       {
        "t": "p",
        "html": "En Python, les indices commencent à 0 : la recherche retourne <code>milieu + 1</code> pour donner la position <b>algorithmique</b> (qui commence à 1). L'échange se fait sans variable auxiliaire avec <code>t[i], t[pos] = t[pos], t[i]</code>."
       },
       {
        "t": "h3",
        "html": "Erreurs fréquentes"
       },
       {
        "t": "ul",
        "items": [
         "Oublier <code>fin &lt;- milieu - 1</code> ou <code>deb &lt;- milieu + 1</code> (par exemple écrire <code>fin &lt;- milieu</code>) : la boucle peut ne jamais se terminer.",
         "Utiliser le <code>/</code> réel au lieu de <code>Div</code> pour le calcul du milieu : il faut un indice entier, <code>milieu &lt;- (deb + fin) Div 2</code>.",
         "Faire n passages dans le tri au lieu de n - 1, ou oublier l'échange avec <code>aux</code>.",
         "Utiliser la recherche dichotomique sans trier le tableau avant : la recherche ne donne pas le bon résultat."
        ]
       }
      ]
     }
    ],
    "baremeDetail": [
     {
      "t": "p",
      "html": "Chaque exercice est noté sur le total indiqué dans l'énoncé. Le tableau ci-dessous détaille les points par question et ce que le correcteur attend. Total général : <b>20 points</b>."
     },
     {
      "t": "table",
      "head": [
       "Question",
       "Points",
       "Ce que le correcteur attend"
      ],
      "rows": [
       [
        "<b>EX 1</b> — Q1 : tableau de valeurs (5 passages)",
        "2,5 pts",
        "les 5 lignes justes : <code>c = a + b</code>, puis <code>a &lt;- b</code>, <code>b &lt;- c</code> (0,5 pt par ligne juste)"
       ],
       [
        "<b>EX 1</b> — Q2 : sortie affichée",
        "0,75 pt",
        "<code>a = 31 b = 50 c = 50</code>"
       ],
       [
        "<b>EX 1</b> — Q3 : justification <code>c = b</code> et suite",
        "0,75 pt",
        "<code>b &lt;- c</code> à chaque passage ; chaque terme est la somme des deux précédents"
       ],
       [
        "<b>EX 2</b> — Q1 : lecture contrôlée et compteur",
        "1 pt",
        "première lecture avant la boucle, condition <code>x &lt;&gt; 0</code>, <code>n &lt;- n + 1</code>"
       ],
       [
        "<b>EX 2</b> — Q2 : somme et moyenne",
        "1,5 pt",
        "initialisation, accumulation dans la boucle, division par <code>n</code> protégée si <code>n = 0</code>"
       ],
       [
        "<b>EX 2</b> — Q3 : maximum et position",
        "1,5 pt",
        "initialisation correcte (premier élément), test de comparaison, mise à jour de <code>pos</code>"
       ],
       [
        "<b>EX 2</b> — Q4 : cas du 0 initial et boucle Répéter",
        "1 pt",
        "« Aucun entier saisi » ; avec Répéter, le 0 est compté et le résultat est faux"
       ],
       [
        "<b>EX 3</b> — Q1 : procédure SaisirNotes",
        "1,5 pt",
        "en-tête avec <code>Var T</code>, boucle <code>Pour</code>, boucle <code>Repeter</code> avec test <code>0 &lt;= note &lt;= 20</code>"
       ],
       [
        "<b>EX 3</b> — Q2 : fonction Moyenne",
        "1,5 pt",
        "en-tête avec type de retour, accumulation, <code>Retourner s / n</code>"
       ],
       [
        "<b>EX 3</b> — Q3 : algorithme principal",
        "2 pts",
        "contrôle de <code>n</code>, appels avec les bons paramètres, comptage <code>T[i] &gt;= m</code>, affichages"
       ],
       [
        "<b>EX 4</b> — Q1 : déroulement du tri",
        "1,5 pt",
        "[2, 4, 7, 9] après i = 1, puis inchangé ; échange du minimum avec T[i]"
       ],
       [
        "<b>EX 4</b> — Q2 : procédure TriSelection",
        "2 pts",
        "double boucle, recherche du minimum, échange avec variable auxiliaire"
       ],
       [
        "<b>EX 4</b> — Q3 : fonction RechercheDicho",
        "1,5 pt",
        "<code>deb</code>, <code>fin</code>, <code>Div 2</code>, réduction de l'intervalle, retour 0 si absent"
       ],
       [
        "<b>EX 4</b> — Q4 : algorithme principal",
        "1 pt",
        "lecture de n et du tableau, appels des sous-programmes, message selon <code>p</code>"
       ],
       [
        "<b>Total</b>",
        "<b>20 pts</b>",
        "4 exercices : 4 + 5 + 5 + 6 = 20 points"
       ]
      ]
     },
     {
      "t": "note",
      "kind": "tip",
      "html": "Le correcteur valorise la rigueur : déclaration des variables, en-têtes des sous-programmes (paramètres et types), initialisations avant les boucles, et conditions d'arrêt justes. Un algorithme qui ne compile pas (mot-clé manquant, <code>FinPour</code> oublié) perd des points même si l'idée est correcte.",
      "title": "Conseil"
     }
    ]
   },
   {
    "id": "pratique-01",
    "kind": "pratique",
    "badge": "Sujet type BAC · pratique (atelier)",
    "title": "Sujet type BAC pratique — Atelier informatique",
    "short": "Pratique · atelier 1",
    "subtitle": "Épreuve pratique · 1 h 30 · coefficient 1 · 20 points · Qt Designer et PyQt5",
    "examTitle": "Sujet type BAC pratique — Atelier informatique",
    "examLabel": "Atelier informatique (pratique)",
    "duration": "1 h 30",
    "durationMin": 90,
    "coef": "1",
    "bareme": "20 points",
    "notice": [
     {
      "t": "note",
      "kind": "info",
      "html": "Sujet d'entraînement <b>rédigé pour BAC Info</b> à partir du programme officiel (interfaces graphiques : Qt Designer et PyQt5). Ce n'est pas un sujet officiel. L'épreuve se déroule sur poste informatique : le candidat complète une fenêtre dans Qt Designer et un programme Python.",
      "title": "Note"
     },
     {
      "t": "ul",
      "items": [
       "Durée : <b>1 h 30</b> — coefficient <b>1</b> — barème sur <b>20 points</b>.",
       "Le dossier de travail contient deux fichiers : <code>gestion.ui</code> (fenêtre Qt Designer à compléter) et <code>gestion.py</code> (début du programme Python, avec des commentaires <code># TODO</code> à compléter).",
       "Le travail se fait dans l'ordre : Qt Designer (fenêtre), puis Python (slots, connexions, programme principal), puis exécution et tests."
      ]
     }
    ],
    "parts": [
     {
      "title": "Le kit de départ : fichiers fournis",
      "points": "5 pts",
      "statement": [
       {
        "t": "p",
        "html": "L'application à réaliser s'appelle <b>Gestion des élèves</b>. Elle permet d'ajouter des élèves (nom et note sur 20) dans un tableau et de calculer la moyenne de la classe."
       },
       {
        "t": "table",
        "head": [
         "Fichier fourni",
         "Contenu"
        ],
        "rows": [
         [
          "<code>gestion.ui</code>",
          "fenêtre Qt Designer : <code>txtNom</code> (QLineEdit), <code>tableWidget</code> (QTableWidget à 2 colonnes Nom et Note), <code>lblNombre</code> (QLabel), <code>label</code> (QLabel), <code>btnAjouter</code> (QPushButton), <code>btnMoyenne</code> (QPushButton), dans un <code>QVBoxLayout</code>"
         ],
         [
          "<code>gestion.py</code>",
          "début du programme Python : imports, classe <code>Fenetre(QMainWindow)</code>, constructeur qui charge <code>gestion.ui</code>, puis des emplacements commentés <code># TODO</code> à compléter (slot <code>ajouter</code>, slot <code>moyenne</code>, connexions, programme principal)"
         ]
        ]
       },
       {
        "t": "p",
        "html": "Structure du fichier <code>gestion.ui</code> fourni (extrait simplifié) :"
       },
       {
        "t": "pre",
        "code": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ui version=\"4.0\">\n <class>GestionEleves</class>\n <widget class=\"QMainWindow\" name=\"GestionEleves\">\n  <widget class=\"QWidget\" name=\"centralwidget\">\n   <layout class=\"QVBoxLayout\" name=\"verticalLayout\">\n    <item><widget class=\"QLineEdit\" name=\"txtNom\">\n     <property name=\"placeholderText\"><string>Nom de l'élève</string></property>\n    </widget></item>\n    <item><widget class=\"QTableWidget\" name=\"tableWidget\">\n     <attribute name=\"verticalHeaderVisible\"><bool>false</bool></attribute>\n     <column><property name=\"text\"><string>Nom</string></property></column>\n     <column><property name=\"text\"><string>Note</string></property></column>\n    </widget></item>\n    <item><widget class=\"QLabel\" name=\"lblNombre\">\n     <property name=\"text\"><string>Nombre d'élèves : 0</string></property>\n    </widget></item>\n    <item><widget class=\"QLabel\" name=\"label\">\n     <property name=\"text\"><string>Moyenne de la classe :</string></property>\n    </widget></item>\n    <item><widget class=\"QPushButton\" name=\"btnAjouter\">\n     <property name=\"text\"><string>Ajouter</string></property>\n    </widget></item>\n    <item><widget class=\"QPushButton\" name=\"btnMoyenne\">\n     <property name=\"text\"><string>Moyenne</string></property>\n    </widget></item>\n   </layout>\n  </widget>\n </widget>\n</ui>",
        "label": "Qt Designer — fichier gestion.ui fourni (extrait simplifié)"
       },
       {
        "t": "p",
        "html": "Emplacements à compléter dans le fichier <code>gestion.py</code> fourni :"
       },
       {
        "t": "table",
        "head": [
         "Emplacement",
         "À compléter"
        ],
        "rows": [
         [
          "constructeur <code>__init__</code>",
          "connecter <code>btnAjouter</code> au slot <code>ajouter</code> et <code>btnMoyenne</code> au slot <code>moyenne</code>"
         ],
         [
          "méthode <code>ajouter</code>",
          "lire le nom et la note, ajouter la ligne dans le tableau, mettre à jour le nombre d'élèves, vider les champs"
         ],
         [
          "méthode <code>moyenne</code>",
          "calculer la moyenne des notes du tableau et l'afficher"
         ],
         [
          "fin du fichier",
          "créer <code>QApplication</code>, afficher la fenêtre, lancer la boucle d'événements"
         ]
        ]
       },
       {
        "t": "p",
        "html": "<b>Travail demandé :</b>"
       },
       {
        "t": "ol",
        "items": [
         "Compléter la fenêtre dans Qt Designer : ajouter le compteur <code>spNote</code> (<code>QDoubleSpinBox</code>, minimum 0, maximum 20, 2 décimales), renommer <code>tableWidget</code> en <code>tblEleves</code> et <code>label</code> en <code>lblMoyenne</code>, vérifier le <code>QVBoxLayout</code>, puis enregistrer <code>gestion.ui</code>. <i>(5 pts)</i>",
         "Écrire le slot <code>ajouter</code>, appelé au clic sur <code>btnAjouter</code> : lire le nom (<code>txtNom</code>) et la note (<code>spNote</code>). Si le nom est vide, afficher « Entrez le nom de l'élève » dans <code>lblMoyenne</code> et ne rien ajouter. Sinon, ajouter une ligne (nom, note) dans <code>tblEleves</code>, mettre à jour <code>lblNombre</code> (« Nombre d'élèves : n »), vider <code>txtNom</code> et remettre <code>spNote</code> à 0. <i>(6 pts)</i>",
         "Écrire le slot <code>moyenne</code>, appelé au clic sur <code>btnMoyenne</code> : si le tableau est vide, afficher « Aucun élève » dans <code>lblMoyenne</code> ; sinon, calculer la moyenne des notes de la colonne Note et afficher « Moyenne de la classe : x.xx » (arrondie à 2 décimales). <i>(5 pts)</i>",
         "Écrire le début du fichier <code>gestion.py</code> : les imports, la classe <code>Fenetre(QMainWindow)</code>, son constructeur <code>__init__</code> qui charge <code>gestion.ui</code> et connecte <code>btnAjouter</code> et <code>btnMoyenne</code> à leurs slots, puis le programme principal (création de <code>QApplication</code>, affichage de la fenêtre, lancement de la boucle d'événements). <i>(4 pts)</i>"
        ]
       },
       {
        "t": "note",
        "kind": "tip",
        "html": "Enregistre <code>gestion.ui</code> dans le même dossier que <code>gestion.py</code> avant de lancer le programme, et vérifie chaque <code>objectName</code> : le code Python utilise exactement les noms <code>tblEleves</code>, <code>lblMoyenne</code> et <code>spNote</code>.",
        "title": "Conseil"
       }
      ],
      "correction": [
       {
        "t": "h3",
        "html": "1) Ce qu'il faut modifier dans Qt Designer"
       },
       {
        "t": "ol",
        "items": [
         "Ouvrir <code>gestion.ui</code> dans Qt Designer.",
         "Ajouter un <b>Double Spin Box</b>, le renommer <code>spNote</code> (panneau Propriétés de l'objet, champ objectName), puis régler <code>minimum</code> = 0, <code>maximum</code> = 20 et <code>decimals</code> = 2.",
         "Renommer <code>tableWidget</code> en <code>tblEleves</code> et <code>label</code> en <code>lblMoyenne</code>.",
         "Vérifier que le <code>QVBoxLayout</code> est appliqué : les widgets se redimensionnent avec la fenêtre. Prévisualiser avec <code>Ctrl+R</code>.",
         "Enregistrer (<code>Ctrl+S</code>) : le fichier <code>gestion.ui</code> reste dans le même dossier que <code>gestion.py</code>."
        ]
       },
       {
        "t": "table",
        "head": [
         "Avant (fichier fourni)",
         "Après (attendu)"
        ],
        "rows": [
         [
          "<code>tableWidget</code> (QTableWidget)",
          "<code>tblEleves</code> (QTableWidget), 2 colonnes Nom et Note"
         ],
         [
          "<code>label</code> (QLabel)",
          "<code>lblMoyenne</code> (QLabel), texte « Moyenne de la classe : »"
         ],
         [
          "pas de compteur de note",
          "<code>spNote</code> (QDoubleSpinBox), 0 à 20, 2 décimales"
         ]
        ]
       },
       {
        "t": "p",
        "html": "Fichier <code>gestion.ui</code> une fois complété (extrait simplifié) :"
       },
       {
        "t": "pre",
        "code": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ui version=\"4.0\">\n <class>GestionEleves</class>\n <widget class=\"QMainWindow\" name=\"GestionEleves\">\n  <widget class=\"QWidget\" name=\"centralwidget\">\n   <layout class=\"QVBoxLayout\" name=\"verticalLayout\">\n    <item><widget class=\"QLineEdit\" name=\"txtNom\">\n     <property name=\"placeholderText\"><string>Nom de l'élève</string></property>\n    </widget></item>\n    <item><widget class=\"QDoubleSpinBox\" name=\"spNote\">\n     <property name=\"decimals\"><number>2</number></property>\n     <property name=\"maximum\"><double>20</double></property>\n    </widget></item>\n    <item><widget class=\"QTableWidget\" name=\"tblEleves\">\n     <attribute name=\"verticalHeaderVisible\"><bool>false</bool></attribute>\n     <column><property name=\"text\"><string>Nom</string></property></column>\n     <column><property name=\"text\"><string>Note</string></property></column>\n    </widget></item>\n    <item><widget class=\"QLabel\" name=\"lblNombre\">\n     <property name=\"text\"><string>Nombre d'élèves : 0</string></property>\n    </widget></item>\n    <item><widget class=\"QLabel\" name=\"lblMoyenne\">\n     <property name=\"text\"><string>Moyenne de la classe :</string></property>\n    </widget></item>\n    <item><widget class=\"QPushButton\" name=\"btnAjouter\">\n     <property name=\"text\"><string>Ajouter</string></property>\n    </widget></item>\n    <item><widget class=\"QPushButton\" name=\"btnMoyenne\">\n     <property name=\"text\"><string>Moyenne</string></property>\n    </widget></item>\n   </layout>\n  </widget>\n </widget>\n</ui>",
        "label": "Qt Designer — gestion.ui complété (extrait simplifié)"
       }
      ]
     },
     {
      "title": "Slot ajouter : lire les champs et remplir le tableau",
      "points": "6 pts",
      "statement": [
       {
        "t": "p",
        "html": "Écrire le slot <code>ajouter</code> (question 2 du travail demandé) : il lit le nom et la note, refuse un nom vide, ajoute une ligne dans le tableau, met à jour le compteur d'élèves et vide les champs."
       }
      ],
      "correction": [
       {
        "t": "h3",
        "html": "Algorithme du slot ajouter"
       },
       {
        "t": "algo",
        "code": "Algorithme AjouterEleve\nVariables\n  nom : Chaine\n  note : Reel\n  ligne : Entier\nDebut\n  Lire(nom)          // txtNom.text()\n  Lire(note)         // spNote.value()\n  Si nom = \"\" Alors\n    Ecrire(\"Entrez le nom de l'eleve\")      // lblMoyenne.setText(...)\n  Sinon\n    ligne <- tblEleves.rowCount()\n    // ajouter une ligne (nom, note) a la position ligne du tableau\n    Ecrire(\"Nombre d'eleves : \", ligne + 1)  // lblNombre.setText(...)\n    Vider(txtNom)                            // txtNom.clear()\n    spNote <- 0                              // spNote.setValue(0)\n  FinSi\nFin",
        "label": "Algorithme"
       },
       {
        "t": "h3",
        "html": "Code PyQt5 du slot ajouter"
       },
       {
        "t": "code",
        "code": "def ajouter(self):\n    # lire le nom et la note\n    nom = self.txtNom.text()\n    note = self.spNote.value()\n    # cas d'erreur : nom vide, on affiche un message et on n'ajoute rien\n    if nom == \"\":\n        self.lblMoyenne.setText(\"Entrez le nom de l'élève\")\n        return\n    # ajouter une ligne (nom, note) à la fin du tableau\n    ligne = self.tblEleves.rowCount()\n    self.tblEleves.insertRow(ligne)\n    self.tblEleves.setItem(ligne, 0, QTableWidgetItem(nom))\n    self.tblEleves.setItem(ligne, 1, QTableWidgetItem(str(note)))\n    # mettre à jour le nombre d'élèves\n    self.lblNombre.setText(\"Nombre d'élèves : \" + str(self.tblEleves.rowCount()))\n    # vider les champs pour l'élève suivant\n    self.txtNom.clear()\n    self.spNote.setValue(0)",
        "label": "Python · PyQt5",
        "noexec": true
       },
       {
        "t": "p",
        "html": "<code>rowCount()</code> donne le nombre de lignes actuel : la nouvelle ligne est insérée à la position <code>ligne</code> (juste après la dernière). <code>setItem(ligne, colonne, QTableWidgetItem(valeur))</code> remplit une cellule : colonne 0 pour le nom, colonne 1 pour la note. La note est un réel (<code>value()</code>) : on la convertit en texte avec <code>str()</code> pour la stocker dans le tableau."
       },
       {
        "t": "p",
        "html": "Le <code>return</code> dans le cas <code>nom == \"\"</code> arrête la méthode : aucune ligne n'est ajoutée et le compteur ne change pas. <code>QTableWidgetItem</code> s'importe depuis <code>PyQt5.QtWidgets</code>."
       },
       {
        "t": "h3",
        "html": "Erreurs fréquentes"
       },
       {
        "t": "ul",
        "items": [
         "Oublier <code>insertRow(ligne)</code> avant <code>setItem</code> : la cellule n'existe pas et le programme ne remplit rien.",
         "Inverser les colonnes (note en colonne 0) : le slot <code>moyenne</code> lit la colonne 1 et donne un résultat faux ou une erreur.",
         "Oublier de vider <code>txtNom</code> et de remettre <code>spNote</code> à 0 : l'élève suivant garde les valeurs de l'élève précédent.",
         "Ne pas traiter le nom vide : une ligne vide est ajoutée au tableau."
        ]
       }
      ]
     },
     {
      "title": "Slot moyenne : calculer et afficher la moyenne",
      "points": "5 pts",
      "statement": [
       {
        "t": "p",
        "html": "Écrire le slot <code>moyenne</code> (question 3 du travail demandé) : il affiche « Aucun élève » si le tableau est vide, sinon la moyenne des notes de la colonne Note, arrondie à 2 décimales."
       }
      ],
      "correction": [
       {
        "t": "h3",
        "html": "Algorithme du slot moyenne"
       },
       {
        "t": "algo",
        "code": "Algorithme MoyenneClasse\nVariables\n  n, i : Entier\n  s, m : Reel\nDebut\n  n <- tblEleves.rowCount()      // nombre de lignes du tableau\n  Si n = 0 Alors\n    Ecrire(\"Aucun eleve\")        // lblMoyenne.setText(\"Aucun élève\")\n  Sinon\n    s <- 0\n    Pour i De 1 A n Faire\n      s <- s + note(i)           // float(tblEleves.item(i - 1, 1).text())\n    FinPour\n    m <- s / n\n    Ecrire(\"Moyenne de la classe : \", m)   // lblMoyenne.setText(\"Moyenne de la classe : \" + str(round(m, 2)))\n  FinSi\nFin",
        "label": "Algorithme"
       },
       {
        "t": "h3",
        "html": "Code PyQt5 du slot moyenne"
       },
       {
        "t": "code",
        "code": "def moyenne(self):\n    n = self.tblEleves.rowCount()\n    # cas d'erreur : tableau vide\n    if n == 0:\n        self.lblMoyenne.setText(\"Aucun élève\")\n        return\n    # somme des notes de la colonne 1\n    s = 0.0\n    for i in range(n):\n        s = s + float(self.tblEleves.item(i, 1).text())\n    m = s / n\n    self.lblMoyenne.setText(\"Moyenne de la classe : \" + str(round(m, 2)))",
        "label": "Python · PyQt5",
        "noexec": true
       },
       {
        "t": "p",
        "html": "Le tableau contient du texte : la note est lue avec <code>self.tblEleves.item(i, 1).text()</code> puis convertie en réel avec <code>float()</code> avant l'addition. En Python, la ligne <code>i</code> du tableau (0 à n - 1) correspond à la ligne <code>i + 1</code> de l'algorithme. Le test <code>n == 0</code> évite la division par zéro."
       },
       {
        "t": "h3",
        "html": "Tests"
       },
       {
        "t": "table",
        "head": [
         "Élèves ajoutés",
         "Nombre d'élèves",
         "Label moyenne"
        ],
        "rows": [
         [
          "aucun",
          "0",
          "Aucun élève"
         ],
         [
          "Ali 14,5 ; Sara 9,25 ; Omar 12",
          "3",
          "Moyenne de la classe : 11.92"
         ]
        ]
       },
       {
        "t": "p",
        "html": "Calcul : (14,5 + 9,25 + 12) / 3 = 35,75 / 3 = 11,9166…, arrondi à 2 décimales : <b>11,92</b>."
       },
       {
        "t": "h3",
        "html": "Erreurs fréquentes"
       },
       {
        "t": "ul",
        "items": [
         "Additionner les textes sans <code>float()</code> : erreur <code>TypeError</code> ou concaténation au lieu d'une somme.",
         "Oublier le cas <code>n == 0</code> : division par zéro quand on clique sur « Moyenne » avant tout ajout.",
         "Afficher la moyenne sans <code>round(m, 2)</code> : le label affiche 11.916666666666666."
        ]
       }
      ]
     },
     {
      "title": "Programme complet : constructeur, connexions et lancement",
      "points": "4 pts",
      "statement": [
       {
        "t": "p",
        "html": "Écrire le début du fichier <code>gestion.py</code> (question 4 du travail demandé) : imports, classe <code>Fenetre</code>, chargement du <code>.ui</code>, connexions des deux boutons et programme principal."
       }
      ],
      "correction": [
       {
        "t": "h3",
        "html": "Fichier gestion.py complet et commenté"
       },
       {
        "t": "code",
        "code": "import sys\nfrom PyQt5 import uic\nfrom PyQt5.QtWidgets import QApplication, QMainWindow, QTableWidgetItem\n\nclass Fenetre(QMainWindow):\n    def __init__(self):\n        super().__init__()\n        # 1) charger la fenêtre dessinée dans Qt Designer\n        uic.loadUi(\"gestion.ui\", self)\n        # 2) relier chaque bouton à son slot\n        self.btnAjouter.clicked.connect(self.ajouter)\n        self.btnMoyenne.clicked.connect(self.moyenne)\n\n    def ajouter(self):\n        # lire le nom et la note\n        nom = self.txtNom.text()\n        note = self.spNote.value()\n        # cas d'erreur : nom vide, on affiche un message et on ne ajoute rien\n        if nom == \"\":\n            self.lblMoyenne.setText(\"Entrez le nom de l'élève\")\n            return\n        # ajouter une ligne (nom, note) à la fin du tableau\n        ligne = self.tblEleves.rowCount()\n        self.tblEleves.insertRow(ligne)\n        self.tblEleves.setItem(ligne, 0, QTableWidgetItem(nom))\n        self.tblEleves.setItem(ligne, 1, QTableWidgetItem(str(note)))\n        # mettre à jour le nombre d'élèves\n        self.lblNombre.setText(\"Nombre d'élèves : \" + str(self.tblEleves.rowCount()))\n        # vider les champs pour l'élève suivant\n        self.txtNom.clear()\n        self.spNote.setValue(0)\n\n    def moyenne(self):\n        n = self.tblEleves.rowCount()\n        # cas d'erreur : tableau vide\n        if n == 0:\n            self.lblMoyenne.setText(\"Aucun élève\")\n            return\n        # somme des notes de la colonne 1\n        s = 0.0\n        for i in range(n):\n            s = s + float(self.tblEleves.item(i, 1).text())\n        m = s / n\n        self.lblMoyenne.setText(\"Moyenne de la classe : \" + str(round(m, 2)))\n\napp = QApplication(sys.argv)\nfen = Fenetre()\nfen.show()\nsys.exit(app.exec_())",
        "label": "Python · PyQt5",
        "noexec": true
       },
       {
        "t": "p",
        "html": "Ce que fait chaque partie du programme :"
       },
       {
        "t": "ul",
        "items": [
         "<b>Imports</b> : <code>sys</code> pour quitter le programme, <code>uic</code> pour charger le fichier <code>.ui</code>, et les classes PyQt5 nécessaires (<code>QApplication</code>, <code>QMainWindow</code>, <code>QTableWidgetItem</code>).",
         "<b>Constructeur</b> <code>__init__</code> : <code>uic.loadUi(\"gestion.ui\", self)</code> crée les widgets et les attache à la fenêtre ; <code>self.txtNom</code>, <code>self.tblEleves</code>… sont ensuite accessibles par leur <code>objectName</code>. Les deux <code>connect</code> relient le signal <code>clicked</code> de chaque bouton à son slot.",
         "<b>Slots</b> <code>ajouter</code> et <code>moyenne</code> : méthodes de la classe <code>Fenetre</code>, appelées automatiquement au clic sur le bouton correspondant.",
         "<b>Programme principal</b> : <code>QApplication</code> crée l'application, <code>Fenetre()</code> construit la fenêtre, <code>show()</code> l'affiche et <code>app.exec_()</code> lance la boucle d'événements jusqu'à la fermeture de la fenêtre."
        ]
       },
       {
        "t": "h3",
        "html": "Vérification"
       },
       {
        "t": "p",
        "html": "Le programme complet a été testé sur un poste avec PyQt5 et le fichier <code>gestion.ui</code> complété : ajout de Ali 14,5 ; Sara 9,25 ; Omar 12 → le tableau contient 3 lignes, <code>lblNombre</code> affiche « Nombre d'élèves : 3 », le clic sur « Moyenne » affiche « Moyenne de la classe : 11.92 ». Un clic sur « Ajouter » avec un nom vide affiche « Entrez le nom de l'élève » sans ajouter de ligne. Un clic sur « Moyenne » sur un tableau vide affiche « Aucun élève »."
       },
       {
        "t": "h3",
        "html": "Erreurs fréquentes"
       },
       {
        "t": "ul",
        "items": [
         "Nom de fichier incorrect dans <code>loadUi</code> (ou <code>.ui</code> enregistré dans un autre dossier) : la fenêtre ne se charge pas.",
         "<code>connect</code> placé hors de <code>__init__</code> ou oublié : le clic sur le bouton ne fait rien.",
         "Nom de slot différent de celui du <code>connect</code> (par exemple <code>self.ajouter</code> dans le <code>connect</code> et <code>def ajout(self)</code> dans la classe) : erreur <code>AttributeError</code> au lancement."
        ]
       }
      ]
     }
    ],
    "baremeDetail": [
     {
      "t": "p",
      "html": "Chaque atelier est noté sur le total indiqué dans l'énoncé. Le tableau ci-dessous détaille les points par tâche et ce que le correcteur attend sur le poste. Total général : <b>20 points</b>."
     },
     {
      "t": "table",
      "head": [
       "Tâche",
       "Points",
       "Ce que le correcteur attend"
      ],
      "rows": [
       [
        "<b>AT 1</b> — ajout du compteur <code>spNote</code>",
        "1,5 pt",
        "QDoubleSpinBox nommé <code>spNote</code>, minimum 0, maximum 20, 2 décimales"
       ],
       [
        "<b>AT 1</b> — renommage des widgets",
        "2 pts",
        "<code>tableWidget</code> → <code>tblEleves</code> et <code>label</code> → <code>lblMoyenne</code> (objectName exact)"
       ],
       [
        "<b>AT 1</b> — layout et enregistrement",
        "1,5 pt",
        "<code>QVBoxLayout</code> appliqué, fichier <code>gestion.ui</code> enregistré dans le dossier du programme"
       ],
       [
        "<b>AT 2</b> — lecture et cas nom vide",
        "1,5 pt",
        "lit <code>txtNom.text()</code> et <code>spNote.value()</code> ; si nom vide : message dans <code>lblMoyenne</code>, aucune ligne ajoutée"
       ],
       [
        "<b>AT 2</b> — ajout de la ligne au tableau",
        "2 pts",
        "<code>insertRow</code> puis <code>setItem</code> colonne 0 (nom) et colonne 1 (note)"
       ],
       [
        "<b>AT 2</b> — compteur et remise à zéro des champs",
        "2,5 pts",
        "<code>lblNombre</code> mis à jour (<code>rowCount()</code>), <code>txtNom.clear()</code>, <code>spNote.setValue(0)</code>"
       ],
       [
        "<b>AT 3</b> — cas tableau vide",
        "1 pt",
        "message « Aucun élève » dans <code>lblMoyenne</code> sans division par zéro"
       ],
       [
        "<b>AT 3</b> — calcul de la moyenne",
        "2,5 pts",
        "parcours des <code>n</code> lignes, lecture de la colonne 1 avec <code>float()</code>, somme puis division par <code>n</code>"
       ],
       [
        "<b>AT 3</b> — affichage arrondi",
        "1,5 pt",
        "« Moyenne de la classe : » suivi de <code>round(m, 2)</code> (exemple : 11.92)"
       ],
       [
        "<b>AT 4</b> — imports, classe et chargement du .ui",
        "1,5 pt",
        "<code>QTableWidgetItem</code> importé, classe <code>Fenetre(QMainWindow)</code>, <code>uic.loadUi(\"gestion.ui\", self)</code>"
       ],
       [
        "<b>AT 4</b> — connexions des boutons",
        "1,5 pt",
        "<code>self.btnAjouter.clicked.connect(self.ajouter)</code> et <code>self.btnMoyenne.clicked.connect(self.moyenne)</code>"
       ],
       [
        "<b>AT 4</b> — programme principal",
        "1 pt",
        "<code>QApplication</code>, <code>Fenetre()</code>, <code>show()</code>, <code>sys.exit(app.exec_())</code>"
       ],
       [
        "<b>Total</b>",
        "<b>20 pts</b>",
        "4 ateliers : 5 + 6 + 5 + 4 = 20 points"
       ]
      ]
     },
     {
      "t": "note",
      "kind": "tip",
      "html": "Le correcteur vérifie l'application en l'exécutant : une fenêtre qui se lance, des boutons qui réagissent et des résultats justes comptent plus que la longueur du code. Enregistre souvent et garde le dossier de travail propre : <code>gestion.ui</code> et <code>gestion.py</code> au même endroit.",
      "title": "Conseil"
     }
    ]
   }
  ]
 }
};
