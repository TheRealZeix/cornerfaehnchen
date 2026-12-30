/* Crawlable query routes and descriptive metadata, without changing the established hash navigation. */
(()=>{
  const siteName='Cornerfähnchen';
  const defaultTitle='Cornerfähnchen – Fussballtrikots, Frauenfussball und Design';
  const defaultDesc='Digitales Fussballmuseum: DFB-Trikots der Frauen und Männer, historische Fussballtrikots, Spielerinnenporträts, Spielanalysen und eigene Designstudien.';
  const route=new URLSearchParams(window.location.search).get('seite');
  const valid=r=>/^(start|sammlung|spielerinnen|labor|kabine|ueber|trikot\/[a-z0-9-]+|labor\/[a-z0-9-]+|text\/[A-Za-z0-9]+)$/.test(r||'');
  if(route&&valid(route)&&!location.hash){
    const u=new URL(location.href);u.hash=route;history.replaceState(null,'',u.href);
  }
  function field(name,value,og=false){
    let e=document.head.querySelector('meta['+(og?'property':'name')+'="'+name+'"]');
    if(!e){e=document.createElement('meta');e.setAttribute(og?'property':'name',name);document.head.append(e);}
    e.content=value;
  }
  function concise(s){
    const t=String(s||'').replace(/\s+/g,' ').trim();
    if(t.length<=166)return t;
    const part=t.slice(0,163),cut=part.lastIndexOf(' ');
    return (cut>90?part.slice(0,cut):part).trim()+'…';
  }
  function updateSeo(){
    const hash=location.hash.slice(1)||'start', [page,id]=hash.split('/');
    const h=document.querySelector('main h1');
    let title=defaultTitle,desc=defaultDesc;
    const categories={
      sammlung:['Fussballtrikots – Trikotsammlung', 'Historische und aktuelle Fussballtrikots der deutschen Nationalmannschaften, des FC St. Gallen und weiterer Vereine. Eigene Fotos, Designgeschichte und Einordnung.'],
      spielerinnen:['Spielerinnenporträts – Frauenfussball', 'Porträts von Spielerinnen, Karriere, Spielweise und taktische Analysen aus dem Frauenfussball.'],
      labor:['Designlabor – alternative Fussballtrikots', 'Inoffizielle Trikotentwürfe und alternative Designs mit historischen und kulturellen Gestaltungsideen, visuell mit KI ausgearbeitet.'],
      kabine:['Taktikkabine – Fussballanalysen', 'Analysen von Vereinen, Nationalmannschaften und Trainern mit taktischen Skizzen und dokumentierter Datengrundlage.'],
      ueber:['Über Cornerfähnchen', 'Das unabhängige, private Fussballprojekt von Lars Bärtschi: redaktionelles Versprechen, Bildnachweise, Impressum und Datenschutz.']
    };
    if(page==='trikot'&&id){
      const k=kits.find(a=>a.id===id);
      if(k){
        const year=/^\d{4}$/.test(k.year)?k.year:'';
        title=[k.team,year,k.variant].filter(Boolean).join(' ')+' | '+siteName;
        const e=typeof trikotRedaktion==='object'?trikotRedaktion[k.id]:{};
        desc=concise([k.team,year,k.variant].filter(Boolean).join(' ')+'. '+(e?.designHistory||k.copy||e?.specimenHistory||'Fussballtrikot aus der Sammlung, mit Vorder- und Rückansicht sowie Detailaufnahmen.'));
      }
    }else if((page==='text'||(page==='labor'&&id))&&h){
      title=h.textContent.trim()+' | '+(page==='labor'?'Designlabor':'Frauenfussball')+' | '+siteName;
      const lead=document.querySelector('.article-lead, .concept-intro');
      const p=document.querySelector('.concept-detail .kit-editorial-section p, .concept-detail article p');
      desc=concise(h.textContent.trim()+'. '+(lead?.textContent||p?.textContent||defaultDesc));
    }else if(categories[page]){
      title=categories[page][0]+' | '+siteName;desc=categories[page][1];
    }
    document.title=title;field('description',desc);
    field('og:title',title,true);field('og:description',desc,true);field('og:type','website',true);
    if(/^https?:$/.test(location.protocol)){
      const base=new URL('./',location.href);
      // A real query URL for each entry. Keep fragments for the app; exclude them from canonical URLs.
      if(valid(hash)&&hash!=='start')base.searchParams.set('seite',hash);
      let canonical=document.head.querySelector('link[rel="canonical"]');
      if(!canonical){canonical=document.createElement('link');canonical.rel='canonical';document.head.append(canonical);}
      canonical.href=base.href;field('og:url',base.href,true);
      const img=document.querySelector('main .display img,main .concept-img img,main .editorial-photo img');
      const image=new URL(img?.getAttribute('src')||'bilder/platz1526.jpg',location.href);
      field('og:image',image.href,true);
    }
    const footer=document.querySelector('footer');
    if(footer&&!footer.querySelector('a[href="inhalte.html"]')){
      const a=document.createElement('a');a.href='inhalte.html';a.textContent='Inhaltsübersicht';
      (footer.querySelector('.footer-links')||footer).append(a);
    }
  }
  document.addEventListener('DOMContentLoaded',()=>{
    updateSeo();
    window.addEventListener('hashchange',updateSeo);
  });
})();