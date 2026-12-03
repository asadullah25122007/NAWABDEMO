function load(v){if(!v.src&&v.dataset.src){v.src=v.dataset.src;v.load()}return v}
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){load(v);if(v.dataset.v!=='walk'&&!reduce)v.play().catch(()=>{})}else if(v.dataset.v!=='walk')v.pause()}),{rootMargin:'200px'});
document.querySelectorAll('video').forEach(v=>io.observe(v));
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(e=>rv.observe(e));
// nav
const burger=document.querySelector('.burger'),links=document.querySelector('.links');
burger.onclick=()=>{const o=links.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
links.onclick=e=>{if(e.target.tagName==='A')links.classList.remove('open')};
// parallax + scroll story
const par=document.querySelector('.hero .par'),track=document.getElementById('track'),wv=document.querySelector('[data-v=walk]'),steps=[...document.querySelectorAll('.step')],dots=[...document.querySelectorAll('.dots b')];
let target=0,cur=0,last=-1;
function onScroll(){
 const y=scrollY;if(par&&!reduce&&y<innerHeight*1.2)par.style.transform=`translateY(${y*.25}px)`;
 const r=track.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));target=p;
 const i=Math.min(steps.length-1,Math.floor(p*steps.length));
 if(i!==last){last=i;steps.forEach((s,j)=>s.classList.toggle('on',j===i));dots.forEach((d,j)=>d.classList.toggle('on',j===i))}
}
function tick(){cur+=(target-cur)*.12;if(wv.readyState>1&&wv.duration)wv.currentTime=Math.min(wv.duration-.05,cur*wv.duration);requestAnimationFrame(tick)}
addEventListener('scroll',onScroll,{passive:true});onScroll();
if(!reduce)requestAnimationFrame(tick);else{wv.addEventListener('loadeddata',()=>wv.currentTime=1)}
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)load(wv)}),{rootMargin:'600px'}).observe(track);
// menu
const M={
'Biryani & Pulao':[['Chicken Biryani','Plate 250 · Half 450 · 1 kg 850'],['Plain Biryani','Plate 170 · Half 340 · 1 kg 680'],['Beef Biryani','Plate 350 · Half 600 · 1 kg 1,200'],['Chicken Pulao','Plate 250 · Half 450 · 1 kg 850'],['Plain Pulao','Plate 170 · Half 340 · 1 kg 680'],['Chicken Haleem','Plate 170 · Half 340 · 1 kg 680'],['Paya (Regular)','350'],['Nihari Single','400'],['Nihari Special','500']],
'Daily Sindhi':[['Chicken Qorma',250],['Chicken Kofta',300],['Qeema',300],['Kaleji',200],['Mix Sabzi',150],['Sada Chana',150],['Anda Chana',200],['Murgh Chana',250],['Daal Chawal',250],['Daal Gosht',350],['Aloo Gosht',350],['Daal Chana',150],['Daal Mash',170],['Daal Moong',150],['Daal Ghotala',200],['Kari Pakora',200],['Anda Tamatar',200],['Single Egg',50],['Extra Chicken',100]],
'BBQ Platters':[['2 Person Platter','Rice 450 g, chicken tikka, Turkish kebab, 2 paratha','999'],['4 Person Platter','Rice 900 g, tikka leg, Turkish kebab, seekh boti, beef seekh kebab, 4 paratha','1,799'],['Family Platter (6 Person)','Tikkas, kebabs, boti, 1 kg rice, 1.5 L cold drink, 6 paratha, rice refill free','3,333'],['Fast Food Family Platter','Zinger burger, crispy roll, club sandwich, loaded fries, leg broast, 1.5 L drink, sauces','2,000']],
'Fast Food & Rolls':[['Zinger Burger',400],['Double Decker Zinger',650],['Chicken Patty Burger',400],['Beef Patty Burger',400],['Broast Leg',500],['Broast Chest',500],['Broast Full',1800],['Club Sandwich',400],['BBQ Sandwich',450],['Crispy Sandwich',450],['Nawab Special Sandwich',500],['Beef Boti Chatni Roll',250],['Chicken Reshmi Roll',250],['Zinger Roll',250],['Zinger Jumbo Roll',450],['Shapar Roll',700]],
'Pizza':[['Pizza','Supreme, Creamy Tikka, Fajita, Pepperoni Passion, BBQ Rang, Cheese Lover, Dynamite Blast, Nawab Special, Spicy Italian, Malai Boti','Small 350 · Regular 700 · Large 1,100'],['Mexican Sandwich Pizza','','Regular 800 · Large 1,400']],
'Chinese':[['Schezwan Chicken with Rice',700],['Kung Pao Chicken with Rice',700],['Chicken Shashlik with Rice',700],['Dragon Chicken with Rice',700],['Chicken Chilli Dry with Rice',700],['Chicken Chowmein',700],['Chicken Fried Rice',500],['Egg Fried Rice',400],['Chicken Corn Soup',350],['Hot & Sour Soup',350],['Chicken Dumplings',500]]};
const tabs=document.getElementById('tabs'),grid=document.getElementById('grid');
const fmt=x=>typeof x==='number'?'Rs '+x.toLocaleString('en-US'):/^[\d,]+$/.test(x)?'Rs '+x:x;
function show(k){[...tabs.children].forEach(t=>t.setAttribute('aria-selected',t.textContent===k));
 grid.innerHTML='';grid.style.animation='none';grid.offsetWidth;grid.style.animation='';
 M[k].forEach(it=>{const d=document.createElement('div');d.className='item';const two=it.length===2,three=it.length===3;
  const name=it[0],sub=three?it[1]:'',price=three?it[2]:it[1];
  const long=typeof price==='string'&&price.includes('·');
  d.innerHTML=`<div><b>${name}</b>${sub?`<small>${sub}</small>`:''}${long?`<small>${price}</small>`:''}</div>${long?'':`<em>${fmt(price)}</em>`}`;
  grid.append(d)})}
Object.keys(M).forEach((k,i)=>{const b=document.createElement('button');b.className='tab';b.role='tab';b.textContent=k;b.onclick=()=>show(k);tabs.append(b)});
show('Biryani & Pulao');
document.getElementById('f').onsubmit=e=>{e.preventDefault();const f=e.target,t=`Assalam o Alaikum, I am ${f.n.value}${f.p.value?' ('+f.p.value+')':''}. ${f.m.value}`;open('https://wa.me/923052084534?text='+encodeURIComponent(t),'_blank')};
