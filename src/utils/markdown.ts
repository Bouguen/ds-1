import {marked} from 'marked';
import DOMPurify from 'dompurify';
import katex from 'katex';
export function renderMarkdown(source:string):string{
  const parsed=marked.parse(source.slice(0,150000),{async:false,gfm:true}) as string;
  const safe=DOMPurify.sanitize(parsed,{USE_PROFILES:{html:true}});
  const doc=new DOMParser().parseFromString(safe,'text/html');
  const walker=doc.createTreeWalker(doc.body,NodeFilter.SHOW_TEXT);
  const nodes:Text[]=[];
  while(walker.nextNode())nodes.push(walker.currentNode as Text);
  for(const node of nodes){
    if(node.parentElement?.closest('pre,code,script,style,textarea'))continue;
    const text=node.data,pattern=/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
    let match:RegExpExecArray|null,last=0;const fragment=doc.createDocumentFragment();
    while((match=pattern.exec(text))){
      fragment.append(doc.createTextNode(text.slice(last,match.index)));
      const span=doc.createElement('span');span.className='structura-math';
      try{span.innerHTML=katex.renderToString(match[1]??match[2],{displayMode:match[1]!==undefined,throwOnError:true,trust:false});}
      catch{span.textContent=match[0];}
      fragment.append(span);last=pattern.lastIndex;
    }
    if(last){fragment.append(doc.createTextNode(text.slice(last)));node.replaceWith(fragment);}
  }
  return DOMPurify.sanitize(doc.body.innerHTML);
}
