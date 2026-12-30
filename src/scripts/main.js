// All page content comes from src/data and src/content. This file only handles behaviour.
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
document.documentElement.classList.add('js');
const hide=i=>i.style.visibility='hidden';
addEventListener('error',e=>{if(e.target.tagName=='IMG')hide(e.target)},true);
$$('img[src]').forEach(i=>{if(i.complete&&!i.naturalWidth&&i.loading!='lazy')hide(i)});
$$('article').forEach(a=>a.onclick=e=>{if(!e.target.closest('button'))a.querySelector('button').click()});
$$('.q button').forEach(b=>b.onclick=()=>{const q=b.parentNode,o=!q.classList.contains('open');$$('.q').forEach(x=>{x.classList.remove('open');x.firstChild.setAttribute('aria-expanded',false)});q.classList.toggle('open',o);b.setAttribute('aria-expanded',o)});
const d=$('#dlg');let gal=[],n=0;
function open(id){const t=document.getElementById(id);if(!t)return;
const x=document.createElement('button');x.className='x';x.dataset.close='';x.textContent=d.dataset.closeLabel;
d.replaceChildren(x,t.content.cloneNode(true));d.showModal();d.scrollTop=0;document.body.style.overflow='hidden'}
d.onclose=()=>document.body.style.overflow='';
function go(s){if(!gal.length)return;n=(n+s+gal.length)%gal.length;const i=$('#gi'),c=$('#gc');i.style.visibility='';i.src=gal[n];c.textContent=c.dataset.label.replace('{n}',n+1).replace('{total}',gal.length)}
document.addEventListener('click',e=>{const t=e.target.closest('[data-case],[data-post],[data-legal],[data-close],[data-go],[data-slide],[data-need]');
if(e.target===d)return d.close();if(!t)return;const k=t.dataset;
if(k.case){open(`case-${k.case}`);gal=JSON.parse($('#gi').dataset.gallery);n=0;go(0)}
if(k.post){gal=[];open(`post-${k.post}`)}
if(k.legal){gal=[];open(`legal-${k.legal}`)}
if('close' in k)d.close();if(k.go)go(+k.go);
if(k.slide){const r=$('#track');if(!r.firstElementChild)return;const m=r.scrollWidth-r.clientWidth,w=r.firstElementChild.offsetWidth+18,x=r.scrollLeft;r.scrollTo({left:k.slide>0?(x>=m-5?0:x+w):(x<5?m:x-w)})}
if(k.need)$('[name=need]').value=k.need});
addEventListener('keydown',e=>{if(d.open&&e.key=='ArrowLeft')go(-1);if(d.open&&e.key=='ArrowRight')go(1)});
const head=$('header'),bur=$('#burger');
function menu(o){head.classList.toggle('open',o);bur.setAttribute('aria-expanded',o)}
bur.onclick=()=>menu(!head.classList.contains('open'));$$('#nav a').forEach(a=>a.onclick=()=>menu(false));
function spy(){head.classList.toggle('on',scrollY>30);let c='home';['about','services','results','insights','contact'].forEach(id=>{if($('#'+id).getBoundingClientRect().top<200)c=id});if(innerHeight+scrollY>=document.body.scrollHeight-5)c='contact';$$('#nav a').forEach(a=>a.classList.toggle('on',a.hash=='#'+c))}
addEventListener('scroll',spy,{passive:true});spy();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.classList.add('in');e.target.querySelectorAll('[data-n]').forEach(c=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;let s;const f=t=>{s??=t;const q=Math.min((t-s)/1200,1);c.textContent=(c.dataset.n*q).toFixed(c.dataset.n%1?1:0)+c.dataset.s;if(q<1)requestAnimationFrame(f)};requestAnimationFrame(f)})}),{threshold:.1});
$$('.r').forEach(x=>io.observe(x));$('#yr').textContent=new Date().getFullYear();
const ENDPOINT=''; // Paste your form service URL here (for example Formspree)
$('#form').onsubmit=async e=>{e.preventDefault();const f=e.target,s=$('#status'),msg=JSON.parse(f.dataset.messages);let bad;
[...f.elements].filter(x=>x.name).forEach(x=>{const ok=x.checkValidity()&&(!x.required||x.value.trim());x.setAttribute('aria-invalid',!ok);x.nextElementSibling.textContent=ok?'':x.type=='email'?msg.badEmail:x.type=='url'?msg.badUrl:msg.required;if(!ok)bad??=x});
if(bad){s.textContent=msg.check;return bad.focus()}
if(!ENDPOINT){s.textContent=msg.notConnected;return}
s.textContent=msg.sending;try{const r=await fetch(ENDPOINT,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});if(!r.ok)throw 0;f.reset();s.textContent=msg.sent}catch{s.textContent=msg.failed}};
