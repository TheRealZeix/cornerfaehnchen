/* V5 — ruhige Typografie, Zahlenspalten, redaktionelle Taktikskizzen */
const wueckOrigin="https://commons.wikimedia.org/wiki/File:2025-02-25_Fussball,_UEFA_Women%27s_Nations_League,_Deutschland_-_%C3%96sterreich_STP_0361.jpg";
const ccBySa="https://creativecommons.org/licenses/by-sa/4.0/";
const wueckCredit='<a class="photo-license" href="'+wueckOrigin+'" target="_blank" rel="noopener noreferrer">Steffen Prößdorf / Wikimedia Commons</a> · <a class="photo-license" href="'+ccBySa+'" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>';
const wueckFigure='<figure class="editorial-photo wueck-photo">'+photo('wueck-stp0361','Christian Wück bei Deutschland gegen Österreich am 25. Februar 2025')+'<figcaption>Christian Wück · Nations League, 25.02.2025. Bild: '+wueckCredit+' · verkleinerte Webfassung, kein inhaltlicher Eingriff.</figcaption></figure>';
function alignArticleTables(){
 document.querySelectorAll('.article-table table').forEach(table=>{
   const rows=[...table.rows];if(rows.length<2)return;
   const headers=[...rows[0].cells];headers.forEach((h,i)=>{
     const values=rows.slice(1).map(r=>r.cells[i]?.textContent.trim()).filter(Boolean);
     const heading=h.textContent.trim();
     const score=/^(Stand|Pause|Ende|Resultate|Tore|S\s*[–-]\s*U\s*[–-]\s*N|Datum|Minute|Ort|FCSG vorne\?)$/i.test(heading);
     const numeric=/^(Spiele|Siege|Remis|Niederlagen|Minuten|Starts|Tore je 90 Min\.|Punkte|Abschlüsse.*)$/i.test(heading)||values.length>0&&values.every(v=>/^(?:[−–—-]|\d[\d’'.,]*(?:\s*%|\s*Min\.?)?)$/.test(v));
     if(score||numeric){const mode=score?'center':'right';h.dataset.align=mode;rows.slice(1).forEach(r=>{if(r.cells[i])r.cells[i].dataset.align=mode});}
   });
 });
}
const uefaSweden='https://www.uefa.com/womenseuro/news/029b-1e3a26bcced7-63edd83c3a53-1000--women-s-euro-2025-analysis-sweden-exploit-transitions-to-di/';
const dfbJapan='https://www.dfb.de/news/nach-rueckstand-dfb-frauen-schlagen-japan-21/';
const fcsgZurich='https://www.fcsg.ch/pages/news/remis-gegen-die-fcz-frauen';
function ref(url,label){return '<a class="photo-license" href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+'</a>'}
function pitch(id,title,body){
 return '<svg class="tactic-pitch" viewBox="0 0 360 218" role="img" aria-label="'+title+'"><defs><marker id="'+id+'-pass" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7Z" fill="#f9f5e7"/></marker><marker id="'+id+'-run" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7Z" fill="#f0c66e"/></marker></defs><rect width="360" height="218" rx="12" fill="#234a38"/><path d="M15 15H345V203H15Z M180 15V203 M345 55H289V163H345 M345 84H323V134H345 M345 93H354V125H345" fill="none" stroke="#c4dfc3" stroke-opacity=".5" stroke-width="1.2"/><circle cx="180" cy="109" r="25" fill="none" stroke="#c4dfc3" stroke-opacity=".5" stroke-width="1.2"/><text x="20" y="31" fill="#d4e5d3" font-size="10" font-weight="600">Angriffsrichtung →</text>'+body+'</svg>';
}
function player(x,y,label,team='attack',dy=18){
 const color=team==='attack'?'#ddf3b0':'#e3ad58',textColor='#fff';
 return '<circle cx="'+x+'" cy="'+y+'" r="7" fill="'+color+'" stroke="#163024" stroke-width="1.5"/><text x="'+x+'" y="'+(y+dy)+'" text-anchor="middle" fill="'+textColor+'" font-size="11" font-weight="600" paint-order="stroke" stroke="#234a38" stroke-width="2.6">'+label+'</text>';
}
function pass(id,x1,y1,x2,y2){return '<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" fill="none" stroke="#f9f5e7" stroke-width="2.4" marker-end="url(#'+id+'-pass)"/>'}
function run(id,d){return '<path d="'+d+'" fill="none" stroke="#f0c66e" stroke-width="2.4" stroke-dasharray="5 4" marker-end="url(#'+id+'-run)"/>'}
function tacticPanel(label,title,svg,desc){return '<div class="tactic-panel"><span class="tactic-minute">'+label+'</span><h3>'+title+'</h3>'+svg+'<p>'+desc+'</p></div>'}
function diagrams(title,panels,source){return '<figure class="tactic-figure"><div class="tactic-heading"><small>Schlüsselaktionen</small><h3>'+title+'</h3></div><div class="tactic-panels">'+panels+'</div><div class="tactic-legend"><span><i class="legend-dot"></i> angreifende Spielerinnen</span><span><i class="legend-opponent"></i> Gegenspielerinnen</span><span><i class="legend-line"></i> Ballweg</span><span><i class="legend-run"></i> Laufweg</span></div><figcaption>KI-unterstützte, schematische Darstellung nach Spielanalyse; Positionen und Abstände sind illustrativ, keine Trackingdaten. Quelle: '+source+'.</figcaption></figure>'}
function afterText(prefix,html){const p=[...main.querySelectorAll('.editorial > p')].find(el=>el.textContent.startsWith(prefix));if(p)p.insertAdjacentHTML('afterend',html)}
function addSweden(){
 const a=pitch('swelead','Schüller spielt auf Wamser, Wamser bedient Brand für das 1:0',pass('swelead',88,123,164,164)+pass('swelead',181,163,266,107)+run('swelead','M108 191L168 170')+run('swelead','M218 137L264 111')+player(80,120,'Schüller')+player(174,168,'Wamser')+player(275,104,'Brand')+'<circle cx="309" cy="109" r="4" fill="#fff"/>');
 const b=pitch('sweequal','Schwedens Ausgleich: zwei Innenverteidigerinnen im Zwei gegen zwei, Asllani passt in den Lauf von Blackstenius', '<rect x="226" y="27" width="104" height="161" rx="8" fill="#a8d38d" opacity=".15"/>'+player(89,100,'Asllani')+player(174,59,'Angreiferin')+player(174,146,'Blackstenius')+player(226,68,'IV','defense',18)+player(235,143,'Knaak','defense',18)+run('sweequal','M174 137L175 102Q220 88 270 95')+pass('sweequal',98,98,264,95)+'<text x="280" y="40" text-anchor="middle" fill="#f0c66e" font-weight="700" font-size="11">Raum hinter der Kette</text><text x="128" y="189" fill="#e0ebd9" font-size="10">Aussenverteidigerinnen weit vorne</text>');
 afterText('Fünf Minuten später',diagrams('Schweden – Deutschland: das Risiko der hohen Aussenverteidigung',tacticPanel('7. MIN · 0:1','Deutschland schaltet um',a,'Schüller sichert, Wamser und Brand nutzen das Tempo.')+tacticPanel('12. MIN · 1:1','Schweden nutzt den freien Raum',b,'Die Innenverteidigerinnen stehen im Zwei gegen zwei. Blackstenius löst sich und Asllani spielt den Pass in die Tiefe.'),ref(uefaSweden,'UEFA-Videoanalyse, 13.07.2025')));
}
function addJapan(){
 const a=pitch('japan','Kössler spielt nach japanischem Ballverlust einen Pass durch die unsortierte Abwehr in den Lauf von Bühl',player(90,126,'Kössler')+player(188,85,'Abwehr','defense',-13)+player(217,154,'Abwehr','defense')+player(166,55,'Bühl','attack',-12)+run('japan','M172 59Q216 71 275 109')+pass('japan',99,123,267,108)+'<circle cx="277" cy="109" r="4" fill="#fff"/>');
 afterText('In der 62. Minute steckt',diagrams('Deutschland – Japan: eine Anspielstation verändert die Situation',tacticPanel('73. MIN · 2:1','Kössler erkennt Bühls Lauf',a,'Nach dem Ballverlust der Japanerinnen bedient Kössler Bühl durch die Abwehr.'),ref(dfbJapan,'DFB-Spielbericht, 13.10.2026')));
}
function addFCSG(){
 const scores=[['70′','1:1','Brunner','sg'],['71′','2:1','Ruf','sg'],['74′','2:2','Wildberger','zh'],['75′','3:2','Koopman','sg'],['79′','3:3','Wild','zh']];
 const t='<figure class="score-figure"><small>Spielverlauf · 14.11.2026</small><h3>Fünf Tore in neun Minuten</h3><div class="score-track" aria-label="Torfolge aus St. Galler Sicht">'+scores.map(([minute,score,name,cl])=>'<div class="score-node '+cl+'"><span>'+minute+'</span><b>'+score+'</b><span>'+name+'</span></div>').join('')+'</div><figcaption>Spielstand aus FCSG-Sicht, Minuten gemäss SFV im Rechercheanhang. '+ref(fcsgZurich,'FCSG-Spielbericht')+'.</figcaption></figure>';
 afterText('Nach einer Stunde liegt St. Gallen',t);
 const a=pitch('sgsupport','Mögliche Unterstützung der Spitze: eine Spielerin kommt entgegen, eine zweite läuft in die Tiefe',player(107,153,'Ballführende')+player(223,111,'Spitze')+player(173,174,'Option 1')+player(185,54,'Option 2')+pass('sgsupport',115,150,214,115)+run('sgsupport','M178 168L204 131')+run('sgsupport','M194 54Q234 54 278 85')+player(259,112,'Abwehr','defense',19));
 afterText('Wenn die Gegnerinnen hoch pressen', '<figure class="tactic-figure"><div class="tactic-heading"><small>Taktische Idee · hypothetisch</small><h3>Die Stürmerin nicht alleine lassen</h3></div>'+tacticPanel('VORSCHLAG','Zwei mögliche Anschlussaktionen',a,'Eine Spielerin kommt für eine kurze Ablage entgegen; die andere bietet Tiefe an.')+'<figcaption>KI-unterstützte schematische Visualisierung der im Artikel beschriebenen Idee, keine dokumentierte Spielszene.</figcaption></figure>');
}
const storyV4=story;
story=function(n){storyV4(n);alignArticleTables();if(n==='Christian'){const f=main.querySelector('.editorial-photo');if(f)f.outerHTML=wueckFigure;addSweden();addJapan()}else if(n==='FCSG')addFCSG()};
const cabinV4=cabin;
cabin=function(){cabinV4();const original=main.querySelector('a[href="#text/Christian"]');if(original){const trainer=document.createElement('div');trainer.className='analysis-card licensed-card';trainer.innerHTML='<a class="trainer-open" href="#text/Christian">'+photo('wueck-stp0361','Christian Wück beim Länderspiel gegen Österreich')+'</a><p class="tile-photo-credit">Foto: '+wueckCredit+' · Webfassung / Ausschnitt</p><a class="trainer-open" href="#text/Christian">'+tag('DFB Frauen / Trainerporträt')+'<h2>Christian Wück ↗</h2></a>';trainer.addEventListener('click',e=>{if(!e.target.closest('a'))location.hash='text/Christian'});original.replaceWith(trainer)}};
const aboutV4=about;
about=function(){aboutV4();const b=document.getElementById('bildnachweise');if(b)b.insertAdjacentHTML('beforeend','<div class="external-photo-note"><h3>Fremdbild: Christian Wück</h3><p>'+wueckCredit+'. Aufnahme vom 25. Februar 2025, verkleinerte Webfassung. Für die Kartenansicht wird der Bildausschnitt angepasst. Die Lizenz gilt für dieses Foto, nicht für die übrigen Texte, Fotos und den Aufbau von Cornerfähnchen.</p></div>')};
const renderV4=render;
render=function(){renderV4();alignArticleTables()};
window.onhashchange=render;render();