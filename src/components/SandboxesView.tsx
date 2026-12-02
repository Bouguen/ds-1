import { GUIDED_EXAMPLES } from '../data/examplesCatalog';
import { LearningBridges } from './LearningBridges';
import { SEMANTIC_EXAMPLES } from '../data/semanticHtml';
import React, { useState, useEffect, useRef } from 'react';
import katex from 'katex';
import { LanguageId } from '../types';
import { GuidedPractice, LabTechnology } from './GuidedPractice';
import { XmlTransformationLab } from './XmlTransformationLab';
import { XPathExplorerLab } from './XPathExplorerLab';
import { orderByLanguage } from '../data/languageOrder';
import { CodeBlock } from './CodeBlock';
import { CodeResultPreview } from './CodeResultPreview';
import { formatExampleCode } from '../utils/formatExampleCode';
import {
  Code2,
  FileCode,
  FileJson,
  Layers,
  Sparkles,
  Maximize2,
  Minimize2,
  Copy,
  Check,
  RefreshCw,
  ArrowRightLeft,
  CheckCircle2,
  AlertTriangle,
  Info,
  Calculator,
  Download
} from 'lucide-react';

/** Contrôle visuel complémentaire partagé avec les exemples guidés et la bibliothèque. */
function StudioPipelineInspector({language,code}:{language:LabTechnology;code:string}) {
  return <details className="col-span-full rounded-2xl border border-sky-200 dark:border-sky-900 bg-white dark:bg-slate-900 p-4 shadow-sm">
    <summary className="cursor-pointer font-bold text-sm text-sky-800 dark:text-sky-200">Comparer le code indenté, l’analyse intermédiaire et le rendu Web</summary>
    <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">Le code source reste intact : l’indentation sert uniquement à la lecture. Les rendus générés à titre pédagogique sont identifiés.</p>
    <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
      <div className="min-w-0 overflow-auto max-h-[600px]">
        <h4 className="font-bold text-sm">1 · Code indenté</h4>
        <CodeBlock code={formatExampleCode(code,language)} language={language==='xhtml'||language==='xslt'?'xml':language}/>
      </div>
      <CodeResultPreview language={language} code={code} webFirst={language==='html'||language==='css'}/>
    </div>
  </details>;
}

interface SandboxesViewProps {
  initialLanguage?: LanguageId;
  onLanguageChange?: (langId: LanguageId) => void;
}

export const SandboxesView: React.FC<SandboxesViewProps> = ({
  initialLanguage = 'html',
  onLanguageChange
}) => {
  const [activeTool, setActiveTool] = useState<LabTechnology>(initialLanguage);
  const [viewMode, setViewMode] = useState<'studio' | 'guide'>('studio');

  // Sync state if initialLanguage prop changes from outside (e.g. clicking card button or header menu)
  useEffect(() => {
    if (initialLanguage) {
      setActiveTool(initialLanguage);
    }
  }, [initialLanguage]);

  const handleToolSelect = (toolId: LabTechnology) => {
    setActiveTool(toolId);
    setViewMode('studio');
    if (onLanguageChange && ['html', 'css', 'xml', 'json', 'markdown', 'latex', 'yaml'].includes(toolId)) {
      onLanguageChange(toolId as LanguageId);
    }
  };

  const tools = orderByLanguage([
    { id: 'html' as LanguageId, name: 'HTML5', icon: '🌐', label: 'Web Studio', color: 'bg-orange-700', text: 'text-orange-500' },
    { id: 'css' as LanguageId, name: 'CSS3', icon: '🎨', label: 'Box Model & Style', color: 'bg-sky-700', text: 'text-sky-500' },
    { id: 'xml' as LanguageId, name: 'XML', icon: '📦', label: 'Validateur & Arbre', color: 'bg-amber-800', text: 'text-amber-500' },
    { id: 'json' as LanguageId, name: 'JSON', icon: '🧩', label: 'Validateur & Arbre', color: 'bg-emerald-700', text: 'text-emerald-600' },
    { id: 'markdown' as LanguageId, name: 'Markdown', icon: '📝', label: 'Éditeur & KaTeX', color: 'bg-purple-700', text: 'text-purple-600' },
    { id: 'latex' as LabTechnology, name: 'LaTeX', icon: '🔢', label: 'Equation Lab', color: 'bg-pink-700', text: 'text-pink-600' },
    { id: 'yaml' as LabTechnology, name: 'YAML', icon: '⚙️', label: 'Config & Indentation', color: 'bg-teal-700', text: 'text-teal-600' },
    { id: 'xhtml' as LabTechnology, name: 'XHTML', icon: '🧱', label: 'Syntaxe XML', color: 'bg-rose-700', text: 'text-rose-600' },
    { id: 'dtd' as LabTechnology, name: 'DTD', icon: '📐', label: 'Grammaire XML', color: 'bg-indigo-700', text: 'text-indigo-600' },
    { id: 'entities' as LabTechnology, name: 'Entités', icon: '🔣', label: 'Références XML', color: 'bg-violet-700', text: 'text-violet-600' },
    { id: 'xpath' as LabTechnology, name: 'XPath', icon: '🔎', label: 'Requêtes XML', color: 'bg-cyan-700', text: 'text-cyan-700' },
    { id: 'xslt' as LabTechnology, name: 'XSLT', icon: '🔄', label: 'Transformations', color: 'bg-fuchsia-700', text: 'text-fuchsia-700' },
  ]);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 py-4 space-y-3">
      {/* Tool Selector Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-xl p-2 shadow-sm border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-1.5 w-full overflow-x-auto pb-1" aria-label="Choisir une technologie">
          {tools.map((tool) => {
            const isActive = activeTool === tool.id;
            return (
              <button
                key={tool.id}
                onClick={() => handleToolSelect(tool.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? `${tool.color} text-white shadow-md`
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span>{tool.icon}</span>
                <span translate="no" className="notranslate">{tool.name}</span>
                <span className={`text-[10px] hidden md:inline ${isActive ? 'text-white' : 'text-slate-600 dark:text-slate-300'}`}>
                  ({tool.label})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Un seul espace de travail visible pour éviter de cumuler deux grands éditeurs. */}
      {(() => {
        const hasStudio = ['html','css','xml','json','markdown','latex','xpath','xslt'].includes(activeTool);
        const mode = hasStudio ? viewMode : 'guide';
        return <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-slate-900 dark:text-white" translate="no">{tools.find(t => t.id === activeTool)?.name}</span>
              <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:inline">Code et résultat sans défilement inutile</span>
            </div>
            {hasStudio ? <div role="group" aria-label="Mode du bac à sable" className="flex gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 p-1">
              <button type="button" aria-pressed={mode==='studio'} onClick={() => setViewMode('studio')}
                className={'px-3 py-1.5 rounded-md text-xs font-semibold transition-colors '+(mode==='studio'?'bg-sky-700 text-white':'text-slate-600 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700')}>
                Éditeur / outil
              </button>
              <button type="button" aria-pressed={mode==='guide'} onClick={() => setViewMode('guide')}
                className={'px-3 py-1.5 rounded-md text-xs font-semibold transition-colors '+(mode==='guide'?'bg-sky-700 text-white':'text-slate-600 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700')}>
                Exemples guidés
              </button>
            </div> : <span className="text-xs text-sky-700 dark:text-sky-300 font-semibold">Atelier guidé</span>}
          </div>
          {mode==='studio' && <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-xl border border-sky-200 dark:border-sky-900 bg-sky-50 dark:bg-sky-950/25 p-3 sm:p-4">
            <div>
              <p className="font-black text-sm text-slate-900 dark:text-slate-100">{GUIDED_EXAMPLES[activeTool]?.length || 0} scénarios guidés pour ce langage</p>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Débutant, intermédiaire et avancé : code modifiable, résultat à comparer, explications détaillées et exercices.</p>
            </div>
            <button type="button" onClick={()=>setViewMode('guide')} className="rounded-lg bg-sky-700 hover:bg-sky-800 text-white px-4 py-2.5 text-xs font-bold shrink-0">Explorer les exemples guidés</button>
          </div>}
          {mode==='studio' && activeTool === 'html' && <HtmlWebSandbox key="html" />}
          {mode==='studio' && activeTool === 'css' && <CssStudioSandbox />}
          {mode==='studio' && activeTool === 'xml' && <XmlDedicatedSandbox />}
          {mode==='studio' && activeTool === 'json' && <JsonDedicatedSandbox />}
          {mode==='studio' && activeTool === 'markdown' && <MarkdownSandbox />}
          {mode==='studio' && activeTool === 'latex' && <LatexLabSandbox />}
          {mode==='studio' && activeTool === 'xpath' && <XPathExplorerLab />}
          {mode==='studio' && activeTool === 'xslt' && <XmlTransformationLab />}
          {mode==='guide' && <GuidedPractice language={activeTool} />}
          {mode==='studio' && <LearningBridges language={activeTool} practice/>}
        </div>;
      })()}
    </div>
  );
};

/* =========================================================================
   1. HTML WEB STUDIO SANDBOX
   ========================================================================= */

type WebPreset = { name: string; html: string; css: string; tip?: string };

// Exemples autonomes : une notion à la fois, sans dépendance extérieure.
const HTML_BEGINNER_PRESETS: WebPreset[] = [
  {
    "name": "Premier titre et paragraphe",
    "html": "<h1>Bonjour !</h1>\n<p>Ma première page web.</p>",
    "css": "",
    "tip": "Modifiez le titre et ajoutez un deuxième paragraphe."
  },
  {
    "name": "Page HTML complète — structure minimale",
    "html": "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Ma première page</title>\n</head>\n<body>\n  <h1>Bonjour !</h1>\n  <p>Bienvenue sur ma première page web.</p>\n</body>\n</html>",
    "css": "",
    "tip": "Repérez le doctype, html, head et body. Modifiez le titre h1, puis le contenu de title : seul h1 apparaît dans la page."
  },
  {
    "name": "Page HTML complète — structure et style",
    "html": "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Mon mini-site</title>\n  <style>\n    h1 {\n      color: blue;\n    }\n  </style>\n</head>\n<body>\n  <header>\n    <h1>Mon mini-site</h1>\n  </header>\n  <main>\n    <h2>Mes langages préférés</h2>\n    <ul>\n      <li>HTML</li>\n      <li>CSS</li>\n    </ul>\n  </main>\n  <footer>Fin de la page</footer>\n</body>\n</html>",
    "css": "",
    "tip": "Modifiez la couleur dans style, ajoutez un élément à la liste et observez le rendu. Le CSS est ici intégré au head."
  },
  {
    "name": "Titres et sous-titres",
    "html": "<h1>Mon cours</h1>\n<h2>Introduction</h2>\n<p>Je découvre HTML.</p>\n<h2>Conclusion</h2>\n<p>Je sais organiser une page.</p>",
    "css": "",
    "tip": "Ajoutez un sous-titre de niveau 3 avec h3."
  },
  {
    "name": "Texte important et emphase",
    "html": "<p>Voici un mot <strong>important</strong>.</p>\n<p>Voici un mot <em>accentué</em>.</p>",
    "css": "",
    "tip": "Placez une autre expression entre les balises strong."
  },
  {
    "name": "Liste à puces",
    "html": "<h2>Mes langages</h2>\n<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>",
    "css": "",
    "tip": "Ajoutez un troisième élément li."
  },
  {
    "name": "Liste numérotée",
    "html": "<ol>\n  <li>Écrire le code</li>\n  <li>Observer le résultat</li>\n</ol>",
    "css": "",
    "tip": "Remplacez ol par ul et comparez le rendu."
  },
  {
    "name": "Lien hypertexte",
    "html": "<a href=\"#suite\">Aller à la suite</a>\n<p>Introduction au HTML.</p>\n<h2 id=\"suite\">La suite du cours</h2>",
    "css": "",
    "tip": "Changez le texte du lien et cliquez dessus : il vise l’identifiant suite."
  },
  {
    "name": "Image et texte alternatif",
    "html": "<img src=\"data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='120'%20height='80'%3E%3Crect%20width='120'%20height='80'%20fill='skyblue'/%3E%3Ccircle%20cx='60'%20cy='40'%20r='25'%20fill='gold'/%3E%3C/svg%3E\" alt=\"Un cercle jaune sur fond bleu\" width=\"120\">",
    "css": "",
    "tip": "Changez la largeur de l’image. L’image autonome est déjà fournie dans src ; alt décrit son contenu."
  },
  {
    "name": "Petit tableau",
    "html": "<table>\n  <tr>\n    <th>Langage</th>\n    <th>Rôle</th>\n  </tr>\n  <tr>\n    <td>HTML</td>\n    <td>Structure</td>\n  </tr>\n</table>",
    "css": "",
    "tip": "Ajoutez une ligne tr contenant deux cellules td."
  },
  {
    "name": "Champ de formulaire",
    "html": "<label for=\"nom\">Votre nom :</label>\n<input id=\"nom\" type=\"text\">",
    "css": "",
    "tip": "Saisissez un nom dans le rendu, puis ajoutez un attribut placeholder."
  },
  {
    "name": "Sections d'une page",
    "html": "<header><h1>Mon site</h1></header>\n<main>\n  <section>\n    <h2>Présentation</h2>\n    <p>Bienvenue !</p>\n  </section>\n</main>\n<footer>Fin de page</footer>",
    "css": "",
    "tip": "Repérez header, main, section et footer. Ajoutez une deuxième section."
  }
];

const CSS_BEGINNER_PRESETS: WebPreset[] = [
  {
    "name": "Couleur du texte",
    "html": "<h1>Bonjour !</h1>\n<p>Je découvre CSS.</p>",
    "css": "h1 {\n  color: blue;\n}",
    "tip": "Remplacez blue par red : seul le titre change."
  },
  {
    "name": "Couleur de fond",
    "html": "<p>Mon premier style.</p>",
    "css": "body {\n  background-color: lightblue;\n}",
    "tip": "Essayez lightyellow comme couleur de fond."
  },
  {
    "name": "Taille du texte",
    "html": "<p>Un texte à agrandir.</p>",
    "css": "p {\n  font-size: 24px;\n}",
    "tip": "Essayez 16px, puis 32px."
  },
  {
    "name": "Police et graisse",
    "html": "<p>Mon texte</p>",
    "css": "p {\n  font-family: Arial, sans-serif;\n  font-weight: bold;\n}",
    "tip": "Remplacez bold par normal ou Arial par Georgia."
  },
  {
    "name": "Alignement du texte",
    "html": "<h1>Mon titre</h1>\n<p>Un paragraphe ordinaire.</p>",
    "css": "h1 {\n  text-align: center;\n}",
    "tip": "Essayez left et right."
  },
  {
    "name": "Sélecteur de classe",
    "html": "<p class=\"important\">À retenir</p>\n<p>Information ordinaire</p>",
    "css": ".important {\n  color: red;\n}",
    "tip": "Ajoutez la classe important au deuxième paragraphe."
  },
  {
    "name": "Sélecteur d'identifiant",
    "html": "<h2 id=\"titre\">Mon titre</h2>\n<h2>Un autre titre</h2>",
    "css": "#titre {\n  color: green;\n}",
    "tip": "Observez que seul le titre portant l’identifiant titre change."
  },
  {
    "name": "Bordure",
    "html": "<p>Un texte encadré.</p>",
    "css": "p {\n  border: 2px solid blue;\n}",
    "tip": "Modifiez l’épaisseur de 2px à 5px ou solid en dashed."
  },
  {
    "name": "Marge intérieure (padding)",
    "html": "<p>Un texte dans une boîte.</p>",
    "css": "p {\n  background-color: lightblue;\n  padding: 20px;\n}",
    "tip": "Essayez padding: 0; puis 40px."
  },
  {
    "name": "Marge extérieure (margin)",
    "html": "<p>Première boîte</p>\n<p>Deuxième boîte</p>",
    "css": "p {\n  background-color: lightblue;\n  margin: 30px;\n}",
    "tip": "Réduisez margin à 5px et observez l’espace autour des boîtes."
  },
  {
    "name": "Largeur et hauteur",
    "html": "<div>Une boîte</div>",
    "css": "div {\n  width: 150px;\n  height: 80px;\n  background-color: lightblue;\n}",
    "tip": "Augmentez width ou height."
  },
  {
    "name": "Coins arrondis",
    "html": "<p>Une boîte arrondie.</p>",
    "css": "p {\n  background-color: lightblue;\n  padding: 15px;\n  border-radius: 12px;\n}",
    "tip": "Comparez border-radius: 0; et 30px."
  },
  {
    "name": "Survol de la souris",
    "html": "<button>Survolez-moi</button>",
    "css": "button:hover {\n  background-color: gold;\n}",
    "tip": "Placez la souris sur le bouton et changez gold en lightblue."
  },
  {
    "name": "Deux éléments côte à côte",
    "html": "<div class=\"ligne\">\n  <p>HTML</p>\n  <p>CSS</p>\n</div>",
    "css": ".ligne {\n  display: flex;\n  gap: 20px;\n}",
    "tip": "Supprimez display: flex; puis rétablissez-le."
  }
];

const HTML_PRESETS: WebPreset[] = [
  {
    name: 'Carte de Profil (Flexbox)',
    html: `<div class="card">
  <div class="avatar">👨‍🎓</div>
  <h2>Étudiant en Informatique</h2>
  <p class="role">Spécialité : Structuration de données</p>
  <div class="tags">
    <span class="tag">HTML5</span>
    <span class="tag">XML</span>
    <span class="tag">CSS3</span>
    <span class="tag">JSON</span>
  </div>
  <button class="btn">Consulter la fiche</button>
</div>`,
    css: `body {
  margin: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #f0f4f8, #d9e2ec);
  font-family: system-ui, sans-serif;
}

.card {
  background: white;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
  text-align: center;
  max-width: 320px;
  border-top: 6px solid #0071cf;
  transition: transform 0.2s ease;
}

.card:hover {
  transform: translateY(-4px);
}

.avatar {
  font-size: 3rem;
  margin-bottom: 0.5rem;
}

h2 {
  color: #102a43;
  margin: 0.5rem 0 0.2rem;
  font-size: 1.4rem;
}

.role {
  color: #627d98;
  font-size: 0.9rem;
  margin-bottom: 1.2rem;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: center;
  margin-bottom: 1.5rem;
}

.tag {
  background: #e0f2fe;
  color: #0369a1;
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
}

.btn {
  background: #0071cf;
  color: white;
  border: none;
  padding: 0.6rem 1.2rem;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.2s;
  width: 100%;
}

.btn:hover {
  background: #00569e;
}`
  },
  {
    name: 'Article Sémantique & Citation',
    html: `<article class="article-box">
  <header>
    <span class="badge">Histoire du Web</span>
    <h1>La naissance du Web en 1991</h1>
    <p class="meta">Par N. ELM &bull; Édition DS</p>
  </header>
  <main>
    <p>Tim Berners-Lee conçoit le premier prototype de <strong>HTML</strong> au CERN afin de faciliter le partage automatique d'informations entre physiciens du monde entier.</p>
    <blockquote cite="https://w3.org">
      « Le Web ne relie pas simplement des machines, il relie des êtres humains à travers la connaissance. »
    </blockquote>
    <p>Le protocole HTTP et le formalisme HTML constituent ensemble l'infrastructure de l'information mondiale.</p>
  </main>
</article>`,
    css: `body {
  margin: 0;
  padding: 2rem;
  background: #f8fafc;
  font-family: Georgia, serif;
  display: flex;
  justify-content: center;
}

.article-box {
  max-width: 550px;
  background: white;
  padding: 2rem;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.badge {
  display: inline-block;
  background: #fef3c7;
  color: #92400e;
  font-size: 0.75rem;
  font-weight: bold;
  font-family: system-ui;
  padding: 0.2rem 0.6rem;
  border-radius: 4px;
  margin-bottom: 0.5rem;
}

h1 {
  font-family: system-ui, sans-serif;
  color: #0f172a;
  margin: 0 0 0.5rem;
  font-size: 1.6rem;
}

.meta {
  color: #64748b;
  font-size: 0.85rem;
  font-family: system-ui;
  margin-bottom: 1.5rem;
}

p {
  color: #334155;
  line-height: 1.7;
  font-size: 1.05rem;
}

blockquote {
  border-left: 4px solid #e44d26;
  margin: 1.5rem 0;
  padding: 0.8rem 1.2rem;
  background: #fff7ed;
  color: #9a3412;
  font-style: italic;
  border-radius: 0 8px 8px 0;
}`
  },
  { name: "Formulaire accessible", html: "<main class=\"form\"><h1>Inscription</h1><form><label for=\"prenom\">Prénom</label><input id=\"prenom\" required><label for=\"niveau\">Niveau</label><select id=\"niveau\"><option>Débutant</option><option>Intermédiaire</option></select><button>Valider</button></form></main>", css: "body{font-family:system-ui;background:#eff6ff;padding:2rem}.form{max-width:360px;margin:auto;background:white;padding:2rem;border-radius:1rem}label{display:block;margin:1rem 0 .3rem;font-weight:bold}input,select{width:100%;box-sizing:border-box;padding:.7rem}button{margin-top:1rem;padding:.7rem;background:#0369a1;color:white;border:0;border-radius:.5rem}" },
  { name: "Galerie Grid responsive", html: "<main><h1>Langages</h1><section class=\"gallery\"><article><h2>HTML</h2><p>Présentation</p></article><article><h2>XML</h2><p>Structure</p></article><article><h2>JSON</h2><p>Données</p></article><article><h2>CSS</h2><p>Styles</p></article></section></main>", css: "body{font-family:system-ui;padding:2rem;background:#f8fafc}.gallery{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:1rem}article{padding:1rem;background:white;border:1px solid #cbd5e1;border-radius:12px}h2{color:#0369a1}" },
  { name: "Schéma SVG de l'arbre", html: "<main><h1>Arbre XML</h1><svg viewBox=\"0 0 520 230\" role=\"img\" aria-label=\"Racine document reliée à titre et paragraphe\"><line x1=\"260\" y1=\"70\" x2=\"130\" y2=\"145\" stroke=\"#0284c7\" stroke-width=\"3\"/><line x1=\"260\" y1=\"70\" x2=\"385\" y2=\"145\" stroke=\"#0284c7\" stroke-width=\"3\"/><rect x=\"180\" y=\"15\" width=\"160\" height=\"60\" rx=\"12\" fill=\"#e0f2fe\"/><text x=\"260\" y=\"50\" text-anchor=\"middle\">document</text><rect x=\"50\" y=\"145\" width=\"160\" height=\"60\" rx=\"12\" fill=\"#d1fae5\"/><text x=\"130\" y=\"180\" text-anchor=\"middle\">titre</text><rect x=\"305\" y=\"145\" width=\"160\" height=\"60\" rx=\"12\" fill=\"#fef3c7\"/><text x=\"385\" y=\"180\" text-anchor=\"middle\">paragraphe</text></svg></main>", css: "body{font-family:system-ui;background:#f8fafc;padding:2rem}main{max-width:650px;margin:auto}svg{width:100%;background:white;border-radius:1rem}text{font:bold 17px system-ui;fill:#0f172a}" },
  { name: "Tableau structuré", html: "<main><h1>Comparatif</h1><table><caption>Trois formats</caption><thead><tr><th scope=\"col\">Format</th><th scope=\"col\">Usage</th></tr></thead><tbody><tr><td>HTML</td><td>Présenter</td></tr><tr><td>XML</td><td>Structurer</td></tr><tr><td>JSON</td><td>Échanger</td></tr></tbody></table></main>", css: "body{font-family:system-ui;padding:2rem;background:#f1f5f9}table{border-collapse:collapse;width:100%;background:white}caption{font-weight:bold;margin:1rem}th,td{padding:1rem;border:1px solid #cbd5e1}th{background:#0c4a6e;color:white}tr:nth-child(even){background:#f0f9ff}" }
];

// Détecte les pages entières, même après des commentaires ou des espaces.
function isCompleteHtml(source: string): boolean {
  return /^(?:\s|<!--[\s\S]*?-->)*(?:<!doctype\s+html\b|<html\b|<head\b|<body\b)/i.test(source);
}

function buildWebSandboxDocument(html: string, css: string): string {
  if (isCompleteHtml(html)) {
    // Une page complète est affichée telle quelle, sauf si une feuille CSS
    // complémentaire a été saisie dans l’éditeur séparé.
    if (!css.trim()) return html;
    const parsed = new DOMParser().parseFromString(html, 'text/html');
    const style = parsed.createElement('style');
    style.textContent = css.replace(/<\/style/gi, '<\\/style');
    parsed.head.appendChild(style);
    const doctype = parsed.doctype ? new XMLSerializer().serializeToString(parsed.doctype) : '<!DOCTYPE html>';
    return doctype + '\n' + parsed.documentElement.outerHTML;
  }
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>${css}</style>
</head>
<body>${html}</body>
</html>`;
}

function SemanticTree({source}:{source:string}) {
  const meanings:Record<string,string> = {body:'Corps du document',header:'Introduction du document ou de la section',nav:'Navigation principale',main:'Contenu dominant',article:'Composition autonome',section:'Regroupement thématique',aside:'Contenu complémentaire',footer:'Informations de fin',figure:'Contenu autonome illustratif',figcaption:'Légende de figure',time:'Date ou heure',details:'Contenu dépliable',summary:'Libellé de divulgation',search:'Contrôles de recherche',div:'Conteneur générique',span:'Conteneur générique en ligne',strong:'Importance',em:'Accentuation',data:'Valeur machine',meter:'Mesure bornée',progress:'Avancement',address:'Coordonnées de contact',mark:'Pertinence contextuelle'};
  const doc = new DOMParser().parseFromString(source,'text/html');
  const nodes:{tag:string;depth:number;id:string}[]=[];
  function walk(el:Element,depth:number,id:string) {
    if(nodes.length>=200 || depth>30)return;
    const tag=el.localName;
    if(['script','style','template'].includes(tag))return;
    nodes.push({tag,depth,id});
    Array.from(el.children).forEach((child,i)=>walk(child,depth+1,id+'.'+i));
  }
  walk(doc.body,0,'body');
  const [selected,setSelected]=useState('body');
  const node=nodes.find(n=>n.id===selected)||nodes[0];
  return <details className="col-span-full rounded-2xl border border-orange-200 dark:border-orange-900 bg-white dark:bg-slate-900 p-4">
    <summary className="cursor-pointer text-sm font-bold text-orange-800 dark:text-orange-200">Explorer la structure sémantique HTML</summary>
    <p className="text-xs mt-2 text-slate-600 dark:text-slate-300">Arbre des éléments du corps après analyse HTML, mis à jour avec le code. Ce n’est pas l’arbre d’accessibilité réel ni un validateur. Les éléments génériques restent visibles.</p>
    <div className="grid sm:grid-cols-2 gap-3 mt-3">
      <div className="max-h-80 overflow-auto font-mono text-xs">{nodes.map(n=><div key={n.id} style={{paddingLeft:Math.min(n.depth,12)*12}}><button type="button" aria-pressed={node?.id===n.id} onClick={()=>setSelected(n.id)} className={'px-2 py-1 rounded text-left '+(node?.id===n.id?'bg-orange-700 text-white':'hover:bg-slate-100 dark:hover:bg-slate-800')}>{'<'+n.tag+'>'}</button></div>)}</div>
      <div aria-live="polite" className="rounded-lg bg-slate-100 dark:bg-slate-800 p-3 text-sm"><strong>{node?'<'+node.tag+'>':''}</strong><p className="mt-2">{node?(meanings[node.tag]||(/^h[1-6]$/.test(node.tag)?'Titre de niveau '+node.tag[1]:'Élément HTML : consulter le standard pour son rôle.')):''}</p><a className="underline text-sky-700 dark:text-sky-300 block mt-3" href="https://html.spec.whatwg.org/multipage/" target="_blank" rel="noreferrer">HTML Living Standard</a></div>
    </div>
    {nodes.length>=200&&<p className="text-xs">Aperçu limité aux 200 premiers éléments.</p>}
  </details>;
}

function HtmlWebSandbox({ focus = 'html' }: { focus?: 'html' | 'css' } = {}) {
  const beginners = focus === 'css' ? CSS_BEGINNER_PRESETS : HTML_BEGINNER_PRESETS;
  const semanticPresets: WebPreset[] = SEMANTIC_EXAMPLES.map(e => ({name:e.title, html:e.code, css:'', tip:e.explanation+' '+e.challenge}));
  const presets = focus === 'css' ? beginners : [...beginners, ...HTML_PRESETS, ...semanticPresets];
  const [selectedPreset, setSelectedPreset] = useState(0);
  const [htmlCode, setHtmlCode] = useState(presets[0].html);
  const [cssCode, setCssCode] = useState(presets[0].css);
  const [activeEditorTab, setActiveEditorTab] = useState<'html' | 'css'>(focus);
  const loadPreset = (index: number) => {
    const preset = presets[index];
    if (!preset) return;
    setSelectedPreset(index);
    setHtmlCode(preset.html);
    setCssCode(preset.css);
    setActiveEditorTab(focus);
  };
  const [fullscreen, setFullscreen] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const updatePreview = () => {
    if (!iframeRef.current) return;
    const doc = buildWebSandboxDocument(htmlCode, cssCode);
    iframeRef.current.srcdoc = doc;
  };

  useEffect(() => {
    const timer = setTimeout(updatePreview, 200);
    return () => clearTimeout(timer);
  }, [htmlCode, cssCode]);

  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3 items-start min-w-0 ${fullscreen ? 'fixed inset-2 sm:inset-4 z-50 bg-white dark:bg-slate-900 shadow-2xl rounded-2xl p-3 overflow-auto content-start' : ''}`}>
      {/* Commandes communes : les deux panneaux commencent à la même hauteur. */}
        <div className="col-span-full flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveEditorTab('html')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                activeEditorTab === 'html'
                  ? 'bg-orange-700 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              Éditeur HTML
            </button>
            <button
              onClick={() => setActiveEditorTab('css')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                activeEditorTab === 'css'
                  ? 'bg-sky-700 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              Styles CSS
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <select
              aria-label="Choisir un exemple HTML ou CSS"
              value={selectedPreset}
              onChange={(e) => loadPreset(Number(e.target.value))}
              className="max-w-full sm:max-w-[240px] text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md px-2 py-1.5 text-slate-700 dark:text-slate-300 cursor-pointer"
            >
              <optgroup label={focus === 'css' ? 'CSS — premiers pas' : 'HTML — premiers pas'}>
                {beginners.map((p, i) => <option key={i} value={i}>{i + 1}. {p.name}</option>)}
              </optgroup>
              {focus === 'html' && <optgroup label="Démonstrations plus élaborées">
                {HTML_PRESETS.map((p, i) => <option key={i + beginners.length} value={i + beginners.length}>{p.name}</option>)}
              </optgroup>}
              {focus === 'html' && <optgroup label="HTML — balisage sémantique">{semanticPresets.map((p,i)=><option key={'semantic-'+i} value={beginners.length+HTML_PRESETS.length+i}>{p.name}</option>)}</optgroup>}
            </select>
            <button type="button" onClick={() => loadPreset(selectedPreset)} title="Restaurer le code HTML et CSS d'origine" className="inline-flex items-center gap-1 px-2 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700">
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" /> Réinitialiser
            </button>
          </div>
        </div>
        {presets[selectedPreset]?.tip && <div className="col-span-full px-3 py-2 text-xs leading-relaxed rounded-xl bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200 border border-amber-200 dark:border-amber-900">
          <strong>À vous de jouer :</strong> {presets[selectedPreset].tip}
          {focus === 'html' && <span className="block mt-0.5 text-[11px]">{isCompleteHtml(htmlCode)
            ? 'Document complet : le navigateur interprète directement le doctype, html, head et body. Le contenu du head ne s’affiche pas dans la page.'
            : 'Extrait HTML : le bac à sable ajoute automatiquement la structure de page (doctype, html, head et body). Écrivez ici le contenu du body.'}</span>}
          {focus === 'css' && <span className="block mt-0.5 text-[11px]">Le HTML de départ est fourni. Modifiez les règles dans l’onglet Styles CSS et observez le résultat.</span>}
        </div>}

      {/* Editor Pane */}
      <div className="min-w-0 flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
        <div className="h-10 flex items-center px-3 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200">
          <Code2 className="w-4 h-4 mr-2 shrink-0" aria-hidden="true" /> Code source {activeEditorTab === 'html' ? 'HTML' : 'CSS'}
        </div>
        {/* Textarea Code Area */}
        <div className={'relative min-w-0 overflow-hidden '+(fullscreen ? 'h-[clamp(300px,65vh,900px)]' : 'h-[clamp(300px,52vh,560px)]')}>
          {activeEditorTab === 'html' ? (
            <textarea
              value={htmlCode}
              onChange={(e) => setHtmlCode(e.target.value)}
              placeholder="Saisissez votre code HTML ici..."
              className="block w-full h-full min-h-0 overflow-auto p-3 sm:p-4 font-mono text-xs leading-relaxed bg-[#1e222b] text-orange-200 resize-none outline-none focus:ring-1 focus:ring-orange-500"
              spellCheck={false}
            />
          ) : (
            <textarea
              value={cssCode}
              onChange={(e) => setCssCode(e.target.value)}
              placeholder="Saisissez votre code CSS ici..."
              className="block w-full h-full min-h-0 overflow-auto p-3 sm:p-4 font-mono text-xs leading-relaxed bg-[#1e222b] text-sky-200 resize-none outline-none focus:ring-1 focus:ring-sky-500"
              spellCheck={false}
            />
          )}
        </div>
      </div>

      {/* Live Preview Pane */}
      <div className="min-w-0 flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
        <div className="h-10 flex items-center justify-between gap-2 px-3 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Page web · rendu en direct</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => updatePreview()}
              className="p-1 text-slate-500 hover:text-slate-800 dark:hover:text-white rounded hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
              title="Rafraîchir"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setFullscreen(!fullscreen)}
              className="p-1 text-slate-500 hover:text-slate-800 dark:hover:text-white rounded hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
              title={fullscreen ? "Quitter le plein écran" : "Plein écran"}
            >
              {fullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        <div className={'min-w-0 bg-white overflow-hidden '+(fullscreen ? 'h-[clamp(300px,65vh,900px)]' : 'h-[clamp(300px,52vh,560px)]')}>
          <iframe
            ref={iframeRef}
            title="Aperçu Web interactif"
            sandbox=""
            className="block w-full h-full min-h-0 bg-white border-none"
          />
        </div>
      </div>
      {!fullscreen && focus==='html' && <SemanticTree source={htmlCode}/>}
      {!fullscreen && <StudioPipelineInspector language="html" code={isCompleteHtml(htmlCode) ? buildWebSandboxDocument(htmlCode, cssCode) : "<style>"+cssCode+"</style>"+htmlCode}/>}
    </div>
  );
}

/* =========================================================================
   2. CSS STUDIO (BOX MODEL 3D & SPECIFICITY CALCULATOR)
   ========================================================================= */

function CssStudioSandbox() {
  const [subTab, setSubTab] = useState<'examples' | 'boxmodel' | 'specificity'>('examples');
  const [margin, setMargin] = useState(24);
  const [border, setBorder] = useState(8);
  const [padding, setPadding] = useState(20);
  const [contentWidth, setContentWidth] = useState(180);
  const [contentHeight, setContentHeight] = useState(100);
  const [boxSizing, setBoxSizing] = useState<'content-box' | 'border-box'>('border-box');

  // Specificity calculator state
  const [selectorInput, setSelectorInput] = useState('#main-nav .menu-item a:hover');

  // Calculate actual total rendered width
  const totalWidth = boxSizing === 'border-box'
    ? contentWidth + (margin * 2)
    : contentWidth + (padding * 2) + (border * 2) + (margin * 2);

  const totalHeight = boxSizing === 'border-box'
    ? contentHeight + (margin * 2)
    : contentHeight + (padding * 2) + (border * 2) + (margin * 2);

  // Calculate specificity tuple (Inline, ID, Class, Element)
  const calculateSpecificity = (sel: string) => {
    let ids = (sel.match(/#[a-zA-Z0-9_-]+/g) || []).length;
    let classes = (sel.match(/\.[a-zA-Z0-9_-]+/g) || []).length;
    let pseudoClasses = (sel.match(/:[a-zA-Z0-9_-]+/g) || []).filter(p => !p.startsWith('::')).length;
    let attributes = (sel.match(/\[[^\]]+\]/g) || []).length;
    let pseudoElements = (sel.match(/::[a-zA-Z0-9_-]+/g) || []).length;

    // Elements
    const cleaned = sel
      .replace(/#[a-zA-Z0-9_-]+/g, '')
      .replace(/\.[a-zA-Z0-9_-]+/g, '')
      .replace(/::?[a-zA-Z0-9_-]+/g, '')
      .replace(/\[[^\]]+\]/g, '')
      .replace(/[>+~*]/g, ' ');

    const words = cleaned.trim().split(/\s+/).filter(w => w.length > 0 && /^[a-zA-Z0-9]+$/.test(w));
    const elements = words.length + pseudoElements;
    const totalClasses = classes + pseudoClasses + attributes;

    return { ids, classes: totalClasses, elements };
  };

  const specificity = calculateSpecificity(selectorInput);

  return (
    <div className="space-y-6">
      {/* Sub tabs */}
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" aria-pressed={subTab === 'examples'} onClick={() => setSubTab('examples')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${subTab === 'examples' ? 'bg-sky-700 text-white shadow-md' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
          <span className="flex items-center gap-2"><Code2 className="w-3.5 h-3.5" aria-hidden="true" /> Premiers pas CSS</span>
        </button>
        <button
          onClick={() => setSubTab('boxmodel')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            subTab === 'boxmodel'
              ? 'bg-sky-700 text-white shadow-md shadow-sky-600/25'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
          }`}
        >
          <span className="flex items-center gap-2">
            <Layers className="w-3.5 h-3.5" />
            <span>Simulateur Box Model 3D</span>
          </span>
        </button>

        <button
          onClick={() => setSubTab('specificity')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            subTab === 'specificity'
              ? 'bg-sky-700 text-white shadow-md shadow-sky-600/25'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
          }`}
        >
          <span className="flex items-center gap-2">
            <Calculator className="w-3.5 h-3.5" />
            <span>Calculateur de Spécificité CSS</span>
          </span>
        </button>
      </div>

      {subTab === 'examples' ? <HtmlWebSandbox focus="css" /> : subTab === 'boxmodel' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controls */}
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <h3 className="font-bold text-slate-900 dark:text-white text-sm">Paramètres du Box Model</h3>
              <span className="text-xs px-2 py-0.5 rounded bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 font-mono font-semibold">
                {boxSizing}
              </span>
            </div>

            {/* Box Sizing Toggle */}
            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 block mb-2">
                Propriété CSS <code className="text-sky-800 dark:text-sky-200 font-bold">box-sizing</code> :
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setBoxSizing('border-box')}
                  className={`px-3 py-2 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                    boxSizing === 'border-box'
                      ? 'bg-sky-700 text-white border-sky-600 shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-transparent hover:bg-slate-200'
                  }`}
                >
                  border-box (Moderne)
                </button>
                <button
                  onClick={() => setBoxSizing('content-box')}
                  className={`px-3 py-2 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                    boxSizing === 'content-box'
                      ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-transparent hover:bg-slate-200'
                  }`}
                >
                  content-box (Défaut)
                </button>
              </div>
            </div>

            {/* Sliders */}
            <div className="space-y-4 text-xs">
              <div>
                <div className="flex justify-between font-mono mb-1">
                  <span className="text-amber-600 dark:text-amber-400 font-bold">Margin (Marge externe)</span>
                  <span>{margin}px</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={margin}
                  onChange={(e) => setMargin(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between font-mono mb-1">
                  <span className="text-yellow-600 dark:text-yellow-400 font-bold">Border (Bordure)</span>
                  <span>{border}px</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="24"
                  value={border}
                  onChange={(e) => setBorder(Number(e.target.value))}
                  className="w-full accent-yellow-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between font-mono mb-1">
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">Padding (Marge interne)</span>
                  <span>{padding}px</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={padding}
                  onChange={(e) => setPadding(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between font-mono mb-1">
                  <span className="text-sky-600 dark:text-sky-400 font-bold">Content Width (Largeur)</span>
                  <span>{contentWidth}px</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="260"
                  value={contentWidth}
                  onChange={(e) => setContentWidth(Number(e.target.value))}
                  className="w-full accent-sky-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between font-mono mb-1">
                  <span className="text-sky-600 dark:text-sky-400 font-bold">Content Height (Hauteur)</span>
                  <span>{contentHeight}px</span>
                </div>
                <input
                  type="range"
                  min="60"
                  max="160"
                  value={contentHeight}
                  onChange={(e) => setContentHeight(Number(e.target.value))}
                  className="w-full accent-sky-500 cursor-pointer"
                />
              </div>
            </div>

            {/* Calculated summary */}
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs font-mono space-y-1">
              <div className="font-bold text-slate-700 dark:text-slate-300">Dimensions Totales Calculées :</div>
              <div className="text-sky-600 dark:text-sky-400 font-bold">
                Largeur : {totalWidth}px &bull; Hauteur : {totalHeight}px
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                {boxSizing === 'border-box'
                  ? '✅ Avec border-box, padding et bordure sont absorbés dans la taille déclarée !'
                  : '⚠️ Avec content-box, le padding et la bordure s\'ajoutent en surplus.'}
              </div>
            </div>
          </div>

          {/* Visual Diagram */}
          <div className="lg:col-span-8 bg-slate-100 dark:bg-slate-950 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 shadow-inner flex flex-col items-center justify-center min-h-[460px]">
            {/* Margin Box (Outer) */}
            <div
              className="rounded-2xl border-2 border-dashed border-amber-400 bg-amber-500/10 flex flex-col items-center justify-center transition-all duration-150 relative"
              style={{ padding: `${margin}px` }}
            >
              <span className="absolute top-1 left-2 text-[10px] font-mono font-bold text-amber-600 uppercase tracking-widest">
                margin ({margin}px)
              </span>

              {/* Border Box */}
              <div
                className="rounded-xl border-yellow-500 bg-yellow-500/20 flex flex-col items-center justify-center transition-all duration-150 relative"
                style={{ borderWidth: `${border}px`, borderStyle: 'solid' }}
              >
                {border > 4 && (
                  <span className="absolute top-0.5 left-1 text-[9px] font-mono font-bold text-yellow-800 dark:text-yellow-200 uppercase">
                    border ({border}px)
                  </span>
                )}

                {/* Padding Box */}
                <div
                  className="rounded-lg bg-emerald-500/20 flex flex-col items-center justify-center transition-all duration-150 relative"
                  style={{ padding: `${padding}px` }}
                >
                  <span className="absolute top-1 left-2 text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
                    padding ({padding}px)
                  </span>

                  {/* Content Box (Core) */}
                  <div
                    className="rounded bg-sky-700 text-white shadow-md flex flex-col items-center justify-center font-mono font-bold text-xs transition-all duration-150"
                    style={{ width: `${contentWidth}px`, height: `${contentHeight}px` }}
                  >
                    <span>content</span>
                    <span className="text-[10px] opacity-80 mt-0.5">
                      {contentWidth} × {contentHeight}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-center items-center gap-4 text-xs font-mono font-semibold">
              <span className="flex items-center gap-1.5 text-amber-600">
                <span className="w-3 h-3 rounded-full bg-amber-400 inline-block" /> Marge (Margin)
              </span>
              <span className="flex items-center gap-1.5 text-yellow-600">
                <span className="w-3 h-3 rounded-full bg-yellow-400 inline-block" /> Bordure (Border)
              </span>
              <span className="flex items-center gap-1.5 text-emerald-600">
                <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" /> Padding
              </span>
              <span className="flex items-center gap-1.5 text-sky-600">
                <span className="w-3 h-3 rounded-full bg-sky-500 inline-block" /> Contenu (Content)
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              Calculateur de Spécificité de Sélecteur CSS
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Entrez n'importe quel sélecteur CSS pour analyser son poids de spécificité (règle de la cascade).
            </p>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Sélecteur CSS :
            </label>
            <input
              type="text"
              value={selectorInput}
              onChange={(e) => setSelectorInput(e.target.value)}
              className="w-full p-3 font-mono text-sm bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:border-sky-500"
              placeholder="ex: #header .menu-item a:hover"
            />
          </div>

          {/* Results score */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 text-center">
              <span className="text-2xl font-black text-purple-700 dark:text-purple-300 font-mono">
                {specificity.ids}
              </span>
              <span className="block text-xs font-bold text-purple-900 dark:text-purple-200 mt-1">
                Identifiants (#id)
              </span>
              <span className="text-[10px] text-purple-600 dark:text-purple-400">Poids : 100</span>
            </div>

            <div className="p-4 rounded-xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 text-center">
              <span className="text-2xl font-black text-sky-700 dark:text-sky-300 font-mono">
                {specificity.classes}
              </span>
              <span className="block text-xs font-bold text-sky-900 dark:text-sky-200 mt-1">
                Classes (.class, :hover, [attr])
              </span>
              <span className="text-[10px] text-sky-600 dark:text-sky-400">Poids : 10</span>
            </div>

            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-center">
              <span className="text-2xl font-black text-emerald-700 dark:text-emerald-300 font-mono">
                {specificity.elements}
              </span>
              <span className="block text-xs font-bold text-emerald-900 dark:text-emerald-200 mt-1">
                Éléments (div, p, ::before)
              </span>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400">Poids : 1</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================================
   3. XML DEDICATED SANDBOX (VALIDATOR, TREE & CONVERTER)
   ========================================================================= */

const SAMPLE_XML_DOC = `<?xml version="1.0" encoding="UTF-8"?>
<bibliographie>
  <ouvrage id="livre_101" genre="Classique">
    <titre>Les Misérables</titre>
    <auteur prenom="Victor" nom="Hugo">Victor Hugo</auteur>
    <annee>1862</annee>
    <chapitres total="5">
      <chapitre numero="1">Fantine</chapitre>
      <chapitre numero="2">Cosette</chapitre>
    </chapitres>
  </ouvrage>
</bibliographie>`;

const XML_DEMOS = [{name: 'Bibliographie initiale', code: SAMPLE_XML_DOC},
{name: "Bibliothèque et attributs", code: "<?xml version=\"1.0\"?><bibliotheque><livre id=\"l1\" langue=\"fr\"><titre>XML</titre><auteur>Équipe</auteur></livre><livre id=\"l2\" langue=\"en\"><titre>HTML</titre></livre></bibliotheque>"},
{name: "Notes de cours", code: "<?xml version=\"1.0\"?><cours niveau=\"debutant\"><chapitre numero=\"1\"><titre>Balisage</titre><objectif>Comprendre la racine</objectif></chapitre><chapitre numero=\"2\"><titre>XPath</titre></chapitre></cours>"},
{name: "Espaces de noms", code: "<?xml version=\"1.0\"?><c:catalogue xmlns:c=\"urn:catalogue\"><c:livre><c:titre>Initiation XML</c:titre></c:livre></c:catalogue>"},
{name: "Exemple volontairement incorrect", code: "<bibliotheque><livre><titre>Erreur</livre></titre></bibliotheque>"}
];

function XmlDedicatedSandbox() {
  const [xmlContent, setXmlContent] = useState(SAMPLE_XML_DOC);
  const [isValid, setIsValid] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [convertedJson, setConvertedJson] = useState<string>('');
  const [xmlTree, setXmlTree] = useState<Element | null>(null);

  // Validate XML
  useEffect(() => {
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(xmlContent, 'text/xml');
      const errorNode = doc.getElementsByTagName('parsererror');

      if (errorNode.length > 0) {
        setIsValid(false);
        setErrorMessage(errorNode[0].textContent || 'Erreur de syntaxe XML');
        setConvertedJson('');
        setXmlTree(null);
      } else {
        setIsValid(true);
        setErrorMessage(null);
        // Generate JSON equivalent
        const jsonResult = { [doc.documentElement.nodeName]: xmlToJson(doc.documentElement) };
        setConvertedJson(JSON.stringify(jsonResult, null, 2));
        setXmlTree(doc.documentElement);
      }
    } catch (e: unknown) {
      setIsValid(false);
      setErrorMessage(e instanceof Error ? e.message : 'Erreur inconnue');
      setXmlTree(null);
      setConvertedJson('');
    }
  }, [xmlContent]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* XML Editor */}
      <div className="flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
        <div className="flex items-center justify-between px-4 py-2.5 bg-amber-50 dark:bg-amber-950/40 border-b border-amber-100 dark:border-amber-900 text-xs font-bold text-amber-900 dark:text-amber-200">
          <div className="flex items-center gap-2">
            <span>📦 Éditeur XML (Balisage Extensible)</span>
          </div>
          <select aria-label="Charger un exemple XML" onChange={e => setXmlContent(XML_DEMOS[Number(e.target.value)].code)} className="max-w-[220px] text-xs rounded border border-amber-300 dark:border-amber-800 bg-white dark:bg-slate-900 px-2 py-1">
              {XML_DEMOS.map((item,i) => <option key={i} value={i}>{item.name}</option>)}
            </select>
        </div>

        <textarea
          value={xmlContent}
          onChange={(e) => setXmlContent(e.target.value)}
          className="w-full flex-1 min-h-[300px] p-4 font-mono text-xs leading-relaxed bg-[#1e222b] text-amber-200 resize-none outline-none focus:ring-1 focus:ring-amber-500"
          spellCheck={false}
        />
      </div>

      {/* Validation & Tree View */}
      <div className="flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
        <div className="flex items-center justify-between px-4 py-2.5 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300">
          <span>Vérificateur de Bien-Formation & Conversion</span>
          {isValid ? (
            <span className="flex items-center gap-1 text-emerald-800 dark:text-emerald-200 font-bold text-xs">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Document Bien Formé</span>
            </span>
          ) : (
            <span className="flex items-center gap-1 text-rose-800 dark:text-rose-200 font-bold text-xs">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Erreur Syntaxe</span>
            </span>
          )}
        </div>

        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          {errorMessage ? (
            <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs font-mono">
              <strong>Erreur détectée par le parseur :</strong>
              <pre className="mt-2 text-[11px] whitespace-pre-wrap">{errorMessage}</pre>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-200 text-xs">
                ✅ <strong>XML bien formé :</strong> le document peut être analysé syntaxiquement. Cela ne signifie pas qu’il est valide par rapport à une DTD ou à un schéma XSD.
              </div>

              {xmlTree && <div>
                <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">Arborescence XML interactive</h3>
                <div className="max-h-60 overflow-auto p-3 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-950"><XmlTreeNode node={xmlTree} /></div>
              </div>}
              <div>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block mb-2">
                  Projection XML → JSON (convention pédagogique) :
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-400 mb-2">Les attributs deviennent <code>@nom</code>, le texte mixte <code>#text</code> et les éléments répétés des tableaux. Cette projection n’est pas une conversion XML↔JSON sans perte : commentaires, ordre mixte et types natifs ne sont pas préservés.</p>
                <pre className="p-4 rounded-xl bg-[#1e222b] text-emerald-300 font-mono text-xs overflow-x-auto max-h-[280px]">
                  {convertedJson}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
      <StudioPipelineInspector language="xml" code={xmlContent}/>
    </div>
  );
}

/* =========================================================================
   4. JSON DEDICATED SANDBOX (VALIDATOR, FORMATTER & TREE)
   ========================================================================= */

const SAMPLE_JSON_DOC = `{
  "utilisateur": {
    "id": 402,
    "nom": "Hugo",
    "prenom": "Victor",
    "estAuteur": true,
    "oeuvresPrincipales": [
      "Les Misérables",
      "Notre-Dame de Paris"
    ],
    "contact": {
      "ville": "Paris",
      "pays": "France"
    }
  }
}`;

const JSON_DEMOS = [{name: 'Exemple initial', code: SAMPLE_JSON_DOC},
{name: "Catalogue d'ouvrages", code: "{\"livres\":[{\"id\":1,\"titre\":\"XML\",\"disponible\":true},{\"id\":2,\"titre\":\"HTML\",\"disponible\":false}],\"total\":2}"},
{name: "Résultat API", code: "{\"status\":\"success\",\"meta\":{\"page\":1,\"total\":2},\"data\":[{\"nom\":\"A\"},{\"nom\":\"B\"}]}"},
{name: "Valeurs typées", code: "{\"nom\":\"Atelier\",\"duree\":3,\"actif\":true,\"image\":null,\"tags\":[\"HTML\",\"XML\"]}"},
{name: "Erreur volontaire : virgule finale", code: "{\"titre\":\"JSON\",\"niveau\":1,}"}
];

function JsonDedicatedSandbox() {
  const [jsonText, setJsonText] = useState(SAMPLE_JSON_DOC);
  const [isValid, setIsValid] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [parsedObj, setParsedObj] = useState<unknown>(null);

  useEffect(() => {
    try {
      const obj = JSON.parse(jsonText);
      setParsedObj(obj);
      setIsValid(true);
      setErrorMessage(null);
    } catch (err: unknown) {
      setIsValid(false);
      setParsedObj(null);
      setErrorMessage(err instanceof Error ? err.message : 'SyntaxError');
    }
  }, [jsonText]);

  const handlePrettify = () => {
    try {
      const obj = JSON.parse(jsonText);
      setJsonText(JSON.stringify(obj, null, 2));
    } catch {}
  };

  const handleMinify = () => {
    try {
      const obj = JSON.parse(jsonText);
      setJsonText(JSON.stringify(obj));
    } catch {}
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Editor */}
      <div className="flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
        <div className="flex items-center justify-between px-4 py-2.5 bg-emerald-50 dark:bg-emerald-950/40 border-b border-emerald-100 dark:border-emerald-900 text-xs">
          <span className="font-bold text-emerald-800 dark:text-emerald-300">
            🧩 Éditeur JSON (RFC 8259)
          </span>
          <select aria-label="Charger un exemple JSON" onChange={e => setJsonText(JSON_DEMOS[Number(e.target.value)].code)} className="text-xs max-w-[180px] rounded border border-emerald-300 dark:border-emerald-800 bg-white dark:bg-slate-900 px-2 py-1">
            {JSON_DEMOS.map((item,i)=><option key={i} value={i}>{item.name}</option>)}
          </select>
          <div className="flex items-center gap-1.5">
            <button
              onClick={handlePrettify}
              className="px-2.5 py-1 rounded bg-white dark:bg-slate-800 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 font-medium hover:bg-emerald-100 cursor-pointer"
            >
              Formater
            </button>
            <button
              onClick={handleMinify}
              className="px-2.5 py-1 rounded bg-white dark:bg-slate-800 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 font-medium hover:bg-emerald-100 cursor-pointer"
            >
              Minifier
            </button>
          </div>
        </div>

        <textarea
          value={jsonText}
          onChange={(e) => setJsonText(e.target.value)}
          className="w-full flex-1 min-h-[300px] p-4 font-mono text-xs leading-relaxed bg-[#1e222b] text-emerald-200 resize-none outline-none focus:ring-1 focus:ring-emerald-500"
          spellCheck={false}
        />
      </div>

      {/* Live Tree / Status */}
      <div className="flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
        <div className="flex items-center justify-between px-4 py-2.5 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300">
          <span>Arborescence des Objets & Types</span>
          {isValid ? (
            <span className="flex items-center gap-1 text-emerald-800 dark:text-emerald-200 font-bold text-xs">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>JSON Valide</span>
            </span>
          ) : (
            <span className="flex items-center gap-1 text-rose-800 dark:text-rose-200 font-bold text-xs">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Erreur JSON</span>
            </span>
          )}
        </div>

        <div className="flex-1 p-5 overflow-y-auto">
          {errorMessage ? (
            <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs font-mono">
              <strong>Erreur de syntaxe JSON :</strong>
              <div className="mt-2 text-[11px]">{errorMessage}</div>
              <p className="mt-2 text-xs text-rose-800 dark:text-rose-200">
                Vérifiez les guillemets doubles obligatoires sur les clés et l'absence de virgules finales traînantes !
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="text-xs text-slate-500 font-mono">
                Visualisation interactive des types de données :
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs">
                <JsonTreeViewer data={parsedObj} />
              </div>
            </div>
          )}
        </div>
      </div>
      <StudioPipelineInspector language="json" code={jsonText}/>
    </div>
  );
}

// Simple recursive JSON tree viewer
function JsonTreeViewer({ data, name }: { data: unknown; name?: string }) {
  if (data === null) {
    return <div>{name && <span className="text-sky-800 dark:text-sky-200">{name}: </span>}<span className="text-slate-700 dark:text-slate-200">null</span></div>;
  }
  if (typeof data === 'boolean') {
    return <div>{name && <span className="text-sky-800 dark:text-sky-200">{name}: </span>}<span className="text-purple-800 dark:text-purple-200 font-bold">{String(data)}</span></div>;
  }
  if (typeof data === 'number') {
    return <div>{name && <span className="text-sky-800 dark:text-sky-200">{name}: </span>}<span className="text-amber-800 dark:text-amber-200 font-bold">{data}</span></div>;
  }
  if (typeof data === 'string') {
    return <div>{name && <span className="text-sky-800 dark:text-sky-200">{name}: </span>}<span className="text-emerald-800 dark:text-emerald-200">&quot;{data}&quot;</span></div>;
  }
  if (Array.isArray(data)) {
    return (
      <div className="pl-3 border-l border-slate-300 dark:border-slate-700 my-1">
        <div className="text-blue-800 dark:text-blue-200 font-semibold">{name ? `${name}: ` : ''}[Array {data.length}]</div>
        {data.map((item, idx) => (
          <JsonTreeViewer key={idx} data={item} name={`[${idx}]`} />
        ))}
      </div>
    );
  }
  if (typeof data === 'object') {
    return (
      <div className="pl-3 border-l border-slate-300 dark:border-slate-700 my-1">
        <div className="text-slate-700 dark:text-slate-200 font-semibold">{name ? `${name}: ` : ''}&#123;Object&#125;</div>
        {Object.entries(data as Record<string, unknown>).map(([key, val]) => (
          <JsonTreeViewer key={key} data={val} name={key} />
        ))}
      </div>
    );
  }
  return <div>{String(data)}</div>;
}

/* =========================================================================
   5. MARKDOWN & MATHS LIVE PREVIEWER
   ========================================================================= */

const INITIAL_MD = `# Fiche de Révision : Markdown & LaTeX

Markdown permet de structurer vos notes **sans lever les mains du clavier**.

## Pourquoi les étudiants l'adorent ?
- Écriture ultra-rapide et naturelle
- Lisible en texte brut dans n'importe quel éditeur
- Converti en un clic vers HTML ou PDF via **Pandoc**

> « La simplicité est la sophistication suprême. » — Léonard de Vinci

### Tableau Récapitulatif
| Format | Objectif | Extension |
| :--- | :--- | :---: |
| HTML | Web sémantique | .html |
| Markdown | Documentation rapide | .md |
| LaTeX | Rigueur scientifique | .tex |

### Formule Mathématique en TeX :
L'identité d'Euler : $e^{i\\pi} + 1 = 0$

L'intégrale de Gauss :
$$\\int_{-\\infty}^{+\\infty} e^{-x^2} \\, dx = \\sqrt{\\pi}$$

- [x] Maîtriser les titres # et ##
- [x] Formater en **gras** et *italique*
- [ ] Réussir le Devoir Surveillé (DS) avec mention !
`;

const MD_DEMOS = [{name: 'Fiche initiale', code: INITIAL_MD},
{name: "Cours synthétique", code: "# Introduction au XML\n\n## Notions\n- Racine\n- Élément\n- Attribut\n\n> Un arbre organise les données."},
{name: "Checklist d'étude", code: "# Révisions\n\n- [x] HTML sémantique\n- [x] XML bien formé\n- [ ] XPath\n- [ ] XSLT"},
{name: "Tableau comparatif", code: "# Comparatif\n\n| Format | Usage |\n| --- | --- |\n| XML | Documents |\n| JSON | APIs |\n| YAML | Configuration |"},
{name: "Mathématiques TeX", code: "# Formules\n\nL'identité : $a^2+b^2=c^2$.\n\n$\\frac{1}{2}+\\frac{1}{4}=\\frac{3}{4}$"}
];

function MarkdownSandbox() {
  const [content, setContent] = useState(INITIAL_MD);
  const previewRef = useRef<HTMLDivElement>(null);

  const renderMarkdown = (text: string) => {
    // Escaper le texte utilisateur avant les substitutions HTML (prévenir l'injection).
    let html = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    // LaTeX blocks: $$...$$
    html = html.replace(/\$\$([\s\S]*?)\$\$/g, (_, eq) => {
      try {
        return `<div class="my-4 text-center overflow-x-auto">${katex.renderToString(eq.trim(), { displayMode: true, throwOnError: false })}</div>`;
      } catch {
        return `<pre class="text-rose-500 font-mono text-xs">$$${eq}$$</pre>`;
      }
    });

    // LaTeX inline: $...$
    html = html.replace(/\$([^\$\n]+?)\$/g, (_, eq) => {
      try {
        return `<span class="inline-math">${katex.renderToString(eq.trim(), { displayMode: false, throwOnError: false })}</span>`;
      } catch {
        return `<code class="text-rose-500">$${eq}</code>`;
      }
    });

    // Headers
    html = html.replace(/^### (.*$)/gim, '<h3 class="text-lg font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2">$1</h3>');
    html = html.replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold text-purple-700 dark:text-purple-400 mt-6 mb-3 pb-1 border-b border-purple-200 dark:border-purple-900/50">$1</h2>');
    html = html.replace(/^# (.*$)/gim, '<h1 class="text-2xl font-extrabold text-slate-900 dark:text-white mt-2 mb-4">$1</h1>');

    // Bold, Italic, Strikethrough
    html = html.replace(/\*\*(.*?)\*\*/gim, '<strong class="font-bold text-purple-900 dark:text-purple-300">$1</strong>');
    html = html.replace(/\*(.*?)\*/gim, '<em class="italic">$1</em>');
    html = html.replace(/~~(.*?)~~/gim, '<del class="line-through text-slate-400">$1</del>');

    // Blockquotes
    html = html.replace(/^\> (.*$)/gim, '<blockquote class="border-l-4 border-purple-500 pl-4 py-1.5 my-3 bg-purple-50 dark:bg-purple-950/30 text-purple-950 dark:text-purple-200 italic rounded-r-lg">$1</blockquote>');

    // Checkboxes
    html = html.replace(/^- \[x\] (.*$)/gim, '<li class="flex items-center gap-2 text-slate-700 dark:text-slate-300 my-1"><span class="text-emerald-500 font-bold">✓</span> <span class="line-through text-slate-400">$1</span></li>');
    html = html.replace(/^- \[ \] (.*$)/gim, '<li class="flex items-center gap-2 text-slate-700 dark:text-slate-300 my-1"><span class="text-slate-400">☐</span> $1</li>');

    // Bullet lists
    html = html.replace(/^- (.*$)/gim, '<li class="list-disc ml-5 my-1 text-slate-700 dark:text-slate-300">$1</li>');

    // Tables
    const tableRegex = /\|(.+)\|\n\|[-:| ]+\|\n((?:\|.+\|\n?)+)/g;
    html = html.replace(tableRegex, (match, headerRow, bodyRows) => {
      const headers = headerRow.split('|').map((h: string) => h.trim()).filter((h: string) => h.length > 0);
      const rows = bodyRows.trim().split('\n').map((row: string) =>
        row.split('|').map((c: string) => c.trim()).filter((c: string) => c.length > 0)
      );

      return `
        <div class="overflow-x-auto my-4">
          <table class="min-w-full text-xs text-left border border-slate-300 dark:border-slate-700 rounded-lg overflow-hidden">
            <thead class="bg-purple-100 dark:bg-purple-950/50 text-purple-900 dark:text-purple-200 font-bold">
              <tr>${headers.map((h: string) => `<th class="p-2 border-b border-slate-300 dark:border-slate-700">${h}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${rows.map((r: string[]) => `
                <tr class="border-b border-slate-200 dark:border-slate-800 hover:bg-purple-50/50 dark:hover:bg-purple-950/20">
                  ${r.map((cell: string) => `<td class="p-2">${cell}</td>`).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    });

    return html;
  };

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const charCount = content.length;
  const readTime = Math.ceil(wordCount / 200);

  const insertSnippet = (snippet: string) => {
    setContent(prev => prev + '\n' + snippet);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Markdown Input */}
      <div className="flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
        {/* Formatting Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-1 p-2 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-xs">
          <div className="flex flex-wrap items-center gap-1">
            <button
              onClick={() => insertSnippet('## Nouveau Titre')}
              className="px-2 py-1 bg-white dark:bg-slate-700 rounded font-bold hover:bg-purple-100 text-purple-700 dark:text-purple-300 cursor-pointer"
            >
              H2
            </button>
            <button
              onClick={() => insertSnippet('**Texte en gras**')}
              className="px-2 py-1 bg-white dark:bg-slate-700 rounded font-bold hover:bg-purple-100 text-slate-800 dark:text-slate-200 cursor-pointer"
            >
              Gras
            </button>
            <button
              onClick={() => insertSnippet('*Texte en italique*')}
              className="px-2 py-1 bg-white dark:bg-slate-700 rounded italic hover:bg-purple-100 text-slate-800 dark:text-slate-200 cursor-pointer"
            >
              Italique
            </button>
            <button
              onClick={() => insertSnippet('> « Une citation inspirante »')}
              className="px-2 py-1 bg-white dark:bg-slate-700 rounded hover:bg-purple-100 text-slate-800 dark:text-slate-200 cursor-pointer"
            >
              Citation
            </button>
            <button
              onClick={() => insertSnippet('$e^{i\\pi} + 1 = 0$')}
              className="px-2 py-1 bg-white dark:bg-slate-700 rounded hover:bg-purple-100 text-pink-600 dark:text-pink-400 font-mono font-semibold cursor-pointer"
            >
              TeX $..$
            </button>
            <button
              onClick={() => insertSnippet('| Colonne 1 | Colonne 2 |\n| :--- | :--- |\n| Valeur A | Valeur B |')}
              className="px-2 py-1 bg-white dark:bg-slate-700 rounded hover:bg-purple-100 text-slate-800 dark:text-slate-200 cursor-pointer"
            >
              Tableau
            </button>
          </div>

          <div className="flex flex-wrap gap-2 items-center">
            <select aria-label="Charger un exemple Markdown" onChange={e=>setContent(MD_DEMOS[Number(e.target.value)].code)} className="text-xs border rounded bg-white dark:bg-slate-900 px-2 py-1">
              {MD_DEMOS.map((item,i)=><option key={i} value={i}>{item.name}</option>)}
            </select>
            <span className="text-[11px] text-slate-500 font-mono">{wordCount} mots &bull; {readTime} min</span>
          </div>
        </div>

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full flex-1 min-h-[320px] p-4 font-mono text-xs leading-relaxed bg-[#1e222b] text-slate-100 resize-none outline-none focus:ring-1 focus:ring-purple-500"
          placeholder="Rédigez votre document Markdown..."
          spellCheck={false}
        />
      </div>

      {/* Rendered View */}
      <div className="flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
        <div className="flex items-center justify-between px-4 py-2.5 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300">
          <div className="flex items-center gap-2">
            <FileCode className="w-4 h-4 text-purple-600" />
            <span>Rendu Formaté & Mathématiques (KaTeX)</span>
          </div>
          <span className="text-xs text-slate-600 dark:text-slate-300 font-mono">{charCount} caractères</span>
        </div>

        <div
          ref={previewRef}
          className="flex-1 p-6 overflow-y-auto max-h-[500px] text-sm bg-white dark:bg-slate-900 prose dark:prose-invert"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }}
        />
      </div>
      <StudioPipelineInspector language="markdown" code={content}/>
    </div>
  );
}

/* =========================================================================
   6. LATEX EQUATION LAB (KATEX LIVE EXPERIMENTATION)
   ========================================================================= */

const LATEX_PRESETS = [
  {
    name: 'Identité d\'Euler',
    code: 'e^{i\\pi} + 1 = 0'
  },
  {
    name: 'Équation Quadratique & Discriminant',
    code: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}'
  },
  {
    name: 'Intégrale de Gauss & Densité Normale',
    code: 'f(x) = \\frac{1}{\\sigma \\sqrt{2\\pi}} \\exp\\left( -\\frac{(x - \\mu)^2}{2\\sigma^2} \\right)'
  },
  {
    name: 'Produit Matriciel 2x2',
    code: '\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} ax + by \\\\ cx + dy \\end{pmatrix}'
  },
  {
    name: 'Série de Taylor & Somme Infinie',
    code: 'f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(a)}{n!} (x - a)^n'
  }
,
{name: "Dérivée d'une puissance", code: "\\frac{d}{dx}x^n = nx^{n-1}"},
{name: "Racines quadratiques", code: "x_{1,2}=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}"},
{name: "Déterminant 2x2", code: "\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}=ad-bc"},
{name: "Probabilités", code: "P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)}"}
];

function LatexLabSandbox() {
  const [latexCode, setLatexCode] = useState(LATEX_PRESETS[0].code);
  const [renderedHtml, setRenderedHtml] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const rendered = katex.renderToString(latexCode, {
        displayMode: true,
        throwOnError: true
      });
      setRenderedHtml(rendered);
      setError(null);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      }
    }
  }, [latexCode]);

  const insertSymbol = (sym: string) => {
    setLatexCode(prev => prev + ' ' + sym);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Palette of Mathematical Symbols */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm">
        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
          Palette de Symboles & Commandes Fréquentes
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {[
            { label: '\\frac{a}{b}', code: '\\frac{a}{b}' },
            { label: '\\sqrt{x}', code: '\\sqrt{x}' },
            { label: '\\int_{a}^{b}', code: '\\int_{a}^{b}' },
            { label: '\\sum_{i=1}^{n}', code: '\\sum_{i=1}^{n}' },
            { label: '\\lim_{x \\to 0}', code: '\\lim_{x \\to 0}' },
            { label: '\\alpha', code: '\\alpha' },
            { label: '\\beta', code: '\\beta' },
            { label: '\\pi', code: '\\pi' },
            { label: '\\theta', code: '\\theta' },
            { label: '\\infty', code: '\\infty' },
            { label: '\\le / \\ge', code: '\\le \\ge' },
            { label: '\\approx', code: '\\approx' },
            { label: '\\in', code: '\\in' },
            { label: '\\times', code: '\\times' },
            { label: '\\partial', code: '\\partial' },
          ].map((item, idx) => (
            <button
              key={idx}
              onClick={() => insertSymbol(item.code)}
              className="px-2.5 py-1 text-xs font-mono bg-pink-50 dark:bg-pink-950/40 text-pink-700 dark:text-pink-300 rounded-lg hover:bg-pink-100 dark:hover:bg-pink-900 border border-pink-200 dark:border-pink-800 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Editor */}
        <div className="flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
          <div className="flex items-center justify-between px-4 py-2.5 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-xs">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Code Source LaTeX / TeX</span>
            <select
              aria-label="Charger une formule mathématique type"
              onChange={(e) => setLatexCode(e.target.value)}
              className="text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md px-2 py-1 text-slate-700 dark:text-slate-300 cursor-pointer"
            >
              {LATEX_PRESETS.map((p, i) => (
                <option key={i} value={p.code}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <textarea
            value={latexCode}
            onChange={(e) => setLatexCode(e.target.value)}
            className="w-full flex-1 min-h-[300px] p-4 font-mono text-xs leading-relaxed bg-[#1e222b] text-pink-200 resize-none outline-none focus:ring-1 focus:ring-pink-500"
            placeholder="Saisissez vos équations LaTeX..."
            spellCheck={false}
          />
        </div>

        {/* Live Equation Render */}
        <div className="flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
          <div className="flex items-center justify-between px-4 py-2.5 bg-pink-50 dark:bg-pink-950/40 border-b border-pink-100 dark:border-pink-900 text-xs font-semibold text-pink-800 dark:text-pink-300">
            <span>Rendu Mathématique Vectoriel (KaTeX Engine)</span>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center p-8 bg-slate-50 dark:bg-slate-950/50 min-h-[300px] overflow-x-auto">
            {error ? (
              <div className="text-center p-4 text-rose-800 dark:text-rose-200 font-mono text-sm bg-rose-50 dark:bg-rose-950/30 rounded-xl border border-rose-200 dark:border-rose-900">
                <AlertTriangle className="w-5 h-5 mx-auto mb-2" />
                {error}
              </div>
            ) : (
              <div
                className="text-2xl text-slate-800 dark:text-slate-100 scale-125 transform transition-all"
                dangerouslySetInnerHTML={{ __html: renderedHtml }}
              />
            )}
          </div>
        </div>
      </div>
      <StudioPipelineInspector language="latex" code={latexCode}/>
    </div>
  );
}

/**
 * Conversion pédagogique XML → JSON : convention explicite et non bijective.
 * @attribut : attribut XML ; #text : contenu texte ; éléments répétés : tableaux.
 * Les valeurs XML restent des chaînes (pas de typage implicite et trompeur).
 */
function xmlToJson(node: Element): unknown {
  const result: Record<string, unknown> = {};
  for (const attribute of Array.from(node.attributes)) {
    result['@' + attribute.name] = attribute.value;
  }

  for (const child of Array.from(node.children)) {
    const name = child.nodeName;
    const value = xmlToJson(child);
    if (Object.prototype.hasOwnProperty.call(result, name)) {
      const previous = result[name];
      result[name] = Array.isArray(previous) ? [...previous, value] : [previous, value];
    } else {
      result[name] = value;
    }
  }

  const directText = Array.from(node.childNodes)
    .filter(child => child.nodeType === Node.TEXT_NODE || child.nodeType === Node.CDATA_SECTION_NODE)
    .map(child => child.nodeValue || '')
    .join('').trim();

  if (directText) {
    if (!Object.keys(result).length) return directText;
    result['#text'] = directText;
  }
  return Object.keys(result).length ? result : '';
}

function XmlTreeNode({ node, depth = 0 }: { node: Element; depth?: number }) {
  const [expanded, setExpanded] = useState(depth < 2);
  const children = Array.from(node.children);
  const directText = Array.from(node.childNodes)
    .filter(child => child.nodeType === Node.TEXT_NODE || child.nodeType === Node.CDATA_SECTION_NODE)
    .map(child => child.nodeValue || '').join('').trim();
  return <div className="font-mono text-xs leading-relaxed">
    <div className="flex items-start gap-1">
      {children.length > 0
        ? <button type="button" aria-expanded={expanded} aria-label={(expanded ? 'Réduire ' : 'Développer ') + node.tagName} onClick={() => setExpanded(!expanded)} className="w-5 shrink-0 rounded text-sky-700 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-slate-700">{expanded ? '▾' : '▸'}</button>
        : <span className="w-5 shrink-0 text-slate-400">·</span>}
      <div className="min-w-0 break-words">
        <span className="font-bold text-sky-700 dark:text-sky-300">&lt;{node.tagName}</span>
        {Array.from(node.attributes).map(attr => <span key={attr.name}> <span className="text-amber-700 dark:text-amber-300">{attr.name}</span>=<span className="text-emerald-700 dark:text-emerald-300">"{attr.value}"</span></span>)}
        <span className="font-bold text-sky-700 dark:text-sky-300">&gt;</span>
        {!children.length && directText && <span className="ml-1 text-slate-700 dark:text-slate-200">{directText}</span>}
        {children.length > 0 && !expanded && <span className="ml-2 text-slate-500">({children.length} élément(s))</span>}
      </div>
    </div>
    {expanded && children.length > 0 && <div className="ml-5 pl-3 border-l border-slate-200 dark:border-slate-700">
      {directText && <div className="pl-5 break-words text-slate-700 dark:text-slate-300">{directText}</div>}
      {children.map((child, index) => <XmlTreeNode key={index} node={child} depth={depth + 1} />)}
    </div>}
  </div>;
}
