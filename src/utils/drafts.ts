import {useEffect,useState} from 'react';
const prefix='structura-quality-v1:';
export function readDraft<T>(key:string,fallback:T):T {
  try{const raw=localStorage.getItem(prefix+key);if(raw===null)return fallback;const value=JSON.parse(raw);return (fallback===null || (typeof value===typeof fallback && (Array.isArray(fallback)===Array.isArray(value))))?value as T:fallback;}catch{return fallback;}
}
export function writeDraft<T>(key:string,value:T):void{try{localStorage.setItem(prefix+key,JSON.stringify(value));}catch{/* Local storage may be unavailable or full. */}}
export function useDraft<T>(key:string,fallback:T){
  const [value,setValue]=useState<T>(()=>readDraft(key,fallback));
  useEffect(()=>writeDraft(key,value),[key,value]);
  return [value,setValue] as const;
}
