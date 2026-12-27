/* Données du site — matière : Sciences physiques. Généré par tools/build_data.py à partir de tools/src/physique/.
   Contenu rédigé pour BAC Info. Pour modifier : édite les sources puis relance le script. */
window.BAC = window.BAC || {};
window.BAC.subjects = window.BAC.subjects || {};
window.BAC.subjects["physique"] = {
 "name": "Sciences physiques",
 "nameAr": "العلوم الفيزيائية",
 "short": "Physique",
 "lang": "fr",
 "glyph": "⚛",
 "coeffs": [
  [
   "Écrit",
   2
  ]
 ],
 "description": "Le programme officiel de sciences physiques de 4e année Sciences de l'informatique : évolution de systèmes électriques (condensateur, dipôles RC, RL, RLC, filtres, conversion de signaux) et ondes (mécaniques, transmission, modulation). Chaque chapitre contient un résumé, un cours, des exercices corrigés, un quiz et un exercice type BAC.",
 "id": "physique",
 "chapters": [
  {
   "num": 1,
   "title": "Le condensateur",
   "subtitle": "Définition, relation charge-tension, capacité, tension de claquage, énergie emmagasinée, association de condensateurs.",
   "tags": [
    "condensateur",
    "capacité",
    "charge",
    "tension",
    "énergie",
    "claquage",
    "association",
    "série",
    "parallèle"
   ],
   "videos": [
    {
     "title": "Introduction.webm",
     "file": "Physique\\Le Condensateur\\Introduction.webm"
    },
    {
     "title": "L'énérgie électrostatique.webm",
     "file": "Physique\\Le Condensateur\\L'énérgie électrostatique.webm"
    },
    {
     "title": "La capacité - partie1.webm",
     "file": "Physique\\Le Condensateur\\La capacité - partie1.webm"
    },
    {
     "title": "La capacité - partie2.webm",
     "file": "Physique\\Le Condensateur\\La capacité - partie2.webm"
    },
    {
     "title": "La charge et le Décharge (partie1).webm",
     "file": "Physique\\Le Condensateur\\La charge et le Décharge (partie1).webm"
    },
    {
     "title": "La charge et le Décharge (partie2).webm",
     "file": "Physique\\Le Condensateur\\La charge et le Décharge (partie2).webm"
    },
    {
     "title": "La relation entre le courant et la charge.webm",
     "file": "Physique\\Le Condensateur\\La relation entre le courant et la charge.webm"
    },
    {
     "title": "Le condensateur.webm",
     "file": "Physique\\Le Condensateur\\Le condensateur.webm"
    }
   ],
   "summary": [
    {
     "t": "note",
     "kind": "info",
     "html": "<b>Un condensateur</b> est un dipôle constitué de deux armatures conductrices séparées par un isolant (diélectrique). Il permet de <b>stocker des charges électriques</b> et de l'énergie.",
     "title": "Définition"
    },
    {
     "t": "p",
     "html": "Lorsqu'on applique une tension u entre ses bornes, le condensateur se charge : une charge +q apparaît sur une armature et −q sur l'autre. La charge q est proportionnelle à la tension u."
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">q = C &times; u</span></div>"
    },
    {
     "t": "ul",
     "items": [
      "<b>q</b> : charge électrique d'une armature (en coulomb, C).",
      "<b>C</b> : capacité du condensateur (en farad, F).",
      "<b>u</b> : tension entre les bornes (en volt, V).",
      "Relation : <span class=\"mth\">C = <span class=\"frac\"><span>q</span><span>u</span></span></span> (1 F = 1 C/V)."
     ]
    },
    {
     "t": "p",
     "html": "La capacité C dépend de la géométrie du condensateur et du diélectrique. Elle ne dépend pas de la charge ni de la tension appliquée (pour un condensateur idéal)."
    },
    {
     "t": "table",
     "head": [
      "Grandeur",
      "Symbole",
      "Unité",
      "Relation"
     ],
     "rows": [
      [
       "Charge",
       "q",
       "coulomb (C)",
       "q = C · u"
      ],
      [
       "Capacité",
       "C",
       "farad (F)",
       "C = q / u"
      ],
      [
       "Tension",
       "u",
       "volt (V)",
       "u = q / C"
      ],
      [
       "Énergie",
       "E",
       "joule (J)",
       "E = ½ C u²"
      ]
     ]
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Schéma d'un condensateur : deux armatures séparées par un diélectrique.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Schema d'un condensateur\"><line x1=\"60\" y1=\"100\" x2=\"160\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><rect x=\"160\" y=\"70\" width=\"8\" height=\"60\" fill=\"#d8a7ff\" stroke=\"#d8a7ff\" stroke-width=\"1\"/><rect x=\"200\" y=\"70\" width=\"8\" height=\"60\" fill=\"#d8a7ff\" stroke=\"#d8a7ff\" stroke-width=\"1\"/><line x1=\"208\" y1=\"100\" x2=\"320\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><text x=\"184\" y=\"60\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">C</text><circle cx=\"60\" cy=\"100\" r=\"4\" fill=\"#7fe3b0\"/><circle cx=\"320\" cy=\"100\" r=\"4\" fill=\"#7fe3b0\"/><text x=\"60\" y=\"130\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"11\">A</text><text x=\"320\" y=\"130\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"11\">B</text><text x=\"184\" y=\"160\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Condensateur : deux armatures séparées par un diélectrique.</text><text x=\"184\" y=\"180\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">q = C · u, avec u = u<sub>A</sub> − u<sub>B</sub>.</text></svg></figcaption></figure>"
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac STI, on demande souvent de calculer la charge, la capacité, la tension ou l'énergie d'un condensateur, et d'associer des condensateurs en série ou en parallèle. Vérifie les unités (μF, nF) et les conversions.",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "video",
     "title": "Introduction.webm",
     "file": "Physique\\Le Condensateur\\Introduction.webm"
    },
    {
     "t": "video",
     "title": "Le condensateur.webm",
     "file": "Physique\\Le Condensateur\\Le condensateur.webm"
    },
    {
     "t": "interactive",
     "kind": "cap-energy",
     "caption": "Énergie stockée dans un condensateur."
    },
    {
     "t": "h",
     "html": "1. Définition et symbole"
    },
    {
     "t": "p",
     "html": "Un condensateur est un composant passif qui <b>stocke de l'énergie électrique</b> sous forme de charges séparées. Son symbole est deux traits parallèles (armatures) séparés par un espace (diélectrique)."
    },
    {
     "t": "p",
     "html": "Lors de la charge, les électrons se déplacent d'une armature vers l'autre sous l'effet du générateur. À l'équilibre, le courant s'annule et la tension aux bornes du condensateur égale la tension du générateur."
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Schéma d'un condensateur : deux armatures séparées par un diélectrique.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Schema d'un condensateur\"><line x1=\"60\" y1=\"100\" x2=\"160\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><rect x=\"160\" y=\"70\" width=\"8\" height=\"60\" fill=\"#d8a7ff\" stroke=\"#d8a7ff\" stroke-width=\"1\"/><rect x=\"200\" y=\"70\" width=\"8\" height=\"60\" fill=\"#d8a7ff\" stroke=\"#d8a7ff\" stroke-width=\"1\"/><line x1=\"208\" y1=\"100\" x2=\"320\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><text x=\"184\" y=\"60\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">C</text><circle cx=\"60\" cy=\"100\" r=\"4\" fill=\"#7fe3b0\"/><circle cx=\"320\" cy=\"100\" r=\"4\" fill=\"#7fe3b0\"/><text x=\"60\" y=\"130\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"11\">A</text><text x=\"320\" y=\"130\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"11\">B</text><text x=\"184\" y=\"160\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Condensateur : deux armatures séparées par un diélectrique.</text><text x=\"184\" y=\"180\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">q = C · u, avec u = u<sub>A</sub> − u<sub>B</sub>.</text></svg></figcaption></figure>"
    },
    {
     "t": "video",
     "title": "La charge et le Décharge (partie1).webm",
     "file": "Physique\\Le Condensateur\\La charge et le Décharge (partie1).webm"
    },
    {
     "t": "video",
     "title": "La charge et le Décharge (partie2).webm",
     "file": "Physique\\Le Condensateur\\La charge et le Décharge (partie2).webm"
    },
    {
     "t": "video",
     "title": "La relation entre le courant et la charge.webm",
     "file": "Physique\\Le Condensateur\\La relation entre le courant et la charge.webm"
    },
    {
     "t": "h",
     "html": "2. Relation charge-tension"
    },
    {
     "t": "p",
     "html": "La charge q stockée par le condensateur est proportionnelle à la tension u appliquée. Le coefficient de proportionnalité est la capacité C."
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">q = C &times; u</span></div>"
    },
    {
     "t": "p",
     "html": "Cette relation est linéaire : si on double la tension, la charge double. C'est la caractéristique fondamentale du condensateur."
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "La charge q est toujours la charge d'<b>une seule</b> armature. L'autre porte la charge opposée −q.",
     "title": "Astuce"
    },
    {
     "t": "video",
     "title": "La capacité - partie1.webm",
     "file": "Physique\\Le Condensateur\\La capacité - partie1.webm"
    },
    {
     "t": "video",
     "title": "La capacité - partie2.webm",
     "file": "Physique\\Le Condensateur\\La capacité - partie2.webm"
    },
    {
     "t": "h",
     "html": "3. La capacité C"
    },
    {
     "t": "p",
     "html": "La capacité mesure la quantité de charge qu'un condensateur peut stocker par volt. Elle s'exprime en <b>farad (F)</b>. En pratique, on utilise des sous-multiples : microfarad (μF = 10⁻⁶ F), nanofarad (nF = 10⁻⁹ F), picofarad (pF = 10⁻¹² F)."
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">C = <span class=\"frac\"><span>q</span><span>u</span></span></span></div>"
    },
    {
     "t": "ul",
     "items": [
      "Condensateur plan : <span class=\"mth\">C = <span class=\"frac\"><span>&varepsilon;<sub>0</sub> &times; S</span><span>e</span></span></span> où S est la surface des armatures et e l'épaisseur du diélectrique.",
      "La capacité augmente si on augmente la surface S ou si on diminue l'épaisseur e.",
      "Insérer un diélectrique augmente la capacité (permittivité relative ε<sub>r</sub>)."
     ]
    },
    {
     "t": "h",
     "html": "4. Tension de claquage"
    },
    {
     "t": "p",
     "html": "Un condensateur ne supporte qu'une tension maximale, appelée <b>tension de claquage</b> (ou tension nominale). Au-delà, le diélectrique devient conducteur et le condensateur est détruit."
    },
    {
     "t": "note",
     "kind": "warn",
     "html": "Ne jamais dépasser la tension nominale indiquée sur le condensateur (ex. : 25 V, 50 V). Une surtension provoque un court-circuit et peut détruire le composant.",
     "title": "Attention"
    },
    {
     "t": "table",
     "head": [
      "Type de condensateur",
      "Tension typique",
      "Usage"
     ],
     "rows": [
      [
       "Céramique",
       "50 V à 100 V",
       "filtrage, découplage"
      ],
      [
       "Polyester",
       "100 V à 630 V",
       "audio, temporisation"
      ],
      [
       "Électrolytique",
       "16 V à 450 V",
       "filtrage d'alimentation"
      ],
      [
       "Tantale",
       "10 V à 50 V",
       "électronique embarquée"
      ]
     ]
    },
    {
     "t": "video",
     "title": "L'énérgie électrostatique.webm",
     "file": "Physique\\Le Condensateur\\L'énérgie électrostatique.webm"
    },
    {
     "t": "h",
     "html": "5. Énergie emmagasinée"
    },
    {
     "t": "p",
     "html": "L'énergie électrique stockée dans un condensateur chargé est :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">E = <span class=\"frac\"><span>1</span><span>2</span></span> &times; C &times; u<sup>2</sup> = <span class=\"frac\"><span>1</span><span>2</span></span> &times; q &times; u = <span class=\"frac\"><span>q<sup>2</sup></span><span>2 C</span></span></span></div>"
    },
    {
     "t": "p",
     "html": "Cette énergie est stockée dans le champ électrique entre les armatures. Lors de la décharge, elle est restituée au circuit."
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">L'énergie emmagasinée est l'aire du triangle sous la droite u(q) : E = ½ q u.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Energie emmagasinee dans un condensateur\"><line x1=\"60\" y1=\"170\" x2=\"420\" y2=\"170\" stroke=\"#a99cc8\" stroke-width=\"1\"/><line x1=\"60\" y1=\"170\" x2=\"60\" y2=\"30\" stroke=\"#a99cc8\" stroke-width=\"1\"/><text x=\"430\" y=\"175\" fill=\"#cfc3ea\" font-size=\"11\">q</text><text x=\"50\" y=\"25\" fill=\"#cfc3ea\" font-size=\"11\">u</text><line x1=\"60\" y1=\"170\" x2=\"360\" y2=\"50\" stroke=\"#d8a7ff\" stroke-width=\"2\"/><text x=\"370\" y=\"48\" fill=\"#d8a7ff\" font-size=\"11\">u = q / C</text><polygon points=\"60,170 360,50 360,170\" fill=\"rgba(127,227,176,.18)\" stroke=\"#7fe3b0\" stroke-width=\"1\"/><text x=\"200\" y=\"130\" fill=\"#7fe3b0\" font-size=\"11\" font-weight=\"700\">E = ½ q u</text><text x=\"240\" y=\"195\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">L'énergie emmagasinée est l'aire du triangle sous la droite u(q).</text></svg></figcaption></figure>"
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "Les trois formules sont équivalentes : choisir celle qui utilise les grandeurs connues de l'exercice.",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "6. Association de condensateurs"
    },
    {
     "t": "p",
     "html": "Comme pour les résistances, les condensateurs peuvent être associés en série ou en parallèle."
    },
    {
     "t": "table",
     "head": [
      "Association",
      "Formule",
      "Remarque"
     ],
     "rows": [
      [
       "Parallèle",
       "C<sub>eq</sub> = C<sub>1</sub> + C<sub>2</sub> + ...",
       "les capacités s'additionnent"
      ],
      [
       "Série",
       "<span class=\"frac\"><span>1</span><span>C<sub>eq</sub></span></span> = <span class=\"frac\"><span>1</span><span>C<sub>1</sub></span></span> + <span class=\"frac\"><span>1</span><span>C<sub>2</sub></span></span> + ...",
       "l'inverse de la capacité équivalente s'additionne"
      ]
     ]
    },
    {
     "t": "p",
     "html": "Pour deux condensateurs en série : <span class=\"mth\">C<sub>eq</sub> = <span class=\"frac\"><span>C<sub>1</sub> &times; C<sub>2</sub></span><span>C<sub>1</sub> + C<sub>2</sub></span></span></span>."
    },
    {
     "t": "note",
     "kind": "warn",
     "html": "Pour les condensateurs, l'association est l'<b>inverse</b> de celle des résistances : en parallèle les capacités s'additionnent, en série elles se combinent comme des résistances en parallèle.",
     "title": "Attention"
    },
    {
     "t": "h",
     "html": "7. Exemple numérique"
    },
    {
     "t": "p",
     "html": "Un condensateur de capacité C = 10 μF est chargé sous une tension u = 5 V."
    },
    {
     "t": "ul",
     "items": [
      "Charge : <span class=\"mth\">q = C &times; u = 10 &times; 10<sup>&minus;6</sup> &times; 5 = 50 &times; 10<sup>&minus;6</sup> C = 50 μC</span>",
      "Énergie : <span class=\"mth\">E = <span class=\"frac\"><span>1</span><span>2</span></span> C u<sup>2</sup> = <span class=\"frac\"><span>1</span><span>2</span></span> &times; 10 &times; 10<sup>&minus;6</sup> &times; 25 = 125 &times; 10<sup>&minus;6</sup> J = 125 μJ</span>"
     ]
    },
    {
     "t": "p",
     "html": "Si on associe ce condensateur en parallèle avec un autre de 20 μF, la capacité équivalente devient C<sub>eq</sub> = 10 + 20 = 30 μF."
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Pour un exercice type BAC : identifie les données (C, u, q), choisis la formule adaptée, convertis les unités (μF → F) et vérifie le résultat. Pense à la tension de claquage si on demande si le condensateur résiste.",
     "title": "Le conseil BAC"
    }
   ],
   "exercises": [
    {
     "title": "Charge et capacité",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Un condensateur de capacité C = 4,7 μF est chargé sous une tension u = 12 V. Calculer la charge q stockée."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On utilise la relation q = C · u. On convertit 4,7 μF = 4,7 × 10⁻⁶ F."
       },
       {
        "t": "p",
        "html": "q = 4,7 × 10⁻⁶ × 12 = 5,64 × 10⁻⁵ C = 56,4 μC."
       }
      ]
     },
     "id": "01-ex1"
    },
    {
     "title": "Énergie stockée",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Un condensateur de capacité C = 100 μF est chargé sous une tension u = 24 V. Calculer l'énergie emmagasinée."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On utilise E = ½ C u². On convertit 100 μF = 100 × 10⁻⁶ F."
       },
       {
        "t": "p",
        "html": "E = ½ × 100 × 10⁻⁶ × 24² = ½ × 100 × 10⁻⁶ × 576 = 2,88 × 10⁻² J = 28,8 mJ."
       }
      ]
     },
     "id": "01-ex2"
    },
    {
     "title": "Tension à partir de la charge",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Un condensateur de capacité C = 22 nF porte une charge q = 4,4 μC. Calculer la tension u entre ses bornes."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On utilise u = q / C. On convertit les unités : 22 nF = 22 × 10⁻⁹ F et 4,4 μC = 4,4 × 10⁻⁶ C."
       },
       {
        "t": "p",
        "html": "u = (4,4 × 10⁻⁶) / (22 × 10⁻⁹) = 200 V."
       }
      ]
     },
     "id": "01-ex3"
    },
    {
     "title": "Association de condensateurs",
     "level": "Difficile",
     "statement": [
      {
       "t": "p",
       "html": "Deux condensateurs de capacités C₁ = 10 μF et C₂ = 15 μF sont associés. Calculer la capacité équivalente (a) en parallèle, (b) en série."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "En parallèle : C<sub>eq</sub> = C₁ + C₂ = 10 + 15 = 25 μF."
       },
       {
        "t": "p",
        "html": "En série : 1/C<sub>eq</sub> = 1/C₁ + 1/C₂, soit C<sub>eq</sub> = C₁·C₂/(C₁+C₂) = (10×15)/(10+15) = 150/25 = 6 μF."
       }
      ]
     },
     "id": "01-ex4"
    }
   ],
   "quiz": [
    {
     "q": "La relation entre charge q, capacité C et tension u d'un condensateur est :",
     "options": [
      "<span class=\"mth\">q = C &times; u</span>",
      "<span class=\"mth\">q = u / C</span>",
      "<span class=\"mth\">q = C / u</span>",
      "<span class=\"mth\">q = C + u</span>"
     ],
     "a": 0,
     "why": "La charge est proportionnelle à la tension : q = C · u. La capacité C est le coefficient de proportionnalité."
    },
    {
     "q": "L'unité de la capacité électrique est :",
     "options": [
      "le volt (V)",
      "le farad (F)",
      "le coulomb (C)",
      "le joule (J)"
     ],
     "a": 1,
     "why": "La capacité s'exprime en farad (F). 1 F = 1 C/V."
    },
    {
     "q": "L'énergie emmagasinée dans un condensateur chargé s'exprime par :",
     "options": [
      "<span class=\"mth\">E = C &times; u</span>",
      "<span class=\"mth\">E = <span class=\"frac\"><span>1</span><span>2</span></span> C u<sup>2</sup></span>",
      "<span class=\"mth\">E = C u<sup>2</sup></span>",
      "<span class=\"mth\">E = <span class=\"frac\"><span>q</span><span>C</span></span></span>"
     ],
     "a": 1,
     "why": "L'énergie stockée est E = ½ C u². Elle est aussi égale à ½ q u ou q²/(2C)."
    },
    {
     "q": "Deux condensateurs associés en parallèle ont une capacité équivalente :",
     "options": [
      "<span class=\"frac\"><span>1</span><span>C<sub>1</sub></span></span> + <span class=\"frac\"><span>1</span><span>C<sub>2</sub></span></span>",
      "C<sub>1</sub> + C<sub>2</sub>",
      "<span class=\"frac\"><span>C<sub>1</sub> &times; C<sub>2</sub></span><span>C<sub>1</sub> + C<sub>2</sub></span></span>",
      "C<sub>1</sub> - C<sub>2</sub>"
     ],
     "a": 1,
     "why": "En parallèle, les capacités s'additionnent : C<sub>eq</sub> = C<sub>1</sub> + C<sub>2</sub>."
    },
    {
     "q": "La tension de claquage d'un condensateur est :",
     "options": [
      "la tension à laquelle il se décharge",
      "la tension maximale qu'il peut supporter",
      "la tension à vide",
      "la tension d'alimentation"
     ],
     "a": 1,
     "why": "La tension de claquage est la tension maximale supportable. Au-delà, le diélectrique devient conducteur et le condensateur est détruit."
    }
   ],
   "bac": [
    {
     "title": "Étude d'un condensateur (écrit)",
     "points": "5 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice d'entraînement rédigé pour ce site, au format de l'épreuve écrite Sciences physiques (section SI).</i>"
      },
      {
       "t": "p",
       "html": "Un condensateur de capacité C = 47 μF est chargé sous une tension U = 16 V."
      },
      {
       "t": "ol",
       "items": [
        "Calculer la charge q emmagasinée. (1 pt)",
        "Calculer l'énergie E emmagasinée. (1,5 pt)",
        "On associe en série ce condensateur avec un autre de capacité C' = 22 μF. Calculer la capacité équivalente C<sub>eq</sub>. (1,5 pt)",
        "La tension de claquage du condensateur de 47 μF est 25 V. Peut-on le charger sous 30 V sans risque ? Justifier. (1 pt)"
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "Correction"
      },
      {
       "t": "p",
       "html": "<b>1)</b> <span class=\"mth\">q = C &times; U = 47 &times; 10<sup>&minus;6</sup> &times; 16 = 752 &times; 10<sup>&minus;6</sup>  C = 752 μC</span>"
      },
      {
       "t": "p",
       "html": "<b>2)</b> <span class=\"mth\">E = <span class=\"frac\"><span>1</span><span>2</span></span> C U<sup>2</sup> = <span class=\"frac\"><span>1</span><span>2</span></span> &times; 47 &times; 10<sup>&minus;6</sup> &times; 16<sup>2</sup> = <span class=\"frac\"><span>1</span><span>2</span></span> &times; 47 &times; 10<sup>&minus;6</sup> &times; 256 = 6016 &times; 10<sup>&minus;6</sup>  J &asymp; 6,0 mJ</span>"
      },
      {
       "t": "p",
       "html": "<b>3)</b> En série : <span class=\"mth\"><span class=\"frac\"><span>1</span><span>C<sub>eq</sub></span></span> = <span class=\"frac\"><span>1</span><span>C</span></span> + <span class=\"frac\"><span>1</span><span>C'</span></span> = <span class=\"frac\"><span>1</span><span>47</span></span> + <span class=\"frac\"><span>1</span><span>22</span></span> (en μF<sup>&minus;1</sup>)</span>"
      },
      {
       "t": "html",
       "html": "<div class=\"mathblock\"><span class=\"mth\"><span class=\"frac\"><span>1</span><span>C<sub>eq</sub></span></span> = <span class=\"frac\"><span>22 + 47</span><span>47 &times; 22</span></span> = <span class=\"frac\"><span>69</span><span>1034</span></span> μF<sup>&minus;1</sup> &rArr; C<sub>eq</sub> = <span class=\"frac\"><span>1034</span><span>69</span></span> &asymp; 15,0 μF</span></div>"
      },
      {
       "t": "p",
       "html": "<b>4)</b> La tension appliquée (30 V) dépasse la tension de claquage (25 V). Le condensateur risque d'être détruit : il ne faut pas le charger sous 30 V."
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
         "1) Charge q = 752 μC",
         "1 pt"
        ],
        [
         "2) Énergie E ≈ 6,0 mJ",
         "1,5 pt"
        ],
        [
         "3) Capacité équivalente C<sub>eq</sub> ≈ 15,0 μF",
         "1,5 pt"
        ],
        [
         "4) Justification (dépassement de la tension de claquage)",
         "1 pt"
        ]
       ]
      }
     ]
    },
    {
     "title": "Exercice pratique — Mesure de la capacité d'un condensateur (pratique)",
     "points": "4 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice pratique : manipulation de laboratoire.</i>"
      },
      {
       "t": "p",
       "html": "On dispose d'un condensateur de capacité inconnue, d'une source de tension réglable, d'un voltmètre et d'un microampèremètre."
      },
      {
       "t": "ol",
       "items": [
        "Charger le condensateur sous une tension U = 10 V et mesurer la charge q = 2,0 μC. En déduire la capacité C.",
        "Vérifier que la charge est proportionnelle à la tension en mesurant q pour U = 5 V et U = 10 V.",
        "Calculer l'énergie stockée pour U = 10 V."
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "Correction"
      },
      {
       "t": "p",
       "html": "<b>1)</b> <span class=\"mth\">C = <span class=\"frac\"><span>q</span><span>U</span></span> = <span class=\"frac\"><span>2,0 &times; 10<sup>&minus;6</sup></span><span>10</span></span> = 2,0 &times; 10<sup>&minus;7</sup> F = 0,20 μF</span>"
      },
      {
       "t": "p",
       "html": "<b>2)</b> Pour U = 5 V, on mesure q = 1,0 μC. Le rapport q/U = 0,20 μF est constant : la charge est bien proportionnelle à la tension (condensateur idéal)."
      },
      {
       "t": "p",
       "html": "<b>3)</b> <span class=\"mth\">E = <span class=\"frac\"><span>1</span><span>2</span></span> C U<sup>2</sup> = <span class=\"frac\"><span>1</span><span>2</span></span> &times; 2,0 &times; 10<sup>&minus;7</sup> &times; 10<sup>2</sup> = 1,0 &times; 10<sup>&minus;5</sup>  J = 10 μJ</span>"
      },
      {
       "t": "p",
       "html": "Vérification expérimentale : les résultats sont cohérents avec la théorie."
      }
     ]
    }
   ],
   "id": "01"
  },
  {
   "num": 2,
   "title": "Le dipole RC",
   "subtitle": "Charge et decharge d'un condensateur a travers une resistance, constante de temps, equation differentielle, courbes u<sub>C</sub>(t) et i(t).",
   "tags": [
    "dipole RC",
    "condensateur",
    "resistance",
    "constante de temps",
    "charge",
    "decharge",
    "equation differentielle",
    "courant"
   ],
   "videos": [
    {
     "title": "Constante du temps.webm",
     "file": "Physique\\Le Dipole RC\\Constante du temps.webm"
    },
    {
     "title": "Equation différentielle.webm",
     "file": "Physique\\Le Dipole RC\\Equation différentielle.webm"
    },
    {
     "title": "Etude expérimentale.webm",
     "file": "Physique\\Le Dipole RC\\Etude expérimentale.webm"
    },
    {
     "title": "Expression de l'intensité du courant.webm",
     "file": "Physique\\Le Dipole RC\\Expression de l'intensité du courant.webm"
    },
    {
     "title": "Introduction.webm",
     "file": "Physique\\Le Dipole RC\\Introduction.webm"
    },
    {
     "title": "Récap.webm",
     "file": "Physique\\Le Dipole RC\\Récap.webm"
    },
    {
     "title": "Solution de l'équation différentielle.webm",
     "file": "Physique\\Le Dipole RC\\Solution de l'équation différentielle.webm"
    }
   ],
   "summary": [
    {
     "t": "note",
     "kind": "info",
     "html": "<b>Dipole RC</b> : resistance R en serie avec un condensateur C, alimente par une source de tension E.",
     "title": "Definition"
    },
    {
     "t": "p",
     "html": "La charge et la decharge d'un condensateur a travers une resistance suivent une loi exponentielle. La vitesse de ces phenomenes est caracterisee par la <b>constante de temps</b> τ = R·C."
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">τ = R &times; C</span></div>"
    },
    {
     "t": "ul",
     "items": [
      "<b>Charge</b> : u<sub>C</sub>(t) = E (1 - e<sup>&minus;t/τ</sup>) ; i(t) = (E/R) e<sup>&minus;t/τ</sup>.",
      "<b>Decharge</b> : u<sub>C</sub>(t) = E e<sup>&minus;t/τ</sup> ; i(t) = -(E/R) e<sup>&minus;t/τ</sup>.",
      "Apres une duree τ, la charge atteint environ 63 % de sa valeur finale ; apres 5τ, la charge est pratiquement complete (99 %).",
      "Le courant est maximal au debut (t = 0) et tend vers 0 quand le condensateur est charge."
     ]
    },
    {
     "t": "table",
     "head": [
      "Grandeur",
      "Charge",
      "Decharge"
     ],
     "rows": [
      [
       "u<sub>C</sub>(t)",
       "E (1 - e<sup>&minus;t/τ</sup>)",
       "E e<sup>&minus;t/τ</sup>"
      ],
      [
       "i(t)",
       "(E/R) e<sup>&minus;t/τ</sup>",
       "-(E/R) e<sup>&minus;t/τ</sup>"
      ],
      [
       "Valeur a t = τ",
       "0,63 E",
       "0,37 E"
      ],
      [
       "Limite t → ∞",
       "E",
       "0"
      ]
     ]
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Schema d'un dipole RC : resistance R en serie avec un condensateur C.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Dipole RC\"><line x1=\"60\" y1=\"100\" x2=\"120\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><rect x=\"120\" y=\"88\" width=\"60\" height=\"24\" rx=\"4\" fill=\"rgba(216,167,255,.12)\" stroke=\"#d8a7ff\" stroke-width=\"1.5\"/><text x=\"150\" y=\"105\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">R</text><line x1=\"180\" y1=\"100\" x2=\"240\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><rect x=\"240\" y=\"70\" width=\"8\" height=\"60\" fill=\"#7fe3b0\" stroke=\"#7fe3b0\" stroke-width=\"1\"/><rect x=\"272\" y=\"70\" width=\"8\" height=\"60\" fill=\"#7fe3b0\" stroke=\"#7fe3b0\" stroke-width=\"1\"/><text x=\"260\" y=\"60\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">C</text><line x1=\"280\" y1=\"100\" x2=\"340\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><circle cx=\"340\" cy=\"100\" r=\"4\" fill=\"#ffd37f\"/><circle cx=\"60\" cy=\"100\" r=\"4\" fill=\"#ffd37f\"/><text x=\"210\" y=\"160\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Dipole RC : resistance R en serie avec un condensateur C.</text><text x=\"210\" y=\"180\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Constante de temps τ = R × C.</text></svg></figcaption></figure>"
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac STI, on demande souvent d'etablir l'equation differentielle, de la resoudre, de tracer u<sub>C</sub>(t) et i(t), et de determiner τ a partir d'une courbe. Verifie les unites (ms, μF, kΩ).",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "video",
     "title": "Etude expérimentale.webm",
     "file": "Physique\\Le Dipole RC\\Etude expérimentale.webm"
    },
    {
     "t": "video",
     "title": "Introduction.webm",
     "file": "Physique\\Le Dipole RC\\Introduction.webm"
    },
    {
     "t": "video",
     "title": "Récap.webm",
     "file": "Physique\\Le Dipole RC\\Récap.webm"
    },
    {
     "t": "interactive",
     "kind": "rc-charge",
     "caption": "Charge et décharge RC : constante de temps."
    },
    {
     "t": "video",
     "title": "Equation différentielle.webm",
     "file": "Physique\\Le Dipole RC\\Equation différentielle.webm"
    },
    {
     "t": "video",
     "title": "Solution de l'équation différentielle.webm",
     "file": "Physique\\Le Dipole RC\\Solution de l'équation différentielle.webm"
    },
    {
     "t": "h",
     "html": "1. Mise en equation de la charge"
    },
    {
     "t": "p",
     "html": "On ferme l'interrupteur a t = 0 sur le circuit RC serie alimente par E. La loi des mailles donne :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">E = u<sub>R</sub> + u<sub>C</sub> = R i + u<sub>C</sub></span></div>"
    },
    {
     "t": "p",
     "html": "Comme i = C <span class=\"mth\"><span class=\"frac\"><span>du<sub>C</sub></span><span>dt</span></span></span>, on obtient l'equation differentielle :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">R C <span class=\"frac\"><span>du<sub>C</sub></span><span>dt</span></span> + u<sub>C</sub> = E</span></div>"
    },
    {
     "t": "p",
     "html": "En posant τ = R C, on ecrit :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">τ <span class=\"frac\"><span>du<sub>C</sub></span><span>dt</span></span> + u<sub>C</sub> = E</span></div>"
    },
    {
     "t": "p",
     "html": "La solution avec la condition initiale u<sub>C</sub>(0) = 0 est :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">u<sub>C</sub>(t) = E (1 - e<sup>&minus;t/τ</sup>)</span></div>"
    },
    {
     "t": "p",
     "html": "Le courant dans le circuit est alors :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">i(t) = C <span class=\"frac\"><span>du<sub>C</sub></span><span>dt</span></span> = <span class=\"frac\"><span>E</span><span>R</span></span> e<sup>&minus;t/τ</sup></span></div>"
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "A t = 0, le condensateur se comporte comme un court-circuit : u<sub>C</sub> = 0, i = E/R (courant maximal). A l'equilibre, il se comporte comme un circuit ouvert : u<sub>C</sub> = E, i = 0.",
     "title": "Astuce"
    },
    {
     "t": "video",
     "title": "Constante du temps.webm",
     "file": "Physique\\Le Dipole RC\\Constante du temps.webm"
    },
    {
     "t": "h",
     "html": "2. Constante de temps"
    },
    {
     "t": "p",
     "html": "La constante de temps τ = R·C caracterise la rapidite de la charge. Elle s'exprime en secondes (Ω × F = s)."
    },
    {
     "t": "ul",
     "items": [
      "Apres τ : u<sub>C</sub> = E (1 - e<sup>&minus;1</sup>) ≈ 0,63 E (63 % de la valeur finale).",
      "Apres 2τ : ≈ 86,5 % ; apres 3τ : ≈ 95 % ; apres 5τ : ≈ 99,3 %.",
      "On considere generalement que la charge est terminee apres 5τ."
     ]
    },
    {
     "t": "figure",
     "svg": "<svg class=\"fg\" viewBox=\"0 0 480 340\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Charge d'un condensateur dans un dipole RC : uC(t) = E(1 - e&minus;t/τ) avec E = 5 V et τ = 1 s. La tangente a l'origine (pointille) a pour equation u = (E/τ) t ; elle coupe l'asymptote u = E en t = τ.\"><defs><clipPath id=\"fg7-c\"><rect x=\"44\" y=\"18\" width=\"416\" height=\"290\"/></clipPath><pattern id=\"fg7-ha\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(216,167,255,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(216,167,255,.62)\" stroke-width=\"1.5\"/></pattern><pattern id=\"fg7-hb\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(127,227,176,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(127,227,176,.62)\" stroke-width=\"1.5\"/></pattern></defs><line class=\"fg-grid\" x1=\"127.2\" y1=\"18\" x2=\"127.2\" y2=\"308\"/><line class=\"fg-grid\" x1=\"210.4\" y1=\"18\" x2=\"210.4\" y2=\"308\"/><line class=\"fg-grid\" x1=\"293.6\" y1=\"18\" x2=\"293.6\" y2=\"308\"/><line class=\"fg-grid\" x1=\"376.8\" y1=\"18\" x2=\"376.8\" y2=\"308\"/><line class=\"fg-grid\" x1=\"44\" y1=\"259.7\" x2=\"460\" y2=\"259.7\"/><line class=\"fg-grid\" x1=\"44\" y1=\"211.3\" x2=\"460\" y2=\"211.3\"/><line class=\"fg-grid\" x1=\"44\" y1=\"163.0\" x2=\"460\" y2=\"163.0\"/><line class=\"fg-grid\" x1=\"44\" y1=\"114.7\" x2=\"460\" y2=\"114.7\"/><line class=\"fg-grid\" x1=\"44\" y1=\"66.3\" x2=\"460\" y2=\"66.3\"/><line class=\"fg-ax\" x1=\"44\" y1=\"308.0\" x2=\"466\" y2=\"308.0\"/><path class=\"fg-axh\" d=\"M 470 308.0 l -7 -3.5 l 0 7 z\"/><text class=\"fg-axl\" x=\"469\" y=\"302.0\" text-anchor=\"start\">x</text><line class=\"fg-ax\" x1=\"44.0\" y1=\"308\" x2=\"44.0\" y2=\"12\"/><path class=\"fg-axh\" d=\"M 44.0 8 l -3.5 7 l 7 0 z\"/><text class=\"fg-axl\" x=\"51.0\" y=\"20\" text-anchor=\"start\">y</text><text class=\"fg-tick\" x=\"44.0\" y=\"322.0\" text-anchor=\"middle\">0</text><text class=\"fg-tick\" x=\"127.2\" y=\"322.0\" text-anchor=\"middle\">1</text><text class=\"fg-tick\" x=\"210.4\" y=\"322.0\" text-anchor=\"middle\">2</text><text class=\"fg-tick\" x=\"293.6\" y=\"322.0\" text-anchor=\"middle\">3</text><text class=\"fg-tick\" x=\"376.8\" y=\"322.0\" text-anchor=\"middle\">4</text><text class=\"fg-tick\" x=\"460.0\" y=\"322.0\" text-anchor=\"middle\">5</text><text class=\"fg-tick\" x=\"38.0\" y=\"312.0\" text-anchor=\"end\">0</text><text class=\"fg-tick\" x=\"38.0\" y=\"263.7\" text-anchor=\"end\">1</text><text class=\"fg-tick\" x=\"38.0\" y=\"215.3\" text-anchor=\"end\">2</text><text class=\"fg-tick\" x=\"38.0\" y=\"167.0\" text-anchor=\"end\">3</text><text class=\"fg-tick\" x=\"38.0\" y=\"118.7\" text-anchor=\"end\">4</text><text class=\"fg-tick\" x=\"38.0\" y=\"70.3\" text-anchor=\"end\">5</text><text class=\"fg-tick\" x=\"38.0\" y=\"22.0\" text-anchor=\"end\">6</text><path class=\"fg-ca\" d=\"M 44.0 308.0 L 45.0 305.1 L 46.0 302.3 L 47.0 299.5 L 48.0 296.8 L 49.0 294.0 L 49.9 291.3 L 50.9 288.7 L 51.9 286.0 L 52.9 283.4 L 53.9 280.9 L 54.9 278.3 L 55.9 275.8 L 56.9 273.3 L 57.9 270.9 L 58.9 268.5 L 59.8 266.1 L 60.8 263.7 L 61.8 261.4 L 62.8 259.1 L 63.8 256.8 L 64.8 254.5 L 65.8 252.3 L 66.8 250.1 L 67.8 247.9 L 68.8 245.8 L 69.8 243.7 L 70.7 241.6 L 71.7 239.5 L 72.7 237.4 L 73.7 235.4 L 74.7 233.4 L 75.7 231.4 L 76.7 229.5 L 77.7 227.6 L 78.7 225.6 L 79.7 223.8 L 80.6 221.9 L 81.6 220.1 L 82.6 218.2 L 83.6 216.4 L 84.6 214.7 L 85.6 212.9 L 86.6 211.2 L 87.6 209.5 L 88.6 207.8 L 89.6 206.1 L 90.6 204.4 L 91.5 202.8 L 92.5 201.2 L 93.5 199.6 L 94.5 198.0 L 95.5 196.5 L 96.5 194.9 L 97.5 193.4 L 98.5 191.9 L 99.5 190.4 L 100.5 188.9 L 101.4 187.5 L 102.4 186.1 L 103.4 184.6 L 104.4 183.2 L 105.4 181.9 L 106.4 180.5 L 107.4 179.1 L 108.4 177.8 L 109.4 176.5 L 110.4 175.2 L 111.4 173.9 L 112.3 172.6 L 113.3 171.4 L 114.3 170.1 L 115.3 168.9 L 116.3 167.7 L 117.3 166.5 L 118.3 165.3 L 119.3 164.1 L 120.3 163.0 L 121.3 161.8 L 122.2 160.7 L 123.2 159.6 L 124.2 158.5 L 125.2 157.4 L 126.2 156.3 L 127.2 155.2 L 128.2 154.2 L 129.2 153.1 L 130.2 152.1 L 131.2 151.1 L 132.2 150.1 L 133.1 149.1 L 134.1 148.1 L 135.1 147.2 L 136.1 146.2 L 137.1 145.3 L 138.1 144.3 L 139.1 143.4 L 140.1 142.5 L 141.1 141.6 L 142.1 140.7 L 143.0 139.8 L 144.0 138.9 L 145.0 138.1 L 146.0 137.2 L 147.0 136.4 L 148.0 135.6 L 149.0 134.8 L 150.0 133.9 L 151.0 133.1 L 152.0 132.4 L 153.0 131.6 L 153.9 130.8 L 154.9 130.0 L 155.9 129.3 L 156.9 128.5 L 157.9 127.8 L 158.9 127.1 L 159.9 126.4 L 160.9 125.6 L 161.9 124.9 L 162.9 124.2 L 163.8 123.6 L 164.8 122.9 L 165.8 122.2 L 166.8 121.6 L 167.8 120.9 L 168.8 120.3 L 169.8 119.6 L 170.8 119.0 L 171.8 118.4 L 172.8 117.7 L 173.8 117.1 L 174.7 116.5 L 175.7 115.9 L 176.7 115.4 L 177.7 114.8 L 178.7 114.2 L 179.7 113.6 L 180.7 113.1 L 181.7 112.5 L 182.7 112.0 L 183.7 111.4 L 184.6 110.9 L 185.6 110.4 L 186.6 109.9 L 187.6 109.3 L 188.6 108.8 L 189.6 108.3 L 190.6 107.8 L 191.6 107.3 L 192.6 106.9 L 193.6 106.4 L 194.6 105.9 L 195.5 105.4 L 196.5 105.0 L 197.5 104.5 L 198.5 104.1 L 199.5 103.6 L 200.5 103.2 L 201.5 102.7 L 202.5 102.3 L 203.5 101.9 L 204.5 101.5 L 205.4 101.0 L 206.4 100.6 L 207.4 100.2 L 208.4 99.8 L 209.4 99.4 L 210.4 99.0 L 211.4 98.7 L 212.4 98.3 L 213.4 97.9 L 214.4 97.5 L 215.4 97.1 L 216.3 96.8 L 217.3 96.4 L 218.3 96.1 L 219.3 95.7 L 220.3 95.4 L 221.3 95.0 L 222.3 94.7 L 223.3 94.3 L 224.3 94.0 L 225.3 93.7 L 226.2 93.4 L 227.2 93.0 L 228.2 92.7 L 229.2 92.4 L 230.2 92.1 L 231.2 91.8 L 232.2 91.5 L 233.2 91.2 L 234.2 90.9 L 235.2 90.6 L 236.2 90.3 L 237.1 90.0 L 238.1 89.8 L 239.1 89.5 L 240.1 89.2 L 241.1 88.9 L 242.1 88.7 L 243.1 88.4 L 244.1 88.2 L 245.1 87.9 L 246.1 87.6 L 247.0 87.4 L 248.0 87.1 L 249.0 86.9 L 250.0 86.6 L 251.0 86.4 L 252.0 86.2 L 253.0 85.9 L 254.0 85.7 L 255.0 85.5 L 256.0 85.2 L 257.0 85.0 L 257.9 84.8 L 258.9 84.6 L 259.9 84.4 L 260.9 84.2 L 261.9 83.9 L 262.9 83.7 L 263.9 83.5 L 264.9 83.3 L 265.9 83.1 L 266.9 82.9 L 267.8 82.7 L 268.8 82.5 L 269.8 82.3 L 270.8 82.2 L 271.8 82.0 L 272.8 81.8 L 273.8 81.6 L 274.8 81.4 L 275.8 81.2 L 276.8 81.1 L 277.8 80.9 L 278.7 80.7 L 279.7 80.5 L 280.7 80.4 L 281.7 80.2 L 282.7 80.0 L 283.7 79.9 L 284.7 79.7 L 285.7 79.6 L 286.7 79.4 L 287.7 79.3 L 288.6 79.1 L 289.6 79.0 L 290.6 78.8 L 291.6 78.7 L 292.6 78.5 L 293.6 78.4 L 294.6 78.2 L 295.6 78.1 L 296.6 77.9 L 297.6 77.8 L 298.6 77.7 L 299.5 77.5 L 300.5 77.4 L 301.5 77.3 L 302.5 77.1 L 303.5 77.0 L 304.5 76.9 L 305.5 76.8 L 306.5 76.6 L 307.5 76.5 L 308.5 76.4 L 309.4 76.3 L 310.4 76.2 L 311.4 76.0 L 312.4 75.9 L 313.4 75.8 L 314.4 75.7 L 315.4 75.6 L 316.4 75.5 L 317.4 75.4 L 318.4 75.3 L 319.4 75.2 L 320.3 75.1 L 321.3 75.0 L 322.3 74.9 L 323.3 74.8 L 324.3 74.7 L 325.3 74.6 L 326.3 74.5 L 327.3 74.4 L 328.3 74.3 L 329.3 74.2 L 330.2 74.1 L 331.2 74.0 L 332.2 73.9 L 333.2 73.8 L 334.2 73.7 L 335.2 73.6 L 336.2 73.5 L 337.2 73.5 L 338.2 73.4 L 339.2 73.3 L 340.2 73.2 L 341.1 73.1 L 342.1 73.0 L 343.1 73.0 L 344.1 72.9 L 345.1 72.8 L 346.1 72.7 L 347.1 72.7 L 348.1 72.6 L 349.1 72.5 L 350.1 72.4 L 351.0 72.4 L 352.0 72.3 L 353.0 72.2 L 354.0 72.2 L 355.0 72.1 L 356.0 72.0 L 357.0 71.9 L 358.0 71.9 L 359.0 71.8 L 360.0 71.8 L 361.0 71.7 L 361.9 71.6 L 362.9 71.6 L 363.9 71.5 L 364.9 71.4 L 365.9 71.4 L 366.9 71.3 L 367.9 71.3 L 368.9 71.2 L 369.9 71.1 L 370.9 71.1 L 371.8 71.0 L 372.8 71.0 L 373.8 70.9 L 374.8 70.9 L 375.8 70.8 L 376.8 70.8 L 377.8 70.7 L 378.8 70.7 L 379.8 70.6 L 380.8 70.6 L 381.8 70.5 L 382.7 70.5 L 383.7 70.4 L 384.7 70.4 L 385.7 70.3 L 386.7 70.3 L 387.7 70.2 L 388.7 70.2 L 389.7 70.1 L 390.7 70.1 L 391.7 70.0 L 392.6 70.0 L 393.6 69.9 L 394.6 69.9 L 395.6 69.9 L 396.6 69.8 L 397.6 69.8 L 398.6 69.7 L 399.6 69.7 L 400.6 69.7 L 401.6 69.6 L 402.6 69.6 L 403.5 69.5 L 404.5 69.5 L 405.5 69.5 L 406.5 69.4 L 407.5 69.4 L 408.5 69.4 L 409.5 69.3 L 410.5 69.3 L 411.5 69.3 L 412.5 69.2 L 413.4 69.2 L 414.4 69.1 L 415.4 69.1 L 416.4 69.1 L 417.4 69.1 L 418.4 69.0 L 419.4 69.0 L 420.4 69.0 L 421.4 68.9 L 422.4 68.9 L 423.4 68.9 L 424.3 68.8 L 425.3 68.8 L 426.3 68.8 L 427.3 68.7 L 428.3 68.7 L 429.3 68.7 L 430.3 68.7 L 431.3 68.6 L 432.3 68.6 L 433.3 68.6 L 434.2 68.6 L 435.2 68.5 L 436.2 68.5 L 437.2 68.5 L 438.2 68.4 L 439.2 68.4 L 440.2 68.4 L 441.2 68.4 L 442.2 68.4 L 443.2 68.3 L 444.2 68.3 L 445.1 68.3 L 446.1 68.3 L 447.1 68.2 L 448.1 68.2 L 449.1 68.2 L 450.1 68.2 L 451.1 68.1 L 452.1 68.1 L 453.1 68.1 L 454.1 68.1 L 455.0 68.1 L 456.0 68.0 L 457.0 68.0 L 458.0 68.0 L 459.0 68.0 L 460.0 68.0\" clip-path=\"url(#fg7-c)\"/><line class=\"fg-tg\" x1=\"44.0\" y1=\"308.0\" x2=\"127.2\" y2=\"66.3\" clip-path=\"url(#fg7-c)\"/><text class=\"fg-tgl\" x=\"124.2\" y=\"59.3\" text-anchor=\"end\">tangente a t=0</text><line class=\"fg-as\" x1=\"44\" y1=\"66.3\" x2=\"460\" y2=\"66.3\" clip-path=\"url(#fg7-c)\"/><text class=\"fg-asl\" x=\"455\" y=\"60.3\" text-anchor=\"end\">u<sub>C</sub> = E</text><circle class=\"fg-pt\" cx=\"127.2\" cy=\"155.2\" r=\"4.2\"/><text class=\"fg-ptl\" x=\"133.2\" y=\"149.2\" text-anchor=\"start\">τ</text></svg>",
     "caption": "Charge d'un condensateur dans un dipole RC : u<sub>C</sub>(t) = E(1 - e<sup>&minus;t/τ</sup>) avec E = 5 V et τ = 1 s. La tangente a l'origine (pointille) a pour equation u = (E/τ) t ; elle coupe l'asymptote u = E en t = τ."
    },
    {
     "t": "h",
     "html": "3. Decharge du condensateur"
    },
    {
     "t": "p",
     "html": "On charge d'abord le condensateur sous E, puis on bascule l'interrupteur pour le decharger a travers R. La loi des mailles donne :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">R C <span class=\"frac\"><span>du<sub>C</sub></span><span>dt</span></span> + u<sub>C</sub> = 0</span></div>"
    },
    {
     "t": "p",
     "html": "La solution avec u<sub>C</sub>(0) = E est :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">u<sub>C</sub>(t) = E e<sup>&minus;t/τ</sup></span></div>"
    },
    {
     "t": "p",
     "html": "Le courant pendant la decharge (sens oppose) est :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">i(t) = -<span class=\"frac\"><span>E</span><span>R</span></span> e<sup>&minus;t/τ</sup></span></div>"
    },
    {
     "t": "figure",
     "svg": "<svg class=\"fg\" viewBox=\"0 0 480 340\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Decharge d'un condensateur : uC(t) = E e&minus;t/τ avec E = 5 V et τ = 1 s. La tangente a l'origine coupe l'axe des temps en t = τ.\"><defs><clipPath id=\"fg8-c\"><rect x=\"44\" y=\"18\" width=\"416\" height=\"290\"/></clipPath><pattern id=\"fg8-ha\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(216,167,255,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(216,167,255,.62)\" stroke-width=\"1.5\"/></pattern><pattern id=\"fg8-hb\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(127,227,176,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(127,227,176,.62)\" stroke-width=\"1.5\"/></pattern></defs><line class=\"fg-grid\" x1=\"127.2\" y1=\"18\" x2=\"127.2\" y2=\"308\"/><line class=\"fg-grid\" x1=\"210.4\" y1=\"18\" x2=\"210.4\" y2=\"308\"/><line class=\"fg-grid\" x1=\"293.6\" y1=\"18\" x2=\"293.6\" y2=\"308\"/><line class=\"fg-grid\" x1=\"376.8\" y1=\"18\" x2=\"376.8\" y2=\"308\"/><line class=\"fg-grid\" x1=\"44\" y1=\"259.7\" x2=\"460\" y2=\"259.7\"/><line class=\"fg-grid\" x1=\"44\" y1=\"211.3\" x2=\"460\" y2=\"211.3\"/><line class=\"fg-grid\" x1=\"44\" y1=\"163.0\" x2=\"460\" y2=\"163.0\"/><line class=\"fg-grid\" x1=\"44\" y1=\"114.7\" x2=\"460\" y2=\"114.7\"/><line class=\"fg-grid\" x1=\"44\" y1=\"66.3\" x2=\"460\" y2=\"66.3\"/><line class=\"fg-ax\" x1=\"44\" y1=\"308.0\" x2=\"466\" y2=\"308.0\"/><path class=\"fg-axh\" d=\"M 470 308.0 l -7 -3.5 l 0 7 z\"/><text class=\"fg-axl\" x=\"469\" y=\"302.0\" text-anchor=\"start\">x</text><line class=\"fg-ax\" x1=\"44.0\" y1=\"308\" x2=\"44.0\" y2=\"12\"/><path class=\"fg-axh\" d=\"M 44.0 8 l -3.5 7 l 7 0 z\"/><text class=\"fg-axl\" x=\"51.0\" y=\"20\" text-anchor=\"start\">y</text><text class=\"fg-tick\" x=\"44.0\" y=\"322.0\" text-anchor=\"middle\">0</text><text class=\"fg-tick\" x=\"127.2\" y=\"322.0\" text-anchor=\"middle\">1</text><text class=\"fg-tick\" x=\"210.4\" y=\"322.0\" text-anchor=\"middle\">2</text><text class=\"fg-tick\" x=\"293.6\" y=\"322.0\" text-anchor=\"middle\">3</text><text class=\"fg-tick\" x=\"376.8\" y=\"322.0\" text-anchor=\"middle\">4</text><text class=\"fg-tick\" x=\"460.0\" y=\"322.0\" text-anchor=\"middle\">5</text><text class=\"fg-tick\" x=\"38.0\" y=\"312.0\" text-anchor=\"end\">0</text><text class=\"fg-tick\" x=\"38.0\" y=\"263.7\" text-anchor=\"end\">1</text><text class=\"fg-tick\" x=\"38.0\" y=\"215.3\" text-anchor=\"end\">2</text><text class=\"fg-tick\" x=\"38.0\" y=\"167.0\" text-anchor=\"end\">3</text><text class=\"fg-tick\" x=\"38.0\" y=\"118.7\" text-anchor=\"end\">4</text><text class=\"fg-tick\" x=\"38.0\" y=\"70.3\" text-anchor=\"end\">5</text><text class=\"fg-tick\" x=\"38.0\" y=\"22.0\" text-anchor=\"end\">6</text><path class=\"fg-ca\" d=\"M 44.0 66.3 L 45.0 69.2 L 46.0 72.0 L 47.0 74.8 L 48.0 77.6 L 49.0 80.3 L 49.9 83.0 L 50.9 85.7 L 51.9 88.3 L 52.9 90.9 L 53.9 93.5 L 54.9 96.0 L 55.9 98.5 L 56.9 101.0 L 57.9 103.4 L 58.9 105.9 L 59.8 108.2 L 60.8 110.6 L 61.8 112.9 L 62.8 115.3 L 63.8 117.5 L 64.8 119.8 L 65.8 122.0 L 66.8 124.2 L 67.8 126.4 L 68.8 128.5 L 69.8 130.7 L 70.7 132.8 L 71.7 134.8 L 72.7 136.9 L 73.7 138.9 L 74.7 140.9 L 75.7 142.9 L 76.7 144.8 L 77.7 146.8 L 78.7 148.7 L 79.7 150.6 L 80.6 152.4 L 81.6 154.3 L 82.6 156.1 L 83.6 157.9 L 84.6 159.7 L 85.6 161.4 L 86.6 163.2 L 87.6 164.9 L 88.6 166.6 L 89.6 168.2 L 90.6 169.9 L 91.5 171.5 L 92.5 173.1 L 93.5 174.7 L 94.5 176.3 L 95.5 177.9 L 96.5 179.4 L 97.5 180.9 L 98.5 182.4 L 99.5 183.9 L 100.5 185.4 L 101.4 186.8 L 102.4 188.3 L 103.4 189.7 L 104.4 191.1 L 105.4 192.5 L 106.4 193.8 L 107.4 195.2 L 108.4 196.5 L 109.4 197.8 L 110.4 199.2 L 111.4 200.4 L 112.3 201.7 L 113.3 203.0 L 114.3 204.2 L 115.3 205.4 L 116.3 206.7 L 117.3 207.9 L 118.3 209.0 L 119.3 210.2 L 120.3 211.4 L 121.3 212.5 L 122.2 213.6 L 123.2 214.8 L 124.2 215.9 L 125.2 217.0 L 126.2 218.0 L 127.2 219.1 L 128.2 220.1 L 129.2 221.2 L 130.2 222.2 L 131.2 223.2 L 132.2 224.2 L 133.1 225.2 L 134.1 226.2 L 135.1 227.2 L 136.1 228.1 L 137.1 229.1 L 138.1 230.0 L 139.1 230.9 L 140.1 231.8 L 141.1 232.7 L 142.1 233.6 L 143.0 234.5 L 144.0 235.4 L 145.0 236.2 L 146.0 237.1 L 147.0 237.9 L 148.0 238.8 L 149.0 239.6 L 150.0 240.4 L 151.0 241.2 L 152.0 242.0 L 153.0 242.8 L 153.9 243.5 L 154.9 244.3 L 155.9 245.1 L 156.9 245.8 L 157.9 246.5 L 158.9 247.3 L 159.9 248.0 L 160.9 248.7 L 161.9 249.4 L 162.9 250.1 L 163.8 250.8 L 164.8 251.4 L 165.8 252.1 L 166.8 252.8 L 167.8 253.4 L 168.8 254.1 L 169.8 254.7 L 170.8 255.3 L 171.8 256.0 L 172.8 256.6 L 173.8 257.2 L 174.7 257.8 L 175.7 258.4 L 176.7 259.0 L 177.7 259.6 L 178.7 260.1 L 179.7 260.7 L 180.7 261.3 L 181.7 261.8 L 182.7 262.4 L 183.7 262.9 L 184.6 263.4 L 185.6 264.0 L 186.6 264.5 L 187.6 265.0 L 188.6 265.5 L 189.6 266.0 L 190.6 266.5 L 191.6 267.0 L 192.6 267.5 L 193.6 268.0 L 194.6 268.4 L 195.5 268.9 L 196.5 269.4 L 197.5 269.8 L 198.5 270.3 L 199.5 270.7 L 200.5 271.2 L 201.5 271.6 L 202.5 272.0 L 203.5 272.5 L 204.5 272.9 L 205.4 273.3 L 206.4 273.7 L 207.4 274.1 L 208.4 274.5 L 209.4 274.9 L 210.4 275.3 L 211.4 275.7 L 212.4 276.1 L 213.4 276.4 L 214.4 276.8 L 215.4 277.2 L 216.3 277.5 L 217.3 277.9 L 218.3 278.3 L 219.3 278.6 L 220.3 279.0 L 221.3 279.3 L 222.3 279.6 L 223.3 280.0 L 224.3 280.3 L 225.3 280.6 L 226.2 281.0 L 227.2 281.3 L 228.2 281.6 L 229.2 281.9 L 230.2 282.2 L 231.2 282.5 L 232.2 282.8 L 233.2 283.1 L 234.2 283.4 L 235.2 283.7 L 236.2 284.0 L 237.1 284.3 L 238.1 284.6 L 239.1 284.8 L 240.1 285.1 L 241.1 285.4 L 242.1 285.7 L 243.1 285.9 L 244.1 286.2 L 245.1 286.4 L 246.1 286.7 L 247.0 286.9 L 248.0 287.2 L 249.0 287.4 L 250.0 287.7 L 251.0 287.9 L 252.0 288.2 L 253.0 288.4 L 254.0 288.6 L 255.0 288.9 L 256.0 289.1 L 257.0 289.3 L 257.9 289.5 L 258.9 289.7 L 259.9 290.0 L 260.9 290.2 L 261.9 290.4 L 262.9 290.6 L 263.9 290.8 L 264.9 291.0 L 265.9 291.2 L 266.9 291.4 L 267.8 291.6 L 268.8 291.8 L 269.8 292.0 L 270.8 292.2 L 271.8 292.4 L 272.8 292.6 L 273.8 292.7 L 274.8 292.9 L 275.8 293.1 L 276.8 293.3 L 277.8 293.4 L 278.7 293.6 L 279.7 293.8 L 280.7 294.0 L 281.7 294.1 L 282.7 294.3 L 283.7 294.4 L 284.7 294.6 L 285.7 294.8 L 286.7 294.9 L 287.7 295.1 L 288.6 295.2 L 289.6 295.4 L 290.6 295.5 L 291.6 295.7 L 292.6 295.8 L 293.6 296.0 L 294.6 296.1 L 295.6 296.3 L 296.6 296.4 L 297.6 296.5 L 298.6 296.7 L 299.5 296.8 L 300.5 296.9 L 301.5 297.1 L 302.5 297.2 L 303.5 297.3 L 304.5 297.4 L 305.5 297.6 L 306.5 297.7 L 307.5 297.8 L 308.5 297.9 L 309.4 298.1 L 310.4 298.2 L 311.4 298.3 L 312.4 298.4 L 313.4 298.5 L 314.4 298.6 L 315.4 298.7 L 316.4 298.9 L 317.4 299.0 L 318.4 299.1 L 319.4 299.2 L 320.3 299.3 L 321.3 299.4 L 322.3 299.5 L 323.3 299.6 L 324.3 299.7 L 325.3 299.8 L 326.3 299.9 L 327.3 300.0 L 328.3 300.1 L 329.3 300.2 L 330.2 300.3 L 331.2 300.3 L 332.2 300.4 L 333.2 300.5 L 334.2 300.6 L 335.2 300.7 L 336.2 300.8 L 337.2 300.9 L 338.2 301.0 L 339.2 301.0 L 340.2 301.1 L 341.1 301.2 L 342.1 301.3 L 343.1 301.4 L 344.1 301.4 L 345.1 301.5 L 346.1 301.6 L 347.1 301.7 L 348.1 301.7 L 349.1 301.8 L 350.1 301.9 L 351.0 302.0 L 352.0 302.0 L 353.0 302.1 L 354.0 302.2 L 355.0 302.2 L 356.0 302.3 L 357.0 302.4 L 358.0 302.5 L 359.0 302.5 L 360.0 302.6 L 361.0 302.6 L 361.9 302.7 L 362.9 302.8 L 363.9 302.8 L 364.9 302.9 L 365.9 303.0 L 366.9 303.0 L 367.9 303.1 L 368.9 303.1 L 369.9 303.2 L 370.9 303.2 L 371.8 303.3 L 372.8 303.4 L 373.8 303.4 L 374.8 303.5 L 375.8 303.5 L 376.8 303.6 L 377.8 303.6 L 378.8 303.7 L 379.8 303.7 L 380.8 303.8 L 381.8 303.8 L 382.7 303.9 L 383.7 303.9 L 384.7 304.0 L 385.7 304.0 L 386.7 304.1 L 387.7 304.1 L 388.7 304.2 L 389.7 304.2 L 390.7 304.3 L 391.7 304.3 L 392.6 304.3 L 393.6 304.4 L 394.6 304.4 L 395.6 304.5 L 396.6 304.5 L 397.6 304.6 L 398.6 304.6 L 399.6 304.6 L 400.6 304.7 L 401.6 304.7 L 402.6 304.8 L 403.5 304.8 L 404.5 304.8 L 405.5 304.9 L 406.5 304.9 L 407.5 304.9 L 408.5 305.0 L 409.5 305.0 L 410.5 305.0 L 411.5 305.1 L 412.5 305.1 L 413.4 305.2 L 414.4 305.2 L 415.4 305.2 L 416.4 305.3 L 417.4 305.3 L 418.4 305.3 L 419.4 305.3 L 420.4 305.4 L 421.4 305.4 L 422.4 305.4 L 423.4 305.5 L 424.3 305.5 L 425.3 305.5 L 426.3 305.6 L 427.3 305.6 L 428.3 305.6 L 429.3 305.6 L 430.3 305.7 L 431.3 305.7 L 432.3 305.7 L 433.3 305.8 L 434.2 305.8 L 435.2 305.8 L 436.2 305.8 L 437.2 305.9 L 438.2 305.9 L 439.2 305.9 L 440.2 305.9 L 441.2 306.0 L 442.2 306.0 L 443.2 306.0 L 444.2 306.0 L 445.1 306.1 L 446.1 306.1 L 447.1 306.1 L 448.1 306.1 L 449.1 306.1 L 450.1 306.2 L 451.1 306.2 L 452.1 306.2 L 453.1 306.2 L 454.1 306.3 L 455.0 306.3 L 456.0 306.3 L 457.0 306.3 L 458.0 306.3 L 459.0 306.4 L 460.0 306.4\" clip-path=\"url(#fg8-c)\"/><line class=\"fg-tg\" x1=\"44.0\" y1=\"66.3\" x2=\"127.2\" y2=\"308.0\" clip-path=\"url(#fg8-c)\"/><text class=\"fg-tgl\" x=\"124.2\" y=\"301.0\" text-anchor=\"end\">tangente a t=0</text><circle class=\"fg-pt\" cx=\"127.2\" cy=\"219.1\" r=\"4.2\"/><text class=\"fg-ptl\" x=\"133.2\" y=\"213.1\" text-anchor=\"start\">0,37 E</text></svg>",
     "caption": "Decharge d'un condensateur : u<sub>C</sub>(t) = E e<sup>&minus;t/τ</sup> avec E = 5 V et τ = 1 s. La tangente a l'origine coupe l'axe des temps en t = τ."
    },
    {
     "t": "video",
     "title": "Expression de l'intensité du courant.webm",
     "file": "Physique\\Le Dipole RC\\Expression de l'intensité du courant.webm"
    },
    {
     "t": "h",
     "html": "4. Courant dans le dipole RC"
    },
    {
     "t": "p",
     "html": "Le courant a la meme forme exponentielle dans les deux cas, avec un signe different :"
    },
    {
     "t": "table",
     "head": [
      "Phase",
      "u<sub>C</sub>(t)",
      "i(t)",
      "Caracteristique"
     ],
     "rows": [
      [
       "Charge",
       "E (1 - e<sup>&minus;t/τ</sup>)",
       "(E/R) e<sup>&minus;t/τ</sup>",
       "i maximal a t = 0, puis decroit"
      ],
      [
       "Decharge",
       "E e<sup>&minus;t/τ</sup>",
       "-(E/R) e<sup>&minus;t/τ</sup>",
       "i maximal (en valeur absolue) a t = 0"
      ]
     ]
    },
    {
     "t": "p",
     "html": "En regime permanent (t grand), le courant est nul et le condensateur se comporte comme un circuit ouvert."
    },
    {
     "t": "h",
     "html": "5. Methode pour tracer les courbes"
    },
    {
     "t": "ol",
     "items": [
      "Identifier E, R et C, puis calculer τ = R·C.",
      "Ecrire l'expression de u<sub>C</sub>(t) selon le regime (charge ou decharge).",
      "Calculer les valeurs remarquables : t = 0, t = τ, t = 5τ.",
      "Tracer la courbe en respectant la tangente a l'origine et l'asymptote.",
      "Tracer i(t) sur un graphe distinct ou en pointille."
     ]
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Pour un exercice type BAC : etablis l'equation differentielle a partir de la loi des mailles, resous-la avec la condition initiale, puis calcule τ et trace les courbes. N'oublie pas de preciser le regime (charge ou decharge) et le sens du courant.",
     "title": "Le conseil BAC"
    }
   ],
   "exercises": [
    {
     "title": "Constante de temps",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Un dipole RC comporte une resistance R = 10 kΩ et un condensateur C = 100 μF. Calculer la constante de temps τ."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "τ = R·C = 10 000 Ω × 100 × 10⁻⁶ F = 1 s."
       }
      ]
     },
     "id": "02-ex1"
    },
    {
     "title": "Charge a t = τ",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Un condensateur de capacite C = 47 μF est charge a travers R = 22 kΩ sous E = 12 V. Calculer u<sub>C</sub> a t = τ et a t = 5τ."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "τ = R·C = 22 000 × 47 × 10⁻⁶ = 1,034 s. A t = τ : u<sub>C</sub> = E(1 - e⁻¹) ≈ 12 × 0,632 = 7,58 V. A t = 5τ : u<sub>C</sub> ≈ 12 × 0,993 = 11,92 V."
       }
      ]
     },
     "id": "02-ex2"
    },
    {
     "title": "Courant initial",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Un dipole RC est alimente sous E = 9 V avec R = 4,7 kΩ. Le condensateur est initialement decharge. Calculer le courant a t = 0 et a t = τ."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "i(0) = E/R = 9 / 4700 ≈ 1,91 mA. i(τ) = (E/R) e⁻¹ ≈ 1,91 × 0,368 ≈ 0,70 mA."
       }
      ]
     },
     "id": "02-ex3"
    },
    {
     "title": "Decharge",
     "level": "Difficile",
     "statement": [
      {
       "t": "p",
       "html": "Un condensateur charge a E = 15 V est decharge a travers R = 10 kΩ, C = 22 μF. Calculer u<sub>C</sub> a t = 2τ et le temps pour que u<sub>C</sub> atteigne 1 V."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "τ = 10 000 × 22 × 10⁻⁶ = 0,22 s. u<sub>C</sub>(2τ) = 15 e⁻² ≈ 2,03 V. Pour u<sub>C</sub> = 1 : 1 = 15 e<sup>&minus;t/τ</sup> ⇒ t = -τ ln(1/15) = τ ln 15 ≈ 0,22 × 2,708 ≈ 0,60 s."
       }
      ]
     },
     "id": "02-ex4"
    }
   ],
   "quiz": [
    {
     "q": "La constante de temps d'un dipole RC est :",
     "options": [
      "τ = R / C",
      "τ = R × C",
      "τ = C / R",
      "τ = R + C"
     ],
     "a": 1,
     "why": "τ = R·C (en secondes). C'est le produit de la resistance et de la capacite."
    },
    {
     "q": "Pendant la charge, a t = 0, le condensateur se comporte comme :",
     "options": [
      "un circuit ouvert",
      "un court-circuit",
      "une resistance infinie",
      "une source de tension"
     ],
     "a": 1,
     "why": "A t = 0, u<sub>C</sub> = 0 : le condensateur est equivalent a un court-circuit, le courant est maximal (E/R)."
    },
    {
     "q": "Apres une duree τ, la tension aux bornes du condensateur en charge vaut environ :",
     "options": [
      "0,37 E",
      "0,50 E",
      "0,63 E",
      "0,86 E"
     ],
     "a": 2,
     "why": "u<sub>C</sub>(τ) = E(1 - e⁻¹) ≈ 0,63 E."
    },
    {
     "q": "En regime permanent (t → ∞), le courant dans un dipole RC en charge vaut :",
     "options": [
      "E / R",
      "E / (2R)",
      "0",
      "infini"
     ],
     "a": 2,
     "why": "Le condensateur est charge : il se comporte comme un circuit ouvert, le courant est nul."
    },
    {
     "q": "La tangente a l'origine de la courbe u<sub>C</sub>(t) en charge coupe l'asymptote u = E en :",
     "options": [
      "t = 0",
      "t = τ",
      "t = 2τ",
      "t = 5τ"
     ],
     "a": 1,
     "why": "La tangente a l'origine a pour equation u = (E/τ) t ; elle coupe u = E en t = τ."
    }
   ],
   "bac": [
    {
     "title": "Etude d'un dipole RC (ecrit)",
     "points": "6 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice d'entraînement redige pour ce site, au format de l'epreuve ecrite Sciences physiques (section SI).</i>"
      },
      {
       "t": "p",
       "html": "Un dipole RC est alimente par un generateur de tension continue E = 10 V. On donne R = 4,7 kΩ et C = 100 μF. Le condensateur est initialement decharge."
      },
      {
       "t": "ol",
       "items": [
        "Calculer la constante de temps τ. (1 pt)",
        "Etablir l'equation differentielle verifiee par u<sub>C</sub>(t) pendant la charge. (1,5 pt)",
        "Resoudre cette equation et donner u<sub>C</sub>(t). (1,5 pt)",
        "Calculer u<sub>C</sub> et i pour t = τ. (1 pt)",
        "Tracer l'allure de u<sub>C</sub>(t) et i(t) (asymptote, tangente a l'origine). (1 pt)"
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "1) Constante de temps"
      },
      {
       "t": "p",
       "html": "τ = R·C = 4 700 × 100 × 10⁻⁶ = 0,47 s."
      },
      {
       "t": "h3",
       "html": "2) Equation differentielle"
      },
      {
       "t": "p",
       "html": "Loi des mailles : E = R i + u<sub>C</sub>, avec i = C <span class=\"mth\"><span class=\"frac\"><span>du<sub>C</sub></span><span>dt</span></span></span>."
      },
      {
       "t": "html",
       "html": "<div class=\"mathblock\"><span class=\"mth\">E = R C <span class=\"frac\"><span>du<sub>C</sub></span><span>dt</span></span> + u<sub>C</sub>     ⇒     τ <span class=\"frac\"><span>du<sub>C</sub></span><span>dt</span></span> + u<sub>C</sub> = E</span></div>"
      },
      {
       "t": "h3",
       "html": "3) Solution"
      },
      {
       "t": "p",
       "html": "Avec u<sub>C</sub>(0) = 0 :"
      },
      {
       "t": "html",
       "html": "<div class=\"mathblock\"><span class=\"mth\">u<sub>C</sub>(t) = E (1 - e<sup>&minus;t/τ</sup>) = 10 (1 - e<sup>&minus;t/0,47</sup>)</span></div>"
      },
      {
       "t": "p",
       "html": "Courant : i(t) = (E/R) e<sup>&minus;t/τ</sup> = (10/4700) e<sup>&minus;t/0,47</sup> ≈ 2,13 × 10⁻³ e<sup>&minus;t/0,47</sup> A."
      },
      {
       "t": "h3",
       "html": "4) Valeurs a t = τ"
      },
      {
       "t": "p",
       "html": "u<sub>C</sub>(τ) = 10 (1 - e⁻¹) ≈ 6,32 V. i(τ) = (10/4700) e⁻¹ ≈ 0,785 mA."
      },
      {
       "t": "h3",
       "html": "5) Allure des courbes"
      },
      {
       "t": "p",
       "html": "u<sub>C</sub>(t) : part de 0, tangente a l'origine de pente E/τ, asymptote u = 10 V. i(t) : part de E/R, decroit exponentiellement vers 0."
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
         "1) τ = 0,47 s",
         "1 pt"
        ],
        [
         "2) Equation differentielle correcte",
         "1,5 pt"
        ],
        [
         "3) Solution u<sub>C</sub>(t) et i(t)",
         "1,5 pt"
        ],
        [
         "4) Valeurs numeriques",
         "1 pt"
        ],
        [
         "5) Allure des courbes (tangente, asymptote)",
         "1 pt"
        ]
       ]
      }
     ]
    },
    {
     "title": "Exercice pratique — Mesure de la constante de temps (pratique)",
     "points": "4 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice pratique : manipulation de laboratoire.</i>"
      },
      {
       "t": "p",
       "html": "On dispose d'un montage RC (R = 10 kΩ, C inconnue), d'un oscilloscope et d'un generateur."
      },
      {
       "t": "ol",
       "items": [
        "Charger le condensateur et mesurer le temps pour que u<sub>C</sub> passe de 0 a 63 % de E. En deduire τ et C.",
        "Tracer u<sub>C</sub>(t) et determiner la tangente a l'origine.",
        "Comparer la valeur mesuree de C avec la valeur nominale."
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "Correction"
      },
      {
       "t": "p",
       "html": "Si τ_mesure = 0,50 s, alors C = τ/R = 0,50 / 10 000 = 50 μF."
      },
      {
       "t": "p",
       "html": "La tangente a l'origine coupe l'asymptote u = E en t = τ, ce qui confirme la valeur."
      },
      {
       "t": "p",
       "html": "La mesure est coherente avec une capacite nominale de 47 μF a 5 % pres."
      }
     ]
    }
   ],
   "id": "02"
  },
  {
   "num": 3,
   "title": "La bobine",
   "subtitle": "Definition, inductance, relation u = L di/dt, energie magnetique, comportement en continu et en alternatif, association de bobines.",
   "tags": [
    "bobine",
    "inductance",
    "henry",
    "energie magnetique",
    "dipole RL",
    "constante de temps",
    "auto-induction",
    "association"
   ],
   "videos": [
    {
     "title": "Courant induit.webm",
     "file": "Physique\\La Bobine\\Courant induit.webm"
    },
    {
     "title": "Energie emmagasinée.webm",
     "file": "Physique\\La Bobine\\Energie emmagasinée.webm"
    },
    {
     "title": "Introduction.webm",
     "file": "Physique\\La Bobine\\Introduction.webm"
    },
    {
     "title": "L'auto induction.webm",
     "file": "Physique\\La Bobine\\L'auto induction.webm"
    },
    {
     "title": "La loi de Lenz.webm",
     "file": "Physique\\La Bobine\\La loi de Lenz.webm"
    }
   ],
   "summary": [
    {
     "t": "note",
     "kind": "info",
     "html": "<b>Bobine (inductance)</b> : dipole qui stocke de l'energie sous forme de champ magnetique. Sa grandeur caracteristique est l'inductance L.",
     "title": "Definition"
    },
    {
     "t": "p",
     "html": "Une bobine s'oppose aux variations du courant qui la traverse. Lorsqu'on applique une tension, le courant ne peut pas varier instantanement : il croit exponentiellement vers sa valeur finale."
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">u = L <span class=\"frac\"><span>di</span><span>dt</span></span></span></div>"
    },
    {
     "t": "ul",
     "items": [
      "<b>u</b> : tension aux bornes de la bobine (V).",
      "<b>L</b> : inductance (henry, H).",
      "<b>i</b> : courant (A).",
      "1 H = 1 V·s/A. En pratique : mH, μH."
     ]
    },
    {
     "t": "p",
     "html": "L'energie magnetique emmagasinee dans une bobine parcourue par un courant i est :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">E = <span class=\"frac\"><span>1</span><span>2</span></span> L i<sup>2</sup></span></div>"
    },
    {
     "t": "table",
     "head": [
      "Grandeur",
      "Symbole",
      "Unite",
      "Relation"
     ],
     "rows": [
      [
       "Tension",
       "u",
       "volt (V)",
       "u = L di/dt"
      ],
      [
       "Inductance",
       "L",
       "henry (H)",
       "L = u / (di/dt)"
      ],
      [
       "Courant",
       "i",
       "ampere (A)",
       "i = (1/L) ∫ u dt"
      ],
      [
       "Energie",
       "E",
       "joule (J)",
       "E = ½ L i²"
      ]
     ]
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Schema d'un dipole RL : resistance R en serie avec une bobine d'inductance L.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Dipole RL\"><line x1=\"60\" y1=\"100\" x2=\"120\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><rect x=\"120\" y=\"88\" width=\"60\" height=\"24\" rx=\"4\" fill=\"rgba(216,167,255,.12)\" stroke=\"#d8a7ff\" stroke-width=\"1.5\"/><text x=\"150\" y=\"105\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">R</text><line x1=\"180\" y1=\"100\" x2=\"240\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><path d=\"M240,100 C245,85 255,85 260,100 C265,115 275,115 280,100 C285,85 295,85 300,100 C305,115 315,115 320,100\" fill=\"none\" stroke=\"#7fe3b0\" stroke-width=\"2\"/><text x=\"280\" y=\"70\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">L</text><line x1=\"320\" y1=\"100\" x2=\"380\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><circle cx=\"380\" cy=\"100\" r=\"4\" fill=\"#ffd37f\"/><circle cx=\"60\" cy=\"100\" r=\"4\" fill=\"#ffd37f\"/><text x=\"220\" y=\"160\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Dipole RL : resistance R en serie avec une bobine d'inductance L.</text><text x=\"220\" y=\"180\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Constante de temps τ = L / R.</text></svg></figcaption></figure>"
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac STI, on demande souvent de calculer L, l'energie, la constante de temps τ = L/R d'un dipole RL, et de tracer i(t). Verifie les unites (mH, ms).",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "video",
     "title": "Introduction.webm",
     "file": "Physique\\La Bobine\\Introduction.webm"
    },
    {
     "t": "video",
     "title": "L'auto induction.webm",
     "file": "Physique\\La Bobine\\L'auto induction.webm"
    },
    {
     "t": "video",
     "title": "La loi de Lenz.webm",
     "file": "Physique\\La Bobine\\La loi de Lenz.webm"
    },
    {
     "t": "interactive",
     "kind": "coil-energy",
     "caption": "Énergie stockée dans une bobine."
    },
    {
     "t": "h",
     "html": "1. Definition et symbole"
    },
    {
     "t": "p",
     "html": "Une bobine est constituee d'un fil conducteur enroule. Elle cree un champ magnetique lorsqu'un courant la traverse. Son symbole est une serie de boucles (spirales)."
    },
    {
     "t": "p",
     "html": "La bobine est le dual du condensateur : le condensateur stocke de l'energie electrique, la bobine stocke de l'energie magnetique. Le condensateur s'oppose aux variations de tension, la bobine s'oppose aux variations de courant."
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Schema d'un dipole RL : resistance R en serie avec une bobine d'inductance L.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Dipole RL\"><line x1=\"60\" y1=\"100\" x2=\"120\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><rect x=\"120\" y=\"88\" width=\"60\" height=\"24\" rx=\"4\" fill=\"rgba(216,167,255,.12)\" stroke=\"#d8a7ff\" stroke-width=\"1.5\"/><text x=\"150\" y=\"105\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">R</text><line x1=\"180\" y1=\"100\" x2=\"240\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><path d=\"M240,100 C245,85 255,85 260,100 C265,115 275,115 280,100 C285,85 295,85 300,100 C305,115 315,115 320,100\" fill=\"none\" stroke=\"#7fe3b0\" stroke-width=\"2\"/><text x=\"280\" y=\"70\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">L</text><line x1=\"320\" y1=\"100\" x2=\"380\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><circle cx=\"380\" cy=\"100\" r=\"4\" fill=\"#ffd37f\"/><circle cx=\"60\" cy=\"100\" r=\"4\" fill=\"#ffd37f\"/><text x=\"220\" y=\"160\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Dipole RL : resistance R en serie avec une bobine d'inductance L.</text><text x=\"220\" y=\"180\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Constante de temps τ = L / R.</text></svg></figcaption></figure>"
    },
    {
     "t": "video",
     "title": "Courant induit.webm",
     "file": "Physique\\La Bobine\\Courant induit.webm"
    },
    {
     "t": "h",
     "html": "2. Relation tension-courant"
    },
    {
     "t": "p",
     "html": "La tension aux bornes d'une bobine est proportionnelle a la derivee du courant :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">u = L <span class=\"frac\"><span>di</span><span>dt</span></span></span></div>"
    },
    {
     "t": "p",
     "html": "Si le courant est constant (di/dt = 0), la tension est nulle : en regime continu, une bobine ideale se comporte comme un fil (court-circuit)."
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "La bobine s'oppose aux variations brutales du courant : le courant dans une bobine est toujours continu (pas de saut).",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "3. L'inductance L"
    },
    {
     "t": "p",
     "html": "L'inductance depend de la geometrie de la bobine (nombre de spires, section, longueur) et du materiau du noyau (fer, air). Elle s'exprime en <b>henry (H)</b>."
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">L = <span class=\"frac\"><span>N&sup2; μ S</span><span>l</span></span></span></div>"
    },
    {
     "t": "p",
     "html": "Ou N est le nombre de spires, S la section, l la longueur et μ la permeabilite du noyau. En pratique on utilise des sous-multiples : mH, μH."
    },
    {
     "t": "ul",
     "items": [
      "Bobine a noyau de fer : L elevee (mH a H).",
      "Bobine a noyau d'air : L faible (μH).",
      "L'inductance augmente avec le nombre de spires au carre."
     ]
    },
    {
     "t": "video",
     "title": "Energie emmagasinée.webm",
     "file": "Physique\\La Bobine\\Energie emmagasinée.webm"
    },
    {
     "t": "h",
     "html": "4. Energie magnetique"
    },
    {
     "t": "p",
     "html": "L'energie stockee dans une bobine parcourue par un courant i est :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">E = <span class=\"frac\"><span>1</span><span>2</span></span> L i<sup>2</sup></span></div>"
    },
    {
     "t": "p",
     "html": "Cette energie est stockee dans le champ magnetique. Lors de la deconnexion, elle est restituee au circuit (etincelle aux contacts)."
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">L'energie magnetique est l'aire sous la droite u(i) : E = ½ L i².<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Energie magnetique\"><line x1=\"60\" y1=\"170\" x2=\"420\" y2=\"170\" stroke=\"#a99cc8\" stroke-width=\"1\"/><line x1=\"60\" y1=\"170\" x2=\"60\" y2=\"30\" stroke=\"#a99cc8\" stroke-width=\"1\"/><text x=\"430\" y=\"175\" fill=\"#cfc3ea\" font-size=\"11\">i</text><text x=\"50\" y=\"25\" fill=\"#cfc3ea\" font-size=\"11\">u</text><line x1=\"60\" y1=\"170\" x2=\"360\" y2=\"50\" stroke=\"#d8a7ff\" stroke-width=\"2\"/><text x=\"370\" y=\"48\" fill=\"#d8a7ff\" font-size=\"11\">u = L di/dt</text><polygon points=\"60,170 360,50 360,170\" fill=\"rgba(127,227,176,.18)\" stroke=\"#7fe3b0\" stroke-width=\"1\"/><text x=\"200\" y=\"130\" fill=\"#7fe3b0\" font-size=\"11\" font-weight=\"700\">E = 1/2 L i<sup>2</sup></text><text x=\"240\" y=\"195\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">L'energie magnetique est l'aire sous la droite u(i).</text></svg></figcaption></figure>"
    },
    {
     "t": "h",
     "html": "5. Dipole RL : mise en equation"
    },
    {
     "t": "p",
     "html": "On ferme l'interrupteur a t = 0 sur le circuit RL serie alimente par E. La loi des mailles donne :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">E = R i + L <span class=\"frac\"><span>di</span><span>dt</span></span></span></div>"
    },
    {
     "t": "p",
     "html": "En posant τ = L/R, on obtient l'equation differentielle :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">τ <span class=\"frac\"><span>di</span><span>dt</span></span> + i = <span class=\"frac\"><span>E</span><span>R</span></span></span></div>"
    },
    {
     "t": "p",
     "html": "La solution avec i(0) = 0 est :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">i(t) = <span class=\"frac\"><span>E</span><span>R</span></span> (1 - e<sup>&minus;t/τ</sup>)</span></div>"
    },
    {
     "t": "p",
     "html": "La tension aux bornes de la bobine est alors :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">u<sub>L</sub>(t) = L <span class=\"frac\"><span>di</span><span>dt</span></span> = E e<sup>&minus;t/τ</sup></span></div>"
    },
    {
     "t": "figure",
     "svg": "<svg class=\"fg\" viewBox=\"0 0 480 340\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Montee du courant dans un dipole RL : i(t) = (E/R)(1 - e&minus;t/τ) avec E/R = 5 A et τ = 1 s. La tangente a l'origine a pour equation i = (E/L) t.\"><defs><clipPath id=\"fg9-c\"><rect x=\"44\" y=\"18\" width=\"416\" height=\"290\"/></clipPath><pattern id=\"fg9-ha\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(216,167,255,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(216,167,255,.62)\" stroke-width=\"1.5\"/></pattern><pattern id=\"fg9-hb\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(127,227,176,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(127,227,176,.62)\" stroke-width=\"1.5\"/></pattern></defs><line class=\"fg-grid\" x1=\"127.2\" y1=\"18\" x2=\"127.2\" y2=\"308\"/><line class=\"fg-grid\" x1=\"210.4\" y1=\"18\" x2=\"210.4\" y2=\"308\"/><line class=\"fg-grid\" x1=\"293.6\" y1=\"18\" x2=\"293.6\" y2=\"308\"/><line class=\"fg-grid\" x1=\"376.8\" y1=\"18\" x2=\"376.8\" y2=\"308\"/><line class=\"fg-grid\" x1=\"44\" y1=\"259.7\" x2=\"460\" y2=\"259.7\"/><line class=\"fg-grid\" x1=\"44\" y1=\"211.3\" x2=\"460\" y2=\"211.3\"/><line class=\"fg-grid\" x1=\"44\" y1=\"163.0\" x2=\"460\" y2=\"163.0\"/><line class=\"fg-grid\" x1=\"44\" y1=\"114.7\" x2=\"460\" y2=\"114.7\"/><line class=\"fg-grid\" x1=\"44\" y1=\"66.3\" x2=\"460\" y2=\"66.3\"/><line class=\"fg-ax\" x1=\"44\" y1=\"308.0\" x2=\"466\" y2=\"308.0\"/><path class=\"fg-axh\" d=\"M 470 308.0 l -7 -3.5 l 0 7 z\"/><text class=\"fg-axl\" x=\"469\" y=\"302.0\" text-anchor=\"start\">x</text><line class=\"fg-ax\" x1=\"44.0\" y1=\"308\" x2=\"44.0\" y2=\"12\"/><path class=\"fg-axh\" d=\"M 44.0 8 l -3.5 7 l 7 0 z\"/><text class=\"fg-axl\" x=\"51.0\" y=\"20\" text-anchor=\"start\">y</text><text class=\"fg-tick\" x=\"44.0\" y=\"322.0\" text-anchor=\"middle\">0</text><text class=\"fg-tick\" x=\"127.2\" y=\"322.0\" text-anchor=\"middle\">1</text><text class=\"fg-tick\" x=\"210.4\" y=\"322.0\" text-anchor=\"middle\">2</text><text class=\"fg-tick\" x=\"293.6\" y=\"322.0\" text-anchor=\"middle\">3</text><text class=\"fg-tick\" x=\"376.8\" y=\"322.0\" text-anchor=\"middle\">4</text><text class=\"fg-tick\" x=\"460.0\" y=\"322.0\" text-anchor=\"middle\">5</text><text class=\"fg-tick\" x=\"38.0\" y=\"312.0\" text-anchor=\"end\">0</text><text class=\"fg-tick\" x=\"38.0\" y=\"263.7\" text-anchor=\"end\">1</text><text class=\"fg-tick\" x=\"38.0\" y=\"215.3\" text-anchor=\"end\">2</text><text class=\"fg-tick\" x=\"38.0\" y=\"167.0\" text-anchor=\"end\">3</text><text class=\"fg-tick\" x=\"38.0\" y=\"118.7\" text-anchor=\"end\">4</text><text class=\"fg-tick\" x=\"38.0\" y=\"70.3\" text-anchor=\"end\">5</text><text class=\"fg-tick\" x=\"38.0\" y=\"22.0\" text-anchor=\"end\">6</text><path class=\"fg-ca\" d=\"M 44.0 308.0 L 45.0 305.1 L 46.0 302.3 L 47.0 299.5 L 48.0 296.8 L 49.0 294.0 L 49.9 291.3 L 50.9 288.7 L 51.9 286.0 L 52.9 283.4 L 53.9 280.9 L 54.9 278.3 L 55.9 275.8 L 56.9 273.3 L 57.9 270.9 L 58.9 268.5 L 59.8 266.1 L 60.8 263.7 L 61.8 261.4 L 62.8 259.1 L 63.8 256.8 L 64.8 254.5 L 65.8 252.3 L 66.8 250.1 L 67.8 247.9 L 68.8 245.8 L 69.8 243.7 L 70.7 241.6 L 71.7 239.5 L 72.7 237.4 L 73.7 235.4 L 74.7 233.4 L 75.7 231.4 L 76.7 229.5 L 77.7 227.6 L 78.7 225.6 L 79.7 223.8 L 80.6 221.9 L 81.6 220.1 L 82.6 218.2 L 83.6 216.4 L 84.6 214.7 L 85.6 212.9 L 86.6 211.2 L 87.6 209.5 L 88.6 207.8 L 89.6 206.1 L 90.6 204.4 L 91.5 202.8 L 92.5 201.2 L 93.5 199.6 L 94.5 198.0 L 95.5 196.5 L 96.5 194.9 L 97.5 193.4 L 98.5 191.9 L 99.5 190.4 L 100.5 188.9 L 101.4 187.5 L 102.4 186.1 L 103.4 184.6 L 104.4 183.2 L 105.4 181.9 L 106.4 180.5 L 107.4 179.1 L 108.4 177.8 L 109.4 176.5 L 110.4 175.2 L 111.4 173.9 L 112.3 172.6 L 113.3 171.4 L 114.3 170.1 L 115.3 168.9 L 116.3 167.7 L 117.3 166.5 L 118.3 165.3 L 119.3 164.1 L 120.3 163.0 L 121.3 161.8 L 122.2 160.7 L 123.2 159.6 L 124.2 158.5 L 125.2 157.4 L 126.2 156.3 L 127.2 155.2 L 128.2 154.2 L 129.2 153.1 L 130.2 152.1 L 131.2 151.1 L 132.2 150.1 L 133.1 149.1 L 134.1 148.1 L 135.1 147.2 L 136.1 146.2 L 137.1 145.3 L 138.1 144.3 L 139.1 143.4 L 140.1 142.5 L 141.1 141.6 L 142.1 140.7 L 143.0 139.8 L 144.0 138.9 L 145.0 138.1 L 146.0 137.2 L 147.0 136.4 L 148.0 135.6 L 149.0 134.8 L 150.0 133.9 L 151.0 133.1 L 152.0 132.4 L 153.0 131.6 L 153.9 130.8 L 154.9 130.0 L 155.9 129.3 L 156.9 128.5 L 157.9 127.8 L 158.9 127.1 L 159.9 126.4 L 160.9 125.6 L 161.9 124.9 L 162.9 124.2 L 163.8 123.6 L 164.8 122.9 L 165.8 122.2 L 166.8 121.6 L 167.8 120.9 L 168.8 120.3 L 169.8 119.6 L 170.8 119.0 L 171.8 118.4 L 172.8 117.7 L 173.8 117.1 L 174.7 116.5 L 175.7 115.9 L 176.7 115.4 L 177.7 114.8 L 178.7 114.2 L 179.7 113.6 L 180.7 113.1 L 181.7 112.5 L 182.7 112.0 L 183.7 111.4 L 184.6 110.9 L 185.6 110.4 L 186.6 109.9 L 187.6 109.3 L 188.6 108.8 L 189.6 108.3 L 190.6 107.8 L 191.6 107.3 L 192.6 106.9 L 193.6 106.4 L 194.6 105.9 L 195.5 105.4 L 196.5 105.0 L 197.5 104.5 L 198.5 104.1 L 199.5 103.6 L 200.5 103.2 L 201.5 102.7 L 202.5 102.3 L 203.5 101.9 L 204.5 101.5 L 205.4 101.0 L 206.4 100.6 L 207.4 100.2 L 208.4 99.8 L 209.4 99.4 L 210.4 99.0 L 211.4 98.7 L 212.4 98.3 L 213.4 97.9 L 214.4 97.5 L 215.4 97.1 L 216.3 96.8 L 217.3 96.4 L 218.3 96.1 L 219.3 95.7 L 220.3 95.4 L 221.3 95.0 L 222.3 94.7 L 223.3 94.3 L 224.3 94.0 L 225.3 93.7 L 226.2 93.4 L 227.2 93.0 L 228.2 92.7 L 229.2 92.4 L 230.2 92.1 L 231.2 91.8 L 232.2 91.5 L 233.2 91.2 L 234.2 90.9 L 235.2 90.6 L 236.2 90.3 L 237.1 90.0 L 238.1 89.8 L 239.1 89.5 L 240.1 89.2 L 241.1 88.9 L 242.1 88.7 L 243.1 88.4 L 244.1 88.2 L 245.1 87.9 L 246.1 87.6 L 247.0 87.4 L 248.0 87.1 L 249.0 86.9 L 250.0 86.6 L 251.0 86.4 L 252.0 86.2 L 253.0 85.9 L 254.0 85.7 L 255.0 85.5 L 256.0 85.2 L 257.0 85.0 L 257.9 84.8 L 258.9 84.6 L 259.9 84.4 L 260.9 84.2 L 261.9 83.9 L 262.9 83.7 L 263.9 83.5 L 264.9 83.3 L 265.9 83.1 L 266.9 82.9 L 267.8 82.7 L 268.8 82.5 L 269.8 82.3 L 270.8 82.2 L 271.8 82.0 L 272.8 81.8 L 273.8 81.6 L 274.8 81.4 L 275.8 81.2 L 276.8 81.1 L 277.8 80.9 L 278.7 80.7 L 279.7 80.5 L 280.7 80.4 L 281.7 80.2 L 282.7 80.0 L 283.7 79.9 L 284.7 79.7 L 285.7 79.6 L 286.7 79.4 L 287.7 79.3 L 288.6 79.1 L 289.6 79.0 L 290.6 78.8 L 291.6 78.7 L 292.6 78.5 L 293.6 78.4 L 294.6 78.2 L 295.6 78.1 L 296.6 77.9 L 297.6 77.8 L 298.6 77.7 L 299.5 77.5 L 300.5 77.4 L 301.5 77.3 L 302.5 77.1 L 303.5 77.0 L 304.5 76.9 L 305.5 76.8 L 306.5 76.6 L 307.5 76.5 L 308.5 76.4 L 309.4 76.3 L 310.4 76.2 L 311.4 76.0 L 312.4 75.9 L 313.4 75.8 L 314.4 75.7 L 315.4 75.6 L 316.4 75.5 L 317.4 75.4 L 318.4 75.3 L 319.4 75.2 L 320.3 75.1 L 321.3 75.0 L 322.3 74.9 L 323.3 74.8 L 324.3 74.7 L 325.3 74.6 L 326.3 74.5 L 327.3 74.4 L 328.3 74.3 L 329.3 74.2 L 330.2 74.1 L 331.2 74.0 L 332.2 73.9 L 333.2 73.8 L 334.2 73.7 L 335.2 73.6 L 336.2 73.5 L 337.2 73.5 L 338.2 73.4 L 339.2 73.3 L 340.2 73.2 L 341.1 73.1 L 342.1 73.0 L 343.1 73.0 L 344.1 72.9 L 345.1 72.8 L 346.1 72.7 L 347.1 72.7 L 348.1 72.6 L 349.1 72.5 L 350.1 72.4 L 351.0 72.4 L 352.0 72.3 L 353.0 72.2 L 354.0 72.2 L 355.0 72.1 L 356.0 72.0 L 357.0 71.9 L 358.0 71.9 L 359.0 71.8 L 360.0 71.8 L 361.0 71.7 L 361.9 71.6 L 362.9 71.6 L 363.9 71.5 L 364.9 71.4 L 365.9 71.4 L 366.9 71.3 L 367.9 71.3 L 368.9 71.2 L 369.9 71.1 L 370.9 71.1 L 371.8 71.0 L 372.8 71.0 L 373.8 70.9 L 374.8 70.9 L 375.8 70.8 L 376.8 70.8 L 377.8 70.7 L 378.8 70.7 L 379.8 70.6 L 380.8 70.6 L 381.8 70.5 L 382.7 70.5 L 383.7 70.4 L 384.7 70.4 L 385.7 70.3 L 386.7 70.3 L 387.7 70.2 L 388.7 70.2 L 389.7 70.1 L 390.7 70.1 L 391.7 70.0 L 392.6 70.0 L 393.6 69.9 L 394.6 69.9 L 395.6 69.9 L 396.6 69.8 L 397.6 69.8 L 398.6 69.7 L 399.6 69.7 L 400.6 69.7 L 401.6 69.6 L 402.6 69.6 L 403.5 69.5 L 404.5 69.5 L 405.5 69.5 L 406.5 69.4 L 407.5 69.4 L 408.5 69.4 L 409.5 69.3 L 410.5 69.3 L 411.5 69.3 L 412.5 69.2 L 413.4 69.2 L 414.4 69.1 L 415.4 69.1 L 416.4 69.1 L 417.4 69.1 L 418.4 69.0 L 419.4 69.0 L 420.4 69.0 L 421.4 68.9 L 422.4 68.9 L 423.4 68.9 L 424.3 68.8 L 425.3 68.8 L 426.3 68.8 L 427.3 68.7 L 428.3 68.7 L 429.3 68.7 L 430.3 68.7 L 431.3 68.6 L 432.3 68.6 L 433.3 68.6 L 434.2 68.6 L 435.2 68.5 L 436.2 68.5 L 437.2 68.5 L 438.2 68.4 L 439.2 68.4 L 440.2 68.4 L 441.2 68.4 L 442.2 68.4 L 443.2 68.3 L 444.2 68.3 L 445.1 68.3 L 446.1 68.3 L 447.1 68.2 L 448.1 68.2 L 449.1 68.2 L 450.1 68.2 L 451.1 68.1 L 452.1 68.1 L 453.1 68.1 L 454.1 68.1 L 455.0 68.1 L 456.0 68.0 L 457.0 68.0 L 458.0 68.0 L 459.0 68.0 L 460.0 68.0\" clip-path=\"url(#fg9-c)\"/><line class=\"fg-tg\" x1=\"44.0\" y1=\"308.0\" x2=\"127.2\" y2=\"66.3\" clip-path=\"url(#fg9-c)\"/><text class=\"fg-tgl\" x=\"124.2\" y=\"59.3\" text-anchor=\"end\">tangente a t=0</text><line class=\"fg-as\" x1=\"44\" y1=\"66.3\" x2=\"460\" y2=\"66.3\" clip-path=\"url(#fg9-c)\"/><text class=\"fg-asl\" x=\"455\" y=\"60.3\" text-anchor=\"end\">i = E/R</text><circle class=\"fg-pt\" cx=\"127.2\" cy=\"155.2\" r=\"4.2\"/><text class=\"fg-ptl\" x=\"133.2\" y=\"149.2\" text-anchor=\"start\">τ</text></svg>",
     "caption": "Montee du courant dans un dipole RL : i(t) = (E/R)(1 - e<sup>&minus;t/τ</sup>) avec E/R = 5 A et τ = 1 s. La tangente a l'origine a pour equation i = (E/L) t."
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "Le dipole RL est le dual du dipole RC : τ = L/R pour RL, τ = R C pour RC. Le courant dans RL suit la meme forme que la tension dans RC.",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "6. Comportement en continu et en alternatif"
    },
    {
     "t": "table",
     "head": [
      "Regime",
      "Bobine",
      "Condensateur"
     ],
     "rows": [
      [
       "Continu (t → ∞)",
       "Court-circuit (u = 0)",
       "Circuit ouvert (i = 0)"
      ],
      [
       "Alternatif (sinusoidal)",
       "Impedance Z<sub>L</sub> = Lω",
       "Impedance Z<sub>C</sub> = 1/(Cω)"
      ],
      [
       "Variation brutale",
       "S'oppose (courant continu)",
       "S'oppose (tension continue)"
      ]
     ]
    },
    {
     "t": "p",
     "html": "En alternatif sinusoidal, la bobine introduit un dephasage de π/2 entre la tension et le courant (la tension est en avance sur le courant)."
    },
    {
     "t": "h",
     "html": "7. Association de bobines"
    },
    {
     "t": "table",
     "head": [
      "Association",
      "Formule",
      "Remarque"
     ],
     "rows": [
      [
       "Serie",
       "L<sub>eq</sub> = L_1 + L_2 + ...",
       "les inductances s'additionnent"
      ],
      [
       "Parallele",
       "<span class=\"frac\"><span>1</span><span>L<sub>eq</sub></span></span> = <span class=\"frac\"><span>1</span><span>L_1</span></span> + <span class=\"frac\"><span>1</span><span>L_2</span></span> + ...",
       "l'inverse s'additionne"
      ]
     ]
    },
    {
     "t": "p",
     "html": "Pour deux bobines en parallele : <span class=\"mth\">L<sub>eq</sub> = <span class=\"frac\"><span>L_1 × L_2</span><span>L_1 + L_2</span></span></span>."
    },
    {
     "t": "note",
     "kind": "warn",
     "html": "L'association des bobines est la meme que celle des resistances (et inverse de celle des condensateurs).",
     "title": "Attention"
    },
    {
     "t": "h",
     "html": "8. Methode pour un exercice type BAC"
    },
    {
     "t": "ol",
     "items": [
      "Identifier L, R, E et la condition initiale.",
      "Calculer τ = L/R.",
      "Etablir l'equation differentielle et la resoudre.",
      "Calculer les valeurs remarquables et tracer i(t) et u<sub>L</sub>(t).",
      "Verifier la coherence (i croit de 0 a E/R ; u<sub>L</sub> decroit de E a 0)."
     ]
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Pour un exercice type BAC : etablis l'equation differentielle a partir de la loi des mailles, resous-la avec la condition initiale, puis calcule τ et trace les courbes. N'oublie pas de preciser le sens du courant et la polarite de u<sub>L</sub>.",
     "title": "Le conseil BAC"
    }
   ],
   "exercises": [
    {
     "title": "Inductance et tension",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Une bobine d'inductance L = 0,5 H est parcourue par un courant qui varie de 0 a 2 A en 0,1 s. Calculer la tension moyenne aux bornes de la bobine."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "u = L × Δi/Δt = 0,5 × (2 - 0) / 0,1 = 0,5 × 20 = 10 V."
       }
      ]
     },
     "id": "03-ex1"
    },
    {
     "title": "Energie magnetique",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Une bobine d'inductance L = 100 mH est parcourue par un courant i = 3 A. Calculer l'energie magnetique emmagasinee."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "E = ½ L i² = ½ × 0,1 × 9 = 0,45 J."
       }
      ]
     },
     "id": "03-ex2"
    },
    {
     "title": "Constante de temps RL",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Un dipole RL comporte R = 50 Ω et L = 0,2 H. Calculer τ et le courant a t = τ si E = 10 V."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "τ = L/R = 0,2/50 = 0,004 s = 4 ms. i(τ) = (E/R)(1 - e⁻¹) = (10/50) × 0,632 = 0,126 A."
       }
      ]
     },
     "id": "03-ex3"
    },
    {
     "title": "Montee du courant",
     "level": "Difficile",
     "statement": [
      {
       "t": "p",
       "html": "Un dipole RL est alimente sous E = 12 V avec R = 6 Ω et L = 0,3 H. Calculer le temps pour que le courant atteigne 95 % de sa valeur finale."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "τ = L/R = 0,3/6 = 0,05 s. i(t) = (E/R)(1 - e<sup>&minus;t/τ</sup>). Pour 95 % : 0,95 = 1 - e<sup>&minus;t/τ</sup> ⇒ e<sup>&minus;t/τ</sup> = 0,05 ⇒ t = -τ ln(0,05) = 0,05 × 2,996 ≈ 0,15 s."
       }
      ]
     },
     "id": "03-ex4"
    }
   ],
   "quiz": [
    {
     "q": "La relation entre tension u, inductance L et courant i pour une bobine est :",
     "options": [
      "u = L × i",
      "u = L × di/dt",
      "u = i / L",
      "u = L + di/dt"
     ],
     "a": 1,
     "why": "u = L di/dt : la tension est proportionnelle a la derivee du courant."
    },
    {
     "q": "L'unite de l'inductance est :",
     "options": [
      "le farad (F)",
      "le henry (H)",
      "le volt (V)",
      "l'ohm (Ω)"
     ],
     "a": 1,
     "why": "L'inductance s'exprime en henry (H). 1 H = 1 V·s/A."
    },
    {
     "q": "En regime continu (t → ∞), une bobine ideale se comporte comme :",
     "options": [
      "un circuit ouvert",
      "un court-circuit",
      "une resistance infinie",
      "un condensateur"
     ],
     "a": 1,
     "why": "En continu, di/dt = 0 donc u = 0 : la bobine est un court-circuit."
    },
    {
     "q": "L'energie magnetique emmagasinee dans une bobine est :",
     "options": [
      "E = L i",
      "E = ½ L i²",
      "E = L i²",
      "E = i² / L"
     ],
     "a": 1,
     "why": "E = ½ L i², analogue a E = ½ C u² pour le condensateur."
    },
    {
     "q": "La constante de temps d'un dipole RL est :",
     "options": [
      "τ = R × L",
      "τ = L / R",
      "τ = R / L",
      "τ = L + R"
     ],
     "a": 1,
     "why": "τ = L/R (en secondes). C'est le rapport de l'inductance sur la resistance."
    }
   ],
   "bac": [
    {
     "title": "Etude d'un dipole RL (ecrit)",
     "points": "6 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice d'entraînement redige pour ce site, au format de l'epreuve ecrite Sciences physiques (section SI).</i>"
      },
      {
       "t": "p",
       "html": "Un dipole RL est alimente par un generateur de tension continue E = 12 V. On donne R = 4 Ω et L = 0,2 H. La bobine est initialement non parcourue par un courant."
      },
      {
       "t": "ol",
       "items": [
        "Calculer la constante de temps τ. (1 pt)",
        "Etablir l'equation differentielle verifiee par i(t). (1,5 pt)",
        "Resoudre et donner i(t) et u<sub>L</sub>(t). (1,5 pt)",
        "Calculer i et u<sub>L</sub> pour t = τ. (1 pt)",
        "Tracer l'allure de i(t) et u<sub>L</sub>(t) (tangente a l'origine, asymptotes). (1 pt)"
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "1) Constante de temps"
      },
      {
       "t": "p",
       "html": "τ = L/R = 0,2 / 4 = 0,05 s = 50 ms."
      },
      {
       "t": "h3",
       "html": "2) Equation differentielle"
      },
      {
       "t": "p",
       "html": "Loi des mailles : E = R i + L <span class=\"mth\"><span class=\"frac\"><span>di</span><span>dt</span></span></span>."
      },
      {
       "t": "html",
       "html": "<div class=\"mathblock\"><span class=\"mth\">E = R i + L <span class=\"frac\"><span>di</span><span>dt</span></span>     ⇒     τ <span class=\"frac\"><span>di</span><span>dt</span></span> + i = <span class=\"frac\"><span>E</span><span>R</span></span></span></div>"
      },
      {
       "t": "h3",
       "html": "3) Solution"
      },
      {
       "t": "p",
       "html": "Avec i(0) = 0 :"
      },
      {
       "t": "html",
       "html": "<div class=\"mathblock\"><span class=\"mth\">i(t) = <span class=\"frac\"><span>E</span><span>R</span></span> (1 - e<sup>&minus;t/τ</sup>) = 3 (1 - e<sup>&minus;t/0,05</sup>)  A</span></div>"
      },
      {
       "t": "html",
       "html": "<div class=\"mathblock\"><span class=\"mth\">u<sub>L</sub>(t) = E e<sup>&minus;t/τ</sup> = 12 e<sup>&minus;t/0,05</sup>  V</span></div>"
      },
      {
       "t": "h3",
       "html": "4) Valeurs a t = τ"
      },
      {
       "t": "p",
       "html": "i(τ) = 3 (1 - e⁻¹) ≈ 1,89 A. u<sub>L</sub>(τ) = 12 e⁻¹ ≈ 4,41 V."
      },
      {
       "t": "h3",
       "html": "5) Allure des courbes"
      },
      {
       "t": "p",
       "html": "i(t) : part de 0, croit exponentiellement, asymptote i = E/R = 3 A. u<sub>L</sub>(t) : part de E = 12 V, decroit exponentiellement vers 0."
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
         "1) τ = 50 ms",
         "1 pt"
        ],
        [
         "2) Equation differentielle correcte",
         "1,5 pt"
        ],
        [
         "3) Solutions i(t) et u<sub>L</sub>(t)",
         "1,5 pt"
        ],
        [
         "4) Valeurs numeriques",
         "1 pt"
        ],
        [
         "5) Allure des courbes",
         "1 pt"
        ]
       ]
      }
     ]
    },
    {
     "title": "Exercice pratique — Mesure de l'inductance d'une bobine (pratique)",
     "points": "4 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice pratique : manipulation de laboratoire.</i>"
      },
      {
       "t": "p",
       "html": "On dispose d'un dipole RL (R = 20 Ω, L inconnue), d'un oscilloscope et d'un generateur."
      },
      {
       "t": "ol",
       "items": [
        "Fermer le circuit et mesurer le temps pour que le courant atteigne 63 % de E/R. En deduire τ et L.",
        "Tracer i(t) et determiner la tangente a l'origine.",
        "Comparer la valeur mesuree de L avec la valeur nominale."
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "Correction"
      },
      {
       "t": "p",
       "html": "Si τ_mesure = 0,025 s, alors L = τ × R = 0,025 × 20 = 0,5 H."
      },
      {
       "t": "p",
       "html": "La tangente a l'origine coupe l'asymptote i = E/R en t = τ, ce qui confirme la valeur."
      },
      {
       "t": "p",
       "html": "La mesure est coherente avec une inductance nominale de 0,5 H a 5 % pres."
      }
     ]
    }
   ],
   "id": "03"
  },
  {
   "num": 4,
   "title": "Le dipole RL",
   "subtitle": "Etablissement et rupture du courant, constante de temps τ = L/R, tension aux bornes de la bobine, courbes i(t) et u<sub>L</sub>(t), energie magnetique.",
   "tags": [
    "dipole RL",
    "bobine",
    "inductance",
    "etablissement",
    "rupture",
    "constante de temps",
    "courant",
    "tension"
   ],
   "videos": [
    {
     "title": "Equation différentielle.webm",
     "file": "Physique\\Le Dipole RL\\Equation différentielle.webm"
    },
    {
     "title": "Etude éxperimentale.webm",
     "file": "Physique\\Le Dipole RL\\Etude éxperimentale.webm"
    },
    {
     "title": "Introduction.webm",
     "file": "Physique\\Le Dipole RL\\Introduction.webm"
    },
    {
     "title": "La constante de temps.webm",
     "file": "Physique\\Le Dipole RL\\La constante de temps.webm"
    },
    {
     "title": "Rupture du courant.webm",
     "file": "Physique\\Le Dipole RL\\Rupture du courant.webm"
    },
    {
     "title": "Tension aux bornes de la bobine.webm",
     "file": "Physique\\Le Dipole RL\\Tension aux bornes de la bobine.webm"
    }
   ],
   "summary": [
    {
     "t": "note",
     "kind": "info",
     "html": "<b>Dipole RL</b> : resistance R en serie avec une bobine d'inductance L, alimente par une source E.",
     "title": "Definition"
    },
    {
     "t": "p",
     "html": "Lors de l'etablissement, le courant croit exponentiellement de 0 a E/R. Lors de la rupture, il decroit exponentiellement de E/R a 0. La vitesse est caracterisee par τ = L/R."
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">τ = <span class=\"frac\"><span>L</span><span>R</span></span></span></div>"
    },
    {
     "t": "ul",
     "items": [
      "<b>Etablissement</b> : i(t) = (E/R)(1 - e<sup>&minus;t/τ</sup>) ; u<sub>L</sub>(t) = E e<sup>&minus;t/τ</sup>.",
      "<b>Rupture</b> : i(t) = (E/R) e<sup>&minus;t/τ</sup> ; u<sub>L</sub>(t) = -E e<sup>&minus;t/τ</sup> (sur-tension).",
      "A t = 0 (etablissement) : i = 0, u<sub>L</sub> = E (la bobine s'oppose).",
      "En regime permanent : i = E/R, u<sub>L</sub> = 0 (bobine = court-circuit).",
      "L'energie magnetique stockee est E<sub>mag</sub> = ½ L i² ; lors de la rupture elle est dissipee dans R (etincelle)."
     ]
    },
    {
     "t": "table",
     "head": [
      "Phase",
      "i(t)",
      "u<sub>L</sub>(t)",
      "Caracteristique"
     ],
     "rows": [
      [
       "Etablissement",
       "(E/R)(1 - e<sup>&minus;t/τ</sup>)",
       "E e<sup>&minus;t/τ</sup>",
       "i croit, u<sub>L</sub> decroit"
      ],
      [
       "Rupture",
       "(E/R) e<sup>&minus;t/τ</sup>",
       "-E e<sup>&minus;t/τ</sup>",
       "i decroit, sur-tension negative"
      ],
      [
       "Regime permanent",
       "E/R",
       "0",
       "bobine = court-circuit"
      ]
     ]
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Schema d'un dipole RL : resistance R en serie avec une bobine d'inductance L.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Dipole RL\"><line x1=\"60\" y1=\"100\" x2=\"120\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><rect x=\"120\" y=\"88\" width=\"60\" height=\"24\" rx=\"4\" fill=\"rgba(216,167,255,.12)\" stroke=\"#d8a7ff\" stroke-width=\"1.5\"/><text x=\"150\" y=\"105\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">R</text><line x1=\"180\" y1=\"100\" x2=\"240\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><path d=\"M240,100 C245,85 255,85 260,100 C265,115 275,115 280,100 C285,85 295,85 300,100 C305,115 315,115 320,100\" fill=\"none\" stroke=\"#7fe3b0\" stroke-width=\"2\"/><text x=\"280\" y=\"70\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">L</text><line x1=\"320\" y1=\"100\" x2=\"380\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><circle cx=\"380\" cy=\"100\" r=\"4\" fill=\"#ffd37f\"/><circle cx=\"60\" cy=\"100\" r=\"4\" fill=\"#ffd37f\"/><text x=\"220\" y=\"160\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Dipole RL : resistance R en serie avec une bobine d'inductance L.</text><text x=\"220\" y=\"180\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Constante de temps τ = L / R.</text></svg></figcaption></figure>"
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac STI, on demande souvent d'etablir l'equation differentielle, de resoudre, de tracer i(t) et u<sub>L</sub>(t) pour l'etablissement et la rupture, et de calculer l'energie. Verifie les unites (mH, ms).",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "video",
     "title": "Etude éxperimentale.webm",
     "file": "Physique\\Le Dipole RL\\Etude éxperimentale.webm"
    },
    {
     "t": "video",
     "title": "Introduction.webm",
     "file": "Physique\\Le Dipole RL\\Introduction.webm"
    },
    {
     "t": "video",
     "title": "Tension aux bornes de la bobine.webm",
     "file": "Physique\\Le Dipole RL\\Tension aux bornes de la bobine.webm"
    },
    {
     "t": "video",
     "title": "Equation différentielle.webm",
     "file": "Physique\\Le Dipole RL\\Equation différentielle.webm"
    },
    {
     "t": "h",
     "html": "1. Mise en equation de l'etablissement"
    },
    {
     "t": "p",
     "html": "On ferme l'interrupteur a t = 0. La loi des mailles donne :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">E = R i + L <span class=\"frac\"><span>di</span><span>dt</span></span></span></div>"
    },
    {
     "t": "p",
     "html": "En posant τ = L/R, on obtient :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">τ <span class=\"frac\"><span>di</span><span>dt</span></span> + i = <span class=\"frac\"><span>E</span><span>R</span></span></span></div>"
    },
    {
     "t": "p",
     "html": "La solution avec i(0) = 0 est :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">i(t) = <span class=\"frac\"><span>E</span><span>R</span></span> (1 - e<sup>&minus;t/τ</sup>)</span></div>"
    },
    {
     "t": "p",
     "html": "La tension aux bornes de la bobine est alors :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">u<sub>L</sub>(t) = L <span class=\"frac\"><span>di</span><span>dt</span></span> = E e<sup>&minus;t/τ</sup></span></div>"
    },
    {
     "t": "figure",
     "svg": "<svg class=\"fg\" viewBox=\"0 0 480 340\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Etablissement du courant dans un dipole RL : i(t) = (E/R)(1 - e&minus;t/τ) avec E/R = 5 A et τ = 1 s. La tangente a l'origine a pour equation i = (E/L) t.\"><defs><clipPath id=\"fg10-c\"><rect x=\"44\" y=\"18\" width=\"416\" height=\"290\"/></clipPath><pattern id=\"fg10-ha\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(216,167,255,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(216,167,255,.62)\" stroke-width=\"1.5\"/></pattern><pattern id=\"fg10-hb\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(127,227,176,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(127,227,176,.62)\" stroke-width=\"1.5\"/></pattern></defs><line class=\"fg-grid\" x1=\"127.2\" y1=\"18\" x2=\"127.2\" y2=\"308\"/><line class=\"fg-grid\" x1=\"210.4\" y1=\"18\" x2=\"210.4\" y2=\"308\"/><line class=\"fg-grid\" x1=\"293.6\" y1=\"18\" x2=\"293.6\" y2=\"308\"/><line class=\"fg-grid\" x1=\"376.8\" y1=\"18\" x2=\"376.8\" y2=\"308\"/><line class=\"fg-grid\" x1=\"44\" y1=\"259.7\" x2=\"460\" y2=\"259.7\"/><line class=\"fg-grid\" x1=\"44\" y1=\"211.3\" x2=\"460\" y2=\"211.3\"/><line class=\"fg-grid\" x1=\"44\" y1=\"163.0\" x2=\"460\" y2=\"163.0\"/><line class=\"fg-grid\" x1=\"44\" y1=\"114.7\" x2=\"460\" y2=\"114.7\"/><line class=\"fg-grid\" x1=\"44\" y1=\"66.3\" x2=\"460\" y2=\"66.3\"/><line class=\"fg-ax\" x1=\"44\" y1=\"308.0\" x2=\"466\" y2=\"308.0\"/><path class=\"fg-axh\" d=\"M 470 308.0 l -7 -3.5 l 0 7 z\"/><text class=\"fg-axl\" x=\"469\" y=\"302.0\" text-anchor=\"start\">x</text><line class=\"fg-ax\" x1=\"44.0\" y1=\"308\" x2=\"44.0\" y2=\"12\"/><path class=\"fg-axh\" d=\"M 44.0 8 l -3.5 7 l 7 0 z\"/><text class=\"fg-axl\" x=\"51.0\" y=\"20\" text-anchor=\"start\">y</text><text class=\"fg-tick\" x=\"44.0\" y=\"322.0\" text-anchor=\"middle\">0</text><text class=\"fg-tick\" x=\"127.2\" y=\"322.0\" text-anchor=\"middle\">1</text><text class=\"fg-tick\" x=\"210.4\" y=\"322.0\" text-anchor=\"middle\">2</text><text class=\"fg-tick\" x=\"293.6\" y=\"322.0\" text-anchor=\"middle\">3</text><text class=\"fg-tick\" x=\"376.8\" y=\"322.0\" text-anchor=\"middle\">4</text><text class=\"fg-tick\" x=\"460.0\" y=\"322.0\" text-anchor=\"middle\">5</text><text class=\"fg-tick\" x=\"38.0\" y=\"312.0\" text-anchor=\"end\">0</text><text class=\"fg-tick\" x=\"38.0\" y=\"263.7\" text-anchor=\"end\">1</text><text class=\"fg-tick\" x=\"38.0\" y=\"215.3\" text-anchor=\"end\">2</text><text class=\"fg-tick\" x=\"38.0\" y=\"167.0\" text-anchor=\"end\">3</text><text class=\"fg-tick\" x=\"38.0\" y=\"118.7\" text-anchor=\"end\">4</text><text class=\"fg-tick\" x=\"38.0\" y=\"70.3\" text-anchor=\"end\">5</text><text class=\"fg-tick\" x=\"38.0\" y=\"22.0\" text-anchor=\"end\">6</text><path class=\"fg-ca\" d=\"M 44.0 308.0 L 45.0 305.1 L 46.0 302.3 L 47.0 299.5 L 48.0 296.8 L 49.0 294.0 L 49.9 291.3 L 50.9 288.7 L 51.9 286.0 L 52.9 283.4 L 53.9 280.9 L 54.9 278.3 L 55.9 275.8 L 56.9 273.3 L 57.9 270.9 L 58.9 268.5 L 59.8 266.1 L 60.8 263.7 L 61.8 261.4 L 62.8 259.1 L 63.8 256.8 L 64.8 254.5 L 65.8 252.3 L 66.8 250.1 L 67.8 247.9 L 68.8 245.8 L 69.8 243.7 L 70.7 241.6 L 71.7 239.5 L 72.7 237.4 L 73.7 235.4 L 74.7 233.4 L 75.7 231.4 L 76.7 229.5 L 77.7 227.6 L 78.7 225.6 L 79.7 223.8 L 80.6 221.9 L 81.6 220.1 L 82.6 218.2 L 83.6 216.4 L 84.6 214.7 L 85.6 212.9 L 86.6 211.2 L 87.6 209.5 L 88.6 207.8 L 89.6 206.1 L 90.6 204.4 L 91.5 202.8 L 92.5 201.2 L 93.5 199.6 L 94.5 198.0 L 95.5 196.5 L 96.5 194.9 L 97.5 193.4 L 98.5 191.9 L 99.5 190.4 L 100.5 188.9 L 101.4 187.5 L 102.4 186.1 L 103.4 184.6 L 104.4 183.2 L 105.4 181.9 L 106.4 180.5 L 107.4 179.1 L 108.4 177.8 L 109.4 176.5 L 110.4 175.2 L 111.4 173.9 L 112.3 172.6 L 113.3 171.4 L 114.3 170.1 L 115.3 168.9 L 116.3 167.7 L 117.3 166.5 L 118.3 165.3 L 119.3 164.1 L 120.3 163.0 L 121.3 161.8 L 122.2 160.7 L 123.2 159.6 L 124.2 158.5 L 125.2 157.4 L 126.2 156.3 L 127.2 155.2 L 128.2 154.2 L 129.2 153.1 L 130.2 152.1 L 131.2 151.1 L 132.2 150.1 L 133.1 149.1 L 134.1 148.1 L 135.1 147.2 L 136.1 146.2 L 137.1 145.3 L 138.1 144.3 L 139.1 143.4 L 140.1 142.5 L 141.1 141.6 L 142.1 140.7 L 143.0 139.8 L 144.0 138.9 L 145.0 138.1 L 146.0 137.2 L 147.0 136.4 L 148.0 135.6 L 149.0 134.8 L 150.0 133.9 L 151.0 133.1 L 152.0 132.4 L 153.0 131.6 L 153.9 130.8 L 154.9 130.0 L 155.9 129.3 L 156.9 128.5 L 157.9 127.8 L 158.9 127.1 L 159.9 126.4 L 160.9 125.6 L 161.9 124.9 L 162.9 124.2 L 163.8 123.6 L 164.8 122.9 L 165.8 122.2 L 166.8 121.6 L 167.8 120.9 L 168.8 120.3 L 169.8 119.6 L 170.8 119.0 L 171.8 118.4 L 172.8 117.7 L 173.8 117.1 L 174.7 116.5 L 175.7 115.9 L 176.7 115.4 L 177.7 114.8 L 178.7 114.2 L 179.7 113.6 L 180.7 113.1 L 181.7 112.5 L 182.7 112.0 L 183.7 111.4 L 184.6 110.9 L 185.6 110.4 L 186.6 109.9 L 187.6 109.3 L 188.6 108.8 L 189.6 108.3 L 190.6 107.8 L 191.6 107.3 L 192.6 106.9 L 193.6 106.4 L 194.6 105.9 L 195.5 105.4 L 196.5 105.0 L 197.5 104.5 L 198.5 104.1 L 199.5 103.6 L 200.5 103.2 L 201.5 102.7 L 202.5 102.3 L 203.5 101.9 L 204.5 101.5 L 205.4 101.0 L 206.4 100.6 L 207.4 100.2 L 208.4 99.8 L 209.4 99.4 L 210.4 99.0 L 211.4 98.7 L 212.4 98.3 L 213.4 97.9 L 214.4 97.5 L 215.4 97.1 L 216.3 96.8 L 217.3 96.4 L 218.3 96.1 L 219.3 95.7 L 220.3 95.4 L 221.3 95.0 L 222.3 94.7 L 223.3 94.3 L 224.3 94.0 L 225.3 93.7 L 226.2 93.4 L 227.2 93.0 L 228.2 92.7 L 229.2 92.4 L 230.2 92.1 L 231.2 91.8 L 232.2 91.5 L 233.2 91.2 L 234.2 90.9 L 235.2 90.6 L 236.2 90.3 L 237.1 90.0 L 238.1 89.8 L 239.1 89.5 L 240.1 89.2 L 241.1 88.9 L 242.1 88.7 L 243.1 88.4 L 244.1 88.2 L 245.1 87.9 L 246.1 87.6 L 247.0 87.4 L 248.0 87.1 L 249.0 86.9 L 250.0 86.6 L 251.0 86.4 L 252.0 86.2 L 253.0 85.9 L 254.0 85.7 L 255.0 85.5 L 256.0 85.2 L 257.0 85.0 L 257.9 84.8 L 258.9 84.6 L 259.9 84.4 L 260.9 84.2 L 261.9 83.9 L 262.9 83.7 L 263.9 83.5 L 264.9 83.3 L 265.9 83.1 L 266.9 82.9 L 267.8 82.7 L 268.8 82.5 L 269.8 82.3 L 270.8 82.2 L 271.8 82.0 L 272.8 81.8 L 273.8 81.6 L 274.8 81.4 L 275.8 81.2 L 276.8 81.1 L 277.8 80.9 L 278.7 80.7 L 279.7 80.5 L 280.7 80.4 L 281.7 80.2 L 282.7 80.0 L 283.7 79.9 L 284.7 79.7 L 285.7 79.6 L 286.7 79.4 L 287.7 79.3 L 288.6 79.1 L 289.6 79.0 L 290.6 78.8 L 291.6 78.7 L 292.6 78.5 L 293.6 78.4 L 294.6 78.2 L 295.6 78.1 L 296.6 77.9 L 297.6 77.8 L 298.6 77.7 L 299.5 77.5 L 300.5 77.4 L 301.5 77.3 L 302.5 77.1 L 303.5 77.0 L 304.5 76.9 L 305.5 76.8 L 306.5 76.6 L 307.5 76.5 L 308.5 76.4 L 309.4 76.3 L 310.4 76.2 L 311.4 76.0 L 312.4 75.9 L 313.4 75.8 L 314.4 75.7 L 315.4 75.6 L 316.4 75.5 L 317.4 75.4 L 318.4 75.3 L 319.4 75.2 L 320.3 75.1 L 321.3 75.0 L 322.3 74.9 L 323.3 74.8 L 324.3 74.7 L 325.3 74.6 L 326.3 74.5 L 327.3 74.4 L 328.3 74.3 L 329.3 74.2 L 330.2 74.1 L 331.2 74.0 L 332.2 73.9 L 333.2 73.8 L 334.2 73.7 L 335.2 73.6 L 336.2 73.5 L 337.2 73.5 L 338.2 73.4 L 339.2 73.3 L 340.2 73.2 L 341.1 73.1 L 342.1 73.0 L 343.1 73.0 L 344.1 72.9 L 345.1 72.8 L 346.1 72.7 L 347.1 72.7 L 348.1 72.6 L 349.1 72.5 L 350.1 72.4 L 351.0 72.4 L 352.0 72.3 L 353.0 72.2 L 354.0 72.2 L 355.0 72.1 L 356.0 72.0 L 357.0 71.9 L 358.0 71.9 L 359.0 71.8 L 360.0 71.8 L 361.0 71.7 L 361.9 71.6 L 362.9 71.6 L 363.9 71.5 L 364.9 71.4 L 365.9 71.4 L 366.9 71.3 L 367.9 71.3 L 368.9 71.2 L 369.9 71.1 L 370.9 71.1 L 371.8 71.0 L 372.8 71.0 L 373.8 70.9 L 374.8 70.9 L 375.8 70.8 L 376.8 70.8 L 377.8 70.7 L 378.8 70.7 L 379.8 70.6 L 380.8 70.6 L 381.8 70.5 L 382.7 70.5 L 383.7 70.4 L 384.7 70.4 L 385.7 70.3 L 386.7 70.3 L 387.7 70.2 L 388.7 70.2 L 389.7 70.1 L 390.7 70.1 L 391.7 70.0 L 392.6 70.0 L 393.6 69.9 L 394.6 69.9 L 395.6 69.9 L 396.6 69.8 L 397.6 69.8 L 398.6 69.7 L 399.6 69.7 L 400.6 69.7 L 401.6 69.6 L 402.6 69.6 L 403.5 69.5 L 404.5 69.5 L 405.5 69.5 L 406.5 69.4 L 407.5 69.4 L 408.5 69.4 L 409.5 69.3 L 410.5 69.3 L 411.5 69.3 L 412.5 69.2 L 413.4 69.2 L 414.4 69.1 L 415.4 69.1 L 416.4 69.1 L 417.4 69.1 L 418.4 69.0 L 419.4 69.0 L 420.4 69.0 L 421.4 68.9 L 422.4 68.9 L 423.4 68.9 L 424.3 68.8 L 425.3 68.8 L 426.3 68.8 L 427.3 68.7 L 428.3 68.7 L 429.3 68.7 L 430.3 68.7 L 431.3 68.6 L 432.3 68.6 L 433.3 68.6 L 434.2 68.6 L 435.2 68.5 L 436.2 68.5 L 437.2 68.5 L 438.2 68.4 L 439.2 68.4 L 440.2 68.4 L 441.2 68.4 L 442.2 68.4 L 443.2 68.3 L 444.2 68.3 L 445.1 68.3 L 446.1 68.3 L 447.1 68.2 L 448.1 68.2 L 449.1 68.2 L 450.1 68.2 L 451.1 68.1 L 452.1 68.1 L 453.1 68.1 L 454.1 68.1 L 455.0 68.1 L 456.0 68.0 L 457.0 68.0 L 458.0 68.0 L 459.0 68.0 L 460.0 68.0\" clip-path=\"url(#fg10-c)\"/><line class=\"fg-tg\" x1=\"44.0\" y1=\"308.0\" x2=\"127.2\" y2=\"66.3\" clip-path=\"url(#fg10-c)\"/><text class=\"fg-tgl\" x=\"124.2\" y=\"59.3\" text-anchor=\"end\">tangente a t=0</text><line class=\"fg-as\" x1=\"44\" y1=\"66.3\" x2=\"460\" y2=\"66.3\" clip-path=\"url(#fg10-c)\"/><text class=\"fg-asl\" x=\"455\" y=\"60.3\" text-anchor=\"end\">i = E/R</text><circle class=\"fg-pt\" cx=\"127.2\" cy=\"155.2\" r=\"4.2\"/><text class=\"fg-ptl\" x=\"133.2\" y=\"149.2\" text-anchor=\"start\">τ</text></svg>",
     "caption": "Etablissement du courant dans un dipole RL : i(t) = (E/R)(1 - e<sup>&minus;t/τ</sup>) avec E/R = 5 A et τ = 1 s. La tangente a l'origine a pour equation i = (E/L) t."
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "A t = 0, la bobine s'oppose a la variation : i = 0, u<sub>L</sub> = E. Le courant ne peut pas varier instantanement.",
     "title": "Astuce"
    },
    {
     "t": "video",
     "title": "Rupture du courant.webm",
     "file": "Physique\\Le Dipole RL\\Rupture du courant.webm"
    },
    {
     "t": "h",
     "html": "2. Mise en equation de la rupture"
    },
    {
     "t": "p",
     "html": "On ouvre l'interrupteur a t = 0 apres etablissement (i(0) = E/R). Le courant se ferme alors dans un circuit de roue libre (diode, resistance). L'equation devient :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">L <span class=\"frac\"><span>di</span><span>dt</span></span> + R i = 0</span></div>"
    },
    {
     "t": "p",
     "html": "La solution est :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">i(t) = <span class=\"frac\"><span>E</span><span>R</span></span> e<sup>&minus;t/τ</sup></span></div>"
    },
    {
     "t": "p",
     "html": "La tension aux bornes de la bobine change de signe (sur-tension) :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">u<sub>L</sub>(t) = - E e<sup>&minus;t/τ</sup></span></div>"
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Rupture du courant : le courant decroit exponentiellement et la bobine produit une sur-tension negative.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Rupture du courant\"><line x1=\"40\" y1=\"100\" x2=\"440\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1\"/><line x1=\"60\" y1=\"30\" x2=\"60\" y2=\"170\" stroke=\"#a99cc8\" stroke-width=\"1\"/><text x=\"445\" y=\"105\" fill=\"#cfc3ea\" font-size=\"11\">t</text><text x=\"50\" y=\"25\" fill=\"#cfc3ea\" font-size=\"11\">i</text><line x1=\"60\" y1=\"50\" x2=\"200\" y2=\"50\" stroke=\"#7fe3b0\" stroke-width=\"2\"/><path d=\"M200,50 Q260,170 400,160\" fill=\"none\" stroke=\"#d8a7ff\" stroke-width=\"2\"/><text x=\"120\" y=\"42\" fill=\"#7fe3b0\" font-size=\"11\">E/R</text><text x=\"260\" y=\"140\" fill=\"#d8a7ff\" font-size=\"11\">decharge</text><text x=\"230\" y=\"190\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Rupture : le courant decroit exponentiellement vers 0.</text></svg></figcaption></figure>"
    },
    {
     "t": "note",
     "kind": "warn",
     "html": "Lors de la rupture, la bobine produit une sur-tension qui peut detruire les composants. On utilise une diode de roue libre pour proteger le circuit.",
     "title": "Attention"
    },
    {
     "t": "video",
     "title": "La constante de temps.webm",
     "file": "Physique\\Le Dipole RL\\La constante de temps.webm"
    },
    {
     "t": "h",
     "html": "3. Constante de temps"
    },
    {
     "t": "p",
     "html": "τ = L/R caracterise la rapidite de l'etablissement et de la rupture. Plus L est grande ou R faible, plus le regime est lent."
    },
    {
     "t": "ul",
     "items": [
      "Apres τ : i atteint 63 % de E/R (etablissement) ou 37 % de E/R (rupture).",
      "Apres 5τ : regime permanent (etablissement) ou courant nul (rupture)."
     ]
    },
    {
     "t": "h",
     "html": "4. Energie magnetique"
    },
    {
     "t": "p",
     "html": "L'energie stockee dans la bobine a l'instant t est :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">E<sub>mag</sub>(t) = <span class=\"frac\"><span>1</span><span>2</span></span> L i(t)<sup>2</sup></span></div>"
    },
    {
     "t": "p",
     "html": "Lors de l'etablissement, l'energie fournie par le generateur se partage entre l'energie dissipee dans R et l'energie stockee dans L. Lors de la rupture, l'energie stockee est dissipee dans R (etincelle)."
    },
    {
     "t": "h",
     "html": "5. Methode pour un exercice type BAC"
    },
    {
     "t": "ol",
     "items": [
      "Identifier le regime (etablissement ou rupture) et la condition initiale.",
      "Calculer τ = L/R.",
      "Etablir l'equation differentielle et la resoudre.",
      "Calculer les valeurs remarquables et tracer i(t) et u<sub>L</sub>(t).",
      "Verifier la coherence (i croit de 0 a E/R en etablissement ; decroit de E/R a 0 en rupture)."
     ]
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Pour un exercice type BAC : preciser le regime, etablir l'equation differentielle, resoudre avec la condition initiale, calculer τ et tracer les courbes. N'oublie pas la sur-tension lors de la rupture.",
     "title": "Le conseil BAC"
    }
   ],
   "exercises": [
    {
     "title": "Etablissement : courant a τ",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Un dipole RL est alimente sous E = 12 V avec R = 6 Ω et L = 0,3 H. Calculer le courant a t = τ."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "τ = L/R = 0,3/6 = 0,05 s. i(τ) = (E/R)(1 - e⁻¹) = (12/6) × 0,632 = 1,264 A."
       }
      ]
     },
     "id": "04-ex1"
    },
    {
     "title": "Tension aux bornes de la bobine",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Dans le meme dipole, calculer u<sub>L</sub> a t = 0 et a t = τ."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "u<sub>L</sub>(0) = E = 12 V. u<sub>L</sub>(τ) = E e⁻¹ = 12 × 0,368 = 4,41 V."
       }
      ]
     },
     "id": "04-ex2"
    },
    {
     "title": "Rupture : temps de decroissance",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Un courant de 2 A circule dans une bobine L = 0,5 H, R = 10 Ω. On ouvre le circuit. Calculer le temps pour que le courant tombe a 0,1 A."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "τ = L/R = 0,5/10 = 0,05 s. i(t) = 2 e<sup>&minus;t/τ</sup>. Pour i = 0,1 : 0,1 = 2 e<sup>&minus;t/0,05</sup> ⇒ t = -0,05 ln(0,05) = 0,05 × 2,996 ≈ 0,15 s."
       }
      ]
     },
     "id": "04-ex3"
    },
    {
     "title": "Energie stockee",
     "level": "Difficile",
     "statement": [
      {
       "t": "p",
       "html": "Une bobine L = 0,2 H est parcourue par un courant i = 3 A. Calculer l'energie stockee, puis la puissance dissipee dans R = 5 Ω pendant la rupture a t = 0."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "E<sub>mag</sub> = ½ L i² = ½ × 0,2 × 9 = 0,9 J. A t = 0 de la rupture : u<sub>L</sub> = -E = -R i = -5 × 3 = -15 V (sur-tension)."
       }
      ]
     },
     "id": "04-ex4"
    }
   ],
   "quiz": [
    {
     "q": "Lors de l'etablissement, a t = 0, le courant dans un dipole RL vaut :",
     "options": [
      "E/R",
      "0",
      "E/(2R)",
      "infini"
     ],
     "a": 1,
     "why": "Le courant ne peut pas varier instantanement dans une bobine : i(0) = 0."
    },
    {
     "q": "Lors de l'etablissement, la tension aux bornes de la bobine a t = 0 vaut :",
     "options": [
      "0",
      "E/R",
      "E",
      "2E"
     ],
     "a": 2,
     "why": "u<sub>L</sub>(0) = E : la bobine s'oppose a l'etablissement du courant."
    },
    {
     "q": "La constante de temps d'un dipole RL est :",
     "options": [
      "τ = R/L",
      "τ = L·R",
      "τ = L/R",
      "τ = R + L"
     ],
     "a": 2,
     "why": "τ = L/R (en secondes)."
    },
    {
     "q": "Lors de la rupture, la tension aux bornes de la bobine :",
     "options": [
      "reste positive",
      "change de signe (sur-tension)",
      "s'annule",
      "double"
     ],
     "a": 1,
     "why": "La bobine produit une sur-tension de polarite opposee pour maintenir le courant."
    },
    {
     "q": "En regime permanent d'un dipole RL, la bobine se comporte comme :",
     "options": [
      "un circuit ouvert",
      "un court-circuit",
      "une resistance infinie",
      "un condensateur"
     ],
     "a": 1,
     "why": "En regime permanent, di/dt = 0 donc u<sub>L</sub> = 0 : la bobine est un court-circuit."
    }
   ],
   "bac": [
    {
     "title": "Etablissement et rupture dans un dipole RL (ecrit)",
     "points": "6 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice d'entraînement redige pour ce site, au format de l'epreuve ecrite Sciences physiques (section SI).</i>"
      },
      {
       "t": "p",
       "html": "Un dipole RL est alimente par E = 10 V avec R = 5 Ω et L = 0,25 H."
      },
      {
       "t": "ol",
       "items": [
        "Calculer τ. (1 pt)",
        "Etablir l'equation differentielle de l'etablissement et donner i(t), u<sub>L</sub>(t). (2 pts)",
        "Calculer i et u<sub>L</sub> a t = τ. (1 pt)",
        "On ouvre le circuit a t = 0 (i(0) = E/R). Donner i(t) et u<sub>L</sub>(t) pour la rupture. (1,5 pt)",
        "Tracer l'allure de i(t) pour l'etablissement et la rupture. (0,5 pt)"
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "1) Constante de temps"
      },
      {
       "t": "p",
       "html": "τ = L/R = 0,25/5 = 0,05 s = 50 ms."
      },
      {
       "t": "h3",
       "html": "2) Etablissement"
      },
      {
       "t": "p",
       "html": "E = R i + L di/dt ⇒ τ di/dt + i = E/R."
      },
      {
       "t": "html",
       "html": "<div class=\"mathblock\"><span class=\"mth\">i(t) = <span class=\"frac\"><span>E</span><span>R</span></span> (1 - e<sup>&minus;t/τ</sup>) = 2 (1 - e<sup>&minus;t/0,05</sup>)  A</span></div>"
      },
      {
       "t": "html",
       "html": "<div class=\"mathblock\"><span class=\"mth\">u<sub>L</sub>(t) = E e<sup>&minus;t/τ</sup> = 10 e<sup>&minus;t/0,05</sup>  V</span></div>"
      },
      {
       "t": "h3",
       "html": "3) Valeurs a t = τ"
      },
      {
       "t": "p",
       "html": "i(τ) = 2 (1 - e⁻¹) ≈ 1,26 A. u<sub>L</sub>(τ) = 10 e⁻¹ ≈ 3,68 V."
      },
      {
       "t": "h3",
       "html": "4) Rupture"
      },
      {
       "t": "html",
       "html": "<div class=\"mathblock\"><span class=\"mth\">i(t) = <span class=\"frac\"><span>E</span><span>R</span></span> e<sup>&minus;t/τ</sup> = 2 e<sup>&minus;t/0,05</sup>  A</span></div>"
      },
      {
       "t": "html",
       "html": "<div class=\"mathblock\"><span class=\"mth\">u<sub>L</sub>(t) = - E e<sup>&minus;t/τ</sup> = -10 e<sup>&minus;t/0,05</sup>  V</span></div>"
      },
      {
       "t": "h3",
       "html": "5) Allure"
      },
      {
       "t": "p",
       "html": "Etablissement : i croit de 0 a 2 A, u<sub>L</sub> decroit de 10 V a 0. Rupture : i decroit de 2 A a 0, u<sub>L</sub> est negative (sur-tension)."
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
         "1) τ = 50 ms",
         "1 pt"
        ],
        [
         "2) Equation + solutions etablissement",
         "2 pts"
        ],
        [
         "3) Valeurs numeriques",
         "1 pt"
        ],
        [
         "4) Solutions rupture",
         "1,5 pt"
        ],
        [
         "5) Allure des courbes",
         "0,5 pt"
        ]
       ]
      }
     ]
    },
    {
     "title": "Exercice pratique — Observation de la sur-tension (pratique)",
     "points": "4 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice pratique : manipulation de laboratoire.</i>"
      },
      {
       "t": "p",
       "html": "On dispose d'un dipole RL, d'un oscilloscope et d'un generateur."
      },
      {
       "t": "ol",
       "items": [
        "Etablir le courant et observer u<sub>L</sub> a l'ouverture du circuit.",
        "Mesurer la sur-tension et la comparer a E.",
        "Proposer une protection (diode de roue libre) et verifier son effet."
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "Correction"
      },
      {
       "t": "p",
       "html": "A l'ouverture, la bobine produit une sur-tension pouvant atteindre plusieurs fois E."
      },
      {
       "t": "p",
       "html": "La diode de roue libre limite cette sur-tension en offrant un chemin au courant."
      },
      {
       "t": "p",
       "html": "L'oscillogramme montre alors une decroissance exponentielle sans pic dangereux."
      }
     ]
    }
   ],
   "id": "04"
  },
  {
   "num": 5,
   "title": "Circuit RLC serie (oscillations libres amorties)",
   "subtitle": "Decharge d'un condensateur dans une bobine, regimes periodique, pseudo-periodique et aperiodique, pseudo-periode, amortissement, energie.",
   "tags": [
    "RLC",
    "oscillations libres",
    "amorties",
    "periodique",
    "pseudo-periodique",
    "aperiodique",
    "pseudo-periode",
    "amortissement",
    "energie"
   ],
   "videos": [
    {
     "title": "Etude expérimentale 1.webm",
     "file": "Physique\\Circuit RLC Serie - Les Oscillations libres amorties\\Etude expérimentale 1.webm"
    },
    {
     "title": "Etude expérimentale 2 - Influence de la variation de L, C et R.webm",
     "file": "Physique\\Circuit RLC Serie - Les Oscillations libres amorties\\Etude expérimentale 2 - Influence de la variation de L, C et R.webm"
    },
    {
     "title": "Etude expérimentale 3 - Interprétation.webm",
     "file": "Physique\\Circuit RLC Serie - Les Oscillations libres amorties\\Etude expérimentale 3 - Interprétation.webm"
    },
    {
     "title": "Etude théorique - Equation différentielle.webm",
     "file": "Physique\\Circuit RLC Serie - Les Oscillations libres amorties\\Etude théorique - Equation différentielle.webm"
    },
    {
     "title": "Etude théorique - La non conservation d'énergie 2.webm",
     "file": "Physique\\Circuit RLC Serie - Les Oscillations libres amorties\\Etude théorique - La non conservation d'énergie 2.webm"
    },
    {
     "title": "Etude théorique - La non conservation d'énergie.webm",
     "file": "Physique\\Circuit RLC Serie - Les Oscillations libres amorties\\Etude théorique - La non conservation d'énergie.webm"
    },
    {
     "title": "Introduction - Le circuit RLC.webm",
     "file": "Physique\\Circuit RLC Serie - Les Oscillations libres amorties\\Introduction - Le circuit RLC.webm"
    }
   ],
   "summary": [
    {
     "t": "note",
     "kind": "info",
     "html": "<b>Circuit RLC serie</b> : resistance R, inductance L et condensateur C en serie. Le condensateur, charge initialement, se decharge dans la bobine.",
     "title": "Definition"
    },
    {
     "t": "p",
     "html": "La charge q(t) du condensateur verifie une equation differentielle du second ordre. Selon les valeurs de R, L, C, trois regimes sont possibles."
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">L <span class=\"frac\"><span>d<sup>2</sup> q</span><span>dt<sup>2</sup></span></span> + R <span class=\"frac\"><span>dq</span><span>dt</span></span> + <span class=\"frac\"><span>q</span><span>C</span></span> = 0</span></div>"
    },
    {
     "t": "ul",
     "items": [
      "<b>Regime periodique</b> (R = 0) : oscillations non amorties, pseudo-periode T0 = 2π√(LC).",
      "<b>Regime pseudo-periodique</b> (amortissement faible) : oscillations amorties, pseudo-periode T ≈ T0.",
      "<b>Regime aperiodique</b> (amortissement fort) : pas d'oscillation, retour monotone a l'equilibre.",
      "Condition d'oscillation : R < 2√(L/C) (resistance critique R<sub>c</sub> = 2√(L/C))."
     ]
    },
    {
     "t": "table",
     "head": [
      "Regime",
      "Condition",
      "Allure de q(t)"
     ],
     "rows": [
      [
       "Periodique",
       "R = 0",
       "Sinusoide non amortie"
      ],
      [
       "Pseudo-periodique",
       "R < 2√(L/C)",
       "Sinusoide amortie"
      ],
      [
       "Aperiodique",
       "R ≥ 2√(L/C)",
       "Decroissance monotone"
      ]
     ]
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Schema d'un circuit RLC serie : R, L et C en serie.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Circuit RLC serie\"><line x1=\"60\" y1=\"100\" x2=\"120\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><rect x=\"120\" y=\"88\" width=\"50\" height=\"24\" rx=\"4\" fill=\"rgba(216,167,255,.12)\" stroke=\"#d8a7ff\" stroke-width=\"1.5\"/><text x=\"145\" y=\"105\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">R</text><line x1=\"170\" y1=\"100\" x2=\"210\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><path d=\"M210,100 C215,85 225,85 230,100 C235,115 245,115 250,100 C255,85 265,85 270,100 C275,115 285,115 290,100\" fill=\"none\" stroke=\"#7fe3b0\" stroke-width=\"2\"/><text x=\"250\" y=\"70\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">L</text><line x1=\"290\" y1=\"100\" x2=\"330\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><rect x=\"330\" y=\"70\" width=\"8\" height=\"60\" fill=\"#ffd37f\" stroke=\"#ffd37f\" stroke-width=\"1\"/><rect x=\"362\" y=\"70\" width=\"8\" height=\"60\" fill=\"#ffd37f\" stroke=\"#ffd37f\" stroke-width=\"1\"/><text x=\"350\" y=\"60\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">C</text><line x1=\"370\" y1=\"100\" x2=\"420\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><circle cx=\"420\" cy=\"100\" r=\"4\" fill=\"#d8a7ff\"/><circle cx=\"60\" cy=\"100\" r=\"4\" fill=\"#d8a7ff\"/><text x=\"240\" y=\"160\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Circuit RLC serie : R, L et C en serie, condensateur charge initialement.</text><text x=\"240\" y=\"180\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Oscillations libres amorties de la charge q(t).</text></svg></figcaption></figure>"
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac STI, on demande souvent d'etablir l'equation differentielle, d'identifier le regime, de calculer la pseudo-periode et de tracer q(t). Verifie la condition d'oscillation R < 2√(L/C).",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "video",
     "title": "Etude expérimentale 1.webm",
     "file": "Physique\\Circuit RLC Serie - Les Oscillations libres amorties\\Etude expérimentale 1.webm"
    },
    {
     "t": "video",
     "title": "Etude expérimentale 2 - Influence de la variation de L, C et R.webm",
     "file": "Physique\\Circuit RLC Serie - Les Oscillations libres amorties\\Etude expérimentale 2 - Influence de la variation de L, C et R.webm"
    },
    {
     "t": "video",
     "title": "Etude expérimentale 3 - Interprétation.webm",
     "file": "Physique\\Circuit RLC Serie - Les Oscillations libres amorties\\Etude expérimentale 3 - Interprétation.webm"
    },
    {
     "t": "video",
     "title": "Introduction - Le circuit RLC.webm",
     "file": "Physique\\Circuit RLC Serie - Les Oscillations libres amorties\\Introduction - Le circuit RLC.webm"
    },
    {
     "t": "interactive",
     "kind": "rlc-damping",
     "caption": "Oscillations libres RLC : amortissement."
    },
    {
     "t": "video",
     "title": "Etude théorique - Equation différentielle.webm",
     "file": "Physique\\Circuit RLC Serie - Les Oscillations libres amorties\\Etude théorique - Equation différentielle.webm"
    },
    {
     "t": "h",
     "html": "1. Mise en equation"
    },
    {
     "t": "p",
     "html": "On charge le condensateur sous E, puis on le decharge dans le circuit RLC. La loi des mailles donne :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">u<sub>L</sub> + u<sub>R</sub> + u<sub>C</sub> = 0</span></div>"
    },
    {
     "t": "p",
     "html": "Avec u<sub>L</sub> = L di/dt et i = dq/dt, on a u<sub>L</sub> = L d²q/dt². On obtient :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">L <span class=\"frac\"><span>d<sup>2</sup> q</span><span>dt<sup>2</sup></span></span> + R <span class=\"frac\"><span>dq</span><span>dt</span></span> + <span class=\"frac\"><span>q</span><span>C</span></span> = 0</span></div>"
    },
    {
     "t": "p",
     "html": "C'est une equation differentielle lineaire du second ordre a coefficients constants."
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "La variable est la charge q(t) du condensateur. Le courant est i(t) = dq/dt.",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "2. Regime periodique (R = 0)"
    },
    {
     "t": "p",
     "html": "Sans resistance, l'equation se reduit a :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">L <span class=\"frac\"><span>d<sup>2</sup> q</span><span>dt<sup>2</sup></span></span> + <span class=\"frac\"><span>q</span><span>C</span></span> = 0</span></div>"
    },
    {
     "t": "p",
     "html": "La solution est une oscillation sinusoidale de pseudo-periode :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">T0 = 2π√(L C)</span></div>"
    },
    {
     "t": "p",
     "html": "La charge oscille indefiniment entre +Q<sub>m</sub> et -Q<sub>m</sub> : l'energie se transforme entre electrique (condensateur) et magnetique (bobine)."
    },
    {
     "t": "h",
     "html": "3. Regime pseudo-periodique (amortissement faible)"
    },
    {
     "t": "p",
     "html": "Pour R < 2√(L/C), le systeme oscille avec une amplitude decroissante. La pseudo-periode est :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">T = <span class=\"frac\"><span>2π</span><span>√(1/(LC) - (R/(2L))²)</span></span></span></div>"
    },
    {
     "t": "p",
     "html": "La charge s'ecrit :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">q(t) = Q<sub>m</sub> e<sup>&minus;R t/(2L)</sup> cos(ω t + φ)</span></div>"
    },
    {
     "t": "p",
     "html": "L'amplitude decroit selon l'enveloppe exponentielle e<sup>&minus;R t/(2L)</sup>."
    },
    {
     "t": "figure",
     "svg": "<svg class=\"fg\" viewBox=\"0 0 480 340\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Regime pseudo-periodique : q(t) = Qm e&minus;R t/(2L) cos(ω t) avec amortissement. L'enveloppe exponentielle est en pointille.\"><defs><clipPath id=\"fg11-c\"><rect x=\"44\" y=\"18\" width=\"416\" height=\"290\"/></clipPath><pattern id=\"fg11-ha\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(216,167,255,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(216,167,255,.62)\" stroke-width=\"1.5\"/></pattern><pattern id=\"fg11-hb\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(127,227,176,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(127,227,176,.62)\" stroke-width=\"1.5\"/></pattern></defs><line class=\"fg-grid\" x1=\"113.3\" y1=\"18\" x2=\"113.3\" y2=\"308\"/><line class=\"fg-grid\" x1=\"182.7\" y1=\"18\" x2=\"182.7\" y2=\"308\"/><line class=\"fg-grid\" x1=\"252.0\" y1=\"18\" x2=\"252.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"321.3\" y1=\"18\" x2=\"321.3\" y2=\"308\"/><line class=\"fg-grid\" x1=\"390.7\" y1=\"18\" x2=\"390.7\" y2=\"308\"/><line class=\"fg-grid\" x1=\"44\" y1=\"259.7\" x2=\"460\" y2=\"259.7\"/><line class=\"fg-grid\" x1=\"44\" y1=\"211.3\" x2=\"460\" y2=\"211.3\"/><line class=\"fg-grid\" x1=\"44\" y1=\"163.0\" x2=\"460\" y2=\"163.0\"/><line class=\"fg-grid\" x1=\"44\" y1=\"114.7\" x2=\"460\" y2=\"114.7\"/><line class=\"fg-grid\" x1=\"44\" y1=\"66.3\" x2=\"460\" y2=\"66.3\"/><line class=\"fg-ax\" x1=\"44\" y1=\"163.0\" x2=\"466\" y2=\"163.0\"/><path class=\"fg-axh\" d=\"M 470 163.0 l -7 -3.5 l 0 7 z\"/><text class=\"fg-axl\" x=\"469\" y=\"157.0\" text-anchor=\"start\">x</text><line class=\"fg-ax\" x1=\"44.0\" y1=\"308\" x2=\"44.0\" y2=\"12\"/><path class=\"fg-axh\" d=\"M 44.0 8 l -3.5 7 l 7 0 z\"/><text class=\"fg-axl\" x=\"51.0\" y=\"20\" text-anchor=\"start\">y</text><line class=\"fg-ax\" x1=\"44.0\" y1=\"160.0\" x2=\"44.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"44.0\" y=\"177.5\" text-anchor=\"middle\">0</text><line class=\"fg-ax\" x1=\"113.3\" y1=\"160.0\" x2=\"113.3\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"113.3\" y=\"177.5\" text-anchor=\"middle\">1</text><line class=\"fg-ax\" x1=\"182.7\" y1=\"160.0\" x2=\"182.7\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"182.7\" y=\"177.5\" text-anchor=\"middle\">2</text><line class=\"fg-ax\" x1=\"252.0\" y1=\"160.0\" x2=\"252.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"252.0\" y=\"177.5\" text-anchor=\"middle\">3</text><line class=\"fg-ax\" x1=\"321.3\" y1=\"160.0\" x2=\"321.3\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"321.3\" y=\"177.5\" text-anchor=\"middle\">4</text><line class=\"fg-ax\" x1=\"390.7\" y1=\"160.0\" x2=\"390.7\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"390.7\" y=\"177.5\" text-anchor=\"middle\">5</text><line class=\"fg-ax\" x1=\"460.0\" y1=\"160.0\" x2=\"460.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"460.0\" y=\"177.5\" text-anchor=\"middle\">6</text><text class=\"fg-tick\" x=\"38.0\" y=\"312.0\" text-anchor=\"end\">−6</text><text class=\"fg-tick\" x=\"38.0\" y=\"263.7\" text-anchor=\"end\">−4</text><text class=\"fg-tick\" x=\"38.0\" y=\"215.3\" text-anchor=\"end\">−2</text><text class=\"fg-tick\" x=\"38.0\" y=\"167.0\" text-anchor=\"end\">0</text><text class=\"fg-tick\" x=\"38.0\" y=\"118.7\" text-anchor=\"end\">2</text><text class=\"fg-tick\" x=\"38.0\" y=\"70.3\" text-anchor=\"end\">4</text><text class=\"fg-tick\" x=\"38.0\" y=\"22.0\" text-anchor=\"end\">6</text><path class=\"fg-ca\" d=\"M 44.0 42.2 L 45.0 42.7 L 46.0 43.4 L 47.0 44.1 L 48.0 45.0 L 49.0 45.9 L 49.9 47.0 L 50.9 48.1 L 51.9 49.3 L 52.9 50.6 L 53.9 51.9 L 54.9 53.4 L 55.9 54.9 L 56.9 56.5 L 57.9 58.2 L 58.9 59.9 L 59.8 61.8 L 60.8 63.7 L 61.8 65.6 L 62.8 67.6 L 63.8 69.7 L 64.8 71.9 L 65.8 74.1 L 66.8 76.3 L 67.8 78.6 L 68.8 81.0 L 69.8 83.4 L 70.7 85.8 L 71.7 88.3 L 72.7 90.9 L 73.7 93.4 L 74.7 96.1 L 75.7 98.7 L 76.7 101.4 L 77.7 104.1 L 78.7 106.8 L 79.7 109.6 L 80.6 112.3 L 81.6 115.1 L 82.6 117.9 L 83.6 120.8 L 84.6 123.6 L 85.6 126.4 L 86.6 129.3 L 87.6 132.1 L 88.6 135.0 L 89.6 137.8 L 90.6 140.7 L 91.5 143.5 L 92.5 146.4 L 93.5 149.2 L 94.5 152.0 L 95.5 154.8 L 96.5 157.6 L 97.5 160.3 L 98.5 163.1 L 99.5 165.8 L 100.5 168.5 L 101.4 171.1 L 102.4 173.8 L 103.4 176.4 L 104.4 178.9 L 105.4 181.5 L 106.4 184.0 L 107.4 186.4 L 108.4 188.8 L 109.4 191.2 L 110.4 193.5 L 111.4 195.8 L 112.3 198.1 L 113.3 200.3 L 114.3 202.4 L 115.3 204.5 L 116.3 206.5 L 117.3 208.5 L 118.3 210.4 L 119.3 212.3 L 120.3 214.1 L 121.3 215.9 L 122.2 217.6 L 123.2 219.2 L 124.2 220.8 L 125.2 222.3 L 126.2 223.8 L 127.2 225.2 L 128.2 226.5 L 129.2 227.8 L 130.2 229.0 L 131.2 230.1 L 132.2 231.2 L 133.1 232.2 L 134.1 233.1 L 135.1 234.0 L 136.1 234.8 L 137.1 235.5 L 138.1 236.2 L 139.1 236.8 L 140.1 237.3 L 141.1 237.8 L 142.1 238.2 L 143.0 238.6 L 144.0 238.8 L 145.0 239.0 L 146.0 239.2 L 147.0 239.3 L 148.0 239.3 L 149.0 239.2 L 150.0 239.1 L 151.0 238.9 L 152.0 238.7 L 153.0 238.4 L 153.9 238.1 L 154.9 237.6 L 155.9 237.2 L 156.9 236.6 L 157.9 236.0 L 158.9 235.4 L 159.9 234.7 L 160.9 234.0 L 161.9 233.2 L 162.9 232.3 L 163.8 231.4 L 164.8 230.4 L 165.8 229.4 L 166.8 228.4 L 167.8 227.3 L 168.8 226.1 L 169.8 225.0 L 170.8 223.7 L 171.8 222.5 L 172.8 221.2 L 173.8 219.8 L 174.7 218.5 L 175.7 217.1 L 176.7 215.6 L 177.7 214.1 L 178.7 212.6 L 179.7 211.1 L 180.7 209.5 L 181.7 208.0 L 182.7 206.3 L 183.7 204.7 L 184.6 203.1 L 185.6 201.4 L 186.6 199.7 L 187.6 198.0 L 188.6 196.3 L 189.6 194.6 L 190.6 192.8 L 191.6 191.1 L 192.6 189.3 L 193.6 187.5 L 194.6 185.8 L 195.5 184.0 L 196.5 182.2 L 197.5 180.4 L 198.5 178.6 L 199.5 176.9 L 200.5 175.1 L 201.5 173.3 L 202.5 171.6 L 203.5 169.8 L 204.5 168.1 L 205.4 166.3 L 206.4 164.6 L 207.4 162.9 L 208.4 161.2 L 209.4 159.5 L 210.4 157.9 L 211.4 156.2 L 212.4 154.6 L 213.4 153.0 L 214.4 151.4 L 215.4 149.8 L 216.3 148.3 L 217.3 146.8 L 218.3 145.3 L 219.3 143.9 L 220.3 142.4 L 221.3 141.1 L 222.3 139.7 L 223.3 138.4 L 224.3 137.0 L 225.3 135.8 L 226.2 134.5 L 227.2 133.3 L 228.2 132.2 L 229.2 131.0 L 230.2 129.9 L 231.2 128.9 L 232.2 127.9 L 233.2 126.9 L 234.2 125.9 L 235.2 125.0 L 236.2 124.2 L 237.1 123.3 L 238.1 122.5 L 239.1 121.8 L 240.1 121.1 L 241.1 120.4 L 242.1 119.8 L 243.1 119.2 L 244.1 118.7 L 245.1 118.2 L 246.1 117.7 L 247.0 117.3 L 248.0 116.9 L 249.0 116.6 L 250.0 116.3 L 251.0 116.0 L 252.0 115.8 L 253.0 115.7 L 254.0 115.5 L 255.0 115.4 L 256.0 115.4 L 257.0 115.4 L 257.9 115.4 L 258.9 115.5 L 259.9 115.6 L 260.9 115.7 L 261.9 115.9 L 262.9 116.2 L 263.9 116.4 L 264.9 116.7 L 265.9 117.0 L 266.9 117.4 L 267.8 117.8 L 268.8 118.3 L 269.8 118.7 L 270.8 119.2 L 271.8 119.8 L 272.8 120.3 L 273.8 120.9 L 274.8 121.6 L 275.8 122.2 L 276.8 122.9 L 277.8 123.6 L 278.7 124.4 L 279.7 125.1 L 280.7 125.9 L 281.7 126.7 L 282.7 127.6 L 283.7 128.4 L 284.7 129.3 L 285.7 130.2 L 286.7 131.1 L 287.7 132.1 L 288.6 133.0 L 289.6 134.0 L 290.6 135.0 L 291.6 136.0 L 292.6 137.0 L 293.6 138.0 L 294.6 139.1 L 295.6 140.1 L 296.6 141.2 L 297.6 142.3 L 298.6 143.4 L 299.5 144.4 L 300.5 145.5 L 301.5 146.6 L 302.5 147.7 L 303.5 148.8 L 304.5 150.0 L 305.5 151.1 L 306.5 152.2 L 307.5 153.3 L 308.5 154.4 L 309.4 155.5 L 310.4 156.6 L 311.4 157.7 L 312.4 158.8 L 313.4 159.9 L 314.4 161.0 L 315.4 162.1 L 316.4 163.1 L 317.4 164.2 L 318.4 165.2 L 319.4 166.3 L 320.3 167.3 L 321.3 168.3 L 322.3 169.3 L 323.3 170.3 L 324.3 171.3 L 325.3 172.2 L 326.3 173.1 L 327.3 174.1 L 328.3 175.0 L 329.3 175.9 L 330.2 176.7 L 331.2 177.6 L 332.2 178.4 L 333.2 179.2 L 334.2 180.0 L 335.2 180.8 L 336.2 181.5 L 337.2 182.3 L 338.2 183.0 L 339.2 183.7 L 340.2 184.3 L 341.1 185.0 L 342.1 185.6 L 343.1 186.2 L 344.1 186.7 L 345.1 187.3 L 346.1 187.8 L 347.1 188.3 L 348.1 188.7 L 349.1 189.2 L 350.1 189.6 L 351.0 190.0 L 352.0 190.3 L 353.0 190.7 L 354.0 191.0 L 355.0 191.3 L 356.0 191.5 L 357.0 191.8 L 358.0 192.0 L 359.0 192.2 L 360.0 192.3 L 361.0 192.5 L 361.9 192.6 L 362.9 192.6 L 363.9 192.7 L 364.9 192.7 L 365.9 192.7 L 366.9 192.7 L 367.9 192.7 L 368.9 192.6 L 369.9 192.5 L 370.9 192.4 L 371.8 192.2 L 372.8 192.1 L 373.8 191.9 L 374.8 191.7 L 375.8 191.4 L 376.8 191.2 L 377.8 190.9 L 378.8 190.6 L 379.8 190.3 L 380.8 190.0 L 381.8 189.6 L 382.7 189.2 L 383.7 188.8 L 384.7 188.4 L 385.7 188.0 L 386.7 187.6 L 387.7 187.1 L 388.7 186.6 L 389.7 186.1 L 390.7 185.6 L 391.7 185.1 L 392.6 184.6 L 393.6 184.0 L 394.6 183.4 L 395.6 182.9 L 396.6 182.3 L 397.6 181.7 L 398.6 181.1 L 399.6 180.5 L 400.6 179.8 L 401.6 179.2 L 402.6 178.6 L 403.5 177.9 L 404.5 177.2 L 405.5 176.6 L 406.5 175.9 L 407.5 175.2 L 408.5 174.6 L 409.5 173.9 L 410.5 173.2 L 411.5 172.5 L 412.5 171.8 L 413.4 171.1 L 414.4 170.4 L 415.4 169.7 L 416.4 169.0 L 417.4 168.3 L 418.4 167.6 L 419.4 167.0 L 420.4 166.3 L 421.4 165.6 L 422.4 164.9 L 423.4 164.2 L 424.3 163.6 L 425.3 162.9 L 426.3 162.2 L 427.3 161.6 L 428.3 160.9 L 429.3 160.3 L 430.3 159.7 L 431.3 159.0 L 432.3 158.4 L 433.3 157.8 L 434.2 157.2 L 435.2 156.6 L 436.2 156.1 L 437.2 155.5 L 438.2 154.9 L 439.2 154.4 L 440.2 153.9 L 441.2 153.4 L 442.2 152.8 L 443.2 152.3 L 444.2 151.9 L 445.1 151.4 L 446.1 150.9 L 447.1 150.5 L 448.1 150.1 L 449.1 149.7 L 450.1 149.3 L 451.1 148.9 L 452.1 148.5 L 453.1 148.2 L 454.1 147.8 L 455.0 147.5 L 456.0 147.2 L 457.0 146.9 L 458.0 146.6 L 459.0 146.4 L 460.0 146.1\" clip-path=\"url(#fg11-c)\"/></svg>",
     "caption": "Regime pseudo-periodique : q(t) = Q<sub>m</sub> e<sup>&minus;R t/(2L)</sup> cos(ω t) avec amortissement. L'enveloppe exponentielle est en pointille."
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">Enveloppe : ± Q<sub>m</sub> e<sup>&minus;R t/(2L)</sup></span></div>"
    },
    {
     "t": "h",
     "html": "4. Regime aperiodique"
    },
    {
     "t": "p",
     "html": "Pour R ≥ 2√(L/C), il n'y a pas d'oscillation. La charge decroit monotone vers 0. C'est le regime le plus amorti."
    },
    {
     "t": "p",
     "html": "La resistance critique est R<sub>c</sub> = 2√(L/C). Pour R = R<sub>c</sub>, on parle de regime critique (retour le plus rapide sans oscillation)."
    },
    {
     "t": "h",
     "html": "5. Trois regimes sur un meme oscillogramme"
    },
    {
     "t": "p",
     "html": "On compare les trois regimes pour les memes L et C, en faisant varier R :"
    },
    {
     "t": "figure",
     "svg": "<svg class=\"fg\" viewBox=\"0 0 480 340\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Les trois regimes du circuit RLC serie : pseudo-periodique (oscillation amortie), critique (retour rapide sans oscillation) et aperiodique (decroissance lente).\"><defs><clipPath id=\"fg12-c\"><rect x=\"44\" y=\"18\" width=\"416\" height=\"290\"/></clipPath><pattern id=\"fg12-ha\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(216,167,255,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(216,167,255,.62)\" stroke-width=\"1.5\"/></pattern><pattern id=\"fg12-hb\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(127,227,176,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(127,227,176,.62)\" stroke-width=\"1.5\"/></pattern></defs><line class=\"fg-grid\" x1=\"113.3\" y1=\"18\" x2=\"113.3\" y2=\"308\"/><line class=\"fg-grid\" x1=\"182.7\" y1=\"18\" x2=\"182.7\" y2=\"308\"/><line class=\"fg-grid\" x1=\"252.0\" y1=\"18\" x2=\"252.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"321.3\" y1=\"18\" x2=\"321.3\" y2=\"308\"/><line class=\"fg-grid\" x1=\"390.7\" y1=\"18\" x2=\"390.7\" y2=\"308\"/><line class=\"fg-grid\" x1=\"44\" y1=\"259.7\" x2=\"460\" y2=\"259.7\"/><line class=\"fg-grid\" x1=\"44\" y1=\"211.3\" x2=\"460\" y2=\"211.3\"/><line class=\"fg-grid\" x1=\"44\" y1=\"163.0\" x2=\"460\" y2=\"163.0\"/><line class=\"fg-grid\" x1=\"44\" y1=\"114.7\" x2=\"460\" y2=\"114.7\"/><line class=\"fg-grid\" x1=\"44\" y1=\"66.3\" x2=\"460\" y2=\"66.3\"/><line class=\"fg-ax\" x1=\"44\" y1=\"163.0\" x2=\"466\" y2=\"163.0\"/><path class=\"fg-axh\" d=\"M 470 163.0 l -7 -3.5 l 0 7 z\"/><text class=\"fg-axl\" x=\"469\" y=\"157.0\" text-anchor=\"start\">x</text><line class=\"fg-ax\" x1=\"44.0\" y1=\"308\" x2=\"44.0\" y2=\"12\"/><path class=\"fg-axh\" d=\"M 44.0 8 l -3.5 7 l 7 0 z\"/><text class=\"fg-axl\" x=\"51.0\" y=\"20\" text-anchor=\"start\">y</text><line class=\"fg-ax\" x1=\"44.0\" y1=\"160.0\" x2=\"44.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"44.0\" y=\"177.5\" text-anchor=\"middle\">0</text><line class=\"fg-ax\" x1=\"113.3\" y1=\"160.0\" x2=\"113.3\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"113.3\" y=\"177.5\" text-anchor=\"middle\">1</text><line class=\"fg-ax\" x1=\"182.7\" y1=\"160.0\" x2=\"182.7\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"182.7\" y=\"177.5\" text-anchor=\"middle\">2</text><line class=\"fg-ax\" x1=\"252.0\" y1=\"160.0\" x2=\"252.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"252.0\" y=\"177.5\" text-anchor=\"middle\">3</text><line class=\"fg-ax\" x1=\"321.3\" y1=\"160.0\" x2=\"321.3\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"321.3\" y=\"177.5\" text-anchor=\"middle\">4</text><line class=\"fg-ax\" x1=\"390.7\" y1=\"160.0\" x2=\"390.7\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"390.7\" y=\"177.5\" text-anchor=\"middle\">5</text><line class=\"fg-ax\" x1=\"460.0\" y1=\"160.0\" x2=\"460.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"460.0\" y=\"177.5\" text-anchor=\"middle\">6</text><text class=\"fg-tick\" x=\"38.0\" y=\"312.0\" text-anchor=\"end\">−6</text><text class=\"fg-tick\" x=\"38.0\" y=\"263.7\" text-anchor=\"end\">−4</text><text class=\"fg-tick\" x=\"38.0\" y=\"215.3\" text-anchor=\"end\">−2</text><text class=\"fg-tick\" x=\"38.0\" y=\"167.0\" text-anchor=\"end\">0</text><text class=\"fg-tick\" x=\"38.0\" y=\"118.7\" text-anchor=\"end\">2</text><text class=\"fg-tick\" x=\"38.0\" y=\"70.3\" text-anchor=\"end\">4</text><text class=\"fg-tick\" x=\"38.0\" y=\"22.0\" text-anchor=\"end\">6</text><path class=\"fg-ca\" d=\"M 44.0 42.2 L 45.0 42.7 L 46.0 43.4 L 47.0 44.1 L 48.0 45.0 L 49.0 45.9 L 49.9 47.0 L 50.9 48.1 L 51.9 49.3 L 52.9 50.6 L 53.9 51.9 L 54.9 53.4 L 55.9 54.9 L 56.9 56.5 L 57.9 58.2 L 58.9 59.9 L 59.8 61.8 L 60.8 63.7 L 61.8 65.6 L 62.8 67.6 L 63.8 69.7 L 64.8 71.9 L 65.8 74.1 L 66.8 76.3 L 67.8 78.6 L 68.8 81.0 L 69.8 83.4 L 70.7 85.8 L 71.7 88.3 L 72.7 90.9 L 73.7 93.4 L 74.7 96.1 L 75.7 98.7 L 76.7 101.4 L 77.7 104.1 L 78.7 106.8 L 79.7 109.6 L 80.6 112.3 L 81.6 115.1 L 82.6 117.9 L 83.6 120.8 L 84.6 123.6 L 85.6 126.4 L 86.6 129.3 L 87.6 132.1 L 88.6 135.0 L 89.6 137.8 L 90.6 140.7 L 91.5 143.5 L 92.5 146.4 L 93.5 149.2 L 94.5 152.0 L 95.5 154.8 L 96.5 157.6 L 97.5 160.3 L 98.5 163.1 L 99.5 165.8 L 100.5 168.5 L 101.4 171.1 L 102.4 173.8 L 103.4 176.4 L 104.4 178.9 L 105.4 181.5 L 106.4 184.0 L 107.4 186.4 L 108.4 188.8 L 109.4 191.2 L 110.4 193.5 L 111.4 195.8 L 112.3 198.1 L 113.3 200.3 L 114.3 202.4 L 115.3 204.5 L 116.3 206.5 L 117.3 208.5 L 118.3 210.4 L 119.3 212.3 L 120.3 214.1 L 121.3 215.9 L 122.2 217.6 L 123.2 219.2 L 124.2 220.8 L 125.2 222.3 L 126.2 223.8 L 127.2 225.2 L 128.2 226.5 L 129.2 227.8 L 130.2 229.0 L 131.2 230.1 L 132.2 231.2 L 133.1 232.2 L 134.1 233.1 L 135.1 234.0 L 136.1 234.8 L 137.1 235.5 L 138.1 236.2 L 139.1 236.8 L 140.1 237.3 L 141.1 237.8 L 142.1 238.2 L 143.0 238.6 L 144.0 238.8 L 145.0 239.0 L 146.0 239.2 L 147.0 239.3 L 148.0 239.3 L 149.0 239.2 L 150.0 239.1 L 151.0 238.9 L 152.0 238.7 L 153.0 238.4 L 153.9 238.1 L 154.9 237.6 L 155.9 237.2 L 156.9 236.6 L 157.9 236.0 L 158.9 235.4 L 159.9 234.7 L 160.9 234.0 L 161.9 233.2 L 162.9 232.3 L 163.8 231.4 L 164.8 230.4 L 165.8 229.4 L 166.8 228.4 L 167.8 227.3 L 168.8 226.1 L 169.8 225.0 L 170.8 223.7 L 171.8 222.5 L 172.8 221.2 L 173.8 219.8 L 174.7 218.5 L 175.7 217.1 L 176.7 215.6 L 177.7 214.1 L 178.7 212.6 L 179.7 211.1 L 180.7 209.5 L 181.7 208.0 L 182.7 206.3 L 183.7 204.7 L 184.6 203.1 L 185.6 201.4 L 186.6 199.7 L 187.6 198.0 L 188.6 196.3 L 189.6 194.6 L 190.6 192.8 L 191.6 191.1 L 192.6 189.3 L 193.6 187.5 L 194.6 185.8 L 195.5 184.0 L 196.5 182.2 L 197.5 180.4 L 198.5 178.6 L 199.5 176.9 L 200.5 175.1 L 201.5 173.3 L 202.5 171.6 L 203.5 169.8 L 204.5 168.1 L 205.4 166.3 L 206.4 164.6 L 207.4 162.9 L 208.4 161.2 L 209.4 159.5 L 210.4 157.9 L 211.4 156.2 L 212.4 154.6 L 213.4 153.0 L 214.4 151.4 L 215.4 149.8 L 216.3 148.3 L 217.3 146.8 L 218.3 145.3 L 219.3 143.9 L 220.3 142.4 L 221.3 141.1 L 222.3 139.7 L 223.3 138.4 L 224.3 137.0 L 225.3 135.8 L 226.2 134.5 L 227.2 133.3 L 228.2 132.2 L 229.2 131.0 L 230.2 129.9 L 231.2 128.9 L 232.2 127.9 L 233.2 126.9 L 234.2 125.9 L 235.2 125.0 L 236.2 124.2 L 237.1 123.3 L 238.1 122.5 L 239.1 121.8 L 240.1 121.1 L 241.1 120.4 L 242.1 119.8 L 243.1 119.2 L 244.1 118.7 L 245.1 118.2 L 246.1 117.7 L 247.0 117.3 L 248.0 116.9 L 249.0 116.6 L 250.0 116.3 L 251.0 116.0 L 252.0 115.8 L 253.0 115.7 L 254.0 115.5 L 255.0 115.4 L 256.0 115.4 L 257.0 115.4 L 257.9 115.4 L 258.9 115.5 L 259.9 115.6 L 260.9 115.7 L 261.9 115.9 L 262.9 116.2 L 263.9 116.4 L 264.9 116.7 L 265.9 117.0 L 266.9 117.4 L 267.8 117.8 L 268.8 118.3 L 269.8 118.7 L 270.8 119.2 L 271.8 119.8 L 272.8 120.3 L 273.8 120.9 L 274.8 121.6 L 275.8 122.2 L 276.8 122.9 L 277.8 123.6 L 278.7 124.4 L 279.7 125.1 L 280.7 125.9 L 281.7 126.7 L 282.7 127.6 L 283.7 128.4 L 284.7 129.3 L 285.7 130.2 L 286.7 131.1 L 287.7 132.1 L 288.6 133.0 L 289.6 134.0 L 290.6 135.0 L 291.6 136.0 L 292.6 137.0 L 293.6 138.0 L 294.6 139.1 L 295.6 140.1 L 296.6 141.2 L 297.6 142.3 L 298.6 143.4 L 299.5 144.4 L 300.5 145.5 L 301.5 146.6 L 302.5 147.7 L 303.5 148.8 L 304.5 150.0 L 305.5 151.1 L 306.5 152.2 L 307.5 153.3 L 308.5 154.4 L 309.4 155.5 L 310.4 156.6 L 311.4 157.7 L 312.4 158.8 L 313.4 159.9 L 314.4 161.0 L 315.4 162.1 L 316.4 163.1 L 317.4 164.2 L 318.4 165.2 L 319.4 166.3 L 320.3 167.3 L 321.3 168.3 L 322.3 169.3 L 323.3 170.3 L 324.3 171.3 L 325.3 172.2 L 326.3 173.1 L 327.3 174.1 L 328.3 175.0 L 329.3 175.9 L 330.2 176.7 L 331.2 177.6 L 332.2 178.4 L 333.2 179.2 L 334.2 180.0 L 335.2 180.8 L 336.2 181.5 L 337.2 182.3 L 338.2 183.0 L 339.2 183.7 L 340.2 184.3 L 341.1 185.0 L 342.1 185.6 L 343.1 186.2 L 344.1 186.7 L 345.1 187.3 L 346.1 187.8 L 347.1 188.3 L 348.1 188.7 L 349.1 189.2 L 350.1 189.6 L 351.0 190.0 L 352.0 190.3 L 353.0 190.7 L 354.0 191.0 L 355.0 191.3 L 356.0 191.5 L 357.0 191.8 L 358.0 192.0 L 359.0 192.2 L 360.0 192.3 L 361.0 192.5 L 361.9 192.6 L 362.9 192.6 L 363.9 192.7 L 364.9 192.7 L 365.9 192.7 L 366.9 192.7 L 367.9 192.7 L 368.9 192.6 L 369.9 192.5 L 370.9 192.4 L 371.8 192.2 L 372.8 192.1 L 373.8 191.9 L 374.8 191.7 L 375.8 191.4 L 376.8 191.2 L 377.8 190.9 L 378.8 190.6 L 379.8 190.3 L 380.8 190.0 L 381.8 189.6 L 382.7 189.2 L 383.7 188.8 L 384.7 188.4 L 385.7 188.0 L 386.7 187.6 L 387.7 187.1 L 388.7 186.6 L 389.7 186.1 L 390.7 185.6 L 391.7 185.1 L 392.6 184.6 L 393.6 184.0 L 394.6 183.4 L 395.6 182.9 L 396.6 182.3 L 397.6 181.7 L 398.6 181.1 L 399.6 180.5 L 400.6 179.8 L 401.6 179.2 L 402.6 178.6 L 403.5 177.9 L 404.5 177.2 L 405.5 176.6 L 406.5 175.9 L 407.5 175.2 L 408.5 174.6 L 409.5 173.9 L 410.5 173.2 L 411.5 172.5 L 412.5 171.8 L 413.4 171.1 L 414.4 170.4 L 415.4 169.7 L 416.4 169.0 L 417.4 168.3 L 418.4 167.6 L 419.4 167.0 L 420.4 166.3 L 421.4 165.6 L 422.4 164.9 L 423.4 164.2 L 424.3 163.6 L 425.3 162.9 L 426.3 162.2 L 427.3 161.6 L 428.3 160.9 L 429.3 160.3 L 430.3 159.7 L 431.3 159.0 L 432.3 158.4 L 433.3 157.8 L 434.2 157.2 L 435.2 156.6 L 436.2 156.1 L 437.2 155.5 L 438.2 154.9 L 439.2 154.4 L 440.2 153.9 L 441.2 153.4 L 442.2 152.8 L 443.2 152.3 L 444.2 151.9 L 445.1 151.4 L 446.1 150.9 L 447.1 150.5 L 448.1 150.1 L 449.1 149.7 L 450.1 149.3 L 451.1 148.9 L 452.1 148.5 L 453.1 148.2 L 454.1 147.8 L 455.0 147.5 L 456.0 147.2 L 457.0 146.9 L 458.0 146.6 L 459.0 146.4 L 460.0 146.1\" clip-path=\"url(#fg12-c)\"/><path class=\"fg-cb\" d=\"M 44.0 42.2 L 45.0 42.2 L 46.0 42.4 L 47.0 42.6 L 48.0 42.9 L 49.0 43.3 L 49.9 43.8 L 50.9 44.3 L 51.9 44.9 L 52.9 45.5 L 53.9 46.3 L 54.9 47.0 L 55.9 47.8 L 56.9 48.7 L 57.9 49.6 L 58.9 50.5 L 59.8 51.5 L 60.8 52.5 L 61.8 53.6 L 62.8 54.7 L 63.8 55.8 L 64.8 56.9 L 65.8 58.0 L 66.8 59.2 L 67.8 60.4 L 68.8 61.6 L 69.8 62.8 L 70.7 64.0 L 71.7 65.3 L 72.7 66.5 L 73.7 67.8 L 74.7 69.0 L 75.7 70.3 L 76.7 71.6 L 77.7 72.8 L 78.7 74.1 L 79.7 75.4 L 80.6 76.6 L 81.6 77.9 L 82.6 79.2 L 83.6 80.4 L 84.6 81.7 L 85.6 82.9 L 86.6 84.2 L 87.6 85.4 L 88.6 86.6 L 89.6 87.9 L 90.6 89.1 L 91.5 90.3 L 92.5 91.5 L 93.5 92.7 L 94.5 93.9 L 95.5 95.0 L 96.5 96.2 L 97.5 97.3 L 98.5 98.4 L 99.5 99.6 L 100.5 100.7 L 101.4 101.8 L 102.4 102.9 L 103.4 103.9 L 104.4 105.0 L 105.4 106.0 L 106.4 107.1 L 107.4 108.1 L 108.4 109.1 L 109.4 110.1 L 110.4 111.1 L 111.4 112.0 L 112.3 113.0 L 113.3 113.9 L 114.3 114.9 L 115.3 115.8 L 116.3 116.7 L 117.3 117.6 L 118.3 118.4 L 119.3 119.3 L 120.3 120.2 L 121.3 121.0 L 122.2 121.8 L 123.2 122.6 L 124.2 123.4 L 125.2 124.2 L 126.2 125.0 L 127.2 125.7 L 128.2 126.5 L 129.2 127.2 L 130.2 127.9 L 131.2 128.6 L 132.2 129.3 L 133.1 130.0 L 134.1 130.7 L 135.1 131.4 L 136.1 132.0 L 137.1 132.6 L 138.1 133.3 L 139.1 133.9 L 140.1 134.5 L 141.1 135.1 L 142.1 135.7 L 143.0 136.2 L 144.0 136.8 L 145.0 137.3 L 146.0 137.9 L 147.0 138.4 L 148.0 138.9 L 149.0 139.4 L 150.0 139.9 L 151.0 140.4 L 152.0 140.9 L 153.0 141.4 L 153.9 141.9 L 154.9 142.3 L 155.9 142.8 L 156.9 143.2 L 157.9 143.6 L 158.9 144.0 L 159.9 144.5 L 160.9 144.9 L 161.9 145.3 L 162.9 145.6 L 163.8 146.0 L 164.8 146.4 L 165.8 146.8 L 166.8 147.1 L 167.8 147.5 L 168.8 147.8 L 169.8 148.1 L 170.8 148.5 L 171.8 148.8 L 172.8 149.1 L 173.8 149.4 L 174.7 149.7 L 175.7 150.0 L 176.7 150.3 L 177.7 150.6 L 178.7 150.9 L 179.7 151.2 L 180.7 151.4 L 181.7 151.7 L 182.7 151.9 L 183.7 152.2 L 184.6 152.4 L 185.6 152.7 L 186.6 152.9 L 187.6 153.1 L 188.6 153.4 L 189.6 153.6 L 190.6 153.8 L 191.6 154.0 L 192.6 154.2 L 193.6 154.4 L 194.6 154.6 L 195.5 154.8 L 196.5 155.0 L 197.5 155.2 L 198.5 155.4 L 199.5 155.5 L 200.5 155.7 L 201.5 155.9 L 202.5 156.0 L 203.5 156.2 L 204.5 156.4 L 205.4 156.5 L 206.4 156.7 L 207.4 156.8 L 208.4 157.0 L 209.4 157.1 L 210.4 157.2 L 211.4 157.4 L 212.4 157.5 L 213.4 157.6 L 214.4 157.8 L 215.4 157.9 L 216.3 158.0 L 217.3 158.1 L 218.3 158.2 L 219.3 158.3 L 220.3 158.5 L 221.3 158.6 L 222.3 158.7 L 223.3 158.8 L 224.3 158.9 L 225.3 159.0 L 226.2 159.1 L 227.2 159.2 L 228.2 159.2 L 229.2 159.3 L 230.2 159.4 L 231.2 159.5 L 232.2 159.6 L 233.2 159.7 L 234.2 159.8 L 235.2 159.8 L 236.2 159.9 L 237.1 160.0 L 238.1 160.1 L 239.1 160.1 L 240.1 160.2 L 241.1 160.3 L 242.1 160.3 L 243.1 160.4 L 244.1 160.5 L 245.1 160.5 L 246.1 160.6 L 247.0 160.6 L 248.0 160.7 L 249.0 160.7 L 250.0 160.8 L 251.0 160.9 L 252.0 160.9 L 253.0 161.0 L 254.0 161.0 L 255.0 161.1 L 256.0 161.1 L 257.0 161.1 L 257.9 161.2 L 258.9 161.2 L 259.9 161.3 L 260.9 161.3 L 261.9 161.4 L 262.9 161.4 L 263.9 161.4 L 264.9 161.5 L 265.9 161.5 L 266.9 161.6 L 267.8 161.6 L 268.8 161.6 L 269.8 161.7 L 270.8 161.7 L 271.8 161.7 L 272.8 161.8 L 273.8 161.8 L 274.8 161.8 L 275.8 161.8 L 276.8 161.9 L 277.8 161.9 L 278.7 161.9 L 279.7 162.0 L 280.7 162.0 L 281.7 162.0 L 282.7 162.0 L 283.7 162.0 L 284.7 162.1 L 285.7 162.1 L 286.7 162.1 L 287.7 162.1 L 288.6 162.2 L 289.6 162.2 L 290.6 162.2 L 291.6 162.2 L 292.6 162.2 L 293.6 162.3 L 294.6 162.3 L 295.6 162.3 L 296.6 162.3 L 297.6 162.3 L 298.6 162.3 L 299.5 162.4 L 300.5 162.4 L 301.5 162.4 L 302.5 162.4 L 303.5 162.4 L 304.5 162.4 L 305.5 162.5 L 306.5 162.5 L 307.5 162.5 L 308.5 162.5 L 309.4 162.5 L 310.4 162.5 L 311.4 162.5 L 312.4 162.5 L 313.4 162.6 L 314.4 162.6 L 315.4 162.6 L 316.4 162.6 L 317.4 162.6 L 318.4 162.6 L 319.4 162.6 L 320.3 162.6 L 321.3 162.6 L 322.3 162.6 L 323.3 162.7 L 324.3 162.7 L 325.3 162.7 L 326.3 162.7 L 327.3 162.7 L 328.3 162.7 L 329.3 162.7 L 330.2 162.7 L 331.2 162.7 L 332.2 162.7 L 333.2 162.7 L 334.2 162.7 L 335.2 162.7 L 336.2 162.8 L 337.2 162.8 L 338.2 162.8 L 339.2 162.8 L 340.2 162.8 L 341.1 162.8 L 342.1 162.8 L 343.1 162.8 L 344.1 162.8 L 345.1 162.8 L 346.1 162.8 L 347.1 162.8 L 348.1 162.8 L 349.1 162.8 L 350.1 162.8 L 351.0 162.8 L 352.0 162.8 L 353.0 162.8 L 354.0 162.8 L 355.0 162.8 L 356.0 162.9 L 357.0 162.9 L 358.0 162.9 L 359.0 162.9 L 360.0 162.9 L 361.0 162.9 L 361.9 162.9 L 362.9 162.9 L 363.9 162.9 L 364.9 162.9 L 365.9 162.9 L 366.9 162.9 L 367.9 162.9 L 368.9 162.9 L 369.9 162.9 L 370.9 162.9 L 371.8 162.9 L 372.8 162.9 L 373.8 162.9 L 374.8 162.9 L 375.8 162.9 L 376.8 162.9 L 377.8 162.9 L 378.8 162.9 L 379.8 162.9 L 380.8 162.9 L 381.8 162.9 L 382.7 162.9 L 383.7 162.9 L 384.7 162.9 L 385.7 162.9 L 386.7 162.9 L 387.7 162.9 L 388.7 162.9 L 389.7 162.9 L 390.7 162.9 L 391.7 162.9 L 392.6 162.9 L 393.6 162.9 L 394.6 162.9 L 395.6 162.9 L 396.6 162.9 L 397.6 162.9 L 398.6 163.0 L 399.6 163.0 L 400.6 163.0 L 401.6 163.0 L 402.6 163.0 L 403.5 163.0 L 404.5 163.0 L 405.5 163.0 L 406.5 163.0 L 407.5 163.0 L 408.5 163.0 L 409.5 163.0 L 410.5 163.0 L 411.5 163.0 L 412.5 163.0 L 413.4 163.0 L 414.4 163.0 L 415.4 163.0 L 416.4 163.0 L 417.4 163.0 L 418.4 163.0 L 419.4 163.0 L 420.4 163.0 L 421.4 163.0 L 422.4 163.0 L 423.4 163.0 L 424.3 163.0 L 425.3 163.0 L 426.3 163.0 L 427.3 163.0 L 428.3 163.0 L 429.3 163.0 L 430.3 163.0 L 431.3 163.0 L 432.3 163.0 L 433.3 163.0 L 434.2 163.0 L 435.2 163.0 L 436.2 163.0 L 437.2 163.0 L 438.2 163.0 L 439.2 163.0 L 440.2 163.0 L 441.2 163.0 L 442.2 163.0 L 443.2 163.0 L 444.2 163.0 L 445.1 163.0 L 446.1 163.0 L 447.1 163.0 L 448.1 163.0 L 449.1 163.0 L 450.1 163.0 L 451.1 163.0 L 452.1 163.0 L 453.1 163.0 L 454.1 163.0 L 455.0 163.0 L 456.0 163.0 L 457.0 163.0 L 458.0 163.0 L 459.0 163.0 L 460.0 163.0\" clip-path=\"url(#fg12-c)\"/></svg>",
     "caption": "Les trois regimes du circuit RLC serie : pseudo-periodique (oscillation amortie), critique (retour rapide sans oscillation) et aperiodique (decroissance lente)."
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "Le regime pseudo-periodique donne des oscillations amorties ; le regime critique est le plus rapide sans oscillation.",
     "title": "Astuce"
    },
    {
     "t": "video",
     "title": "Etude théorique - La non conservation d'énergie 2.webm",
     "file": "Physique\\Circuit RLC Serie - Les Oscillations libres amorties\\Etude théorique - La non conservation d'énergie 2.webm"
    },
    {
     "t": "video",
     "title": "Etude théorique - La non conservation d'énergie.webm",
     "file": "Physique\\Circuit RLC Serie - Les Oscillations libres amorties\\Etude théorique - La non conservation d'énergie.webm"
    },
    {
     "t": "h",
     "html": "6. Energie dans le circuit RLC"
    },
    {
     "t": "p",
     "html": "L'energie totale du circuit se transforme entre electrique (condensateur) et magnetique (bobine), et se dissipe dans R."
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">E<sub>total</sub> = <span class=\"frac\"><span>q<sup>2</sup></span><span>2 C</span></span> + <span class=\"frac\"><span>1</span><span>2</span></span> L i<sup>2</sup></span></div>"
    },
    {
     "t": "p",
     "html": "En l'absence de R, l'energie totale est conservee. Avec R, elle decroit exponentiellement."
    },
    {
     "t": "h",
     "html": "7. Methode pour un exercice type BAC"
    },
    {
     "t": "ol",
     "items": [
      "Identifier R, L, C et la condition initiale.",
      "Calculer la resistance critique R<sub>c</sub> = 2√(L/C).",
      "Determiner le regime (periodique, pseudo-periodique, aperiodique).",
      "Calculer la pseudo-periode T si le regime est oscillant.",
      "Tracer q(t) en respectant le regime et l'amortissement."
     ]
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Pour un exercice type BAC : etablis l'equation differentielle, calcule R<sub>c</sub>, determine le regime, calcule T et trace q(t). N'oublie pas de justifier le regime par la comparaison R et R<sub>c</sub>.",
     "title": "Le conseil BAC"
    }
   ],
   "exercises": [
    {
     "title": "Resistance critique",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Un circuit RLC a L = 0,1 H et C = 10 μF. Calculer la resistance critique R<sub>c</sub>."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "R<sub>c</sub> = 2√(L/C) = 2√(0,1 / 10×10⁻⁶) = 2√(10 000) = 2 × 100 = 200 Ω."
       }
      ]
     },
     "id": "05-ex1"
    },
    {
     "title": "Pseudo-periode",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Un circuit RLC pseudo-periodique a L = 0,05 H, C = 2 μF, R = 10 Ω. Calculer la pseudo-periode T."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "ω0 = 1/√(LC) = 1/√(0,05 × 2×10⁻⁶) = 1/√(10⁻⁷) ≈ 3162 rad/s. R/(2L) = 10/0,1 = 100. T = 2π / √(ω0² - (R/(2L))²) ≈ 2π / √(10⁷ - 10⁴) ≈ 2π/3160 ≈ 0,00199 s = 1,99 ms."
       }
      ]
     },
     "id": "05-ex2"
    },
    {
     "title": "Determination du regime",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Un circuit RLC a L = 0,2 H, C = 5 μF, R = 300 Ω. Determiner le regime et la pseudo-periode si applicable."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "R<sub>c</sub> = 2√(0,2/5×10⁻⁶) = 2√(40 000) = 2 × 200 = 400 Ω. R = 300 < 400 : regime pseudo-periodique. T = 2π / √(1/(0,2×5×10⁻⁶) - (300/(0,4))²) = 2π / √(10⁶ - 562 500) = 2π / 661,4 ≈ 0,0095 s = 9,5 ms."
       }
      ]
     },
     "id": "05-ex3"
    },
    {
     "title": "Energie",
     "level": "Difficile",
     "statement": [
      {
       "t": "p",
       "html": "Un condensateur C = 10 μF charge a 12 V se decharge dans une bobine L = 0,1 H (R = 0). Calculer l'energie totale et le courant maximal."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "E<sub>total</sub> = Q²/(2C) = (C U)²/(2C) = ½ C U² = ½ × 10×10⁻⁶ × 144 = 7,2×10⁻⁴ J. En regime periodique, cette energie se transforme en energie magnetique maximale : ½ L I<sub>m</sub>² = E<sub>total</sub> ⇒ I<sub>m</sub> = √(2 E<sub>total</sub> / L) = √(1,44×10⁻³ / 0,1) = √(0,0144) = 0,12 A."
       }
      ]
     },
     "id": "05-ex4"
    }
   ],
   "quiz": [
    {
     "q": "L'equation differentielle d'un circuit RLC serie est :",
     "options": [
      "L q'' + R q' + q/C = 0",
      "L q'' + q/C = 0",
      "R q' + q/C = 0",
      "L q'' + R q' = 0"
     ],
     "a": 0,
     "why": "L q'' + R q' + q/C = 0 : equation du second ordre avec amortissement."
    },
    {
     "q": "La resistance critique d'un circuit RLC est :",
     "options": [
      "R<sub>c</sub> = √(L/C)",
      "R<sub>c</sub> = 2√(L/C)",
      "R<sub>c</sub> = L/C",
      "R<sub>c</sub> = 2 L C"
     ],
     "a": 1,
     "why": "R<sub>c</sub> = 2√(L/C). Si R < R<sub>c</sub> : pseudo-periodique ; si R ≥ R<sub>c</sub> : aperiodique."
    },
    {
     "q": "Le regime pseudo-periodique se produit lorsque :",
     "options": [
      "R = 0",
      "R < 2√(L/C)",
      "R > 2√(L/C)",
      "R = 2√(L/C)"
     ],
     "a": 1,
     "why": "R < R<sub>c</sub> : oscillations amorties (pseudo-periodique)."
    },
    {
     "q": "La pseudo-periode d'un circuit RLC pseudo-periodique est :",
     "options": [
      "T = 2π√(LC)",
      "T = 2π / √(1/(LC) - (R/(2L))²)",
      "T = 2π R / L",
      "T = 2π L / R"
     ],
     "a": 1,
     "why": "T = 2π / √(1/(LC) - (R/(2L))²)."
    },
    {
     "q": "En regime periodique (R = 0), l'energie du circuit RLC :",
     "options": [
      "se dissipe dans R",
      "se conserve (transformations E<sub>elec</sub> ↔ E<sub>mag</sub>)",
      "augmente",
      "s'annule"
     ],
     "a": 1,
     "why": "Sans resistance, l'energie totale est conservee : elle oscille entre le condensateur et la bobine."
    }
   ],
   "bac": [
    {
     "title": "Etude d'un circuit RLC serie (ecrit)",
     "points": "7 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice d'entraînement redige pour ce site, au format de l'epreuve ecrite Sciences physiques (section SI).</i>"
      },
      {
       "t": "p",
       "html": "Un circuit RLC serie a L = 0,1 H, C = 10 μF, R = 50 Ω. Le condensateur est charge sous 12 V puis decharge dans le circuit."
      },
      {
       "t": "ol",
       "items": [
        "Etablir l'equation differentielle verifiee par q(t). (1,5 pt)",
        "Calculer la resistance critique R<sub>c</sub> et determiner le regime. (1,5 pt)",
        "Calculer la pseudo-periode T. (1,5 pt)",
        "Donner l'expression de q(t) (amplitude Q<sub>m</sub> = C U). (1,5 pt)",
        "Tracer l'allure de q(t). (1 pt)"
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "1) Equation differentielle"
      },
      {
       "t": "html",
       "html": "<div class=\"mathblock\"><span class=\"mth\">L <span class=\"frac\"><span>d<sup>2</sup> q</span><span>dt<sup>2</sup></span></span> + R <span class=\"frac\"><span>dq</span><span>dt</span></span> + <span class=\"frac\"><span>q</span><span>C</span></span> = 0</span></div>"
      },
      {
       "t": "p",
       "html": "Soit 0,1 q'' + 50 q' + q/(10×10⁻⁶) = 0."
      },
      {
       "t": "h3",
       "html": "2) Regime"
      },
      {
       "t": "p",
       "html": "R<sub>c</sub> = 2√(L/C) = 2√(0,1/10×10⁻⁶) = 2√(10 000) = 200 Ω."
      },
      {
       "t": "p",
       "html": "R = 50 Ω < R<sub>c</sub> = 200 Ω : regime pseudo-periodique."
      },
      {
       "t": "h3",
       "html": "3) Pseudo-periode"
      },
      {
       "t": "html",
       "html": "<div class=\"mathblock\"><span class=\"mth\">T = <span class=\"frac\"><span>2π</span><span>√(1/(LC) - (R/(2L))²)</span></span></span></div>"
      },
      {
       "t": "p",
       "html": "1/(LC) = 1/(0,1×10×10⁻⁶) = 10⁶. (R/(2L))² = (50/0,2)² = 250² = 62 500."
      },
      {
       "t": "p",
       "html": "T = 2π / √(10⁶ - 62 500) = 2π / √937 500 ≈ 2π / 968,2 ≈ 0,00649 s = 6,49 ms."
      },
      {
       "t": "h3",
       "html": "4) Expression de q(t)"
      },
      {
       "t": "p",
       "html": "Q<sub>m</sub> = C U = 10×10⁻⁶ × 12 = 1,2×10⁻⁴ C."
      },
      {
       "t": "html",
       "html": "<div class=\"mathblock\"><span class=\"mth\">q(t) = Q<sub>m</sub> e<sup>&minus;R t/(2L)</sup> cos(ω t) = 1,2×10⁻⁴ e<sup>&minus;250 t</sup> cos(968 t)  (C)</span></div>"
      },
      {
       "t": "h3",
       "html": "5) Allure"
      },
      {
       "t": "p",
       "html": "Oscillation amortie : amplitude decroissante selon l'enveloppe e<sup>&minus;250 t</sup>, pseudo-periode T ≈ 6,5 ms."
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
         "1) Equation differentielle",
         "1,5 pt"
        ],
        [
         "2) R<sub>c</sub> et regime",
         "1,5 pt"
        ],
        [
         "3) Pseudo-periode T",
         "1,5 pt"
        ],
        [
         "4) Expression de q(t)",
         "1,5 pt"
        ],
        [
         "5) Allure de q(t)",
         "1 pt"
        ]
       ]
      }
     ]
    },
    {
     "title": "Exercice pratique — Observation des regimes RLC (pratique)",
     "points": "4 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice pratique : manipulation de laboratoire.</i>"
      },
      {
       "t": "p",
       "html": "On dispose d'un circuit RLC, d'un oscilloscope et d'un generateur."
      },
      {
       "t": "ol",
       "items": [
        "Regler R pour obtenir un regime pseudo-periodique et mesurer T.",
        "Augmenter R jusqu'au regime critique et observer la disparition des oscillations.",
        "Comparer la pseudo-periode mesuree avec la valeur calculee."
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "Correction"
      },
      {
       "t": "p",
       "html": "En regime pseudo-periodique, l'oscillogramme montre des oscillations amorties."
      },
      {
       "t": "p",
       "html": "La pseudo-periode mesuree est coherente avec T calcule a partir de L, C et R."
      },
      {
       "t": "p",
       "html": "Au regime critique, l'oscillogramme montre un retour monotone le plus rapide sans oscillation."
      }
     ]
    }
   ],
   "id": "05"
  },
  {
   "num": 6,
   "title": "Circuit LC serie (oscillations libres non amorties)",
   "subtitle": "Échange d'énergie entre condensateur et bobine, équation différentielle, solution sinusoïdale, période propre T0, fréquence propre, énergie totale constante.",
   "tags": [
    "LC",
    "oscillations libres",
    "non amorties",
    "période propre",
    "fréquence propre",
    "énergie",
    "condensateur",
    "bobine"
   ],
   "videos": [
    {
     "title": "Etude expérimentale.webm",
     "file": "Physique\\Circuit LC Serie - Les Oscillations libres non amorties\\Etude expérimentale.webm"
    },
    {
     "title": "Etude Théorique - Equation différentielle.webm",
     "file": "Physique\\Circuit LC Serie - Les Oscillations libres non amorties\\Etude Théorique - Equation différentielle.webm"
    },
    {
     "title": "Etude Théorique - La Conservation d'Energie.webm",
     "file": "Physique\\Circuit LC Serie - Les Oscillations libres non amorties\\Etude Théorique - La Conservation d'Energie.webm"
    },
    {
     "title": "Introduction - Le circuit LC.webm",
     "file": "Physique\\Circuit LC Serie - Les Oscillations libres non amorties\\Introduction - Le circuit LC.webm"
    }
   ],
   "summary": [
    {
     "t": "note",
     "kind": "info",
     "html": "<b>Circuit LC série</b> : inductance L et condensateur C en série, sans résistance. Le condensateur, chargé initialement, se décharge dans la bobine.",
     "title": "Définition"
    },
    {
     "t": "p",
     "html": "La charge q(t) du condensateur vérifie une équation différentielle du second ordre. La solution est une oscillation sinusoïdale non amortie."
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">L <span class=\"frac\"><span>d² q</span><span>dt²</span></span> + <span class=\"frac\"><span>q</span><span>C</span></span> = 0</span></div>"
    },
    {
     "t": "ul",
     "items": [
      "Période propre : T₀ = 2π√(LC).",
      "Fréquence propre : f₀ = 1/T₀ = 1/(2π√(LC)).",
      "Pulsation propre : ω₀ = 2π/T₀ = 1/√(LC).",
      "Énergie totale constante : E<sub>total</sub> = q²/(2C) + ½ L i².",
      "L'énergie oscille entre électrique (condensateur) et magnétique (bobine)."
     ]
    },
    {
     "t": "table",
     "head": [
      "Grandeur",
      "Expression",
      "Unité"
     ],
     "rows": [
      [
       "Période propre T₀",
       "2π√(LC)",
       "s"
      ],
      [
       "Fréquence propre f₀",
       "1/(2π√(LC))",
       "Hz"
      ],
      [
       "Pulsation propre ω₀",
       "1/√(LC)",
       "rad/s"
      ],
      [
       "Énergie totale E",
       "q²/(2C) + ½ L i²",
       "J"
      ]
     ]
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Schéma d'un circuit LC série : L et C en série.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Circuit LC serie\"><line x1=\"60\" y1=\"100\" x2=\"120\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><path d=\"M120,100 C125,85 135,85 140,100 C145,115 155,115 160,100 C165,85 175,85 180,100 C185,115 195,115 200,100\" fill=\"none\" stroke=\"#7fe3b0\" stroke-width=\"2\"/><text x=\"160\" y=\"70\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">L</text><line x1=\"200\" y1=\"100\" x2=\"260\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><rect x=\"260\" y=\"70\" width=\"8\" height=\"60\" fill=\"#ffd37f\" stroke=\"#ffd37f\" stroke-width=\"1\"/><rect x=\"292\" y=\"70\" width=\"8\" height=\"60\" fill=\"#ffd37f\" stroke=\"#ffd37f\" stroke-width=\"1\"/><text x=\"286\" y=\"60\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">C</text><line x1=\"300\" y1=\"100\" x2=\"360\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><circle cx=\"360\" cy=\"100\" r=\"4\" fill=\"#d8a7ff\"/><circle cx=\"60\" cy=\"100\" r=\"4\" fill=\"#d8a7ff\"/><text x=\"210\" y=\"160\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Circuit LC serie : inductance L et condensateur C en serie.</text><text x=\"210\" y=\"180\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Oscillations libres non amorties de la charge q(t).</text></svg></figcaption></figure>"
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac STI, on demande souvent d'établir l'équation différentielle, de calculer T₀ et f₀, et de tracer q(t) et i(t). Vérifie les unités (μF, mH, ms).",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "video",
     "title": "Etude expérimentale.webm",
     "file": "Physique\\Circuit LC Serie - Les Oscillations libres non amorties\\Etude expérimentale.webm"
    },
    {
     "t": "video",
     "title": "Introduction - Le circuit LC.webm",
     "file": "Physique\\Circuit LC Serie - Les Oscillations libres non amorties\\Introduction - Le circuit LC.webm"
    },
    {
     "t": "video",
     "title": "Etude Théorique - Equation différentielle.webm",
     "file": "Physique\\Circuit LC Serie - Les Oscillations libres non amorties\\Etude Théorique - Equation différentielle.webm"
    },
    {
     "t": "h",
     "html": "1. Mise en équation"
    },
    {
     "t": "p",
     "html": "On charge le condensateur sous E, puis on le décharge dans le circuit LC. La loi des mailles donne :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">u<sub>L</sub> + u<sub>C</sub> = 0</span></div>"
    },
    {
     "t": "p",
     "html": "Avec u<sub>L</sub> = L di/dt et i = dq/dt, on a u<sub>L</sub> = L d²q/dt². On obtient :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">L <span class=\"frac\"><span>d² q</span><span>dt²</span></span> + <span class=\"frac\"><span>q</span><span>C</span></span> = 0</span></div>"
    },
    {
     "t": "p",
     "html": "C'est une équation différentielle linéaire du second ordre sans amortissement."
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "La variable est la charge q(t) du condensateur. Le courant est i(t) = dq/dt.",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "2. Solution sinusoïdale"
    },
    {
     "t": "p",
     "html": "La solution avec la condition initiale q(0) = Q<sub>m</sub> et i(0) = 0 est :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">q(t) = Q<sub>m</sub> cos(ω₀ t)</span></div>"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">i(t) = -Q<sub>m</sub> ω₀ sin(ω₀ t)</span></div>"
    },
    {
     "t": "p",
     "html": "avec ω₀ = 1/√(LC). Les oscillations sont sinusoïdales, non amorties : l'amplitude reste constante."
    },
    {
     "t": "figure",
     "svg": "<svg class=\"fg\" viewBox=\"0 0 480 340\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Oscillations libres non amorties : q(t) = Qm cos(ω₀ t) avec Qm = 5 et ω₀ = 2 rad/s. La période T₀ est marquée.\"><defs><clipPath id=\"fg13-c\"><rect x=\"44\" y=\"18\" width=\"416\" height=\"290\"/></clipPath><pattern id=\"fg13-ha\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(216,167,255,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(216,167,255,.62)\" stroke-width=\"1.5\"/></pattern><pattern id=\"fg13-hb\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(127,227,176,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(127,227,176,.62)\" stroke-width=\"1.5\"/></pattern></defs><line class=\"fg-grid\" x1=\"96.0\" y1=\"18\" x2=\"96.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"148.0\" y1=\"18\" x2=\"148.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"200.0\" y1=\"18\" x2=\"200.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"252.0\" y1=\"18\" x2=\"252.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"304.0\" y1=\"18\" x2=\"304.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"356.0\" y1=\"18\" x2=\"356.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"408.0\" y1=\"18\" x2=\"408.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"44\" y1=\"259.7\" x2=\"460\" y2=\"259.7\"/><line class=\"fg-grid\" x1=\"44\" y1=\"211.3\" x2=\"460\" y2=\"211.3\"/><line class=\"fg-grid\" x1=\"44\" y1=\"163.0\" x2=\"460\" y2=\"163.0\"/><line class=\"fg-grid\" x1=\"44\" y1=\"114.7\" x2=\"460\" y2=\"114.7\"/><line class=\"fg-grid\" x1=\"44\" y1=\"66.3\" x2=\"460\" y2=\"66.3\"/><line class=\"fg-ax\" x1=\"44\" y1=\"163.0\" x2=\"466\" y2=\"163.0\"/><path class=\"fg-axh\" d=\"M 470 163.0 l -7 -3.5 l 0 7 z\"/><text class=\"fg-axl\" x=\"469\" y=\"157.0\" text-anchor=\"start\">x</text><line class=\"fg-ax\" x1=\"44.0\" y1=\"308\" x2=\"44.0\" y2=\"12\"/><path class=\"fg-axh\" d=\"M 44.0 8 l -3.5 7 l 7 0 z\"/><text class=\"fg-axl\" x=\"51.0\" y=\"20\" text-anchor=\"start\">y</text><line class=\"fg-ax\" x1=\"44.0\" y1=\"160.0\" x2=\"44.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"44.0\" y=\"177.5\" text-anchor=\"middle\">0</text><line class=\"fg-ax\" x1=\"96.0\" y1=\"160.0\" x2=\"96.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"96.0\" y=\"177.5\" text-anchor=\"middle\">1</text><line class=\"fg-ax\" x1=\"148.0\" y1=\"160.0\" x2=\"148.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"148.0\" y=\"177.5\" text-anchor=\"middle\">2</text><line class=\"fg-ax\" x1=\"200.0\" y1=\"160.0\" x2=\"200.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"200.0\" y=\"177.5\" text-anchor=\"middle\">3</text><line class=\"fg-ax\" x1=\"252.0\" y1=\"160.0\" x2=\"252.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"252.0\" y=\"177.5\" text-anchor=\"middle\">4</text><line class=\"fg-ax\" x1=\"304.0\" y1=\"160.0\" x2=\"304.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"304.0\" y=\"177.5\" text-anchor=\"middle\">5</text><line class=\"fg-ax\" x1=\"356.0\" y1=\"160.0\" x2=\"356.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"356.0\" y=\"177.5\" text-anchor=\"middle\">6</text><line class=\"fg-ax\" x1=\"408.0\" y1=\"160.0\" x2=\"408.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"408.0\" y=\"177.5\" text-anchor=\"middle\">7</text><line class=\"fg-ax\" x1=\"460.0\" y1=\"160.0\" x2=\"460.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"460.0\" y=\"177.5\" text-anchor=\"middle\">8</text><text class=\"fg-tick\" x=\"38.0\" y=\"312.0\" text-anchor=\"end\">−6</text><text class=\"fg-tick\" x=\"38.0\" y=\"263.7\" text-anchor=\"end\">−4</text><text class=\"fg-tick\" x=\"38.0\" y=\"215.3\" text-anchor=\"end\">−2</text><text class=\"fg-tick\" x=\"38.0\" y=\"167.0\" text-anchor=\"end\">0</text><text class=\"fg-tick\" x=\"38.0\" y=\"118.7\" text-anchor=\"end\">2</text><text class=\"fg-tick\" x=\"38.0\" y=\"70.3\" text-anchor=\"end\">4</text><text class=\"fg-tick\" x=\"38.0\" y=\"22.0\" text-anchor=\"end\">6</text><path class=\"fg-ca\" d=\"M 44.0 42.2 L 45.0 42.3 L 46.0 42.5 L 47.0 43.0 L 48.0 43.6 L 49.0 44.4 L 49.9 45.3 L 50.9 46.4 L 51.9 47.7 L 52.9 49.2 L 53.9 50.8 L 54.9 52.6 L 55.9 54.6 L 56.9 56.7 L 57.9 58.9 L 58.9 61.4 L 59.8 63.9 L 60.8 66.6 L 61.8 69.5 L 62.8 72.5 L 63.8 75.6 L 64.8 78.8 L 65.8 82.2 L 66.8 85.7 L 67.8 89.2 L 68.8 92.9 L 69.8 96.7 L 70.7 100.6 L 71.7 104.6 L 72.7 108.7 L 73.7 112.9 L 74.7 117.1 L 75.7 121.4 L 76.7 125.7 L 77.7 130.1 L 78.7 134.6 L 79.7 139.1 L 80.6 143.6 L 81.6 148.2 L 82.6 152.7 L 83.6 157.3 L 84.6 161.9 L 85.6 166.5 L 86.6 171.1 L 87.6 175.7 L 88.6 180.3 L 89.6 184.8 L 90.6 189.3 L 91.5 193.8 L 92.5 198.2 L 93.5 202.6 L 94.5 206.9 L 95.5 211.2 L 96.5 215.4 L 97.5 219.5 L 98.5 223.5 L 99.5 227.4 L 100.5 231.3 L 101.4 235.0 L 102.4 238.7 L 103.4 242.2 L 104.4 245.6 L 105.4 248.9 L 106.4 252.1 L 107.4 255.1 L 108.4 258.1 L 109.4 260.8 L 110.4 263.5 L 111.4 265.9 L 112.3 268.3 L 113.3 270.5 L 114.3 272.5 L 115.3 274.4 L 116.3 276.1 L 117.3 277.6 L 118.3 279.0 L 119.3 280.2 L 120.3 281.2 L 121.3 282.1 L 122.2 282.8 L 123.2 283.3 L 124.2 283.6 L 125.2 283.8 L 126.2 283.8 L 127.2 283.6 L 128.2 283.3 L 129.2 282.7 L 130.2 282.0 L 131.2 281.2 L 132.2 280.1 L 133.1 278.9 L 134.1 277.5 L 135.1 276.0 L 136.1 274.2 L 137.1 272.4 L 138.1 270.3 L 139.1 268.1 L 140.1 265.8 L 141.1 263.3 L 142.1 260.6 L 143.0 257.9 L 144.0 254.9 L 145.0 251.9 L 146.0 248.7 L 147.0 245.4 L 148.0 242.0 L 149.0 238.4 L 150.0 234.8 L 151.0 231.0 L 152.0 227.2 L 153.0 223.2 L 153.9 219.2 L 154.9 215.1 L 155.9 210.9 L 156.9 206.6 L 157.9 202.3 L 158.9 197.9 L 159.9 193.5 L 160.9 189.0 L 161.9 184.5 L 162.9 180.0 L 163.8 175.4 L 164.8 170.8 L 165.8 166.2 L 166.8 161.6 L 167.8 157.0 L 168.8 152.4 L 169.8 147.9 L 170.8 143.3 L 171.8 138.8 L 172.8 134.3 L 173.8 129.8 L 174.7 125.4 L 175.7 121.1 L 176.7 116.8 L 177.7 112.6 L 178.7 108.4 L 179.7 104.4 L 180.7 100.4 L 181.7 96.5 L 182.7 92.7 L 183.7 89.0 L 184.6 85.4 L 185.6 82.0 L 186.6 78.6 L 187.6 75.4 L 188.6 72.3 L 189.6 69.3 L 190.6 66.4 L 191.6 63.8 L 192.6 61.2 L 193.6 58.8 L 194.6 56.5 L 195.5 54.4 L 196.5 52.5 L 197.5 50.7 L 198.5 49.1 L 199.5 47.6 L 200.5 46.4 L 201.5 45.2 L 202.5 44.3 L 203.5 43.5 L 204.5 42.9 L 205.4 42.5 L 206.4 42.2 L 207.4 42.2 L 208.4 42.3 L 209.4 42.5 L 210.4 43.0 L 211.4 43.6 L 212.4 44.4 L 213.4 45.4 L 214.4 46.5 L 215.4 47.8 L 216.3 49.3 L 217.3 50.9 L 218.3 52.7 L 219.3 54.7 L 220.3 56.8 L 221.3 59.1 L 222.3 61.5 L 223.3 64.1 L 224.3 66.8 L 225.3 69.7 L 226.2 72.7 L 227.2 75.8 L 228.2 79.0 L 229.2 82.4 L 230.2 85.9 L 231.2 89.5 L 232.2 93.2 L 233.2 97.0 L 234.2 100.9 L 235.2 104.9 L 236.2 109.0 L 237.1 113.1 L 238.1 117.4 L 239.1 121.7 L 240.1 126.0 L 241.1 130.4 L 242.1 134.9 L 243.1 139.4 L 244.1 143.9 L 245.1 148.5 L 246.1 153.0 L 247.0 157.6 L 248.0 162.2 L 249.0 166.8 L 250.0 171.4 L 251.0 176.0 L 252.0 180.6 L 253.0 185.1 L 254.0 189.6 L 255.0 194.1 L 256.0 198.5 L 257.0 202.9 L 257.9 207.2 L 258.9 211.5 L 259.9 215.6 L 260.9 219.7 L 261.9 223.8 L 262.9 227.7 L 263.9 231.5 L 264.9 235.3 L 265.9 238.9 L 266.9 242.4 L 267.8 245.9 L 268.8 249.1 L 269.8 252.3 L 270.8 255.3 L 271.8 258.2 L 272.8 261.0 L 273.8 263.6 L 274.8 266.1 L 275.8 268.4 L 276.8 270.6 L 277.8 272.6 L 278.7 274.5 L 279.7 276.2 L 280.7 277.7 L 281.7 279.1 L 282.7 280.3 L 283.7 281.3 L 284.7 282.1 L 285.7 282.8 L 286.7 283.3 L 287.7 283.7 L 288.6 283.8 L 289.6 283.8 L 290.6 283.6 L 291.6 283.2 L 292.6 282.7 L 293.6 282.0 L 294.6 281.1 L 295.6 280.0 L 296.6 278.8 L 297.6 277.4 L 298.6 275.8 L 299.5 274.1 L 300.5 272.2 L 301.5 270.2 L 302.5 268.0 L 303.5 265.6 L 304.5 263.1 L 305.5 260.5 L 306.5 257.7 L 307.5 254.7 L 308.5 251.7 L 309.4 248.5 L 310.4 245.2 L 311.4 241.8 L 312.4 238.2 L 313.4 234.5 L 314.4 230.8 L 315.4 226.9 L 316.4 223.0 L 317.4 218.9 L 318.4 214.8 L 319.4 210.6 L 320.3 206.4 L 321.3 202.0 L 322.3 197.6 L 323.3 193.2 L 324.3 188.7 L 325.3 184.2 L 326.3 179.7 L 327.3 175.1 L 328.3 170.5 L 329.3 165.9 L 330.2 161.3 L 331.2 156.7 L 332.2 152.1 L 333.2 147.5 L 334.2 143.0 L 335.2 138.5 L 336.2 134.0 L 337.2 129.5 L 338.2 125.1 L 339.2 120.8 L 340.2 116.5 L 341.1 112.3 L 342.1 108.2 L 343.1 104.1 L 344.1 100.1 L 345.1 96.2 L 346.1 92.5 L 347.1 88.8 L 348.1 85.2 L 349.1 81.7 L 350.1 78.4 L 351.0 75.2 L 352.0 72.1 L 353.0 69.1 L 354.0 66.3 L 355.0 63.6 L 356.0 61.0 L 357.0 58.6 L 358.0 56.4 L 359.0 54.3 L 360.0 52.4 L 361.0 50.6 L 361.9 49.0 L 362.9 47.6 L 363.9 46.3 L 364.9 45.2 L 365.9 44.2 L 366.9 43.5 L 367.9 42.9 L 368.9 42.5 L 369.9 42.2 L 370.9 42.2 L 371.8 42.3 L 372.8 42.6 L 373.8 43.0 L 374.8 43.7 L 375.8 44.5 L 376.8 45.4 L 377.8 46.6 L 378.8 47.9 L 379.8 49.4 L 380.8 51.1 L 381.8 52.9 L 382.7 54.8 L 383.7 57.0 L 384.7 59.3 L 385.7 61.7 L 386.7 64.3 L 387.7 67.0 L 388.7 69.9 L 389.7 72.9 L 390.7 76.0 L 391.7 79.3 L 392.6 82.6 L 393.6 86.1 L 394.6 89.7 L 395.6 93.4 L 396.6 97.3 L 397.6 101.2 L 398.6 105.2 L 399.6 109.3 L 400.6 113.4 L 401.6 117.6 L 402.6 121.9 L 403.5 126.3 L 404.5 130.7 L 405.5 135.2 L 406.5 139.7 L 407.5 144.2 L 408.5 148.8 L 409.5 153.3 L 410.5 157.9 L 411.5 162.5 L 412.5 167.1 L 413.4 171.7 L 414.4 176.3 L 415.4 180.9 L 416.4 185.4 L 417.4 189.9 L 418.4 194.4 L 419.4 198.8 L 420.4 203.2 L 421.4 207.5 L 422.4 211.7 L 423.4 215.9 L 424.3 220.0 L 425.3 224.0 L 426.3 228.0 L 427.3 231.8 L 428.3 235.5 L 429.3 239.2 L 430.3 242.7 L 431.3 246.1 L 432.3 249.4 L 433.3 252.5 L 434.2 255.5 L 435.2 258.4 L 436.2 261.2 L 437.2 263.8 L 438.2 266.3 L 439.2 268.6 L 440.2 270.7 L 441.2 272.7 L 442.2 274.6 L 443.2 276.3 L 444.2 277.8 L 445.1 279.1 L 446.1 280.3 L 447.1 281.3 L 448.1 282.2 L 449.1 282.9 L 450.1 283.4 L 451.1 283.7 L 452.1 283.8 L 453.1 283.8 L 454.1 283.6 L 455.0 283.2 L 456.0 282.7 L 457.0 281.9 L 458.0 281.0 L 459.0 280.0 L 460.0 278.7\" clip-path=\"url(#fg13-c)\"/></svg>",
     "caption": "Oscillations libres non amorties : q(t) = Q<sub>m</sub> cos(ω₀ t) avec Q<sub>m</sub> = 5 et ω₀ = 2 rad/s. La période T₀ est marquée."
    },
    {
     "t": "h",
     "html": "3. Période propre et fréquence propre"
    },
    {
     "t": "p",
     "html": "La période des oscillations est :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">T₀ = 2π√(LC)</span></div>"
    },
    {
     "t": "p",
     "html": "La fréquence propre et la pulsation propre sont :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">f₀ = <span class=\"frac\"><span>1</span><span>T₀</span></span> = <span class=\"frac\"><span>1</span><span>2π√(LC)</span></span></span></div>"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">ω₀ = <span class=\"frac\"><span>2π</span><span>T₀</span></span> = <span class=\"frac\"><span>1</span><span>√(LC)</span></span></span></div>"
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "T₀ dépend de L et C : augmenter L ou C augmente la période (oscillations plus lentes).",
     "title": "Astuce"
    },
    {
     "t": "video",
     "title": "Etude Théorique - La Conservation d'Energie.webm",
     "file": "Physique\\Circuit LC Serie - Les Oscillations libres non amorties\\Etude Théorique - La Conservation d'Energie.webm"
    },
    {
     "t": "h",
     "html": "4. Échange d'énergie"
    },
    {
     "t": "p",
     "html": "L'énergie totale du circuit se conserve et se transforme entre électrique et magnétique :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">E<sub>total</sub> = <span class=\"frac\"><span>q²</span><span>2 C</span></span> + <span class=\"frac\"><span>1</span><span>2</span></span> L i²</span></div>"
    },
    {
     "t": "ul",
     "items": [
      "Quand q est maximale, l'énergie est toute électrique (condensateur chargé), i = 0.",
      "Quand i est maximal, l'énergie est toute magnétique (bobine), q = 0.",
      "Aux instants intermédiaires, les deux formes coexistent."
     ]
    },
    {
     "t": "figure",
     "svg": "<svg class=\"fg\" viewBox=\"0 0 480 340\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Échange d'énergie : q(t) = Qm cos(ω₀ t) et i(t) = -Qm ω₀ sin(ω₀ t). L'énergie électrique (pointillés) et magnétique (trait) se compensent.\"><defs><clipPath id=\"fg14-c\"><rect x=\"44\" y=\"18\" width=\"416\" height=\"290\"/></clipPath><pattern id=\"fg14-ha\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(216,167,255,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(216,167,255,.62)\" stroke-width=\"1.5\"/></pattern><pattern id=\"fg14-hb\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(127,227,176,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(127,227,176,.62)\" stroke-width=\"1.5\"/></pattern></defs><line class=\"fg-grid\" x1=\"96.0\" y1=\"18\" x2=\"96.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"148.0\" y1=\"18\" x2=\"148.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"200.0\" y1=\"18\" x2=\"200.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"252.0\" y1=\"18\" x2=\"252.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"304.0\" y1=\"18\" x2=\"304.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"356.0\" y1=\"18\" x2=\"356.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"408.0\" y1=\"18\" x2=\"408.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"44\" y1=\"259.7\" x2=\"460\" y2=\"259.7\"/><line class=\"fg-grid\" x1=\"44\" y1=\"211.3\" x2=\"460\" y2=\"211.3\"/><line class=\"fg-grid\" x1=\"44\" y1=\"163.0\" x2=\"460\" y2=\"163.0\"/><line class=\"fg-grid\" x1=\"44\" y1=\"114.7\" x2=\"460\" y2=\"114.7\"/><line class=\"fg-grid\" x1=\"44\" y1=\"66.3\" x2=\"460\" y2=\"66.3\"/><line class=\"fg-ax\" x1=\"44\" y1=\"163.0\" x2=\"466\" y2=\"163.0\"/><path class=\"fg-axh\" d=\"M 470 163.0 l -7 -3.5 l 0 7 z\"/><text class=\"fg-axl\" x=\"469\" y=\"157.0\" text-anchor=\"start\">x</text><line class=\"fg-ax\" x1=\"44.0\" y1=\"308\" x2=\"44.0\" y2=\"12\"/><path class=\"fg-axh\" d=\"M 44.0 8 l -3.5 7 l 7 0 z\"/><text class=\"fg-axl\" x=\"51.0\" y=\"20\" text-anchor=\"start\">y</text><line class=\"fg-ax\" x1=\"44.0\" y1=\"160.0\" x2=\"44.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"44.0\" y=\"177.5\" text-anchor=\"middle\">0</text><line class=\"fg-ax\" x1=\"96.0\" y1=\"160.0\" x2=\"96.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"96.0\" y=\"177.5\" text-anchor=\"middle\">1</text><line class=\"fg-ax\" x1=\"148.0\" y1=\"160.0\" x2=\"148.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"148.0\" y=\"177.5\" text-anchor=\"middle\">2</text><line class=\"fg-ax\" x1=\"200.0\" y1=\"160.0\" x2=\"200.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"200.0\" y=\"177.5\" text-anchor=\"middle\">3</text><line class=\"fg-ax\" x1=\"252.0\" y1=\"160.0\" x2=\"252.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"252.0\" y=\"177.5\" text-anchor=\"middle\">4</text><line class=\"fg-ax\" x1=\"304.0\" y1=\"160.0\" x2=\"304.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"304.0\" y=\"177.5\" text-anchor=\"middle\">5</text><line class=\"fg-ax\" x1=\"356.0\" y1=\"160.0\" x2=\"356.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"356.0\" y=\"177.5\" text-anchor=\"middle\">6</text><line class=\"fg-ax\" x1=\"408.0\" y1=\"160.0\" x2=\"408.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"408.0\" y=\"177.5\" text-anchor=\"middle\">7</text><line class=\"fg-ax\" x1=\"460.0\" y1=\"160.0\" x2=\"460.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"460.0\" y=\"177.5\" text-anchor=\"middle\">8</text><text class=\"fg-tick\" x=\"38.0\" y=\"312.0\" text-anchor=\"end\">−6</text><text class=\"fg-tick\" x=\"38.0\" y=\"263.7\" text-anchor=\"end\">−4</text><text class=\"fg-tick\" x=\"38.0\" y=\"215.3\" text-anchor=\"end\">−2</text><text class=\"fg-tick\" x=\"38.0\" y=\"167.0\" text-anchor=\"end\">0</text><text class=\"fg-tick\" x=\"38.0\" y=\"118.7\" text-anchor=\"end\">2</text><text class=\"fg-tick\" x=\"38.0\" y=\"70.3\" text-anchor=\"end\">4</text><text class=\"fg-tick\" x=\"38.0\" y=\"22.0\" text-anchor=\"end\">6</text><path class=\"fg-ca\" d=\"M 44.0 42.2 L 45.0 42.3 L 46.0 42.5 L 47.0 43.0 L 48.0 43.6 L 49.0 44.4 L 49.9 45.3 L 50.9 46.4 L 51.9 47.7 L 52.9 49.2 L 53.9 50.8 L 54.9 52.6 L 55.9 54.6 L 56.9 56.7 L 57.9 58.9 L 58.9 61.4 L 59.8 63.9 L 60.8 66.6 L 61.8 69.5 L 62.8 72.5 L 63.8 75.6 L 64.8 78.8 L 65.8 82.2 L 66.8 85.7 L 67.8 89.2 L 68.8 92.9 L 69.8 96.7 L 70.7 100.6 L 71.7 104.6 L 72.7 108.7 L 73.7 112.9 L 74.7 117.1 L 75.7 121.4 L 76.7 125.7 L 77.7 130.1 L 78.7 134.6 L 79.7 139.1 L 80.6 143.6 L 81.6 148.2 L 82.6 152.7 L 83.6 157.3 L 84.6 161.9 L 85.6 166.5 L 86.6 171.1 L 87.6 175.7 L 88.6 180.3 L 89.6 184.8 L 90.6 189.3 L 91.5 193.8 L 92.5 198.2 L 93.5 202.6 L 94.5 206.9 L 95.5 211.2 L 96.5 215.4 L 97.5 219.5 L 98.5 223.5 L 99.5 227.4 L 100.5 231.3 L 101.4 235.0 L 102.4 238.7 L 103.4 242.2 L 104.4 245.6 L 105.4 248.9 L 106.4 252.1 L 107.4 255.1 L 108.4 258.1 L 109.4 260.8 L 110.4 263.5 L 111.4 265.9 L 112.3 268.3 L 113.3 270.5 L 114.3 272.5 L 115.3 274.4 L 116.3 276.1 L 117.3 277.6 L 118.3 279.0 L 119.3 280.2 L 120.3 281.2 L 121.3 282.1 L 122.2 282.8 L 123.2 283.3 L 124.2 283.6 L 125.2 283.8 L 126.2 283.8 L 127.2 283.6 L 128.2 283.3 L 129.2 282.7 L 130.2 282.0 L 131.2 281.2 L 132.2 280.1 L 133.1 278.9 L 134.1 277.5 L 135.1 276.0 L 136.1 274.2 L 137.1 272.4 L 138.1 270.3 L 139.1 268.1 L 140.1 265.8 L 141.1 263.3 L 142.1 260.6 L 143.0 257.9 L 144.0 254.9 L 145.0 251.9 L 146.0 248.7 L 147.0 245.4 L 148.0 242.0 L 149.0 238.4 L 150.0 234.8 L 151.0 231.0 L 152.0 227.2 L 153.0 223.2 L 153.9 219.2 L 154.9 215.1 L 155.9 210.9 L 156.9 206.6 L 157.9 202.3 L 158.9 197.9 L 159.9 193.5 L 160.9 189.0 L 161.9 184.5 L 162.9 180.0 L 163.8 175.4 L 164.8 170.8 L 165.8 166.2 L 166.8 161.6 L 167.8 157.0 L 168.8 152.4 L 169.8 147.9 L 170.8 143.3 L 171.8 138.8 L 172.8 134.3 L 173.8 129.8 L 174.7 125.4 L 175.7 121.1 L 176.7 116.8 L 177.7 112.6 L 178.7 108.4 L 179.7 104.4 L 180.7 100.4 L 181.7 96.5 L 182.7 92.7 L 183.7 89.0 L 184.6 85.4 L 185.6 82.0 L 186.6 78.6 L 187.6 75.4 L 188.6 72.3 L 189.6 69.3 L 190.6 66.4 L 191.6 63.8 L 192.6 61.2 L 193.6 58.8 L 194.6 56.5 L 195.5 54.4 L 196.5 52.5 L 197.5 50.7 L 198.5 49.1 L 199.5 47.6 L 200.5 46.4 L 201.5 45.2 L 202.5 44.3 L 203.5 43.5 L 204.5 42.9 L 205.4 42.5 L 206.4 42.2 L 207.4 42.2 L 208.4 42.3 L 209.4 42.5 L 210.4 43.0 L 211.4 43.6 L 212.4 44.4 L 213.4 45.4 L 214.4 46.5 L 215.4 47.8 L 216.3 49.3 L 217.3 50.9 L 218.3 52.7 L 219.3 54.7 L 220.3 56.8 L 221.3 59.1 L 222.3 61.5 L 223.3 64.1 L 224.3 66.8 L 225.3 69.7 L 226.2 72.7 L 227.2 75.8 L 228.2 79.0 L 229.2 82.4 L 230.2 85.9 L 231.2 89.5 L 232.2 93.2 L 233.2 97.0 L 234.2 100.9 L 235.2 104.9 L 236.2 109.0 L 237.1 113.1 L 238.1 117.4 L 239.1 121.7 L 240.1 126.0 L 241.1 130.4 L 242.1 134.9 L 243.1 139.4 L 244.1 143.9 L 245.1 148.5 L 246.1 153.0 L 247.0 157.6 L 248.0 162.2 L 249.0 166.8 L 250.0 171.4 L 251.0 176.0 L 252.0 180.6 L 253.0 185.1 L 254.0 189.6 L 255.0 194.1 L 256.0 198.5 L 257.0 202.9 L 257.9 207.2 L 258.9 211.5 L 259.9 215.6 L 260.9 219.7 L 261.9 223.8 L 262.9 227.7 L 263.9 231.5 L 264.9 235.3 L 265.9 238.9 L 266.9 242.4 L 267.8 245.9 L 268.8 249.1 L 269.8 252.3 L 270.8 255.3 L 271.8 258.2 L 272.8 261.0 L 273.8 263.6 L 274.8 266.1 L 275.8 268.4 L 276.8 270.6 L 277.8 272.6 L 278.7 274.5 L 279.7 276.2 L 280.7 277.7 L 281.7 279.1 L 282.7 280.3 L 283.7 281.3 L 284.7 282.1 L 285.7 282.8 L 286.7 283.3 L 287.7 283.7 L 288.6 283.8 L 289.6 283.8 L 290.6 283.6 L 291.6 283.2 L 292.6 282.7 L 293.6 282.0 L 294.6 281.1 L 295.6 280.0 L 296.6 278.8 L 297.6 277.4 L 298.6 275.8 L 299.5 274.1 L 300.5 272.2 L 301.5 270.2 L 302.5 268.0 L 303.5 265.6 L 304.5 263.1 L 305.5 260.5 L 306.5 257.7 L 307.5 254.7 L 308.5 251.7 L 309.4 248.5 L 310.4 245.2 L 311.4 241.8 L 312.4 238.2 L 313.4 234.5 L 314.4 230.8 L 315.4 226.9 L 316.4 223.0 L 317.4 218.9 L 318.4 214.8 L 319.4 210.6 L 320.3 206.4 L 321.3 202.0 L 322.3 197.6 L 323.3 193.2 L 324.3 188.7 L 325.3 184.2 L 326.3 179.7 L 327.3 175.1 L 328.3 170.5 L 329.3 165.9 L 330.2 161.3 L 331.2 156.7 L 332.2 152.1 L 333.2 147.5 L 334.2 143.0 L 335.2 138.5 L 336.2 134.0 L 337.2 129.5 L 338.2 125.1 L 339.2 120.8 L 340.2 116.5 L 341.1 112.3 L 342.1 108.2 L 343.1 104.1 L 344.1 100.1 L 345.1 96.2 L 346.1 92.5 L 347.1 88.8 L 348.1 85.2 L 349.1 81.7 L 350.1 78.4 L 351.0 75.2 L 352.0 72.1 L 353.0 69.1 L 354.0 66.3 L 355.0 63.6 L 356.0 61.0 L 357.0 58.6 L 358.0 56.4 L 359.0 54.3 L 360.0 52.4 L 361.0 50.6 L 361.9 49.0 L 362.9 47.6 L 363.9 46.3 L 364.9 45.2 L 365.9 44.2 L 366.9 43.5 L 367.9 42.9 L 368.9 42.5 L 369.9 42.2 L 370.9 42.2 L 371.8 42.3 L 372.8 42.6 L 373.8 43.0 L 374.8 43.7 L 375.8 44.5 L 376.8 45.4 L 377.8 46.6 L 378.8 47.9 L 379.8 49.4 L 380.8 51.1 L 381.8 52.9 L 382.7 54.8 L 383.7 57.0 L 384.7 59.3 L 385.7 61.7 L 386.7 64.3 L 387.7 67.0 L 388.7 69.9 L 389.7 72.9 L 390.7 76.0 L 391.7 79.3 L 392.6 82.6 L 393.6 86.1 L 394.6 89.7 L 395.6 93.4 L 396.6 97.3 L 397.6 101.2 L 398.6 105.2 L 399.6 109.3 L 400.6 113.4 L 401.6 117.6 L 402.6 121.9 L 403.5 126.3 L 404.5 130.7 L 405.5 135.2 L 406.5 139.7 L 407.5 144.2 L 408.5 148.8 L 409.5 153.3 L 410.5 157.9 L 411.5 162.5 L 412.5 167.1 L 413.4 171.7 L 414.4 176.3 L 415.4 180.9 L 416.4 185.4 L 417.4 189.9 L 418.4 194.4 L 419.4 198.8 L 420.4 203.2 L 421.4 207.5 L 422.4 211.7 L 423.4 215.9 L 424.3 220.0 L 425.3 224.0 L 426.3 228.0 L 427.3 231.8 L 428.3 235.5 L 429.3 239.2 L 430.3 242.7 L 431.3 246.1 L 432.3 249.4 L 433.3 252.5 L 434.2 255.5 L 435.2 258.4 L 436.2 261.2 L 437.2 263.8 L 438.2 266.3 L 439.2 268.6 L 440.2 270.7 L 441.2 272.7 L 442.2 274.6 L 443.2 276.3 L 444.2 277.8 L 445.1 279.1 L 446.1 280.3 L 447.1 281.3 L 448.1 282.2 L 449.1 282.9 L 450.1 283.4 L 451.1 283.7 L 452.1 283.8 L 453.1 283.8 L 454.1 283.6 L 455.0 283.2 L 456.0 282.7 L 457.0 281.9 L 458.0 281.0 L 459.0 280.0 L 460.0 278.7\" clip-path=\"url(#fg14-c)\"/><path class=\"fg-cb\" d=\"M 44.0 163.0 L 45.0 167.6 L 46.0 172.2 L 47.0 176.8 L 48.0 181.3 L 49.0 185.9 L 49.9 190.4 L 50.9 194.8 L 51.9 199.3 L 52.9 203.6 L 53.9 207.9 L 54.9 212.2 L 55.9 216.3 L 56.9 220.4 L 57.9 224.4 L 58.9 228.4 L 59.8 232.2 L 60.8 235.9 L 61.8 239.5 L 62.8 243.0 L 63.8 246.4 L 64.8 249.7 L 65.8 252.8 L 66.8 255.8 L 67.8 258.7 L 68.8 261.5 L 69.8 264.1 L 70.7 266.5 L 71.7 268.8 L 72.7 270.9 L 73.7 272.9 L 74.7 274.8 L 75.7 276.4 L 76.7 277.9 L 77.7 279.3 L 78.7 280.4 L 79.7 281.4 L 80.6 282.3 L 81.6 282.9 L 82.6 283.4 L 83.6 283.7 L 84.6 283.8 L 85.6 283.8 L 86.6 283.6 L 87.6 283.2 L 88.6 282.6 L 89.6 281.8 L 90.6 280.9 L 91.5 279.8 L 92.5 278.6 L 93.5 277.2 L 94.5 275.6 L 95.5 273.8 L 96.5 271.9 L 97.5 269.8 L 98.5 267.6 L 99.5 265.2 L 100.5 262.7 L 101.4 260.0 L 102.4 257.2 L 103.4 254.2 L 104.4 251.2 L 105.4 248.0 L 106.4 244.6 L 107.4 241.2 L 108.4 237.6 L 109.4 233.9 L 110.4 230.1 L 111.4 226.3 L 112.3 222.3 L 113.3 218.3 L 114.3 214.1 L 115.3 209.9 L 116.3 205.6 L 117.3 201.3 L 118.3 196.9 L 119.3 192.5 L 120.3 188.0 L 121.3 183.5 L 122.2 178.9 L 123.2 174.3 L 124.2 169.7 L 125.2 165.1 L 126.2 160.5 L 127.2 155.9 L 128.2 151.4 L 129.2 146.8 L 130.2 142.2 L 131.2 137.7 L 132.2 133.2 L 133.1 128.8 L 134.1 124.4 L 135.1 120.1 L 136.1 115.8 L 137.1 111.6 L 138.1 107.5 L 139.1 103.4 L 140.1 99.5 L 141.1 95.6 L 142.1 91.8 L 143.0 88.2 L 144.0 84.6 L 145.0 81.2 L 146.0 77.8 L 147.0 74.6 L 148.0 71.6 L 149.0 68.6 L 150.0 65.8 L 151.0 63.1 L 152.0 60.6 L 153.0 58.3 L 153.9 56.0 L 154.9 54.0 L 155.9 52.1 L 156.9 50.3 L 157.9 48.7 L 158.9 47.3 L 159.9 46.1 L 160.9 45.0 L 161.9 44.1 L 162.9 43.4 L 163.8 42.8 L 164.8 42.4 L 165.8 42.2 L 166.8 42.2 L 167.8 42.3 L 168.8 42.6 L 169.8 43.1 L 170.8 43.8 L 171.8 44.6 L 172.8 45.6 L 173.8 46.8 L 174.7 48.2 L 175.7 49.7 L 176.7 51.3 L 177.7 53.2 L 178.7 55.2 L 179.7 57.3 L 180.7 59.7 L 181.7 62.1 L 182.7 64.7 L 183.7 67.5 L 184.6 70.4 L 185.6 73.4 L 186.6 76.5 L 187.6 79.8 L 188.6 83.2 L 189.6 86.7 L 190.6 90.3 L 191.6 94.1 L 192.6 97.9 L 193.6 101.8 L 194.6 105.8 L 195.5 109.9 L 196.5 114.1 L 197.5 118.4 L 198.5 122.7 L 199.5 127.0 L 200.5 131.5 L 201.5 135.9 L 202.5 140.4 L 203.5 145.0 L 204.5 149.5 L 205.4 154.1 L 206.4 158.7 L 207.4 163.3 L 208.4 167.9 L 209.4 172.5 L 210.4 177.1 L 211.4 181.6 L 212.4 186.2 L 213.4 190.7 L 214.4 195.1 L 215.4 199.5 L 216.3 203.9 L 217.3 208.2 L 218.3 212.4 L 219.3 216.6 L 220.3 220.7 L 221.3 224.7 L 222.3 228.6 L 223.3 232.4 L 224.3 236.1 L 225.3 239.8 L 226.2 243.2 L 227.2 246.6 L 228.2 249.9 L 229.2 253.0 L 230.2 256.0 L 231.2 258.9 L 232.2 261.6 L 233.2 264.2 L 234.2 266.7 L 235.2 268.9 L 236.2 271.1 L 237.1 273.1 L 238.1 274.9 L 239.1 276.5 L 240.1 278.0 L 241.1 279.4 L 242.1 280.5 L 243.1 281.5 L 244.1 282.3 L 245.1 283.0 L 246.1 283.4 L 247.0 283.7 L 248.0 283.8 L 249.0 283.8 L 250.0 283.5 L 251.0 283.1 L 252.0 282.5 L 253.0 281.8 L 254.0 280.9 L 255.0 279.8 L 256.0 278.5 L 257.0 277.1 L 257.9 275.5 L 258.9 273.7 L 259.9 271.8 L 260.9 269.7 L 261.9 267.4 L 262.9 265.1 L 263.9 262.5 L 264.9 259.8 L 265.9 257.0 L 266.9 254.0 L 267.8 251.0 L 268.8 247.7 L 269.8 244.4 L 270.8 240.9 L 271.8 237.4 L 272.8 233.7 L 273.8 229.9 L 274.8 226.0 L 275.8 222.0 L 276.8 218.0 L 277.8 213.8 L 278.7 209.6 L 279.7 205.4 L 280.7 201.0 L 281.7 196.6 L 282.7 192.2 L 283.7 187.7 L 284.7 183.2 L 285.7 178.6 L 286.7 174.0 L 287.7 169.4 L 288.6 164.8 L 289.6 160.2 L 290.6 155.6 L 291.6 151.1 L 292.6 146.5 L 293.6 141.9 L 294.6 137.4 L 295.6 132.9 L 296.6 128.5 L 297.6 124.1 L 298.6 119.8 L 299.5 115.5 L 300.5 111.3 L 301.5 107.2 L 302.5 103.2 L 303.5 99.2 L 304.5 95.3 L 305.5 91.6 L 306.5 87.9 L 307.5 84.4 L 308.5 80.9 L 309.4 77.6 L 310.4 74.4 L 311.4 71.4 L 312.4 68.4 L 313.4 65.6 L 314.4 63.0 L 315.4 60.5 L 316.4 58.1 L 317.4 55.9 L 318.4 53.8 L 319.4 51.9 L 320.3 50.2 L 321.3 48.6 L 322.3 47.2 L 323.3 46.0 L 324.3 44.9 L 325.3 44.0 L 326.3 43.3 L 327.3 42.8 L 328.3 42.4 L 329.3 42.2 L 330.2 42.2 L 331.2 42.3 L 332.2 42.7 L 333.2 43.2 L 334.2 43.8 L 335.2 44.7 L 336.2 45.7 L 337.2 46.9 L 338.2 48.3 L 339.2 49.8 L 340.2 51.5 L 341.1 53.3 L 342.1 55.3 L 343.1 57.5 L 344.1 59.8 L 345.1 62.3 L 346.1 64.9 L 347.1 67.7 L 348.1 70.6 L 349.1 73.6 L 350.1 76.7 L 351.0 80.0 L 352.0 83.4 L 353.0 87.0 L 354.0 90.6 L 355.0 94.3 L 356.0 98.2 L 357.0 102.1 L 358.0 106.1 L 359.0 110.2 L 360.0 114.4 L 361.0 118.6 L 361.9 123.0 L 362.9 127.3 L 363.9 131.7 L 364.9 136.2 L 365.9 140.7 L 366.9 145.3 L 367.9 149.8 L 368.9 154.4 L 369.9 159.0 L 370.9 163.6 L 371.8 168.2 L 372.8 172.8 L 373.8 177.4 L 374.8 181.9 L 375.8 186.5 L 376.8 191.0 L 377.8 195.4 L 378.8 199.8 L 379.8 204.2 L 380.8 208.5 L 381.8 212.7 L 382.7 216.9 L 383.7 221.0 L 384.7 225.0 L 385.7 228.9 L 386.7 232.7 L 387.7 236.4 L 388.7 240.0 L 389.7 243.5 L 390.7 246.9 L 391.7 250.1 L 392.6 253.2 L 393.6 256.2 L 394.6 259.1 L 395.6 261.8 L 396.6 264.4 L 397.6 266.8 L 398.6 269.1 L 399.6 271.2 L 400.6 273.2 L 401.6 275.0 L 402.6 276.6 L 403.5 278.1 L 404.5 279.4 L 405.5 280.6 L 406.5 281.6 L 407.5 282.4 L 408.5 283.0 L 409.5 283.4 L 410.5 283.7 L 411.5 283.8 L 412.5 283.8 L 413.4 283.5 L 414.4 283.1 L 415.4 282.5 L 416.4 281.7 L 417.4 280.8 L 418.4 279.7 L 419.4 278.4 L 420.4 277.0 L 421.4 275.3 L 422.4 273.6 L 423.4 271.6 L 424.3 269.5 L 425.3 267.3 L 426.3 264.9 L 427.3 262.3 L 428.3 259.6 L 429.3 256.8 L 430.3 253.8 L 431.3 250.7 L 432.3 247.5 L 433.3 244.2 L 434.2 240.7 L 435.2 237.1 L 436.2 233.4 L 437.2 229.6 L 438.2 225.8 L 439.2 221.8 L 440.2 217.7 L 441.2 213.6 L 442.2 209.4 L 443.2 205.1 L 444.2 200.7 L 445.1 196.3 L 446.1 191.9 L 447.1 187.4 L 448.1 182.9 L 449.1 178.3 L 450.1 173.7 L 451.1 169.1 L 452.1 164.5 L 453.1 159.9 L 454.1 155.3 L 455.0 150.7 L 456.0 146.2 L 457.0 141.6 L 458.0 137.1 L 459.0 132.6 L 460.0 128.2\" clip-path=\"url(#fg14-c)\"/><g><rect x=\"367.7\" y=\"24.0\" width=\"86.3\" height=\"42\" rx=\"6\" fill=\"rgba(14,11,24,.82)\" stroke=\"rgba(255,255,255,.12)\"/><line x1=\"375.7\" y1=\"36.0\" x2=\"393.7\" y2=\"36.0\" stroke=\"#d8a7ff\" stroke-width=\"2.2\"/><text class=\"fg-lgt\" x=\"399.7\" y=\"40.0\">q(t)</text><line x1=\"375.7\" y1=\"53.0\" x2=\"393.7\" y2=\"53.0\" stroke=\"#7fe3b0\" stroke-width=\"2.2\"/><text class=\"fg-lgt\" x=\"399.7\" y=\"57.0\">i(t)/ω₀</text></g></svg>",
     "caption": "Échange d'énergie : q(t) = Q<sub>m</sub> cos(ω₀ t) et i(t) = -Q<sub>m</sub> ω₀ sin(ω₀ t). L'énergie électrique (pointillés) et magnétique (trait) se compensent."
    },
    {
     "t": "h",
     "html": "5. Comparaison avec le circuit RLC"
    },
    {
     "t": "table",
     "head": [
      "Circuit",
      "Équation",
      "Régime",
      "Amplitude"
     ],
     "rows": [
      [
       "LC (R = 0)",
       "L q'' + q/C = 0",
       "Périodique non amorti",
       "Constante"
      ],
      [
       "RLC (R > 0)",
       "L q'' + R q' + q/C = 0",
       "Pseudo-périodique",
       "Décroissante"
      ]
     ]
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "Le circuit LC est le cas idéal sans résistance. En pratique, il y a toujours une petite résistance qui amortit les oscillations.",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "6. Méthode pour un exercice type BAC"
    },
    {
     "t": "ol",
     "items": [
      "Identifier L et C et la condition initiale.",
      "Écrire l'équation différentielle L q'' + q/C = 0.",
      "Calculer ω₀ = 1/√(LC), puis T₀ = 2π/ω₀ et f₀ = 1/T₀.",
      "Donner q(t) = Q<sub>m</sub> cos(ω₀ t) et i(t) = -Q<sub>m</sub> ω₀ sin(ω₀ t).",
      "Tracer q(t) et i(t) en marquant T₀."
     ]
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Pour un exercice type BAC : établis l'équation différentielle, calcule T₀, f₀ et ω₀, donne q(t) et i(t), trace les courbes. N'oublie pas de justifier la conservation de l'énergie.",
     "title": "Le conseil BAC"
    }
   ],
   "exercises": [
    {
     "title": "Période propre",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Un circuit LC a L = 0,1 H et C = 10 μF. Calculer T₀, f₀ et ω₀."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "ω₀ = 1/√(LC) = 1/√(0,1 × 10×10⁻⁶) = 1/√(10⁻⁶) = 1000 rad/s. T₀ = 2π/ω₀ = 2π/1000 ≈ 0,00628 s = 6,28 ms. f₀ = 1/T₀ ≈ 159 Hz."
       }
      ]
     },
     "id": "06-ex1"
    },
    {
     "title": "Énergie totale",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Un condensateur C = 4,7 μF chargé à 12 V se décharge dans une bobine L = 50 mH. Calculer l'énergie totale et le courant maximal."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "E<sub>total</sub> = ½ C U² = ½ × 4,7×10⁻⁶ × 144 = 3,38×10⁻⁴ J. À l'instant où q = 0, toute l'énergie est magnétique : ½ L I<sub>m</sub>² = E<sub>total</sub> ⇒ I<sub>m</sub> = √(2 E<sub>total</sub> / L) = √(6,77×10⁻⁴ / 0,05) = √(0,0135) ≈ 0,116 A."
       }
      ]
     },
     "id": "06-ex2"
    },
    {
     "title": "Charge à un instant donné",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Un circuit LC a L = 0,2 H, C = 5 μF, Q<sub>m</sub> = 2×10⁻⁴ C. Calculer q(t) et i(t) à t = 1 ms."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "ω₀ = 1/√(0,2 × 5×10⁻⁶) = 1/√(10⁻⁶) = 1000 rad/s. q(0,001) = 2×10⁻⁴ cos(1) ≈ 2×10⁻⁴ × 0,540 = 1,08×10⁻⁴ C. i(0,001) = -2×10⁻⁴ × 1000 sin(1) ≈ -0,168 A."
       }
      ]
     },
     "id": "06-ex3"
    },
    {
     "title": "Influence de L et C",
     "level": "Difficile",
     "statement": [
      {
       "t": "p",
       "html": "On veut T₀ = 10 ms avec L = 0,05 H. Calculer C, puis f₀."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "T₀ = 2π√(LC) ⇒ C = (T₀/(2π))² / L = (0,01/(6,283))² / 0,05 = (1,592×10⁻³)² / 0,05 = 2,53×10⁻⁶ / 0,05? Recalcul : (0,01/6,283)² = (1,592×10⁻³)² = 2,534×10⁻⁶. Divisé par 0,05 = 5,07×10⁻⁵ F = 50,7 μF. f₀ = 1/T₀ = 100 Hz."
       }
      ]
     },
     "id": "06-ex4"
    }
   ],
   "quiz": [
    {
     "q": "L'équation différentielle d'un circuit LC série est :",
     "options": [
      "L q'' + R q' + q/C = 0",
      "L q'' + q/C = 0",
      "R q' + q/C = 0",
      "L q'' = 0"
     ],
     "a": 1,
     "why": "L q'' + q/C = 0 : équation du second ordre sans amortissement."
    },
    {
     "q": "La période propre d'un circuit LC est :",
     "options": [
      "T₀ = 2π√(LC)",
      "T₀ = 2π L C",
      "T₀ = √(LC)",
      "T₀ = 2π / √(LC)"
     ],
     "a": 0,
     "why": "T₀ = 2π√(LC)."
    },
    {
     "q": "La pulsation propre ω₀ d'un circuit LC est :",
     "options": [
      "ω₀ = √(LC)",
      "ω₀ = 1/√(LC)",
      "ω₀ = 2π√(LC)",
      "ω₀ = LC"
     ],
     "a": 1,
     "why": "ω₀ = 1/√(LC) = 2π/T₀."
    },
    {
     "q": "Dans un circuit LC idéal, l'énergie totale :",
     "options": [
      "se dissipe dans R",
      "se conserve (échanges E<sub>elec</sub> ↔ E<sub>mag</sub>)",
      "augmente",
      "s'annule"
     ],
     "a": 1,
     "why": "Sans résistance, l'énergie totale est constante : elle oscille entre le condensateur et la bobine."
    },
    {
     "q": "Quand le courant est maximal dans un circuit LC, la charge du condensateur est :",
     "options": [
      "maximale",
      "nulle",
      "égale à Q<sub>m</sub>/2",
      "négative"
     ],
     "a": 1,
     "why": "Quand i est maximal, toute l'énergie est magnétique : q = 0."
    }
   ],
   "bac": [
    {
     "title": "Étude d'un circuit LC série (écrit)",
     "points": "6 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice d'entraînement rédigé pour ce site, au format de l'épreuve écrite Sciences physiques (section SI).</i>"
      },
      {
       "t": "p",
       "html": "Un circuit LC série a L = 0,05 H et C = 2 μF. Le condensateur est chargé sous 10 V puis déchargé dans le circuit."
      },
      {
       "t": "ol",
       "items": [
        "Établir l'équation différentielle vérifiée par q(t). (1,5 pt)",
        "Calculer ω₀, T₀ et f₀. (1,5 pt)",
        "Donner q(t) et i(t) (Q<sub>m</sub> = C U). (1,5 pt)",
        "Tracer l'allure de q(t) et i(t). (1,5 pt)"
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "1) Équation différentielle"
      },
      {
       "t": "html",
       "html": "<div class=\"mathblock\"><span class=\"mth\">L <span class=\"frac\"><span>d² q</span><span>dt²</span></span> + <span class=\"frac\"><span>q</span><span>C</span></span> = 0</span></div>"
      },
      {
       "t": "p",
       "html": "Soit 0,05 q'' + q/(2×10⁻⁶) = 0."
      },
      {
       "t": "h3",
       "html": "2) Pulsation, période, fréquence"
      },
      {
       "t": "p",
       "html": "ω₀ = 1/√(LC) = 1/√(0,05 × 2×10⁻⁶) = 1/√(10⁻⁷) ≈ 3162 rad/s."
      },
      {
       "t": "p",
       "html": "T₀ = 2π/ω₀ ≈ 2π/3162 ≈ 0,00199 s = 1,99 ms."
      },
      {
       "t": "p",
       "html": "f₀ = 1/T₀ ≈ 502 Hz."
      },
      {
       "t": "h3",
       "html": "3) q(t) et i(t)"
      },
      {
       "t": "p",
       "html": "Q<sub>m</sub> = C U = 2×10⁻⁶ × 10 = 2×10⁻⁵ C."
      },
      {
       "t": "html",
       "html": "<div class=\"mathblock\"><span class=\"mth\">q(t) = Q<sub>m</sub> cos(ω₀ t) = 2×10⁻⁵ cos(3162 t)  (C)</span></div>"
      },
      {
       "t": "html",
       "html": "<div class=\"mathblock\"><span class=\"mth\">i(t) = -Q<sub>m</sub> ω₀ sin(ω₀ t) = -0,0632 sin(3162 t)  (A)</span></div>"
      },
      {
       "t": "h3",
       "html": "4) Allure"
      },
      {
       "t": "p",
       "html": "q(t) et i(t) sont sinusoïdaux, en quadrature de phase (décalage de π/2). q est maximale quand i = 0 et inversement."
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
         "1) Équation différentielle",
         "1,5 pt"
        ],
        [
         "2) ω₀, T₀, f₀",
         "1,5 pt"
        ],
        [
         "3) q(t) et i(t)",
         "1,5 pt"
        ],
        [
         "4) Allure des courbes",
         "1,5 pt"
        ]
       ]
      }
     ]
    },
    {
     "title": "Exercice pratique — Observation d'oscillations LC (pratique)",
     "points": "4 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice pratique : manipulation de laboratoire.</i>"
      },
      {
       "t": "p",
       "html": "On dispose d'une bobine, d'un condensateur, d'un oscilloscope."
      },
      {
       "t": "ol",
       "items": [
        "Charger le condensateur puis le décharger dans la bobine et observer q(t) à l'oscilloscope.",
        "Mesurer la période T₀ et la comparer à la valeur calculée.",
        "Vérifier que l'amplitude reste constante (régime non amorti)."
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "Correction"
      },
      {
       "t": "p",
       "html": "L'oscillogramme montre une sinusoïde non amortie."
      },
      {
       "t": "p",
       "html": "La période mesurée est cohérente avec T₀ = 2π√(LC)."
      },
      {
       "t": "p",
       "html": "L'amplitude reste constante car il n'y a pas de résistance (régime idéal)."
      }
     ]
    }
   ],
   "id": "06"
  },
  {
   "num": 7,
   "title": "Entretien des oscillations",
   "subtitle": "Pourquoi les oscillations s'amortissent, rôle du dispositif d'entretien, condition d'entretien, oscillateur à résistance négative, exemples.",
   "tags": [
    "entretien",
    "oscillations",
    "amortissement",
    "oscillateur",
    "résistance négative",
    "feedback",
    "Barkhausen"
   ],
   "videos": [
    {
     "title": "Equation différentielle.webm",
     "file": "Physique\\Entretien des Oscillations\\Equation différentielle.webm"
    },
    {
     "title": "Introduction.webm",
     "file": "Physique\\Entretien des Oscillations\\Introduction.webm"
    },
    {
     "title": "La tension aux bornes du dipole AM.webm",
     "file": "Physique\\Entretien des Oscillations\\La tension aux bornes du dipole AM.webm"
    }
   ],
   "summary": [
    {
     "t": "note",
     "kind": "info",
     "html": "<b>Entretien des oscillations</b> : dispositif qui compense les pertes d'énergie dans un circuit oscillant pour maintenir des oscillations non amorties.",
     "title": "Définition"
    },
    {
     "t": "p",
     "html": "Dans un circuit LC réel, la résistance (bobine, fils) dissipe l'énergie : les oscillations s'amortissent."
    },
    {
     "t": "p",
     "html": "Un dispositif d'entretien fournit l'énergie perdue à chaque période pour maintenir l'amplitude constante."
    },
    {
     "t": "ul",
     "items": [
      "Cause de l'amortissement : résistance R du circuit (pertes Joule).",
      "Rôle de l'entretien : compenser les pertes en injectant de l'énergie.",
      "Condition d'entretien : l'énergie fournie par période = l'énergie dissipée par période.",
      "Oscillateur à résistance négative : composant actif qui annule la résistance du circuit."
     ]
    },
    {
     "t": "table",
     "head": [
      "Régime",
      "Résistance",
      "Amplitude",
      "Entretien"
     ],
     "rows": [
      [
       "LC idéal",
       "R = 0",
       "Constante",
       "Non nécessaire"
      ],
      [
       "LC réel",
       "R > 0",
       "Décroissante",
       "Nécessaire"
      ],
      [
       "LC entretenu",
       "R<sub>eff</sub> = 0",
       "Constante",
       "Oui"
      ]
     ]
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Schéma bloc d'un oscillateur entretenu : circuit LC, amplificateur, boucle de retour.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Schema bloc d'entretien des oscillations\"><rect x=\"60\" y=\"70\" width=\"90\" height=\"40\" rx=\"6\" fill=\"rgba(216,167,255,.12)\" stroke=\"#d8a7ff\" stroke-width=\"1.5\"/><text x=\"105\" y=\"95\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"11\" font-weight=\"700\">Circuit LC</text><rect x=\"200\" y=\"70\" width=\"90\" height=\"40\" rx=\"6\" fill=\"rgba(127,227,176,.12)\" stroke=\"#7fe3b0\" stroke-width=\"1.5\"/><text x=\"245\" y=\"95\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"11\" font-weight=\"700\">Ampli</text><rect x=\"340\" y=\"70\" width=\"90\" height=\"40\" rx=\"6\" fill=\"rgba(255,211,127,.12)\" stroke=\"#ffd37f\" stroke-width=\"1.5\"/><text x=\"385\" y=\"95\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"11\" font-weight=\"700\">Feedback</text><line x1=\"150\" y1=\"90\" x2=\"200\" y2=\"90\" stroke=\"#a99cc8\" stroke-width=\"1.5\" marker-end=\"url(#arr)\"/><line x1=\"290\" y1=\"90\" x2=\"340\" y2=\"90\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><path d=\"M385,110 C385,150 105,150 105,110\" fill=\"none\" stroke=\"#a99cc8\" stroke-width=\"1.5\" marker-end=\"url(#arr)\"/><defs><marker id=\"arr\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#a99cc8\"/></marker></defs><text x=\"240\" y=\"175\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Boucle d'entretien : l'amplificateur compense les pertes du circuit LC.</text></svg></figcaption></figure>"
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac STI, on demande souvent d'expliquer pourquoi les oscillations s'amortissent et de décrire le principe de l'entretien. Cite la condition d'entretien et le rôle de l'amplificateur.",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "video",
     "title": "Equation différentielle.webm",
     "file": "Physique\\Entretien des Oscillations\\Equation différentielle.webm"
    },
    {
     "t": "video",
     "title": "Introduction.webm",
     "file": "Physique\\Entretien des Oscillations\\Introduction.webm"
    },
    {
     "t": "video",
     "title": "La tension aux bornes du dipole AM.webm",
     "file": "Physique\\Entretien des Oscillations\\La tension aux bornes du dipole AM.webm"
    },
    {
     "t": "h",
     "html": "1. Pourquoi les oscillations s'amortissent"
    },
    {
     "t": "p",
     "html": "Dans un circuit LC réel, la bobine et les fils ont une résistance R. L'énergie se dissipe par effet Joule."
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">E<sub>total</sub>(t) = E<sub>total</sub>(0) e<sup>&minus;R t / L</sup></span></div>"
    },
    {
     "t": "p",
     "html": "L'amplitude des oscillations décroît exponentiellement : on parle d'oscillations amorties (régime pseudo-périodique du circuit RLC)."
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "Même une petite résistance suffit à amortir les oscillations sur le long terme.",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "2. Rôle du dispositif d'entretien"
    },
    {
     "t": "p",
     "html": "Un dispositif d'entretien (amplificateur + boucle de retour) injecte dans le circuit l'énergie perdue à chaque période."
    },
    {
     "t": "ul",
     "items": [
      "Il détecte le signal oscillant (tension ou courant).",
      "Il l'amplifie avec le gain nécessaire.",
      "Il le réinjecte en phase dans le circuit LC.",
      "Il compense exactement les pertes par effet Joule."
     ]
    },
    {
     "t": "p",
     "html": "Résultat : l'amplitude reste constante dans le temps, comme dans le cas idéal."
    },
    {
     "t": "h",
     "html": "3. Condition d'entretien"
    },
    {
     "t": "p",
     "html": "Pour que les oscillations soient entretenues, il faut :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">Énergie fournie par période = Énergie dissipée par période</span></div>"
    },
    {
     "t": "p",
     "html": "En termes de résistance équivalente, l'entretien annule la résistance du circuit :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">R<sub>eff</sub> = R - R<sub>entretien</sub> = 0</span></div>"
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "Si l'énergie fournie dépasse les pertes, l'amplitude croît jusqu'à la saturation de l'amplificateur.",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "4. Oscillateur à résistance négative"
    },
    {
     "t": "p",
     "html": "Un composant actif (transistor, AOP) peut présenter une résistance négative -R qui compense la résistance positive R du circuit."
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">R<sub>total</sub> = R + (-R) = 0</span></div>"
    },
    {
     "t": "p",
     "html": "Le circuit se comporte alors comme un circuit LC idéal : oscillations non amorties et non entretenues par une source externe d'énergie continue."
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "C'est le principe des oscillateurs à résistance négative (diode tunnel, transistor unijonction).",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "5. Exemple : oscillateur à pont de Wien"
    },
    {
     "t": "p",
     "html": "Un oscillateur à pont de Wien utilise un amplificateur opérationnel et un réseau RC pour produire une sinusoïde à une fréquence fixée."
    },
    {
     "t": "ul",
     "items": [
      "Fréquence d'oscillation : f = 1/(2π R C).",
      "Condition d'oscillation : gain de l'amplificateur = 3.",
      "Utilisé dans les générateurs de signaux audio."
     ]
    },
    {
     "t": "h",
     "html": "6. Comparaison des oscillateurs"
    },
    {
     "t": "table",
     "head": [
      "Oscillateur",
      "Composants",
      "Fréquence",
      "Usage"
     ],
     "rows": [
      [
       "LC entretenu",
       "L, C, ampli",
       "1/(2π√(LC))",
       "HF, radio"
      ],
      [
       "RC (Wien)",
       "R, C, AOP",
       "1/(2π R C)",
       "Audio, BF"
      ],
      [
       "Quartz",
       "Cristal, électronique",
       "Fréquence du cristal",
       "Horlogerie, précision"
      ]
     ]
    },
    {
     "t": "h",
     "html": "7. Méthode pour un exercice type BAC"
    },
    {
     "t": "ol",
     "items": [
      "Identifier la cause de l'amortissement (résistance).",
      "Expliquer le rôle du dispositif d'entretien (compensation des pertes).",
      "Énoncer la condition d'entretien (énergie fournie = énergie dissipée).",
      "Décrire un exemple d'oscillateur (LC entretenu, pont de Wien)."
     ]
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Pour un exercice type BAC : explique l'amortissement, le rôle de l'entretien, la condition d'entretien et donne un exemple. N'oublie pas de mentionner la résistance négative si au programme.",
     "title": "Le conseil BAC"
    }
   ],
   "exercises": [
    {
     "title": "Cause de l'amortissement",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Pourquoi les oscillations d'un circuit LC réel s'amortissent-elles ?"
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "À cause de la résistance de la bobine et des fils : l'énergie se dissipe par effet Joule, l'amplitude décroît."
       }
      ]
     },
     "id": "07-ex1"
    },
    {
     "title": "Rôle de l'entretien",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Quel est le rôle d'un dispositif d'entretien dans un oscillateur ?"
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "Compenser les pertes d'énergie à chaque période pour maintenir une amplitude constante."
       }
      ]
     },
     "id": "07-ex2"
    },
    {
     "title": "Condition d'entretien",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Un circuit LC a des pertes de 0,01 J par période. Calculer l'énergie que doit fournir le dispositif d'entretien par période."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "Condition d'entretien : énergie fournie = énergie dissipée = 0,01 J par période."
       }
      ]
     },
     "id": "07-ex3"
    },
    {
     "title": "Fréquence d'un oscillateur à pont de Wien",
     "level": "Difficile",
     "statement": [
      {
       "t": "p",
       "html": "Un oscillateur à pont de Wien a R = 10 kΩ et C = 10 nF. Calculer sa fréquence d'oscillation."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "f = 1/(2π R C) = 1/(2π × 10 000 × 10×10⁻⁹) = 1/(2π × 10⁻⁴) = 1/(6,283×10⁻⁴) ≈ 1592 Hz."
       }
      ]
     },
     "id": "07-ex4"
    }
   ],
   "quiz": [
    {
     "q": "Les oscillations d'un circuit LC réel s'amortissent à cause de :",
     "options": [
      "la capacité C",
      "la résistance R du circuit",
      "l'inductance L",
      "la fréquence"
     ],
     "a": 1,
     "why": "La résistance dissipe l'énergie par effet Joule."
    },
    {
     "q": "Le dispositif d'entretien a pour rôle de :",
     "options": [
      "augmenter la fréquence",
      "compenser les pertes d'énergie",
      "réduire L",
      "augmenter C"
     ],
     "a": 1,
     "why": "Il injecte l'énergie perdue pour maintenir l'amplitude."
    },
    {
     "q": "La condition d'entretien est :",
     "options": [
      "énergie fournie > énergie dissipée",
      "énergie fournie = énergie dissipée",
      "énergie fournie < énergie dissipée",
      "énergie nulle"
     ],
     "a": 1,
     "why": "Égalité entre énergie fournie et énergie dissipée par période."
    },
    {
     "q": "Un oscillateur à résistance négative compense :",
     "options": [
      "la capacité",
      "l'inductance",
      "la résistance du circuit",
      "la fréquence"
     ],
     "a": 2,
     "why": "La résistance négative annule la résistance positive."
    },
    {
     "q": "La fréquence d'un oscillateur à pont de Wien est :",
     "options": [
      "1/(2π√(LC))",
      "1/(2π R C)",
      "1/(2π L C)",
      "R C"
     ],
     "a": 1,
     "why": "f = 1/(2π R C) pour un pont de Wien."
    }
   ],
   "bac": [
    {
     "title": "Entretien des oscillations (écrit)",
     "points": "5 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice d'entraînement rédigé pour ce site, au format de l'épreuve écrite Sciences physiques (section SI).</i>"
      },
      {
       "t": "p",
       "html": "On étudie un oscillateur LC entretenu."
      },
      {
       "t": "ol",
       "items": [
        "Expliquer pourquoi les oscillations d'un circuit LC réel s'amortissent. (1,5 pt)",
        "Décrire le rôle du dispositif d'entretien. (1,5 pt)",
        "Énoncer la condition d'entretien. (1 pt)",
        "Citer un exemple d'oscillateur et sa fréquence. (1 pt)"
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "1) Amortissement"
      },
      {
       "t": "p",
       "html": "La résistance du circuit dissipe l'énergie par effet Joule, l'amplitude décroît."
      },
      {
       "t": "h3",
       "html": "2) Rôle de l'entretien"
      },
      {
       "t": "p",
       "html": "Le dispositif injecte l'énergie perdue à chaque période pour maintenir l'amplitude constante."
      },
      {
       "t": "h3",
       "html": "3) Condition d'entretien"
      },
      {
       "t": "p",
       "html": "Énergie fournie par période = Énergie dissipée par période (R<sub>eff</sub> = 0)."
      },
      {
       "t": "h3",
       "html": "4) Exemple"
      },
      {
       "t": "p",
       "html": "Oscillateur LC entretenu : f = 1/(2π√(LC)). Ou pont de Wien : f = 1/(2π R C)."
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
         "1) Amortissement",
         "1,5 pt"
        ],
        [
         "2) Rôle de l'entretien",
         "1,5 pt"
        ],
        [
         "3) Condition d'entretien",
         "1 pt"
        ],
        [
         "4) Exemple",
         "1 pt"
        ]
       ]
      }
     ]
    },
    {
     "title": "Exercice pratique — Observation d'un oscillateur entretenu (pratique)",
     "points": "4 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice pratique : manipulation de laboratoire.</i>"
      },
      {
       "t": "p",
       "html": "On dispose d'un circuit LC, d'un amplificateur et d'un oscilloscope."
      },
      {
       "t": "ol",
       "items": [
        "Observer les oscillations amorties sans entretien.",
        "Activer l'entretien et observer l'amplitude constante.",
        "Mesurer la fréquence et la comparer à la valeur calculée."
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "Correction"
      },
      {
       "t": "p",
       "html": "Sans entretien, l'amplitude décroît (oscillations amorties)."
      },
      {
       "t": "p",
       "html": "Avec entretien, l'amplitude reste constante."
      },
      {
       "t": "p",
       "html": "La fréquence mesurée est cohérente avec la valeur calculée."
      }
     ]
    }
   ],
   "id": "07"
  },
  {
   "num": 8,
   "title": "Oscillations électriques forcées",
   "subtitle": "Excitation sinusoïdale, régime transitoire et permanent, résonance d'intensité, fréquence de résonance, bande passante, facteur de qualité, déphasage.",
   "tags": [
    "oscillations forcées",
    "résonance",
    "bande passante",
    "facteur de qualité",
    "déphasage",
    "régime permanent"
   ],
   "videos": [
    {
     "title": "Introduction part1.webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Introduction part1.webm"
    },
    {
     "title": "Introduction part2.webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Introduction part2.webm"
    },
    {
     "title": "Influence de la fréquence d'excitation N sur la réponse du circuit RLC.webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Expérimentale\\Influence de la fréquence d'excitation N sur la réponse du circuit RLC.webm"
    },
    {
     "title": "Influence de la fréquence d'excitation N sur la résonance d'intensité.webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Expérimentale\\Influence de la fréquence d'excitation N sur la résonance d'intensité.webm"
    },
    {
     "title": "La notion d'impédance.webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Expérimentale\\La notion d'impédance.webm"
    },
    {
     "title": "La phénomène de surtension.webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Expérimentale\\La phénomène de surtension.webm"
    },
    {
     "title": "Notion de déphasage - Valeurs particulières de déphasage.webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Expérimentale\\Notion de déphasage - Valeurs particulières de déphasage.webm"
    },
    {
     "title": "Notion de déphasage et de décalage horaire.webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Expérimentale\\Notion de déphasage et de décalage horaire.webm"
    },
    {
     "title": "Réponse du circuit RLC à une tension sinusoïdale.webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Expérimentale\\Réponse du circuit RLC à une tension sinusoïdale.webm"
    },
    {
     "title": "Vecteur de FRESNEL.webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Expérimentale\\Vecteur de FRESNEL.webm"
    },
    {
     "title": "Etude Théorique - Equation différentielle en i (part1).webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Théorique\\Etude Théorique - Equation différentielle en i (part1).webm"
    },
    {
     "title": "Etude Théorique - Equation différentielle en i (part2).webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Théorique\\Etude Théorique - Equation différentielle en i (part2).webm"
    },
    {
     "title": "Le Circuit Capacitif (part1).webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Théorique\\Le Circuit Capacitif (part1).webm"
    },
    {
     "title": "Le Circuit Capacitif (part2).webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Théorique\\Le Circuit Capacitif (part2).webm"
    },
    {
     "title": "Le Circuit Inductif.webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Théorique\\Le Circuit Inductif.webm"
    },
    {
     "title": "Le Circuit Résistif.webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Théorique\\Le Circuit Résistif.webm"
    },
    {
     "title": "Représentation de FRESNEL.webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Théorique\\Représentation de FRESNEL.webm"
    }
   ],
   "summary": [
    {
     "t": "note",
     "kind": "info",
     "html": "<b>Oscillations électriques forcées</b> : un circuit RLC série est soumis à une tension sinusoïdale de fréquence variable. Le circuit répond avec une intensité dont l'amplitude dépend de la fréquence.",
     "title": "Définition"
    },
    {
     "t": "p",
     "html": "Après un régime transitoire, le circuit atteint un régime permanent sinusoïdal à la fréquence de l'excitation."
    },
    {
     "t": "ul",
     "items": [
      "Régime transitoire : oscillations amorties qui s'estompent.",
      "Régime permanent : oscillations à la fréquence de l'excitation.",
      "Résonance d'intensité : l'amplitude du courant est maximale à la fréquence de résonance f₀.",
      "Bande passante : intervalle de fréquences pour lesquelles l'intensité reste supérieure à I<sub>max</sub>/√2.",
      "Facteur de qualité Q = f₀/Δf (Δf = f₂ − f₁)."
     ]
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">f<sub>0</sub> = <span class=\"frac\"><span>1</span><span>2π√(LC)</span></span></span></div>"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">Q = <span class=\"frac\"><span>f<sub>0</sub></span><span>Δ f</span></span> = <span class=\"frac\"><span>L ω<sub>0</sub></span><span>R</span></span></span></div>"
    },
    {
     "t": "table",
     "head": [
      "Grandeur",
      "Expression",
      "Signification"
     ],
     "rows": [
      [
       "Fréquence de résonance",
       "f₀ = 1/(2π√(LC))",
       "Fréquence où I est maximal"
      ],
      [
       "Bande passante",
       "Δf = f₂ − f₁",
       "Largeur à I<sub>max</sub>/√2"
      ],
      [
       "Facteur de qualité",
       "Q = f₀/Δf",
       "Finesse de la résonance"
      ],
      [
       "Déphasage",
       "φ = arctan((Lω − 1/(Cω))/R)",
       "Entre u et i"
      ]
     ]
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Courbe de résonance d'intensité : pic à f₀, bande passante entre f₁ et f₂.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Courbe de resonance\"><line x1=\"40\" y1=\"180\" x2=\"440\" y2=\"180\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"180\" x2=\"40\" y2=\"30\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><path d=\"M40,175 C120,170 180,150 220,80 C230,50 250,40 260,40 C270,40 290,50 300,80 C340,150 400,170 440,175\" fill=\"none\" stroke=\"#d8a7ff\" stroke-width=\"2.5\"/><line x1=\"260\" y1=\"40\" x2=\"260\" y2=\"180\" stroke=\"#7fe3b0\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"260\" y=\"30\" text-anchor=\"middle\" fill=\"#7fe3b0\" font-size=\"11\" font-weight=\"700\">f0</text><line x1=\"200\" y1=\"110\" x2=\"320\" y2=\"110\" stroke=\"#ffd37f\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"330\" y=\"114\" fill=\"#ffd37f\" font-size=\"10\">I<sub>max</sub>/√2</text><text x=\"240\" y=\"195\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Courbe de resonance d'intensite : pic a f0, bande passante entre f1 et f2.</text></svg></figcaption></figure>"
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac STI, on demande souvent de tracer la courbe de résonance, de calculer f₀, Q et Δf, et d'expliquer le déphasage. Vérifie les unités (Hz, rad).",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "video",
     "title": "Introduction part1.webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Introduction part1.webm"
    },
    {
     "t": "video",
     "title": "Introduction part2.webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Introduction part2.webm"
    },
    {
     "t": "video",
     "title": "Influence de la fréquence d'excitation N sur la réponse du circuit RLC.webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Expérimentale\\Influence de la fréquence d'excitation N sur la réponse du circuit RLC.webm"
    },
    {
     "t": "video",
     "title": "La notion d'impédance.webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Expérimentale\\La notion d'impédance.webm"
    },
    {
     "t": "video",
     "title": "La phénomène de surtension.webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Expérimentale\\La phénomène de surtension.webm"
    },
    {
     "t": "video",
     "title": "Réponse du circuit RLC à une tension sinusoïdale.webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Expérimentale\\Réponse du circuit RLC à une tension sinusoïdale.webm"
    },
    {
     "t": "video",
     "title": "Vecteur de FRESNEL.webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Expérimentale\\Vecteur de FRESNEL.webm"
    },
    {
     "t": "video",
     "title": "Le Circuit Capacitif (part1).webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Théorique\\Le Circuit Capacitif (part1).webm"
    },
    {
     "t": "video",
     "title": "Le Circuit Capacitif (part2).webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Théorique\\Le Circuit Capacitif (part2).webm"
    },
    {
     "t": "video",
     "title": "Le Circuit Inductif.webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Théorique\\Le Circuit Inductif.webm"
    },
    {
     "t": "video",
     "title": "Le Circuit Résistif.webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Théorique\\Le Circuit Résistif.webm"
    },
    {
     "t": "video",
     "title": "Représentation de FRESNEL.webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Théorique\\Représentation de FRESNEL.webm"
    },
    {
     "t": "interactive",
     "kind": "forced-resonance",
     "caption": "Résonance : pic et facteur de qualité."
    },
    {
     "t": "video",
     "title": "Etude Théorique - Equation différentielle en i (part1).webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Théorique\\Etude Théorique - Equation différentielle en i (part1).webm"
    },
    {
     "t": "video",
     "title": "Etude Théorique - Equation différentielle en i (part2).webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Théorique\\Etude Théorique - Equation différentielle en i (part2).webm"
    },
    {
     "t": "h",
     "html": "1. Mise en équation"
    },
    {
     "t": "p",
     "html": "Un circuit RLC série est soumis à une tension sinusoïdale u(t) = U<sub>m</sub> cos(ω t). La loi des mailles donne :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">L <span class=\"frac\"><span>di</span><span>dt</span></span> + R i + <span class=\"frac\"><span>1</span><span>C</span></span> ∫ i dt = U<sub>m</sub> cos(ω t)</span></div>"
    },
    {
     "t": "p",
     "html": "Ou, en dérivant :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">L i'' + R i' + <span class=\"frac\"><span>i</span><span>C</span></span> = -ω U<sub>m</sub> sin(ω t)</span></div>"
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "La variable est le courant i(t). Le régime permanent est sinusoïdal à la fréquence ω de l'excitation.",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "2. Régime transitoire et permanent"
    },
    {
     "t": "ul",
     "items": [
      "Régime transitoire : solution de l'équation homogène (amortie), dépend des conditions initiales.",
      "Régime permanent : solution particulière sinusoïdale à la fréquence ω de l'excitation.",
      "Après quelques périodes, le transitoire s'estompe et seul le permanent subsiste."
     ]
    },
    {
     "t": "p",
     "html": "En régime permanent, l'intensité s'écrit i(t) = I<sub>m</sub> cos(ω t − φ), où I<sub>m</sub> et φ dépendent de ω."
    },
    {
     "t": "video",
     "title": "Influence de la fréquence d'excitation N sur la résonance d'intensité.webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Expérimentale\\Influence de la fréquence d'excitation N sur la résonance d'intensité.webm"
    },
    {
     "t": "h",
     "html": "3. Résonance d'intensité"
    },
    {
     "t": "p",
     "html": "L'amplitude de l'intensité est maximale lorsque la fréquence de l'excitation égale la fréquence de résonance :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">f<sub>0</sub> = <span class=\"frac\"><span>1</span><span>2π√(LC)</span></span></span></div>"
    },
    {
     "t": "p",
     "html": "À la résonance, le déphasage φ = 0 : le circuit est purement résistif (u et i en phase)."
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">I<sub>max</sub> = <span class=\"frac\"><span>U<sub>m</sub></span><span>R</span></span></span></div>"
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "La résonance se produit quand la réactance inductive égale la réactance capacitive : Lω = 1/(Cω).",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "4. Bande passante et facteur de qualité"
    },
    {
     "t": "p",
     "html": "La bande passante est l'intervalle de fréquences pour lesquelles I ≥ I<sub>max</sub>/√2 :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">Δ f = f<sub>2</sub> - f<sub>1</sub></span></div>"
    },
    {
     "t": "p",
     "html": "Le facteur de qualité mesure la finesse de la résonance :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">Q = <span class=\"frac\"><span>f<sub>0</sub></span><span>Δ f</span></span> = <span class=\"frac\"><span>L ω<sub>0</sub></span><span>R</span></span></span></div>"
    },
    {
     "t": "ul",
     "items": [
      "Q élevé : résonance fine, bande passante étroite.",
      "Q faible : résonance large, bande passante large."
     ]
    },
    {
     "t": "video",
     "title": "Notion de déphasage - Valeurs particulières de déphasage.webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Expérimentale\\Notion de déphasage - Valeurs particulières de déphasage.webm"
    },
    {
     "t": "video",
     "title": "Notion de déphasage et de décalage horaire.webm",
     "file": "Physique\\Les Oscillations éléctriques forces\\Etude Expérimentale\\Notion de déphasage et de décalage horaire.webm"
    },
    {
     "t": "h",
     "html": "5. Déphasage"
    },
    {
     "t": "p",
     "html": "Le déphasage entre la tension et le courant est :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">tan φ = <span class=\"frac\"><span>L ω - 1/(C ω)</span><span>R</span></span></span></div>"
    },
    {
     "t": "ul",
     "items": [
      "Si ω < ω₀ : le circuit est capacitif, φ < 0 (i en avance sur u).",
      "Si ω = ω₀ : φ = 0 (résonance).",
      "Si ω > ω₀ : le circuit est inductif, φ > 0 (i en retard sur u)."
     ]
    },
    {
     "t": "figure",
     "svg": "<svg class=\"fg\" viewBox=\"0 0 480 340\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Courbe de résonance d'intensité avec le pic à f₀ et la bande passante marquée (niveau Imax/√2).\"><defs><clipPath id=\"fg15-c\"><rect x=\"44\" y=\"18\" width=\"416\" height=\"290\"/></clipPath><pattern id=\"fg15-ha\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(216,167,255,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(216,167,255,.62)\" stroke-width=\"1.5\"/></pattern><pattern id=\"fg15-hb\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(127,227,176,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(127,227,176,.62)\" stroke-width=\"1.5\"/></pattern></defs><line class=\"fg-grid\" x1=\"113.3\" y1=\"18\" x2=\"113.3\" y2=\"308\"/><line class=\"fg-grid\" x1=\"182.7\" y1=\"18\" x2=\"182.7\" y2=\"308\"/><line class=\"fg-grid\" x1=\"252.0\" y1=\"18\" x2=\"252.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"321.3\" y1=\"18\" x2=\"321.3\" y2=\"308\"/><line class=\"fg-grid\" x1=\"390.7\" y1=\"18\" x2=\"390.7\" y2=\"308\"/><line class=\"fg-grid\" x1=\"44\" y1=\"259.7\" x2=\"460\" y2=\"259.7\"/><line class=\"fg-grid\" x1=\"44\" y1=\"211.3\" x2=\"460\" y2=\"211.3\"/><line class=\"fg-grid\" x1=\"44\" y1=\"163.0\" x2=\"460\" y2=\"163.0\"/><line class=\"fg-grid\" x1=\"44\" y1=\"114.7\" x2=\"460\" y2=\"114.7\"/><line class=\"fg-grid\" x1=\"44\" y1=\"66.3\" x2=\"460\" y2=\"66.3\"/><line class=\"fg-ax\" x1=\"44\" y1=\"308.0\" x2=\"466\" y2=\"308.0\"/><path class=\"fg-axh\" d=\"M 470 308.0 l -7 -3.5 l 0 7 z\"/><text class=\"fg-axl\" x=\"469\" y=\"302.0\" text-anchor=\"start\">x</text><line class=\"fg-ax\" x1=\"44.0\" y1=\"308\" x2=\"44.0\" y2=\"12\"/><path class=\"fg-axh\" d=\"M 44.0 8 l -3.5 7 l 7 0 z\"/><text class=\"fg-axl\" x=\"51.0\" y=\"20\" text-anchor=\"start\">y</text><text class=\"fg-tick\" x=\"44.0\" y=\"322.0\" text-anchor=\"middle\">0</text><text class=\"fg-tick\" x=\"113.3\" y=\"322.0\" text-anchor=\"middle\">1</text><text class=\"fg-tick\" x=\"182.7\" y=\"322.0\" text-anchor=\"middle\">2</text><text class=\"fg-tick\" x=\"252.0\" y=\"322.0\" text-anchor=\"middle\">3</text><text class=\"fg-tick\" x=\"321.3\" y=\"322.0\" text-anchor=\"middle\">4</text><text class=\"fg-tick\" x=\"390.7\" y=\"322.0\" text-anchor=\"middle\">5</text><text class=\"fg-tick\" x=\"460.0\" y=\"322.0\" text-anchor=\"middle\">6</text><text class=\"fg-tick\" x=\"38.0\" y=\"312.0\" text-anchor=\"end\">0</text><text class=\"fg-tick\" x=\"38.0\" y=\"263.7\" text-anchor=\"end\">1</text><text class=\"fg-tick\" x=\"38.0\" y=\"215.3\" text-anchor=\"end\">2</text><text class=\"fg-tick\" x=\"38.0\" y=\"167.0\" text-anchor=\"end\">3</text><text class=\"fg-tick\" x=\"38.0\" y=\"118.7\" text-anchor=\"end\">4</text><text class=\"fg-tick\" x=\"38.0\" y=\"70.3\" text-anchor=\"end\">5</text><text class=\"fg-tick\" x=\"38.0\" y=\"22.0\" text-anchor=\"end\">6</text><path class=\"fg-ca\" d=\"M 44.0 283.8 L 45.0 283.6 L 46.0 283.4 L 47.0 283.2 L 48.0 283.0 L 49.0 282.8 L 49.9 282.5 L 50.9 282.3 L 51.9 282.1 L 52.9 281.9 L 53.9 281.6 L 54.9 281.4 L 55.9 281.2 L 56.9 280.9 L 57.9 280.7 L 58.9 280.4 L 59.8 280.2 L 60.8 279.9 L 61.8 279.6 L 62.8 279.4 L 63.8 279.1 L 64.8 278.8 L 65.8 278.6 L 66.8 278.3 L 67.8 278.0 L 68.8 277.7 L 69.8 277.4 L 70.7 277.2 L 71.7 276.9 L 72.7 276.6 L 73.7 276.3 L 74.7 275.9 L 75.7 275.6 L 76.7 275.3 L 77.7 275.0 L 78.7 274.7 L 79.7 274.3 L 80.6 274.0 L 81.6 273.7 L 82.6 273.3 L 83.6 273.0 L 84.6 272.6 L 85.6 272.3 L 86.6 271.9 L 87.6 271.5 L 88.6 271.1 L 89.6 270.8 L 90.6 270.4 L 91.5 270.0 L 92.5 269.6 L 93.5 269.2 L 94.5 268.8 L 95.5 268.3 L 96.5 267.9 L 97.5 267.5 L 98.5 267.1 L 99.5 266.6 L 100.5 266.2 L 101.4 265.7 L 102.4 265.3 L 103.4 264.8 L 104.4 264.3 L 105.4 263.8 L 106.4 263.3 L 107.4 262.8 L 108.4 262.3 L 109.4 261.8 L 110.4 261.3 L 111.4 260.8 L 112.3 260.2 L 113.3 259.7 L 114.3 259.1 L 115.3 258.5 L 116.3 258.0 L 117.3 257.4 L 118.3 256.8 L 119.3 256.2 L 120.3 255.6 L 121.3 255.0 L 122.2 254.3 L 123.2 253.7 L 124.2 253.0 L 125.2 252.4 L 126.2 251.7 L 127.2 251.0 L 128.2 250.3 L 129.2 249.6 L 130.2 248.9 L 131.2 248.1 L 132.2 247.4 L 133.1 246.6 L 134.1 245.9 L 135.1 245.1 L 136.1 244.3 L 137.1 243.5 L 138.1 242.7 L 139.1 241.8 L 140.1 241.0 L 141.1 240.1 L 142.1 239.2 L 143.0 238.3 L 144.0 237.4 L 145.0 236.5 L 146.0 235.6 L 147.0 234.6 L 148.0 233.6 L 149.0 232.7 L 150.0 231.6 L 151.0 230.6 L 152.0 229.6 L 153.0 228.5 L 153.9 227.4 L 154.9 226.4 L 155.9 225.2 L 156.9 224.1 L 157.9 223.0 L 158.9 221.8 L 159.9 220.6 L 160.9 219.4 L 161.9 218.2 L 162.9 216.9 L 163.8 215.6 L 164.8 214.3 L 165.8 213.0 L 166.8 211.7 L 167.8 210.3 L 168.8 209.0 L 169.8 207.6 L 170.8 206.1 L 171.8 204.7 L 172.8 203.2 L 173.8 201.7 L 174.7 200.2 L 175.7 198.6 L 176.7 197.1 L 177.7 195.5 L 178.7 193.9 L 179.7 192.2 L 180.7 190.6 L 181.7 188.9 L 182.7 187.2 L 183.7 185.4 L 184.6 183.7 L 185.6 181.9 L 186.6 180.1 L 187.6 178.2 L 188.6 176.4 L 189.6 174.5 L 190.6 172.6 L 191.6 170.6 L 192.6 168.7 L 193.6 166.7 L 194.6 164.7 L 195.5 162.7 L 196.5 160.6 L 197.5 158.6 L 198.5 156.5 L 199.5 154.4 L 200.5 152.3 L 201.5 150.1 L 202.5 148.0 L 203.5 145.8 L 204.5 143.6 L 205.4 141.4 L 206.4 139.2 L 207.4 137.0 L 208.4 134.8 L 209.4 132.5 L 210.4 130.3 L 211.4 128.1 L 212.4 125.8 L 213.4 123.6 L 214.4 121.3 L 215.4 119.1 L 216.3 116.9 L 217.3 114.7 L 218.3 112.5 L 219.3 110.3 L 220.3 108.1 L 221.3 106.0 L 222.3 103.8 L 223.3 101.7 L 224.3 99.7 L 225.3 97.6 L 226.2 95.6 L 227.2 93.7 L 228.2 91.8 L 229.2 89.9 L 230.2 88.1 L 231.2 86.3 L 232.2 84.6 L 233.2 82.9 L 234.2 81.3 L 235.2 79.8 L 236.2 78.3 L 237.1 76.9 L 238.1 75.6 L 239.1 74.4 L 240.1 73.2 L 241.1 72.2 L 242.1 71.2 L 243.1 70.3 L 244.1 69.4 L 245.1 68.7 L 246.1 68.1 L 247.0 67.6 L 248.0 67.1 L 249.0 66.8 L 250.0 66.5 L 251.0 66.4 L 252.0 66.3 L 253.0 66.4 L 254.0 66.5 L 255.0 66.8 L 256.0 67.1 L 257.0 67.6 L 257.9 68.1 L 258.9 68.7 L 259.9 69.4 L 260.9 70.3 L 261.9 71.2 L 262.9 72.2 L 263.9 73.2 L 264.9 74.4 L 265.9 75.6 L 266.9 76.9 L 267.8 78.3 L 268.8 79.8 L 269.8 81.3 L 270.8 82.9 L 271.8 84.6 L 272.8 86.3 L 273.8 88.1 L 274.8 89.9 L 275.8 91.8 L 276.8 93.7 L 277.8 95.6 L 278.7 97.6 L 279.7 99.7 L 280.7 101.7 L 281.7 103.8 L 282.7 106.0 L 283.7 108.1 L 284.7 110.3 L 285.7 112.5 L 286.7 114.7 L 287.7 116.9 L 288.6 119.1 L 289.6 121.3 L 290.6 123.6 L 291.6 125.8 L 292.6 128.1 L 293.6 130.3 L 294.6 132.5 L 295.6 134.8 L 296.6 137.0 L 297.6 139.2 L 298.6 141.4 L 299.5 143.6 L 300.5 145.8 L 301.5 148.0 L 302.5 150.1 L 303.5 152.3 L 304.5 154.4 L 305.5 156.5 L 306.5 158.6 L 307.5 160.6 L 308.5 162.7 L 309.4 164.7 L 310.4 166.7 L 311.4 168.7 L 312.4 170.6 L 313.4 172.6 L 314.4 174.5 L 315.4 176.4 L 316.4 178.2 L 317.4 180.1 L 318.4 181.9 L 319.4 183.7 L 320.3 185.4 L 321.3 187.2 L 322.3 188.9 L 323.3 190.6 L 324.3 192.2 L 325.3 193.9 L 326.3 195.5 L 327.3 197.1 L 328.3 198.6 L 329.3 200.2 L 330.2 201.7 L 331.2 203.2 L 332.2 204.7 L 333.2 206.1 L 334.2 207.6 L 335.2 209.0 L 336.2 210.3 L 337.2 211.7 L 338.2 213.0 L 339.2 214.3 L 340.2 215.6 L 341.1 216.9 L 342.1 218.2 L 343.1 219.4 L 344.1 220.6 L 345.1 221.8 L 346.1 223.0 L 347.1 224.1 L 348.1 225.2 L 349.1 226.4 L 350.1 227.4 L 351.0 228.5 L 352.0 229.6 L 353.0 230.6 L 354.0 231.6 L 355.0 232.7 L 356.0 233.6 L 357.0 234.6 L 358.0 235.6 L 359.0 236.5 L 360.0 237.4 L 361.0 238.3 L 361.9 239.2 L 362.9 240.1 L 363.9 241.0 L 364.9 241.8 L 365.9 242.7 L 366.9 243.5 L 367.9 244.3 L 368.9 245.1 L 369.9 245.9 L 370.9 246.6 L 371.8 247.4 L 372.8 248.1 L 373.8 248.9 L 374.8 249.6 L 375.8 250.3 L 376.8 251.0 L 377.8 251.7 L 378.8 252.4 L 379.8 253.0 L 380.8 253.7 L 381.8 254.3 L 382.7 255.0 L 383.7 255.6 L 384.7 256.2 L 385.7 256.8 L 386.7 257.4 L 387.7 258.0 L 388.7 258.5 L 389.7 259.1 L 390.7 259.7 L 391.7 260.2 L 392.6 260.8 L 393.6 261.3 L 394.6 261.8 L 395.6 262.3 L 396.6 262.8 L 397.6 263.3 L 398.6 263.8 L 399.6 264.3 L 400.6 264.8 L 401.6 265.3 L 402.6 265.7 L 403.5 266.2 L 404.5 266.6 L 405.5 267.1 L 406.5 267.5 L 407.5 267.9 L 408.5 268.3 L 409.5 268.8 L 410.5 269.2 L 411.5 269.6 L 412.5 270.0 L 413.4 270.4 L 414.4 270.8 L 415.4 271.1 L 416.4 271.5 L 417.4 271.9 L 418.4 272.3 L 419.4 272.6 L 420.4 273.0 L 421.4 273.3 L 422.4 273.7 L 423.4 274.0 L 424.3 274.3 L 425.3 274.7 L 426.3 275.0 L 427.3 275.3 L 428.3 275.6 L 429.3 275.9 L 430.3 276.3 L 431.3 276.6 L 432.3 276.9 L 433.3 277.2 L 434.2 277.4 L 435.2 277.7 L 436.2 278.0 L 437.2 278.3 L 438.2 278.6 L 439.2 278.8 L 440.2 279.1 L 441.2 279.4 L 442.2 279.6 L 443.2 279.9 L 444.2 280.2 L 445.1 280.4 L 446.1 280.7 L 447.1 280.9 L 448.1 281.2 L 449.1 281.4 L 450.1 281.6 L 451.1 281.9 L 452.1 282.1 L 453.1 282.3 L 454.1 282.5 L 455.0 282.8 L 456.0 283.0 L 457.0 283.2 L 458.0 283.4 L 459.0 283.6 L 460.0 283.8\" clip-path=\"url(#fg15-c)\"/></svg>",
     "caption": "Courbe de résonance d'intensité avec le pic à f₀ et la bande passante marquée (niveau I<sub>max</sub>/√2)."
    },
    {
     "t": "h",
     "html": "6. Méthode pour un exercice type BAC"
    },
    {
     "t": "ol",
     "items": [
      "Identifier L, C, R et la fréquence d'excitation.",
      "Calculer f₀ et vérifier si on est à la résonance.",
      "Calculer I<sub>max</sub>, Δf et Q.",
      "Déterminer le déphasage φ.",
      "Tracer la courbe de résonance."
     ]
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Pour un exercice type BAC : calcule f₀, Q, Δf et φ, trace la courbe de résonance. N'oublie pas de justifier le déphasage selon le régime.",
     "title": "Le conseil BAC"
    }
   ],
   "exercises": [
    {
     "title": "Fréquence de résonance",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Un circuit RLC série a L = 0,1 H et C = 10 μF. Calculer f₀."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "f₀ = 1/(2π√(LC)) = 1/(2π√(0,1 × 10×10⁻⁶)) = 1/(2π√(10⁻⁶)) = 1/(2π × 10⁻³) = 1/0,00628 ≈ 159 Hz."
       }
      ]
     },
     "id": "08-ex1"
    },
    {
     "title": "Intensité maximale",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Un circuit RLC série a R = 50 Ω et U<sub>m</sub> = 10 V. Calculer I<sub>max</sub> à la résonance."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "À la résonance, I<sub>max</sub> = U<sub>m</sub>/R = 10/50 = 0,2 A."
       }
      ]
     },
     "id": "08-ex2"
    },
    {
     "title": "Facteur de qualité",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Un circuit RLC série a L = 0,05 H, C = 2 μF, R = 10 Ω. Calculer f₀, Q et Δf."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "f₀ = 1/(2π√(0,05 × 2×10⁻⁶)) = 1/(2π√(10⁻⁷)) = 1/(2π × 3,16×10⁻⁴) ≈ 503 Hz. Q = Lω₀/R = 0,05 × 3162 / 10 ≈ 15,8. Δf = f₀/Q ≈ 503/15,8 ≈ 31,8 Hz."
       }
      ]
     },
     "id": "08-ex3"
    },
    {
     "title": "Déphasage",
     "level": "Difficile",
     "statement": [
      {
       "t": "p",
       "html": "Un circuit RLC série a R = 20 Ω, L = 0,1 H, C = 10 μF. L'excitation est à f = 100 Hz. Calculer le déphasage φ."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "ω = 2π × 100 = 628 rad/s. Lω = 62,8 Ω. 1/(Cω) = 1/(10×10⁻⁶ × 628) = 1/0,00628 = 159 Ω. tan φ = (62,8 − 159)/20 = −96,2/20 = −4,81. φ ≈ arctan(−4,81) ≈ −78,3°. Le circuit est capacitif."
       }
      ]
     },
     "id": "08-ex4"
    }
   ],
   "quiz": [
    {
     "q": "La fréquence de résonance d'un circuit RLC série est :",
     "options": [
      "f₀ = 1/(2π√(LC))",
      "f₀ = 1/(2π L C)",
      "f₀ = √(LC)",
      "f₀ = R/(2π L)"
     ],
     "a": 0,
     "why": "f₀ = 1/(2π√(LC))."
    },
    {
     "q": "À la résonance, le déphasage entre u et i est :",
     "options": [
      "φ = 90°",
      "φ = 0°",
      "φ = −90°",
      "φ = 180°"
     ],
     "a": 1,
     "why": "À la résonance, Lω = 1/(Cω) : φ = 0 (u et i en phase)."
    },
    {
     "q": "Le facteur de qualité Q d'un circuit RLC est :",
     "options": [
      "Q = R/(Lω₀)",
      "Q = Lω₀/R",
      "Q = Cω₀/R",
      "Q = R C ω₀"
     ],
     "a": 1,
     "why": "Q = Lω₀/R = f₀/Δf."
    },
    {
     "q": "La bande passante Δf correspond à :",
     "options": [
      "I ≥ I<sub>max</sub>",
      "I ≥ I<sub>max</sub>/2",
      "I ≥ I<sub>max</sub>/√2",
      "I ≥ 0"
     ],
     "a": 2,
     "why": "Δf = f₂ − f₁ où I = I<sub>max</sub>/√2."
    },
    {
     "q": "Si la fréquence d'excitation est inférieure à f₀, le circuit est :",
     "options": [
      "inductif",
      "capacitif",
      "résistif",
      "neutre"
     ],
     "a": 1,
     "why": "ω < ω₀ : la réactance capacitive domine, le circuit est capacitif."
    }
   ],
   "bac": [
    {
     "title": "Oscillations électriques forcées (écrit)",
     "points": "6 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice d'entraînement rédigé pour ce site, au format de l'épreuve écrite Sciences physiques (section SI).</i>"
      },
      {
       "t": "p",
       "html": "Un circuit RLC série a L = 0,1 H, C = 10 μF, R = 20 Ω. Il est soumis à une tension sinusoïdale de fréquence variable."
      },
      {
       "t": "ol",
       "items": [
        "Calculer la fréquence de résonance f₀. (1,5 pt)",
        "Calculer l'intensité maximale I<sub>max</sub> pour U<sub>m</sub> = 5 V. (1 pt)",
        "Calculer le facteur de qualité Q et la bande passante Δf. (2 pts)",
        "Déterminer le déphasage pour f = 100 Hz. (1,5 pt)"
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "1) Fréquence de résonance"
      },
      {
       "t": "p",
       "html": "f₀ = 1/(2π√(0,1 × 10×10⁻⁶)) = 1/(2π × 10⁻³) ≈ 159 Hz."
      },
      {
       "t": "h3",
       "html": "2) Intensité maximale"
      },
      {
       "t": "p",
       "html": "I<sub>max</sub> = U<sub>m</sub>/R = 5/20 = 0,25 A."
      },
      {
       "t": "h3",
       "html": "3) Facteur de qualité et bande passante"
      },
      {
       "t": "p",
       "html": "ω₀ = 2π f₀ ≈ 1000 rad/s. Q = Lω₀/R = 0,1 × 1000/20 = 5. Δf = f₀/Q = 159/5 ≈ 31,8 Hz."
      },
      {
       "t": "h3",
       "html": "4) Déphasage à 100 Hz"
      },
      {
       "t": "p",
       "html": "ω = 2π × 100 = 628 rad/s. Lω = 62,8 Ω. 1/(Cω) = 1/(10×10⁻⁶ × 628) = 159 Ω. tan φ = (62,8 − 159)/20 = −4,81. φ ≈ −78,3° (capacitif)."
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
         "1) f₀",
         "1,5 pt"
        ],
        [
         "2) I<sub>max</sub>",
         "1 pt"
        ],
        [
         "3) Q et Δf",
         "2 pts"
        ],
        [
         "4) Déphasage",
         "1,5 pt"
        ]
       ]
      }
     ]
    },
    {
     "title": "Exercice pratique — Résonance d'un circuit RLC (pratique)",
     "points": "4 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice pratique : manipulation de laboratoire.</i>"
      },
      {
       "t": "p",
       "html": "On dispose d'un circuit RLC, d'un générateur BF et d'un oscilloscope."
      },
      {
       "t": "ol",
       "items": [
        "Faire varier la fréquence et mesurer l'intensité.",
        "Repérer la fréquence de résonance (pic d'intensité).",
        "Mesurer la bande passante et calculer Q."
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "Correction"
      },
      {
       "t": "p",
       "html": "La courbe I(f) présente un pic à f₀."
      },
      {
       "t": "p",
       "html": "La bande passante est mesurée au niveau I<sub>max</sub>/√2."
      },
      {
       "t": "p",
       "html": "Le facteur de qualité calculé est cohérent avec Q = Lω₀/R."
      }
     ]
    }
   ],
   "id": "08"
  },
  {
   "num": 9,
   "title": "Les filtres",
   "subtitle": "Filtre passe-bas, passe-haut, passe-bande, filtre RC, gain, courbe de réponse, fréquence de coupure, diagramme de Bode.",
   "tags": [
    "filtres",
    "passe-bas",
    "passe-haut",
    "passe-bande",
    "RC",
    "gain",
    "fréquence de coupure",
    "Bode"
   ],
   "videos": [
    {
     "title": "Bande passante et fréquence de coupure.webm",
     "file": "Physique\\Les filtres\\Bande passante et fréquence de coupure.webm"
    },
    {
     "title": "Définitions- Filtrage de signaux éléctriques et filtre.webm",
     "file": "Physique\\Les filtres\\Définitions- Filtrage de signaux éléctriques et filtre.webm"
    },
    {
     "title": "Filtre passe bande (Gain, fréquence de coupure, bande passante et courbe de).webm",
     "file": "Physique\\Les filtres\\Filtre passe bande (Gain, fréquence de coupure, bande passante et courbe de).webm"
    },
    {
     "title": "Filtre passe bande (Schéma et équation différentielle).webm",
     "file": "Physique\\Les filtres\\Filtre passe bande (Schéma et équation différentielle).webm"
    },
    {
     "title": "Filtre passe bande (Transmittance) rectifié.webm",
     "file": "Physique\\Les filtres\\Filtre passe bande (Transmittance) rectifié.webm"
    },
    {
     "title": "Filtre passe bas actif (Equation différentielle).webm",
     "file": "Physique\\Les filtres\\Filtre passe bas actif (Equation différentielle).webm"
    },
    {
     "title": "Filtre passe bas actif (Gain, Fréquence de coupure et Allure de la courbe d).webm",
     "file": "Physique\\Les filtres\\Filtre passe bas actif (Gain, Fréquence de coupure et Allure de la courbe d).webm"
    },
    {
     "title": "Filtre passe bas actif (La transmittance).webm",
     "file": "Physique\\Les filtres\\Filtre passe bas actif (La transmittance).webm"
    },
    {
     "title": "Filtre passe bas passif (Déphasage, fréquence de coupure et bande passante).webm",
     "file": "Physique\\Les filtres\\Filtre passe bas passif (Déphasage, fréquence de coupure et bande passante).webm"
    },
    {
     "title": "Filtre passe bas passif (Schéma et équation différentielle).webm",
     "file": "Physique\\Les filtres\\Filtre passe bas passif (Schéma et équation différentielle).webm"
    },
    {
     "title": "Filtre passe bas passif (Transmittance et gain).webm",
     "file": "Physique\\Les filtres\\Filtre passe bas passif (Transmittance et gain).webm"
    },
    {
     "title": "Filtre passe haut (Schéma et équation différentielle).webm",
     "file": "Physique\\Les filtres\\Filtre passe haut (Schéma et équation différentielle).webm"
    },
    {
     "title": "Filtre passe haut passif (Gain, Déphasage, fréquence de coupure, bande).webm",
     "file": "Physique\\Les filtres\\Filtre passe haut passif (Gain, Déphasage, fréquence de coupure, bande).webm"
    },
    {
     "title": "Filtre passe haut passif (Transmittance).webm",
     "file": "Physique\\Les filtres\\Filtre passe haut passif (Transmittance).webm"
    },
    {
     "title": "Fonction de transfert et gain d'un filtre.webm",
     "file": "Physique\\Les filtres\\Fonction de transfert et gain d'un filtre.webm"
    }
   ],
   "summary": [
    {
     "t": "note",
     "kind": "info",
     "html": "<b>Filtre</b> : circuit qui laisse passer certaines fréquences et atténue les autres. Un filtre est caractérisé par sa fonction de transfert H(ω) et son gain G.",
     "title": "Définition"
    },
    {
     "t": "p",
     "html": "Les filtres se classent selon la bande de fréquences transmise."
    },
    {
     "t": "ul",
     "items": [
      "Passe-bas : transmet les basses fréquences, atténue les hautes.",
      "Passe-haut : transmet les hautes fréquences, atténue les basses.",
      "Passe-bande : transmet une bande de fréquences autour de f₀.",
      "Passe-tout : transmet toutes les fréquences (modification de phase)."
     ]
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">G = 20 log10 |H|  (dB)</span></div>"
    },
    {
     "t": "table",
     "head": [
      "Filtre",
      "Gain à basse fréquence",
      "Gain à haute fréquence",
      "Fréquence de coupure"
     ],
     "rows": [
      [
       "Passe-bas",
       "G<sub>max</sub>",
       "0",
       "f<sub>c</sub> = 1/(2π R C)"
      ],
      [
       "Passe-haut",
       "0",
       "G<sub>max</sub>",
       "f<sub>c</sub> = 1/(2π R C)"
      ],
      [
       "Passe-bande",
       "0",
       "0",
       "f₁, f₂ (bande passante)"
      ]
     ]
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Courbes de réponse : passe-bas (violet), passe-haut (vert), passe-bande (jaune).<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Reponses des filtres\"><line x1=\"40\" y1=\"180\" x2=\"440\" y2=\"180\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"180\" x2=\"40\" y2=\"30\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><path d=\"M40,40 L200,40 C240,40 260,170 440,175\" fill=\"none\" stroke=\"#d8a7ff\" stroke-width=\"2.5\"/><path d=\"M40,175 C180,170 200,40 240,40 L440,40\" fill=\"none\" stroke=\"#7fe3b0\" stroke-width=\"2.5\"/><path d=\"M40,175 C120,170 180,40 240,40 C300,40 360,170 440,175\" fill=\"none\" stroke=\"#ffd37f\" stroke-width=\"2.5\"/><text x=\"120\" y=\"30\" fill=\"#d8a7ff\" font-size=\"10\">passe-bas</text><text x=\"300\" y=\"30\" fill=\"#7fe3b0\" font-size=\"10\">passe-haut</text><text x=\"240\" y=\"25\" fill=\"#ffd37f\" font-size=\"10\">passe-bande</text><text x=\"240\" y=\"195\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Courbes de reponse : passe-bas, passe-haut, passe-bande.</text></svg></figcaption></figure>"
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Schéma d'un filtre RC passe-bas : R en série, C en dérivation.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Filtre RC passe-bas\"><line x1=\"60\" y1=\"100\" x2=\"120\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><rect x=\"120\" y=\"88\" width=\"50\" height=\"24\" rx=\"4\" fill=\"rgba(216,167,255,.12)\" stroke=\"#d8a7ff\" stroke-width=\"1.5\"/><text x=\"145\" y=\"105\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">R</text><line x1=\"170\" y1=\"100\" x2=\"210\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><rect x=\"210\" y=\"70\" width=\"8\" height=\"60\" fill=\"#ffd37f\" stroke=\"#ffd37f\" stroke-width=\"1\"/><rect x=\"242\" y=\"70\" width=\"8\" height=\"60\" fill=\"#ffd37f\" stroke=\"#ffd37f\" stroke-width=\"1\"/><text x=\"236\" y=\"60\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">C</text><line x1=\"250\" y1=\"100\" x2=\"300\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><circle cx=\"300\" cy=\"100\" r=\"4\" fill=\"#d8a7ff\"/><circle cx=\"60\" cy=\"100\" r=\"4\" fill=\"#d8a7ff\"/><text x=\"100\" y=\"75\" fill=\"#8f84ad\" font-size=\"10\">e(t)</text><text x=\"310\" y=\"75\" fill=\"#8f84ad\" font-size=\"10\">s(t)</text><text x=\"240\" y=\"175\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Filtre RC passe-bas : R en serie, C en derivation.</text></svg></figcaption></figure>"
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac STI, on demande souvent de tracer la courbe de réponse, de calculer f<sub>c</sub> et de déterminer le gain à une fréquence donnée. Vérifie les unités (Hz, dB).",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "interactive",
     "kind": "forced-resonance",
     "caption": "Gain d’un filtre : fréquence de coupure."
    },
    {
     "t": "video",
     "title": "Fonction de transfert et gain d'un filtre.webm",
     "file": "Physique\\Les filtres\\Fonction de transfert et gain d'un filtre.webm"
    },
    {
     "t": "h",
     "html": "1. Fonction de transfert et gain"
    },
    {
     "t": "p",
     "html": "Un filtre est caractérisé par sa fonction de transfert H(jω) = S(ω)/E(ω), où S est la tension de sortie et E la tension d'entrée."
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">H(jω) = <span class=\"frac\"><span>S</span><span>E</span></span></span></div>"
    },
    {
     "t": "p",
     "html": "Le gain en décibels est :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">G (dB) = 20 log10 |H(jω)|</span></div>"
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "Le gain exprime l'amplification (ou l'atténuation) du filtre en fonction de la fréquence.",
     "title": "Astuce"
    },
    {
     "t": "video",
     "title": "Définitions- Filtrage de signaux éléctriques et filtre.webm",
     "file": "Physique\\Les filtres\\Définitions- Filtrage de signaux éléctriques et filtre.webm"
    },
    {
     "t": "video",
     "title": "Filtre passe bas actif (Equation différentielle).webm",
     "file": "Physique\\Les filtres\\Filtre passe bas actif (Equation différentielle).webm"
    },
    {
     "t": "video",
     "title": "Filtre passe bas actif (Gain, Fréquence de coupure et Allure de la courbe d).webm",
     "file": "Physique\\Les filtres\\Filtre passe bas actif (Gain, Fréquence de coupure et Allure de la courbe d).webm"
    },
    {
     "t": "video",
     "title": "Filtre passe bas actif (La transmittance).webm",
     "file": "Physique\\Les filtres\\Filtre passe bas actif (La transmittance).webm"
    },
    {
     "t": "video",
     "title": "Filtre passe bas passif (Déphasage, fréquence de coupure et bande passante).webm",
     "file": "Physique\\Les filtres\\Filtre passe bas passif (Déphasage, fréquence de coupure et bande passante).webm"
    },
    {
     "t": "video",
     "title": "Filtre passe bas passif (Schéma et équation différentielle).webm",
     "file": "Physique\\Les filtres\\Filtre passe bas passif (Schéma et équation différentielle).webm"
    },
    {
     "t": "video",
     "title": "Filtre passe bas passif (Transmittance et gain).webm",
     "file": "Physique\\Les filtres\\Filtre passe bas passif (Transmittance et gain).webm"
    },
    {
     "t": "h",
     "html": "2. Filtre passe-bas RC"
    },
    {
     "t": "p",
     "html": "Un filtre passe-bas RC est constitué d'une résistance R en série et d'un condensateur C en dérivation (sortie aux bornes de C)."
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">H(jω) = <span class=\"frac\"><span>1</span><span>1 + j ω R C</span></span></span></div>"
    },
    {
     "t": "p",
     "html": "Le gain est :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">|H| = <span class=\"frac\"><span>1</span><span>√(1 + (ω R C)²)</span></span></span></div>"
    },
    {
     "t": "p",
     "html": "La fréquence de coupure (à −3 dB) est :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">f<sub>c</sub> = <span class=\"frac\"><span>1</span><span>2π R C</span></span></span></div>"
    },
    {
     "t": "ul",
     "items": [
      "Pour f ≪ f<sub>c</sub> : gain ≈ 0 dB (signal transmis).",
      "Pour f = f<sub>c</sub> : gain = −3 dB.",
      "Pour f ≫ f<sub>c</sub> : gain décroît de 20 dB par décade."
     ]
    },
    {
     "t": "video",
     "title": "Filtre passe haut (Schéma et équation différentielle).webm",
     "file": "Physique\\Les filtres\\Filtre passe haut (Schéma et équation différentielle).webm"
    },
    {
     "t": "video",
     "title": "Filtre passe haut passif (Gain, Déphasage, fréquence de coupure, bande).webm",
     "file": "Physique\\Les filtres\\Filtre passe haut passif (Gain, Déphasage, fréquence de coupure, bande).webm"
    },
    {
     "t": "video",
     "title": "Filtre passe haut passif (Transmittance).webm",
     "file": "Physique\\Les filtres\\Filtre passe haut passif (Transmittance).webm"
    },
    {
     "t": "h",
     "html": "3. Filtre passe-haut RC"
    },
    {
     "t": "p",
     "html": "Un filtre passe-haut RC est constitué d'un condensateur C en série et d'une résistance R en dérivation (sortie aux bornes de R)."
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">H(jω) = <span class=\"frac\"><span>j ω R C</span><span>1 + j ω R C</span></span></span></div>"
    },
    {
     "t": "p",
     "html": "La fréquence de coupure est la même : f<sub>c</sub> = 1/(2π R C)."
    },
    {
     "t": "ul",
     "items": [
      "Pour f ≪ f<sub>c</sub> : gain ≈ 0 (signal atténué).",
      "Pour f = f<sub>c</sub> : gain = −3 dB.",
      "Pour f ≫ f<sub>c</sub> : gain ≈ 0 dB (signal transmis)."
     ]
    },
    {
     "t": "video",
     "title": "Bande passante et fréquence de coupure.webm",
     "file": "Physique\\Les filtres\\Bande passante et fréquence de coupure.webm"
    },
    {
     "t": "video",
     "title": "Filtre passe bande (Gain, fréquence de coupure, bande passante et courbe de).webm",
     "file": "Physique\\Les filtres\\Filtre passe bande (Gain, fréquence de coupure, bande passante et courbe de).webm"
    },
    {
     "t": "video",
     "title": "Filtre passe bande (Schéma et équation différentielle).webm",
     "file": "Physique\\Les filtres\\Filtre passe bande (Schéma et équation différentielle).webm"
    },
    {
     "t": "video",
     "title": "Filtre passe bande (Transmittance) rectifié.webm",
     "file": "Physique\\Les filtres\\Filtre passe bande (Transmittance) rectifié.webm"
    },
    {
     "t": "h",
     "html": "4. Filtre passe-bande"
    },
    {
     "t": "p",
     "html": "Un filtre passe-bande transmet une bande de fréquences autour de la fréquence centrale f₀."
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">f<sub>0</sub> = <span class=\"frac\"><span>1</span><span>2π√(LC)</span></span></span></div>"
    },
    {
     "t": "p",
     "html": "La bande passante est Δf = f₂ − f₁, et le facteur de qualité Q = f₀/Δf."
    },
    {
     "t": "ul",
     "items": [
      "Passe-bande actif : utilise un amplificateur opérationnel.",
      "Passe-bande passif : circuit RLC série."
     ]
    },
    {
     "t": "h",
     "html": "5. Diagramme de Bode"
    },
    {
     "t": "p",
     "html": "Le diagramme de Bode représente le gain G (dB) et la phase φ en fonction de log f."
    },
    {
     "t": "ul",
     "items": [
      "Gain : courbe avec pente de 0 ou ±20 dB/décade selon le filtre.",
      "Phase : courbe de 0 à ±90° (ou ±180°).",
      "Fréquence de coupure : point où le gain vaut −3 dB."
     ]
    },
    {
     "t": "figure",
     "svg": "<svg class=\"fg\" viewBox=\"0 0 480 340\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Courbe de réponse d'un filtre passe-bas : gain en fonction de la fréquence (fc marquée).\"><defs><clipPath id=\"fg16-c\"><rect x=\"44\" y=\"18\" width=\"416\" height=\"290\"/></clipPath><pattern id=\"fg16-ha\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(216,167,255,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(216,167,255,.62)\" stroke-width=\"1.5\"/></pattern><pattern id=\"fg16-hb\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(127,227,176,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(127,227,176,.62)\" stroke-width=\"1.5\"/></pattern></defs><line class=\"fg-grid\" x1=\"113.3\" y1=\"18\" x2=\"113.3\" y2=\"308\"/><line class=\"fg-grid\" x1=\"182.7\" y1=\"18\" x2=\"182.7\" y2=\"308\"/><line class=\"fg-grid\" x1=\"252.0\" y1=\"18\" x2=\"252.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"321.3\" y1=\"18\" x2=\"321.3\" y2=\"308\"/><line class=\"fg-grid\" x1=\"390.7\" y1=\"18\" x2=\"390.7\" y2=\"308\"/><line class=\"fg-grid\" x1=\"44\" y1=\"259.7\" x2=\"460\" y2=\"259.7\"/><line class=\"fg-grid\" x1=\"44\" y1=\"211.3\" x2=\"460\" y2=\"211.3\"/><line class=\"fg-grid\" x1=\"44\" y1=\"163.0\" x2=\"460\" y2=\"163.0\"/><line class=\"fg-grid\" x1=\"44\" y1=\"114.7\" x2=\"460\" y2=\"114.7\"/><line class=\"fg-grid\" x1=\"44\" y1=\"66.3\" x2=\"460\" y2=\"66.3\"/><line class=\"fg-ax\" x1=\"44\" y1=\"308.0\" x2=\"466\" y2=\"308.0\"/><path class=\"fg-axh\" d=\"M 470 308.0 l -7 -3.5 l 0 7 z\"/><text class=\"fg-axl\" x=\"469\" y=\"302.0\" text-anchor=\"start\">x</text><line class=\"fg-ax\" x1=\"44.0\" y1=\"308\" x2=\"44.0\" y2=\"12\"/><path class=\"fg-axh\" d=\"M 44.0 8 l -3.5 7 l 7 0 z\"/><text class=\"fg-axl\" x=\"51.0\" y=\"20\" text-anchor=\"start\">y</text><text class=\"fg-tick\" x=\"44.0\" y=\"322.0\" text-anchor=\"middle\">0</text><text class=\"fg-tick\" x=\"113.3\" y=\"322.0\" text-anchor=\"middle\">1</text><text class=\"fg-tick\" x=\"182.7\" y=\"322.0\" text-anchor=\"middle\">2</text><text class=\"fg-tick\" x=\"252.0\" y=\"322.0\" text-anchor=\"middle\">3</text><text class=\"fg-tick\" x=\"321.3\" y=\"322.0\" text-anchor=\"middle\">4</text><text class=\"fg-tick\" x=\"390.7\" y=\"322.0\" text-anchor=\"middle\">5</text><text class=\"fg-tick\" x=\"460.0\" y=\"322.0\" text-anchor=\"middle\">6</text><text class=\"fg-tick\" x=\"38.0\" y=\"312.0\" text-anchor=\"end\">0</text><text class=\"fg-tick\" x=\"38.0\" y=\"263.7\" text-anchor=\"end\">1</text><text class=\"fg-tick\" x=\"38.0\" y=\"215.3\" text-anchor=\"end\">2</text><text class=\"fg-tick\" x=\"38.0\" y=\"167.0\" text-anchor=\"end\">3</text><text class=\"fg-tick\" x=\"38.0\" y=\"118.7\" text-anchor=\"end\">4</text><text class=\"fg-tick\" x=\"38.0\" y=\"70.3\" text-anchor=\"end\">5</text><text class=\"fg-tick\" x=\"38.0\" y=\"22.0\" text-anchor=\"end\">6</text><path class=\"fg-ca\" d=\"M 44.0 66.3 L 45.0 66.3 L 46.0 66.4 L 47.0 66.4 L 48.0 66.4 L 49.0 66.5 L 49.9 66.5 L 50.9 66.6 L 51.9 66.7 L 52.9 66.8 L 53.9 66.9 L 54.9 67.0 L 55.9 67.1 L 56.9 67.3 L 57.9 67.4 L 58.9 67.6 L 59.8 67.7 L 60.8 67.9 L 61.8 68.1 L 62.8 68.3 L 63.8 68.5 L 64.8 68.7 L 65.8 69.0 L 66.8 69.2 L 67.8 69.4 L 68.8 69.7 L 69.8 70.0 L 70.7 70.3 L 71.7 70.6 L 72.7 70.9 L 73.7 71.2 L 74.7 71.5 L 75.7 71.8 L 76.7 72.2 L 77.7 72.5 L 78.7 72.9 L 79.7 73.2 L 80.6 73.6 L 81.6 74.0 L 82.6 74.4 L 83.6 74.8 L 84.6 75.2 L 85.6 75.6 L 86.6 76.1 L 87.6 76.5 L 88.6 76.9 L 89.6 77.4 L 90.6 77.9 L 91.5 78.3 L 92.5 78.8 L 93.5 79.3 L 94.5 79.8 L 95.5 80.3 L 96.5 80.8 L 97.5 81.3 L 98.5 81.8 L 99.5 82.4 L 100.5 82.9 L 101.4 83.5 L 102.4 84.0 L 103.4 84.6 L 104.4 85.1 L 105.4 85.7 L 106.4 86.3 L 107.4 86.9 L 108.4 87.5 L 109.4 88.1 L 110.4 88.7 L 111.4 89.3 L 112.3 89.9 L 113.3 90.5 L 114.3 91.1 L 115.3 91.8 L 116.3 92.4 L 117.3 93.0 L 118.3 93.7 L 119.3 94.3 L 120.3 95.0 L 121.3 95.6 L 122.2 96.3 L 123.2 97.0 L 124.2 97.6 L 125.2 98.3 L 126.2 99.0 L 127.2 99.7 L 128.2 100.4 L 129.2 101.0 L 130.2 101.7 L 131.2 102.4 L 132.2 103.1 L 133.1 103.8 L 134.1 104.5 L 135.1 105.2 L 136.1 106.0 L 137.1 106.7 L 138.1 107.4 L 139.1 108.1 L 140.1 108.8 L 141.1 109.6 L 142.1 110.3 L 143.0 111.0 L 144.0 111.7 L 145.0 112.5 L 146.0 113.2 L 147.0 113.9 L 148.0 114.7 L 149.0 115.4 L 150.0 116.1 L 151.0 116.9 L 152.0 117.6 L 153.0 118.4 L 153.9 119.1 L 154.9 119.9 L 155.9 120.6 L 156.9 121.3 L 157.9 122.1 L 158.9 122.8 L 159.9 123.6 L 160.9 124.3 L 161.9 125.1 L 162.9 125.8 L 163.8 126.6 L 164.8 127.3 L 165.8 128.1 L 166.8 128.8 L 167.8 129.6 L 168.8 130.3 L 169.8 131.1 L 170.8 131.8 L 171.8 132.5 L 172.8 133.3 L 173.8 134.0 L 174.7 134.8 L 175.7 135.5 L 176.7 136.3 L 177.7 137.0 L 178.7 137.7 L 179.7 138.5 L 180.7 139.2 L 181.7 140.0 L 182.7 140.7 L 183.7 141.4 L 184.6 142.2 L 185.6 142.9 L 186.6 143.6 L 187.6 144.4 L 188.6 145.1 L 189.6 145.8 L 190.6 146.5 L 191.6 147.3 L 192.6 148.0 L 193.6 148.7 L 194.6 149.4 L 195.5 150.1 L 196.5 150.8 L 197.5 151.6 L 198.5 152.3 L 199.5 153.0 L 200.5 153.7 L 201.5 154.4 L 202.5 155.1 L 203.5 155.8 L 204.5 156.5 L 205.4 157.2 L 206.4 157.9 L 207.4 158.6 L 208.4 159.3 L 209.4 160.0 L 210.4 160.6 L 211.4 161.3 L 212.4 162.0 L 213.4 162.7 L 214.4 163.4 L 215.4 164.0 L 216.3 164.7 L 217.3 165.4 L 218.3 166.0 L 219.3 166.7 L 220.3 167.4 L 221.3 168.0 L 222.3 168.7 L 223.3 169.3 L 224.3 170.0 L 225.3 170.6 L 226.2 171.3 L 227.2 171.9 L 228.2 172.6 L 229.2 173.2 L 230.2 173.8 L 231.2 174.5 L 232.2 175.1 L 233.2 175.7 L 234.2 176.4 L 235.2 177.0 L 236.2 177.6 L 237.1 178.2 L 238.1 178.8 L 239.1 179.5 L 240.1 180.1 L 241.1 180.7 L 242.1 181.3 L 243.1 181.9 L 244.1 182.5 L 245.1 183.1 L 246.1 183.7 L 247.0 184.3 L 248.0 184.8 L 249.0 185.4 L 250.0 186.0 L 251.0 186.6 L 252.0 187.2 L 253.0 187.7 L 254.0 188.3 L 255.0 188.9 L 256.0 189.4 L 257.0 190.0 L 257.9 190.6 L 258.9 191.1 L 259.9 191.7 L 260.9 192.2 L 261.9 192.8 L 262.9 193.3 L 263.9 193.9 L 264.9 194.4 L 265.9 195.0 L 266.9 195.5 L 267.8 196.0 L 268.8 196.6 L 269.8 197.1 L 270.8 197.6 L 271.8 198.1 L 272.8 198.6 L 273.8 199.2 L 274.8 199.7 L 275.8 200.2 L 276.8 200.7 L 277.8 201.2 L 278.7 201.7 L 279.7 202.2 L 280.7 202.7 L 281.7 203.2 L 282.7 203.7 L 283.7 204.2 L 284.7 204.7 L 285.7 205.2 L 286.7 205.6 L 287.7 206.1 L 288.6 206.6 L 289.6 207.1 L 290.6 207.6 L 291.6 208.0 L 292.6 208.5 L 293.6 209.0 L 294.6 209.4 L 295.6 209.9 L 296.6 210.3 L 297.6 210.8 L 298.6 211.2 L 299.5 211.7 L 300.5 212.1 L 301.5 212.6 L 302.5 213.0 L 303.5 213.5 L 304.5 213.9 L 305.5 214.3 L 306.5 214.8 L 307.5 215.2 L 308.5 215.6 L 309.4 216.1 L 310.4 216.5 L 311.4 216.9 L 312.4 217.3 L 313.4 217.7 L 314.4 218.2 L 315.4 218.6 L 316.4 219.0 L 317.4 219.4 L 318.4 219.8 L 319.4 220.2 L 320.3 220.6 L 321.3 221.0 L 322.3 221.4 L 323.3 221.8 L 324.3 222.2 L 325.3 222.6 L 326.3 223.0 L 327.3 223.3 L 328.3 223.7 L 329.3 224.1 L 330.2 224.5 L 331.2 224.9 L 332.2 225.2 L 333.2 225.6 L 334.2 226.0 L 335.2 226.4 L 336.2 226.7 L 337.2 227.1 L 338.2 227.4 L 339.2 227.8 L 340.2 228.2 L 341.1 228.5 L 342.1 228.9 L 343.1 229.2 L 344.1 229.6 L 345.1 229.9 L 346.1 230.3 L 347.1 230.6 L 348.1 231.0 L 349.1 231.3 L 350.1 231.6 L 351.0 232.0 L 352.0 232.3 L 353.0 232.7 L 354.0 233.0 L 355.0 233.3 L 356.0 233.6 L 357.0 234.0 L 358.0 234.3 L 359.0 234.6 L 360.0 234.9 L 361.0 235.3 L 361.9 235.6 L 362.9 235.9 L 363.9 236.2 L 364.9 236.5 L 365.9 236.8 L 366.9 237.1 L 367.9 237.4 L 368.9 237.7 L 369.9 238.0 L 370.9 238.3 L 371.8 238.6 L 372.8 238.9 L 373.8 239.2 L 374.8 239.5 L 375.8 239.8 L 376.8 240.1 L 377.8 240.4 L 378.8 240.7 L 379.8 241.0 L 380.8 241.3 L 381.8 241.5 L 382.7 241.8 L 383.7 242.1 L 384.7 242.4 L 385.7 242.7 L 386.7 242.9 L 387.7 243.2 L 388.7 243.5 L 389.7 243.8 L 390.7 244.0 L 391.7 244.3 L 392.6 244.6 L 393.6 244.8 L 394.6 245.1 L 395.6 245.4 L 396.6 245.6 L 397.6 245.9 L 398.6 246.1 L 399.6 246.4 L 400.6 246.6 L 401.6 246.9 L 402.6 247.2 L 403.5 247.4 L 404.5 247.7 L 405.5 247.9 L 406.5 248.1 L 407.5 248.4 L 408.5 248.6 L 409.5 248.9 L 410.5 249.1 L 411.5 249.4 L 412.5 249.6 L 413.4 249.8 L 414.4 250.1 L 415.4 250.3 L 416.4 250.5 L 417.4 250.8 L 418.4 251.0 L 419.4 251.2 L 420.4 251.5 L 421.4 251.7 L 422.4 251.9 L 423.4 252.1 L 424.3 252.4 L 425.3 252.6 L 426.3 252.8 L 427.3 253.0 L 428.3 253.2 L 429.3 253.5 L 430.3 253.7 L 431.3 253.9 L 432.3 254.1 L 433.3 254.3 L 434.2 254.5 L 435.2 254.7 L 436.2 255.0 L 437.2 255.2 L 438.2 255.4 L 439.2 255.6 L 440.2 255.8 L 441.2 256.0 L 442.2 256.2 L 443.2 256.4 L 444.2 256.6 L 445.1 256.8 L 446.1 257.0 L 447.1 257.2 L 448.1 257.4 L 449.1 257.6 L 450.1 257.8 L 451.1 258.0 L 452.1 258.2 L 453.1 258.4 L 454.1 258.5 L 455.0 258.7 L 456.0 258.9 L 457.0 259.1 L 458.0 259.3 L 459.0 259.5 L 460.0 259.7\" clip-path=\"url(#fg16-c)\"/></svg>",
     "caption": "Courbe de réponse d'un filtre passe-bas : gain en fonction de la fréquence (f<sub>c</sub> marquée)."
    },
    {
     "t": "h",
     "html": "6. Méthode pour un exercice type BAC"
    },
    {
     "t": "ol",
     "items": [
      "Identifier le type de filtre (passe-bas, passe-haut, passe-bande).",
      "Écrire la fonction de transfert H(jω).",
      "Calculer la fréquence de coupure f<sub>c</sub>.",
      "Calculer le gain à une fréquence donnée.",
      "Tracer la courbe de réponse (ou le diagramme de Bode)."
     ]
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Pour un exercice type BAC : identifie le filtre, calcule f<sub>c</sub> et le gain, trace la courbe. N'oublie pas de justifier le comportement aux basses et hautes fréquences.",
     "title": "Le conseil BAC"
    }
   ],
   "exercises": [
    {
     "title": "Fréquence de coupure",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Un filtre RC passe-bas a R = 10 kΩ et C = 10 nF. Calculer f<sub>c</sub>."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "f<sub>c</sub> = 1/(2π R C) = 1/(2π × 10 000 × 10×10⁻⁹) = 1/(2π × 10⁻⁴) = 1/6,283×10⁻⁴ ≈ 1592 Hz."
       }
      ]
     },
     "id": "09-ex1"
    },
    {
     "title": "Gain à une fréquence",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Un filtre passe-bas RC a f<sub>c</sub> = 1 kHz. Calculer le gain à f = f<sub>c</sub> et à f = 10 f<sub>c</sub>."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "À f = f<sub>c</sub> : G = −3 dB. À f = 10 f<sub>c</sub> : |H| = 1/√(1 + 100) ≈ 0,1. G = 20 log₁₀(0,1) = −20 dB."
       }
      ]
     },
     "id": "09-ex2"
    },
    {
     "title": "Type de filtre",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Un filtre a H(jω) = jωRC/(1 + jωRC). Identifier le type et calculer f<sub>c</sub> pour R = 5 kΩ, C = 20 nF."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "H = jωRC/(1 + jωRC) : c'est un passe-haut. f<sub>c</sub> = 1/(2π × 5000 × 20×10⁻⁹) = 1/(2π × 10⁻⁴) ≈ 1592 Hz."
       }
      ]
     },
     "id": "09-ex3"
    },
    {
     "title": "Bande passante d'un passe-bande",
     "level": "Difficile",
     "statement": [
      {
       "t": "p",
       "html": "Un filtre passe-bande a f₀ = 1 kHz et Q = 10. Calculer f₁, f₂ et Δf."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "Δf = f₀/Q = 1000/10 = 100 Hz. f₁ = f₀ − Δf/2 = 1000 − 50 = 950 Hz. f₂ = f₀ + Δf/2 = 1000 + 50 = 1050 Hz."
       }
      ]
     },
     "id": "09-ex4"
    }
   ],
   "quiz": [
    {
     "q": "Un filtre passe-bas transmet :",
     "options": [
      "les hautes fréquences",
      "les basses fréquences",
      "toutes les fréquences",
      "aucune fréquence"
     ],
     "a": 1,
     "why": "Passe-bas : transmet les basses fréquences, atténue les hautes."
    },
    {
     "q": "La fréquence de coupure d'un filtre RC est :",
     "options": [
      "f<sub>c</sub> = 1/(2π R C)",
      "f<sub>c</sub> = 2π R C",
      "f<sub>c</sub> = R C",
      "f<sub>c</sub> = 1/(R C)"
     ],
     "a": 0,
     "why": "f<sub>c</sub> = 1/(2π R C)."
    },
    {
     "q": "Le gain d'un filtre s'exprime en :",
     "options": [
      "volts",
      "ampères",
      "décibels (dB)",
      "hertz"
     ],
     "a": 2,
     "why": "G (dB) = 20 log₁₀ |H|."
    },
    {
     "q": "À la fréquence de coupure d'un passe-bas, le gain vaut :",
     "options": [
      "0 dB",
      "−3 dB",
      "−20 dB",
      "−6 dB"
     ],
     "a": 1,
     "why": "À f<sub>c</sub>, |H| = 1/√2, soit G = −3 dB."
    },
    {
     "q": "Un filtre passe-bande est caractérisé par :",
     "options": [
      "f<sub>c</sub> uniquement",
      "f₀ et la bande passante",
      "le gain maximal uniquement",
      "la phase"
     ],
     "a": 1,
     "why": "Un passe-bande a une fréquence centrale f₀ et une bande passante Δf."
    }
   ],
   "bac": [
    {
     "title": "Les filtres (écrit)",
     "points": "6 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice d'entraînement rédigé pour ce site, au format de l'épreuve écrite Sciences physiques (section SI).</i>"
      },
      {
       "t": "p",
       "html": "On étudie un filtre RC passe-bas avec R = 10 kΩ et C = 4,7 nF."
      },
      {
       "t": "ol",
       "items": [
        "Identifier le type de filtre. (1 pt)",
        "Écrire la fonction de transfert H(jω). (1,5 pt)",
        "Calculer la fréquence de coupure f<sub>c</sub>. (1,5 pt)",
        "Calculer le gain à f = 2 f<sub>c</sub>. (1 pt)",
        "Tracer l'allure de la courbe de réponse. (1 pt)"
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "1) Type de filtre"
      },
      {
       "t": "p",
       "html": "Passe-bas : la sortie est aux bornes du condensateur."
      },
      {
       "t": "h3",
       "html": "2) Fonction de transfert"
      },
      {
       "t": "html",
       "html": "<div class=\"mathblock\"><span class=\"mth\">H(jω) = <span class=\"frac\"><span>1</span><span>1 + j ω R C</span></span></span></div>"
      },
      {
       "t": "h3",
       "html": "3) Fréquence de coupure"
      },
      {
       "t": "p",
       "html": "f<sub>c</sub> = 1/(2π × 10 000 × 4,7×10⁻⁹) = 1/(2π × 4,7×10⁻⁵) ≈ 3386 Hz."
      },
      {
       "t": "h3",
       "html": "4) Gain à 2 f<sub>c</sub>"
      },
      {
       "t": "p",
       "html": "|H| = 1/√(1 + (2)²) = 1/√5 ≈ 0,447. G = 20 log₁₀(0,447) ≈ −7,0 dB."
      },
      {
       "t": "h3",
       "html": "5) Allure"
      },
      {
       "t": "p",
       "html": "Gain ≈ 0 dB pour f ≪ f<sub>c</sub>, −3 dB à f<sub>c</sub>, décroissance de 20 dB/décade au-delà."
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
         "1) Type de filtre",
         "1 pt"
        ],
        [
         "2) H(jω)",
         "1,5 pt"
        ],
        [
         "3) f<sub>c</sub>",
         "1,5 pt"
        ],
        [
         "4) Gain à 2 f<sub>c</sub>",
         "1 pt"
        ],
        [
         "5) Allure",
         "1 pt"
        ]
       ]
      }
     ]
    },
    {
     "title": "Exercice pratique — Mesure de la réponse d'un filtre (pratique)",
     "points": "4 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice pratique : manipulation de laboratoire.</i>"
      },
      {
       "t": "p",
       "html": "On dispose d'un filtre RC, d'un générateur BF et d'un oscilloscope."
      },
      {
       "t": "ol",
       "items": [
        "Faire varier la fréquence et mesurer le gain en dB.",
        "Repérer la fréquence de coupure (−3 dB).",
        "Tracer la courbe de réponse et la comparer au calcul."
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "Correction"
      },
      {
       "t": "p",
       "html": "La courbe de réponse présente un plateau à basse fréquence puis une décroissance."
      },
      {
       "t": "p",
       "html": "La fréquence de coupure mesurée est cohérente avec f<sub>c</sub> = 1/(2πRC)."
      },
      {
       "t": "p",
       "html": "Le gain décroît de 20 dB par décade au-delà de f<sub>c</sub>."
      }
     ]
    }
   ],
   "id": "09"
  },
  {
   "num": 10,
   "title": "Production de signaux périodiques non sinusoïdaux",
   "subtitle": "Signal carré, signal triangulaire, multivibrateur astable, montage à AOP, période et rapport cyclique, figures des signaux.",
   "tags": [
    "signal carré",
    "signal triangulaire",
    "multivibrateur",
    "astable",
    "AOP",
    "rapport cyclique",
    "période"
   ],
   "videos": [
    {
     "title": "Introduction.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Introduction.webm"
    },
    {
     "title": "Les Multivibrateurs.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs.webm"
    },
    {
     "title": "L'expression de la durée de l'état haut TH.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à AOP\\L'expression de la durée de l'état haut TH.webm"
    },
    {
     "title": "L'équation differentielle pendant la 1ère phase.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à AOP\\L'équation differentielle pendant la 1ère phase.webm"
    },
    {
     "title": "L'équation différentielle relative à uc.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à AOP\\L'équation différentielle relative à uc.webm"
    },
    {
     "title": "Le circuit du comparateur et le circuit de charge.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à AOP\\Le circuit du comparateur et le circuit de charge.webm"
    },
    {
     "title": "Le cycle d'hysteresis.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à AOP\\Le cycle d'hysteresis.webm"
    },
    {
     "title": "Le fonctionnement du multivibrateur.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à AOP\\Le fonctionnement du multivibrateur.webm"
    },
    {
     "title": "Les seuils de basculements.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à AOP\\Les seuils de basculements.webm"
    },
    {
     "title": "Les états haut et bas du multivibrateur.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à AOP\\Les états haut et bas du multivibrateur.webm"
    },
    {
     "title": "Rappel amplificateur operationnel.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à AOP\\Rappel amplificateur operationnel.webm"
    },
    {
     "title": "l'expression de uc(t) pendant la deuxième phase.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à protes logiques\\l'expression de uc(t) pendant la deuxième phase.webm"
    },
    {
     "title": "l'expression de uc(t) pendant la première phase.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à protes logiques\\l'expression de uc(t) pendant la première phase.webm"
    },
    {
     "title": "l'expression de uc(t) pendant la troisième phase.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à protes logiques\\l'expression de uc(t) pendant la troisième phase.webm"
    },
    {
     "title": "l'expression de uc(t).webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à protes logiques\\l'expression de uc(t).webm"
    },
    {
     "title": "L'équation différentielle relative à uc(t).webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à protes logiques\\L'équation différentielle relative à uc(t).webm"
    },
    {
     "title": "Le cycle d'hystérésis.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à protes logiques\\Le cycle d'hystérésis.webm"
    },
    {
     "title": "Le rapport cyclique.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à protes logiques\\Le rapport cyclique.webm"
    }
   ],
   "summary": [
    {
     "t": "note",
     "kind": "info",
     "html": "<b>Signal périodique non sinusoïdal</b> : signal qui se répète dans le temps mais dont la forme n'est pas sinusoïdale (carré, triangulaire, dent de scie).",
     "title": "Définition"
    },
    {
     "t": "p",
     "html": "Ces signaux sont produits par des circuits électroniques (multivibrateurs) et utilisés en horlogerie, en modulation et en commande."
    },
    {
     "t": "ul",
     "items": [
      "Signal carré : deux niveaux, transition instantanée, rapport cyclique souvent 50 %.",
      "Signal triangulaire : rampe linéaire montante puis descendante.",
      "Signal en dent de scie : rampe linéaire puis chute brutale.",
      "Multivibrateur astable : circuit qui bascule entre deux états sans état stable."
     ]
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">T = t<sub>1</sub> + t<sub>2</sub></span></div>"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">α = <span class=\"frac\"><span>t<sub>1</sub></span><span>T</span></span> × 100  (%)</span></div>"
    },
    {
     "t": "table",
     "head": [
      "Signal",
      "Forme",
      "Usage"
     ],
     "rows": [
      [
       "Carré",
       "Deux niveaux",
       "Horloge, commande"
      ],
      [
       "Triangulaire",
       "Rampe linéaire",
       "Balayage, modulation"
      ],
      [
       "Dent de scie",
       "Rampe + chute",
       "Oscilloscope, synthèse"
      ]
     ]
    },
    {
     "t": "figure",
     "svg": "<svg class=\"fg\" viewBox=\"0 0 480 340\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Signal carré de période T = 4 s et rapport cyclique 50 %.\"><defs><clipPath id=\"fg17-c\"><rect x=\"44\" y=\"18\" width=\"416\" height=\"290\"/></clipPath><pattern id=\"fg17-ha\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(216,167,255,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(216,167,255,.62)\" stroke-width=\"1.5\"/></pattern><pattern id=\"fg17-hb\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(127,227,176,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(127,227,176,.62)\" stroke-width=\"1.5\"/></pattern></defs><line class=\"fg-grid\" x1=\"96.0\" y1=\"18\" x2=\"96.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"148.0\" y1=\"18\" x2=\"148.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"200.0\" y1=\"18\" x2=\"200.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"252.0\" y1=\"18\" x2=\"252.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"304.0\" y1=\"18\" x2=\"304.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"356.0\" y1=\"18\" x2=\"356.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"408.0\" y1=\"18\" x2=\"408.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"44\" y1=\"235.5\" x2=\"460\" y2=\"235.5\"/><line class=\"fg-grid\" x1=\"44\" y1=\"163.0\" x2=\"460\" y2=\"163.0\"/><line class=\"fg-grid\" x1=\"44\" y1=\"90.5\" x2=\"460\" y2=\"90.5\"/><line class=\"fg-ax\" x1=\"44\" y1=\"163.0\" x2=\"466\" y2=\"163.0\"/><path class=\"fg-axh\" d=\"M 470 163.0 l -7 -3.5 l 0 7 z\"/><text class=\"fg-axl\" x=\"469\" y=\"157.0\" text-anchor=\"start\">x</text><line class=\"fg-ax\" x1=\"44.0\" y1=\"308\" x2=\"44.0\" y2=\"12\"/><path class=\"fg-axh\" d=\"M 44.0 8 l -3.5 7 l 7 0 z\"/><text class=\"fg-axl\" x=\"51.0\" y=\"20\" text-anchor=\"start\">y</text><line class=\"fg-ax\" x1=\"44.0\" y1=\"160.0\" x2=\"44.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"44.0\" y=\"177.5\" text-anchor=\"middle\">0</text><line class=\"fg-ax\" x1=\"96.0\" y1=\"160.0\" x2=\"96.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"96.0\" y=\"177.5\" text-anchor=\"middle\">1</text><line class=\"fg-ax\" x1=\"148.0\" y1=\"160.0\" x2=\"148.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"148.0\" y=\"177.5\" text-anchor=\"middle\">2</text><line class=\"fg-ax\" x1=\"200.0\" y1=\"160.0\" x2=\"200.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"200.0\" y=\"177.5\" text-anchor=\"middle\">3</text><line class=\"fg-ax\" x1=\"252.0\" y1=\"160.0\" x2=\"252.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"252.0\" y=\"177.5\" text-anchor=\"middle\">4</text><line class=\"fg-ax\" x1=\"304.0\" y1=\"160.0\" x2=\"304.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"304.0\" y=\"177.5\" text-anchor=\"middle\">5</text><line class=\"fg-ax\" x1=\"356.0\" y1=\"160.0\" x2=\"356.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"356.0\" y=\"177.5\" text-anchor=\"middle\">6</text><line class=\"fg-ax\" x1=\"408.0\" y1=\"160.0\" x2=\"408.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"408.0\" y=\"177.5\" text-anchor=\"middle\">7</text><line class=\"fg-ax\" x1=\"460.0\" y1=\"160.0\" x2=\"460.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"460.0\" y=\"177.5\" text-anchor=\"middle\">8</text><text class=\"fg-tick\" x=\"38.0\" y=\"312.0\" text-anchor=\"end\">−2</text><text class=\"fg-tick\" x=\"38.0\" y=\"239.5\" text-anchor=\"end\">−1</text><text class=\"fg-tick\" x=\"38.0\" y=\"167.0\" text-anchor=\"end\">0</text><text class=\"fg-tick\" x=\"38.0\" y=\"94.5\" text-anchor=\"end\">1</text><text class=\"fg-tick\" x=\"38.0\" y=\"22.0\" text-anchor=\"end\">2</text></svg>",
     "caption": "Signal carré de période T = 4 s et rapport cyclique 50 %."
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Schéma d'un multivibrateur astable à AOP.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Multivibrateur astable\"><rect x=\"160\" y=\"60\" width=\"120\" height=\"60\" rx=\"6\" fill=\"rgba(216,167,255,.12)\" stroke=\"#d8a7ff\" stroke-width=\"1.5\"/><text x=\"220\" y=\"85\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"11\" font-weight=\"700\">AOP</text><text x=\"220\" y=\"105\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"9\">comparateur</text><rect x=\"60\" y=\"75\" width=\"60\" height=\"30\" rx=\"4\" fill=\"rgba(127,227,176,.12)\" stroke=\"#7fe3b0\" stroke-width=\"1.5\"/><text x=\"90\" y=\"95\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"10\">R1</text><rect x=\"320\" y=\"75\" width=\"60\" height=\"30\" rx=\"4\" fill=\"rgba(127,227,176,.12)\" stroke=\"#7fe3b0\" stroke-width=\"1.5\"/><text x=\"350\" y=\"95\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"10\">R2</text><rect x=\"200\" y=\"140\" width=\"40\" height=\"20\" rx=\"4\" fill=\"rgba(255,211,127,.12)\" stroke=\"#ffd37f\" stroke-width=\"1.5\"/><text x=\"220\" y=\"155\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"10\">C</text><line x1=\"120\" y1=\"90\" x2=\"160\" y2=\"90\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><line x1=\"280\" y1=\"90\" x2=\"320\" y2=\"90\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><line x1=\"380\" y1=\"90\" x2=\"420\" y2=\"90\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"120\" x2=\"220\" y2=\"140\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><text x=\"240\" y=\"185\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Multivibrateur astable : bascule entre deux états, signal carré en sortie.</text></svg></figcaption></figure>"
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac STI, on demande souvent de tracer un signal carré ou triangulaire, de calculer la période et le rapport cyclique. Vérifie les unités (ms, %).",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "video",
     "title": "Introduction.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Introduction.webm"
    },
    {
     "t": "video",
     "title": "Les Multivibrateurs.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs.webm"
    },
    {
     "t": "video",
     "title": "L'expression de la durée de l'état haut TH.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à AOP\\L'expression de la durée de l'état haut TH.webm"
    },
    {
     "t": "video",
     "title": "L'équation differentielle pendant la 1ère phase.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à AOP\\L'équation differentielle pendant la 1ère phase.webm"
    },
    {
     "t": "video",
     "title": "L'équation différentielle relative à uc.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à AOP\\L'équation différentielle relative à uc.webm"
    },
    {
     "t": "video",
     "title": "Le circuit du comparateur et le circuit de charge.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à AOP\\Le circuit du comparateur et le circuit de charge.webm"
    },
    {
     "t": "video",
     "title": "Le cycle d'hysteresis.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à AOP\\Le cycle d'hysteresis.webm"
    },
    {
     "t": "video",
     "title": "Les seuils de basculements.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à AOP\\Les seuils de basculements.webm"
    },
    {
     "t": "video",
     "title": "Rappel amplificateur operationnel.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à AOP\\Rappel amplificateur operationnel.webm"
    },
    {
     "t": "video",
     "title": "l'expression de uc(t) pendant la deuxième phase.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à protes logiques\\l'expression de uc(t) pendant la deuxième phase.webm"
    },
    {
     "t": "video",
     "title": "l'expression de uc(t) pendant la première phase.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à protes logiques\\l'expression de uc(t) pendant la première phase.webm"
    },
    {
     "t": "video",
     "title": "l'expression de uc(t) pendant la troisième phase.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à protes logiques\\l'expression de uc(t) pendant la troisième phase.webm"
    },
    {
     "t": "video",
     "title": "l'expression de uc(t).webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à protes logiques\\l'expression de uc(t).webm"
    },
    {
     "t": "video",
     "title": "L'équation différentielle relative à uc(t).webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à protes logiques\\L'équation différentielle relative à uc(t).webm"
    },
    {
     "t": "video",
     "title": "Le cycle d'hystérésis.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à protes logiques\\Le cycle d'hystérésis.webm"
    },
    {
     "t": "video",
     "title": "Le rapport cyclique.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à protes logiques\\Le rapport cyclique.webm"
    },
    {
     "t": "h",
     "html": "1. Signal carré"
    },
    {
     "t": "p",
     "html": "Un signal carré prend alternativement deux valeurs (0 et V<sub>m</sub>ax) pendant des durées t₁ et t₂."
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">T = t<sub>1</sub> + t<sub>2</sub></span></div>"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">α = <span class=\"frac\"><span>t<sub>1</sub></span><span>T</span></span> × 100</span></div>"
    },
    {
     "t": "ul",
     "items": [
      "Si t₁ = t₂ : rapport cyclique α = 50 % (signal symétrique).",
      "Fréquence f = 1/T.",
      "Valeur moyenne = V<sub>m</sub>ax × α/100."
     ]
    },
    {
     "t": "figure",
     "svg": "<svg class=\"fg\" viewBox=\"0 0 480 340\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Signal carré : alternance de deux niveaux sur une période T.\"><defs><clipPath id=\"fg18-c\"><rect x=\"44\" y=\"18\" width=\"416\" height=\"290\"/></clipPath><pattern id=\"fg18-ha\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(216,167,255,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(216,167,255,.62)\" stroke-width=\"1.5\"/></pattern><pattern id=\"fg18-hb\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(127,227,176,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(127,227,176,.62)\" stroke-width=\"1.5\"/></pattern></defs><line class=\"fg-grid\" x1=\"96.0\" y1=\"18\" x2=\"96.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"148.0\" y1=\"18\" x2=\"148.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"200.0\" y1=\"18\" x2=\"200.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"252.0\" y1=\"18\" x2=\"252.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"304.0\" y1=\"18\" x2=\"304.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"356.0\" y1=\"18\" x2=\"356.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"408.0\" y1=\"18\" x2=\"408.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"44\" y1=\"235.5\" x2=\"460\" y2=\"235.5\"/><line class=\"fg-grid\" x1=\"44\" y1=\"163.0\" x2=\"460\" y2=\"163.0\"/><line class=\"fg-grid\" x1=\"44\" y1=\"90.5\" x2=\"460\" y2=\"90.5\"/><line class=\"fg-ax\" x1=\"44\" y1=\"163.0\" x2=\"466\" y2=\"163.0\"/><path class=\"fg-axh\" d=\"M 470 163.0 l -7 -3.5 l 0 7 z\"/><text class=\"fg-axl\" x=\"469\" y=\"157.0\" text-anchor=\"start\">x</text><line class=\"fg-ax\" x1=\"44.0\" y1=\"308\" x2=\"44.0\" y2=\"12\"/><path class=\"fg-axh\" d=\"M 44.0 8 l -3.5 7 l 7 0 z\"/><text class=\"fg-axl\" x=\"51.0\" y=\"20\" text-anchor=\"start\">y</text><line class=\"fg-ax\" x1=\"44.0\" y1=\"160.0\" x2=\"44.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"44.0\" y=\"177.5\" text-anchor=\"middle\">0</text><line class=\"fg-ax\" x1=\"96.0\" y1=\"160.0\" x2=\"96.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"96.0\" y=\"177.5\" text-anchor=\"middle\">1</text><line class=\"fg-ax\" x1=\"148.0\" y1=\"160.0\" x2=\"148.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"148.0\" y=\"177.5\" text-anchor=\"middle\">2</text><line class=\"fg-ax\" x1=\"200.0\" y1=\"160.0\" x2=\"200.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"200.0\" y=\"177.5\" text-anchor=\"middle\">3</text><line class=\"fg-ax\" x1=\"252.0\" y1=\"160.0\" x2=\"252.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"252.0\" y=\"177.5\" text-anchor=\"middle\">4</text><line class=\"fg-ax\" x1=\"304.0\" y1=\"160.0\" x2=\"304.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"304.0\" y=\"177.5\" text-anchor=\"middle\">5</text><line class=\"fg-ax\" x1=\"356.0\" y1=\"160.0\" x2=\"356.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"356.0\" y=\"177.5\" text-anchor=\"middle\">6</text><line class=\"fg-ax\" x1=\"408.0\" y1=\"160.0\" x2=\"408.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"408.0\" y=\"177.5\" text-anchor=\"middle\">7</text><line class=\"fg-ax\" x1=\"460.0\" y1=\"160.0\" x2=\"460.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"460.0\" y=\"177.5\" text-anchor=\"middle\">8</text><text class=\"fg-tick\" x=\"38.0\" y=\"312.0\" text-anchor=\"end\">−2</text><text class=\"fg-tick\" x=\"38.0\" y=\"239.5\" text-anchor=\"end\">−1</text><text class=\"fg-tick\" x=\"38.0\" y=\"167.0\" text-anchor=\"end\">0</text><text class=\"fg-tick\" x=\"38.0\" y=\"94.5\" text-anchor=\"end\">1</text><text class=\"fg-tick\" x=\"38.0\" y=\"22.0\" text-anchor=\"end\">2</text><path class=\"fg-ca\" d=\"M 44.0 90.5 L 45.0 90.5 L 46.0 90.5 L 47.0 90.5 L 48.0 90.5 L 49.0 90.5 L 49.9 90.5 L 50.9 90.5 L 51.9 90.5 L 52.9 90.5 L 53.9 90.5 L 54.9 90.5 L 55.9 90.5 L 56.9 90.5 L 57.9 90.5 L 58.9 90.5 L 59.8 90.5 L 60.8 90.5 L 61.8 90.5 L 62.8 90.5 L 63.8 90.5 L 64.8 90.5 L 65.8 90.5 L 66.8 90.5 L 67.8 90.5 L 68.8 90.5 L 69.8 90.5 L 70.7 90.5 L 71.7 90.5 L 72.7 90.5 L 73.7 90.5 L 74.7 90.5 L 75.7 90.5 L 76.7 90.5 L 77.7 90.5 L 78.7 90.5 L 79.7 90.5 L 80.6 90.5 L 81.6 90.5 L 82.6 90.5 L 83.6 90.5 L 84.6 90.5 L 85.6 90.5 L 86.6 90.5 L 87.6 90.5 L 88.6 90.5 L 89.6 90.5 L 90.6 90.5 L 91.5 90.5 L 92.5 90.5 L 93.5 90.5 L 94.5 90.5 L 95.5 90.5 L 96.5 90.5 L 97.5 90.5 L 98.5 90.5 L 99.5 90.5 L 100.5 90.5 L 101.4 90.5 L 102.4 90.5 L 103.4 90.5 L 104.4 90.5 L 105.4 90.5 L 106.4 90.5 L 107.4 90.5 L 108.4 90.5 L 109.4 90.5 L 110.4 90.5 L 111.4 90.5 L 112.3 90.5 L 113.3 90.5 L 114.3 90.5 L 115.3 90.5 L 116.3 90.5 L 117.3 90.5 L 118.3 90.5 L 119.3 90.5 L 120.3 90.5 L 121.3 90.5 L 122.2 90.5 L 123.2 90.5 L 124.2 90.5 L 125.2 90.5 L 126.2 90.5 L 127.2 90.5 L 128.2 90.5 L 129.2 90.5 L 130.2 90.5 L 131.2 90.5 L 132.2 90.5 L 133.1 90.5 L 134.1 90.5 L 135.1 90.5 L 136.1 90.5 L 137.1 90.5 L 138.1 90.5 L 139.1 90.5 L 140.1 90.5 L 141.1 90.5 L 142.1 90.5 L 143.0 90.5 L 144.0 90.5 L 145.0 90.5 L 146.0 90.5 L 147.0 90.5 L 148.0 235.5 L 149.0 235.5 L 150.0 235.5 L 151.0 235.5 L 152.0 235.5 L 153.0 235.5 L 153.9 235.5 L 154.9 235.5 L 155.9 235.5 L 156.9 235.5 L 157.9 235.5 L 158.9 235.5 L 159.9 235.5 L 160.9 235.5 L 161.9 235.5 L 162.9 235.5 L 163.8 235.5 L 164.8 235.5 L 165.8 235.5 L 166.8 235.5 L 167.8 235.5 L 168.8 235.5 L 169.8 235.5 L 170.8 235.5 L 171.8 235.5 L 172.8 235.5 L 173.8 235.5 L 174.7 235.5 L 175.7 235.5 L 176.7 235.5 L 177.7 235.5 L 178.7 235.5 L 179.7 235.5 L 180.7 235.5 L 181.7 235.5 L 182.7 235.5 L 183.7 235.5 L 184.6 235.5 L 185.6 235.5 L 186.6 235.5 L 187.6 235.5 L 188.6 235.5 L 189.6 235.5 L 190.6 235.5 L 191.6 235.5 L 192.6 235.5 L 193.6 235.5 L 194.6 235.5 L 195.5 235.5 L 196.5 235.5 L 197.5 235.5 L 198.5 235.5 L 199.5 235.5 L 200.5 235.5 L 201.5 235.5 L 202.5 235.5 L 203.5 235.5 L 204.5 235.5 L 205.4 235.5 L 206.4 235.5 L 207.4 235.5 L 208.4 235.5 L 209.4 235.5 L 210.4 235.5 L 211.4 235.5 L 212.4 235.5 L 213.4 235.5 L 214.4 235.5 L 215.4 235.5 L 216.3 235.5 L 217.3 235.5 L 218.3 235.5 L 219.3 235.5 L 220.3 235.5 L 221.3 235.5 L 222.3 235.5 L 223.3 235.5 L 224.3 235.5 L 225.3 235.5 L 226.2 235.5 L 227.2 235.5 L 228.2 235.5 L 229.2 235.5 L 230.2 235.5 L 231.2 235.5 L 232.2 235.5 L 233.2 235.5 L 234.2 235.5 L 235.2 235.5 L 236.2 235.5 L 237.1 235.5 L 238.1 235.5 L 239.1 235.5 L 240.1 235.5 L 241.1 235.5 L 242.1 235.5 L 243.1 235.5 L 244.1 235.5 L 245.1 235.5 L 246.1 235.5 L 247.0 235.5 L 248.0 235.5 L 249.0 235.5 L 250.0 235.5 L 251.0 235.5 L 252.0 90.5 L 253.0 90.5 L 254.0 90.5 L 255.0 90.5 L 256.0 90.5 L 257.0 90.5 L 257.9 90.5 L 258.9 90.5 L 259.9 90.5 L 260.9 90.5 L 261.9 90.5 L 262.9 90.5 L 263.9 90.5 L 264.9 90.5 L 265.9 90.5 L 266.9 90.5 L 267.8 90.5 L 268.8 90.5 L 269.8 90.5 L 270.8 90.5 L 271.8 90.5 L 272.8 90.5 L 273.8 90.5 L 274.8 90.5 L 275.8 90.5 L 276.8 90.5 L 277.8 90.5 L 278.7 90.5 L 279.7 90.5 L 280.7 90.5 L 281.7 90.5 L 282.7 90.5 L 283.7 90.5 L 284.7 90.5 L 285.7 90.5 L 286.7 90.5 L 287.7 90.5 L 288.6 90.5 L 289.6 90.5 L 290.6 90.5 L 291.6 90.5 L 292.6 90.5 L 293.6 90.5 L 294.6 90.5 L 295.6 90.5 L 296.6 90.5 L 297.6 90.5 L 298.6 90.5 L 299.5 90.5 L 300.5 90.5 L 301.5 90.5 L 302.5 90.5 L 303.5 90.5 L 304.5 90.5 L 305.5 90.5 L 306.5 90.5 L 307.5 90.5 L 308.5 90.5 L 309.4 90.5 L 310.4 90.5 L 311.4 90.5 L 312.4 90.5 L 313.4 90.5 L 314.4 90.5 L 315.4 90.5 L 316.4 90.5 L 317.4 90.5 L 318.4 90.5 L 319.4 90.5 L 320.3 90.5 L 321.3 90.5 L 322.3 90.5 L 323.3 90.5 L 324.3 90.5 L 325.3 90.5 L 326.3 90.5 L 327.3 90.5 L 328.3 90.5 L 329.3 90.5 L 330.2 90.5 L 331.2 90.5 L 332.2 90.5 L 333.2 90.5 L 334.2 90.5 L 335.2 90.5 L 336.2 90.5 L 337.2 90.5 L 338.2 90.5 L 339.2 90.5 L 340.2 90.5 L 341.1 90.5 L 342.1 90.5 L 343.1 90.5 L 344.1 90.5 L 345.1 90.5 L 346.1 90.5 L 347.1 90.5 L 348.1 90.5 L 349.1 90.5 L 350.1 90.5 L 351.0 90.5 L 352.0 90.5 L 353.0 90.5 L 354.0 90.5 L 355.0 90.5 L 356.0 235.5 L 357.0 235.5 L 358.0 235.5 L 359.0 235.5 L 360.0 235.5 L 361.0 235.5 L 361.9 235.5 L 362.9 235.5 L 363.9 235.5 L 364.9 235.5 L 365.9 235.5 L 366.9 235.5 L 367.9 235.5 L 368.9 235.5 L 369.9 235.5 L 370.9 235.5 L 371.8 235.5 L 372.8 235.5 L 373.8 235.5 L 374.8 235.5 L 375.8 235.5 L 376.8 235.5 L 377.8 235.5 L 378.8 235.5 L 379.8 235.5 L 380.8 235.5 L 381.8 235.5 L 382.7 235.5 L 383.7 235.5 L 384.7 235.5 L 385.7 235.5 L 386.7 235.5 L 387.7 235.5 L 388.7 235.5 L 389.7 235.5 L 390.7 235.5 L 391.7 235.5 L 392.6 235.5 L 393.6 235.5 L 394.6 235.5 L 395.6 235.5 L 396.6 235.5 L 397.6 235.5 L 398.6 235.5 L 399.6 235.5 L 400.6 235.5 L 401.6 235.5 L 402.6 235.5 L 403.5 235.5 L 404.5 235.5 L 405.5 235.5 L 406.5 235.5 L 407.5 235.5 L 408.5 235.5 L 409.5 235.5 L 410.5 235.5 L 411.5 235.5 L 412.5 235.5 L 413.4 235.5 L 414.4 235.5 L 415.4 235.5 L 416.4 235.5 L 417.4 235.5 L 418.4 235.5 L 419.4 235.5 L 420.4 235.5 L 421.4 235.5 L 422.4 235.5 L 423.4 235.5 L 424.3 235.5 L 425.3 235.5 L 426.3 235.5 L 427.3 235.5 L 428.3 235.5 L 429.3 235.5 L 430.3 235.5 L 431.3 235.5 L 432.3 235.5 L 433.3 235.5 L 434.2 235.5 L 435.2 235.5 L 436.2 235.5 L 437.2 235.5 L 438.2 235.5 L 439.2 235.5 L 440.2 235.5 L 441.2 235.5 L 442.2 235.5 L 443.2 235.5 L 444.2 235.5 L 445.1 235.5 L 446.1 235.5 L 447.1 235.5 L 448.1 235.5 L 449.1 235.5 L 450.1 235.5 L 451.1 235.5 L 452.1 235.5 L 453.1 235.5 L 454.1 235.5 L 455.0 235.5 L 456.0 235.5 L 457.0 235.5 L 458.0 235.5 L 459.0 235.5 L 460.0 90.5\" clip-path=\"url(#fg18-c)\"/></svg>",
     "caption": "Signal carré : alternance de deux niveaux sur une période T."
    },
    {
     "t": "h",
     "html": "2. Signal triangulaire"
    },
    {
     "t": "p",
     "html": "Un signal triangulaire monte linéairement puis descend linéairement (ou inversement)."
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">V(t) = V<sub>m</sub> (1 - <span class=\"frac\"><span>|t|</span><span>T/4</span></span>)  pour 0 ≤ t ≤ T/2</span></div>"
    },
    {
     "t": "ul",
     "items": [
      "La pente est constante en valeur absolue.",
      "La valeur moyenne sur une période est 0 (si symétrique).",
      "Utilisé pour le balayage d'oscilloscope."
     ]
    },
    {
     "t": "figure",
     "svg": "<svg class=\"fg\" viewBox=\"0 0 480 340\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Signal triangulaire : rampe montante puis descendante.\"><defs><clipPath id=\"fg19-c\"><rect x=\"44\" y=\"18\" width=\"416\" height=\"290\"/></clipPath><pattern id=\"fg19-ha\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(216,167,255,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(216,167,255,.62)\" stroke-width=\"1.5\"/></pattern><pattern id=\"fg19-hb\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(127,227,176,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(127,227,176,.62)\" stroke-width=\"1.5\"/></pattern></defs><line class=\"fg-grid\" x1=\"96.0\" y1=\"18\" x2=\"96.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"148.0\" y1=\"18\" x2=\"148.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"200.0\" y1=\"18\" x2=\"200.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"252.0\" y1=\"18\" x2=\"252.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"304.0\" y1=\"18\" x2=\"304.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"356.0\" y1=\"18\" x2=\"356.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"408.0\" y1=\"18\" x2=\"408.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"44\" y1=\"235.5\" x2=\"460\" y2=\"235.5\"/><line class=\"fg-grid\" x1=\"44\" y1=\"163.0\" x2=\"460\" y2=\"163.0\"/><line class=\"fg-grid\" x1=\"44\" y1=\"90.5\" x2=\"460\" y2=\"90.5\"/><line class=\"fg-ax\" x1=\"44\" y1=\"163.0\" x2=\"466\" y2=\"163.0\"/><path class=\"fg-axh\" d=\"M 470 163.0 l -7 -3.5 l 0 7 z\"/><text class=\"fg-axl\" x=\"469\" y=\"157.0\" text-anchor=\"start\">x</text><line class=\"fg-ax\" x1=\"44.0\" y1=\"308\" x2=\"44.0\" y2=\"12\"/><path class=\"fg-axh\" d=\"M 44.0 8 l -3.5 7 l 7 0 z\"/><text class=\"fg-axl\" x=\"51.0\" y=\"20\" text-anchor=\"start\">y</text><line class=\"fg-ax\" x1=\"44.0\" y1=\"160.0\" x2=\"44.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"44.0\" y=\"177.5\" text-anchor=\"middle\">0</text><line class=\"fg-ax\" x1=\"96.0\" y1=\"160.0\" x2=\"96.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"96.0\" y=\"177.5\" text-anchor=\"middle\">1</text><line class=\"fg-ax\" x1=\"148.0\" y1=\"160.0\" x2=\"148.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"148.0\" y=\"177.5\" text-anchor=\"middle\">2</text><line class=\"fg-ax\" x1=\"200.0\" y1=\"160.0\" x2=\"200.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"200.0\" y=\"177.5\" text-anchor=\"middle\">3</text><line class=\"fg-ax\" x1=\"252.0\" y1=\"160.0\" x2=\"252.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"252.0\" y=\"177.5\" text-anchor=\"middle\">4</text><line class=\"fg-ax\" x1=\"304.0\" y1=\"160.0\" x2=\"304.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"304.0\" y=\"177.5\" text-anchor=\"middle\">5</text><line class=\"fg-ax\" x1=\"356.0\" y1=\"160.0\" x2=\"356.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"356.0\" y=\"177.5\" text-anchor=\"middle\">6</text><line class=\"fg-ax\" x1=\"408.0\" y1=\"160.0\" x2=\"408.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"408.0\" y=\"177.5\" text-anchor=\"middle\">7</text><line class=\"fg-ax\" x1=\"460.0\" y1=\"160.0\" x2=\"460.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"460.0\" y=\"177.5\" text-anchor=\"middle\">8</text><text class=\"fg-tick\" x=\"38.0\" y=\"312.0\" text-anchor=\"end\">−2</text><text class=\"fg-tick\" x=\"38.0\" y=\"239.5\" text-anchor=\"end\">−1</text><text class=\"fg-tick\" x=\"38.0\" y=\"167.0\" text-anchor=\"end\">0</text><text class=\"fg-tick\" x=\"38.0\" y=\"94.5\" text-anchor=\"end\">1</text><text class=\"fg-tick\" x=\"38.0\" y=\"22.0\" text-anchor=\"end\">2</text><path class=\"fg-cb\" d=\"M 44.0 308.0 L 45.0 305.2 L 46.0 302.5 L 47.0 299.7 L 48.0 297.0 L 49.0 294.2 L 49.9 291.4 L 50.9 288.7 L 51.9 285.9 L 52.9 283.1 L 53.9 280.4 L 54.9 277.6 L 55.9 274.9 L 56.9 272.1 L 57.9 269.3 L 58.9 266.6 L 59.8 263.8 L 60.8 261.0 L 61.8 258.3 L 62.8 255.5 L 63.8 252.8 L 64.8 250.0 L 65.8 247.2 L 66.8 244.5 L 67.8 241.7 L 68.8 239.0 L 69.8 236.2 L 70.7 233.4 L 71.7 230.7 L 72.7 227.9 L 73.7 225.1 L 74.7 222.4 L 75.7 219.6 L 76.7 216.9 L 77.7 214.1 L 78.7 211.3 L 79.7 208.6 L 80.6 205.8 L 81.6 203.0 L 82.6 200.3 L 83.6 197.5 L 84.6 194.8 L 85.6 192.0 L 86.6 189.2 L 87.6 186.5 L 88.6 183.7 L 89.6 181.0 L 90.6 178.2 L 91.5 175.4 L 92.5 172.7 L 93.5 169.9 L 94.5 167.1 L 95.5 164.4 L 96.5 161.6 L 97.5 158.9 L 98.5 156.1 L 99.5 153.3 L 100.5 150.6 L 101.4 147.8 L 102.4 145.0 L 103.4 142.3 L 104.4 139.5 L 105.4 136.8 L 106.4 134.0 L 107.4 131.2 L 108.4 128.5 L 109.4 125.7 L 110.4 123.0 L 111.4 120.2 L 112.3 117.4 L 113.3 114.7 L 114.3 111.9 L 115.3 109.1 L 116.3 106.4 L 117.3 103.6 L 118.3 100.9 L 119.3 98.1 L 120.3 95.3 L 121.3 92.6 L 122.2 89.8 L 123.2 87.0 L 124.2 84.3 L 125.2 81.5 L 126.2 78.8 L 127.2 76.0 L 128.2 73.2 L 129.2 70.5 L 130.2 67.7 L 131.2 65.0 L 132.2 62.2 L 133.1 59.4 L 134.1 56.7 L 135.1 53.9 L 136.1 51.1 L 137.1 48.4 L 138.1 45.6 L 139.1 42.9 L 140.1 40.1 L 141.1 37.3 L 142.1 34.6 L 143.0 31.8 L 144.0 29.0 L 145.0 26.3 L 146.0 23.5 L 147.0 20.8 L 148.0 18.0 L 149.0 20.8 L 150.0 23.5 L 151.0 26.3 L 152.0 29.0 L 153.0 31.8 L 153.9 34.6 L 154.9 37.3 L 155.9 40.1 L 156.9 42.9 L 157.9 45.6 L 158.9 48.4 L 159.9 51.1 L 160.9 53.9 L 161.9 56.7 L 162.9 59.4 L 163.8 62.2 L 164.8 65.0 L 165.8 67.7 L 166.8 70.5 L 167.8 73.2 L 168.8 76.0 L 169.8 78.8 L 170.8 81.5 L 171.8 84.3 L 172.8 87.0 L 173.8 89.8 L 174.7 92.6 L 175.7 95.3 L 176.7 98.1 L 177.7 100.9 L 178.7 103.6 L 179.7 106.4 L 180.7 109.1 L 181.7 111.9 L 182.7 114.7 L 183.7 117.4 L 184.6 120.2 L 185.6 123.0 L 186.6 125.7 L 187.6 128.5 L 188.6 131.2 L 189.6 134.0 L 190.6 136.8 L 191.6 139.5 L 192.6 142.3 L 193.6 145.0 L 194.6 147.8 L 195.5 150.6 L 196.5 153.3 L 197.5 156.1 L 198.5 158.9 L 199.5 161.6 L 200.5 164.4 L 201.5 167.1 L 202.5 169.9 L 203.5 172.7 L 204.5 175.4 L 205.4 178.2 L 206.4 181.0 L 207.4 183.7 L 208.4 186.5 L 209.4 189.2 L 210.4 192.0 L 211.4 194.8 L 212.4 197.5 L 213.4 200.3 L 214.4 203.0 L 215.4 205.8 L 216.3 208.6 L 217.3 211.3 L 218.3 214.1 L 219.3 216.9 L 220.3 219.6 L 221.3 222.4 L 222.3 225.1 L 223.3 227.9 L 224.3 230.7 L 225.3 233.4 L 226.2 236.2 L 227.2 239.0 L 228.2 241.7 L 229.2 244.5 L 230.2 247.2 L 231.2 250.0 L 232.2 252.8 L 233.2 255.5 L 234.2 258.3 L 235.2 261.0 L 236.2 263.8 L 237.1 266.6 L 238.1 269.3 L 239.1 272.1 L 240.1 274.9 L 241.1 277.6 L 242.1 280.4 L 243.1 283.1 L 244.1 285.9 L 245.1 288.7 L 246.1 291.4 L 247.0 294.2 L 248.0 297.0 L 249.0 299.7 L 250.0 302.5 L 251.0 305.2 L 252.0 308.0 L 253.0 305.2 L 254.0 302.5 L 255.0 299.7 L 256.0 297.0 L 257.0 294.2 L 257.9 291.4 L 258.9 288.7 L 259.9 285.9 L 260.9 283.1 L 261.9 280.4 L 262.9 277.6 L 263.9 274.9 L 264.9 272.1 L 265.9 269.3 L 266.9 266.6 L 267.8 263.8 L 268.8 261.0 L 269.8 258.3 L 270.8 255.5 L 271.8 252.8 L 272.8 250.0 L 273.8 247.2 L 274.8 244.5 L 275.8 241.7 L 276.8 239.0 L 277.8 236.2 L 278.7 233.4 L 279.7 230.7 L 280.7 227.9 L 281.7 225.1 L 282.7 222.4 L 283.7 219.6 L 284.7 216.9 L 285.7 214.1 L 286.7 211.3 L 287.7 208.6 L 288.6 205.8 L 289.6 203.0 L 290.6 200.3 L 291.6 197.5 L 292.6 194.8 L 293.6 192.0 L 294.6 189.2 L 295.6 186.5 L 296.6 183.7 L 297.6 181.0 L 298.6 178.2 L 299.5 175.4 L 300.5 172.7 L 301.5 169.9 L 302.5 167.1 L 303.5 164.4 L 304.5 161.6 L 305.5 158.9 L 306.5 156.1 L 307.5 153.3 L 308.5 150.6 L 309.4 147.8 L 310.4 145.0 L 311.4 142.3 L 312.4 139.5 L 313.4 136.8 L 314.4 134.0 L 315.4 131.2 L 316.4 128.5 L 317.4 125.7 L 318.4 123.0 L 319.4 120.2 L 320.3 117.4 L 321.3 114.7 L 322.3 111.9 L 323.3 109.1 L 324.3 106.4 L 325.3 103.6 L 326.3 100.9 L 327.3 98.1 L 328.3 95.3 L 329.3 92.6 L 330.2 89.8 L 331.2 87.0 L 332.2 84.3 L 333.2 81.5 L 334.2 78.8 L 335.2 76.0 L 336.2 73.2 L 337.2 70.5 L 338.2 67.7 L 339.2 65.0 L 340.2 62.2 L 341.1 59.4 L 342.1 56.7 L 343.1 53.9 L 344.1 51.1 L 345.1 48.4 L 346.1 45.6 L 347.1 42.9 L 348.1 40.1 L 349.1 37.3 L 350.1 34.6 L 351.0 31.8 L 352.0 29.0 L 353.0 26.3 L 354.0 23.5 L 355.0 20.8 L 356.0 18.0 L 357.0 20.8 L 358.0 23.5 L 359.0 26.3 L 360.0 29.0 L 361.0 31.8 L 361.9 34.6 L 362.9 37.3 L 363.9 40.1 L 364.9 42.9 L 365.9 45.6 L 366.9 48.4 L 367.9 51.1 L 368.9 53.9 L 369.9 56.7 L 370.9 59.4 L 371.8 62.2 L 372.8 65.0 L 373.8 67.7 L 374.8 70.5 L 375.8 73.2 L 376.8 76.0 L 377.8 78.8 L 378.8 81.5 L 379.8 84.3 L 380.8 87.0 L 381.8 89.8 L 382.7 92.6 L 383.7 95.3 L 384.7 98.1 L 385.7 100.9 L 386.7 103.6 L 387.7 106.4 L 388.7 109.1 L 389.7 111.9 L 390.7 114.7 L 391.7 117.4 L 392.6 120.2 L 393.6 123.0 L 394.6 125.7 L 395.6 128.5 L 396.6 131.2 L 397.6 134.0 L 398.6 136.8 L 399.6 139.5 L 400.6 142.3 L 401.6 145.0 L 402.6 147.8 L 403.5 150.6 L 404.5 153.3 L 405.5 156.1 L 406.5 158.9 L 407.5 161.6 L 408.5 164.4 L 409.5 167.1 L 410.5 169.9 L 411.5 172.7 L 412.5 175.4 L 413.4 178.2 L 414.4 181.0 L 415.4 183.7 L 416.4 186.5 L 417.4 189.2 L 418.4 192.0 L 419.4 194.8 L 420.4 197.5 L 421.4 200.3 L 422.4 203.0 L 423.4 205.8 L 424.3 208.6 L 425.3 211.3 L 426.3 214.1 L 427.3 216.9 L 428.3 219.6 L 429.3 222.4 L 430.3 225.1 L 431.3 227.9 L 432.3 230.7 L 433.3 233.4 L 434.2 236.2 L 435.2 239.0 L 436.2 241.7 L 437.2 244.5 L 438.2 247.2 L 439.2 250.0 L 440.2 252.8 L 441.2 255.5 L 442.2 258.3 L 443.2 261.0 L 444.2 263.8 L 445.1 266.6 L 446.1 269.3 L 447.1 272.1 L 448.1 274.9 L 449.1 277.6 L 450.1 280.4 L 451.1 283.1 L 452.1 285.9 L 453.1 288.7 L 454.1 291.4 L 455.0 294.2 L 456.0 297.0 L 457.0 299.7 L 458.0 302.5 L 459.0 305.2 L 460.0 308.0\" clip-path=\"url(#fg19-c)\"/></svg>",
     "caption": "Signal triangulaire : rampe montante puis descendante."
    },
    {
     "t": "video",
     "title": "Le fonctionnement du multivibrateur.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à AOP\\Le fonctionnement du multivibrateur.webm"
    },
    {
     "t": "video",
     "title": "Les états haut et bas du multivibrateur.webm",
     "file": "Physique\\Production de signaux périodiques non sinusoïdaux\\Les Multivibrateurs à AOP\\Les états haut et bas du multivibrateur.webm"
    },
    {
     "t": "h",
     "html": "3. Multivibrateur astable"
    },
    {
     "t": "p",
     "html": "Un multivibrateur astable est un circuit qui bascule entre deux états sans état stable. Il produit un signal carré."
    },
    {
     "t": "p",
     "html": "Montage à AOP en comparateur avec boucle de retour RC."
    },
    {
     "t": "ul",
     "items": [
      "La période dépend de R et C : T = 2 R C ln(3) (pour un astable simple).",
      "Le rapport cyclique peut être réglé par le rapport des résistances.",
      "La fréquence f = 1/T."
     ]
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">T ≈ 2,2 R C</span></div>"
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "Pour un astable à AOP, la période est proportionnelle à R·C.",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "4. Conversion fréquence-tension"
    },
    {
     "t": "p",
     "html": "Un multivibrateur astable peut servir de convertisseur fréquence-tension : la fréquence d'entrée module la durée des impulsions."
    },
    {
     "t": "ul",
     "items": [
      "Signal d'entrée : fréquence variable.",
      "Signal de sortie : tension moyenne proportionnelle à la fréquence."
     ]
    },
    {
     "t": "h",
     "html": "5. Multivibrateur à AOP (astable)"
    },
    {
     "t": "p",
     "html": "Un AOP en comparateur avec boucle de retour RC produit un signal carré. La période dépend de R et C."
    },
    {
     "t": "ul",
     "items": [
      "L'AOP bascule entre +Vsat et -Vsat.",
      "La tension aux bornes du condensateur charge et décharge à travers R.",
      "Période : T ≈ 2,2 R C (pour un montage simple)."
     ]
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">T ≈ 2,2 R C</span></div>"
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "Pour un astable à AOP, la période est proportionnelle à R·C.",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "6. Multivibrateur à portes logiques"
    },
    {
     "t": "p",
     "html": "Deux portes NON (inverseurs) en cascade avec une boucle RC forment un oscillateur. La période dépend aussi de R et C."
    },
    {
     "t": "ul",
     "items": [
      "Montage simple, peu de composants.",
      "Fréquence f = 1/T.",
      "Utilisé pour générer des horloges numériques."
     ]
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">T ≈ 2,2 R C</span></div>"
    },
    {
     "t": "h",
     "html": "5. Méthode pour un exercice type BAC"
    },
    {
     "t": "ol",
     "items": [
      "Identifier le type de signal (carré, triangulaire, dent de scie).",
      "Calculer la période T et la fréquence f.",
      "Calculer le rapport cyclique α.",
      "Tracer le signal sur une ou plusieurs périodes."
     ]
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Pour un exercice type BAC : identifie le signal, calcule T, f et α, trace le signal. N'oublie pas de justifier la forme par le montage.",
     "title": "Le conseil BAC"
    }
   ],
   "exercises": [
    {
     "title": "Rapport cyclique",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Un signal carré a t₁ = 2 ms et t₂ = 3 ms. Calculer T, f et α."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "T = t₁ + t₂ = 2 + 3 = 5 ms. f = 1/T = 1/0,005 = 200 Hz. α = t₁/T × 100 = 2/5 × 100 = 40 %."
       }
      ]
     },
     "id": "10-ex1"
    },
    {
     "title": "Valeur moyenne",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Un signal carré de niveau 0/5 V a un rapport cyclique de 30 %. Calculer sa valeur moyenne."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "V<sub>m</sub>oy = V<sub>m</sub>ax × α/100 = 5 × 0,30 = 1,5 V."
       }
      ]
     },
     "id": "10-ex2"
    },
    {
     "title": "Période d'un astable",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Un multivibrateur astable a R = 10 kΩ et C = 10 nF. Calculer T et f."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "T ≈ 2,2 R C = 2,2 × 10 000 × 10×10⁻⁹ = 2,2 × 10⁻⁴ = 0,22 ms. f = 1/T = 1/0,00022 ≈ 4545 Hz."
       }
      ]
     },
     "id": "10-ex3"
    },
    {
     "title": "Signal triangulaire",
     "level": "Difficile",
     "statement": [
      {
       "t": "p",
       "html": "Un signal triangulaire de période T = 4 ms et d'amplitude 3 V monte puis descend. Calculer la pente (en V/ms)."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "La rampe monte de −3 V à +3 V en T/2 = 2 ms. Pente = (3 − (−3))/2 = 6/2 = 3 V/ms."
       }
      ]
     },
     "id": "10-ex4"
    }
   ],
   "quiz": [
    {
     "q": "Un signal carré symétrique a un rapport cyclique de :",
     "options": [
      "25 %",
      "50 %",
      "75 %",
      "100 %"
     ],
     "a": 1,
     "why": "Symétrique : t₁ = t₂, donc α = 50 %."
    },
    {
     "q": "La période d'un signal est :",
     "options": [
      "la durée d'un niveau",
      "la plus petite durée au bout de laquelle le signal se répète",
      "l'amplitude",
      "la fréquence"
     ],
     "a": 1,
     "why": "T est la plus petite durée de répétition."
    },
    {
     "q": "Un multivibrateur astable produit :",
     "options": [
      "un signal sinusoïdal",
      "un signal carré",
      "un signal constant",
      "aucun signal"
     ],
     "a": 1,
     "why": "L'astable bascule entre deux états : signal carré."
    },
    {
     "q": "La valeur moyenne d'un signal carré 0/5 V avec α = 40 % est :",
     "options": [
      "2 V",
      "1,5 V",
      "3 V",
      "5 V"
     ],
     "a": 0,
     "why": "V<sub>m</sub>oy = 5 × 0,40 = 2 V."
    },
    {
     "q": "Un signal triangulaire a une pente :",
     "options": [
      "nulle",
      "constante en valeur absolue",
      "infinie",
      "aléatoire"
     ],
     "a": 1,
     "why": "La rampe est linéaire : pente constante en valeur absolue."
    }
   ],
   "bac": [
    {
     "title": "Signaux non sinusoïdaux (écrit)",
     "points": "6 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice d'entraînement rédigé pour ce site, au format de l'épreuve écrite Sciences physiques (section SI).</i>"
      },
      {
       "t": "p",
       "html": "On étudie un signal carré produit par un multivibrateur astable."
      },
      {
       "t": "ol",
       "items": [
        "Définir le rapport cyclique α. (1 pt)",
        "Un signal carré a T = 4 ms et α = 25 %. Calculer t₁, t₂ et f. (2 pts)",
        "Calculer la valeur moyenne pour un niveau 0/8 V. (1 pt)",
        "Tracer le signal sur deux périodes. (2 pts)"
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "1) Rapport cyclique"
      },
      {
       "t": "p",
       "html": "α = t₁/T × 100 où t₁ est la durée du niveau haut."
      },
      {
       "t": "h3",
       "html": "2) Calculs"
      },
      {
       "t": "p",
       "html": "t₁ = α T /100 = 0,25 × 4 = 1 ms. t₂ = T − t₁ = 3 ms. f = 1/T = 1/0,004 = 250 Hz."
      },
      {
       "t": "h3",
       "html": "3) Valeur moyenne"
      },
      {
       "t": "p",
       "html": "V<sub>m</sub>oy = 8 × 0,25 = 2 V."
      },
      {
       "t": "h3",
       "html": "4) Tracé"
      },
      {
       "t": "p",
       "html": "Signal carré : niveau haut pendant 1 ms, niveau bas pendant 3 ms, répété."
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
         "1) Définition α",
         "1 pt"
        ],
        [
         "2) t₁, t₂, f",
         "2 pts"
        ],
        [
         "3) Valeur moyenne",
         "1 pt"
        ],
        [
         "4) Tracé",
         "2 pts"
        ]
       ]
      }
     ]
    },
    {
     "title": "Exercice pratique — Observation d'un signal carré (pratique)",
     "points": "4 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice pratique : manipulation de laboratoire.</i>"
      },
      {
       "t": "p",
       "html": "On dispose d'un multivibrateur astable et d'un oscilloscope."
      },
      {
       "t": "ol",
       "items": [
        "Observer le signal carré en sortie.",
        "Mesurer la période et le rapport cyclique.",
        "Faire varier R ou C et observer l'effet sur la fréquence."
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "Correction"
      },
      {
       "t": "p",
       "html": "Le signal observé est un signal carré."
      },
      {
       "t": "p",
       "html": "La période et le rapport cyclique mesurés sont cohérents avec les calculs."
      },
      {
       "t": "p",
       "html": "Augmenter R ou C augmente la période (diminue la fréquence)."
      }
     ]
    }
   ],
   "id": "10"
  },
  {
   "num": 11,
   "title": "Conversion des signaux",
   "subtitle": "Conversion analogique-numérique et numérique-analogique, échantillonnage, quantification, pas de quantification, convertisseur CAN et CNA, fréquence d'échantillonnage.",
   "tags": [
    "CAN",
    "CNA",
    "échantillonnage",
    "quantification",
    "pas de quantification",
    "conversion",
    "Nyquist"
   ],
   "videos": [
    {
     "title": "Intro.webm",
     "file": "Physique\\Conversion des signaux\\Intro.webm"
    },
    {
     "title": "La conversion decimale binaire.webm",
     "file": "Physique\\Conversion des signaux\\La conversion decimale binaire.webm"
    },
    {
     "title": "Les convertisseurs.webm",
     "file": "Physique\\Conversion des signaux\\Les convertisseurs.webm"
    },
    {
     "title": "Les types de signaux.webm",
     "file": "Physique\\Conversion des signaux\\Les types de signaux.webm"
    }
   ],
   "summary": [
    {
     "t": "note",
     "kind": "info",
     "html": "<b>Conversion de signaux</b> : passage d'un signal analogique (continu) à un signal numérique (discret) et inversement.",
     "title": "Définition"
    },
    {
     "t": "p",
     "html": "La conversion analogique-numérique (CAN) comporte deux étapes : l'échantillonnage et la quantification."
    },
    {
     "t": "ul",
     "items": [
      "Échantillonnage : prélèvement de valeurs du signal à intervalles réguliers T<sub>e</sub>.",
      "Quantification : approximation de chaque valeur par un multiple du pas q.",
      "Codage : représentation binaire de la valeur quantifiée.",
      "Conversion numérique-analogique (CNA) : reconstruction du signal analogique."
     ]
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">f<sub>e</sub> = <span class=\"frac\"><span>1</span><span>T<sub>e</sub></span></span></span></div>"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">q = <span class=\"frac\"><span>V<sub>m</sub>ax - V<sub>m</sub>in</span><span>2<sup>n</sup></span></span></span></div>"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">f<sub>e</sub> ≥ 2 f<sub>max</sub>  (théorème de Nyquist-Shannon)</span></div>"
    },
    {
     "t": "table",
     "head": [
      "Étape",
      "Opération",
      "Paramètre"
     ],
     "rows": [
      [
       "Échantillonnage",
       "Prélèvement périodique",
       "f<sub>e</sub> = 1/T<sub>e</sub>"
      ],
      [
       "Quantification",
       "Approximation",
       "pas q"
      ],
      [
       "Codage",
       "Binaire",
       "n bits"
      ],
      [
       "Reconstruction",
       "CNA",
       "filtre de lissage"
      ]
     ]
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Échantillonnage d'une sinusoïde : signal continu (pointillé) et signal échantillonné (escalier).<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Echantillonnage\"><line x1=\"40\" y1=\"180\" x2=\"440\" y2=\"180\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"180\" x2=\"40\" y2=\"30\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><path d=\"M40,100 C80,40 120,40 160,100 C200,160 240,160 280,100 C320,40 360,40 400,100 C420,130 440,150 440,160\" fill=\"none\" stroke=\"#8f84ad\" stroke-width=\"1\" stroke-dasharray=\"3 3\"/><path d=\"M40,100 L40,100 L80,100 L80,55 L120,55 L120,55 L160,55 L160,100 L200,100 L200,145 L240,145 L240,145 L280,145 L280,100 L320,100 L320,55 L360,55 L360,55 L400,55 L400,100 L440,100\" fill=\"none\" stroke=\"#d8a7ff\" stroke-width=\"2\"/><text x=\"240\" y=\"195\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Échantillonnage d'une sinusoïde : signal continu (pointillé) et signal échantillonné (escalier).</text></svg></figcaption></figure>"
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Chaîne de conversion : analogique → CAN → numérique → CNA → analogique.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Chaine de conversion\"><rect x=\"40\" y=\"70\" width=\"90\" height=\"40\" rx=\"6\" fill=\"rgba(216,167,255,.12)\" stroke=\"#d8a7ff\" stroke-width=\"1.5\"/><text x=\"85\" y=\"95\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"10\" font-weight=\"700\">Signal analogique</text><rect x=\"160\" y=\"70\" width=\"70\" height=\"40\" rx=\"6\" fill=\"rgba(127,227,176,.12)\" stroke=\"#7fe3b0\" stroke-width=\"1.5\"/><text x=\"195\" y=\"95\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"10\" font-weight=\"700\">CAN</text><rect x=\"260\" y=\"70\" width=\"90\" height=\"40\" rx=\"6\" fill=\"rgba(255,211,127,.12)\" stroke=\"#ffd37f\" stroke-width=\"1.5\"/><text x=\"305\" y=\"95\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"10\" font-weight=\"700\">Signal numérique</text><rect x=\"380\" y=\"70\" width=\"70\" height=\"40\" rx=\"6\" fill=\"rgba(127,227,176,.12)\" stroke=\"#7fe3b0\" stroke-width=\"1.5\"/><text x=\"415\" y=\"95\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"10\" font-weight=\"700\">CNA</text><line x1=\"130\" y1=\"90\" x2=\"160\" y2=\"90\" stroke=\"#a99cc8\" stroke-width=\"1.5\" marker-end=\"url(#ar)\"/><line x1=\"230\" y1=\"90\" x2=\"260\" y2=\"90\" stroke=\"#a99cc8\" stroke-width=\"1.5\" marker-end=\"url(#ar)\"/><line x1=\"350\" y1=\"90\" x2=\"380\" y2=\"90\" stroke=\"#a99cc8\" stroke-width=\"1.5\" marker-end=\"url(#ar)\"/><defs><marker id=\"ar\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#a99cc8\"/></marker></defs><text x=\"240\" y=\"160\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Chaîne de conversion : analogique → CAN → numérique → CNA → analogique.</text></svg></figcaption></figure>"
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac STI, on demande souvent de calculer le pas de quantification, la fréquence d'échantillonnage et d'appliquer le théorème de Nyquist. Vérifie les unités (Hz, V).",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "video",
     "title": "Intro.webm",
     "file": "Physique\\Conversion des signaux\\Intro.webm"
    },
    {
     "t": "video",
     "title": "Les convertisseurs.webm",
     "file": "Physique\\Conversion des signaux\\Les convertisseurs.webm"
    },
    {
     "t": "video",
     "title": "Les types de signaux.webm",
     "file": "Physique\\Conversion des signaux\\Les types de signaux.webm"
    },
    {
     "t": "h",
     "html": "1. Échantillonnage"
    },
    {
     "t": "p",
     "html": "L'échantillonnage consiste à prélever la valeur du signal analogique à intervalles réguliers T<sub>e</sub> (période d'échantillonnage)."
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">f<sub>e</sub> = <span class=\"frac\"><span>1</span><span>T<sub>e</sub></span></span></span></div>"
    },
    {
     "t": "p",
     "html": "Le théorème de Nyquist-Shannon impose :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">f<sub>e</sub> ≥ 2 f<sub>max</sub></span></div>"
    },
    {
     "t": "p",
     "html": "où f<sub>max</sub> est la fréquence maximale du signal à convertir. Sinon, il y a repliement de spectre (aliasing)."
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "En pratique, on choisit f<sub>e</sub> ≥ 5 à 10 f<sub>max</sub> pour une bonne qualité.",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "2. Quantification"
    },
    {
     "t": "p",
     "html": "La quantification approxime chaque valeur échantillonnée par le multiple du pas q le plus proche."
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">q = <span class=\"frac\"><span>V<sub>m</sub>ax - V<sub>m</sub>in</span><span>2<sup>n</sup></span></span></span></div>"
    },
    {
     "t": "p",
     "html": "où n est le nombre de bits du convertisseur. L'erreur de quantification est au maximum q/2."
    },
    {
     "t": "ul",
     "items": [
      "Quantification uniforme : pas constant.",
      "Quantification non uniforme : pas variable (meilleure pour la parole)."
     ]
    },
    {
     "t": "h",
     "html": "3. Convertisseur analogique-numérique (CAN)"
    },
    {
     "t": "p",
     "html": "Un CAN transforme une tension analogique en un mot binaire de n bits."
    },
    {
     "t": "ul",
     "items": [
      "CAN à approximations successives (SAR) : le plus courant.",
      "CAN flash : très rapide, mais coûteux.",
      "CAN à rampe (compteur) : simple, mais lent."
     ]
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">N = <span class=\"frac\"><span>V<sub>in</sub></span><span>q</span></span>  (valeur numérique)</span></div>"
    },
    {
     "t": "h",
     "html": "4. Convertisseur numérique-analogique (CNA)"
    },
    {
     "t": "p",
     "html": "Un CNA transforme un mot binaire en une tension analogique."
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">V<sub>out</sub> = N × q</span></div>"
    },
    {
     "t": "ul",
     "items": [
      "CNA à résistances pondérées.",
      "CNA à réseau R-2R."
     ]
    },
    {
     "t": "p",
     "html": "Un filtre de lissage (passe-bas) est nécessaire pour reconstruire le signal continu."
    },
    {
     "t": "video",
     "title": "La conversion decimale binaire.webm",
     "file": "Physique\\Conversion des signaux\\La conversion decimale binaire.webm"
    },
    {
     "t": "h",
     "html": "5. Chaîne de conversion complète"
    },
    {
     "t": "p",
     "html": "Signal analogique → échantillonnage → quantification → codage → transmission → décodage → CNA → filtre de lissage → signal analogique."
    },
    {
     "t": "figure",
     "svg": "<svg class=\"fg\" viewBox=\"0 0 480 340\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Échantillonnage d'une sinusoïde : signal continu (pointillé) et signal échantillonné (escalier).\"><defs><clipPath id=\"fg20-c\"><rect x=\"44\" y=\"18\" width=\"416\" height=\"290\"/></clipPath><pattern id=\"fg20-ha\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(216,167,255,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(216,167,255,.62)\" stroke-width=\"1.5\"/></pattern><pattern id=\"fg20-hb\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(127,227,176,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(127,227,176,.62)\" stroke-width=\"1.5\"/></pattern></defs><line class=\"fg-grid\" x1=\"96.0\" y1=\"18\" x2=\"96.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"148.0\" y1=\"18\" x2=\"148.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"200.0\" y1=\"18\" x2=\"200.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"252.0\" y1=\"18\" x2=\"252.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"304.0\" y1=\"18\" x2=\"304.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"356.0\" y1=\"18\" x2=\"356.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"408.0\" y1=\"18\" x2=\"408.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"44\" y1=\"235.5\" x2=\"460\" y2=\"235.5\"/><line class=\"fg-grid\" x1=\"44\" y1=\"163.0\" x2=\"460\" y2=\"163.0\"/><line class=\"fg-grid\" x1=\"44\" y1=\"90.5\" x2=\"460\" y2=\"90.5\"/><line class=\"fg-ax\" x1=\"44\" y1=\"163.0\" x2=\"466\" y2=\"163.0\"/><path class=\"fg-axh\" d=\"M 470 163.0 l -7 -3.5 l 0 7 z\"/><text class=\"fg-axl\" x=\"469\" y=\"157.0\" text-anchor=\"start\">x</text><line class=\"fg-ax\" x1=\"44.0\" y1=\"308\" x2=\"44.0\" y2=\"12\"/><path class=\"fg-axh\" d=\"M 44.0 8 l -3.5 7 l 7 0 z\"/><text class=\"fg-axl\" x=\"51.0\" y=\"20\" text-anchor=\"start\">y</text><line class=\"fg-ax\" x1=\"44.0\" y1=\"160.0\" x2=\"44.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"44.0\" y=\"177.5\" text-anchor=\"middle\">0</text><line class=\"fg-ax\" x1=\"96.0\" y1=\"160.0\" x2=\"96.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"96.0\" y=\"177.5\" text-anchor=\"middle\">1</text><line class=\"fg-ax\" x1=\"148.0\" y1=\"160.0\" x2=\"148.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"148.0\" y=\"177.5\" text-anchor=\"middle\">2</text><line class=\"fg-ax\" x1=\"200.0\" y1=\"160.0\" x2=\"200.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"200.0\" y=\"177.5\" text-anchor=\"middle\">3</text><line class=\"fg-ax\" x1=\"252.0\" y1=\"160.0\" x2=\"252.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"252.0\" y=\"177.5\" text-anchor=\"middle\">4</text><line class=\"fg-ax\" x1=\"304.0\" y1=\"160.0\" x2=\"304.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"304.0\" y=\"177.5\" text-anchor=\"middle\">5</text><line class=\"fg-ax\" x1=\"356.0\" y1=\"160.0\" x2=\"356.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"356.0\" y=\"177.5\" text-anchor=\"middle\">6</text><line class=\"fg-ax\" x1=\"408.0\" y1=\"160.0\" x2=\"408.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"408.0\" y=\"177.5\" text-anchor=\"middle\">7</text><line class=\"fg-ax\" x1=\"460.0\" y1=\"160.0\" x2=\"460.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"460.0\" y=\"177.5\" text-anchor=\"middle\">8</text><text class=\"fg-tick\" x=\"38.0\" y=\"312.0\" text-anchor=\"end\">−2</text><text class=\"fg-tick\" x=\"38.0\" y=\"239.5\" text-anchor=\"end\">−1</text><text class=\"fg-tick\" x=\"38.0\" y=\"167.0\" text-anchor=\"end\">0</text><text class=\"fg-tick\" x=\"38.0\" y=\"94.5\" text-anchor=\"end\">1</text><text class=\"fg-tick\" x=\"38.0\" y=\"22.0\" text-anchor=\"end\">2</text><path class=\"fg-ca\" d=\"M 44.0 163.0 L 45.0 161.6 L 46.0 160.2 L 47.0 158.9 L 48.0 157.5 L 49.0 156.1 L 49.9 154.7 L 50.9 153.4 L 51.9 152.0 L 52.9 150.6 L 53.9 149.3 L 54.9 147.9 L 55.9 146.6 L 56.9 145.2 L 57.9 143.9 L 58.9 142.6 L 59.8 141.2 L 60.8 139.9 L 61.8 138.6 L 62.8 137.3 L 63.8 136.0 L 64.8 134.8 L 65.8 133.5 L 66.8 132.2 L 67.8 131.0 L 68.8 129.8 L 69.8 128.5 L 70.7 127.3 L 71.7 126.1 L 72.7 125.0 L 73.7 123.8 L 74.7 122.6 L 75.7 121.5 L 76.7 120.4 L 77.7 119.3 L 78.7 118.2 L 79.7 117.1 L 80.6 116.0 L 81.6 115.0 L 82.6 114.0 L 83.6 113.0 L 84.6 112.0 L 85.6 111.0 L 86.6 110.0 L 87.6 109.1 L 88.6 108.2 L 89.6 107.3 L 90.6 106.4 L 91.5 105.6 L 92.5 104.7 L 93.5 103.9 L 94.5 103.1 L 95.5 102.4 L 96.5 101.6 L 97.5 100.9 L 98.5 100.2 L 99.5 99.5 L 100.5 98.9 L 101.4 98.2 L 102.4 97.6 L 103.4 97.0 L 104.4 96.5 L 105.4 95.9 L 106.4 95.4 L 107.4 94.9 L 108.4 94.5 L 109.4 94.0 L 110.4 93.6 L 111.4 93.2 L 112.3 92.9 L 113.3 92.5 L 114.3 92.2 L 115.3 91.9 L 116.3 91.7 L 117.3 91.4 L 118.3 91.2 L 119.3 91.0 L 120.3 90.9 L 121.3 90.8 L 122.2 90.7 L 123.2 90.6 L 124.2 90.5 L 125.2 90.5 L 126.2 90.5 L 127.2 90.5 L 128.2 90.6 L 129.2 90.7 L 130.2 90.8 L 131.2 90.9 L 132.2 91.1 L 133.1 91.2 L 134.1 91.5 L 135.1 91.7 L 136.1 92.0 L 137.1 92.2 L 138.1 92.6 L 139.1 92.9 L 140.1 93.3 L 141.1 93.7 L 142.1 94.1 L 143.0 94.5 L 144.0 95.0 L 145.0 95.5 L 146.0 96.0 L 147.0 96.5 L 148.0 97.1 L 149.0 97.7 L 150.0 98.3 L 151.0 98.9 L 152.0 99.6 L 153.0 100.2 L 153.9 100.9 L 154.9 101.7 L 155.9 102.4 L 156.9 103.2 L 157.9 104.0 L 158.9 104.8 L 159.9 105.6 L 160.9 106.5 L 161.9 107.4 L 162.9 108.3 L 163.8 109.2 L 164.8 110.1 L 165.8 111.1 L 166.8 112.0 L 167.8 113.0 L 168.8 114.0 L 169.8 115.1 L 170.8 116.1 L 171.8 117.2 L 172.8 118.2 L 173.8 119.3 L 174.7 120.4 L 175.7 121.6 L 176.7 122.7 L 177.7 123.9 L 178.7 125.0 L 179.7 126.2 L 180.7 127.4 L 181.7 128.6 L 182.7 129.8 L 183.7 131.1 L 184.6 132.3 L 185.6 133.6 L 186.6 134.9 L 187.6 136.1 L 188.6 137.4 L 189.6 138.7 L 190.6 140.0 L 191.6 141.3 L 192.6 142.7 L 193.6 144.0 L 194.6 145.3 L 195.5 146.7 L 196.5 148.0 L 197.5 149.4 L 198.5 150.7 L 199.5 152.1 L 200.5 153.5 L 201.5 154.8 L 202.5 156.2 L 203.5 157.6 L 204.5 159.0 L 205.4 160.3 L 206.4 161.7 L 207.4 163.1 L 208.4 164.5 L 209.4 165.9 L 210.4 167.2 L 211.4 168.6 L 212.4 170.0 L 213.4 171.4 L 214.4 172.7 L 215.4 174.1 L 216.3 175.5 L 217.3 176.8 L 218.3 178.2 L 219.3 179.5 L 220.3 180.9 L 221.3 182.2 L 222.3 183.5 L 223.3 184.8 L 224.3 186.2 L 225.3 187.5 L 226.2 188.8 L 227.2 190.0 L 228.2 191.3 L 229.2 192.6 L 230.2 193.8 L 231.2 195.1 L 232.2 196.3 L 233.2 197.5 L 234.2 198.7 L 235.2 199.9 L 236.2 201.1 L 237.1 202.3 L 238.1 203.4 L 239.1 204.6 L 240.1 205.7 L 241.1 206.8 L 242.1 207.9 L 243.1 209.0 L 244.1 210.0 L 245.1 211.1 L 246.1 212.1 L 247.0 213.1 L 248.0 214.1 L 249.0 215.1 L 250.0 216.0 L 251.0 217.0 L 252.0 217.9 L 253.0 218.8 L 254.0 219.6 L 255.0 220.5 L 256.0 221.3 L 257.0 222.1 L 257.9 222.9 L 258.9 223.7 L 259.9 224.4 L 260.9 225.1 L 261.9 225.8 L 262.9 226.5 L 263.9 227.2 L 264.9 227.8 L 265.9 228.4 L 266.9 229.0 L 267.8 229.6 L 268.8 230.1 L 269.8 230.6 L 270.8 231.1 L 271.8 231.6 L 272.8 232.0 L 273.8 232.4 L 274.8 232.8 L 275.8 233.2 L 276.8 233.5 L 277.8 233.8 L 278.7 234.1 L 279.7 234.3 L 280.7 234.6 L 281.7 234.8 L 282.7 235.0 L 283.7 235.1 L 284.7 235.2 L 285.7 235.3 L 286.7 235.4 L 287.7 235.5 L 288.6 235.5 L 289.6 235.5 L 290.6 235.5 L 291.6 235.4 L 292.6 235.3 L 293.6 235.2 L 294.6 235.1 L 295.6 234.9 L 296.6 234.7 L 297.6 234.5 L 298.6 234.3 L 299.5 234.0 L 300.5 233.7 L 301.5 233.4 L 302.5 233.1 L 303.5 232.7 L 304.5 232.3 L 305.5 231.9 L 306.5 231.5 L 307.5 231.0 L 308.5 230.5 L 309.4 230.0 L 310.4 229.5 L 311.4 228.9 L 312.4 228.3 L 313.4 227.7 L 314.4 227.1 L 315.4 226.4 L 316.4 225.7 L 317.4 225.0 L 318.4 224.3 L 319.4 223.5 L 320.3 222.8 L 321.3 222.0 L 322.3 221.2 L 323.3 220.3 L 324.3 219.5 L 325.3 218.6 L 326.3 217.7 L 327.3 216.8 L 328.3 215.8 L 329.3 214.9 L 330.2 213.9 L 331.2 212.9 L 332.2 211.9 L 333.2 210.9 L 334.2 209.8 L 335.2 208.8 L 336.2 207.7 L 337.2 206.6 L 338.2 205.5 L 339.2 204.4 L 340.2 203.2 L 341.1 202.1 L 342.1 200.9 L 343.1 199.7 L 344.1 198.5 L 345.1 197.3 L 346.1 196.1 L 347.1 194.8 L 348.1 193.6 L 349.1 192.3 L 350.1 191.1 L 351.0 189.8 L 352.0 188.5 L 353.0 187.2 L 354.0 185.9 L 355.0 184.6 L 356.0 183.3 L 357.0 181.9 L 358.0 180.6 L 359.0 179.2 L 360.0 177.9 L 361.0 176.5 L 361.9 175.2 L 362.9 173.8 L 363.9 172.5 L 364.9 171.1 L 365.9 169.7 L 366.9 168.3 L 367.9 167.0 L 368.9 165.6 L 369.9 164.2 L 370.9 162.8 L 371.8 161.4 L 372.8 160.1 L 373.8 158.7 L 374.8 157.3 L 375.8 155.9 L 376.8 154.6 L 377.8 153.2 L 378.8 151.8 L 379.8 150.5 L 380.8 149.1 L 381.8 147.7 L 382.7 146.4 L 383.7 145.1 L 384.7 143.7 L 385.7 142.4 L 386.7 141.1 L 387.7 139.8 L 388.7 138.5 L 389.7 137.2 L 390.7 135.9 L 391.7 134.6 L 392.6 133.3 L 393.6 132.1 L 394.6 130.8 L 395.6 129.6 L 396.6 128.4 L 397.6 127.2 L 398.6 126.0 L 399.6 124.8 L 400.6 123.6 L 401.6 122.5 L 402.6 121.3 L 403.5 120.2 L 404.5 119.1 L 405.5 118.0 L 406.5 116.9 L 407.5 115.9 L 408.5 114.9 L 409.5 113.8 L 410.5 112.8 L 411.5 111.8 L 412.5 110.9 L 413.4 109.9 L 414.4 109.0 L 415.4 108.1 L 416.4 107.2 L 417.4 106.3 L 418.4 105.5 L 419.4 104.6 L 420.4 103.8 L 421.4 103.0 L 422.4 102.3 L 423.4 101.5 L 424.3 100.8 L 425.3 100.1 L 426.3 99.4 L 427.3 98.8 L 428.3 98.1 L 429.3 97.5 L 430.3 97.0 L 431.3 96.4 L 432.3 95.9 L 433.3 95.4 L 434.2 94.9 L 435.2 94.4 L 436.2 94.0 L 437.2 93.6 L 438.2 93.2 L 439.2 92.8 L 440.2 92.5 L 441.2 92.2 L 442.2 91.9 L 443.2 91.6 L 444.2 91.4 L 445.1 91.2 L 446.1 91.0 L 447.1 90.9 L 448.1 90.7 L 449.1 90.6 L 450.1 90.6 L 451.1 90.5 L 452.1 90.5 L 453.1 90.5 L 454.1 90.5 L 455.0 90.6 L 456.0 90.7 L 457.0 90.8 L 458.0 90.9 L 459.0 91.1 L 460.0 91.3\" clip-path=\"url(#fg20-c)\"/></svg>",
     "caption": "Échantillonnage d'une sinusoïde : signal continu (pointillé) et signal échantillonné (escalier)."
    },
    {
     "t": "h",
     "html": "6. Méthode pour un exercice type BAC"
    },
    {
     "t": "ol",
     "items": [
      "Identifier f<sub>max</sub> et calculer f<sub>e</sub> minimale (Nyquist).",
      "Calculer le pas de quantification q.",
      "Calculer la valeur numérique N pour une tension donnée.",
      "Calculer la tension de sortie du CNA."
     ]
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Pour un exercice type BAC : calcule f<sub>e</sub>, q, N et V<sub>out</sub>. N'oublie pas d'appliquer le théorème de Nyquist.",
     "title": "Le conseil BAC"
    }
   ],
   "exercises": [
    {
     "title": "Fréquence d'échantillonnage",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Un signal a une fréquence maximale de 1 kHz. Quelle est la fréquence d'échantillonnage minimale ?"
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "f<sub>e</sub> ≥ 2 f<sub>max</sub> = 2 × 1000 = 2000 Hz."
       }
      ]
     },
     "id": "11-ex1"
    },
    {
     "title": "Pas de quantification",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Un CAN 8 bits convertit une tension de 0 à 5 V. Calculer le pas q."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "q = (V<sub>m</sub>ax − V<sub>m</sub>in)/2<sup>n</sup> = (5 − 0)/2⁸ = 5/256 ≈ 0,0195 V = 19,5 mV."
       }
      ]
     },
     "id": "11-ex2"
    },
    {
     "title": "Valeur numérique",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Un CAN 10 bits (0 à 5 V) convertit V<sub>in</sub> = 2,5 V. Calculer N."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "q = 5/1024 ≈ 0,00488 V. N = V<sub>in</sub>/q = 2,5/0,00488 ≈ 512."
       }
      ]
     },
     "id": "11-ex3"
    },
    {
     "title": "Tension de sortie du CNA",
     "level": "Difficile",
     "statement": [
      {
       "t": "p",
       "html": "Un CNA 8 bits (0 à 5 V) reçoit N = 128. Calculer V<sub>out</sub>."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "q = 5/256 ≈ 0,0195 V. V<sub>out</sub> = N × q = 128 × 0,0195 ≈ 2,5 V."
       }
      ]
     },
     "id": "11-ex4"
    }
   ],
   "quiz": [
    {
     "q": "Le théorème de Nyquist-Shannon impose :",
     "options": [
      "f<sub>e</sub> ≥ f<sub>max</sub>",
      "f<sub>e</sub> ≥ 2 f<sub>max</sub>",
      "f<sub>e</sub> ≤ f<sub>max</sub>",
      "f<sub>e</sub> = f<sub>max</sub>"
     ],
     "a": 1,
     "why": "f<sub>e</sub> ≥ 2 f<sub>max</sub> pour éviter le repliement de spectre."
    },
    {
     "q": "Le pas de quantification d'un CAN n bits sur une plage V est :",
     "options": [
      "q = V / n",
      "q = V / 2<sup>n</sup>",
      "q = V × 2<sup>n</sup>",
      "q = n / V"
     ],
     "a": 1,
     "why": "q = (V<sub>m</sub>ax − V<sub>m</sub>in)/2<sup>n</sup>."
    },
    {
     "q": "L'échantillonnage consiste à :",
     "options": [
      "approximer les valeurs",
      "prélever des valeurs à intervalles réguliers",
      "coder en binaire",
      "filtrer le signal"
     ],
     "a": 1,
     "why": "Échantillonnage = prélèvement périodique."
    },
    {
     "q": "Un CAN transforme :",
     "options": [
      "un signal numérique en analogique",
      "un signal analogique en numérique",
      "un signal en fréquence",
      "un signal en amplitude"
     ],
     "a": 1,
     "why": "CAN = analogique → numérique."
    },
    {
     "q": "L'erreur de quantification maximale est :",
     "options": [
      "q",
      "q/2",
      "2q",
      "q/4"
     ],
     "a": 1,
     "why": "L'erreur maximale est q/2."
    }
   ],
   "bac": [
    {
     "title": "Conversion des signaux (écrit)",
     "points": "6 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice d'entraînement rédigé pour ce site, au format de l'épreuve écrite Sciences physiques (section SI).</i>"
      },
      {
       "t": "p",
       "html": "On convertit un signal analogique de fréquence maximale 2 kHz avec un CAN 8 bits (plage 0 à 5 V)."
      },
      {
       "t": "ol",
       "items": [
        "Calculer la fréquence d'échantillonnage minimale. (1,5 pt)",
        "Calculer le pas de quantification q. (1,5 pt)",
        "Calculer la valeur numérique pour V<sub>in</sub> = 3,3 V. (1,5 pt)",
        "Calculer la tension de sortie du CNA pour N = 100. (1,5 pt)"
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "1) Fréquence d'échantillonnage"
      },
      {
       "t": "p",
       "html": "f<sub>e</sub> ≥ 2 f<sub>max</sub> = 2 × 2000 = 4000 Hz."
      },
      {
       "t": "h3",
       "html": "2) Pas de quantification"
      },
      {
       "t": "p",
       "html": "q = 5/2⁸ = 5/256 ≈ 0,0195 V."
      },
      {
       "t": "h3",
       "html": "3) Valeur numérique"
      },
      {
       "t": "p",
       "html": "N = 3,3/0,0195 ≈ 169."
      },
      {
       "t": "h3",
       "html": "4) Tension de sortie"
      },
      {
       "t": "p",
       "html": "V<sub>out</sub> = 100 × 0,0195 = 1,95 V."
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
         "1) f<sub>e</sub>",
         "1,5 pt"
        ],
        [
         "2) q",
         "1,5 pt"
        ],
        [
         "3) N",
         "1,5 pt"
        ],
        [
         "4) V<sub>out</sub>",
         "1,5 pt"
        ]
       ]
      }
     ]
    },
    {
     "title": "Exercice pratique — Conversion A/N (pratique)",
     "points": "4 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice pratique : manipulation de laboratoire.</i>"
      },
      {
       "t": "p",
       "html": "On dispose d'un CAN, d'un générateur et d'un oscilloscope."
      },
      {
       "t": "ol",
       "items": [
        "Échantillonner un signal sinusoïdal et observer le résultat.",
        "Mesurer le pas de quantification.",
        "Vérifier le théorème de Nyquist en faisant varier f<sub>e</sub>."
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "Correction"
      },
      {
       "t": "p",
       "html": "Le signal échantillonné est un escalier."
      },
      {
       "t": "p",
       "html": "Le pas mesuré est cohérent avec q = V/2<sup>n</sup>."
      },
      {
       "t": "p",
       "html": "Pour f<sub>e</sub> < 2 f<sub>max</sub>, on observe un repliement de spectre."
      }
     ]
    }
   ],
   "id": "11"
  },
  {
   "num": 12,
   "title": "Ondes mécaniques progressives",
   "subtitle": "Définition, propagation, onde longitudinale et transversale, célérité, retard, ondes progressives périodiques, longueur d'onde.",
   "tags": [
    "onde",
    "propagation",
    "célérité",
    "retard",
    "longueur d'onde",
    "transversale",
    "longitudinale"
   ],
   "videos": [
    {
     "title": "Aspect de la corde - lumière ordinaire, lumière stroboscopique.webm",
     "file": "Physique\\Ondes Mécaniques Progressives\\Etude Expérimentale\\Aspect de la corde - lumière ordinaire, lumière stroboscopique.webm"
    },
    {
     "title": "Célérité de propagation d'un ébranlement.webm",
     "file": "Physique\\Ondes Mécaniques Progressives\\Etude Expérimentale\\Célérité de propagation d'un ébranlement.webm"
    },
    {
     "title": "Introduction - Ondes mécaniques progressives.webm",
     "file": "Physique\\Ondes Mécaniques Progressives\\Etude Expérimentale\\Introduction - Ondes mécaniques progressives.webm"
    },
    {
     "title": "La double périodicité d'une onde progressive sinusoïdale.webm",
     "file": "Physique\\Ondes Mécaniques Progressives\\Etude Expérimentale\\La double périodicité d'une onde progressive sinusoïdale.webm"
    },
    {
     "title": "Onde Progressive Sinusoïdale.webm",
     "file": "Physique\\Ondes Mécaniques Progressives\\Etude Expérimentale\\Onde Progressive Sinusoïdale.webm"
    },
    {
     "title": "Propagation d'un ébranlement.webm",
     "file": "Physique\\Ondes Mécaniques Progressives\\Etude Expérimentale\\Propagation d'un ébranlement.webm"
    },
    {
     "title": "Types et principe de propagation d'ébranlements.webm",
     "file": "Physique\\Ondes Mécaniques Progressives\\Etude Expérimentale\\Types et principe de propagation d'ébranlements.webm"
    },
    {
     "title": "Aspect de la corde à un instant donné.webm",
     "file": "Physique\\Ondes Mécaniques Progressives\\Etude Théorique\\Aspect de la corde à un instant donné.webm"
    },
    {
     "title": "Equation de mouvement d'un point de la corde.webm",
     "file": "Physique\\Ondes Mécaniques Progressives\\Etude Théorique\\Equation de mouvement d'un point de la corde.webm"
    }
   ],
   "summary": [
    {
     "t": "note",
     "kind": "info",
     "html": "<b>Onde mécanique progressive</b> : propagation d'une perturbation dans un milieu matériel, sans transport de matière. La perturbation se déplace à la célérité v.",
     "title": "Définition"
    },
    {
     "t": "p",
     "html": "Une onde transporte de l'énergie, pas de matière. Chaque point du milieu oscille autour de sa position d'équilibre."
    },
    {
     "t": "ul",
     "items": [
      "Onde transversale : la perturbation est perpendiculaire à la direction de propagation (corde).",
      "Onde longitudinale : la perturbation est parallèle à la direction de propagation (son).",
      "Célérité v : vitesse de propagation de la perturbation (m/s).",
      "Retard τ : temps mis par la perturbation pour aller de M à M' : τ = MM'/v."
     ]
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">v = <span class=\"frac\"><span>d</span><span>t</span></span></span></div>"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">τ = <span class=\"frac\"><span>MM'</span><span>v</span></span></span></div>"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">y(M, t) = y(M_0, t - τ)</span></div>"
    },
    {
     "t": "table",
     "head": [
      "Onde",
      "Milieu",
      "Célérité (m/s)",
      "Type"
     ],
     "rows": [
      [
       "Son dans l'air",
       "Gaz",
       "≈ 340",
       "Longitudinale"
      ],
      [
       "Son dans l'eau",
       "Liquide",
       "≈ 1500",
       "Longitudinale"
      ],
      [
       "Onde sur une corde",
       "Solide",
       "√(T/μ)",
       "Transversale"
      ],
      [
       "Onde sismique",
       "Solide",
       "variable",
       "Les deux"
      ]
     ]
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Propagation d'une onde progressive : la perturbation se déplace sans transport de matière.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Propagation d'une onde\"><line x1=\"40\" y1=\"180\" x2=\"440\" y2=\"180\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><path d=\"M40,100 C70,60 100,60 130,100 C160,140 190,140 220,100 C250,60 280,60 310,100 C340,140 370,140 400,100 C420,80 440,70 440,70\" fill=\"none\" stroke=\"#d8a7ff\" stroke-width=\"2.5\"/><circle cx=\"80\" cy=\"80\" r=\"5\" fill=\"#7fe3b0\"/><circle cx=\"200\" cy=\"100\" r=\"5\" fill=\"#7fe3b0\"/><circle cx=\"320\" cy=\"100\" r=\"5\" fill=\"#7fe3b0\"/><text x=\"80\" y=\"70\" text-anchor=\"middle\" fill=\"#7fe3b0\" font-size=\"10\">A</text><text x=\"200\" y=\"90\" text-anchor=\"middle\" fill=\"#7fe3b0\" font-size=\"10\">B</text><text x=\"320\" y=\"90\" text-anchor=\"middle\" fill=\"#7fe3b0\" font-size=\"10\">C</text><text x=\"240\" y=\"195\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Propagation d'une onde progressive : la perturbation se déplace sans transport de matière.</text></svg></figcaption></figure>"
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Retard : le même état se reproduit en M à t + τ.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Retard d'une onde\"><line x1=\"40\" y1=\"100\" x2=\"440\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><path d=\"M40,100 C70,60 100,60 130,100\" fill=\"none\" stroke=\"#d8a7ff\" stroke-width=\"2\"/><path d=\"M200,100 C230,60 260,60 290,100\" fill=\"none\" stroke=\"#7fe3b0\" stroke-width=\"2\"/><text x=\"85\" y=\"50\" text-anchor=\"middle\" fill=\"#d8a7ff\" font-size=\"10\">t = 0</text><text x=\"245\" y=\"50\" text-anchor=\"middle\" fill=\"#7fe3b0\" font-size=\"10\">t = τ</text><line x1=\"85\" y1=\"100\" x2=\"245\" y2=\"100\" stroke=\"#ffd37f\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"165\" y=\"95\" text-anchor=\"middle\" fill=\"#ffd37f\" font-size=\"10\">d = v τ</text><text x=\"240\" y=\"185\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Retard : le même état se reproduit en M à t + τ, avec τ = MM'/v.</text></svg></figcaption></figure>"
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac STI, on demande souvent de calculer la célérité, le retard et la longueur d'onde. Vérifie les unités (m/s, ms, m).",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "video",
     "title": "Aspect de la corde - lumière ordinaire, lumière stroboscopique.webm",
     "file": "Physique\\Ondes Mécaniques Progressives\\Etude Expérimentale\\Aspect de la corde - lumière ordinaire, lumière stroboscopique.webm"
    },
    {
     "t": "video",
     "title": "Introduction - Ondes mécaniques progressives.webm",
     "file": "Physique\\Ondes Mécaniques Progressives\\Etude Expérimentale\\Introduction - Ondes mécaniques progressives.webm"
    },
    {
     "t": "video",
     "title": "Aspect de la corde à un instant donné.webm",
     "file": "Physique\\Ondes Mécaniques Progressives\\Etude Théorique\\Aspect de la corde à un instant donné.webm"
    },
    {
     "t": "video",
     "title": "Equation de mouvement d'un point de la corde.webm",
     "file": "Physique\\Ondes Mécaniques Progressives\\Etude Théorique\\Equation de mouvement d'un point de la corde.webm"
    },
    {
     "t": "video",
     "title": "Célérité de propagation d'un ébranlement.webm",
     "file": "Physique\\Ondes Mécaniques Progressives\\Etude Expérimentale\\Célérité de propagation d'un ébranlement.webm"
    },
    {
     "t": "video",
     "title": "Propagation d'un ébranlement.webm",
     "file": "Physique\\Ondes Mécaniques Progressives\\Etude Expérimentale\\Propagation d'un ébranlement.webm"
    },
    {
     "t": "video",
     "title": "Types et principe de propagation d'ébranlements.webm",
     "file": "Physique\\Ondes Mécaniques Progressives\\Etude Expérimentale\\Types et principe de propagation d'ébranlements.webm"
    },
    {
     "t": "h",
     "html": "1. Définition et propagation"
    },
    {
     "t": "p",
     "html": "Une onde mécanique progressive est la propagation d'une perturbation dans un milieu matériel, de proche en proche, sans transport de matière."
    },
    {
     "t": "ul",
     "items": [
      "La source crée la perturbation.",
      "Le milieu transmet la perturbation.",
      "La perturbation se propage à la célérité v."
     ]
    },
    {
     "t": "p",
     "html": "Chaque point du milieu est le siège d'un mouvement vibratoire identique à celui de la source, mais retardé."
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "Une onde transporte de l'énergie, pas de matière : les particules du milieu oscillent autour de leur position d'équilibre.",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "2. Onde transversale et longitudinale"
    },
    {
     "t": "ul",
     "items": [
      "Transversale : la perturbation est perpendiculaire à la direction de propagation (ex. : onde sur une corde).",
      "Longitudinale : la perturbation est parallèle à la direction de propagation (ex. : son)."
     ]
    },
    {
     "t": "h",
     "html": "3. Célérité"
    },
    {
     "t": "p",
     "html": "La célérité d'une onde est la vitesse de propagation de la perturbation :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">v = <span class=\"frac\"><span>d</span><span>t</span></span></span></div>"
    },
    {
     "t": "p",
     "html": "Elle dépend du milieu et du type d'onde, pas de la source."
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "v est constante dans un milieu homogène et isotrope.",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "4. Retard"
    },
    {
     "t": "p",
     "html": "Le retard τ est le temps mis par la perturbation pour aller de M à M' :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">τ = <span class=\"frac\"><span>MM'</span><span>v</span></span></span></div>"
    },
    {
     "t": "p",
     "html": "L'état en M' à l'instant t est le même que l'état en M à l'instant t − τ :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">y(M', t) = y(M, t - τ)</span></div>"
    },
    {
     "t": "figure",
     "svg": "<svg class=\"fg\" viewBox=\"0 0 480 340\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Onde progressive sinusoïdale : y(x, t) = ym sin(ω(t − x/v)).\"><defs><clipPath id=\"fg21-c\"><rect x=\"44\" y=\"18\" width=\"416\" height=\"290\"/></clipPath><pattern id=\"fg21-ha\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(216,167,255,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(216,167,255,.62)\" stroke-width=\"1.5\"/></pattern><pattern id=\"fg21-hb\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(127,227,176,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(127,227,176,.62)\" stroke-width=\"1.5\"/></pattern></defs><line class=\"fg-grid\" x1=\"96.0\" y1=\"18\" x2=\"96.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"148.0\" y1=\"18\" x2=\"148.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"200.0\" y1=\"18\" x2=\"200.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"252.0\" y1=\"18\" x2=\"252.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"304.0\" y1=\"18\" x2=\"304.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"356.0\" y1=\"18\" x2=\"356.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"408.0\" y1=\"18\" x2=\"408.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"44\" y1=\"235.5\" x2=\"460\" y2=\"235.5\"/><line class=\"fg-grid\" x1=\"44\" y1=\"163.0\" x2=\"460\" y2=\"163.0\"/><line class=\"fg-grid\" x1=\"44\" y1=\"90.5\" x2=\"460\" y2=\"90.5\"/><line class=\"fg-ax\" x1=\"44\" y1=\"163.0\" x2=\"466\" y2=\"163.0\"/><path class=\"fg-axh\" d=\"M 470 163.0 l -7 -3.5 l 0 7 z\"/><text class=\"fg-axl\" x=\"469\" y=\"157.0\" text-anchor=\"start\">x</text><line class=\"fg-ax\" x1=\"44.0\" y1=\"308\" x2=\"44.0\" y2=\"12\"/><path class=\"fg-axh\" d=\"M 44.0 8 l -3.5 7 l 7 0 z\"/><text class=\"fg-axl\" x=\"51.0\" y=\"20\" text-anchor=\"start\">y</text><line class=\"fg-ax\" x1=\"44.0\" y1=\"160.0\" x2=\"44.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"44.0\" y=\"177.5\" text-anchor=\"middle\">0</text><line class=\"fg-ax\" x1=\"96.0\" y1=\"160.0\" x2=\"96.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"96.0\" y=\"177.5\" text-anchor=\"middle\">1</text><line class=\"fg-ax\" x1=\"148.0\" y1=\"160.0\" x2=\"148.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"148.0\" y=\"177.5\" text-anchor=\"middle\">2</text><line class=\"fg-ax\" x1=\"200.0\" y1=\"160.0\" x2=\"200.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"200.0\" y=\"177.5\" text-anchor=\"middle\">3</text><line class=\"fg-ax\" x1=\"252.0\" y1=\"160.0\" x2=\"252.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"252.0\" y=\"177.5\" text-anchor=\"middle\">4</text><line class=\"fg-ax\" x1=\"304.0\" y1=\"160.0\" x2=\"304.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"304.0\" y=\"177.5\" text-anchor=\"middle\">5</text><line class=\"fg-ax\" x1=\"356.0\" y1=\"160.0\" x2=\"356.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"356.0\" y=\"177.5\" text-anchor=\"middle\">6</text><line class=\"fg-ax\" x1=\"408.0\" y1=\"160.0\" x2=\"408.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"408.0\" y=\"177.5\" text-anchor=\"middle\">7</text><line class=\"fg-ax\" x1=\"460.0\" y1=\"160.0\" x2=\"460.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"460.0\" y=\"177.5\" text-anchor=\"middle\">8</text><text class=\"fg-tick\" x=\"38.0\" y=\"312.0\" text-anchor=\"end\">−2</text><text class=\"fg-tick\" x=\"38.0\" y=\"239.5\" text-anchor=\"end\">−1</text><text class=\"fg-tick\" x=\"38.0\" y=\"167.0\" text-anchor=\"end\">0</text><text class=\"fg-tick\" x=\"38.0\" y=\"94.5\" text-anchor=\"end\">1</text><text class=\"fg-tick\" x=\"38.0\" y=\"22.0\" text-anchor=\"end\">2</text><path class=\"fg-ca\" d=\"M 44.0 163.0 L 45.0 161.6 L 46.0 160.2 L 47.0 158.9 L 48.0 157.5 L 49.0 156.1 L 49.9 154.7 L 50.9 153.4 L 51.9 152.0 L 52.9 150.6 L 53.9 149.3 L 54.9 147.9 L 55.9 146.6 L 56.9 145.2 L 57.9 143.9 L 58.9 142.6 L 59.8 141.2 L 60.8 139.9 L 61.8 138.6 L 62.8 137.3 L 63.8 136.0 L 64.8 134.8 L 65.8 133.5 L 66.8 132.2 L 67.8 131.0 L 68.8 129.8 L 69.8 128.5 L 70.7 127.3 L 71.7 126.1 L 72.7 125.0 L 73.7 123.8 L 74.7 122.6 L 75.7 121.5 L 76.7 120.4 L 77.7 119.3 L 78.7 118.2 L 79.7 117.1 L 80.6 116.0 L 81.6 115.0 L 82.6 114.0 L 83.6 113.0 L 84.6 112.0 L 85.6 111.0 L 86.6 110.0 L 87.6 109.1 L 88.6 108.2 L 89.6 107.3 L 90.6 106.4 L 91.5 105.6 L 92.5 104.7 L 93.5 103.9 L 94.5 103.1 L 95.5 102.4 L 96.5 101.6 L 97.5 100.9 L 98.5 100.2 L 99.5 99.5 L 100.5 98.9 L 101.4 98.2 L 102.4 97.6 L 103.4 97.0 L 104.4 96.5 L 105.4 95.9 L 106.4 95.4 L 107.4 94.9 L 108.4 94.5 L 109.4 94.0 L 110.4 93.6 L 111.4 93.2 L 112.3 92.9 L 113.3 92.5 L 114.3 92.2 L 115.3 91.9 L 116.3 91.7 L 117.3 91.4 L 118.3 91.2 L 119.3 91.0 L 120.3 90.9 L 121.3 90.8 L 122.2 90.7 L 123.2 90.6 L 124.2 90.5 L 125.2 90.5 L 126.2 90.5 L 127.2 90.5 L 128.2 90.6 L 129.2 90.7 L 130.2 90.8 L 131.2 90.9 L 132.2 91.1 L 133.1 91.2 L 134.1 91.5 L 135.1 91.7 L 136.1 92.0 L 137.1 92.2 L 138.1 92.6 L 139.1 92.9 L 140.1 93.3 L 141.1 93.7 L 142.1 94.1 L 143.0 94.5 L 144.0 95.0 L 145.0 95.5 L 146.0 96.0 L 147.0 96.5 L 148.0 97.1 L 149.0 97.7 L 150.0 98.3 L 151.0 98.9 L 152.0 99.6 L 153.0 100.2 L 153.9 100.9 L 154.9 101.7 L 155.9 102.4 L 156.9 103.2 L 157.9 104.0 L 158.9 104.8 L 159.9 105.6 L 160.9 106.5 L 161.9 107.4 L 162.9 108.3 L 163.8 109.2 L 164.8 110.1 L 165.8 111.1 L 166.8 112.0 L 167.8 113.0 L 168.8 114.0 L 169.8 115.1 L 170.8 116.1 L 171.8 117.2 L 172.8 118.2 L 173.8 119.3 L 174.7 120.4 L 175.7 121.6 L 176.7 122.7 L 177.7 123.9 L 178.7 125.0 L 179.7 126.2 L 180.7 127.4 L 181.7 128.6 L 182.7 129.8 L 183.7 131.1 L 184.6 132.3 L 185.6 133.6 L 186.6 134.9 L 187.6 136.1 L 188.6 137.4 L 189.6 138.7 L 190.6 140.0 L 191.6 141.3 L 192.6 142.7 L 193.6 144.0 L 194.6 145.3 L 195.5 146.7 L 196.5 148.0 L 197.5 149.4 L 198.5 150.7 L 199.5 152.1 L 200.5 153.5 L 201.5 154.8 L 202.5 156.2 L 203.5 157.6 L 204.5 159.0 L 205.4 160.3 L 206.4 161.7 L 207.4 163.1 L 208.4 164.5 L 209.4 165.9 L 210.4 167.2 L 211.4 168.6 L 212.4 170.0 L 213.4 171.4 L 214.4 172.7 L 215.4 174.1 L 216.3 175.5 L 217.3 176.8 L 218.3 178.2 L 219.3 179.5 L 220.3 180.9 L 221.3 182.2 L 222.3 183.5 L 223.3 184.8 L 224.3 186.2 L 225.3 187.5 L 226.2 188.8 L 227.2 190.0 L 228.2 191.3 L 229.2 192.6 L 230.2 193.8 L 231.2 195.1 L 232.2 196.3 L 233.2 197.5 L 234.2 198.7 L 235.2 199.9 L 236.2 201.1 L 237.1 202.3 L 238.1 203.4 L 239.1 204.6 L 240.1 205.7 L 241.1 206.8 L 242.1 207.9 L 243.1 209.0 L 244.1 210.0 L 245.1 211.1 L 246.1 212.1 L 247.0 213.1 L 248.0 214.1 L 249.0 215.1 L 250.0 216.0 L 251.0 217.0 L 252.0 217.9 L 253.0 218.8 L 254.0 219.6 L 255.0 220.5 L 256.0 221.3 L 257.0 222.1 L 257.9 222.9 L 258.9 223.7 L 259.9 224.4 L 260.9 225.1 L 261.9 225.8 L 262.9 226.5 L 263.9 227.2 L 264.9 227.8 L 265.9 228.4 L 266.9 229.0 L 267.8 229.6 L 268.8 230.1 L 269.8 230.6 L 270.8 231.1 L 271.8 231.6 L 272.8 232.0 L 273.8 232.4 L 274.8 232.8 L 275.8 233.2 L 276.8 233.5 L 277.8 233.8 L 278.7 234.1 L 279.7 234.3 L 280.7 234.6 L 281.7 234.8 L 282.7 235.0 L 283.7 235.1 L 284.7 235.2 L 285.7 235.3 L 286.7 235.4 L 287.7 235.5 L 288.6 235.5 L 289.6 235.5 L 290.6 235.5 L 291.6 235.4 L 292.6 235.3 L 293.6 235.2 L 294.6 235.1 L 295.6 234.9 L 296.6 234.7 L 297.6 234.5 L 298.6 234.3 L 299.5 234.0 L 300.5 233.7 L 301.5 233.4 L 302.5 233.1 L 303.5 232.7 L 304.5 232.3 L 305.5 231.9 L 306.5 231.5 L 307.5 231.0 L 308.5 230.5 L 309.4 230.0 L 310.4 229.5 L 311.4 228.9 L 312.4 228.3 L 313.4 227.7 L 314.4 227.1 L 315.4 226.4 L 316.4 225.7 L 317.4 225.0 L 318.4 224.3 L 319.4 223.5 L 320.3 222.8 L 321.3 222.0 L 322.3 221.2 L 323.3 220.3 L 324.3 219.5 L 325.3 218.6 L 326.3 217.7 L 327.3 216.8 L 328.3 215.8 L 329.3 214.9 L 330.2 213.9 L 331.2 212.9 L 332.2 211.9 L 333.2 210.9 L 334.2 209.8 L 335.2 208.8 L 336.2 207.7 L 337.2 206.6 L 338.2 205.5 L 339.2 204.4 L 340.2 203.2 L 341.1 202.1 L 342.1 200.9 L 343.1 199.7 L 344.1 198.5 L 345.1 197.3 L 346.1 196.1 L 347.1 194.8 L 348.1 193.6 L 349.1 192.3 L 350.1 191.1 L 351.0 189.8 L 352.0 188.5 L 353.0 187.2 L 354.0 185.9 L 355.0 184.6 L 356.0 183.3 L 357.0 181.9 L 358.0 180.6 L 359.0 179.2 L 360.0 177.9 L 361.0 176.5 L 361.9 175.2 L 362.9 173.8 L 363.9 172.5 L 364.9 171.1 L 365.9 169.7 L 366.9 168.3 L 367.9 167.0 L 368.9 165.6 L 369.9 164.2 L 370.9 162.8 L 371.8 161.4 L 372.8 160.1 L 373.8 158.7 L 374.8 157.3 L 375.8 155.9 L 376.8 154.6 L 377.8 153.2 L 378.8 151.8 L 379.8 150.5 L 380.8 149.1 L 381.8 147.7 L 382.7 146.4 L 383.7 145.1 L 384.7 143.7 L 385.7 142.4 L 386.7 141.1 L 387.7 139.8 L 388.7 138.5 L 389.7 137.2 L 390.7 135.9 L 391.7 134.6 L 392.6 133.3 L 393.6 132.1 L 394.6 130.8 L 395.6 129.6 L 396.6 128.4 L 397.6 127.2 L 398.6 126.0 L 399.6 124.8 L 400.6 123.6 L 401.6 122.5 L 402.6 121.3 L 403.5 120.2 L 404.5 119.1 L 405.5 118.0 L 406.5 116.9 L 407.5 115.9 L 408.5 114.9 L 409.5 113.8 L 410.5 112.8 L 411.5 111.8 L 412.5 110.9 L 413.4 109.9 L 414.4 109.0 L 415.4 108.1 L 416.4 107.2 L 417.4 106.3 L 418.4 105.5 L 419.4 104.6 L 420.4 103.8 L 421.4 103.0 L 422.4 102.3 L 423.4 101.5 L 424.3 100.8 L 425.3 100.1 L 426.3 99.4 L 427.3 98.8 L 428.3 98.1 L 429.3 97.5 L 430.3 97.0 L 431.3 96.4 L 432.3 95.9 L 433.3 95.4 L 434.2 94.9 L 435.2 94.4 L 436.2 94.0 L 437.2 93.6 L 438.2 93.2 L 439.2 92.8 L 440.2 92.5 L 441.2 92.2 L 442.2 91.9 L 443.2 91.6 L 444.2 91.4 L 445.1 91.2 L 446.1 91.0 L 447.1 90.9 L 448.1 90.7 L 449.1 90.6 L 450.1 90.6 L 451.1 90.5 L 452.1 90.5 L 453.1 90.5 L 454.1 90.5 L 455.0 90.6 L 456.0 90.7 L 457.0 90.8 L 458.0 90.9 L 459.0 91.1 L 460.0 91.3\" clip-path=\"url(#fg21-c)\"/></svg>",
     "caption": "Onde progressive sinusoïdale : y(x, t) = y<sub>m</sub> sin(ω(t − x/v))."
    },
    {
     "t": "video",
     "title": "La double périodicité d'une onde progressive sinusoïdale.webm",
     "file": "Physique\\Ondes Mécaniques Progressives\\Etude Expérimentale\\La double périodicité d'une onde progressive sinusoïdale.webm"
    },
    {
     "t": "video",
     "title": "Onde Progressive Sinusoïdale.webm",
     "file": "Physique\\Ondes Mécaniques Progressives\\Etude Expérimentale\\Onde Progressive Sinusoïdale.webm"
    },
    {
     "t": "h",
     "html": "5. Onde progressive périodique"
    },
    {
     "t": "p",
     "html": "Une onde progressive périodique se répète dans le temps et dans l'espace."
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">T = <span class=\"frac\"><span>1</span><span>f</span></span></span></div>"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">λ = v T = <span class=\"frac\"><span>v</span><span>f</span></span></span></div>"
    },
    {
     "t": "ul",
     "items": [
      "Période temporelle T : durée d'un cycle (s).",
      "Fréquence f = 1/T (Hz).",
      "Longueur d'onde λ : distance spatiale d'un cycle (m).",
      "Relation fondamentale : v = λ f."
     ]
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "λ est la distance entre deux points en phase (deux crêtes consécutives).",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "6. Méthode pour un exercice type BAC"
    },
    {
     "t": "ol",
     "items": [
      "Identifier le type d'onde et le milieu.",
      "Calculer la célérité v = d/t.",
      "Calculer le retard τ = MM'/v.",
      "Calculer λ = v/f et vérifier v = λ f."
     ]
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Pour un exercice type BAC : calcule v, τ, λ et f. N'oublie pas de justifier le type d'onde et le milieu.",
     "title": "Le conseil BAC"
    }
   ],
   "exercises": [
    {
     "title": "Célérité",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Une onde parcourt 680 m en 2 s. Calculer sa célérité."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "v = d/t = 680/2 = 340 m/s."
       }
      ]
     },
     "id": "12-ex1"
    },
    {
     "title": "Retard",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Une onde de célérité 340 m/s parcourt la distance entre deux points distants de 17 m. Calculer le retard."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "τ = d/v = 17/340 = 0,05 s = 50 ms."
       }
      ]
     },
     "id": "12-ex2"
    },
    {
     "title": "Longueur d'onde",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Une onde sonore de fréquence 170 Hz se propage dans l'air (v = 340 m/s). Calculer la longueur d'onde."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "λ = v/f = 340/170 = 2 m."
       }
      ]
     },
     "id": "12-ex3"
    },
    {
     "title": "Onde progressive périodique",
     "level": "Difficile",
     "statement": [
      {
       "t": "p",
       "html": "Une onde sinusoïdale a λ = 0,5 m et T = 2 ms. Calculer v et f."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "f = 1/T = 1/0,002 = 500 Hz. v = λ f = 0,5 × 500 = 250 m/s."
       }
      ]
     },
     "id": "12-ex4"
    }
   ],
   "quiz": [
    {
     "q": "Une onde mécanique progressive transporte :",
     "options": [
      "de la matière",
      "de l'énergie",
      "de la masse",
      "rien"
     ],
     "a": 1,
     "why": "Une onde transporte de l'énergie, pas de matière."
    },
    {
     "q": "La célérité d'une onde dépend de :",
     "options": [
      "de la source",
      "du milieu de propagation",
      "de l'amplitude",
      "de la fréquence"
     ],
     "a": 1,
     "why": "v dépend du milieu, pas de la source."
    },
    {
     "q": "Une onde transversale a une perturbation :",
     "options": [
      "parallèle à la propagation",
      "perpendiculaire à la propagation",
      "nulle",
      "aléatoire"
     ],
     "a": 1,
     "why": "Transversale : perturbation ⊥ propagation."
    },
    {
     "q": "La relation entre v, λ et f est :",
     "options": [
      "v = λ + f",
      "v = λ f",
      "v = λ / f",
      "v = f / λ"
     ],
     "a": 1,
     "why": "v = λ f."
    },
    {
     "q": "Le retard τ entre deux points distants de d est :",
     "options": [
      "τ = d × v",
      "τ = d / v",
      "τ = v / d",
      "τ = d + v"
     ],
     "a": 1,
     "why": "τ = d/v."
    }
   ],
   "bac": [
    {
     "title": "Ondes mécaniques progressives (écrit)",
     "points": "6 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice d'entraînement rédigé pour ce site, au format de l'épreuve écrite Sciences physiques (section SI).</i>"
      },
      {
       "t": "p",
       "html": "On étudie la propagation d'une onde sonore dans l'air."
      },
      {
       "t": "ol",
       "items": [
        "Définir une onde mécanique progressive. (1 pt)",
        "Une onde parcourt 1020 m en 3 s. Calculer la célérité. (1,5 pt)",
        "Deux points sont distants de 34 m. Calculer le retard. (1,5 pt)",
        "La fréquence est 100 Hz. Calculer la longueur d'onde. (2 pts)"
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "1) Définition"
      },
      {
       "t": "p",
       "html": "Propagation d'une perturbation dans un milieu matériel sans transport de matière."
      },
      {
       "t": "h3",
       "html": "2) Célérité"
      },
      {
       "t": "p",
       "html": "v = 1020/3 = 340 m/s."
      },
      {
       "t": "h3",
       "html": "3) Retard"
      },
      {
       "t": "p",
       "html": "τ = 34/340 = 0,1 s = 100 ms."
      },
      {
       "t": "h3",
       "html": "4) Longueur d'onde"
      },
      {
       "t": "p",
       "html": "λ = v/f = 340/100 = 3,4 m."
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
         "1) Définition",
         "1 pt"
        ],
        [
         "2) Célérité",
         "1,5 pt"
        ],
        [
         "3) Retard",
         "1,5 pt"
        ],
        [
         "4) Longueur d'onde",
         "2 pts"
        ]
       ]
      }
     ]
    },
    {
     "title": "Exercice pratique — Observation d'une onde (pratique)",
     "points": "4 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice pratique : manipulation de laboratoire.</i>"
      },
      {
       "t": "p",
       "html": "On dispose d'une corde, d'un vibreur et d'une règle."
      },
      {
       "t": "ol",
       "items": [
        "Créer une onde sur la corde et observer la propagation.",
        "Mesurer la longueur d'onde et la fréquence.",
        "Calculer la célérité et la comparer à √(T/μ)."
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "Correction"
      },
      {
       "t": "p",
       "html": "L'onde se propage le long de la corde sans transport de matière."
      },
      {
       "t": "p",
       "html": "La célérité mesurée est cohérente avec v = √(T/μ)."
      },
      {
       "t": "p",
       "html": "λ et f permettent de calculer v = λ f."
      }
     ]
    }
   ],
   "id": "12"
  },
  {
   "num": 13,
   "title": "Interaction onde-matière",
   "subtitle": "Diffraction, dispersion, réflexion et réfraction, diffraction par une fente.",
   "tags": [
    "diffraction",
    "dispersion",
    "réflexion",
    "réfraction",
    "Snell-Descartes",
    "fente"
   ],
   "videos": [
    {
     "title": "Expression de la largeur de la tache centrale et conclusion.webm",
     "file": "Physique\\Intéraction onde-matiére\\La diffraction\\Expression de la largeur de la tache centrale et conclusion.webm"
    },
    {
     "title": "Influence de la largeur de la fente et de la longueur d'onde sur la diffraction.webm",
     "file": "Physique\\Intéraction onde-matiére\\La diffraction\\Influence de la largeur de la fente et de la longueur d'onde sur la diffraction.webm"
    },
    {
     "title": "La diffraction d'une onde mécanique.webm",
     "file": "Physique\\Intéraction onde-matiére\\La diffraction\\La diffraction d'une onde mécanique.webm"
    },
    {
     "title": "La lumière est une onde.webm",
     "file": "Physique\\Intéraction onde-matiére\\La diffraction\\La lumière est une onde.webm"
    },
    {
     "title": "Simulation du phénomène de diffraction de la lumière.webm",
     "file": "Physique\\Intéraction onde-matiére\\La diffraction\\Simulation du phénomène de diffraction de la lumière.webm"
    },
    {
     "title": "Dispersion d'une onde.webm",
     "file": "Physique\\Intéraction onde-matiére\\La dispersion\\Dispersion d'une onde.webm"
    },
    {
     "title": "Dispersion de la lumière.webm",
     "file": "Physique\\Intéraction onde-matiére\\La dispersion\\Dispersion de la lumière.webm"
    },
    {
     "title": "Réfraction d'une onde.webm",
     "file": "Physique\\Intéraction onde-matiére\\La réfracion\\Réfraction d'une onde.webm"
    },
    {
     "title": "Transmission d'une onde.webm",
     "file": "Physique\\Intéraction onde-matiére\\La réfracion\\Transmission d'une onde.webm"
    }
   ],
   "summary": [
    {
     "t": "note",
     "kind": "info",
     "html": "<b>Interaction onde-matière</b> : lorsqu'une onde rencontre un obstacle ou un changement de milieu, elle peut se diffracter, se réfléchir ou se réfracter.",
     "title": "Définition"
    },
    {
     "t": "p",
     "html": "La diffraction est l'étalement d'une onde au passage d'une ouverture ou d'un obstacle de taille comparable à la longueur d'onde."
    },
    {
     "t": "ul",
     "items": [
      "Diffraction : étalement de l'onde au passage d'une fente.",
      "Réflexion : l'onde rebondit sur l'interface (angle réfléchi = angle incident).",
      "Réfraction : l'onde change de direction en changeant de milieu.",
      "Dispersion : la célérité dépend de la fréquence."
     ]
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">n1 sin i1 = n2 sin i2  (Snell-Descartes)</span></div>"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">a sin θ = k λ  (diffraction)</span></div>"
    },
    {
     "t": "table",
     "head": [
      "Phénomène",
      "Condition",
      "Effet"
     ],
     "rows": [
      [
       "Diffraction",
       "a ≈ λ",
       "Étalement de l'onde"
      ],
      [
       "Réflexion",
       "Interface",
       "Rebond (i<sub>r</sub> = i<sub>i</sub>)"
      ],
      [
       "Réfraction",
       "Changement de milieu",
       "Changement de direction"
      ],
      [
       "Dispersion",
       "Milieu dispersif",
       "v dépend de f"
      ]
     ]
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Diffraction par une fente de largeur a : étalement de l'onde.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Diffraction par une fente\"><line x1=\"40\" y1=\"100\" x2=\"200\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><rect x=\"200\" y=\"60\" width=\"8\" height=\"80\" fill=\"#ffd37f\" stroke=\"#ffd37f\" stroke-width=\"1\"/><path d=\"M208,60 L280,30 M208,60 L280,50 M208,100 L280,80 M208,100 L280,120 M208,140 L280,150 M208,140 L280,170\" stroke=\"#d8a7ff\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M280,30 C320,30 360,60 400,100\" fill=\"none\" stroke=\"#7fe3b0\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/><path d=\"M280,170 C320,170 360,140 400,100\" fill=\"none\" stroke=\"#7fe3b0\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/><text x=\"204\" y=\"50\" fill=\"#8f84ad\" font-size=\"10\">a</text><text x=\"340\" y=\"30\" fill=\"#8f84ad\" font-size=\"10\">θ</text><text x=\"240\" y=\"195\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Diffraction par une fente de largeur a : étalement de l'onde.</text></svg></figcaption></figure>"
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Réflexion et réfraction à l'interface de deux milieux.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Reflexion et refraction\"><line x1=\"40\" y1=\"100\" x2=\"440\" y2=\"100\" stroke=\"#a99cc8\" stroke-width=\"1.5\"/><line x1=\"240\" y1=\"30\" x2=\"240\" y2=\"170\" stroke=\"#a99cc8\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"120\" y1=\"40\" x2=\"240\" y2=\"100\" stroke=\"#d8a7ff\" stroke-width=\"2\"/><line x1=\"240\" y1=\"100\" x2=\"360\" y2=\"40\" stroke=\"#7fe3b0\" stroke-width=\"2\"/><line x1=\"240\" y1=\"100\" x2=\"320\" y2=\"170\" stroke=\"#ffd37f\" stroke-width=\"2\"/><text x=\"170\" y=\"60\" fill=\"#d8a7ff\" font-size=\"10\">incident</text><text x=\"300\" y=\"60\" fill=\"#7fe3b0\" font-size=\"10\">réfléchi</text><text x=\"290\" y=\"150\" fill=\"#ffd37f\" font-size=\"10\">réfracté</text><text x=\"240\" y=\"195\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Réflexion et réfraction à l'interface de deux milieux.</text></svg></figcaption></figure>"
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac STI, on demande souvent de calculer l'angle de diffraction ou l'angle de réfraction. Vérifie les unités (degrés, radians).",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "video",
     "title": "Expression de la largeur de la tache centrale et conclusion.webm",
     "file": "Physique\\Intéraction onde-matiére\\La diffraction\\Expression de la largeur de la tache centrale et conclusion.webm"
    },
    {
     "t": "video",
     "title": "La lumière est une onde.webm",
     "file": "Physique\\Intéraction onde-matiére\\La diffraction\\La lumière est une onde.webm"
    },
    {
     "t": "video",
     "title": "Transmission d'une onde.webm",
     "file": "Physique\\Intéraction onde-matiére\\La réfracion\\Transmission d'une onde.webm"
    },
    {
     "t": "video",
     "title": "Influence de la largeur de la fente et de la longueur d'onde sur la diffraction.webm",
     "file": "Physique\\Intéraction onde-matiére\\La diffraction\\Influence de la largeur de la fente et de la longueur d'onde sur la diffraction.webm"
    },
    {
     "t": "video",
     "title": "La diffraction d'une onde mécanique.webm",
     "file": "Physique\\Intéraction onde-matiére\\La diffraction\\La diffraction d'une onde mécanique.webm"
    },
    {
     "t": "video",
     "title": "Simulation du phénomène de diffraction de la lumière.webm",
     "file": "Physique\\Intéraction onde-matiére\\La diffraction\\Simulation du phénomène de diffraction de la lumière.webm"
    },
    {
     "t": "h",
     "html": "1. Diffraction"
    },
    {
     "t": "p",
     "html": "La diffraction est l'étalement d'une onde lorsqu'elle rencontre un obstacle ou une ouverture de taille comparable à sa longueur d'onde."
    },
    {
     "t": "p",
     "html": "Pour une fente de largeur a, le premier minimum de diffraction est à l'angle θ tel que :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">a sin θ = λ</span></div>"
    },
    {
     "t": "ul",
     "items": [
      "Plus a est petit par rapport à λ, plus la diffraction est importante.",
      "La diffraction est observable pour tous les types d'ondes."
     ]
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "La diffraction est maximale quand la taille de l'ouverture est de l'ordre de λ.",
     "title": "Astuce"
    },
    {
     "t": "video",
     "title": "Réfraction d'une onde.webm",
     "file": "Physique\\Intéraction onde-matiére\\La réfracion\\Réfraction d'une onde.webm"
    },
    {
     "t": "h",
     "html": "2. Loi de Snell-Descartes (réfraction)"
    },
    {
     "t": "p",
     "html": "Lorsqu'une onde passe d'un milieu 1 à un milieu 2, elle change de direction selon :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">n1 sin i1 = n2 sin i2</span></div>"
    },
    {
     "t": "p",
     "html": "où n est l'indice de réfraction du milieu et i l'angle avec la normale."
    },
    {
     "t": "ul",
     "items": [
      "Si n₂ > n₁ : l'onde se rapproche de la normale.",
      "Si n₂ < n₁ : l'onde s'éloigne de la normale.",
      "Réflexion totale si i₁ > i<sub>lim</sub> (avec sin i<sub>lim</sub> = n₂/n₁)."
     ]
    },
    {
     "t": "h",
     "html": "3. Réflexion"
    },
    {
     "t": "p",
     "html": "À l'interface de deux milieux, une partie de l'onde est réfléchie."
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">i<sub>r</sub> = i<sub>i</sub>  (angle réfléchi = angle incident)</span></div>"
    },
    {
     "t": "p",
     "html": "La réflexion peut être totale (miroir) ou partielle."
    },
    {
     "t": "video",
     "title": "Dispersion d'une onde.webm",
     "file": "Physique\\Intéraction onde-matiére\\La dispersion\\Dispersion d'une onde.webm"
    },
    {
     "t": "video",
     "title": "Dispersion de la lumière.webm",
     "file": "Physique\\Intéraction onde-matiére\\La dispersion\\Dispersion de la lumière.webm"
    },
    {
     "t": "h",
     "html": "4. Dispersion"
    },
    {
     "t": "p",
     "html": "Dans un milieu dispersif, la célérité de l'onde dépend de sa fréquence."
    },
    {
     "t": "ul",
     "items": [
      "Un prisme décompose la lumière blanche en couleurs (dispersion).",
      "La dispersion cause l'élargissement des impulsions dans les fibres optiques."
     ]
    },
    {
     "t": "h",
     "html": "5. Indice de réfraction"
    },
    {
     "t": "p",
     "html": "L'indice de réfraction d'un milieu est :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">n = <span class=\"frac\"><span>c</span><span>v</span></span></span></div>"
    },
    {
     "t": "p",
     "html": "où c est la célérité dans le vide et v dans le milieu. n ≥ 1."
    },
    {
     "t": "table",
     "head": [
      "Milieu",
      "Indice n",
      "Célérité (m/s)"
     ],
     "rows": [
      [
       "Vide",
       "1",
       "3×10⁸"
      ],
      [
       "Air",
       "1,0003",
       "≈ 3×10⁸"
      ],
      [
       "Eau",
       "1,33",
       "2,25×10⁸"
      ],
      [
       "Verre",
       "1,5",
       "2×10⁸"
      ]
     ]
    },
    {
     "t": "h",
     "html": "6. Méthode pour un exercice type BAC"
    },
    {
     "t": "ol",
     "items": [
      "Identifier le phénomène (diffraction, réfraction, réflexion).",
      "Pour la diffraction : calculer θ = arcsin(λ/a).",
      "Pour la réfraction : appliquer Snell-Descartes.",
      "Pour la réflexion : i<sub>r</sub> = i<sub>i</sub>."
     ]
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Pour un exercice type BAC : identifie le phénomène, applique la loi correspondante, calcule l'angle. N'oublie pas de convertir en degrés si nécessaire.",
     "title": "Le conseil BAC"
    }
   ],
   "exercises": [
    {
     "title": "Diffraction par une fente",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Une onde de longueur d'onde λ = 500 nm passe par une fente de largeur a = 0,1 mm. Calculer l'angle de diffraction du premier minimum."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "sin θ = λ/a = 500×10⁻⁹ / 0,1×10⁻³ = 5×10⁻³. θ ≈ arcsin(0,005) ≈ 0,29°."
       }
      ]
     },
     "id": "13-ex1"
    },
    {
     "title": "Réfraction",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Un rayon passe de l'air (n₁ = 1) à l'eau (n₂ = 1,33) avec un angle d'incidence de 30°. Calculer l'angle de réfraction."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "n₁ sin i₁ = n₂ sin i₂ ⇒ sin i₂ = sin 30° / 1,33 = 0,5/1,33 = 0,376. i₂ ≈ 22,1°."
       }
      ]
     },
     "id": "13-ex2"
    },
    {
     "title": "Réflexion totale",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Un rayon passe du verre (n₁ = 1,5) à l'air (n₂ = 1). Calculer l'angle limite de réflexion totale."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "sin i<sub>lim</sub> = n₂/n₁ = 1/1,5 = 0,667. i<sub>lim</sub> ≈ 41,8°."
       }
      ]
     },
     "id": "13-ex3"
    },
    {
     "title": "Indice de réfraction",
     "level": "Difficile",
     "statement": [
      {
       "t": "p",
       "html": "La lumière se propage dans un milieu à v = 2×10⁸ m/s. Calculer l'indice de réfraction."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "n = c/v = 3×10⁸ / 2×10⁸ = 1,5."
       }
      ]
     },
     "id": "13-ex4"
    }
   ],
   "quiz": [
    {
     "q": "La diffraction est maximale quand :",
     "options": [
      "a ≫ λ",
      "a ≈ λ",
      "a ≪ λ",
      "a = 0"
     ],
     "a": 1,
     "why": "Diffraction importante quand la taille de l'ouverture est de l'ordre de λ."
    },
    {
     "q": "La loi de Snell-Descartes est :",
     "options": [
      "n₁ sin i₁ = n₂ sin i₂",
      "n₁ cos i₁ = n₂ cos i₂",
      "sin i₁ = sin i₂",
      "n₁ + n₂ = 0"
     ],
     "a": 0,
     "why": "n₁ sin i₁ = n₂ sin i₂."
    },
    {
     "q": "En cas de réflexion, l'angle réfléchi est :",
     "options": [
      "égal à l'angle incident",
      "complémentaire",
      "supplémentaire",
      "nul"
     ],
     "a": 0,
     "why": "i<sub>r</sub> = i<sub>i</sub>."
    },
    {
     "q": "L'indice de réfraction est :",
     "options": [
      "n = v/c",
      "n = c/v",
      "n = c + v",
      "n = c − v"
     ],
     "a": 1,
     "why": "n = c/v (n ≥ 1)."
    },
    {
     "q": "La dispersion est le fait que :",
     "options": [
      "la célérité dépend de la fréquence",
      "l'amplitude diminue",
      "la longueur d'onde est constante",
      "le milieu est homogène"
     ],
     "a": 0,
     "why": "Dans un milieu dispersif, v dépend de f."
    }
   ],
   "bac": [
    {
     "title": "Interaction onde-matière (écrit)",
     "points": "6 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice d'entraînement rédigé pour ce site, au format de l'épreuve écrite Sciences physiques (section SI).</i>"
      },
      {
       "t": "p",
       "html": "On étudie la diffraction et la réfraction de la lumière."
      },
      {
       "t": "ol",
       "items": [
        "Définir la diffraction. (1 pt)",
        "Une onde de λ = 600 nm passe par une fente de a = 0,2 mm. Calculer θ. (2 pts)",
        "Un rayon passe de l'air à l'eau (n = 1,33) avec i₁ = 40°. Calculer i₂. (2 pts)",
        "Calculer l'angle limite de réflexion totale verre-air. (1 pt)"
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "1) Diffraction"
      },
      {
       "t": "p",
       "html": "Étalement d'une onde au passage d'une ouverture de taille comparable à λ."
      },
      {
       "t": "h3",
       "html": "2) Angle de diffraction"
      },
      {
       "t": "p",
       "html": "sin θ = λ/a = 600×10⁻⁹ / 0,2×10⁻³ = 3×10⁻³. θ ≈ 0,17°."
      },
      {
       "t": "h3",
       "html": "3) Réfraction"
      },
      {
       "t": "p",
       "html": "sin i₂ = sin 40° / 1,33 = 0,643/1,33 = 0,483. i₂ ≈ 28,9°."
      },
      {
       "t": "h3",
       "html": "4) Angle limite"
      },
      {
       "t": "p",
       "html": "sin i<sub>lim</sub> = 1/1,5 = 0,667. i<sub>lim</sub> ≈ 41,8°."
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
         "1) Définition",
         "1 pt"
        ],
        [
         "2) θ",
         "2 pts"
        ],
        [
         "3) i₂",
         "2 pts"
        ],
        [
         "4) Angle limite",
         "1 pt"
        ]
       ]
      }
     ]
    },
    {
     "title": "Exercice pratique — Observation de la diffraction (pratique)",
     "points": "4 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice pratique : manipulation de laboratoire.</i>"
      },
      {
       "t": "p",
       "html": "On dispose d'un laser, d'une fente et d'un écran."
      },
      {
       "t": "ol",
       "items": [
        "Observer la figure de diffraction sur l'écran.",
        "Mesurer l'écart entre les minima et calculer λ.",
        "Faire varier la largeur de la fente et observer l'effet."
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "Correction"
      },
      {
       "t": "p",
       "html": "La figure de diffraction est une tache centrale avec des franges."
      },
      {
       "t": "p",
       "html": "La longueur d'onde calculée est cohérente avec celle du laser."
      },
      {
       "t": "p",
       "html": "Réduire a élargit la figure de diffraction."
      }
     ]
    }
   ],
   "id": "13"
  },
  {
   "num": 14,
   "title": "Transmission d'un signal",
   "subtitle": "Transmission par câble, atténuation, amplification, transmission par fibre optique ou sans fil, bilan d'une chaîne de transmission.",
   "tags": [
    "transmission",
    "atténuation",
    "amplification",
    "fibre optique",
    "câble",
    "chaîne",
    "bilan"
   ],
   "videos": [
    {
     "title": "Avantages et inconvénients.webm",
     "file": "Physique\\Transmission d'un signal\\Modulation et démodulation des signaux\\Avantages et inconvénients.webm"
    },
    {
     "title": "Calcul de la tension de sortie.webm",
     "file": "Physique\\Transmission d'un signal\\Modulation et démodulation des signaux\\Calcul de la tension de sortie.webm"
    },
    {
     "title": "Définition et types.webm",
     "file": "Physique\\Transmission d'un signal\\Modulation et démodulation des signaux\\Définition et types.webm"
    },
    {
     "title": "Introduction.webm",
     "file": "Physique\\Transmission d'un signal\\Modulation et démodulation des signaux\\Introduction.webm"
    },
    {
     "title": "Modulation de fréquence.webm",
     "file": "Physique\\Transmission d'un signal\\Modulation et démodulation des signaux\\Modulation de fréquence.webm"
    },
    {
     "title": "Principe de fonctionnement.webm",
     "file": "Physique\\Transmission d'un signal\\Modulation et démodulation des signaux\\Principe de fonctionnement.webm"
    },
    {
     "title": "Spectre de tension modulée.webm",
     "file": "Physique\\Transmission d'un signal\\Modulation et démodulation des signaux\\Spectre de tension modulée.webm"
    },
    {
     "title": "Taux de modulation.webm",
     "file": "Physique\\Transmission d'un signal\\Modulation et démodulation des signaux\\Taux de modulation.webm"
    },
    {
     "title": "Introduction et principe.webm",
     "file": "Physique\\Transmission d'un signal\\Transmission d'un signal\\Introduction et principe.webm"
    },
    {
     "title": "Modulation d'un signal.webm",
     "file": "Physique\\Transmission d'un signal\\Transmission d'un signal\\Modulation d'un signal.webm"
    },
    {
     "title": "Ondes électromagnétiques.webm",
     "file": "Physique\\Transmission d'un signal\\Transmission d'un signal\\Ondes électromagnétiques.webm"
    },
    {
     "title": "Support et canal de transmission.webm",
     "file": "Physique\\Transmission d'un signal\\Transmission d'un signal\\Support et canal de transmission.webm"
    }
   ],
   "summary": [
    {
     "t": "note",
     "kind": "info",
     "html": "<b>Transmission d'un signal</b> : ensemble des opérations qui permettent de transporter un signal d'un point à un autre.",
     "title": "Définition"
    },
    {
     "t": "p",
     "html": "Une chaîne de transmission comporte une source, un émetteur, un canal de transmission et un récepteur."
    },
    {
     "t": "ul",
     "items": [
      "Canal de transmission : câble coaxial, fibre optique, liaison sans fil.",
      "Atténuation : diminution de l'amplitude du signal le long du canal.",
      "Amplification : restauration de l'amplitude par un répéteur.",
      "Bruit : perturbation qui se superpose au signal."
     ]
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">A (dB) = 10 log10(<span class=\"frac\"><span>P<sub>out</sub></span><span>P<sub>in</sub></span></span>)</span></div>"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">G (dB) = 20 log10(<span class=\"frac\"><span>V<sub>out</sub></span><span>V<sub>in</sub></span></span>)</span></div>"
    },
    {
     "t": "table",
     "head": [
      "Canal",
      "Avantage",
      "Inconvénient"
     ],
     "rows": [
      [
       "Câble coaxial",
       "Simple, robuste",
       "Atténuation, parasites"
      ],
      [
       "Fibre optique",
       "Grande bande passante, faible atténuation",
       "Coût, fragilité"
      ],
      [
       "Sans fil",
       "Mobilité",
       "Bruit, portée limitée"
      ]
     ]
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Chaîne de transmission : source → émetteur → canal → récepteur.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Chaine de transmission\"><rect x=\"40\" y=\"70\" width=\"80\" height=\"40\" rx=\"6\" fill=\"rgba(216,167,255,.12)\" stroke=\"#d8a7ff\" stroke-width=\"1.5\"/><text x=\"80\" y=\"95\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"10\" font-weight=\"700\">Source</text><rect x=\"150\" y=\"70\" width=\"80\" height=\"40\" rx=\"6\" fill=\"rgba(127,227,176,.12)\" stroke=\"#7fe3b0\" stroke-width=\"1.5\"/><text x=\"190\" y=\"95\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"10\" font-weight=\"700\">Émetteur</text><rect x=\"260\" y=\"70\" width=\"80\" height=\"40\" rx=\"6\" fill=\"rgba(255,211,127,.12)\" stroke=\"#ffd37f\" stroke-width=\"1.5\"/><text x=\"300\" y=\"95\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"10\" font-weight=\"700\">Canal</text><rect x=\"370\" y=\"70\" width=\"80\" height=\"40\" rx=\"6\" fill=\"rgba(127,227,176,.12)\" stroke=\"#7fe3b0\" stroke-width=\"1.5\"/><text x=\"410\" y=\"95\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"10\" font-weight=\"700\">Récepteur</text><line x1=\"120\" y1=\"90\" x2=\"150\" y2=\"90\" stroke=\"#a99cc8\" stroke-width=\"1.5\" marker-end=\"url(#ar2)\"/><line x1=\"230\" y1=\"90\" x2=\"260\" y2=\"90\" stroke=\"#a99cc8\" stroke-width=\"1.5\" marker-end=\"url(#ar2)\"/><line x1=\"340\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#a99cc8\" stroke-width=\"1.5\" marker-end=\"url(#ar2)\"/><defs><marker id=\"ar2\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#a99cc8\"/></marker></defs><text x=\"240\" y=\"150\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Chaîne de transmission : source → émetteur → canal → récepteur.</text><text x=\"240\" y=\"170\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Atténuation et amplification le long du canal.</text></svg></figcaption></figure>"
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac STI, on demande souvent de calculer l'atténuation, le bilan d'une chaîne et de comparer les canaux. Vérifie les unités (dB, km).",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "video",
     "title": "Avantages et inconvénients.webm",
     "file": "Physique\\Transmission d'un signal\\Modulation et démodulation des signaux\\Avantages et inconvénients.webm"
    },
    {
     "t": "video",
     "title": "Calcul de la tension de sortie.webm",
     "file": "Physique\\Transmission d'un signal\\Modulation et démodulation des signaux\\Calcul de la tension de sortie.webm"
    },
    {
     "t": "video",
     "title": "Définition et types.webm",
     "file": "Physique\\Transmission d'un signal\\Modulation et démodulation des signaux\\Définition et types.webm"
    },
    {
     "t": "video",
     "title": "Introduction.webm",
     "file": "Physique\\Transmission d'un signal\\Modulation et démodulation des signaux\\Introduction.webm"
    },
    {
     "t": "video",
     "title": "Principe de fonctionnement.webm",
     "file": "Physique\\Transmission d'un signal\\Modulation et démodulation des signaux\\Principe de fonctionnement.webm"
    },
    {
     "t": "video",
     "title": "Spectre de tension modulée.webm",
     "file": "Physique\\Transmission d'un signal\\Modulation et démodulation des signaux\\Spectre de tension modulée.webm"
    },
    {
     "t": "video",
     "title": "Introduction et principe.webm",
     "file": "Physique\\Transmission d'un signal\\Transmission d'un signal\\Introduction et principe.webm"
    },
    {
     "t": "video",
     "title": "Ondes électromagnétiques.webm",
     "file": "Physique\\Transmission d'un signal\\Transmission d'un signal\\Ondes électromagnétiques.webm"
    },
    {
     "t": "video",
     "title": "Support et canal de transmission.webm",
     "file": "Physique\\Transmission d'un signal\\Transmission d'un signal\\Support et canal de transmission.webm"
    },
    {
     "t": "h",
     "html": "1. Chaîne de transmission"
    },
    {
     "t": "p",
     "html": "Une chaîne de transmission comporte quatre éléments :"
    },
    {
     "t": "ul",
     "items": [
      "Source : produit le signal à transmettre.",
      "Émetteur : adapte le signal au canal (modulation).",
      "Canal : milieu de propagation (câble, fibre, air).",
      "Récepteur : restaure le signal (démodulation)."
     ]
    },
    {
     "t": "h",
     "html": "2. Atténuation"
    },
    {
     "t": "p",
     "html": "L'atténuation est la diminution de la puissance du signal le long du canal."
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">A (dB) = 10 log10(<span class=\"frac\"><span>P<sub>out</sub></span><span>P<sub>in</sub></span></span>)</span></div>"
    },
    {
     "t": "p",
     "html": "L'atténuation est exprimée en dB/km pour un câble."
    },
    {
     "t": "ul",
     "items": [
      "A > 0 : atténuation (perte).",
      "A < 0 : gain (amplification)."
     ]
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "L'atténuation dépend de la fréquence : plus la fréquence est élevée, plus l'atténuation est forte.",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "3. Amplification"
    },
    {
     "t": "p",
     "html": "Un amplificateur restaure le niveau du signal. Son gain est :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">G (dB) = 20 log10(<span class=\"frac\"><span>V<sub>out</sub></span><span>V<sub>in</sub></span></span>)</span></div>"
    },
    {
     "t": "p",
     "html": "Un répéteur est un amplificateur placé le long du canal pour compenser l'atténuation."
    },
    {
     "t": "h",
     "html": "4. Bilan d'une chaîne de transmission"
    },
    {
     "t": "p",
     "html": "Le bilan global est la somme des gains et des atténuations (en dB) :"
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">Bilan (dB) = Σ Gains - Σ Atténuations</span></div>"
    },
    {
     "t": "ul",
     "items": [
      "Bilan > 0 : le signal arrive avec une marge.",
      "Bilan < 0 : le signal est trop atténué.",
      "Bilan = 0 : limite de fonctionnement."
     ]
    },
    {
     "t": "h",
     "html": "5. Transmission par fibre optique"
    },
    {
     "t": "p",
     "html": "La fibre optique transmet la lumière par réflexion totale interne."
    },
    {
     "t": "ul",
     "items": [
      "Grande bande passante (Gb/s).",
      "Faible atténuation (≈ 0,2 dB/km).",
      "Immunité aux parasites électromagnétiques.",
      "Coût élevé, fragilité."
     ]
    },
    {
     "t": "h",
     "html": "6. Transmission sans fil"
    },
    {
     "t": "p",
     "html": "La transmission sans fil utilise les ondes électromagnétiques."
    },
    {
     "t": "ul",
     "items": [
      "Mobilité des utilisateurs.",
      "Portée limitée, sensibilité au bruit.",
      "Modulation nécessaire pour adapter le signal."
     ]
    },
    {
     "t": "video",
     "title": "Modulation de fréquence.webm",
     "file": "Physique\\Transmission d'un signal\\Modulation et démodulation des signaux\\Modulation de fréquence.webm"
    },
    {
     "t": "video",
     "title": "Taux de modulation.webm",
     "file": "Physique\\Transmission d'un signal\\Modulation et démodulation des signaux\\Taux de modulation.webm"
    },
    {
     "t": "video",
     "title": "Modulation d'un signal.webm",
     "file": "Physique\\Transmission d'un signal\\Transmission d'un signal\\Modulation d'un signal.webm"
    },
    {
     "t": "h",
     "html": "7. Modulation et démodulation"
    },
    {
     "t": "p",
     "html": "La modulation transporte un signal basse fréquence sur une porteuse haute fréquence pour la transmission."
    },
    {
     "t": "ul",
     "items": [
      "Modulation d'amplitude (AM) : l'amplitude de la porteuse varie avec le signal.",
      "Modulation de fréquence (FM) : la fréquence de la porteuse varie avec le signal.",
      "La démodulation extrait le signal original à la réception."
     ]
    },
    {
     "t": "html",
     "html": "<div class=\"mathblock\"><span class=\"mth\">s(t) = A(t) cos(2π f_p t)  (AM)</span></div>"
    },
    {
     "t": "figure",
     "svg": "<svg class=\"fg\" viewBox=\"0 0 480 340\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Modulation d'amplitude (AM) : la porteuse haute fréquence a une amplitude modulée par le signal basse fréquence.\"><defs><clipPath id=\"fg22-c\"><rect x=\"44\" y=\"18\" width=\"416\" height=\"290\"/></clipPath><pattern id=\"fg22-ha\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(216,167,255,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(216,167,255,.62)\" stroke-width=\"1.5\"/></pattern><pattern id=\"fg22-hb\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"rgba(127,227,176,.14)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"rgba(127,227,176,.62)\" stroke-width=\"1.5\"/></pattern></defs><line class=\"fg-grid\" x1=\"148.0\" y1=\"18\" x2=\"148.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"252.0\" y1=\"18\" x2=\"252.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"356.0\" y1=\"18\" x2=\"356.0\" y2=\"308\"/><line class=\"fg-grid\" x1=\"44\" y1=\"259.7\" x2=\"460\" y2=\"259.7\"/><line class=\"fg-grid\" x1=\"44\" y1=\"211.3\" x2=\"460\" y2=\"211.3\"/><line class=\"fg-grid\" x1=\"44\" y1=\"163.0\" x2=\"460\" y2=\"163.0\"/><line class=\"fg-grid\" x1=\"44\" y1=\"114.7\" x2=\"460\" y2=\"114.7\"/><line class=\"fg-grid\" x1=\"44\" y1=\"66.3\" x2=\"460\" y2=\"66.3\"/><line class=\"fg-ax\" x1=\"44\" y1=\"163.0\" x2=\"466\" y2=\"163.0\"/><path class=\"fg-axh\" d=\"M 470 163.0 l -7 -3.5 l 0 7 z\"/><text class=\"fg-axl\" x=\"469\" y=\"157.0\" text-anchor=\"start\">x</text><line class=\"fg-ax\" x1=\"44.0\" y1=\"308\" x2=\"44.0\" y2=\"12\"/><path class=\"fg-axh\" d=\"M 44.0 8 l -3.5 7 l 7 0 z\"/><text class=\"fg-axl\" x=\"51.0\" y=\"20\" text-anchor=\"start\">y</text><line class=\"fg-ax\" x1=\"44.0\" y1=\"160.0\" x2=\"44.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"44.0\" y=\"177.5\" text-anchor=\"middle\">0</text><line class=\"fg-ax\" x1=\"148.0\" y1=\"160.0\" x2=\"148.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"148.0\" y=\"177.5\" text-anchor=\"middle\">0,5</text><line class=\"fg-ax\" x1=\"252.0\" y1=\"160.0\" x2=\"252.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"252.0\" y=\"177.5\" text-anchor=\"middle\">1</text><line class=\"fg-ax\" x1=\"356.0\" y1=\"160.0\" x2=\"356.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"356.0\" y=\"177.5\" text-anchor=\"middle\">1,5</text><line class=\"fg-ax\" x1=\"460.0\" y1=\"160.0\" x2=\"460.0\" y2=\"166.0\"/><text class=\"fg-tick\" x=\"460.0\" y=\"177.5\" text-anchor=\"middle\">2</text><text class=\"fg-tick\" x=\"38.0\" y=\"312.0\" text-anchor=\"end\">−1,5</text><text class=\"fg-tick\" x=\"38.0\" y=\"263.7\" text-anchor=\"end\">−1</text><text class=\"fg-tick\" x=\"38.0\" y=\"215.3\" text-anchor=\"end\">−0,5</text><text class=\"fg-tick\" x=\"38.0\" y=\"167.0\" text-anchor=\"end\">0</text><text class=\"fg-tick\" x=\"38.0\" y=\"118.7\" text-anchor=\"end\">0,5</text><text class=\"fg-tick\" x=\"38.0\" y=\"70.3\" text-anchor=\"end\">1</text><text class=\"fg-tick\" x=\"38.0\" y=\"22.0\" text-anchor=\"end\">1,5</text><path class=\"fg-ca\" d=\"M 44.0 8.3 L 45.0 12.8 L 46.0 25.8 L 47.0 46.7 L 48.0 74.2 L 49.0 106.7 L 49.9 142.4 L 50.9 179.0 L 51.9 214.6 L 52.9 247.1 L 53.9 274.5 L 54.9 295.4 L 55.9 308.5 L 56.9 313.3 L 57.9 309.4 L 58.9 297.2 L 59.8 277.4 L 60.8 251.4 L 61.8 220.6 L 62.8 186.8 L 63.8 152.2 L 64.8 118.6 L 65.8 88.1 L 66.8 62.2 L 67.8 42.5 L 68.8 30.0 L 69.8 25.3 L 70.7 28.4 L 71.7 39.2 L 72.7 56.9 L 73.7 80.2 L 74.7 107.7 L 75.7 137.9 L 76.7 168.8 L 77.7 198.7 L 78.7 225.8 L 79.7 248.8 L 80.6 266.3 L 81.6 277.6 L 82.6 282.0 L 83.6 279.5 L 84.6 270.5 L 85.6 255.7 L 86.6 236.0 L 87.6 212.8 L 88.6 187.4 L 89.6 161.4 L 90.6 136.3 L 91.5 113.5 L 92.5 94.3 L 93.5 79.5 L 94.5 70.1 L 95.5 66.2 L 96.5 67.9 L 97.5 74.9 L 98.5 86.7 L 99.5 102.4 L 100.5 120.9 L 101.4 141.1 L 102.4 161.7 L 103.4 181.6 L 104.4 199.7 L 105.4 215.0 L 106.4 226.7 L 107.4 234.3 L 108.4 237.6 L 109.4 236.6 L 110.4 231.4 L 111.4 222.6 L 112.3 210.8 L 113.3 196.8 L 114.3 181.6 L 115.3 165.9 L 116.3 150.8 L 117.3 137.0 L 118.3 125.3 L 119.3 116.2 L 120.3 110.1 L 121.3 107.3 L 122.2 107.8 L 123.2 111.3 L 124.2 117.5 L 125.2 126.1 L 126.2 136.3 L 127.2 147.6 L 128.2 159.4 L 129.2 170.8 L 130.2 181.4 L 131.2 190.6 L 132.2 197.9 L 133.1 203.0 L 134.1 205.7 L 135.1 206.0 L 136.1 203.8 L 137.1 199.5 L 138.1 193.2 L 139.1 185.5 L 140.1 176.6 L 141.1 167.2 L 142.1 157.7 L 143.0 148.6 L 144.0 140.5 L 145.0 133.7 L 146.0 128.6 L 147.0 125.4 L 148.0 124.3 L 149.0 125.4 L 150.0 128.6 L 151.0 133.7 L 152.0 140.5 L 153.0 148.6 L 153.9 157.7 L 154.9 167.2 L 155.9 176.6 L 156.9 185.5 L 157.9 193.2 L 158.9 199.5 L 159.9 203.8 L 160.9 206.0 L 161.9 205.7 L 162.9 203.0 L 163.8 197.9 L 164.8 190.6 L 165.8 181.4 L 166.8 170.8 L 167.8 159.4 L 168.8 147.6 L 169.8 136.3 L 170.8 126.1 L 171.8 117.5 L 172.8 111.3 L 173.8 107.8 L 174.7 107.3 L 175.7 110.1 L 176.7 116.2 L 177.7 125.3 L 178.7 137.0 L 179.7 150.8 L 180.7 165.9 L 181.7 181.6 L 182.7 196.8 L 183.7 210.8 L 184.6 222.6 L 185.6 231.4 L 186.6 236.6 L 187.6 237.6 L 188.6 234.3 L 189.6 226.7 L 190.6 215.0 L 191.6 199.7 L 192.6 181.6 L 193.6 161.7 L 194.6 141.1 L 195.5 120.9 L 196.5 102.4 L 197.5 86.7 L 198.5 74.9 L 199.5 67.9 L 200.5 66.2 L 201.5 70.1 L 202.5 79.5 L 203.5 94.3 L 204.5 113.5 L 205.4 136.3 L 206.4 161.4 L 207.4 187.4 L 208.4 212.8 L 209.4 236.0 L 210.4 255.7 L 211.4 270.5 L 212.4 279.5 L 213.4 282.0 L 214.4 277.6 L 215.4 266.3 L 216.3 248.8 L 217.3 225.8 L 218.3 198.7 L 219.3 168.8 L 220.3 137.9 L 221.3 107.7 L 222.3 80.2 L 223.3 56.9 L 224.3 39.2 L 225.3 28.4 L 226.2 25.3 L 227.2 30.0 L 228.2 42.5 L 229.2 62.2 L 230.2 88.1 L 231.2 118.6 L 232.2 152.2 L 233.2 186.8 L 234.2 220.6 L 235.2 251.4 L 236.2 277.4 L 237.1 297.2 L 238.1 309.4 L 239.1 313.3 L 240.1 308.5 L 241.1 295.4 L 242.1 274.5 L 243.1 247.1 L 244.1 214.6 L 245.1 179.0 L 246.1 142.4 L 247.0 106.7 L 248.0 74.2 L 249.0 46.7 L 250.0 25.8 L 251.0 12.8 L 252.0 8.3 L 253.0 12.8 L 254.0 25.8 L 255.0 46.7 L 256.0 74.2 L 257.0 106.7 L 257.9 142.4 L 258.9 179.0 L 259.9 214.6 L 260.9 247.1 L 261.9 274.5 L 262.9 295.4 L 263.9 308.5 L 264.9 313.3 L 265.9 309.4 L 266.9 297.2 L 267.8 277.4 L 268.8 251.4 L 269.8 220.6 L 270.8 186.8 L 271.8 152.2 L 272.8 118.6 L 273.8 88.1 L 274.8 62.2 L 275.8 42.5 L 276.8 30.0 L 277.8 25.3 L 278.7 28.4 L 279.7 39.2 L 280.7 56.9 L 281.7 80.2 L 282.7 107.7 L 283.7 137.9 L 284.7 168.8 L 285.7 198.7 L 286.7 225.8 L 287.7 248.8 L 288.6 266.3 L 289.6 277.6 L 290.6 282.0 L 291.6 279.5 L 292.6 270.5 L 293.6 255.7 L 294.6 236.0 L 295.6 212.8 L 296.6 187.4 L 297.6 161.4 L 298.6 136.3 L 299.5 113.5 L 300.5 94.3 L 301.5 79.5 L 302.5 70.1 L 303.5 66.2 L 304.5 67.9 L 305.5 74.9 L 306.5 86.7 L 307.5 102.4 L 308.5 120.9 L 309.4 141.1 L 310.4 161.7 L 311.4 181.6 L 312.4 199.7 L 313.4 215.0 L 314.4 226.7 L 315.4 234.3 L 316.4 237.6 L 317.4 236.6 L 318.4 231.4 L 319.4 222.6 L 320.3 210.8 L 321.3 196.8 L 322.3 181.6 L 323.3 165.9 L 324.3 150.8 L 325.3 137.0 L 326.3 125.3 L 327.3 116.2 L 328.3 110.1 L 329.3 107.3 L 330.2 107.8 L 331.2 111.3 L 332.2 117.5 L 333.2 126.1 L 334.2 136.3 L 335.2 147.6 L 336.2 159.4 L 337.2 170.8 L 338.2 181.4 L 339.2 190.6 L 340.2 197.9 L 341.1 203.0 L 342.1 205.7 L 343.1 206.0 L 344.1 203.8 L 345.1 199.5 L 346.1 193.2 L 347.1 185.5 L 348.1 176.6 L 349.1 167.2 L 350.1 157.7 L 351.0 148.6 L 352.0 140.5 L 353.0 133.7 L 354.0 128.6 L 355.0 125.4 L 356.0 124.3 L 357.0 125.4 L 358.0 128.6 L 359.0 133.7 L 360.0 140.5 L 361.0 148.6 L 361.9 157.7 L 362.9 167.2 L 363.9 176.6 L 364.9 185.5 L 365.9 193.2 L 366.9 199.5 L 367.9 203.8 L 368.9 206.0 L 369.9 205.7 L 370.9 203.0 L 371.8 197.9 L 372.8 190.6 L 373.8 181.4 L 374.8 170.8 L 375.8 159.4 L 376.8 147.6 L 377.8 136.3 L 378.8 126.1 L 379.8 117.5 L 380.8 111.3 L 381.8 107.8 L 382.7 107.3 L 383.7 110.1 L 384.7 116.2 L 385.7 125.3 L 386.7 137.0 L 387.7 150.8 L 388.7 165.9 L 389.7 181.6 L 390.7 196.8 L 391.7 210.8 L 392.6 222.6 L 393.6 231.4 L 394.6 236.6 L 395.6 237.6 L 396.6 234.3 L 397.6 226.7 L 398.6 215.0 L 399.6 199.7 L 400.6 181.6 L 401.6 161.7 L 402.6 141.1 L 403.5 120.9 L 404.5 102.4 L 405.5 86.7 L 406.5 74.9 L 407.5 67.9 L 408.5 66.2 L 409.5 70.1 L 410.5 79.5 L 411.5 94.3 L 412.5 113.5 L 413.4 136.3 L 414.4 161.4 L 415.4 187.4 L 416.4 212.8 L 417.4 236.0 L 418.4 255.7 L 419.4 270.5 L 420.4 279.5 L 421.4 282.0 L 422.4 277.6 L 423.4 266.3 L 424.3 248.8 L 425.3 225.8 L 426.3 198.7 L 427.3 168.8 L 428.3 137.9 L 429.3 107.7 L 430.3 80.2 L 431.3 56.9 L 432.3 39.2 L 433.3 28.4 L 434.2 25.3 L 435.2 30.0 L 436.2 42.5 L 437.2 62.2 L 438.2 88.1 L 439.2 118.6 L 440.2 152.2 L 441.2 186.8 L 442.2 220.6 L 443.2 251.4 L 444.2 277.4 L 445.1 297.2 L 446.1 309.4 L 447.1 313.3 L 448.1 308.5 L 449.1 295.4 L 450.1 274.5 L 451.1 247.1 L 452.1 214.6 L 453.1 179.0 L 454.1 142.4 L 455.0 106.7 L 456.0 74.2 L 457.0 46.7 L 458.0 25.8 L 459.0 12.8 L 460.0 8.3\" clip-path=\"url(#fg22-c)\"/></svg>",
     "caption": "Modulation d'amplitude (AM) : la porteuse haute fréquence a une amplitude modulée par le signal basse fréquence."
    },
    {
     "t": "h",
     "html": "8. Méthode pour un exercice type BAC"
    },
    {
     "t": "ol",
     "items": [
      "Identifier les éléments de la chaîne.",
      "Calculer l'atténuation totale du canal.",
      "Calculer le gain des amplificateurs.",
      "Faire le bilan global et conclure."
     ]
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Pour un exercice type BAC : calcule l'atténuation, le gain, le bilan. N'oublie pas de justifier le choix du canal.",
     "title": "Le conseil BAC"
    }
   ],
   "exercises": [
    {
     "title": "Atténuation",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Un câble a une atténuation de 2 dB/km. Calculer l'atténuation sur 5 km."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "A = 2 × 5 = 10 dB."
       }
      ]
     },
     "id": "14-ex1"
    },
    {
     "title": "Gain d'un amplificateur",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Un amplificateur a V<sub>in</sub> = 0,1 V et V<sub>out</sub> = 5 V. Calculer son gain en dB."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "G = 20 log₁₀(5/0,1) = 20 log₁₀(50) = 20 × 1,699 = 33,98 dB."
       }
      ]
     },
     "id": "14-ex2"
    },
    {
     "title": "Bilan de chaîne",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Une chaîne a une atténuation de 20 dB et un amplificateur de gain 25 dB. Calculer le bilan."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "Bilan = 25 − 20 = 5 dB. Le signal arrive avec une marge de 5 dB."
       }
      ]
     },
     "id": "14-ex3"
    },
    {
     "title": "Nombre de répéteurs",
     "level": "Difficile",
     "statement": [
      {
       "t": "p",
       "html": "Un câble de 100 km a une atténuation de 0,5 dB/km. Chaque répéteur a un gain de 20 dB. Combien faut-il de répéteurs pour un bilan ≥ 0 ?"
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "Atténuation totale = 0,5 × 100 = 50 dB. Nombre de répéteurs = 50/20 = 2,5 ⇒ 3 répéteurs (gain total 60 dB, bilan +10 dB)."
       }
      ]
     },
     "id": "14-ex4"
    }
   ],
   "quiz": [
    {
     "q": "L'atténuation d'un signal se mesure en :",
     "options": [
      "volts",
      "watts",
      "décibels (dB)",
      "hertz"
     ],
     "a": 2,
     "why": "L'atténuation s'exprime en dB."
    },
    {
     "q": "Une fibre optique a pour avantage :",
     "options": [
      "faible coût",
      "grande bande passante",
      "fragilité",
      "sensibilité aux parasites"
     ],
     "a": 1,
     "why": "Grande bande passante et faible atténuation."
    },
    {
     "q": "Le bilan d'une chaîne de transmission est :",
     "options": [
      "la somme des gains et atténuations",
      "le produit des gains",
      "la différence des fréquences",
      "le rapport des puissances"
     ],
     "a": 0,
     "why": "Bilan (dB) = Σ gains − Σ atténuations."
    },
    {
     "q": "Un répéteur sert à :",
     "options": [
      "atténuer le signal",
      "amplifier le signal",
      "moduler le signal",
      "filtrer le signal"
     ],
     "a": 1,
     "why": "Le répéteur restaure l'amplitude du signal."
    },
    {
     "q": "L'atténuation dépend de :",
     "options": [
      "la fréquence",
      "l'amplitude",
      "la phase",
      "rien"
     ],
     "a": 0,
     "why": "Plus la fréquence est élevée, plus l'atténuation est forte."
    }
   ],
   "bac": [
    {
     "title": "Transmission d'un signal (écrit)",
     "points": "6 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice d'entraînement rédigé pour ce site, au format de l'épreuve écrite Sciences physiques (section SI).</i>"
      },
      {
       "t": "p",
       "html": "On étudie la transmission d'un signal par un câble de 50 km (atténuation 0,4 dB/km) avec un amplificateur de gain 15 dB."
      },
      {
       "t": "ol",
       "items": [
        "Calculer l'atténuation totale du câble. (1,5 pt)",
        "Calculer le gain de l'amplificateur en dB. (1,5 pt)",
        "Faire le bilan global. (1,5 pt)",
        "Conclure sur la qualité de la transmission. (1,5 pt)"
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "1) Atténuation totale"
      },
      {
       "t": "p",
       "html": "A = 0,4 × 50 = 20 dB."
      },
      {
       "t": "h3",
       "html": "2) Gain"
      },
      {
       "t": "p",
       "html": "G = 15 dB (donné)."
      },
      {
       "t": "h3",
       "html": "3) Bilan"
      },
      {
       "t": "p",
       "html": "Bilan = 15 − 20 = −5 dB."
      },
      {
       "t": "h3",
       "html": "4) Conclusion"
      },
      {
       "t": "p",
       "html": "Le bilan est négatif : le signal est trop atténué. Il faut ajouter un répéteur."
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
         "1) Atténuation",
         "1,5 pt"
        ],
        [
         "2) Gain",
         "1,5 pt"
        ],
        [
         "3) Bilan",
         "1,5 pt"
        ],
        [
         "4) Conclusion",
         "1,5 pt"
        ]
       ]
      }
     ]
    },
    {
     "title": "Exercice pratique — Mesure de l'atténuation (pratique)",
     "points": "4 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice pratique : manipulation de laboratoire.</i>"
      },
      {
       "t": "p",
       "html": "On dispose d'un câble, d'un générateur et d'un oscilloscope."
      },
      {
       "t": "ol",
       "items": [
        "Mesurer l'amplitude du signal à l'entrée et à la sortie du câble.",
        "Calculer l'atténuation en dB.",
        "Comparer avec la valeur donnée par le fabricant."
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "Correction"
      },
      {
       "t": "p",
       "html": "L'amplitude diminue le long du câble."
      },
      {
       "t": "p",
       "html": "L'atténuation calculée est cohérente avec la valeur du fabricant."
      },
      {
       "t": "p",
       "html": "L'atténuation augmente avec la longueur et la fréquence."
      }
     ]
    }
   ],
   "id": "14"
  }
 ]
};
