const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');

(async () => {
  const browser = await chromium.launch({headless:true});
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    await page.emulateMedia({colorScheme:'light'});
    await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
    assert(await page.locator('html').evaluate(el=>el.classList.contains('dark')), 'Le thème sombre doit être le thème initial, même avec un système clair');
    await page.getByRole('button', {name:'Basculer le thème'}).click();
    assert(await page.locator('html').evaluate(el=>!el.classList.contains('dark')), 'Le mode clair doit rester accessible');
    await page.reload({waitUntil:'networkidle'});
    assert(await page.locator('html').evaluate(el=>!el.classList.contains('dark')), 'La préférence claire doit être conservée après rechargement');

    // Accessibility regression: actual text/background pairs, both themes.
    const courses=page.locator('article.structura-course');
    assert.equal(await courses.count(),7,'Les sept fiches sont présentes');
    const boxes=await courses.evaluateAll(els=>els.map(e=>({x:e.getBoundingClientRect().x,width:e.getBoundingClientRect().width,y:e.getBoundingClientRect().y,height:e.getBoundingClientRect().height})));
    assert(boxes.every(b=>Math.abs(b.x-boxes[0].x)<2 && Math.abs(b.width-boxes[0].width)<2),'Chaque langage occupe une colonne entière');
    assert(boxes.every((b,i)=>i===0||b.y>=boxes[i-1].y+boxes[i-1].height),'Les fiches sont empilées sans chevauchement');
    await page.locator('#html').getByRole('button',{name:/Pièges à Éviter/}).click();
    const initialDark=await page.locator('html').evaluate(el=>el.classList.contains('dark'));
    for(const dark of [false,true]) {
      await page.locator('html').evaluate((el,d)=>el.classList.toggle('dark',d),dark);
      const ratios=await page.locator('#html .structura-example-bad, #html .structura-example-good').evaluateAll(els=>{
        const lum=c=>{const v=c.match(/[0-9.]+/g).slice(0,3).map(n=>Number(n)/255).map(n=>n<=0.04045?n/12.92:Math.pow((n+0.055)/1.055,2.4));return 0.2126*v[0]+0.7152*v[1]+0.0722*v[2]};
        return els.flatMap(el=>[el,...el.querySelectorAll('code,span')].map(child=>{const a=lum(getComputedStyle(child).color),b=lum(getComputedStyle(el).backgroundColor);return (Math.max(a,b)+0.05)/(Math.min(a,b)+0.05)}));
      });
      assert(ratios.length>=4&&ratios.every(r=>r>=4.5),'Contraste des exemples >=4,5:1 en mode '+(dark?'sombre':'clair')+' : '+ratios);
    }
    await page.locator('html').evaluate((el,d)=>el.classList.toggle('dark',d),initialDark);
    await page.locator('#html').getByRole('button',{name:'Fiche & Code'}).click();
    // Passerelles : les liens sont contextualisés et ne quittent pas le portail.
    const courseBridges=page.locator('#html [data-testid="learning-bridges"]').first();
    await courseBridges.locator('summary').click();
    assert(await courseBridges.locator('a[target="_blank"][rel="noopener noreferrer"]').count()>0,'Liens externes contextualisés');
    await courseBridges.locator('summary').click();
    // Seven progressive learning paths are reachable directly from the homepage.
    assert.equal(await page.getByRole('button', {name:/Ouvrir le parcours de maîtrise/}).count(),7,'Sept parcours de maîtrise doivent être disponibles');
    await page.getByRole('button', {name:'Ouvrir le parcours de maîtrise HTML'}).click();
    await page.getByRole('heading', {name:'Parcours de maîtrise · HTML'}).waitFor();
    assert.equal(await page.getByRole('button', {name:/Débutant.*Construire une page sémantique/}).count(),1);
    assert(await page.getByRole('button', {name:'Vérifier ma réponse'}).isDisabled(),'La vérification ne doit pas accepter une réponse vide');
    await page.getByRole('radio', {name:'<article>',exact:true}).check();
    await page.getByRole('button', {name:'Vérifier ma réponse'}).click();
    await page.getByText('Bonne réponse.').waitFor();
    await page.getByRole('button', {name:'Marquer cette mission réalisée'}).click();
    await page.getByText('1/8 étapes déclarées réalisées').waitFor();
    await page.getByRole('button', {name:/Intermédiaire.*Concevoir un formulaire accessible/}).click();
    await page.getByRole('heading', {name:'Concevoir un formulaire accessible'}).waitFor();
    await page.locator('#html').getByRole('button', {name:'Parcours de maîtrise (8)', exact:true}).click();
    await page.getByRole('button', {name:'Fiche & Code'}).first().click();
    const conceptsToggle = page.getByRole('button', {name:/Concepts Clés/}).first();
    await conceptsToggle.click();
    assert.equal(await conceptsToggle.getAttribute('aria-expanded'),'false','Le panneau de concepts est accessible au clavier');
    await page.reload({waitUntil:'networkidle'});
    await page.getByRole('button', {name:'Ouvrir le parcours de maîtrise HTML'}).click();
    await page.getByText('1/8 étapes déclarées réalisées').waitFor();

    await page.getByRole('button', { name: '389 exemples' }).click();
    await page.getByRole('heading', { name: "Bibliothèque d'exemples" }).waitFor();
    await page.getByText('389 exemples trouvés').waitFor();
    const language = page.getByRole('combobox', { name: 'Langage' });
    await language.selectOption('xpath');
    await page.getByText('33 exemples trouvés').waitFor();
    await page.getByRole('button', { name: 'Cas pratiques contextualisés' }).click();
    await page.getByText('3 exemples trouvés').waitFor();
    await page.getByRole('button', { name: 'Tout explorer' }).click();
    await page.getByRole('searchbox', { name: 'Rechercher', exact: true }).fill('Commence par');
    await page.getByText('1 exemple trouvé').waitFor();
    await page.getByRole('heading', { name: 'Commence par' }).waitFor();
    await page.getByRole('searchbox', { name: 'Rechercher', exact: true }).fill('');
    await language.selectOption('html');
    await page.getByRole('button', { name: /Document minimal/ }).first().click();
    await page.getByTestId('example-code-panel').getByText(/<html lang=/).waitFor();
    assert((await page.getByTestId('example-code-panel').locator('tr').count()) >= 4, 'Le code HTML doit être indenté sur plusieurs lignes');
    await page.getByTestId('example-render-panel').locator('iframe').waitFor();
    await page.getByRole('button', { name: 'Modifier le code' }).click();
    await page.getByRole('textbox', { name: "Modifier le code de l’exemple" }).fill('<h1>Le rendu réagit</h1>');
    await page.getByTestId('example-render-panel').locator('iframe').contentFrame().getByRole('heading', { name: 'Le rendu réagit' }).waitFor();
    await page.getByRole('button', { name: 'Terminer l’édition' }).click();
    await language.selectOption('json');
    await page.getByRole('button', { name: 'Objet simple' }).first().click();
    assert((await page.getByTestId('example-code-panel').locator('tr').count()) >= 3, 'Le code JSON doit être présenté sur plusieurs lignes');
    await language.selectOption('css');
    assert((await page.getByTestId('example-code-panel').locator('tr').count()) >= 3, 'Les règles CSS doivent être présentées sur plusieurs lignes');
    await language.selectOption('xml');
    assert((await page.getByTestId('example-code-panel').locator('tr').count()) >= 3, 'Le code XML doit être hiérarchisé');
    await language.selectOption('entities');
    await page.getByRole('button', { name: /HTML : les entités/ }).first().click();
    await page.getByTestId('intermediate-stage').getByText('élève', {exact:true}).waitFor();
    await page.getByTestId('browser-stage').locator('iframe').contentFrame().getByText('élève', {exact:true}).waitFor();
    await page.getByRole('button', { name: /Boutique : entité interne/ }).first().click();
    assert((await page.getByTestId('example-code-panel').locator('tr').count()) >= 5,'La DTD interne et les entités doivent être indentées');
    await language.selectOption('all');
    await page.getByText('389 exemples trouvés').waitFor();
    await page.setViewportSize({width:390,height:844});
    assert(await page.getByTestId('example-workspace').isVisible(), 'La fiche exemples doit rester accessible sur mobile');
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 2), 'Pas de débordement mobile sur les exemples');
    await page.setViewportSize({width:1280,height:900});
    await page.getByRole('button', { name: 'Code seul' }).click();
    assert.equal(await page.getByTestId('example-render-panel').count(),0,'Code seul masque le rendu');
    await page.getByRole('button', { name: 'Résultat seul' }).click();
    assert.equal(await page.getByTestId('example-code-panel').count(),0,'Résultat seul masque le code');
    await page.getByRole('button', { name: 'Côte à côte' }).click();
    await page.getByText('Explications complémentaires et origine').click();
    await page.getByText('Comment lire le code, étape par étape').waitFor();
    await page.getByRole('button', { name: 'Mini-projets' }).click();
    await page.getByRole('heading', { name: 'Mini-projets transversaux' }).waitFor();
    await page.getByRole('button', { name: 'Exécuter le projet' }).click();
    await page.getByText(/2 événement/).waitFor();
    await page.getByRole('button', { name: /Catalogue documentaire de bout en bout/ }).click();
    await page.getByRole('button', { name: 'Exécuter le projet' }).click();
    await page.getByText(/XML analysé, XPath 1.0 exécuté/).waitFor();
    await page.getByRole('heading', { name: 'Résultat de la requête XPath' }).waitFor();
    await page.getByRole('button', { name: 'Marquer l’étape terminée' }).click();
    await page.getByText('1/3 étapes déclarées terminées').waitFor();
    await page.getByRole('button', { name: 'Fiches de Cours' }).click();
    // The second row stays visible without horizontal scrolling on desktop.
    const mainNav = page.getByRole('navigation', { name: 'Navigation principale' });
    const secondaryNav = page.getByRole('navigation', { name: 'Navigation secondaire' });
    for(const title of ['Références & outils','Quiz DS','Flashcards']){
      assert.equal(await mainNav.getByRole('button', {name:title,exact:true}).count(),0,'Les utilitaires doivent quitter la première ligne');
      assert(await secondaryNav.getByRole('button', {name:title,exact:true}).isVisible(),title+' visible sur la seconde ligne');
    }
    assert.equal(await secondaryNav.getByText('Accès fiches :').count(),0,'Le libellé redondant doit être supprimé');
    assert(await mainNav.evaluate(el=>el.scrollWidth<=el.clientWidth+2),'La navigation principale ne doit pas défiler horizontalement');
    await page.getByRole('button', { name: 'Accéder au titre de la fiche XML' }).click();
    const xmlHeading=page.locator('#course-title-xml');
    await xmlHeading.waitFor();
    await page.waitForFunction(()=>{
      const title=document.querySelector('#course-title-xml');
      const header=document.querySelector('header.sticky');
      if(!title||!header)return false;
      const y=title.getBoundingClientRect().top;
      return y>=header.getBoundingClientRect().bottom-4 && y<=header.getBoundingClientRect().bottom+60;
    },null,{timeout:8000});
    assert(await xmlHeading.evaluate(el=>el===document.activeElement),'Le titre doit recevoir le focus pour les lecteurs d’écran');
    // Reproduce the reported issue for ALL course links: the heading must be fully visible,
    // directly below the sticky header, rather than the paragraph below the heading.
    for(const lang of ['HTML','CSS','XML','Markdown','LaTeX','JSON','YAML']){
      await page.getByRole('button', { name: 'Accéder au titre de la fiche '+lang }).click();
      const id=lang.toLowerCase();
      await page.waitForFunction((language)=>{
        const h=document.getElementById('course-title-'+language);
        const nav=document.querySelector('header.sticky');
        if(!h||!nav)return false;
        const y=h.getBoundingClientRect().top;
        const bottom=nav.getBoundingClientRect().bottom;
        return y>=bottom+3 && y<=bottom+85;
      },id,{timeout:8000});
      const visibility=await page.locator('#course-title-'+id).evaluate(el=>{
        const r=el.getBoundingClientRect();
        const header=document.querySelector('header.sticky')?.getBoundingClientRect();
        return {top:r.top,bottom:r.bottom,headerBottom:header?.bottom||0};
      });
      assert(visibility.top>visibility.headerBottom,'Le titre '+lang+' ne doit pas être caché sous le menu');
    }
    await page.getByRole('button', { name: 'Retour à l’accueil — Langages de structuration de contenus' }).click();
    await page.getByRole('heading', { name: 'Du document éditorial à l’échange de données' }).waitFor();
    await page.waitForFunction(()=>scrollY<20,null,{timeout:8000});
    await mainNav.getByRole('button', { name: '389 exemples' }).click();
    await mainNav.getByRole('button', { name: 'Fiches de Cours' }).click();
    await page.waitForFunction(()=>scrollY<20,null,{timeout:8000});
    await page.getByRole('button', { name: 'Explorer', exact: true }).first().click();
    await page.getByText('Exemples complémentaires et applications').first().waitFor();
    await page.getByRole('button', { name: 'Références & outils', exact: true }).first().click();
    await page.getByRole('heading', { name: 'Références & outils' }).waitFor();
    await page.getByRole('combobox', { name: 'Filtrer par langage' }).selectOption('xpath');
    await page.getByRole('heading', { name: 'XPath', exact: true }).waitFor();
    await page.getByRole('button', {name:'Glossaire interactif'}).click();
    await page.getByRole('heading', {name:'Glossaire des documents structurés'}).waitFor();
    await page.getByRole('combobox', {name:'Langage du glossaire'}).selectOption('html');
    await page.getByRole('searchbox', {name:'Rechercher dans le glossaire'}).fill('attribut');
    await page.getByRole('button', {name:/Ajouter aux favoris/}).first().click();
    await page.getByRole('button', {name:/Mes favoris/}).click();
    assert(await page.getByRole('button',{name:/Voir sa fiche/}).count()>=1,'Une notion favorite doit proposer son cours');
    await page.getByRole('button', {name:/Voir sa fiche/}).first().click();
    await page.locator('#course-title-html').waitFor();

    await page.getByRole('button', { name: 'Bacs à Sable (Live)' }).click();
    await page.getByRole('button', { name: 'Exemples guidés', exact: true }).click();
    await page.getByRole('heading', { name: 'Pratique guidée · HTML' }).waitFor();
    assert.equal(await page.getByTestId('guided-preview').count(), 1, 'L’atelier ne doit afficher qu’un seul aperçu');
    await page.getByRole('button', { name: 'Code indenté', exact: true }).click();
    await page.getByTestId('guided-formatted-code').waitFor();
    assert((await page.getByTestId('guided-formatted-code').locator('tr').count()) >= 3, 'Le code HTML doit être indenté');
    await page.getByRole('button', { name: 'Code original', exact: true }).click();
    await page.getByTestId('guided-formatted-code').waitFor();
    await page.getByRole('button', { name: 'Modifier', exact: true }).click();
    await page.getByRole('button', { name: 'Code seul', exact: true }).click();
    assert.equal(await page.getByTestId('guided-result-panel').count(),0,'Le mode code seul doit masquer le rendu');
    await page.getByRole('button', { name: 'Rendu seul', exact: true }).click();
    assert.equal(await page.getByTestId('guided-code-panel').count(),0,'Le mode rendu seul doit masquer le code');
    await page.getByRole('button', { name: 'Côte à côte', exact: true }).click();
    await page.getByRole('button', { name: 'Afficher les explications complètes' }).click();
    await page.getByText('Comment lire le code, étape par étape').waitFor();
    await page.getByRole('button', { name: 'Marquer cet exercice terminé' }).click();
    await page.getByText(/1\/[0-9]+ exercices marqués terminés dans cette session/).waitFor();
    await page.getByRole('button', { name: 'Exemple suivant' }).click();
    await page.getByRole('button', { name: 'Exemple précédent' }).click();

    await page.getByRole('button', { name: 'Accéder au code' }).click();
    await page.locator('#guided-code').scrollIntoViewIfNeeded();
    assert((await page.locator('#guided-code').boundingBox()).y < 720, 'Le raccourci doit rendre le code rapidement accessible');
    await page.getByTestId('guided-preview').getByRole('heading', { name: 'Résultat / aperçu' }).waitFor();
    const originalPreview = page.getByTestId('guided-preview').locator('iframe');
    await originalPreview.waitFor();
    await page.locator('#guided-code').fill('<h1>Test de rendu en direct</h1>');
    await originalPreview.contentFrame().getByRole('heading', { name: 'Test de rendu en direct' }).waitFor();
    await page.getByRole('button', { name: 'Analyser', exact: true }).click();
    await page.getByText(/Mode édition et compréhension/).waitFor();
    await page.getByRole('button', { name: /XPath/ }).first().click();
    await page.getByRole('heading', { name: 'Explorateur XPath interactif' }).waitFor();
    await page.getByRole('button', { name: 'Exécuter XPath' }).click();
    await page.getByText(/3 nœud\(s\)/).waitFor();
    await page.getByRole('button', { name: 'Exemples guidés', exact: true }).click();
    await page.getByRole('heading', { name: 'Pratique guidée · XPath' }).waitFor();
    await page.locator('#guided-code').fill('//livre[@langue="fr"]/titre');
    await page.getByRole('button', { name: 'Analyser', exact: true }).click();
    await page.getByText(/XPath 1.0 évalué/).waitFor();
    await page.getByRole('button', { name: 'XSLT' }).first().click();
    await page.getByRole('heading', { name: /Laboratoire de transformation XML/ }).waitFor();
    await page.getByRole('button', { name: 'Exécuter la transformation' }).click();
    await page.getByText(/Transformation XSLT exécutée|moteur XSLT natif n’est pas disponible/).waitFor();
    await page.getByRole('button', { name: 'JSON' }).first().click();
    await page.getByRole('button', { name: 'Exemples guidés', exact: true }).click();
    await page.getByRole('heading', { name: 'Pratique guidée · JSON' }).waitFor();
    await page.locator('#guided-code').fill('{"test":true,"nombre":42}');
    await page.getByTestId('guided-preview').getByText(/"nombre": 42/).waitFor();
    const labNav = page.getByLabel('Choisir une technologie');
    const coreOrder = await labNav.locator('button span.notranslate').allTextContents();
    assert.deepEqual(coreOrder.slice(0,7),['HTML5','CSS3','XML','Markdown','LaTeX','JSON','YAML'],'L’ordre des sept langages doit être respecté');
    for(let i=0;i<12;i++){
      await labNav.locator('button').nth(i).click();
      const guideButton = page.getByRole('button', { name: 'Exemples guidés', exact: true });
      if(await guideButton.count())await guideButton.click();
      await page.getByRole('heading', {name:/Pratique guidée/}).waitFor();
      const optionCount=await page.locator('#guided-choice option').count();
      assert(optionCount>=18,'Chaque technologie doit proposer au moins 18 exemples guidés : index '+i);
    }
    await labNav.locator('button').nth(9).click();
    await page.getByRole('heading', { name: 'Pratique guidée · Entités XML' }).waitFor();
    const entityChoice = page.locator('#guided-choice option').filter({hasText:'HTML : les entités'}).first();
    const entityId = await entityChoice.getAttribute('value');
    assert(entityId, 'Le cas « élève » en HTML doit figurer dans les exemples guidés');
    await page.locator('#guided-choice').selectOption(entityId);
    await page.getByRole('button', { name: 'Code indenté', exact: true }).click();
    await page.getByTestId('guided-formatted-code').waitFor();
    await page.getByTestId('intermediate-stage').getByText('élève', {exact:true}).waitFor();
    await page.getByTestId('browser-stage').locator('iframe').contentFrame().getByText('élève', {exact:true}).waitFor();
    const xmlEntityChoice = page.locator('#guided-choice option').filter({hasText:'XML : écrire'}).first();
    const xmlEntityId = await xmlEntityChoice.getAttribute('value');
    assert(xmlEntityId, 'La comparaison XML numérique doit figurer dans les exemples guidés');
    await page.locator('#guided-choice').selectOption(xmlEntityId);
    await page.getByTestId('browser-stage').locator('iframe').contentFrame().getByText('élève', {exact:true}).waitFor();
    await labNav.locator('button').nth(5).click();
    await page.getByRole('button', { name: 'Exemples guidés', exact: true }).click();
    await page.getByRole('button', { name: 'Basculer le thème' }).click();
    assert(await page.locator('html').evaluate(el => el.classList.contains('dark')), 'Mode sombre inactif');
    const darkBackground = await page.locator('header').first().evaluate(el => getComputedStyle(el).backgroundColor);
    assert.notEqual(darkBackground, 'rgba(0, 0, 0, 0)', 'Le fond sombre du header doit être visible');
    assert.equal(await page.evaluate(() => localStorage.getItem('ds-theme')), 'dark', 'La préférence sombre doit être mémorisée');
    await page.screenshot({ path: 'preview-desktop.png', fullPage: false });
    await page.setViewportSize({width:390,height:844});
    await page.screenshot({ path: 'preview-mobile.png', fullPage: false });
    assert(await page.locator('#guided-code').isVisible(), 'L’éditeur doit rester présent sur mobile');
    assert(await page.getByTestId('guided-preview').isVisible(), 'Le résultat doit rester accessible sur mobile');
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 2), 'La page mobile ne doit pas déborder horizontalement');
    await page.reload({waitUntil:'networkidle'});
    assert(await page.locator('html').evaluate(el => el.classList.contains('dark')), 'Le mode sombre doit persister après rechargement');
    await page.getByRole('button', { name: 'Basculer le thème' }).click();
    assert(await page.locator('html').evaluate(el => !el.classList.contains('dark')), 'Le retour au mode clair doit fonctionner');
    assert.equal(await page.evaluate(() => localStorage.getItem('ds-theme')), 'light', 'La préférence claire doit être mémorisée');
    await page.getByRole('button', { name: 'Basculer le thème' }).click();

    assert.deepEqual(errors, [], 'Erreurs JavaScript dans le navigateur : '+errors.join('; '));
    console.log('PASS : catalogue 389 exemples, fiches, atelier HTML, atelier XPath, recherche, filtres, mode sombre, mobile.');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
