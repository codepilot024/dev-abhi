// Icon browser. Names load once from icons/index.js; drawings load in small files as they scroll into view.
{
const $=i=>document.getElementById(i),view=$('view'),space=$('space'),q=$('q'),pack=$('pack'),H=108;
const names=[],packOf=[],keys=[],data={},asked={};let packs=[],start=[],hits=[],sel=-1,timer,uid=0;
const load=(src,fail)=>{const s=document.createElement('script');s.src=src;s.onerror=()=>{s.remove();fail()};s.onload=()=>s.remove();document.head.append(s)};
const fileOf=id=>{let a=0,b=start.length-1;while(a<b){const m=(a+b+1)>>1;start[m]<=id?a=m:b=m-1}return a};
const raw=id=>{const f=fileOf(id);return data[f]&&data[f][id-start[f]]};
// Give repeated ids (gradients, clip paths) a unique suffix so icons don't affect each other.
const draw=id=>{const s=raw(id);if(!s||!s.includes(' id="'))return s||'';const u='_'+(++uid);return s.replace(/ id="([^"]+)"/g,` id="$1${u}"`).replace(/url\(#([^)]+)\)/g,`url(#$1${u})`).replace(/href="#([^"]+)"/g,`href="#$1${u}"`)};
const need=ids=>{for(const f of new Set(ids.map(fileOf)))if(!data[f]&&!asked[f]){asked[f]=1;load(`icons/${f}.js`,()=>{asked[f]=0;$('count').textContent='Some icons could not load. Check your connection and scroll again.'})}};
function show(){
 const cols=Math.max(3,Math.floor(view.clientWidth/118)),w=view.clientWidth/cols;
 space.style.height=Math.ceil(hits.length/cols)*H+'px';
 const a=Math.max(0,Math.floor(view.scrollTop/H)-2)*cols,b=Math.min(hits.length,(Math.ceil((view.scrollTop+view.clientHeight)/H)+2)*cols);
 const keep=document.activeElement&&document.activeElement.dataset.id;
 let h='';for(let i=a;i<b;i++){const id=hits[i];h+=`<button type="button" class="tile" data-id="${id}" title="${names[id]}" aria-pressed="${id===sel}" style="left:${i%cols*w}px;top:${Math.floor(i/cols)*H}px;width:${w}px;height:${H}px">${draw(id)||'<svg></svg>'}<span>${names[id]}</span></button>`}
 space.innerHTML=h;if(keep){const t=space.querySelector(`[data-id="${keep}"]`);if(t)t.focus({preventScroll:true})}
 clearTimeout(timer);timer=setTimeout(()=>need(hits.slice(a,b)),90);
}
function filter(){
 const words=q.value.toLowerCase().split(/[\s-]+/).filter(Boolean),p=pack.value;hits=[];
 for(let i=0;i<names.length;i++)if((p===''||packOf[i]===+p)&&words.every(x=>keys[i].includes(x)))hits.push(i);
 $('count').textContent=hits.length?hits.length.toLocaleString('en')+(hits.length===1?' icon':' icons'):'No icons match. Try a shorter word or choose All packs.';
 view.scrollTop=0;show();
}
function choose(id){sel=id;$('big').innerHTML=draw(id);$('name').textContent=names[id];$('from').textContent=packs[packOf[id]][0];$('acts').hidden=false}
const copy=async(b,t)=>{const l=b.textContent;try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch{b.textContent='Copy failed'}setTimeout(()=>b.textContent=l,1500)};
const full=()=>raw(sel).replace('<svg','<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"');
window.iconData=(f,d)=>{data[f]=d;show();if(sel>=0&&fileOf(sel)===f)choose(sel)};
window.iconIndex=d=>{start=d.start;packs=d.packs;packs.forEach(([t,pre,l],p)=>{const a=l.split(' ');for(const n of a){names.push(pre+n);packOf.push(p);keys.push((pre+n+' '+t).toLowerCase())}pack.add(new Option(`${t} (${a.length.toLocaleString('en')})`,p))});filter()};
let raf;view.addEventListener('scroll',()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(show)},{passive:true});
let t2;q.addEventListener('input',()=>{clearTimeout(t2);t2=setTimeout(filter,120)});pack.addEventListener('change',filter);
space.addEventListener('click',e=>{const t=e.target.closest('.tile');if(t){choose(+t.dataset.id);show()}});
$('c-name').onclick=e=>copy(e.target,`import { ${names[sel]} } from "icon-flux";`);
$('c-svg').onclick=e=>raw(sel)&&copy(e.target,full());
let lastW=0;new ResizeObserver(()=>{if(view.clientWidth!==lastW){lastW=view.clientWidth;show()}}).observe(view);
load('icons/index.js',()=>$('count').textContent='The icon list could not load. Reload the page to try again.');
}
