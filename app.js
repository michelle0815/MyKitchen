"use strict";
/* MyKitchen v0.4.0 — 냉장고 재고 기반 오늘의 메뉴 추천 (정적 웹앱, localStorage) */

const RECIPES = [
 {id:"egg-toast",name:"달걀 토스트",meal:["breakfast"],time:10,servings:2,color:"#f7c948",icon:"🍞",
  ingredients:[["식빵","2장",2,"장"],["달걀","2개",2,"개"],["우유","2큰술"]],
  seasoning:[["버터","1큰술"],["소금","1/4작은술"],["후춧가루","약간"]],
  steps:["달걀 2개에 우유 2큰술과 소금 1/4작은술을 넣고 푼다.","팬에 버터 절반을 녹이고 약불에서 달걀물을 저어 부드러운 스크램블을 만든다.","식빵을 노릇하게 굽고 남은 버터를 바른다.","토스트 위에 스크램블을 올리고 후춧가루를 뿌린다."]},
 {id:"oatmeal",name:"바나나 오트밀",meal:["breakfast"],time:8,servings:1,color:"#e8b04b",icon:"🥣",
  ingredients:[["오트밀","40g"],["우유","200ml"],["바나나","1개",1,"개"]],
  seasoning:[["꿀","1작은술"],["소금","한 꼬집"]],
  steps:["냄비에 오트밀 40g, 우유 200ml, 소금 한 꼬집을 넣는다.","중불에서 저으며 3분 끓여 걸쭉하게 만든다.","바나나 절반은 으깨 넣고 절반은 썰어 올린다.","꿀 1작은술을 뿌린다."]},
 {id:"doenjang",name:"된장찌개와 밥",meal:["breakfast","lunch","dinner"],time:25,servings:3,color:"#a9714b",icon:"🍲",
  ingredients:[["두부","1/2모",0.5,"모"],["양파","1/2개"],["애호박","1/2개"]],
  optional:[["버섯","1컵"],["청양고추","1개"]],
  seasoning:[["된장","3큰술(60g)"],["다진 마늘","1/2큰술"],["대파","1/2대"],["육수용 멸치","10마리(없으면 생략)"],["물","4컵(750ml)"],["고춧가루","1작은술(선택)"]],
  source:{name:"백종원 PAIK JONG WON 유튜브 · 된장찌개",url:"https://www.youtube.com/watch?v=ffuakdFmuh4"},
  steps:["양파·애호박·두부를 한입 크기로 썬다. 두부는 마지막에 넣으니 따로 둔다.","냄비에 물 4컵, 손질한 멸치, 양파를 넣고 끓인다.","끓으면 애호박, 버섯, 다진 마늘 1/2큰술, 된장 3큰술을 풀어 넣는다.","다시 끓으면 대파와 청양고추를 넣고 3분 끓인다.","두부를 넣고 1분만 더 끓여 밥과 함께 낸다. 된장 염도가 다르니 맛을 보고 조절한다."]},
 {id:"yogurt",name:"요거트 과일볼",meal:["breakfast"],time:5,servings:1,color:"#f2a7bb",icon:"🍓",
  ingredients:[["요거트","1컵"],["바나나","1개",1,"개"],["견과류","한 줌"]],
  seasoning:[["꿀","1작은술"]],
  steps:["그릇에 요거트 1컵을 담는다.","바나나를 썰어 올린다.","견과류 한 줌과 꿀 1작은술을 뿌린다."]},
 {id:"kimchi-fried-rice",name:"김치볶음밥",meal:["lunch","dinner"],time:15,servings:2,color:"#d64533",icon:"🍚",
  ingredients:[["김치","1컵(약 200g)"],["달걀","2개",2,"개"]],
  optional:[["햄","80g"],["김가루","적당량"]],
  seasoning:[["밥","2공기"],["식용유","1.5큰술"],["진간장","1큰술"],["설탕","1/2작은술"],["고춧가루","1작은술"],["참기름","1작은술"],["대파","1/2대"],["통깨","약간"]],
  source:{name:"만개의레시피 · 김치볶음밥 황금레시피",url:"https://m.10000recipe.com/recipe/6891183"},
  steps:["김치를 잘게 썰고 대파는 송송 썬다. 햄이 있으면 작게 썬다.","팬에 식용유 1.5큰술을 두르고 대파와 햄을 먼저 볶아 향을 낸다.","김치를 넣고 중불에서 3~4분 충분히 볶는다. 신맛이 강하면 설탕 1/2작은술을 넣는다.","팬 한쪽에 진간장 1큰술을 부어 살짝 눌린 뒤 섞고, 고춧가루 1작은술을 넣는다.","불을 끄고 밥 2공기를 넣어 고루 섞은 뒤 약불에서 볶아 마무리한다.","참기름 1작은술을 두르고 달걀프라이와 김가루, 통깨를 올린다."]},
 {id:"tuna-mayo",name:"참치마요 덮밥",meal:["lunch"],time:10,servings:1,color:"#e88ca0",icon:"🐟",
  ingredients:[["참치캔","1개",1,"개"],["달걀","1개",1,"개"]],
  optional:[["양파","1/4개"],["김가루","적당량"]],
  seasoning:[["밥","1공기"],["마요네즈","2큰술"],["설탕","1/2큰술"],["식초","1/2큰술"],["진간장","1큰술"],["통깨","약간"]],
  source:{name:"만개의레시피 · 백종원 참치마요덮밥",url:"https://www.10000recipe.com/recipe/6840870?srsltid=AfmBOookjDoqi4luGWg-zfC3XvaZeetUDMKAz6VDqUcr-TZWE63HVDPS"},
  steps:["참치 기름을 빼고 볼에 담는다.","잘게 다진 양파, 마요네즈 2큰술, 설탕 1/2큰술, 식초 1/2큰술을 넣고 섞는다.","달걀은 스크램블로 부드럽게 익힌다.","밥 위에 참치마요와 달걀을 올리고 진간장 1큰술을 살짝 두른 뒤 김가루와 통깨를 뿌린다."]},
 {id:"bibim-noodle",name:"비빔국수",meal:["lunch"],time:15,servings:2,color:"#c0392b",icon:"🍜",
  ingredients:[["소면","200g"],["오이","1/2개"],["달걀","1개",1,"개"]],
  optional:[["김치","1/2컵"]],
  seasoning:[["고추장","2큰술"],["고춧가루","1큰술"],["설탕","1큰술"],["올리고당","1큰술"],["진간장","1큰술"],["식초","1큰술"],["매실액","1큰술(없으면 설탕 1/2큰술 추가)"],["맛술","1큰술"],["다진 마늘","1/2큰술"],["참기름","1큰술"],["통깨","1큰술"]],
  source:{name:"만개의레시피 유튜브 · 황금양념장 비빔국수 (레시피오 정리)",url:"https://www.recipio.kr/recipes/KBpoqOwN"},
  steps:["양념 재료를 모두 섞어 양념장을 만든다.","소면 200g을 삶다가 끓어오르면 찬물 1/2컵을 붓고, 다시 끓으면 건져 찬물에 헹궈 물기를 뺀다.","면에 양념장을 넣고 골고루 비빈다. 김치가 있으면 잘게 썰어 함께 비빈다.","채 썬 오이와 삶은 달걀을 올려 낸다."]},
 {id:"sandwich",name:"햄치즈 샌드위치",meal:["breakfast","lunch"],time:10,servings:2,color:"#f0d48a",icon:"🥪",
  ingredients:[["식빵","4장",4,"장"],["햄","2장",2,"장"],["치즈","2장",2,"장"]],
  optional:[["상추","2장"],["달걀","1개"]],
  seasoning:[["마요네즈","2큰술"],["버터","1큰술"],["설탕","1작은술(선택)"]],
  steps:["식빵 한쪽 면에 마요네즈를 얇게 바른다.","상추·햄·치즈 순으로 올리고 다른 식빵으로 덮는다.","팬에 버터를 녹여 약불에서 앞뒤로 노릇하게 굽거나, 그대로 반으로 잘라 낸다."]},
 {id:"bulgogi",name:"소고기 불고기",meal:["dinner"],time:35,servings:4,color:"#8e4a2f",icon:"🥩",
  ingredients:[["소고기","500g"],["양파","1/2개"]],
  optional:[["표고버섯","2개"],["당근","1/2개"],["홍고추","1개"]],
  seasoning:[["황설탕","2.5큰술(30g)"],["물엿","1큰술(12g)"],["다진 마늘","1큰술(20g)"],["진간장","5큰술(50g)"],["참기름","3큰술(21g)"],["대파","1대"],["후춧가루","약간"],["통깨","약간"]],
  source:{name:"백종원 PAIK JONG WON 유튜브 · 소불고기",url:"https://www.youtube.com/watch?v=nVzwOOJLt24"},
  steps:["소고기를 한입 크기로 썰어 황설탕 2.5큰술, 물엿 1큰술, 다진 마늘 1큰술을 넣고 10~20분 재운다. 설탕을 먼저 넣어야 단맛이 배인다.","양파와 표고버섯은 얇게 썰고 대파는 어슷 썬다.","재운 고기에 진간장 5큰술을 넣고 부서지지 않게 섞은 뒤 채소, 후춧가루, 참기름 3큰술을 넣는다.","달군 팬에 센 불로 올려 집게로 풀어 가며 볶는다.","고기가 익으면 통깨를 뿌려 낸다."]},
 {id:"kimchi-jjigae",name:"김치찌개",meal:["dinner","lunch"],time:40,servings:3,color:"#b03a2e",icon:"🥘",
  ingredients:[["김치","3컵(390g)"],["돼지고기","목살 130g~300g"]],
  optional:[["두부","1/2모"],["청양고추","1개"]],
  seasoning:[["물","3컵(540ml)"],["새우젓","1큰술(없으면 액젓 1큰술)"],["국간장","1큰술"],["굵은 고춧가루","1큰술"],["고운 고춧가루","1/2큰술"],["다진 마늘","1큰술"],["대파","2/3대"]],
  source:{name:"백종원 PAIK JONG WON 유튜브 · 김치찌개",url:"https://www.youtube.com/watch?v=DnQ09ZZCjCs"},
  steps:["돼지고기를 한입 크기로 썰어 냄비에 넣고 물 3컵과 새우젓 1큰술을 넣어 끓인다.","끓어오르면 중약불로 줄여 최소 10분, 가능하면 20~30분 푹 끓여 고기를 부드럽게 한다.","김치 3컵, 국간장 1큰술, 굵은 고춧가루 1큰술, 고운 고춧가루 1/2큰술, 다진 마늘 1큰술을 넣는다.","중약불에서 10~15분 끓여 김치를 부드럽게 한다.","두부와 대파, 청양고추를 넣고 3분 더 끓여 낸다."]},
 {id:"japchae",name:"잡채",meal:["dinner"],time:40,servings:4,color:"#7d9b4e",icon:"🍝",
  ingredients:[["당면","250g"],["돼지고기","110g"],["시금치","150g"],["양파","1개"],["당근","1/2개"]],
  optional:[["목이버섯","불린 것 1/2컵"]],
  seasoning:[["진간장","4큰술"],["황설탕","2큰술"],["참기름","4큰술"],["다진 마늘","1/2큰술"],["식용유","4큰술"],["꽃소금","1/3큰술"],["대파","1/2대"],["통깨","1/2큰술"],["후춧가루","약간"]],
  source:{name:"백종원 잡채 (셰프클립 정리)",url:"https://www.chefclip.kr/recipe/rrNfCVRFsvs"},
  steps:["당면 250g을 찬물에 30분 불린다. 양파·당근은 채 썰고 대파는 어슷 썬다.","팬에 식용유를 두르고 돼지고기를 볶은 뒤, 양파·당근·목이버섯·대파를 각각 따로 볶는다.","시금치는 끓는 소금물에 살짝 데쳐 물기를 짠다.","불린 당면을 삶아 찬물에 헹구고 물기를 뺀 뒤 먹기 좋게 자른다.","당면에 볶은 재료, 시금치, 다진 마늘 1/2큰술을 넣고 섞는다.","진간장 4큰술, 황설탕 2큰술, 꽃소금 1/3큰술로 간하고 참기름 4큰술, 후춧가루, 통깨 1/2큰술로 마무리한다."]},
 {id:"salmon",name:"연어구이와 채소",meal:["dinner"],time:25,servings:3,color:"#f08a5d",icon:"🐠",
  ingredients:[["연어","3조각"],["브로콜리","1개"]],
  optional:[["레몬","1/2개"]],
  seasoning:[["버터","1큰술"],["소금","1/2작은술"],["후춧가루","약간"],["다진 마늘","1작은술"]],
  steps:["연어에 소금 1/2작은술과 후춧가루를 뿌려 10분 둔다.","팬에 버터 1큰술을 녹이고 연어를 껍질 쪽부터 중불에서 4분, 뒤집어 2분 굽는다.","브로콜리는 소금물에 2분 데친다.","레몬즙을 뿌려 밥과 함께 낸다."]},
 {id:"curry",name:"우유 카레라이스",meal:["lunch","dinner"],time:30,servings:3,color:"#d9a441",icon:"🍛",
  ingredients:[["카레가루","10큰술"],["우유","3컵(720ml)"],["양파","1/2개"],["감자","1/2개"],["당근","1/4개"],["돼지고기","간 것 1/2컵"]],
  seasoning:[["밥","3공기"],["식용유","5큰술"],["굵은 고춧가루","1/3큰술(선택)"],["대파","조금"]],
  source:{name:"만개의레시피 · 백종원 우유카레",url:"https://m.10000recipe.com/recipe/7005012"},
  steps:["양파·감자·당근을 0.5cm 정도로 잘게 썬다. 우유로 끓이라 재료가 작아야 한다.","팬에 식용유 5큰술을 두르고 양파를 갈색이 될 때까지 천천히 볶는다.","간 돼지고기를 넣고 풀어 가며 노릇하게 볶는다.","감자와 당근을 넣고 충분히 익을 때까지 볶는다.","우유 3컵을 붓고 저으며 끓이다가, 가장자리가 끓으면 카레가루 10큰술을 조금씩 넣고 3~5분 저어 걸쭉하게 만든다.","밥 위에 부고 대파를 뿌린다."]},
 {id:"pasta",name:"토마토 파스타",meal:["lunch","dinner"],time:20,servings:3,color:"#c94f3d",icon:"🍝",
  ingredients:[["파스타면","300g"],["토마토소스","1병"],["양파","1/2개"]],
  optional:[["치즈","조금"],["베이컨","2줄"]],
  seasoning:[["마늘","3쪽"],["식용유","2큰술"],["소금","면 삶는 물에 1큰술"],["후춧가루","약간"]],
  steps:["면을 소금물에 포장 시간보다 1분 덜 삶고 면수 1컵을 남긴다.","팬에 식용유 2큰술을 두르고 편 썬 마늘과 양파를 볶는다.","토마토소스를 넣고 끓인 뒤 면과 면수 조금을 넣어 버무린다.","치즈와 후춧가루를 뿌려 낸다."]},
 {id:"gyeran-jjim",name:"달걀찜과 반찬 저녁",meal:["dinner"],time:15,servings:2,color:"#f2c14e",icon:"🍮",
  ingredients:[["달걀","6개",6,"개"]],
  optional:[["김치","조금"]],
  seasoning:[["새우젓","1큰술(없으면 소금 1/2작은술)"],["설탕","1작은술"],["물","1/3컵(60ml)"],["참기름","1큰술"],["통깨","1작은술"],["대파","40g"]],
  source:{name:"백종원 PAIK JONG WON 유튜브 · 뚝배기 계란찜",url:"https://www.youtube.com/watch?v=_H64Kz7Mgz4"},
  steps:["대파는 송송 썰고 새우젓 1큰술은 잘게 다진다.","볼에 달걀 6개, 새우젓, 설탕 1작은술, 물 1/3컵을 넣고 섞는다.","뚝배기에 달걀물을 붓고 중약불에서 바닥을 긁듯이 저으며 익힌다.","달걀이 몽글하게 익으면 대파를 올리고 뚜껑을 덮어 약불에서 2~3분 뜸 들인다.","참기름 1큰술과 통깨 1작은술을 뿌려 밥·김치와 함께 낸다."]},
 {id:"pork-neck",name:"돼지 목살 구이와 구운 김치",meal:["dinner"],time:25,servings:3,color:"#a85b3a",icon:"🥓",
  ingredients:[["돼지 목살","1팩"]],
  optional:[["새송이버섯","1개"],["김치","1컵"]],
  seasoning:[["소금","1/2작은술"],["후춧가루","약간"],["식용유","1작은술"],["마늘","4쪽"],["쌈장","2큰술(있으면)"]],
  source:{name:"맛수령 약불 목살구이 (유튜브 레시피 정리 글)",url:"https://recicook.com/pork-neck-recipes/"},
  steps:["목살은 키친타월로 물기를 닦고 소금 1/2작은술과 후춧가루를 뿌린다.","팬에 식용유 1작은술을 두르고 목살을 올려 약불에서 천천히 익힌다. 목살은 지방과 살코기가 섞여 있어 천천히 익혀야 부드럽다.","기름이 나오기 시작하면 중불로 올려 겉면을 노릇하게 굽는다. 속까지 완전히 익힌다.","같은 팬에 김치와 새송이버섯, 마늘을 구워 곁들인다.","먹기 좋게 잘라 쌈장과 함께 낸다."]},
 {id:"beef-broccoli",name:"소고기 브로콜리 볶음",meal:["dinner","lunch"],time:25,servings:2,color:"#4e7d4a",icon:"🥦",
  ingredients:[["소고기","250g"],["브로콜리","200g"]],
  seasoning:[["굴소스","1.5큰술"],["진간장","1/2큰술"],["설탕","1/2큰술"],["감자 전분","1/2큰술"],["물","4큰술"],["마늘","2쪽"],["식용유","1큰술"],["참기름","3/4작은술"],["후춧가루","약간"]],
  source:{name:"이지레시피 · 소고기 브로콜리 볶음",url:"https://easy-recipe.app/recipe/beef-broccoli"},
  steps:["소고기를 한입 크기로 썰어 진간장 조금, 후춧가루, 전분을 묻혀 10분 재운다.","브로콜리는 송이를 나눠 끓는 물에 1분 데치고 물기를 뺀다.","굴소스 1.5큰술, 진간장 1/2큰술, 설탕 1/2큰술, 전분 1/2큰술, 물 4큰술을 섞어 소스를 만든다.","팬에 식용유 1큰술을 두르고 마늘을 볶다가 센 불에서 고기를 2분 볶는다.","브로콜리와 소스를 넣고 윤기가 날 때까지 1분 볶은 뒤 참기름을 두른다."]},
 {id:"beef-broccoli-rice",name:"비프&브로콜리 덮밥",meal:["lunch","dinner"],time:10,servings:2,color:"#5d8a5a",icon:"🍱",
  ingredients:[["비프브로콜리","1개",1,"개"]],
  optional:[["달걀","1개"]],
  seasoning:[["밥","2공기"],["참기름","1작은술"],["통깨","약간"]],
  steps:["팬을 중불로 달구고 비프브로콜리를 넣어 5~7분, 속까지 뜨거워질 때까지 데운다. 포장 안내가 있으면 그 시간을 따른다.","밥 위에 올리고 참기름 1작은술과 통깨를 뿌린다.","달걀프라이를 올리면 더 든든하다."]},
 {id:"shin-toomba",name:"신라면 툼바",meal:["lunch","dinner"],time:10,servings:1,color:"#c0392b",icon:"🍜",
  ingredients:[["신라면 툼바","1봉지",1,"봉지"]],
  optional:[["달걀","1개"],["우유","100ml"]],
  seasoning:[["물","포장 안내대로"]],
  steps:["포장 안내대로 면을 삶고 물을 조금 남긴다.","스프와 소스를 넣고 약불에서 비벼 걸쭉하게 만든다.","우유 100ml를 넣으면 더 부드럽고, 달걀프라이를 올리면 좋다."]},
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
const CART_KEY = "mykitchen_cart_v1";
const RECEIPTS_KEY = "mykitchen_receipts_v1";
let stock = load();
let cart = loadJSON(CART_KEY, []);
let receipts = loadJSON(RECEIPTS_KEY, []);
let seed = Math.floor(Math.random()*1e6);
function loadJSON(key, fallback){
  try{ const v = JSON.parse(localStorage.getItem(key)); if(Array.isArray(v)) return v; }catch(e){}
  return fallback;
}
function saveCart(){ localStorage.setItem(CART_KEY, JSON.stringify(cart)); }
function saveReceipts(){ localStorage.setItem(RECEIPTS_KEY, JSON.stringify(receipts)); }
const money = n => "$" + (Math.round(Number(n)*100)/100).toFixed(2);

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
/* 재고 목록에서 바로 유통기한을 고치는 칩 버튼 */
function ddayEditChip(item, idx){
  const e = expiryInfo(item);
  return `<button type="button" class="dday dday-btn ${e.level}" data-expiry-edit="${idx}"
    aria-label="${esc(item.name)} 유통기한 수정" title="눌러서 유통기한 수정">${e.label} ✏️</button>`;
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
/* 재료 별칭: 레시피 재료 이름 → 재고에서 찾을 이름들 */
const ALIASES = {
  "돼지고기":["돼지 목살","돼지 삼겹살","돼지고기"],
  "소고기":["소고기","소불고기"],
  "김치":["김치"],
  "달걀":["달걀","계란"],
  "버섯":["버섯","새송이버섯","표고버섯","느타리버섯"],
  "참치캔":["참치캔","참치"],
};
const EXACT_MATCH = new Set(["브로콜리"]); /* 비프브로콜리(완제품)와 구분 */
function findStockFor(name){
  const names = ALIASES[name] || [name];
  for(const n of names){
    const s = stock.find(i => i.qty>0 && (EXACT_MATCH.has(name)
      ? i.name===n
      : (i.name.includes(n) || n.includes(i.name))));
    if(s) return s;
  }
  return null;
}
function unitNorm(u){ return String(u||"").replace(/분$/,""); }
function ingredientStatus([name,qty,need,needUnit]){
  const s = findStockFor(name);
  if(!s) return {name,qty,status:"missing"};
  if(need!=null && needUnit && unitNorm(s.unit)===unitNorm(needUnit) && s.qty < need)
    return {name,qty,status:"insufficient",stock:s,need,needUnit};
  return {name,qty,status:"have",stock:s};
}
function analyze(recipe){
  const parts = recipe.ingredients.map(ingredientStatus);
  const missing = parts.filter(p=>p.status!=="have");
  const urgent = parts.filter(p=>p.status==="have" &&
    daysLeft(p.stock.expiry)!==null && daysLeft(p.stock.expiry)<=3).length;
  return {parts, missing, urgent,
          have: parts.length-missing.length, total: parts.length,
          makeable: missing.length===0, oneAway: missing.length===1};
}
function score(recipe){ /* 하위 호환용 요약 */
  const a = analyze(recipe);
  return {have:a.have, total:a.total, urgent:a.urgent,
          value:(a.total?a.have/a.total:0) + a.urgent*0.25};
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

function rankedFor(meal){
  return RECIPES.filter(r=>r.meal.includes(meal))
    .map(r=>({r, a:analyze(r)}))
    .sort((x,y)=> (x.a.missing.length-y.a.missing.length) ||
                  (y.a.urgent-x.a.urgent) ||
                  (x.r.time-y.r.time));
}
function pick(meal, exclude){
  let pool = rankedFor(meal);
  if(exclude && exclude.size){
    const filtered = pool.filter(x=>!exclude.has(x.r.id));
    if(filtered.length) pool = filtered;
  }
  const makeable = pool.filter(x=>x.a.makeable);
  if(makeable.length) return {...makeable[seed % makeable.length], kind:"makeable"};
  const oneAway = pool.filter(x=>x.a.oneAway);
  if(oneAway.length) return {...oneAway[seed % oneAway.length], kind:"oneAway"};
  return {...pool[seed % Math.min(3,pool.length)], kind:"closest"};
}
function statusBadge(a){
  if(a.makeable) return `<span class="tag ok-tag">✅ 지금 만들 수 있어요</span>`;
  if(a.oneAway) return `<span class="tag">🛒 1개만 사면 돼요: ${esc(a.missing[0].name)}</span>`;
  return `<span class="tag">재료 ${a.missing.length}개 부족</span>`;
}
function recipeRow({r,a}){
  const miss = a.missing.length ? ` · 부족: ${a.missing.map(m=>esc(m.name)).join(", ")}` : "";
  return `<div class="item recipe-row"><div class="main">
    <div class="row-title"><span class="ricon">${r.icon}</span><b class="rtitle">${esc(r.name)}</b>
    ${a.urgent?`<span class="tag">⏰ 임박 재료</span>`:""}</div>
    <div class="sub nowrap-line">재료 ${a.have}/${a.total} 보유 · ${r.time}분${miss}</div></div>
    <button class="btn ghost recipe-btn" data-recipe="${r.id}">레시피</button></div>`;
}
function renderMenu(){
  const usedIds = new Set();
  const picks = MEALS.map(([meal,label])=>{
    const p = pick(meal, usedIds); usedIds.add(p.r.id);
    return {meal,label,...p};
  });
  $("#menuCards").innerHTML = picks.map(({label,r,a})=>{
    return `<button class="card" data-recipe="${r.id}">${art(r)}
      <div class="body"><div class="meal">${label}</div>
      <h3 class="nowrap-line">${esc(r.name)}</h3>
      <div class="meta nowrap-line">⏱ ${r.time}분 · ${r.servings}인분 · 재료 ${a.have}/${a.total} 보유</div>
      <div class="match">${statusBadge(a)}</div>
      </div></button>`;
  }).join("");
  const anyMakeable = RECIPES.some(r=>analyze(r).makeable);
  const note = $("#menuNote");
  if(note) note.innerHTML = anyMakeable
    ? "지금 재고로 만들 수 있는 메뉴를 먼저 추천해요. 기본 양념(소금·간장·설탕·식용유 등)은 집에 있다고 가정하고 재료 수에서 빼요."
    : "지금 재고만으로 완성되는 메뉴가 없어요. 가장 가까운 메뉴와 부족한 재료를 보여 드려요. 레시피에서 장바구니에 담거나 재고 있음을 표시할 수 있어요.";
  const chosen = new Set(picks.map(p=>p.r.id));
  const rest = RECIPES.filter(r=>!chosen.has(r.id)).map(r=>({r,a:analyze(r)}))
    .sort((x,y)=>(x.a.missing.length-y.a.missing.length)||(y.a.urgent-x.a.urgent)||(x.r.time-y.r.time));
  const makeable = rest.filter(x=>x.a.makeable);
  const oneAway = rest.filter(x=>x.a.oneAway);
  $("#moreRecipes").innerHTML = makeable.length
    ? makeable.map(recipeRow).join("")
    : `<p class="hint">지금 재고로 바로 만들 수 있는 다른 메뉴는 없어요.</p>`;
  const oneEl = $("#oneAwayRecipes");
  if(oneEl){
    $("#oneAwayHead").hidden = !oneAway.length;
    oneEl.innerHTML = oneAway.map(recipeRow).join("");
  }
  const closeEl = $("#closestRecipes");
  if(closeEl){
    const showClosest = !makeable.length && !oneAway.length;
    $("#closestHead").hidden = !showClosest;
    closeEl.innerHTML = showClosest ? rest.slice(0,3).map(recipeRow).join("") : "";
  }
  document.querySelectorAll("[data-recipe]").forEach(b=>b.onclick=()=>showRecipe(b.dataset.recipe));
}

function showRecipe(id){
  const r = RECIPES.find(x=>x.id===id); if(!r) return;
  const a = analyze(r);
  const missingRow = (name,qty,why)=>{
    const inCart = cart.some(c=>c.name===name && !c.checked);
    return `<div class="item missing"><span class="main"><b>${esc(name)}</b> <span class="sub">${esc(qty)}</span>
      <div class="warn">${why}</div></span>
      <span class="missing-actions">
        <button class="btn small-btn" data-cart-add="${esc(name)}" ${inCart?"disabled":""}>${inCart?"🛒 담김 ✓":"🛒 장바구니 담기"}</button>
        <button class="btn ghost small-btn" data-have="${esc(name)}">재고 있음</button>
      </span></div>`;
  };
  $("#recipeDetail").innerHTML = `${art(r,true)}
    <h2>${esc(r.name)}</h2>
    <p class="meta nowrap-line">⏱ ${r.time}분 · ${r.servings}인분 · 재료 ${a.have}/${a.total} 보유</p>
    <p>${statusBadge(a)}</p>
    <h3>주재료</h3><div class="list">${a.parts.map(p=>{
      if(p.status==="have") return `<div class="item"><span class="main"><b>${esc(p.name)}</b> <span class="sub">${esc(p.qty)}</span></span>
        <span class="ok nowrap">✓ 있음</span></div>`;
      if(p.status==="insufficient") return missingRow(p.name,p.qty,
        `⚠ 수량 부족 — 재고 ${p.stock.qty}${esc(p.stock.unit)}, 필요 ${p.need}${esc(p.needUnit)}`);
      return missingRow(p.name,p.qty,"✕ 없음 — 구매 필요");
    }).join("")}</div>
    ${r.optional && r.optional.length ? `<h3>있으면 좋은 재료 (없어도 돼요)</h3>
      <div class="list">${r.optional.map(([name,qty])=>{
        const s=findStockFor(name);
        return `<div class="item"><span class="main"><b>${esc(name)}</b> <span class="sub">${esc(qty)}</span></span>
          <span class="${s?"ok":"sub"} nowrap">${s?"✓ 있음":"없음 (선택)"}</span></div>`;
      }).join("")}</div>` : ""}
    ${r.seasoning && r.seasoning.length ? `<h3>기본 양념</h3>
      <p class="hint">집에 있는 기본 양념으로 가정해 재료 수에서 뺐어요. 없으면 장보기 때 챙겨 주세요.</p>
      <div class="list">${r.seasoning.map(([name,qty])=>
        `<div class="item"><span class="main"><b>${esc(name)}</b></span><span class="nowrap">${esc(qty)}</span></div>`).join("")}</div>` : ""}
    <h3>만드는 순서</h3><ol class="steps">${r.steps.map(s=>`<li>${esc(s)}</li>`).join("")}</ol>
    ${r.source ? `<p class="note">출처: ${esc(r.source.name)}<br>
      <a href="${esc(r.source.url)}" target="_blank" rel="noopener">▶ 원본 레시피·영상 보기</a></p>`
      : `<p class="hint">출처 없음 — 집밥 기본 레시피로 정리했어요.</p>`}`;
  $("#recipeModal").hidden = false;
  document.querySelectorAll("[data-cart-add]").forEach(b=>b.onclick=()=>{ addToCart(b.dataset.cartAdd); showRecipe(id); });
  document.querySelectorAll("[data-have]").forEach(b=>b.onclick=()=>{ markHave(b.dataset.have); showRecipe(id); });
}
function addToCart(name){
  if(cart.some(c=>c.name===name && !c.checked)){ showToast(`🛒 ${name}은(는) 이미 장바구니에 있어요.`); return; }
  cart.push({name, qty:1, unit:"개", checked:false});
  saveCart(); renderShop();
  showToast(`🛒 ${name}을(를) 장바구니에 담았어요.`);
}
function markHave(name){
  const exist = stock.find(i=>i.name===name);
  if(exist){ if(exist.qty<1) exist.qty=1; exist.sample=false; }
  else stock.push({name, qty:1, unit:"개", place:"냉장",
                   expiry:dateOffset(suggestExpiryDays(name,"냉장")), lowAt:1});
  cart = cart.filter(c=>!(c.name===name && !c.checked));
  saveCart(); commit();
  showToast(`✓ ${name} 재고 있음으로 표시했어요.`);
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
         `<div class="item"><span class="main"><b>${esc(i.name)}</b> ${ddayEditChip(i, stock.indexOf(i))}
          <div class="sub">${esc(i.place)} · 유통기한 ${esc(i.expiry)}</div></span>
          <span>${i.qty}${esc(i.unit)}</span></div>`).join("")}</div></div>`
    : "";
}
let stockFilter = "전체";
let editingExpiry = -1; /* 유통기한 수정 중인 재고 index */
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
    const editor = editingExpiry===idx ? `<div class="expiry-editor">
      <label>유통기한 <input type="date" id="expiryEditInput" value="${esc(i.expiry||"")}" aria-label="${esc(i.name)} 유통기한"></label>
      <button type="button" class="btn small-btn" data-expiry-save="${idx}">저장</button>
      <button type="button" class="btn small-btn ghost" data-expiry-clear="${idx}">날짜 없음</button>
      <button type="button" class="btn small-btn ghost" data-expiry-cancel>취소</button></div>` : "";
    return `<div class="item"><span class="main"><b>${esc(i.name)}</b>${i.sample?' <span class="sub">(예시)</span>':""} ${ddayEditChip(i, idx)}
      <div class="sub">${esc(i.place)}${i.expiry?` · 유통기한 ${esc(i.expiry)}`:" · 유통기한 없음"} · <span class="nowrap">칩을 눌러 날짜 수정</span>
      ${low?' · <span class="warn">⚠ 수량 부족</span>':""}</div></span>
      <span class="qty"><button data-dec="${idx}" aria-label="수량 줄이기">−</button>
      <span class="num"><b>${i.qty}</b> ${esc(i.unit)}</span>
      <button data-inc="${idx}" aria-label="수량 늘리기">＋</button>
      <button class="del" data-del="${idx}" aria-label="${esc(i.name)} 삭제" title="삭제">🗑</button></span></div>${editor}`;
  }).join("") : `<p class="hint">${stock.length?"이 분류에는 재료가 없어요.":"재고가 비어 있어요. 재료를 추가하거나 영수증을 반영해 보세요."}</p>`;
  document.querySelectorAll("[data-inc]").forEach(b=>b.onclick=()=>{stock[b.dataset.inc].qty++;commit();});
  document.querySelectorAll("[data-dec]").forEach(b=>b.onclick=()=>{const i=stock[b.dataset.dec];i.qty=Math.max(0,i.qty-1);commit();});
  document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{stock.splice(b.dataset.del,1);editingExpiry=-1;commit();});
  document.querySelectorAll("[data-expiry-edit]").forEach(b=>b.onclick=()=>{
    editingExpiry = editingExpiry===Number(b.dataset.expiryEdit) ? -1 : Number(b.dataset.expiryEdit);
    renderStock();
    const input = $("#expiryEditInput");
    if(input){ input.scrollIntoView({block:"nearest"}); input.focus(); }
  });
  document.querySelectorAll("[data-expiry-save]").forEach(b=>b.onclick=()=>{
    const item = stock[Number(b.dataset.expirySave)];
    const value = ($("#expiryEditInput")||{}).value || "";
    if(!/^\d{4}-\d{2}-\d{2}$/.test(value)){ showToast("날짜를 골라 주세요."); return; }
    item.expiry = value; editingExpiry = -1; commit();
    showToast(`✓ ${item.name} 유통기한을 ${value}로 바꿨어요.`);
  });
  document.querySelectorAll("[data-expiry-clear]").forEach(b=>b.onclick=()=>{
    const item = stock[Number(b.dataset.expiryClear)];
    item.expiry = ""; editingExpiry = -1; commit();
    showToast(`✓ ${item.name} 유통기한을 지웠어요.`);
  });
  document.querySelectorAll("[data-expiry-cancel]").forEach(b=>b.onclick=()=>{ editingExpiry=-1; renderStock(); });
}
function renderShop(){
  const lows = lowItems();
  const openCart = cart.filter(c=>!c.checked);
  const badge = $("#alertBadge");
  badge.hidden = !openCart.length;
  badge.textContent = openCart.length ? `🛒 ${openCart.length}` : "";
  const urgCount = urgentItems().length;
  const sb = $("#stockBadge"); sb.hidden = !urgCount; sb.textContent = urgCount || "";
  const shb = $("#shopBadge"); shb.hidden = !openCart.length; shb.textContent = openCart.length || "";
  $("#cartList").innerHTML = cart.length ? cart.map((c,idx)=>
    `<div class="item"><label><input type="checkbox" data-cart-check="${idx}" ${c.checked?"checked":""}>
     <b class="${c.checked?"done":""}">${esc(c.name)}</b></label>
     <span class="qty"><span class="num">${c.qty||1}${esc(c.unit||"개")}</span>
     <button class="del" data-cart-del="${idx}" aria-label="${esc(c.name)} 장바구니에서 지우기">🗑</button></span></div>`
  ).join("") : `<p class="hint">장바구니가 비어 있어요. 레시피에서 부족한 재료를 담아 보세요.</p>`;
  document.querySelectorAll("[data-cart-check]").forEach(b=>b.onchange=()=>{
    cart[Number(b.dataset.cartCheck)].checked = b.checked; saveCart(); renderShop(); });
  document.querySelectorAll("[data-cart-del]").forEach(b=>b.onclick=()=>{
    cart.splice(Number(b.dataset.cartDel),1); saveCart(); renderShop(); });
  $("#shopList").innerHTML = lows.length ? lows.map(i=>{
    const d=daysLeft(i.expiry);
    const why = d!==null && d<=3 ? `유통기한 ${d<0?"지남":d===0?"오늘까지":"D-"+d}` : `남은 수량 ${i.qty}${esc(i.unit)}`;
    const inCart = cart.some(c=>c.name===i.name && !c.checked);
    return `<div class="item"><span class="main"><b>${esc(i.name)}</b>
      <div class="warn">${why} — 구매하세요</div></span>
      <button class="btn small-btn" data-alert-cart="${esc(i.name)}" ${inCart?"disabled":""}>${inCart?"🛒 담김 ✓":"🛒 장바구니 담기"}</button></div>`;
  }).join("") : `<p class="hint">지금은 부족한 재료가 없어요. 👍</p>`;
  document.querySelectorAll("[data-alert-cart]").forEach(b=>b.onclick=()=>addToCart(b.dataset.alertCart));
}
function commit(){ save(); renderExpiry(); renderMenu(); renderStock(); renderShop(); renderLedger(); }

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
    const priceM = line.match(/\$\s*([\d.]+)\s*$/) || line.match(/([\d,]+)\s*원\s*$/);
    const price = priceM ? Number(priceM[1].replace(/,/g,"")) : null;
    const m = line.match(/^(.+?)\s*(?:x\s*)?(\d+)?\s*(?:개|봉지|팩|병|모|단|kg|g|L|ml)?\s*[\d,$.]*\s*원?$/i);
    let name = (m?m[1]:line).replace(/[\d,$.]+\s*원?$/,"").trim();
    if(name.length<1) continue;
    items.push({name, qty: m&&m[2]?Number(m[2]):1, paidPrice:price});
  }
  $("#receiptCandidates").innerHTML = items.length
    ? `<h3>재고에 넣을 품목 확인</h3><div class="list">${items.map((it,i)=>
        `<label class="item"><span><input type="checkbox" class="rc" data-i="${i}" checked>
         <b>${esc(it.name)}</b></span><span class="sub">${it.qty}개${it.paidPrice!=null?" · "+money(it.paidPrice):""}</span></label>`).join("")}</div>
       <button id="applyReceipt" class="btn">체크한 품목 재고에 반영</button>`
    : `<p class="hint">품목을 찾지 못했어요. 한 줄에 품목 하나씩 적어 주세요.</p>`;
  const btn = $("#applyReceipt");
  if(btn) btn.onclick = ()=>{
    const chosen = [];
    document.querySelectorAll(".rc:checked").forEach(c=>{ chosen.push(items[Number(c.dataset.i)]); });
    for(const it of chosen){
      const exist = stock.find(i=>i.name===it.name);
      if(exist){ exist.qty += it.qty; exist.sample=false; }
      else stock.push({name:it.name, qty:it.qty, unit:"개", place:"냉장",
                       expiry:dateOffset(suggestExpiryDays(it.name,"냉장")), lowAt:1});
    }
    if(chosen.some(i=>i.paidPrice!=null)){
      receipts.push({id:"r"+Date.now(), store:"영수증 붙여넣기", date:dateOffset(0),
        total:chosen.reduce((a,i)=>a+(Number(i.paidPrice)||0)*(i.qty||1),0),
        items:chosen.map(i=>({name:i.name,qty:i.qty,unit:"개",paidPrice:i.paidPrice}))});
      saveReceipts();
    }
    $("#receiptCandidates").innerHTML = `<p class="ok">✓ 재고에 반영했어요. 가격이 있는 품목은 가계부·가격 기록에도 들어갔어요.</p>`;
    commit();
  };
};

/* 장바구니 직접 담기 / 체크 지우기 */
$("#cartAddForm").onsubmit = e=>{
  e.preventDefault();
  const name = String(new FormData(e.target).get("name")||"").trim();
  if(name) addToCart(name);
  e.target.reset();
};
$("#clearChecked").onclick = ()=>{
  cart = cart.filter(c=>!c.checked); saveCart(); renderShop();
  showToast("체크한 항목을 지웠어요.");
};

/* 장보기 목록 복사 */
$("#copyShop").onclick = async ()=>{
  const names = [...new Set([...cart.filter(c=>!c.checked).map(c=>c.name),
                               ...lowItems().map(i=>i.name)])];
  const text = names.length ? "장보기 목록\n- " + names.join("\n- ") : "";
  try{ await navigator.clipboard.writeText(text); $("#copyMsg").textContent = "복사됐어요."; }
  catch(e){ $("#copyMsg").textContent = text || "복사할 목록이 없어요."; }
};


/* 가계부 · 가격 기록 */
function priceEntries(){
  const map = new Map();
  const sorted = receipts.slice().sort((a,b)=>String(a.date).localeCompare(String(b.date)));
  for(const r of sorted) for(const it of (r.items||[])){
    if(it.paidPrice==null || isNaN(Number(it.paidPrice))) continue;
    const key = String(it.name||"").trim();
    if(!key) continue;
    if(!map.has(key)) map.set(key, []);
    map.get(key).push({date:r.date, store:r.store, price:Number(it.paidPrice),
                       listPrice:it.listPrice!=null?Number(it.listPrice):null,
                       qty:Number(it.qty)||1, unit:it.unit||""});
  }
  return map;
}
function sparkline(entries){
  if(entries.length<2) return "";
  const prices = entries.map(e=>e.price);
  const min=Math.min(...prices), max=Math.max(...prices), range=(max-min)||1;
  const pts = prices.map((p,i)=>`${(i/(prices.length-1))*76+2},${26-((p-min)/range)*22}`).join(" ");
  return `<svg class="spark" width="80" height="30" viewBox="0 0 80 30" aria-hidden="true">
    <polyline points="${pts}" fill="none" stroke="var(--accent2)" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
}
function renderLedger(){
  const sumEl = $("#ledgerSummary"); if(!sumEl) return;
  const now = new Date(), ym = now.toISOString().slice(0,7);
  const monthTotal = receipts.filter(r=>String(r.date).startsWith(ym))
                             .reduce((a,r)=>a+(Number(r.total)||0),0);
  const allTotal = receipts.reduce((a,r)=>a+(Number(r.total)||0),0);
  const byStore = {};
  for(const r of receipts) byStore[r.store] = (byStore[r.store]||0) + (Number(r.total)||0);
  sumEl.innerHTML = receipts.length
    ? `<div class="ledger-cards">
       <div class="ledger-card"><div class="sub">이번 달 (${ym})</div><b>${money(monthTotal)}</b></div>
       <div class="ledger-card"><div class="sub">전체 기록</div><b>${money(allTotal)}</b>
         <div class="sub">영수증 ${receipts.length}장</div></div>
       ${Object.entries(byStore).sort((a,b)=>b[1]-a[1]).map(([store,t])=>
         `<div class="ledger-card"><div class="sub">${esc(store)}</div><b>${money(t)}</b></div>`).join("")}
       </div>`
    : `<p class="hint">아직 영수증 기록이 없어요. 영수증 사진을 Muse 채팅으로 보내시면 원터치 링크로 가계부에 넣어 드려요.</p>`;
  const hist = priceEntries();
  $("#priceNames").innerHTML = [...hist.keys()].map(n=>`<option value="${esc(n)}">`).join("");
  $("#priceHistory").innerHTML = hist.size ? [...hist.entries()]
    .sort((a,b)=>b[1].length-a[1].length || a[0].localeCompare(b[0],"ko"))
    .map(([name,es])=>{
      const prices = es.map(e=>e.price);
      const last = es[es.length-1];
      const avg = prices.reduce((a,b)=>a+b,0)/prices.length;
      return `<div class="item"><span class="main"><b>${esc(name)}</b> ${sparkline(es)}
        <div class="sub">${es.length===1
          ? `기록 1회 · ${esc(last.date)} ${esc(last.store)} ${money(last.price)}`
          : `${es.length}회 구매 · 최근 ${money(last.price)} (${esc(last.date)}) · 평균 ${money(avg)} · 최저 ${money(Math.min(...prices))} · 최고 ${money(Math.max(...prices))}`}</div>
        <div class="sub">${es.map(e=>`${esc(String(e.date).slice(5))} ${money(e.price)}`).join(" → ")}</div>
        </span><b>${money(last.price)}</b></div>`;
    }).join("")
    : `<p class="hint">가격 기록이 없어요. 영수증이 쌓이면 품목별 가격 추이를 보여 드려요.</p>`;
  $("#receiptList").innerHTML = receipts.length ? receipts.slice()
    .sort((a,b)=>String(b.date).localeCompare(String(a.date)))
    .map(r=>`<details class="receipt-card"><summary>
        <span><b>${esc(r.store)}</b> <span class="sub">${esc(r.date)} · 품목 ${(r.items||[]).length}개</span></span>
        <b>${money(r.total)}</b></summary>
      <div class="list">${(r.items||[]).map(it=>
        `<div class="item"><span>${esc(it.name)} <span class="sub">×${it.qty||1}${esc(it.unit||"")}</span></span>
         <span>${it.listPrice!=null && Number(it.listPrice)>Number(it.paidPrice)
           ? `<s class="sub">${money(it.listPrice)}</s> ` : ""}<b>${money(it.paidPrice)}</b></span></div>`).join("")}
      </div>
      <button class="btn ghost small-btn" data-del-receipt="${esc(r.id)}">이 영수증 지우기</button>
      </details>`).join("")
    : `<p class="hint">기록된 영수증이 없어요.</p>`;
  document.querySelectorAll("[data-del-receipt]").forEach(b=>b.onclick=()=>{
    receipts = receipts.filter(r=>r.id!==b.dataset.delReceipt);
    saveReceipts(); renderLedger(); showToast("영수증을 지웠어요.");
  });
}
function comparePrice(){
  const name = $("#compareName").value.trim();
  const qty = Math.max(1, Number($("#compareQty").value)||1);
  const price = Number($("#comparePrice").value);
  const out = $("#compareResult");
  if(!name || !(price>0)){ out.innerHTML = `<p class="hint">품목 이름과 지금 가격을 넣어 주세요.</p>`; return; }
  const unitPrice = price/qty;
  const hist = priceEntries();
  let entries = hist.get(name);
  if(!entries){
    const key = [...hist.keys()].find(k=>k.includes(name)||name.includes(k));
    if(key) entries = hist.get(key);
  }
  if(!entries || !entries.length){
    out.innerHTML = `<p class="note">“${esc(name)}”은(는) 아직 가격 기록이 없어요. 이번에 사시면 다음부터 비교할 수 있어요.</p>`;
    return;
  }
  const prices = entries.map(e=>e.price);
  const last = entries[entries.length-1];
  const avg = prices.reduce((a,b)=>a+b,0)/prices.length;
  const min = Math.min(...prices);
  const diff = unitPrice - last.price;
  const pct = last.price ? Math.abs(diff)/last.price*100 : 0;
  let verdict, cls;
  if(pct < 3){ verdict = "지난번과 비슷해요"; cls = "ok"; }
  else if(diff < 0){ verdict = `지난번보다 ${money(-diff)} 저렴해요 (${pct.toFixed(0)}%↓) 🎉`; cls = "ok"; }
  else { verdict = `지난번보다 ${money(diff)} 비싸요 (${pct.toFixed(0)}%↑)`; cls = "warn"; }
  out.innerHTML = `<div class="note"><b class="${cls}">${verdict}</b>
    <div class="small">지금 개당 ${money(unitPrice)} · 지난번 ${money(last.price)}
    (${esc(last.date)}, ${esc(last.store)}) · 평균 ${money(avg)} · 역대 최저 ${money(min)}
    ${unitPrice<=min ? " · <b>역대 최저가예요!</b>" : ""} · 기록 ${entries.length}회</div></div>`;
}
$("#compareBtn").onclick = comparePrice;

/* 영수증 직접 기록 */
$("#manualReceiptForm").onsubmit = e=>{
  e.preventDefault();
  const f = new FormData(e.target);
  const items = String(f.get("items")||"").split(/\n/).map(l=>l.trim()).filter(Boolean).map(line=>{
    const m = line.match(/^(.+?)\s+(\d+(?:\.\d+)?)\s+\$?([\d.]+)$/);
    if(m) return {name:m[1].trim(), qty:Number(m[2])||1, unit:"개", paidPrice:Number(m[3])};
    return {name:line, qty:1, unit:"개", paidPrice:null};
  }).filter(i=>i.name);
  const total = Number(f.get("total")) ||
    items.reduce((a,i)=>a+(Number(i.paidPrice)||0)*(i.qty||1),0);
  receipts.push({id:"r"+Date.now(), store:String(f.get("store")).trim()||"마트",
                 date:String(f.get("date"))||dateOffset(0), total, items});
  saveReceipts();
  if(String(f.get("toStock"))==="yes"){
    for(const it of items){
      const exist = stock.find(i=>i.name===it.name);
      if(exist){ exist.qty += it.qty; exist.sample=false; }
      else stock.push({name:it.name, qty:it.qty, unit:it.unit||"개", place:"냉장",
                       expiry:dateOffset(suggestExpiryDays(it.name,"냉장")), lowAt:1});
    }
  }
  e.target.reset();
  commit();
  showToast("✓ 가계부에 기록했어요.");
};
(function(){ const d=document.querySelector('#manualReceiptForm [name="date"]'); if(d) d.value=dateOffset(0); })();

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
    u.searchParams.delete("seed");
    history.replaceState(null, "", u.pathname + (u.searchParams.toString() ? "?" + u.searchParams : "") + u.hash);
  }catch(e){}
}
function normInventory(arr){
  return (Array.isArray(arr)?arr:[]).map(i=>({
    name:String(i.name||"").trim(),
    qty:Number(i.qty)>0 ? Number(i.qty) : 1,
    unit:String(i.unit||"개"),
    place:["냉장","냉동","실온"].includes(i.place) ? i.place : "냉장",
    expiry:/^\d{4}-\d{2}-\d{2}$/.test(i.expiry||"") ? i.expiry : "",
    lowAt:Number.isFinite(Number(i.lowAt)) ? Number(i.lowAt) : 1,
  })).filter(i=>i.name);
}
function normReceipts(arr){
  return (Array.isArray(arr)?arr:[]).map(r=>({
    id:String(r.id||("r"+Math.random().toString(36).slice(2))),
    store:String(r.store||"마트"),
    date:/^\d{4}-\d{2}-\d{2}$/.test(r.date||"") ? r.date : dateOffset(0),
    total:Number(r.total)||0,
    items:(Array.isArray(r.items)?r.items:[]).map(it=>({
      name:String(it.name||"").trim(),
      qty:Number(it.qty)>0 ? Number(it.qty) : 1,
      unit:String(it.unit||"개"),
      listPrice:it.listPrice!=null && !isNaN(Number(it.listPrice)) ? Number(it.listPrice) : null,
      paidPrice:it.paidPrice!=null && !isNaN(Number(it.paidPrice)) ? Number(it.paidPrice) : null,
    })).filter(it=>it.name),
  })).filter(r=>r.items.length || r.total>0);
}
function decodeImport(raw){
  let b64 = raw.replace(/-/g,"+").replace(/_/g,"/");
  while(b64.length % 4) b64 += "=";
  const bin = atob(b64);
  const bytes = Uint8Array.from(bin, c=>c.charCodeAt(0));
  const data = JSON.parse(new TextDecoder().decode(bytes));
  if(Array.isArray(data)) return {inventory:normInventory(data), receipts:[]};
  if(data && typeof data==="object")
    return {inventory:normInventory(data.inventory), receipts:normReceipts(data.receipts)};
  throw new Error("bad import");
}
function handleImportLink(){
  const params = new URLSearchParams(location.search);
  const seed = params.get("seed");
  if(seed){
    if(!/^[a-z0-9-]+$/i.test(seed)){ stripImportParam(); showToast("가져오기 링크를 읽지 못했어요."); return; }
    fetch("seed-" + seed + ".json")
      .then(r=>{ if(!r.ok) throw new Error("seed " + r.status); return r.json(); })
      .then(data=>{
        const payload = Array.isArray(data)
          ? {inventory:normInventory(data), receipts:[]}
          : {inventory:normInventory(data && data.inventory), receipts:normReceipts(data && data.receipts)};
        showImportPayload(payload);
      })
      .catch(()=>{ stripImportParam(); showToast("가져오기 링크를 읽지 못했어요."); });
    return;
  }
  const raw = params.get("import");
  if(!raw) return;
  let payload;
  try{ payload = decodeImport(raw); }
  catch(e){ stripImportParam(); showToast("가져오기 링크를 읽지 못했어요."); return; }
  showImportPayload(payload);
}
function showImportPayload(payload){
  const items = payload.inventory, newReceipts = payload.receipts;
  if(!items.length && !newReceipts.length){ stripImportParam(); showToast("가져올 내용이 없어요."); return; }
  const receiptTotal = newReceipts.reduce((a,r)=>a+(Number(r.total)||0),0);
  $("#importSummary").innerHTML =
    `링크에 담긴 내용을 이 기기에 반영할까요?<br>` +
    (items.length ? `🧊 재고 <b>${items.length}개</b> · ` : "") +
    (newReceipts.length ? `🧾 영수증 <b>${newReceipts.length}장</b> (합계 ${money(receiptTotal)})` : "") +
    `<br><span class="small">같은 이름·보관 장소의 재료는 새 값으로 바꾸고 (예시) 재료는 지워요. 영수증은 중복 없이 가계부·가격 기록에 들어가요.</span>`;
  $("#importList").innerHTML =
    items.map(i=>
      `<div class="item"><span class="main"><b>${esc(i.name)}</b>
       <span class="sub">${esc(i.place)}${i.expiry ? " · 유통기한 " + esc(i.expiry) : ""}</span></span>
       <span>${i.qty}${esc(i.unit)}</span></div>`).join("") +
    newReceipts.map(r=>
      `<div class="item"><span class="main"><b>🧾 ${esc(r.store)}</b>
       <span class="sub">${esc(r.date)} · 품목 ${r.items.length}개</span></span>
       <span>${money(r.total)}</span></div>`).join("");
  const modal = $("#importModal");
  modal.hidden = false;
  $("#importConfirm").onclick = ()=>{
    if(items.length){
      stock = stock.filter(i=>!i.sample);
      for(const it of items){
        const exist = stock.find(i=>i.name===it.name && i.place===it.place);
        if(exist){ exist.qty = it.qty; exist.unit = it.unit; exist.expiry = it.expiry; exist.lowAt = it.lowAt; exist.sample = false; }
        else stock.push({...it});
      }
    }
    let addedReceipts = 0;
    for(const r of newReceipts){
      const dup = receipts.some(x=>x.store===r.store && x.date===r.date &&
                                   Math.abs((Number(x.total)||0)-(Number(r.total)||0))<0.005);
      if(!dup){ receipts.push(r); addedReceipts++; }
    }
    saveReceipts();
    modal.hidden = true;
    stripImportParam();
    commit();
    showToast(`✓ 반영했어요${items.length?` · 재고 ${items.length}개`:""}${addedReceipts?` · 영수증 ${addedReceipts}장`:""}.`);
  };
  $("#importCancel").onclick = ()=>{ modal.hidden = true; stripImportParam(); };
}

commit();
handleImportLink();
refreshNotifyUI();
notifyUrgent(false);
