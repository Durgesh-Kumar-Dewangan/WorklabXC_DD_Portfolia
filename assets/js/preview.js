(function(){
var D=document.getElementById('pv'),B=document.getElementById('pvb'),T=document.getElementById('pvt'),K=document.getElementById('pvk'),X=document.getElementById('pvx'),TB=document.getElementById('pvtabs');
var P={"worklab": "assets/img/poster-worklab.jpg", "sherp": "assets/img/poster-sherp.jpg"},cur=null,opener=null;
var WL={k:'Screen recording',t:'video',src:'assets/video/worklab-walkthrough.mp4',poster:P.worklab,cap:'Walkthrough of the WorkLab platform: sign-in, dashboard, learning paths, practice, profile and progress, in light and dark mode.'};
var CFG={
p1:{kicker:'Preview',title:'Enterprise AI Implementation Engineer',items:[{k:'UI screenshots',t:'doc',tpl:'doc-eaie',cap:'15 screens in light and dark mode: login, dashboard, approvals inbox, run history, audit log, API registry, workflow builder and mobile layout.'}]},
p3:{kicker:'Preview',title:'Self-Healing ERP incident response',items:[{k:'Screen recording',t:'video',src:'assets/video/self-healing-erp.mp4',poster:P.sherp,loop:true,cap:'The Approvals screen: an approver signs off an incident, and the platform shows the verification result as resolved.'}]},
p5:{kicker:'Preview',title:'WorkLab3D: interactive 3D learning',items:[WL]},
p7:{kicker:'Preview',title:'WorkLaB.ai: AI-powered assessment platform',items:[WL]},
wireswift:{kicker:'Newsletter',title:'WireSwift',items:[{k:'Issues',t:'doc',tpl:'doc-wire',intro:true,cap:'Recent editions: a weekly roundup plus company deep dives, each as a one-page visual brief.'}]},
resume:{kicker:'Resume · Dec 2026',title:'Durgesh Kumar Dewangan',items:[{k:'Resume',t:'doc',tpl:'doc-resume',cap:'My latest resume (view only). The links inside it are clickable.'}]}
};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function stop(){var v=B.querySelector('video');if(v){v.pause()}}
function show(i){
 stop();B.innerHTML='';B.scrollTop=0;var it=cur.items[i];
 [].forEach.call(TB.children,function(b,j){b.setAttribute('aria-pressed',j===i)});
 if(it.t==='video'){
  var w=el('div','pvv'),v=el('video');v.controls=true;v.playsInline=true;v.preload='metadata';v.poster=it.poster;if(it.loop)v.loop=true;v.setAttribute('aria-label',cur.title+' video');v.src=it.src;
  w.appendChild(v);w.appendChild(el('p','pvc',it.cap));B.appendChild(w);return}
 if(it.intro){var nw=el('div','nw'),im=el('img');im.alt='WireSwift logo';im.width=84;im.height=84;im.src=document.querySelector('.wire img').src;var tx=el('div');
  tx.appendChild(el('p','mono','LINKEDIN NEWSLETTER \u00b7 PUBLISHED MONTHLY'));tx.appendChild(el('h4','','WireSwift: understanding innovation beyond the headlines.'));
  var tg=el('div','tags');['By Durgesh Kumar Dewangan','97 subscribers on LinkedIn (Dec 2026)','AI \u00b7 tech \u00b7 innovation'].forEach(function(x){tg.appendChild(el('span','tag',x))});tx.appendChild(tg);
  var a=el('a','btn solid','View on LinkedIn \u2197');a.href='https://www.linkedin.com/in/durgeshkumardewangan/';a.target='_blank';a.rel='noopener';tx.appendChild(a);nw.appendChild(im);nw.appendChild(tx);B.appendChild(nw)}
 var bar=el('div','pvbar'),g1=el('div','grp'),g2=el('div','grp'),cnt=el('span','mono','Page 1'),z=1,Z=[1,1.4,1.8,2.4];
 var mi=el('button','btn sq','−');mi.type='button';mi.setAttribute('aria-label','Zoom out');
 var pl=el('button','btn sq','+');pl.type='button';pl.setAttribute('aria-label','Zoom in');
 g1.appendChild(cnt);g2.appendChild(mi);g2.appendChild(pl);
 bar.appendChild(g1);bar.appendChild(g2);B.appendChild(bar);
 B.appendChild(el('p','pvc pvn',it.cap));
 var pgs=el('div','pgs');pgs.appendChild(document.getElementById(it.tpl).content.cloneNode(true));B.appendChild(pgs);
 var pages=pgs.querySelectorAll('.pg'),n=pages.length,zi=0;cnt.textContent='Page 1 / '+n;
 function setZ(d){zi=Math.max(0,Math.min(Z.length-1,zi+d));pgs.style.width=(Z[zi]*100)+'%';mi.disabled=zi===0;pl.disabled=zi===Z.length-1}
 mi.onclick=function(){setZ(-1)};pl.onclick=function(){setZ(1)};setZ(0);
 var tk=0;B.onscroll=function(){if(tk)return;tk=requestAnimationFrame(function(){tk=0;var br=B.getBoundingClientRect(),y=br.top+B.clientHeight*.35,k=0;for(var j=0;j<n;j++){if(pages[j].getBoundingClientRect().top<=y)k=j}cnt.textContent='Page '+(k+1)+' / '+n})}
}
function open(key,from){
 cur=CFG[key];if(!cur)return;opener=from;K.textContent=cur.kicker;T.textContent=cur.title;
 TB.innerHTML='';TB.hidden=cur.items.length<2;
 cur.items.forEach(function(it,i){var b=el('button','btn',it.k);b.type='button';b.onclick=function(){show(i)};TB.appendChild(b)});
 show(0);if(!D.open)D.showModal();X.focus({preventScroll:true});B.scrollTop=0;requestAnimationFrame(function(){B.scrollTop=0;if(B.onscroll)B.onscroll()})
}
document.addEventListener('click',function(e){var b=e.target.closest('[data-pv]');if(b){e.preventDefault();open(b.dataset.pv,b)}});
X.addEventListener('click',function(){D.close()});
B.addEventListener('contextmenu',function(e){if(e.target.closest('.pgs'))e.preventDefault()});B.addEventListener('dragstart',function(e){e.preventDefault()});
D.addEventListener('click',function(e){if(e.target===D)D.close()});
D.addEventListener('close',function(){stop();B.innerHTML='';B.onscroll=null;if(opener&&opener.focus)opener.focus({preventScroll:true})});
})();
