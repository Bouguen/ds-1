import type { QuizQuestion, Flashcard } from '../types';

// Questions et cartes originales, rédigées pour les notions des douze technologies.
export const EXPANDED_QUESTIONS:QuizQuestion[] = [
  {
    "id": "quality-q-html-1",
    "languageId": "html",
    "question": "Quel élément contient le titre affiché dans l’onglet du navigateur ?",
    "options": [
      "<title>",
      "<h1>",
      "<header>",
      "<caption>"
    ],
    "correctIndex": 0,
    "explanation": "title appartient à head et définit le titre du document, tandis que h1 est un titre du contenu.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-html-2",
    "languageId": "html",
    "question": "Quel attribut associe explicitement label à un champ ?",
    "options": [
      "name, identique à type",
      "href, identique à value",
      "class, identique à placeholder",
      "for, dont la valeur correspond à id du champ"
    ],
    "correctIndex": 3,
    "explanation": "Le couple for/id rend l’association explicite et permet notamment de cliquer sur le libellé.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-html-3",
    "languageId": "html",
    "question": "Quelle valeur de type déclenche explicitement la soumission d’un formulaire ?",
    "options": [
      "button",
      "text",
      "submit",
      "reset"
    ],
    "correctIndex": 2,
    "explanation": "Un bouton de type submit soumet le formulaire ; reset restaure les valeurs initiales.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-html-4",
    "languageId": "html",
    "question": "Quel attribut indique qu’une cellule th identifie une colonne ?",
    "options": [
      "headers=\"col\"",
      "scope=\"col\"",
      "colspan=\"2\"",
      "rowspan=\"2\""
    ],
    "correctIndex": 1,
    "explanation": "scope=\"col\" indique la portée de l’en-tête sur sa colonne.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-html-5",
    "languageId": "html",
    "question": "Quel lien cible un élément de la même page dont id vaut catalogue ?",
    "options": [
      "href=\"#catalogue\"",
      "href=\"catalogue.xml\"",
      "src=\"#catalogue\"",
      "id=\"#catalogue\""
    ],
    "correctIndex": 0,
    "explanation": "Le fragment #catalogue cible l’identifiant catalogue dans le document courant.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-html-6",
    "languageId": "html",
    "question": "Quel texte alternatif convient à une image strictement décorative ?",
    "options": [
      "alt=\"image\"",
      "absence systématique de alt",
      "title=\"décoration\" uniquement",
      "alt=\"\""
    ],
    "correctIndex": 3,
    "explanation": "Un alt vide permet aux technologies d’assistance d’ignorer une image purement décorative.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-html-7",
    "languageId": "html",
    "question": "Quel balisage déclare l’encodage UTF-8 dans head ?",
    "options": [
      "<title charset=\"UTF-8\">",
      "<html type=\"UTF-8\">",
      "<meta charset=\"UTF-8\">",
      "<body encoding=\"UTF-8\">"
    ],
    "correctIndex": 2,
    "explanation": "La déclaration meta charset indique l’encodage du document HTML.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-html-8",
    "languageId": "html",
    "question": "Quel élément convient à une liste de termes et de descriptions ?",
    "options": [
      "<nav>",
      "<dl>",
      "<ol>",
      "<table>"
    ],
    "correctIndex": 1,
    "explanation": "dl regroupe des ensembles de dt (termes) et dd (descriptions).",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-html-9",
    "languageId": "html",
    "question": "Quel élément HTML est vide et n’a pas de balise fermante ?",
    "options": [
      "<br>",
      "<p>",
      "<section>",
      "<script>"
    ],
    "correctIndex": 0,
    "explanation": "br est un élément vide en syntaxe HTML ; il ne reçoit ni contenu ni balise de fin.",
    "difficulty": "Difficile"
  },
  {
    "id": "quality-q-html-10",
    "languageId": "html",
    "question": "Quelle différence y a-t-il entre required et une validation côté serveur ?",
    "options": [
      "required garantit toute la sécurité des données",
      "required chiffre la valeur du champ",
      "required crée automatiquement une base de données",
      "required vérifie côté navigateur mais ne remplace pas le contrôle serveur"
    ],
    "correctIndex": 3,
    "explanation": "Les contraintes HTML facilitent la saisie ; une requête peut toutefois contourner le navigateur et doit être contrôlée côté serveur.",
    "difficulty": "Difficile"
  },
  {
    "id": "quality-q-css-1",
    "languageId": "css",
    "question": "Quel sélecteur cible uniquement les paragraphes enfants directs de article ?",
    "options": [
      "article ~ p",
      "article > p",
      "article p",
      "article + p"
    ],
    "correctIndex": 1,
    "explanation": "Le combinateur > exige une relation parent-enfant directe ; l’espace inclut tous les descendants.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-css-2",
    "languageId": "css",
    "question": "À origine, importance, couche et spécificité égales, quelle déclaration l’emporte ?",
    "options": [
      "La dernière dans l’ordre de source",
      "La première",
      "Celle dont la valeur est la plus grande",
      "Celle dont le sélecteur est le plus court"
    ],
    "correctIndex": 0,
    "explanation": "L’ordre de source départage les déclarations concurrentes lorsque les priorités précédentes sont égales.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-css-3",
    "languageId": "css",
    "question": "À quoi correspond 1rem ?",
    "options": [
      "À la largeur du conteneur",
      "À un pixel physique",
      "À la taille du texte du parent direct",
      "À la taille de police de l’élément racine"
    ],
    "correctIndex": 3,
    "explanation": "rem est une unité relative à la taille de police de la racine.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-css-4",
    "languageId": "css",
    "question": "Quelle propriété répartit les éléments sur l’axe principal d’un conteneur flex ?",
    "options": [
      "font-weight",
      "grid-template-columns",
      "justify-content",
      "align-items"
    ],
    "correctIndex": 2,
    "explanation": "justify-content distribue l’espace sur l’axe principal ; align-items agit sur l’axe transversal.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-css-5",
    "languageId": "css",
    "question": "Quelle déclaration crée trois colonnes de même fraction disponible ?",
    "options": [
      "display: inline",
      "grid-template-columns: repeat(3, 1fr)",
      "grid-template-rows: 3fr",
      "columns: 1fr 3"
    ],
    "correctIndex": 1,
    "explanation": "repeat(3, 1fr) définit trois pistes flexibles de poids égal.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-css-6",
    "languageId": "css",
    "question": "Quel pseudo-état permet de styliser un indicateur de focus selon les heuristiques du navigateur ?",
    "options": [
      ":focus-visible",
      ":visited",
      ":first-child",
      "::before"
    ],
    "correctIndex": 0,
    "explanation": ":focus-visible aide à rendre visible le focus notamment lors de la navigation au clavier.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-css-7",
    "languageId": "css",
    "question": "Quelle règle applique des styles à partir d’une largeur de fenêtre de 768 px ?",
    "options": [
      "@font-face (768px)",
      "@keyframes 768px",
      "@media (max-height: 768px)",
      "@media (min-width: 768px)"
    ],
    "correctIndex": 3,
    "explanation": "min-width teste la largeur minimale de la zone d’affichage.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-css-8",
    "languageId": "css",
    "question": "Quelle propriété est normalement héritée par les descendants ?",
    "options": [
      "border",
      "width",
      "color",
      "margin"
    ],
    "correctIndex": 2,
    "explanation": "color est héritée par défaut ; les dimensions et marges ne le sont généralement pas.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-css-9",
    "languageId": "css",
    "question": "Quel sélecteur correspond à un élément portant l’attribut data-id ?",
    "options": [
      "::data-id",
      "[data-id]",
      ".data-id",
      "#data-id"
    ],
    "correctIndex": 1,
    "explanation": "Les crochets sélectionnent un attribut présent, indépendamment de sa valeur.",
    "difficulty": "Difficile"
  },
  {
    "id": "quality-q-css-10",
    "languageId": "css",
    "question": "Quel positionnement retire normalement un élément du flux et le place relativement à son bloc contenant ?",
    "options": [
      "position: absolute",
      "position: static",
      "position: relative",
      "display: flex"
    ],
    "correctIndex": 0,
    "explanation": "Un élément positionné en absolute sort du flux normal ; son bloc contenant détermine les références de position.",
    "difficulty": "Difficile"
  },
  {
    "id": "quality-q-xml-1",
    "languageId": "xml",
    "question": "Quel extrait est bien formé ?",
    "options": [
      "<A></a>",
      "<a/><b/>",
      "<a><b/></a>",
      "<a><b></a></b>"
    ],
    "correctIndex": 2,
    "explanation": "XML exige une racine unique, des noms sensibles à la casse et une imbrication correcte.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-xml-2",
    "languageId": "xml",
    "question": "Quel attribut XML est syntaxiquement correct ?",
    "options": [
      "<livre = \"L1\"/>",
      "<livre id=\"L1\"/>",
      "<livre id=L1/>",
      "<livre id=\"L1\" id=\"L2\"/>"
    ],
    "correctIndex": 1,
    "explanation": "Les valeurs d’attribut doivent être entre guillemets et un nom d’attribut ne peut être répété sur un même élément.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-xml-3",
    "languageId": "xml",
    "question": "Que fait encoding=\"UTF-8\" dans la déclaration XML ?",
    "options": [
      "Déclare l’encodage utilisé",
      "Convertit automatiquement tout fichier en UTF-8",
      "Valide la DTD",
      "Définit le nom de la racine"
    ],
    "correctIndex": 0,
    "explanation": "La déclaration doit correspondre à l’encodage réel du document.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-xml-4",
    "languageId": "xml",
    "question": "Quel attribut déclare un espace de noms associé au préfixe dc ?",
    "options": [
      "namespace=\"dc\"",
      "dc:xmlns=\"dc\"",
      "prefix=\"http://purl.org/dc/elements/1.1/\"",
      "xmlns:dc=\"http://purl.org/dc/elements/1.1/\""
    ],
    "correctIndex": 3,
    "explanation": "xmlns:dc associe le préfixe dc à un URI d’espace de noms.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-xml-5",
    "languageId": "xml",
    "question": "À quoi sert une section CDATA ?",
    "options": [
      "À définir une entité externe",
      "À déclarer un attribut obligatoire",
      "À inclure du texte où < et & ne sont pas interprétés comme balisage",
      "À valider un document"
    ],
    "correctIndex": 2,
    "explanation": "Dans CDATA, les caractères sont traités comme texte jusqu’au délimiteur ]]>.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-xml-6",
    "languageId": "xml",
    "question": "Quel commentaire est autorisé en XML ?",
    "options": [
      "# note",
      "<!-- note -->",
      "<!-- note -- suite -->",
      "// note"
    ],
    "correctIndex": 1,
    "explanation": "Un commentaire XML ne peut pas contenir la séquence -- dans son contenu.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-xml-7",
    "languageId": "xml",
    "question": "Quel est le parent de titre dans <livre><titre>XML</titre></livre> ?",
    "options": [
      "livre",
      "XML",
      "document texte",
      "aucun"
    ],
    "correctIndex": 0,
    "explanation": "Le nœud élément livre contient directement l’élément titre.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-xml-8",
    "languageId": "xml",
    "question": "Que prouve l’absence d’erreur d’un simple parseur non validant ?",
    "options": [
      "La validité de toute DTD",
      "La conformité à tous les XSD",
      "L’exactitude scientifique des données",
      "La bonne formation du document, pas sa conformité à une grammaire"
    ],
    "correctIndex": 3,
    "explanation": "La validation exige un contrôle contre une grammaire ou un schéma approprié.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-xml-9",
    "languageId": "xml",
    "question": "Quel balisage facilite la recherche séparée du titre et de l’auteur ?",
    "options": [
      "<livre>XML-Ali</livre>",
      "<livre><!-- XML Ali --></livre>",
      "<livre><titre>XML</titre><auteur>Ali</auteur></livre>",
      "<livre>XML Ali</livre>"
    ],
    "correctIndex": 2,
    "explanation": "Les éléments séparés rendent les propriétés explicitement accessibles.",
    "difficulty": "Difficile"
  },
  {
    "id": "quality-q-xml-10",
    "languageId": "xml",
    "question": "Quel exemple est une instruction de traitement XML ?",
    "options": [
      "<!ELEMENT style ANY>",
      "<?xml-stylesheet type=\"text/css\" href=\"style.css\"?>",
      "<xml-stylesheet/>",
      "<!-- style.css -->"
    ],
    "correctIndex": 1,
    "explanation": "Une instruction de traitement transmet des informations à une application ; xml-stylesheet associe une feuille de style.",
    "difficulty": "Difficile"
  },
  {
    "id": "quality-q-markdown-1",
    "languageId": "markdown",
    "question": "Quel balisage crée un titre de niveau 2 en CommonMark ?",
    "options": [
      "**Catalogue**",
      "> Catalogue",
      "-- Catalogue",
      "## Catalogue"
    ],
    "correctIndex": 3,
    "explanation": "Deux dièses suivis d’un espace indiquent un titre ATX de niveau 2.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-markdown-2",
    "languageId": "markdown",
    "question": "Quel caractère introduit une citation de bloc ?",
    "options": [
      "!",
      "&",
      ">",
      "#"
    ],
    "correctIndex": 2,
    "explanation": "Le marqueur > introduit une citation de bloc.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-markdown-3",
    "languageId": "markdown",
    "question": "Comment représenter une commande courte comme du code en ligne ?",
    "options": [
      "Avec des parenthèses seules",
      "Avec des accents graves autour de la commande",
      "Avec des guillemets doubles",
      "Avec deux dièses"
    ],
    "correctIndex": 1,
    "explanation": "Les délimiteurs backtick définissent un segment de code en ligne.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-markdown-4",
    "languageId": "markdown",
    "question": "Quel début de ligne forme une liste non ordonnée ?",
    "options": [
      "- Ressource",
      "= Ressource",
      "@ Ressource",
      ": Ressource"
    ],
    "correctIndex": 0,
    "explanation": "Le tiret suivi d’un espace est l’un des marqueurs de liste non ordonnée.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-markdown-5",
    "languageId": "markdown",
    "question": "Quel balisage insère une image avec texte alternatif ?",
    "options": [
      "[Arbre XML](arbre.png)",
      "#(arbre.png)",
      "<arbre.png>",
      "![Arbre XML](arbre.png)"
    ],
    "correctIndex": 3,
    "explanation": "Le point d’exclamation distingue la syntaxe image de celle du lien.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-markdown-6",
    "languageId": "markdown",
    "question": "Quel balisage correspond à une emphase forte ?",
    "options": [
      "> Important",
      "---",
      "**Important**",
      "# Important"
    ],
    "correctIndex": 2,
    "explanation": "Deux astérisques entourant le texte produisent généralement un élément strong.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-markdown-7",
    "languageId": "markdown",
    "question": "Les tableaux à barres verticales sont-ils définis dans CommonMark de base ?",
    "options": [
      "Non, aucun moteur Markdown ne les prend en charge",
      "Non, ils relèvent notamment de l’extension GFM",
      "Oui, obligatoirement",
      "Oui, mais seulement en PDF"
    ],
    "correctIndex": 1,
    "explanation": "Les tableaux sont une extension prise en charge par certains dialectes, notamment GitHub Flavored Markdown.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-markdown-8",
    "languageId": "markdown",
    "question": "À quoi sert l’identifiant de langage après l’ouverture d’un bloc de code clôturé ?",
    "options": [
      "À fournir une indication de langage au moteur de rendu",
      "À exécuter automatiquement le code",
      "À chiffrer le contenu",
      "À transformer toute la page en code"
    ],
    "correctIndex": 0,
    "explanation": "L’indication peut servir à la coloration syntaxique ; CommonMark n’impose pas son exécution.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-markdown-9",
    "languageId": "markdown",
    "question": "Comment séparer habituellement deux paragraphes ?",
    "options": [
      "Par une tabulation au milieu du texte",
      "Par un seul espace",
      "Par un caractère # final",
      "Par une ligne vide"
    ],
    "correctIndex": 3,
    "explanation": "Une ligne vide sépare les blocs de paragraphes.",
    "difficulty": "Difficile"
  },
  {
    "id": "quality-q-markdown-10",
    "languageId": "markdown",
    "question": "Pourquoi identifier le dialecte Markdown utilisé ?",
    "options": [
      "Le dialecte définit le système d’exploitation",
      "Le dialecte remplace l’encodage UTF-8",
      "Certaines extensions diffèrent selon les moteurs",
      "Tous les moteurs exécutent du JavaScript"
    ],
    "correctIndex": 2,
    "explanation": "Les tableaux, cases à cocher ou mathématiques ne sont pas universellement pris en charge.",
    "difficulty": "Difficile"
  },
  {
    "id": "quality-q-latex-1",
    "languageId": "latex",
    "question": "Quelle commande déclare la classe d’un document LaTeX ?",
    "options": [
      "\\documentclass{article}",
      "\\section{article}",
      "\\usepackage{article}",
      "\\begin{article}"
    ],
    "correctIndex": 0,
    "explanation": "documentclass détermine la classe et les grandes conventions de mise en page.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-latex-2",
    "languageId": "latex",
    "question": "Où place-t-on généralement \\usepackage ?",
    "options": [
      "Après \\end{document}",
      "Dans chaque équation",
      "Uniquement dans le titre",
      "Dans le préambule"
    ],
    "correctIndex": 3,
    "explanation": "Le préambule précède begin{document} et contient les réglages et chargements de packages.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-latex-3",
    "languageId": "latex",
    "question": "Quelle commande introduit une section ?",
    "options": [
      "\\item{Introduction}",
      "\\frac{Introduction}{}",
      "\\section{Introduction}",
      "\\textbf{Introduction}"
    ],
    "correctIndex": 2,
    "explanation": "section représente une unité structurelle et peut participer à la numérotation et au sommaire.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-latex-4",
    "languageId": "latex",
    "question": "Quelle écriture donne un exposant de plusieurs caractères ?",
    "options": [
      "x^{n}+1",
      "x^{n+1}",
      "x^n+1",
      "x_(n+1)"
    ],
    "correctIndex": 1,
    "explanation": "Les accolades regroupent n+1 dans l’exposant.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-latex-5",
    "languageId": "latex",
    "question": "Quelle commande produit un indice i dans une expression ?",
    "options": [
      "x_i",
      "x^i",
      "x/i",
      "x:i"
    ],
    "correctIndex": 0,
    "explanation": "Le caractère underscore introduit un indice en mode mathématique.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-latex-6",
    "languageId": "latex",
    "question": "Quel environnement correspond à une liste numérotée ?",
    "options": [
      "itemize",
      "equation",
      "tabular",
      "enumerate"
    ],
    "correctIndex": 3,
    "explanation": "enumerate numérote les items ; itemize utilise des marqueurs non ordonnés.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-latex-7",
    "languageId": "latex",
    "question": "Quel couple de commandes permet une référence croisée ?",
    "options": [
      "\\frac et \\sqrt",
      "\\begin et \\end uniquement",
      "\\label et \\ref",
      "\\textbf et \\emph"
    ],
    "correctIndex": 2,
    "explanation": "label définit une clé de référence et ref affiche le numéro associé après compilation.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-latex-8",
    "languageId": "latex",
    "question": "Quel caractère sépare habituellement les cellules d’une ligne tabular ?",
    "options": [
      "$",
      "&",
      "#",
      "%"
    ],
    "correctIndex": 1,
    "explanation": "L’esperluette sépare les colonnes d’un tableau tabular.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-latex-9",
    "languageId": "latex",
    "question": "Quel caractère commence un commentaire LaTeX ordinaire ?",
    "options": [
      "%",
      "#",
      "//",
      "<!--"
    ],
    "correctIndex": 0,
    "explanation": "Le pourcentage non échappé introduit un commentaire jusqu’à la fin de la ligne.",
    "difficulty": "Difficile"
  },
  {
    "id": "quality-q-latex-10",
    "languageId": "latex",
    "question": "Que peut faire KaTeX dans STRUCTURA ?",
    "options": [
      "Compiler intégralement toute thèse LaTeX",
      "Exécuter BibTeX et tous les packages",
      "Générer automatiquement une bibliographie complète",
      "Composer des expressions mathématiques compatibles"
    ],
    "correctIndex": 3,
    "explanation": "KaTeX est un moteur de rendu mathématique ; ce n’est pas un environnement complet de compilation LaTeX.",
    "difficulty": "Difficile"
  },
  {
    "id": "quality-q-json-1",
    "languageId": "json",
    "question": "Quel exemple représente un tableau JSON ?",
    "options": [
      "<1, 2, 3>",
      "[1, 2, 3]",
      "{1, 2, 3}",
      "(1, 2, 3)"
    ],
    "correctIndex": 1,
    "explanation": "Les tableaux JSON sont des séquences ordonnées délimitées par des crochets.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-json-2",
    "languageId": "json",
    "question": "Quelle valeur représente l’absence de valeur en JSON ?",
    "options": [
      "null",
      "undefined",
      "None",
      "NULL"
    ],
    "correctIndex": 0,
    "explanation": "null est le littéral JSON prévu ; undefined et None n’en font pas partie.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-json-3",
    "languageId": "json",
    "question": "Quel booléen est valide en JSON ?",
    "options": [
      "True",
      "TRUE",
      "\"True\" comme booléen",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "Les littéraux booléens JSON sont true et false en minuscules.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-json-4",
    "languageId": "json",
    "question": "Quel caractère sépare un nom de membre de sa valeur dans un objet ?",
    "options": [
      ";",
      "->",
      ":",
      "="
    ],
    "correctIndex": 2,
    "explanation": "Le deux-points sépare le nom de membre, entre guillemets doubles, et sa valeur.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-json-5",
    "languageId": "json",
    "question": "Comment représenter une fin de ligne à l’intérieur d’une chaîne JSON ?",
    "options": [
      "Avec une tabulation brute",
      "Avec l’échappement \\n",
      "Avec une fin de ligne brute",
      "Avec <br> obligatoirement"
    ],
    "correctIndex": 1,
    "explanation": "Les caractères de contrôle doivent être échappés dans une chaîne JSON.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-json-6",
    "languageId": "json",
    "question": "Pourquoi éviter les noms de membres en double dans un objet ?",
    "options": [
      "Leur interprétation peut différer entre parseurs",
      "Ils rendent toujours le JSON impossible à analyser",
      "Ils créent une liste automatiquement",
      "Ils deviennent des nombres"
    ],
    "correctIndex": 0,
    "explanation": "RFC 8259 recommande des noms uniques pour une meilleure interopérabilité.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-json-7",
    "languageId": "json",
    "question": "Quel nombre respecte la syntaxe JSON ?",
    "options": [
      "+12",
      "012",
      "NaN",
      "-12.5"
    ],
    "correctIndex": 3,
    "explanation": "Les nombres JSON n’autorisent ni signe plus initial, ni zéro initial superflu, ni NaN.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-json-8",
    "languageId": "json",
    "question": "Que vérifie un parseur JSON standard ?",
    "options": [
      "La véracité des données",
      "La disponibilité des URL stockées",
      "La syntaxe JSON",
      "Le respect automatique de tout JSON Schema"
    ],
    "correctIndex": 2,
    "explanation": "JSON.parse vérifie la syntaxe ; les contraintes métier ou JSON Schema sont distinctes.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-json-9",
    "languageId": "json",
    "question": "Quel type convient à une collection ordonnée de notices ?",
    "options": [
      "Un commentaire",
      "Un tableau d’objets",
      "Une chaîne concaténée uniquement",
      "Un booléen"
    ],
    "correctIndex": 1,
    "explanation": "Un tableau d’objets préserve la liste et les propriétés de chaque notice.",
    "difficulty": "Difficile"
  },
  {
    "id": "quality-q-json-10",
    "languageId": "json",
    "question": "Quel résultat produit JSON.parse(\"42\") ?",
    "options": [
      "Le nombre 42",
      "La chaîne \"42\"",
      "Un tableau vide",
      "Une erreur obligatoire"
    ],
    "correctIndex": 0,
    "explanation": "Un texte JSON peut représenter une valeur scalaire, pas seulement un objet ou tableau.",
    "difficulty": "Difficile"
  },
  {
    "id": "quality-q-yaml-1",
    "languageId": "yaml",
    "question": "Quel caractère introduit un élément de séquence en style bloc ?",
    "options": [
      "=",
      "@",
      "- suivi d’un espace",
      "#"
    ],
    "correctIndex": 2,
    "explanation": "Le tiret suivi d’un espace marque une entrée de séquence en style bloc.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-yaml-2",
    "languageId": "yaml",
    "question": "Quel balisage associe une clé titre à une valeur XML ?",
    "options": [
      "titre => XML",
      "titre: XML",
      "titre=XML",
      "<titre>XML</titre>"
    ],
    "correctIndex": 1,
    "explanation": "Le deux-points suivi d’un espace sépare clé et valeur en style bloc.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-yaml-3",
    "languageId": "yaml",
    "question": "Quel caractère introduit un commentaire YAML hors d’une chaîne citée ?",
    "options": [
      "#",
      "//",
      "%",
      "<!--"
    ],
    "correctIndex": 0,
    "explanation": "Le dièse introduit un commentaire dans les contextes syntaxiques appropriés.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-yaml-4",
    "languageId": "yaml",
    "question": "Quel indicateur de bloc conserve les sauts de ligne internes ?",
    "options": [
      ">",
      "&",
      "*",
      "Le caractère barre verticale (style littéral)"
    ],
    "correctIndex": 3,
    "explanation": "Le style littéral conserve les sauts de ligne ; le style replié > replie généralement les lignes ordinaires.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-yaml-5",
    "languageId": "yaml",
    "question": "Dans le schéma Core YAML 1.2, que devient true non cité ?",
    "options": [
      "Une date",
      "Un alias",
      "Un booléen",
      "Toujours une chaîne"
    ],
    "correctIndex": 2,
    "explanation": "Le schéma Core reconnaît true comme booléen ; les guillemets permettent une chaîne.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-yaml-6",
    "languageId": "yaml",
    "question": "Quel caractère introduit une ancre ?",
    "options": [
      "!",
      "&",
      "*",
      "#"
    ],
    "correctIndex": 1,
    "explanation": "Une ancre &nom peut être référencée par un alias *nom.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-yaml-7",
    "languageId": "yaml",
    "question": "Quel balisage référence l’ancre nom ?",
    "options": [
      "*nom",
      "&nom",
      "#nom",
      "@nom"
    ],
    "correctIndex": 0,
    "explanation": "Un alias utilise l’astérisque suivi du nom de l’ancre.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-yaml-8",
    "languageId": "yaml",
    "question": "Quel extrait représente une séquence en style flow ?",
    "options": [
      "(a, b)",
      "<a, b>",
      "a; b",
      "[a, b]"
    ],
    "correctIndex": 3,
    "explanation": "Les crochets délimitent une séquence en style flow, proche de JSON.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-yaml-9",
    "languageId": "yaml",
    "question": "Quel marqueur indique explicitement le début d’un document YAML ?",
    "options": [
      "***",
      "###",
      "---",
      "==="
    ],
    "correctIndex": 2,
    "explanation": "Trois tirets en début de ligne indiquent un début de document explicite.",
    "difficulty": "Difficile"
  },
  {
    "id": "quality-q-yaml-10",
    "languageId": "yaml",
    "question": "Une indentation apparemment correcte garantit-elle la conformité d’un fichier YAML ?",
    "options": [
      "Oui, si les commentaires sont présents",
      "Non, un parseur et éventuellement un schéma restent nécessaires",
      "Oui, elle suffit toujours",
      "Oui, si le fichier se termine par .yaml"
    ],
    "correctIndex": 1,
    "explanation": "L’indentation n’est qu’une partie de la syntaxe ; les contraintes de données peuvent être séparées.",
    "difficulty": "Difficile"
  },
  {
    "id": "quality-q-xhtml-1",
    "languageId": "xhtml",
    "question": "Quelle règle différencie XHTML servi en XML du HTML analysé comme text/html ?",
    "options": [
      "Les balises deviennent insensibles à la casse",
      "Les attributs peuvent être non cités",
      "Les balises de fin sont toujours facultatives",
      "La syntaxe XML stricte s’applique"
    ],
    "correctIndex": 3,
    "explanation": "Le mode d’analyse XML impose bonne formation, casse et fermeture correcte.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-xhtml-2",
    "languageId": "xhtml",
    "question": "Quel balisage est bien formé pour un saut de ligne XHTML ?",
    "options": [
      "</br>",
      "<br></BR>",
      "<br/>",
      "<br>"
    ],
    "correctIndex": 2,
    "explanation": "Un élément vide peut être écrit avec la syntaxe autofermante XML.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-xhtml-3",
    "languageId": "xhtml",
    "question": "Quelle écriture d’un attribut est conforme à XML ?",
    "options": [
      "id=",
      "id=\"a\"",
      "id=a",
      "id='a sans fermeture"
    ],
    "correctIndex": 1,
    "explanation": "Les valeurs d’attribut XHTML doivent être délimitées par des guillemets.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-xhtml-4",
    "languageId": "xhtml",
    "question": "Pourquoi écrire <p> et </p> avec la même casse ?",
    "options": [
      "XML distingue majuscules et minuscules",
      "Les noms sont automatiquement normalisés",
      "Le CSS l’impose toujours",
      "Les noms doivent être traduits"
    ],
    "correctIndex": 0,
    "explanation": "XML est sensible à la casse et les noms des balises doivent correspondre.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-xhtml-5",
    "languageId": "xhtml",
    "question": "Quel URI d’espace de noms utilise normalement XHTML ?",
    "options": [
      "http://www.w3.org/1999/XSL/Transform",
      "http://www.w3.org/2000/svg",
      "http://example.org/html",
      "http://www.w3.org/1999/xhtml"
    ],
    "correctIndex": 3,
    "explanation": "L’espace de noms XHTML identifie les éléments HTML dans un document XML.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-xhtml-6",
    "languageId": "xhtml",
    "question": "Quel type MIME déclenche généralement l’analyse XHTML en XML ?",
    "options": [
      "application/json",
      "text/plain",
      "application/xhtml+xml",
      "text/css"
    ],
    "correctIndex": 2,
    "explanation": "application/xhtml+xml indique un document XHTML à analyser comme XML.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-xhtml-7",
    "languageId": "xhtml",
    "question": "Quel extrait respecte l’imbrication XML ?",
    "options": [
      "<p></P>",
      "<p><em>Texte</em></p>",
      "<p><em>Texte</p></em>",
      "<p><em>Texte</p>"
    ],
    "correctIndex": 1,
    "explanation": "Les éléments doivent être fermés dans l’ordre inverse de leur ouverture.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-xhtml-8",
    "languageId": "xhtml",
    "question": "Quelle écriture est compatible avec la syntaxe XML d’un attribut booléen XHTML ?",
    "options": [
      "checked=\"checked\"",
      "checked seul",
      "checked=",
      "checked true"
    ],
    "correctIndex": 0,
    "explanation": "En XML, même un attribut booléen nécessite une valeur citée.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-xhtml-9",
    "languageId": "xhtml",
    "question": "Quel balisage permet d’afficher un & littéral dans un texte XHTML ?",
    "options": [
      "& brut",
      "\\&",
      "&#amp;",
      "&amp;"
    ],
    "correctIndex": 3,
    "explanation": "amp est une entité prédéfinie XML.",
    "difficulty": "Difficile"
  },
  {
    "id": "quality-q-xhtml-10",
    "languageId": "xhtml",
    "question": "Une extension .xhtml suffit-elle à garantir que le navigateur analyse le document en XML ?",
    "options": [
      "Oui, uniquement si le titre est présent",
      "Non, XML ne peut jamais être analysé par un navigateur",
      "Non, le type de contenu et le contexte de traitement comptent",
      "Oui, toujours"
    ],
    "correctIndex": 2,
    "explanation": "Le mode d’analyse dépend notamment du type MIME, pas simplement de l’extension.",
    "difficulty": "Difficile"
  },
  {
    "id": "quality-q-dtd-1",
    "languageId": "dtd",
    "question": "Quelle déclaration définit un élément titre contenant du texte analysé ?",
    "options": [
      "<!ELEMENT titre (#PCDATA)>",
      "<!ATTLIST titre CDATA>",
      "<titre>#PCDATA</titre>",
      "<!ENTITY titre EMPTY>"
    ],
    "correctIndex": 0,
    "explanation": "ELEMENT définit le modèle de contenu d’un élément ; #PCDATA désigne du texte analysé.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-dtd-2",
    "languageId": "dtd",
    "question": "Que signifie livre* dans un modèle de contenu DTD ?",
    "options": [
      "Un seul livre",
      "Un ou plusieurs livres",
      "Zéro ou un livre",
      "Zéro ou plusieurs livres"
    ],
    "correctIndex": 3,
    "explanation": "L’astérisque désigne zéro ou plusieurs occurrences.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-dtd-3",
    "languageId": "dtd",
    "question": "Que signifie livre+ dans un modèle DTD ?",
    "options": [
      "Zéro ou plusieurs occurrences",
      "Exactement deux occurrences",
      "Une ou plusieurs occurrences",
      "Zéro ou une occurrence"
    ],
    "correctIndex": 2,
    "explanation": "Le plus exige au moins une occurrence.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-dtd-4",
    "languageId": "dtd",
    "question": "Que signifie auteur? dans un modèle DTD ?",
    "options": [
      "Zéro ou plusieurs occurrences",
      "Zéro ou une occurrence",
      "Une ou plusieurs occurrences",
      "Exactement une occurrence"
    ],
    "correctIndex": 1,
    "explanation": "Le point d’interrogation indique un élément facultatif non répétable.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-dtd-5",
    "languageId": "dtd",
    "question": "Quel modèle impose titre puis auteur ?",
    "options": [
      "(titre, auteur)",
      "(titre / auteur)",
      "(titre auteur)",
      "(auteur, titre)"
    ],
    "correctIndex": 0,
    "explanation": "La virgule représente une séquence dans l’ordre donné.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-dtd-6",
    "languageId": "dtd",
    "question": "Quel modèle permet titre ou nom ?",
    "options": [
      "(titre, nom)",
      "(titre + nom)",
      "(titre? nom?)",
      "(titre ou nom) écrit avec une barre verticale : (titre [barre] nom)"
    ],
    "correctIndex": 3,
    "explanation": "Une barre verticale sépare les alternatives ; la virgule impose une séquence.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-dtd-7",
    "languageId": "dtd",
    "question": "Quel mot-clé impose la présence d’un attribut ?",
    "options": [
      "#PCDATA",
      "EMPTY",
      "#REQUIRED",
      "#IMPLIED"
    ],
    "correctIndex": 2,
    "explanation": "#REQUIRED rend obligatoire un attribut déclaré dans ATTLIST.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-dtd-8",
    "languageId": "dtd",
    "question": "Quel mot-clé indique un attribut facultatif sans valeur par défaut ?",
    "options": [
      "IDREF",
      "#IMPLIED",
      "#REQUIRED",
      "ANY"
    ],
    "correctIndex": 1,
    "explanation": "#IMPLIED permet l’omission de l’attribut sans lui fournir une valeur.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-dtd-9",
    "languageId": "dtd",
    "question": "Que signifie EMPTY dans une déclaration ELEMENT ?",
    "options": [
      "L’élément ne peut pas contenir de texte ni d’élément enfant",
      "L’élément ne peut porter aucun attribut",
      "L’élément est obligatoire",
      "L’élément accepte tout contenu"
    ],
    "correctIndex": 0,
    "explanation": "EMPTY contraint le contenu, non les attributs déclarés séparément.",
    "difficulty": "Difficile"
  },
  {
    "id": "quality-q-dtd-10",
    "languageId": "dtd",
    "question": "Quelle déclaration associe une DTD externe au document racine catalogue ?",
    "options": [
      "<DTD src=\"catalogue.dtd\">",
      "<?DTD catalogue.dtd?>",
      "<!ELEMENT catalogue SYSTEM>",
      "<!DOCTYPE catalogue SYSTEM \"catalogue.dtd\">"
    ],
    "correctIndex": 3,
    "explanation": "DOCTYPE avec SYSTEM peut désigner un sous-ensemble externe de la DTD.",
    "difficulty": "Difficile"
  },
  {
    "id": "quality-q-entities-1",
    "languageId": "entities",
    "question": "Quelle référence XML représente le caractère inférieur à ?",
    "options": [
      "&inferieur;",
      "&lt;",
      "&less;",
      "&low;"
    ],
    "correctIndex": 1,
    "explanation": "lt fait partie des cinq entités prédéfinies en XML.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-entities-2",
    "languageId": "entities",
    "question": "Quelle référence représente l’esperluette ?",
    "options": [
      "&amp;",
      "&and;",
      "&esperluette;",
      "&et;"
    ],
    "correctIndex": 0,
    "explanation": "amp permet d’écrire une esperluette littérale sans introduire une référence.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-entities-3",
    "languageId": "entities",
    "question": "Quelle référence représente l’apostrophe ?",
    "options": [
      "&apostrophe;",
      "&quote;",
      "&single;",
      "&apos;"
    ],
    "correctIndex": 3,
    "explanation": "apos est une entité XML prédéfinie.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-entities-4",
    "languageId": "entities",
    "question": "Quelle référence décimale désigne le caractère A (code Unicode 65) ?",
    "options": [
      "&#x65;",
      "&#A;",
      "&#65;",
      "&65;"
    ],
    "correctIndex": 2,
    "explanation": "Une référence numérique décimale commence par &# puis le nombre décimal.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-entities-5",
    "languageId": "entities",
    "question": "Quelle référence hexadécimale désigne A (U+0041) ?",
    "options": [
      "&#x65;",
      "&#x41;",
      "&#41;",
      "&x41;"
    ],
    "correctIndex": 1,
    "explanation": "Le préfixe &#x introduit un nombre hexadécimal.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-entities-6",
    "languageId": "entities",
    "question": "Quelle déclaration définit une entité générale interne nommée ecole ?",
    "options": [
      "<!ENTITY ecole \"Institut\">",
      "<!ELEMENT ecole CDATA>",
      "<entity name=\"ecole\">Institut</entity>",
      "<!ATTLIST ecole \"Institut\">"
    ],
    "correctIndex": 0,
    "explanation": "ENTITY associe ici un nom à un texte de remplacement interne.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-entities-7",
    "languageId": "entities",
    "question": "Comment référencer une entité générale ecole déclarée ?",
    "options": [
      "%ecole;",
      "#ecole",
      "<ecole/>",
      "&ecole;"
    ],
    "correctIndex": 3,
    "explanation": "Une référence d’entité générale utilise l’esperluette, le nom et le point-virgule.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-entities-8",
    "languageId": "entities",
    "question": "Dans quel contexte emploie-t-on principalement %nom; ?",
    "options": [
      "Dans un objet JSON",
      "Dans une feuille CSS",
      "Dans les déclarations de DTD pour les entités paramètres",
      "Dans le texte HTML courant"
    ],
    "correctIndex": 2,
    "explanation": "Les entités paramètres servent à composer certaines déclarations DTD.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-entities-9",
    "languageId": "entities",
    "question": "&eacute; est-elle prédéfinie en XML ?",
    "options": [
      "Non, elle est impossible dans tout XML",
      "Non, elle doit être déclarée ou remplacée par une référence numérique",
      "Oui, dans tout XML",
      "Oui, si l’extension est .xml"
    ],
    "correctIndex": 1,
    "explanation": "Les références nommées HTML ne sont pas toutes prédéfinies en XML.",
    "difficulty": "Difficile"
  },
  {
    "id": "quality-q-entities-10",
    "languageId": "entities",
    "question": "Pourquoi désactiver par défaut la résolution des entités externes dans un parseur pédagogique ?",
    "options": [
      "Pour éviter des accès non souhaités à des ressources externes",
      "Pour supprimer tous les attributs",
      "Pour rendre le XML toujours valide",
      "Pour transformer XML en JSON"
    ],
    "correctIndex": 0,
    "explanation": "La résolution externe peut provoquer des lectures ou requêtes inattendues ; elle doit être contrôlée.",
    "difficulty": "Difficile"
  },
  {
    "id": "quality-q-xpath-1",
    "languageId": "xpath",
    "question": "Que sélectionne /bibliotheque/livre ?",
    "options": [
      "Le texte de tous les titres",
      "Le parent de bibliotheque",
      "Les éléments livre enfants de la racine bibliotheque",
      "Tous les attributs livre"
    ],
    "correctIndex": 2,
    "explanation": "Un chemin absolu part du nœud racine du document et suit les étapes enfant.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-xpath-2",
    "languageId": "xpath",
    "question": "Quelle expression sélectionne les éléments titre à toute profondeur ?",
    "options": [
      "..",
      "//titre",
      "/titre uniquement",
      "@titre"
    ],
    "correctIndex": 1,
    "explanation": "Le raccourci // permet de sélectionner des descendants correspondant au test de nœud.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-xpath-3",
    "languageId": "xpath",
    "question": "Que sélectionne //livre/@id ?",
    "options": [
      "Les attributs id des éléments livre",
      "Les éléments id enfants de livre",
      "Les valeurs de tous les titres",
      "Les livres sans attribut"
    ],
    "correctIndex": 0,
    "explanation": "Le symbole @ introduit un test d’attribut.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-xpath-4",
    "languageId": "xpath",
    "question": "Que sélectionne //livre[prix < 30] ?",
    "options": [
      "Les 30 premiers livres",
      "Tous les éléments prix",
      "Les livres dont l’identifiant vaut prix",
      "Les livres ayant un prix enfant inférieur à 30"
    ],
    "correctIndex": 3,
    "explanation": "Le prédicat filtre les livres selon la comparaison numérique applicable.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-xpath-5",
    "languageId": "xpath",
    "question": "En XPath 1.0, quel indice possède le premier nœud d’un contexte ?",
    "options": [
      "-1",
      "2",
      "1",
      "0"
    ],
    "correctIndex": 2,
    "explanation": "position() commence à 1 dans un ensemble de nœuds en contexte.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-xpath-6",
    "languageId": "xpath",
    "question": "Quelle expression compte les éléments livre ?",
    "options": [
      "size(//livre)",
      "count(//livre)",
      "length(//livre)",
      "sum(//livre)"
    ],
    "correctIndex": 1,
    "explanation": "count renvoie le nombre de nœuds dans l’ensemble.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-xpath-7",
    "languageId": "xpath",
    "question": "Quel raccourci désigne le parent du nœud courant ?",
    "options": [
      "..",
      ".",
      "@",
      "//"
    ],
    "correctIndex": 0,
    "explanation": "Deux points correspondent au raccourci parent::node().",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-xpath-8",
    "languageId": "xpath",
    "question": "Quelle fonction teste la présence d’une sous-chaîne en XPath 1.0 ?",
    "options": [
      "includes()",
      "substring-index()",
      "match()",
      "contains()"
    ],
    "correctIndex": 3,
    "explanation": "contains(chaîne, sous-chaîne) renvoie un booléen.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-xpath-9",
    "languageId": "xpath",
    "question": "Que signifie ancestor::section ?",
    "options": [
      "Les sections suivantes uniquement",
      "Tous les attributs section",
      "Les éléments section parmi les ancêtres",
      "Les enfants section directs"
    ],
    "correctIndex": 2,
    "explanation": "L’axe ancestor remonte vers les ancêtres du nœud de contexte.",
    "difficulty": "Difficile"
  },
  {
    "id": "quality-q-xpath-10",
    "languageId": "xpath",
    "question": "Quelle expression sélectionne le premier livre de tout le résultat de //livre ?",
    "options": [
      "//livre[last()]",
      "(//livre)[1]",
      "//livre[1] dans tous les cas",
      "//livre[0]"
    ],
    "correctIndex": 1,
    "explanation": "Les parenthèses appliquent le prédicat au résultat global ; //livre[1] peut sélectionner le premier livre de plusieurs parents.",
    "difficulty": "Difficile"
  },
  {
    "id": "quality-q-xslt-1",
    "languageId": "xslt",
    "question": "Quel espace de noms identifie les instructions XSLT ?",
    "options": [
      "http://www.w3.org/1999/xhtml",
      "http://www.w3.org/2000/svg",
      "http://example.org/xpath",
      "http://www.w3.org/1999/XSL/Transform"
    ],
    "correctIndex": 3,
    "explanation": "Les instructions sont reconnues par cet URI, indépendamment du préfixe choisi.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-xslt-2",
    "languageId": "xslt",
    "question": "Que représente match=\"/\" dans xsl:template ?",
    "options": [
      "Une instruction de tri",
      "Une déclaration de variable",
      "Une règle associée au nœud racine du document",
      "Une règle réservée aux attributs"
    ],
    "correctIndex": 2,
    "explanation": "Le motif / correspond au nœud racine du document.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-xslt-3",
    "languageId": "xslt",
    "question": "Quelle instruction insère la valeur textuelle d’une expression XPath ?",
    "options": [
      "xsl:output",
      "xsl:value-of",
      "xsl:sort",
      "xsl:stylesheet"
    ],
    "correctIndex": 1,
    "explanation": "value-of produit du texte à partir de la valeur de l’expression select.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-xslt-4",
    "languageId": "xslt",
    "question": "Quelle instruction parcourt un ensemble de nœuds sélectionnés ?",
    "options": [
      "xsl:for-each",
      "xsl:if",
      "xsl:variable",
      "xsl:comment"
    ],
    "correctIndex": 0,
    "explanation": "for-each évalue son contenu pour chaque nœud sélectionné.",
    "difficulty": "Facile"
  },
  {
    "id": "quality-q-xslt-5",
    "languageId": "xslt",
    "question": "Quelle instruction exécute son contenu lorsque test est vrai ?",
    "options": [
      "xsl:output",
      "xsl:include",
      "xsl:text",
      "xsl:if"
    ],
    "correctIndex": 3,
    "explanation": "if évalue une condition XPath convertie en booléen.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-xslt-6",
    "languageId": "xslt",
    "question": "Quelle structure exprime des alternatives conditionnelles ?",
    "options": [
      "xsl:output avec xsl:template",
      "xsl:for-each avec xsl:comment",
      "xsl:choose avec xsl:when et xsl:otherwise",
      "xsl:sort avec xsl:text"
    ],
    "correctIndex": 2,
    "explanation": "choose examine les conditions when dans l’ordre et utilise otherwise si aucune ne convient.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-xslt-7",
    "languageId": "xslt",
    "question": "Quelle instruction doit précéder le contenu de xsl:for-each pour trier les nœuds ?",
    "options": [
      "xsl:element",
      "xsl:sort",
      "xsl:copy-of",
      "xsl:value-of"
    ],
    "correctIndex": 1,
    "explanation": "sort définit une clé et éventuellement un ordre et un type de tri.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-xslt-8",
    "languageId": "xslt",
    "question": "Quelle instruction déclenche l’application des règles de modèles à des nœuds ?",
    "options": [
      "xsl:apply-templates",
      "xsl:output",
      "xsl:attribute",
      "xsl:strip-space"
    ],
    "correctIndex": 0,
    "explanation": "apply-templates fait traiter les nœuds sélectionnés par les règles correspondantes.",
    "difficulty": "Moyen"
  },
  {
    "id": "quality-q-xslt-9",
    "languageId": "xslt",
    "question": "Quelle déclaration demande une sérialisation HTML ?",
    "options": [
      "<xsl:template method=\"html\"/>",
      "<xsl:sort method=\"html\"/>",
      "<xsl:stylesheet type=\"html\"/>",
      "<xsl:output method=\"html\"/>"
    ],
    "correctIndex": 3,
    "explanation": "output configure la méthode de sérialisation du résultat.",
    "difficulty": "Difficile"
  },
  {
    "id": "quality-q-xslt-10",
    "languageId": "xslt",
    "question": "Pourquoi distinguer les versions XSLT 1.0 et 3.0 dans STRUCTURA ?",
    "options": [
      "XSLT 3.0 est uniquement une feuille CSS",
      "XSLT 1.0 ne peut produire du HTML",
      "Les instructions et fonctions disponibles dépendent du moteur et de la version",
      "Toutes les versions sont parfaitement interchangeables"
    ],
    "correctIndex": 2,
    "explanation": "Les fonctionnalités évoluent avec les versions ; l’atelier local est destiné aux exercices XSLT 1.0.",
    "difficulty": "Difficile"
  }
];
export const EXPANDED_FLASHCARDS:Flashcard[] = [
  {
    "id": "quality-fc-html-1",
    "languageId": "html",
    "category": "Document",
    "question": "Quel élément contient le titre affiché dans l’onglet du navigateur ?",
    "answer": "title appartient à head et définit le titre du document, tandis que h1 est un titre du contenu.",
    "hint": "Document"
  },
  {
    "id": "quality-fc-html-2",
    "languageId": "html",
    "category": "Accessibilité",
    "question": "Quel attribut associe explicitement label à un champ ?",
    "answer": "Le couple for/id rend l’association explicite et permet notamment de cliquer sur le libellé.",
    "hint": "Accessibilité"
  },
  {
    "id": "quality-fc-html-3",
    "languageId": "html",
    "category": "Formulaires",
    "question": "Quelle valeur de type déclenche explicitement la soumission d’un formulaire ?",
    "answer": "Un bouton de type submit soumet le formulaire ; reset restaure les valeurs initiales.",
    "hint": "Formulaires"
  },
  {
    "id": "quality-fc-html-4",
    "languageId": "html",
    "category": "Tableaux",
    "question": "Quel attribut indique qu’une cellule th identifie une colonne ?",
    "answer": "scope=\"col\" indique la portée de l’en-tête sur sa colonne.",
    "hint": "Tableaux"
  },
  {
    "id": "quality-fc-html-5",
    "languageId": "html",
    "category": "Liens",
    "question": "Quel lien cible un élément de la même page dont id vaut catalogue ?",
    "answer": "Le fragment #catalogue cible l’identifiant catalogue dans le document courant.",
    "hint": "Liens"
  },
  {
    "id": "quality-fc-html-6",
    "languageId": "html",
    "category": "Images",
    "question": "Quel texte alternatif convient à une image strictement décorative ?",
    "answer": "Un alt vide permet aux technologies d’assistance d’ignorer une image purement décorative.",
    "hint": "Images"
  },
  {
    "id": "quality-fc-html-7",
    "languageId": "html",
    "category": "Métadonnées",
    "question": "Quel balisage déclare l’encodage UTF-8 dans head ?",
    "answer": "La déclaration meta charset indique l’encodage du document HTML.",
    "hint": "Métadonnées"
  },
  {
    "id": "quality-fc-html-8",
    "languageId": "html",
    "category": "Structure",
    "question": "Quel élément convient à une liste de termes et de descriptions ?",
    "answer": "dl regroupe des ensembles de dt (termes) et dd (descriptions).",
    "hint": "Structure"
  },
  {
    "id": "quality-fc-css-1",
    "languageId": "css",
    "category": "Sélecteurs",
    "question": "Quel sélecteur cible uniquement les paragraphes enfants directs de article ?",
    "answer": "Le combinateur > exige une relation parent-enfant directe ; l’espace inclut tous les descendants.",
    "hint": "Sélecteurs"
  },
  {
    "id": "quality-fc-css-2",
    "languageId": "css",
    "category": "Cascade",
    "question": "À origine, importance, couche et spécificité égales, quelle déclaration l’emporte ?",
    "answer": "L’ordre de source départage les déclarations concurrentes lorsque les priorités précédentes sont égales.",
    "hint": "Cascade"
  },
  {
    "id": "quality-fc-css-3",
    "languageId": "css",
    "category": "Unités",
    "question": "À quoi correspond 1rem ?",
    "answer": "rem est une unité relative à la taille de police de la racine.",
    "hint": "Unités"
  },
  {
    "id": "quality-fc-css-4",
    "languageId": "css",
    "category": "Flexbox",
    "question": "Quelle propriété répartit les éléments sur l’axe principal d’un conteneur flex ?",
    "answer": "justify-content distribue l’espace sur l’axe principal ; align-items agit sur l’axe transversal.",
    "hint": "Flexbox"
  },
  {
    "id": "quality-fc-css-5",
    "languageId": "css",
    "category": "Grid",
    "question": "Quelle déclaration crée trois colonnes de même fraction disponible ?",
    "answer": "repeat(3, 1fr) définit trois pistes flexibles de poids égal.",
    "hint": "Grid"
  },
  {
    "id": "quality-fc-css-6",
    "languageId": "css",
    "category": "Accessibilité",
    "question": "Quel pseudo-état permet de styliser un indicateur de focus selon les heuristiques du navigateur ?",
    "answer": ":focus-visible aide à rendre visible le focus notamment lors de la navigation au clavier.",
    "hint": "Accessibilité"
  },
  {
    "id": "quality-fc-css-7",
    "languageId": "css",
    "category": "Responsive",
    "question": "Quelle règle applique des styles à partir d’une largeur de fenêtre de 768 px ?",
    "answer": "min-width teste la largeur minimale de la zone d’affichage.",
    "hint": "Responsive"
  },
  {
    "id": "quality-fc-css-8",
    "languageId": "css",
    "category": "Héritage",
    "question": "Quelle propriété est normalement héritée par les descendants ?",
    "answer": "color est héritée par défaut ; les dimensions et marges ne le sont généralement pas.",
    "hint": "Héritage"
  },
  {
    "id": "quality-fc-xml-1",
    "languageId": "xml",
    "category": "Syntaxe",
    "question": "Quel extrait est bien formé ?",
    "answer": "XML exige une racine unique, des noms sensibles à la casse et une imbrication correcte.",
    "hint": "Syntaxe"
  },
  {
    "id": "quality-fc-xml-2",
    "languageId": "xml",
    "category": "Attributs",
    "question": "Quel attribut XML est syntaxiquement correct ?",
    "answer": "Les valeurs d’attribut doivent être entre guillemets et un nom d’attribut ne peut être répété sur un même élément.",
    "hint": "Attributs"
  },
  {
    "id": "quality-fc-xml-3",
    "languageId": "xml",
    "category": "Encodage",
    "question": "Que fait encoding=\"UTF-8\" dans la déclaration XML ?",
    "answer": "La déclaration doit correspondre à l’encodage réel du document.",
    "hint": "Encodage"
  },
  {
    "id": "quality-fc-xml-4",
    "languageId": "xml",
    "category": "Espaces de noms",
    "question": "Quel attribut déclare un espace de noms associé au préfixe dc ?",
    "answer": "xmlns:dc associe le préfixe dc à un URI d’espace de noms.",
    "hint": "Espaces de noms"
  },
  {
    "id": "quality-fc-xml-5",
    "languageId": "xml",
    "category": "CDATA",
    "question": "À quoi sert une section CDATA ?",
    "answer": "Dans CDATA, les caractères sont traités comme texte jusqu’au délimiteur ]]>.",
    "hint": "CDATA"
  },
  {
    "id": "quality-fc-xml-6",
    "languageId": "xml",
    "category": "Commentaires",
    "question": "Quel commentaire est autorisé en XML ?",
    "answer": "Un commentaire XML ne peut pas contenir la séquence -- dans son contenu.",
    "hint": "Commentaires"
  },
  {
    "id": "quality-fc-xml-7",
    "languageId": "xml",
    "category": "Arbre",
    "question": "Quel est le parent de titre dans <livre><titre>XML</titre></livre> ?",
    "answer": "Le nœud élément livre contient directement l’élément titre.",
    "hint": "Arbre"
  },
  {
    "id": "quality-fc-xml-8",
    "languageId": "xml",
    "category": "Validation",
    "question": "Que prouve l’absence d’erreur d’un simple parseur non validant ?",
    "answer": "La validation exige un contrôle contre une grammaire ou un schéma approprié.",
    "hint": "Validation"
  },
  {
    "id": "quality-fc-markdown-1",
    "languageId": "markdown",
    "category": "Structure",
    "question": "Quel balisage crée un titre de niveau 2 en CommonMark ?",
    "answer": "Deux dièses suivis d’un espace indiquent un titre ATX de niveau 2.",
    "hint": "Structure"
  },
  {
    "id": "quality-fc-markdown-2",
    "languageId": "markdown",
    "category": "Citations",
    "question": "Quel caractère introduit une citation de bloc ?",
    "answer": "Le marqueur > introduit une citation de bloc.",
    "hint": "Citations"
  },
  {
    "id": "quality-fc-markdown-3",
    "languageId": "markdown",
    "category": "Code",
    "question": "Comment représenter une commande courte comme du code en ligne ?",
    "answer": "Les délimiteurs backtick définissent un segment de code en ligne.",
    "hint": "Code"
  },
  {
    "id": "quality-fc-markdown-4",
    "languageId": "markdown",
    "category": "Listes",
    "question": "Quel début de ligne forme une liste non ordonnée ?",
    "answer": "Le tiret suivi d’un espace est l’un des marqueurs de liste non ordonnée.",
    "hint": "Listes"
  },
  {
    "id": "quality-fc-markdown-5",
    "languageId": "markdown",
    "category": "Images",
    "question": "Quel balisage insère une image avec texte alternatif ?",
    "answer": "Le point d’exclamation distingue la syntaxe image de celle du lien.",
    "hint": "Images"
  },
  {
    "id": "quality-fc-markdown-6",
    "languageId": "markdown",
    "category": "Emphase",
    "question": "Quel balisage correspond à une emphase forte ?",
    "answer": "Deux astérisques entourant le texte produisent généralement un élément strong.",
    "hint": "Emphase"
  },
  {
    "id": "quality-fc-markdown-7",
    "languageId": "markdown",
    "category": "Extensions",
    "question": "Les tableaux à barres verticales sont-ils définis dans CommonMark de base ?",
    "answer": "Les tableaux sont une extension prise en charge par certains dialectes, notamment GitHub Flavored Markdown.",
    "hint": "Extensions"
  },
  {
    "id": "quality-fc-markdown-8",
    "languageId": "markdown",
    "category": "Code",
    "question": "À quoi sert l’identifiant de langage après l’ouverture d’un bloc de code clôturé ?",
    "answer": "L’indication peut servir à la coloration syntaxique ; CommonMark n’impose pas son exécution.",
    "hint": "Code"
  },
  {
    "id": "quality-fc-markdown-9",
    "languageId": "markdown",
    "category": "Paragraphes",
    "question": "Comment séparer habituellement deux paragraphes ?",
    "answer": "Une ligne vide sépare les blocs de paragraphes.",
    "hint": "Paragraphes"
  },
  {
    "id": "quality-fc-latex-1",
    "languageId": "latex",
    "category": "Structure",
    "question": "Quelle commande déclare la classe d’un document LaTeX ?",
    "answer": "documentclass détermine la classe et les grandes conventions de mise en page.",
    "hint": "Structure"
  },
  {
    "id": "quality-fc-latex-2",
    "languageId": "latex",
    "category": "Structure",
    "question": "Où place-t-on généralement \\usepackage ?",
    "answer": "Le préambule précède begin{document} et contient les réglages et chargements de packages.",
    "hint": "Structure"
  },
  {
    "id": "quality-fc-latex-3",
    "languageId": "latex",
    "category": "Hiérarchie",
    "question": "Quelle commande introduit une section ?",
    "answer": "section représente une unité structurelle et peut participer à la numérotation et au sommaire.",
    "hint": "Hiérarchie"
  },
  {
    "id": "quality-fc-latex-4",
    "languageId": "latex",
    "category": "Mathématiques",
    "question": "Quelle écriture donne un exposant de plusieurs caractères ?",
    "answer": "Les accolades regroupent n+1 dans l’exposant.",
    "hint": "Mathématiques"
  },
  {
    "id": "quality-fc-latex-5",
    "languageId": "latex",
    "category": "Mathématiques",
    "question": "Quelle commande produit un indice i dans une expression ?",
    "answer": "Le caractère underscore introduit un indice en mode mathématique.",
    "hint": "Mathématiques"
  },
  {
    "id": "quality-fc-latex-6",
    "languageId": "latex",
    "category": "Listes",
    "question": "Quel environnement correspond à une liste numérotée ?",
    "answer": "enumerate numérote les items ; itemize utilise des marqueurs non ordonnés.",
    "hint": "Listes"
  },
  {
    "id": "quality-fc-latex-7",
    "languageId": "latex",
    "category": "Références",
    "question": "Quel couple de commandes permet une référence croisée ?",
    "answer": "label définit une clé de référence et ref affiche le numéro associé après compilation.",
    "hint": "Références"
  },
  {
    "id": "quality-fc-latex-8",
    "languageId": "latex",
    "category": "Tableaux",
    "question": "Quel caractère sépare habituellement les cellules d’une ligne tabular ?",
    "answer": "L’esperluette sépare les colonnes d’un tableau tabular.",
    "hint": "Tableaux"
  },
  {
    "id": "quality-fc-json-1",
    "languageId": "json",
    "category": "Types",
    "question": "Quel exemple représente un tableau JSON ?",
    "answer": "Les tableaux JSON sont des séquences ordonnées délimitées par des crochets.",
    "hint": "Types"
  },
  {
    "id": "quality-fc-json-2",
    "languageId": "json",
    "category": "Types",
    "question": "Quelle valeur représente l’absence de valeur en JSON ?",
    "answer": "null est le littéral JSON prévu ; undefined et None n’en font pas partie.",
    "hint": "Types"
  },
  {
    "id": "quality-fc-json-3",
    "languageId": "json",
    "category": "Syntaxe",
    "question": "Quel booléen est valide en JSON ?",
    "answer": "Les littéraux booléens JSON sont true et false en minuscules.",
    "hint": "Syntaxe"
  },
  {
    "id": "quality-fc-json-4",
    "languageId": "json",
    "category": "Structure",
    "question": "Quel caractère sépare un nom de membre de sa valeur dans un objet ?",
    "answer": "Le deux-points sépare le nom de membre, entre guillemets doubles, et sa valeur.",
    "hint": "Structure"
  },
  {
    "id": "quality-fc-json-5",
    "languageId": "json",
    "category": "Chaînes",
    "question": "Comment représenter une fin de ligne à l’intérieur d’une chaîne JSON ?",
    "answer": "Les caractères de contrôle doivent être échappés dans une chaîne JSON.",
    "hint": "Chaînes"
  },
  {
    "id": "quality-fc-json-6",
    "languageId": "json",
    "category": "Interopérabilité",
    "question": "Pourquoi éviter les noms de membres en double dans un objet ?",
    "answer": "RFC 8259 recommande des noms uniques pour une meilleure interopérabilité.",
    "hint": "Interopérabilité"
  },
  {
    "id": "quality-fc-json-7",
    "languageId": "json",
    "category": "Syntaxe",
    "question": "Quel nombre respecte la syntaxe JSON ?",
    "answer": "Les nombres JSON n’autorisent ni signe plus initial, ni zéro initial superflu, ni NaN.",
    "hint": "Syntaxe"
  },
  {
    "id": "quality-fc-json-8",
    "languageId": "json",
    "category": "Validation",
    "question": "Que vérifie un parseur JSON standard ?",
    "answer": "JSON.parse vérifie la syntaxe ; les contraintes métier ou JSON Schema sont distinctes.",
    "hint": "Validation"
  },
  {
    "id": "quality-fc-yaml-1",
    "languageId": "yaml",
    "category": "Structure",
    "question": "Quel caractère introduit un élément de séquence en style bloc ?",
    "answer": "Le tiret suivi d’un espace marque une entrée de séquence en style bloc.",
    "hint": "Structure"
  },
  {
    "id": "quality-fc-yaml-2",
    "languageId": "yaml",
    "category": "Mappages",
    "question": "Quel balisage associe une clé titre à une valeur XML ?",
    "answer": "Le deux-points suivi d’un espace sépare clé et valeur en style bloc.",
    "hint": "Mappages"
  },
  {
    "id": "quality-fc-yaml-3",
    "languageId": "yaml",
    "category": "Commentaires",
    "question": "Quel caractère introduit un commentaire YAML hors d’une chaîne citée ?",
    "answer": "Le dièse introduit un commentaire dans les contextes syntaxiques appropriés.",
    "hint": "Commentaires"
  },
  {
    "id": "quality-fc-yaml-4",
    "languageId": "yaml",
    "category": "Chaînes",
    "question": "Quel indicateur de bloc conserve les sauts de ligne internes ?",
    "answer": "Le style littéral conserve les sauts de ligne ; le style replié > replie généralement les lignes ordinaires.",
    "hint": "Chaînes"
  },
  {
    "id": "quality-fc-yaml-5",
    "languageId": "yaml",
    "category": "Types",
    "question": "Dans le schéma Core YAML 1.2, que devient true non cité ?",
    "answer": "Le schéma Core reconnaît true comme booléen ; les guillemets permettent une chaîne.",
    "hint": "Types"
  },
  {
    "id": "quality-fc-yaml-6",
    "languageId": "yaml",
    "category": "Ancres",
    "question": "Quel caractère introduit une ancre ?",
    "answer": "Une ancre &nom peut être référencée par un alias *nom.",
    "hint": "Ancres"
  },
  {
    "id": "quality-fc-yaml-7",
    "languageId": "yaml",
    "category": "Alias",
    "question": "Quel balisage référence l’ancre nom ?",
    "answer": "Un alias utilise l’astérisque suivi du nom de l’ancre.",
    "hint": "Alias"
  },
  {
    "id": "quality-fc-yaml-8",
    "languageId": "yaml",
    "category": "Style flow",
    "question": "Quel extrait représente une séquence en style flow ?",
    "answer": "Les crochets délimitent une séquence en style flow, proche de JSON.",
    "hint": "Style flow"
  },
  {
    "id": "quality-fc-yaml-9",
    "languageId": "yaml",
    "category": "Documents",
    "question": "Quel marqueur indique explicitement le début d’un document YAML ?",
    "answer": "Trois tirets en début de ligne indiquent un début de document explicite.",
    "hint": "Documents"
  },
  {
    "id": "quality-fc-xhtml-1",
    "languageId": "xhtml",
    "category": "Syntaxe",
    "question": "Quelle règle différencie XHTML servi en XML du HTML analysé comme text/html ?",
    "answer": "Le mode d’analyse XML impose bonne formation, casse et fermeture correcte.",
    "hint": "Syntaxe"
  },
  {
    "id": "quality-fc-xhtml-2",
    "languageId": "xhtml",
    "category": "Éléments vides",
    "question": "Quel balisage est bien formé pour un saut de ligne XHTML ?",
    "answer": "Un élément vide peut être écrit avec la syntaxe autofermante XML.",
    "hint": "Éléments vides"
  },
  {
    "id": "quality-fc-xhtml-3",
    "languageId": "xhtml",
    "category": "Attributs",
    "question": "Quelle écriture d’un attribut est conforme à XML ?",
    "answer": "Les valeurs d’attribut XHTML doivent être délimitées par des guillemets.",
    "hint": "Attributs"
  },
  {
    "id": "quality-fc-xhtml-4",
    "languageId": "xhtml",
    "category": "Casse",
    "question": "Pourquoi écrire <p> et </p> avec la même casse ?",
    "answer": "XML est sensible à la casse et les noms des balises doivent correspondre.",
    "hint": "Casse"
  },
  {
    "id": "quality-fc-xhtml-5",
    "languageId": "xhtml",
    "category": "Espaces de noms",
    "question": "Quel URI d’espace de noms utilise normalement XHTML ?",
    "answer": "L’espace de noms XHTML identifie les éléments HTML dans un document XML.",
    "hint": "Espaces de noms"
  },
  {
    "id": "quality-fc-xhtml-6",
    "languageId": "xhtml",
    "category": "MIME",
    "question": "Quel type MIME déclenche généralement l’analyse XHTML en XML ?",
    "answer": "application/xhtml+xml indique un document XHTML à analyser comme XML.",
    "hint": "MIME"
  },
  {
    "id": "quality-fc-xhtml-7",
    "languageId": "xhtml",
    "category": "Imbrication",
    "question": "Quel extrait respecte l’imbrication XML ?",
    "answer": "Les éléments doivent être fermés dans l’ordre inverse de leur ouverture.",
    "hint": "Imbrication"
  },
  {
    "id": "quality-fc-xhtml-8",
    "languageId": "xhtml",
    "category": "Attributs booléens",
    "question": "Quelle écriture est compatible avec la syntaxe XML d’un attribut booléen XHTML ?",
    "answer": "En XML, même un attribut booléen nécessite une valeur citée.",
    "hint": "Attributs booléens"
  },
  {
    "id": "quality-fc-xhtml-9",
    "languageId": "xhtml",
    "category": "Entités",
    "question": "Quel balisage permet d’afficher un & littéral dans un texte XHTML ?",
    "answer": "amp est une entité prédéfinie XML.",
    "hint": "Entités"
  },
  {
    "id": "quality-fc-xhtml-10",
    "languageId": "xhtml",
    "category": "Normes",
    "question": "Une extension .xhtml suffit-elle à garantir que le navigateur analyse le document en XML ?",
    "answer": "Le mode d’analyse dépend notamment du type MIME, pas simplement de l’extension.",
    "hint": "Normes"
  },
  {
    "id": "quality-fc-dtd-1",
    "languageId": "dtd",
    "category": "Déclarations",
    "question": "Quelle déclaration définit un élément titre contenant du texte analysé ?",
    "answer": "ELEMENT définit le modèle de contenu d’un élément ; #PCDATA désigne du texte analysé.",
    "hint": "Déclarations"
  },
  {
    "id": "quality-fc-dtd-2",
    "languageId": "dtd",
    "category": "Cardinalités",
    "question": "Que signifie livre* dans un modèle de contenu DTD ?",
    "answer": "L’astérisque désigne zéro ou plusieurs occurrences.",
    "hint": "Cardinalités"
  },
  {
    "id": "quality-fc-dtd-3",
    "languageId": "dtd",
    "category": "Cardinalités",
    "question": "Que signifie livre+ dans un modèle DTD ?",
    "answer": "Le plus exige au moins une occurrence.",
    "hint": "Cardinalités"
  },
  {
    "id": "quality-fc-dtd-4",
    "languageId": "dtd",
    "category": "Cardinalités",
    "question": "Que signifie auteur? dans un modèle DTD ?",
    "answer": "Le point d’interrogation indique un élément facultatif non répétable.",
    "hint": "Cardinalités"
  },
  {
    "id": "quality-fc-dtd-5",
    "languageId": "dtd",
    "category": "Séquences",
    "question": "Quel modèle impose titre puis auteur ?",
    "answer": "La virgule représente une séquence dans l’ordre donné.",
    "hint": "Séquences"
  },
  {
    "id": "quality-fc-dtd-6",
    "languageId": "dtd",
    "category": "Choix",
    "question": "Quel modèle permet titre ou nom ?",
    "answer": "Une barre verticale sépare les alternatives ; la virgule impose une séquence.",
    "hint": "Choix"
  },
  {
    "id": "quality-fc-dtd-7",
    "languageId": "dtd",
    "category": "Attributs",
    "question": "Quel mot-clé impose la présence d’un attribut ?",
    "answer": "#REQUIRED rend obligatoire un attribut déclaré dans ATTLIST.",
    "hint": "Attributs"
  },
  {
    "id": "quality-fc-dtd-8",
    "languageId": "dtd",
    "category": "Attributs",
    "question": "Quel mot-clé indique un attribut facultatif sans valeur par défaut ?",
    "answer": "#IMPLIED permet l’omission de l’attribut sans lui fournir une valeur.",
    "hint": "Attributs"
  },
  {
    "id": "quality-fc-dtd-9",
    "languageId": "dtd",
    "category": "Contenu",
    "question": "Que signifie EMPTY dans une déclaration ELEMENT ?",
    "answer": "EMPTY contraint le contenu, non les attributs déclarés séparément.",
    "hint": "Contenu"
  },
  {
    "id": "quality-fc-dtd-10",
    "languageId": "dtd",
    "category": "Document",
    "question": "Quelle déclaration associe une DTD externe au document racine catalogue ?",
    "answer": "DOCTYPE avec SYSTEM peut désigner un sous-ensemble externe de la DTD.",
    "hint": "Document"
  },
  {
    "id": "quality-fc-entities-1",
    "languageId": "entities",
    "category": "Prédéfinies",
    "question": "Quelle référence XML représente le caractère inférieur à ?",
    "answer": "lt fait partie des cinq entités prédéfinies en XML.",
    "hint": "Prédéfinies"
  },
  {
    "id": "quality-fc-entities-2",
    "languageId": "entities",
    "category": "Prédéfinies",
    "question": "Quelle référence représente l’esperluette ?",
    "answer": "amp permet d’écrire une esperluette littérale sans introduire une référence.",
    "hint": "Prédéfinies"
  },
  {
    "id": "quality-fc-entities-3",
    "languageId": "entities",
    "category": "Prédéfinies",
    "question": "Quelle référence représente l’apostrophe ?",
    "answer": "apos est une entité XML prédéfinie.",
    "hint": "Prédéfinies"
  },
  {
    "id": "quality-fc-entities-4",
    "languageId": "entities",
    "category": "Numériques",
    "question": "Quelle référence décimale désigne le caractère A (code Unicode 65) ?",
    "answer": "Une référence numérique décimale commence par &# puis le nombre décimal.",
    "hint": "Numériques"
  },
  {
    "id": "quality-fc-entities-5",
    "languageId": "entities",
    "category": "Numériques",
    "question": "Quelle référence hexadécimale désigne A (U+0041) ?",
    "answer": "Le préfixe &#x introduit un nombre hexadécimal.",
    "hint": "Numériques"
  },
  {
    "id": "quality-fc-entities-6",
    "languageId": "entities",
    "category": "Déclarations",
    "question": "Quelle déclaration définit une entité générale interne nommée ecole ?",
    "answer": "ENTITY associe ici un nom à un texte de remplacement interne.",
    "hint": "Déclarations"
  },
  {
    "id": "quality-fc-entities-7",
    "languageId": "entities",
    "category": "Utilisation",
    "question": "Comment référencer une entité générale ecole déclarée ?",
    "answer": "Une référence d’entité générale utilise l’esperluette, le nom et le point-virgule.",
    "hint": "Utilisation"
  },
  {
    "id": "quality-fc-entities-8",
    "languageId": "entities",
    "category": "Paramètres",
    "question": "Dans quel contexte emploie-t-on principalement %nom; ?",
    "answer": "Les entités paramètres servent à composer certaines déclarations DTD.",
    "hint": "Paramètres"
  },
  {
    "id": "quality-fc-entities-9",
    "languageId": "entities",
    "category": "HTML/XML",
    "question": "&eacute; est-elle prédéfinie en XML ?",
    "answer": "Les références nommées HTML ne sont pas toutes prédéfinies en XML.",
    "hint": "HTML/XML"
  },
  {
    "id": "quality-fc-entities-10",
    "languageId": "entities",
    "category": "Sécurité",
    "question": "Pourquoi désactiver par défaut la résolution des entités externes dans un parseur pédagogique ?",
    "answer": "La résolution externe peut provoquer des lectures ou requêtes inattendues ; elle doit être contrôlée.",
    "hint": "Sécurité"
  },
  {
    "id": "quality-fc-xpath-1",
    "languageId": "xpath",
    "category": "Chemins",
    "question": "Que sélectionne /bibliotheque/livre ?",
    "answer": "Un chemin absolu part du nœud racine du document et suit les étapes enfant.",
    "hint": "Chemins"
  },
  {
    "id": "quality-fc-xpath-2",
    "languageId": "xpath",
    "category": "Descendants",
    "question": "Quelle expression sélectionne les éléments titre à toute profondeur ?",
    "answer": "Le raccourci // permet de sélectionner des descendants correspondant au test de nœud.",
    "hint": "Descendants"
  },
  {
    "id": "quality-fc-xpath-3",
    "languageId": "xpath",
    "category": "Attributs",
    "question": "Que sélectionne //livre/@id ?",
    "answer": "Le symbole @ introduit un test d’attribut.",
    "hint": "Attributs"
  },
  {
    "id": "quality-fc-xpath-4",
    "languageId": "xpath",
    "category": "Prédicats",
    "question": "Que sélectionne //livre[prix < 30] ?",
    "answer": "Le prédicat filtre les livres selon la comparaison numérique applicable.",
    "hint": "Prédicats"
  },
  {
    "id": "quality-fc-xpath-5",
    "languageId": "xpath",
    "category": "Positions",
    "question": "En XPath 1.0, quel indice possède le premier nœud d’un contexte ?",
    "answer": "position() commence à 1 dans un ensemble de nœuds en contexte.",
    "hint": "Positions"
  },
  {
    "id": "quality-fc-xpath-6",
    "languageId": "xpath",
    "category": "Fonctions",
    "question": "Quelle expression compte les éléments livre ?",
    "answer": "count renvoie le nombre de nœuds dans l’ensemble.",
    "hint": "Fonctions"
  },
  {
    "id": "quality-fc-xpath-7",
    "languageId": "xpath",
    "category": "Axes",
    "question": "Quel raccourci désigne le parent du nœud courant ?",
    "answer": "Deux points correspondent au raccourci parent::node().",
    "hint": "Axes"
  },
  {
    "id": "quality-fc-xpath-8",
    "languageId": "xpath",
    "category": "Fonctions",
    "question": "Quelle fonction teste la présence d’une sous-chaîne en XPath 1.0 ?",
    "answer": "contains(chaîne, sous-chaîne) renvoie un booléen.",
    "hint": "Fonctions"
  },
  {
    "id": "quality-fc-xpath-9",
    "languageId": "xpath",
    "category": "Axes",
    "question": "Que signifie ancestor::section ?",
    "answer": "L’axe ancestor remonte vers les ancêtres du nœud de contexte.",
    "hint": "Axes"
  },
  {
    "id": "quality-fc-xpath-10",
    "languageId": "xpath",
    "category": "Prédicats",
    "question": "Quelle expression sélectionne le premier livre de tout le résultat de //livre ?",
    "answer": "Les parenthèses appliquent le prédicat au résultat global ; //livre[1] peut sélectionner le premier livre de plusieurs parents.",
    "hint": "Prédicats"
  },
  {
    "id": "quality-fc-xslt-1",
    "languageId": "xslt",
    "category": "Structure",
    "question": "Quel espace de noms identifie les instructions XSLT ?",
    "answer": "Les instructions sont reconnues par cet URI, indépendamment du préfixe choisi.",
    "hint": "Structure"
  },
  {
    "id": "quality-fc-xslt-2",
    "languageId": "xslt",
    "category": "Gabarits",
    "question": "Que représente match=\"/\" dans xsl:template ?",
    "answer": "Le motif / correspond au nœud racine du document.",
    "hint": "Gabarits"
  },
  {
    "id": "quality-fc-xslt-3",
    "languageId": "xslt",
    "category": "Extraction",
    "question": "Quelle instruction insère la valeur textuelle d’une expression XPath ?",
    "answer": "value-of produit du texte à partir de la valeur de l’expression select.",
    "hint": "Extraction"
  },
  {
    "id": "quality-fc-xslt-4",
    "languageId": "xslt",
    "category": "Itération",
    "question": "Quelle instruction parcourt un ensemble de nœuds sélectionnés ?",
    "answer": "for-each évalue son contenu pour chaque nœud sélectionné.",
    "hint": "Itération"
  },
  {
    "id": "quality-fc-xslt-5",
    "languageId": "xslt",
    "category": "Conditions",
    "question": "Quelle instruction exécute son contenu lorsque test est vrai ?",
    "answer": "if évalue une condition XPath convertie en booléen.",
    "hint": "Conditions"
  },
  {
    "id": "quality-fc-xslt-6",
    "languageId": "xslt",
    "category": "Choix",
    "question": "Quelle structure exprime des alternatives conditionnelles ?",
    "answer": "choose examine les conditions when dans l’ordre et utilise otherwise si aucune ne convient.",
    "hint": "Choix"
  },
  {
    "id": "quality-fc-xslt-7",
    "languageId": "xslt",
    "category": "Tri",
    "question": "Quelle instruction doit précéder le contenu de xsl:for-each pour trier les nœuds ?",
    "answer": "sort définit une clé et éventuellement un ordre et un type de tri.",
    "hint": "Tri"
  },
  {
    "id": "quality-fc-xslt-8",
    "languageId": "xslt",
    "category": "Gabarits",
    "question": "Quelle instruction déclenche l’application des règles de modèles à des nœuds ?",
    "answer": "apply-templates fait traiter les nœuds sélectionnés par les règles correspondantes.",
    "hint": "Gabarits"
  },
  {
    "id": "quality-fc-xslt-9",
    "languageId": "xslt",
    "category": "Sortie",
    "question": "Quelle déclaration demande une sérialisation HTML ?",
    "answer": "output configure la méthode de sérialisation du résultat.",
    "hint": "Sortie"
  },
  {
    "id": "quality-fc-xslt-10",
    "languageId": "xslt",
    "category": "Versions",
    "question": "Pourquoi distinguer les versions XSLT 1.0 et 3.0 dans STRUCTURA ?",
    "answer": "Les fonctionnalités évoluent avec les versions ; l’atelier local est destiné aux exercices XSLT 1.0.",
    "hint": "Versions"
  }
];
