// Set to your backend or form service URL to receive real submissions.
const ENDPOINT='';
const $=s=>document.querySelector(s)||document.createElement('div'),u=id=>`images/${id}`;
const nav=$('nav'),burger=$('#burger');
addEventListener('scroll',()=>nav.classList.toggle('solid',scrollY>40));
const toggle=o=>{nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)};
burger.onclick=()=>toggle(!nav.classList.contains('open'));$('#links').onclick=()=>toggle(false);

const menu=[["Starters", "Fig & pistachio toast", "Whipped cream cheese, honey", 450, "", ""], ["Starters", "Garden salad", "Seasonal leaves, lemon dressing", 420, "", ""], ["Starters", "Roasted tomato soup", "Basil oil, warm bread", 390, "", ""], ["Starters", "Wild mushroom bruschetta", "Garlic, thyme, parmesan", 460, "", ""], ["Main Course", "Tomato tagliatelle", "Roasted tomatoes, parmesan", 790, "dish-pasta-tomato.jpg", ""], ["Main Course", "Creamy fettuccine", "Parmesan, fresh herbs", 750, "dish-pasta-creamy.jpg", ""], ["Main Course", "Saffron risotto", "Arborio rice, aged cheese", 820, "", ""], ["Main Course", "Smoked lamb", "Black garlic jus, charred shallots", 1850, "", ""], ["Desserts", "Chocolate lava cake", "Vanilla ice cream, berries", 480, "dish-lava-cake.jpg", ""], ["Desserts", "Saffron panna cotta", "Pistachio crumble", 420, "", ""], ["Desserts", "Seasonal fruit tart", "Vanilla custard", 450, "", ""], ["Beverages", "Café latte", "Single-origin espresso, steamed milk", 280, "drink-latte-beans.jpg", ""], ["Beverages", "Cappuccino", "Thick foam, cocoa", 260, "drink-latte-flowers.jpg", ""], ["Beverages", "House cooler", "Zero-proof seasonal blend", 350, "", ""], ["Beverages", "Masala chai", "Brewed with fresh spices", 180, "", ""]];
let cat='Starters';
function draw(){
 const list=menu.filter(d=>cat==='All'||d[0]===cat);
 $('#dishes').innerHTML=list.map(d=>`<article class="dish">${d[4]?`<img src="${u(d[4])}" alt="${d[1]}">`:""}<div><h3>${d[1]}</h3><p>${d[2]}</p><b>₹${d[3]}</b> <small>${d[5]}</small></div></article>`).join('')||'<p>No dishes here yet. Choose another category.</p>';
 $('#filters').innerHTML=['Starters','Main Course','Desserts','Beverages'].map(c=>`<button class="btn ghost" aria-pressed="${c===cat}">${c}</button>`).join('');
}
$('#filters').onclick=e=>{if(e.target.matches('button')){cat=e.target.textContent;draw()}};
$('#all').onclick=()=>{cat='All';draw()};draw();

[['hero-dining-room.jpg','Dining room with pendant lamps and an indoor tree'],['dish-pasta-tomato.jpg','Tagliatelle with roasted tomatoes'],['interior-arch-olive-tree.jpg','Olive tree beside a lit arch'],['drink-latte-flowers.jpg','Latte beside a vase of small white flowers'],['dish-lava-cake.jpg','Chocolate lava cake with ice cream'],['table-setting-gold-cutlery.jpg','Gold cutlery on a linen napkin'],['interior-pendant-lamps.jpg','Wooden tables under pendant lamps'],['dish-pasta-creamy.jpg','Creamy fettuccine with herbs'],['drink-latte-beans.jpg','Latte with coffee beans'],['table-setting-candle.jpg','Candlelit place setting'],['interior-evening.jpg','Dining room in the evening']].forEach(([id,alt])=>{
 const b=document.createElement('button');b.innerHTML=`<img loading="lazy" src="${u(id)}" alt="${alt}">`;
 b.onclick=()=>{const i=$('#box img');i.src=u(id);i.alt=alt;$('#box').showModal()};$('#gal').append(b)});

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
if(location.search.includes('dish=pasta'))$('[name=notes]').value='I would like to try the creamy fettuccine.';

$('#ask').onsubmit=async e=>{e.preventDefault();const f=e.target,p=f.querySelector('[role=status]');
 try{p.textContent=await send('contact',f)?'Message sent. We’ll reply soon.':'Demo mode: your message was not sent.'}catch{p.textContent='Message failed. Please call us.'}};
