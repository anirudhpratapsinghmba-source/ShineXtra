(()=>{"use strict";
const WA="917983558954";
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const toast=m=>{let t=document.querySelector(".sx-toast");if(!t){t=document.createElement("div");t.className="sx-toast";document.body.appendChild(t)}t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2400)};
const base=location.pathname.includes("/products/")?"../":"";
/* offer bar honest */
const bar=document.createElement("div");bar.className="sx-offerbar";
bar.innerHTML='Written quotation for bulk & institutional orders &nbsp;·&nbsp; <a href="https://wa.me/'+WA+'?text='+encodeURIComponent("Hello ShineXtra, I would like a quotation")+'" target="_blank" rel="noopener">Get a quotation on WhatsApp</a>';
document.body.prepend(bar);
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("sx-in");io.unobserve(e.target)}}),{threshold:.12});
const watch=()=>document.querySelectorAll("section,.product-card,.sx-why-card,.sx-guide-card").forEach(el=>{if(!el.classList.contains("sx-reveal")){el.classList.add("sx-reveal");io.observe(el)}});
/* wishlist + compare */
let wish=read("sx-wishlist",[]),comp=read("sx-compare",[]);
const cardInfo=c=>{const a=c.querySelector('a[href*="products/"]');const name=(c.querySelector("h3,h2")?.textContent||"Product").trim();const img=c.querySelector("img")?.getAttribute("src")||"";const href=a?a.getAttribute("href"):"#";const cat=(c.querySelector(".sx-card-kicker")?.textContent||"").trim();const packs=(c.querySelector(".sx-card-packs")?.textContent||"").trim();return{id:href,name,img,href,cat,packs}};
const compBar=()=>{let b=document.querySelector(".sx-compare-bar");if(!b){b=document.createElement("div");b.className="sx-compare-bar";document.body.appendChild(b)}
 b.innerHTML=comp.length?("<span><b>"+comp.length+"</b> products selected for comparison</span><button type='button' id='sx-cmp-open'>Compare</button><button type='button' id='sx-cmp-clear' style='background:#eee;color:#111'>Clear</button>"):"";
 b.classList.toggle("show",comp.length>0);
 b.querySelector("#sx-cmp-clear")?.addEventListener("click",()=>{comp=[];save("sx-compare",comp);compBar();enhance()});
 b.querySelector("#sx-cmp-open")?.addEventListener("click",openCompare)};
const openCompare=()=>{let m=document.querySelector(".sx-modal");if(!m){m=document.createElement("div");m.className="sx-modal";document.body.appendChild(m)}
 const rows=[["Product",comp.map(p=>"<b>"+p.name+"</b>")],["Category",comp.map(p=>p.cat||"—")],["Pack sizes",comp.map(p=>p.packs||"Confirmed in quotation")],["Price",comp.map(()=>"Confirmed in written quotation")],["Order",comp.map(p=>"<a href='"+p.href+"'>View product</a>")]];
 m.innerHTML="<div class='sx-modal-box'><h2 style='margin-top:0'>Product Comparison</h2><table>"+rows.map(r=>"<tr><th>"+r[0]+"</th>"+r[1].map(c=>"<td>"+c+"</td>").join("")+"</tr>").join("")+"</table><p style='text-align:right'><button type='button' id='sx-m-close' style='padding:10px 20px;border-radius:10px;border:0;background:#0c2b21;color:#fff;cursor:pointer'>Close</button></p></div>";
 m.classList.add("show");m.querySelector("#sx-m-close").onclick=()=>m.classList.remove("show");m.onclick=e=>{if(e.target===m)m.classList.remove("show")}};
function enhance(){document.querySelectorAll(".product-card").forEach(c=>{if(c.dataset.sxDone)return;c.dataset.sxDone=1;const info=cardInfo(c);
 const w=document.createElement("button");w.type="button";w.className="sx-wish"+(wish.some(x=>x.id===info.id)?" on":"");w.textContent="♥";w.title="Wishlist";w.setAttribute("aria-label","Add to wishlist");
 w.onclick=e=>{e.preventDefault();if(wish.some(x=>x.id===info.id)){wish=wish.filter(x=>x.id!==info.id);w.classList.remove("on");toast("Removed from wishlist")}else{wish.push(info);w.classList.add("on");toast("Added to wishlist ♥")}save("sx-wishlist",wish)};
 c.appendChild(w);
 const cb=document.createElement("button");cb.type="button";cb.className="sx-compare-btn"+(comp.some(x=>x.id===info.id)?" on":"");cb.textContent=comp.some(x=>x.id===info.id)?"✓ In comparison":"＋ Compare";
 cb.onclick=()=>{if(comp.some(x=>x.id===info.id)){comp=comp.filter(x=>x.id!==info.id)}else{if(comp.length>=3){toast("You can compare up to 3 products");return}comp.push(info)}save("sx-compare",comp);cb.classList.toggle("on");cb.textContent=comp.some(x=>x.id===info.id)?"✓ In comparison":"＋ Compare";compBar()};
 c.appendChild(cb)});watch()}
/* sort on products page */
const addSort=()=>{if(document.querySelector(".sx-sortbar"))return;const grid=document.querySelector(".product-card")?.parentElement;if(!grid)return;
 const bar2=document.createElement("div");bar2.className="sx-sortbar";
 bar2.innerHTML="<label>Sort: <select id='sx-sort'><option value=''>Default</option><option value='az'>Name A–Z</option><option value='za'>Name Z–A</option><option value='cat'>Category</option></select></label><button type='button' id='sx-wish-view' style='padding:10px 16px;border-radius:10px;border:1px solid rgba(12,43,33,.25);background:#fff;cursor:pointer;font:inherit'>♥ Wishlist ("+wish.length+")</button>";
 grid.parentElement.insertBefore(bar2,grid);
 bar2.querySelector("#sx-sort").onchange=e=>{const v=e.target.value;if(!v)return;[...grid.querySelectorAll(".product-card")].sort((a,b)=>{const A=cardInfo(a),B=cardInfo(b);return v==="az"?A.name.localeCompare(B.name):v==="za"?B.name.localeCompare(A.name):(A.cat+A.name).localeCompare(B.cat+B.name)}).forEach(c=>grid.appendChild(c))};
 bar2.querySelector("#sx-wish-view").onclick=()=>{if(!wish.length){toast("Your wishlist is empty — tap ♥ on a product");return}
  let m=document.querySelector(".sx-modal");if(!m){m=document.createElement("div");m.className="sx-modal";document.body.appendChild(m)}
  m.innerHTML="<div class='sx-modal-box'><h2 style='margin-top:0'>♥ My Wishlist</h2>"+wish.map(p=>"<p><a href='"+p.href+"'><b>"+p.name+"</b></a> "+(p.cat?"· "+p.cat:"")+"</p>").join("")+"<p><a href='https://wa.me/"+WA+"?text="+encodeURIComponent("Hello ShineXtra, I would like a quotation for these products: "+wish.map(p=>p.name).join(", "))+"' target='_blank' rel='noopener'><b>Get a quotation for all on WhatsApp →</b></a></p><p style='text-align:right'><button type='button' onclick=\"this.closest('.sx-modal').classList.remove('show')\" style='padding:10px 20px;border-radius:10px;border:0;background:#0c2b21;color:#fff;cursor:pointer'>Close</button></p></div>";
  m.classList.add("show");m.onclick=e=>{if(e.target===m)m.classList.remove("show")}}};
/* recently viewed */
const trackRecent=()=>{const m=location.pathname.match(/products\/([a-z0-9-]+)\.html/i);if(!m)return;
 const name=(document.querySelector("h1")?.textContent||m[1]).trim();const img=document.querySelector(".sx-product-stage img,main img")?.getAttribute("src")||"";
 let r=read("sx-recent",[]).filter(x=>x.id!==m[1]);r.unshift({id:m[1],name,img,href:base+"products/"+m[1]+".html"});save("sx-recent",r.slice(0,8))};
const showRecent=()=>{const r=read("sx-recent",[]);if(!r.length||document.querySelector(".sx-recent-sec"))return;
 const sec=document.createElement("section");sec.className="sx-premium-section sx-recent-sec";
 sec.innerHTML="<h2>Recently Viewed</h2><p class='sub'>Products you viewed recently</p><div class='sx-recent-row'>"+r.map(p=>"<a class='sx-recent-card' href='"+p.href+"'>"+(p.img?"<img src='"+p.img+"' alt='' loading='lazy'>":"")+"<b>"+p.name+"</b></a>").join("")+"</div>";
 const foot=document.querySelector("footer");foot?foot.parentElement.insertBefore(sec,foot):document.body.appendChild(sec)};
/* home sections: why + guide + newsletter */
const homeSections=()=>{if(document.body.dataset.page!=="home"&&!/(^|\/)index\.html$/.test(location.pathname)&&location.pathname!=="/"&&!location.pathname.endsWith("/ShineXtra/"))return;
 if(document.querySelector(".sx-why-sec"))return;
 const why=[["🧾","Written Quotation","Price, pack and delivery — everything confirmed in writing, with no hidden charges."],["💵","Cash on Delivery","Total confirmed first, payment on delivery. Online payment is also available."],["💬","WhatsApp Support","Order, quotation or question — talk to us directly on WhatsApp."],["🏨","Institutional Supply","Bulk and recurring supply for hotels, hospitals, schools and offices."],["📦","Pack Sizes for Everyone","From small packs to bulk packs — for both home and business."],["🚚","Dispatch Confirmation","Dispatch updates are shared on WhatsApp after your order is accepted."]];
 const guide=[["Floor Care","Use phenyl and floor cleaner at the correct dilution — too much concentrate can leave floors sticky."],["Washroom Care","Apply toilet cleaner, leave it for a few minutes, then brush. Never mix an acidic cleaner with other chemicals."],["Kitchen Care","Apply degreaser on a cool surface, not a hot one, and wipe with a soft cloth."],["Laundry Care","Wash whites and coloured clothes separately. Add fabric conditioner in the final rinse."]];
 const sec=document.createElement("div");
 sec.innerHTML="<section class='sx-premium-section sx-why-sec'><h2>Why Choose ShineXtra</h2><p class='sub'>Extra shine in every clean — without false promises</p><div class='sx-why-grid'>"+why.map(w=>"<div class='sx-why-card'><div class='ic'>"+w[0]+"</div><h3>"+w[1]+"</h3><p>"+w[2]+"</p></div>").join("")+"</div></section>"
 +"<section class='sx-premium-section'><h2>Cleaning Guide</h2><p class='sub'>Clean the right way, for extra shine</p><div class='sx-guide-grid'>"+guide.map(g=>"<div class='sx-guide-card'><h3>"+g[0]+"</h3><p>"+g[1]+"</p></div>").join("")+"</div></section>"
 +"<section class='sx-premium-section'><div class='sx-news'><h2>Get updates on offers and new products</h2><p>Share your WhatsApp number — we will only send useful updates, no spam.</p><form id='sx-news-form'><input type='tel' inputmode='numeric' maxlength='10' placeholder='10-digit WhatsApp number' required aria-label='WhatsApp number'><button type='submit'>Join on WhatsApp</button></form></div></section>";
 const foot=document.querySelector("footer");foot?foot.parentElement.insertBefore(sec,foot):document.body.appendChild(sec);
 sec.querySelector("#sx-news-form").onsubmit=e=>{e.preventDefault();const n=e.target.querySelector("input").value.trim();
  if(!/^[6-9][0-9]{9}$/.test(n)){toast("Please enter a correct 10-digit number");return}
  window.open("https://wa.me/"+WA+"?text="+encodeURIComponent("Hello ShineXtra, my number is "+n+". Please keep sending me updates on offers and new products on WhatsApp."),"_blank")}};
const sticky=()=>{if(document.querySelector(".sx-stickybar"))return;const d=document.createElement("div");d.className="sx-stickybar";
 d.innerHTML="<a href='tel:+917983558954'>📞 Call</a><a class='wa' href='https://wa.me/"+WA+"' target='_blank' rel='noopener'>WhatsApp</a><a href='"+base+"cart.html'>🛒 Cart</a>";
 document.body.appendChild(d);
 const top=document.createElement("button");top.className="sx-top";top.textContent="↑";top.setAttribute("aria-label","Back to top");
 top.onclick=()=>window.scrollTo({top:0,behavior:"smooth"});document.body.appendChild(top);
 addEventListener("scroll",()=>top.classList.toggle("show",scrollY>600),{passive:true})};
const run=()=>{enhance();addSort();trackRecent();showRecent();homeSections();sticky();compBar();watch()};
new MutationObserver(()=>{enhance();addSort()}).observe(document.documentElement,{childList:true,subtree:true});
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",run):run();
setTimeout(run,600);setTimeout(run,1800);
})();
