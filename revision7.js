
/* Six editorial additions. Word source drafts stay unchanged; web corrections are explicit. */
const editorialNew = {
 Kett:{name:'Franziska Kett',club:'FC BAYERN MÜNCHEN',team:'FC Bayern München / DFB',number:'20',stats:'Linksverteidigung · UEFA-EM-Elf 2025',photo:['kett-commons','Franziska Kett beim Nations-League-Spiel Deutschland – Schottland, 8. April 2025.','Steffen Prößdorf','2025-04-08_Fussball,_UEFA_Women%27s_Nations_League,_Deutschland_-_Schottland_STP_2131_(cropped).jpg','by-sa/4.0','Bereits zugeschnitten von 24Anonymous; Webfassung.']},
 Minge:{name:'Janina Minge',club:'VFL WOLFSBURG',team:'VfL Wolfsburg / DFB',number:'6',stats:'Innenverteidigung / Mittelfeld · Kapitäninnen-Duo',photo:['minge-commons','Janina Minge, DFB-Media-Day, 3. Juli 2023.','Steffen Prößdorf','2023-07-03_Fussball,_Frauen,_Deutsche_Nationalmannschaft,_Media_Day_1DX_6647_by_Stepro-2.jpg','by-sa/4.0','Verkleinerte Webfassung.'],extra:['minge-linder-commons','Janina Minge (links) und Sarai Linder (rechts), Jena – Wolfsburg, 14. September 2024.','Steffen Prößdorf','2024-09-14_Fu%C3%9Fball,_Frauen-Bundesliga,_FC_Carl_Zeiss_Jena_-_VfL_Wolfsburg_STP_5113_by_Stepro.jpg','by-sa/4.0','Verkleinerte Webfassung.']},
 Schertenleib:{name:'Sydney Schertenleib',club:'FC BARCELONA',team:'FC Barcelona / Schweiz',number:'6',stats:'Mittelfeld / Rechtsverteidigung · Champions League',photo:['schertenleib-commons','Sydney Schertenleib beim EM-Spiel Finnland – Schweiz in Genf, 10. Juli 2025.','LHC88','Schertenleib.png','by/4.0','Webfassung im Originalformat.'],extra:['schertenleib-barca-commons','Sydney Schertenleib beim Aufwärmen, Chelsea – Barcelona, 27. April 2025.','LHC88','End_of_warmup_2_(cropped_-_Schertenleib).png','by/4.0','Bereits zugeschnitten von Kingsif; Webfassung.']},
 Wunschkader:{name:'DFB-Wunschkader WM 2027',label:'DFB Frauen / Meinung & Taktik',photo:['dfb-2027-commons','Deutschland vor dem WM-Qualifikationsspiel gegen Österreich, 18. April 2026. Kein Foto des Wunschkaders.','Werner100359','%C3%96sterreich_vs._Deutschland_(2026-04-18_WM-Qualifikation_Europa_Frauen)_15.jpg','by-sa/4.0','Verkleinerte Webfassung.']},
 TotalerFussball:{name:'Totaler Fussball',label:'Spielphilosophie / Taktik',photo:['totalfussball-commons','Rinus Michels (rechts), Johan Cruyff und Wim Rijsbergen verlassen das Feld nach dem WM-Final Deutschland – Niederlande, 7. Juli 1974.','Bert Verhoeff / Anefo, Nationaal Archief','MichelsCruyffVerhoeff1974.jpg','zero/1.0','Verkleinerte Webfassung.']},
 Viktoria:{name:'Viktoria Berlin',label:'Vereinsporträt / Winterbilanz',photo:['viktoria-hingst-commons','Ariane Hingst (links) und Jennifer Zietz (rechts) bei der re:publica, 6. Juni 2023. Kein Spieltagsfoto.','Steffen Prößdorf','2023-06-06_Event,_Konferenz,_re-publica_1DX_5824_by_Stepro.jpg','by-sa/4.0','Verkleinerte Webfassung.'],extra:['viktoria-stadion-commons','Stadion Lichterfelde, Aufnahme vom 1. September 2012.','Fridolin freudenfett (Peter Kuley)','Lichterfelde_Stadion_Lichterfelde.jpg','by-sa/3.0','Verkleinerte Webfassung.']}
};
const newProfileIds=['Kett','Minge','Schertenleib'],newAnalysisIds=['Wunschkader','TotalerFussball','Viktoria'];
const nEsc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const commonsPage=p=>'https://commons.wikimedia.org/wiki/File:'+p[3];
const licenseURL=p=>'https://creativecommons.org/'+(p[4]==='zero/1.0'?'publicdomain/':'licenses/')+p[4]+'/';
const licenseName=p=>p[4]==='zero/1.0'?'CC0 1.0':p[4].toUpperCase().replace('BY-SA/','BY-SA ').replace('BY/','BY ').replace(/^/,'CC ');
const newCredit=p=>ref(commonsPage(p),nEsc(p[2])+' / Wikimedia Commons')+' · '+ref(licenseURL(p),licenseName(p))+' · '+nEsc(p[5]);
const newFig=p=>fig(p[0],nEsc(p[1]),nEsc(p[1])+' Bild: '+newCredit(p));
function editText(id,from,to){const a=newArticleData[id];let hits=0;for(const x of a.items){if(x.text?.includes(from)){x.text=x.text.replace(from,to);hits++}if(x.rows)for(let i=0;i<x.rows.length;i++)for(let j=0;j<x.rows[i].length;j++)if(x.rows[i][j].includes(from)){x.rows[i][j]=x.rows[i][j].replace(from,to);hits++}}return hits}
function addAfter(id,prefix,text,source){const a=newArticleData[id];const i=a.items.findIndex(x=>x.text?.startsWith(prefix));if(i>=0)a.items.splice(i+1,0,{kind:'para',text,source});}
editText('Kett','nach einem Solo','nach einem eingeleiteten Konter und Doppelpass');
editText('Kett','verlor sie später ein Laufduell gegen Paralluelo und wurde nach einem Griff an deren Haare des Feldes verwiesen','griff sie später im Laufduell mit Salma Paralluelo an deren Zopf und sah Rot');
addAfter('Kett','Kett beschreibt','Christian Wück verfolgte den Test gegen Juventus vor Ort. Wie Kett später erzählte, war diese Leistung ein wichtiger Grund für ihre erste Nominierung. Im Nachwuchs hatte sie 2023 bereits mit dem Siegtreffer in der Verlängerung des U19-EM-Halbfinals gegen Frankreich auf sich aufmerksam gemacht.',[{label:'FC Bayern: Ketts Positionswechsel',url:'https://fcbayern.com/frauen/de/news/2026/11/franziska-kett-vor-dem-duell-der-fcb-frauen-bei-paris-saint-germain'},{label:'UEFA: Talente 2024',url:'https://www.uefa.com/news/0289-19d503b22e01-86bc6eafea35-1000--ten-women-s-players-to-watch/'}]);
editText('Kett','Ligastatistik','Ligastatistik');
editText('Kett','Die Stichprobe ist begrenzt.','Die Stichprobe ist begrenzt. Die Ligadaten geben den in der ursprünglichen Recherche erfassten Anbieterstand wieder; einzelne Detailwerte liessen sich bei der erneuten Prüfung nicht unabhängig reproduzieren.');
editText('Minge','Bei der WM 2023 gehörte Minge noch nicht zum endgültigen Turnierkader.','Bei der WM 2023 gehörte Minge nicht zum endgültigen 23er-Turnierkader, reiste aber als zusätzliche 24. Spielerin mit nach Australien.');
editText('Minge','Sie bestritt anschliessend alle sechs Partien','Sie stand anschliessend in allen sechs Partien in der Startelf');
addAfter('Minge','Die am 11. Juni','Für ihre Nachwuchsleistungen wurde sie 2017 mit der Fritz-Walter-Medaille in Silber ausgezeichnet. Der DFB hob schon damals ihre Antizipation und Balleroberungen hervor.',[{label:'DFB: Fritz-Walter-Medaille 2017',url:'https://assets.dfb.de/uploads/000/148/586/original_2017_Fritz-Walter-Medaille_Brosch%C3%BCre.pdf#page=8'}]);
addAfter('Minge','Sie betont in Interviews','Auch im Polizeifussball zeigte sie sportliche Verantwortung: 2022 gewann sie mit der deutschen Polizei-Nationalmannschaft in Trondheim die Europameisterschaft und verwandelte im Final-Elfmeterschiessen gegen Norwegen. Das ergibt eine bemerkenswerte Parallele zur EM 2025.',[{label:'Deutsches Polizeisportkuratorium: EM 2022',url:'https://dpsk.de/2022/06/20/fussball-die-ergebnisse-der-epm-aus-norwegen/'},{label:'SC Freiburg: Europameistertitel im Polizeifussball',url:'https://www.scfreiburg.com/aktuell/nachrichten/frauen-maedchen/20212022/minge-und-karl-gewinnen-european-police-championship/'}]);
addAfter('Minge','Bei der WM 2023','Die offiziellen DFB-Meldungen dokumentieren beide Kaderentscheidungen.',[{label:'DFB: WM-Kader 2023',url:'https://www.dfb.de/news/detail/voss-tecklenburg-beruft-finalen-kader-fuer-die-weltmeisterschaft-253241'},{label:'DFB: Nachnominierung Olympia 2024',url:'https://www.dfb.de/news/detail/minge-fuer-oberdorf-in-olympiakader-berufen-263226'},{label:'DFB: Länderspielstatistik',url:'https://datencenter.dfb.de/personen/janina-minge/spielerin'}]);
editText('Schertenleib','Ihr Debüt bei den Profis folgte im November 2024.','Ihr Debüt bei den Profis folgte am 2. November 2024 beim 4:0 gegen Eibar, als sie in der 78. Minute Alexia Putellas ersetzte.');
addAfter('Schertenleib','Bereits in ihrer ersten Spielzeit','Die Zahlen des Barça-Spielerarchivs verdeutlichen den Fortschritt: 2024/25 waren es 838 Minuten in 23 Einsätzen und drei Tore; 2025/26 bereits 2’101 Minuten in 43 Einsätzen und acht Tore. Ihre Spielzeit erhöhte sich damit auf mehr als das Zweieinhalbfache.',[{label:'FC Barcelona: Spielerarchiv',url:'https://players.fcbarcelona.com/es/jugador/3138-sydney-schertenleib-sydney-schertenleib'},{label:'FC Barcelona: Debüt gegen Eibar',url:'https://www.fcbarcelona.com/en/news/4161932/barca-4-0-eibar-team-of-the-year-seal-another-win'}]);
addAfter('Schertenleib','Barcelona beschreibt','In der laufenden Saison 2026/27 ist sie zudem als Rechtsverteidigerin gefragt, etwa im September gegen Paris FC. Die UEFA weist bis zur Winterpause sechs Champions-League-Einsätze und 495 Minuten aus. Das unterstreicht ihre zunehmende Rolle im Klub: Nicht nur Verantwortung, sondern auch die taktische Position unterscheidet sich von der im Nationalteam.',[{label:'UEFA: Barcelona – Paris FC',url:'https://www.uefa.com/womenschampionsleague/match/2050552--barcelona-vs-paris/'},{label:'UEFA: Spielerinnenstatistik',url:'https://www.uefa.com/womenschampionsleague/clubs/players/250179162--sydney-schertenleib/'}]);
editText('Wunschkader','in einer tiefen 4-5-1-Struktur','in einem kompakten 4-5-1-Mittelfeldblock');
editText('Wunschkader','Nr. 1;','Erste Wahl;');editText('Wunschkader','Nr. 12;','Zweite Wahl;');editText('Wunschkader','Nr. 23;','Dritte Wahl;');
editText('Wunschkader','Alara Sehitler','Alara Şehitler');
editText('Viktoria','führte die Mannschaft in die 2. Bundesliga.','führte die Mannschaft zurück in die 2. Bundesliga, in der Viktoria zuletzt 2013/14 gespielt hatte. Der direkte Aufstieg wurde durch die damalige Aufstockung der Frauen-Bundesliga von zwölf auf 14 Teams ermöglicht: Fünf statt der üblichen drei Regionalliga-Aufsteiger konnten nachrücken.');
editText('Viktoria','In der ersten Zweitligasaison','In der ersten Zweitligasaison nach der Rückkehr');
addAfter('Viktoria','Diese Herausforderungen','Der DFB-Saisonreport weist für die Saison 2024/25 die durchschnittlichen Erträge und Aufwendungen der Bundesligaklubs aus. Die Zahlen geben einen Branchenvergleich, nicht das konkrete Budget von Viktoria wieder.',[{label:'DFB: Saisonreport 2024/25',url:'https://www.dfb.de/news/saisonreport-2024/2025-google-pixel-frauen-bundesliga-setzt-positive-entwicklung-fort/'}]);
addAfter('TotalerFussball','Michels und Cruyff','Die Idee hatte Vorläufer: Die UEFA verweist auf Jack Reynolds bei Ajax und die ungarische Nationalmannschaft der 1950er-Jahre. Michels entwickelte diese Tradition weiter und machte sie mit Johan Cruyff international sichtbar.',[{label:'UEFA: Rinus Michels im Profil',url:'https://www.uefa.com/uefachampionsleague/news/0230-0e94a8068d01-a93b114660e2-1000--in-profile-rinus-michels/'}]);
function newTable(rows){return '<div class="article-table"><table><thead><tr>'+rows[0].map(v=>'<th scope="col">'+nEsc(v)+'</th>').join('')+'</tr></thead><tbody>'+rows.slice(1).map(r=>'<tr>'+r.map(v=>'<td>'+nEsc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}
function newBody(a){return a.items.map(x=>x.kind==='heading'?'<h2>'+nEsc(x.text)+'</h2>':x.kind==='table'?newTable(x.rows):'<p>'+nEsc(x.text)+(x.source?' <span class="inline-refs">'+x.source.map(s=>ref(s.url,nEsc(s.label))).join(' · ')+'</span>':'')+'</p>').join('')}
function newSources(a){return '<details class="research"><summary>Recherche, Quellen und Datengrundlage</summary><ol>'+a.sources.map(s=>'<li>'+nEsc(s.text)+' '+s.links.map((u,i)=>ref(u,'Quelle'+(s.links.length>1?' '+(i+1):'')+' ↗')).join(' · ')+'</li>').join('')+'</ol></details>'}
Object.entries(editorialNew).forEach(([id,m])=>{names[id]=m.name;berichte[id]={lead:newArticleData[id].lead,title:newArticleData[id].title};if(newProfileIds.includes(id))albumCards.push({id,club:m.club,team:m.team,number:m.number,stats:m.stats,image:m.photo[0]})});
const flipBeforeNew=flip;
flip=function(d){flipBeforeNew(d);const id=albumCards[card]?.id,m=editorialNew[id];if(!m)return;const credit=$('#album-photo-credit');credit.hidden=false;credit.innerHTML='Bild: '+newCredit(m.photo);const b=$('#bio');b.querySelector('.album-stats').innerHTML='<b>'+nEsc(m.stats)+'</b><br>Stand Dezember 2026';const related=id==='Schertenleib'?'Minge':'Wunschkader';b.insertAdjacentHTML('beforeend','<br>'+link('text/'+related,id==='Schertenleib'?'Zum Porträt Janina Minge':'Zum DFB-Wunschkader','more'));const img=$('#player img');img.alt=m.photo[1];img.classList.add('editorial-card-img')};
const cabinBeforeNew=cabin;
cabin=function(){cabinBeforeNew();const rail=$('#analysis-rail');for(const id of newAnalysisIds){const m=editorialNew[id],a=newArticleData[id];rail.insertAdjacentHTML('beforeend','<div class="analysis-card licensed-card"><a class="trainer-open" href="#text/'+id+'">'+photo(m.photo[0],nEsc(m.photo[1]))+'</a><p class="tile-photo-credit">Bild: '+newCredit(m.photo)+'</p><a class="trainer-open" href="#text/'+id+'">'+tag(m.label)+'<h2>'+nEsc(m.name)+' ↗</h2><p>'+nEsc(a.lead)+'</p></a></div>')}};
function tacticalConcept(title,panels){return '<figure class="tactic-figure"><div class="tactic-heading"><small>Taktisches Modell · hypothetisch</small><h3>'+title+'</h3></div><div class="tactic-panels">'+panels+'</div><div class="tactic-legend"><span><i class="legend-dot"></i> eigene Spielerinnen</span><span><i class="legend-opponent"></i> Gegenspielerinnen</span><span><i class="legend-line"></i> möglicher Ballweg</span><span><i class="legend-run"></i> Laufweg</span></div><figcaption>KI-unterstützte, schematische Visualisierung der beschriebenen taktischen Idee; keine Trackingdaten.</figcaption></figure>'}
const dots=(arr)=>arr.map(p=>player(...p)).join('');
function shape(id,shapeType){const wide=shapeType==='424';return pitch(id,wide?'4-2-4 im Angriff':'4-4-2 gegen den Ball',dots([[35,108,'Berger'],[112,38,'Kett'],[112,80,'Knaak'],[112,130,'Minge (C)'],[112,177,'Gwinn'],[190,80,'Senß'],[190,130,'Nüsken'],[wide?276:190,38,'Bühl'],[276,80,'Schüller'],[276,130,'2. Spitze'],[wide?276:190,177,'Brand']]))}
function leftSide(id,named){const n=named?['Kett','Bühl','Senß','Knaak','Nüsken','Gwinn']:['LV','LF','ZM','IV','ZM','RV'];return pitch(id,'Linke Seite: Vorstoss im Halbraum und Absicherung',dots([[110,48,n[0]],[275,42,n[1]],[174,108,n[2]],[87,108,n[3]],[195,150,n[4]],[110,180,n[5]]])+run(id,'M117 48Q175 62 232 77')+run(id,'M169 103Q143 75 116 58')+pass(id,183,103,264,46)+player(261,105,'AV','defense')+'<text x="231" y="63" fill="#f0c66e" font-size="10" text-anchor="middle">Halbraum</text>')}
function pressModel(id){return pitch(id,'Pressing: Spitze sperrt Zentrum, Flügel rückt nach',dots([[188,72,'Spitze'],[188,143,'2. Spitze'],[150,39,'Flügel'],[150,177,'Flügel'],[88,86,'ZM'],[88,139,'ZM']])+player(280,108,'TW','defense')+player(253,45,'AV','defense')+player(255,152,'IV','defense')+run(id,'M188 67Q215 57 245 48')+run(id,'M195 140L245 148')+run(id,'M156 39L218 45')+pass(id,270,105,258,53))}
function addNewTactics(id){
 if(id==='Wunschkader'){
  afterText('Das 4-2-4 ist die Grundordnung',tacticalConcept('Zwei Grundordnungen',tacticPanel('MIT BALL','4-2-4',shape('wm424','424'),'Vier Angreiferinnen; zwei zentrale Mittelfeldspielerinnen sichern den Aufbau.')+tacticPanel('GEGEN DEN BALL','4-4-2',shape('wm442','442'),'Bühl und Brand fallen zurück, die beiden Spitzen lenken nach aussen.')));
  afterText('Ein Rückpass',tacticalConcept('Gemeinsam Druck aufbauen',tacticPanel('PRESSINGSIGNAL','Passweg nach aussen lenken',pressModel('wmpress'),'Die erste Linie sperrt das Zentrum, Flügel und Mittelfeld schieben kompakt nach.')));
  afterText('Die Absicherung ist dabei',tacticalConcept('Die linke Angriffsachse',tacticPanel('VARIANTE','Kett rückt in den Halbraum',leftSide('wmleft',true),'Bühl hält die Breite, Senß übernimmt den Rückraum; Knaak und Nüsken bleiben zur Absicherung.')));
 }else if(id==='TotalerFussball'){
  const build=pitch('totalbuild','Aufbau beginnt bei der Torhüterin',dots([[35,110,'TW'],[108,64,'IV'],[108,150,'IV'],[180,110,'ZM'],[240,43,'LF'],[240,172,'RF'],[285,109,'ST']])+pass('totalbuild',44,108,100,69)+pass('totalbuild',116,67,172,106)+run('totalbuild','M112 150L154 147'));
  const first=tacticalConcept('Die Verantwortung reicht über alle Linien',tacticPanel('MIT BALL','Aufbau gemeinsam gestalten',build,'Torhüterin bietet sich an, Abwehr und Mittelfeld schaffen Anschlussoptionen.')+tacticPanel('GEGEN DEN BALL','Verteidigung beginnt vorne',pressModel('totalpress'),'Die Stürmerinnen setzen Druck, der Block rückt gemeinsam nach.'));
  const p=main.querySelector('.editorial > h2');if(p)p.insertAdjacentHTML('beforebegin',first);
  const rotation=tacticalConcept('Rotation mit Absicherung',tacticPanel('BALLBESITZ','Aussenverteidigung rückt ein',leftSide('totalleft',false),'Die Flügelspielerin hält Breite, die Mittelfeldspielerin schliesst den Rückraum.')+tacticPanel('BALLVERLUST','Gemeinsamer Rückzug',pitch('totalback','Kompakte Rückzugsstruktur',dots([[80,50,'LV'],[80,110,'IV'],[130,145,'RV'],[155,67,'LF'],[145,110,'ZM'],[220,115,'ST']])+player(200,80,'Gegnerin','defense')+run('totalback','M155 67L117 74')+run('totalback','M145 110L107 105')),'Ballnah Druck ausüben; wenn Rückeroberung nicht gelingt, gemeinsam Ordnung herstellen.'));
  const hs=[...main.querySelectorAll('.editorial > h2')];(hs.find(h=>/Grenzen/.test(h.textContent))||hs.at(-1))?.insertAdjacentHTML('beforebegin',rotation);
 }else if(id==='Kett'){
  afterText('Voraussetzung ist eine abgestimmte',tacticalConcept('Ketts variable Rolle',tacticPanel('UNDERLAP','Innen statt aussen',leftSide('kettleft',true),'Beispielhafte Laufwege, nicht eine aufgezeichnete Spielszene.')));
 }else if(id==='Minge'){
  afterText('Beim VfL Wolfsburg wurde Minge','<figure class="score-figure"><small>Karriere in Etappen</small><h3>Sport und Verantwortung</h3><div class="career-track">'+[['2015','Bundesliga-Debüt'],['2017','U19-Kapitänin · Fritz-Walter Silber'],['2021','Polizeiausbildung abgeschlossen'],['2022','Polizei-Europameisterin'],['2024','Olympia-Bronze · Wolfsburg'],['2025','EM-Kapitänin'],['2026','VfL-Kapitäninnen-Duo']].map(([y,t])=>'<div><b>'+y+'</b><span>'+t+'</span></div>').join('')+'</div><figcaption>Stationen nach DFB, SC Freiburg, VfL Wolfsburg und Polizeisportkuratorium.</figcaption></figure>');
 }else if(id==='Schertenleib'){
  afterText('Die Zahlen des Barça-Spielerarchivs','<figure class="score-figure"><small>Spielzeit · alle Wettbewerbe laut Vereinsarchiv</small><h3>Entwicklung beim FC Barcelona</h3><div class="minute-bars"><div><span>2024/25</span><i style="width:39.9%"></i><b>838 Min.</b></div><div><span>2025/26</span><i style="width:100%"></i><b>2’101 Min.</b></div></div><figcaption>'+ref('https://players.fcbarcelona.com/es/jugador/3138-sydney-schertenleib-sydney-schertenleib','FC Barcelona, Spielerarchiv')+'</figcaption></figure>');
 }
}
const storyBeforeNew=story;
story=function(id){if(!editorialNew[id]){storyBeforeNew(id);return}const m=editorialNew[id],a=newArticleData[id],isP=newProfileIds.includes(id);
 const related=id==='Kett'?['Wunschkader','TotalerFussball']:id==='Minge'?['Wunschkader','Schertenleib']:id==='Schertenleib'?['Minge']:id==='Wunschkader'?['Kett','Minge','Potsi','TotalerFussball']:id==='TotalerFussball'?['Wunschkader','Christian','Kett']:['FCSG'];
 main.innerHTML='<article class="read editorial"><a class="more" href="#'+(isP?'spielerinnen':'kabine')+'">← '+(isP?'Spielerinnen':'Taktikkabine')+'</a><div class="article-kicker">'+tag(isP?'Spielerinnenporträt':m.label)+'</div><h1>'+nEsc(a.title)+'</h1><p class="article-meta">'+nEsc(a.meta)+'</p><p class="byline">Hendrik-Lars Bärtschi · Stand Dezember 2026</p>'+newFig(m.photo)+'<p class="article-lead">'+nEsc(a.lead)+'</p>'+newBody(a)+newSources(a)+'<hr><h2>Auch auf Cornerfähnchen</h2>'+related.map(x=>link('text/'+x,names[x],'more')).join(' ')+'</article>';
 if(isP)main.querySelector('.editorial-photo')?.classList.add('new-portrait');
 if(m.extra){const prefix=id==='Minge'?'Beim VfL Wolfsburg wurde':id==='Schertenleib'?'Barcelona beschreibt':'Viktoria trägt seine Heimspiele';afterText(prefix,newFig(m.extra))}
 addNewTactics(id);alignArticleTables();
};
const aboutBeforeNew=about;
about=function(){aboutBeforeNew();const b=$('#bildnachweise');if(b)b.insertAdjacentHTML('beforeend','<div class="external-photo-note"><h3>Fremdbilder: neue Beiträge</h3>'+Object.values(editorialNew).flatMap(m=>[m.photo,m.extra].filter(Boolean)).map(p=>'<p>'+nEsc(p[1])+' '+newCredit(p)+'</p>').join('')+'<p>Die jeweilige Lizenz gilt ausschliesslich für das Foto, nicht für die übrigen Texte und Inhalte.</p></div>')};
const renderBeforeNew=render;
render=function(){renderBeforeNew();let id=location.hash.split('/')[1];if(location.hash.startsWith('#text/')&&newProfileIds.includes(id))document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#spielerinnen'));};
window.onhashchange=render;render();

/* Einheitliche Porträts: Quellen im Rechercheanhang, Daten und Spielzüge visuell. */
const researchMeta = new Map();
const citationMarker = /\s*\[(?:\d+(?:\s*[,–—-]\s*\d+)*|[0-9]+\s*ff\.)\]/g;
const cleanNarrative = t => String(t??'').replace(citationMarker,'').replace(/\s{2,}/g,' ').trim();
function researchNote(a,t){if(!researchMeta.has(a))researchMeta.set(a,[]);const arr=researchMeta.get(a);if(!arr.includes(t))arr.push(t)}
const beforeCleanSources=newSources;
newSources=function(a){
 const notes=researchMeta.get(a)||[], extra=a.items.flatMap(x=>x.source||[]);
 const list=[...a.sources]; const seen=new Set(list.flatMap(x=>x.links));
 for(const s of extra)if(!seen.has(s.url)){list.push({text:s.label,links:[s.url]});seen.add(s.url)}
 const old=a.sources; a.sources=list;
 let h=beforeCleanSources(a);a.sources=old;
 if(notes.length)h=h.replace('</details>','<h3>Datengrundlage und Einordnung</h3><ul>'+notes.map(n=>'<li>'+nEsc(n)+'</li>').join('')+'</ul></details>');
 return h;
};
const beforeCleanTable=newTable;
function barComparison(rows){
 const nums=rows.slice(1).map(r=>Number(r[2].replace(/[^\d]/g,''))),max=Math.ceil(Math.max(...nums)/100)*100;
 return '<figure class="score-figure speed-comparison"><small>UEFA Women’s Champions League 2025/26</small><h3>Distanz über 19 km/h</h3><div class="speed-bars">'+rows.slice(1).map((r,i)=>'<div class="speed-row'+(r[0]==='Franziska Kett'?' focus':'')+'"><div class="speed-name"><b>'+nEsc(r[0])+'</b><span>'+nEsc(r[1])+'</span></div><div class="speed-track"><i style="width:'+100*nums[i]/max+'%"></i></div><b class="speed-number">'+nEsc(r[2])+'</b></div>').join('')+'</div><div class="speed-scale"><span>0 m</span><span>'+max.toLocaleString('de-CH')+' m</span></div><figcaption>Jeweiliger Spielhöchstwert der ausgewiesenen Spielerinnen in der K.-o.-Phase, ohne Verlängerung. Nicht die Höchstgeschwindigkeit oder die Saisonsumme.</figcaption></figure>';
}
newTable=function(rows){return rows[0][2]==='Distanz über 19 km/h'?barComparison(rows):beforeCleanTable(rows)};
newBody=function(a){
 return a.items.map(x=>{
   if(x.kind==='heading')return '<h2>'+nEsc(cleanNarrative(x.text))+'</h2>';
   if(x.kind==='table')return newTable(x.rows);
   let t=cleanNarrative(x.text);
   if(/^(Quelle[n]?:|Datenstand des jeweiligen|Datengrundlage:)/i.test(t)){researchNote(a,t);return ''}
   if(/^Die offiziellen DFB-Meldungen dokumentieren/.test(t))return '';
   return '<p>'+nEsc(t)+'</p>';
 }).join('');
};
const alignBeforePolish=alignArticleTables;
alignArticleTables=function(){
 alignBeforePolish();
 const numeric=/^(?:[−–—-]|[+-]?\d[\d’'.,]*(?:\s*(?:%|m|km\/h|min\.?|Minuten|Tore|Punkte|′|'|°))?(?:\s*[/:\-–]\s*\d[\d’'.,]*(?:\s*%)?)*)$/i;
 document.querySelectorAll('.editorial table').forEach(table=>{
  const rows=[...table.rows];if(rows.length<2)return;
  [...rows[0].cells].forEach((h,i)=>{
   const cells=rows.slice(1).map(r=>r.cells[i]).filter(Boolean),vals=cells.map(c=>c.textContent.trim()).filter(Boolean);
   if(vals.length&&vals.every(v=>numeric.test(v))){h.dataset.align='right';cells.forEach(c=>c.dataset.align='right')}
   else if(vals.length&&vals.filter(v=>numeric.test(v)).length>=Math.ceil(vals.length*.7)){h.dataset.align='center';cells.forEach(c=>{if(numeric.test(c.textContent.trim()))c.dataset.align='center'})}
  });
 });
};
const polishFlip=flip;
flip=function(d){
 polishFlip(d);const id=albumCards[card]?.id;
 const img=$('#player img');if(!img)return;
 img.dataset.player=id;
 if(editorialNew[id]){
  const b=$('#bio');b.querySelectorAll('a[href="#text/Minge"], a[href="#text/Wunschkader"]').forEach(a=>{if(a.textContent.includes('Zum Porträt Janina Minge')||a.textContent.includes('Zum DFB-Wunschkader')){const prev=a.previousElementSibling;if(prev?.tagName==='BR')prev.remove();a.remove()}});
 }
};
function keyScene(title,panels,caption){
 return '<figure class="tactic-figure"><div class="tactic-heading"><small>Schlüsselaktion</small><h3>'+title+'</h3></div><div class="tactic-panels">'+panels+'</div><div class="tactic-legend"><span><i class="legend-dot"></i> eigene Spielerinnen</span><span><i class="legend-opponent"></i> Gegenspielerinnen</span><span><i class="legend-line"></i> Ballweg</span><span><i class="legend-run"></i> Laufweg</span></div><figcaption>KI-unterstützte, schematische Visualisierung · '+caption+' · keine Trackingdaten.</figcaption></figure>';
}
const oldAddTactics=addNewTactics;
addNewTactics=function(id){
 oldAddTactics(id);
 if(id==='Kett'){
  const match=pitch('kettgoal','Bühl bedient Harder, Kett rückt zum Abschluss nach',player(139,46,'Bühl')+player(290,44,'Harder')+player(190,130,'Kett')+player(263,77,'AV','defense')+player(300,137,'IV','defense')+pass('kettgoal',148,46,278,44)+pass('kettgoal',283,51,288,105)+run('kettgoal','M197 128Q247 122 287 109')+'<circle cx="290" cy="106" r="4" fill="#fff"/>'+pass('kettgoal',296,106,344,109));
  afterText('Eine konkrete Szene liefert',keyScene('Nachrücken statt an der Seitenlinie bleiben',tacticPanel('25.04.2026 · 1:1','Bayern – Barcelona',match,'Bühl schickt Harder links in die Tiefe. Kett besetzt den Raum für die Rückgabe und erzielt den Ausgleich.'),'nach dem Spielbericht des FC Bayern'));
  const p=[...main.querySelectorAll('.editorial > p')].find(e=>e.textContent.startsWith('Eine konkrete Szene liefert'));
  if(p)p.textContent='Im Halbfinal-Hinspiel gegen Barcelona am 25. April 2026 zeigte Kett ihren offensiven Wert als nachrückende Linksverteidigerin. Sie glich aus, sah später nach einem Griff an Salma Paralluelos Zopf Rot.';
 }else if(id==='Minge'){
  const a=pitch('minge6','Minge im Mittelfeld vor der Abwehr',player(103,74,'IV')+player(103,146,'IV')+player(177,108,'Minge')+player(209,56,'ZM')+player(219,151,'ZM')+player(246,108,'Gegnerin','defense')+run('minge6','M181 105L224 106')+pass('minge6',112,78,169,103));
  const b=pitch('minge4','Minge rückt nach Platzverweis in die Innenverteidigung',player(90,50,'LV')+player(90,90,'IV')+player(90,130,'Minge')+player(90,178,'RV')+player(164,80,'ZM')+player(164,138,'ZM')+player(243,45,'LF')+player(243,109,'ST')+player(243,174,'RF')+player(202,124,'Gegnerin','defense'));
  afterText('Das Viertelfinale gegen Frankreich',keyScene('Minge – zwischen Mittelfeld und Abwehr',tacticPanel('VOR DEM PLATZVERWEIS','Aus dem Zentrum',a,'Minge beginnt im Mittelfeld.')+tacticPanel('NACH DEM PLATZVERWEIS','4-2-3 in Unterzahl',b,'Sie wechselt zurück in die Innenverteidigung. Das Team bekommt eine neue Struktur.'),'EM-Viertelfinal 2025, Frankreich – Deutschland; Ordnungen abstrahiert'));

 }else if(id==='Schertenleib'){
  const a=pitch('sydlate','Spätes Nachrücken aus dem offensiven Mittelfeld',player(120,110,'ZM')+player(194,128,'Sydney')+player(272,46,'Flügel')+player(300,110,'Spitze')+player(270,98,'IV','defense')+player(270,155,'IV','defense')+pass('sydlate',128,107,263,48)+run('sydlate','M201 126Q244 123 286 143')+pass('sydlate',278,50,286,135));
  const b=pitch('sydright','Rechtsverteidigung als andere Ausgangsposition',player(109,164,'Sydney')+player(107,115,'IV')+player(179,115,'ZM')+player(242,176,'RF')+player(269,123,'Gegnerin','defense')+pass('sydright',115,158,232,174)+run('sydright','M116 165L169 169'));
  afterText('Barcelona beschreibt',tacticalConcept('Zwei unterschiedliche Ausgangspositionen',tacticPanel('OFFENSIVES MITTELFELD','Spät in den Strafraum',a,'Aus dem Rückraum startet sie hinter der gegnerischen Abwehr.')+tacticPanel('RECHTSVERTEIDIGUNG','Von hinten aufbauen',b,'Als Aussenverteidigerin bietet sie Anspielstationen auf der rechten Seite und sichert die Breite.')));
 }
};
for (const id of newProfileIds) editorialNew[id].photo[5]+=' Für die Sammelkarte wird ein engerer Bildausschnitt angezeigt.';
const storyBeforePolish=story;
story=function(id){
 storyBeforePolish(id);
 const art=main.querySelector('.editorial');if(!art)return;
 if(newProfileIds.includes(id)){
   const hr=art.querySelector(':scope > hr:last-of-type');if(hr){let n=hr;while(n){const next=n.nextSibling;n.remove();n=next}}
   if(id==='Minge'){
    const details=art.querySelector('details.research ol');if(details&&!details.textContent.includes('UEFA: EM-Viertelfinal'))details.insertAdjacentHTML('beforeend','<li>UEFA: EM-Viertelfinal 2025 – taktischer Wechsel nach dem Platzverweis. '+ref('https://www.uefa.com/womenseuro/news/029b-1e46d02519c6-872433050dba-1000--france-1-1-germany-aet-5-6-pens-highlights-ann-katrin-berge/','Spielbericht')+'</li>')
   }
 }
 if(id==='Sina'){
  const a=pitch('sinaten','Hängende Spitze: Pass oder Lauf hinter die Abwehr',player(108,104,'ZM')+player(175,112,'Sina')+player(285,107,'Spitze')+player(246,68,'IV','defense')+player(246,151,'IV','defense')+pass('sinaten',117,104,166,110)+pass('sinaten',184,111,275,108)+run('sinaten','M178 120Q212 147 284 142'));
  afterText('Ich sehe sie am liebsten',tacticalConcept('Hauswirth als hängende Spitze',tacticPanel('MEINE EINSCHÄTZUNG','Zwischen den Linien',a,'Nach dem Ballgewinn bietet sie den letzten Pass oder rückt selbst in den Strafraum nach.')));
 }

 if(id==='Chantal'||id==='Flanke'){
 const scene=art.querySelector('#zweiter-pfosten'); if(scene){
 const a=pitch('wyserfar','Flanke auf den zweiten Pfosten',player(250,177,'Wyser')+player(275,115,'Spitze')+player(228,44,'2. Pfosten')+player(298,126,'IV','defense')+player(308,79,'IV','defense')+run('wyserfar','M236 47L309 68')+pass('wyserfar',258,170,309,68));
 scene.innerHTML=tacticalConcept('Der zweite Pfosten',tacticPanel('MEINE EINSCHÄTZUNG','Zwei Anspielstationen',a,'Eine Spielerin bietet sich in der Mitte an, die andere läuft zum zweiten Pfosten.'));
 }}
 if(id==='Potsi'){
  const a=pitch('potsiright','Potsi setzt sich rechts durch und legt zurück',player(180,175,'Potsi')+player(224,159,'AV','defense')+player(267,107,'Gmeineder')+run('potsiright','M188 175Q243 185 300 160')+pass('potsiright',296,156,274,115));
  const b=pitch('potsileft','Potsi zieht über links und schliesst ins lange Eck ab',player(176,45,'Potsi')+player(222,56,'Weerelts','defense')+run('potsileft','M184 46Q231 34 288 72')+pass('potsileft',295,75,344,126));
  const p=[...art.querySelectorAll(':scope > p')].find(e=>e.textContent.startsWith('Beim ersten zieht sie rechts'));
  if(p){p.textContent='Beim 2:0 der U19 gegen die Niederlande bereitete sie die Führung rechts vor und erzielte den zweiten Treffer über links.';p.insertAdjacentHTML('afterend',keyScene('Zwei Seiten, zwei Lösungen',tacticPanel('27. MIN · 1:0','Vorlage über rechts',a,'Potsi legt für Marie Gmeineder zurück.')+tacticPanel('88. MIN · 2:0','Abschluss über links',b,'Sie setzt sich durch und trifft mit links ins lange Eck.'),'DFB-Spielbericht, 04.12.2026; Positionen illustrativ'))}
 }
 // Alle Porträts behalten ihren Quellenanhang. Quellenlinks in Diagrammen werden dort gesammelt.
 if(albumCards.some(c=>c.id===id)){
  const research=art.querySelector('details.research');
  if(research){
   const links=[...art.querySelectorAll('figure:not(.editorial-photo):not(.photo-gallery figure) figcaption a, :scope > p .inline-refs a')];
   for(const a of links){if(![...research.querySelectorAll('a')].some(b=>b.href===a.href)){const p=document.createElement('p');p.append(a.cloneNode(true));research.append(p)}a.replaceWith(document.createTextNode(a.textContent))}
  }
 }
 alignArticleTables();
};
window.onhashchange=render;render();

/* Karriere in Etappen – eine durchgehende, responsive Zeitleiste. */
const careerSteps={
 Sina:[
 ['Mit 8','FC Sarina','Erste Schritte in Saanen bei den Jungs. Schon damals schulte sie den Abschluss mit beiden Füssen; ihr stärkerer Fuss ist rechts.'],
 ['Bis 2023','BSC Young Boys','U17 am Flügel und im Sturm; in der U19 auch als Linksverteidigerin. Schweizer U19-Meisterin 2023.'],
 ['2023/24','Thun Berner-Oberland','Erste AWSL-Saison, häufig rechts hinten. Drei Tore in der Auf- und Abstiegsrunde gegen Wil, Sion und Rapperswil-Jona.'],
 ['Seit Juli 2024','FC St. Gallen','Fünf Tore in 18 Ligaspielen, darunter das entscheidende 1:0 gegen Zürich in der 82. Minute.']
 ],
 Chantal:[
 ['2018','Schweizer U19','Anschlusstreffer als Rechtsverteidigerin beim 2:2 gegen Frankreich an der U19-EM.'],
 ['2021','FC Luzern','Cupsieg gegen Zürich (2:0); in der Startelf.'],
 ['2023','FC St. Gallen','Wechsel nach 137 Spielen für Luzern in der höchsten Schweizer Liga. Zunächst häufig am rechten Flügel, heute meist eine Reihe weiter hinten.']
 ],
 Potsi:[
 ['2018','SGS Essen','Wechsel aus der Jugend des SC Velbert.'],
 ['Jan. 2024','Bundesliga-Debüt','Am 29. Januar mit 16 Jahren gegen Wolfsburg.'],
 ['Nov. 2025','Deutsche U19','Erster Einsatz für die U19 nach U15, U16 und U17.'],
 ['Juli 2026','FC Bayern München','Wechsel nach 36 Bundesligaspielen für Essen; Vertrag bis Juni 2029.']
 ],
 Kett:[
 ['2023','Deutsche U19','Siegtreffer in der Verlängerung des EM-Halbfinals.'],
 ['Sommer 2024','FC Bayern München','Wechsel von der Offensive auf die Aussenverteidigung.'],
 ['März / Apr. 2025','DFB-A-Team','Erste Nominierung und Debüt gegen Schottland.'],
 ['Juli 2025','Europameisterschaft','Zwei K.-o.-Spiele; UEFA-Elf des Turniers.'],
 ['April 2026','Champions League','Ausgleich gegen Barcelona im Halbfinal-Hinspiel.']
 ],
 Minge:[
 ['2015','SC Freiburg','Bundesliga-Debüt mit 16 Jahren.'],
 ['2017','DFB-Nachwuchs','U19-Kapitänin und Fritz-Walter-Medaille in Silber.'],
 ['2021','Polizeiausbildung','Ausbildung abgeschlossen; Streifendienst in Freiburg.'],
 ['2022','Polizei-Europameisterschaft','Europameistertitel mit der deutschen Polizeiauswahl.'],
 ['Feb. 2023','DFB-A-Team','Debüt in der A-Nationalmannschaft.'],
 ['2024','Olympia und VfL Wolfsburg','Bronze in Paris und Wechsel nach Wolfsburg.'],
 ['2025','DFB-A-Team','Übernahme der Kapitänsbinde bei der EM.'],
 ['2026','VfL Wolfsburg','Kapitäninnen-Duo mit Svenja Huth.']
 ],
 Schertenleib:[
 ['Nachwuchs','FC Wädenswil / FC Zürich','Erste fussballerische Stationen.'],
 ['Bis Juni 2024','Grasshoppers','Entwicklung in der Schweiz, bereits A-Nationalspielerin vor dem Wechsel.'],
 ['Juni 2024','FC Barcelona','Wechsel nach Spanien mit 17 Jahren.'],
 ['Nov. 2024','Profidebüt','Gegen Eibar für Alexia Putellas eingewechselt.'],
 ['Sommer 2025','Erste Mannschaft','Fester Bestandteil des Profikaders.'],
 ['2025/26','Champions League','Titelgewinn mit Barcelona.']
 ]
};
function careerTimeline(id){
 const title=id==='Minge'?'Sport und Verantwortung':'Stationen auf einen Blick';
 return '<figure class="score-figure career-figure"><small>Karriere in Etappen</small><h3>'+title+'</h3><ol class="career-timeline">'+careerSteps[id].map(([y,t,d])=>'<li><span class="career-date">'+nEsc(y)+'</span><div class="career-event"><strong>'+nEsc(t)+'</strong><span>'+nEsc(d)+'</span></div></li>').join('')+'</ol><figcaption>Ausgewählte Stationen · zeitlich geordnet · Stand Dezember 2026. Quellen im Rechercheanhang.</figcaption></figure>';
}
const storyBeforeTimeline=story;
story=function(id){
 storyBeforeTimeline(id);
 if(!careerSteps[id])return;
 const art=main.querySelector('.editorial');if(!art)return;
 const old=art.querySelector('.career-track');
 if(old)old.closest('figure')?.remove();
 const heading=art.querySelector(':scope > h2');
 if(heading){
  // Ältere Porträts: Stationen-Absätze werden in die Zeitleiste integriert.
  if(['Sina','Chantal','Potsi'].includes(id)){let p=heading.nextElementSibling;while(p?.matches('p.article-bullet')){const next=p.nextElementSibling;p.remove();p=next}}
  heading.insertAdjacentHTML('afterend',careerTimeline(id));
 }
};
window.onhashchange=render;render();
