/* ============================================
   SELLSY — APP LOGIC
   ============================================ */

// ============ DATA ============
const PRODUCTS = [
  { id:1, name:"Vintage Leather Jacket", price:189, originalPrice:240, category:"fashion", store:"RetroVault", storeId:1, rating:4.8, reviews:234, image:"https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop", badge:"hot", desc:"Buttery soft genuine leather jacket from the 80s. Worn once, perfect condition. A true vintage gem that never goes out of style.", sizes:["XS","S","M","L","XL"], tags:["Vintage","Leather","Fashion"] },
  { id:2, name:"Minimal Desk Lamp", price:64, category:"home", store:"ModernNest", storeId:2, rating:4.6, reviews:89, image:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop", badge:"new", desc:"Architectural desk lamp with warm LED. Adjustable arm, USB-C charging port built in. The desk upgrade you didn't know you needed.", colors:["Black","White","Gold"] },
  { id:3, name:"Glow Serum Bundle", price:49, originalPrice:79, category:"beauty", store:"GlowLab", storeId:3, rating:4.9, reviews:567, image:"https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&h=400&fit=crop", badge:"sale", desc:"3-piece vitamin C brightening set. Serum + toner + moisturizer. Clean ingredients, dermatologist tested. Your skin will thank you.", tags:["Skincare","Clean Beauty"] },
  { id:4, name:"Wireless Earbuds Pro", price:129, category:"tech", store:"SoundWave", storeId:4, rating:4.7, reviews:1203, image:"https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop", badge:"hot", desc:"36hr battery life, active noise cancellation, IP67 waterproof. Compete with the big brands at half the price.", colors:["Black","White","Blue"] },
  { id:5, name:"Abstract Print #7", price:89, category:"art", store:"ArtHouse", storeId:5, rating:4.5, reviews:42, image:"https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=400&fit=crop", badge:"new", desc:"Limited edition giclée print on 300gsm fine art paper. Signed and numbered. Only 50 copies worldwide.", sizes:["A4","A3","A2"] },
  { id:6, name:"Premium Sneakers", price:155, originalPrice:200, category:"fashion", store:"KickFlip", storeId:6, rating:4.8, reviews:891, image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop", badge:"hot", desc:"Deadstock Nike SB Dunk Low in perfect condition. Size US 10. Original box included. Rare colorway, never wore these.", sizes:["US 8","US 9","US 10","US 11"] },
  { id:7, name:"Macrame Wall Hanging", price:72, category:"home", store:"BohoMade", storeId:7, rating:4.6, reviews:156, image:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop", badge:null, desc:"Handwoven natural cotton macrame. 90cm wide × 120cm long. Each piece is unique. Ships flat, instructions included." },
  { id:8, name:"Mechanical Keyboard", price:219, category:"tech", store:"DeskSetup", storeId:8, rating:4.9, reviews:445, image:"https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop", badge:"hot", desc:"75% layout, hot-swap switches, RGB backlight. Pre-lubed Gateron browns. The endgame keyboard that doesn't cost an arm.", colors:["Black","White","Pink"] },
  { id:9, name:"Handmade Ramen Kit", price:38, category:"food", store:"UmamiBox", storeId:9, rating:4.7, reviews:328, image:"https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400&h=400&fit=crop", badge:"new", desc:"Everything you need for authentic tonkotsu ramen. Includes fresh noodles, tare, aromatic oil, and all toppings. Serves 2." },
  { id:10, name:"Yoga Mat Premium", price:85, category:"sports", store:"ZenGear", storeId:10, rating:4.8, reviews:267, image:"https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=400&h=400&fit=crop", badge:null, desc:"6mm natural rubber with alignment lines. Non-slip, eco-certified, machine washable. The last yoga mat you'll ever need." },
  { id:11, name:"Polaroid Camera Set", price:99, category:"tech", store:"FilmLife", storeId:11, rating:4.5, reviews:183, image:"https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop", badge:"new", desc:"Now with film pack included. 10 exposures, color filters, selfie mirror. Ready to shoot out of the box." },
  { id:12, name:"Silk Scrunchie Set", price:24, category:"fashion", store:"SoftGirl", storeId:12, rating:4.9, reviews:1402, image:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop", badge:"hot", desc:"Set of 5 in premium mulberry silk. Reduces hair breakage and frizz. Hair care that's also an accessory." }
];

const STORES = [
  { id:1, name:"RetroVault", handle:"@retrovault", desc:"Curated vintage finds from the 70s–90s. Fashion that tells a story.", avatar:"RV", color:"#FF6B6B", bannerGrad:"linear-gradient(135deg,#FF6B6B,#FF8E53)", followers:"8.2K", products:47, rating:"4.8", tags:["Vintage","Fashion","Streetwear"] },
  { id:2, name:"ModernNest", handle:"@modernnest", desc:"Minimalist home goods and designer objects for the modern dweller.", avatar:"MN", color:"#4ECDC4", bannerGrad:"linear-gradient(135deg,#4ECDC4,#44A8B3)", followers:"5.4K", products:31, rating:"4.7", tags:["Home","Design","Minimal"] },
  { id:3, name:"GlowLab", handle:"@glowlab", desc:"Clean beauty, honest ingredients, real results. Skin first.", avatar:"GL", color:"#FF6EB4", bannerGrad:"linear-gradient(135deg,#FF6EB4,#FFB347)", followers:"22K", products:18, rating:"4.9", tags:["Beauty","Skincare","Clean"] },
  { id:4, name:"SoundWave", handle:"@soundwave", desc:"Audiophile gear without the audiophile price tag.", avatar:"SW", color:"#6C63FF", bannerGrad:"linear-gradient(135deg,#6C63FF,#3F3D56)", followers:"11K", products:24, rating:"4.7", tags:["Tech","Audio","Gear"] },
  { id:5, name:"ArtHouse", handle:"@arthouse", desc:"Original prints and digital art from emerging creators.", avatar:"AH", color:"#F39C12", bannerGrad:"linear-gradient(135deg,#F39C12,#D35400)", followers:"3.8K", products:62, rating:"4.6", tags:["Art","Prints","Design"] },
  { id:6, name:"KickFlip", handle:"@kickflip", desc:"Deadstock and limited sneakers. Authenticated. Shipped fast.", avatar:"KF", color:"#2ECC71", bannerGrad:"linear-gradient(135deg,#2ECC71,#27AE60)", followers:"18K", products:89, rating:"4.8", tags:["Sneakers","Fashion","Limited"] },
  { id:7, name:"BohoMade", handle:"@bohomade", desc:"Handcrafted macrame, textiles, and slow living goods.", avatar:"BM", color:"#C0A882", bannerGrad:"linear-gradient(135deg,#C0A882,#8B7355)", followers:"6.1K", products:33, rating:"4.6", tags:["Handmade","Home","Boho"] },
  { id:8, name:"DeskSetup", handle:"@desksetup", desc:"Keyboards, peripherals, and desk accessories for the obsessed.", avatar:"DS", color:"#E74C3C", bannerGrad:"linear-gradient(135deg,#E74C3C,#C0392B)", followers:"14K", products:56, rating:"4.9", tags:["Tech","Gaming","Productivity"] },
];

const SAMPLE_ORDERS = [
  { id:"SLY-0091", product:"Vintage Leather Jacket", customer:"Sarah M.", amount:"$189", status:"paid", date:"May 12" },
  { id:"SLY-0090", product:"Glow Serum Bundle", customer:"James T.", amount:"$49", status:"paid", date:"May 12" },
  { id:"SLY-0089", product:"Wireless Earbuds Pro", customer:"Aisha K.", amount:"$129", status:"pending", date:"May 11" },
  { id:"SLY-0088", product:"Abstract Print #7", customer:"Marcus R.", amount:"$89", status:"paid", date:"May 11" },
  { id:"SLY-0087", product:"Premium Sneakers", customer:"Leo W.", amount:"$155", status:"paid", date:"May 10" },
];

// ============ STATE ============
let cart = [];
let currentProduct = null;
let currentQty = 1;
let currentPage = 'home';
let exploreCategory = 'all';
let billingYearly = false;
let mySellerProducts = [...PRODUCTS.slice(0,4)];

// ============ INIT ============
document.addEventListener('DOMContentLoaded', () => {
  renderHomeProducts();
  renderHomeStores();
  renderExploreProducts(PRODUCTS);
  renderAllStores();
  renderMyProducts();
  renderOrders();
  renderRecentOrders();
  renderAnalytics();
  renderTopProducts();
  initScrollEffects();
});

function initScrollEffects() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.style.background = window.scrollY > 40
      ? 'rgba(10,10,15,0.95)'
      : 'rgba(10,10,15,0.8)';
  });
}

// ============ PAGES ============
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById(`page-${page}`);
  if (el) {
    el.classList.add('active');
    currentPage = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (page === 'checkout') renderCheckout();
  }
}

// ============ PRODUCT RENDERING ============
function createProductCard(product) {
  const badgeHTML = product.badge
    ? `<div class="product-card-badge ${product.badge}">${product.badge === 'hot' ? '🔥 Hot' : product.badge === 'new' ? '✨ New' : '🏷️ Sale'}</div>`
    : '';
  const originalHTML = product.originalPrice
    ? `<span class="product-card-price-original">$${product.originalPrice}</span>` : '';
  return `
    <div class="product-card" onclick="openProduct(${product.id})">
      <div class="product-card-img-wrap">
        <img class="product-card-img" src="${product.image}" alt="${product.name}" loading="lazy">
        ${badgeHTML}
        <button class="product-card-wishlist" onclick="event.stopPropagation();wishlist(${product.id})">♡</button>
      </div>
      <div class="product-card-body">
        <div class="product-card-store">${product.store}</div>
        <div class="product-card-name">${product.name}</div>
        <div class="product-card-rating">★★★★★ <span>${product.rating} (${product.reviews})</span></div>
        <div class="product-card-footer">
          <div>
            <div class="product-card-price">$${product.price}</div>
            ${originalHTML}
          </div>
          <button class="add-to-cart-btn" onclick="event.stopPropagation();quickAddToCart(${product.id})">+</button>
        </div>
      </div>
    </div>
  `;
}

function renderHomeProducts() {
  const el = document.getElementById('home-products');
  if (!el) return;
  const featured = PRODUCTS.filter(p => p.badge).slice(0, 8);
  el.innerHTML = featured.map(createProductCard).join('');
}

function renderExploreProducts(products) {
  const el = document.getElementById('explore-products');
  if (!el) return;
  const count = document.getElementById('results-count');
  if (count) count.textContent = `Showing ${products.length} products`;
  el.innerHTML = products.length
    ? products.map(createProductCard).join('')
    : '<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text-muted)">No products found 😢</div>';
}

function filterExplore(cat, el) {
  exploreCategory = cat;
  document.querySelectorAll('#page-explore .cat-pill').forEach(p => p.classList.remove('active'));
  if (el) el.classList.add('active');
  applyFilters();
}

function handleSearch(val) {
  applyFilters();
}

function applyFilters() {
  const search = (document.getElementById('search-input')?.value || '').toLowerCase();
  const minP = parseFloat(document.getElementById('price-min')?.value) || 0;
  const maxP = parseFloat(document.getElementById('price-max')?.value) || Infinity;
  const minRating = parseFloat(document.querySelector('input[name="rating"]:checked')?.value) || 0;
  const sort = document.getElementById('sort-select')?.value || 'trending';

  let filtered = PRODUCTS.filter(p => {
    if (exploreCategory !== 'all' && p.category !== exploreCategory) return false;
    if (search && !p.name.toLowerCase().includes(search) && !p.store.toLowerCase().includes(search)) return false;
    if (p.price < minP || p.price > maxP) return false;
    if (p.rating < minRating) return false;
    return true;
  });

  if (sort === 'price-low') filtered.sort((a,b) => a.price - b.price);
  else if (sort === 'price-high') filtered.sort((a,b) => b.price - a.price);
  else if (sort === 'rating') filtered.sort((a,b) => b.rating - a.rating);
  else if (sort === 'newest') filtered = [...filtered].reverse();

  renderExploreProducts(filtered);
}

function clearFilters() {
  document.getElementById('price-min').value = '';
  document.getElementById('price-max').value = '';
  document.getElementById('search-input').value = '';
  document.querySelector('input[name="rating"]').checked = true;
  document.getElementById('sort-select').value = 'trending';
  exploreCategory = 'all';
  document.querySelectorAll('#page-explore .cat-pill').forEach((p,i) => {
    if (i === 0) p.classList.add('active');
    else p.classList.remove('active');
  });
  renderExploreProducts(PRODUCTS);
}

function filterCategory(cat) {
  showPage('explore');
  exploreCategory = cat;
  applyFilters();
}

function toggleFilters() {
  const panel = document.getElementById('filters-panel');
  panel?.classList.toggle('open');
}

function setView(type, btn) {
  const grid = document.getElementById('explore-products');
  document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  if (type === 'list') {
    grid.style.gridTemplateColumns = '1fr';
  } else {
    grid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(240px, 1fr))';
  }
}

// ============ PRODUCT DETAIL ============
function openProduct(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  currentProduct = p;
  currentQty = 1;

  document.getElementById('product-main-img').innerHTML = `<img src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover">`;
  document.getElementById('product-detail-name').textContent = p.name;
  document.getElementById('product-detail-price').textContent = `$${p.price}`;
  document.getElementById('product-detail-desc').textContent = p.desc;
  document.getElementById('qty-display').textContent = 1;

  const og = document.getElementById('product-original-price');
  og.textContent = p.originalPrice ? `$${p.originalPrice}` : '';

  const badges = document.getElementById('product-badges');
  badges.innerHTML = (p.badge === 'hot' ? '<span class="product-badge hot">🔥 Trending</span>' : '') +
    (p.badge === 'new' ? '<span class="product-badge new">✨ New Arrival</span>' : '');

  const rating = document.getElementById('product-rating-row');
  rating.innerHTML = `★★★★★ <span>${p.rating} · ${p.reviews} reviews</span>`;

  const thumbs = document.getElementById('product-thumbs');
  thumbs.innerHTML = [p.image, p.image, p.image].map((img, i) =>
    `<div class="product-thumb ${i===0?'active':''}" onclick="switchThumb(this,'${img}')"><img src="${img}" alt=""></div>`
  ).join('');

  const opts = document.getElementById('product-options');
  let optHTML = '';
  if (p.sizes) optHTML += `<div class="product-options"><h4>Size</h4><div class="option-pills">${p.sizes.map((s,i) => `<div class="option-pill${i===0?' active':''}" onclick="selectOption(this)">${s}</div>`).join('')}</div></div>`;
  if (p.colors) optHTML += `<div class="product-options" style="margin-top:12px"><h4>Color</h4><div class="option-pills">${p.colors.map((c,i) => `<div class="option-pill${i===0?' active':''}" onclick="selectOption(this)">${c}</div>`).join('')}</div></div>`;
  opts.innerHTML = optHTML;

  const store = STORES.find(s => s.id === p.storeId) || STORES[0];
  document.getElementById('product-seller-card').innerHTML = `
    <div class="product-seller-avatar" style="background:${store.color}">${store.avatar}</div>
    <div class="product-seller-info">
      <strong>${store.name}</strong>
      <span>${store.followers} followers · ★ ${store.rating}</span>
    </div>
    <button class="btn-outline" style="margin-left:auto;padding:8px 16px;font-size:0.8rem" onclick="event.stopPropagation();openStore(${store.id})">Visit Store →</button>
  `;

  showPage('product');
}

function switchThumb(el, img) {
  document.querySelectorAll('.product-thumb').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('product-main-img').innerHTML = `<img src="${img}" alt="" style="width:100%;height:100%;object-fit:cover">`;
}

function selectOption(el) {
  el.closest('.option-pills').querySelectorAll('.option-pill').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
}

function changeQty(delta) {
  currentQty = Math.max(1, currentQty + delta);
  document.getElementById('qty-display').textContent = currentQty;
}

function addCurrentToCart() {
  if (!currentProduct) return;
  addToCart(currentProduct, currentQty);
}

// ============ STORES ============
function renderHomeStores() {
  const el = document.getElementById('home-stores');
  if (!el) return;
  el.innerHTML = STORES.slice(0,4).map(createStoreCard).join('');
}

function renderAllStores() {
  const el = document.getElementById('all-stores');
  if (!el) return;
  el.innerHTML = STORES.map(createStoreCard).join('');
}

function createStoreCard(store) {
  return `
    <div class="store-card" onclick="openStore(${store.id})">
      <div class="store-card-banner" style="background:${store.bannerGrad}"></div>
      <div class="store-card-body">
        <div class="store-card-avatar" style="background:${store.color}">${store.avatar}</div>
        <div class="store-card-name">${store.name} <span style="font-size:0.8rem;color:var(--text-muted)">${store.handle}</span></div>
        <div class="store-card-desc">${store.desc}</div>
        <div class="store-card-meta">
          <span><strong>${store.followers}</strong> followers</span>
          <span><strong>${store.products}</strong> products</span>
          <span><strong>★ ${store.rating}</strong></span>
        </div>
      </div>
    </div>
  `;
}

function openStore(id) {
  const store = STORES.find(s => s.id === id);
  if (!store) return;

  document.getElementById('store-banner').style.background = store.bannerGrad;
  document.getElementById('store-avatar-display').style.background = store.color;
  document.getElementById('store-avatar-display').textContent = store.avatar;
  document.getElementById('store-name-display').textContent = store.name;
  document.getElementById('store-desc-display').textContent = store.desc;
  document.getElementById('store-followers-display').textContent = store.followers;
  document.getElementById('store-rating-display').textContent = store.rating;

  const storeProducts = PRODUCTS.filter(p => p.storeId === id);
  document.getElementById('store-products-display').textContent = storeProducts.length || store.products;

  const tags = document.getElementById('store-tags-display');
  tags.innerHTML = store.tags.map(t => `<span class="store-tag">${t}</span>`).join('');

  const productsEl = document.getElementById('store-products-list');
  productsEl.innerHTML = (storeProducts.length ? storeProducts : PRODUCTS.slice(0,4)).map(createProductCard).join('');

  showPage('store');
}

function toggleFollow(btn) {
  const following = btn.textContent.includes('Following');
  btn.textContent = following ? '+ Follow' : '✓ Following';
  btn.style.background = following ? '' : 'rgba(78,205,196,0.1)';
  btn.style.borderColor = following ? '' : 'var(--accent)';
  btn.style.color = following ? '' : 'var(--accent)';
  showToast(following ? 'Unfollowed' : 'Following! 🎉');
}

// ============ CART ============
function toggleCart() {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-overlay');
  drawer.classList.toggle('open');
  overlay.classList.toggle('open');
}

function addToCart(product, qty = 1) {
  const existing = cart.find(i => i.id === product.id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ ...product, qty });
  }
  updateCartUI();
  showToast(`${product.name} added to bag! 🛍️`);
}

function quickAddToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (p) addToCart(p);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateCartUI();
}

function updateCartUI() {
  const total = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  document.getElementById('cart-count').textContent = total;
  document.getElementById('cart-items-count').textContent = `${total} item${total !== 1 ? 's' : ''}`;

  const body = document.getElementById('cart-body');
  const empty = document.getElementById('cart-empty');
  const footer = document.getElementById('cart-footer');

  if (cart.length === 0) {
    empty.style.display = 'flex';
    footer.style.display = 'none';
    body.innerHTML = '';
    body.appendChild(empty);
  } else {
    empty.style.display = 'none';
    footer.style.display = 'block';
    body.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-img"><img src="${item.image}" alt="${item.name}"></div>
        <div class="cart-item-info">
          <strong>${item.name}</strong>
          <span>${item.store}</span>
          <div class="cart-item-bottom">
            <span class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</span>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">✕ Remove</button>
          </div>
          <div style="font-size:0.78rem;color:var(--text-muted);margin-top:4px">Qty: ${item.qty}</div>
        </div>
      </div>
    `).join('');
  }

  document.getElementById('cart-total-price').textContent = `$${totalPrice.toFixed(2)}`;
}

// ============ CHECKOUT ============
function renderCheckout() {
  const items = document.getElementById('checkout-items');
  const sub = document.getElementById('checkout-sub');
  const total = document.getElementById('checkout-total');
  if (!items) return;

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  items.innerHTML = cart.map(item => `
    <div class="checkout-item">
      <div class="checkout-item-img"><img src="${item.image}" alt="${item.name}"></div>
      <div class="checkout-item-info">
        <strong>${item.name}</strong>
        <span>Qty: ${item.qty}</span>
      </div>
      <div class="checkout-item-price">$${(item.price * item.qty).toFixed(2)}</div>
    </div>
  `).join('') || '<p style="color:var(--text-muted);text-align:center;padding:20px">No items in cart</p>';

  if (sub) sub.textContent = `$${subtotal.toFixed(2)}`;
  if (total) total.textContent = `$${(subtotal + 4.99).toFixed(2)}`;
}

function completeOrder() {
  const num = Math.floor(Math.random() * 9000) + 1000;
  document.getElementById('order-number').textContent = num;
  document.getElementById('success-modal').style.display = 'flex';
  cart = [];
  updateCartUI();
}

// ============ PRICING ============
function toggleBilling() {
  billingYearly = !billingYearly;
  const toggle = document.getElementById('billing-toggle');
  toggle.classList.toggle('on');

  document.querySelectorAll('.price-num').forEach(el => {
    const monthly = parseFloat(el.dataset.monthly);
    const yearly = parseFloat(el.dataset.yearly);
    el.textContent = `$${billingYearly ? yearly : monthly}`;
  });
}

// ============ AUTH ============
function switchAuthTab(tab, el) {
  document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('auth-login-form').style.display = tab === 'login' ? 'block' : 'none';
  document.getElementById('auth-signup-form').style.display = tab === 'signup' ? 'block' : 'none';
}

function fakeLogin() {
  showToast('Welcome to Sellsy! 🎉');
  showPage('sell');
}

// ============ DASHBOARD ============
function switchDash(panel, clickedEl) {
  document.querySelectorAll('.dash-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
  const panelEl = document.getElementById(`dash-${panel}`);
  if (panelEl) panelEl.classList.add('active');
  if (clickedEl) clickedEl.classList.add('active');
}

function openAddProduct() {
  switchDash('products', document.querySelectorAll('.sidebar-link')[1]);
  document.getElementById('add-product-modal').style.display = 'flex';
}

function closeAddProduct() {
  document.getElementById('add-product-modal').style.display = 'none';
}

function addNewProduct() {
  const name = document.getElementById('np-name').value;
  const price = document.getElementById('np-price').value;
  const cat = document.getElementById('np-cat').value;
  const desc = document.getElementById('np-desc').value;

  if (!name || !price) {
    showToast('Please fill in name and price ⚠️');
    return;
  }

  const newProduct = {
    id: Date.now(),
    name,
    price: parseFloat(price),
    category: cat.toLowerCase(),
    store: "My Store",
    storeId: 99,
    rating: 5.0,
    reviews: 0,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    badge: "new",
    desc: desc || "Amazing product!"
  };

  mySellerProducts.unshift(newProduct);
  closeAddProduct();
  renderMyProducts();
  showToast('Product listed! 🚀');
}

function renderMyProducts() {
  const el = document.getElementById('my-products-list');
  if (!el) return;
  el.innerHTML = mySellerProducts.map(p => `
    <div class="my-product-row">
      <img class="my-product-img" src="${p.image}" alt="${p.name}">
      <div class="my-product-info">
        <strong>${p.name}</strong>
        <span>${p.category} · ★ ${p.rating} · ${p.reviews} reviews</span>
      </div>
      <div class="my-product-price">$${p.price}</div>
      <div class="my-product-actions">
        <button onclick="showToast('Edit mode coming soon!')">Edit</button>
        <button onclick="showToast('Listing boosted! 🚀')">Boost</button>
        <button onclick="showToast('Product deleted')">Delete</button>
      </div>
    </div>
  `).join('');
}

function renderOrders() {
  const tbody = document.getElementById('orders-tbody');
  if (!tbody) return;
  tbody.innerHTML = SAMPLE_ORDERS.map(o => `
    <tr>
      <td style="font-weight:700;color:var(--accent)">${o.id}</td>
      <td>${o.product}</td>
      <td>${o.customer}</td>
      <td style="font-weight:700">${o.amount}</td>
      <td><span class="order-status ${o.status}">${o.status}</span></td>
      <td style="color:var(--text-muted)">${o.date}</td>
    </tr>
  `).join('');
}

function renderRecentOrders() {
  const el = document.getElementById('recent-orders-list');
  if (!el) return;
  el.innerHTML = SAMPLE_ORDERS.slice(0,4).map(o => `
    <div class="order-row">
      <div class="order-product-img"></div>
      <div class="order-info">
        <strong>${o.product}</strong>
        <span>${o.customer}</span>
      </div>
      <span class="order-amount">${o.amount}</span>
      <span class="order-status ${o.status}">${o.status}</span>
    </div>
  `).join('');
}

function renderAnalytics() {
  const wrap = document.querySelector('.chart-wrap');
  if (!wrap) return;
  const data = [40,65,55,80,72,90,85,110,95,130,120,145];
  const max = Math.max(...data);
  wrap.innerHTML = data.map((v, i) => {
    const pct = (v / max * 100).toFixed(0);
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return `<div style="display:flex;flex-direction:column;align-items:center;flex:1;gap:4px">
      <div class="chart-bar" style="height:${pct}%;min-height:4px"></div>
      <div style="font-size:0.65rem;color:var(--text-muted)">${months[i]}</div>
    </div>`;
  }).join('');
}

function renderTopProducts() {
  const el = document.getElementById('top-products-analytics');
  if (!el) return;
  const top = PRODUCTS.sort((a,b) => b.reviews - a.reviews).slice(0,5);
  el.innerHTML = top.map((p, i) => `
    <div class="top-product-row">
      <div class="top-product-rank">${i+1}</div>
      <div class="top-product-info">
        <div>${p.name}</div>
        <small>${p.reviews} sales</small>
      </div>
      <div class="top-product-rev">$${(p.price * p.reviews * 0.1).toFixed(0)}</div>
    </div>
  `).join('');
}

// ============ STORE BUILDER ============
function applyTheme(primary, accent, bg) {
  document.getElementById('sb-primary').value = primary;
  document.getElementById('sb-accent').value = accent;
  document.getElementById('sb-bg').value = bg;
  showToast('Theme applied! ✨');
}

function selectBanner(el, type) {
  document.querySelectorAll('.banner-opt').forEach(b => b.classList.remove('selected'));
  el.classList.add('selected');
}

function selectLayout(el, type) {
  document.querySelectorAll('.layout-opt').forEach(b => b.classList.remove('selected'));
  el.classList.add('selected');
}

function saveStoreSettings() {
  showToast('Store settings saved! 🎨');
}

function previewStore() {
  openStore(1);
}

// ============ WISHLIST ============
function wishlist(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (p) showToast(`${p.name} saved to wishlist ♡`);
}

// ============ MOBILE MENU ============
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const hamburger = document.getElementById('hamburger');
  menu.classList.toggle('open');
  hamburger.classList.toggle('open');
}

// ============ TOAST ============
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// ============ MISC ============
// Close modals on overlay click
document.addEventListener('click', e => {
  if (e.target.id === 'add-product-modal') closeAddProduct();
  if (e.target.id === 'success-modal') e.target.style.display = 'none';
});

// Animate elements on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.step-card, .testimonial-card, .pricing-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
