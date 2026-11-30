/* Aide rapide : bouton flottant + questions fréquentes, sur toutes les pages */
(function(){
  var KB=[
    {id:'essai',t:"Que contient l'essai gratuit ?",a:"Le test de positionnement Excel (25 questions, environ 40 minutes), jusqu'à 15 stagiaires, sans engagement, en échange d'un retour d'usage court et des codes résultat. Je réponds personnellement sous 48 h ouvrées. <a href=\"simulation-excel-organismes.html#pilote\">Demander l'essai</a>"},
    {id:'diff',t:"Quelle différence entre l'essai et la licence ?",a:"L'essai donne le test de positionnement. La licence ajoute le tableau de bord formateur, la simulation complète de 35 questions adaptatives (Entraînement ou Examen, plan de révision, certificat d'entraînement), la banque de 145 questions en deux variantes, le nom de votre organisme dans le fichier, les mises à jour et l'assistance. <a href=\"simulation-excel-organismes.html#comparatif\">Voir le comparatif</a>"},
    {id:'excel',t:"Quelle version d'Excel faut-il ?",a:"Excel 2019, 2021 ou Microsoft 365, sous Windows. Excel 2019 utilise une édition dédiée (145 questions ; 8 sont différentes dans l'édition Excel 2019). Cette édition n'a pas encore été testée dans Excel 2019 : contactez-moi avant de commander. L'essai gratuit demande Excel 2021 ou Microsoft 365. Les fichiers sont prévus pour Windows uniquement."},
    {id:'prix',t:"Combien coûte la licence ?",a:"À partir de 125 € HT, selon le nombre de stagiaires et la durée. <a href=\"simulateur-licence.html\">Le simulateur de licence</a> donne la formule et le prix en cinq questions."},
    {id:'ent',t:"Formation sur mesure en entreprise ?",a:"Excel, Power Query, Power BI et PowerPoint sur vos propres fichiers, à distance, ou en présentiel et hybride dans le Grand Est. <a href=\"entreprises.html\">Page Entreprises</a> : échange de 20 minutes ou demande de programme."},
    {id:'video',t:"Formations vidéo : prix et accès ?",a:"25 formations vidéo, du gratuit à 109,99 €, avec fichiers d'exercices et sans date limite. <a href=\"formations.html\">Voir les formations</a>"},
    {id:'modeles',t:"Quels modèles Excel proposez-vous ?",a:"Échéancier Urssaf, pack photographe de mariage, carnets d'exercices qui se corrigent seuls. <a href=\"modeles-excel.html\">Voir les modèles</a>"},
    {id:'certif',t:"Le certificat est-il officiel ?",a:"Non. Les scores sont indicatifs et le certificat d'entraînement n'est pas une certification officielle. Je suis certifié MOS PowerPoint et TOSA Excel (915/1000)."},
    {id:'contact',t:"Comment vous joindre ?",a:"Par e-mail ou LinkedIn avec les boutons ci-dessous, ou en réservant un <a href=\"https://calendly.com/xcelurself/formationsmicrosoft\" target=\"_blank\" rel=\"noopener\">échange de 20 minutes</a>. Je réponds personnellement."}
  ];
  var MAIL='mr.grosj@gmail.com';
  /* Téléphone : le bouton n'apparaît qu'après avoir défilé, pour ne rien couvrir à l'arrivée (l'aide reste dans le menu) */
  var st=document.createElement('style');st.textContent='@media(max-width:800px){html:not(.tt-on) #aide-fab{opacity:0;visibility:hidden;pointer-events:none}}';document.head.appendChild(st);
  var fab=document.createElement('button');fab.id='aide-fab';fab.type='button';fab.setAttribute('aria-haspopup','dialog');fab.setAttribute('aria-label','Aide : questions fréquentes');fab.setAttribute('data-umami-event','Aide : ouvrir');
  fab.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2.5-3 4.5"/><line x1="12" y1="17.5" x2="12" y2="17.5"/></svg><span>Aide</span>';
  var dlg=document.createElement('dialog');dlg.className='aide';dlg.id='aide';dlg.setAttribute('aria-labelledby','aide-t');
  dlg.innerHTML='<div class="aide-h"><h2 id="aide-t">Une question ?</h2><button class="aide-x" type="button" aria-label="Fermer l\'aide">✕</button></div>'
   +'<p class="aide-p">Les réponses aux questions les plus fréquentes. Si la vôtre n\'y est pas, écrivez-moi : je réponds personnellement.</p>'
   +'<label class="aide-s"><span class="sr-only">Rechercher dans l\'aide</span><input id="aide-q" type="search" placeholder="Rechercher : essai, prix, Excel…" autocomplete="off" enterkeyhint="search"/></label>'
   +'<ul class="aide-l" id="aide-l"></ul><p class="aide-empty" id="aide-empty" hidden>Aucune réponse ne correspond. Écrivez-moi, je réponds personnellement.</p>'
   +'<div class="aide-c"><a class="pri" id="aide-mail" href="mailto:'+MAIL+'" data-umami-event="Aide : e-mail">M\'écrire</a><a href="https://www.linkedin.com/in/joffreygros/" target="_blank" rel="noopener" data-umami-event="Aide : LinkedIn">LinkedIn</a></div>'
   +'<p class="aide-f">Réponses rédigées à l\'avance, sans assistant automatique.</p>';
  document.body.appendChild(fab);document.body.appendChild(dlg);
  var list=dlg.querySelector('#aide-l'),q=dlg.querySelector('#aide-q'),empty=dlg.querySelector('#aide-empty'),mail=dlg.querySelector('#aide-mail'),last=null;
  function norm(t){return String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/<[^>]*>/g,' ').replace(/[^\w\s]/g,' ');}
  KB.forEach(function(k,i){
    var li=document.createElement('li');
    var b=document.createElement('button');b.type='button';b.className='aide-b';b.setAttribute('aria-expanded','false');b.id='aq'+i;b.setAttribute('aria-controls','aa'+i);
    var sp=document.createElement('span');sp.textContent=k.t;b.appendChild(sp);
    var a=document.createElement('div');a.className='aide-a';a.id='aa'+i;a.hidden=true;a.setAttribute('role','region');a.setAttribute('aria-labelledby','aq'+i);a.innerHTML=k.a;
    b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',o?'false':'true');a.hidden=o;if(!o&&window.umami)umami.track('Aide : question',{q:k.id});});
    li.appendChild(b);li.appendChild(a);list.appendChild(li);k._n=norm(k.t+' '+k.a);
  });
  function filter(){
    var t=norm(q.value).trim(),words=t?t.split(/\s+/).filter(function(w){return w.length>1;}):[],n=0;
    [].forEach.call(list.children,function(li,i){var ok=!words.length||words.every(function(w){return KB[i]._n.indexOf(w)>-1;});li.hidden=!ok;if(ok)n++;});
    empty.hidden=n>0;
    mail.href='mailto:'+MAIL+'?subject='+encodeURIComponent('Question depuis le site XcelUrself')+'&body='+encodeURIComponent('Bonjour Joffrey,\n\n'+(q.value.trim()?'Voici ma question : '+q.value.trim():"J'ai une question.")+'\n\nMerci d\'avance.');
  }
  q.addEventListener('input',filter);filter();
  window.openAide=function(){last=document.activeElement;if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');document.documentElement.style.overflow='hidden';};
  dlg.addEventListener('close',function(){document.documentElement.style.overflow='';if(last&&last.focus&&last!==document.body)try{last.focus({preventScroll:true});}catch(e){}});
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close();var l=e.target.closest&&e.target.closest('a[href^="#"]');if(l)dlg.close();});
  dlg.querySelector('.aide-x').addEventListener('click',function(){dlg.close();});
  fab.addEventListener('click',window.openAide);
  var drawer=document.getElementById('drawer');
  if(drawer){var d=document.createElement('button');d.type='button';d.className='d-aide';d.setAttribute('data-umami-event','Menu : aide');d.textContent='Une question ? Aide rapide';d.addEventListener('click',function(){if(window.closeD)closeD();var h=document.getElementById('ham');if(h)h.focus({preventScroll:true});window.openAide();});var cta=drawer.querySelector('.d-cta');drawer.insertBefore(d,cta||null);}
})();

/* Flèche « remonter » : ajoutée sur les pages qui n'en ont pas */
(function(){
  if(document.getElementById('totop'))return;
  var b=document.createElement('button');b.type='button';b.id='totop';b.className='tt-inj';b.setAttribute('aria-label','Remonter en haut de la page');b.setAttribute('data-umami-event','Remonter en haut');
  b.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>';
  document.body.appendChild(b);
  var on=false;function upd(){var s=window.scrollY>window.innerHeight*.8;if(s!==on){on=s;b.classList.toggle('show',s);}}
  window.addEventListener('scroll',upd,{passive:true});upd();
  b.addEventListener('click',function(){window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});
})();

/* Mobile : la flèche reste visible (en transparence) dès qu'on a défilé, vers le bas comme vers le haut */
(function(){
  var root=document.documentElement,on=false;
  function upd(){var s=window.innerWidth<=800&&window.scrollY>window.innerHeight*.8;if(s!==on){on=s;root.classList.toggle('tt-on',s);}}
  window.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);upd();
})();

/* Origine des demandes : ajoute ?origine=<page>.<emplacement> aux liens du formulaire d'essai (ou <source>><page>.<emplacement> si la page a été ouverte avec ?origine=<source>). Aucun stockage. */
(function(){
  var IDS=['8NxRJY','8Nxgjo'];
  var map={'index':'accueil','simulation-excel-organismes':'organismes','positionnement-entree-formation-excel':'guide','simulateur-licence':'simulateur'};
  var file=(location.pathname.split('/').pop()||'index').replace(/\.html$/,'')||'index';
  var page=map[file]||file;
  var src=(new URLSearchParams(location.search).get('origine')||'').replace(/[^a-z0-9._-]/gi,'').slice(0,40);
  function slug(t){return String(t||'lien').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,50)||'lien';}
  [].forEach.call(document.querySelectorAll(IDS.map(function(i){return 'a[href^="https://tally.so/r/'+i+'"]';}).join(',')),function(a){
    var u=a.getAttribute('href').split('?')[0];
    a.setAttribute('href',u+'?origine='+encodeURIComponent((src?src+'>':'')+page+'.'+slug(a.getAttribute('data-umami-event'))));
  });
})();

/* Acces direct au contenu, pour la navigation au clavier */
(function(){
  var main=document.querySelector('main,[role=main]');if(!main)return;
  if(!main.id)main.id='contenu';main.setAttribute('tabindex','-1');
  var st=document.createElement('style');st.textContent='.evit{position:fixed;left:.5rem;top:.5rem;z-index:1000;padding:.8rem 1.2rem;background:#2b2724;color:#fff;font:700 .85rem Montserrat,sans-serif;border-radius:4px;transform:translateY(-200%)}.evit:focus{transform:none;outline:3px solid #FE3A7E;outline-offset:2px}main:focus,[role=main]:focus{outline:none}';document.head.appendChild(st);
  var a=document.createElement('a');a.className='evit';a.href='#'+main.id;a.textContent='Aller au contenu';
  a.addEventListener('click',function(e){e.preventDefault();main.focus({preventScroll:true});main.scrollIntoView();});
  document.body.insertBefore(a,document.body.firstChild);
})();
/* Menu mobile ouvert : le clavier reste dans le menu, puis revient au bouton */
(function(){
  var drawer=document.getElementById('drawer'),ham=document.getElementById('ham');if(!drawer||!ham)return;
  var mis=[],ouvert=false;
  new MutationObserver(function(){
    var o=drawer.classList.contains('open');if(o===ouvert)return;ouvert=o;
    if(o){
      Array.prototype.forEach.call(document.body.children,function(el){
        if(el===drawer||el.contains(ham)||el.inert||/^(SCRIPT|STYLE|DIALOG)$/.test(el.tagName))return;
        el.inert=true;mis.push(el);
      });
      var premier=drawer.querySelector('a,button');if(premier)premier.focus({preventScroll:true});
    }else{
      mis.forEach(function(el){el.inert=false;});mis=[];
      var f=document.activeElement;
      if(!document.querySelector('dialog[open]')&&(!f||f===document.body||drawer.contains(f)))ham.focus({preventScroll:true});
    }
  }).observe(drawer,{attributes:true,attributeFilter:['class']});
})();
