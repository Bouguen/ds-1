import type {ActiveTab,LanguageId} from '../types';
import {CORE_LANGUAGE_ORDER,TECHNOLOGY_ORDER} from '../data/languageOrder';
const paths:Record<ActiveTab,string>={fiches:'cours',exemples:'exemples',sandboxes:'laboratoire',compare:'comparatifs',quiz:'quiz',flashcards:'flashcards',resources:'references',projects:'projets',bridges:'passerelles'};
export type Route={tab:ActiveTab;language:string};
export function readRoute(path=window.location.pathname):Route {
  const [section,language='all']=path.split('/').filter(Boolean);
  const tab=(Object.keys(paths) as ActiveTab[]).find(t=>paths[t]===section)||'fiches';
  const valid=TECHNOLOGY_ORDER.some(id=>id===language);
  return {tab,language:valid?language:'all'};
}
export function routePath(tab:ActiveTab,language='all'):string {
  const lang=TECHNOLOGY_ORDER.some(id=>id===language)?language:'all';
  if(tab==='fiches'&&lang==='all')return '/';
  return '/'+paths[tab]+(lang!=='all'&&['fiches','exemples','sandboxes','quiz','resources','bridges'].includes(tab)?'/'+lang:'');
}
export function isCoreLanguage(id:string):id is LanguageId{return CORE_LANGUAGE_ORDER.some(value=>value===id)}
