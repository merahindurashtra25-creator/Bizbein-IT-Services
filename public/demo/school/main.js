const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const menu=$('#menu');menu.onclick=()=>menu.setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
const top_=$('#top');addEventListener('scroll',()=>top_.hidden=scrollY<500);top_.onclick=()=>scrollTo({top:0});
if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target);
 $$('[data-count]',e.target).forEach(el=>{const end=+el.dataset.count;let i=0;const step=()=>{el.textContent=Math.round(end*++i/40);if(i<40)requestAnimationFrame(step)};if(end)step()})}),{threshold:.05});
 $$('main section').forEach(s=>{s.classList.add('reveal');io.observe(s)});}
$$('.tabs button').forEach(b=>b.onclick=()=>{const sec=b.closest('section');$$('.tabs button',sec).forEach(x=>x.setAttribute('aria-pressed',x===b));$$('[data-cat]',sec).forEach(i=>i.hidden=b.dataset.filter!=='all'&&i.dataset.cat!==b.dataset.filter)});
const box=$('#lightbox');if(box){let list=[],n=0;const show=i=>{n=(i+list.length)%list.length;const im=$('img',list[n]);$('img',box).src=im.src;$('img',box).alt=im.alt;$('p',box).textContent=$('span',list[n]).textContent};
 $$('.shot').forEach(s=>s.onclick=()=>{list=$$('.shot:not([hidden])');show(list.indexOf(s));box.showModal()});
 $$('[data-step]',box).forEach(b=>b.onclick=()=>show(n+ +b.dataset.step));$('[data-close]',box).onclick=()=>box.close();
 box.onkeydown=e=>{if(e.key==='ArrowLeft')show(n-1);if(e.key==='ArrowRight')show(n+1)}}
$$('form').forEach(f=>f.onsubmit=async e=>{e.preventDefault();f.classList.add('tried');const out=$('[role=status]',f);if(!f.reportValidity())return;
 const d=new FormData(f),{endpoint,email}=document.body.dataset;
 if(!endpoint){location.href=`mailto:${email}?subject=${encodeURIComponent(f.dataset.kind+' enquiry')}&body=${encodeURIComponent([...d].map(([k,v])=>k+': '+v).join('\n'))}`;out.textContent='Your email app should open. Press send there to deliver the enquiry.';return}
 out.textContent='Sending…';try{const r=await fetch(endpoint,{method:'POST',body:d,headers:{Accept:'application/json'}});if(!r.ok)throw 0;f.reset();f.classList.remove('tried');out.textContent='Enquiry sent.'}catch{out.textContent='Could not send. Please try again or call the school.'}});

const fb=i=>{if(i.dataset.fallback&&i.getAttribute('src')!==i.dataset.fallback)i.src=i.dataset.fallback};addEventListener('error',e=>e.target.tagName==='IMG'&&fb(e.target),true);$$('img[data-fallback]').forEach(i=>i.complete&&!i.naturalWidth&&fb(i));

const root=document.documentElement,th=$('#theme'),dark=on=>{root.dataset.theme=on?'dark':'light';th.setAttribute('aria-pressed',on);th.textContent=on?'Light mode':'Dark mode'};
try{dark(localStorage.getItem('theme')==='dark')}catch{}
th.onclick=()=>{const on=root.dataset.theme!=='dark';dark(on);try{localStorage.setItem('theme',on?'dark':'light')}catch{}};
const sd=$('#search'),q=$('#q');$('#find').onclick=()=>{sd.showModal();q.focus()};$('#shut').onclick=()=>sd.close();
q.oninput=()=>{let n=0;$$('li',sd).forEach(l=>{l.hidden=!l.textContent.toLowerCase().includes(q.value.trim().toLowerCase());n+=!l.hidden});$('#none').hidden=n>0};
$$('a',sd).forEach(a=>a.addEventListener('click',()=>sd.close()));
addEventListener('scroll',()=>$('#progress').style.width=100*scrollY/Math.max(1,root.scrollHeight-innerHeight)+'%');
$$('.countdown').forEach(c=>{const now=Date.now(),o=new Date(c.dataset.open),e=new Date(c.dataset.close),days=d=>Math.ceil((d-now)/864e5);
 c.textContent=now<o?`Admissions for 2027–28 open in ${days(o)} days`:now<=e?`Admissions are open. Days left to apply: ${days(e)}`:'Admissions for 2027–28 have closed. Contact us about vacancies.'});
const dob=$('#dob');if(dob)dob.onchange=()=>{const d=new Date(dob.value),out=$('#class-result');if(!dob.value){out.textContent='';return}
 const age=2027-d.getFullYear()-(d.getMonth()>2?1:0);out.textContent=age<3?'Not yet eligible: Nursery starts at age 3.':age>17?'Please contact the office about this age.':'Suggested class: '+(['Nursery','LKG','UKG'][age-3]||'Class '+(age-5))};
$$('.home h1').forEach(h=>h.innerHTML=h.textContent.split(' ').map((w,i)=>`<span style="--i:${i}">${w}</span>`).join(' '));

document.querySelector('.bar').insertAdjacentHTML('beforebegin','<div class="topline"><span>Admissions enquiries for 2027–28</span><span><a href="tel:+910000000000">Call us</a> &nbsp; <a href="mailto:info@example.com">Email us</a></span></div>');
$('.brand').insertAdjacentHTML('afterbegin','<svg class="crest" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="20" fill="#16425b"/><path d="M9 27a11 11 0 0 1 22 0z" fill="#f2b134"/><path d="M20 7v6M9 12l4 4M31 12l-4 4M7 31h26" stroke="#f2b134" stroke-width="2.5" stroke-linecap="round"/></svg>');
$('#nav').insertAdjacentHTML('beforeend','<a class="apply" href="admissions.html#enquiry-form">Apply now</a>');
