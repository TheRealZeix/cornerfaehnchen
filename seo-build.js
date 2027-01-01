/* Build the visible, crawlable content index from the public catalogue and published reports.
   Preview mode stays noindex. On the authorised domain go-live, use:
   node seo-build.js --publish https://<verified-domain>/
   This creates canonical sitemap URLs and robots.txt, and removes the preview noindex tag. */
'use strict';
const fs=require('fs');
const read=(file,pattern)=>JSON.parse(fs.readFileSync(file,'utf8').match(pattern)[1]);
const kits=read('sammlung.js',/^const kits=(\[.*?\]);/s);
const reports=read('berichte-v2.js',/^const revisedReports\s*=\s*(\{.*?\});/s);
const designs=[
 ['dfb-2018-h','DFB Herren 2018 · Historischer Vergleich'],
 ['dfb-2022-w','DFB Frauen 2022 · Jubiläumsentwurf'],
 ['dfb-2022-m','DFB Herren 2022 · Jubiläumsentwurf'],
 ['scotland','Schottland – Two Sides of a Nation'],
 ['potsi','This is Sparta – Kassandra Potsi']
];
const profiles=['Sina','Chantal','Potsi','Kett','Minge','Schertenleib'];
const analysis=['Christian','FCSG','Wunschkader','TotalerFussball','Viktoria'];
const cats=[['sammlung','Fussballtrikots – Trikotsammlung'],['spielerinnen','Spielerinnenporträts'],['labor','Designlabor'],['kabine','Taktikkabine'],['ueber','Über Cornerfähnchen']];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const route=r=>'./?'+new URLSearchParams({seite:r}).toString();
const link=(r,t)=>'<a href="'+esc(route(r))+'">'+esc(t)+'</a>';
const title=id=>reports[id].find(x=>x.mode==='article').text;
const list=entries=>'<ul>'+entries.map(([r,t])=>'<li>'+link(r,t)+'</li>').join('')+'</ul>';
const grouped=new Map();
for(const k of [...kits].sort((a,b)=>a.team.localeCompare(b.team,'de-CH')||(Number(b.year)||0)-(Number(a.year)||0))){
  if(!grouped.has(k.team))grouped.set(k.team,[]);
  grouped.get(k.team).push(['trikot/'+k.id,(/^\d{4}$/.test(k.year)?k.year+' · ':'')+k.variant]);
}
const flag=process.argv[2]==='--publish';
let base=null;
if(flag){
  base=new URL(process.argv[3]);
  if(base.protocol!=='https:'||base.hostname.endsWith('github.io')||base.pathname!=='/'||base.hash||base.search||base.username||base.password)throw Error('Verified HTTPS custom domain root required.');
}
const index=fs.readFileSync('index.html','utf8');
const preview=!flag&&/name="robots" content="noindex, nofollow"/.test(index);
if(!preview&&!flag){
  const robots=fs.existsSync('robots.txt')?fs.readFileSync('robots.txt','utf8'):'';
  const previous=robots.match(/^Sitemap:\s*(https:\/\/[^\s]+\/sitemap\.xml)\s*$/m);
  if(!previous)throw Error('Custom-domain sitemap missing; run --publish with the verified domain.');
  base=new URL('./',previous[1]);
}
const canonical=base?'<link rel="canonical" href="'+esc(new URL('inhalte.html',base).href)+'">':'';
const groupedHtml=[...grouped].map(([team,items])=>'<section class="index-group"><h3>'+esc(team)+'</h3>'+list(items)+'</section>').join('');
const html='<!doctype html>\n<html lang="de-CH"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Fussballtrikots, Spielerinnenporträts und Analysen – Inhaltsübersicht | Cornerfähnchen</title><meta name="description" content="Übersicht aller Fussballtrikots von Cornerfähnchen sowie Spielerinnenporträts, Designstudien und Taktikanalysen. Direkt nach Verein, Nationalmannschaft und Modelljahr.">'+(preview?'<meta name="robots" content="noindex, nofollow">':'')+canonical+'<link rel="stylesheet" href="stil.css"><link rel="icon" type="image/svg+xml" href="logo.svg"><style>.index-shell{max-width:1080px;margin:0 auto;padding:32px 22px 60px}.index-shell h1{font-size:clamp(31px,5vw,49px);line-height:1.12}.index-shell h2{font-size:24px;margin-top:36px}.index-shell h3{font-size:19px}.index-shell p{max-width:720px;line-height:1.6}.index-shell a{color:#254936;text-decoration:underline;text-underline-offset:3px}.index-shell li{margin:.5em 0;line-height:1.4}.index-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:20px}.index-group{border:1px solid #d3dcd1;border-radius:12px;background:#fff;padding:16px;break-inside:avoid}.index-group ul{padding-left:19px}.index-group h3{margin-top:0}</style></head><body><main class="index-shell"><p><a href="./">← Cornerfähnchen</a></p><h1>Inhaltsübersicht</h1><p>Fussball abseits des Mainstreams: Die private Trikotsammlung, Spielerinnenporträts, Designstudien und die Taktikkabine an einem Ort. Alle Beiträge und dokumentierten Modelle sind direkt abrufbar.</p><h2>Rubriken</h2>'+list(cats)+'<h2>Nationalmannschaften und Vereine</h2><p>'+kits.length+' Modelle und Varianten, geordnet nach Mannschaft und Modelljahr.</p><div class="index-grid">'+groupedHtml+'</div><h2>Spielerinnenporträts</h2>'+list(profiles.map(id=>['text/'+id,title(id)]))+'<h2>Inoffizielle Designstudien</h2>'+list(designs.map(([id,t])=>['labor/'+id,t]))+'<h2>Taktikkabine</h2>'+list(analysis.map(id=>['text/'+id,title(id)]))+'<p><a href="./">Zur Startseite</a> · '+link('ueber','Über Cornerfähnchen und Impressum')+'</p></main><script>if(location.protocol==="file:"){for(const a of document.querySelectorAll("a")){const h=a.getAttribute("href");if(h===" ./".trim()||h.startsWith("./?"))a.setAttribute("href","./index.html"+h.slice(2));}}</script><!-- Cloudflare Web Analytics --><script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon="{&quot;token&quot;:&quot;8a85276154404472b7ccc37c54005c61&quot;}"></script><!-- End Cloudflare Web Analytics --></body></html>\n';
fs.writeFileSync('inhalte.html',html);
if(base){
  const routes=[...cats.map(x=>x[0]),...kits.map(k=>'trikot/'+k.id),...profiles.concat(analysis).map(id=>'text/'+id),...designs.map(x=>'labor/'+x[0])];
  const urls=[base.href,new URL('inhalte.html',base).href,...routes.map(r=>new URL(route(r),base).href)];
  fs.writeFileSync('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>'  <url><loc>'+esc(u)+'</loc></url>').join('\n')+'\n</urlset>\n');
  fs.writeFileSync('robots.txt','User-agent: *\nAllow: /\nSitemap: '+new URL('sitemap.xml',base).href+'\n');
  fs.writeFileSync('index.html',index.replace('<meta name="robots" content="noindex, nofollow">',''));
  console.log('Published sitemap prepared for '+urls.length+' unique URLs; no deployment performed.');
}else{
  fs.writeFileSync('robots.txt','User-agent: *\nAllow: /\n');
  console.log('Content index built for '+kits.length+' shirts, '+profiles.length+' profiles, '+designs.length+' designs, '+analysis.length+' analyses; noindex='+preview+'.');
}
