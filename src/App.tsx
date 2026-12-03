import {normalizeReadingSize} from './utils/readingSize';
import {readRoute,routePath,isCoreLanguage} from './utils/routes';
import type {LabTechnology} from './components/GuidedPractice';
import {writeDraft} from './utils/drafts';
import React, { useState, useEffect } from 'react';
import { ActiveTab, LanguageId } from './types';
import { LANGUAGES_DATA } from './data/languagesData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LanguageCard } from './components/LanguageCard';
import { ExamplesLibrary } from './components/ExamplesLibrary';
import { SandboxesView } from './components/SandboxesView';
import { ComparisonView } from './components/ComparisonView';
import { QuizView } from './components/QuizView';
import { FlashcardsView } from './components/FlashcardsView';
import { PrintSheetModal } from './components/PrintSheetModal';
import { HomeLearningHub } from './components/HomeLearningHub';
import { ResourcesDirectory } from './components/ResourcesDirectory';
import { TransversalProjectsView } from './components/TransversalProjectsView';
import {
  Filter,
  BookOpen,
  ArrowRight
} from 'lucide-react';

export default function App() {
  const [route,setRoute]=useState(readRoute);
  const activeTab=route.tab;
  const navigate=(tab:ActiveTab,language='all',replace=false)=>{
    const path=routePath(tab,language);
    if(window.location.pathname!==path)window.history[replace?'replaceState':'pushState'](null,'',path);
    setRoute(readRoute(path));
  };
  const setActiveTab=(tab:ActiveTab)=>navigate(tab);
  useEffect(()=>{const onPop=()=>setRoute(readRoute());window.addEventListener('popstate',onPop);return()=>window.removeEventListener('popstate',onPop);},[]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isDark, setIsDark] = useState(() => {
    try {
      const saved = localStorage.getItem('ds-theme');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return true;
    } catch {
      return true;
    }
  });
  const [readingSize,setReadingSize]=useState(()=>{
    try {return normalizeReadingSize(localStorage.getItem('ds-reading-size'));}catch{return 100;}
  });
  React.useLayoutEffect(()=>{
    document.documentElement.dataset.readingSize=String(readingSize);
    document.documentElement.style.setProperty('--ds-reading-scale',String(readingSize/100));
    try{localStorage.setItem('ds-reading-size',String(readingSize));}catch{/* Preference remains available during session. */}
  },[readingSize]);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const sandboxInitialLang:LabTechnology=route.tab==='sandboxes'&&route.language!=='all'?route.language as LabTechnology:'html';
  const resourceLanguage=route.language;
  const setSandboxInitialLang=(id:LabTechnology)=>navigate('sandboxes',id);
  const [coursePathRequest, setCoursePathRequest] = useState<{id: LanguageId; sequence: number} | null>(null);

  // Dark mode effect
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
    try { localStorage.setItem('ds-theme', isDark ? 'dark' : 'light'); } catch { /* Mode privé : le thème continue à fonctionner sans stockage. */ }
  }, [isDark]);

  const handleGoHome = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setActiveTab('fiches');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cibler précisément le titre : scrollIntoView peut également déplacer un
  // conteneur intermédiaire (overflow-hidden sur les cartes), ce qui laisse parfois
  // le titre sous le bandeau sticky et le paragraphe seul visible.
  const handleSelectLanguage = (id: LanguageId) => {
    setSearchQuery('');
    setSelectedCategory('all');
    navigate('fiches',id);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const heading = document.getElementById('course-title-' + id);
      if (!heading) return;
      const header = document.querySelector('header.sticky');
      const headerBottom = header&&getComputedStyle(header).position==='sticky'?Math.max(0,header.getBoundingClientRect().bottom):0;
      const headingTop = heading.getBoundingClientRect().top;
      const target = Math.max(0, window.scrollY + headingTop - headerBottom - 20);

      // Le défilement explicite de la fenêtre évite le scroll imbriqué des cartes
      // et toute animation qui pourrait faire repartir la page après le clic.
      window.scrollTo({ top: target, behavior: 'instant' });
      heading.focus({ preventScroll: true });
    }));
  };

  const handleOpenCoursePath = (id: string) => {
    const languageId = id as LanguageId;
    setCoursePathRequest(previous=>({id:languageId,sequence:(previous?.sequence ?? 0)+1}));
    handleSelectLanguage(languageId);
  };

  // Open sandbox for a specific language
  const handleOpenSandbox = (langId: string,code?:string) => {
    if(code!==undefined&&langId!=='yaml'){
      const key=langId==='html'?'studio:html:html':langId==='css'?'studio:css:css':'studio:'+langId;
      writeDraft(key,code);
    }
    navigate('sandboxes',langId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenResources = (languageId: string) => {
    navigate('resources',languageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(()=>{
    if(route.tab!=='fiches'||!isCoreLanguage(route.language))return;
    setSearchQuery('');setSelectedCategory('all');
    const frame=requestAnimationFrame(()=>requestAnimationFrame(()=>{
      const heading=document.getElementById('course-title-'+route.language);
      if(heading){heading.scrollIntoView({block:'start',behavior:'instant'});heading.focus({preventScroll:true});}
    }));
    return()=>cancelAnimationFrame(frame);
  },[route.tab,route.language]);

  // Filter languages
  const filteredLanguages = LANGUAGES_DATA.filter((lang) => {
    const matchesSearch =
      searchQuery === '' ||
      lang.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lang.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lang.creator.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lang.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lang.keyConcepts.some((c) =>
        c.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.definition.toLowerCase().includes(searchQuery.toLowerCase())
      );

    const matchesCategory =
      selectedCategory === 'all' || lang.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const categories = [
    { id: 'all', label: 'Tous les langages' },
    { id: 'Web & Balisage', label: '🌐 Web & HTML' },
    { id: 'Style', label: '🎨 Style & Mise en page (CSS)' },
    { id: 'Données & APIs', label: '📦 Données (XML / JSON / YAML)' },
    { id: 'Documentation', label: '📝 Documentation (Markdown)' },
    { id: 'Sciences & Typographie', label: '🔢 Mathématiques (LaTeX)' }
  ];

  return (
    <div className="structura-app min-h-screen flex flex-col min-w-0 bg-[#f1f3f5] dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-white focus:text-slate-900 focus:p-3 focus:rounded-lg">Aller au contenu principal</a>
      {/* Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={(tab) => { if (tab === 'fiches') handleGoHome(); else {setActiveTab(tab);window.scrollTo({top:0,behavior:'instant'});} }}
        onGoHome={handleGoHome}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        readingSize={readingSize}
        setReadingSize={setReadingSize}
        isDark={isDark}
        setIsDark={setIsDark}
        onOpenPrintModal={() => setIsPrintModalOpen(true)}
        onSelectLanguage={handleSelectLanguage}
        activeSandboxLang={sandboxInitialLang}
        onSelectSandboxLanguage={(id) => setSandboxInitialLang(id)}
      />

      {/* Main Content Area */}
      <main id="main-content" tabIndex={-1} className="flex-1 min-w-0">
        {/* Tab 1: FICHES DE COURS */}
        {activeTab === 'fiches' && (
          <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
            <HomeLearningHub
              onNavigate={setActiveTab}
              onOpenLab={handleOpenSandbox}
              onPrint={() => setIsPrintModalOpen(true)}
              onOpenCoursePath={handleOpenCoursePath}
            />

            <section id="catalogue-cours" className="space-y-3 scroll-mt-48" aria-labelledby="catalogue-cours-title">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <BookOpen className="h-5 w-5 text-sky-700 dark:text-sky-300" aria-hidden="true"/>
                    <h2 id="catalogue-cours-title" className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">Explorer les fiches de cours</h2>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300">Sept fiches en pleine largeur : choisissez un langage dans le menu ou parcourez les cours à votre rythme.</p>
                </div>
                <button type="button" onClick={() => setActiveTab('exemples')} className="inline-flex items-center gap-2 rounded-xl bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-800 px-4 py-2.5 font-bold text-sm text-sky-800 dark:text-sky-200 hover:bg-sky-100 dark:hover:bg-sky-900">
                  Bibliothèque d’exemples <ArrowRight className="w-4 h-4" aria-hidden="true"/>
                </button>
              </div>
            </section>

            {/* Filter Pills */}
            <div className="structura-category-filters flex flex-wrap items-center gap-2 pb-2">
              <Filter className="w-4 h-4 text-slate-400 shrink-0 ml-1 mr-1" />
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold text-left break-words transition-all cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm'
                      : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Language Cards Grid */}
            {filteredLanguages.length > 0 ? (
              <div className="grid grid-cols-1 gap-8 min-w-0">
                {filteredLanguages.map((language) => (
                  <LanguageCard
                    key={language.id}
                    language={language}
                    onOpenSandbox={handleOpenSandbox}
                    onOpenResources={handleOpenResources}
                    openPathRequest={coursePathRequest?.id===language.id?coursePathRequest.sequence:0}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8">
                <p className="text-slate-500 text-sm">
                  Aucun langage ou concept ne correspond à « {searchQuery} ».
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="mt-3 px-4 py-1.5 rounded-xl bg-sky-700 text-white text-xs font-semibold cursor-pointer"
                >
                  Réinitialiser les filtres
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'exemples' && <ExamplesLibrary initialLanguage={route.language} onLanguageChange={id=>navigate('exemples',id,true)} />}

        {activeTab === 'projects' && <TransversalProjectsView />}

        {activeTab === 'bridges' && <ResourcesDirectory key="bridges" initialDisplay="bridges" initialLanguage={resourceLanguage} onOpenLab={handleOpenSandbox} onOpenCourse={handleSelectLanguage} />}
        {activeTab === 'resources' && <ResourcesDirectory key="resources" initialLanguage={resourceLanguage} onOpenLab={handleOpenSandbox} onOpenCourse={handleSelectLanguage} />}

        {/* Tab 2: BACS À SABLE INTERACTIFS */}
        {activeTab === 'sandboxes' && (
          <SandboxesView
            initialLanguage={sandboxInitialLang}
            onLanguageChange={(id) => setSandboxInitialLang(id)}
          />
        )}

        {/* Tab 3: COMPARATIFS & MATRICE */}
        {activeTab === 'compare' && <ComparisonView />}

        {/* Tab 4: QUIZ DS */}
        {activeTab === 'quiz' && (
          <QuizView key={route.language} initialLanguage={route.language} onSwitchToFiches={() => setActiveTab('fiches')} />
        )}

        {/* Tab 5: FLASHCARDS */}
        {activeTab === 'flashcards' && <FlashcardsView />}
      </main>

      {/* Footer */}
      <Footer onSelectLanguage={handleSelectLanguage} setActiveTab={setActiveTab} />

      {/* Print Sheet Modal */}
      <PrintSheetModal
        isOpen={isPrintModalOpen}
        onClose={() => setIsPrintModalOpen(false)}
      />
    </div>
  );
}
