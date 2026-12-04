const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const base='http://127.0.0.1:4173';
  await page.goto(base+'/',{waitUntil:'networkidle'});
  const size=page.getByRole('combobox',{name:'Taille du texte'});
  const paragraph=page.locator('#html p').first();
  const initial=await paragraph.evaluate(el=>parseFloat(getComputedStyle(el).fontSize));
  assert(initial>=14,'Texte mobile lisible');
  for (const value of ['90','80']) {
    await size.selectOption(value);
    const reduced=await paragraph.evaluate(el=>parseFloat(getComputedStyle(el).fontSize));
    assert(Math.abs(reduced-initial*Number(value)/100)<0.5,'Réduction effective '+value+' % : '+initial+' -> '+reduced);
    await page.reload({waitUntil:'networkidle'});
    assert.equal(await size.inputValue(),value,'Préférence de réduction mémorisée');
  }
  await size.selectOption('100');
  const restored=await paragraph.evaluate(el=>parseFloat(getComputedStyle(el).fontSize));
  assert(Math.abs(restored-initial)<0.5,'Retour à la taille normale');
  await size.selectOption('150');
  const increased=await paragraph.evaluate(el=>parseFloat(getComputedStyle(el).fontSize));
  assert(increased>=initial*1.4,'Agrandissement effectif : '+initial+' -> '+increased);
  await page.reload({waitUntil:'networkidle'});
  assert.equal(await size.inputValue(),'150','Préférence mémorisée');
  for(const width of [390,320]){
   await page.setViewportSize({width,height:844});
   for(const value of ['80','90','100','150','200']){
    await size.selectOption(value);
    for(const route of ['/','/exemples/xml','/laboratoire/html','/quiz/css','/flashcards','/passerelles','/comparatifs']){
     await page.goto(base+route,{waitUntil:'networkidle'});
     assert.equal(await size.inputValue(),value);
     const result=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth}));
     assert(result.scroll<=result.viewport+2,route+' '+width+'px '+value+'% : '+JSON.stringify(result));
     if(route==='/laboratoire/html'){
       const nav=page.getByRole('navigation',{name:'Choisir une technologie'});
       const tabs=await nav.locator('button').evaluateAll(buttons=>buttons.map(button=>{
         const span=button.querySelector('span'),style=getComputedStyle(span);
         const range=document.createRange();range.selectNodeContents(span);
         return {label:span.textContent,lines:range.getClientRects().length,whiteSpace:style.whiteSpace,width:button.getBoundingClientRect().width,scroll:button.scrollWidth,client:button.clientWidth};
       }));
       assert.deepEqual(tabs.map(t=>t.label),['HTML','CSS','XML','Markdown','LaTeX','JSON','YAML','XHTML','DTD','Entités','XPath','XSLT']);
       assert(tabs.every(t=>t.lines===1&&t.whiteSpace==='nowrap'&&t.scroll<=t.client+2),'Onglets non comprimés '+width+'px '+value+'% : '+JSON.stringify(tabs));
     }
    }
   }
  }
  await page.goto(base+'/',{waitUntil:'networkidle'});
  await page.getByRole('button',{name:'Déployer le menu'}).click();
  const result=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth}));
  assert(result.scroll<=result.viewport+2,'Menu mobile à 200 % : '+JSON.stringify(result));
  await page.screenshot({path:'preview-reading-mobile.png'});
  console.log('PASS : taille, persistance et reflow mobile');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
