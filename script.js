const WHATSAPP="923049210984"; // shop number, e.g. 923001234567
const $=id=>document.getElementById(id);
const art={charger:'<rect x="70" y="35" width="60" height="55" rx="8"/><path d="M85 35V12M115 35V12"/>',phones:'<path d="M70 65V50a30 30 0 0160 0v15"/><rect x="62" y="62" width="16" height="28" rx="6"/><rect x="122" y="62" width="16" height="28" rx="6"/>',cable:'<rect x="30" y="20" width="24" height="30" rx="4"/><path d="M42 50c0 70 116-40 116 10"/><rect x="146" y="60" width="24" height="30" rx="4"/>',camera:'<rect x="45" y="28" width="110" height="62" rx="8"/><circle cx="100" cy="59" r="20"/><path d="M75 28l8-14h34l8 14"/>',copier:'<rect x="45" y="40" width="110" height="40" rx="5"/><path d="M65 40V10h70v30M65 66h70v28H65z"/>'};
art.typec='<path d="M70 12v30a15 15 0 0015 15h15M130 12v30a15 15 0 01-15 15h-15v18"/><rect x="88" y="75" width="24" height="16" rx="7"/><circle cx="70" cy="12" r="9"/><circle cx="130" cy="12" r="9"/>';
art.wireless='<rect x="68" y="50" width="64" height="40" rx="18"/><circle cx="80" cy="22" r="11"/><path d="M80 33v14M120 33v14"/><circle cx="120" cy="22" r="11"/>';
art.person='<rect x="65" y="8" width="70" height="86" rx="4"/><circle cx="100" cy="40" r="15"/><path d="M75 94c0-44 50-44 50 0"/>';
art.family='<rect x="35" y="8" width="130" height="86" rx="4"/><circle cx="72" cy="38" r="12"/><circle cx="128" cy="38" r="12"/><circle cx="100" cy="55" r="8"/><path d="M50 94c0-52 44-52 44 0M106 94c0-52 44-52 44 0"/>';
const pages={handsfree:["Handsfree","phones",[["3.5 mm handsfree","phones"],["Type-C handsfree","typec"],["iPhone Lightning handsfree","typec"],["Neckband","phones"],["Wireless earbuds","wireless"]]],
cables:["Data cables","cable",[["Micro USB cable","cable",200],["Type-C cable","cable",250],["iPhone Lightning cable","cable",300],["Type-C to Type-C cable","cable",350]]],
chargers:["Chargers","charger",[["Android charger","charger",200],["BGT Pro charger","charger",400],["iPhone charger","charger",600]]],
photos:["Studio photos","camera",[["5 passport size photos","person",200],["Portrait photo","person"],["Family photo","family"]]],
print:["Print and photocopy","copier",[["Simple A4 print","copier",20],["CNIC copy or print","copier",10],["Colour print","copier",30]]]};
const cart={},price={};
for(const k in pages)for(const[n,,c]of pages[k][2])price[n]=c;
function change(n,d){cart[n]=(cart[n]||0)+d;if(cart[n]<=0||d===0)delete cart[n];draw()}
function btn(text,fn,aria){const b=document.createElement("button");b.textContent=text;b.onclick=fn;if(aria)b.setAttribute("aria-label",aria);return b}
function totalText(){let t=0,ask=false;for(const n in cart){if(price[n])t+=price[n]*cart[n];else ask=true}return "Total: Rs "+t+(ask?" plus items priced at the shop":"")}
function draw(){const k=Object.keys(cart);$("list").textContent=k.length?"":"Your list is empty. Add an item above.";
for(const n of k){const d=document.createElement("div"),t=document.createElement("span");d.className="row";t.textContent=n+" × "+cart[n]+(price[n]?" = Rs "+price[n]*cart[n]:" (ask for price)");
d.append(t,btn("−",()=>change(n,-1),"One less "+n),btn("+",()=>change(n,1),"One more "+n),btn("Cancel",()=>change(n,0),"Cancel "+n));$("list").append(d)}
$("total").textContent=k.length?totalText():"";
for(const c of document.querySelectorAll("#pgrid .card")){const q=cart[c.dataset.n],[add,no]=c.querySelectorAll("button");add.textContent=q?"Added "+q+" (add more)":"Add to order";no.hidden=!q}}
const pic=a=>`<svg viewBox="0 0 200 100" aria-hidden="true">${art[a]}</svg>`;
for(const k in pages){const e=document.createElement("a");e.className="card";e.href="#"+k;e.style.cssText="color:inherit;text-decoration:none;display:block";e.innerHTML=pic(pages[k][1])+`<h3>${pages[k][0]}</h3><span>View types and prices</span>`;$(k==="photos"||k==="print"?"g2":"g1").append(e)}
function route(){const h=location.hash.slice(1),pg=Object.hasOwn(pages,h)?pages[h]:null;
for(const x of document.querySelectorAll(".hero,#shop,#studio"))x.hidden=!!pg;$("page").hidden=!pg;
if(!pg){if(h)$(h)?.scrollIntoView();return}
$("ptitle").textContent=pg[0];$("pgrid").textContent="";
for(const[n,a,c]of pg[2]){const d=document.createElement("div");d.className="card";d.innerHTML=pic(a)+`<h3>${n}</h3><p>${c?"Rs "+c:"Ask for price"}</p><button></button>`;d.dataset.n=n;d.querySelector("button").remove();d.append(btn("Add to order",()=>change(n,1)),btn("Cancel",()=>change(n,0),"Cancel "+n));$("pgrid").append(d)}
draw();
window.scrollTo(0,0)}
addEventListener("hashchange",route);route();
if(WHATSAPP)$("send").textContent="Send on WhatsApp";
$("send").onclick=async()=>{const k=Object.keys(cart);if(!k.length){$("msg").textContent="Add at least one item first.";return}
const t="Order for FS Mobiles:\n"+k.map(n=>cart[n]+" x "+n).join("\n")+"\n"+totalText()+"\n"+$("note").value;
if(WHATSAPP){window.open("https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(t),"_blank","noopener");return}
try{await navigator.clipboard.writeText(t);$("msg").textContent="Order copied. Paste it in a message to the shop."}catch(e){$("note").value=t;$("note").select();$("msg").textContent="Copy the selected text above."}};
$("clear").onclick=()=>{for(const n in cart)delete cart[n];$("msg").textContent="";draw()};
$("bot").onclick=()=>{const c=$("chat");c.hidden=!c.hidden;$("bot").setAttribute("aria-expanded",!c.hidden);if(!c.hidden)$("q").focus()};
const answers=[[/address|where|location|kahan/i,"307 Usama Block, Nestor Colony, Lahore."],[/phone\b|number|contact|call|whatsapp/i,"Call or WhatsApp 0304 9210984."],[/price|rate|cost|kitn/i,"Cables Rs 200 to 350. Chargers Rs 200 to 600. 5 passport photos Rs 200. A4 print Rs 20, CNIC Rs 10, colour print Rs 30."],[/iphone/i,"We have iPhone chargers and cables."],[/charg/i,"We have BGT Pro and iPhone chargers."],[/cable|type.?c|usb/i,"We have Type-C, Micro USB and iPhone cables."],[/hand|ear/i,"We have BGT Pro handsfree."],[/copy|print/i,"Yes, we do photocopies."],[/photo|studio|pic/i,"Our studio takes passport size and family photos."],[/\b(hi|hello|salam)\b/i,"Hello! How can I help?"]];
function say(t,c){const p=document.createElement("p");p.textContent=t;p.className=c||"";$("log").append(p);$("log").scrollTop=1e6}
function ask(){const v=$("q").value.trim();if(!v)return;say(v,"me");$("q").value="";const a=answers.find(x=>x[0].test(v));say(a?a[1]:"I don’t know that one. Please ask at the shop.")}
$("ask").onclick=ask;$("q").onkeydown=e=>{if(e.key==="Enter")ask()};
