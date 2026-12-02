import {orderQuestions,questionSeries,questionSignature} from '../utils/quizSelection';
import {useDraft} from '../utils/drafts';
import {LANGUAGE_NAMES,TECHNOLOGY_ORDER} from '../data/languageOrder';
import React, { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data/quizData';
import confetti from 'canvas-confetti';
import {
  HelpCircle,
  CheckCircle2,
  XCircle,
  Award,
  RefreshCw,
  ArrowRight,
  Sparkles,
  BookOpen
} from 'lucide-react';

export const QuizView: React.FC<{onSwitchToFiches:()=>void;initialLanguage?:string}>=({onSwitchToFiches,initialLanguage='all'})=>{
  const [savedLanguage,setSavedLanguage]=useDraft('quiz:language','all');
  const [language,setLanguage]=React.useState(initialLanguage==='all'?savedLanguage:initialLanguage);
  const [difficulty,setDifficulty]=useDraft('quiz:difficulty','all');
  const [sessionSize,setSessionSize]=useDraft('quiz:sessionSize',20);
  const matching=QUIZ_QUESTIONS.filter(q=>(language==='all'||q.languageId===language)&&(difficulty==='all'||q.difficulty===difficulty));
  const [series,setSeries]=React.useState(0);
  const ordered=orderQuestions(matching,language==='all');
  const seriesCount=sessionSize===0?1:Math.max(1,Math.ceil(ordered.length/sessionSize));
  const currentSeries=Math.min(Math.max(0,series),seriesCount-1);
  const questions=questionSeries(ordered,sessionSize,currentSeries);
  const signature=questionSignature(questions);
  const cls='rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2';
  return <div><div className="max-w-3xl mx-auto px-4 pt-6 flex flex-wrap gap-3 text-sm"><label className="flex flex-col gap-1 font-semibold">Technologie<select className={cls} value={language} onChange={e=>{setLanguage(e.target.value);setSavedLanguage(e.target.value);setSeries(0);}}><option value="all">Toutes</option>{TECHNOLOGY_ORDER.filter(id=>QUIZ_QUESTIONS.some(q=>q.languageId===id)).map(id=><option key={id} value={id}>{LANGUAGE_NAMES[id]}</option>)}</select></label><label className="flex flex-col gap-1 font-semibold">Difficulté<select className={cls} value={difficulty} onChange={e=>{setDifficulty(e.target.value);setSeries(0);}}><option value="all">Toutes</option>{['Facile','Moyen','Difficile'].map(d=><option key={d}>{d}</option>)}</select></label><label className="flex flex-col gap-1 font-semibold">Longueur<select className={cls} value={sessionSize} onChange={e=>{setSessionSize(Number(e.target.value));setSeries(0);}}><option value={10}>10 questions</option><option value={20}>20 questions</option><option value={0}>Toutes les questions</option></select></label><label className="flex flex-col gap-1 font-semibold">Série<select className={cls} value={currentSeries} onChange={e=>setSeries(Number(e.target.value))}>{Array.from({length:seriesCount},(_,i)=><option key={i} value={i}>Série {i+1} / {seriesCount}</option>)}</select></label><span className="self-end pb-2">{questions.length} sur {matching.length} questions · progression locale</span></div>{questions.length?<QuizSession key={signature} sessionKey={'quiz-v3:'+signature} questions={questions} onSwitchToFiches={onSwitchToFiches}/>:<p className="max-w-3xl mx-auto p-6">Aucune question pour ce filtre.</p>}</div>;
};
const QuizSession:React.FC<{onSwitchToFiches:()=>void;questions:typeof QUIZ_QUESTIONS;sessionKey:string}>=({onSwitchToFiches,questions,sessionKey})=>{
  const [currentIdx, setCurrentIdx] = useDraft(sessionKey+':index',0);
  const [selectedOption, setSelectedOption] = useDraft<number|null>(sessionKey+':choice',null);
  const [isAnswered, setIsAnswered] = useDraft(sessionKey+':answered',false);
  const [score, setScore] = useDraft(sessionKey+':score',0);
  const [history, setHistory] = useDraft<{isCorrect:boolean;selected:number}[]>(sessionKey+':history',[]);
  const [isFinished, setIsFinished] = useDraft(sessionKey+':finished',false);

  const currentQ = questions[Math.min(currentIdx,questions.length-1)];

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);

    const isCorrect = idx === currentQ.correctIndex;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    setHistory(prev => [...prev, { isCorrect, selected: idx }]);
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
      // Trigger festive celebration
      try {
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch {
        // safe fallback
      }
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setHistory([]);
    setIsFinished(false);
  };

  const percentage = Math.round((score / questions.length) * 100);

  if (isFinished) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-xl text-center space-y-6">
          <div className="inline-flex p-4 rounded-3xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
            <Award className="w-12 h-12" />
          </div>

          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">
              Quiz DS Terminé !
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Félicitations pour votre entraînement sur les langages de structuration de contenus.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700">
            <div className="text-4xl font-extrabold text-indigo-600 dark:text-indigo-400">
              {score} / {questions.length}
            </div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mt-1">
              Note : {percentage}%
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-3 font-medium">
              {percentage >= 80
                ? 'Excellent résultat pour cette série. Poursuivez avec une autre série ou un exercice pratique.'
                : percentage >= 50
                ? '👍 Bon niveau général ! Relisez quelques fiches pour sécuriser les détails.'
                : '📚 Courage ! Revoyez les fiches détaillées et les pièges classiques.'}
            </p>
          </div>

          <details className="text-left border border-slate-300 dark:border-slate-700 rounded-xl p-4"><summary className="font-bold cursor-pointer">Notions à revoir ({history.filter(h=>!h.isCorrect).length})</summary>{history.map((h,i)=>!h.isCorrect&&questions[i]?<div key={questions[i].id} className="mt-3 text-sm border-t border-slate-200 dark:border-slate-700 pt-3"><strong>{questions[i].question}</strong><p>{questions[i].options[questions[i].correctIndex]}</p><p className="text-slate-600 dark:text-slate-300">{questions[i].explanation}</p></div>:null)}</details>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={handleRestart}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700 transition-colors shadow-sm cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Recommencer le Quiz</span>
            </button>
            <button
              onClick={onSwitchToFiches}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>Consulter les Fiches</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      {/* Progress & Header */}
      <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <span className="uppercase tracking-wider px-2.5 py-1 rounded-md bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 font-mono">
            Question {currentIdx + 1} sur {questions.length}
          </span>
          <span className="text-slate-400">&bull;</span>
          <span className="font-mono uppercase text-slate-600 dark:text-slate-300 font-bold">
            {currentQ.languageId.toUpperCase()}
          </span>
        </div>
        <div className="font-mono text-indigo-600 dark:text-indigo-400 font-bold">
          Score actuel : {score}
        </div>
      </div>

      {/* Progress Bar */}
      <div role="progressbar" aria-label="Progression du quiz" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={history.length} className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <div
          className="h-full bg-indigo-600 transition-all duration-300"
          style={{ width: `${(history.length / questions.length) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 block mb-1">
            Difficulté : {currentQ.difficulty}
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
            {currentQ.question}
          </h3>
        </div>

        {/* Optional Code Snippet */}
        {currentQ.codeSnippet && (
          <div className="p-3.5 rounded-xl bg-[#1e222b] text-slate-200 font-mono text-xs overflow-x-auto border border-slate-700">
            <pre>{currentQ.codeSnippet}</pre>
          </div>
        )}

        {/* Options */}
        <div className="space-y-3">
          {currentQ.options.map((option, idx) => {
            const isChosen = selectedOption === idx;
            const isCorrect = idx === currentQ.correctIndex;

            let cardStyle = 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400';
            if (isAnswered) {
              if (isCorrect) {
                cardStyle = 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100 ring-1 ring-emerald-500';
              } else if (isChosen && !isCorrect) {
                cardStyle = 'border-rose-500 bg-rose-50/70 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100 ring-1 ring-rose-500';
              } else {
                cardStyle = 'text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700';
              }
            }

            return (
              <button
                type="button"
                key={idx}
                aria-pressed={isChosen}
                disabled={isAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 text-sm font-medium ${cardStyle}`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono text-xs flex items-center justify-center font-bold shrink-0">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{option}</span>
                </div>

                {isAnswered && (
                  <div>
                    {isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                    {isChosen && !isCorrect && <XCircle className="w-5 h-5 text-rose-500" />}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Explanation Banner */}
        {isAnswered && (
          <div role="status" className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900 text-xs text-indigo-950 dark:text-indigo-200 space-y-1 animate-fadeIn">
            <span className="font-bold flex items-center gap-1.5 text-indigo-900 dark:text-indigo-100">
              <Sparkles className="w-4 h-4 text-indigo-500" />
              {selectedOption===currentQ.correctIndex?'Bonne réponse.':'Réponse incorrecte.'} Explication pédagogique :
            </span>
            <p className="leading-relaxed">{currentQ.explanation}</p>
          </div>
        )}

        {/* Next Question Button */}
        {isAnswered && (
          <div className="flex justify-end pt-2">
            <button
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-colors shadow-sm cursor-pointer"
            >
              <span>{currentIdx + 1 < questions.length ? 'Question Suivante' : 'Voir mon bilan final'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
