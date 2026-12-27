(()=>{"use strict";
const WA="917983558954";
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const toast=m=>{let t=document.querySelector(".sx-toast");if(!t){t=document.createElement("div");t.className="sx-toast";document.body.appendChild(t)}t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2400)};
const base=location.pathname.includes("/products/")?"../":"";
/* offer bar honest */
const bar=document.createElement("div");bar.className="sx-offerbar";
bar.innerHTML='Bulk & institutional orders par written quotation &nbsp;·&nbsp; Cash on Delivery available &nbsp;·&nbsp; <a href="https://wa.me/'+WA+'?text='+encodeURIComponent("Namaste ShineXtra, mujhe quotation chahiye")+'" target="_blank" rel="noopener">WhatsApp par quotation lein</a>';
document.body.prepend(bar);
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("sx-in");io.unobserve(e.target)}}),{threshold:.12});
const watch=()=>document.querySelectorAll("section,.product-card,.sx-why-card,.sx-guide-card").forEach(el=>{if(!el.classList.contains("sx-reveal")){el.classList.add("sx-reveal");io.observe(el)}});
/* wishlist + compare */
let wish=read("sx-wishlist",[]),comp=read("sx-compare",[]);
const cardInfo=c=>{const a=c.querySelector('a[href*="products/"]');const name=(c.querySelector("h3,h2")?.textContent||"Product").trim();const img=c.querySelector("img")?.getAttribute("src")||"";const href=a?a.getAttribute("href"):"#";const cat=(c.querySelector(".sx-card-kicker")?.textContent||"").trim();const packs=(c.querySelector(".sx-card-packs")?.textContent||"").trim();return{id:href,name,img,href,cat,packs}};
const compBar=()=>{let b=document.querySelector(".sx-compare-bar");if(!b){b=document.createElement("div");b.className="sx-compare-bar";document.body.appendChild(b)}
 b.innerHTML=comp.length?("<span><b>"+comp.length+"</b> product compare ke liye</span><button type='button' id='sx-cmp-open'>Compare karein</button><button type='button' id='sx-cmp-clear' style='background:#eee;color:#111'>Clear</button>"):"";
 b.classList.toggle("show",comp.length>0);
 b.querySelector("#sx-cmp-clear")?.addEventListener("click",()=>{comp=[];save("sx-compare",comp);compBar();enhance()});
 b.querySelector("#sx-cmp-open")?.addEventListener("click",openCompare)};
const openCompare=()=>{let m=document.querySelector(".sx-modal");if(!m){m=document.createElement("div");m.className="sx-modal";document.body.appendChild(m)}
 const rows=[["Product",comp.map(p=>"<b>"+p.name+"</b>")],["Category",comp.map(p=>p.cat||"—")],["Pack sizes",comp.map(p=>p.packs||"Quotation par confirm")],["Price",comp.map(()=>"Written quotation mein confirm")],["Order",comp.map(p=>"<a href='"+p.href+"'>View product</a>")]];
 m.innerHTML="<div class='sx-modal-box'><h2 style='margin-top:0'>Product Comparison</h2><table>"+rows.map(r=>"<tr><th>"+r[0]+"</th>"+r[1].map(c=>"<td>"+c+"</td>").join("")+"</tr>").join("")+"</table><p style='text-align:right'><button type='button' id='sx-m-close' style='padding:10px 20px;border-radius:10px;border:0;background:#0c2b21;color:#fff;cursor:pointer'>Band karein</button></p></div>";
 m.classList.add("show");m.querySelector("#sx-m-close").onclick=()=>m.classList.remove("show");m.onclick=e=>{if(e.target===m)m.classList.remove("show")}};
function enhance(){document.querySelectorAll(".product-card").forEach(c=>{if(c.dataset.sxDone)return;c.dataset.sxDone=1;const info=cardInfo(c);
 const w=document.createElement("button");w.type="button";w.className="sx-wish"+(wish.some(x=>x.id===info.id)?" on":"");w.textContent="♥";w.title="Wishlist";w.setAttribute("aria-label","Wishlist mein jodein");
 w.onclick=e=>{e.preventDefault();if(wish.some(x=>x.id===info.id)){wish=wish.filter(x=>x.id!==info.id);w.classList.remove("on");toast("Wishlist se hataya")}else{wish.push(info);w.classList.add("on");toast("Wishlist mein jod diya ♥")}save("sx-wishlist",wish)};
 c.appendChild(w);
 const cb=document.createElement("button");cb.type="button";cb.className="sx-compare-btn"+(comp.some(x=>x.id===info.id)?" on":"");cb.textContent=comp.some(x=>x.id===info.id)?"✓ Compare mein hai":"＋ Compare karein";
 cb.onclick=()=>{if(comp.some(x=>x.id===info.id)){comp=comp.filter(x=>x.id!==info.id)}else{if(comp.length>=3){toast("Zyada se zyada 3 product compare ho sakte hain");return}comp.push(info)}save("sx-compare",comp);cb.classList.toggle("on");cb.textContent=comp.some(x=>x.id===info.id)?"✓ Compare mein hai":"＋ Compare karein";compBar()};
 c.appendChild(cb)});watch()}
/* sort on products page */
const addSort=()=>{if(document.querySelector(".sx-sortbar"))return;const grid=document.querySelector(".product-card")?.parentElement;if(!grid)return;
 const bar2=document.createElement("div");bar2.className="sx-sortbar";
 bar2.innerHTML="<label>Sort: <select id='sx-sort'><option value=''>Default</option><option value='az'>Naam A–Z</option><option value='za'>Naam Z–A</option><option value='cat'>Category</option></select></label><button type='button' id='sx-wish-view' style='padding:10px 16px;border-radius:10px;border:1px solid rgba(12,43,33,.25);background:#fff;cursor:pointer;font:inherit'>♥ Wishlist ("+wish.length+")</button>";
 grid.parentElement.insertBefore(bar2,grid);
 bar2.querySelector("#sx-sort").onchange=e=>{const v=e.target.value;if(!v)return;[...grid.querySelectorAll(".product-card")].sort((a,b)=>{const A=cardInfo(a),B=cardInfo(b);return v==="az"?A.name.localeCompare(B.name):v==="za"?B.name.localeCompare(A.name):(A.cat+A.name).localeCompare(B.cat+B.name)}).forEach(c=>grid.appendChild(c))};
 bar2.querySelector("#sx-wish-view").onclick=()=>{if(!wish.length){toast("Wishlist khaali hai — product par ♥ dabayein");return}
  let m=document.querySelector(".sx-modal");if(!m){m=document.createElement("div");m.className="sx-modal";document.body.appendChild(m)}
  m.innerHTML="<div class='sx-modal-box'><h2 style='margin-top:0'>♥ Meri Wishlist</h2>"+wish.map(p=>"<p><a href='"+p.href+"'><b>"+p.name+"</b></a> "+(p.cat?"· "+p.cat:"")+"</p>").join("")+"<p><a href='https://wa.me/"+WA+"?text="+encodeURIComponent("Namaste ShineXtra, in products ka quotation chahiye: "+wish.map(p=>p.name).join(", "))+"' target='_blank' rel='noopener'><b>WhatsApp par sabka quotation lein →</b></a></p><p style='text-align:right'><button type='button' onclick=\"this.closest('.sx-modal').classList.remove('show')\" style='padding:10px 20px;border-radius:10px;border:0;background:#0c2b21;color:#fff;cursor:pointer'>Band karein</button></p></div>";
  m.classList.add("show");m.onclick=e=>{if(e.target===m)m.classList.remove("show")}}};
/* recently viewed */
const trackRecent=()=>{const m=location.pathname.match(/products\/([a-z0-9-]+)\.html/i);if(!m)return;
 const name=(document.querySelector("h1")?.textContent||m[1]).trim();const img=document.querySelector(".sx-product-stage img,main img")?.getAttribute("src")||"";
 let r=read("sx-recent",[]).filter(x=>x.id!==m[1]);r.unshift({id:m[1],name,img,href:base+"products/"+m[1]+".html"});save("sx-recent",r.slice(0,8))};
const showRecent=()=>{const r=read("sx-recent",[]);if(!r.length||document.querySelector(".sx-recent-sec"))return;
 const sec=document.createElement("section");sec.className="sx-premium-section sx-recent-sec";
 sec.innerHTML="<h2>Recently Viewed</h2><p class='sub'>Aapne haal mein ye products dekhe the</p><div class='sx-recent-row'>"+r.map(p=>"<a class='sx-recent-card' href='"+p.href+"'>"+(p.img?"<img src='"+p.img+"' alt='' loading='lazy'>":"")+"<b>"+p.name+"</b></a>").join("")+"</div>";
 const foot=document.querySelector("footer");foot?foot.parentElement.insertBefore(sec,foot):document.body.appendChild(sec)};
/* home sections: why + guide + newsletter */
const homeSections=()=>{if(document.body.dataset.page!=="home"&&!/(^|\/)index\.html$/.test(location.pathname)&&location.pathname!=="/"&&!location.pathname.endsWith("/ShineXtra/"))return;
 if(document.querySelector(".sx-why-sec"))return;
 const why=[["🧾","Written Quotation","Price, pack aur delivery — sab kuch likhit mein confirm, koi chhupa charge nahi."],["💵","Cash on Delivery","Pehle total confirm, payment delivery par. Online payment ka option bhi hai."],["💬","WhatsApp Support","Order, quotation ya sawaal — seedha WhatsApp par baat karein."],["🏨","Institutional Supply","Hotels, hospitals, schools aur offices ke liye bulk aur recurring supply."],["📦","Pack Sizes Sabke Liye","Chhote pack se lekar bulk pack tak — ghar aur business dono ke liye."],["🚚","Dispatch Confirmation","Order accept hone ke baad dispatch ki jaankari WhatsApp par milti hai."]];
 const guide=[["Floor Care","Phenyl aur floor cleaner ko sahi dilution mein use karein — zyada concentrate se floor chipchipa ho sakta hai."],["Washroom Care","Toilet cleaner lagakar kuch minute chhodein, phir brush karein. Acid wale cleaner ko dusre chemical se kabhi na milayein."],["Kitchen Care","Degreaser garam satah par nahi, thandi satah par lagayein aur naram kapde se saaf karein."],["Laundry Care","Safed aur rangeen kapde alag dhoyein. Fabric conditioner aakhiri rinse mein dalein."]];
 const sec=document.createElement("div");
 sec.innerHTML="<section class='sx-premium-section sx-why-sec'><h2>Why Choose ShineXtra</h2><p class='sub'>Har safai mein extra shine — bina jhoothe vaadon ke</p><div class='sx-why-grid'>"+why.map(w=>"<div class='sx-why-card'><div class='ic'>"+w[0]+"</div><h3>"+w[1]+"</h3><p>"+w[2]+"</p></div>").join("")+"</div></section>"
 +"<section class='sx-premium-section'><h2>Cleaning Guide</h2><p class='sub'>Sahi tareeke se safai, zyada shine</p><div class='sx-guide-grid'>"+guide.map(g=>"<div class='sx-guide-card'><h3>"+g[0]+"</h3><p>"+g[1]+"</p></div>").join("")+"</div></section>"
 +"<section class='sx-premium-section'><div class='sx-news'><h2>Offers aur naye products ki khabar paayein</h2><p>Apna WhatsApp number dein — hum sirf kaam ki jaankari bhejenge, spam nahi.</p><form id='sx-news-form'><input type='tel' inputmode='numeric' maxlength='10' placeholder='10-digit WhatsApp number' required aria-label='WhatsApp number'><button type='submit'>WhatsApp par jodein</button></form></div></section>";
 const foot=document.querySelector("footer");foot?foot.parentElement.insertBefore(sec,foot):document.body.appendChild(sec);
 sec.querySelector("#sx-news-form").onsubmit=e=>{e.preventDefault();const n=e.target.querySelector("input").value.trim();
  if(!/^[6-9][0-9]{9}$/.test(n)){toast("Sahi 10-digit number daalein");return}
  window.open("https://wa.me/"+WA+"?text="+encodeURIComponent("Namaste ShineXtra, mera number "+n+" hai. Offers aur naye products ki jaankari WhatsApp par bhejte rahein."),"_blank")}};
const sticky=()=>{if(document.querySelector(".sx-stickybar"))return;const d=document.createElement("div");d.className="sx-stickybar";
 d.innerHTML="<a href='tel:+917983558954'>📞 Call</a><a class='wa' href='https://wa.me/"+WA+"' target='_blank' rel='noopener'>WhatsApp</a><a href='"+base+"cart.html'>🛒 Cart</a>";
 document.body.appendChild(d);
 const top=document.createElement("button");top.className="sx-top";top.textContent="↑";top.setAttribute("aria-label","Upar jayein");
 top.onclick=()=>window.scrollTo({top:0,behavior:"smooth"});document.body.appendChild(top);
 addEventListener("scroll",()=>top.classList.toggle("show",scrollY>600),{passive:true})};
const run=()=>{enhance();addSort();trackRecent();showRecent();homeSections();sticky();compBar();watch()};
new MutationObserver(()=>{enhance();addSort()}).observe(document.documentElement,{childList:true,subtree:true});
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",run):run();
setTimeout(run,600);setTimeout(run,1800);
})();
