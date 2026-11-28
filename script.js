(()=>{
const PHONE='916397928582',WA='https://wa.me/'+PHONE+'?text=';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// Add future projects here: {title, category, img, wide?} – set wide:true for panoramic (~3:1) photos
const projects=[
{title:'Master Bedroom',category:'Bedroom Designs',img:'assets/images/bedroom.jpg'},
{title:'Modular Kitchen',category:'Modular Kitchens',img:'assets/images/kitchen.jpg'},
{title:'Wardrobe & Dressing',category:'Wardrobes & Dressing',img:'assets/images/wardrobe.jpg'},
{title:'Bathroom Vanity',category:'Bathroom Vanity',img:'assets/images/bathroom.jpg'},
{title:'Open Living Space',category:'Living Spaces',img:'assets/images/completed-project.jpg',wide:true}];
const cats=['All',...new Set(projects.map(p=>p.category))];
$('#filters').innerHTML=cats.map((c,i)=>`<button type="button" class="${i?'':'on'}" aria-pressed="${!i}" data-c="${c}">${c}</button>`).join('');
function draw(c='All'){$('#gallery').innerHTML=projects.filter(p=>c==='All'||p.category===c).map(p=>`<figure${p.wide?' class="wide"':''}><img src="${p.img}" alt="${p.title}, ${p.category}" loading="lazy" decoding="async" width="800" height="600"><figcaption>${p.title}<br><small>${p.category}</small></figcaption></figure>`).join('')}
draw();
$('#filters').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('#filters button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});draw(b.dataset.c)});
const r=$('#ba input');r.oninput=()=>{$('#ba').style.setProperty('--p',r.value+'%');r.setAttribute('aria-valuetext',r.value+'% before')};
// WhatsApp links
const msg='Hello Urban Living Spaces, I would like to know more about your interior design services.';
$$('[data-wa]').forEach(a=>{a.href=WA+encodeURIComponent(msg);a.target='_blank';a.rel='noopener'});
// Form -> WhatsApp
$('#form').addEventListener('submit',e=>{e.preventDefault();const f=e.target,d=Object.fromEntries(new FormData(f)),er=$('#err');
const bad={name:!d.name.trim(),phone:!/^\+?\d{10,13}$/.test(d.phone.replace(/\s/g,'')),city:!d.city.trim(),type:!d.type};
Object.entries(bad).forEach(([k,v])=>f.elements[k].setAttribute('aria-invalid',v));
const first=Object.keys(bad).find(k=>bad[k]);
if(first){er.textContent='Please enter your name, a valid 10–13 digit phone number, city and project type.';f.elements[first].focus();return}
er.textContent='Opening WhatsApp…';
const t=`Hello Urban Living Spaces,\n\nName: ${d.name}\nPhone: ${d.phone}\nEmail: ${d.email||'-'}\nCity: ${d.city}\nProject Type: ${d.type}\n\nMessage:\n${d.message||'-'}\n\nI would like to schedule a free consultation.`;
window.open(WA+encodeURIComponent(t),'_blank','noopener')});
// Nav
const burger=$('#burger'),menu=$('#menu');
const closeMenu=()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded',false)};
burger.onclick=()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
menu.onclick=e=>{if(e.target.tagName==='A')closeMenu()};
addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){closeMenu();burger.focus()}});
// Process accordion
$$('.steps button').forEach(b=>b.onclick=()=>{$$('.steps button').forEach(x=>x.setAttribute('aria-expanded',x===b))});
// Scroll UI
const top=$('#top'),nav=$('#nav');addEventListener('scroll',()=>{nav.classList.toggle('s',scrollY>20);top.classList.toggle('v',scrollY>600)},{passive:true});
top.onclick=()=>scrollTo({top:0,behavior:'smooth'});
// Reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('section h2,.card,.gallery').forEach(el=>{el.classList.add('reveal');io.observe(el)});
$('#yr').textContent=new Date().getFullYear();
})();
