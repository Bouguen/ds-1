import { Xslt, XmlParser } from 'xslt-processor';
const scope = self as unknown as {onmessage:(event:MessageEvent<{xml:string;xsl:string}>)=>void;postMessage:(data:unknown)=>void};
scope.onmessage=async ({data})=>{
  try {
    const parser=new XmlParser();
    const engine=new Xslt();
    const output=await engine.xsltProcess(parser.xmlParse(data.xml),parser.xmlParse(data.xsl));
    if(typeof output!=='string'||output.length>2000000)throw Error('Résultat trop volumineux ou non textuel.');
    scope.postMessage({output});
  } catch(error) {scope.postMessage({error:error instanceof Error?error.message:String(error)});}
};
