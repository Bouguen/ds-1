import type { ExtendedExample } from './extendedExamples';
import type { QuizQuestion, ConceptItem } from '../types';
import type { LearningMission } from './learningMissions';

export const SEMANTIC_EXAMPLES: ExtendedExample[] = [
  {
    "id": "semantic-html-01",
    "language": "html",
    "category": "HTML sémantique",
    "title": "En-tête de page",
    "code": "<header><h1>Bibliothèque universitaire</h1><p>Portail documentaire</p></header>",
    "explanation": "header regroupe les informations introductives ; il peut aussi introduire un article.",
    "challenge": "Ajoutez un sous-titre sans transformer header en head.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Débutant",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-02",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Pied de page",
    "code": "<footer><p>© Bibliothèque universitaire</p><address>Contact : documentation@example.org</address></footer>",
    "explanation": "footer contient les informations de fin du document ou de la section concernée.",
    "challenge": "Ajoutez une mention de licence.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Débutant",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-03",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Navigation principale",
    "code": "<nav aria-label=\"Navigation principale\"><ul><li><a href=\"#catalogue\">Catalogue</a></li><li><a href=\"#services\">Services</a></li></ul></nav><section id=\"catalogue\"><h2>Catalogue</h2></section><section id=\"services\"><h2>Services</h2></section>",
    "explanation": "nav identifie un ensemble important de liens de navigation, pas chaque liste de liens.",
    "challenge": "Ajoutez un lien vers une section Ressources et sa cible.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Débutant",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-04",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Contenu principal",
    "code": "<header><h1>Portail documentaire</h1></header><main><h2>Ressources disponibles</h2><p>Consultez les collections numériques.</p></main><footer>Contact</footer>",
    "explanation": "main désigne le contenu dominant ; une page ne doit pas avoir plusieurs main non masqués.",
    "challenge": "Ajoutez une rubrique dans main, pas un second main.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Débutant",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-05",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Article autonome",
    "code": "<article><h2>Nouvelle collection</h2><p>Une collection de revues est disponible.</p></article>",
    "explanation": "article représente une composition autonome, réutilisable indépendamment.",
    "challenge": "Ajoutez un second article avec son propre titre.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Débutant",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-06",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Section thématique",
    "code": "<section><h2>Collections patrimoniales</h2><p>Manuscrits et archives.</p></section>",
    "explanation": "section regroupe un thème cohérent, généralement doté d’un titre ; ne pas l’utiliser uniquement pour styliser.",
    "challenge": "Ajoutez une section sœur intitulée Revues.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Débutant",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-07",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Contenu complémentaire",
    "code": "<article><h2>Numérisation des archives</h2><p>Le projet préserve les originaux.</p><aside><h3>À lire aussi</h3><p>Guide de conservation préventive.</p></aside></article>",
    "explanation": "aside contient un contenu indirectement lié au contenu environnant.",
    "challenge": "Ajoutez un conseil complémentaire.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Débutant",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-08",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Figure et légende",
    "code": "<figure><svg viewBox=\"0 0 240 80\" width=\"240\" height=\"80\" role=\"img\" aria-label=\"Un document parent relié à deux éléments enfants\"><path d=\"M120 20V40H50V55 M120 40H190V55\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"95\" y=\"2\" width=\"50\" height=\"20\" fill=\"#0d9488\"/><rect x=\"25\" y=\"55\" width=\"50\" height=\"20\" fill=\"#2563eb\"/><rect x=\"165\" y=\"55\" width=\"50\" height=\"20\" fill=\"#2563eb\"/></svg><figcaption>Figure 1 — Structure hiérarchique.</figcaption></figure>",
    "explanation": "figure représente un contenu autonome référencé dans le flux ; figcaption fournit sa légende, au début ou à la fin.",
    "challenge": "Modifiez la légende ; distinguez-la de l’alternative textuelle du dessin.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Débutant",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-09",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Date normalisée",
    "code": "<p>Publié le <time datetime=\"2026-12-02\">2 décembre 2026</time>.</p>",
    "explanation": "time associe une date ou heure lisible à une valeur normalisée exploitable par logiciel.",
    "challenge": "Changez la date en conservant la cohérence de datetime.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Débutant",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-10",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Pertinence d’un passage",
    "code": "<p>Résultat pour « XML » : introduction à <mark>XML</mark> et aux schémas.</p>",
    "explanation": "mark signale un passage pertinent dans son contexte, pas une simple couleur de fond.",
    "challenge": "Marquez une autre occurrence du terme recherché.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Débutant",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-11",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Résumé dépliable",
    "code": "<details><summary>Consulter le résumé</summary><p>Le rapport analyse les formats de documents numériques.</p></details>",
    "explanation": "details et summary fournissent une divulgation native sans JavaScript ; le premier summary en est le libellé.",
    "challenge": "Ajoutez open puis comparez le comportement.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Intermédiaire",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-12",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Citations et titres d’œuvres",
    "code": "<blockquote><p>Structurer, c’est rendre les relations explicites.</p></blockquote><p>Exemple fictif, <cite>Manuel de structuration</cite>.</p><p>Le manuel parle de <q>relations explicites</q>.</p>",
    "explanation": "blockquote représente une citation longue, q une citation intégrée, cite le titre d’une œuvre (pas le nom de l’auteur).",
    "challenge": "Transformez une citation courte en citation de bloc.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Intermédiaire",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-13",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Abréviation et définition",
    "code": "<p><dfn><abbr title=\"Document Object Model\">DOM</abbr></dfn> : représentation arborescente du document.</p>",
    "explanation": "dfn signale une occurrence définitoire ; abbr représente une abréviation dont title peut préciser le développement.",
    "challenge": "Ajoutez une définition de DTD avec le développement visible.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Intermédiaire",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-14",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Coordonnées de contact",
    "code": "<article><h2>Documentation du projet</h2><p>Guide éditorial.</p><footer><address>Contact : <a href=\"mailto:documentation@example.org\">Service documentaire</a></address></footer></article>",
    "explanation": "address donne les coordonnées de contact de l’article ou du document concerné ; pas n’importe quelle adresse postale.",
    "challenge": "Ajoutez un autre moyen de contact fictif.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Intermédiaire",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-15",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Progression d’une tâche",
    "code": "<label for=\"scan\">Numérisation : 6 dossiers sur 10</label><progress id=\"scan\" value=\"6\" max=\"10\">60 %</progress>",
    "explanation": "progress représente l’avancement d’une tâche ; sans value, la progression est indéterminée.",
    "challenge": "Passez à 8 dossiers puis supprimez value.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Intermédiaire",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-16",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Mesure dans un intervalle",
    "code": "<label for=\"stock\">Occupation du stockage : 72 %</label><meter id=\"stock\" min=\"0\" max=\"100\" value=\"72\" low=\"30\" high=\"85\" optimum=\"20\">72 %</meter>",
    "explanation": "meter représente une mesure scalaire dans un intervalle connu, pas une progression de tâche.",
    "challenge": "Testez une occupation de 95 % et actualisez le libellé.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Intermédiaire",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-17",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Valeur lisible par machine",
    "code": "<p>Référence : <data value=\"DOC-0042\">Manuel XML</data></p>",
    "explanation": "data associe un contenu visible à une valeur machine ; pour les dates, privilégier time.",
    "challenge": "Ajoutez une deuxième référence avec une valeur distincte.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Intermédiaire",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-18",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Sections imbriquées",
    "code": "<main><h1>Documents structurés</h1><section><h2>HTML</h2><section><h3>Structure</h3><p>Les éléments portent une signification.</p></section></section></main>",
    "explanation": "Les titres h1 à h6 indiquent explicitement la hiérarchie ; section ne change pas automatiquement leur niveau accessible.",
    "challenge": "Ajoutez une sous-section sœur avec h3.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Intermédiaire",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-19",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Article ou section ?",
    "code": "<section><h2>Actualités</h2><article><h3>Ouverture du catalogue</h3><p>Le catalogue est consultable.</p></article><article><h3>Atelier XML</h3><p>Un atelier est proposé.</p></article></section>",
    "explanation": "La rubrique thématique est une section ; chaque actualité autonome est un article.",
    "challenge": "Ajoutez une troisième actualité autonome.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Intermédiaire",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-20",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Générique ou sémantique ?",
    "code": "<style>.bloc{border:1px solid #64748b;padding:12px;margin:8px}</style><div class=\"bloc\"><h2>Notice A</h2><p>Introduction à XML.</p></div><article class=\"bloc\"><h2>Notice A</h2><p>Introduction à XML.</p></article>",
    "explanation": "Ces blocs ont le même rendu CSS, mais article apporte une signification native absente de div. div reste utile pour un groupement sans sens particulier.",
    "challenge": "Remplacez article par div et comparez le rendu et l’arbre.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Intermédiaire",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-21",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Article scientifique",
    "code": "<article><header><h1>Évaluation des documents numériques</h1><p>Équipe de recherche fictive · <time datetime=\"2026\">2026</time></p></header><section><h2>Résumé</h2><p>Étude de la structuration documentaire.</p></section><section><h2>Méthode</h2><p>Analyse comparative des balisages.</p></section><section><h2>Résultats</h2><p>La hiérarchie facilite la navigation.</p></section><footer><p>Exemple pédagogique fictif.</p></footer></article>",
    "explanation": "Un article scientifique autonome comporte des sections identifiées et des informations éditoriales.",
    "challenge": "Ajoutez une section Discussion et une référence à une œuvre.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Avancé",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-22",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Journal électronique",
    "code": "<header><h1>Le Journal numérique</h1></header><main><section><h2>À la une</h2><article><h3>Archives ouvertes</h3><time datetime=\"2026-12-02\">2 décembre</time><p>Un nouveau fonds est consultable.</p></article></section><aside><h2>À suivre</h2><p>Ateliers documentaires.</p></aside></main><footer>Édition pédagogique</footer>",
    "explanation": "L’organisation articule régions globales, rubrique et articles autonomes.",
    "challenge": "Ajoutez une actualité dans la rubrique.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Avancé",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-23",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Blog documentaire",
    "code": "<main><h1>Carnet documentaire</h1><article><header><h2>Apprendre le balisage</h2><p><time datetime=\"2026-11-30\">30 novembre</time></p></header><p>Une pratique essentielle.</p><footer>Catégorie : formation</footer></article></main>",
    "explanation": "header et footer peuvent aussi appartenir à un article ; ils ne sont pas réservés à la page entière.",
    "challenge": "Ajoutez un second billet avec son propre header et footer.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Avancé",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-24",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Notice bibliographique",
    "code": "<article><h2><cite>Les Misérables</cite></h2><dl><dt>Auteur</dt><dd>Victor Hugo</dd><dt>Publication</dt><dd><time datetime=\"1862\">1862</time></dd><dt>Identifiant local fictif</dt><dd><data value=\"B-001\">B-001</data></dd></dl></article>",
    "explanation": "Une notice associe des propriétés documentaires avec dl, dt, dd ; time et data rendent des valeurs explicites.",
    "challenge": "Ajoutez une propriété Langue avec sa valeur.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Avancé",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-25",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Catalogue de bibliothèque",
    "code": "<header><h1>Catalogue</h1></header><search><form action=\"#resultats\"><label for=\"requete\">Rechercher</label><input id=\"requete\" name=\"q\" type=\"search\"><button type=\"submit\">Rechercher</button></form></search><main id=\"resultats\"><h2>Résultats d’exemple</h2><article><h3>Documents structurés</h3><p>Notice de démonstration.</p></article></main>",
    "explanation": "search, ajouté au Living Standard après HTML5, regroupe les contrôles de recherche. Ce formulaire illustre le balisage, pas un moteur opérationnel.",
    "challenge": "Ajoutez un champ Auteur doté d’un label.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Avancé",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-26",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Fiche pédagogique",
    "code": "<main><h1>Leçon : HTML</h1><section><h2>Objectif</h2><p>Choisir le bon élément.</p><details><summary>Correction</summary><p>article décrit un contenu autonome.</p></details></section><p><strong>À retenir :</strong> séparer sens et apparence.</p></main>",
    "explanation": "Les objectifs, corrections dépliables et points importants ont des rôles distincts.",
    "challenge": "Ajoutez une question et sa correction dépliable.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Avancé",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-27",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Rapport de recherche",
    "code": "<main><h1>Rapport de numérisation</h1><section><h2>Contexte</h2><p>Fonds patrimonial.</p></section><section><h2>Indicateurs</h2><label for=\"rapport-avance\">Dossiers traités</label><progress id=\"rapport-avance\" value=\"75\" max=\"100\">75 %</progress></section><section><h2>Conclusion</h2><p>Le traitement se poursuit.</p></section></main>",
    "explanation": "Le rapport organise ses thèmes en sections et exprime l’avancement par progress.",
    "challenge": "Ajoutez une mesure de qualité distincte avec meter.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Avancé",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-28",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Documentation technique",
    "code": "<main><h1>Guide HTML</h1><section><h2>Écrire un titre</h2><pre><code>&lt;h1&gt;Catalogue&lt;/h1&gt;</code></pre><p>Validez avec <kbd>Entrée</kbd>. Résultat attendu : <samp>Document accepté</samp>.</p><p><var>n</var> représente le nombre de notices.</p></section></main>",
    "explanation": "code, kbd, samp et var distinguent code, entrée utilisateur, sortie d’un programme et variable.",
    "challenge": "Ajoutez un nouvel extrait préformaté.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Avancé",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-29",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Portail institutionnel",
    "code": "<header><h1>Institut documentaire</h1><nav aria-label=\"Menu principal\"><a href=\"#formations\">Formations</a> · <a href=\"#contact\">Contact</a></nav></header><main><section id=\"formations\"><h2>Formations</h2><p>Documents numériques.</p></section></main><footer id=\"contact\"><address>Contact : formation@example.org</address></footer>",
    "explanation": "Les régions, liens et coordonnées décrivent les fonctions institutionnelles sans dépendre de CSS.",
    "challenge": "Ajoutez une rubrique de recherche et son lien.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Avancé",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  },
  {
    "id": "semantic-html-30",
    "language": "html",
    "category": "HTML sémantique",
    "title": "Importance et emphase",
    "code": "<p><strong>Attention :</strong> conservez une copie du document. Vous devez <em>vérifier</em> son encodage. <span class=\"reference\">DOC-42</span></p>",
    "explanation": "strong exprime l’importance, em l’accentuation ; span reste un conteneur générique. Leur choix ne dépend pas du gras ou de l’italique.",
    "challenge": "Modifiez l’apparence via CSS sans changer le sens des éléments.",
    "expectedOutcome": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "level": "Avancé",
    "source": "Exemple original — cours HTML/XHTML et HTML Living Standard"
  }
];
export const SEMANTIC_XSLT: ExtendedExample = {
  "id": "semantic-xslt-01",
  "language": "xslt",
  "category": "HTML sémantique",
  "title": "XML vers une notice HTML sémantique",
  "level": "Avancé",
  "source": "Exemple original — HTML Living Standard et XSLT 1.0",
  "code": "<?xml version=\"1.0\"?>\n<xsl:stylesheet version=\"1.0\" xmlns:xsl=\"http://www.w3.org/1999/XSL/Transform\">\n  <xsl:output method=\"html\" encoding=\"UTF-8\"/>\n  <xsl:template match=\"/\">\n    <html lang=\"fr\"><head><title>Catalogue</title></head><body><main><h1>Catalogue</h1>\n      <xsl:for-each select=\"//livre\">\n        <article><h2><cite><xsl:value-of select=\"titre\"/></cite></h2><p><xsl:value-of select=\"auteur\"/></p></article>\n      </xsl:for-each>\n    </main></body></html>\n  </xsl:template>\n</xsl:stylesheet>",
  "explanation": "Transformer un XML contenant des éléments livre, titre et auteur en articles HTML autonomes. Source à essayer : <bibliotheque><livre><titre>Les Misérables</titre><auteur>Victor Hugo</auteur></livre></bibliotheque>.",
  "challenge": "Ajoutez une deuxième notice au XML source.",
  "expectedOutcome": "Chaque livre devient un article avec un titre et un auteur."
};
export const SEMANTIC_QUESTIONS: QuizQuestion[] = [
  {
    "id": "q-semantic-1",
    "languageId": "html",
    "question": "Quel élément identifie le contenu dominant ?",
    "options": [
      "<main>",
      "<aside>",
      "<header>",
      "<footer>"
    ],
    "correctIndex": 0,
    "explanation": "Une page ne comporte qu’un main non masqué.",
    "difficulty": "Facile"
  },
  {
    "id": "q-semantic-2",
    "languageId": "html",
    "question": "Quel élément regroupe les principaux liens de navigation ?",
    "options": [
      "<address>",
      "<nav>",
      "<div>",
      "<section>"
    ],
    "correctIndex": 1,
    "explanation": "nav décrit une navigation importante.",
    "difficulty": "Facile"
  },
  {
    "id": "q-semantic-3",
    "languageId": "html",
    "question": "Quel élément est adapté à un billet autonome ?",
    "options": [
      "<span>",
      "<main>",
      "<article>",
      "<section>"
    ],
    "correctIndex": 2,
    "explanation": "article décrit une composition autonome.",
    "difficulty": "Facile"
  },
  {
    "id": "q-semantic-4",
    "languageId": "html",
    "question": "Quel élément regroupe un thème avec un titre ?",
    "options": [
      "<span>",
      "<footer>",
      "<mark>",
      "<section>"
    ],
    "correctIndex": 3,
    "explanation": "section est un regroupement thématique.",
    "difficulty": "Facile"
  },
  {
    "id": "q-semantic-5",
    "languageId": "html",
    "question": "Quel élément représente du contenu indirectement lié ?",
    "options": [
      "<aside>",
      "<main>",
      "<time>",
      "<nav>"
    ],
    "correctIndex": 0,
    "explanation": "aside représente du contenu complémentaire.",
    "difficulty": "Facile"
  },
  {
    "id": "q-semantic-6",
    "languageId": "html",
    "question": "Quel élément regroupe une introduction à un article ?",
    "options": [
      "<title>",
      "<header>",
      "<head>",
      "<meta>"
    ],
    "correctIndex": 1,
    "explanation": "header peut introduire un article ; head contient les métadonnées.",
    "difficulty": "Facile"
  },
  {
    "id": "q-semantic-7",
    "languageId": "html",
    "question": "Quel élément accueille une légende de figure ?",
    "options": [
      "<summary>",
      "<label>",
      "<figcaption>",
      "<caption>"
    ],
    "correctIndex": 2,
    "explanation": "figcaption décrit la légende d’une figure.",
    "difficulty": "Facile"
  },
  {
    "id": "q-semantic-8",
    "languageId": "html",
    "question": "Quel attribut fournit une valeur de date normalisée à time ?",
    "options": [
      "value",
      "id",
      "title",
      "datetime"
    ],
    "correctIndex": 3,
    "explanation": "datetime encode la date ou l’heure.",
    "difficulty": "Facile"
  },
  {
    "id": "q-semantic-9",
    "languageId": "html",
    "question": "Quel élément marque un passage pertinent pour une recherche ?",
    "options": [
      "<mark>",
      "<strong>",
      "<em>",
      "<span>"
    ],
    "correctIndex": 0,
    "explanation": "mark exprime la pertinence contextuelle.",
    "difficulty": "Facile"
  },
  {
    "id": "q-semantic-10",
    "languageId": "html",
    "question": "Quel élément donne le libellé d’un contenu dépliable ?",
    "options": [
      "<legend>",
      "<summary>",
      "<caption>",
      "<header>"
    ],
    "correctIndex": 1,
    "explanation": "summary est le libellé de details.",
    "difficulty": "Facile"
  },
  {
    "id": "q-semantic-11",
    "languageId": "html",
    "question": "Quel élément désigne le titre d’une œuvre citée ?",
    "options": [
      "<abbr>",
      "<address>",
      "<cite>",
      "<q>"
    ],
    "correctIndex": 2,
    "explanation": "cite désigne le titre d’une œuvre, pas le nom de son auteur.",
    "difficulty": "Moyen"
  },
  {
    "id": "q-semantic-12",
    "languageId": "html",
    "question": "Quel élément indique une occurrence définitoire ?",
    "options": [
      "<abbr>",
      "<b>",
      "<i>",
      "<dfn>"
    ],
    "correctIndex": 3,
    "explanation": "dfn marque le terme en cours de définition.",
    "difficulty": "Moyen"
  },
  {
    "id": "q-semantic-13",
    "languageId": "html",
    "question": "Quel élément exprime l’avancement d’une tâche ?",
    "options": [
      "<progress>",
      "<meter>",
      "<data>",
      "<time>"
    ],
    "correctIndex": 0,
    "explanation": "progress indique la progression d’une tâche.",
    "difficulty": "Moyen"
  },
  {
    "id": "q-semantic-14",
    "languageId": "html",
    "question": "Quel élément exprime une mesure dans un intervalle connu ?",
    "options": [
      "<output>",
      "<meter>",
      "<progress>",
      "<mark>"
    ],
    "correctIndex": 1,
    "explanation": "meter est adapté à une valeur scalaire bornée.",
    "difficulty": "Moyen"
  },
  {
    "id": "q-semantic-15",
    "languageId": "html",
    "question": "Quel élément associe une référence visible à une valeur machine ?",
    "options": [
      "<strong>",
      "<q>",
      "<data>",
      "<span>"
    ],
    "correctIndex": 2,
    "explanation": "data utilise value pour fournir une valeur machine.",
    "difficulty": "Moyen"
  },
  {
    "id": "q-semantic-16",
    "languageId": "html",
    "question": "Quel élément convient aux coordonnées de contact d’un article ?",
    "options": [
      "<aside>",
      "<nav>",
      "<section>",
      "<address>"
    ],
    "correctIndex": 3,
    "explanation": "address concerne les coordonnées de contact du document ou de l’article.",
    "difficulty": "Moyen"
  },
  {
    "id": "q-semantic-17",
    "languageId": "html",
    "question": "Quel conteneur employer si aucun sens particulier ne convient à un bloc ?",
    "options": [
      "<div>",
      "<article>",
      "<main>",
      "<section>"
    ],
    "correctIndex": 0,
    "explanation": "div est un conteneur générique de flux.",
    "difficulty": "Moyen"
  },
  {
    "id": "q-semantic-18",
    "languageId": "html",
    "question": "Quel élément exprime l’importance du texte ?",
    "options": [
      "<span>",
      "<strong>",
      "<b>",
      "<mark>"
    ],
    "correctIndex": 1,
    "explanation": "strong exprime une importance, une gravité ou une urgence.",
    "difficulty": "Moyen"
  },
  {
    "id": "q-semantic-19",
    "languageId": "html",
    "question": "Quel élément du Living Standard regroupe les contrôles de recherche ?",
    "options": [
      "<aside>",
      "<header>",
      "<search>",
      "<nav>"
    ],
    "correctIndex": 2,
    "explanation": "search décrit une zone de recherche ou de filtrage.",
    "difficulty": "Moyen"
  },
  {
    "id": "q-semantic-20",
    "languageId": "html",
    "question": "Quel élément représente l’entrée d’un utilisateur au clavier ?",
    "options": [
      "<samp>",
      "<var>",
      "<code>",
      "<kbd>"
    ],
    "correctIndex": 3,
    "explanation": "kbd désigne une entrée utilisateur ; samp une sortie, var une variable.",
    "difficulty": "Moyen"
  }
];
export const SEMANTIC_MISSIONS: LearningMission[] = [
  {
    "id": "mission-semantic-1",
    "language": "html",
    "level": "Intermédiaire",
    "title": "Mission — Article ou section ?",
    "context": "Vous structurez un document destiné à une bibliothèque ou à un portail de formation.",
    "aim": "La rubrique thématique est une section ; chaque actualité autonome est un article.",
    "objectives": [
      "Identifier le rôle des éléments du code source.",
      "Conserver une hiérarchie de titres cohérente.",
      "Distinguer structure logique et présentation CSS."
    ],
    "task": "Ajoutez une troisième actualité autonome.",
    "code": "<section><h2>Actualités</h2><article><h3>Ouverture du catalogue</h3><p>Le catalogue est consultable.</p></article><article><h3>Atelier XML</h3><p>Un atelier est proposé.</p></article></section>",
    "expected": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "caution": "Ne choisissez pas une balise uniquement pour son rendu visuel. Vérifiez les titres et les imbrications.",
    "question": "Quel élément regroupe un thème avec un titre ?",
    "choices": [
      "<span>",
      "<footer>",
      "<mark>",
      "<section>"
    ],
    "answer": 3,
    "reason": "section est un regroupement thématique."
  },
  {
    "id": "mission-semantic-2",
    "language": "html",
    "level": "Intermédiaire",
    "title": "Mission — Générique ou sémantique ?",
    "context": "Vous structurez un document destiné à une bibliothèque ou à un portail de formation.",
    "aim": "Ces blocs ont le même rendu CSS, mais article apporte une signification native absente de div. div reste utile pour un groupement sans sens particulier.",
    "objectives": [
      "Identifier le rôle des éléments du code source.",
      "Conserver une hiérarchie de titres cohérente.",
      "Distinguer structure logique et présentation CSS."
    ],
    "task": "Remplacez article par div et comparez le rendu et l’arbre.",
    "code": "<style>.bloc{border:1px solid #64748b;padding:12px;margin:8px}</style><div class=\"bloc\"><h2>Notice A</h2><p>Introduction à XML.</p></div><article class=\"bloc\"><h2>Notice A</h2><p>Introduction à XML.</p></article>",
    "expected": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "caution": "Ne choisissez pas une balise uniquement pour son rendu visuel. Vérifiez les titres et les imbrications.",
    "question": "Quel conteneur employer si aucun sens particulier ne convient à un bloc ?",
    "choices": [
      "<div>",
      "<article>",
      "<main>",
      "<section>"
    ],
    "answer": 0,
    "reason": "div est un conteneur générique de flux."
  },
  {
    "id": "mission-semantic-3",
    "language": "html",
    "level": "Avancé",
    "title": "Mission — Article scientifique",
    "context": "Vous structurez un document destiné à une bibliothèque ou à un portail de formation.",
    "aim": "Un article scientifique autonome comporte des sections identifiées et des informations éditoriales.",
    "objectives": [
      "Identifier le rôle des éléments du code source.",
      "Conserver une hiérarchie de titres cohérente.",
      "Distinguer structure logique et présentation CSS."
    ],
    "task": "Ajoutez une section Discussion et une référence à une œuvre.",
    "code": "<article><header><h1>Évaluation des documents numériques</h1><p>Équipe de recherche fictive · <time datetime=\"2026\">2026</time></p></header><section><h2>Résumé</h2><p>Étude de la structuration documentaire.</p></section><section><h2>Méthode</h2><p>Analyse comparative des balisages.</p></section><section><h2>Résultats</h2><p>La hiérarchie facilite la navigation.</p></section><footer><p>Exemple pédagogique fictif.</p></footer></article>",
    "expected": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "caution": "Ne choisissez pas une balise uniquement pour son rendu visuel. Vérifiez les titres et les imbrications.",
    "question": "Quel élément est adapté à un billet autonome ?",
    "choices": [
      "<span>",
      "<main>",
      "<article>",
      "<section>"
    ],
    "answer": 2,
    "reason": "article décrit une composition autonome."
  },
  {
    "id": "mission-semantic-4",
    "language": "html",
    "level": "Avancé",
    "title": "Mission — Notice bibliographique",
    "context": "Vous structurez un document destiné à une bibliothèque ou à un portail de formation.",
    "aim": "Une notice associe des propriétés documentaires avec dl, dt, dd ; time et data rendent des valeurs explicites.",
    "objectives": [
      "Identifier le rôle des éléments du code source.",
      "Conserver une hiérarchie de titres cohérente.",
      "Distinguer structure logique et présentation CSS."
    ],
    "task": "Ajoutez une propriété Langue avec sa valeur.",
    "code": "<article><h2><cite>Les Misérables</cite></h2><dl><dt>Auteur</dt><dd>Victor Hugo</dd><dt>Publication</dt><dd><time datetime=\"1862\">1862</time></dd><dt>Identifiant local fictif</dt><dd><data value=\"B-001\">B-001</data></dd></dl></article>",
    "expected": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "caution": "Ne choisissez pas une balise uniquement pour son rendu visuel. Vérifiez les titres et les imbrications.",
    "question": "Quel élément associe une référence visible à une valeur machine ?",
    "choices": [
      "<strong>",
      "<q>",
      "<data>",
      "<span>"
    ],
    "answer": 2,
    "reason": "data utilise value pour fournir une valeur machine."
  },
  {
    "id": "mission-semantic-5",
    "language": "html",
    "level": "Avancé",
    "title": "Mission — Rapport de recherche",
    "context": "Vous structurez un document destiné à une bibliothèque ou à un portail de formation.",
    "aim": "Le rapport organise ses thèmes en sections et exprime l’avancement par progress.",
    "objectives": [
      "Identifier le rôle des éléments du code source.",
      "Conserver une hiérarchie de titres cohérente.",
      "Distinguer structure logique et présentation CSS."
    ],
    "task": "Ajoutez une mesure de qualité distincte avec meter.",
    "code": "<main><h1>Rapport de numérisation</h1><section><h2>Contexte</h2><p>Fonds patrimonial.</p></section><section><h2>Indicateurs</h2><label for=\"rapport-avance\">Dossiers traités</label><progress id=\"rapport-avance\" value=\"75\" max=\"100\">75 %</progress></section><section><h2>Conclusion</h2><p>Le traitement se poursuit.</p></section></main>",
    "expected": "Le rendu reste lisible et le balisage exprime le rôle décrit dans l’explication.",
    "caution": "Ne choisissez pas une balise uniquement pour son rendu visuel. Vérifiez les titres et les imbrications.",
    "question": "Quel élément exprime l’avancement d’une tâche ?",
    "choices": [
      "<progress>",
      "<meter>",
      "<data>",
      "<time>"
    ],
    "answer": 0,
    "reason": "progress indique la progression d’une tâche."
  }
];
export const SEMANTIC_CONCEPTS: ConceptItem[] = [
  {
    "term": "<header> — En-tête de page",
    "definition": "header regroupe les informations introductives ; il peut aussi introduire un article.",
    "codeSnippet": "<header><h1>Bibliothèque universitaire</h1><p>Portail documentaire</p></header>",
    "tip": "Ajoutez un sous-titre sans transformer header en head."
  },
  {
    "term": "<footer> — Pied de page",
    "definition": "footer contient les informations de fin du document ou de la section concernée.",
    "codeSnippet": "<footer><p>© Bibliothèque universitaire</p><address>Contact : documentation@example.org</address></footer>",
    "tip": "Ajoutez une mention de licence."
  },
  {
    "term": "<nav> — Navigation principale",
    "definition": "nav identifie un ensemble important de liens de navigation, pas chaque liste de liens.",
    "codeSnippet": "<nav aria-label=\"Navigation principale\"><ul><li><a href=\"#catalogue\">Catalogue</a></li><li><a href=\"#services\">Services</a></li></ul></nav><section id=\"catalogue\"><h2>Catalogue</h2></section><section id=\"services\"><h2>Services</h2></section>",
    "tip": "Ajoutez un lien vers une section Ressources et sa cible."
  },
  {
    "term": "<main> — Contenu principal",
    "definition": "main désigne le contenu dominant ; une page ne doit pas avoir plusieurs main non masqués.",
    "codeSnippet": "<header><h1>Portail documentaire</h1></header><main><h2>Ressources disponibles</h2><p>Consultez les collections numériques.</p></main><footer>Contact</footer>",
    "tip": "Ajoutez une rubrique dans main, pas un second main."
  },
  {
    "term": "<article> — Article autonome",
    "definition": "article représente une composition autonome, réutilisable indépendamment.",
    "codeSnippet": "<article><h2>Nouvelle collection</h2><p>Une collection de revues est disponible.</p></article>",
    "tip": "Ajoutez un second article avec son propre titre."
  },
  {
    "term": "<section> — Section thématique",
    "definition": "section regroupe un thème cohérent, généralement doté d’un titre ; ne pas l’utiliser uniquement pour styliser.",
    "codeSnippet": "<section><h2>Collections patrimoniales</h2><p>Manuscrits et archives.</p></section>",
    "tip": "Ajoutez une section sœur intitulée Revues."
  },
  {
    "term": "<aside> — Contenu complémentaire",
    "definition": "aside contient un contenu indirectement lié au contenu environnant.",
    "codeSnippet": "<article><h2>Numérisation des archives</h2><p>Le projet préserve les originaux.</p><aside><h3>À lire aussi</h3><p>Guide de conservation préventive.</p></aside></article>",
    "tip": "Ajoutez un conseil complémentaire."
  },
  {
    "term": "<figure> — Figure et légende",
    "definition": "figure représente un contenu autonome référencé dans le flux ; figcaption fournit sa légende, au début ou à la fin.",
    "codeSnippet": "<figure><svg viewBox=\"0 0 240 80\" width=\"240\" height=\"80\" role=\"img\" aria-label=\"Un document parent relié à deux éléments enfants\"><path d=\"M120 20V40H50V55 M120 40H190V55\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"95\" y=\"2\" width=\"50\" height=\"20\" fill=\"#0d9488\"/><rect x=\"25\" y=\"55\" width=\"50\" height=\"20\" fill=\"#2563eb\"/><rect x=\"165\" y=\"55\" width=\"50\" height=\"20\" fill=\"#2563eb\"/></svg><figcaption>Figure 1 — Structure hiérarchique.</figcaption></figure>",
    "tip": "Modifiez la légende ; distinguez-la de l’alternative textuelle du dessin."
  },
  {
    "term": "<time> — Date normalisée",
    "definition": "time associe une date ou heure lisible à une valeur normalisée exploitable par logiciel.",
    "codeSnippet": "<p>Publié le <time datetime=\"2026-12-02\">2 décembre 2026</time>.</p>",
    "tip": "Changez la date en conservant la cohérence de datetime."
  },
  {
    "term": "<mark> — Pertinence d’un passage",
    "definition": "mark signale un passage pertinent dans son contexte, pas une simple couleur de fond.",
    "codeSnippet": "<p>Résultat pour « XML » : introduction à <mark>XML</mark> et aux schémas.</p>",
    "tip": "Marquez une autre occurrence du terme recherché."
  },
  {
    "term": "<details> — Résumé dépliable",
    "definition": "details et summary fournissent une divulgation native sans JavaScript ; le premier summary en est le libellé.",
    "codeSnippet": "<details><summary>Consulter le résumé</summary><p>Le rapport analyse les formats de documents numériques.</p></details>",
    "tip": "Ajoutez open puis comparez le comportement."
  },
  {
    "term": "<cite> — Citations et titres d’œuvres",
    "definition": "blockquote représente une citation longue, q une citation intégrée, cite le titre d’une œuvre (pas le nom de l’auteur).",
    "codeSnippet": "<blockquote><p>Structurer, c’est rendre les relations explicites.</p></blockquote><p>Exemple fictif, <cite>Manuel de structuration</cite>.</p><p>Le manuel parle de <q>relations explicites</q>.</p>",
    "tip": "Transformez une citation courte en citation de bloc."
  },
  {
    "term": "<abbr> — Abréviation et définition",
    "definition": "dfn signale une occurrence définitoire ; abbr représente une abréviation dont title peut préciser le développement.",
    "codeSnippet": "<p><dfn><abbr title=\"Document Object Model\">DOM</abbr></dfn> : représentation arborescente du document.</p>",
    "tip": "Ajoutez une définition de DTD avec le développement visible."
  },
  {
    "term": "<address> — Coordonnées de contact",
    "definition": "address donne les coordonnées de contact de l’article ou du document concerné ; pas n’importe quelle adresse postale.",
    "codeSnippet": "<article><h2>Documentation du projet</h2><p>Guide éditorial.</p><footer><address>Contact : <a href=\"mailto:documentation@example.org\">Service documentaire</a></address></footer></article>",
    "tip": "Ajoutez un autre moyen de contact fictif."
  },
  {
    "term": "<progress> — Progression d’une tâche",
    "definition": "progress représente l’avancement d’une tâche ; sans value, la progression est indéterminée.",
    "codeSnippet": "<label for=\"scan\">Numérisation : 6 dossiers sur 10</label><progress id=\"scan\" value=\"6\" max=\"10\">60 %</progress>",
    "tip": "Passez à 8 dossiers puis supprimez value."
  },
  {
    "term": "<meter> — Mesure dans un intervalle",
    "definition": "meter représente une mesure scalaire dans un intervalle connu, pas une progression de tâche.",
    "codeSnippet": "<label for=\"stock\">Occupation du stockage : 72 %</label><meter id=\"stock\" min=\"0\" max=\"100\" value=\"72\" low=\"30\" high=\"85\" optimum=\"20\">72 %</meter>",
    "tip": "Testez une occupation de 95 % et actualisez le libellé."
  },
  {
    "term": "<data> — Valeur lisible par machine",
    "definition": "data associe un contenu visible à une valeur machine ; pour les dates, privilégier time.",
    "codeSnippet": "<p>Référence : <data value=\"DOC-0042\">Manuel XML</data></p>",
    "tip": "Ajoutez une deuxième référence avec une valeur distincte."
  },
  {
    "term": "<search> — Catalogue de bibliothèque",
    "definition": "search, ajouté au Living Standard après HTML5, regroupe les contrôles de recherche. Ce formulaire illustre le balisage, pas un moteur opérationnel.",
    "codeSnippet": "<header><h1>Catalogue</h1></header><search><form action=\"#resultats\"><label for=\"requete\">Rechercher</label><input id=\"requete\" name=\"q\" type=\"search\"><button type=\"submit\">Rechercher</button></form></search><main id=\"resultats\"><h2>Résultats d’exemple</h2><article><h3>Documents structurés</h3><p>Notice de démonstration.</p></article></main>",
    "tip": "Ajoutez un champ Auteur doté d’un label."
  },
  {
    "term": "<strong> — Importance et emphase",
    "definition": "strong exprime l’importance, em l’accentuation ; span reste un conteneur générique. Leur choix ne dépend pas du gras ou de l’italique.",
    "codeSnippet": "<p><strong>Attention :</strong> conservez une copie du document. Vous devez <em>vérifier</em> son encodage. <span class=\"reference\">DOC-42</span></p>",
    "tip": "Modifiez l’apparence via CSS sans changer le sens des éléments."
  },
  {
    "term": "<code> — Documentation technique",
    "definition": "code, kbd, samp et var distinguent code, entrée utilisateur, sortie d’un programme et variable.",
    "codeSnippet": "<main><h1>Guide HTML</h1><section><h2>Écrire un titre</h2><pre><code>&lt;h1&gt;Catalogue&lt;/h1&gt;</code></pre><p>Validez avec <kbd>Entrée</kbd>. Résultat attendu : <samp>Document accepté</samp>.</p><p><var>n</var> représente le nombre de notices.</p></section></main>",
    "tip": "Ajoutez un nouvel extrait préformaté."
  }
];
