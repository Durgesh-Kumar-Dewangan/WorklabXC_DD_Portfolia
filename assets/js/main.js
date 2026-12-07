document.querySelectorAll('[data-t]').forEach(function(b){b.addEventListener('click',function(){var el=document.getElementById(b.dataset.t),o=el.classList.toggle('open');b.setAttribute('aria-expanded',o)})});
(function(){
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches,$=function(s){return document.querySelector(s)},$$=function(s){return document.querySelectorAll(s)};
/* scroll progress */
var pg=document.createElement('div');pg.className='prog';document.body.appendChild(pg);var tk=0;
function sp(){tk=0;var h=document.documentElement.scrollHeight-innerHeight;pg.style.transform='scaleX('+(h>0?Math.min(scrollY/h,1):0)+')'}
addEventListener('scroll',function(){if(!tk)tk=requestAnimationFrame(sp)},{passive:true});sp();
/* hero stage: chips + entrance */
var me=$('.me'),st=document.createElement('div');st.className='stage';me.parentNode.insertBefore(st,me);st.appendChild(me);

if(!rm){var h1=$('h1'),tx=h1.textContent.trim();h1.setAttribute('aria-label',tx);h1.innerHTML=tx.split(/\s+/).map(function(w,i){return '<span class="w" aria-hidden="true"><span style="--i:'+i+'">'+w+'</span></span>'}).join(' ');
$$('.hero .mono,.hero .lead,.hero .row,.stage').forEach(function(e,i){e.classList.add('fd');e.style.animationDelay=(.7+i*.12)+'s'})}
/* photo tilt */
if(!rm&&matchMedia('(hover:hover)').matches){var tx0=0,ty0=0,px=0,py=0,raf=0;
var tick=function(){px+=(tx0-px)*.12;py+=(ty0-py)*.12;me.style.transform='perspective(900px) rotateY('+px*10+'deg) rotateX('+-py*10+'deg)';raf=(Math.abs(tx0-px)+Math.abs(ty0-py)>.002)?requestAnimationFrame(tick):0};
st.addEventListener('pointermove',function(e){var r=st.getBoundingClientRect();tx0=(e.clientX-r.left)/r.width-.5;ty0=(e.clientY-r.top)/r.height-.5;if(!raf)raf=requestAnimationFrame(tick)});
st.addEventListener('pointerleave',function(){tx0=ty0=0;if(!raf)raf=requestAnimationFrame(tick)})}
/* card spotlight */
$$('.card').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')})});
/* reveal on scroll */
if(!rm&&'IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
$$('section .h2,section .sub,.card').forEach(function(e,i){e.classList.add('rv');e.style.setProperty('--d',(i%3)*90+'ms');io.observe(e)})}
/* tech marquee */
var it=['Python','FastAPI','LangChain','Gemini','FAISS','ChromaDB','Multi-RAG','SHAP','LIME','React','TypeScript','Supabase','PostgreSQL','Hugging Face'],all=it.concat(it,it,it),mq=document.createElement('div');mq.className='mq';mq.setAttribute('aria-hidden','true');
mq.innerHTML='<div class="mt">'+all.map(function(t){return '<span>'+t+'</span>'}).join('')+'</div>';var wk=$('#work');wk.parentNode.insertBefore(mq,wk);
/* neural-network hero canvas */
var hero=$('.hero'),cv=document.createElement('canvas');cv.id='net';hero.insertBefore(cv,hero.firstChild);
var g=cv.getContext('2d'),W=0,H=0,N=[],ms={x:-999,y:-999},run=false,vc='#7c4dff',mc='#d46bff';
function size(){var r=hero.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2),cs=getComputedStyle(document.documentElement);vc=cs.getPropertyValue('--violet').trim()||vc;mc=cs.getPropertyValue('--magenta').trim()||mc;
W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);var n=Math.round(Math.min(70,W*H/16000));N=[];
for(var i=0;i<n;i++)N.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:1+Math.random()*1.6});
if(rm){run=true;frame();run=false}}
function frame(){if(!run)return;g.clearRect(0,0,W,H);var i,j,p,q,dx,dy,d2;
for(i=0;i<N.length;i++){p=N[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1}
g.lineWidth=1;g.strokeStyle=vc;
for(i=0;i<N.length;i++){p=N[i];for(j=i+1;j<N.length;j++){q=N[j];dx=p.x-q.x;dy=p.y-q.y;d2=dx*dx+dy*dy;if(d2<16900){g.globalAlpha=(1-d2/16900)*.4;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(q.x,q.y);g.stroke()}}}
g.strokeStyle=mc;for(i=0;i<N.length;i++){p=N[i];dx=p.x-ms.x;dy=p.y-ms.y;d2=dx*dx+dy*dy;if(d2<36100){g.globalAlpha=(1-d2/36100)*.85;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(ms.x,ms.y);g.stroke()}}
g.globalAlpha=.9;g.fillStyle=vc;for(i=0;i<N.length;i++){p=N[i];g.beginPath();g.arc(p.x,p.y,p.r,0,6.2832);g.fill()}
g.globalAlpha=1;if(!rm)requestAnimationFrame(frame)}
function go(v){if(rm)return;var s=v&&!document.hidden;if(s&&!run){run=true;requestAnimationFrame(frame)}else if(!s)run=false}
var vis=true;if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;go(vis)}).observe(hero);
document.addEventListener('visibilitychange',function(){go(vis)});
hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();ms.x=e.clientX-r.left;ms.y=e.clientY-r.top});hero.addEventListener('pointerleave',function(){ms.x=ms.y=-999});
var rt;function rs(){clearTimeout(rt);rt=setTimeout(size,200)}
if('ResizeObserver' in window)new ResizeObserver(rs).observe(hero);else addEventListener('resize',rs);
matchMedia('(prefers-color-scheme:light)').addEventListener&&matchMedia('(prefers-color-scheme:light)').addEventListener('change',size);
size();go(true);
})();
(function(){
var seg=document.querySelector('.seg'),ind=seg.querySelector('i'),bs=seg.querySelectorAll('button'),mb=document.getElementById('mailbtn'),nm=document.getElementById('navmail'),cp=document.getElementById('copymail'),cur=bs[0].dataset.m;
function pos(){var b=seg.querySelector('[aria-pressed="true"]');ind.style.width=b.offsetWidth+'px';ind.style.transform='translateX('+(b.offsetLeft-4)+'px)'}
function set(b){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b)});cur=b.dataset.m;mb.href='mailto:'+cur;mb.textContent=cur;nm.href='mailto:'+cur;pos()}
bs.forEach(function(b){b.addEventListener('click',function(){set(b)})});
cp.addEventListener('click',function(){var ok=function(m){cp.textContent=m;setTimeout(function(){cp.textContent='Copy'},1600)};try{navigator.clipboard.writeText(cur).then(function(){ok('Copied')},function(){ok('Copy failed')})}catch(e){ok('Copy failed')}});
pos();addEventListener('resize',pos);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(pos);
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!rm&&'IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var t=e.target,n=+t.dataset.n,s=performance.now();(function f(now){var p=Math.min((now-s)/900,1);t.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(s)})});
document.querySelectorAll('.stat b').forEach(function(el){el.textContent='0';io.observe(el)})}
})();
var bb=document.querySelector('[data-t="bio"]');bb.addEventListener('click',function(){if(bb.getAttribute('aria-expanded')==='true')setTimeout(function(){document.getElementById('bio').scrollIntoView({behavior:'smooth',block:'nearest'})},350)});
