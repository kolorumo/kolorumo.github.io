{
const all=(s,r=document)=>[...r.querySelectorAll(s)],calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* rabisco por baixo do lápis escolhido */
all('nav a').forEach(a=>{const i=document.createElement('i');i.innerHTML='<svg width="100%" height="14" viewBox="0 0 160 14" preserveAspectRatio="none"><path d="M4 8Q14 1 24 8T44 8T64 8T84 8T104 8T124 8T144 7L156 5" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>';a.append(i)});

/* olhinhos: seguem o rato ou o dedo; sem ninguém por perto, olham à volta */
let olhos=[],px=innerWidth/2,py=innerHeight*.7,raf=0,ultimo=0;
const olha=()=>{raf=0;olhos.forEach(g=>{const r=g.parentNode.getBoundingClientRect(),dx=px-(r.left+r.width/2),dy=py-(r.top+r.height/2),d=Math.hypot(dx,dy)||1,k=Math.min(1,d/160)*21;g.setAttribute('transform',`translate(${(dx/d*k).toFixed(1)} ${(dy/d*k).toFixed(1)})`)})};
const vai=(x,y)=>{px=x;py=y;if(!raf)raf=requestAnimationFrame(olha)};
/* desenhinhos do céu: ganham cor quando se passa por eles */
const FORMAS=[r=>`<polygon points="${[...Array(10)].map((_,i)=>{const q=i%2?r*.45:r;return (q*Math.sin(i*Math.PI/5)).toFixed(1)+','+(-q*Math.cos(i*Math.PI/5)).toFixed(1)}).join(' ')}"/>`,
 r=>`<path d="M${r*.35} ${-r*.94}A${r} ${r} 0 1 0 ${r*.35} ${r*.94}A${r} ${r} 0 0 1 ${r*.35} ${-r*.94}Z"/>`,
 r=>`<path d="M0 ${-r}Q${r*.18} ${-r*.18} ${r} 0Q${r*.18} ${r*.18} 0 ${r}Q${-r*.18} ${r*.18} ${-r} 0Q${-r*.18} ${-r*.18} 0 ${-r}Z"/>`,
 r=>`<path d="M0 ${r*.9}C${-r*1.3} ${r*.1} ${-r*.8} ${-r*1.1} 0 ${-r*.35}C${r*.8} ${-r*1.1} ${r*1.3} ${r*.1} 0 ${r*.9}Z"/>`,
 r=>`<circle r="${r*.35}"/>`];
const TINTAS=['#ff6fa5','#ffd23f','#a06cf5','#ff9f43','#3db4f2'],ceu=document.getElementById('ceu');let est=[];
const semeia=()=>{const m=ceu.parentNode.getBoundingClientRect(),W=m.width,H=m.height,P=W<700?84:104;let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
 const v=document.querySelector('main'),cheio=all('h1,h2,h3,p,.cara,img,.tv,.livro,.carta,.fala,.btn,.colina,.fim,.tablet',v).map(e=>{const r=e.getBoundingClientRect();return[r.left-m.left-17,r.top-m.top-15+(e.className==='colina'?50:0),r.right-m.left+17,r.bottom-m.top+15]});
 est=[];let h='';for(let y=P*.4,l=0;y<H;y+=P*.82,l++)for(let x=(l%2?P*.5:0)+P*.2;x<W;x+=P){const X=x+rnd()*P*.4,Y=y+rnd()*P*.4,r=8+rnd()*6,f=Math.floor(rnd()*5),a=Math.round(rnd()*50-25);if(X<16||X>W-16||Y<16||Y>H-16||cheio.some(c=>X>c[0]&&X<c[2]&&Y>c[1]&&Y<c[3]))continue;est.push([X,Y]);h+=`<g transform="translate(${X.toFixed(0)} ${Y.toFixed(0)}) rotate(${a})">${FORMAS[f](r)}</g>`}
 ceu.innerHTML=h;est.forEach((e,i)=>e.push(ceu.children[i]))};
const pinta=(x,y)=>{const m=ceu.getBoundingClientRect();x-=m.left;y-=m.top;est.forEach((e,i)=>{if(e[2]&&Math.hypot(e[0]-x,e[1]-y)<46){e[2].style.fill=TINTAS[i%5];e[2].classList.add('cor');e[2]=0}})};
const mexe=e=>{ultimo=Date.now();vai(e.clientX,e.clientY);pinta(e.clientX,e.clientY)};
addEventListener('pointermove',mexe,{passive:true});addEventListener('pointerdown',mexe,{passive:true});
addEventListener('touchmove',e=>{const t=e.touches[0];mexe(t)},{passive:true});
if(!calmo)setInterval(()=>{if(Date.now()-ultimo>3500)vai(Math.random()*innerWidth,innerHeight*(.2+Math.random()*.8))},2200);

olhos=all('.pupila').filter(g=>g.getBoundingClientRect().width);olha();
let t=0;new ResizeObserver(()=>{clearTimeout(t);t=setTimeout(semeia,120)}).observe(ceu.parentNode);document.fonts?.ready.then(semeia);semeia();
/* livro em grande: abre na capa e vira-se sozinho; tocar vira outra vez */
all('.livro button').forEach(b=>b.onclick=()=>{const i=b.querySelector('img'),d=document.createElement('dialog');d.id='grande';
 d.innerHTML=`<button class="x" aria-label="${document.body.dataset.fechar}">×</button><button class="v" aria-label="${b.getAttribute('aria-label')}"><span><img src="${i.dataset.f}" alt="${i.alt}"><img src="${i.dataset.o}" alt=""></span></button>`;
 const s=d.querySelector('span'),v=setTimeout(()=>s.classList.add('on'),calmo?0:600);document.body.append(d);d.showModal();d.querySelector('.v').focus();
 d.onclick=e=>{clearTimeout(v);if(e.target.closest('.v'))s.classList.toggle('on');else d.close()};d.onclose=()=>{d.remove();b.focus()}});
/* vídeo: só se pede ao YouTube quando se carrega no play */
all('[data-yt]').forEach(a=>a.onclick=e=>{if(e.ctrlKey||e.metaKey||a.classList.contains('on'))return;e.preventDefault();const f=document.createElement('iframe');
 f.src=`https://www.youtube-nocookie.com/embed/${a.dataset.yt}?list=PLclhLVI7X1h0&autoplay=1&rel=0`;f.title=a.getAttribute('aria-label');f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;
 const s=document.createElement('span');s.className='ecra play on';s.append(f);a.replaceWith(s)});
/* loja da Amazon do país de quem visita: primeiro o fuso horário (diz onde a pessoa está), depois a língua da página.
   A língua do navegador não serve: um computador em inglês em Portugal ia parar à Amazon.com. */
{let z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
 const pg=document.documentElement.lang,daPg=pg==='fr'?'fr':pg==='pt'||pg==='es'?'es':'com';
 const quer=/Lisbon|Madeira|Azores|Madrid|Canary|Ceuta|Andorra/.test(z)?'es':/Paris|Brussels|Luxembourg|Monaco/.test(z)?'fr':/Berlin|Busingen|Vienna|Zurich/.test(z)?'de':/London|Dublin|Belfast|Jersey|Guernsey|Isle_of_Man/.test(z)?'co.uk':/^America|^US|^Canada|Honolulu/.test(z)?'com':daPg;
 all('[data-asin]').forEach(a=>{const q=a.dataset.stores.split(' ').includes(quer)?quer:'com';a.href=q==='com'&&a.dataset.com||`https://www.amazon.${q}/dp/${a.dataset.asin}`});
 all('[data-loja]').forEach(b=>b.textContent='.'+quer);all('.lojas a').forEach(a=>a.hidden=a.textContent==='.'+quer)}
all('.lang a').forEach(a=>a.addEventListener('click',()=>{try{localStorage.setItem('kolorumo-lang',a.dataset.l)}catch(e){}}));
addEventListener('click',e=>all('.lang[open]').forEach(d=>d.contains(e.target)||d.removeAttribute('open')));
}
