"use strict";
const VERSION = "2.3";
const FB_CONFIG = {
  apiKey: "AIzaSyC0-OTISToQRkkPWRAdplDH2E2MpzzsD0o",
  authDomain: "canteen-list-7d64f.firebaseapp.com",
  projectId: "canteen-list-7d64f",
  storageBucket: "canteen-list-7d64f.firebasestorage.app",
  messagingSenderId: "733296560602",
  appId: "1:733296560602:web:0f9317bb65ad79933218e3"
};

/* ================= master lists ================= */
const W=["kg","gm"], G=["gm","kg"], N=["എണ്ണം"], P=["pkt"], L=["litre","ml"], R=["₹"], M=["മാല"];
const ALL_UNITS=["kg","gm","litre","ml","pkt","എണ്ണം","മാല","box","₹"];
const BIG={gm:"kg",ml:"litre"}, SMALL={kg:"gm",litre:"ml"};
const DATA={
prov:[
["AVT ഹോട്ടൽ ബ്ലെൻഡ്",W],["Horlicks (5 രൂപ)",M],["Boost (5 രൂപ)",M],["Bru Coffee (2 രൂപ)",N],
["Ajmi പുട്ടുപൊടി 5 kg",N],["Ajmi അപ്പം പൊടി 5 kg",N],["Steel Scrubber",N],["Aashirvaad ആട്ട",W],
["ഉഴുന്ന്",W],["ഉലുവ",G],["ഏലയ്ക്ക",G],["കടലമാവ്",W],["കടുക്",G],["കറുവപ്പട്ട + ഗ്രാമ്പൂ + തക്കോലം",G],
["LG കായം കട്ട 100 gm",N],["LG കായപ്പൊടി 100 gm",N],["കുരുമുളക്",G],["ഗ്രീൻ പീസ്",W],["ചെറുപയർ",W],
["ചെറുപയർ പരിപ്പ്",G],["ജീരകം",G],["ഡൊപ്പി അരി (ഇഡലി പൊന്നി)",W],["തൈരുമുളക്",G],["നല്ലെണ്ണ",["ml","litre"]],
["പഞ്ചസാര",W],["പവിഴം വടി അരി",W],["പച്ചരി",W],["പെരുംജീരകം",G],["പൊടിയുപ്പ്",P],["കല്ലുപ്പ്",P],
["Eastern മഞ്ഞൾപ്പൊടി 100 gm",N],["Eastern മല്ലിപ്പൊടി",W],["Eastern മുളകുപൊടി",W],["Eastern കാശ്മീരി മുളകുപൊടി",G],
["മൈദ",W],["വടപ്പരിപ്പ്",W],["വൻപയർ",W],["വറ്റൽമുളക്",G],["Vim Bar വലുത്",N],["വെളിച്ചെണ്ണ",L],
["വെള്ളക്കടല",W],["കറുത്ത കടല",W],["ശർക്കര",W],["സൺഫ്ലവർ ഓയിൽ 1 litre",["pkt","box"]],["സാമ്പാർ പരിപ്പ്",W],
["സാമ്പാർ പൊടി",G],["Garam Masala",G],["മസാലക്കൂട്ട്",R],["സോയ ബോൾസ് ചെറുത്",W],["അവൽ Brown",W],
["അവൽ White",G],["റവ",W],["Biryani Rice Small",W],["Biryani Rice Long",W],["Ghee",G],
["Cashew Nut & Kismis",G],["Cashew Nut Powder",G],["Tissue Paper Small",P],["Washing Powder",G],["Vim Liquid",["എണ്ണം","ml"]],
["Scotch Brite",N],["Kitchen Towel",N],["Finger Cap",P],["Tea Glass",N],["Paper Tea Glass",N],["Paper Plate",N],["White Bread",P]
],
veg:[
["അമരയ്ക്ക",W],["ഇഞ്ചി",G],["ഉരുളക്കിഴങ്ങ്",W],["ഏത്തക്കായ",W],["ഏത്തപ്പഴം",W],["കത്തിരിക്ക",W],["കാബേജ്",W],
["കാരറ്റ്",W],["കോവയ്ക്ക",W],["ചെറിയ ഉള്ളി",G],["ചേന",W],["ചേമ്പ്",W],["തക്കാളി",W],["തടിയൻ കായ",W],
["തേങ്ങ",W],["തൊണ്ടൻ മുളക്",G],["പച്ചമുളക്",G],["പടവലം",W],["പപ്പടം 50 Nos",P],["പയർ",W],["പാവയ്ക്ക",G],
["പുളി",G],["പേയൻ കായ",W],["പേയൻ കായ (ബജ്ജി)",W],["പൈനാപ്പിൾ",N],["ബീൻസ്",W],["ബീറ്റ്റൂട്ട്",W],["മത്തൻ",W],
["മുട്ട",N],["മുരിങ്ങക്ക",W],["മാങ്ങ",W],["വലിയ നാരങ്ങ",W],["ചെറുനാരങ്ങ",N],["വലിയ നെല്ലിക്ക",W],["മല്ലിയില",G],
["കറിവേപ്പില",G],["വഴുതനങ്ങ",W],["വെണ്ടയ്ക്ക",W],["സവാള",W],["വെള്ളരിക്ക",W],["വെളുത്തുള്ളി",G],["Cauliflower",W],
["Bajji മുളക്",W],["Chow Chow",W],["കപ്പ",W],["പച്ചത്തക്കാളി",W],["പാളയംകോടൻ പഴം",W],["Salad വെള്ളരി",W],
["പുതിനയില",G],["രമ്പ",R],["ഉള്ളിത്തണ്ട്",W]
]};
const NOTES=["നാളെ രാവിലെ കൊടുത്തു വിടാൻ","ഇന്ന് കൊടുത്തു വിടാൻ","Monday രാവിലെ കൊടുത്തു വിടാൻ"];
const TABNAME={prov:"Provision",veg:"Vegetables"};
const SEP={prov:" : ",veg:" – "};
function defaultList(t){return {items:DATA[t].map((d,i)=>({id:t[0]+(i+1),name:d[0],units:d[1].slice(),del:false})),seq:1000}}

/* ================= helpers ================= */
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}};
const ls={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const qs=new URLSearchParams(location.search);
const MOCK=qs.has("mock");
let TEST=ls.get("cl_test",false)||qs.has("test");
if(qs.has("test"))ls.set("cl_test",true);
const withTimeout=(p,ms)=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r(Object.assign(new Error("timeout"),{code:"timeout"})),ms))]);

let toastTimer;
function toast(text,undo,ms){
  const e=$("toast");clearTimeout(toastTimer);
  e.innerHTML=`<span></span>${undo?'<button>Undo</button>':""}`;e.firstChild.textContent=text;
  if(undo)e.querySelector("button").onclick=()=>{e.classList.remove("show");undo()};
  e.classList.add("show");toastTimer=setTimeout(()=>e.classList.remove("show"),ms||2000);
}

/* ================= stores ================= */
async function firebaseStore(){
  const F=await import("./firebase.js");
  const app=F.initializeApp(FB_CONFIG);
  let db;
  try{db=F.initializeFirestore(app,{localCache:F.persistentLocalCache({tabManager:F.persistentSingleTabManager()})})}
  catch(e){db=F.initializeFirestore(app,{})}
  const auth=F.getAuth(app);
  const user=await new Promise((res,rej)=>{let tried=false;const un=F.onAuthStateChanged(auth,u=>{
    if(u){un();res(u)}else if(!tried){tried=true;F.signInAnonymously(auth).catch(e=>{un();rej(e)})}})});
  const P=()=>TEST?"test_":"";
  const sess=()=>F.doc(db,"sessions",user.uid);
  const lref=t=>F.doc(db,P()+"lists",t), oref=t=>F.doc(db,P()+"orders",t);
  const quiet=p=>p&&p.catch&&p.catch(e=>console.warn(e));
  return {
    async tryPin(pin){
      try{await withTimeout(F.setDoc(sess(),{pin}),8000);await withTimeout(F.getDocFromServer(lref("prov")),8000);return "ok"}
      catch(e){return e.code==="permission-denied"?"bad":"offline"}
    },
    watch(t,onList,onOrder,onErr){
      const a=F.onSnapshot(lref(t),s=>{if(!s.exists()){quiet(F.setDoc(lref(t),defaultList(t)));onList(defaultList(t))}else onList(s.data())},onErr);
      const b=F.onSnapshot(oref(t),s=>onOrder(s.exists()?s.data():{}),onErr);
      return ()=>{a();b()};
    },
    saveList(t,d){quiet(F.setDoc(lref(t),d))},
    setQty(t,id,v){quiet(F.setDoc(oref(t),{q:{[id]:v}},{merge:true}))},
    delQty(t,id){quiet(F.updateDoc(oref(t),{["q."+id]:F.deleteField()}))},
    setFields(t,obj){quiet(F.setDoc(oref(t),obj,{mergeFields:Object.keys(obj)}))},
    addLog(d){quiet(F.addDoc(F.collection(db,P()+"log"),{...d,at:F.serverTimestamp()}))},
    async getLog(){const s=await withTimeout(F.getDocs(F.query(F.collection(db,P()+"log"),F.orderBy("at","desc"),F.limit(30))),10000);
      return s.docs.map(d=>{const x=d.data();return {...x,at:x.at?x.at.toDate():new Date()}})},
    async changePin(admin,cur,np){
      try{await withTimeout(F.setDoc(sess(),{pin:cur,admin}),8000);await withTimeout(F.updateDoc(F.doc(db,"config","staff"),{pin:np}),8000);
        await withTimeout(F.setDoc(sess(),{pin:np}),8000);return "ok"}
      catch(e){quiet(F.setDoc(sess(),{pin:cur}));return e.code==="permission-denied"?"bad":"offline"}
    }
  };
}
function mockStore(){
  const K=()=>(TEST?"mk_test_":"mk_"); const subs={};
  const get=(k,d)=>ls.get(K()+k,d), put=(k,v)=>{ls.set(K()+k,v);(subs[K()+k]||[]).forEach(f=>f(v))};
  const pins=ls.get("mk_pins",{staff:"123456",admin:"999999"});
  return {
    async tryPin(p){return p===pins.staff?"ok":"bad"},
    watch(t,onList,onOrder){
      const lk=K()+"list_"+t, ok=K()+"order_"+t;
      (subs[lk]=subs[lk]||[]).push(onList);(subs[ok]=subs[ok]||[]).push(onOrder);
      let l=get("list_"+t,null);if(!l){l=defaultList(t);ls.set(lk,l)}
      setTimeout(()=>{onList(l);onOrder(get("order_"+t,{}))},0);
      return ()=>{subs[lk]=subs[lk].filter(f=>f!==onList);subs[ok]=subs[ok].filter(f=>f!==onOrder)};
    },
    saveList(t,d){put("list_"+t,JSON.parse(JSON.stringify(d)))},
    setQty(t,id,v){const o=get("order_"+t,{});o.q=o.q||{};o.q[id]=v;put("order_"+t,o)},
    delQty(t,id){const o=get("order_"+t,{});if(o.q)delete o.q[id];put("order_"+t,o)},
    setFields(t,obj){const o=get("order_"+t,{});Object.assign(o,JSON.parse(JSON.stringify(obj)));put("order_"+t,o)},
    addLog(d){const l=get("log",[]);l.unshift({...d,at:Date.now()});put("log",l.slice(0,30))},
    async getLog(){return get("log",[]).map(x=>({...x,at:new Date(x.at)}))},
    async changePin(a,c,n){if(a!==pins.admin)return "bad";pins.staff=n;ls.set("mk_pins",pins);return "ok"}
  };
}

/* ================= state ================= */
let store=null, unsub={}, ready=false;
const S={tab:ls.get("cl_tab","prov"),lists:{prov:defaultList("prov"),veg:defaultList("veg")},orders:{prov:{},veg:{}},cur:ls.get("cl_cur",{prov:0,veg:0})};
let buf="",fresh_=true,unit="",topPage=0,follow=true,flashId=null,editReturn=false,pendingDir="";
const T=()=>S.tab;
const items=(t=T())=>S.lists[t].items.filter(i=>!i.del);
const ord=(t=T())=>S.orders[t].q||{};
const findItem=(t,id)=>S.lists[t].items.find(i=>i.id===id);
function fmt(q,u){return u==="₹"?q+" രൂപയ്ക്ക്":q+" "+u}
function entries(t=T()){const o=ord(t);return items(t).filter(i=>o[i.id]).map(i=>({item:i,...o[i.id]}))}
function message(t=T()){
  let s=entries(t).map(x=>x.item.name+SEP[t]+fmt(x.q,x.u)).join("\n");
  if(S.orders[t].note)s+="\n\n"+S.orders[t].note;
  return (TEST?"[TEST]\n":"")+s;
}
function saveLocal(){ls.set("cl_tab",S.tab);ls.set("cl_cur",S.cur)}
const numVal=q=>{let n=0,s=String(q);const f={"¼":.25,"½":.5,"¾":.75};const m=s.match(/[¼½¾]$/);if(m){n+=f[m[0]];s=s.slice(0,-1)}return n+(s?parseFloat(s):0)};
function fromNum(n){const w=Math.floor(n),f=Math.round((n-w)*100)/100;const fm={.25:"¼",.5:"½",.75:"¾"}[f];
  if(fm)return (w?String(w):"")+fm; return String(Math.round(n*1000)/1000)}

/* ================= entry ================= */
function curItem(){const l=items();if(S.cur[T()]>=l.length)S.cur[T()]=Math.max(0,l.length-1);return l[S.cur[T()]]}
function loadItem(dir){
  const it=curItem(); const n=$("name");
  if(!it){n.firstChild.textContent="No items";return}
  const o=ord()[it.id], last=(S.orders[T()].last||{})[it.id];
  buf=o?o.q:"";fresh_=true;
  unit=o&&it.units.includes(o.u)?o.u:(last&&it.units.includes(last.u)?last.u:it.units[0]);
  n.firstChild.textContent=it.name;
  n.className=it.name.length>34?"s":it.name.length>20?"m":"";
  if(dir){void n.offsetWidth;n.classList.add(dir==="l"?"in-l":"in-r")}
  $("hint").innerHTML=last?`<button id="useLast">Last order: ${esc(fmt(last.q,last.u))}</button>`:"";
  if(last)$("useLast").onclick=()=>{buf=last.q;if(it.units.includes(last.u))unit=last.u;fresh_=false;buzz();drawEntry()};
  drawEntry(true);
}
function fracOK(){return unit==="kg"||unit==="litre"}
function drawEntry(resetScroll){
  const it=curItem(),l=items();
  $("pos").textContent=it?`${S.cur[T()]+1} / ${l.length}`:"";
  const q=$("qty");q.innerHTML=buf?esc(buf):'<span class="ph">Enter qty</span>';q.classList.toggle("cur",!!buf);
  const u=$("units");u.innerHTML="";
  if(it)for(const x of it.units){const b=document.createElement("button");b.textContent=x;if(x===unit)b.className="on";b.onclick=()=>setUnit(x);u.appendChild(b)}
  if(resetScroll)u.scrollLeft=0;
  requestAnimationFrame(()=>$("unitsWrap").classList.toggle("more",u.scrollWidth>u.clientWidth+2&&u.scrollLeft+u.clientWidth<u.scrollWidth-2));
  document.querySelectorAll("#pad .fr").forEach(b=>b.classList.toggle("off",!fracOK()));
  $("nextKey").textContent=editReturn?"DONE":"NEXT";
  $("nav").classList.toggle("hide",editReturn);$("editBar").classList.toggle("hide",!editReturn);
}
function setUnit(x){
  buzz();
  if(buf&&SMALL[unit]===x&&/[¼½¾.]/.test(buf)){buf=String(Math.round(numVal(buf)*1000));fresh_=false}
  else if(buf&&BIG[unit]===x){const v=numVal(buf);if(v>=1000&&v%250===0){buf=fromNum(v/1000);fresh_=false}}
  unit=x;drawEntry();
}
$("units").addEventListener("scroll",()=>{const u=$("units");$("unitsWrap").classList.toggle("more",u.scrollLeft+u.clientWidth<u.scrollWidth-2)});
function commit(){
  const it=curItem();if(!it)return null;
  const q=buf.replace(/\.$/,"");const o=ord()[it.id];
  if(q&&numVal(q)>0){
    if(!o||o.q!==q||o.u!==unit){S.orders[T()].q={...ord(),[it.id]:{q,u:unit}};store.setQty(T(),it.id,{q,u:unit})}
    return it.id;
  }
  if(o&&!buf){const c={...ord()};delete c[it.id];S.orders[T()].q=c;store.delQty(T(),it.id)}
  return null;
}
function go(i,dir){const l=items();S.cur[T()]=Math.max(0,Math.min(l.length-1,i));saveLocal();loadItem(dir)}
function smallCheck(then){
  const it=curItem(),q=buf.replace(/\.$/,""),big=BIG[unit];
  if(!it||!q||!big||!it.units.includes(big)||/[¼½¾.]/.test(q)||numVal(q)>=50)return then();
  sheet(`${it.name}`,`<div class="help"><p><b>${esc(q)} ${unit}?</b> That looks small. Did you mean ${esc(q)} ${big}?</p></div>
    <button class="primary" id="scBig">${esc(q)} ${big}</button><button class="secondary" id="scSmall">${esc(q)} ${unit}</button>`);
  $("scBig").onclick=()=>{unit=big;closeSheet();then()};$("scSmall").onclick=()=>{closeSheet();then()};
}
function advance(){
  smallCheck(()=>{
    const id=commit();
    if(editReturn){editReturn=false;drawEntry();follow=true;flashId=id;draw();openCheck(id);return}
    if(id){follow=true;flashId=id}
    if(S.cur[T()]>=items().length-1){draw();loadItem();if(entries().length)openCheck();else toast("End of the list");return}
    go(S.cur[T()]+1,"l");draw();
  });
}
function back(){const id=commit();if(id)follow=true;if(S.cur[T()]>0)go(S.cur[T()]-1,"r");draw()}
function press(k){
  buzz();
  if(k==="next")return advance();
  if(k==="del"){buf=fresh_?"":buf.slice(0,-1);fresh_=false;drawEntry();return}
  if("¼½¾.".includes(k)&&!fracOK()){toast("Fractions only for kg / litre");return}
  if(fresh_){buf="";fresh_=false}
  if("¼½¾".includes(k)){if(buf.includes("."))return;buf=buf.replace(/[¼½¾]$/,"")+k;drawEntry();return}
  if(/[¼½¾]$/.test(buf))return;
  if(k==="."){if(buf.includes("."))return;buf=(buf||"0")+".";drawEntry();return}
  if(buf.length>=6)return;
  if(buf==="0")buf="";
  buf+=k;drawEntry();
}

/* ================= top box ================= */
function pages(e){
  const rows=$("rows"),H=rows.clientHeight;
  const m=document.createElement("div");m.id="measure";rows.appendChild(m);
  m.innerHTML=e.map(x=>`<div class="row"><span class="no">00.</span><span class="nm">${esc(x.item.name)}</span><span class="q">${esc(fmt(x.q,x.u))}</span></div>`).join("");
  const out=[];let start=0,used=0;
  [...m.children].forEach((r,i)=>{const h=r.offsetHeight;if(used+h>H&&i>start){out.push([start,i]);start=i;used=0}used+=h});
  if(e.length)out.push([start,e.length]);m.remove();return out;
}
function drawTop(){
  const e=entries(),rows=$("rows");rows.innerHTML="";
  $("topTitle").textContent=e.length?`Entered: ${e.length}`:"Entered";
  const cb=$("checkBtn");cb.classList.toggle("hide",!e.length);cb.textContent=`Check and share (${e.length})`;
  const pager=$("pager");pager.innerHTML="";
  if(!e.length){
    const last=S.orders[T()].last||{},n=Object.keys(last).filter(id=>findItem(T(),id)&&!findItem(T(),id).del).length;
    rows.innerHTML=`<div class="empty"><div><b>Nothing entered yet.</b><br>Type the quantity below and tap <b>NEXT</b>.<br>Empty box + NEXT skips the item.</div>${n?`<button class="nb" id="repeatBtn">↻ Repeat last order (${n} items)</button>`:""}</div>`;
    if(n)$("repeatBtn").onclick=repeatLast;
    return;
  }
  const pg=pages(e);
  if(follow){const idx=flashId?e.findIndex(x=>x.item.id===flashId):e.length-1;topPage=Math.max(0,pg.findIndex(([a,b])=>idx>=a&&idx<b))}
  topPage=Math.max(0,Math.min(pg.length-1,topPage));
  const [a,b]=pg[topPage];
  e.slice(a,b).forEach((x,j)=>{
    const d=document.createElement("div");d.className="row"+(x.item.id===flashId?" flash":"");
    d.innerHTML=`<span class="no">${a+j+1}.</span><span class="nm"></span><span class="q"></span>`;
    d.querySelector(".nm").textContent=x.item.name;d.querySelector(".q").textContent=fmt(x.q,x.u);
    d.onclick=()=>lineMenu(x.item);rows.appendChild(d);
  });
  flashId=null;
  if(pg.length>1){
    pager.innerHTML=`<button aria-label="Previous page">‹</button><span>${topPage+1} / ${pg.length}</span><button aria-label="Next page">›</button>`;
    const [p,,n]=pager.children;p.onclick=()=>turn(-1);n.onclick=()=>turn(1);
  }
}
function turn(d){follow=false;topPage+=d;buzz();drawTop()}
function draw(){
  document.querySelectorAll(".tabs button").forEach(b=>b.classList.toggle("on",b.dataset.tab===T()));
  for(const t of ["prov","veg"]){const n=entries(t).length;$("n"+t).textContent=n||""}
  document.body.classList.toggle("test",TEST);
  drawTop();
}
new ResizeObserver(()=>{if(ready)drawTop()}).observe($("rows"));

function removeItem(id,t=T()){
  const o=ord(t)[id];if(!o)return;
  const c={...ord(t)};delete c[id];S.orders[t].q=c;store.delQty(t,id);
  follow=false;draw();if(!$("check").classList.contains("hide"))openCheck();
  if(curItem()&&curItem().id===id&&t===T())loadItem();
  toast("Removed",()=>{S.orders[t].q={...ord(t),[id]:o};store.setQty(t,id,o);draw();if(!$("check").classList.contains("hide"))openCheck();if(curItem()&&curItem().id===id)loadItem()},5000);
}
function lineMenu(it){
  const o=ord()[it.id];
  sheet(it.name,`<button class="opt" id="lmC">✎ Change quantity<small>Now: ${esc(fmt(o.q,o.u))}</small></button>
    <button class="opt danger" id="lmR">✕ Remove from this order<small>The item stays in the list for next time</small></button>`);
  $("lmC").onclick=()=>{closeSheet();go(items().findIndex(i=>i.id===it.id))};
  $("lmR").onclick=()=>{closeSheet();removeItem(it.id)};
}
function repeatLast(){
  const t=T(),last=S.orders[t].last||{},q={};
  for(const id in last){const it=findItem(t,id);if(it&&!it.del)q[id]=last[id]}
  S.orders[t].q=q;store.setFields(t,{q});follow=true;draw();loadItem();
  toast("Last order filled in. Change only what's different.",()=>{S.orders[t].q={};store.setFields(t,{q:{}});draw();loadItem()},6000);
}

/* ================= check and share ================= */
function openCheck(focusId){
  const t=T(),e=entries(t),c=$("check");
  c.classList.remove("hide");
  c.innerHTML=`<div class="ch"><button class="nb" id="ckBack">‹ Back to edit</button><div class="tt">${TABNAME[t]} · ${e.length}</div></div>
    <div class="body"><div id="ckList"></div><button class="addItem" id="ckAdd">＋ Add item</button>
    <div class="sec">Delivery note (optional)</div><div id="ckNotes"></div></div>
    <div class="foot"><button class="btn-wa" id="ckShare">${waIcon()} Share ${TABNAME[t]} on WhatsApp</button></div>`;
  const list=$("ckList");
  if(!e.length)list.innerHTML=`<div class="empty" style="height:auto;padding:30px 0">No items yet.</div>`;
  e.forEach(x=>{const d=document.createElement("div");d.className="cl";
    d.innerHTML=`<span class="nm"></span><span class="q"></span><button class="x" aria-label="Remove">✕</button>`;
    d.querySelector(".nm").textContent=x.item.name;d.querySelector(".q").textContent=fmt(x.q,x.u);
    d.onclick=()=>editFromCheck(x.item.id);
    if(x.item.id===focusId)setTimeout(()=>{d.scrollIntoView({block:"center"});d.classList.add("flash")},50);
    d.querySelector(".x").onclick=ev=>{ev.stopPropagation();buzz();removeItem(x.item.id,t)};
    list.appendChild(d)});
  const notes=$("ckNotes");
  for(const n of NOTES){const b=document.createElement("button");b.className="note"+(S.orders[t].note===n?" on":"");
    b.innerHTML="<i></i><span></span>";b.lastChild.textContent=n;
    b.onclick=()=>{buzz();const v=S.orders[t].note===n?"":n;S.orders[t].note=v;store.setFields(t,{note:v});openCheck()};notes.appendChild(b)}
  $("ckBack").onclick=()=>{c.classList.add("hide")};
  $("ckAdd").onclick=()=>addItemSheet();
  $("ckShare").onclick=()=>{if(!e.length){toast("Nothing to share yet");return}shareOrder(t)};
}
function editFromCheck(id){
  const i=items().findIndex(x=>x.id===id);if(i<0)return;
  $("check").classList.add("hide");editReturn=true;go(i);
}
$("editCancel").onclick=()=>{editReturn=false;loadItem();openCheck()};
function addItemSheet(){
  const t=T();
  sheet("Add item",`<div class="search"><input class="field" id="aiQ" placeholder="Search ${TABNAME[t]} items" autocomplete="off"></div><div id="aiL"></div>`);
  const drawL=()=>{
    const q=$("aiQ").value.trim().toLowerCase(),o=ord(t);
    const sk=items(t).filter(i=>!o[i.id]&&(!q||i.name.toLowerCase().includes(q)));
    const L=$("aiL");L.innerHTML="";
    if(!q&&!sk.length)L.innerHTML=`<div class="sec">All items are already in the order.</div>`;
    else if(!q)L.innerHTML=`<div class="sec">Skipped items</div>`;
    sk.forEach(i=>{const d=document.createElement("div");d.className="li";d.innerHTML=`<span class="nm"></span>`;d.firstChild.textContent=i.name;
      d.onclick=()=>{closeSheet();editFromCheck(i.id)};L.appendChild(d)});
    const exact=items(t).some(i=>i.name.toLowerCase()===q);
    if(q&&!exact){const d=document.createElement("div");d.className="li add";d.textContent=`＋ Add "${$("aiQ").value.trim()}" as new item`;
      d.onclick=()=>itemForm(null,$("aiQ").value.trim(),"end");L.appendChild(d)}
    if(q&&!sk.length&&exact)L.insertAdjacentHTML("afterbegin",`<div class="sec">This item is already in the order.</div>`);
  };
  $("aiQ").oninput=drawL;drawL();
}
let pendingShare=null;
function shareOrder(t){
  buzz();const text=message(t);pendingShare=t;ls.set("cl_pending",t);
  openWA(text);
  setTimeout(()=>{if(pendingShare)afterShare(t)},900);
}
function afterShare(t){
  pendingShare=null;ls.set("cl_pending","");
  const other=t==="prov"?"veg":"prov",on=entries(other).length;
  sheet(`Did you send the ${TABNAME[t]} list?`,`<div class="help"><p>If the shop got the list, clear it for the next order. The quantities will show as "Last order" next time.</p></div>
    <button class="primary" id="asClr">Sent ✓ Clear for next order</button><button class="secondary" id="asKeep">Not yet. Keep the list</button>`);
  $("asKeep").onclick=closeSheet;
  $("asClr").onclick=()=>{
    const q={...ord(t)},note=S.orders[t].note||"";
    store.addLog({tab:t,text:message(t),count:Object.keys(q).length,test:TEST});
    S.orders[t]={...S.orders[t],q:{},note:"",last:q};store.setFields(t,{q:{},note:"",last:q});
    S.cur[t]=0;saveLocal();$("check").classList.add("hide");follow=true;draw();loadItem();
    if(on){sheet(`${TABNAME[t]} sent ✓`,`<div class="help"><p>${TABNAME[other]} has ${on} items waiting.</p></div>
      <button class="primary" id="asNext">Now share ${TABNAME[other]}</button><button class="secondary" id="asLater">Later</button>`);
      $("asLater").onclick=closeSheet;$("asNext").onclick=()=>{closeSheet();switchTab(other);openCheck()}}
    else{closeSheet();toast(`${TABNAME[t]} sent ✓ Cleared for next order`)}
  };
}
function openWA(text){location.href="https://wa.me/?text="+encodeURIComponent(text)}
function waIcon(){return '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2s.2-1.1.1-1.2c0-.1-.2-.2-.4-.3z"/></svg>'}

/* keep pop-ups above the on-screen keyboard */
function fitView(){const v=window.visualViewport,r=document.documentElement.style;
  r.setProperty("--vvh",(v?v.height:innerHeight)+"px");r.setProperty("--vvt",(v?v.offsetTop:0)+"px")}
fitView();
if(window.visualViewport){visualViewport.addEventListener("resize",fitView);visualViewport.addEventListener("scroll",fitView)}
addEventListener("resize",fitView);
/* ================= sheets ================= */
function sheet(title,html){
  $("sheet").innerHTML=`<div class="sh-h"><span></span><button class="icon-btn" id="shX" aria-label="Close">✕</button></div><div class="sh-b">${html}</div>`;
  $("sheet").querySelector(".sh-h span").textContent=title;
  $("ov").classList.add("show");$("shX").onclick=closeSheet;
}
function closeSheet(){$("ov").classList.remove("show")}
$("ov").addEventListener("click",e=>{if(e.target.id==="ov")closeSheet()});

let editMode=false;
function listSheet(){
  const t=T();
  sheet(`${TABNAME[t]} list`,`<div class="search"><input class="field" id="lsQ" placeholder="Search item" autocomplete="off">
    <button class="secondary" id="edT" style="margin-top:8px">${editMode?"✓ Done editing":"✎ Edit list (rename, move, delete)"}</button></div><div id="lsL"></div>`);
  $("edT").onclick=()=>{editMode=!editMode;listSheet()};
  const drawL=()=>{
    const l=S.lists[t].items,o=ord(t),q=$("lsQ").value.trim().toLowerCase(),L=$("lsL");L.innerHTML="";
    let n=0;
    for(const it of l){if(it.del)continue;n++;if(q&&!it.name.toLowerCase().includes(q))continue;
      const isCur=curItem()&&curItem().id===it.id;
      const d=document.createElement("div");d.className="li"+(isCur&&!q?" cur":"");d.dataset.id=it.id;
      d.innerHTML=`<span class="no">${n}.</span><span class="nm"></span>`+(editMode?`<button class="mini" data-a="up" aria-label="Move up">↑</button><button class="mini" data-a="dn" aria-label="Move down">↓</button><button class="mini" data-a="ed" aria-label="Rename">✎</button><button class="mini" data-a="rm" aria-label="Delete">🗑</button>`:`<span class="q"></span>`);
      d.querySelector(".nm").textContent=it.name;if(!editMode&&o[it.id])d.querySelector(".q").textContent=fmt(o[it.id].q,o[it.id].u);
      L.appendChild(d)}
    const exact=l.some(i=>!i.del&&i.name.toLowerCase()===q);
    if(q&&!exact){const d=document.createElement("div");d.className="li add";d.textContent=`＋ Add "${$("lsQ").value.trim()}" as new item`;d.onclick=()=>itemForm(null,$("lsQ").value.trim(),"after");L.appendChild(d)}
    const dl=l.filter(i=>i.del);
    if(editMode&&dl.length&&!q){L.insertAdjacentHTML("beforeend",`<div class="sec">Deleted items</div>`);
      for(const it of dl){const d=document.createElement("div");d.className="li del";d.dataset.id=it.id;d.innerHTML=`<span class="nm"></span><button class="mini" data-a="rs" style="width:auto;padding:0 10px;text-decoration:none">Restore</button>`;d.firstChild.textContent=it.name;L.appendChild(d)}}
    L.querySelectorAll(".li[data-id]").forEach(row=>{
      const id=row.dataset.id;
      if(!editMode){row.onclick=()=>{closeSheet();go(items().findIndex(i=>i.id===id))};return}
      row.querySelectorAll("[data-a]").forEach(b=>b.onclick=ev=>{ev.stopPropagation();buzz();
        const i=l.findIndex(x=>x.id===id),it=l[i],a=b.dataset.a,keep=curItem()&&curItem().id;
        if(a==="up"||a==="dn"){let j=i;do{j+=a==="up"?-1:1}while(j>=0&&j<l.length&&l[j].del);if(j<0||j>=l.length)return;[l[i],l[j]]=[l[j],l[i]]}
        if(a==="ed"){itemForm(it);return}
        if(a==="rm"){it.del=true;if(o[id])removeItemSilent(t,id)}
        if(a==="rs")it.del=false;
        store.saveList(t,S.lists[t]);
        const k=items().findIndex(x=>x.id===keep);S.cur[t]=k>=0?k:0;saveLocal();drawL();draw();loadItem();
        if(a==="rm")toast(`"${it.name}" deleted`,()=>{it.del=false;store.saveList(t,S.lists[t]);drawL();draw();loadItem()},5000);
      });
    });
    const c=L.querySelector(".li.cur");if(c)c.scrollIntoView({block:"center"});
  };
  $("lsQ").oninput=drawL;drawL();
}
function removeItemSilent(t,id){const c={...ord(t)};delete c[id];S.orders[t].q=c;store.delQty(t,id)}

function itemForm(it,preset,where){
  const t=T(),isNew=!it;let sel=it?it.units.slice():[];
  sheet(isNew?`New item in ${TABNAME[t]}`:"Edit item",`
    <label class="lb">Item name</label><input class="field" id="fN" maxlength="60" autocomplete="off">
    <label class="lb">Units it is sold in (tap in order; the first is the usual unit)</label><div class="uopts" id="fU"></div>
    <div class="err" id="fE"></div><button class="primary" id="fS">${isNew?"Next: enter quantity":"Save"}</button>`);
  $("fN").value=it?it.name:(preset||"");
  const drawU=()=>{const box=$("fU");box.innerHTML="";for(const u of ALL_UNITS){const b=document.createElement("button");const k=sel.indexOf(u);
    b.textContent=u+(k===0?" ★":"");if(k>=0)b.className="on";b.onclick=()=>{if(k>=0)sel.splice(k,1);else sel.push(u);$("fE").textContent="";drawU()};box.appendChild(b)}};
  drawU();$("fN").oninput=()=>$("fE").textContent="";
  if(isNew&&!preset)setTimeout(()=>$("fN").focus(),250);
  $("fS").onclick=()=>{
    const name=$("fN").value.trim().replace(/\s+/g," ");
    if(!name){$("fE").textContent="Enter the item name";return}
    if(S.lists[t].items.some(x=>!x.del&&x!==it&&x.name.toLowerCase()===name.toLowerCase())){$("fE").textContent="This item is already in the list";return}
    const units=sel.length?sel:["kg"];
    if(isNew){
      const ni={id:t[0]+"n"+(S.lists[t].seq++),name,units,del:false},l=S.lists[t].items;
      const cur=curItem();const pos=where==="end"||!cur?l.length:l.indexOf(cur)+1;
      l.splice(pos,0,ni);store.saveList(t,S.lists[t]);closeSheet();
      if(where==="end"){editFromCheck(ni.id)}else go(items().findIndex(x=>x.id===ni.id));
      draw();toast("Added to the list for everyone");
    }else{const tg=findItem(t,it.id)||it;tg.name=name;tg.units=units;const o=ord(t)[it.id];if(o&&!units.includes(o.u))store.setQty(t,it.id,{...o,u:units[0]});store.saveList(t,S.lists[t]);listSheet();draw();loadItem()}
  };
}

/* ================= menu ================= */
function menu(){
  const t=T(),lastN=Object.keys(S.orders[t].last||{}).length;
  sheet("Menu",`
    <button class="opt" id="mL">☰ ${TABNAME[t]} list<small>Search, add, rename, move or delete items</small></button>
    ${lastN?`<button class="opt" id="mR">↻ Repeat last ${TABNAME[t]} order<small>Fills in last order's quantities</small></button>`:""}
    <button class="opt danger" id="mC">✕ Clear this ${TABNAME[t]} order<small>Removes all quantities entered now</small></button>
    <button class="opt" id="mO">🧾 Order log<small>Orders sent in the past</small></button>
    <button class="opt" id="mT">🧪 Test mode: ${TEST?"ON":"OFF"}<small>${TEST?"Tap to go back to the real list":"Try everything without touching the real list"}</small></button>
    <button class="opt" id="mH">？ How to use</button>
    <button class="opt" id="mTour">▶ Show tutorial again</button>
    <button class="opt" id="mS">💬 Support<small>Message to Jithin Xavier</small></button>
    <button class="opt" id="mP">🔑 Change staff PIN<small>Needs the admin PIN</small></button>
    <div style="text-align:center;color:var(--muted);font-size:13px;margin-top:12px">Canteen List v${VERSION}</div>`);
  $("mL").onclick=()=>{editMode=false;listSheet()};
  if($("mR"))$("mR").onclick=()=>{closeSheet();if(entries().length&&!confirm("Replace the quantities entered now with last order?"))return;repeatLast()};
  $("mC").onclick=()=>{const q={...ord(t)},note=S.orders[t].note||"";if(!Object.keys(q).length){toast("Nothing to clear");return}
    closeSheet();S.orders[t].q={};S.orders[t].note="";store.setFields(t,{q:{},note:""});S.cur[t]=0;saveLocal();follow=true;draw();loadItem();
    toast("Order cleared",()=>{S.orders[t].q=q;S.orders[t].note=note;store.setFields(t,{q,note});draw();loadItem()},8000)};
  $("mO").onclick=orderLog;
  $("mT").onclick=()=>{TEST=!TEST;ls.set("cl_test",TEST);if(!TEST&&qs.has("test"))history.replaceState(null,"",location.pathname);closeSheet();resubscribe();toast(TEST?"Test mode ON":"Back to the real list")};
  $("mH").onclick=help;$("mTour").onclick=()=>{closeSheet();startTour()};$("mS").onclick=support;$("mP").onclick=changePin;
}
async function orderLog(){
  sheet("Order log",`<div class="sec">Loading…</div>`);
  let list;try{list=await store.getLog()}catch(e){sheet("Order log",`<div class="sec">Couldn't load. Check the internet and try again.</div>`);return}
  if(!list.length){sheet("Order log",`<div class="sec">No orders sent yet.</div>`);return}
  const f=d=>d.toLocaleString("en-IN",{weekday:"short",day:"numeric",month:"short",hour:"numeric",minute:"2-digit"});
  sheet("Order log",list.map((x,i)=>`<div class="li" data-i="${i}"><span class="nm">${esc(f(x.at))}<br><small style="color:var(--muted)">${TABNAME[x.tab]||""} · ${x.count||0} items</small></span><span class="q">View ›</span></div>`).join(""));
  $("sheet").querySelectorAll(".li").forEach(r=>r.onclick=()=>{const x=list[r.dataset.i];
    sheet(`${TABNAME[x.tab]} · ${f(x.at)}`,`<div class="msgtext"></div><button class="btn-wa" id="olS" style="margin-top:12px">${waIcon()} Share again</button><button class="secondary" id="olB">‹ Back to log</button>`);
    $("sheet").querySelector(".msgtext").textContent=x.text;$("olS").onclick=()=>openWA(x.text);$("olB").onclick=orderLog});
}
const HELP={
en:`<p><b>1.</b> Choose <b>Provision</b> or <b>Vegetables</b> at the top.</p>
<p><b>2.</b> For each item, type the quantity and tap <b>NEXT</b>. To skip an item, tap NEXT with the box empty. You can also <b>swipe left or right</b> to move between items.</p>
<p><b>3.</b> Change the unit with the small buttons. <b>¼ ½ ¾</b> work only with kg and litre.</p>
<p><b>4.</b> Entered items show at the top, page by page. Tap a line to change or remove it.</p>
<p><b>5.</b> After the last item, the <b>Check and share</b> screen opens. You can open it any time from the top box.</p>
<p><b>6.</b> There you can tap an item to change it, use <b>+ Add item</b> for skipped or new items, and add a delivery note.</p>
<p><b>7.</b> Tap <b>Share</b> and choose the shop's chat. Do Provision and Vegetables separately.</p>
<p><b>8.</b> After sending, tap <b>Clear for next order</b>.</p>`,
ml:`<p><b>1.</b> മുകളിൽ നിന്ന് <b>Provision</b> അല്ലെങ്കിൽ <b>Vegetables</b> തിരഞ്ഞെടുക്കുക.</p>
<p><b>2.</b> ഓരോ സാധനത്തിനും ആവശ്യമായ അളവ് രേഖപ്പെടുത്തി <b>NEXT</b> ടാപ്പ് ചെയ്യുക. ആവശ്യമില്ലാത്ത സാധനമാണെങ്കിൽ അളവ് നൽകാതെ NEXT ടാപ്പ് ചെയ്താൽ മതി. ഇടത്തോട്ടോ വലത്തോട്ടോ സ്വൈപ്പ് ചെയ്തും സാധനങ്ങൾ മാറാവുന്നതാണ്.</p>
<p><b>3.</b> യൂണിറ്റ് (kg, gm മുതലായവ) മാറ്റുന്നതിന് അളവിന് അടുത്തുള്ള ചെറിയ ബട്ടൺ ടാപ്പ് ചെയ്യുക. <b>¼ ½ ¾</b> എന്നിവ kg, litre എന്നീ യൂണിറ്റുകൾക്ക് മാത്രമേ ഉപയോഗിക്കാൻ കഴിയൂ.</p>
<p><b>4.</b> രേഖപ്പെടുത്തിയ സാധനങ്ങൾ മുകളിൽ പേജുകളായി കാണാം. അളവ് മാറ്റുന്നതിനോ സാധനം ഒഴിവാക്കുന്നതിനോ ആ വരിയിൽ ടാപ്പ് ചെയ്യുക.</p>
<p><b>5.</b> അവസാനത്തെ സാധനം കഴിയുമ്പോൾ <b>Check and share</b> സ്ക്രീൻ തുറന്നുവരും. മുകളിലെ ബോക്സിൽ നിന്ന് എപ്പോൾ വേണമെങ്കിലും ഇത് തുറക്കാവുന്നതാണ്.</p>
<p><b>6.</b> ഈ സ്ക്രീനിൽ ഏതെങ്കിലും സാധനത്തിൽ ടാപ്പ് ചെയ്ത് അളവ് മാറ്റാവുന്നതാണ്. വിട്ടുപോയതോ പുതിയതോ ആയ സാധനങ്ങൾ ചേർക്കുന്നതിന് <b>+ Add item</b> ഉപയോഗിക്കുക. സാധനങ്ങൾ എപ്പോൾ എത്തിക്കണമെന്ന കുറിപ്പും ഇവിടെ ചേർക്കാവുന്നതാണ്.</p>
<p><b>7.</b> <b>Share</b> ടാപ്പ് ചെയ്ത് ബന്ധപ്പെട്ട കടയുടെ WhatsApp ചാറ്റ് തിരഞ്ഞെടുക്കുക. Provision, Vegetables ലിസ്റ്റുകൾ വെവ്വേറെ അയയ്ക്കേണ്ടതാണ്.</p>
<p><b>8.</b> ലിസ്റ്റ് അയച്ചതിനുശേഷം <b>Clear for next order</b> ടാപ്പ് ചെയ്യുക.</p>`};
function help(){
  const lang=ls.get("cl_helplang","ml");
  sheet(lang==="ml"?"എങ്ങനെ ഉപയോഗിക്കാം":"How to use",`<div style="margin-bottom:10px"><span class="seg"><button data-l="ml" class="${lang==="ml"?"on":""}">മലയാളം</button><button data-l="en" class="${lang==="en"?"on":""}">English</button></span></div><div class="help">${HELP[lang]}</div>`);
  $("sheet").querySelectorAll(".seg button").forEach(b=>b.onclick=()=>{ls.set("cl_helplang",b.dataset.l);help()});
}
function support(){
  sheet("Message to Jithin Xavier",`<label class="lb">Your message</label>
    <textarea class="field" id="sT" maxlength="1000" placeholder="Something not working, or an idea to make it better…"></textarea>
    <div class="err" id="sE"></div><button class="btn-wa" id="sB">${waIcon()} Send on WhatsApp</button>
    <div style="font-size:14px;color:var(--muted);margin-top:8px">WhatsApp will open. Choose Jithin Xavier's chat.</div>`);
  $("sT").oninput=()=>$("sE").textContent="";
  $("sB").onclick=()=>{const v=$("sT").value.trim();if(!v){$("sE").textContent="Type your message first";return}
    openWA("Canteen List – Support:\n"+v+"\n\n(v"+VERSION+(TEST?", test mode":"")+")")};
}
function changePin(){
  const steps=[["Enter admin PIN"],["Enter new staff PIN"],["Enter new staff PIN again"]];let vals=[],k=0;
  sheet("Change staff PIN",`<div class="lbl" id="cpL" style="text-align:center;font-size:18px"></div><div class="pin" id="cpPad" style="margin:0 auto"></div>`);
  const pad=pinPad($("cpPad"),async v=>{
    vals[k]=v;
    if(k===2&&vals[1]!==vals[2]){pad.fail("PINs don't match. Enter the new PIN again.");k=1;$("cpL").textContent=steps[1][0];return}
    if(k<2){k++;$("cpL").textContent=steps[k][0];pad.reset();return}
    pad.msg("Saving…");
    const r=await store.changePin(vals[0],ls.get("cl_pin",""),vals[1]);
    if(r==="ok"){ls.set("cl_pin",vals[1]);closeSheet();toast("Staff PIN changed. Give the new PIN to staff.",null,4000)}
    else if(r==="bad"){k=0;vals=[];$("cpL").textContent=steps[0][0];pad.fail("Wrong admin PIN")}
    else{pad.fail("No internet. Try again.");k=0;$("cpL").textContent=steps[0][0]}
  });
  $("cpL").textContent=steps[0][0];
}

/* ================= PIN pad ================= */
function pinPad(el,onDone){
  el.innerHTML=`<div class="dots">${"<i></i>".repeat(6)}</div><div class="msg"></div><div class="keys">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-k="${n}">${n}</button>`).join("")}<span></span><button data-k="0">0</button><button data-k="del" aria-label="Delete">⌫</button></div>`;
  let v="",busy=false;const dots=el.querySelectorAll(".dots i"),msg=el.querySelector(".msg");
  const show=()=>dots.forEach((d,i)=>d.classList.toggle("on",i<v.length));
  el.querySelector(".keys").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||busy)return;buzz();msg.textContent="";
    if(b.dataset.k==="del")v=v.slice(0,-1);else if(v.length<6)v+=b.dataset.k;show();
    if(v.length===6){busy=true;const x=v;setTimeout(()=>{busy=false;onDone(x)},120)}});
  return{reset(){v="";show()},msg(t){msg.textContent=t},fail(t){v="";show();msg.textContent=t;const d=el.querySelector(".dots");d.classList.remove("shake");void d.offsetWidth;d.classList.add("shake")}};
}

/* ================= tutorial ================= */
const TOUR=[["#qty","Type the quantity here using the number pad below."],["#unitsWrap","Change the unit here. Swipe left if there are more units."],
  ["#nextKey","Tap NEXT to save and move to the next item. Empty box + NEXT skips it."],["#entry","You can also swipe left or right here to move between items."],
  ["#top","Entered items show here, page by page. Tap a line to change it."],["#listBtn","Find any item, or add a new one, from List and ＋ New item."],
  ["#menuBtn","Help, order log, test mode and support are in this menu."]];
function startTour(){
  const tr=$("tour");let i=0;tr.classList.remove("hide");tr.innerHTML=`<div class="hole"></div><div class="tip"><div class="tx"></div><div class="tc"><span></span><button id="tSkip">Skip</button><button class="tn" id="tNext">Next</button></div></div>`;
  const hole=tr.querySelector(".hole"),tip=tr.querySelector(".tip");
  const end=()=>{tr.classList.add("hide");ls.set("cl_tour",1)};
  const step=()=>{
    if(i>=TOUR.length)return end();
    const el=document.querySelector(TOUR[i][0]);const r=el.getBoundingClientRect();
    Object.assign(hole.style,{left:r.left-6+"px",top:r.top-6+"px",width:r.width+12+"px",height:r.height+12+"px"});
    tip.querySelector(".tx").textContent=TOUR[i][1];tip.querySelector(".tc span").textContent=`${i+1} of ${TOUR.length}`;
    $("tNext").textContent=i===TOUR.length-1?"Done":"Next";
    const below=r.bottom+14,th=tip.offsetHeight||120;
    tip.style.top=(below+th<innerHeight?below:Math.max(10,r.top-th-14))+"px";
  };
  $("tSkip").onclick=end;$("tNext").onclick=()=>{i++;step()};step();
}

/* ================= swipe ================= */
let sw=null;
$("entry").addEventListener("touchstart",e=>{if(e.target.closest("#units"))return sw=null;sw={x:e.touches[0].clientX,y:e.touches[0].clientY}},{passive:true});
$("entry").addEventListener("touchend",e=>{if(!sw)return;const dx=e.changedTouches[0].clientX-sw.x,dy=e.changedTouches[0].clientY-sw.y;sw=null;
  if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5){if(dx<0)advance();else if(!editReturn)back()}});
let tsw=null;
$("rows").addEventListener("touchstart",e=>{tsw=e.touches[0].clientX},{passive:true});
$("rows").addEventListener("touchend",e=>{if(tsw===null)return;const dx=e.changedTouches[0].clientX-tsw;tsw=null;if(Math.abs(dx)>60)turn(dx<0?1:-1)});

/* ================= wiring ================= */
function switchTab(t){if(S.tab===t)return;commit();S.tab=t;editReturn=false;saveLocal();follow=true;draw();loadItem()}
document.querySelectorAll(".tabs button").forEach(b=>b.onclick=()=>{buzz();switchTab(b.dataset.tab)});
$("pad").addEventListener("click",e=>{const b=e.target.closest("button");if(b)press(b.dataset.k)});
$("backBtn").onclick=()=>{buzz();back()};
$("listBtn").onclick=()=>{buzz();commit();editMode=false;draw();listSheet()};
$("newBtn").onclick=()=>{buzz();commit();draw();itemForm(null,"","after")};
$("menuBtn").onclick=()=>{buzz();menu()};
$("checkBtn").onclick=()=>{buzz();commit();draw();openCheck()};
document.addEventListener("visibilitychange",()=>{if(document.hidden){if(ready)commit()}else{wake();if(pendingShare)afterShare(pendingShare)}});
const net=()=>$("offline").classList.toggle("hide",navigator.onLine);addEventListener("online",net);addEventListener("offline",net);net();

let wl=null;async function wake(){try{if("wakeLock" in navigator&&!document.hidden&&!wl){wl=await navigator.wakeLock.request("screen");wl.addEventListener("release",()=>wl=null)}}catch(e){}}

function resubscribe(){
  Object.values(unsub).forEach(f=>f&&f());
  S.orders={prov:{},veg:{}};S.lists={prov:defaultList("prov"),veg:defaultList("veg")};
  let first=true;
  for(const t of ["prov","veg"]){
    unsub[t]=store.watch(t,l=>{S.lists[t]={items:l.items||[],seq:l.seq||1000};if(t===T()&&!editingNow())loadItem();draw()},
      o=>{const keepBuf=t===T()&&!fresh_;S.orders[t]={q:o.q||{},note:o.note||"",last:o.last||{}};draw();if(t===T()&&!keepBuf)loadItem()},
      err=>{if(err&&err.code==="permission-denied")lockOut()});
  }
  draw();loadItem();
}
function editingNow(){return !fresh_}
function lockOut(){Object.values(unsub).forEach(f=>f&&f());unsub={};ls.set("cl_pin","");showLock("PIN has changed. Enter the new PIN.")}

/* ================= start ================= */
function showLock(m){
  const lk=$("lock");lk.classList.remove("hide","out");
  const pad=pinPad($("lockPin"),async v=>{
    pad.msg("Checking…");
    const r=await store.tryPin(v);
    if(r==="ok"){ls.set("cl_pin",v);lk.classList.add("out");setTimeout(()=>lk.classList.add("hide"),450);enter()}
    else pad.fail(r==="bad"?"Wrong PIN. Try again.":"No internet. Connect and try again.");
  });
  if(m)pad.msg(m);
}
function enter(){ready=true;resubscribe();wake();const pd=ls.get("cl_pending","");if(pd)setTimeout(()=>{switchTab(pd);afterShare(pd)},600);else if(!ls.get("cl_tour",0))setTimeout(startTour,500)}
(async function start(){
  const sp=$("splash"),t0=Date.now();
  document.body.classList.toggle("test",TEST);
  let err=null;
  try{store=MOCK?mockStore():await firebaseStore()}catch(e){err=e}
  await new Promise(r=>setTimeout(r,Math.max(0,1900-(Date.now()-t0))));
  if(err){sp.querySelector("p").textContent="Couldn't connect. Check the internet and reopen.";return}
  const saved=ls.get("cl_pin","");let ok=false;
  if(saved&&!navigator.onLine)ok=true;else if(saved){const r=await store.tryPin(saved);ok=r==="ok"||r==="offline"}
  if(!ok)showLock();
  sp.classList.add("out");setTimeout(()=>sp.remove(),600);
  if(ok)enter();
})();
if("serviceWorker" in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(()=>{});
