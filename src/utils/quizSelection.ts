import type { QuizQuestion } from '../types';
import { TECHNOLOGY_ORDER } from '../data/languageOrder';
// Interleave technologies, then split into stable, disjoint series. All questions remain reachable.
export function orderQuestions(input:QuizQuestion[],mixed:boolean):QuizQuestion[]{
  if(!mixed)return [...input];
  const groups=TECHNOLOGY_ORDER.map(id=>input.filter(q=>q.languageId===id));
  const ordered:QuizQuestion[]=[];
  for(let i=0;i<Math.max(0,...groups.map(g=>g.length));i++){
    for(const group of groups)if(group[i])ordered.push(group[i]);
  }
  return ordered;
}
export function questionSeries(input:QuizQuestion[],size:number,index:number):QuizQuestion[]{
  if(size===0)return input;
  const count=Math.max(1,Math.ceil(input.length/size));
  const safe=Math.min(Math.max(0,index),count-1);
  return input.slice(safe*size,(safe+1)*size);
}
export function questionSignature(input:QuizQuestion[]):string{
  let hash=2166136261;
  for(const q of input)for(const char of q.id+JSON.stringify(q.options)+q.correctIndex){hash=Math.imul(hash^char.charCodeAt(0),16777619);}
  return (hash>>>0).toString(36);
}
