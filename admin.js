
const PASS_KEY = "qa_admin_pass";
let isEdit = false;

function getPass(){ return localStorage.getItem(PASS_KEY) || "misk2026"; }
function getOrders(){ return JSON.parse(localStorage.getItem("qa_orders")||"[]"); }
function saveOrders(o){ localStorage.setItem("qa_orders", JSON.stringify(o)); }
function getProducts(){ try{ const s=JSON.parse(localStorage.getItem("qa_products")); if(Array.isArray(s)&&s.length) return s; }catch(e){} return null; }
function saveProducts(p){ localStorage.setItem("qa_products", JSON.stringify(p)); }
const fmt = n => (+n).toLocaleString("fr-DZ") + " دج";

function doLogin(){
  const v = document.getElementById("passInput").value;
  if(v === getPass()){
    sessionStorage.setItem("qa_auth","1");
    enter();
  } else {
    document.getElementById("loginErr").textContent = "⚠️ كلمة المرور غير صحيحة";
  }
}
function enter(){
  document.getElementById("loginScreen").style.display = "none";
  document.getElementById("app").classList.add("on");
  renderAll();
}
function logout(){ sessionStorage.removeItem("qa_auth"); location.reload(); }
if(sessionStorage.getItem("qa_auth")==="1") enter();

function showPage(p, btn){
  document.querySelectorAll(".page").forEach(x=>x.classList.remove("on"));
  document.querySelectorAll(".side-link").forEach(x=>x.classList.remove("active"));
  document.getElementById("page-"+p).classList.add("on");
  btn.classList.add("active");
}
function toast(msg){
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  setTimeout(()=>t.classList.remove("show"), 2600);
}

/* --- الإحصائيات والطلبات --- */
const STATUS_CLASS = {"جديد":"b-new","مؤكد":"b-conf","تم الشحن":"b-ship","تم التوصيل":"b-done"};

function renderAll(){ renderStats(); renderOrders(); renderProducts(); }

function renderStats(){
  const o = getOrders();
  const rev = o.reduce((s,x)=>s + +x.total, 0);
  const fresh = o.filter(x=>x.status==="جديد").length;
  document.getElementById("orderStats").innerHTML = `
    <div class="stat blue"><b>${o.length}</b><span>إجمالي الطلبات</span></div>
    <div class="stat red"><b>${fresh}</b><span>طلبات جديدة</span></div>
    <div class="stat green"><b>${fmt(rev)}</b><span>قيمة المبيعات</span></div>`;
}
function renderOrders(){
  const o = getOrders();
  const body = document.getElementById("ordersBody");
  if(!o.length){ body.innerHTML = `<tr><td colspan="9" class="empty">📭 لا توجد طلبات بعد — الطلبات الجديدة ستظهر هنا فورًا</td></tr>`; return; }
  body.innerHTML = o.map((x,i)=>`
    <tr>
      <td><b>${x.id}</b><br><small style="color:var(--ink2)">${x.date}</small></td>
      <td>${x.name}</td>
      <td dir="ltr">${x.phone}</td>
      <td>${x.wilaya}</td>
      <td>${x.product}</td>
      <td>${x.qty}</td>
      <td><b>${fmt(x.total)}</b></td>
      <td>
        <span class="badge ${STATUS_CLASS[x.status]||"b-new"}">${x.status}</span><br>
        <select class="status" onchange="setStatus(${i},this.value)">
          ${["جديد","مؤكد","تم الشحن","تم التوصيل"].map(s=>`<option ${s===x.status?"selected":""}>${s}</option>`).join("")}
        </select>
      </td>
      <td><button class="del" onclick="delOrder(${i})">🗑️</button></td>
    </tr>`).join("");
}
function setStatus(i, s){ const o=getOrders(); o[i].status=s; saveOrders(o); renderStats(); toast("✓ تم تحديث حالة الطلب"); }
function delOrder(i){ if(!confirm("حذف هذا الطلب نهائيًا؟")) return; const o=getOrders(); o.splice(i,1); saveOrders(o); renderAll(); toast("🗑️ تم حذف الطلب"); }

/* --- المنتجات --- */
function defaultProducts(){
  return [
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
}
function renderProducts(){
  let p = getProducts();
  if(!p){ p = defaultProducts(); saveProducts(p); }
  document.getElementById("prodGrid").innerHTML = p.map(x=>`
    <div class="prod-card">
      <div class="p-cat">${x.cat}</div>
      <h4>${x.name}</h4>
      <div class="p-price">${fmt(x.price)} ${x.old?`<small style="color:var(--ink2)"><s>${fmt(x.old)}</s></small>`:""}</div>
      <small style="color:var(--ink2)">${x.notes||""}</small>
      <div class="prod-actions" style="margin-top:12px">
        <button class="mini-btn edit" onclick="openProdModal(${x.id})">✏️ تعديل</button>
        <button class="mini-btn rm" onclick="delProduct(${x.id})">حذف</button>
      </div>
    </div>`).join("");
}
function openProdModal(id){
  isEdit = !!id;
  document.getElementById("pmTitle").textContent = isEdit ? "تعديل المنتج" : "منتج جديد";
  const p = isEdit ? getProducts().find(x=>x.id===id) : {};
  document.getElementById("pId").value = p.id || "";
  document.getElementById("pName").value = p.name || "";
  document.getElementById("pCat").value = p.cat || "عود";
  document.getElementById("pBadge").value = p.badge || "";
  document.getElementById("pPrice").value = p.price || "";
  document.getElementById("pOld").value = p.old || "";
  document.getElementById("pNotes").value = p.notes || "";
  document.getElementById("pC1").value = p.c1 || "#e8d5a8";
  document.getElementById("pC2").value = p.c2 || "#a0652f";
  document.getElementById("prodModal").classList.add("open");
}
function saveProduct(){
  const name = document.getElementById("pName").value.trim();
  const price = +document.getElementById("pPrice").value;
  if(!name || !price) return toast("⚠️ أدخل اسم المنتج وسعره");
  let p = getProducts() || defaultProducts();
  const data = {
    id: isEdit ? +document.getElementById("pId").value : Math.max(0,...p.map(x=>x.id))+1,
    name, cat: document.getElementById("pCat").value,
    badge: document.getElementById("pBadge").value.trim() || null,
    price, old: +document.getElementById("pOld").value || null,
    notes: document.getElementById("pNotes").value.trim(),
    c1: document.getElementById("pC1").value, c2: document.getElementById("pC2").value
  };
  if(isEdit) p = p.map(x=>x.id===data.id?data:x); else p.push(data);
  saveProducts(p);
  document.getElementById("prodModal").classList.remove("open");
  renderProducts(); toast("💾 تم حفظ المنتج بنجاح");
}
function delProduct(id){
  if(!confirm("حذف هذا المنتج من المتجر؟")) return;
  saveProducts(getProducts().filter(x=>x.id!==id));
  renderProducts(); toast("🗑️ تم حذف المنتج");
}
document.getElementById("prodModal").addEventListener("click", e=>{ if(e.target.id==="prodModal") e.target.classList.remove("open"); });

/* --- الإعدادات --- */
function changePass(){
  const o = document.getElementById("oldPass").value, n = document.getElementById("newPass").value;
  if(o !== getPass()) return toast("⚠️ كلمة المرور الحالية غير صحيحة");
  if(n.length < 4) return toast("⚠️ كلمة المرور الجديدة قصيرة جدًا");
  localStorage.setItem(PASS_KEY, n);
  document.getElementById("oldPass").value = ""; document.getElementById("newPass").value = "";
  toast("🔒 تم تغيير كلمة المرور");
}
function clearOrders(){
  if(!confirm("سيتم مسح جميع الطلبات نهائيًا! متأكد؟")) return;
