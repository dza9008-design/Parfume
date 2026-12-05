

/* --- الولايات ورسوم التوصيل --- */
const WILAYAS = [
["أدرار",800],["الشلف",450],["الأغواط",600],["أم البواقي",500],["باتنة",500],["بجاية",450],
["بسكرة",600],["بشار",700],["البليدة",400],["البويرة",450],["تمنراست",900],["تبسة",550],
["تلمسان",500],["تيارت",500],["تيزي وزو",450],["الجزائر",400],["الجلفة",600],["جيجل",500],
["سطيف",450],["سعيدة",550],["سكيكدة",500],["سيدي بلعباس",500],["عنابة",500],["قالمة",550],
["قسنطينة",450],["المدية",450],["مستغانم",500],["المسيلة",500],["معسكر",500],["ورقلة",650],
["وهران",450],["البيض",700],["إليزي",900],["برج بوعريريج",450],["بومرداس",400],["الطارف",550],
["تندوف",900],["تيسمسيلت",550],["الوادي",600],["خنشلة",550],["سوق أهراس",550],["تيبازة",400],
["ميلة",500],["عين الدفلى",450],["النعامة",650],["عين تموشنت",500],["غرداية",600],["غليزان",500],
["تيميمون",850],["برج باجي مختار",900],["أولاد جلال",650],["بني عباس",800],["عين صالح",850],
["عين قزام",900],["تقرت",650],["جانت",900],["المغير",650],["المنيعة",750]
];

/* --- المنتجات الافتراضية (يمكن تعديلها من لوحة التحكم) --- */
const DEFAULT_PRODUCTS = [
 {id:1,name:"مسك الطائف الأصلي",cat:"مسك",price:2900,old:3500,notes:"مسك أبيض • عنبر • فانيليا",badge:"الأكثر مبيعًا",c1:"#f3e9d7",c2:"#cbb38a"},
 {id:2,name:"عود ملكي كمبودي",cat:"عود",price:4500,old:null,notes:"عود معتّق • زعفران • جلد",badge:"فاخر",c1:"#3a2a1a",c2:"#7a5426"},
 {id:3,name:"عطر الشيخ",cat:"عود",price:3800,old:4400,notes:"عود هندي • عسل • هيل",badge:null,c1:"#4a3220",c2:"#a0652f"},
 {id:4,name:"مسك الغزال",cat:"مسك",price:2400,old:null,notes:"مسك أسود • خشب الصندل",badge:null,c1:"#ece5d8",c2:"#b8a888"},
 {id:5,name:"عنبر ذهبي",cat:"عنبر",price:3500,old:3900,notes:"عنبر رمادي • باتشولي • مسك",badge:"جديد",c1:"#e8c874",c2:"#a8791f"},
 {id:6,name:"ورد دمشقي",cat:"ورد",price:2600,old:null,notes:"ورد طائفي • زعفران • مسك",badge:null,c1:"#e5a8b0",c2:"#a34a58"},
 {id:7,name:"ياسمين الليل",cat:"زهري",price:2200,old:2600,notes:"ياسمين • زنبق • فانيليا",badge:null,c1:"#e9ecf5",c2:"#9aa4c4"},
 {id:8,name:"صندل هندي",cat:"خشبي",price:3100,old:null,notes:"صندل كريمي • كاشمير • مسك",badge:null,c1:"#dccbb0",c2:"#8f6f45"},
 {id:9,name:"ليل العنبر",cat:"عنبر",price:3900,old:4500,notes:"عنبر أسود • بخور • عود",badge:"الأكثر مبيعًا",c1:"#2a2438",c2:"#6a5a8a"},
 {id:10,name:"عود سوبر ملكي",cat:"عود",price:5200,old:null,notes:"عود سوبر • مسك • عسل ملكي",badge:"إصدار محدود",c1:"#1f1a14",c2:"#5a4326"}
];

function getProducts(){
  try{ const s = JSON.parse(localStorage.getItem("qa_products")); if(Array.isArray(s)&&s.length) return s; }catch(e){}
  return DEFAULT_PRODUCTS;
}

/* --- رسم زجاجة SVG --- */
function bottleSVG(c1,c2,size){
  return `<svg width="${size}" height="${size*1.32}" viewBox="0 0 120 160" fill="none">
    <rect x="46" y="8" width="28" height="20" rx="4" fill="#1d1812"/>
    <rect x="42" y="26" width="36" height="12" rx="3" fill="#c99b52"/>
    <path d="M30 52 Q30 40 48 38 L72 38 Q90 40 90 52 L94 132 Q94 150 76 150 L44 150 Q26 150 26 132 Z" fill="${c2}"/>
    <path d="M30 52 Q30 40 48 38 L58 38 L52 150 L44 150 Q26 150 26 132 Z" fill="${c1}" opacity=".55"/>
    <rect x="38" y="78" width="44" height="40" rx="6" fill="#fdf9ef" stroke="#c9b98f"/>
    <text x="60" y="94" text-anchor="middle" font-size="9" font-family="serif" fill="#7c4c1e" font-weight="bold">قصر المسك</text>
    <line x1="46" y1="102" x2="74" y2="102" stroke="#c9b98f"/>
    <text x="60" y="112" text-anchor="middle" font-size="6" fill="#a08a5a">زيت عطري 12ml</text>
    <ellipse cx="42" cy="120" rx="6" ry="22" fill="#ffffff" opacity=".28"/>
  </svg>`;
}

/* --- الشريط المتحرك --- */
(function(){
  const items = ["توصيل لـ58 ولاية","الدفع عند الاستلام","زيوت مركزة 100%","ثبات +12 ساعة","تغليف هدايا مجاني","استبدال خلال 7 أيام"];
  const half = items.map(t=>`<span>✦ ${t}</span>`).join("");
  document.getElementById("marquee").innerHTML = half + half;
})();

/* --- الهيرو --- */
document.getElementById("heroBottle").innerHTML = bottleSVG("#e8d5a8","#a0652f",210);
document.getElementById("storyArt").innerHTML = bottleSVG("#c9b98f","#4a3520",230);

/* --- عرض المنتجات --- */
let activeCat = "الكل";
const fmt = n => n.toLocaleString("fr-DZ") + " دج";

function renderFilters(){
  const cats = ["الكل",...new Set(getProducts().map(p=>p.cat))];
  document.getElementById("filters").innerHTML = cats.map(c=>
    `<button class="chip ${c===activeCat?"active":""}" onclick="setCat('${c}')">${c}</button>`).join("");
}
function setCat(c){ activeCat=c; renderFilters(); renderGrid(); }

function renderGrid(){
  const list = activeCat==="الكل" ? getProducts() : getProducts().filter(p=>p.cat===activeCat);
  document.getElementById("grid").innerHTML = list.map(p=>`
    <div class="card">
      <div class="card-art" style="background:linear-gradient(150deg,${p.c1},${p.c2}22)">
        ${p.badge?`<span class="card-badge">${p.badge}</span>`:""}
        ${p.old?`<span class="card-disc">-${Math.round((1-p.price/p.old)*100)}%</span>`:""}
        ${bottleSVG(p.c1,p.c2,120)}
      </div>
      <div class="card-body">
        <div class="card-cat">${p.cat}</div>
        <h3>${p.name}</h3>
        <div class="card-notes">${p.notes}</div>
        <div class="card-foot">
          <div class="price">${fmt(p.price)} ${p.old?`<small><s>${fmt(p.old)}</s></small>`:""}</div>
          <button class="order-btn" onclick="openOrder(${p.id})">اطلب الآن</button>
        </div>
      </div>
    </div>`).join("");
}

/* --- نافذة الطلب --- */
let currentProduct = null, qty = 1;

function openOrder(id){
  currentProduct = getProducts().find(p=>p.id===id);
  qty = 1;
  document.getElementById("modalTitle").textContent = "طلب: " + currentProduct.name;
  document.getElementById("fQty").textContent = qty;
  document.getElementById("fWilaya").innerHTML = WILAYAS.map((w,i)=>`<option value="${i}">${i+1} — ${w[0]}</option>`).join("");
  updateTotal();
  document.getElementById("modalWrap").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeOrder(){
  document.getElementById("modalWrap").classList.remove("open");
  document.body.style.overflow = "";
}
function chgQty(d){ qty = Math.max(1, Math.min(10, qty+d)); document.getElementById("fQty").textContent = qty; updateTotal(); }
function updateTotal(){
  const w = WILAYAS[+document.getElementById("fWilaya").value || 0];
  const total = currentProduct.price*qty + w[1];
  document.getElementById("fTotal").textContent = fmt(total);
  document.getElementById("orderSummary").innerHTML =
    `<span>${currentProduct.name}<small>${fmt(currentProduct.price)} × ${qty} + توصيل ${fmt(w[1])}</small></span>`;
}
document.getElementById("fWilaya").addEventListener("change", updateTotal);

function submitOrder(){
  const name = document.getElementById("fName").value.trim();
  const phone = document.getElementById("fPhone").value.replace(/\s/g,"");
  const w = WILAYAS[+document.getElementById("fWilaya").value];
  if(name.length < 3) return toast("⚠️ اكتب اسمك الكامل من فضلك","err");
  if(!/^0(5|6|7)\d{8}$/.test(phone)) return toast("⚠️ رقم الهاتف غير صحيح (مثال: 0550123456)","err");

  const orders = JSON.parse(localStorage.getItem("qa_orders")||"[]");
  orders.unshift({
    id: "QA-" + Date.now().toString().slice(-6),
    date: new Date().toLocaleDateString("ar-DZ"),
    name, phone, wilaya: w[0], delivery: w[1],
    product: currentProduct.name, qty,
    total: currentProduct.price*qty + w[1],
    status: "جديد"
  });
  localStorage.setItem("qa_orders", JSON.stringify(orders));

  toast("✅ تم استلام طلبك بنجاح! سنتصل بك قريبًا للتأكيد 🌹","ok");
  closeOrder();
  document.getElementById("fName").value = "";
  document.getElementById("fPhone").value = "";
}

/* --- الأسئلة الشائعة --- */
const FAQS = [
 ["هل الدفع فعلاً عند الاستلام؟","نعم 100% — تدفع فقط عندما يصلك المندوب وتستلم عطرك، بدون أي دفع مسبق."],
 ["كم تستغرق مدة التوصيل؟","من 24 إلى 72 ساعة حسب ولايتك. الولايات الكبرى عادة خلال يوم أو يومين."],
 ["هل العطور أصلية ومركزة؟","جميع زيوتنا مركزة ونقية بدون كحول، مقطرة من مصادر موثوقة نتعامل معها منذ سنوات."],
 ["ماذا لو لم يعجبني العطر؟","نوفر استبدالًا خلال 7 أيام من الاستلام ما دام المنتج بحالته الأصلية. رضاك أولويتنا."]
];
document.getElementById("faqList").innerHTML = FAQS.map((f,i)=>`
  <div class="faq-item" id="faq${i}">
    <button class="faq-q" onclick="document.getElementById('faq${i}').classList.toggle('open')">${f[0]}<span>+</span></button>
    <div class="faq-a">${f[1]}</div>
  </div>`).join("");

/* --- توست --- */
let toastTimer;
function toast(msg,type){
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.className = "toast show " + type;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.remove("show"), 3500);
}

/* --- هيدر عند التمرير --- */
window.addEventListener("scroll", ()=>{
  document.getElementById("header").classList.toggle("scrolled", window.scrollY > 30);
});
document.getElementById("modalWrap").addEventListener("click", e=>{ if(e.target.id==="modalWrap") closeOrder(); });
