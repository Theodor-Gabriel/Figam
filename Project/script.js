const products = [
  {id:1,name:"Triage AI Starter",specialty:"Emergency",tier:"Starter",deployment:["Cloud"],use:"Risk Prediction",price:890,rating:4.6,icon:"TR",imageName:"Triage_AI_Starter",desc:"Prioritizes emergency intake cases using structured symptoms, risk flags, and operational pressure signals."},
  {id:2,name:"Radiology Assist Core",specialty:"Radiology",tier:"Starter",deployment:["Cloud","Private Cloud"],use:"Diagnosis Support",price:1290,rating:4.7,icon:"RX",imageName:"Radiology_Assist_Core",desc:"Supports radiology teams with AI-assisted image triage, preliminary findings, and reporting prompts."},
  {id:3,name:"Radiology Assist Pro",specialty:"Radiology",tier:"Professional",deployment:["Private Cloud","On-Premise"],use:"Diagnosis Support",price:2490,rating:4.9,icon:"RP",imageName:"Radiology_Assist_Pro",desc:"Advanced imaging workflow support for CT, MRI, and X-ray review with analytics and collaboration tools."},
  {id:4,name:"Pathology Insight",specialty:"Pathology",tier:"Professional",deployment:["Private Cloud"],use:"Diagnosis Support",price:2190,rating:4.8,icon:"PI",imageName:"Pathology_Insight",desc:"Digital pathology support for slide prioritization, suspicious-region detection, and case review preparation."},
  {id:5,name:"Cardio Signal AI",specialty:"Cardiology",tier:"Professional",deployment:["Cloud","Private Cloud"],use:"Risk Prediction",price:1790,rating:4.7,icon:"ECG",imageName:"Cardio_Signal_AI",desc:"ECG and cardiac-risk support for cardiology teams, outpatient clinics, and hospital monitoring units."},
  {id:6,name:"Clinical Decision Copilot",specialty:"General Clinical",tier:"Professional",deployment:["Cloud"],use:"Diagnosis Support",price:1990,rating:4.8,icon:"CD",imageName:"Clinical_Decision_Copilot",desc:"Assists clinicians with differential diagnosis prompts, evidence summaries, and next-step recommendation support."},
  {id:7,name:"Hospital Workflow Intelligence",specialty:"Hospital Ops",tier:"Enterprise",deployment:["Private Cloud","On-Premise"],use:"Workflow Optimization",price:3890,rating:4.6,icon:"WF",imageName:"Hospital_Workflow_Intelligence",desc:"Predicts patient-flow bottlenecks, resource pressure, staffing demand, and operational delays."},
  {id:8,name:"Enterprise Diagnostic Suite",specialty:"Hospital Ops",tier:"Enterprise",deployment:["Cloud","Private Cloud","On-Premise"],use:"Full Integration",price:5990,rating:5.0,icon:"ENT",imageName:"Enterprise_Diagnostic_Suite",desc:"Complete multi-department AI diagnostic ecosystem with integration planning, governance, and enterprise support."},
  {id:9,name:"Oncology Screening AI",specialty:"Oncology",tier:"Professional",deployment:["Private Cloud","On-Premise"],use:"Diagnosis Support",price:2890,rating:4.8,icon:"ON",imageName:"Oncology_Screening_AI",desc:"Supports oncology teams with suspicious-case prioritization and structured review support across screening workflows."},
  {id:10,name:"Dermatology Vision AI",specialty:"Dermatology",tier:"Starter",deployment:["Cloud"],use:"Diagnosis Support",price:990,rating:4.5,icon:"DV",imageName:"Dermatology_Vision_AI",desc:"Assists dermatology clinics with image-based lesion triage, follow-up flags, and visual comparison support."},
  {id:11,name:"Neurology Scan Assist",specialty:"Neurology",tier:"Professional",deployment:["Private Cloud"],use:"Diagnosis Support",price:2690,rating:4.7,icon:"NS",imageName:"Neurology_Scan_Assist",desc:"AI support for neurological imaging workflows, scan prioritization, and structured findings preparation."},
  {id:12,name:"Lab Result Intelligence",specialty:"Laboratory",tier:"Starter",deployment:["Cloud","Private Cloud"],use:"Risk Prediction",price:1190,rating:4.6,icon:"LAB",imageName:"Lab_Result_Intelligence",desc:"Analyzes lab result patterns, abnormality clusters, and risk flags to support clinical decision-making."},
  {id:13,name:"ICU Deterioration Predictor",specialty:"Critical Care",tier:"Enterprise",deployment:["Private Cloud","On-Premise"],use:"Risk Prediction",price:4490,rating:4.9,icon:"ICU",imageName:"ICU_Deterioration_Predictor",desc:"Predicts patient deterioration risk using multi-parameter monitoring and clinical trend signals."},
  {id:14,name:"Primary Care Diagnostic AI",specialty:"General Clinical",tier:"Starter",deployment:["Cloud"],use:"Diagnosis Support",price:1090,rating:4.4,icon:"PC",imageName:"Primary_Care_Diagnostic_AI",desc:"Supports primary-care teams with symptom clustering, differential diagnosis prompts, and referral suggestions."},
  {id:15,name:"Claims & Coding AI",specialty:"Hospital Ops",tier:"Professional",deployment:["Cloud","Private Cloud"],use:"Workflow Optimization",price:1590,rating:4.5,icon:"CC",imageName:"Claims_Coding_AI",desc:"Assists administrative teams with documentation quality, coding suggestions, and billing workflow review."},
  {id:16,name:"Pediatric Risk Assistant",specialty:"Pediatrics",tier:"Professional",deployment:["Cloud","Private Cloud"],use:"Risk Prediction",price:1890,rating:4.6,icon:"PED",imageName:"Pediatric_Risk_Assistant",desc:"Supports pediatric departments with age-adjusted risk flags, triage prompts, and monitoring suggestions."},
  {id:17,name:"Population Health Monitor",specialty:"Public Health",tier:"Enterprise",deployment:["Private Cloud","On-Premise"],use:"Workflow Optimization",price:5290,rating:4.7,icon:"PH",imageName:"Population_Health_Monitor",desc:"Tracks population-level diagnostic patterns, risk clusters, and service demand for health networks."},
  {id:18,name:"Surgical Planning AI",specialty:"Surgery",tier:"Enterprise",deployment:["Private Cloud","On-Premise"],use:"Full Integration",price:4890,rating:4.8,icon:"SP",imageName:"Surgical_Planning_AI",desc:"Supports pre-operative review, case preparation, resource planning, and surgical workflow coordination."}
];

let cart = [];
let promoApplied = false;
let currentProduct = products[0];
let currentPage = 1;
const productsPerPage = 6;
let filteredProducts = [...products];
let savedProducts = [];
let isSignedIn = false;
let signedInEmail = "";
let signedInOrganization = "";
let pastOrders = [];
let savedInvoiceAddresses = [
  {type:"Business", name:"Clinova Demo Hospital", cui:"RO12345678", country:"Romania", address:"12 Medical Avenue, Bucharest", contact:"Finance Department"},
  {type:"Private Person", name:"John Smith", cui:"NP123456", country:"Romania", address:"45 Private Street, Cluj-Napoca", contact:"+40 700 000 000"}
];

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

function money(n){ return "€"+n.toLocaleString("en-US")+"/mo"; }

function productImageSrc(product){ return `${product.imageName}.jpg`; }

function productImageTag(product, className="product-photo"){
  return `<img class="${className}" src="${productImageSrc(product)}" alt="${product.name}" data-img-base="${product.imageName}" onerror="handleImageFallback(this)">`;
}

function handleImageFallback(img){
  const base = img.dataset.imgBase;
  const current = img.getAttribute("src");
  if(current.endsWith(".jpg")) img.src = `${base}.png`;
  else if(current.endsWith(".png")) img.src = `${base}.webp`;
  else if(current.endsWith(".webp")) img.src = `${base}.jpeg`;
  else img.outerHTML = `<span class="image-fallback">${base.replaceAll("_"," ")}</span>`;
}

function toast(msg,type="info"){
  const t=$("#toast");
  if(!t) return;
  t.textContent=msg;
  t.className="toast";
  t.style.background = type==="success" ? "#166534" : type==="error" ? "#991b1b" : "#0f172a";
  setTimeout(()=>t.classList.add("hidden"),3500);
}

function updateAuthButtons(){
  const btn = document.getElementById("signinHeaderBtn");
  if(btn) btn.style.display = isSignedIn ? "none" : "inline-flex";
}

function showPage(id){
  if(id === "account" && !isSignedIn){
    id = "signin";
    toast("Please sign in to access My Account.");
  }
  $$(".page").forEach(p=>p.classList.remove("active"));
  const page = $("#"+id);
  if(page) page.classList.add("active");
  window.scrollTo({top:0,behavior:"smooth"});
  if(id==="cart") renderCart();
  if(id==="account") renderAccount();
  if(id==="checkout") setupBillingControls();
  if(id==="payment") setupPaymentControls();
  updateAuthButtons();
}

function renderProducts(list=products){
  filteredProducts = list;
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / productsPerPage));
  if(currentPage > totalPages) currentPage = totalPages;
  const start = (currentPage - 1) * productsPerPage;
  const pageItems = filteredProducts.slice(start, start + productsPerPage);
  const grid=$("#productGrid");
  if(!grid) return;
  const count=$("#resultCount");
  if(count) count.textContent=`(${filteredProducts.length})`;
  grid.innerHTML=pageItems.map(p=>`
    <article class="product-card">
      <div class="product-img">
        ${productImageTag(p)}
        <span class="badge">${p.tier}</span>
        <button class="heart ${savedProducts.includes(p.id) ? "saved" : ""}" data-heart="${p.id}" aria-label="Save ${p.name}">${savedProducts.includes(p.id) ? "♥" : "♡"}</button>
      </div>
      <div class="product-body">
        <p class="meta">${p.specialty} · ${p.deployment.join(", ")}</p>
        <h3>${p.name}</h3>
        <p class="rating">★★★★☆ ${p.rating} / 5</p>
        <p class="price">${money(p.price)}</p>
        <div class="product-actions">
          <button class="btn secondary" data-detail="${p.id}">View details</button>
          <button class="btn primary" data-add="${p.id}">Add to Cart</button>
        </div>
      </div>
    </article>
  `).join("");
  const pag = document.querySelector(".pagination");
  if(pag){
    pag.innerHTML = `
      <button class="btn secondary" id="prevPage" ${currentPage===1 ? "disabled" : ""}>Previous</button>
      <span>Page ${currentPage} of ${totalPages}</span>
      <button class="btn secondary" id="nextPage" ${currentPage===totalPages ? "disabled" : ""}>Next</button>
    `;
  }
}

function applyFilters(){
  const sp=$("#filterSpecialty")?.value || "all";
  const priceFilter=$("#filterTier")?.value || "all";
  const dep=$("#filterDeploy")?.value || "all";
  const sort=$("#sortProducts")?.value || "relevance";
  let list=products.filter(p=>{
    const specialtyOk = sp==="all" || p.specialty===sp;
    const depOk = dep==="all" || p.deployment.includes(dep);
    let priceOk = true;
    if(priceFilter==="lt1000") priceOk = p.price < 1000;
    if(priceFilter==="1000to3000") priceOk = p.price >= 1000 && p.price <= 3000;
    if(priceFilter==="gt3000") priceOk = p.price > 3000;
    return specialtyOk && depOk && priceOk;
  });
  if(sort==="priceLow") list.sort((a,b)=>a.price-b.price);
  if(sort==="priceHigh") list.sort((a,b)=>b.price-a.price);
  if(sort==="rating") list.sort((a,b)=>b.rating-a.rating);
  currentPage = 1;
  renderProducts(list);
  const chips=[];
  if(sp!=="all") chips.push(sp);
  if(priceFilter==="lt1000") chips.push("Less than €1,000");
  if(priceFilter==="1000to3000") chips.push("€1,000 – €3,000");
  if(priceFilter==="gt3000") chips.push("More than €3,000");
  if(dep!=="all") chips.push(dep);
  const chipBox=$("#activeChips");
  if(chipBox) chipBox.innerHTML=chips.map(c=>`<span class="chip">${c} ×</span>`).join("");
}

function addToCart(id, qty=1){
  const p=products.find(x=>x.id===Number(id));
  if(!p) return;
  const item=cart.find(x=>x.id===p.id);
  if(item) item.qty += qty; else cart.push({...p,qty});
  updateCartCount();
  toast(`${qty} × ${p.name} added to cart`,"success");
}

function updateCartCount(){
  const el=$("#cartCount");
  if(el) el.textContent=cart.reduce((s,i)=>s+i.qty,0);
}

function openPDP(id){
  currentProduct=products.find(p=>p.id===Number(id)) || products[0];
  $("#pdpCrumb").textContent=currentProduct.name;
  $("#pdpIcon").innerHTML = productImageTag(currentProduct, "pdp-photo");
  $("#pdpSpecialty").textContent=currentProduct.specialty+" · "+currentProduct.tier;
  $("#pdpTitle").textContent=currentProduct.name;
  $("#pdpRating").textContent=`★★★★★ ${currentProduct.rating} out of 5 · Verified B2B reviews`;
  $("#pdpPrice").textContent=money(currentProduct.price);
  $("#pdpDesc").textContent=currentProduct.desc;
  $("#pdpDeployment").innerHTML=currentProduct.deployment.map(d=>`<option>${d}</option>`).join("");
  const qty=$("#pdpQty");
  if(qty) qty.value=1;
  renderTab("description");
  showPage("productDetail");
}

function renderTab(tab){
  $$(".tab").forEach(t=>t.classList.toggle("active",t.dataset.tab===tab));
  const content={
    description:`<h2>What is included?</h2><p>${currentProduct.desc}</p><ul><li>Implementation consultation</li><li>Admin dashboard access</li><li>Clinical workflow onboarding</li><li>Security and compliance documentation</li></ul>`,
    reviews:`<h2>Customer reviews</h2><p class="rating">★★★★★ ${currentProduct.rating} / 5</p><p>“Clear interface, fast onboarding, and strong clinical workflow fit.” — Verified hospital buyer</p>`,
    faq:`<h2>FAQ</h2><details open><summary>Is this a replacement for doctors?</summary><p>No. It is decision-support software for professional clinical teams.</p></details><details><summary>Can it run on-premise?</summary><p>Some plans support private cloud or on-premise deployment.</p></details>`
  };
  $("#tabContent").innerHTML=content[tab];
}

function renderCart(){
  const wrap=$("#cartItems");
  if(!wrap) return;
  if(!cart.length){wrap.innerHTML="<p>Your cart is empty. Add a Clinova AI plan first.</p>";}
  else wrap.innerHTML=cart.map(i=>`
    <div class="cart-item">
      <div class="mini-img">${i.icon}</div>
      <div><h3>${i.name}</h3><p class="meta">${i.specialty} · ${i.tier}</p><div class="qty-row"><button data-dec="${i.id}">−</button><span>${i.qty}</span><button data-inc="${i.id}">+</button><button class="btn secondary remove-btn" data-remove="${i.id}">Remove</button></div></div>
      <strong>${money(i.price*i.qty)}</strong>
    </div>
  `).join("");
  const sub=cart.reduce((s,i)=>s+i.price*i.qty,0);
  const disc=promoApplied?Math.round(sub*.1):0;
  $("#subtotal").textContent="€"+sub.toLocaleString();
  $("#discount").textContent="-€"+disc.toLocaleString();
  $("#total").textContent="€"+(sub-disc).toLocaleString()+"/mo";
}

function renderInvoiceAddresses(){
  const list = document.getElementById("invoiceAddressesList");
  if(!list) return;
  list.innerHTML = savedInvoiceAddresses.length ? savedInvoiceAddresses.map((addr, index) => `
    <div class="invoice-address-card">
      <div>
        <h3>${addr.type}: ${addr.name}</h3>
        <p class="meta">${addr.cui} · ${addr.country}</p>
        <p>${addr.address}</p>
        <p>${addr.contact}</p>
      </div>
      <button class="btn secondary" data-remove-invoice="${index}">Remove</button>
    </div>
  `).join("") : `<div class="empty-state">No saved invoicing information yet.</div>`;
}

function renderPastOrders(){
  const ordersList = document.getElementById("pastOrdersList");
  if(!ordersList) return;
  ordersList.innerHTML = pastOrders.length ? pastOrders.map(order => `
    <div class="order-card">
      <div>
        <h3>${order.id}</h3>
        <p class="meta">${order.date} · ${order.paymentMethod}</p>
        <p>${order.items}</p>
        <button class="btn secondary" data-return-order="${order.id}">Request Return</button>
      </div>
      <strong>${order.total}</strong>
    </div>
  `).join("") : `<div class="empty-state">No past orders yet. Completed checkout orders will appear here.</div>`;
}

function renderAccount(){
  const status = $("#accountStatus");
  if(status){
    status.innerHTML = `
      <div><strong>Signed in as:</strong> ${signedInEmail || "work account"}${signedInOrganization ? " · " + signedInOrganization : ""}</div>
      <button class="btn secondary" id="signOutBtn">Sign Out</button>
    `;
  }
  $("#activePlans").textContent=cart.length ? cart.map(i=>i.name).join(", ") : "No active plans yet.";
  renderInvoiceAddresses();
  renderPastOrders();
  const savedGrid = $("#savedProductsGrid");
  if(!savedGrid) return;
  const saved = products.filter(p => savedProducts.includes(p.id));
  if(!saved.length){
    savedGrid.innerHTML = `<div class="empty-state">No saved products yet. Go to Solutions and click the heart icon on a product you want to save.</div>`;
    return;
  }
  savedGrid.innerHTML = saved.map(p => `
    <article class="product-card">
      <div class="product-img">
        ${productImageTag(p)}
        <span class="badge">${p.tier}</span>
        <button class="heart saved" data-heart="${p.id}" aria-label="Unsave ${p.name}">♥</button>
      </div>
      <div class="product-body">
        <p class="meta">${p.specialty} · ${p.deployment.join(", ")}</p>
        <h3>${p.name}</h3>
        <p class="rating">★★★★☆ ${p.rating} / 5</p>
        <p class="price">${money(p.price)}</p>
        <div class="product-actions">
          <button class="btn secondary" data-detail="${p.id}">View details</button>
          <button class="btn primary" data-add="${p.id}">Add to Cart</button>
        </div>
      </div>
    </article>
  `).join("");
}

function refreshSavedInvoiceSelect(){
  const select = document.getElementById("savedInvoiceSelect");
  if(!select) return;

  const selectedType = document.querySelector('input[name="invoiceType"]:checked')?.value || "";
  const filtered = savedInvoiceAddresses
    .map((addr, index) => ({...addr, originalIndex:index}))
    .filter(addr => !selectedType || addr.type === selectedType);

  select.innerHTML = `<option value="">Choose saved invoicing information or enter new details</option>` +
    filtered.map(addr => `<option value="${addr.originalIndex}">${addr.type}: ${addr.name} — ${addr.country}</option>`).join("");
}

function setupBillingControls(){
  refreshSavedInvoiceSelect();

  const details = document.getElementById("billingDetails");
  if(details && !document.querySelector('input[name="invoiceType"]:checked')){
    details.classList.add("hidden-billing-fields");
  }

  document.querySelectorAll('input[name="invoiceType"]').forEach(radio=>{
    radio.onchange = () => {
      const details = document.getElementById("billingDetails");
      if(details) details.classList.remove("hidden-billing-fields");

      const form = document.getElementById("checkoutForm");
      if(form){
        ["company","cui","country","billingAddress","billing"].forEach(name => {
          if(form.elements[name]) form.elements[name].value = "";
        });
      }

      const err = document.getElementById("invoiceTypeError");
      if(err) err.textContent = "";
      refreshSavedInvoiceSelect();
    };
  });

  const select = document.getElementById("savedInvoiceSelect");
  if(select){
    select.onchange = e => {
      const addr = savedInvoiceAddresses[Number(e.target.value)];
      const form = document.getElementById("checkoutForm");
      if(!addr || !form) return;
      form.elements.company.value = addr.name;
      form.elements.cui.value = addr.cui;
      form.elements.country.value = addr.country;
      form.elements.billingAddress.value = addr.address;
      form.elements.billing.value = addr.contact;
    };
  }
}

function validateBillingAndGo(){
  const invoiceType = document.querySelector('input[name="invoiceType"]:checked');
  const invoiceTypeError = document.getElementById("invoiceTypeError");
  const billingInputs = [...document.querySelectorAll("#billingDetails input")];
  let ok = true;
  if(!invoiceType){
    invoiceTypeError.textContent = "Please choose whether the invoice is for a business or a private person.";
    ok = false;
  }else invoiceTypeError.textContent = "";
  billingInputs.forEach(input => {
    const msg = input.parentElement.nextElementSibling;
    if(!input.checkValidity() || !input.value.trim()){
      input.classList.add("invalid");
      input.classList.remove("valid");
      if(msg) msg.textContent = input.type === "email" ? "Please enter a valid work email." : "This field is required.";
      ok = false;
    }else{
      input.classList.remove("invalid");
      input.classList.add("valid");
      if(msg) msg.textContent = "";
    }
  });
  if(ok){
    toast("Billing information completed. Continue with payment.","success");
    showPage("payment");
  }else{
    toast("Please complete the billing information.","error");
  }
}

function setupPaymentControls(){}

function completeOrder(){
  const form = document.getElementById("paymentForm");
  const selected = form?.querySelector('input[name="paymentMethod"]:checked');
  const error = document.getElementById("paymentError");
  if(!selected){
    if(error) error.textContent = "Please choose a payment method.";
    toast("Please choose a payment method.","error");
    return;
  }
  if(error) error.textContent = "";
  const sub = cart.reduce((s,i)=>s+i.price*i.qty,0);
  const disc = promoApplied ? Math.round(sub*.1) : 0;
  const total = "€"+(sub-disc).toLocaleString()+"/mo";
  pastOrders.unshift({
    id:"CLN-" + new Date().getFullYear() + "-" + String(Math.floor(Math.random()*9000)+1000),
    date:new Date().toLocaleDateString(),
    paymentMethod:selected.value,
    items:cart.length ? cart.map(i=>`${i.qty}× ${i.name}`).join(", ") : "No products listed",
    total
  });
  toast("Payment method selected. Order confirmed.","success");
  showPage("confirmation");
}

document.addEventListener("click", e => {
  const target = e.target;

  const pageEl = target.closest("[data-page]");
  if(pageEl){ e.preventDefault(); showPage(pageEl.dataset.page); return; }

  if(target.closest("#cartBtn")){ showPage("cart"); return; }
  if(target.closest("[data-detail]")){ openPDP(target.closest("[data-detail]").dataset.detail); return; }
  if(target.closest("[data-add]")){ addToCart(target.closest("[data-add]").dataset.add); return; }

  if(target.closest("#pdpQtyInc")){ const i=$("#pdpQty"); i.value=Math.max(1,parseInt(i.value||"1",10)+1); return; }
  if(target.closest("#pdpQtyDec")){ const i=$("#pdpQty"); i.value=Math.max(1,parseInt(i.value||"1",10)-1); return; }
  if(target.closest("#pdpAdd")){ addToCart(currentProduct.id, Math.max(1, parseInt($("#pdpQty")?.value || "1", 10))); return; }
  if(target.closest("#buyNow")){ addToCart(currentProduct.id, Math.max(1, parseInt($("#pdpQty")?.value || "1", 10))); showPage("checkout"); return; }

  if(target.closest("[data-inc]")){ const id=target.closest("[data-inc]").dataset.inc; const item=cart.find(i=>i.id==id); if(item) item.qty++; updateCartCount(); renderCart(); return; }
  if(target.closest("[data-dec]")){ const id=target.closest("[data-dec]").dataset.dec; const item=cart.find(i=>i.id==id); if(item) item.qty=Math.max(1,item.qty-1); updateCartCount(); renderCart(); return; }
  if(target.closest("[data-remove]")){ const id=target.closest("[data-remove]").dataset.remove; cart=cart.filter(i=>i.id!=id); updateCartCount(); renderCart(); toast("Item removed"); return; }

  if(target.closest("[data-heart]")){
    const id=Number(target.closest("[data-heart]").dataset.heart);
    savedProducts = savedProducts.includes(id) ? savedProducts.filter(x=>x!==id) : [...savedProducts,id];
    toast(savedProducts.includes(id) ? "Saved to account" : "Removed from saved products","success");
    renderProducts(filteredProducts);
    if($("#account")?.classList.contains("active")) renderAccount();
    return;
  }

  if(target.closest("#resetFilters")){ ["#filterSpecialty","#filterTier","#filterDeploy"].forEach(s=>{ if($(s)) $(s).value="all"; }); if($("#sortProducts")) $("#sortProducts").value="relevance"; applyFilters(); return; }
  if(target.closest("#prevPage")){ currentPage=Math.max(1,currentPage-1); renderProducts(filteredProducts); return; }
  if(target.closest("#nextPage")){ currentPage++; renderProducts(filteredProducts); return; }
  if(target.closest("[data-filter-specialty]")){ showPage("products"); $("#filterSpecialty").value=target.closest("[data-filter-specialty]").dataset.filterSpecialty; applyFilters(); return; }
  if(target.closest(".tab")){ renderTab(target.closest(".tab").dataset.tab); return; }
  if(target.closest("#applyPromo")){ promoApplied=$("#promoInput").value.trim().toUpperCase()==="CLINOVA10"; toast(promoApplied?"Promo applied":"Use code CLINOVA10",promoApplied?"success":"error"); renderCart(); return; }
  if(target.closest("#demoToast")){ toast("Demo request saved. A specialist would contact you.","success"); return; }

  if(target.closest("#goToPayment")){ e.preventDefault(); validateBillingAndGo(); return; }
  if(target.closest("#paymentForm button[type='submit']")){ e.preventDefault(); completeOrder(); return; }

  if(target.closest("#savePreferencesBtn")){ toast("Preferences saved.","success"); return; }
  if(target.closest("#deleteAccountBtn")){ showPage("deleteAccountConfirm"); return; }
  if(target.closest("#confirmDeleteAccountBtn")){ isSignedIn=false; signedInEmail=""; signedInOrganization=""; savedProducts=[]; cart=[]; updateCartCount(); updateAuthButtons(); toast("Account deleted. You have been logged out."); showPage("home"); return; }
  if(target.closest("#signOutBtn")){ isSignedIn=false; signedInEmail=""; signedInOrganization=""; updateAuthButtons(); toast("Signed out."); showPage("home"); return; }
  if(target.closest("[data-remove-invoice]")){ savedInvoiceAddresses.splice(Number(target.closest("[data-remove-invoice]").dataset.removeInvoice),1); renderInvoiceAddresses(); refreshSavedInvoiceSelect(); toast("Invoicing information removed."); return; }
  if(target.closest("[data-return-order]")){ const input=$("#returnOrderId"); if(input) input.value=target.closest("[data-return-order]").dataset.returnOrder; showPage("return"); return; }
});

function setupForms(){
  ["#filterSpecialty","#filterTier","#filterDeploy","#sortProducts"].forEach(s=>{ const el=$(s); if(el) el.onchange=applyFilters; });

  const searchInput=$("#searchInput");
  const searchBox=$("#searchSuggestions");
  if(searchInput && searchBox){
    searchInput.oninput = e => {
      const q=e.target.value.toLowerCase();
      if(q.length<2){ searchBox.classList.add("hidden"); return; }
      const found=products.filter(p=>(p.name+p.specialty+p.use).toLowerCase().includes(q)).slice(0,5);
      searchBox.innerHTML=found.length ? found.map(p=>`<button data-search-id="${p.id}">${p.name}<br><small>${p.specialty} · ${money(p.price)}</small></button>`).join("") : `<button data-page="products">No exact match — view all solutions</button>`;
      searchBox.classList.remove("hidden");
    };
    searchBox.onclick = e => {
      const btn=e.target.closest("button"); if(!btn) return;
      if(btn.dataset.searchId) openPDP(btn.dataset.searchId); else showPage("products");
      searchBox.classList.add("hidden");
    };
  }

  const signinForm=$("#signinForm");
  if(signinForm){
    signinForm.onsubmit=e=>{
      e.preventDefault();
      const email=signinForm.elements.signinEmail.value.trim();
      const pass=signinForm.elements.signinPassword.value.trim();
      if(!email.includes("@") || pass.length<4){ toast("Please complete the sign-in fields.","error"); return; }
      isSignedIn=true; signedInEmail=email; toast("Signed in successfully.","success"); showPage("account");
    };
  }

  const signupForm=$("#signupForm");
  if(signupForm){
    signupForm.onsubmit=e=>{
      e.preventDefault();
      const email=signupForm.elements.signupEmail.value.trim();
      const pass=signupForm.elements.signupPassword.value;
      const confirm=signupForm.elements.signupConfirm.value;
      const org=signupForm.elements.signupOrg.value.trim();
      if(!email.includes("@") || pass.length<4 || pass!==confirm || !org){ toast("Please complete the sign-up fields correctly.","error"); return; }
      isSignedIn=true; signedInEmail=email; signedInOrganization=org; toast("Account created successfully.","success"); showPage("account");
    };
  }

  const invoiceForm=$("#invoiceAddressForm");
  if(invoiceForm){
    invoiceForm.onsubmit=e=>{
      e.preventDefault();
      const f=invoiceForm.elements;
      if(!f.type.value || !f.name.value || !f.cui.value || !f.country.value || !f.address.value || !f.contact.value){ toast("Please complete all invoicing fields.","error"); return; }
      savedInvoiceAddresses.push({type:f.type.value,name:f.name.value,cui:f.cui.value,country:f.country.value,address:f.address.value,contact:f.contact.value});
      invoiceForm.reset(); renderInvoiceAddresses(); refreshSavedInvoiceSelect(); toast("Invoicing information saved.","success");
    };
  }

  const contactForm=$("#contactForm");
  if(contactForm){
    contactForm.onsubmit=e=>{ e.preventDefault(); toast("Message sent. ClinovaAI would contact you soon.","success"); contactForm.reset(); };
  }

  const changePasswordForm=$("#changePasswordForm");
  if(changePasswordForm){
    changePasswordForm.onsubmit=e=>{
      e.preventDefault();
      const f=changePasswordForm.elements;
      if(!f.currentPassword.value || !f.newPassword.value || f.newPassword.value!==f.confirmNewPassword.value){ toast("Please correct the password fields.","error"); return; }
      changePasswordForm.reset(); showPage("passwordChanged");
    };
  }

  const returnForm=$("#returnForm");
  if(returnForm){
    returnForm.onsubmit=e=>{ e.preventDefault(); toast("Return request submitted successfully.","success"); returnForm.reset(); showPage("account"); };
  }

  setupBillingControls();
}

renderProducts();
updateCartCount();
setupForms();
updateAuthButtons();


/* Hide CUI field for private-person invoicing */
function updateCuiVisibility(){
  const selectedType = document.querySelector('input[name="invoiceType"]:checked')?.value;
  const cuiGroup = document.getElementById("cuiFieldGroup");
  const cuiInput = document.querySelector('input[name="cui"]');
  if(!cuiGroup || !cuiInput) return;

  if(selectedType === "Private Person"){
    cuiGroup.style.display = "none";
    cuiInput.required = false;
    cuiInput.value = "";
    cuiInput.classList.remove("invalid", "valid");
    const msg = cuiGroup.querySelector(".error-msg");
    if(msg) msg.textContent = "";
  }else{
    cuiGroup.style.display = "block";
    cuiInput.required = true;
  }
}

document.querySelectorAll('input[name="invoiceType"]').forEach(radio => {
  radio.addEventListener("change", updateCuiVisibility);
});

updateCuiVisibility();
