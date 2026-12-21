/* OTTO menu – app logic. Text/prices: data/menu.js (UI, MENU). Styling: css/style.css */
const $=s=>document.querySelector(s);
const photo=f=>typeof SRC!=="undefined"?SRC[f]:"images/"+f; // SRC only exists in the single-file build
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
const ICON={d:'<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#f5eadc" stroke-width="4" stroke-linecap="round" opacity=".6"><path d="M38 12q6 8 0 16"/><path d="M54 8q6 8 0 16"/></g><path d="M20 38h50v24a20 20 0 0 1-20 20H40a20 20 0 0 1-20-20z" fill="#f5eadc"/><path d="M70 46h5a10 10 0 0 1 0 20h-9" fill="none" stroke="#f5eadc" stroke-width="6" stroke-linecap="round"/><path d="M20 50h50v6H20z" fill="#d9a85b"/></svg>',f:'<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M12 76h76V62H12z" fill="#c9915c"/><path d="M12 62h76v-8H12z" fill="#f5eadc"/><path d="M12 54h76V40H12z" fill="#c9915c"/><path d="M12 40c0-12 10-16 22-14 6-6 26-6 32 0 12-2 22 2 22 14z" fill="#f5eadc"/><circle cx="50" cy="22" r="7" fill="#d9a85b"/></svg>'};

let lang="en",TITLE="",cat=-1,saved=0,inItem=false;
try{lang=localStorage.getItem("otto-lang")||((navigator.language||"").startsWith("ar")?"ar":"en")}catch(e){}
const ar=()=>lang==="ar",T=a=>a[ar()?1:0],t=k=>T(UI[k]);
const ITEMS=[];MENU.forEach(c=>c.items.forEach(i=>ITEMS.push({...i,id:ITEMS.length,cat:c})));
const list=$("#list"),chips=$("#chips"),none=$("#none"),q=$("#q"),home=$("#home"),prod=$("#product"),burger=$(".burger"),nav=$("#nav");
const count=n=>ar()?(n===1?"صنف واحد":n===2?"صنفان":n<=10?n+" أصناف":n+" صنف"):n+(n>1?" items":" item");
const pic=it=>it.f?`<img src="${photo(it.f)}" alt="">`:ICON[it.cat.kind];
const card=it=>`<a class="card" href="#item-${it.id}"><div><h4>${esc(T(it.n))}</h4><p class="price">${t("cur")} <b>${it.p}</b></p></div><div class="pic" aria-hidden="true">${pic(it)}</div></a>`;
function buildChips(){
  chips.innerHTML="";
  [[-1,t("all")],...MENU.map((c,i)=>[i,T(c.n)])].forEach(([i,label])=>{
    const b=document.createElement("button");
    b.className="chip";b.type="button";b.textContent=label;b.dataset.c=i;
    b.onclick=()=>{cat=i;draw()};
    chips.append(b);
  });
}
function draw(){
  const s=q.value.trim().toLowerCase();let shown=0;
  chips.querySelectorAll(".chip").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.c===cat));
  list.innerHTML="";
  MENU.forEach((c,ci)=>{
    if(cat>=0&&cat!==ci)return;
    const hits=ITEMS.filter(i=>i.cat===c&&(i.n[0].toLowerCase().includes(s)||i.n[1].includes(s)));
    if(!hits.length)return;
    shown+=hits.length;
    const sec=document.createElement("section");
    sec.className="cat";
    sec.innerHTML=`<div class="head"><h3>${esc(T(c.n))}</h3><span class="count">${count(hits.length)}</span></div><div class="grid">${hits.map(card).join("")}</div>`;
    list.append(sec);
  });
  none.hidden=shown>0;
  if(!shown)none.textContent=t("none").replace("{q}",q.value.trim());
}
q.oninput=()=>{if(q.value)cat=-1;draw()};
const jump=y=>{const h=document.documentElement.style;h.scrollBehavior="auto";scrollTo(0,y);h.scrollBehavior=""};
function show(it){
  const [a,b]=ar()?[2,3]:[0,1];
  $("#pcat").textContent=T(it.cat.n);$("#pname").textContent=T(it.n);$("#ptag").textContent=T(it.d);
  $("#pimg").innerHTML=pic(it);$("#pp").textContent=it.p;
  $("#pspecs").innerHTML=it.cat.specs.map((x,i)=>`<li><i>${i+1}</i><div><b>${x[a]}</b><span>${x[b]}</span></div></li>`).join("");
}
function route(keep){
  const m=/^#item-(\d+)$/.exec(location.hash),it=m&&ITEMS[+m[1]];
  if(it){
    if(!inItem)saved=scrollY;
    inItem=true;show(it);home.hidden=true;prod.hidden=false;if(!keep)jump(0);
    document.title=$("#pname").textContent+" – "+TITLE;
  }else{
    const was=inItem,h=location.hash.slice(1);
    inItem=false;prod.hidden=true;home.hidden=false;document.title=TITLE;
    if(keep)return;
    if(h==="top")jump(0);
    else if(was){saved?jump(saved):$("#menu").scrollIntoView()}
    else if(h){const e=document.getElementById(h);if(e)e.scrollIntoView()}
  }
}
function apply(first){
  document.documentElement.lang=lang;document.documentElement.dir=ar()?"rtl":"ltr";
  document.querySelectorAll("[data-t]").forEach(e=>e.innerHTML=t(e.dataset.t));
  q.placeholder=t("search");q.setAttribute("aria-label",t("searchLabel"));burger.setAttribute("aria-label",t("open"));
  document.querySelectorAll(".lang button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===lang));
  TITLE=t("title");buildChips();draw();route(!first);
}
document.querySelectorAll(".lang button").forEach(b=>b.onclick=()=>{
  lang=b.dataset.l;try{localStorage.setItem("otto-lang",lang)}catch(e){}
  apply();
});
addEventListener("hashchange",()=>route());
burger.onclick=()=>{const opening=nav.hidden;nav.hidden=!opening;burger.setAttribute("aria-expanded",opening)};
nav.onclick=e=>{if(e.target.tagName==="A"){nav.hidden=true;burger.setAttribute("aria-expanded","false")}};
apply(true);
