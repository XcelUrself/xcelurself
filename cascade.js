/* Rythme « cascade » : les blocs sous la ligne de flottaison sont masqués puis entrent un à un.
   Sans JavaScript, ou avec « mouvement réduit », rien n'est caché ni animé. */
(function(){
  if(!window.IntersectionObserver||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var de=document.documentElement;de.classList.add('cs');
  var vh=innerHeight,io=new IntersectionObserver(function(es){
    var vis=es.filter(function(e){return e.isIntersecting;}).sort(function(a,b){return a.boundingClientRect.top-b.boundingClientRect.top;});
    vis.forEach(function(e,i){
      var el=e.target;io.unobserve(el);
      el.style.setProperty('--cd',Math.min(i*.1,.5)+'s');
      el.classList.remove('cs-h');el.classList.add('cs-in');
      el.addEventListener('animationend',function(){el.classList.remove('cs-in');el.style.removeProperty('--cd');},{once:true});
    });
  },{threshold:.08,rootMargin:'0px 0px -6% 0px'});
  function take(el,card){
    if(!el||el.closest('.cs-skip,[hidden]'))return;
    var cs=getComputedStyle(el);
    if(cs.display==='none'||cs.position==='fixed'||cs.position==='sticky'||cs.filter!=='none'||cs.animationName!=='none')return;
    if(!/(^|\s)(rv|r)(\s|$)/.test(el.className)&&parseFloat(cs.opacity)<1)return;
    if(el.getBoundingClientRect().top<vh*.9)return;
    if(card)el.classList.add('cs-card');
    el.classList.add('cs-h');io.observe(el);
  }
  function run(){
    var secs=[].slice.call(document.querySelectorAll('main section,#contenu>section,body>section'));
    secs.forEach(function(sec,idx){
      if(idx===0||/hero|banner/.test(sec.className))return;
      var c=sec.querySelector(':scope>.wrap,:scope>.c,:scope>.container')||sec;
      [].slice.call(c.children).forEach(function(k){
        if(/^(SCRIPT|STYLE|TEMPLATE)$/.test(k.tagName)||k.classList.contains('mbar'))return;
        var cs=getComputedStyle(k),grid=(cs.display==='grid'||cs.display==='flex')&&k.children.length>=3&&!k.matches('[data-car],[role=tablist],details,nav,.tabs,.tour,.car,.car-track,.tdots,.pd-list');
        if(grid){[].slice.call(k.children).forEach(function(g){take(g,!/^(H[1-6]|P|SPAN|UL|OL)$/.test(g.tagName));});}
        else take(k,!/^(H[1-6]|P|SPAN|UL|OL)$/.test(k.tagName));
      });
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
