/* Redaktionelle Trikotabschnitte; Inhalte sind getrennt von Sammlung und Layout. */
const editorialData = () => (typeof trikotRedaktion === 'object' && trikotRedaktion) || {};
const editorialEntry = k => editorialData()[k.id] || {};
function editorialEl(name, className, text) {
  const node = document.createElement(name);
  if (className) node.className = className;
  if (typeof text === 'string') node.textContent = text;
  return node;
}
function editorialParagraphs(value) {
  const raw = Array.isArray(value) ? value : (typeof value === 'string' ? value.split(/\n\s*\n/) : []);
  return raw.filter(p => typeof p === 'string' && p.trim()).map(p => p.trim());
}
function safeEditorialSources(values) {
  if (!Array.isArray(values)) return [];
  return values.flatMap(value => {
    try {
      const url = new URL(typeof value === 'string' ? value : value.url);
      if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) return [];
      const label = (typeof value === 'object' && typeof value.label === 'string' && value.label.trim()) || url.hostname;
      return [{url:url.href,label}];
    } catch (_) { return []; }
  });
}
function editorialSection(title, value, sources, className='') {
  const paragraphs = editorialParagraphs(value);
  const refs = safeEditorialSources(sources);
  if (!paragraphs.length && !refs.length) return null;
  const section = editorialEl('section', 'kit-editorial-section '+className);
  section.append(editorialEl('h2', '', title));
  paragraphs.forEach(p => section.append(editorialEl('p','',p)));
  if (refs.length) {
    const list = editorialEl('ul','kit-sources');
    refs.forEach(({url,label}) => {
      const li = editorialEl('li');
      const a = editorialEl('a','article-source',label+' ↗');
      a.href=url; a.target='_blank'; a.rel='noopener noreferrer'; li.append(a); list.append(li);
    });
    section.append(editorialEl('h3','kit-sources-heading','Quellen'),list);
  }
  return section;
}
const designStudyLabels={
  'dfb-2018-h':'Inoffizielle Designstudie · 2018 · Historischer Vergleich',
  'dfb-2022-w':'Inoffizielle Designstudie · 2022 · Frauen',
  'dfb-2022-m':'Inoffizielle Designstudie · 2022 · Männer',
  'potsi':'Inoffizielle Designstudie · Kassandra Potsi',
  'scotland':'Inoffizielle Designstudie · Schottland'
};
const studyLabel = id => designStudyLabels[id] || 'Inoffizielle Designstudie';
function explicitKitAlternatives(k) {
  const choices = editorialEntry(k).alternateDesigns;
  if (!Array.isArray(choices)) return [];
  return choices.flatMap(choice => {
    const id = typeof choice === 'string' ? choice : choice?.id;
    const original = alternatives.find(a => a.id===id);
    if (!original) return [];
    const label = studyLabel(id);
    const note = typeof choice?.note === 'string' ? choice.note.trim() : '';
    return [{id,label,note,explicit:true}];
  }).filter((a,i,all)=>all.findIndex(b=>b.id===a.id)===i);
}
const agreedKitAlternativeLinks={
  'de-w-22-h':[
    {id:'dfb-2022-w',label:studyLabel('dfb-2022-w'),note:'Eigener Jubiläumsentwurf als Gegenüberstellung zum offiziellen Heimtrikot der EM 2022.',explicit:true}
  ],
  'de-w-23-h':[
    {id:'dfb-2018-h',label:studyLabel('dfb-2018-h'),note:'Der Entwurf von 2018 interpretiert die Anfänge von 1908 und dient hier zum Vergleich mit dem späteren gemeinsamen Design von 2022/23, nicht als offizielles Trikot von 2018.',explicit:true},
    {id:'dfb-2022-w',label:studyLabel('dfb-2022-w'),note:'Eigener Jubiläumsentwurf im Vergleich zum später eingeführten gemeinsamen Heimdesign, das die Frauen bei der WM 2023 trugen.',explicit:true}
  ]
};
function alternativeHasExplicitMapping(id) {
  return kits.some(k=>[...explicitKitAlternatives(k),...(agreedKitAlternativeLinks[k.id]||[])].some(a=>a.id===id));
}
function kitAlternatives(k) {
  const explicit = explicitKitAlternatives(k);
  const agreed = (agreedKitAlternativeLinks[k.id]||[]).filter(a=>!explicit.some(b=>b.id===a.id));
  const prior = alternatives.filter(a=>a.related===k.id && !alternativeHasExplicitMapping(a.id)).map(a=>({
    id:a.id, label:studyLabel(a.id)+' · Bezug offen',
    note:'Eigener Entwurf von '+a.year+'. Bezug zum konkreten Modell noch zu bestätigen.', explicit:false
  }));
  return [...explicit,...agreed,...prior].map(a=>({...a,label:studyLabel(a.id)+(a.explicit?"":" · Bezug offen")}));
}
function kitAlternateLink(k, relation) {
  const a=editorialEl('a','kit-alternate-link',relation.label+' ↗');a.href='#labor/'+relation.id;
  a.setAttribute('aria-label',relation.label+' im Designlabor ansehen');return a;
}
const editorElBadge = label => editorialEl('span','kit-design-badge',label);
const gridBeforeEditorial = grid;
grid = function(list) {
  const template = document.createElement('template');
  template.innerHTML = gridBeforeEditorial(list);
  template.content.querySelectorAll('.grid > a').forEach(card => {
    const k = list.find(k=>card.getAttribute('href')==='#trikot/'+k.id);
    if (!k) return;
    const relations = kitAlternatives(k);
    if (!relations.length) return;
    relations.forEach(relation=>{
      const badge=editorElBadge(relation.label);
      card.append(badge);
    });
  });
  return template.innerHTML;
};
const detailBeforeEditorial = detail;
detail = function(k) {
  detailBeforeEditorial(k);
  const article = main.querySelector('.split article'); if (!article) return;
  const record = editorialEntry(k), sections = editorialEl('div','kit-redaktion');
  if(editorialParagraphs(record.designHistory).length){
    // The original collection data stays intact. Hide only the rendered
    // introductory model description and its former source block once the
    // structured, up-to-date design history has superseded them.
    const earlierCopy=k.copy||k.team+' · Modelljahr '+k.year+'. Die Galerie zeigt beide Seiten des Exemplars aus der Sammlung.';
    const originalParagraph=Array.from(article.children).find(el=>el.tagName==='P'&&el.textContent===earlierCopy);
    if(originalParagraph)originalParagraph.remove();
    Array.from(article.children).filter(el=>el.tagName==='P'&&el.querySelector('a.source')&&Array.from(el.children).every(child=>child.matches('a.source'))).forEach(el=>el.remove());
  }
  [
    editorialSection('Design und Hintergrund',record.designHistory,safeEditorialSources(record.designSources).length?record.designSources:(editorialParagraphs(record.designHistory).length?k.links:record.designSources)),
    editorialSection('Geschichte des Exemplars',record.specimenHistory,record.historySources),
    editorialSection('Meine Einschätzung',record.personalAssessment,record.assessmentSources,'kit-assessment')
  ].filter(Boolean).forEach(section=>sections.append(section));
  if (sections.childElementCount) {
    const point=Array.from(article.children).find(x=>x.matches('.related-note, hr')) || null;
    article.insertBefore(sections,point);
  }
  const relations=kitAlternatives(k);
  const oldNotes=Array.from(article.querySelectorAll('.related-note')).filter(el=>el.querySelector('a[href^="#labor/"]'));
  // Preserve an existing uncertain link until an explicit mapping supersedes it.
  // Rebuild only generated link notes, never the editorial text.
  oldNotes.forEach(note=>note.remove());
  if (relations.length) {
    const box=editorialEl('section','kit-alternate-note');
    box.append(editorialEl('h2','','Designlabor · Inoffizielle Designstudien'));
    for (const relation of relations) {
      const p=editorialEl('p');
      p.append(kitAlternateLink(k,relation));
      if(relation.note)p.append(document.createTextNode(' – '+relation.note));
      box.append(p);
    }
    article.insertBefore(box,article.querySelector('hr'));
  }
};
const resultsBeforeEditorial = results;
results = function() {
  resultsBeforeEditorial();
  const row=main.querySelector('.timeline-alt');
  if(!row)return;
  row.querySelectorAll('a[href^="#labor/"]').forEach(a=>{
    const id=a.getAttribute('href').split('/')[1], alt=alternatives.find(x=>x.id===id);
    if(alt)a.textContent=studyLabel(id)+' ↗';
  });
};
const designStudySources={
  early:[{label:'DFB: Die Farben der Nationalelf, historischer Rückblick',url:'https://www.dfb.de/news/detail/1000-laenderspiele-die-farben-der-nationalelf-252172/'}],
  titles:[
    {label:'UEFA: Geschichte und Titel des deutschen Fussballs',url:'https://www.uefa.com/news-media/news/025b-0ee53e3d1ad1-9e0d6e78e81b-1000--developing-football-in-germany/'},
    {label:'UEFA: Europameisterschaft der Männer 1972',url:'https://www.uefa.com/uefaeuro/history/news/025a-0eb139f3ef01-43794eaa51bc-1000--euro-1972-all-you-need-to-know/'},
    {label:'UEFA: Siegerinnen und Endspiele der Frauen-EM',url:'https://www.uefa.com/womenseuro/news/0276-1574551cc7a7-6f3161f07484-1000--who-has-won-women-s-euro-champions-teams-players-scorers-and/'}
  ]
};
const designStudyText={
  'scotland':{
    paragraphs:[
      'Schottland gehört neben Deutschland und der Schweiz zu den Nationalmannschaften, mit denen ich mich verbunden fühle. Dunkelblau ist für mich eine hervorragende Grundfarbe, doch die bisherigen Trikots nutzen das gestalterische Potenzial des Landes aus meiner Sicht zu wenig. Eine Kollektion sollte nicht nur eine Flagge oder ein Wappen zeigen, sondern auch die Geschichte und die unterschiedlichen Facetten Schottlands erzählen.',
      'Spirit of the Highlands (Heim): Tiefes Nachtblau, ein Nebelverlauf mit Bergsilhouetten, einem Loch und einer Burg sowie ein subtil strukturiertes Gewebe greifen die Landschaft der Highlands auf. Heidekrautviolett an Kragen und Ärmeln sowie Tartan auf der Krageninnenseite setzen kulturelle Akzente. Die Stimmung soll mystisch und elegant sein, ohne dass das Trikot wie ein Souvenir wirkt.',
      'Steel of the Clyde (Auswärts): Schottland besteht nicht nur aus Highlands und Burgen. Glasgow und Clydebank waren durch Industrie, Schiffbau und die Arbeiterbewegung geprägt. Stahlgrau, eine technische Konstruktionszeichnung mit Werftkran und Schiffsrumpf, angedeutete Nieten und kupferfarbene Linien nehmen diese industrielle Geschichte auf. Der Entwurf erinnert auch an die Menschen, die in den Werften und Fabriken arbeiteten.',
      'Zusammen bilden die beiden Trikots eine Kollektion: Landschaft und kulturelle Tradition auf der einen, industrielle und gesellschaftliche Geschichte auf der anderen Seite. Die Entwürfe sind eine persönliche Interpretation, keine offiziellen Modelle des schottischen Fussballverbands.'
    ],
    sources:[
      {label:'Historic Environment Scotland – Ehemalige John Brown Shipyard und Titan Crane in Clydebank',url:'https://portal.historicenvironment.scot/apex/f?p=1505%3A300%3A%3A%3A%3A%3AVIEWTYPE%2CVIEWREF%3Adesignation%2CLB22993'},
      {label:'Historic Environment Scotland – Singer-Fabrik und Red Clydeside',url:'https://blog.historicenvironment.scot/2020/06/sew-on-and-sew-forth/'}
    ]
  },
  'dfb-2018-h':{
    paragraphs:[
      '110 Jahre nach dem ersten Länderspiel der deutschen Nationalmannschaft 1908 wäre ein Rückblick in die Frühzeit ein reizvolles Thema für ein Heimtrikot gewesen. Der DFB verweist in seinem historischen Rückblick auf eine schriftliche Beschreibung der damaligen Spielkleidung: eine karminrote Weste mit weissen Ärmeln. Farbaufnahmen, die den exakten historischen Farbton belegen, existieren nicht.',
      'Die Gestaltung übersetzt dieses Motiv in einen dunklen karminroten Mittelstreifen, der an den Rändern dezent ins Schwarze übergeht. Eine schmale goldene Paspel grenzt ihn vom cremeweissen Jacquard ab. Der schwarze Kragen und die Typografie in historischer Anmutung geben dem Entwurf einen eigenen Charakter. Der Bezug zu 1908 ist eine gestalterische Interpretation, keine Rekonstruktion des damaligen Trikots.',
      'Das offizielle gemeinsame Heimdesign von 2022/23 griff später ebenfalls das Thema eines zentralen Streifens auf. Die Verknüpfung zur Sammlung dient dem historischen Designvergleich.'
    ],sources:designStudySources.early
  },
  'dfb-2022-m':{
    paragraphs:[
      'Im Jahr 2022 lagen zwei Jubiläen zusammen: 50 Jahre seit dem ersten Europameistertitel der deutschen Männer 1972 und 25 Jahre seit dem vierten Titel der Frauen 1997. Der Entwurf nimmt die gemeinsame Fussballgeschichte zum Anlass für eine zurückhaltende Alternative.',
      'Im Mittelpunkt steht die klassische Schwarz-Weiss-Kombination. Ein ton-in-ton gehaltenes Schildmuster im weissen Jacquard verleiht dem Stoff Tiefe, während seitliche Streifen und ein schwarzer, geknöpfter Kragen den Aufbau ordnen. Statt einer dominanten Grafik soll die ruhige Gestaltung die Details und die Geschichte der Mannschaften in den Vordergrund rücken.'
    ],sources:designStudySources.titles
  },
  'dfb-2022-w':{
    paragraphs:[
      '2022 erinnerte Deutschland an zwei Europameisterschaften: Der erste Titel der Männer lag 50 Jahre zurück (1972), der vierte Titel der Frauen 25 Jahre (1997). Mit der Frauen-EM 2022 bot sich eine Gelegenheit für eine gestalterische Auseinandersetzung mit beiden Jubiläen.',
      'Diese Studie hält sich bewusst an eine ruhige Schwarz-Weiss-Farbwelt. Ein Schildmuster im weissen Jacquard bleibt Ton in Ton; die seitlichen Streifen und der schwarze Knopfkragen setzen klare Akzente. Der Entwurf ist als eigene Alternative gedacht und lässt sich sowohl mit dem Frauen-Heimtrikot der EM 2022 als auch mit dem später gemeinsam eingeführten Heimdesign von 2022/23 vergleichen.'
    ],sources:designStudySources.titles
  }
};

const labBeforeEditorial = lab;
lab = function() {
  labBeforeEditorial();
  const id=location.hash.split('/')[1];
  const alternative=alternatives.find(a=>a.id===id);
  const article=main.querySelector('.concept-detail article');
  if(!alternative||!article)return;
  const study=designStudyText[id];
  if(study){
    const section=editorialSection('Gestaltungsidee und historische Grundlage',study.paragraphs,study.sources);
    if(section){
      const placeholder=Array.from(article.children).find(el=>el.tagName==='P'&&el.textContent==='Die Designbegründung wird ergänzt.');
      if(placeholder)placeholder.replaceWith(section);
      else article.insertBefore(section,article.querySelector('a[href="#sammlung"]'));
    }
    const outdated=Array.from(article.children).find(el=>el.tagName==='P'&&el.textContent==='Das passende Original ist in dieser lokalen Vorschau noch nicht abgebildet.');
    if(outdated&&['dfb-2018-h','dfb-2022-m'].includes(id))outdated.textContent='Das offizielle Heimtrikot '+alternative.year+' der Männer ist in der Sammlung noch nicht dokumentiert.';
  }
  const mapped=kits.flatMap(k=>kitAlternatives(k).filter(a=>a.id===id).map(a=>({k,a})));
  if(!mapped.length)return;
  if(mapped.some(x=>x.a.explicit)){
    // The old generic placeholder is not editorial content. Supersede it with
    // the explicitly mapped originals when the collection has been updated.
    article.querySelectorAll('.related-note').forEach(el=>{
      if(el.querySelector('a[href^="#trikot/"]'))el.remove();
    });
    Array.from(article.children).filter(el=>el.matches('p')&&el.textContent.startsWith('Das passende Original ist in dieser lokalen Vorschau noch nicht abgebildet.')).forEach(el=>el.remove());
  }
  const missing=mapped.filter(({k})=>!article.querySelector('a[href="#trikot/'+k.id+'"]'));
  if(!missing.length)return;
  const box=editorialEl('section','kit-alternate-note');
  box.append(editorialEl('h2','','Zur Trikotsammlung'));
  missing.forEach(({k,a})=>{
    const p=editorialEl('p');
    const l=editorialEl('a','kit-alternate-link',k.team+' · '+k.year+' · '+k.variant+' ↗');
    l.href='#trikot/'+k.id;p.append(l);
    if(a.note)p.append(document.createTextNode(' – '+a.note));else if(!a.explicit)p.append(document.createTextNode(' – Bezug zum konkreten Modell noch offen.'));
    box.append(p);
  });
  article.append(box);
};
/* Unified terminology and owned match photographs; no changes to collection data. */
const labBeforeLabels=lab;
lab=function(){
  labBeforeLabels();
  const id=location.hash.split('/')[1];
  const detail=main.querySelector('.concept-detail article');
  if(detail){
    const kicker=detail.querySelector('small');
    if(kicker && designStudyLabels[id])kicker.textContent=studyLabel(id);
  }
  main.querySelectorAll('.design-tile[href^="#labor/"]').forEach(tile=>{
    const id=tile.getAttribute('href').split('/')[1];
    const kicker=tile.querySelector('.tile-copy small');
    if(kicker)kicker.textContent=studyLabel(id);
  });
};
function fixPotsiLinks(){
  main.querySelectorAll('a[href="#labor/potsi"]').forEach(a=>{
    if(a.matches('.design-tile'))return;
    a.textContent=studyLabel('potsi')+' ↗';
  });
}
const flipBeforeLabels=flip;
flip=function(d){
  flipBeforeLabels(d);fixPotsiLinks();
  if(albumCards[card]?.id==='Sina'){
    const bio=main.querySelector('#bio');
    if(bio&&!bio.querySelector('a[href="#trikot/sg-w-26-h-pink"]')){
      const link=editorialEl('a','more','Zum Pink-Ribbon-Heimtrikot von Sina Hauswirth ↗');
      link.href='#trikot/sg-w-26-h-pink';bio.append(document.createElement('br'),link);
    }
  }
};
const storyBeforeEditorialPolish=story;
story=function(n){
  storyBeforeEditorialPolish(n);
  if(n==='Sina'){
    main.querySelectorAll('a[href="#trikot/sg-w-26-a"]').forEach(a=>{
      a.href='#trikot/sg-w-26-h-pink';a.textContent='Zum Pink-Ribbon-Heimtrikot von Sina Hauswirth ↗';
    });
  }
  if(n==='Potsi'){
    fixPotsiLinks();
    main.querySelector('.editorial-photo')?.classList.add('potsi-photo');
  }
  if(n==='FCSG'){
    const figure=(img,alt,caption)=>fig(img,alt,caption+' · Eigene Aufnahme');
    const a=figure('fcsg-fcz-20261114-strafraum','Spielerinnen beider Teams im dicht besetzten Strafraum','FCSG – FC Zürich, Lidl Arena Wil, 14. November 2026. Viele Spielerinnen auf engem Raum.');
    const b=figure('fcsg-fcz-20261114-torraum','Hoher Ball und Spielerinnen im Torraum','FCSG – FC Zürich, Lidl Arena Wil, 14. November 2026. Gedränge vor dem Tor. Keine Zuordnung zu einem bestimmten Treffer.');
    afterText('Gegen Zürich in Wil',a);
    afterText('Vom 3:3 ist mir vor allem',b);
  }
};
window.onhashchange=render;render();

// Schottland: eine gemeinsame Studie mit zwei Entwürfen.
const labBeforeScotland=lab;
lab=function(){
  labBeforeScotland();
  const id=location.hash.split('/')[1];
  if(id==='scotland'){
    const section=main.querySelector('.concept-detail');
    section.classList.add('scotland-study');
    section.querySelector('.concept-img').innerHTML=
      '<figure>'+photo('entwurf-schottland-heim','Dunkelblaues Heimtrikot mit Highlands-Motiv')+'<figcaption>Heim · Spirit of the Highlands</figcaption></figure>'+
      '<figure>'+photo('entwurf-schottland-away','Stahlgraues Auswärtstrikot mit Werft- und Schiffsmotiv')+'<figcaption>Auswärts · Steel of the Clyde</figcaption></figure>'+
      '<span class="asset-label detail-credit">KI-Visualisierungen · Inoffizielle Designstudie</span>';
    const article=section.querySelector('article');
    article.querySelector('h1').textContent='Scotland – Two Sides of a Nation';
    for(const p of article.querySelectorAll(':scope > p')){
      if(p.textContent.startsWith('Das passende Original ist in dieser lokalen Vorschau'))p.remove();
    }
    const heading=article.querySelector('.kit-editorial-section h2');
    if(heading)heading.textContent='Zwei Trikots, zwei Geschichten, eine Nation';
  }else if(!id){
    const tile=main.querySelector('.design-tile[href="#labor/scotland"] .tile-kit');
    if(tile){tile.classList.add('scotland-tile-images');tile.insertAdjacentHTML('beforeend',photo('entwurf-schottland-away','Steel of the Clyde · Auswärts'));}
  }
};
window.onhashchange=render;render();
// Einheitlicher Rechercheanhang für Sammlung und Designlabor.
function standardResearch(article){
  if(!article)return;
  const groups=[];
  for(const s of article.querySelectorAll('.kit-editorial-section')){
    const list=s.querySelector('.kit-sources');
    if(list){groups.push([s.querySelector('h2')?.textContent||'Quellen',list]);s.querySelector('.kit-sources-heading')?.remove();}
  }
  for(const p of article.querySelectorAll(':scope > p:has(a.source)')){
    const list=editorialEl('ul','kit-sources');
    for(const a of p.querySelectorAll('a.source')){const li=editorialEl('li');li.append(a);list.append(li)}
    if(list.children.length)groups.push(['Quellen zum Trikot',list]);p.remove();
  }
  if(!groups.length)return;
  const section=editorialEl('details','research kit-research');
  section.append(editorialEl('summary','','Recherche, Quellen und Datengrundlage'));
  for(const [title,list] of groups){section.append(editorialEl('h3','',title),list);}
  article.append(section);
}
const consistencyDetail=detail;
detail=function(k){
  consistencyDetail(k);
  const article=main.querySelector('.split article');
  if(!article)return;
  for(const el of [...article.children]){
    if(el.matches('small')&&el.textContent.startsWith('Design-ID / '))el.remove();
    if(el.matches('p')&&el.textContent.includes('Die Galerie zeigt beide Seiten des Exemplars aus der Sammlung.'))el.remove();
  }
  if(!editorialParagraphs(editorialEntry(k).designHistory).length&&k.copy){
    const p=[...article.children].find(el=>el.matches('p')&&el.textContent===k.copy);
    if(p)p.before(editorialEl('h2','kit-overview-heading','Zum Trikot'));
  }
  standardResearch(article);
};
const consistencyLab=lab;
lab=function(){
 consistencyLab();
 const article=main.querySelector('.concept-detail article');
 if(article)standardResearch(article);
 else {const row=main.querySelector('.rail-head small');if(row)row.textContent='Inoffizielle Designstudien';}
};
const consistencyResults=results;
results=function(){consistencyResults();const label=main.querySelector('.timeline-alt small');if(label)label.textContent='Inoffizielle Designstudien';};
window.onhashchange=render;render();
