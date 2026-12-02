const NS='http://www.w3.org/1999/XSL/Transform';
export function transformXslt(xml:string,xsl:string):Promise<string>{
  return new Promise((resolve,reject)=>{
    try{
      if(xml.length+xsl.length>250000)throw Error('Limite de 250 000 caractères pour cet atelier local.');
      if(/<!DOCTYPE|<!ENTITY/i.test(xml+' '+xsl))throw Error('Les DTD et entités déclarées sont désactivées dans ce moteur XSLT local.');
      const parser=new DOMParser(),source=parser.parseFromString(xml,'application/xml'),style=parser.parseFromString(xsl,'application/xml');
      if(source.querySelector('parsererror')||style.querySelector('parsererror'))throw Error('XML ou feuille XSLT mal formé.');
      const root=style.documentElement;
      if(root.namespaceURI!==NS||!['stylesheet','transform'].includes(root.localName))throw Error('Une feuille XSLT complète est requise.');
      if(root.getAttribute('version')!=='1.0')throw Error('Cet atelier est limité aux exercices XSLT 1.0.');
      if(style.getElementsByTagNameNS(NS,'include').length||style.getElementsByTagNameNS(NS,'import').length||style.getElementsByTagNameNS(NS,'result-document').length||Array.from(style.getElementsByTagName('*')).some(el=>el.hasAttribute('extension-element-prefixes')||Array.from(el.attributes).some(a=>/\b(?:document|doc|collection|unparsed-text|json-doc)\s*\(/i.test(a.value))))throw Error('Les documents externes et extensions sont désactivés dans cet atelier.');
      const worker=new Worker(new URL('./xslt.worker.ts',import.meta.url),{type:'module'});
      const finish=(error?:string,output?:string)=>{clearTimeout(timer);worker.terminate();if(error)reject(Error(error));else resolve(output??'');};
      const timer=window.setTimeout(()=>finish('Transformation interrompue : délai maximal de 8 secondes.'),8000);
      worker.onmessage=({data})=>finish(data.error,data.output);
      worker.onerror=()=>finish('Le moteur XSLT local n’a pas pu démarrer.');
      worker.postMessage({xml,xsl});
    }catch(e){reject(e);}
  });
}
