/* ---------- shared data ---------- */
const HOURS=[
  ['Monday','Closed',true],['Tuesday','Closed',true],
  ['Wednesday','14:00 – 22:00',false],['Thursday','14:00 – 22:00',false],
  ['Friday','14:00 – 22:00',false],['Saturday','14:00 – 22:00',false],
  ['Sunday','11:00 – 20:00',false]
];
const PAGES={
  home:'Home',bowling:'Bowling',restaurant:'Restaurant',celebrations:'Celebrations',
  kids:'Kids\' Birthdays',parties:'Private Celebrations',corporate:'Corporate & Events',
  prices:'Prices',league:'House League',about:'About',faq:'Help / FAQ',contact:'Contact',
  search:'Search'
};
const PARENT={kids:'celebrations',parties:'celebrations',corporate:'celebrations'};
const SEARCH_INDEX=[
  ['bowling','Reserve a lane online','bowling'],
  ['prices','Compare all prices on one page','prices'],
  ['menu','Restaurant menu & dishes','restaurant'],
  ['kids birthday','Kids\' birthday package','kids'],
  ['corporate event company party','Corporate & events','corporate'],
  ['opening hours','Opening hours','home'],
  ['contact phone email','Contact us','contact'],
  ['faq help cancel cancellation payment','Help & FAQ','faq'],
  ['league hausliga','House League','league']
];

/* ---------- hours helpers ---------- */
function renderHours(el){
  const todayIdx=(new Date().getDay()+6)%7;
  el.innerHTML=HOURS.map((h,i)=>`<tr class="${h[2]?'closed':''} ${i===todayIdx?'today':''}"><td>${h[0]}</td><td>${h[1]}</td></tr>`).join('');
}
function todayLabel(){
  const i=(new Date().getDay()+6)%7;return HOURS[i][2]?'Closed today':HOURS[i][1];
}

/* ---------- navigation ---------- */
function go(p){
  window.location.href=p==='home'?'index.html':p+'.html';
}

/* ---------- page init (active nav + breadcrumb) ---------- */
function initPage(p){
  document.querySelectorAll('.nav a[data-p]').forEach(a=>{
    a.classList.toggle('active',a.dataset.p===p||a.dataset.p===PARENT[p]);
  });
  let html='<a href="index.html">Home</a>';
  if(p!=='home'){
    if(PARENT[p]) html+=`<span class="sep">/</span><a href="${PARENT[p]}.html">${PAGES[PARENT[p]]}</a>`;
    html+=`<span class="sep">/</span><b>${PAGES[p]}</b>`;
  }else{
    html='<a href="index.html">Home</a><span class="sep">/</span><b>Home</b>';
  }
  document.querySelector('#crumbs .wrap').innerHTML=html;
  if(p==='home'){
    renderHours(document.getElementById('hours-home'));
    document.getElementById('home-today').textContent=todayLabel();
  }
}

/* ---------- FAQ ---------- */
function toggleQ(b){b.parentElement.classList.toggle('open');}

/* ---------- search ---------- */
function openSearch(){
  document.getElementById('search-ov').classList.add('open');
  document.getElementById('search-input').focus();
  runSearch('');
}
function closeSearch(){document.getElementById('search-ov').classList.remove('open');}
function runSearch(q){
  q=q.toLowerCase().trim();
  const res=SEARCH_INDEX.filter(r=>q===''||r[0].includes(q)||r[1].toLowerCase().includes(q));
  const box=document.getElementById('search-results');
  box.innerHTML=res.length
    ?res.map(r=>`<a href="${r[2]==='home'?'index.html':r[2]+'.html'}"><b>${r[1]}</b><br><small>${PAGES[r[2]]}</small></a>`).join('')
    :'<div class="none">No results. Try "booking", "menu" or "prices".</div>';
}

/* ---------- global listeners ---------- */
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSearch();});
window.addEventListener('scroll',()=>{
  document.getElementById('totop').classList.toggle('show',window.scrollY>500);
});
