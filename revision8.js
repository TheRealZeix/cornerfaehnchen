
/* Redaktionelle Fassungen vom 28.12.2026. Die Word-Dokumente bleiben unverändert.
   Originaltabellen und Quellen bleiben im aufklappbaren Rechercheanhang. */
const revisedProfileIds=['Chantal','Sina','Potsi','Kett','Minge','Schertenleib'];
const revisedMeta={};
const reportNumber=v=>Number(String(v).replace(/[’'\s]/g,'').replace(',','.').replace(/[^\d.\-]/g,''));
const seriesChart=(title,subtitle,rows,col,opts={})=>{
 const vals=rows.map(r=>reportNumber(r[col])), top=opts.max||Math.max(...vals,1);
 return '<figure class="score-figure report-chart"><small>'+nEsc(subtitle)+'</small><h3>'+nEsc(title)+'</h3><div class="report-bars">'+rows.map((r,i)=>'<div class="report-bar"><span>'+nEsc(opts.labels?opts.labels[i]:r[0])+'</span><div class="report-track"><i style="width:'+Math.max(0,Math.min(100,100*vals[i]/top))+'%"></i></div><b>'+nEsc(r[col])+(opts.unit?' '+nEsc(opts.unit):'')+'</b></div>').join('')+'</div><div class="report-scale"><span>0</span><span>'+nEsc(top.toLocaleString('de-CH'))+(opts.unit?' '+nEsc(opts.unit):'')+'</span></div><figcaption>'+nEsc(opts.caption||'Angaben gemäss Rechercheanhang; Balken beginnen bei null.')+'</figcaption></figure>';
};
const smallMultiple=(title,subtitle,rows,cols,labels,opts={})=>'<figure class="score-figure report-multiple"><small>'+nEsc(subtitle)+'</small><h3>'+nEsc(title)+'</h3><div class="report-multiple-grid">'+cols.map((col,i)=>seriesChart(labels[i],opts.subs?.[i]||'',rows,col,{labels:opts.labels,unit:opts.units?.[i],max:opts.maxes?.[i],caption:opts.caption||'Je Massstab ab null.'})).join('')+'</div><figcaption>'+nEsc(opts.caption||'Je Kennzahl eigene Skala; Werte und Datengrundlage im Rechercheanhang.')+'</figcaption></figure>';
const ratioChart=(title,subtitle,rows)=>'<figure class="score-figure report-chart"><small>'+nEsc(subtitle)+'</small><h3>'+nEsc(title)+'</h3><div class="report-bars">'+rows.map(([label,a,b])=>'<div class="report-bar"><span>'+nEsc(label)+'</span><div class="report-track"><i style="width:'+100*a/b+'%"></i></div><b>'+a+' / '+b+'</b></div>').join('')+'</div><div class="report-scale"><span>0 %</span><span>100 %</span></div><figcaption>Erfolgreiche Aktionen / Versuche. Kleine Stichprobe; keine positions- oder ligabereinigte Bewertung.</figcaption></figure>';
const reportStats=(title,subtitle,stats)=>'<figure class="score-figure report-stats"><small>'+nEsc(subtitle)+'</small><h3>'+nEsc(title)+'</h3><div class="report-stat-grid">'+stats.map(([v,l])=>'<div><strong>'+nEsc(v)+'</strong><span>'+nEsc(l)+'</span></div>').join('')+'</div><figcaption>Datengrundlage im Rechercheanhang.</figcaption></figure>';
const reportResult=(title,subtitle,records)=>'<figure class="score-figure report-chart"><small>'+nEsc(subtitle)+'</small><h3>'+nEsc(title)+'</h3><div class="report-result-list">'+records.map(([lab,w,d,l])=>{const t=w+d+l;return '<div><b>'+nEsc(lab)+'</b><div class="report-result-track" role="img" aria-label="'+w+' Siege, '+d+' Remis, '+l+' Niederlagen">'+[[w,'win'],[d,'draw'],[l,'loss']].filter(x=>x[0]).map(([v,c])=>'<i class="'+c+'" style="width:'+100*v/t+'%">'+v+'</i>').join('')+'</div><span>'+t+' Spiele</span></div>'}).join('')+'</div><figcaption><span class="report-dot win"></span> Siege &nbsp; <span class="report-dot draw"></span> Unentschieden &nbsp; <span class="report-dot loss"></span> Niederlagen. Anteil an den jeweiligen Spielen.</figcaption></figure>';
function profileGraphics(id,tables){
 const t=tables.map(x=>x.rows.slice(1)), partial='* 2026/27: Stand Winterpause; keine abgeschlossene Saison.';
 if(id==='Chantal')return smallMultiple('Ligabilanz im Vergleich','Reguläre Ligaspielzeiten',t[1],[4,3],['Spielminuten','Startelfeinsätze'],{units:['Min.',''],caption:partial});
 if(id==='Sina')return smallMultiple('Spielzeit und Tore','Abgeschlossene reguläre AWSL-Spielzeiten',t[1],[3,4],['Spielminuten','Tore'],{units:['Min.',''],caption:'Abgeschlossene reguläre Ligaspielzeiten; Auf- und Abstiegsrunde nicht enthalten.'});
 if(id==='Potsi')return smallMultiple('Spielzeit nach jeweils 13 Mannschaftsspielen','Essen 2025/26 und Bayern 2026/27',t[0],[3,1,2],['Spielminuten','Einsätze','Startelfeinsätze'],{units:['Min.','',''],caption:'Soccerdonna, jeweils nach 13 Mannschaftsspielen. FotMob nennt für Bayern 276 statt 279 Minuten; die Differenz ist nicht geklärt.'})+ratioChart('Dribblings und Abschlüsse','Bundesliga 2026/27 bis Winterpause',[['Dribblings',1,10],['Abschlüsse aufs Tor',4,5]]);
 if(id==='Kett')return seriesChart('Stationen in der Bundesliga','Ligaeinsätze je Saison',t[0],1,{caption:partial})+barComparison(tables[1].rows)+smallMultiple('Spielminuten und Passquote','Bundesliga und Champions League 2026/27',[['Bundesliga','526','88,2'],['UWCL','540','84,5']],[1,2],['Spielminuten','Passquote'],{units:['Min.','%'],maxes:[540,100],caption:'Bis Dezember 2026; unterschiedliche Wettbewerbe und Datenanbieter (FotMob / UEFA).'});
 if(id==='Minge')return smallMultiple('Ligaentwicklung','Spiele und Tore je Saison',t[0],[1,2],['Einsätze','Tore'],{caption:partial})+seriesChart('Defensive Arbeit je 90 Minuten','Bundesliga 2026/27 bis Winterpause',t[1].filter(r=>['Ballrückeroberungen','Tacklings','Abgefangene Pässe','Klärungsaktionen'].includes(r[0])),2,{caption:'Angaben je 90 Minuten; unterschiedliche Aktionsarten, keine Gesamtwertung. Anbieterwerte siehe Rechercheanhang.'});
 if(id==='Schertenleib')return smallMultiple('Entwicklung beim FC Barcelona','Alle Wettbewerbe · abgeschlossene Spielzeiten',t[0],[2,1,3],['Spielminuten','Einsätze','Tore'],{units:['Min.','',''],caption:'Vereinsarchiv; Stand Dezember 2026.'})+seriesChart('Spielzeit in Liga F und Champions League','Saison 2026/27 bis Winterpause',t[1].slice(-2),2,{unit:'Min.',caption:'Getrennte Wettbewerbe; noch laufende Saison.'});
 return '';
}
function squadGraphic(rows){
 const bands=[['Tor','Torhüterinnen',0,3],['Abwehr','Verteidigerinnen',3,11],['Zentrum','Mittelfeld',11,15],['Flügel','Flügel',15,19],['Sturm','Angriff',19,23]];
 return '<figure class="score-figure report-squad"><small>Persönlicher Kaderentwurf · 23 Spielerinnen</small><h3>Der Kader nach Mannschaftsteilen</h3>'+bands.map(([_,label,from,to])=>'<section><h4>'+label+' <span>'+ (to-from)+'</span></h4><div>'+rows.slice(from+1,to+1).map(r=>'<span><b>'+nEsc(r[0])+'</b><small>'+nEsc(r[1].replace(/^Nr\. (1|12|23);/,m=>({'Nr. 1;':'Erste Wahl;','Nr. 12;':'Zweite Wahl;','Nr. 23;':'Dritte Wahl;'})[m]))+'</small></span>').join('')+'</div></section>').join('')+'<figcaption>Persönliche Auswahl, keine Vorhersage einer offiziellen Nominierung.</figcaption></figure>';
}
function reportText(x,research=false,level=2){
 if(x.kind==='table')return beforeCleanTable(x.rows);
 const t=cleanNarrative(x.text);
 if(x.kind==='heading')return '<h'+level+'>'+nEsc(t)+'</h'+level+'>';
 const links=research&&x.links?.length?' <span class="revised-source-links">'+x.links.map((u,i)=>ref(u,'Quelle'+(x.links.length>1?' '+(i+1):'')+' ↗')).join(' · ')+'</span>':'';
 return '<p'+(x.kind==='bullet'?' class="article-bullet"':'')+'>'+nEsc(t)+links+'</p>';
}
for(const [id,items] of Object.entries(revisedReports)){
 const isP=revisedProfileIds.includes(id), article=items.filter(x=>x.mode==='article'&&!/^\d\d\s*\/\s*DIE FCSG-FRAUEN/.test(x.text||''));
 const title=article[0].text,meta=isP||id==='Christian'?article[1].text:id==='FCSG'?'FC St. Gallen Frauen · Winterbilanz 2026/27':article[2].text;
 const lead=isP||id==='Christian'?article[2].text:article[1].text;
 const rest=article.slice(isP||id==='Christian'?3:id==='FCSG'?2:3);
 revisedMeta[id]={title,meta,lead,rest,research:items.filter(x=>x.mode==='research'&&!/^Titelbild aus dem eigenen Archiv/.test(x.text||''))};
 if(berichte[id]){berichte[id].title=title;berichte[id].lead=lead;berichte[id].meta=meta}
 if(newArticleData[id]){newArticleData[id].title=title;newArticleData[id].lead=lead;newArticleData[id].meta=meta}
}
const potiCard=albumCards.find(x=>x.id==='Potsi');if(potiCard)potiCard.stats='7 Ligaspiele · 276 Minuten';
const oldRevisedStory=story;
story=function(id){
 const key=id==='Flanke'?'Chantal':id,a=revisedMeta[key];
 oldRevisedStory(id);if(!a)return;
 const art=main.querySelector('.editorial');if(!art)return;
 const hero=art.querySelector(':scope > .editorial-photo')?.outerHTML||'';
 const kicker=art.querySelector('.article-kicker')?.outerHTML||'';
 const previousResearch=art.querySelector('details.research');
 const priorRefs=previousResearch?[...previousResearch.querySelectorAll('a[href^="http"]')].map(x=>[x.href,x.textContent]):[];
 const tactics=[...art.querySelectorAll('.tactic-figure')].map(e=>({html:e.outerHTML,title:e.querySelector('.tactic-heading h3')?.textContent||e.querySelector('h3')?.textContent||''}));
 const extraPhotos=[...art.querySelectorAll(':scope > .editorial-photo')].slice(1).map(e=>e.outerHTML);
 const gallery=art.querySelector('.photo-gallery')?.outerHTML||'';
 const isP=revisedProfileIds.includes(key), related={Sina:link('trikot/sg-w-26-h-pink','Zum Pink-Ribbon-Heimtrikot von Sina Hauswirth','more'),Chantal:link('trikot/sg-w-26-a','Zum FCSG-Auswärtstrikot','more'),Potsi:link('labor/potsi','Inoffizielle Designstudie – Kassandra Potsi','more'),Christian:link('trikot/de-w-25-a','DFB Frauen · EM 2025','more'),FCSG:link('text/Sina','Sina Hauswirth','more')+' '+link('text/Chantal','Chantal Wyser','more'),Wunschkader:link('text/Kett','Franziska Kett','more')+' '+link('text/Minge','Janina Minge','more')+' '+link('text/Potsi','Kassandra Potsi','more'),TotalerFussball:link('text/Wunschkader','Mein DFB-Wunschkader','more'),Viktoria:link('text/FCSG','FC St. Gallen · Winterbilanz','more')}[key]||'';
 const allTables=[...a.rest,...a.research].filter(x=>x.kind==='table');
 let primary='';
 if(isP)primary=profileGraphics(key,allTables);
 const articleTables=[];
 const body=a.rest.map((x,i)=>{
   if(x.kind==='table'){
    articleTables.push(x);
    if(key==='Wunschkader')return squadGraphic(x.rows);
    if(key==='Christian'){
     if(x.rows[0][0]==='2026')return reportResult('Deutschland im Länderspieljahr 2026','10 Spiele · 35:6 Tore',[['2026',8,1,1]])+reportStats('Torbilanz','Länderspiele 2026',[['35','Tore'],['6','Gegentore']]);
     return smallMultiple('Abschlüsse in beiden Finalspielen','Über jeweils 90 Minuten',x.rows.slice(1),[1,2],['Deutschland','Spanien'],{maxes:[16,16],caption:'Gleiche Skala bis 16 Abschlüsse je Team und Partie.'});
    }
    if(key==='Viktoria')return reportResult('Vom Hinrundenende zur Winterpause','2. Frauen-Bundesliga 2026/27',[['Hinrunde',11,0,2],['Winterpause',13,0,2]])+reportStats('Tabellenführung','Nach 15 Ligaspielen',[['39','Punkte'],['29:8','Tore'],['1','Rang']]);
    if(key==='FCSG'){
     if(x.rows[0][0]==='Minute')return '<figure class="score-figure"><small>Spielverlauf · 14.11.2026</small><h3>Fünf Tore in neun Minuten</h3><div class="score-track">'+x.rows.slice(1).map((r,j)=>'<div class="score-node '+([0,1,3].includes(j)?'sg':'zh')+'"><span>'+nEsc(r[0])+'</span><b>'+nEsc(r[1])+'</b><span>'+nEsc(['Brunner','Ruf','Wildberger','Koopman','Wild'][j])+'</span></div>').join('')+'</div><figcaption>Spielstand aus FCSG-Sicht · Minuten gemäss SFV.</figcaption></figure>';
     return reportResult('Bilanz nach Gegnerinnen','Liga bis Winterpause',[['Rang 1–4',0,1,7],['Rang 5–9',1,1,3]])+reportStats('Punkte und Tore','13 Ligaspiele',[['5','Punkte'],['13:39','Tore'],['1','Sieg']]);
    }
    return reportText(x);
   }
   if(x.kind==='heading')return '<h2>'+nEsc(x.text)+'</h2>';
   return reportText(x);
 }).join('');
 const research=a.research.map(x=>reportText(x,true,x.style==='Heading1'||/^Rechercheanhang/.test(x.text||'')?3:4)).join('');
 const included=new Set([...a.research,...a.rest].flatMap(x=>x.links||[]));
 const remain=priorRefs.filter(([u])=>!included.has(u)&&!/chatgpt\.com|drive\.google\.com/.test(u));
 const unique=[...new Map(remain.map(r=>[r[0],r])).values()];
 art.innerHTML='<a class="more" href="#'+(isP?'spielerinnen':'kabine')+'">← '+(isP?'Spielerinnen':'Taktikkabine')+'</a>'+kicker+'<h1>'+nEsc(a.title)+'</h1><p class="article-meta">'+nEsc(a.meta)+'</p><p class="byline">Hendrik-Lars Bärtschi · Stand Dezember 2026</p>'+hero+'<p class="article-lead">'+nEsc(a.lead)+'</p>'+body+'<details class="research"><summary>Recherche, Quellen und Datengrundlage</summary>'+research+(articleTables.length?'<h3>Originaltabellen</h3>'+articleTables.map(x=>reportText(x,true)).join(''):'')+(unique.length?'<h3>Ergänzende Quellen</h3><ul>'+unique.map(([u,label])=>'<li>'+ref(u,nEsc(label||'Quelle'))+'</li>').join('')+'</ul>':'')+'</details>'+(related?'<hr><h2>Auch auf Cornerfähnchen</h2>'+related:'');
 const heads=[...art.querySelectorAll(':scope > h2')];
 const put=(needle,html)=>{if(!html)return;const h=heads.find(e=>e.textContent.includes(needle));if(h){let n=h.nextElementSibling;while(n&&!['H2','DETAILS','HR'].includes(n.tagName))n=n.nextElementSibling;(n||art.querySelector('details.research')).insertAdjacentHTML('beforebegin',html)}else art.querySelector('details.research').insertAdjacentHTML('beforebegin',html)};
 if(isP){
  put('Werdegang',careerTimeline(key));
  put('Winterpause',primary);
  const diagramsHTML=tactics.map(t=>t.html).join('');
  put('Meine Einschätzung',key==='Chantal'?'<section id="zweiter-pfosten" class="scene">'+diagramsHTML+'</section>':diagramsHTML);
  if(key==='Potsi'){
   const d=pitch('potsi-dribble','Ball und Laufweg auf unterschiedlichen Seiten',player(118,110,'Potsi')+player(185,110,'AV','defense')+run('potsi-dribble','M126 102Q154 62 210 83L258 109')+pass('potsi-dribble',127,115,259,119));
   put('Meine Einschätzung',tacticalConcept('Ball und Spielerin auf getrennten Wegen',tacticPanel('MODELL','Selbstpass an der Gegenspielerin vorbei',d,'Der Ball geht auf der einen Seite vorbei, Potsi umläuft die Gegenspielerin auf der anderen Seite. Keine positionsgenaue Rekonstruktion.')));
  }
  if(key==='Sina'&&!tactics.length){const d=pitch('sina-v2','Hängende Spitze zwischen den Linien',player(100,108,'ZM')+player(173,112,'Sina')+player(278,108,'Spitze')+player(242,69,'IV','defense')+player(242,149,'IV','defense')+pass('sina-v2',109,108,165,112)+run('sina-v2','M181 118Q226 151 275 143'));put('Meine Einschätzung',tacticalConcept('Hauswirth hinter einer Spitze',tacticPanel('MEINE EINSCHÄTZUNG','Zwischen den Linien',d,'Sie bietet sich zwischen den Linien an und startet auch selbst in den Strafraum.')))}
  put('Wie könnte es weitergehen?',gallery+extraPhotos.join(''));
 }else{
  for(const t of tactics){
   const target=key==='Christian'?(/Schweden/.test(t.title)?'Schweden – Deutschland':/Japan/.test(t.title)?'Deutschland – Japan':/Spanien|Madrid/.test(t.title)?'Vier Tage später':'Was Wück verändert'):key==='FCSG'?'Die Stürmerin braucht':key==='Wunschkader'?(/Grundordnung/.test(t.title)?'Warum ein 4-2-4':/Angriffsachse/.test(t.title)?'linke Seite':'praktische Umsetzung'):key==='TotalerFussball'?(/Rotation/.test(t.title)?'Rotationen':'Elf Spielerinnen'):'Saison 2026/27';
   put(target,t.html);
  }
  if(extraPhotos.length)put(key==='Viktoria'?'Stadion':key==='FCSG'?'Zweimal vorne':'Entwicklung',extraPhotos.join(''));
 }
 // Quellen aus Bildunterschriften von Taktikskizzen bleiben im Anhang.
 const appendix=art.querySelector('details.research');
 for(const l of [...art.querySelectorAll('.tactic-figure figcaption a')]){if(![...appendix.querySelectorAll('a')].some(x=>x.href===l.href)){const p=document.createElement('p');p.append(l.cloneNode(true));appendix.append(p)}l.replaceWith(document.createTextNode(l.textContent))}
 alignArticleTables();
 if(id==='Flanke')setTimeout(()=>document.getElementById('zweiter-pfosten')?.scrollIntoView(),0);
};
window.onhashchange=render;render();

/* Querformat-Aufmacher aus der Bildredaktion, Sammelkarten behalten die Porträtbilder. */
const reportHeroes={
 Kett:['kett-action','Franziska Kett im Duell mit Lauren Davidson, Deutschland – Schottland, 8. April 2025.','Steffen Prößdorf','2025-04-08_Fussball,_UEFA_Women%27s_Nations_League,_Deutschland_-_Schottland_STP_2206.jpg','by-sa/4.0','Verkleinerte Webfassung; ausschliesslich redaktioneller Einsatz.'],
 Minge:['minge-action','Janina Minge im Nations-League-Spiel Deutschland – Österreich, 25. Februar 2025.','Steffen Prößdorf','2025-02-25_Fussball,_UEFA_Women%27s_Nations_League,_Deutschland_-_%C3%96sterreich_STP_0266.jpg','by-sa/4.0','Verkleinerte Webfassung.'],
 Schertenleib:['schertenleib-warmup','Sydney Schertenleib mit Mitspielerinnen beim Aufwärmen vor Chelsea – Barcelona, 27. April 2025.','LHC88','End_of_warmup_2.png','by/4.0','Verkleinerte und in JPEG umgewandelte Webfassung.']
};
const revisedAbout=about;
about=function(){
 revisedAbout();const b=$('#bildnachweise');if(!b)return;
 b.insertAdjacentHTML('beforeend','<div class="external-photo-note"><h3>Weitere redaktionelle Spielfotos</h3>'+Object.values(reportHeroes).map(p=>'<p>'+nEsc(p[1])+' '+newCredit(p)+'</p>').join('')+'</div>');
 const blocks=[...b.querySelectorAll('.external-photo-note')];if(!blocks.length)return;
 const entries=[];
 for(const block of blocks){
  const heading=block.querySelector('h3')?.textContent||'';
  for(const p of block.querySelectorAll('p')){
   if(p.textContent.startsWith('Die jeweilige Lizenz gilt'))continue;
   const label=heading.startsWith('Fremdbild:')?'<strong>'+nEsc(heading.replace('Fremdbild: ','').trim())+'</strong> · ':'';
   entries.push('<li>'+label+p.innerHTML+'</li>');
  }
 }
 blocks[0].insertAdjacentHTML('beforebegin','<div class="external-photo-note"><h3>Fremdbilder und Bildnachweise</h3><ul class="foreign-photo-list">'+entries.join('')+'</ul><p>Die jeweilige Lizenz gilt ausschliesslich für das betreffende Foto, nicht für die übrigen Inhalte von Cornerfähnchen.</p></div>');
 blocks.forEach(block=>block.remove());
};
const storyWithCharts=story;
story=function(id){
 storyWithCharts(id);
 const art=main.querySelector('.editorial');if(!art)return;
 if(reportHeroes[id]){
  const hero=art.querySelector(':scope > .editorial-photo');
  if(hero)hero.outerHTML=newFig(reportHeroes[id]);
  if(id==='Schertenleib'){
   const cropped=art.querySelector('figure img[src*="schertenleib-barca-commons"]')?.closest('figure');
   if(cropped)cropped.outerHTML=newFig(editorialNew[id].photo);
  }
 }
 if(id==='FCSG'){
  const list=[...art.querySelectorAll(':scope > h2')];
  const put=(needle,html)=>{const h=list.find(x=>x.textContent.includes(needle));if(h){let n=h.nextElementSibling;while(n&&!['H2','DETAILS','HR'].includes(n.tagName))n=n.nextElementSibling;(n||art.querySelector('details.research')).insertAdjacentHTML('beforebegin',html)}};
  const wide=pitch('sgwyser-v2','Aufrücken rechts und Absicherung',player(114,148,'Wyser')+player(196,165,'RF')+player(132,100,'IV')+player(178,100,'ZM')+player(273,108,'ST')+player(245,164,'AV','defense')+run('sgwyser-v2','M123 149Q165 166 235 172')+run('sgwyser-v2','M205 160Q221 125 249 119')+run('sgwyser-v2','M181 107L160 145'));
  put('Wenn Wyser nach vorne',tacticalConcept('Vorstoss rechts, Verbindung und Absicherung',tacticPanel('VORSCHLAG','Gleichzeitig drei Aufgaben lösen',wide,'Wyser stösst vor; eine Mitspielerin bietet sich innen an, das Zentrum sichert den frei werdenden Raum.')));
  const corner=pitch('sgcorner-v2','Eckballverteidigung mit klaren Zuständigkeiten',player(324,105,'TW')+player(301,64,'IV')+player(301,151,'IV')+player(275,109,'ZM')+player(265,68,'Gegnerin','defense')+player(265,150,'Gegnerin','defense')+player(341,23,'Ecke','defense')+pass('sgcorner-v2',337,26,286,91)+run('sgcorner-v2','M301 71L286 91'));
  put('Wer geht beim Eckball',tacticalConcept('Den ersten Kontakt aktiv suchen',tacticPanel('VORSCHLAG','Zuständigkeiten beim Eckball',corner,'Eine Spielerin greift den Ball an, andere sichern zentrale Räume und zweite Bälle. Rein schematisches Beispiel.')));
 }
};
window.onhashchange=render;render();
