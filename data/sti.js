/* Données du site — matière : Systèmes et technologies de l'information. Généré par tools/build_data.py à partir de tools/src/sti/.
   Contenu rédigé pour BAC Info. Pour modifier : édite les sources puis relance le script. */
window.BAC = window.BAC || {};
window.BAC.subjects = window.BAC.subjects || {};
window.BAC.subjects["sti"] = {
 "name": "Systèmes et technologies de l'information",
 "nameAr": "أنظمة وتكنولوجيات الإعلام",
 "short": "STI",
 "lang": "fr",
 "glyph": "⚙",
 "coeffs": [
  [
   "Écrit",
   1.8
  ],
  [
   "Pratique",
   1.2
  ]
 ],
 "description": "Le programme officiel de systèmes et technologies de l'information de 4e année Sciences de l'informatique : bases de données relationnelles et SQL, HTML5, CSS3, JavaScript, PHP, sites web dynamiques, réseaux et systèmes. Chaque chapitre contient un résumé, un cours, des exercices corrigés, un quiz et un exercice type BAC.",
 "id": "sti",
 "chapters": [
  {
   "num": 1,
   "title": "Bases de données relationnelles",
   "subtitle": "Notions de base de données et de SGBD, structure relationnelle, contraintes d'intégrité, représentation graphique et textuelle, langage SQL (DDL et DML), interrogation et jointures.",
   "tags": [
    "base de données",
    "SGBD",
    "relation",
    "clé primaire",
    "clé étrangère",
    "contraintes",
    "SQL",
    "DDL",
    "DML",
    "SELECT",
    "jointure",
    "sous-requête"
   ],
   "summary": [
    {
     "t": "note",
     "kind": "info",
     "html": "<b>Base de données (BD)</b> : ensemble structuré et partagé de données, stocké sur un support permanent et consultable par plusieurs utilisateurs.",
     "title": "Définition"
    },
    {
     "t": "p",
     "html": "Une <b>base de données</b> centralise les informations d'une organisation (élèves, produits, commandes) pour éviter la duplication et garantir la cohérence. Un <b>SGBD</b> (système de gestion de base de données) est le logiciel qui crée, gère et interroge la BD : MySQL, PostgreSQL, Oracle, SQLite."
    },
    {
     "t": "ul",
     "items": [
      "<b>Donnée</b> : fait élémentaire (un nom, un prix, une date).",
      "<b>Information</b> : donnée mise en contexte (« le prix du produit A01 est 15.5 DT »).",
      "<b>Relation (table)</b> : ensemble de <b>n-uplets</b> (enregistrements) décrits par des <b>attributs</b> (colonnes).",
      "<b>Clé primaire (PK)</b> : attribut (ou groupe d'attributs) qui identifie de façon unique chaque enregistrement.",
      "<b>Clé étrangère (FK)</b> : attribut d'une relation qui fait référence à la clé primaire d'une autre relation.",
      "<b>Contrainte d'intégrité</b> : règle que les données doivent respecter (unicité, domaine, référence)."
     ]
    },
    {
     "t": "table",
     "head": [
      "Terme algorithmique / courant",
      "Terme relationnel",
      "Terme fichier"
     ],
     "rows": [
      [
       "table",
       "relation",
       "fichier"
      ],
      [
       "ligne",
       "n-uplet (tuple)",
       "enregistrement"
      ],
      [
       "colonne",
       "attribut",
       "champ"
      ],
      [
       "clé primaire",
       "PK",
       "identifiant"
      ]
     ]
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac STI, on demande souvent de <b>convertir</b> un schéma graphique en schéma textuel et inversement, de <b>corriger</b> un schéma erroné et d'écrire des <b>requêtes SQL</b>. Maîtrise la convention : clé primaire soulignée, clé étrangère suivie de <code>#</code>.",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "h",
     "html": "1. Qu'est-ce qu'une base de données ?"
    },
    {
     "t": "p",
     "html": "Une <b>base de données</b> est un ensemble structuré de données, stocké sur un support permanent, partagé par plusieurs utilisateurs et applications. Elle remplace les fichiers dispersés par une source unique de vérité."
    },
    {
     "t": "p",
     "html": "Un <b>SGBD</b> (système de gestion de base de données) est le logiciel qui gère la BD. Il offre : la définition de la structure (DDL), la manipulation des données (DML), la sécurité, la concurrence, la sauvegarde et la restauration."
    },
    {
     "t": "ul",
     "items": [
      "<b>BD relationnelle (BDR)</b> : les données sont organisées en <b>relations</b> (tables). C'est le modèle le plus utilisé (MySQL, PostgreSQL, Oracle, SQLite).",
      "<b>BD non relationnelle (NoSQL)</b> : documents, clé-valeur, graphes. Hors programme."
     ]
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Architecture client-serveur : le client envoie une requête SQL, le serveur (SGBD) renvoie le résultat.<figcaption><svg viewBox=\"0 0 480 220\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Architecture client-serveur\"><rect x=\"20\" y=\"70\" width=\"120\" height=\"80\" rx=\"12\" fill=\"rgba(216,167,255,.12)\" stroke=\"#d8a7ff\" stroke-width=\"1.5\"/><text x=\"80\" y=\"105\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"13\" font-weight=\"700\">Client</text><text x=\"80\" y=\"125\" text-anchor=\"middle\" fill=\"#a99cc8\" font-size=\"11\">navigateur / app</text><rect x=\"340\" y=\"70\" width=\"120\" height=\"80\" rx=\"12\" fill=\"rgba(127,227,176,.12)\" stroke=\"#7fe3b0\" stroke-width=\"1.5\"/><text x=\"400\" y=\"105\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"13\" font-weight=\"700\">Serveur</text><text x=\"400\" y=\"125\" text-anchor=\"middle\" fill=\"#a99cc8\" font-size=\"11\">SGBD + données</text><line x1=\"140\" y1=\"100\" x2=\"340\" y2=\"100\" stroke=\"#d8a7ff\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\"/><polygon points=\"332,95 340,100 332,105\" fill=\"#d8a7ff\"/><text x=\"240\" y=\"92\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"11\">requête SQL</text><line x1=\"340\" y1=\"120\" x2=\"140\" y2=\"120\" stroke=\"#7fe3b0\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\"/><polygon points=\"148,115 140,120 148,125\" fill=\"#7fe3b0\"/><text x=\"240\" y=\"138\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"11\">résultat</text><text x=\"240\" y=\"195\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Réseau (LAN / Internet)</text></svg></figcaption></figure>"
    },
    {
     "t": "h",
     "html": "2. Le modèle relationnel"
    },
    {
     "t": "p",
     "html": "Dans le modèle relationnel, une <b>relation</b> est un tableau à deux dimensions : les <b>colonnes</b> sont les attributs (propriétés), les <b>lignes</b> sont les n-uplets (occurrences). Toutes les valeurs d'une colonne sont du même type."
    },
    {
     "t": "p",
     "html": "Chaque relation a une <b>clé primaire</b> (PK) : un attribut (ou un groupe minimal d'attributs) qui identifie de façon unique chaque ligne. Une <b>clé étrangère</b> (FK) est un attribut d'une relation qui référence la clé primaire d'une autre relation."
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Structure d'une relation PRODUIT : la colonne code est la clé primaire.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Structure d'une relation (table)\"><rect x=\"40\" y=\"40\" width=\"400\" height=\"130\" rx=\"8\" fill=\"rgba(255,255,255,.03)\" stroke=\"#a99cc8\" stroke-width=\"1\"/><rect x=\"40\" y=\"40\" width=\"400\" height=\"32\" rx=\"8\" fill=\"rgba(216,167,255,.18)\" stroke=\"#d8a7ff\" stroke-width=\"1.5\"/><text x=\"100\" y=\"61\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">code (PK)</text><text x=\"220\" y=\"61\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">designation</text><text x=\"340\" y=\"61\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">prix</text><text x=\"40\" y=\"28\" fill=\"#cfc3ea\" font-size=\"12\" font-weight=\"700\">PRODUIT</text><line x1=\"160\" y1=\"40\" x2=\"160\" y2=\"170\" stroke=\"#a99cc8\" stroke-width=\"1\"/><line x1=\"280\" y1=\"40\" x2=\"280\" y2=\"170\" stroke=\"#a99cc8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"72\" x2=\"440\" y2=\"72\" stroke=\"#a99cc8\" stroke-width=\"1\"/><text x=\"100\" y=\"95\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\">A01</text><text x=\"220\" y=\"95\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\">Souris</text><text x=\"340\" y=\"95\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\">15.5</text><line x1=\"40\" y1=\"102\" x2=\"440\" y2=\"102\" stroke=\"#a99cc8\" stroke-width=\"1\"/><text x=\"100\" y=\"125\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\">A02</text><text x=\"220\" y=\"125\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\">Clavier</text><text x=\"340\" y=\"125\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\">45.0</text><line x1=\"40\" y1=\"132\" x2=\"440\" y2=\"132\" stroke=\"#a99cc8\" stroke-width=\"1\"/><text x=\"100\" y=\"155\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\">A03</text><text x=\"220\" y=\"155\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\">Écran</text><text x=\"340\" y=\"155\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\">320.0</text><text x=\"240\" y=\"190\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Relation = tableau de n-uplets (enregistrements). La colonne code est la clé primaire.</text></svg></figcaption></figure>"
    },
    {
     "t": "table",
     "head": [
      "Notion",
      "Définition",
      "Exemple"
     ],
     "rows": [
      [
       "Relation",
       "tableau de n-uplets",
       "PRODUIT (code, designation, prix)"
      ],
      [
       "Attribut",
       "colonne de la relation",
       "code, designation, prix"
      ],
      [
       "N-uplet",
       "ligne de la relation",
       "(A01, Souris, 15.5)"
      ],
      [
       "Domaine",
       "ensemble des valeurs possibles d'un attribut",
       "prix ∈ réels ≥ 0"
      ],
      [
       "Clé primaire (PK)",
       "identifiant unique de la ligne",
       "code"
      ],
      [
       "Clé étrangère (FK)",
       "référence à la PK d'une autre relation",
       "code_produit dans COMMANDE"
      ]
     ]
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Relation 1,N entre PRODUIT et COMMANDE : un produit peut figurer dans plusieurs commandes.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Relation entre PRODUIT et COMMANDE\"><rect x=\"20\" y=\"30\" width=\"180\" height=\"60\" rx=\"8\" fill=\"rgba(216,167,255,.12)\" stroke=\"#d8a7ff\" stroke-width=\"1.5\"/><text x=\"110\" y=\"55\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"13\" font-weight=\"700\">PRODUIT</text><text x=\"110\" y=\"75\" text-anchor=\"middle\" fill=\"#a99cc8\" font-size=\"11\">code (PK), designation, prix</text><rect x=\"280\" y=\"110\" width=\"180\" height=\"60\" rx=\"8\" fill=\"rgba(127,227,176,.12)\" stroke=\"#7fe3b0\" stroke-width=\"1.5\"/><text x=\"370\" y=\"135\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"13\" font-weight=\"700\">COMMANDE</text><text x=\"370\" y=\"155\" text-anchor=\"middle\" fill=\"#a99cc8\" font-size=\"11\">id (PK), code_produit (FK), qte</text><line x1=\"110\" y1=\"90\" x2=\"370\" y2=\"110\" stroke=\"#ffd37f\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><text x=\"240\" y=\"88\" text-anchor=\"middle\" fill=\"#ffe0a6\" font-size=\"11\">1,N</text></svg></figcaption></figure>"
    },
    {
     "t": "h",
     "html": "3. Les contraintes d'intégrité"
    },
    {
     "t": "p",
     "html": "Les contraintes garantissent la cohérence des données. Trois types sont au programme :"
    },
    {
     "t": "ul",
     "items": [
      "<b>Contrainte de table</b> : unicité de la clé primaire, non-nullité des attributs obligatoires, unicité d'un attribut (UNIQUE).",
      "<b>Contrainte de domaine</b> : type et plage de valeurs d'un attribut (CHECK, NOT NULL, DEFAULT).",
      "<b>Contrainte d'intégrité référentielle</b> : une clé étrangère doit référencer une clé primaire existante (FOREIGN KEY ... REFERENCES)."
     ]
    },
    {
     "t": "table",
     "head": [
      "Contrainte SQL",
      "Rôle",
      "Exemple"
     ],
     "rows": [
      [
       "PRIMARY KEY",
       "clé primaire (unique, non nulle)",
       "code VARCHAR(5) PRIMARY KEY"
      ],
      [
       "NOT NULL",
       "valeur obligatoire",
       "designation VARCHAR(50) NOT NULL"
      ],
      [
       "UNIQUE",
       "unicité",
       "email VARCHAR(100) UNIQUE"
      ],
      [
       "CHECK",
       "condition sur la valeur",
       "prix DECIMAL CHECK (prix >= 0)"
      ],
      [
       "DEFAULT",
       "valeur par défaut",
       "qte INT DEFAULT 0"
      ],
      [
       "FOREIGN KEY",
       "référence à une autre table",
       "FOREIGN KEY (code_produit) REFERENCES PRODUIT(code)"
      ]
     ]
    },
    {
     "t": "note",
     "kind": "warn",
     "html": "Une contrainte référentielle interdit de supprimer un produit qui est encore référencé par une commande, sauf si on précise ON DELETE CASCADE ou ON DELETE SET NULL.",
     "title": "Attention"
    },
    {
     "t": "h",
     "html": "4. Représentation graphique et textuelle"
    },
    {
     "t": "p",
     "html": "On représente une BDR par un <b>schéma</b>. Deux formes sont utilisées :"
    },
    {
     "t": "ul",
     "items": [
      "<b>Représentation graphique</b> : chaque relation est un rectangle avec ses attributs ; la PK est soulignée, la FK est suivie de <code>#</code>.",
      "<b>Représentation textuelle</b> : <code>RELATION(attribut1, attribut2, ...)</code>, avec la PK soulignée et la FK suivie de <code>#</code>."
     ]
    },
    {
     "t": "table",
     "head": [
      "Relation",
      "Représentation textuelle",
      "Représentation graphique (résumé)"
     ],
     "rows": [
      [
       "PRODUIT",
       "PRODUIT(<u>code</u>, designation, prix)",
       "rectangle PRODUIT : code souligné"
      ],
      [
       "COMMANDE",
       "COMMANDE(<u>id</u>, code_produit#, date, qte)",
       "rectangle COMMANDE : id souligné, code_produit#"
      ]
     ]
    },
    {
     "t": "p",
     "html": "Conversion graphique ↔ textuelle : on liste les attributs de chaque rectangle, on souligne la PK et on marque la FK avec <code>#</code>. Pour corriger un schéma erroné, on vérifie : PK présente et unique, FK qui référence bien une PK existante, respect des contraintes."
    },
    {
     "t": "note",
     "kind": "info",
     "html": "Exemple de correction : si COMMANDE contient <code>code_produit</code> sans <code>#</code> et sans REFERENCES, on ajoute la contrainte référentielle vers PRODUIT(code).",
     "title": "Correction d'un schéma"
    },
    {
     "t": "h",
     "html": "5. Le langage SQL : définition des données (DDL)"
    },
    {
     "t": "p",
     "html": "Le DDL (Data Definition Language) crée et modifie la structure de la BD : CREATE, ALTER, DROP."
    },
    {
     "t": "pre",
     "code": "CREATE DATABASE boutique;\nUSE boutique;\n\nCREATE TABLE PRODUIT (\n    code VARCHAR(5) PRIMARY KEY,\n    designation VARCHAR(50) NOT NULL,\n    prix DECIMAL(8,2) CHECK (prix >= 0)\n);\n\nCREATE TABLE COMMANDE (\n    id INT PRIMARY KEY,\n    code_produit VARCHAR(5),\n    date_cmd DATE NOT NULL,\n    qte INT CHECK (qte > 0),\n    FOREIGN KEY (code_produit) REFERENCES PRODUIT(code)\n        ON UPDATE CASCADE ON DELETE RESTRICT\n);",
     "label": "SQL — DDL"
    },
    {
     "t": "pre",
     "code": "ALTER TABLE PRODUIT ADD stock INT DEFAULT 0;\nALTER TABLE PRODUIT MODIFY prix DECIMAL(10,2);\nALTER TABLE COMMANDE DROP COLUMN date_cmd;\n\nDROP TABLE COMMANDE;\nDROP DATABASE boutique;",
     "label": "SQL — ALTER / DROP"
    },
    {
     "t": "table",
     "head": [
      "Instruction",
      "Rôle"
     ],
     "rows": [
      [
       "CREATE DATABASE",
       "crée une base de données"
      ],
      [
       "CREATE TABLE",
       "crée une table avec ses colonnes et contraintes"
      ],
      [
       "ALTER TABLE ... ADD",
       "ajoute une colonne"
      ],
      [
       "ALTER TABLE ... MODIFY",
       "modifie le type d'une colonne"
      ],
      [
       "ALTER TABLE ... DROP COLUMN",
       "supprime une colonne"
      ],
      [
       "DROP TABLE",
       "supprime une table"
      ],
      [
       "DROP DATABASE",
       "supprime une base de données"
      ]
     ]
    },
    {
     "t": "h",
     "html": "6. Le langage SQL : manipulation des données (DML)"
    },
    {
     "t": "p",
     "html": "Le DML (Data Manipulation Language) gère les données : INSERT, UPDATE, DELETE."
    },
    {
     "t": "pre",
     "code": "INSERT INTO PRODUIT (code, designation, prix) VALUES ('A01', 'Souris', 15.5);\nINSERT INTO PRODUIT VALUES ('A02', 'Clavier', 45.0);\n\nINSERT INTO COMMANDE (id, code_produit, date_cmd, qte)\nVALUES (1, 'A01', '2026-03-12', 3);\n\n-- mise à jour\nUPDATE PRODUIT SET prix = prix * 1.1 WHERE code = 'A01';\n\n-- suppression\nDELETE FROM COMMANDE WHERE id = 1;\nDELETE FROM PRODUIT WHERE code = 'A02';",
     "label": "SQL — DML"
    },
    {
     "t": "note",
     "kind": "warn",
     "html": "DELETE FROM PRODUIT WHERE code = 'A02' échoue si une commande référence encore ce produit (contrainte référentielle RESTRICT). Il faut d'abord supprimer les commandes liées ou utiliser ON DELETE CASCADE.",
     "title": "Attention"
    },
    {
     "t": "h",
     "html": "7. Interrogation d'une base : SELECT"
    },
    {
     "t": "p",
     "html": "La requête SELECT interroge une ou plusieurs tables. Structure :"
    },
    {
     "t": "pre",
     "code": "SELECT liste_colonnes\nFROM table\n[WHERE condition]\n[GROUP BY colonne]\n[HAVING condition]\n[ORDER BY colonne [ASC|DESC]];",
     "label": "SQL — SELECT"
    },
    {
     "t": "pre",
     "code": "-- tous les produits\nSELECT * FROM PRODUIT;\n\n-- produits dont le prix dépasse 20, triés par prix décroissant\nSELECT code, designation, prix\nFROM PRODUIT\nWHERE prix > 20\nORDER BY prix DESC;\n\n-- nombre de produits et prix moyen\nSELECT COUNT(*) AS nb, AVG(prix) AS prix_moyen\nFROM PRODUIT;\n\n-- produits par tranche de prix\nSELECT code, designation,\n       CASE WHEN prix < 20 THEN 'bon marché' ELSE 'cher' END AS categorie\nFROM PRODUIT;",
     "label": "SQL — exemples SELECT"
    },
    {
     "t": "table",
     "head": [
      "Opérateur",
      "Rôle",
      "Exemple"
     ],
     "rows": [
      [
       "=",
       "<>",
       "égalité, différence",
       "WHERE code = 'A01'"
      ],
      [
       ">",
       "<",
       ">=",
       "<=",
       "comparaison",
       "WHERE prix > 20"
      ],
      [
       "AND",
       "OR",
       "NOT",
       "logique",
       "WHERE prix > 20 AND stock > 0"
      ],
      [
       "BETWEEN",
       "intervalle",
       "WHERE prix BETWEEN 10 AND 50"
      ],
      [
       "IN",
       "appartenance",
       "WHERE code IN ('A01','A02')"
      ],
      [
       "LIKE",
       "motif",
       "WHERE designation LIKE 'S%'"
      ],
      [
       "IS NULL",
       "valeur nulle",
       "WHERE date_cmd IS NULL"
      ]
     ]
    },
    {
     "t": "h",
     "html": "8. Les jointures"
    },
    {
     "t": "p",
     "html": "Une jointure combine des lignes de plusieurs tables selon une condition (souvent l'égalité d'une clé étrangère avec une clé primaire)."
    },
    {
     "t": "pre",
     "code": "-- jointure interne : produits commandés avec leur désignation\nSELECT c.id, p.designation, c.qte, p.prix, c.qte * p.prix AS total\nFROM COMMANDE c\nJOIN PRODUIT p ON c.code_produit = p.code;\n\n-- jointure externe gauche : tous les produits, même ceux sans commande\nSELECT p.code, p.designation, COUNT(c.id) AS nb_commandes\nFROM PRODUIT p\nLEFT JOIN COMMANDE c ON p.code = c.code_produit\nGROUP BY p.code, p.designation;",
     "label": "SQL — jointures"
    },
    {
     "t": "table",
     "head": [
      "Type de jointure",
      "Résultat"
     ],
     "rows": [
      [
       "INNER JOIN (JOIN)",
       "lignes qui ont une correspondance dans les deux tables"
      ],
      [
       "LEFT JOIN",
       "toutes les lignes de la table gauche, avec NULL si pas de correspondance"
      ],
      [
       "RIGHT JOIN",
       "toutes les lignes de la table droite"
      ],
      [
       "FULL JOIN",
       "toutes les lignes des deux tables"
      ]
     ]
    },
    {
     "t": "h",
     "html": "9. Les sous-requêtes"
    },
    {
     "t": "p",
     "html": "Une sous-requête est une requête imbriquée dans une autre. Au programme : sous-requêtes <b>non corrélées</b> dans la clause WHERE."
    },
    {
     "t": "pre",
     "code": "-- produits dont le prix est supérieur au prix moyen\nSELECT code, designation, prix\nFROM PRODUIT\nWHERE prix > (SELECT AVG(prix) FROM PRODUIT);\n\n-- produits jamais commandés\nSELECT code, designation\nFROM PRODUIT\nWHERE code NOT IN (SELECT code_produit FROM COMMANDE);",
     "label": "SQL — sous-requêtes"
    },
    {
     "t": "h",
     "html": "10. Exemple complet : création, insertion et interrogation"
    },
    {
     "t": "pre",
     "code": "CREATE DATABASE gestion_etudiants;\nUSE gestion_etudiants;\n\nCREATE TABLE ETUDIANT (\n    id INT PRIMARY KEY,\n    nom VARCHAR(50) NOT NULL,\n    classe VARCHAR(10) NOT NULL\n);\n\nCREATE TABLE NOTE (\n    id INT PRIMARY KEY,\n    id_etudiant INT,\n    matiere VARCHAR(30),\n    valeur DECIMAL(4,2) CHECK (valeur BETWEEN 0 AND 20),\n    FOREIGN KEY (id_etudiant) REFERENCES ETUDIANT(id)\n);\n\nINSERT INTO ETUDIANT VALUES (1, 'Amine', '3e SI');\nINSERT INTO ETUDIANT VALUES (2, 'Sara', '3e SI');\nINSERT INTO NOTE VALUES (1, 1, 'Algo', 14.5);\nINSERT INTO NOTE VALUES (2, 1, 'Maths', 12.0);\nINSERT INTO NOTE VALUES (3, 2, 'Algo', 16.0);\n\n-- moyenne par étudiant\nSELECT e.nom, AVG(n.valeur) AS moyenne\nFROM ETUDIANT e JOIN NOTE n ON e.id = n.id_etudiant\nGROUP BY e.id, e.nom\nORDER BY moyenne DESC;",
     "label": "SQL — exemple complet"
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac STI, on demande souvent : convertir un schéma graphique en textuel, corriger un schéma erroné, écrire des requêtes SQL (SELECT avec WHERE, GROUP BY, JOIN, sous-requête). Vérifie les noms de tables et de colonnes, les alias, et n'oublie pas le point-virgule final.",
     "title": "Le conseil BAC"
    }
   ],
   "exercises": [
    {
     "title": "Création d'une table avec contraintes",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Écrire les instructions SQL qui créent une base de données <code>bibliotheque</code> et une table <code>LIVRE</code> avec les colonnes : <code>isbn</code> (chaîne de 13 caractères, clé primaire), <code>titre</code> (chaîne de 100 caractères, obligatoire), <code>auteur</code> (chaîne de 60 caractères), <code>annee</code> (entier, compris entre 1450 et 2100), <code>disponible</code> (booléen, vrai par défaut)."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On utilise CREATE DATABASE puis CREATE TABLE. La clé primaire se déclare avec PRIMARY KEY. Les contraintes NOT NULL, CHECK et DEFAULT s'ajoutent à la colonne concernée."
       },
       {
        "t": "pre",
        "code": "CREATE DATABASE bibliotheque;\nUSE bibliotheque;\n\nCREATE TABLE LIVRE (\n    isbn VARCHAR(13) PRIMARY KEY,\n    titre VARCHAR(100) NOT NULL,\n    auteur VARCHAR(60),\n    annee INT CHECK (annee BETWEEN 1450 AND 2100),\n    disponible BOOLEAN DEFAULT TRUE\n);",
        "label": "SQL"
       }
      ]
     },
     "id": "01-ex1"
    },
    {
     "title": "Insertion et mise à jour",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "À partir de la table LIVRE précédente, écrire les requêtes SQL qui : (1) insèrent le livre « 978-2-07-036002-4, L'Étranger, Albert Camus, 1942 » ; (2) insèrent le livre « 978-2-07-040851-0, La Peste, Albert Camus, 1947 » ; (3) mettent le livre « L'Étranger » en non disponible ; (4) suppriment les livres publiés avant 1945."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "INSERT INTO ... VALUES (...) ajoute une ligne. UPDATE ... SET ... WHERE ... modifie. DELETE FROM ... WHERE ... supprime. On cite les colonnes dans l'ordre ou on utilise la forme courte VALUES."
       },
       {
        "t": "pre",
        "code": "INSERT INTO LIVRE (isbn, titre, auteur, annee)\nVALUES ('978-2-07-036002-4', 'L''Etranger', 'Albert Camus', 1942);\n\nINSERT INTO LIVRE (isbn, titre, auteur, annee)\nVALUES ('978-2-07-040851-0', 'La Peste', 'Albert Camus', 1947);\n\nUPDATE LIVRE SET disponible = FALSE\nWHERE titre = 'L''Etranger';\n\nDELETE FROM LIVRE WHERE annee < 1945;",
        "label": "SQL"
       }
      ]
     },
     "id": "01-ex2"
    },
    {
     "title": "Requêtes d'interrogation",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "On dispose des tables :"
      },
      {
       "t": "pre",
       "code": "ETUDIANT(id, nom, classe)\nNOTE(id, id_etudiant#, matiere, valeur)",
       "label": "Schéma"
      },
      {
       "t": "p",
       "html": "Écrire les requêtes SQL qui :"
      },
      {
       "t": "ol",
       "items": [
        "affichent le nom et la classe de tous les étudiants de la classe « 3e SI », triés par nom.",
        "affichent le nom de l'étudiant et sa note en Algo, pour les notes supérieures ou égales à 10.",
        "calculent, pour chaque étudiant, le nombre de notes et la moyenne, triées par moyenne décroissante.",
        "affichent les étudiants dont la moyenne est supérieure à la moyenne générale."
       ]
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On utilise SELECT avec WHERE, JOIN, GROUP BY, HAVING et une sous-requête pour la moyenne générale. Les alias (AS) rendent le résultat lisible."
       },
       {
        "t": "pre",
        "code": "SELECT nom, classe\nFROM ETUDIANT\nWHERE classe = '3e SI'\nORDER BY nom ASC;\n\nSELECT e.nom, n.valeur\nFROM ETUDIANT e JOIN NOTE n ON e.id = n.id_etudiant\nWHERE n.matiere = 'Algo' AND n.valeur >= 10;\n\nSELECT e.nom, COUNT(n.id) AS nb_notes, AVG(n.valeur) AS moyenne\nFROM ETUDIANT e JOIN NOTE n ON e.id = n.id_etudiant\nGROUP BY e.id, e.nom\nORDER BY moyenne DESC;\n\nSELECT e.nom\nFROM ETUDIANT e JOIN NOTE n ON e.id = n.id_etudiant\nGROUP BY e.id, e.nom\nHAVING AVG(n.valeur) > (SELECT AVG(valeur) FROM NOTE);",
        "label": "SQL"
       }
      ]
     },
     "id": "01-ex3"
    },
    {
     "title": "Correction d'un schéma",
     "level": "Difficile",
     "statement": [
      {
       "t": "p",
       "html": "Le schéma textuel suivant est erroné :"
      },
      {
       "t": "pre",
       "code": "CLIENT(<u>id</u>, nom, ville)\nCOMMANDE(<u>id</u>, id_client, date, montant)\nLIGNE(<u>id</u>, id_commande, id_produit, qte)\nPRODUIT(<u>id</u>, designation, prix)",
       "label": "Schéma erroné"
      },
      {
       "t": "p",
       "html": "Les anomalies : (1) LIGNE référence PRODUIT mais aucune contrainte n'est indiquée ; (2) COMMANDE et LIGNE n'ont pas de clé étrangère marquée ; (3) un client peut avoir plusieurs commandes mais la relation n'est pas indiquée."
      },
      {
       "t": "p",
       "html": "Travail : réécrire le schéma corrigé en représentation textuelle (PK soulignée, FK suivie de #), puis donner la représentation graphique sous forme de rectangles et flèches."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On souligne la PK de chaque relation et on ajoute # à chaque FK. On précise les contraintes référentielles. La relation CLIENT–COMMANDE est 1,N ; COMMANDE–LIGNE est 1,N ; PRODUIT–LIGNE est 1,N."
       },
       {
        "t": "pre",
        "code": "CLIENT(<u>id</u>, nom, ville)\nCOMMANDE(<u>id</u>, id_client#, date, montant)\nLIGNE(<u>id</u>, id_commande#, id_produit#, qte)\nPRODUIT(<u>id</u>, designation, prix)\n\nContraintes :\nCOMMANDE.id_client REFERENCES CLIENT(id)\nLIGNE.id_commande REFERENCES COMMANDE(id)\nLIGNE.id_produit REFERENCES PRODUIT(id)",
        "label": "Schéma corrigé"
       }
      ]
     },
     "id": "01-ex4"
    }
   ],
   "quiz": [
    {
     "q": "Qu'est-ce qu'un SGBD ?",
     "options": [
      "Un langage de programmation",
      "Un logiciel de gestion de bases de données",
      "Un type de fichier",
      "Un réseau informatique"
     ],
     "a": 1,
     "why": "Un SGBD (système de gestion de base de données) est le logiciel qui crée, gère et interroge une base de données (MySQL, PostgreSQL, Oracle, SQLite)."
    },
    {
     "q": "Dans le modèle relationnel, une <b>relation</b> est :",
     "options": [
      "Un fichier texte",
      "Un tableau à deux dimensions (lignes et colonnes)",
      "Un programme Python",
      "Un réseau"
     ],
     "a": 1,
     "why": "Une relation est un tableau : les colonnes sont les attributs, les lignes sont les n-uplets."
    },
    {
     "q": "Quelle contrainte garantit qu'une clé étrangère référence bien une clé primaire existante ?",
     "options": [
      "CHECK",
      "UNIQUE",
      "FOREIGN KEY",
      "DEFAULT"
     ],
     "a": 2,
     "why": "FOREIGN KEY ... REFERENCES assure l'intégrité référentielle : la valeur de la FK doit exister dans la PK référencée."
    },
    {
     "q": "Quelle requête SQL sélectionne les produits dont le prix est supérieur à 20, triés par prix décroissant ?",
     "options": [
      "SELECT * FROM PRODUIT WHERE prix > 20 ORDER BY prix ASC;",
      "SELECT code, designation, prix FROM PRODUIT WHERE prix > 20 ORDER BY prix DESC;",
      "SELECT code, designation, prix FROM PRODUIT WHERE prix >= 20;",
      "SELECT * FROM PRODUIT ORDER BY prix DESC;"
     ],
     "a": 1,
     "why": "On filtre avec WHERE prix > 20 et on trie avec ORDER BY prix DESC. Le SELECT liste les colonnes utiles."
    },
    {
     "q": "Dans la représentation textuelle, comment marque-t-on une clé étrangère ?",
     "options": [
      "En la soulignant",
      "En la suivant du symbole #",
      "En la mettant en majuscules",
      "En la précédant de FK"
     ],
     "a": 1,
     "why": "Convention du programme : clé primaire soulignée, clé étrangère suivie du symbole #."
    }
   ],
   "bac": [
    {
     "title": "Conception et interrogation d'une base de données (écrit)",
     "points": "5 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice d'entraînement rédigé pour ce site, au format de l'épreuve écrite STI.</i>"
      },
      {
       "t": "p",
       "html": "On veut gérer les ventes d'une boutique informatique. Un <b>produit</b> est décrit par son code, sa désignation et son prix. Une <b>commande</b> est décrite par son numéro, sa date et le client. Une commande contient plusieurs <b>lignes</b>, chaque ligne désigne un produit et une quantité."
      },
      {
       "t": "p",
       "html": "<b>Travail demandé :</b>"
      },
      {
       "t": "ol",
       "items": [
        "Donner le schéma textuel de la base (PK soulignée, FK suivie de #).",
        "Écrire les instructions SQL de création des tables avec les contraintes d'intégrité.",
        "Écrire la requête qui affiche, pour chaque commande, son numéro, sa date, la désignation des produits et le total de la ligne (quantité × prix), trié par numéro de commande.",
        "Écrire la requête qui affiche les produits jamais commandés."
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "1) Schéma textuel"
      },
      {
       "t": "pre",
       "code": "PRODUIT(<u>code</u>, designation, prix)\nCOMMANDE(<u>num</u>, date_cmd, client)\nLIGNE(<u>id</u>, num_commande#, code_produit#, qte)\n\nContraintes :\nLIGNE.num_commande REFERENCES COMMANDE(num)\nLIGNE.code_produit REFERENCES PRODUIT(code)",
       "label": "Schéma"
      },
      {
       "t": "h3",
       "html": "2) Création des tables"
      },
      {
       "t": "pre",
       "code": "CREATE TABLE PRODUIT (\n    code VARCHAR(5) PRIMARY KEY,\n    designation VARCHAR(50) NOT NULL,\n    prix DECIMAL(8,2) CHECK (prix >= 0)\n);\n\nCREATE TABLE COMMANDE (\n    num INT PRIMARY KEY,\n    date_cmd DATE NOT NULL,\n    client VARCHAR(60) NOT NULL\n);\n\nCREATE TABLE LIGNE (\n    id INT PRIMARY KEY,\n    num_commande INT,\n    code_produit VARCHAR(5),\n    qte INT CHECK (qte > 0),\n    FOREIGN KEY (num_commande) REFERENCES COMMANDE(num),\n    FOREIGN KEY (code_produit) REFERENCES PRODUIT(code)\n);",
       "label": "SQL"
      },
      {
       "t": "h3",
       "html": "3) Requête : détail des commandes"
      },
      {
       "t": "pre",
       "code": "SELECT c.num, c.date_cmd, p.designation, l.qte, p.prix, l.qte * p.prix AS total\nFROM COMMANDE c\nJOIN LIGNE l ON c.num = l.num_commande\nJOIN PRODUIT p ON l.code_produit = p.code\nORDER BY c.num;",
       "label": "SQL"
      },
      {
       "t": "h3",
       "html": "4) Produits jamais commandés"
      },
      {
       "t": "pre",
       "code": "SELECT code, designation\nFROM PRODUIT\nWHERE code NOT IN (SELECT code_produit FROM LIGNE);",
       "label": "SQL"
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
         "1) Schéma textuel correct (PK, FK, #)",
         "1 pt"
        ],
        [
         "2) CREATE TABLE avec contraintes",
         "1,5 pt"
        ],
        [
         "3) Requête avec double JOIN et tri",
         "1,5 pt"
        ],
        [
         "4) Sous-requête NOT IN",
         "1 pt"
        ]
       ]
      }
     ]
    },
    {
     "title": "Exercice pratique — Requête SQL sur une base (pratique)",
     "points": "5 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice pratique : on te demande d'écrire et de tester les requêtes SQL sur un SGBD (MySQL ou SQLite). Correction ci-dessous.</i>"
      },
      {
       "t": "p",
       "html": "Base <code>bibliotheque</code> avec les tables LIVRE(isbn, titre, auteur, annee, disponible) et EMPRUNT(id, isbn#, date_emprunt, date_retour)."
      },
      {
       "t": "p",
       "html": "<b>Travail :</b> écrire et exécuter les requêtes qui :"
      },
      {
       "t": "ol",
       "items": [
        "affichent tous les livres de l'auteur « Albert Camus », triés par année.",
        "comptent le nombre de livres disponibles.",
        "affichent les livres actuellement empruntés (date_retour IS NULL) avec leur titre et la date d'emprunt.",
        "mettent à jour la disponibilité d'un livre lors d'un emprunt (disponible = FALSE)."
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "Requêtes"
      },
      {
       "t": "pre",
       "code": "SELECT titre, annee\nFROM LIVRE\nWHERE auteur = 'Albert Camus'\nORDER BY annee;\n\nSELECT COUNT(*) AS nb_disponibles\nFROM LIVRE\nWHERE disponible = TRUE;\n\nSELECT l.titre, e.date_emprunt\nFROM EMPRUNT e JOIN LIVRE l ON e.isbn = l.isbn\nWHERE e.date_retour IS NULL;\n\nUPDATE LIVRE SET disponible = FALSE\nWHERE isbn = '978-2-07-036002-4';",
       "label": "SQL"
      },
      {
       "t": "p",
       "html": "Vérification : la première requête renvoie « L'Étranger » (1942) puis « La Peste » (1947). La mise à jour passe le livre emprunté en non disponible."
      }
     ]
    }
   ],
   "id": "01"
  },
  {
   "num": 2,
   "title": "HTML5",
   "subtitle": "Structure d'une page web, balises de texte, listes, liens, images, tableaux, formulaires, balises sémantiques et bonnes pratiques.",
   "tags": [
    "HTML5",
    "structure",
    "balises",
    "listes",
    "liens",
    "images",
    "tableaux",
    "formulaires",
    "sémantique",
    "validation"
   ],
   "summary": [
    {
     "t": "note",
     "kind": "info",
     "html": "<b>HTML</b> (HyperText Markup Language) est le langage qui décrit la <b>structure</b> d'une page web. HTML5 est la version actuelle du standard.",
     "title": "Définition"
    },
    {
     "t": "p",
     "html": "Une page HTML est un fichier texte composé de <b>balises</b> (tags) qui délimitent des éléments. Le navigateur interprète ces balises pour afficher le contenu. HTML ne gère pas la mise en forme : c'est le rôle du CSS."
    },
    {
     "t": "ul",
     "items": [
      "Structure minimale : <code>&lt;!DOCTYPE html&gt;</code>, <code>&lt;html&gt;</code>, <code>&lt;head&gt;</code> (métadonnées) et <code>&lt;body&gt;</code> (contenu visible).",
      "Balises de texte : <code>&lt;h1&gt;</code>..&lt;h6&gt;</code>, <code>&lt;p&gt;</code>, <code>&lt;strong&gt;</code>, <code>&lt;em&gt;</code>, <code>&lt;br&gt;</code>, <code>&lt;hr&gt;</code>.",
      "Listes : <code>&lt;ul&gt;</code> (non ordonnée), <code>&lt;ol&gt;</code> (ordonnée), <code>&lt;li&gt;</code> (élément).",
      "Liens : <code>&lt;a href=\"...\"&gt;</code>. Images : <code>&lt;img src=\"...\" alt=\"...\"&gt;</code>.",
      "Tableaux : <code>&lt;table&gt;</code>, <code>&lt;tr&gt;</code>, <code>&lt;th&gt;</code>, <code>&lt;td&gt;</code>, <code>&lt;caption&gt;</code>.",
      "Formulaires : <code>&lt;form&gt;</code>, <code>&lt;input&gt;</code>, <code>&lt;label&gt;</code>, <code>&lt;select&gt;</code>, <code>&lt;textarea&gt;</code>, <code>&lt;button&gt;</code>.",
      "Balises sémantiques HTML5 : <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;aside&gt;</code>, <code>&lt;footer&gt;</code>, <code>&lt;figure&gt;</code>."
     ]
    },
    {
     "t": "table",
     "head": [
      "Élément",
      "Rôle",
      "Exemple"
     ],
     "rows": [
      [
       "<code>&lt;!DOCTYPE html&gt;</code>",
       "déclare le document HTML5",
       "en première ligne"
      ],
      [
       "<code>&lt;html lang=\"fr\"&gt;</code>",
       "racine du document, langue",
       "<code>&lt;html lang=\"fr\"&gt;...&lt;/html&gt;</code>"
      ],
      [
       "<code>&lt;head&gt;</code>",
       "métadonnées (titre, charset, CSS)",
       "contient <code>&lt;title&gt;</code>, <code>&lt;meta&gt;</code>, <code>&lt;link&gt;</code>"
      ],
      [
       "<code>&lt;body&gt;</code>",
       "contenu visible de la page",
       "tout ce que l'utilisateur voit"
      ],
      [
       "<code>&lt;meta charset=\"utf-8\"&gt;</code>",
       "encodage des caractères",
       "à mettre dans le head"
      ]
     ]
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Arborescence d'une page HTML5 : html contient head et body.<figcaption><svg viewBox=\"0 0 480 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Arborescence d'une page HTML5\"><rect x=\"190\" y=\"10\" width=\"100\" height=\"30\" rx=\"8\" fill=\"rgba(216,167,255,.18)\" stroke=\"#d8a7ff\" stroke-width=\"1.5\"/><text x=\"240\" y=\"30\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"13\" font-weight=\"700\">html</text><line x1=\"240\" y1=\"40\" x2=\"120\" y2=\"75\" stroke=\"#a99cc8\" stroke-width=\"1.2\"/><line x1=\"240\" y1=\"40\" x2=\"360\" y2=\"75\" stroke=\"#a99cc8\" stroke-width=\"1.2\"/><rect x=\"70\" y=\"75\" width=\"100\" height=\"30\" rx=\"8\" fill=\"rgba(127,227,176,.12)\" stroke=\"#7fe3b0\" stroke-width=\"1.5\"/><text x=\"120\" y=\"95\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">head</text><rect x=\"310\" y=\"75\" width=\"100\" height=\"30\" rx=\"8\" fill=\"rgba(127,227,176,.12)\" stroke=\"#7fe3b0\" stroke-width=\"1.5\"/><text x=\"360\" y=\"95\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">body</text><line x1=\"120\" y1=\"105\" x2=\"60\" y2=\"140\" stroke=\"#a99cc8\" stroke-width=\"1.2\"/><line x1=\"120\" y1=\"105\" x2=\"180\" y2=\"140\" stroke=\"#a99cc8\" stroke-width=\"1.2\"/><rect x=\"20\" y=\"140\" width=\"80\" height=\"26\" rx=\"6\" fill=\"rgba(255,255,255,.04)\" stroke=\"#a99cc8\" stroke-width=\"1\"/><text x=\"60\" y=\"158\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"11\">title</text><rect x=\"140\" y=\"140\" width=\"80\" height=\"26\" rx=\"6\" fill=\"rgba(255,255,255,.04)\" stroke=\"#a99cc8\" stroke-width=\"1\"/><text x=\"180\" y=\"158\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"11\">meta</text><line x1=\"360\" y1=\"105\" x2=\"260\" y2=\"140\" stroke=\"#a99cc8\" stroke-width=\"1.2\"/><line x1=\"360\" y1=\"105\" x2=\"360\" y2=\"140\" stroke=\"#a99cc8\" stroke-width=\"1.2\"/><line x1=\"360\" y1=\"105\" x2=\"460\" y2=\"140\" stroke=\"#a99cc8\" stroke-width=\"1.2\"/><rect x=\"220\" y=\"140\" width=\"80\" height=\"26\" rx=\"6\" fill=\"rgba(255,255,255,.04)\" stroke=\"#a99cc8\" stroke-width=\"1\"/><text x=\"260\" y=\"158\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"11\">header</text><rect x=\"320\" y=\"140\" width=\"80\" height=\"26\" rx=\"6\" fill=\"rgba(255,255,255,.04)\" stroke=\"#a99cc8\" stroke-width=\"1\"/><text x=\"360\" y=\"158\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"11\">main</text><rect x=\"420\" y=\"140\" width=\"80\" height=\"26\" rx=\"6\" fill=\"rgba(255,255,255,.04)\" stroke=\"#a99cc8\" stroke-width=\"1\"/><text x=\"460\" y=\"158\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"11\">footer</text><text x=\"240\" y=\"210\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">L'arbre DOM : html contient head (métadonnées) et body (contenu visible).</text></svg></figcaption></figure>"
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac STI, on demande souvent de <b>créer une page HTML5</b> complète avec les balises sémantiques, un tableau, un formulaire et de la <b>validation</b> (attributs required, type). Vérifie l'indentation et la fermeture des balises.",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "h",
     "html": "1. Structure minimale d'une page HTML5"
    },
    {
     "t": "p",
     "html": "Toute page HTML5 commence par la déclaration <code>&lt;!DOCTYPE html&gt;</code>, puis la balise racine <code>&lt;html&gt;</code> avec l'attribut <code>lang</code>. Le document se divise en <code>&lt;head&gt;</code> (métadonnées) et <code>&lt;body&gt;</code> (contenu visible)."
    },
    {
     "t": "pre",
     "code": "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n    <meta charset=\"utf-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n    <title>Ma première page</title>\n    <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body>\n    <h1>Bonjour le monde</h1>\n    <p>Ma première page HTML5.</p>\n</body>\n</html>",
     "label": "HTML"
    },
    {
     "t": "ul",
     "items": [
      "<code>&lt;meta charset=\"utf-8\"&gt;</code> : encodage des caractères (accents).",
      "<code>&lt;meta name=\"viewport\" ...&gt;</code> : adaptation aux écrans mobiles.",
      "<code>&lt;title&gt;</code> : titre affiché dans l'onglet du navigateur.",
      "<code>&lt;link rel=\"stylesheet\" href=\"...\"&gt;</code> : lien vers une feuille de style CSS."
     ]
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Modèle de mise en page sémantique HTML5.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Boite modele d'une page web\"><rect x=\"40\" y=\"30\" width=\"400\" height=\"150\" rx=\"10\" fill=\"rgba(255,255,255,.03)\" stroke=\"#a99cc8\" stroke-width=\"1\"/><rect x=\"40\" y=\"30\" width=\"400\" height=\"30\" rx=\"10\" fill=\"rgba(216,167,255,.18)\" stroke=\"#d8a7ff\" stroke-width=\"1.5\"/><text x=\"240\" y=\"50\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">header (en-tête)</text><rect x=\"40\" y=\"60\" width=\"400\" height=\"30\" fill=\"rgba(127,227,176,.10)\" stroke=\"#7fe3b0\" stroke-width=\"1\"/><text x=\"240\" y=\"80\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\">nav (navigation)</text><rect x=\"40\" y=\"90\" width=\"290\" height=\"60\" fill=\"rgba(255,255,255,.04)\" stroke=\"#a99cc8\" stroke-width=\"1\"/><text x=\"185\" y=\"125\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\">main (contenu principal)</text><rect x=\"330\" y=\"90\" width=\"110\" height=\"60\" fill=\"rgba(255,211,127,.10)\" stroke=\"#ffd37f\" stroke-width=\"1\"/><text x=\"385\" y=\"125\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\">aside</text><rect x=\"40\" y=\"150\" width=\"400\" height=\"30\" rx=\"10\" fill=\"rgba(216,167,255,.12)\" stroke=\"#d8a7ff\" stroke-width=\"1.5\"/><text x=\"240\" y=\"170\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">footer (pied de page)</text><text x=\"240\" y=\"195\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Modèle de mise en page sémantique HTML5.</text></svg></figcaption></figure>"
    },
    {
     "t": "h",
     "html": "2. Les balises de texte"
    },
    {
     "t": "p",
     "html": "Les balises de titre <code>&lt;h1&gt;</code> à <code>&lt;h6&gt;</code> structurent le contenu (un seul <code>&lt;h1&gt;</code> par page). Le paragraphe <code>&lt;p&gt;</code> contient du texte. <code>&lt;strong&gt;</code> met en valeur (gras sémantique), <code>&lt;em&gt;</code> insiste (italique sémantique)."
    },
    {
     "t": "pre",
     "code": "<h1>Titre principal</h1>\n<h2>Sous-titre</h2>\n<p>Ceci est un paragraphe avec du <strong>texte important</strong>\net de l'<em>emphase</em>.</p>\n<p>Retour à la ligne forcé :<br>nouvelle ligne.</p>\n<hr>\n<p>Une ligne horizontale ci-dessus.</p>",
     "label": "HTML"
    },
    {
     "t": "table",
     "head": [
      "Balise",
      "Rôle",
      "Remarque"
     ],
     "rows": [
      [
       "<code>&lt;h1&gt;..&lt;h6&gt;</code>",
       "titres de niveau 1 à 6",
       "hiérarchie du document"
      ],
      [
       "<code>&lt;p&gt;</code>",
       "paragraphe",
       "bloc de texte"
      ],
      [
       "<code>&lt;strong&gt;</code>",
       "importance forte",
       "rendu gras"
      ],
      [
       "<code>&lt;em&gt;</code>",
       "emphase",
       "rendu italique"
      ],
      [
       "<code>&lt;br&gt;</code>",
       "saut de ligne",
       "balise vide"
      ],
      [
       "<code>&lt;hr&gt;</code>",
       "séparation thématique",
       "balise vide"
      ],
      [
       "<code>&lt;span&gt;</code>",
       "conteneur en ligne",
       "pour le style CSS"
      ]
     ]
    },
    {
     "t": "h",
     "html": "3. Les listes"
    },
    {
     "t": "p",
     "html": "Trois types de listes : non ordonnée (<code>&lt;ul&gt;</code>), ordonnée (<code>&lt;ol&gt;</code>) et de définition (<code>&lt;dl&gt;</code>). Chaque élément est <code>&lt;li&gt;</code>."
    },
    {
     "t": "pre",
     "code": "<h2>Courses</h2>\n<ul>\n    <li>Pain</li>\n    <li>Lait</li>\n    <li>Oeufs</li>\n</ul>\n\n<h2>Étapes</h2>\n<ol>\n    <li>Ouvrir le fichier</li>\n    <li>Modifier le contenu</li>\n    <li>Enregistrer</li>\n</ol>\n\n<dl>\n    <dt>HTML</dt>\n    <dd>Langage de structure des pages web</dd>\n    <dt>CSS</dt>\n    <dd>Langage de mise en forme</dd>\n</dl>",
     "label": "HTML"
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "Les listes peuvent s'imbriquer : une <code>&lt;li&gt;</code> peut contenir une autre <code>&lt;ul&gt;</code> ou <code>&lt;ol&gt;</code> pour créer des sous-listes.",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "4. Les liens hypertextes"
    },
    {
     "t": "p",
     "html": "La balise <code>&lt;a&gt;</code> crée un lien. L'attribut <code>href</code> donne la destination. <code>target=\"_blank\"</code> ouvre dans un nouvel onglet."
    },
    {
     "t": "pre",
     "code": "<a href=\"https://www.example.com\">Site externe</a>\n<a href=\"page2.html\">Page locale</a>\n<a href=\"#section1\">Ancre dans la page</a>\n<a href=\"mailto:contact@example.com\">Envoyer un mail</a>\n<a href=\"document.pdf\" target=\"_blank\">Ouvrir le PDF</a>",
     "label": "HTML"
    },
    {
     "t": "ul",
     "items": [
      "<code>href</code> : adresse de destination (URL absolue ou relative).",
      "<code>target=\"_blank\"</code> : nouvel onglet (ajouter <code>rel=\"noopener\"</code> pour la sécurité).",
      "<code>title</code> : info-bulle au survol."
     ]
    },
    {
     "t": "h",
     "html": "5. Les images"
    },
    {
     "t": "p",
     "html": "La balise <code>&lt;img&gt;</code> affiche une image. Elle est vide (pas de balise fermante). Les attributs <code>src</code> (source) et <code>alt</code> (texte alternatif) sont obligatoires."
    },
    {
     "t": "pre",
     "code": "<img src=\"logo.png\" alt=\"Logo du site\" width=\"120\" height=\"40\">\n\n<figure>\n    <img src=\"graphique.png\" alt=\"Graphique des ventes 2026\">\n    <figcaption>Figure 1 : ventes mensuelles</figcaption>\n</figure>",
     "label": "HTML"
    },
    {
     "t": "note",
     "kind": "warn",
     "html": "L'attribut <code>alt</code> est obligatoire pour l'accessibilité : il décrit l'image aux lecteurs d'écran et s'affiche si l'image ne charge pas.",
     "title": "Attention"
    },
    {
     "t": "h",
     "html": "6. Les tableaux"
    },
    {
     "t": "p",
     "html": "Un tableau se construit avec <code>&lt;table&gt;</code>, <code>&lt;tr&gt;</code> (ligne), <code>&lt;th&gt;</code> (en-tête) et <code>&lt;td&gt;</code> (cellule). <code>&lt;caption&gt;</code> donne un titre au tableau."
    },
    {
     "t": "pre",
     "code": "<table>\n    <caption>Liste des élèves</caption>\n    <thead>\n        <tr>\n            <th>Nom</th>\n            <th>Classe</th>\n            <th>Moyenne</th>\n        </tr>\n    </thead>\n    <tbody>\n        <tr>\n            <td>Amine</td>\n            <td>3e SI</td>\n            <td>14.5</td>\n        </tr>\n        <tr>\n            <td>Sara</td>\n            <td>3e SI</td>\n            <td>12.0</td>\n        </tr>\n    </tbody>\n</table>",
     "label": "HTML"
    },
    {
     "t": "table",
     "head": [
      "Balise",
      "Rôle"
     ],
     "rows": [
      [
       "<code>&lt;table&gt;</code>",
       "conteneur du tableau"
      ],
      [
       "<code>&lt;caption&gt;</code>",
       "titre du tableau"
      ],
      [
       "<code>&lt;thead&gt;</code>",
       "en-tête du tableau"
      ],
      [
       "<code>&lt;tbody&gt;</code>",
       "corps du tableau"
      ],
      [
       "<code>&lt;tfoot&gt;</code>",
       "pied du tableau"
      ],
      [
       "<code>&lt;tr&gt;</code>",
       "ligne"
      ],
      [
       "<code>&lt;th&gt;</code>",
       "cellule d'en-tête"
      ],
      [
       "<code>&lt;td&gt;</code>",
       "cellule de données"
      ]
     ]
    },
    {
     "t": "h",
     "html": "7. Les formulaires"
    },
    {
     "t": "p",
     "html": "Un formulaire (<code>&lt;form&gt;</code>) permet de collecter des données utilisateur. Les champs sont créés avec <code>&lt;input&gt;</code>, <code>&lt;textarea&gt;</code>, <code>&lt;select&gt;</code>. Chaque champ doit avoir un <code>&lt;label&gt;</code> associé."
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Schéma d'un formulaire HTML : champs, liste et bouton.<figcaption><svg viewBox=\"0 0 480 210\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Schéma d'un formulaire HTML\"><rect x=\"40\" y=\"20\" width=\"400\" height=\"170\" rx=\"10\" fill=\"rgba(255,255,255,.03)\" stroke=\"#a99cc8\" stroke-width=\"1\"/><text x=\"240\" y=\"42\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"13\" font-weight=\"700\">Formulaire d'inscription</text><text x=\"60\" y=\"70\" fill=\"#cfc3ea\" font-size=\"12\">Nom :</text><rect x=\"120\" y=\"56\" width=\"200\" height=\"22\" rx=\"4\" fill=\"rgba(216,167,255,.10)\" stroke=\"#d8a7ff\" stroke-width=\"1\"/><text x=\"60\" y=\"100\" fill=\"#cfc3ea\" font-size=\"12\">E-mail :</text><rect x=\"120\" y=\"86\" width=\"200\" height=\"22\" rx=\"4\" fill=\"rgba(216,167,255,.10)\" stroke=\"#d8a7ff\" stroke-width=\"1\"/><text x=\"60\" y=\"130\" fill=\"#cfc3ea\" font-size=\"12\">Mot de passe :</text><rect x=\"160\" y=\"116\" width=\"160\" height=\"22\" rx=\"4\" fill=\"rgba(216,167,255,.10)\" stroke=\"#d8a7ff\" stroke-width=\"1\"/><text x=\"60\" y=\"160\" fill=\"#cfc3ea\" font-size=\"12\">Niveau :</text><rect x=\"120\" y=\"146\" width=\"120\" height=\"22\" rx=\"4\" fill=\"rgba(255,211,127,.10)\" stroke=\"#ffd37f\" stroke-width=\"1\"/><rect x=\"300\" y=\"146\" width=\"90\" height=\"24\" rx=\"6\" fill=\"rgba(127,227,176,.18)\" stroke=\"#7fe3b0\" stroke-width=\"1.5\"/><text x=\"345\" y=\"163\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"11\" font-weight=\"700\">Envoyer</text><text x=\"240\" y=\"200\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Champs de saisie, liste déroulante et bouton d'envoi.</text></svg></figcaption></figure>"
    },
    {
     "t": "pre",
     "code": "<form action=\"traitement.php\" method=\"post\">\n    <label for=\"nom\">Nom :</label>\n    <input type=\"text\" id=\"nom\" name=\"nom\" required>\n\n    <label for=\"email\">E-mail :</label>\n    <input type=\"email\" id=\"email\" name=\"email\" required>\n\n    <label for=\"mdp\">Mot de passe :</label>\n    <input type=\"password\" id=\"mdp\" name=\"mdp\" minlength=\"8\" required>\n\n    <label for=\"niveau\">Niveau :</label>\n    <select id=\"niveau\" name=\"niveau\">\n        <option value=\"3si\">3e SI</option>\n        <option value=\"4si\">4e SI</option>\n    </select>\n\n    <label for=\"msg\">Message :</label>\n    <textarea id=\"msg\" name=\"msg\" rows=\"4\" cols=\"40\"></textarea>\n\n    <button type=\"submit\">Envoyer</button>\n    <button type=\"reset\">Annuler</button>\n</form>",
     "label": "HTML"
    },
    {
     "t": "table",
     "head": [
      "Attribut input",
      "Type",
      "Usage"
     ],
     "rows": [
      [
       "<code>text</code>",
       "texte libre",
       "nom, prénom"
      ],
      [
       "<code>email</code>",
       "adresse e-mail",
       "validation automatique"
      ],
      [
       "<code>password</code>",
       "mot de passe",
       "caractères masqués"
      ],
      [
       "<code>number</code>",
       "nombre",
       "quantité, âge"
      ],
      [
       "<code>date</code>",
       "date",
       "date de naissance"
      ],
      [
       "<code>radio</code>",
       "choix unique",
       "sexe, option"
      ],
      [
       "<code>checkbox</code>",
       "case à cocher",
       "conditions, préférences"
      ],
      [
       "<code>range</code>",
       "curseur",
       "volume, note"
      ],
      [
       "<code>tel</code>",
       "téléphone",
       "numéro"
      ]
     ]
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "Les attributs de validation HTML5 (<code>required</code>, <code>min</code>, <code>max</code>, <code>minlength</code>, <code>pattern</code>) évitent d'envoyer des données invalides au serveur.",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "8. Les balises sémantiques HTML5"
    },
    {
     "t": "p",
     "html": "HTML5 introduit des balises qui donnent du <b>sens</b> à la structure de la page, au lieu d'utiliser des <code>&lt;div&gt;</code> génériques. Cela améliore l'accessibilité et le référencement."
    },
    {
     "t": "table",
     "head": [
      "Balise",
      "Rôle"
     ],
     "rows": [
      [
       "<code>&lt;header&gt;</code>",
       "en-tête d'une page ou d'une section"
      ],
      [
       "<code>&lt;nav&gt;</code>",
       "bloc de navigation (liens)"
      ],
      [
       "<code>&lt;main&gt;</code>",
       "contenu principal de la page"
      ],
      [
       "<code>&lt;section&gt;</code>",
       "section thématique"
      ],
      [
       "<code>&lt;article&gt;</code>",
       "contenu autonome (article, post)"
      ],
      [
       "<code>&lt;aside&gt;</code>",
       "contenu secondaire (barre latérale)"
      ],
      [
       "<code>&lt;footer&gt;</code>",
       "pied de page ou de section"
      ],
      [
       "<code>&lt;figure&gt;</code>",
       "contenu illustratif (image, schéma)"
      ],
      [
       "<code>&lt;figcaption&gt;</code>",
       "légende de la figure"
      ]
     ]
    },
    {
     "t": "pre",
     "code": "<header>\n    <h1>BAC Info</h1>\n    <nav>\n        <a href=\"#/algo\">Algorithmique</a>\n        <a href=\"#/maths\">Mathématiques</a>\n        <a href=\"#/sti\">STI</a>\n    </nav>\n</header>\n<main>\n    <section>\n        <h2>Chapitre 1</h2>\n        <article>\n            <h3>Bases de données</h3>\n            <p>Contenu du chapitre...</p>\n        </article>\n    </section>\n    <aside>\n        <h3>Liens utiles</h3>\n    </aside>\n</main>\n<footer>\n    <p>© 2026 BAC Info</p>\n</footer>",
     "label": "HTML"
    },
    {
     "t": "h",
     "html": "9. Bonnes pratiques"
    },
    {
     "t": "ul",
     "items": [
      "Utiliser une indentation cohérente (2 ou 4 espaces) pour la lisibilité.",
      "Toujours fermer les balises et respecter l'imbrication (pas de croisement).",
      "Mettre les attributs entre guillemets doubles.",
      "Valider le document avec le validateur W3C (validator.w3.org).",
      "Utiliser des balises sémantiques plutôt que des <code>&lt;div&gt;</code> génériques.",
      "Ne pas utiliser de balises obsolètes (<code>&lt;font&gt;</code>, <code>&lt;center&gt;</code>, <code>&lt;marquee&gt;</code>).",
      "Toujours fournir un attribut <code>alt</code> pour les images.",
      "Utiliser des noms de fichiers en minuscules sans espaces ni accents."
     ]
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Pour un exercice type BAC : écris une page HTML5 complète (DOCTYPE, html, head, body), avec un titre, un tableau, un formulaire avec validation et des balises sémantiques. Le correcteur vérifie la structure et la validité.",
     "title": "Le conseil BAC"
    }
   ],
   "exercises": [
    {
     "title": "Page HTML minimale",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Écrire le code HTML5 d'une page intitulée « Ma première page » contenant un titre de niveau 1 « Bienvenue », un paragraphe « Ceci est ma première page HTML. » et un lien vers « https://www.example.com »."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On part de la structure minimale : DOCTYPE, html, head (avec title et charset), body. On ajoute h1, p et a."
       },
       {
        "t": "pre",
        "code": "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n    <meta charset=\"utf-8\">\n    <title>Ma premiere page</title>\n</head>\n<body>\n    <h1>Bienvenue</h1>\n    <p>Ceci est ma premiere page HTML.</p>\n    <a href=\"https://www.example.com\">Lien vers example.com</a>\n</body>\n</html>",
        "label": "HTML"
       }
      ]
     },
     "id": "02-ex1"
    },
    {
     "title": "Liste de courses",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Écrire le code HTML d'une liste non ordonnée contenant : Pain, Lait, Oeufs, Fromage. Puis une liste ordonnée des étapes : (1) ouvrir le frigo, (2) prendre les ingrédients, (3) préparer le repas."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On utilise <code>&lt;ul&gt;</code> pour la liste non ordonnée et <code>&lt;ol&gt;</code> pour la liste ordonnée, avec <code>&lt;li&gt;</code> pour chaque élément."
       },
       {
        "t": "pre",
        "code": "<h2>Courses</h2>\n<ul>\n    <li>Pain</li>\n    <li>Lait</li>\n    <li>Oeufs</li>\n    <li>Fromage</li>\n</ul>\n\n<h2>Etapes</h2>\n<ol>\n    <li>Ouvrir le frigo</li>\n    <li>Prendre les ingredients</li>\n    <li>Preparer le repas</li>\n</ol>",
        "label": "HTML"
       }
      ]
     },
     "id": "02-ex2"
    },
    {
     "title": "Tableau de notes",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Écrire le code HTML d'un tableau avec en-tête « Nom, Classe, Moyenne » et deux lignes : Amine / 3e SI / 14.5 et Sara / 3e SI / 12.0. Ajouter un titre au tableau avec <code>&lt;caption&gt;</code>."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On utilise <code>&lt;table&gt;</code>, <code>&lt;caption&gt;</code>, <code>&lt;thead&gt;</code>, <code>&lt;tbody&gt;</code>, <code>&lt;tr&gt;</code>, <code>&lt;th&gt;</code> et <code>&lt;td&gt;</code>."
       },
       {
        "t": "pre",
        "code": "<table>\n    <caption>Liste des notes</caption>\n    <thead>\n        <tr>\n            <th>Nom</th>\n            <th>Classe</th>\n            <th>Moyenne</th>\n        </tr>\n    </thead>\n    <tbody>\n        <tr>\n            <td>Amine</td>\n            <td>3e SI</td>\n            <td>14.5</td>\n        </tr>\n        <tr>\n            <td>Sara</td>\n            <td>3e SI</td>\n            <td>12.0</td>\n        </tr>\n    </tbody>\n</table>",
        "label": "HTML"
       }
      ]
     },
     "id": "02-ex3"
    },
    {
     "title": "Formulaire d'inscription",
     "level": "Difficile",
     "statement": [
      {
       "t": "p",
       "html": "Écrire le code HTML d'un formulaire d'inscription avec : nom (texte, obligatoire), e-mail (email, obligatoire), mot de passe (password, 8 caractères minimum), niveau (liste déroulante : 3e SI, 4e SI), et un bouton d'envoi. Chaque champ doit avoir un label associé."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On utilise <code>&lt;form&gt;</code> avec <code>method=\"post\"</code>, <code>&lt;label for=\"...\"&gt;</code>, <code>&lt;input&gt;</code> avec les bons types et attributs de validation, <code>&lt;select&gt;</code> avec <code>&lt;option&gt;</code>, et <code>&lt;button type=\"submit\"&gt;</code>."
       },
       {
        "t": "pre",
        "code": "<form action=\"traitement.php\" method=\"post\">\n    <label for=\"nom\">Nom :</label>\n    <input type=\"text\" id=\"nom\" name=\"nom\" required>\n    <br>\n    <label for=\"email\">E-mail :</label>\n    <input type=\"email\" id=\"email\" name=\"email\" required>\n    <br>\n    <label for=\"mdp\">Mot de passe :</label>\n    <input type=\"password\" id=\"mdp\" name=\"mdp\" minlength=\"8\" required>\n    <br>\n    <label for=\"niveau\">Niveau :</label>\n    <select id=\"niveau\" name=\"niveau\">\n        <option value=\"3si\">3e SI</option>\n        <option value=\"4si\">4e SI</option>\n    </select>\n    <br>\n    <button type=\"submit\">Envoyer</button>\n</form>",
        "label": "HTML"
       }
      ]
     },
     "id": "02-ex4"
    }
   ],
   "quiz": [
    {
     "q": "Quelle déclaration indique un document HTML5 ?",
     "options": [
      "<code>&lt;html&gt;</code>",
      "<code>&lt;!DOCTYPE html&gt;</code>",
      "<code>&lt;meta charset=\"utf-8\"&gt;</code>",
      "<code>&lt;head&gt;</code>"
     ],
     "a": 1,
     "why": "La déclaration <code>&lt;!DOCTYPE html&gt;</code> en première ligne indique au navigateur qu'il s'agit d'un document HTML5."
    },
    {
     "q": "Quelle balise contient les métadonnées d'une page (titre, charset, CSS) ?",
     "options": [
      "<code>&lt;body&gt;</code>",
      "<code>&lt;head&gt;</code>",
      "<code>&lt;main&gt;</code>",
      "<code>&lt;footer&gt;</code>"
     ],
     "a": 1,
     "why": "Le <code>&lt;head&gt;</code> contient les métadonnées : <code>&lt;title&gt;</code>, <code>&lt;meta&gt;</code>, <code>&lt;link&gt;</code>. Le <code>&lt;body&gt;</code> contient le contenu visible."
    },
    {
     "q": "Quel attribut de la balise <code>&lt;img&gt;</code> est obligatoire pour l'accessibilité ?",
     "options": [
      "<code>src</code>",
      "<code>width</code>",
      "<code>alt</code>",
      "<code>height</code>"
     ],
     "a": 2,
     "why": "L'attribut <code>alt</code> décrit l'image pour les lecteurs d'écran et s'affiche si l'image ne charge pas."
    },
    {
     "q": "Quelle balise HTML5 représente le contenu principal d'une page ?",
     "options": [
      "<code>&lt;div&gt;</code>",
      "<code>&lt;section&gt;</code>",
      "<code>&lt;main&gt;</code>",
      "<code>&lt;article&gt;</code>"
     ],
     "a": 2,
     "why": "La balise <code>&lt;main&gt;</code> contient le contenu principal et unique de la page."
    },
    {
     "q": "Quel attribut valide un champ de formulaire pour qu'il soit obligatoire ?",
     "options": [
      "<code>required</code>",
      "<code>mandatory</code>",
      "<code>needed</code>",
      "<code>must</code>"
     ],
     "a": 0,
     "why": "L'attribut <code>required</code> empêche l'envoi du formulaire si le champ est vide."
    }
   ],
   "bac": [
    {
     "title": "Création d'une page HTML5 (écrit)",
     "points": "5 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice d'entraînement rédigé pour ce site, au format de l'épreuve écrite STI.</i>"
      },
      {
       "t": "p",
       "html": "Réaliser la page HTML5 d'un carnet d'adresses. La page doit contenir :"
      },
      {
       "t": "ol",
       "items": [
        "Une structure complète (DOCTYPE, html, head, body) avec le titre « Carnet d'adresses » et l'encodage UTF-8.",
        "Un en-tête <code>&lt;header&gt;</code> avec un titre <code>&lt;h1&gt;</code> et une navigation <code>&lt;nav&gt;</code> (liens : Accueil, Ajouter, Rechercher).",
        "Un tableau <code>&lt;table&gt;</code> listant 3 contacts (Nom, Téléphone, E-mail) avec en-tête et corps.",
        "Un formulaire d'ajout d'un contact (nom, téléphone, e-mail) avec validation (champs obligatoires, e-mail valide).",
        "Un pied de page <code>&lt;footer&gt;</code> avec le copyright."
       ]
      },
      {
       "t": "p",
       "html": "<b>Jeu d'essai :</b> les 3 contacts sont : Amine (71 000 000, amine@mail.tn), Sara (72 000 000, sara@mail.tn), Omar (73 000 000, omar@mail.tn)."
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "Page HTML5 complète"
      },
      {
       "t": "pre",
       "code": "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n    <meta charset=\"utf-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n    <title>Carnet d'adresses</title>\n</head>\n<body>\n    <header>\n        <h1>Carnet d'adresses</h1>\n        <nav>\n            <a href=\"#accueil\">Accueil</a>\n            <a href=\"#ajouter\">Ajouter</a>\n            <a href=\"#rechercher\">Rechercher</a>\n        </nav>\n    </header>\n    <main>\n        <section>\n            <h2>Contacts existants</h2>\n            <table>\n                <caption>Liste des contacts</caption>\n                <thead>\n                    <tr>\n                        <th>Nom</th>\n                        <th>Téléphone</th>\n                        <th>E-mail</th>\n                    </tr>\n                </thead>\n                <tbody>\n                    <tr>\n                        <td>Amine</td>\n                        <td>71 000 000</td>\n                        <td>amine@mail.tn</td>\n                    </tr>\n                    <tr>\n                        <td>Sara</td>\n                        <td>72 000 000</td>\n                        <td>sara@mail.tn</td>\n                    </tr>\n                    <tr>\n                        <td>Omar</td>\n                        <td>73 000 000</td>\n                        <td>omar@mail.tn</td>\n                    </tr>\n                </tbody>\n            </table>\n        </section>\n        <section id=\"ajouter\">\n            <h2>Ajouter un contact</h2>\n            <form action=\"#\" method=\"post\">\n                <label for=\"nom\">Nom :</label>\n                <input type=\"text\" id=\"nom\" name=\"nom\" required>\n                <br>\n                <label for=\"tel\">Téléphone :</label>\n                <input type=\"tel\" id=\"tel\" name=\"tel\" required>\n                <br>\n                <label for=\"email\">E-mail :</label>\n                <input type=\"email\" id=\"email\" name=\"email\" required>\n                <br>\n                <button type=\"submit\">Ajouter</button>\n            </form>\n        </section>\n    </main>\n    <footer>\n        <p>&copy; 2026 BAC Info</p>\n    </footer>\n</body>\n</html>",
       "label": "HTML"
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
         "1) Structure HTML5 complète (DOCTYPE, html, head, body)",
         "1 pt"
        ],
        [
         "2) header avec h1 et nav (3 liens)",
         "1 pt"
        ],
        [
         "3) Tableau avec thead/tbody et 3 lignes",
         "1,5 pt"
        ],
        [
         "4) Formulaire avec labels et validation",
         "1 pt"
        ],
        [
         "5) footer avec copyright",
         "0,5 pt"
        ]
       ]
      }
     ]
    },
    {
     "title": "Exercice pratique — Écrire une petite page HTML (pratique)",
     "points": "5 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice pratique : écrire et tester une page HTML5 dans un navigateur.</i>"
      },
      {
       "t": "p",
       "html": "Réaliser la page « À propos » d'un site de révision. La page doit contenir :"
      },
      {
       "t": "ol",
       "items": [
        "Le titre « À propos de BAC Info » et un paragraphe de présentation.",
        "Une liste à puces des 3 matières (Algorithmique, Mathématiques, STI).",
        "Une image avec un texte alternatif.",
        "Un lien vers la page d'accueil."
       ]
      },
      {
       "t": "p",
       "html": "Tester la page dans un navigateur et vérifier la validation W3C."
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "Page HTML5"
      },
      {
       "t": "pre",
       "code": "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n    <meta charset=\"utf-8\">\n    <title>À propos de BAC Info</title>\n</head>\n<body>\n    <h1>À propos de BAC Info</h1>\n    <p>Site de révision hors ligne pour le Bac tunisien, section Sciences de l'informatique.</p>\n    <h2>Matières</h2>\n    <ul>\n        <li>Algorithmique et programmation</li>\n        <li>Mathématiques</li>\n        <li>STI — Systèmes et technologies de l'information</li>\n    </ul>\n    <figure>\n        <img src=\"logo.png\" alt=\"Logo BAC Info\">\n        <figcaption>Logo du site</figcaption>\n    </figure>\n    <p><a href=\"index.html\">Retour à l'accueil</a></p>\n</body>\n</html>",
       "label": "HTML"
      },
      {
       "t": "p",
       "html": "Vérification : la page s'affiche correctement, l'image a un texte alternatif, le lien fonctionne. La validation W3C ne signale aucune erreur."
      }
     ]
    }
   ],
   "id": "02"
  },
  {
   "num": 3,
   "title": "CSS3",
   "subtitle": "Mise en forme des pages web : sélecteurs, couleurs et unités, texte et polices, modèle de boîte, marges, bordures, positionnement, affichage, flexbox, classes et identifiants, feuille de style externe.",
   "tags": [
    "CSS3",
    "sélecteurs",
    "couleurs",
    "unités",
    "polices",
    "boîte",
    "marges",
    "bordures",
    "positionnement",
    "flexbox",
    "classes",
    "identifiants"
   ],
   "summary": [
    {
     "t": "note",
     "kind": "info",
     "html": "<b>CSS</b> (Cascading Style Sheets) est le langage qui définit la <b>présentation</b> d'une page HTML : couleurs, polices, mise en page, espacements. CSS3 est la version actuelle.",
     "title": "Définition"
    },
    {
     "t": "p",
     "html": "CSS sépare le contenu (HTML) de la présentation (CSS). Une règle CSS se compose d'un <b>sélecteur</b> et d'un <b>bloc de déclarations</b> (propriété : valeur)."
    },
    {
     "t": "ul",
     "items": [
      "Sélecteurs : de balise (<code>p</code>), de classe (<code>.classe</code>), d'identifiant (<code>#id</code>), universel (<code>*</code>), combinés (<code>div p</code>, <code>div > p</code>).",
      "Couleurs : noms (<code>red</code>), hexadécimal (<code>#ff0000</code>), rgb/rgba, hsl/hsla.",
      "Unités : absolues (px, cm) et relatives (%, em, rem, vh, vw).",
      "Texte et polices : <code>font-family</code>, <code>font-size</code>, <code>font-weight</code>, <code>text-align</code>, <code>line-height</code>, <code>color</code>.",
      "Modèle de boîte : contenu, rembourrage (padding), bordure (border), marge (margin).",
      "Positionnement : <code>static</code>, <code>relative</code>, <code>absolute</code>, <code>fixed</code>, <code>sticky</code>.",
      "Affichage : <code>block</code>, <code>inline</code>, <code>inline-block</code>, <code>none</code>.",
      "Flexbox : <code>display: flex</code> pour des mises en page souples."
     ]
    },
    {
     "t": "table",
     "head": [
      "Propriété",
      "Rôle",
      "Exemple"
     ],
     "rows": [
      [
       "<code>color</code>",
       "couleur du texte",
       "<code>color: #333;</code>"
      ],
      [
       "<code>background-color</code>",
       "couleur de fond",
       "<code>background-color: #f0f0f0;</code>"
      ],
      [
       "<code>font-size</code>",
       "taille de la police",
       "<code>font-size: 16px;</code>"
      ],
      [
       "<code>margin</code>",
       "marge externe",
       "<code>margin: 10px 20px;</code>"
      ],
      [
       "<code>padding</code>",
       "rembourrage interne",
       "<code>padding: 15px;</code>"
      ],
      [
       "<code>border</code>",
       "bordure",
       "<code>border: 1px solid #000;</code>"
      ],
      [
       "<code>display</code>",
       "mode d'affichage",
       "<code>display: flex;</code>"
      ],
      [
       "<code>position</code>",
       "positionnement",
       "<code>position: absolute;</code>"
      ]
     ]
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Le modèle de boîte CSS : du centre vers l'extérieur, contenu, rembourrage, bordure, marge.<figcaption><svg viewBox=\"0 0 480 220\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Modele de boite CSS\"><rect x=\"30\" y=\"20\" width=\"420\" height=\"180\" rx=\"8\" fill=\"rgba(255,211,127,.10)\" stroke=\"#ffd37f\" stroke-width=\"1.5\" stroke-dasharray=\"6,4\"/><text x=\"60\" y=\"40\" fill=\"#ffd37f\" font-size=\"11\" font-weight=\"700\">margin (marge externe)</text><rect x=\"70\" y=\"50\" width=\"340\" height=\"140\" rx=\"6\" fill=\"rgba(216,167,255,.12)\" stroke=\"#d8a7ff\" stroke-width=\"1.5\"/><text x=\"90\" y=\"70\" fill=\"#d8a7ff\" font-size=\"11\" font-weight=\"700\">border (bordure)</text><rect x=\"95\" y=\"78\" width=\"290\" height=\"100\" rx=\"4\" fill=\"rgba(127,227,176,.12)\" stroke=\"#7fe3b0\" stroke-width=\"1.5\"/><text x=\"115\" y=\"98\" fill=\"#7fe3b0\" font-size=\"11\" font-weight=\"700\">padding (rembourrage)</text><rect x=\"120\" y=\"105\" width=\"240\" height=\"60\" rx=\"3\" fill=\"rgba(255,255,255,.06)\" stroke=\"#a99cc8\" stroke-width=\"1\"/><text x=\"240\" y=\"140\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">content (contenu)</text><text x=\"240\" y=\"210\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Du centre vers l'exterieur : contenu, rembourrage, bordure, marge.</text></svg></figcaption></figure>"
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac STI, on demande souvent d'appliquer une feuille de style à une page HTML : sélecteurs, couleurs, polices, marges, positionnement. Vérifie la syntaxe (point-virgule, accolades) et l'ordre des règles (cascade).",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "h",
     "html": "1. Lier une feuille de style CSS"
    },
    {
     "t": "p",
     "html": "Trois méthodes : feuille externe (recommandée), balise <code>&lt;style&gt;</code> dans le head, ou attribut <code>style</code> en ligne. La feuille externe se lie avec <code>&lt;link rel=\"stylesheet\" href=\"style.css\"&gt;</code>."
    },
    {
     "t": "pre",
     "code": "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n    <meta charset=\"utf-8\">\n    <title>Page stylée</title>\n    <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body>\n    <h1>Titre</h1>\n    <p class=\"intro\">Paragraphe d'introduction.</p>\n</body>\n</html>",
     "label": "HTML"
    },
    {
     "t": "pre",
     "code": "/* style.css */\nh1 {\n    color: #6c3fd1;\n    font-size: 2em;\n}\n\n.intro {\n    color: #333;\n    font-style: italic;\n}",
     "label": "CSS"
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "La feuille externe est la méthode recommandée : elle sépare le contenu de la présentation et se réutilise sur plusieurs pages.",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "2. Les sélecteurs"
    },
    {
     "t": "p",
     "html": "Le sélecteur désigne les éléments HTML à styliser. On peut cibler par balise, classe, identifiant, attribut ou combinaison."
    },
    {
     "t": "pre",
     "code": "/* Sélecteur de balise */\np { color: #333; }\n\n/* Sélecteur de classe */\n.intro { font-style: italic; }\n\n/* Sélecteur d'identifiant */\n#titre-principal { font-size: 2em; }\n\n/* Sélecteur universel */\n* { box-sizing: border-box; }\n\n/* Sélecteur descendant */\narticle p { line-height: 1.6; }\n\n/* Sélecteur enfant direct */\nul > li { list-style: square; }\n\n/* Sélecteur de pseudo-classe */\na:hover { color: #6c3fd1; }\n\n/* Sélecteur multiple */\nh1, h2, h3 { font-family: Arial, sans-serif; }",
     "label": "CSS"
    },
    {
     "t": "table",
     "head": [
      "Sélecteur",
      "Syntaxe",
      "Cible"
     ],
     "rows": [
      [
       "balise",
       "<code>p</code>",
       "tous les <code>&lt;p&gt;</code>"
      ],
      [
       "classe",
       "<code>.intro</code>",
       "éléments avec <code>class=\"intro\"</code>"
      ],
      [
       "identifiant",
       "<code>#main</code>",
       "élément avec <code>id=\"main\"</code>"
      ],
      [
       "universel",
       "<code>*</code>",
       "tous les éléments"
      ],
      [
       "descendant",
       "<code>div p</code>",
       "les <code>&lt;p&gt;</code> dans un <code>&lt;div&gt;</code>"
      ],
      [
       "enfant direct",
       "<code>ul > li</code>",
       "les <code>&lt;li&gt;</code> directs d'un <code>&lt;ul&gt;</code>"
      ],
      [
       "pseudo-classe",
       "<code>a:hover</code>",
       "lien au survol"
      ]
     ]
    },
    {
     "t": "h",
     "html": "3. Couleurs et unités"
    },
    {
     "t": "p",
     "html": "Les couleurs s'expriment par nom, hexadécimal, rgb/rgba ou hsl/hsla. Les unités sont absolues (px) ou relatives (%, em, rem, vh, vw)."
    },
    {
     "t": "pre",
     "code": "/* Couleurs */\ncolor: red;\ncolor: #ff5733;\ncolor: rgb(255, 87, 51);\ncolor: rgba(255, 87, 51, 0.5);\ncolor: hsl(9, 100%, 60%);\n\n/* Unités absolues */\nfont-size: 16px;\nwidth: 20cm;\n\n/* Unités relatives */\nfont-size: 1.2em;      /* relatif à la police du parent */\nfont-size: 1.2rem;     /* relatif à la racine */\nwidth: 50%;            /* relatif au parent */\nheight: 100vh;         /* hauteur de l'écran */\nwidth: 50vw;           /* largeur de l'écran */",
     "label": "CSS"
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "Préférer les unités relatives (rem, %, vh/vw) pour une mise en page responsive qui s'adapte aux écrans.",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "4. Texte et polices"
    },
    {
     "t": "p",
     "html": "Les propriétés de texte et de police contrôlent l'apparence du texte : famille, taille, graisse, alignement, hauteur de ligne, décoration."
    },
    {
     "t": "pre",
     "code": "body {\n    font-family: \"Segoe UI\", Arial, sans-serif;\n    font-size: 16px;\n    font-weight: 400;\n    line-height: 1.6;\n    color: #333;\n}\n\nh1 {\n    font-size: 2rem;\n    font-weight: 700;\n    text-align: center;\n    text-transform: uppercase;\n    letter-spacing: 2px;\n}\n\na {\n    text-decoration: none;\n    color: #6c3fd1;\n}\n\na:hover {\n    text-decoration: underline;\n}",
     "label": "CSS"
    },
    {
     "t": "h",
     "html": "5. Le modèle de boîte"
    },
    {
     "t": "p",
     "html": "Chaque élément HTML est une boîte rectangulaire composée, du centre vers l'extérieur, du <b>contenu</b>, du <b>rembourrage</b> (padding), de la <b>bordure</b> (border) et de la <b>marge</b> (margin)."
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Le modèle de boîte CSS : contenu, rembourrage, bordure, marge.<figcaption><svg viewBox=\"0 0 480 220\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Modele de boite CSS\"><rect x=\"30\" y=\"20\" width=\"420\" height=\"180\" rx=\"8\" fill=\"rgba(255,211,127,.10)\" stroke=\"#ffd37f\" stroke-width=\"1.5\" stroke-dasharray=\"6,4\"/><text x=\"60\" y=\"40\" fill=\"#ffd37f\" font-size=\"11\" font-weight=\"700\">margin (marge externe)</text><rect x=\"70\" y=\"50\" width=\"340\" height=\"140\" rx=\"6\" fill=\"rgba(216,167,255,.12)\" stroke=\"#d8a7ff\" stroke-width=\"1.5\"/><text x=\"90\" y=\"70\" fill=\"#d8a7ff\" font-size=\"11\" font-weight=\"700\">border (bordure)</text><rect x=\"95\" y=\"78\" width=\"290\" height=\"100\" rx=\"4\" fill=\"rgba(127,227,176,.12)\" stroke=\"#7fe3b0\" stroke-width=\"1.5\"/><text x=\"115\" y=\"98\" fill=\"#7fe3b0\" font-size=\"11\" font-weight=\"700\">padding (rembourrage)</text><rect x=\"120\" y=\"105\" width=\"240\" height=\"60\" rx=\"3\" fill=\"rgba(255,255,255,.06)\" stroke=\"#a99cc8\" stroke-width=\"1\"/><text x=\"240\" y=\"140\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">content (contenu)</text><text x=\"240\" y=\"210\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Du centre vers l'exterieur : contenu, rembourrage, bordure, marge.</text></svg></figcaption></figure>"
    },
    {
     "t": "pre",
     "code": ".boite {\n    width: 300px;\n    height: 150px;\n    padding: 20px;\n    border: 2px solid #6c3fd1;\n    margin: 10px;\n    background-color: #f5f0ff;\n}",
     "label": "CSS"
    },
    {
     "t": "table",
     "head": [
      "Propriété",
      "Rôle",
      "Syntaxe courte"
     ],
     "rows": [
      [
       "<code>margin</code>",
       "marge externe",
       "<code>margin: 10px 20px 10px 20px;</code> (haut droite bas gauche)"
      ],
      [
       "<code>padding</code>",
       "rembourrage interne",
       "<code>padding: 15px;</code> (tous les côtés)"
      ],
      [
       "<code>border</code>",
       "bordure",
       "<code>border: 1px solid #000;</code>"
      ],
      [
       "<code>width</code> / <code>height</code>",
       "dimensions du contenu",
       "<code>width: 300px;</code>"
      ]
     ]
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "Utiliser <code>box-sizing: border-box;</code> pour que la largeur inclue le rembourrage et la bordure (plus simple à calculer).",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "6. Positionnement"
    },
    {
     "t": "p",
     "html": "La propriété <code>position</code> contrôle le placement d'un élément : <code>static</code> (normal), <code>relative</code> (relatif à sa position), <code>absolute</code> (relatif au parent positionné), <code>fixed</code> (fixe à l'écran), <code>sticky</code> (colle au défilement)."
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Les modes de positionnement CSS : static, relative, absolute, fixed, sticky.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Positionnement CSS\"><rect x=\"40\" y=\"20\" width=\"400\" height=\"160\" rx=\"8\" fill=\"rgba(255,255,255,.03)\" stroke=\"#a99cc8\" stroke-width=\"1\"/><text x=\"240\" y=\"40\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"11\">conteneur (relative)</text><rect x=\"80\" y=\"55\" width=\"120\" height=\"60\" rx=\"4\" fill=\"rgba(216,167,255,.14)\" stroke=\"#d8a7ff\" stroke-width=\"1.2\"/><text x=\"140\" y=\"90\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"10\">static</text><rect x=\"260\" y=\"70\" width=\"120\" height=\"60\" rx=\"4\" fill=\"rgba(127,227,176,.16)\" stroke=\"#7fe3b0\" stroke-width=\"1.5\"/><text x=\"320\" y=\"105\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"10\">absolute</text><line x1=\"320\" y1=\"70\" x2=\"320\" y2=\"55\" stroke=\"#7fe3b0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"380\" y1=\"100\" x2=\"400\" y2=\"100\" stroke=\"#7fe3b0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><text x=\"405\" y=\"104\" fill=\"#7fe3b0\" font-size=\"9\">top/right</text><rect x=\"120\" y=\"130\" width=\"240\" height=\"36\" rx=\"4\" fill=\"rgba(255,211,127,.12)\" stroke=\"#ffd37f\" stroke-width=\"1.2\"/><text x=\"240\" y=\"153\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"10\">fixed (reste a l'ecran)</text><text x=\"240\" y=\"195\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">static, relative, absolute, fixed, sticky.</text></svg></figcaption></figure>"
    },
    {
     "t": "pre",
     "code": ".conteneur {\n    position: relative;\n    width: 400px;\n    height: 200px;\n}\n\n.element-absolu {\n    position: absolute;\n    top: 20px;\n    right: 10px;\n}\n\n.barre-fixe {\n    position: fixed;\n    top: 0;\n    left: 0;\n    width: 100%;\n}",
     "label": "CSS"
    },
    {
     "t": "h",
     "html": "7. Affichage (display)"
    },
    {
     "t": "p",
     "html": "La propriété <code>display</code> définit le mode d'affichage d'un élément : bloc, en ligne, en ligne-bloc, flex, grille, ou masqué."
    },
    {
     "t": "table",
     "head": [
      "Valeur",
      "Rôle"
     ],
     "rows": [
      [
       "<code>block</code>",
       "occupe toute la largeur, passage à la ligne"
      ],
      [
       "<code>inline</code>",
       "sur la même ligne que le texte"
      ],
      [
       "<code>inline-block</code>",
       "en ligne mais avec largeur/hauteur"
      ],
      [
       "<code>flex</code>",
       "conteneur flexible (flexbox)"
      ],
      [
       "<code>grid</code>",
       "conteneur en grille"
      ],
      [
       "<code>none</code>",
       "masque l'élément"
      ]
     ]
    },
    {
     "t": "pre",
     "code": ".menu {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    gap: 10px;\n}\n\n.cache {\n    display: none;\n}",
     "label": "CSS"
    },
    {
     "t": "h",
     "html": "8. Flexbox"
    },
    {
     "t": "p",
     "html": "Flexbox (<code>display: flex</code>) permet de créer des mises en page souples et adaptatives. Le conteneur flex distribue ses enfants (items) selon un axe principal."
    },
    {
     "t": "pre",
     "code": ".conteneur-flex {\n    display: flex;\n    flex-direction: row;        /* row | column */\n    justify-content: center;    /* axe principal */\n    align-items: center;         /* axe secondaire */\n    flex-wrap: wrap;            /* passage à la ligne */\n    gap: 15px;\n}\n\n.item {\n    flex: 1;                    /* partage l'espace */\n    flex-grow: 1;\n    flex-shrink: 0;\n    flex-basis: 200px;\n}",
     "label": "CSS"
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Deux mises en page possibles : blocs simples ou flexbox.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Deux mises en page cote a cote\"><text x=\"120\" y=\"18\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">Mise en page 1 (blocs)</text><rect x=\"20\" y=\"30\" width=\"200\" height=\"30\" rx=\"4\" fill=\"rgba(216,167,255,.18)\" stroke=\"#d8a7ff\" stroke-width=\"1.2\"/><text x=\"120\" y=\"50\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"10\">header</text><rect x=\"20\" y=\"62\" width=\"200\" height=\"90\" rx=\"4\" fill=\"rgba(255,255,255,.04)\" stroke=\"#a99cc8\" stroke-width=\"1\"/><text x=\"120\" y=\"110\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"10\">main (bloc)</text><rect x=\"20\" y=\"154\" width=\"200\" height=\"26\" rx=\"4\" fill=\"rgba(216,167,255,.12)\" stroke=\"#d8a7ff\" stroke-width=\"1.2\"/><text x=\"120\" y=\"172\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"10\">footer</text><text x=\"360\" y=\"18\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">Mise en page 2 (flex)</text><rect x=\"260\" y=\"30\" width=\"200\" height=\"30\" rx=\"4\" fill=\"rgba(216,167,255,.18)\" stroke=\"#d8a7ff\" stroke-width=\"1.2\"/><text x=\"360\" y=\"50\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"10\">header</text><rect x=\"260\" y=\"62\" width=\"95\" height=\"90\" rx=\"4\" fill=\"rgba(255,211,127,.10)\" stroke=\"#ffd37f\" stroke-width=\"1\"/><text x=\"307\" y=\"110\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"10\">aside</text><rect x=\"365\" y=\"62\" width=\"95\" height=\"90\" rx=\"4\" fill=\"rgba(255,255,255,.04)\" stroke=\"#a99cc8\" stroke-width=\"1\"/><text x=\"412\" y=\"110\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"10\">main</text><rect x=\"260\" y=\"154\" width=\"200\" height=\"26\" rx=\"4\" fill=\"rgba(216,167,255,.12)\" stroke=\"#d8a7ff\" stroke-width=\"1.2\"/><text x=\"360\" y=\"172\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"10\">footer</text><text x=\"240\" y=\"195\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Deux organisations possibles du meme contenu.</text></svg></figcaption></figure>"
    },
    {
     "t": "h",
     "html": "9. Classes et identifiants"
    },
    {
     "t": "p",
     "html": "Les <b>classes</b> (<code>.classe</code>) peuvent être réutilisées sur plusieurs éléments. Les <b>identifiants</b> (<code>#id</code>) sont uniques par page. On privilégie les classes pour la mise en forme."
    },
    {
     "t": "pre",
     "code": "/* Classe réutilisable */\n.carte {\n    border: 1px solid #ddd;\n    border-radius: 8px;\n    padding: 15px;\n    margin-bottom: 10px;\n}\n\n/* Identifiant unique */\n#en-tete {\n    background-color: #6c3fd1;\n    color: white;\n}",
     "label": "CSS"
    },
    {
     "t": "note",
     "kind": "warn",
     "html": "Un identifiant (<code>id</code>) doit être unique dans la page. Pour la mise en forme, préférer les classes.",
     "title": "Attention"
    },
    {
     "t": "h",
     "html": "10. Bonnes pratiques"
    },
    {
     "t": "ul",
     "items": [
      "Utiliser une feuille de style externe pour séparer le contenu de la présentation.",
      "Nommer les classes de façon claire et cohérente (kebab-case : <code>menu-principal</code>).",
      "Éviter les styles en ligne (<code>style=\"...\"</code>) sauf cas exceptionnel.",
      "Utiliser <code>box-sizing: border-box;</code> globalement.",
      "Regrouper les sélecteurs communs et factoriser les propriétés.",
      "Tester la page sur plusieurs navigateurs et tailles d'écran.",
      "Commenter le CSS pour expliquer les sections."
     ]
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Pour un exercice type BAC : associe une feuille de style CSS à une page HTML, avec sélecteurs, couleurs, polices, modèle de boîte et positionnement. Le correcteur vérifie la syntaxe et le rendu attendu.",
     "title": "Le conseil BAC"
    }
   ],
   "exercises": [
    {
     "title": "Mise en forme d'un titre",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Écrire le code CSS qui stylise les titres <code>&lt;h1&gt;</code> : couleur violette (#6c3fd1), taille de police 2em, centré, en majuscules, avec un espacement entre les lettres de 2px."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On cible le sélecteur de balise <code>h1</code> et on applique les propriétés <code>color</code>, <code>font-size</code>, <code>text-align</code>, <code>text-transform</code> et <code>letter-spacing</code>."
       },
       {
        "t": "pre",
        "code": "h1 {\n    color: #6c3fd1;\n    font-size: 2em;\n    text-align: center;\n    text-transform: uppercase;\n    letter-spacing: 2px;\n}",
        "label": "CSS"
       }
      ]
     },
     "id": "03-ex1"
    },
    {
     "title": "Carte avec modèle de boîte",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Écrire le code CSS d'une classe <code>.carte</code> : largeur 300px, rembourrage 20px, bordure 1px solid #ddd, rayon de bordure 8px, marge basse 15px, fond blanc."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On utilise les propriétés <code>width</code>, <code>padding</code>, <code>border</code>, <code>border-radius</code>, <code>margin-bottom</code> et <code>background-color</code>."
       },
       {
        "t": "pre",
        "code": ".carte {\n    width: 300px;\n    padding: 20px;\n    border: 1px solid #ddd;\n    border-radius: 8px;\n    margin-bottom: 15px;\n    background-color: white;\n}",
        "label": "CSS"
       }
      ]
     },
     "id": "03-ex2"
    },
    {
     "title": "Menu horizontal en flexbox",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Écrire le code CSS d'un menu horizontal : conteneur <code>.menu</code> en flexbox, éléments espacés avec <code>justify-content: space-between</code>, alignés au centre verticalement, avec un écart de 10px entre les éléments. Les liens sans soulignement et couleur #333."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On applique <code>display: flex</code>, <code>justify-content</code>, <code>align-items</code>, <code>gap</code> au conteneur et <code>text-decoration: none</code> aux liens."
       },
       {
        "t": "pre",
        "code": ".menu {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    gap: 10px;\n}\n\n.menu a {\n    text-decoration: none;\n    color: #333;\n}",
        "label": "CSS"
       }
      ]
     },
     "id": "03-ex3"
    },
    {
     "title": "Positionnement absolu",
     "level": "Difficile",
     "statement": [
      {
       "t": "p",
       "html": "Écrire le code CSS pour positionner une étiquette <code>.badge</code> en haut à droite d'un conteneur <code>.carte</code> (position relative). L'étiquette doit être à 10px du haut et 10px de la droite, fond rouge, texte blanc, rayon 4px."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "Le conteneur doit avoir <code>position: relative;</code>. L'étiquette a <code>position: absolute;</code> avec <code>top</code> et <code>right</code>."
       },
       {
        "t": "pre",
        "code": ".carte {\n    position: relative;\n}\n\n.badge {\n    position: absolute;\n    top: 10px;\n    right: 10px;\n    background-color: red;\n    color: white;\n    border-radius: 4px;\n    padding: 4px 8px;\n}",
        "label": "CSS"
       }
      ]
     },
     "id": "03-ex4"
    }
   ],
   "quiz": [
    {
     "q": "Quelle propriété CSS définit la couleur du texte ?",
     "options": [
      "<code>background-color</code>",
      "<code>color</code>",
      "<code>font-color</code>",
      "<code>text-color</code>"
     ],
     "a": 1,
     "why": "La propriété <code>color</code> définit la couleur du texte. <code>background-color</code> définit la couleur de fond."
    },
    {
     "q": "Quelle unité est relative à la taille de police de la racine du document ?",
     "options": [
      "<code>em</code>",
      "<code>px</code>",
      "<code>rem</code>",
      "<code>vh</code>"
     ],
     "a": 2,
     "why": "L'unité <code>rem</code> (root em) est relative à la taille de police de l'élément racine (<code>&lt;html&gt;</code>)."
    },
    {
     "q": "Quelle propriété contrôle l'espace entre le contenu et la bordure d'un élément ?",
     "options": [
      "<code>margin</code>",
      "<code>padding</code>",
      "<code>border</code>",
      "<code>spacing</code>"
     ],
     "a": 1,
     "why": "Le <code>padding</code> est le rembourrage interne (entre le contenu et la bordure). La <code>margin</code> est la marge externe."
    },
    {
     "q": "Quelle valeur de <code>position</code> place un élément relativement à son parent positionné ?",
     "options": [
      "<code>static</code>",
      "<code>relative</code>",
      "<code>absolute</code>",
      "<code>fixed</code>"
     ],
     "a": 2,
     "why": "Un élément <code>position: absolute;</code> est positionné relativement à son ancêtre le plus proche qui a une position autre que static."
    },
    {
     "q": "Quelle propriété active le mode flexbox sur un conteneur ?",
     "options": [
      "<code>display: block;</code>",
      "<code>display: flex;</code>",
      "<code>flex: 1;</code>",
      "<code>position: flex;</code>"
     ],
     "a": 1,
     "why": "La valeur <code>display: flex;</code> active le mode flexbox sur le conteneur."
    }
   ],
   "bac": [
    {
     "title": "Mise en forme d'une page (écrit)",
     "points": "5 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice d'entraînement rédigé pour ce site, au format de l'épreuve écrite STI.</i>"
      },
      {
       "t": "p",
       "html": "On dispose de la page HTML suivante (extrait) :"
      },
      {
       "t": "pre",
       "code": "<header id=\"en-tete\">\n    <h1>BAC Info</h1>\n    <nav class=\"menu\">\n        <a href=\"#\">Accueil</a>\n        <a href=\"#\">Cours</a>\n        <a href=\"#\">Exercices</a>\n    </nav>\n</header>\n<main>\n    <article class=\"carte\">\n        <h2>Chapitre 1</h2>\n        <p>Contenu du chapitre...</p>\n    </article>\n</main>",
       "label": "HTML"
      },
      {
       "t": "p",
       "html": "Écrire la feuille de style CSS qui :"
      },
      {
       "t": "ol",
       "items": [
        "Donne à l'en-tête un fond violet (#6c3fd1), du texte blanc, un rembourrage de 15px.",
        "Met le titre <code>&lt;h1&gt;</code> en 2em, centré.",
        "Transforme le menu en flexbox horizontal, éléments espacés, liens sans soulignement et blancs.",
        "Style la carte : fond blanc, bordure 1px solid #ddd, rayon 8px, rembourrage 20px, marge basse 15px.",
        "Au survol d'un lien du menu, souligne le texte."
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "Feuille de style CSS"
      },
      {
       "t": "pre",
       "code": "#en-tete {\n    background-color: #6c3fd1;\n    color: white;\n    padding: 15px;\n}\n\n#en-tete h1 {\n    font-size: 2em;\n    text-align: center;\n}\n\n.menu {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    gap: 10px;\n}\n\n.menu a {\n    text-decoration: none;\n    color: white;\n}\n\n.menu a:hover {\n    text-decoration: underline;\n}\n\n.carte {\n    background-color: white;\n    border: 1px solid #ddd;\n    border-radius: 8px;\n    padding: 20px;\n    margin-bottom: 15px;\n}",
       "label": "CSS"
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
         "1) En-tête : fond, couleur, rembourrage",
         "1 pt"
        ],
        [
         "2) Titre h1 : taille et alignement",
         "0,5 pt"
        ],
        [
         "3) Menu en flexbox avec espacement",
         "1,5 pt"
        ],
        [
         "4) Liens : sans soulignement, couleur, survol",
         "1 pt"
        ],
        [
         "5) Carte : fond, bordure, rayon, rembourrage, marge",
         "1 pt"
        ]
       ]
      }
     ]
    },
    {
     "title": "Exercice pratique — Mettre en forme une page (pratique)",
     "points": "5 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice pratique : appliquer une feuille de style à une page existante.</i>"
      },
      {
       "t": "p",
       "html": "On dispose d'une page HTML simple (titre, paragraphe, liste, image). Réaliser la feuille de style CSS qui :"
      },
      {
       "t": "ol",
       "items": [
        "Définit une police sans-serif pour tout le document et une couleur de texte #333.",
        "Centre le titre et le met en violet (#6c3fd1).",
        "Donne au paragraphe une largeur maximale de 600px et le centre horizontalement.",
        "Style la liste avec des puces carrées.",
        "Arrondit l'image (border-radius: 8px) et la centre."
       ]
      },
      {
       "t": "p",
       "html": "Tester le rendu dans un navigateur."
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "Feuille de style CSS"
      },
      {
       "t": "pre",
       "code": "body {\n    font-family: Arial, sans-serif;\n    color: #333;\n    line-height: 1.6;\n}\n\nh1 {\n    color: #6c3fd1;\n    text-align: center;\n}\n\np {\n    max-width: 600px;\n    margin: 0 auto 15px;\n}\n\nul {\n    list-style: square;\n}\n\nimg {\n    display: block;\n    margin: 0 auto;\n    border-radius: 8px;\n}",
       "label": "CSS"
      },
      {
       "t": "p",
       "html": "Vérification : le rendu est propre, lisible et cohérent sur écran."
      }
     ]
    }
   ],
   "id": "03"
  },
  {
   "num": 4,
   "title": "JavaScript",
   "subtitle": "Ajouter de l'interactivité aux pages web : variables et types, opérateurs, conditions, boucles, fonctions, tableaux, objets, événements, accès au DOM et validation de formulaire.",
   "tags": [
    "JavaScript",
    "variables",
    "types",
    "conditions",
    "boucles",
    "fonctions",
    "tableaux",
    "objets",
    "événements",
    "DOM",
    "validation"
   ],
   "summary": [
    {
     "t": "note",
     "kind": "info",
     "html": "<b>JavaScript</b> est le langage de programmation qui rend les pages web <b>interactives</b>. Il s'exécute dans le navigateur et permet de modifier le contenu, de réagir aux actions de l'utilisateur et de valider les formulaires.",
     "title": "Définition"
    },
    {
     "t": "p",
     "html": "JavaScript est un langage interprété, faiblement typé, sensible à la casse. Il s'intègre dans une page HTML via la balise <code>&lt;script&gt;</code> (en fin de body ou avec <code>defer</code>)."
    },
    {
     "t": "ul",
     "items": [
      "Variables : <code>let</code> (réassignable), <code>const</code> (constante), <code>var</code> (ancien).",
      "Types : Number, String, Boolean, null, undefined, Object, Array.",
      "Opérateurs : arithmétiques (+, -, *, /, %), de comparaison (==, ===, !=, <, >), logiques (&&, ||, !).",
      "Conditions : <code>if / else if / else</code>, <code>switch</code>, opérateur ternaire.",
      "Boucles : <code>for</code>, <code>while</code>, <code>do...while</code>, <code>for...of</code>.",
      "Fonctions : déclaration, expression, fléchée (<code>=></code>).",
      "Tableaux : <code>[]</code>, méthodes push, pop, map, filter, forEach.",
      "Objets : <code>{}</code>, propriétés et méthodes.",
      "Événements : clic, saisie, soumission, chargement.",
      "DOM : <code>document.getElementById</code>, <code>querySelector</code>, modification du contenu et des styles."
     ]
    },
    {
     "t": "table",
     "head": [
      "Mot-clé",
      "Portée",
      "Réassignable",
      "Usage"
     ],
     "rows": [
      [
       "<code>let</code>",
       "bloc",
       "oui",
       "variable locale"
      ],
      [
       "<code>const</code>",
       "bloc",
       "non",
       "constante"
      ],
      [
       "<code>var</code>",
       "fonction",
       "oui",
       "ancien (à éviter)"
      ]
     ]
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Schéma d'un événement : l'utilisateur agit sur la page, le script réagit.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Schema d'un evenement entre la page et le script\"><rect x=\"40\" y=\"30\" width=\"160\" height=\"140\" rx=\"10\" fill=\"rgba(216,167,255,.12)\" stroke=\"#d8a7ff\" stroke-width=\"1.5\"/><text x=\"120\" y=\"55\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"13\" font-weight=\"700\">Page HTML</text><rect x=\"70\" y=\"75\" width=\"100\" height=\"30\" rx=\"6\" fill=\"rgba(255,255,255,.06)\" stroke=\"#a99cc8\" stroke-width=\"1\"/><text x=\"120\" y=\"95\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"11\">bouton</text><rect x=\"70\" y=\"115\" width=\"100\" height=\"30\" rx=\"6\" fill=\"rgba(255,255,255,.06)\" stroke=\"#a99cc8\" stroke-width=\"1\"/><text x=\"120\" y=\"135\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"11\">champ input</text><rect x=\"280\" y=\"30\" width=\"160\" height=\"140\" rx=\"10\" fill=\"rgba(127,227,176,.12)\" stroke=\"#7fe3b0\" stroke-width=\"1.5\"/><text x=\"360\" y=\"55\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"13\" font-weight=\"700\">Script JS</text><rect x=\"310\" y=\"75\" width=\"100\" height=\"30\" rx=\"6\" fill=\"rgba(255,255,255,.06)\" stroke=\"#a99cc8\" stroke-width=\"1\"/><text x=\"360\" y=\"95\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"11\">addEventListener</text><rect x=\"310\" y=\"115\" width=\"100\" height=\"30\" rx=\"6\" fill=\"rgba(255,255,255,.06)\" stroke=\"#a99cc8\" stroke-width=\"1\"/><text x=\"360\" y=\"135\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"11\">fonction</text><line x1=\"170\" y1=\"90\" x2=\"280\" y2=\"90\" stroke=\"#d8a7ff\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><text x=\"225\" y=\"82\" text-anchor=\"middle\" fill=\"#d8a7ff\" font-size=\"10\">clic</text><line x1=\"280\" y1=\"130\" x2=\"170\" y2=\"130\" stroke=\"#7fe3b0\" stroke-width=\"1.5\" marker-end=\"url(#arrow2)\"/><text x=\"225\" y=\"148\" text-anchor=\"middle\" fill=\"#7fe3b0\" font-size=\"10\">action</text><defs><marker id=\"arrow\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#d8a7ff\"/></marker><marker id=\"arrow2\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#7fe3b0\"/></marker></defs><text x=\"240\" y=\"190\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">L'utilisateur declenche un evenement ; le script reagit.</text></svg></figcaption></figure>"
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac STI, on demande souvent de valider un formulaire en JavaScript (vérifier les champs obligatoires, l'e-mail, la longueur) et de manipuler le DOM. Vérifie la syntaxe et la casse.",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "h",
     "html": "1. Intégrer JavaScript dans une page"
    },
    {
     "t": "p",
     "html": "JavaScript s'insère dans une page HTML avec la balise <code>&lt;script&gt;</code>. On place le script en fin de <code>&lt;body&gt;</code> ou on utilise l'attribut <code>defer</code> dans le head."
    },
    {
     "t": "pre",
     "code": "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n    <meta charset=\"utf-8\">\n    <title>Page JS</title>\n</head>\n<body>\n    <h1 id=\"titre\">Bonjour</h1>\n    <button id=\"btn\">Cliquez</button>\n\n    <script>\n        // Code JavaScript ici\n        console.log(\"Page chargée\");\n    </script>\n</body>\n</html>",
     "label": "HTML"
    },
    {
     "t": "pre",
     "code": "// Fichier externe : script.js\n<script src=\"script.js\" defer></script>",
     "label": "HTML"
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "Préférer les fichiers externes pour réutiliser le code et séparer la logique de la présentation.",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "2. Variables et types"
    },
    {
     "t": "p",
     "html": "JavaScript possède trois mots-clés pour déclarer des variables : <code>let</code>, <code>const</code> et <code>var</code>. Les types sont dynamiques."
    },
    {
     "t": "pre",
     "code": "// Déclaration de variables\nlet age = 17;\nconst nom = \"Amine\";\nvar ancien = true; // à éviter\n\n// Types primitifs\nlet entier = 42;          // Number\nlet decimal = 3.14;       // Number\nlet texte = \"Bonjour\";    // String\nlet actif = true;         // Boolean\nlet vide = null;          // null\nlet nonDefini;            // undefined\n\n// Template literals\nlet message = `Bonjour ${nom}, tu as ${age} ans.`;\nconsole.log(message);",
     "label": "JavaScript"
    },
    {
     "t": "table",
     "head": [
      "Type",
      "Exemple",
      "Remarque"
     ],
     "rows": [
      [
       "Number",
       "<code>42</code>, <code>3.14</code>",
       "entiers et décimaux"
      ],
      [
       "String",
       "<code>\"texte\"</code>, <code>'texte'</code>, <code>`texte`</code>",
       "chaînes de caractères"
      ],
      [
       "Boolean",
       "<code>true</code>, <code>false</code>",
       "valeur logique"
      ],
      [
       "null",
       "<code>null</code>",
       "absence volontaire de valeur"
      ],
      [
       "undefined",
       "<code>undefined</code>",
       "variable non initialisée"
      ],
      [
       "Object",
       "<code>{}</code>",
       "objet ou tableau"
      ]
     ]
    },
    {
     "t": "h",
     "html": "3. Opérateurs"
    },
    {
     "t": "p",
     "html": "Les opérateurs permettent de calculer, comparer et combiner des valeurs. L'égalité stricte (<code>===</code>) compare valeur et type."
    },
    {
     "t": "pre",
     "code": "// Arithmétiques\nlet a = 10, b = 3;\nconsole.log(a + b);  // 13\nconsole.log(a - b);  // 7\nconsole.log(a * b);  // 30\nconsole.log(a / b);  // 3.333...\nconsole.log(a % b);  // 1 (modulo)\nconsole.log(a ** b); // 1000 (puissance)\n\n// Comparaison\nconsole.log(5 == \"5\");   // true (égalité faible)\nconsole.log(5 === \"5\");  // false (égalité stricte)\nconsole.log(5 !== 3);     // true\n\n// Logiques\nlet x = true, y = false;\nconsole.log(x && y);  // false (ET)\nconsole.log(x || y);  // true (OU)\nconsole.log(!x);      // false (NON)",
     "label": "JavaScript"
    },
    {
     "t": "h",
     "html": "4. Conditions"
    },
    {
     "t": "p",
     "html": "Les conditions permettent d'exécuter du code selon une expression booléenne. On utilise <code>if / else if / else</code>, <code>switch</code> ou l'opérateur ternaire."
    },
    {
     "t": "pre",
     "code": "let note = 14;\n\nif (note >= 16) {\n    console.log(\"Très bien\");\n} else if (note >= 10) {\n    console.log(\"Admis\");\n} else {\n    console.log(\"Échec\");\n}\n\n// Opérateur ternaire\nlet mention = (note >= 10) ? \"Admis\" : \"Échec\";\n\n// switch\nlet jour = 3;\nswitch (jour) {\n    case 1: console.log(\"Lundi\"); break;\n    case 2: console.log(\"Mardi\"); break;\n    case 3: console.log(\"Mercredi\"); break;\n    default: console.log(\"Autre\");\n}",
     "label": "JavaScript"
    },
    {
     "t": "h",
     "html": "5. Boucles"
    },
    {
     "t": "p",
     "html": "Les boucles répètent un bloc d'instructions. On utilise <code>for</code>, <code>while</code>, <code>do...while</code> et <code>for...of</code>."
    },
    {
     "t": "pre",
     "code": "// Boucle for\nfor (let i = 0; i < 5; i++) {\n    console.log(i); // 0 1 2 3 4\n}\n\n// Boucle while\nlet j = 0;\nwhile (j < 3) {\n    console.log(j);\n    j++;\n}\n\n// Boucle for...of (tableaux)\nlet fruits = [\"pomme\", \"banane\", \"orange\"];\nfor (let fruit of fruits) {\n    console.log(fruit);\n}",
     "label": "JavaScript"
    },
    {
     "t": "h",
     "html": "6. Fonctions"
    },
    {
     "t": "p",
     "html": "Une fonction est un bloc de code réutilisable. On peut la déclarer, l'exprimer ou utiliser une fonction fléchée."
    },
    {
     "t": "pre",
     "code": "// Déclaration\nfunction addition(a, b) {\n    return a + b;\n}\nconsole.log(addition(3, 4)); // 7\n\n// Expression\nconst carre = function(x) {\n    return x * x;\n};\n\n// Fonction fléchée\nconst double = (x) => x * 2;\nconsole.log(double(5)); // 10\n\n// Paramètres par défaut\nfunction saluer(nom = \"visiteur\") {\n    return `Bonjour ${nom}`;\n}",
     "label": "JavaScript"
    },
    {
     "t": "h",
     "html": "7. Tableaux"
    },
    {
     "t": "p",
     "html": "Un tableau est une liste ordonnée de valeurs. On y accède par indice (à partir de 0). Les méthodes courantes : push, pop, shift, unshift, map, filter, forEach."
    },
    {
     "t": "pre",
     "code": "let notes = [14, 12, 16, 9];\nconsole.log(notes[0]); // 14\nconsole.log(notes.length); // 4\n\nnotes.push(18);        // ajoute à la fin\nnotes.pop();           // retire le dernier\n\n// Parcourir\nnotes.forEach(function(n) {\n    console.log(n);\n});\n\n// Transformer\nlet doubles = notes.map(n => n * 2);\n\n// Filtrer\nlet admis = notes.filter(n => n >= 10);\n\n// Rechercher\nlet index = notes.indexOf(16);",
     "label": "JavaScript"
    },
    {
     "t": "h",
     "html": "8. Objets"
    },
    {
     "t": "p",
     "html": "Un objet est une collection de propriétés (clé : valeur). On y accède avec le point ou les crochets."
    },
    {
     "t": "pre",
     "code": "let etudiant = {\n    nom: \"Amine\",\n    classe: \"3e SI\",\n    notes: [14, 12, 16],\n    moyenne: function() {\n        let s = this.notes.reduce((a, b) => a + b, 0);\n        return s / this.notes.length;\n    }\n};\n\nconsole.log(etudiant.nom);        // Amine\nconsole.log(etudiant[\"classe\"]);  // 3e SI\nconsole.log(etudiant.moyenne());  // 14\n\n// Ajouter / modifier\netudiant.age = 17;\netudiant.classe = \"4e SI\";",
     "label": "JavaScript"
    },
    {
     "t": "h",
     "html": "9. Événements"
    },
    {
     "t": "p",
     "html": "Les événements permettent de réagir aux actions de l'utilisateur : clic, saisie, soumission, survol, chargement."
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Schéma d'un événement : l'utilisateur agit sur la page, le script réagit.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Schema d'un evenement entre la page et le script\"><rect x=\"40\" y=\"30\" width=\"160\" height=\"140\" rx=\"10\" fill=\"rgba(216,167,255,.12)\" stroke=\"#d8a7ff\" stroke-width=\"1.5\"/><text x=\"120\" y=\"55\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"13\" font-weight=\"700\">Page HTML</text><rect x=\"70\" y=\"75\" width=\"100\" height=\"30\" rx=\"6\" fill=\"rgba(255,255,255,.06)\" stroke=\"#a99cc8\" stroke-width=\"1\"/><text x=\"120\" y=\"95\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"11\">bouton</text><rect x=\"70\" y=\"115\" width=\"100\" height=\"30\" rx=\"6\" fill=\"rgba(255,255,255,.06)\" stroke=\"#a99cc8\" stroke-width=\"1\"/><text x=\"120\" y=\"135\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"11\">champ input</text><rect x=\"280\" y=\"30\" width=\"160\" height=\"140\" rx=\"10\" fill=\"rgba(127,227,176,.12)\" stroke=\"#7fe3b0\" stroke-width=\"1.5\"/><text x=\"360\" y=\"55\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"13\" font-weight=\"700\">Script JS</text><rect x=\"310\" y=\"75\" width=\"100\" height=\"30\" rx=\"6\" fill=\"rgba(255,255,255,.06)\" stroke=\"#a99cc8\" stroke-width=\"1\"/><text x=\"360\" y=\"95\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"11\">addEventListener</text><rect x=\"310\" y=\"115\" width=\"100\" height=\"30\" rx=\"6\" fill=\"rgba(255,255,255,.06)\" stroke=\"#a99cc8\" stroke-width=\"1\"/><text x=\"360\" y=\"135\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"11\">fonction</text><line x1=\"170\" y1=\"90\" x2=\"280\" y2=\"90\" stroke=\"#d8a7ff\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><text x=\"225\" y=\"82\" text-anchor=\"middle\" fill=\"#d8a7ff\" font-size=\"10\">clic</text><line x1=\"280\" y1=\"130\" x2=\"170\" y2=\"130\" stroke=\"#7fe3b0\" stroke-width=\"1.5\" marker-end=\"url(#arrow2)\"/><text x=\"225\" y=\"148\" text-anchor=\"middle\" fill=\"#7fe3b0\" font-size=\"10\">action</text><defs><marker id=\"arrow\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#d8a7ff\"/></marker><marker id=\"arrow2\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#7fe3b0\"/></marker></defs><text x=\"240\" y=\"190\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">L'utilisateur declenche un evenement ; le script reagit.</text></svg></figcaption></figure>"
    },
    {
     "t": "pre",
     "code": "// Ajouter un écouteur d'événement\nlet btn = document.getElementById(\"btn\");\nbtn.addEventListener(\"click\", function() {\n    console.log(\"Bouton cliqué\");\n});\n\n// Événement sur un champ\nlet input = document.getElementById(\"nom\");\ninput.addEventListener(\"input\", function(e) {\n    console.log(\"Saisie :\", e.target.value);\n});\n\n// Soumission de formulaire\nlet form = document.getElementById(\"form\");\nform.addEventListener(\"submit\", function(e) {\n    e.preventDefault(); // empêche l'envoi\n    console.log(\"Formulaire soumis\");\n});",
     "label": "JavaScript"
    },
    {
     "t": "table",
     "head": [
      "Événement",
      "Déclenché quand"
     ],
     "rows": [
      [
       "<code>click</code>",
       "clic sur un élément"
      ],
      [
       "<code>input</code>",
       "saisie dans un champ"
      ],
      [
       "<code>change</code>",
       "changement de valeur"
      ],
      [
       "<code>submit</code>",
       "soumission d'un formulaire"
      ],
      [
       "<code>mouseover</code>",
       "survol d'un élément"
      ],
      [
       "<code>load</code>",
       "chargement de la page"
      ],
      [
       "<code>keydown</code>",
       "touche pressée"
      ]
     ]
    },
    {
     "t": "h",
     "html": "10. Accès au DOM"
    },
    {
     "t": "p",
     "html": "Le DOM (Document Object Model) est la représentation en mémoire de la page HTML. JavaScript peut le lire et le modifier."
    },
    {
     "t": "pre",
     "code": "// Sélectionner des éléments\ndocument.getElementById(\"titre\");\ndocument.querySelector(\".carte\");\ndocument.querySelectorAll(\"p\");\n\n// Modifier le contenu\ndocument.getElementById(\"titre\").textContent = \"Nouveau titre\";\ndocument.getElementById(\"titre\").innerHTML = \"<em>Titre</em>\";\n\n// Modifier les styles\ndocument.getElementById(\"titre\").style.color = \"red\";\n\n// Ajouter / supprimer des classes\ndocument.getElementById(\"titre\").classList.add(\"actif\");\ndocument.getElementById(\"titre\").classList.remove(\"cache\");\n\n// Créer un élément\nlet p = document.createElement(\"p\");\np.textContent = \"Nouveau paragraphe\";\ndocument.body.appendChild(p);",
     "label": "JavaScript"
    },
    {
     "t": "h",
     "html": "11. Validation d'un formulaire"
    },
    {
     "t": "p",
     "html": "JavaScript permet de valider les données d'un formulaire avant l'envoi au serveur, pour améliorer l'expérience utilisateur."
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Logigramme d'une validation de formulaire : lire, tester, afficher erreur ou envoyer.<figcaption><svg viewBox=\"0 0 480 220\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Logigramme d'une validation de formulaire\"><ellipse cx=\"240\" cy=\"25\" rx=\"50\" ry=\"18\" fill=\"rgba(216,167,255,.18)\" stroke=\"#d8a7ff\" stroke-width=\"1.5\"/><text x=\"240\" y=\"30\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"11\" font-weight=\"700\">Debut</text><line x1=\"240\" y1=\"43\" x2=\"240\" y2=\"60\" stroke=\"#a99cc8\" stroke-width=\"1.2\"/><rect x=\"170\" y=\"60\" width=\"140\" height=\"30\" rx=\"6\" fill=\"rgba(255,255,255,.04)\" stroke=\"#a99cc8\" stroke-width=\"1\"/><text x=\"240\" y=\"80\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"11\">Lire les champs</text><line x1=\"240\" y1=\"90\" x2=\"240\" y2=\"105\" stroke=\"#a99cc8\" stroke-width=\"1.2\"/><polygon points=\"240,105 300,130 240,155 180,130\" fill=\"rgba(255,211,127,.12)\" stroke=\"#ffd37f\" stroke-width=\"1.5\"/><text x=\"240\" y=\"134\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"10\">Champs valides ?</text><line x1=\"300\" y1=\"130\" x2=\"360\" y2=\"130\" stroke=\"#7fe3b0\" stroke-width=\"1.2\"/><text x=\"325\" y=\"122\" fill=\"#7fe3b0\" font-size=\"10\">oui</text><rect x=\"360\" y=\"115\" width=\"90\" height=\"30\" rx=\"6\" fill=\"rgba(127,227,176,.16)\" stroke=\"#7fe3b0\" stroke-width=\"1.5\"/><text x=\"405\" y=\"135\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"10\">Envoyer</text><line x1=\"180\" y1=\"130\" x2=\"120\" y2=\"130\" stroke=\"#ff9aa2\" stroke-width=\"1.2\"/><text x=\"150\" y=\"122\" fill=\"#ff9aa2\" font-size=\"10\">non</text><rect x=\"30\" y=\"115\" width=\"90\" height=\"30\" rx=\"6\" fill=\"rgba(255,154,162,.12)\" stroke=\"#ff9aa2\" stroke-width=\"1.5\"/><text x=\"75\" y=\"135\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"10\">Afficher erreur</text><line x1=\"75\" y1=\"145\" x2=\"75\" y2=\"170\" stroke=\"#ff9aa2\" stroke-width=\"1.2\"/><line x1=\"75\" y1=\"170\" x2=\"240\" y2=\"170\" stroke=\"#ff9aa2\" stroke-width=\"1.2\"/><line x1=\"240\" y1=\"170\" x2=\"240\" y2=\"105\" stroke=\"#ff9aa2\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><ellipse cx=\"405\" cy=\"175\" rx=\"50\" ry=\"18\" fill=\"rgba(127,227,176,.18)\" stroke=\"#7fe3b0\" stroke-width=\"1.5\"/><text x=\"405\" y=\"180\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"11\" font-weight=\"700\">Fin</text><line x1=\"405\" y1=\"145\" x2=\"405\" y2=\"157\" stroke=\"#7fe3b0\" stroke-width=\"1.2\"/><text x=\"240\" y=\"210\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Validation : lire, tester, afficher erreur ou envoyer.</text></svg></figcaption></figure>"
    },
    {
     "t": "pre",
     "code": "function validerFormulaire() {\n    let nom = document.getElementById(\"nom\").value.trim();\n    let email = document.getElementById(\"email\").value.trim();\n    let mdp = document.getElementById(\"mdp\").value;\n    let erreur = \"\";\n\n    if (nom === \"\") {\n        erreur += \"Le nom est obligatoire.\\n\";\n    }\n    if (!email.includes(\"@\")) {\n        erreur += \"E-mail invalide.\\n\";\n    }\n    if (mdp.length < 8) {\n        erreur += \"Mot de passe trop court (8 min).\\n\";\n    }\n\n    if (erreur !== \"\") {\n        alert(erreur);\n        return false;\n    }\n    return true;\n}",
     "label": "JavaScript"
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Pour un exercice type BAC : associe un script JavaScript à une page HTML pour valider un formulaire et manipuler le DOM. Le correcteur vérifie la logique, la syntaxe et le comportement.",
     "title": "Le conseil BAC"
    }
   ],
   "exercises": [
    {
     "title": "Calcul de la moyenne",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Écrire une fonction JavaScript <code>moyenne(notes)</code> qui prend un tableau de nombres et retourne la moyenne. Tester avec <code>[14, 12, 16, 9]</code>."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On utilise <code>reduce</code> pour sommer les éléments puis on divise par la longueur du tableau."
       },
       {
        "t": "pre",
        "code": "function moyenne(notes) {\n    let somme = notes.reduce((a, b) => a + b, 0);\n    return somme / notes.length;\n}\n\nconsole.log(moyenne([14, 12, 16, 9])); // 12.75",
        "label": "JavaScript"
       }
      ]
     },
     "id": "04-ex1"
    },
    {
     "title": "Affichage conditionnel",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Écrire un script qui affiche dans la console « Admis » si la note est supérieure ou égale à 10, sinon « Échec ». Tester avec les notes 14 et 8."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On utilise une condition <code>if / else</code> sur la note."
       },
       {
        "t": "pre",
        "code": "function afficher(note) {\n    if (note >= 10) {\n        console.log(\"Admis\");\n    } else {\n        console.log(\"Échec\");\n    }\n}\n\nafficher(14);\nafficher(8);",
        "label": "JavaScript"
       }
      ]
     },
     "id": "04-ex2"
    },
    {
     "title": "Parcourir un tableau",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Écrire un script qui parcourt un tableau de prénoms <code>[\"Amine\", \"Sara\", \"Omar\"]</code> et affiche chaque prénom dans la console avec son indice (ex. : « 0 : Amine »)."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On utilise une boucle <code>for</code> avec l'indice ou <code>forEach</code>."
       },
       {
        "t": "pre",
        "code": "let prenoms = [\"Amine\", \"Sara\", \"Omar\"];\nfor (let i = 0; i < prenoms.length; i++) {\n    console.log(i + \" : \" + prenoms[i]);\n}",
        "label": "JavaScript"
       }
      ]
     },
     "id": "04-ex3"
    },
    {
     "title": "Validation d'un formulaire",
     "level": "Difficile",
     "statement": [
      {
       "t": "p",
       "html": "Écrire une fonction JavaScript <code>valider()</code> qui vérifie qu'un champ nom n'est pas vide et qu'un champ e-mail contient « @ ». La fonction retourne <code>true</code> si tout est valide, sinon <code>false</code> et affiche un message d'erreur."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On récupère les valeurs avec <code>document.getElementById</code>, on teste avec des conditions et on retourne un booléen."
       },
       {
        "t": "pre",
        "code": "function valider() {\n    let nom = document.getElementById(\"nom\").value.trim();\n    let email = document.getElementById(\"email\").value.trim();\n    if (nom === \"\" ) {\n        alert(\"Le nom est obligatoire.\");\n        return false;\n    }\n    if (!email.includes(\"@\")) {\n        alert(\"E-mail invalide.\");\n        return false;\n    }\n    return true;\n}",
        "label": "JavaScript"
       }
      ]
     },
     "id": "04-ex4"
    }
   ],
   "quiz": [
    {
     "q": "Quel mot-clé déclare une variable dont la valeur ne peut pas être réassignée ?",
     "options": [
      "<code>let</code>",
      "<code>var</code>",
      "<code>const</code>",
      "<code>static</code>"
     ],
     "a": 2,
     "why": "Le mot-clé <code>const</code> déclare une constante : sa valeur ne peut pas être réassignée après initialisation."
    },
    {
     "q": "Quelle est la différence entre <code>==</code> et <code>===</code> ?",
     "options": [
      "Aucune différence",
      "<code>===</code> compare aussi le type",
      "<code>==</code> est plus strict",
      "<code>===</code> est obsolète"
     ],
     "a": 1,
     "why": "L'opérateur <code>===</code> (égalité stricte) compare la valeur ET le type, contrairement à <code>==</code>."
    },
    {
     "q": "Quelle méthode permet d'ajouter un élément à la fin d'un tableau ?",
     "options": [
      "<code>push()</code>",
      "<code>pop()</code>",
      "<code>shift()</code>",
      "<code>unshift()</code>"
     ],
     "a": 0,
     "why": "La méthode <code>push()</code> ajoute un élément à la fin du tableau. <code>pop()</code> retire le dernier."
    },
    {
     "q": "Quelle méthode du DOM permet de sélectionner un élément par son identifiant ?",
     "options": [
      "<code>querySelector()</code>",
      "<code>getElementById()</code>",
      "<code>getElementsByClassName()</code>",
      "<code>createElement()</code>"
     ],
     "a": 1,
     "why": "La méthode <code>getElementById()</code> sélectionne l'élément dont l'attribut id correspond."
    },
    {
     "q": "Comment empêcher l'envoi par défaut d'un formulaire en JavaScript ?",
     "options": [
      "<code>e.stopPropagation()</code>",
      "<code>e.preventDefault()</code>",
      "<code>return false</code> seul",
      "<code>form.cancel()</code>"
     ],
     "a": 1,
     "why": "La méthode <code>e.preventDefault()</code> empêche le comportement par défaut (envoi du formulaire)."
    }
   ],
   "bac": [
    {
     "title": "Validation d'un formulaire d'inscription (écrit)",
     "points": "5 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice d'entraînement rédigé pour ce site, au format de l'épreuve écrite STI.</i>"
      },
      {
       "t": "p",
       "html": "On dispose du formulaire HTML suivant :"
      },
      {
       "t": "pre",
       "code": "<form id=\"form\" onsubmit=\"return valider()\">\n    <label for=\"nom\">Nom :</label>\n    <input type=\"text\" id=\"nom\" name=\"nom\">\n    <br>\n    <label for=\"email\">E-mail :</label>\n    <input type=\"email\" id=\"email\" name=\"email\">\n    <br>\n    <label for=\"mdp\">Mot de passe :</label>\n    <input type=\"password\" id=\"mdp\" name=\"mdp\">\n    <br>\n    <button type=\"submit\">S'inscrire</button>\n</form>\n<p id=\"msg\"></p>",
       "label": "HTML"
      },
      {
       "t": "p",
       "html": "Écrire la fonction JavaScript <code>valider()</code> qui :"
      },
      {
       "t": "ol",
       "items": [
        "Récupère les valeurs des champs nom, email et mdp.",
        "Vérifie que le nom n'est pas vide.",
        "Vérifie que l'e-mail contient le caractère « @ ».",
        "Vérifie que le mot de passe fait au moins 8 caractères.",
        "Si une erreur existe, affiche le message dans l'élément <code>#msg</code> et retourne <code>false</code> ; sinon retourne <code>true</code>."
       ]
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "Fonction JavaScript"
      },
      {
       "t": "pre",
       "code": "function valider() {\n    let nom = document.getElementById(\"nom\").value.trim();\n    let email = document.getElementById(\"email\").value.trim();\n    let mdp = document.getElementById(\"mdp\").value;\n    let msg = document.getElementById(\"msg\");\n    let erreurs = [];\n\n    if (nom === \"\") {\n        erreurs.push(\"Le nom est obligatoire.\");\n    }\n    if (!email.includes(\"@\")) {\n        erreurs.push(\"E-mail invalide.\");\n    }\n    if (mdp.length < 8) {\n        erreurs.push(\"Mot de passe : 8 caractères minimum.\");\n    }\n\n    if (erreurs.length > 0) {\n        msg.textContent = erreurs.join(\" \");\n        msg.style.color = \"red\";\n        return false;\n    }\n    msg.textContent = \"Inscription réussie !\";\n    msg.style.color = \"green\";\n    return true;\n}",
       "label": "JavaScript"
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
         "1) Récupération des valeurs des champs",
         "0,5 pt"
        ],
        [
         "2) Vérification du nom non vide",
         "1 pt"
        ],
        [
         "3) Vérification de l'e-mail (présence de @)",
         "1 pt"
        ],
        [
         "4) Vérification de la longueur du mot de passe",
         "1 pt"
        ],
        [
         "5) Affichage du message et retour booléen",
         "1,5 pt"
        ]
       ]
      }
     ]
    },
    {
     "title": "Exercice pratique — Interactivité d'une page (pratique)",
     "points": "5 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice pratique : ajouter de l'interactivité à une page web.</i>"
      },
      {
       "t": "p",
       "html": "Réaliser une page avec un compteur : un bouton « + » incrémente un nombre affiché, un bouton « − » le décrémente, et un bouton « Réinitialiser » remet à 0. Le nombre ne doit pas descendre sous 0."
      },
      {
       "t": "p",
       "html": "Tester dans un navigateur."
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "Page HTML + JavaScript"
      },
      {
       "t": "pre",
       "code": "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n    <meta charset=\"utf-8\">\n    <title>Compteur</title>\n</head>\n<body>\n    <h1>Compteur : <span id=\"valeur\">0</span></h1>\n    <button id=\"plus\">+</button>\n    <button id=\"moins\">-</button>\n    <button id=\"reset\">Réinitialiser</button>\n\n    <script>\n        let valeur = 0;\n        const affichage = document.getElementById(\"valeur\");\n        document.getElementById(\"plus\").addEventListener(\"click\", function() {\n            valeur++;\n            affichage.textContent = valeur;\n        });\n        document.getElementById(\"moins\").addEventListener(\"click\", function() {\n            if (valeur > 0) {\n                valeur--;\n                affichage.textContent = valeur;\n            }\n        });\n        document.getElementById(\"reset\").addEventListener(\"click\", function() {\n            valeur = 0;\n            affichage.textContent = valeur;\n        });\n    </script>\n</body>\n</html>",
       "label": "HTML"
      },
      {
       "t": "p",
       "html": "Vérification : les boutons incrémentent, décrémentent (sans descendre sous 0) et réinitialisent correctement."
      }
     ]
    }
   ],
   "id": "04"
  },
  {
   "num": 5,
   "title": "PHP (sites web dynamiques)",
   "subtitle": "Créer des sites web dynamiques : principe, syntaxe de base, variables, conditions et boucles, tableaux, formulaires et superglobales, connexion MySQL, requêtes SQL, sessions.",
   "tags": [
    "PHP",
    "dynamique",
    "variables",
    "conditions",
    "boucles",
    "tableaux",
    "formulaires",
    "superglobales",
    "MySQL",
    "PDO",
    "sessions",
    "sécurité"
   ],
   "videos": [
    {
     "title": "Création d'une BDD en utilisant MySQL.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Création d'une BDD en utilisant MySQL.webm"
    },
    {
     "title": "Environnement de Travail.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Environnement de Travail.webm"
    },
    {
     "title": "Exécution d'une requête SQL d'insertion.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Exécution d'une requête SQL d'insertion.webm"
    },
    {
     "title": "Exécution d'une requête SQL de modification.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Exécution d'une requête SQL de modification.webm"
    },
    {
     "title": "Exécution d'une requête SQL de recherche des données.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Exécution d'une requête SQL de recherche des données.webm"
    },
    {
     "title": "Exécution d'une requête SQL de suppression.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Exécution d'une requête SQL de suppression.webm"
    },
    {
     "title": "Fonction mysqli_connect().webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Fonction mysqli_connect().webm"
    },
    {
     "title": "Fonctions date-heure en PHP.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Fonctions date-heure en PHP.webm"
    },
    {
     "title": "La fonction isset().webm",
     "file": "STI\\Site Web Dynamique (PHP)\\La fonction isset().webm"
    },
    {
     "title": "La fonction require().webm",
     "file": "STI\\Site Web Dynamique (PHP)\\La fonction require().webm"
    },
    {
     "title": "Les Bases du langage PHP.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Les Bases du langage PHP.webm"
    },
    {
     "title": "Les Chaînes de Cractères en PHP.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Les Chaînes de Cractères en PHP.webm"
    },
    {
     "title": "Les fonctions mathématiques.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Les fonctions mathématiques.webm"
    },
    {
     "title": "Les méthodes d'envoie GET et POST.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Les méthodes d'envoie GET et POST.webm"
    },
    {
     "title": "Les opérateurs de transtypage.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Les opérateurs de transtypage.webm"
    },
    {
     "title": "Les structures de Contrôles (La structure if).webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Les structures de Contrôles (La structure if).webm"
    },
    {
     "title": "Les structures de Contrôles Itératives (for, while et do...while).webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Les structures de Contrôles Itératives (for, while et do...while).webm"
    },
    {
     "title": "Les Tableaux en PHP.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Les Tableaux en PHP.webm"
    },
    {
     "title": "Les variables superglobales $_POST et $_GET.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Les variables superglobales $_POST et $_GET.webm"
    },
    {
     "title": "Site Web Statique VS Site Web Dynamique.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Site Web Statique VS Site Web Dynamique.webm"
    },
    {
     "title": "Type D'objets en PHP.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Type D'objets en PHP.webm"
    }
   ],
   "summary": [
    {
     "t": "note",
     "kind": "info",
     "html": "<b>PHP</b> (Hypertext Preprocessor) est un langage de script <b>côté serveur</b> qui génère des pages HTML dynamiques. Le code PHP est exécuté par le serveur ; le navigateur ne reçoit que le HTML produit.",
     "title": "Définition"
    },
    {
     "t": "p",
     "html": "Un site dynamique génère son contenu à la demande (depuis une base de données ou selon l'utilisateur), contrairement à un site statique dont les pages sont fixes."
    },
    {
     "t": "ul",
     "items": [
      "Syntaxe : code PHP entre <code>&lt;?php ... ?&gt;</code>.",
      "Variables : préfixe <code>$</code> (ex. <code>$nom = \"Amine\";</code>).",
      "Types : chaînes, entiers, flottants, booléens, tableaux, null.",
      "Conditions : <code>if / elseif / else</code>, <code>switch</code>.",
      "Boucles : <code>for</code>, <code>while</code>, <code>foreach</code>.",
      "Tableaux : indexés (<code>$t[0]</code>) et associatifs (<code>$t[\"nom\"]</code>).",
      "Superglobales : <code>$_GET</code>, <code>$_POST</code>, <code>$_SESSION</code>, <code>$_SERVER</code>.",
      "Base de données : connexion avec PDO ou mysqli, requêtes préparées.",
      "Sessions : <code>session_start()</code> pour suivre un utilisateur."
     ]
    },
    {
     "t": "table",
     "head": [
      "Superglobale",
      "Contenu",
      "Usage"
     ],
     "rows": [
      [
       "<code>$_GET</code>",
       "paramètres de l'URL",
       "recherche, filtre"
      ],
      [
       "<code>$_POST</code>",
       "données d'un formulaire",
       "inscription, connexion"
      ],
      [
       "<code>$_SESSION</code>",
       "données de session",
       "utilisateur connecté"
      ],
      [
       "<code>$_SERVER</code>",
       "infos du serveur",
       "méthode, adresse IP"
      ],
      [
       "<code>$_FILES</code>",
       "fichiers uploadés",
       "photo de profil"
      ]
     ]
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Schéma d'un site dynamique : client, serveur web et base de données.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Schema client serveur base de donnees\"><rect x=\"30\" y=\"60\" width=\"110\" height=\"80\" rx=\"10\" fill=\"rgba(216,167,255,.12)\" stroke=\"#d8a7ff\" stroke-width=\"1.5\"/><text x=\"85\" y=\"95\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">Client</text><text x=\"85\" y=\"115\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"10\">navigateur</text><rect x=\"190\" y=\"60\" width=\"110\" height=\"80\" rx=\"10\" fill=\"rgba(127,227,176,.12)\" stroke=\"#7fe3b0\" stroke-width=\"1.5\"/><text x=\"245\" y=\"95\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">Serveur web</text><text x=\"245\" y=\"115\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"10\">Apache + PHP</text><rect x=\"350\" y=\"60\" width=\"110\" height=\"80\" rx=\"10\" fill=\"rgba(255,211,127,.12)\" stroke=\"#ffd37f\" stroke-width=\"1.5\"/><text x=\"405\" y=\"95\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">Base de données</text><text x=\"405\" y=\"115\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"10\">MySQL</text><line x1=\"140\" y1=\"85\" x2=\"190\" y2=\"85\" stroke=\"#d8a7ff\" stroke-width=\"1.5\" marker-end=\"url(#a1)\"/><text x=\"165\" y=\"78\" text-anchor=\"middle\" fill=\"#d8a7ff\" font-size=\"9\">HTTP</text><line x1=\"190\" y1=\"115\" x2=\"140\" y2=\"115\" stroke=\"#7fe3b0\" stroke-width=\"1.5\" marker-end=\"url(#a2)\"/><text x=\"165\" y=\"132\" text-anchor=\"middle\" fill=\"#7fe3b0\" font-size=\"9\">HTML</text><line x1=\"300\" y1=\"85\" x2=\"350\" y2=\"85\" stroke=\"#ffd37f\" stroke-width=\"1.5\" marker-end=\"url(#a3)\"/><text x=\"325\" y=\"78\" text-anchor=\"middle\" fill=\"#ffd37f\" font-size=\"9\">SQL</text><line x1=\"350\" y1=\"115\" x2=\"300\" y2=\"115\" stroke=\"#a99cc8\" stroke-width=\"1.5\" marker-end=\"url(#a4)\"/><text x=\"325\" y=\"132\" text-anchor=\"middle\" fill=\"#a99cc8\" font-size=\"9\">résultats</text><defs><marker id=\"a1\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#d8a7ff\"/></marker><marker id=\"a2\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#7fe3b0\"/></marker><marker id=\"a3\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#ffd37f\"/></marker><marker id=\"a4\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#a99cc8\"/></marker></defs><text x=\"240\" y=\"185\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Le client demande une page ; le serveur execute PHP et interroge la base.</text></svg></figcaption></figure>"
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Au Bac STI, on demande souvent d'écrire un script PHP qui lit un formulaire, valide les données, interroge une base MySQL et affiche le résultat. Vérifie la syntaxe PHP et la sécurité (requêtes préparées).",
     "title": "Le conseil BAC"
    }
   ],
   "cours": [
    {
     "t": "video",
     "title": "Environnement de Travail.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Environnement de Travail.webm"
    },
    {
     "t": "video",
     "title": "Fonction mysqli_connect().webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Fonction mysqli_connect().webm"
    },
    {
     "t": "video",
     "title": "Fonctions date-heure en PHP.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Fonctions date-heure en PHP.webm"
    },
    {
     "t": "video",
     "title": "La fonction isset().webm",
     "file": "STI\\Site Web Dynamique (PHP)\\La fonction isset().webm"
    },
    {
     "t": "video",
     "title": "La fonction require().webm",
     "file": "STI\\Site Web Dynamique (PHP)\\La fonction require().webm"
    },
    {
     "t": "video",
     "title": "Les Bases du langage PHP.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Les Bases du langage PHP.webm"
    },
    {
     "t": "video",
     "title": "Les Chaînes de Cractères en PHP.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Les Chaînes de Cractères en PHP.webm"
    },
    {
     "t": "video",
     "title": "Les fonctions mathématiques.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Les fonctions mathématiques.webm"
    },
    {
     "t": "video",
     "title": "Les méthodes d'envoie GET et POST.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Les méthodes d'envoie GET et POST.webm"
    },
    {
     "t": "video",
     "title": "Les opérateurs de transtypage.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Les opérateurs de transtypage.webm"
    },
    {
     "t": "video",
     "title": "Les structures de Contrôles (La structure if).webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Les structures de Contrôles (La structure if).webm"
    },
    {
     "t": "video",
     "title": "Les structures de Contrôles Itératives (for, while et do...while).webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Les structures de Contrôles Itératives (for, while et do...while).webm"
    },
    {
     "t": "video",
     "title": "Les Tableaux en PHP.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Les Tableaux en PHP.webm"
    },
    {
     "t": "video",
     "title": "Type D'objets en PHP.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Type D'objets en PHP.webm"
    },
    {
     "t": "video",
     "title": "Site Web Statique VS Site Web Dynamique.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Site Web Statique VS Site Web Dynamique.webm"
    },
    {
     "t": "h",
     "html": "1. Principe d'un site dynamique"
    },
    {
     "t": "p",
     "html": "Dans un site dynamique, le serveur exécute du code (PHP) pour générer la page HTML envoyée au client. Les données proviennent souvent d'une base de données."
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Schéma client, serveur web et base de données.<figcaption><svg viewBox=\"0 0 480 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Schema client serveur base de donnees\"><rect x=\"30\" y=\"60\" width=\"110\" height=\"80\" rx=\"10\" fill=\"rgba(216,167,255,.12)\" stroke=\"#d8a7ff\" stroke-width=\"1.5\"/><text x=\"85\" y=\"95\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">Client</text><text x=\"85\" y=\"115\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"10\">navigateur</text><rect x=\"190\" y=\"60\" width=\"110\" height=\"80\" rx=\"10\" fill=\"rgba(127,227,176,.12)\" stroke=\"#7fe3b0\" stroke-width=\"1.5\"/><text x=\"245\" y=\"95\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">Serveur web</text><text x=\"245\" y=\"115\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"10\">Apache + PHP</text><rect x=\"350\" y=\"60\" width=\"110\" height=\"80\" rx=\"10\" fill=\"rgba(255,211,127,.12)\" stroke=\"#ffd37f\" stroke-width=\"1.5\"/><text x=\"405\" y=\"95\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"12\" font-weight=\"700\">Base de données</text><text x=\"405\" y=\"115\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"10\">MySQL</text><line x1=\"140\" y1=\"85\" x2=\"190\" y2=\"85\" stroke=\"#d8a7ff\" stroke-width=\"1.5\" marker-end=\"url(#a1)\"/><text x=\"165\" y=\"78\" text-anchor=\"middle\" fill=\"#d8a7ff\" font-size=\"9\">HTTP</text><line x1=\"190\" y1=\"115\" x2=\"140\" y2=\"115\" stroke=\"#7fe3b0\" stroke-width=\"1.5\" marker-end=\"url(#a2)\"/><text x=\"165\" y=\"132\" text-anchor=\"middle\" fill=\"#7fe3b0\" font-size=\"9\">HTML</text><line x1=\"300\" y1=\"85\" x2=\"350\" y2=\"85\" stroke=\"#ffd37f\" stroke-width=\"1.5\" marker-end=\"url(#a3)\"/><text x=\"325\" y=\"78\" text-anchor=\"middle\" fill=\"#ffd37f\" font-size=\"9\">SQL</text><line x1=\"350\" y1=\"115\" x2=\"300\" y2=\"115\" stroke=\"#a99cc8\" stroke-width=\"1.5\" marker-end=\"url(#a4)\"/><text x=\"325\" y=\"132\" text-anchor=\"middle\" fill=\"#a99cc8\" font-size=\"9\">résultats</text><defs><marker id=\"a1\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#d8a7ff\"/></marker><marker id=\"a2\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#7fe3b0\"/></marker><marker id=\"a3\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#ffd37f\"/></marker><marker id=\"a4\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#a99cc8\"/></marker></defs><text x=\"240\" y=\"185\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Le client demande une page ; le serveur execute PHP et interroge la base.</text></svg></figcaption></figure>"
    },
    {
     "t": "pre",
     "code": "<?php\n// Code PHP côté serveur\necho \"Bonjour, il est \" . date(\"H:i\");\n?>\n<!-- Le navigateur reçoit uniquement le HTML généré -->",
     "label": "PHP"
    },
    {
     "t": "note",
     "kind": "tip",
     "html": "Le code PHP n'est jamais visible par l'utilisateur : seul le résultat HTML est envoyé.",
     "title": "Astuce"
    },
    {
     "t": "h",
     "html": "2. Syntaxe de base"
    },
    {
     "t": "p",
     "html": "Un script PHP commence par <code>&lt;?php</code> et se termine par <code>?&gt;</code>. Les instructions se terminent par un point-virgule. Les commentaires : <code>//</code>, <code>#</code> ou <code>/* */</code>."
    },
    {
     "t": "pre",
     "code": "<?php\n// Affichage\necho \"Bonjour le monde\";\nprint \"Hello\";\n\n// Concaténation avec le point\n$prenom = \"Amine\";\necho \"Bonjour \" . $prenom;\n\n// Inclusion d'un fichier\ninclude \"header.php\";\nrequire \"config.php\";\n?>",
     "label": "PHP"
    },
    {
     "t": "video",
     "title": "Les variables superglobales $_POST et $_GET.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Les variables superglobales $_POST et $_GET.webm"
    },
    {
     "t": "h",
     "html": "3. Variables et types"
    },
    {
     "t": "p",
     "html": "Les variables PHP commencent par <code>$</code>. Le typage est dynamique. Les types courants : string, int, float, bool, array, null."
    },
    {
     "t": "pre",
     "code": "<?php\n$nom = \"Sara\";          // string\n$age = 17;             // int\n$moyenne = 14.5;       // float\n$actif = true;         // bool\n$rien = null;          // null\n\n// Tableau indexé\n$notes = [14, 12, 16];\necho $notes[0]; // 14\n\n// Tableau associatif\n$etudiant = [\n    \"nom\" => \"Amine\",\n    \"classe\" => \"3e SI\",\n    \"moyenne\" => 14.5\n];\necho $etudiant[\"nom\"]; // Amine\n\n// Interpolation dans une chaîne double\necho \"Bonjour $nom, tu as $age ans.\";\n?>",
     "label": "PHP"
    },
    {
     "t": "h",
     "html": "4. Conditions et boucles"
    },
    {
     "t": "p",
     "html": "PHP propose <code>if / elseif / else</code>, <code>switch</code>, et les boucles <code>for</code>, <code>while</code>, <code>do...while</code>, <code>foreach</code>."
    },
    {
     "t": "pre",
     "code": "<?php\n$note = 14;\nif ($note >= 16) {\n    echo \"Très bien\";\n} elseif ($note >= 10) {\n    echo \"Admis\";\n} else {\n    echo \"Échec\";\n}\n\n// foreach sur un tableau\n$fruits = [\"pomme\", \"banane\", \"orange\"];\nforeach ($fruits as $fruit) {\n    echo $fruit . \"\\n\";\n}\n\n// foreach associatif\nforeach ($etudiant as $cle => $val) {\n    echo \"$cle : $val\\n\";\n}\n\n// for\nfor ($i = 0; $i < 5; $i++) {\n    echo $i;\n}\n?>",
     "label": "PHP"
    },
    {
     "t": "h",
     "html": "5. Formulaires et superglobales"
    },
    {
     "t": "p",
     "html": "Les données d'un formulaire sont récupérées via <code>$_GET</code> (méthode GET) ou <code>$_POST</code> (méthode POST). Il faut toujours vérifier et nettoyer les données."
    },
    {
     "t": "html",
     "html": "<figure class=\"fig\">Le trajet d'un formulaire PHP : du navigateur au serveur puis à la base.<figcaption><svg viewBox=\"0 0 480 220\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Trajet d'un formulaire PHP\"><rect x=\"30\" y=\"30\" width=\"120\" height=\"50\" rx=\"8\" fill=\"rgba(216,167,255,.12)\" stroke=\"#d8a7ff\" stroke-width=\"1.5\"/><text x=\"90\" y=\"52\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"11\" font-weight=\"700\">Formulaire HTML</text><text x=\"90\" y=\"70\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"9\">(GET / POST)</text><line x1=\"150\" y1=\"55\" x2=\"190\" y2=\"55\" stroke=\"#d8a7ff\" stroke-width=\"1.5\" marker-end=\"url(#b1)\"/><rect x=\"190\" y=\"30\" width=\"120\" height=\"50\" rx=\"8\" fill=\"rgba(127,227,176,.12)\" stroke=\"#7fe3b0\" stroke-width=\"1.5\"/><text x=\"250\" y=\"52\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"11\" font-weight=\"700\">Script PHP</text><text x=\"250\" y=\"70\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"9\">$_POST, $_GET</text><line x1=\"310\" y1=\"55\" x2=\"350\" y2=\"55\" stroke=\"#7fe3b0\" stroke-width=\"1.5\" marker-end=\"url(#b2)\"/><rect x=\"350\" y=\"30\" width=\"100\" height=\"50\" rx=\"8\" fill=\"rgba(255,211,127,.12)\" stroke=\"#ffd37f\" stroke-width=\"1.5\"/><text x=\"400\" y=\"52\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"11\" font-weight=\"700\">Base MySQL</text><text x=\"400\" y=\"70\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"9\">INSERT / SELECT</text><line x1=\"400\" y1=\"80\" x2=\"400\" y2=\"110\" stroke=\"#ffd37f\" stroke-width=\"1.5\" marker-end=\"url(#b3)\"/><rect x=\"340\" y=\"110\" width=\"120\" height=\"40\" rx=\"8\" fill=\"rgba(255,255,255,.04)\" stroke=\"#a99cc8\" stroke-width=\"1\"/><text x=\"400\" y=\"135\" text-anchor=\"middle\" fill=\"#cfc3ea\" font-size=\"10\">Page HTML generee</text><line x1=\"340\" y1=\"130\" x2=\"150\" y2=\"130\" stroke=\"#a99cc8\" stroke-width=\"1.5\" marker-end=\"url(#b4)\"/><text x=\"245\" y=\"122\" text-anchor=\"middle\" fill=\"#a99cc8\" font-size=\"9\">reponse</text><rect x=\"30\" y=\"110\" width=\"120\" height=\"40\" rx=\"8\" fill=\"rgba(216,167,255,.12)\" stroke=\"#d8a7ff\" stroke-width=\"1.5\"/><text x=\"90\" y=\"135\" text-anchor=\"middle\" fill=\"#e8e0f5\" font-size=\"10\">Navigateur</text><defs><marker id=\"b1\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#d8a7ff\"/></marker><marker id=\"b2\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#7fe3b0\"/></marker><marker id=\"b3\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#ffd37f\"/></marker><marker id=\"b4\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#a99cc8\"/></marker></defs><text x=\"240\" y=\"195\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Le formulaire est envoye, PHP traite et repond avec une page HTML.</text><text x=\"240\" y=\"210\" text-anchor=\"middle\" fill=\"#8f84ad\" font-size=\"11\">Jamais de donnees sensibles cote client.</text></svg></figcaption></figure>"
    },
    {
     "t": "pre",
     "code": "<!-- formulaire.html -->\n<form action=\"traitement.php\" method=\"post\">\n    <label for=\"nom\">Nom :</label>\n    <input type=\"text\" id=\"nom\" name=\"nom\" required>\n    <br>\n    <label for=\"email\">E-mail :</label>\n    <input type=\"email\" id=\"email\" name=\"email\" required>\n    <br>\n    <button type=\"submit\">Envoyer</button>\n</form>",
     "label": "HTML"
    },
    {
     "t": "pre",
     "code": "<?php\n// traitement.php\nif ($_SERVER[\"REQUEST_METHOD\"] === \"POST\") {\n    $nom = trim($_POST[\"nom\"] ?? \"\");\n    $email = trim($_POST[\"email\"] ?? \"\");\n\n    if ($nom === \"\" || $email === \"\") {\n        echo \"Champs obligatoires manquants.\";\n    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {\n        echo \"E-mail invalide.\";\n    } else {\n        echo \"Bonjour \" . htmlspecialchars($nom);\n    }\n}\n?>",
     "label": "PHP"
    },
    {
     "t": "note",
     "kind": "warn",
     "html": "Toujours utiliser <code>htmlspecialchars()</code> pour afficher des données utilisateur et éviter les failles XSS.",
     "title": "Attention"
    },
    {
     "t": "video",
     "title": "Création d'une BDD en utilisant MySQL.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Création d'une BDD en utilisant MySQL.webm"
    },
    {
     "t": "h",
     "html": "6. Connexion à une base MySQL"
    },
    {
     "t": "p",
     "html": "On utilise PDO (PHP Data Objects) pour se connecter à une base MySQL. Les requêtes préparées protègent contre les injections SQL."
    },
    {
     "t": "pre",
     "code": "<?php\n$host = \"localhost\";\n$dbname = \"gestion\";\n$user = \"root\";\n$pass = \"\";\n\ntry {\n    $pdo = new PDO(\n        \"mysql:host=$host;dbname=$dbname;charset=utf8\",\n        $user, $pass\n    );\n    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n    echo \"Connexion réussie\";\n} catch (PDOException $e) {\n    echo \"Erreur : \" . $e->getMessage();\n}\n?>",
     "label": "PHP"
    },
    {
     "t": "video",
     "title": "Exécution d'une requête SQL d'insertion.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Exécution d'une requête SQL d'insertion.webm"
    },
    {
     "t": "video",
     "title": "Exécution d'une requête SQL de modification.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Exécution d'une requête SQL de modification.webm"
    },
    {
     "t": "video",
     "title": "Exécution d'une requête SQL de recherche des données.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Exécution d'une requête SQL de recherche des données.webm"
    },
    {
     "t": "video",
     "title": "Exécution d'une requête SQL de suppression.webm",
     "file": "STI\\Site Web Dynamique (PHP)\\Exécution d'une requête SQL de suppression.webm"
    },
    {
     "t": "h",
     "html": "7. Requêtes SQL avec PDO"
    },
    {
     "t": "p",
     "html": "On prépare la requête avec des paramètres nommés (<code>:nom</code>) pour éviter les injections SQL. On utilise <code>execute()</code> avec un tableau de valeurs."
    },
    {
     "t": "pre",
     "code": "<?php\n// INSERT avec requête préparée\n$sql = \"INSERT INTO utilisateur (nom, email) VALUES (:nom, :email)\";\n$stmt = $pdo->prepare($sql);\n$stmt->execute([\n    \":nom\" => $nom,\n    \":email\" => $email\n]);\n\n// SELECT\n$sql = \"SELECT id, nom, email FROM utilisateur WHERE classe = :classe\";\n$stmt = $pdo->prepare($sql);\n$stmt->execute([\":classe\" => \"3e SI\"]);\n$utilisateurs = $stmt->fetchAll(PDO::FETCH_ASSOC);\n\nforeach ($utilisateurs as $u) {\n    echo $u[\"nom\"] . \" - \" . $u[\"email\"] . \"<br>\";\n}\n?>",
     "label": "PHP"
    },
    {
     "t": "table",
     "head": [
      "Méthode PDO",
      "Rôle"
     ],
     "rows": [
      [
       "<code>prepare()</code>",
       "prépare une requête SQL"
      ],
      [
       "<code>execute()</code>",
       "exécute la requête avec les paramètres"
      ],
      [
       "<code>fetch()</code>",
       "récupère une ligne"
      ],
      [
       "<code>fetchAll()</code>",
       "récupère toutes les lignes"
      ],
      [
       "<code>rowCount()</code>",
       "nombre de lignes affectées"
      ]
     ]
    },
    {
     "t": "h",
     "html": "8. Sessions"
    },
    {
     "t": "p",
     "html": "Les sessions permettent de conserver des données entre les pages (ex. : utilisateur connecté). On démarre la session avec <code>session_start()</code> en tout début de fichier."
    },
    {
     "t": "pre",
     "code": "<?php\n// page1.php\nsession_start();\n$_SESSION[\"utilisateur\"] = \"Amine\";\n$_SESSION[\"role\"] = \"admin\";\n?>\n\n<?php\n// page2.php\nsession_start();\nif (isset($_SESSION[\"utilisateur\"])) {\n    echo \"Bienvenue \" . $_SESSION[\"utilisateur\"];\n} else {\n    echo \"Non connecté\";\n}\n\n// Déconnexion\nsession_destroy();\n?>",
     "label": "PHP"
    },
    {
     "t": "note",
     "kind": "bac",
     "html": "Pour un exercice type BAC : écris un script PHP qui lit un formulaire, valide les données, interroge une base MySQL avec une requête préparée et affiche le résultat. Le correcteur vérifie la logique, la syntaxe et la sécurité.",
     "title": "Le conseil BAC"
    }
   ],
   "exercises": [
    {
     "title": "Affichage dynamique",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Écrire un script PHP qui affiche « Bonjour » suivi du prénom stocké dans une variable <code>$prenom</code>, et la date du jour au format jj/mm/aaaa."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On utilise <code>echo</code> avec la concaténation (point) et la fonction <code>date()</code>."
       },
       {
        "t": "pre",
        "code": "<?php\n$prenom = \"Amine\";\necho \"Bonjour \" . $prenom;\necho \" - \" . date(\"d/m/Y\");\n?>",
        "label": "PHP"
       }
      ],
      "code": "",
      "label": "Python"
     },
     "id": "05-ex1"
    },
    {
     "title": "Tableau associatif",
     "level": "Facile",
     "statement": [
      {
       "t": "p",
       "html": "Écrire un script PHP qui crée un tableau associatif <code>$etudiant</code> avec les clés « nom », « classe », « moyenne », puis affiche chaque clé et sa valeur avec une boucle <code>foreach</code>."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On utilise un tableau associatif et la boucle <code>foreach ($t as $cle => $val)</code>."
       },
       {
        "t": "pre",
        "code": "<?php\n$etudiant = [\n    \"nom\" => \"Amine\",\n    \"classe\" => \"3e SI\",\n    \"moyenne\" => 14.5\n];\nforeach ($etudiant as $cle => $val) {\n    echo $cle . \" : \" . $val . \"<br>\";\n}\n?>",
        "label": "PHP"
       }
      ],
      "code": "",
      "label": "Python"
     },
     "id": "05-ex2"
    },
    {
     "title": "Lecture d'un formulaire",
     "level": "Moyen",
     "statement": [
      {
       "t": "p",
       "html": "Écrire le script PHP <code>traitement.php</code> qui récupère les champs <code>nom</code> et <code>email</code> d'un formulaire envoyé en POST, vérifie qu'ils ne sont pas vides et que l'e-mail est valide, puis affiche un message de bienvenue ou d'erreur."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On utilise <code>$_POST</code>, <code>trim()</code>, <code>filter_var()</code> avec <code>FILTER_VALIDATE_EMAIL</code> et <code>htmlspecialchars()</code>."
       },
       {
        "t": "pre",
        "code": "<?php\nif ($_SERVER[\"REQUEST_METHOD\"] === \"POST\") {\n    $nom = trim($_POST[\"nom\"] ?? \"\");\n    $email = trim($_POST[\"email\"] ?? \"\");\n    if ($nom === \"\" || $email === \"\") {\n        echo \"Champs obligatoires manquants.\";\n    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {\n        echo \"E-mail invalide.\";\n    } else {\n        echo \"Bonjour \" . htmlspecialchars($nom);\n    }\n}\n?>",
        "label": "PHP"
       }
      ],
      "code": "",
      "label": "Python"
     },
     "id": "05-ex3"
    },
    {
     "title": "Requête préparée",
     "level": "Difficile",
     "statement": [
      {
       "t": "p",
       "html": "Écrire un script PHP qui se connecte à une base MySQL, insère un nouvel utilisateur (nom, email) avec une requête préparée, puis affiche la liste de tous les utilisateurs."
      }
     ],
     "solution": {
      "explain": [
       {
        "t": "p",
        "html": "On utilise PDO, <code>prepare()</code>, <code>execute()</code> avec des paramètres nommés, puis <code>fetchAll()</code>."
       },
       {
        "t": "pre",
        "code": "<?php\n$pdo = new PDO(\"mysql:host=localhost;dbname=gestion;charset=utf8\", \"root\", \"\");\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n\n$sql = \"INSERT INTO utilisateur (nom, email) VALUES (:nom, :email)\";\n$stmt = $pdo->prepare($sql);\n$stmt->execute([\":nom\" => $nom, \":email\" => $email]);\n\n$stmt = $pdo->query(\"SELECT nom, email FROM utilisateur\");\n$users = $stmt->fetchAll(PDO::FETCH_ASSOC);\nforeach ($users as $u) {\n    echo $u[\"nom\"] . \" - \" . $u[\"email\"] . \"<br>\";\n}\n?>",
        "label": "PHP"
       }
      ],
      "code": "",
      "label": "Python"
     },
     "id": "05-ex4"
    }
   ],
   "quiz": [
    {
     "q": "Où s'exécute le code PHP ?",
     "options": [
      "Dans le navigateur",
      "Sur le serveur web",
      "Dans la base de données",
      "Sur l'ordinateur du client"
     ],
     "a": 1,
     "why": "Le code PHP est exécuté côté serveur. Le navigateur ne reçoit que le HTML généré."
    },
    {
     "q": "Quelle superglobale contient les données d'un formulaire envoyé en POST ?",
     "options": [
      "<code>$_GET</code>",
      "<code>$_POST</code>",
      "<code>$_SESSION</code>",
      "<code>$_SERVER</code>"
     ],
     "a": 1,
     "why": "La superglobale <code>$_POST</code> contient les données envoyées par un formulaire en méthode POST."
    },
    {
     "q": "Quelle fonction protège contre les failles XSS lors de l'affichage de données utilisateur ?",
     "options": [
      "<code>trim()</code>",
      "<code>htmlspecialchars()</code>",
      "<code>filter_var()</code>",
      "<code>stripslashes()</code>"
     ],
     "a": 1,
     "why": "La fonction <code>htmlspecialchars()</code> convertit les caractères spéciaux en entités HTML."
    },
    {
     "q": "Quelle classe PHP permet de se connecter à une base de données de façon sécurisée ?",
     "options": [
      "<code>mysqli</code>",
      "<code>PDO</code>",
      "<code>mysql_connect</code>",
      "<code>DB</code>"
     ],
     "a": 1,
     "why": "La classe <code>PDO</code> (PHP Data Objects) permet une connexion sécurisée et des requêtes préparées."
    },
    {
     "q": "Quelle fonction démarre une session PHP ?",
     "options": [
      "<code>session_begin()</code>",
      "<code>session_start()</code>",
      "<code>session_open()</code>",
      "<code>start_session()</code>"
     ],
     "a": 1,
     "why": "La fonction <code>session_start()</code> démarre ou reprend une session existante."
    }
   ],
   "bac": [
    {
     "title": "Page dynamique avec base de données (écrit)",
     "points": "5 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice d'entraînement rédigé pour ce site, au format de l'épreuve écrite STI.</i>"
      },
      {
       "t": "p",
       "html": "Réaliser un script PHP <code>liste_etudiants.php</code> qui :"
      },
      {
       "t": "ol",
       "items": [
        "Se connecte à la base MySQL « gestion » (hôte localhost, utilisateur root, mot de passe vide).",
        "Récupère tous les étudiants de la table <code>ETUDIANT (id, nom, classe, moyenne)</code>.",
        "Affiche les étudiants dans un tableau HTML (Nom, Classe, Moyenne).",
        "Affiche « Aucun étudiant » si la table est vide."
       ]
      },
      {
       "t": "p",
       "html": "<b>Structure de la table :</b> <code>ETUDIANT(id INT, nom VARCHAR(50), classe VARCHAR(10), moyenne DECIMAL(4,2))</code>."
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "Script PHP"
      },
      {
       "t": "pre",
       "code": "<?php\n$host = \"localhost\";\n$dbname = \"gestion\";\n$user = \"root\";\n$pass = \"\";\n\ntry {\n    $pdo = new PDO(\n        \"mysql:host=$host;dbname=$dbname;charset=utf8\",\n        $user, $pass\n    );\n    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n\n    $stmt = $pdo->query(\"SELECT nom, classe, moyenne FROM ETUDIANT\");\n    $etudiants = $stmt->fetchAll(PDO::FETCH_ASSOC);\n} catch (PDOException $e) {\n    echo \"Erreur : \" . $e->getMessage();\n    exit;\n}\n?>\n<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n    <meta charset=\"utf-8\">\n    <title>Liste des étudiants</title>\n</head>\n<body>\n    <h1>Liste des étudiants</h1>\n    <?php if (count($etudiants) === 0): ?>\n        <p>Aucun étudiant.</p>\n    <?php else: ?>\n        <table>\n            <thead>\n                <tr>\n                    <th>Nom</th>\n                    <th>Classe</th>\n                    <th>Moyenne</th>\n                </tr>\n            </thead>\n            <tbody>\n                <?php foreach ($etudiants as $e): ?>\n                    <tr>\n                        <td><?php echo htmlspecialchars($e[\"nom\"]); ?></td>\n                        <td><?php echo htmlspecialchars($e[\"classe\"]); ?></td>\n                        <td><?php echo htmlspecialchars($e[\"moyenne\"]); ?></td>\n                    </tr>\n                <?php endforeach; ?>\n            </tbody>\n        </table>\n    <?php endif; ?>\n</body>\n</html>",
       "label": "PHP"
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
         "1) Connexion PDO à la base MySQL",
         "1 pt"
        ],
        [
         "2) Requête SELECT et récupération des données",
         "1 pt"
        ],
        [
         "3) Affichage dans un tableau HTML",
         "1,5 pt"
        ],
        [
         "4) Gestion du cas « aucun étudiant »",
         "1 pt"
        ],
        [
         "5) Utilisation de htmlspecialchars (sécurité)",
         "0,5 pt"
        ]
       ]
      }
     ]
    },
    {
     "title": "Exercice pratique — Formulaire qui écrit dans la base (pratique)",
     "points": "5 pts",
     "statement": [
      {
       "t": "p",
       "html": "<i>Exercice pratique : créer un formulaire d'ajout d'un étudiant qui enregistre dans la base.</i>"
      },
      {
       "t": "p",
       "html": "Réaliser deux fichiers :"
      },
      {
       "t": "ol",
       "items": [
        "<code>ajout.html</code> : formulaire avec nom, classe, moyenne (méthode POST vers <code>ajout.php</code>).",
        "<code>ajout.php</code> : récupère les données, valide, insère dans la table <code>ETUDIANT</code> avec une requête préparée, puis affiche un message de succès ou d'erreur."
       ]
      },
      {
       "t": "p",
       "html": "Tester sur un serveur local (WAMP/XAMPP) avec la base « gestion »."
      }
     ],
     "correction": [
      {
       "t": "h3",
       "html": "Formulaire HTML"
      },
      {
       "t": "pre",
       "code": "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n    <meta charset=\"utf-8\">\n    <title>Ajouter un étudiant</title>\n</head>\n<body>\n    <h1>Ajouter un étudiant</h1>\n    <form action=\"ajout.php\" method=\"post\">\n        <label for=\"nom\">Nom :</label>\n        <input type=\"text\" id=\"nom\" name=\"nom\" required>\n        <br>\n        <label for=\"classe\">Classe :</label>\n        <input type=\"text\" id=\"classe\" name=\"classe\" required>\n        <br>\n        <label for=\"moyenne\">Moyenne :</label>\n        <input type=\"number\" step=\"0.01\" id=\"moyenne\" name=\"moyenne\" required>\n        <br>\n        <button type=\"submit\">Ajouter</button>\n    </form>\n</body>\n</html>",
       "label": "HTML"
      },
      {
       "t": "h3",
       "html": "Script PHP"
      },
      {
       "t": "pre",
       "code": "<?php\n$host = \"localhost\";\n$dbname = \"gestion\";\n$user = \"root\";\n$pass = \"\";\n\n$pdo = new PDO(\n    \"mysql:host=$host;dbname=$dbname;charset=utf8\",\n    $user, $pass\n);\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n\nif ($_SERVER[\"REQUEST_METHOD\"] === \"POST\") {\n    $nom = trim($_POST[\"nom\"] ?? \"\");\n    $classe = trim($_POST[\"classe\"] ?? \"\");\n    $moyenne = $_POST[\"moyenne\"] ?? \"\";\n\n    if ($nom === \"\" || $classe === \"\" || $moyenne === \"\") {\n        echo \"Tous les champs sont obligatoires.\";\n    } else {\n        $sql = \"INSERT INTO ETUDIANT (nom, classe, moyenne) VALUES (:nom, :classe, :moyenne)\";\n        $stmt = $pdo->prepare($sql);\n        $stmt->execute([\n            \":nom\" => $nom,\n            \":classe\" => $classe,\n            \":moyenne\" => $moyenne\n        ]);\n        echo \"Étudiant ajouté avec succès.\";\n    }\n}\n?>",
       "label": "PHP"
      },
      {
       "t": "p",
       "html": "Vérification : après soumission, l'étudiant apparaît dans la table ETUDIANT."
      }
     ]
    }
   ],
   "id": "05"
  }
 ]
};
