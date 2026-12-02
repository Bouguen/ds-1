import {TECHNOLOGY_ORDER,LANGUAGE_NAMES} from '../data/languageOrder';
import {useDraft} from '../utils/drafts';
import React, { useState } from 'react';
import { FLASHCARDS_DATA } from '../data/flashcardsData';
import {
  RotateCw,
  CheckCircle,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  Eye,
  Sparkles,
  BookMarked
} from 'lucide-react';

export const FlashcardsView: React.FC = () => {
  const [cards, setCards] = useState(FLASHCARDS_DATA);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [mastered, setMastered] = useDraft<string[]>('flashcards:mastered',[]);
  const masteredIds=new Set(mastered);
  const [filterLang, setFilterLang] = useState<string>('all');
  const [reviewOnly,setReviewOnly]=useState(false);

  const languageCards=cards.filter(c=>filterLang==='all'||c.languageId===filterLang);
  const filteredCards = languageCards.filter(c=>!reviewOnly||!masteredIds.has(c.id));

  const safeIndex=Math.min(currentIndex,Math.max(0,filteredCards.length-1));
  const activeCard = filteredCards[safeIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setShowHint(false);
    setCurrentIndex((safeIndex+1)%filteredCards.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setShowHint(false);
    setCurrentIndex((safeIndex-1+filteredCards.length)%filteredCards.length);
  };

  const toggleMastered = (id: string) => {
    if(reviewOnly){setIsFlipped(false);setShowHint(false);setCurrentIndex(safeIndex);}
    setMastered(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return [...next];
    });
  };

  const handleShuffle = () => {
    setIsFlipped(false);
    setShowHint(false);
    const shuffled=[...cards];for(let i=shuffled.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];}setCards(shuffled);
    setCurrentIndex(0);
  };

  if (!activeCard) {
    return (
      <div className="max-w-xl mx-auto py-12 text-center text-sm text-slate-500">
        Aucune carte disponible pour ce filtre. <button type="button" className="ml-2 underline text-sky-800 dark:text-sky-200" onClick={()=>{setFilterLang('all');setReviewOnly(false);setCurrentIndex(0);}}>Afficher toutes les cartes</button>
      </div>
    );
  }

  const isMastered = masteredIds.has(activeCard.id);

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
      {/* Header controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-slate-600 dark:text-slate-400">Filtrer par :</span>
          <select aria-label="Filtrer les flashcards par technologie"
            value={filterLang}
            onChange={(e) => {
              setFilterLang(e.target.value);
              setCurrentIndex(0);
              setIsFlipped(false);setShowHint(false);
            }}
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1 text-slate-700 dark:text-slate-200 font-medium cursor-pointer"
          >
            <option value="all">Tous les langages ({FLASHCARDS_DATA.length})</option>
            {TECHNOLOGY_ORDER.map(id=><option key={id} value={id}>{LANGUAGE_NAMES[id]} ({cards.filter(c=>c.languageId===id).length})</option>)}
          </select>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleShuffle}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            title="Mélanger l'ordre des cartes"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Mélanger</span>
          </button>
          <span className="font-mono text-slate-500 dark:text-slate-400">
            {safeIndex+1} / {filteredCards.length}
          </span>
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={reviewOnly} onChange={e=>{setReviewOnly(e.target.checked);setCurrentIndex(0);setIsFlipped(false);setShowHint(false);}}/> Ne réviser que les cartes non maîtrisées</label>
      {/* Progress pill */}
      <div className="flex items-center justify-between text-xs px-1 text-slate-500">
        <span className="flex items-center gap-1.5">
          <BookMarked className="w-3.5 h-3.5 text-indigo-500" />
          <span>Maîtrisées : {languageCards.filter(c=>masteredIds.has(c.id)).length} / {languageCards.length}</span>
        </span>
        <span className="text-[11px] text-slate-600 dark:text-slate-300">Cliquez sur la carte pour voir la réponse</span>
      </div>

      {/* Interactive Flip Card */}
      <div
        onClick={() => setIsFlipped(!isFlipped)}
        className="w-full min-h-[300px] sm:min-h-[320px] rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 p-8 shadow-md hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between relative group select-none"
      >
        {/* Card Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-mono">
              {activeCard.languageId.toUpperCase()}
            </span>
            <span className="text-sm text-slate-600 dark:text-slate-300 font-medium">
              &bull; {activeCard.category}
            </span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleMastered(activeCard.id);
            }}
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              isMastered
                ? 'text-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 dark:text-emerald-300'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
            aria-pressed={isMastered} aria-label={isMastered ? 'Retirer des cartes maîtrisées' : 'Marquer comme maîtrisée'} title={isMastered ? 'Marquée comme maîtrisée' : 'Marquer comme maîtrisée'}
          >
            <CheckCircle className="w-5 h-5" />
          </button>
        </div>

        {/* Card Body */}
        <div className="my-auto py-4 text-center">
          {!isFlipped ? (
            <div>
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest block mb-3">
                Question
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-relaxed">
                {activeCard.question}
              </h3>
            </div>
          ) : (
            <div className="text-left animate-fadeIn">
              <span className="text-[11px] font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-widest block mb-2">
                Réponse & Explication
              </span>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-sans">
                {activeCard.answer}
              </p>
              {activeCard.codeSnippet && (
                <div className="mt-3 p-3 rounded-xl bg-[#1e222b] text-pink-300 font-mono text-sm whitespace-pre-wrap break-words [overflow-wrap:anywhere] border border-slate-700">
                  {activeCard.codeSnippet}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Card Footer */}
        <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-300 pt-3 border-t border-slate-100 dark:border-slate-800">
          <button type="button" onClick={e=>{e.stopPropagation();setIsFlipped(v=>!v)}} className="flex items-center gap-1.5 rounded focus-visible:outline focus-visible:outline-2">
            <RotateCw className="w-3.5 h-3.5" />
            <span>{isFlipped ? 'Afficher la question' : 'Afficher la réponse'}</span>
          </button>

          {activeCard.hint && !isFlipped && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowHint(!showHint);
              }}
              className="text-xs text-indigo-700 dark:text-indigo-200 hover:underline flex items-center gap-1"
            >
              <HelpCircle className="w-3 h-3" />
              <span>{showHint ? activeCard.hint : 'Voir un indice'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Navigation arrows */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={handlePrev}
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer shadow-sm"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Précédente</span>
        </button>

        <button
          onClick={handleNext}
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-indigo-600 text-white font-semibold text-xs hover:bg-indigo-700 transition-colors cursor-pointer shadow-sm"
        >
          <span>Suivante</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
