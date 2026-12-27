"use strict";
/* MyKitchen v0.2.1 — 냉장고 재고 기반 오늘의 메뉴 추천 (정적 웹앱, localStorage) */

const RECIPES = [
 {id:"egg-toast",name:"달걀 토스트",meal:["breakfast"],time:10,servings:2,color:"#f7c948",icon:"🍞",
  ingredients:[["식빵","2장"],["달걀","2개"],["버터","조금"],["우유","조금"]],
  steps:["식빵을 노릇하게 굽는다.","달걀에 우유 조금을 넣고 풀어 스크램블을 만든다.","버터를 바른 토스트 위에 달걀을 올린다.","소금·후추로 간하고 따뜻할 때 먹는다."]},
 {id:"oatmeal",name:"바나나 오트밀",meal:["breakfast"],time:8,servings:1,color:"#e8b04b",icon:"🥣",
  ingredients:[["오트밀","40g"],["우유","200ml"],["바나나","1개"],["꿀","1작은술"]],
  steps:["냄비에 오트밀과 우유를 넣고 중불에서 3분 끓인다.","바나나 절반은 으깨 넣고, 절반은 썰어 올린다.","꿀을 뿌려 마무리한다."]},
 {id:"miso-soup",name:"된장국과 밥",meal:["breakfast","lunch"],time:20,servings:3,color:"#a9714b",icon:"🍲",
  ingredients:[["된장","2큰술"],["두부","1/2모"],["양파","1/2개"],["애호박","1/3개"],["밥","3공기"]],
  steps:["물 4컵을 끓이고 된장을 푼다.","양파와 애호박을 넣고 5분 끓인다.","두부를 넣고 3분 더 끓인다.","밥과 함께 낸다."]},
 {id:"yogurt",name:"요거트 과일볼",meal:["breakfast"],time:5,servings:1,color:"#f2a7bb",icon:"🍓",
  ingredients:[["요거트","1컵"],["바나나","1개"],["견과류","한 줌"],["꿀","조금"]],
  steps:["그릇에 요거트를 담는다.","바나나를 썰어 올린다.","견과류와 꿀을 뿌린다."]},
 {id:"kimchi-fried-rice",name:"김치볶음밥",meal:["lunch","dinner"],time:15,servings:2,color:"#d64533",icon:"🍚",
  ingredients:[["김치","1컵"],["밥","2공기"],["달걀","2개"],["대파","1대"],["참기름","1큰술"]],
  steps:["김치를 잘게 썰어 기름에 볶는다.","밥을 넣고 김치 국물 조금과 함께 볶는다.","참기름을 두르고 달걀프라이를 올린다.","대파를 뿌려 낸다."]},
 {id:"tuna-mayo",name:"참치마요 덮밥",meal:["lunch"],time:10,servings:2,color:"#e88ca0",icon:"🐟",
  ingredients:[["참치캔","1개"],["밥","2공기"],["마요네즈","2큰술"],["김","조금"],["달걀","2개"]],
  steps:["참치 기름을 빼고 마요네즈와 섞는다.","밥 위에 참치를 올린다.","스크램블 달걀과 김가루를 올린다."]},
 {id:"bibim-noodle",name:"비빔국수",meal:["lunch"],time:15,servings:2,color:"#c0392b",icon:"🍜",
  ingredients:[["소면","2인분"],["김치","1/2컵"],["오이","1/2개"],["달걀","1개"],["고추장","2큰술"]],
  steps:["소면을 삶아 찬물에 헹군다.","고추장·설탕·식초로 양념을 만든다.","면과 양념, 김치를 비빈다.","오이와 삶은 달걀을 올린다."]},
 {id:"sandwich",name:"햄치즈 샌드위치",meal:["breakfast","lunch"],time:10,servings:2,color:"#f0d48a",icon:"🥪",
  ingredients:[["식빵","4장"],["햄","2장"],["치즈","2장"],["상추","2장"],["마요네즈","조금"]],
  steps:["식빵에 마요네즈를 바른다.","상추·햄·치즈 순으로 올린다.","반으로 잘라 낸다."]},
 {id:"bulgogi",name:"소고기 불고기",meal:["dinner"],time:35,servings:4,color:"#8e4a2f",icon:"🥩",
  ingredients:[["소고기","500g"],["양파","1개"],["당근","1/2개"],["대파","1대"],["간장","5큰술"],["설탕","2큰술"]],
  steps:["간장·설탕·다진 마늘로 양념을 만든다.","소고기를 양념에 15분 재운다.","양파·당근과 함께 센 불에 볶는다.","대파를 넣고 한 번 더 볶아 낸다."]},
 {id:"kimchi-jjigae",name:"김치찌개",meal:["dinner"],time:30,servings:4,color:"#b03a2e",icon:"🥘",
  ingredients:[["김치","2컵"],["돼지고기","300g"],["두부","1모"],["양파","1개"],["대파","1대"]],
  steps:["돼지고기와 김치를 냄비에 볶는다.","물 3컵과 김치 국물을 넣고 15분 끓인다.","양파와 두부를 넣고 5분 더 끓인다.","대파를 올려 낸다."]},
 {id:"japchae",name:"잡채",meal:["dinner"],time:40,servings:4,color:"#7d9b4e",icon:"🍝",
  ingredients:[["당면","200g"],["소고기","200g"],["시금치","1단"],["당근","1개"],["양파","1개"],["간장","4큰술"]],
  steps:["당면을 삶아 간장·참기름에 버무린다.","소고기와 채소를 각각 볶는다.","모두 섞고 간을 맞춘다.","깨를 뿌려 낸다."]},
 {id:"salmon",name:"연어구이와 채소",meal:["dinner"],time:25,servings:3,color:"#f08a5d",icon:"🐠",
  ingredients:[["연어","3조각"],["브로콜리","1개"],["레몬","1/2개"],["버터","조금"],["밥","3공기"]],
  steps:["연어에 소금·후추를 뿌린다.","팬에 버터를 녹여 연어를 앞뒤로 굽는다.","브로콜리를 데친다.","레몬즙을 뿌려 밥과 함께 낸다."]},
 {id:"curry",name:"카레라이스",meal:["lunch","dinner"],time:30,servings:4,color:"#d9a441",icon:"🍛",
  ingredients:[["카레가루","1봉지"],["감자","2개"],["당근","1개"],["양파","1개"],["돼지고기","200g"],["밥","4공기"]],
  steps:["채소와 고기를 한입 크기로 썰어 볶는다.","물 3컵을 넣고 감자가 익을 때까지 끓인다.","카레가루를 풀고 걸쭉해질 때까지 저어 끓인다.","밥 위에 부어 낸다."]},
 {id:"pasta",name:"토마토 파스타",meal:["lunch","dinner"],time:20,servings:3,color:"#c94f3d",icon:"🍝",
  ingredients:[["파스타면","300g"],["토마토소스","1병"],["마늘","3쪽"],["양파","1/2개"],["치즈","조금"]],
  steps:["면을 소금물에 삶는다.","마늘과 양파를 볶고 토마토소스를 넣는다.","면을 소스에 버무린다.","치즈를 뿌려 낸다."]},
 {id:"gyeran-jjim",name:"달걀찜과 반찬 저녁",meal:["dinner"],time:15,servings:3,color:"#f2c14e",icon:"🍮",
  ingredients:[["달걀","4개"],["대파","1/2대"],["밥","3공기"],["김치","조금"]],
  steps:["달걀에 물 1컵과 소금을 넣어 푼다.","약불에서 저으며 익히다가 뚜껑을 덮어 3분 뜸 들인다.","대파를 올리고 밥·김치와 함께 낸다."]},
];

function dateOffset(days){
  const d=new Date(); d.setDate(d.getDate()+days);
  return d.toISOString().slice(0,10);
}
const SAMPLE = [
 {name:"달걀",qty:6,unit:"개",place:"냉장",expiry:dateOffset(12),lowAt:4,sample:true},
 {name:"우유",qty:1,unit:"병",place:"냉장",expiry:dateOffset(1),lowAt:1,sample:true},
 {name:"김치",qty:1,unit:"통",place:"냉장",expiry:dateOffset(30),lowAt:1,sample:true},
 {name:"밥",qty:3,unit:"공기분",place:"냉동",expiry:dateOffset(45),lowAt:2,sample:true},
 {name:"양파",qty:2,unit:"개",place:"실온",expiry:dateOffset(3),lowAt:2,sample:true},
 {name:"두부",qty:1,unit:"모",place:"냉장",expiry:dateOffset(0),lowAt:1,sample:true},
];

const KEY = "mykitchen_v1";
let stock = load();
let seed = Math.floor(Math.random()*1e6);

function load(){
  try{ const s = JSON.parse(localStorage.getItem(KEY));
    if(Array.isArray(s)) return s.map(i=>({qty:1,unit:"개",place:"냉장",expiry:"",lowAt:1,...i}));
  }catch(e){}
  return SAMPLE.slice();
}
function save(){ localStorage.setItem(KEY, JSON.stringify(stock)); }
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function daysLeft(expiry){
  if(!expiry) return null;
  const d = new Date(expiry+"T00:00:00"), now = new Date(); now.setHours(0,0,0,0);
  return Math.round((d-now)/86400000);
}
function expiryInfo(item){
  const d = daysLeft(item.expiry);
  if(d===null) return {d, level:"none", label:"기한 없음"};
  if(d<0)  return {d, level:"expired", label:"지남"};
  if(d===0) return {d, level:"urgent", label:"오늘까지"};
  if(d<=3) return {d, level:"urgent", label:"D-"+d};
  if(d<=7) return {d, level:"caution", label:"D-"+d};
  return {d, level:"fresh", label:"여유"};
}
function ddayChip(item){
  const e = expiryInfo(item);
  return `<span class="dday ${e.level}">${e.label}</span>`;
}
function urgentItems(){
  return stock.filter(i=>{ const d=daysLeft(i.expiry); return d!==null && d<=3; })
              .sort((a,b)=>daysLeft(a.expiry)-daysLeft(b.expiry));
}
const EXPIRY_RULES = [
  [/우유/,7],[/달걀|계란/,21],[/두부/,5],[/요거트/,7],[/치즈/,14],[/햄/,7],
  [/식빵|빵/,5],[/바나나/,4],[/상추|시금치/,3],[/오이/,5],[/애호박|브로콜리/,5],
  [/양파|당근/,14],[/감자/,21],[/김치/,30],
  [/소고기|돼지고기|닭고기|고기|연어|생선/,2],
  [/밥/,2],[/참치캔|카레|소스|고추장|된장|간장/,180],
  [/소면|파스타|당면|오트밀|견과/,180],
  [/채소|야채/,5],
];
function suggestExpiryDays(name, place){
  let days = null;
  for(const [re,d] of EXPIRY_RULES){ if(re.test(name)){ days=d; break; } }
  if(days===null) days = 7;
  if(place==="냉동" && days<30) days = 30;
  return days;
}
function findStock(name){
  return stock.find(i => i.qty>0 && (i.name.includes(name) || name.includes(i.name)));
}
function score(recipe){
  let have=0, urgent=0;
  for(const [name] of recipe.ingredients){
    const s = findStock(name);
    if(s){ have++; const d=daysLeft(s.expiry); if(d!==null && d<=3) urgent++; }
  }
  return {have, total:recipe.ingredients.length, urgent,
          value: have/recipe.ingredients.length + urgent*0.25};
}
function art(recipe, h){
  return `<div class="${h?'hero':'art'}" style="background:linear-gradient(135deg,${recipe.color},${recipe.color}99)">
    <svg width="110" height="110" viewBox="0 0 100 100" role="img" aria-label="${esc(recipe.name)}">
      <circle cx="50" cy="52" r="34" fill="#fff" opacity=".92"/>
      <circle cx="50" cy="52" r="26" fill="none" stroke="${recipe.color}" stroke-width="3"/>
      <text x="50" y="63" font-size="30" text-anchor="middle">${recipe.icon}</text>
    </svg></div>`;
}
const MEALS = [["breakfast","🌅 아침 (간단히)"],["lunch","☀️ 점심 (간단히)"],["dinner","🌙 저녁 (가족과 함께)"]];

function pick(meal){
  const pool = RECIPES.filter(r=>r.meal.includes(meal))
    .map(r=>({r, s:score(r)}))
    .sort((a,b)=> b.s.value-a.s.value);
  const top = pool.slice(0, Math.min(3,pool.length));
  return top[seed % top.length];
}

function renderMenu(){
  $("#menuCards").innerHTML = MEALS.map(([meal,label])=>{
    const {r,s} = pick(meal);
    return `<button class="card" data-recipe="${r.id}">${art(r)}
      <div class="body"><div class="meal">${label}</div><h3>${esc(r.name)}</h3>
      <div class="meta">⏱ ${r.time}분 · ${r.servings}인분</div>
      <div class="match"><span class="pct">재료 일치 ${Math.round(s.have/s.total*100)}%</span>
      <span>${s.have}/${s.total} 보유</span>${s.urgent?`<span class="tag">⏰ 임박 재료 활용 ${s.urgent}개</span>`:""}</div>
      <div class="match-bar"><i style="width:${Math.round(s.have/s.total*100)}%"></i></div>
      </div></button>`;
  }).join("");
  const chosen = new Set(MEALS.map(([m])=>pick(m).r.id));
  $("#moreRecipes").innerHTML = RECIPES.filter(r=>!chosen.has(r.id))
    .map(r=>({r,s:score(r)})).sort((a,b)=>b.s.value-a.s.value)
    .map(({r,s})=>`<div class="item"><span>${r.icon} <b>${esc(r.name)}</b>
      <span class="sub">일치 ${Math.round(s.have/s.total*100)}% · 재료 ${s.have}/${s.total} 보유 · ${r.time}분</span>
      ${s.urgent?`<span class="tag">⏰ 임박 재료 활용</span>`:""}</span>
      <button class="btn ghost" data-recipe="${r.id}">레시피</button></div>`).join("");
  document.querySelectorAll("[data-recipe]").forEach(b=>b.onclick=()=>showRecipe(b.dataset.recipe));
}

function showRecipe(id){
  const r = RECIPES.find(x=>x.id===id); if(!r) return;
  $("#recipeDetail").innerHTML = `${art(r,true)}
    <h2>${esc(r.name)}</h2><p class="meta">⏱ ${r.time}분 · ${r.servings}인분</p>
    <h3>재료</h3><div class="list">${r.ingredients.map(([name,qty])=>{
      const s=findStock(name);
      return `<div class="item"><span>${esc(name)} <span class="sub">${esc(qty)}</span></span>
        <span class="${s?'ok':'warn'}">${s?'✓ 있음':'✕ 없음 — 구매 필요'}</span></div>`;
    }).join("")}</div>
    <h3>만드는 순서</h3><ol class="steps">${r.steps.map(s=>`<li>${esc(s)}</li>`).join("")}</ol>`;
  $("#recipeModal").hidden = false;
}

function lowItems(){
  return stock.filter(i=>{
    const d = daysLeft(i.expiry);
    return i.qty <= (i.lowAt ?? 1) || (d!==null && d<=3);
  });
}
function renderExpiry(){
  const urg = urgentItems();
  const banner = $("#alertBanner");
  if(urg.length){
    banner.hidden = false;
    banner.innerHTML = `⏰ <b>먼저 먹어야 해요:</b> ` +
      urg.map(i=>`${esc(i.name)} ${ddayChip(i)}`).join(" · ");
  } else banner.hidden = true;
  $("#expiryStrip").innerHTML = urg.length
    ? `<h3>⏰ 먼저 먹어야 해요</h3><div class="strip">${urg.map(i=>
        `<div class="strip-card"><b>${esc(i.name)}</b> ${ddayChip(i)}
         <div class="sub">${esc(i.place)} · ${i.qty}${esc(i.unit)}</div></div>`).join("")}</div>`
    : "";
  $("#urgentSection").innerHTML = urg.length
    ? `<div class="urgent-box"><h3>⏰ 먼저 먹어야 해요 (${urg.length}개)</h3>
       <div class="list" style="margin:0">${urg.map(i=>
         `<div class="item"><span class="main"><b>${esc(i.name)}</b> ${ddayChip(i)}
          <div class="sub">${esc(i.place)} · 유통기한 ${esc(i.expiry)}</div></span>
          <span>${i.qty}${esc(i.unit)}</span></div>`).join("")}</div></div>`
    : "";
}
let stockFilter = "전체";
function renderStock(){
  const sorted = stock.map((item,idx)=>({item,idx})).sort((a,b)=>{
    const da=daysLeft(a.item.expiry), db=daysLeft(b.item.expiry);
    if(da===null && db===null) return 0;
    if(da===null) return 1;
    if(db===null) return -1;
    return da-db;
  }).filter(({item})=>{
    if(stockFilter==="전체") return true;
    if(stockFilter==="임박"){ const d=daysLeft(item.expiry); return d!==null && d<=3; }
    return item.place===stockFilter;
  });
  $("#stockList").innerHTML = sorted.length ? sorted.map(({item:i,idx})=>{
    const e = expiryInfo(i);
    const low = i.qty <= (i.lowAt ?? 1);
    return `<div class="item"><span class="main"><b>${esc(i.name)}</b>${i.sample?' <span class="sub">(예시)</span>':""} ${ddayChip(i)}
      <div class="sub">${esc(i.place)}${i.expiry?` · 유통기한 ${esc(i.expiry)}`:" · 유통기한을 입력하면 D-day로 알려 드려요"}
      ${low?' · <span class="warn">⚠ 수량 부족</span>':""}</div></span>
      <span class="qty"><button data-dec="${idx}" aria-label="수량 줄이기">−</button>
      <span class="num"><b>${i.qty}</b> ${esc(i.unit)}</span>
      <button data-inc="${idx}" aria-label="수량 늘리기">＋</button>
      <button class="del" data-del="${idx}" aria-label="${esc(i.name)} 삭제" title="삭제">🗑</button></span></div>`;
  }).join("") : `<p class="hint">${stock.length?"이 분류에는 재료가 없어요.":"재고가 비어 있어요. 재료를 추가하거나 영수증을 반영해 보세요."}</p>`;
  document.querySelectorAll("[data-inc]").forEach(b=>b.onclick=()=>{stock[b.dataset.inc].qty++;commit();});
  document.querySelectorAll("[data-dec]").forEach(b=>b.onclick=()=>{const i=stock[b.dataset.dec];i.qty=Math.max(0,i.qty-1);commit();});
  document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{stock.splice(b.dataset.del,1);commit();});
}
function renderShop(){
  const lows = lowItems();
  const badge = $("#alertBadge");
  badge.hidden = !lows.length;
  badge.textContent = lows.length ? `🛒 ${lows.length}` : "";
  const urgCount = urgentItems().length;
  const sb = $("#stockBadge"); sb.hidden = !urgCount; sb.textContent = urgCount || "";
  const shb = $("#shopBadge"); shb.hidden = !lows.length; shb.textContent = lows.length || "";
  $("#shopList").innerHTML = lows.length ? lows.map(i=>{
    const d=daysLeft(i.expiry);
    const why = d!==null && d<=3 ? `유통기한 ${d<0?"지남":d===0?"오늘까지":"D-"+d}` : `남은 수량 ${i.qty}${esc(i.unit)}`;
    return `<label class="item"><span><input type="checkbox" class="shop-check" value="${esc(i.name)}">
      <b>${esc(i.name)}</b></span><span class="warn">${why} — 구매하세요</span></label>`;
  }).join("") : `<p class="hint">지금은 부족한 재료가 없어요. 👍</p>`;
}
function commit(){ save(); renderExpiry(); renderMenu(); renderStock(); renderShop(); }

/* 탭 */
document.querySelectorAll(".tabbar button").forEach(b=>b.onclick=()=>{
  document.querySelectorAll(".tabbar button").forEach(x=>x.classList.toggle("active",x===b));
  document.querySelectorAll(".panel").forEach(p=>p.classList.toggle("active",p.id==="tab-"+b.dataset.tab));
});
$("#reshuffle").onclick = ()=>{ seed++; renderMenu(); };
$("#closeModal").onclick = ()=>{ $("#recipeModal").hidden = true; };
$("#recipeModal").addEventListener("click", e=>{ if(e.target.id==="recipeModal") e.target.hidden=true; });

/* 재고 필터 */
document.querySelectorAll("[data-filter]").forEach(b=>b.onclick=()=>{
  stockFilter = b.dataset.filter;
  document.querySelectorAll("[data-filter]").forEach(x=>x.classList.toggle("active",x===b));
  renderStock();
});

/* 추천 유통기한 자동 채우기 */
const addFormEl = $("#addForm");
function refreshExpirySuggestion(){
  const name = addFormEl.elements.name.value.trim();
  const place = addFormEl.elements.place.value;
  const exp = addFormEl.elements.expiry;
  if(!name) return;
  if(exp.value && exp.dataset.auto!=="1") return;
  const days = suggestExpiryDays(name, place);
  exp.value = dateOffset(days);
  exp.dataset.auto = "1";
  $("#expiryHint").textContent =
    `추천 유통기한: 오늘부터 ${days}일 뒤 (${exp.value}) — 실제 날짜로 바꿀 수 있어요.`;
}
addFormEl.elements.name.addEventListener("input", refreshExpirySuggestion);
addFormEl.elements.place.addEventListener("change", refreshExpirySuggestion);
addFormEl.elements.expiry.addEventListener("change", e=>{ e.target.dataset.auto=""; });

/* 유통기한 알림 (앱을 열었을 때만; 닫힌 상태 푸시는 불가) */
function notifyUrgent(force){
  const items = urgentItems().filter(i=>daysLeft(i.expiry)<=1);
  if(!items.length || !("Notification" in window) || Notification.permission!=="granted") return;
  const todayKey = "mykitchen_notified_" + dateOffset(0);
  if(!force && localStorage.getItem(todayKey)) return;
  localStorage.setItem(todayKey,"1");
  try{
    new Notification("MyKitchen 유통기한 알림", {
      body: items.map(i=>`${i.name} (${expiryInfo(i).label})`).join(", ") + " — 먼저 드세요.",
    });
  }catch(e){}
}
function refreshNotifyUI(){
  const btn = $("#notifyBtn"), st = $("#notifyStatus");
  if(!("Notification" in window)){
    btn.disabled = true;
    st.textContent = "이 브라우저는 알림을 지원하지 않아요. 앱을 열 때 위 배너로 알려 드릴게요.";
  } else if(Notification.permission==="granted"){
    btn.textContent = "알림 켜짐 ✓";
    st.textContent = "앱을 열 때 기한이 지났거나 오늘·내일까지인 재료를 하루 한 번 알려 드려요.";
  } else if(Notification.permission==="denied"){
    st.textContent = "알림이 차단돼 있어요. 브라우저 설정에서 허용하면 켤 수 있어요. 앱을 열 때 배너로도 알려 드려요.";
  }
}
$("#notifyBtn").onclick = async ()=>{
  if(!("Notification" in window)) return;
  if(Notification.permission==="default") await Notification.requestPermission();
  refreshNotifyUI();
  notifyUrgent(true);
};

/* 재고 추가 */
$("#addForm").onsubmit = e=>{
  e.preventDefault();
  const f = new FormData(e.target);
  const name = String(f.get("name")).trim(); if(!name) return;
  const qty = Number(f.get("qty")) || 1;
  const exist = stock.find(i=>i.name===name);
  if(exist){ exist.qty += qty; exist.sample=false; }
  else stock.push({name, qty, unit:String(f.get("unit")||"개"), place:String(f.get("place")),
                   expiry:String(f.get("expiry")||dateOffset(suggestExpiryDays(name,String(f.get("place"))))),
                   lowAt:Number(f.get("lowAt"))||1});
  e.target.reset();
  e.target.elements.expiry.dataset.auto="";
  $("#expiryHint").textContent = "재료 이름을 적으면 추천 유통기한을 자동으로 채워 드려요. 실제 날짜로 바꿀 수 있어요.";
  commit();
};

/* 영수증 텍스트 파싱 */
$("#parseReceipt").onclick = ()=>{
  const lines = $("#receiptText").value.split(/\n/).map(l=>l.trim()).filter(Boolean);
  const items = [];
  for(const line of lines){
    if(/합계|총액|카드|현금|거스름|부가세|total/i.test(line)) continue;
    const m = line.match(/^(.+?)\s*(?:x\s*)?(\d+)?\s*(?:개|봉지|팩|병|모|단|kg|g|L|ml)?\s*[\d,]*\s*원?$/i);
    let name = (m?m[1]:line).replace(/[\d,]+\s*원?$/,"").trim();
    if(name.length<1) continue;
    items.push({name, qty: m&&m[2]?Number(m[2]):1});
  }
  $("#receiptCandidates").innerHTML = items.length
    ? `<h3>재고에 넣을 품목 확인</h3><div class="list">${items.map((it,i)=>
        `<label class="item"><span><input type="checkbox" class="rc" data-i="${i}" checked>
         <b>${esc(it.name)}</b></span><span class="sub">${it.qty}개</span></label>`).join("")}</div>
       <button id="applyReceipt" class="btn">체크한 품목 재고에 반영</button>`
    : `<p class="hint">품목을 찾지 못했어요. 한 줄에 품목 하나씩 적어 주세요.</p>`;
  const btn = $("#applyReceipt");
  if(btn) btn.onclick = ()=>{
    document.querySelectorAll(".rc:checked").forEach(c=>{
      const it = items[Number(c.dataset.i)];
      const exist = stock.find(i=>i.name===it.name);
      if(exist){ exist.qty += it.qty; exist.sample=false; }
      else stock.push({name:it.name, qty:it.qty, unit:"개", place:"냉장",
                       expiry:dateOffset(suggestExpiryDays(it.name,"냉장")), lowAt:1});
    });
    $("#receiptCandidates").innerHTML = `<p class="ok">✓ 재고에 반영했어요. “오늘 메뉴”에서 추천이 바뀌었는지 확인해 보세요.</p>`;
    commit();
  };
};

/* 장보기 목록 복사 */
$("#copyShop").onclick = async ()=>{
  const names = lowItems().map(i=>i.name);
  const text = names.length ? "장보기 목록\n- " + names.join("\n- ") : "";
  try{ await navigator.clipboard.writeText(text); $("#copyMsg").textContent = "복사됐어요."; }
  catch(e){ $("#copyMsg").textContent = text || "복사할 목록이 없어요."; }
};

/* 재고 가져오기 링크: ?import=<url-safe base64 JSON 배열> */
function showToast(msg){
  const t = $("#toast"); t.textContent = msg; t.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(()=>{ t.hidden = true; }, 3500);
}
function stripImportParam(){
  try{
    const u = new URL(location.href);
    u.searchParams.delete("import");
    history.replaceState(null, "", u.pathname + (u.searchParams.toString() ? "?" + u.searchParams : "") + u.hash);
  }catch(e){}
}
function decodeImport(raw){
  let b64 = raw.replace(/-/g,"+").replace(/_/g,"/");
  while(b64.length % 4) b64 += "=";
  const bin = atob(b64);
  const bytes = Uint8Array.from(bin, c=>c.charCodeAt(0));
  const data = JSON.parse(new TextDecoder().decode(bytes));
  if(!Array.isArray(data)) throw new Error("not array");
  return data.map(i=>({
    name:String(i.name||"").trim(),
    qty:Number(i.qty)>0 ? Number(i.qty) : 1,
    unit:String(i.unit||"개"),
    place:["냉장","냉동","실온"].includes(i.place) ? i.place : "냉장",
    expiry:/^\d{4}-\d{2}-\d{2}$/.test(i.expiry||"") ? i.expiry : "",
    lowAt:Number.isFinite(Number(i.lowAt)) ? Number(i.lowAt) : 1,
  })).filter(i=>i.name);
}
function handleImportLink(){
  const raw = new URLSearchParams(location.search).get("import");
  if(!raw) return;
  let items;
  try{ items = decodeImport(raw); }
  catch(e){ stripImportParam(); showToast("가져오기 링크를 읽지 못했어요."); return; }
  if(!items.length){ stripImportParam(); showToast("가져올 재료가 없어요."); return; }
  $("#importList").innerHTML = items.map(i=>
    `<div class="item"><span class="main"><b>${esc(i.name)}</b>
     <span class="sub">${esc(i.place)}${i.expiry ? " · 유통기한 " + esc(i.expiry) : ""}</span></span>
     <span>${i.qty}${esc(i.unit)}</span></div>`).join("");
  const modal = $("#importModal");
  modal.hidden = false;
  $("#importConfirm").onclick = ()=>{
    stock = stock.filter(i=>!i.sample);
    for(const it of items){
      const exist = stock.find(i=>i.name===it.name && i.place===it.place);
      if(exist){ exist.qty = it.qty; exist.unit = it.unit; exist.expiry = it.expiry; exist.lowAt = it.lowAt; exist.sample = false; }
      else stock.push({...it});
    }
    modal.hidden = true;
    stripImportParam();
    commit();
    showToast(`✓ 재료 ${items.length}개를 재고에 반영했어요.`);
  };
  $("#importCancel").onclick = ()=>{ modal.hidden = true; stripImportParam(); };
}

commit();
handleImportLink();
refreshNotifyUI();
notifyUrgent(false);
