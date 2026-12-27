(()=>{
const ZAP="5584987455882",IG="https://www.instagram.com/academia_house_fitness/";
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const PARADO=matchMedia("(prefers-reduced-motion: reduce)").matches,D=window.HOUSE;

/* WhatsApp: sem número, os botões levam ao Instagram */
const zap=(el,msg)=>{el.href=ZAP?`https://wa.me/${ZAP}?text=${encodeURIComponent(msg)}`:IG;el.target="_blank";el.rel="noopener"};
$$("[data-wa]").forEach(a=>zap(a,a.dataset.msg));
$("[data-ano]").textContent=new Date().getFullYear();

/* abertura da logo: toca uma vez; tocar na logo repete */
const bt=$(".topo__logo"),lg=$(".topo .logo");
const vivo=()=>lg.classList.add("vivo");
if(PARADO)vivo();else setTimeout(vivo,3200);
bt.addEventListener("click",()=>{if(PARADO)return;lg.classList.remove("vivo");bt.classList.remove("entra");void bt.offsetWidth;bt.classList.add("entra");setTimeout(vivo,3200)});

/* barra: a logo pequena aparece depois da grande; no celular, menu em tela cheia */
const nav=$(".nav"),ham=$(".ham"),menu=$("#menu");
const barra=()=>nav.classList.toggle("cheia",scrollY>$(".topo").offsetHeight*.62||!menu.hidden);
addEventListener("scroll",barra,{passive:true});barra();
const abre=v=>{menu.hidden=!v;ham.setAttribute("aria-expanded",v);ham.setAttribute("aria-label",v?"Fechar menu":"Abrir menu");document.body.style.overflow=v?"hidden":"";barra()};
ham.addEventListener("click",()=>abre(menu.hidden));
$$("a",menu).forEach(a=>a.addEventListener("click",()=>abre(false)));
addEventListener("keydown",e=>{if(e.key=="Escape"&&!menu.hidden){abre(false);ham.focus()}});

/* entradas: cada seção uma vez só */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");io.unobserve(e.target)}}),{threshold:.18,rootMargin:"0px 0px -6% 0px"});
$$("[data-v]").forEach(el=>PARADO?el.classList.add("v"):io.observe(el));

/* horário (Google), no fuso de Parnamirim (UTC-3). ?quando=2027-01-11T10:20 simula outra hora */
const H={0:[],1:[[5,21.5]],2:[[5,21.5]],3:[[5,21]],4:[[5.5,21.5]],5:[[5,21.5]],6:[[8,12]]};
const NOME=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
function agora(){const q=new URLSearchParams(location.search).get("quando");
 if(q){const[d,t="12:00"]=q.split("T"),[Y,M,Dd]=d.split("-").map(Number),[h,m]=t.split(":").map(Number);return{dia:new Date(Date.UTC(Y,M-1,Dd)).getUTCDay(),h:h+m/60}}
 const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Fortaleza",weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
 return{dia:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),h:+p.hour+ +p.minute/60}}
const hh=h=>{const m=Math.round((h%1)*60);return Math.floor(h)+"h"+(m?String(m).padStart(2,"0"):"")};
const X=h=>(h-5)/17*100;
function status(){const{dia,h}=agora(),el=$("[data-status]"),hoje=H[dia];
 const aberto=hoje.find(([a,b])=>h>=a&&h<b);let txt;
 if(aberto)txt=`Aberta, até as ${hh(aberto[1])}`;
 else{const resto=hoje.find(([a])=>a>h);
  if(resto)txt=`Fechada, abre às ${hh(resto[0])}`;
  else{for(let i=1;i<=7;i++){const d=(dia+i)%7;if(H[d].length){txt=`Fechada, abre ${i==1?"amanhã":NOME[d]} às ${hh(H[d][0][0])}`;break}}}}
 el.innerHTML=`<span class="bola" aria-hidden="true"></span>${txt}`;el.classList.toggle("aberto",!!aberto);
 $$(".dia").forEach(r=>{const d=+r.dataset.d,t=$("[data-t]",r),fx=H[d];r.classList.toggle("hoje",d==dia);
  t.innerHTML=fx.map(([a,b])=>`<i style="left:${X(a)}%;width:${X(b)-X(a)}%;--k:${(d+6)%7}"></i>`).join("")+(d==dia&&h>=5&&h<=22?`<b style="left:${X(h)}%" title="agora"></b>`:"");
  $("[data-h]",r).textContent=fx.length?fx.map(([a,b])=>`${hh(a)} às ${hh(b)}`).join(", "):"fechado"})}
status();setInterval(status,60000);

})();
/* o que tem: os itens entram uma vez */
;(()=>{const s=document.querySelector(".oq"),g=s&&s.querySelector(".oq__g");if(!g||!("IntersectionObserver" in window))return;s.classList.add("esp");const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();s.classList.remove("esp")}},{threshold:.12});o.observe(g)})();
