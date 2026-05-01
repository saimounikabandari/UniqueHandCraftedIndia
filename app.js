// ═══════════════════════════════════════════════════════════
//  LOOPY & LOVELY — App Logic
//  You generally don't need to edit this file.
//  To update products/info → edit products.js instead!
// ═══════════════════════════════════════════════════════════

// ── Category display config ──────────────────────────────
// Maps category IDs → display name + emoji
const CATEGORY_META = {
  "keychain":     { label: "Keychains",       emoji: "🔑" },
  "tote-bag":     { label: "Tote Bags",        emoji: "👜" },
  "phone-cover":  { label: "Phone Covers",     emoji: "📱" },
  "earbuds-case": { label: "Earbuds Cases",    emoji: "🎧" },
  "hairband":     { label: "Hairbands",        emoji: "🎀" },
  "clip":         { label: "Hair Clips",       emoji: "✨" },
};

// ── SPA Routing ──────────────────────────────────────────
let currentPage = "home";

function showPage(name, productId = null) {
  // Hide all pages
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));

  // Show target page
  const target = document.getElementById("page-" + name);
  if (target) {
    target.classList.add("active");
    currentPage = name;
  }

  // Update nav active state
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.page === name);
  });

  // Scroll to top
  window.scrollTo({ top: 0, behavior: "smooth" });

  // Load product detail if needed
  if (name === "product" && productId !== null) {
    renderProductDetail(productId);
  }

  // Close mobile menu
  document.getElementById("navLinks").classList.remove("open");
}

// ── Mobile hamburger ──────────────────────────────────────
document.getElementById("hamburger").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

// ── Format price ─────────────────────────────────────────
function formatPrice(p) {
  return "$" + p.toFixed(2);
}

// ── Build a product card ──────────────────────────────────
function buildProductCard(product) {
  const tags = (product.tags || []).map(t =>
    `<span class="product-card-tag tag-${t}">${t === "bestseller" ? "⭐ Bestseller" : "🌟 New"}</span>`
  ).join("");

  const card = document.createElement("div");
  card.className = "product-card";
  card.setAttribute("role", "button");
  card.setAttribute("tabindex", "0");
  card.setAttribute("aria-label", product.name);
  card.innerHTML = `
    <img class="product-card-img" src="${product.image}" alt="${product.name}" loading="lazy"
         onerror="this.style.background='var(--pink-light)'; this.src='';" />
    <div class="product-card-body">
      ${tags}
      <h3>${product.name}</h3>
      <p class="price">${formatPrice(product.price)}</p>
    </div>
  `;

  card.addEventListener("click", () => showPage("product", product.id));
  card.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") showPage("product", product.id);
  });
  return card;
}

// ── Render: Home → Bestsellers ────────────────────────────
function renderBestsellers() {
  const grid = document.getElementById("bestsellersGrid");
  const bestsellers = PRODUCTS.filter(p => (p.tags || []).includes("bestseller"));
  // Show up to 4 bestsellers on home page
  bestsellers.slice(0, 4).forEach(p => grid.appendChild(buildProductCard(p)));
}

// ── Render: Home → Categories ─────────────────────────────
function renderCategories() {
  const grid = document.getElementById("categoryGrid");
  const usedCategories = [...new Set(PRODUCTS.map(p => p.category))];

  usedCategories.forEach(cat => {
    const meta = CATEGORY_META[cat] || { label: cat, emoji: "🧶" };
    const count = PRODUCTS.filter(p => p.category === cat).length;
    const card = document.createElement("div");
    card.className = "category-card";
    card.innerHTML = `
      <div class="cat-emoji">${meta.emoji}</div>
      <h3>${meta.label}</h3>
      <p style="font-size:0.78rem; color:var(--text-xlight)">${count} item${count !== 1 ? "s" : ""}</p>
    `;
    card.addEventListener("click", () => {
      showPage("shop");
      // Apply filter after rendering shop
      setTimeout(() => applyFilter(cat), 50);
    });
    grid.appendChild(card);
  });
}

// ── Render: Shop grid ────────────────────────────────────
function renderShop() {
  const grid = document.getElementById("shopGrid");
  grid.innerHTML = "";
  PRODUCTS.forEach(p => grid.appendChild(buildProductCard(p)));
}

// ── Render: Filter buttons ───────────────────────────────
function renderFilters() {
  const bar = document.getElementById("filterBar");
  const usedCategories = [...new Set(PRODUCTS.map(p => p.category))];

  usedCategories.forEach(cat => {
    const meta = CATEGORY_META[cat] || { label: cat, emoji: "🧶" };
    const btn = document.createElement("button");
    btn.className = "filter-btn";
    btn.dataset.filter = cat;
    btn.textContent = `${meta.emoji} ${meta.label}`;
    btn.addEventListener("click", () => applyFilter(cat));
    bar.appendChild(btn);
  });

  // "All" button already in HTML — wire it up
  bar.querySelector("[data-filter='all']").addEventListener("click", () => applyFilter("all"));
}

// ── Apply category filter ─────────────────────────────────
function applyFilter(filterValue) {
  // Update button states
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filter === filterValue);
  });

  // Re-render shop grid
  const grid = document.getElementById("shopGrid");
  grid.innerHTML = "";
  const filtered = filterValue === "all"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === filterValue);
  filtered.forEach(p => grid.appendChild(buildProductCard(p)));
}

// ── Render: Product detail ───────────────────────────────
function renderProductDetail(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  const container = document.getElementById("productDetail");

  if (!product) {
    container.innerHTML = "<p>Product not found.</p>";
    return;
  }

  const catMeta = CATEGORY_META[product.category] || { label: product.category, emoji: "🧶" };
  const tags = (product.tags || []).map(t =>
    `<span class="product-card-tag tag-${t}">${t === "bestseller" ? "⭐ Bestseller" : "🌟 New"}</span>`
  ).join(" ");

  // Build WhatsApp / Instagram / email order message
  const msg = encodeURIComponent(`${SHOP_INFO.orderMessage}${product.name} (${formatPrice(product.price)})`);
  const whatsappUrl = SHOP_INFO.whatsapp ? `${SHOP_INFO.whatsapp}?text=${msg}` : null;
  const emailUrl   = SHOP_INFO.email     ? `mailto:${SHOP_INFO.email}?subject=Order: ${encodeURIComponent(product.name)}&body=${msg}` : null;
  const igUrl      = SHOP_INFO.instagram || null;

  const contactBtns = [
    whatsappUrl ? `<a href="${whatsappUrl}" target="_blank" class="btn btn-primary">💬 Order via WhatsApp</a>` : "",
    igUrl       ? `<a href="${igUrl}"       target="_blank" class="btn btn-ghost">📸 Message on Instagram</a>` : "",
    emailUrl    ? `<a href="${emailUrl}"    class="btn btn-ghost">📧 Send an Email</a>` : "",
  ].filter(Boolean).join("\n");

  container.innerHTML = `
    <div class="detail-img-wrap">
      <img class="detail-img" src="${product.image}" alt="${product.name}"
           onerror="this.style.background='var(--pink-light)'; this.src='';" />
    </div>
    <div class="detail-info">
      <p style="font-size:0.85rem; color:var(--text-xlight); margin-bottom:0.25rem">
        ${catMeta.emoji} ${catMeta.label}
      </p>
      <h1>${product.name}</h1>
      ${tags}
      <p class="detail-price">${formatPrice(product.price)}</p>
      <p class="detail-desc">${product.description}</p>
      <div class="detail-actions">
        ${contactBtns}
      </div>
      <p class="detail-note">All items are handmade to order 🧶 Custom colors welcome — just ask!</p>
    </div>
  `;
}

// ── Render: Contact page options ─────────────────────────
function renderContactOptions() {
  const container = document.getElementById("contactOptions");
  const options = [
    SHOP_INFO.whatsapp  && { icon: "💬", label: "WhatsApp",  sub: "Quick replies!",       href: SHOP_INFO.whatsapp },
    SHOP_INFO.instagram && { icon: "📸", label: "Instagram", sub: "DM for orders & questions", href: SHOP_INFO.instagram },
    SHOP_INFO.facebook  && { icon: "📘", label: "Facebook",  sub: "Message us anytime",   href: SHOP_INFO.facebook },
    SHOP_INFO.email     && { icon: "📧", label: "Email",     sub: SHOP_INFO.email,         href: `mailto:${SHOP_INFO.email}` },
  ].filter(Boolean);

  options.forEach(opt => {
    const a = document.createElement("a");
    a.href = opt.href;
    a.target = "_blank";
    a.className = "contact-card";
    a.innerHTML = `
      <div class="contact-card-icon">${opt.icon}</div>
      <div>
        <h4>${opt.label}</h4>
        <p>${opt.sub}</p>
      </div>
    `;
    container.appendChild(a);
  });
}

// ── Contact form → email ─────────────────────────────────
function sendContactMessage() {
  const name = document.getElementById("contactName").value.trim();
  const msg  = document.getElementById("contactMsg").value.trim();

  if (!msg) {
    alert("Please tell me what you'd like to order or ask! 🌸");
    return;
  }

  const body = `Hi! My name is ${name || "a customer"}.\n\n${msg}`;
  const mailto = `mailto:${SHOP_INFO.email}?subject=${encodeURIComponent("Order/Enquiry from " + (name || "your website"))}&body=${encodeURIComponent(body)}`;
  window.location.href = mailto;
}

// ── Init everything ───────────────────────────────────────
function init() {
  // Update shop name in logo
  document.querySelectorAll(".logo-text").forEach(el => {
    // Logo is already set in HTML — no dynamic update needed
  });

  renderCategories();
  renderBestsellers();
  renderShop();
  renderFilters();
  renderContactOptions();

  // Start on home page
  showPage("home");
}

init();
