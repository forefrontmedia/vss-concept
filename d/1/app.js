const $=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)],still=matchMedia("(prefers-reduced-motion:reduce)").matches;
const nav=$("nav"),menu=$("#menu");menu.onclick=()=>{const o=nav.classList.toggle("open");menu.setAttribute("aria-expanded",o);menu.textContent=o?"Close":"Menu"};
document.addEventListener("keydown",e=>{if(e.key=="Escape"&&nav.classList.contains("open")){menu.click();menu.focus()}});
const hv=$(".hero video"),pb=$("#pause"),say=()=>{pb.setAttribute("aria-label",hv.paused?"Play video":"Pause video");pb.classList.toggle("off",hv.paused)};
hv.onplay=hv.onpause=say;pb.onclick=()=>hv.paused?hv.play():hv.pause();if(still){hv.autoplay=false;hv.pause()}else hv.play().catch(say);say();
// scrolling grades the mountain down; ground that has been graded stays graded
const peak=$("#peak"),G=all("[data-k]").map(e=>({e,r:e.dataset.k.split(",").map(Number),p:0}));
const grade=()=>{const vh=innerHeight;peak.style.setProperty("--k",(1-.82*Math.min(1,Math.max(0,scrollY/(vh*.95)))).toFixed(3));
G.forEach(g=>{const p=Math.min(1,Math.max(0,(vh-g.e.getBoundingClientRect().top)/(vh*.9)));if(p>g.p){g.p=p;g.e.style.setProperty("--k",(g.r[0]+(g.r[1]-g.r[0])*p).toFixed(3))}})};
if(still)G.forEach(g=>g.e.style.setProperty("--k",g.r[1]));else{let w=0;addEventListener("scroll",()=>{if(!w){w=1;requestAnimationFrame(()=>{w=0;grade()})}},{passive:true});grade()}
const ba=$(".ba");$("input",ba).oninput=e=>ba.style.setProperty("--x",e.target.value+"%");
const box=$("#box"),shut=()=>{all("video",box).forEach(v=>v.pause());$("#media").innerHTML="";if(box.open)box.close()};
all(".film").forEach(f=>f.onclick=()=>{const v=document.createElement("video");v.src=f.dataset.v;v.poster=$("img",f).src;v.controls=v.playsInline=true;$("#media").replaceChildren(v);box.showModal();v.play().catch(()=>{})});
box.addEventListener("cancel",e=>{e.preventDefault();shut()});$(".x",box).onclick=shut;box.onclick=e=>{if(e.target==box||e.target.id=="media")shut()};
const q=$("#quote");q.onsubmit=e=>{e.preventDefault();q.reset();$("#sent").textContent="This is a concept, so nothing was sent. On the live site this goes straight to Eric."};
