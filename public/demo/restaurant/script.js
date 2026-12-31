// Set to your backend or form service URL to receive real submissions.
const ENDPOINT='';
const $=s=>document.querySelector(s)||document.createElement('div'),u=(id,w=600)=>id.endsWith('.jpg')?`images/${id}`:`https://images.unsplash.com/photo-${id}?w=${w}&q=70`;
const nav=$('nav'),burger=$('#burger');
addEventListener('scroll',()=>nav.classList.toggle('solid',scrollY>40));
const toggle=o=>{nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)};
burger.onclick=()=>toggle(!nav.classList.contains('open'));$('#links').onclick=()=>toggle(false);

const menu=[
['Starters','Fig & pistachio toast','Cream cheese, toasted bread',450,'1757752463419-4f0788b2b544','Vegetarian'],
['Starters','Garden salad','Fresh leaves, house dressing',420,'1756334830608-32905156d724',''],
['Main Course','Tomato tagliatelle','Roasted tomatoes, parmesan',790,'dish-pasta-tomato.jpg','Vegetarian'],
['Main Course','Creamy fettuccine','Parmesan, fresh herbs',750,'dish-pasta-creamy.jpg',''],
['Main Course','Smoked lamb','Black garlic jus, figs',1850,'1756300217545-b9860909057b','Chef’s special'],
['Desserts','Chocolate lava cake','Vanilla ice cream, berries',480,'dish-lava-cake.jpg',''],
['Desserts','Chocolate nut slice','Chilled, toasted nuts',550,'1757519740947-eef07a74c4ab',''],
['Beverages','House coolers','Zero-proof seasonal blend',350,'1756551399655-207569477340','Vegetarian'],
['Beverages','Café latte','Single-origin espresso, steamed milk',280,'drink-latte-beans.jpg','Vegetarian']];
let cat='Starters';
function draw(){
 const list=menu.filter(d=>cat==='All'||d[0]===cat);
 $('#dishes').innerHTML=list.map(d=>`<article class="dish"><img loading="lazy" src="${u(d[4],200)}" alt="${d[1]}"><div><h3>${d[1]}</h3><p>${d[2]}</p><b>₹${d[3]}</b> <small>${d[5]}</small></div></article>`).join('')||'<p>No dishes here yet. Choose another category.</p>';
 $('#filters').innerHTML=['Starters','Main Course','Desserts','Beverages'].map(c=>`<button class="btn ghost" aria-pressed="${c===cat}">${c}</button>`).join('');
}
$('#filters').onclick=e=>{if(e.target.matches('button')){cat=e.target.textContent;draw()}};
$('#all').onclick=()=>{cat='All';draw()};draw();

[['hero-dining-room.jpg','Dining room with pendant lamps and an indoor tree'],['dish-pasta-tomato.jpg','Tagliatelle with roasted tomatoes'],['interior-arch-olive-tree.jpg','Olive tree beside a lit arch'],['drink-latte-flowers.jpg','Latte beside a vase of small white flowers'],['dish-lava-cake.jpg','Chocolate lava cake with ice cream'],['table-setting-gold-cutlery.jpg','Gold cutlery on a linen napkin'],['interior-pendant-lamps.jpg','Wooden tables under pendant lamps'],['dish-pasta-creamy.jpg','Creamy fettuccine with herbs'],['drink-latte-beans.jpg','Latte with coffee beans'],['table-setting-candle.jpg','Candlelit place setting'],['interior-evening.jpg','Dining room in the evening']].forEach(([id,alt])=>{
 const b=document.createElement('button');b.innerHTML=`<img loading="lazy" src="${u(id)}" alt="${alt}">`;
 b.onclick=()=>{const i=$('#box img');i.src=u(id,1400);i.alt=alt;$('#box').showModal()};$('#gal').append(b)});

// Sample reviews: replace with real ones before launch.
const reviews=[['Every course felt considered, and nobody hurried us.','Sample guest A'],['The risotto alone is worth the visit.','Sample guest B'],['A calm, warm room for an anniversary.','Sample guest C']];
let r=0;const show=n=>{r=(n+3)%3;$('#quote').textContent=reviews[r][0];$('#who').textContent='★★★★★  '+reviews[r][1]};
$('#prev').onclick=()=>show(r-1);$('#next').onclick=()=>show(r+1);show(0);

async function send(type,form){
 if(!ENDPOINT)return false;
 const res=await fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({type,...Object.fromEntries(new FormData(form))})});
 if(!res.ok)throw Error();return true;
}
const d=new Date();$('[name=date]').min=new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
$('#res').onsubmit=async e=>{
 e.preventDefault();const f=e.target,btn=f.querySelector('button'),m=$('#msg');
 const when=new Date(f.date.value+'T'+f.time.value);
 if(when<new Date()||when.getDay()===1){m.textContent='Choose a future time, Tuesday to Sunday.';return}
 btn.disabled=true;m.textContent='Sending your request…';
 try{const sent=await send('reservation',f);
  m.textContent=sent?`Thank you. Your request for ${f.date.value} at ${f.time.value} was sent. We’ll confirm shortly.`:'Demo mode: your details look good, but nothing was sent. Please call us to book.';
  if(sent)f.reset();
 }catch{m.textContent='We couldn’t send your request. Try again or call us.'}
 btn.disabled=false;
};
$('#news').onsubmit=async e=>{e.preventDefault();const f=e.target,p=f.querySelector('p');
 try{p.textContent=await send('newsletter',f)?'Subscribed. Thank you.':'Demo mode: sign-up isn’t connected yet.'}catch{p.textContent='Sign-up failed. Please try again.'}};
if(location.search.includes('dish=lamb'))$('[name=notes]').value='Please reserve the smoked lamb.';
