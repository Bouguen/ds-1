export type BridgeKind = 'Tutoriel'|'Référence'|'Documentation'|'Norme'|'Exercice'|'Éditeur';
export interface Bridge {language:string;provider:string;kind:BridgeKind;locale:string;title:string;url:string;keywords:string[];level:string;general:boolean}
export const BRIDGES: Bridge[] = [
  {language:'html',provider:'MDN',kind:'Documentation',locale:'EN',title:'<search> — zone de recherche',url:'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/search',keywords:['search','recherche'],level:'Tous niveaux',general:false},
  {language:'html',provider:'WHATWG',kind:'Norme',locale:'EN',title:'Élément search',url:'https://html.spec.whatwg.org/multipage/grouping-content.html#the-search-element',keywords:['search','recherche'],level:'Intermédiaire à avancé',general:false},
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Tutoriel HTML",
    "url": "https://www.w3schools.com/html/",
    "keywords": [],
    "level": "Débutant à intermédiaire",
    "general": true
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Structure minimale",
    "url": "https://www.w3schools.com/html/html_basic.asp",
    "keywords": [
      "doctype",
      "document minimal",
      "structure"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Éléments HTML",
    "url": "https://www.w3schools.com/html/html_elements.asp",
    "keywords": [
      "élément",
      "balise"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Attributs HTML",
    "url": "https://www.w3schools.com/html/html_attributes.asp",
    "keywords": [
      "attribut",
      "id"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Titres HTML",
    "url": "https://www.w3schools.com/html/html_headings.asp",
    "keywords": [
      "titre",
      "h1",
      "h2"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Paragraphes",
    "url": "https://www.w3schools.com/html/html_paragraphs.asp",
    "keywords": [
      "paragraphe"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Mise en forme du texte",
    "url": "https://www.w3schools.com/html/html_formatting.asp",
    "keywords": [
      "strong",
      "em",
      "mark",
      "b",
      "i"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Citations et abréviations",
    "url": "https://www.w3schools.com/html/html_quotation_elements.asp",
    "keywords": [
      "blockquote",
      "cite",
      "abbr",
      "q",
      "address"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Commentaires",
    "url": "https://www.w3schools.com/html/html_comments.asp",
    "keywords": [
      "commentaire"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Liens hypertextes",
    "url": "https://www.w3schools.com/html/html_links.asp",
    "keywords": [
      "lien",
      "href",
      "navigation"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Images HTML",
    "url": "https://www.w3schools.com/html/html_images.asp",
    "keywords": [
      "image",
      "img",
      "alt"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Tableaux HTML",
    "url": "https://www.w3schools.com/html/html_tables.asp",
    "keywords": [
      "tableau",
      "table",
      "th",
      "caption"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Listes HTML",
    "url": "https://www.w3schools.com/html/html_lists.asp",
    "keywords": [
      "liste",
      "ol",
      "ul",
      "dl"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Éléments de bloc et en ligne",
    "url": "https://www.w3schools.com/html/html_blocks.asp",
    "keywords": [
      "div",
      "span",
      "bloc"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Classes HTML",
    "url": "https://www.w3schools.com/html/html_classes.asp",
    "keywords": [
      "class",
      "classe"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Identifiants HTML",
    "url": "https://www.w3schools.com/html/html_id.asp",
    "keywords": [
      "id",
      "identifiant"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Organisation des pages",
    "url": "https://www.w3schools.com/html/html_layout.asp",
    "keywords": [
      "layout",
      "mise en page"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Éléments sémantiques",
    "url": "https://www.w3schools.com/html/html5_semantic_elements.asp",
    "keywords": [
      "sémantique",
      "header",
      "main",
      "article",
      "section",
      "nav",
      "footer",
      "aside"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Entités HTML",
    "url": "https://www.w3schools.com/html/html_entities.asp",
    "keywords": [
      "entité",
      "caractère réservé"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Encodage HTML",
    "url": "https://www.w3schools.com/html/html_charset.asp",
    "keywords": [
      "charset",
      "encodage",
      "utf"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Formulaires",
    "url": "https://www.w3schools.com/html/html_forms.asp",
    "keywords": [
      "form",
      "formulaire"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Éléments de formulaire",
    "url": "https://www.w3schools.com/html/html_form_elements.asp",
    "keywords": [
      "input",
      "label",
      "select",
      "textarea"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Types de champs",
    "url": "https://www.w3schools.com/html/html_form_input_types.asp",
    "keywords": [
      "input",
      "email",
      "date"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Attributs de formulaire",
    "url": "https://www.w3schools.com/html/html_form_attributes.asp",
    "keywords": [
      "form",
      "action",
      "method"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Attributs des champs",
    "url": "https://www.w3schools.com/html/html_form_input_attributes.asp",
    "keywords": [
      "required",
      "placeholder",
      "validation"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Vidéo HTML",
    "url": "https://www.w3schools.com/html/html5_video.asp",
    "keywords": [
      "video",
      "vidéo"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Audio HTML",
    "url": "https://www.w3schools.com/html/html5_audio.asp",
    "keywords": [
      "audio"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Exercice",
    "locale": "EN",
    "title": "Exercices HTML",
    "url": "https://www.w3schools.com/html/html_exercises.asp",
    "keywords": [],
    "level": "Tous niveaux",
    "general": true
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Exercice",
    "locale": "EN",
    "title": "Exemples HTML",
    "url": "https://www.w3schools.com/html/html_examples.asp",
    "keywords": [],
    "level": "Tous niveaux",
    "general": true
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Éditeur",
    "locale": "EN",
    "title": "Éditeur Tryit HTML (document de départ)",
    "url": "https://www.w3schools.com/html/tryit.asp?filename=tryhtml_basic_document",
    "keywords": [],
    "level": "Tous niveaux",
    "general": true
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<article> — Composition autonome",
    "url": "https://www.w3schools.com/tags/tag_article.asp",
    "keywords": [
      "article"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<article> — Composition autonome",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/article",
    "keywords": [
      "article"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<aside> — Contenu complémentaire",
    "url": "https://www.w3schools.com/tags/tag_aside.asp",
    "keywords": [
      "aside"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<aside> — Contenu complémentaire",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/aside",
    "keywords": [
      "aside"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<header> — Introduction",
    "url": "https://www.w3schools.com/tags/tag_header.asp",
    "keywords": [
      "header"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<header> — Introduction",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/header",
    "keywords": [
      "header"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<footer> — Pied de page",
    "url": "https://www.w3schools.com/tags/tag_footer.asp",
    "keywords": [
      "footer"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<footer> — Pied de page",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/footer",
    "keywords": [
      "footer"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<main> — Contenu dominant",
    "url": "https://www.w3schools.com/tags/tag_main.asp",
    "keywords": [
      "main"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<main> — Contenu dominant",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/main",
    "keywords": [
      "main"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<nav> — Navigation",
    "url": "https://www.w3schools.com/tags/tag_nav.asp",
    "keywords": [
      "nav"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<nav> — Navigation",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/nav",
    "keywords": [
      "nav"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<section> — Section thématique",
    "url": "https://www.w3schools.com/tags/tag_section.asp",
    "keywords": [
      "section"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<section> — Section thématique",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section",
    "keywords": [
      "section"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<figure> — Figure",
    "url": "https://www.w3schools.com/tags/tag_figure.asp",
    "keywords": [
      "figure"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<figure> — Figure",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/figure",
    "keywords": [
      "figure"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<figcaption> — Légende",
    "url": "https://www.w3schools.com/tags/tag_figcaption.asp",
    "keywords": [
      "figcaption"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<figcaption> — Légende",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/figcaption",
    "keywords": [
      "figcaption"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<time> — Date et heure",
    "url": "https://www.w3schools.com/tags/tag_time.asp",
    "keywords": [
      "time"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<time> — Date et heure",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/time",
    "keywords": [
      "time"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<mark> — Pertinence",
    "url": "https://www.w3schools.com/tags/tag_mark.asp",
    "keywords": [
      "mark"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<mark> — Pertinence",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/mark",
    "keywords": [
      "mark"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<details> — Divulgation",
    "url": "https://www.w3schools.com/tags/tag_details.asp",
    "keywords": [
      "details"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<details> — Divulgation",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details",
    "keywords": [
      "details"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<summary> — Libellé de divulgation",
    "url": "https://www.w3schools.com/tags/tag_summary.asp",
    "keywords": [
      "summary"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<summary> — Libellé de divulgation",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/summary",
    "keywords": [
      "summary"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<cite> — Titre d’œuvre",
    "url": "https://www.w3schools.com/tags/tag_cite.asp",
    "keywords": [
      "cite"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<cite> — Titre d’œuvre",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/cite",
    "keywords": [
      "cite"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<blockquote> — Citation longue",
    "url": "https://www.w3schools.com/tags/tag_blockquote.asp",
    "keywords": [
      "blockquote"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<blockquote> — Citation longue",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/blockquote",
    "keywords": [
      "blockquote"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<q> — Citation courte",
    "url": "https://www.w3schools.com/tags/tag_q.asp",
    "keywords": [
      "q"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<q> — Citation courte",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/q",
    "keywords": [
      "q"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<abbr> — Abréviation",
    "url": "https://www.w3schools.com/tags/tag_abbr.asp",
    "keywords": [
      "abbr"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<abbr> — Abréviation",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/abbr",
    "keywords": [
      "abbr"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<dfn> — Définition",
    "url": "https://www.w3schools.com/tags/tag_dfn.asp",
    "keywords": [
      "dfn"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<dfn> — Définition",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dfn",
    "keywords": [
      "dfn"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<address> — Coordonnées",
    "url": "https://www.w3schools.com/tags/tag_address.asp",
    "keywords": [
      "address"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<address> — Coordonnées",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/address",
    "keywords": [
      "address"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<progress> — Progression",
    "url": "https://www.w3schools.com/tags/tag_progress.asp",
    "keywords": [
      "progress"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<progress> — Progression",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/progress",
    "keywords": [
      "progress"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<meter> — Mesure",
    "url": "https://www.w3schools.com/tags/tag_meter.asp",
    "keywords": [
      "meter"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<meter> — Mesure",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meter",
    "keywords": [
      "meter"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<data> — Valeur machine",
    "url": "https://www.w3schools.com/tags/tag_data.asp",
    "keywords": [
      "data"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<data> — Valeur machine",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/data",
    "keywords": [
      "data"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<div> — Conteneur générique",
    "url": "https://www.w3schools.com/tags/tag_div.asp",
    "keywords": [
      "div"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<div> — Conteneur générique",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div",
    "keywords": [
      "div"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<span> — Conteneur en ligne",
    "url": "https://www.w3schools.com/tags/tag_span.asp",
    "keywords": [
      "span"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<span> — Conteneur en ligne",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span",
    "keywords": [
      "span"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<strong> — Importance",
    "url": "https://www.w3schools.com/tags/tag_strong.asp",
    "keywords": [
      "strong"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<strong> — Importance",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/strong",
    "keywords": [
      "strong"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<em> — Accentuation",
    "url": "https://www.w3schools.com/tags/tag_em.asp",
    "keywords": [
      "em"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<em> — Accentuation",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/em",
    "keywords": [
      "em"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<code> — Code",
    "url": "https://www.w3schools.com/tags/tag_code.asp",
    "keywords": [
      "code"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<code> — Code",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/code",
    "keywords": [
      "code"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<kbd> — Entrée clavier",
    "url": "https://www.w3schools.com/tags/tag_kbd.asp",
    "keywords": [
      "kbd"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<kbd> — Entrée clavier",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/kbd",
    "keywords": [
      "kbd"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<samp> — Sortie informatique",
    "url": "https://www.w3schools.com/tags/tag_samp.asp",
    "keywords": [
      "samp"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<samp> — Sortie informatique",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/samp",
    "keywords": [
      "samp"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<var> — Variable",
    "url": "https://www.w3schools.com/tags/tag_var.asp",
    "keywords": [
      "var"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<var> — Variable",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/var",
    "keywords": [
      "var"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<dl> — Liste de descriptions",
    "url": "https://www.w3schools.com/tags/tag_dl.asp",
    "keywords": [
      "dl"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<dl> — Liste de descriptions",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dl",
    "keywords": [
      "dl"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<label> — Étiquette",
    "url": "https://www.w3schools.com/tags/tag_label.asp",
    "keywords": [
      "label"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<label> — Étiquette",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label",
    "keywords": [
      "label"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<caption> — Légende de tableau",
    "url": "https://www.w3schools.com/tags/tag_caption.asp",
    "keywords": [
      "caption"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<caption> — Légende de tableau",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/caption",
    "keywords": [
      "caption"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<table> — Tableau",
    "url": "https://www.w3schools.com/tags/tag_table.asp",
    "keywords": [
      "table"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<table> — Tableau",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/table",
    "keywords": [
      "table"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "W3Schools",
    "kind": "Référence",
    "locale": "EN",
    "title": "<form> — Formulaire",
    "url": "https://www.w3schools.com/tags/tag_form.asp",
    "keywords": [
      "form"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "<form> — Formulaire",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form",
    "keywords": [
      "form"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "html",
    "provider": "WHATWG",
    "kind": "Norme",
    "locale": "EN",
    "title": "HTML Living Standard",
    "url": "https://html.spec.whatwg.org/multipage/",
    "keywords": [],
    "level": "Intermédiaire à avancé",
    "general": true
  },
  {
    "language": "html",
    "provider": "WHATWG",
    "kind": "Norme",
    "locale": "EN",
    "title": "Sections et régions",
    "url": "https://html.spec.whatwg.org/multipage/sections.html",
    "keywords": [
      "article",
      "section",
      "header",
      "footer",
      "nav",
      "main",
      "aside"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "html",
    "provider": "WHATWG",
    "kind": "Norme",
    "locale": "EN",
    "title": "Groupements du contenu",
    "url": "https://html.spec.whatwg.org/multipage/grouping-content.html",
    "keywords": [
      "figure",
      "figcaption",
      "div",
      "dl",
      "blockquote",
      "p"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "html",
    "provider": "WHATWG",
    "kind": "Norme",
    "locale": "EN",
    "title": "Sémantique du texte",
    "url": "https://html.spec.whatwg.org/multipage/text-level-semantics.html",
    "keywords": [
      "time",
      "mark",
      "cite",
      "q",
      "abbr",
      "dfn",
      "strong",
      "em",
      "data",
      "code",
      "kbd",
      "samp",
      "var",
      "span"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "html",
    "provider": "WHATWG",
    "kind": "Norme",
    "locale": "EN",
    "title": "Éléments interactifs",
    "url": "https://html.spec.whatwg.org/multipage/interactive-elements.html",
    "keywords": [
      "details",
      "summary"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "html",
    "provider": "WHATWG",
    "kind": "Norme",
    "locale": "EN",
    "title": "Éléments de formulaire",
    "url": "https://html.spec.whatwg.org/multipage/form-elements.html",
    "keywords": [
      "form",
      "label",
      "progress",
      "meter"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "html",
    "provider": "WHATWG",
    "kind": "Norme",
    "locale": "EN",
    "title": "Tableaux",
    "url": "https://html.spec.whatwg.org/multipage/tables.html",
    "keywords": [
      "table",
      "th",
      "caption"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "html",
    "provider": "WHATWG",
    "kind": "Norme",
    "locale": "EN",
    "title": "Syntaxe HTML",
    "url": "https://html.spec.whatwg.org/multipage/syntax.html",
    "keywords": [
      "doctype",
      "syntaxe"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "html",
    "provider": "WHATWG",
    "kind": "Norme",
    "locale": "EN",
    "title": "Métadonnées du document",
    "url": "https://html.spec.whatwg.org/multipage/semantics.html",
    "keywords": [
      "head",
      "meta",
      "title",
      "encodage"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Tutoriel CSS",
    "url": "https://www.w3schools.com/css/",
    "keywords": [],
    "level": "Débutant à intermédiaire",
    "general": true
  },
  {
    "language": "css",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Syntaxe CSS",
    "url": "https://www.w3schools.com/css/css_syntax.asp",
    "keywords": [
      "sélecteur",
      "déclaration",
      "propriété"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Sélecteurs",
    "url": "https://www.w3schools.com/css/css_selectors.asp",
    "keywords": [
      "sélecteur",
      "classe",
      "id"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Intégrer une feuille de style",
    "url": "https://www.w3schools.com/css/css_howto.asp",
    "keywords": [
      "style",
      "stylesheet"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Couleurs",
    "url": "https://www.w3schools.com/css/css_colors.asp",
    "keywords": [
      "couleur",
      "color"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Arrière-plans",
    "url": "https://www.w3schools.com/css/css_background.asp",
    "keywords": [
      "background",
      "arrière-plan"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Bordures",
    "url": "https://www.w3schools.com/css/css_border.asp",
    "keywords": [
      "border",
      "bordure"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Marges",
    "url": "https://www.w3schools.com/css/css_margin.asp",
    "keywords": [
      "margin",
      "marge"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Marges internes",
    "url": "https://www.w3schools.com/css/css_padding.asp",
    "keywords": [
      "padding"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Dimensions",
    "url": "https://www.w3schools.com/css/css_dimension.asp",
    "keywords": [
      "width",
      "height",
      "dimension"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Modèle de boîte",
    "url": "https://www.w3schools.com/css/css_boxmodel.asp",
    "keywords": [
      "box model",
      "box-sizing",
      "boîte"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Texte",
    "url": "https://www.w3schools.com/css/css_text.asp",
    "keywords": [
      "texte",
      "text-align"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Polices",
    "url": "https://www.w3schools.com/css/css_font.asp",
    "keywords": [
      "font",
      "police"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Affichage",
    "url": "https://www.w3schools.com/css/css_display_visibility.asp",
    "keywords": [
      "display",
      "visibility"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Positionnement",
    "url": "https://www.w3schools.com/css/css_positioning.asp",
    "keywords": [
      "position",
      "sticky"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Débordement",
    "url": "https://www.w3schools.com/css/css_overflow.asp",
    "keywords": [
      "overflow"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Spécificité",
    "url": "https://www.w3schools.com/css/css_specificity.asp",
    "keywords": [
      "spécificité",
      "cascade"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Priorité important",
    "url": "https://www.w3schools.com/css/css_important.asp",
    "keywords": [
      "important"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Flexbox",
    "url": "https://www.w3schools.com/css/css3_flexbox.asp",
    "keywords": [
      "flex",
      "flexbox"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Grid",
    "url": "https://www.w3schools.com/css/css_grid.asp",
    "keywords": [
      "grid",
      "grille"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Media queries",
    "url": "https://www.w3schools.com/css/css3_mediaqueries.asp",
    "keywords": [
      "media",
      "responsive"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3Schools",
    "kind": "Exercice",
    "locale": "EN",
    "title": "Exercices CSS",
    "url": "https://www.w3schools.com/css/css_exercises.asp",
    "keywords": [],
    "level": "Tous niveaux",
    "general": true
  },
  {
    "language": "css",
    "provider": "W3Schools",
    "kind": "Éditeur",
    "locale": "EN",
    "title": "Éditeur Tryit CSS",
    "url": "https://www.w3schools.com/css/tryit.asp?filename=trycss_default",
    "keywords": [],
    "level": "Tous niveaux",
    "general": true
  },
  {
    "language": "css",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "box-sizing — Modèle de boîte",
    "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-sizing",
    "keywords": [
      "box-sizing",
      "Modèle de boîte"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "css",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "display — Affichage",
    "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/display",
    "keywords": [
      "display",
      "Affichage"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "css",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "position — Positionnement",
    "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position",
    "keywords": [
      "position",
      "Positionnement"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "css",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "margin — Marges",
    "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin",
    "keywords": [
      "margin",
      "Marges"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "css",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "padding — Marges internes",
    "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding",
    "keywords": [
      "padding",
      "Marges internes"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "css",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "border — Bordures",
    "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/border",
    "keywords": [
      "border",
      "Bordures"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "css",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "width — Largeur",
    "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/width",
    "keywords": [
      "width",
      "Largeur"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "css",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "height — Hauteur",
    "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/height",
    "keywords": [
      "height",
      "Hauteur"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "css",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "color — Couleur",
    "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color",
    "keywords": [
      "color",
      "Couleur"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "css",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "background-color — Arrière-plan",
    "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-color",
    "keywords": [
      "background-color",
      "Arrière-plan"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "css",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "font-family — Police",
    "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-family",
    "keywords": [
      "font-family",
      "Police"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "css",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "font-size — Taille du texte",
    "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-size",
    "keywords": [
      "font-size",
      "Taille du texte"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "css",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "line-height — Interligne",
    "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/line-height",
    "keywords": [
      "line-height",
      "Interligne"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "css",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "text-align — Alignement",
    "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-align",
    "keywords": [
      "text-align",
      "Alignement"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "css",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "overflow — Débordement",
    "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow",
    "keywords": [
      "overflow",
      "Débordement"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "css",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "flex — Flexbox",
    "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex",
    "keywords": [
      "flex",
      "Flexbox"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "css",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "gap — Espacement",
    "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/gap",
    "keywords": [
      "gap",
      "Espacement"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "css",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "grid-template-columns — Colonnes de grille",
    "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-template-columns",
    "keywords": [
      "grid-template-columns",
      "Colonnes de grille"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "css",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "align-items — Alignement transversal",
    "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/align-items",
    "keywords": [
      "align-items",
      "Alignement transversal"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "css",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "justify-content — Alignement principal",
    "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/justify-content",
    "keywords": [
      "justify-content",
      "Alignement principal"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "État des spécifications CSS",
    "url": "https://www.w3.org/TR/css-snapshot-2023/",
    "keywords": [],
    "level": "Intermédiaire à avancé",
    "general": true
  },
  {
    "language": "css",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Cascade et héritage",
    "url": "https://www.w3.org/TR/css-cascade-5/",
    "keywords": [
      "cascade",
      "spécificité",
      "important"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Sélecteurs CSS",
    "url": "https://www.w3.org/TR/selectors-4/",
    "keywords": [
      "sélecteur"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Modèle de boîte",
    "url": "https://www.w3.org/TR/css-box-4/",
    "keywords": [
      "box",
      "margin",
      "padding"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Flexbox",
    "url": "https://www.w3.org/TR/css-flexbox-1/",
    "keywords": [
      "flex"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Grid",
    "url": "https://www.w3.org/TR/css-grid-1/",
    "keywords": [
      "grid"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Couleurs",
    "url": "https://www.w3.org/TR/css-color-4/",
    "keywords": [
      "couleur",
      "color"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Valeurs et unités",
    "url": "https://www.w3.org/TR/css-values-4/",
    "keywords": [
      "unités",
      "rem",
      "px"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "css",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Media queries",
    "url": "https://www.w3.org/TR/mediaqueries-4/",
    "keywords": [
      "media",
      "responsive"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "xml",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Tutoriel XML",
    "url": "https://www.w3schools.com/xml/",
    "keywords": [],
    "level": "Débutant à intermédiaire",
    "general": true
  },
  {
    "language": "xml",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Arbre XML",
    "url": "https://www.w3schools.com/xml/xml_tree.asp",
    "keywords": [
      "arbre",
      "racine",
      "nœud"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "xml",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Syntaxe XML",
    "url": "https://www.w3schools.com/xml/xml_syntax.asp",
    "keywords": [
      "syntaxe",
      "bien formé"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "xml",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Éléments XML",
    "url": "https://www.w3schools.com/xml/xml_elements.asp",
    "keywords": [
      "élément"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "xml",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Attributs XML",
    "url": "https://www.w3schools.com/xml/xml_attributes.asp",
    "keywords": [
      "attribut"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "xml",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Espaces de noms",
    "url": "https://www.w3schools.com/xml/xml_namespaces.asp",
    "keywords": [
      "namespace",
      "espace de noms"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "xml",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Afficher XML",
    "url": "https://www.w3schools.com/xml/xml_display.asp",
    "keywords": [
      "affichage",
      "css"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "xml",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Analyse XML",
    "url": "https://www.w3schools.com/xml/xml_parser.asp",
    "keywords": [
      "parser",
      "analyse"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "xml",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "DOM XML",
    "url": "https://www.w3schools.com/xml/xml_dom.asp",
    "keywords": [
      "dom",
      "arbre"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "xml",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Validation XML",
    "url": "https://www.w3schools.com/xml/xml_validator.asp",
    "keywords": [
      "validation",
      "validité"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "xml",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Schéma XML",
    "url": "https://www.w3schools.com/xml/xml_schema.asp",
    "keywords": [
      "xsd",
      "schéma"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "dtd",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Introduction aux DTD",
    "url": "https://www.w3schools.com/xml/xml_dtd_intro.asp",
    "keywords": [],
    "level": "Débutant à intermédiaire",
    "general": true
  },
  {
    "language": "dtd",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "DTD interne et externe",
    "url": "https://www.w3schools.com/xml/xml_dtd.asp",
    "keywords": [
      "dtd",
      "doctype",
      "externe",
      "interne"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "dtd",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Déclarations d’éléments",
    "url": "https://www.w3schools.com/xml/xml_dtd_elements.asp",
    "keywords": [
      "element",
      "cardinalité",
      "occurrence"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "dtd",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Déclarations d’attributs",
    "url": "https://www.w3schools.com/xml/xml_dtd_attributes.asp",
    "keywords": [
      "attlist",
      "attribut"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "dtd",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Déclarations d’entités",
    "url": "https://www.w3schools.com/xml/xml_dtd_entities.asp",
    "keywords": [
      "entity",
      "entité"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "entities",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Entités XML",
    "url": "https://www.w3schools.com/xml/xml_dtd_entities.asp",
    "keywords": [],
    "level": "Débutant à intermédiaire",
    "general": true
  },
  {
    "language": "entities",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Caractères réservés et syntaxe",
    "url": "https://www.w3schools.com/xml/xml_syntax.asp",
    "keywords": [
      "référence",
      "caractère",
      "amp",
      "lt",
      "gt"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "xpath",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Introduction à XPath",
    "url": "https://www.w3schools.com/xml/xpath_intro.asp",
    "keywords": [],
    "level": "Débutant à intermédiaire",
    "general": true
  },
  {
    "language": "xpath",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Nœuds XPath",
    "url": "https://www.w3schools.com/xml/xpath_nodes.asp",
    "keywords": [
      "nœud",
      "node"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "xpath",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Chemins et prédicats",
    "url": "https://www.w3schools.com/xml/xpath_syntax.asp",
    "keywords": [
      "chemin",
      "prédicat",
      "select",
      "position"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "xpath",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Axes XPath",
    "url": "https://www.w3schools.com/xml/xpath_axes.asp",
    "keywords": [
      "axe",
      "ancestor",
      "descendant",
      "following",
      "preceding"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "xpath",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Opérateurs XPath",
    "url": "https://www.w3schools.com/xml/xpath_operators.asp",
    "keywords": [
      "opérateur",
      "and",
      "or",
      "union"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "xpath",
    "provider": "W3Schools",
    "kind": "Exercice",
    "locale": "EN",
    "title": "Exemples XPath",
    "url": "https://www.w3schools.com/xml/xpath_examples.asp",
    "keywords": [],
    "level": "Tous niveaux",
    "general": true
  },
  {
    "language": "xslt",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Introduction XSLT",
    "url": "https://www.w3schools.com/xml/xsl_intro.asp",
    "keywords": [],
    "level": "Débutant à intermédiaire",
    "general": true
  },
  {
    "language": "xslt",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Transformation XML",
    "url": "https://www.w3schools.com/xml/xsl_transformation.asp",
    "keywords": [
      "transformation",
      "stylesheet"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "xslt",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Gabarits",
    "url": "https://www.w3schools.com/xml/xsl_templates.asp",
    "keywords": [
      "template",
      "match"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "xslt",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Extraction de valeur",
    "url": "https://www.w3schools.com/xml/xsl_value_of.asp",
    "keywords": [
      "value-of"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "xslt",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Itération",
    "url": "https://www.w3schools.com/xml/xsl_for_each.asp",
    "keywords": [
      "for-each"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "xslt",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Tri",
    "url": "https://www.w3schools.com/xml/xsl_sort.asp",
    "keywords": [
      "sort",
      "tri"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "xslt",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Condition if",
    "url": "https://www.w3schools.com/xml/xsl_if.asp",
    "keywords": [
      "if",
      "condition"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "xslt",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Choix conditionnel",
    "url": "https://www.w3schools.com/xml/xsl_choose.asp",
    "keywords": [
      "choose",
      "when",
      "otherwise"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "xslt",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Application des gabarits",
    "url": "https://www.w3schools.com/xml/xsl_apply_templates.asp",
    "keywords": [
      "apply-templates"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "json",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Introduction JSON",
    "url": "https://www.w3schools.com/js/js_json.asp",
    "keywords": [],
    "level": "Débutant à intermédiaire",
    "general": true
  },
  {
    "language": "json",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Syntaxe JSON",
    "url": "https://www.w3schools.com/js/js_json_syntax.asp",
    "keywords": [
      "syntaxe",
      "objet",
      "tableau"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "json",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Types JSON",
    "url": "https://www.w3schools.com/js/js_json_datatypes.asp",
    "keywords": [
      "type",
      "null",
      "boolean",
      "number"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "json",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "JSON.parse",
    "url": "https://www.w3schools.com/js/js_json_parse.asp",
    "keywords": [
      "parse",
      "analyse"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "json",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "JSON.stringify",
    "url": "https://www.w3schools.com/js/js_json_stringify.asp",
    "keywords": [
      "stringify",
      "sérialisation"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "json",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "JSON et XML",
    "url": "https://www.w3schools.com/js/js_json_xml.asp",
    "keywords": [
      "xml",
      "comparaison"
    ],
    "level": "Débutant à intermédiaire",
    "general": false
  },
  {
    "language": "xhtml",
    "provider": "W3Schools",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "HTML et XHTML",
    "url": "https://www.w3schools.com/html/html_xhtml.asp",
    "keywords": [],
    "level": "Débutant à intermédiaire",
    "general": true
  },
  {
    "language": "xml",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "XML 1.0",
    "url": "https://www.w3.org/TR/xml/",
    "keywords": [],
    "level": "Intermédiaire à avancé",
    "general": true
  },
  {
    "language": "xml",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Bonne formation",
    "url": "https://www.w3.org/TR/xml/#sec-well-formed",
    "keywords": [
      "bien formé",
      "syntaxe"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "xml",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Balises ouvrantes et attributs",
    "url": "https://www.w3.org/TR/xml/#sec-starttags",
    "keywords": [
      "attribut",
      "élément"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "xml",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Sections CDATA",
    "url": "https://www.w3.org/TR/xml/#sec-cdata-sect",
    "keywords": [
      "cdata"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "xml",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Commentaires",
    "url": "https://www.w3.org/TR/xml/#sec-comments",
    "keywords": [
      "commentaire"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "xml",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Instructions de traitement",
    "url": "https://www.w3.org/TR/xml/#sec-pi",
    "keywords": [
      "instruction"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "xml",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Caractères XML",
    "url": "https://www.w3.org/TR/xml/#charsets",
    "keywords": [
      "caractère",
      "unicode"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "xml",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Fins de ligne",
    "url": "https://www.w3.org/TR/xml/#sec-line-ends",
    "keywords": [
      "ligne"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "xml",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Espaces de noms XML",
    "url": "https://www.w3.org/TR/xml-names/",
    "keywords": [
      "namespace",
      "espace de noms"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "xml",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "XML Schema 1.1 — structures",
    "url": "https://www.w3.org/TR/xmlschema11-1/",
    "keywords": [
      "schéma",
      "xsd"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "xml",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "DOMParser",
    "url": "https://developer.mozilla.org/en-US/docs/Web/API/DOMParser",
    "keywords": [
      "dom",
      "parser"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "dtd",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Prologue et DTD",
    "url": "https://www.w3.org/TR/xml/#sec-prolog-dtd",
    "keywords": [],
    "level": "Intermédiaire à avancé",
    "general": true
  },
  {
    "language": "dtd",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Déclarations d’éléments",
    "url": "https://www.w3.org/TR/xml/#elemdecls",
    "keywords": [
      "element",
      "cardinalité"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "dtd",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Déclarations d’attributs",
    "url": "https://www.w3.org/TR/xml/#sec-attribute-declarations",
    "keywords": [
      "attlist",
      "attribut"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "dtd",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Déclarations d’entités",
    "url": "https://www.w3.org/TR/xml/#sec-entity-decl",
    "keywords": [
      "entité",
      "entity"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "dtd",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Contenu des éléments",
    "url": "https://www.w3.org/TR/xml/#sec-element-content",
    "keywords": [
      "contenu",
      "séquence"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "entities",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Références d’entités et de caractères",
    "url": "https://www.w3.org/TR/xml/#sec-references",
    "keywords": [],
    "level": "Intermédiaire à avancé",
    "general": true
  },
  {
    "language": "entities",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Entités prédéfinies",
    "url": "https://www.w3.org/TR/xml/#sec-predefined-ent",
    "keywords": [
      "amp",
      "lt",
      "gt",
      "apos",
      "quot"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "entities",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Déclarations d’entités",
    "url": "https://www.w3.org/TR/xml/#sec-entity-decl",
    "keywords": [
      "entity",
      "déclaration"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "entities",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Entités externes",
    "url": "https://www.w3.org/TR/xml/#sec-external-ent",
    "keywords": [
      "externe"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "entities",
    "provider": "WHATWG",
    "kind": "Norme",
    "locale": "EN",
    "title": "Références nommées HTML",
    "url": "https://html.spec.whatwg.org/multipage/named-characters.html",
    "keywords": [
      "html",
      "entité"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "xpath",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "XPath 1.0",
    "url": "https://www.w3.org/TR/1999/REC-xpath-19991116/",
    "keywords": [],
    "level": "Intermédiaire à avancé",
    "general": true
  },
  {
    "language": "xpath",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Chemins de localisation",
    "url": "https://www.w3.org/TR/1999/REC-xpath-19991116/#location-paths",
    "keywords": [
      "chemin",
      "prédicat"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "xpath",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Axes XPath",
    "url": "https://www.w3.org/TR/1999/REC-xpath-19991116/#axes",
    "keywords": [
      "axe",
      "ancestor",
      "descendant"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "xpath",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Tests de nœuds",
    "url": "https://www.w3.org/TR/1999/REC-xpath-19991116/#node-tests",
    "keywords": [
      "node",
      "nœud"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "xpath",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Prédicats",
    "url": "https://www.w3.org/TR/1999/REC-xpath-19991116/#predicates",
    "keywords": [
      "prédicat",
      "position"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "xpath",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Bibliothèque de fonctions",
    "url": "https://www.w3.org/TR/1999/REC-xpath-19991116/#corelib",
    "keywords": [
      "fonction",
      "count",
      "string",
      "contains"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "xpath",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "Document.evaluate()",
    "url": "https://developer.mozilla.org/en-US/docs/Web/API/Document/evaluate",
    "keywords": [
      "evaluate",
      "dom"
    ],
    "level": "Tous niveaux",
    "general": true
  },
  {
    "language": "xslt",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "XSLT 1.0",
    "url": "https://www.w3.org/TR/xslt-10/",
    "keywords": [],
    "level": "Intermédiaire à avancé",
    "general": true
  },
  {
    "language": "xslt",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Règles de gabarits",
    "url": "https://www.w3.org/TR/xslt-10/#section-Defining-Template-Rules",
    "keywords": [
      "template",
      "match"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "xslt",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Appliquer les gabarits",
    "url": "https://www.w3.org/TR/xslt-10/#section-Applying-Template-Rules",
    "keywords": [
      "apply-templates"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "xslt",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Extraire une valeur",
    "url": "https://www.w3.org/TR/xslt-10/#value-of",
    "keywords": [
      "value-of"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "xslt",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Itération",
    "url": "https://www.w3.org/TR/xslt-10/#for-each",
    "keywords": [
      "for-each"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "xslt",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Tri",
    "url": "https://www.w3.org/TR/xslt-10/#sorting",
    "keywords": [
      "sort",
      "tri"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "xslt",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Conditions",
    "url": "https://www.w3.org/TR/xslt-10/#section-Conditional-Processing",
    "keywords": [
      "if",
      "choose",
      "when"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "xslt",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "Sortie de transformation",
    "url": "https://www.w3.org/TR/xslt-10/#output",
    "keywords": [
      "output",
      "html"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "xslt",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "XSLTProcessor",
    "url": "https://developer.mozilla.org/en-US/docs/Web/API/XSLTProcessor",
    "keywords": [
      "processor",
      "transformation"
    ],
    "level": "Tous niveaux",
    "general": true
  },
  {
    "language": "xhtml",
    "provider": "W3C",
    "kind": "Norme",
    "locale": "EN",
    "title": "XHTML 1.0 (référence historique)",
    "url": "https://www.w3.org/TR/xhtml1/",
    "keywords": [],
    "level": "Intermédiaire",
    "general": true
  },
  {
    "language": "xhtml",
    "provider": "WHATWG",
    "kind": "Norme",
    "locale": "EN",
    "title": "Syntaxe XML de HTML",
    "url": "https://html.spec.whatwg.org/multipage/xhtml.html",
    "keywords": [
      "syntaxe",
      "xml"
    ],
    "level": "Intermédiaire",
    "general": true
  },
  {
    "language": "json",
    "provider": "IETF / RFC Editor",
    "kind": "Norme",
    "locale": "EN",
    "title": "RFC 8259 — JSON",
    "url": "https://www.rfc-editor.org/rfc/rfc8259",
    "keywords": [],
    "level": "Intermédiaire à avancé",
    "general": true
  },
  {
    "language": "json",
    "provider": "IETF / RFC Editor",
    "kind": "Norme",
    "locale": "EN",
    "title": "Valeurs JSON",
    "url": "https://www.rfc-editor.org/rfc/rfc8259#section-3",
    "keywords": [
      "valeur",
      "type"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "json",
    "provider": "IETF / RFC Editor",
    "kind": "Norme",
    "locale": "EN",
    "title": "Objets",
    "url": "https://www.rfc-editor.org/rfc/rfc8259#section-4",
    "keywords": [
      "objet",
      "clé"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "json",
    "provider": "IETF / RFC Editor",
    "kind": "Norme",
    "locale": "EN",
    "title": "Tableaux",
    "url": "https://www.rfc-editor.org/rfc/rfc8259#section-5",
    "keywords": [
      "tableau",
      "array"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "json",
    "provider": "IETF / RFC Editor",
    "kind": "Norme",
    "locale": "EN",
    "title": "Nombres",
    "url": "https://www.rfc-editor.org/rfc/rfc8259#section-6",
    "keywords": [
      "nombre",
      "number"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "json",
    "provider": "IETF / RFC Editor",
    "kind": "Norme",
    "locale": "EN",
    "title": "Chaînes",
    "url": "https://www.rfc-editor.org/rfc/rfc8259#section-7",
    "keywords": [
      "chaîne",
      "string"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "json",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "Objet JSON",
    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "keywords": [],
    "level": "Tous niveaux",
    "general": true
  },
  {
    "language": "json",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "JSON.parse",
    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse",
    "keywords": [
      "parse"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "json",
    "provider": "MDN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "JSON.stringify",
    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "keywords": [
      "stringify"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "markdown",
    "provider": "CommonMark",
    "kind": "Norme",
    "locale": "EN",
    "title": "CommonMark 0.31.2",
    "url": "https://spec.commonmark.org/0.31.2/",
    "keywords": [],
    "level": "Intermédiaire à avancé",
    "general": true
  },
  {
    "language": "markdown",
    "provider": "CommonMark",
    "kind": "Norme",
    "locale": "EN",
    "title": "Titres ATX",
    "url": "https://spec.commonmark.org/0.31.2/#atx-headings",
    "keywords": [
      "titre",
      "heading"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "markdown",
    "provider": "CommonMark",
    "kind": "Norme",
    "locale": "EN",
    "title": "Listes",
    "url": "https://spec.commonmark.org/0.31.2/#lists",
    "keywords": [
      "liste"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "markdown",
    "provider": "CommonMark",
    "kind": "Norme",
    "locale": "EN",
    "title": "Citations",
    "url": "https://spec.commonmark.org/0.31.2/#block-quotes",
    "keywords": [
      "citation"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "markdown",
    "provider": "CommonMark",
    "kind": "Norme",
    "locale": "EN",
    "title": "Blocs de code",
    "url": "https://spec.commonmark.org/0.31.2/#fenced-code-blocks",
    "keywords": [
      "code"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "markdown",
    "provider": "CommonMark",
    "kind": "Norme",
    "locale": "EN",
    "title": "Liens",
    "url": "https://spec.commonmark.org/0.31.2/#links",
    "keywords": [
      "lien"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "markdown",
    "provider": "CommonMark",
    "kind": "Norme",
    "locale": "EN",
    "title": "Images",
    "url": "https://spec.commonmark.org/0.31.2/#images",
    "keywords": [
      "image"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "markdown",
    "provider": "CommonMark",
    "kind": "Norme",
    "locale": "EN",
    "title": "Emphase",
    "url": "https://spec.commonmark.org/0.31.2/#emphasis-and-strong-emphasis",
    "keywords": [
      "gras",
      "italique",
      "emphase"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "markdown",
    "provider": "GitHub",
    "kind": "Documentation",
    "locale": "FR",
    "title": "Syntaxe de rédaction et de mise en forme",
    "url": "https://docs.github.com/fr/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax",
    "keywords": [],
    "level": "Tous niveaux",
    "general": true
  },
  {
    "language": "markdown",
    "provider": "Markdown Guide",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Syntaxe de base",
    "url": "https://www.markdownguide.org/basic-syntax/",
    "keywords": [],
    "level": "Débutant",
    "general": true
  },
  {
    "language": "markdown",
    "provider": "Markdown Guide",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Syntaxe étendue",
    "url": "https://www.markdownguide.org/extended-syntax/",
    "keywords": [
      "tableau",
      "extension"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "latex",
    "provider": "Overleaf",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Apprendre LaTeX en 30 minutes",
    "url": "https://www.overleaf.com/learn/latex/Learn_LaTeX_in_30_minutes",
    "keywords": [],
    "level": "Tous niveaux",
    "general": true
  },
  {
    "language": "latex",
    "provider": "Overleaf",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Sections et chapitres",
    "url": "https://www.overleaf.com/learn/latex/Sections_and_chapters",
    "keywords": [
      "section",
      "chapitre"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "latex",
    "provider": "Overleaf",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Expressions mathématiques",
    "url": "https://www.overleaf.com/learn/latex/Mathematical_expressions",
    "keywords": [
      "math",
      "équation"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "latex",
    "provider": "Overleaf",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Alignement d’équations",
    "url": "https://www.overleaf.com/learn/latex/Aligning_equations_with_amsmath",
    "keywords": [
      "align",
      "équation"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "latex",
    "provider": "Overleaf",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Tableaux",
    "url": "https://www.overleaf.com/learn/latex/Tables",
    "keywords": [
      "tableau",
      "tabular"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "latex",
    "provider": "Overleaf",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Images",
    "url": "https://www.overleaf.com/learn/latex/Inserting_Images",
    "keywords": [
      "image",
      "graphicx"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "latex",
    "provider": "Overleaf",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Listes",
    "url": "https://www.overleaf.com/learn/latex/Lists",
    "keywords": [
      "liste",
      "itemize"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "latex",
    "provider": "Overleaf",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Bibliographie BibTeX",
    "url": "https://www.overleaf.com/learn/latex/Bibliography_management_with_bibtex",
    "keywords": [
      "bibliographie",
      "bibtex"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "latex",
    "provider": "Overleaf",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Références croisées",
    "url": "https://www.overleaf.com/learn/latex/Cross_referencing_sections,_equations_and_floats",
    "keywords": [
      "label",
      "ref",
      "référence"
    ],
    "level": "Tous niveaux",
    "general": false
  },
  {
    "language": "latex",
    "provider": "CTAN",
    "kind": "Documentation",
    "locale": "EN",
    "title": "Documentation LaTeX et extensions",
    "url": "https://ctan.org/",
    "keywords": [],
    "level": "Tous niveaux",
    "general": true
  },
  {
    "language": "latex",
    "provider": "LaTeX Project",
    "kind": "Documentation",
    "locale": "EN",
    "title": "Documentation officielle LaTeX",
    "url": "https://www.latex-project.org/help/documentation/",
    "keywords": [],
    "level": "Tous niveaux",
    "general": true
  },
  {
    "language": "yaml",
    "provider": "YAML.org",
    "kind": "Norme",
    "locale": "EN",
    "title": "YAML 1.2.2",
    "url": "https://yaml.org/spec/1.2.2/",
    "keywords": [],
    "level": "Intermédiaire à avancé",
    "general": true
  },
  {
    "language": "yaml",
    "provider": "YAML.org",
    "kind": "Norme",
    "locale": "EN",
    "title": "Exemples et aperçu",
    "url": "https://yaml.org/spec/1.2.2/#chapter-2-preview",
    "keywords": [
      "exemple",
      "syntaxe"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "yaml",
    "provider": "YAML.org",
    "kind": "Norme",
    "locale": "EN",
    "title": "Modèle de données",
    "url": "https://yaml.org/spec/1.2.2/#chapter-3-processes-and-models",
    "keywords": [
      "modèle",
      "type"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "yaml",
    "provider": "YAML.org",
    "kind": "Norme",
    "locale": "EN",
    "title": "Structure et indentation",
    "url": "https://yaml.org/spec/1.2.2/#chapter-6-structural-productions",
    "keywords": [
      "indentation",
      "structure"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "yaml",
    "provider": "YAML.org",
    "kind": "Norme",
    "locale": "EN",
    "title": "Style flow",
    "url": "https://yaml.org/spec/1.2.2/#chapter-7-flow-style-productions",
    "keywords": [
      "flow",
      "inline"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "yaml",
    "provider": "YAML.org",
    "kind": "Norme",
    "locale": "EN",
    "title": "Style bloc",
    "url": "https://yaml.org/spec/1.2.2/#chapter-8-block-style-productions",
    "keywords": [
      "bloc",
      "block",
      "mapping",
      "sequence"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "yaml",
    "provider": "YAML.org",
    "kind": "Norme",
    "locale": "EN",
    "title": "Schémas et types",
    "url": "https://yaml.org/spec/1.2.2/#chapter-10-recommended-schemas",
    "keywords": [
      "schéma",
      "type",
      "null"
    ],
    "level": "Intermédiaire à avancé",
    "general": false
  },
  {
    "language": "yaml",
    "provider": "YAML.org",
    "kind": "Documentation",
    "locale": "EN",
    "title": "Portail YAML",
    "url": "https://yaml.org/",
    "keywords": [],
    "level": "Tous niveaux",
    "general": true
  },
  {
    "language": "yaml",
    "provider": "YAML Multiline",
    "kind": "Tutoriel",
    "locale": "EN",
    "title": "Chaînes multilignes YAML",
    "url": "https://yaml-multiline.info/",
    "keywords": [
      "multiligne",
      "scalaire",
      "folded",
      "literal"
    ],
    "level": "Tous niveaux",
    "general": false
  }
];

const normalize=(value:string)=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export function selectBridges(language:string,context='',practice=false):{items:Bridge[];specific:boolean} {
  const list=BRIDGES.filter(r=>r.language===language);
  const input=normalize(context);
  const tokens=new Set(input.match(/[a-z0-9_-]+/g)||[]);
  const score=(r:Bridge)=>r.keywords.reduce((n,key)=>{const k=normalize(key);return n+(k.includes(' ')?(input.includes(k)?3:0):(tokens.has(k)?(k.length>2?3:1):0));},0);
  const ranked=list.filter(r=>!r.general&&score(r)>0).sort((a,b)=>score(b)-score(a));
  const selected:Bridge[]=[];
  const take=(pool:Bridge[])=>{const item=pool.find(r=>!selected.some(s=>s.url===r.url));if(item)selected.push(item);};
  if(practice){take(list.filter(r=>r.kind==='Éditeur'));if(!selected.length)take(list.filter(r=>r.kind==='Exercice'));}
  take(ranked.filter(r=>r.provider==='W3Schools'&&r.kind==='Référence'));
  if(!selected.some(r=>r.provider==='W3Schools'&&r.kind==='Référence'))take(ranked.filter(r=>r.provider==='W3Schools'));
  take(ranked.filter(r=>r.kind==='Documentation'||r.provider!=='W3Schools'&&r.kind==='Tutoriel'));
  take(ranked.filter(r=>r.kind==='Norme'));
  const general=list.filter(r=>r.general);
  if(!selected.some(r=>r.provider==='W3Schools'))take(general.filter(r=>r.provider==='W3Schools'&&r.kind==='Tutoriel'));
  if(!selected.some(r=>r.kind==='Norme'))take(general.filter(r=>r.kind==='Norme'));
  if(selected.length<3)take(general.filter(r=>r.provider!=='W3Schools'&&r.kind!=='Norme'));
  if(!selected.length)take(general);
  return {items:selected.slice(0,4),specific:ranked.length>0};
}
