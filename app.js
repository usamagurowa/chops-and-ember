/* ==========================================================================
   CHOPS & EMBER — Interactive Restaurant & Online Food Ordering App
   ========================================================================== */

'use strict';

// --- Restaurant Contact & Notification Configuration ---
const RESTAURANT_CONFIG = {
  name: 'Chops & Ember',
  whatsappNumber: '2347067144519', // International format without '+' or leading '0'
  displayPhone: '+234 706 714 4519',
  email: 'usamahassangurowa@gmail.com'
};

function buildWhatsAppUrl(message) {
  return `https://wa.me/${RESTAURANT_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

async function sendEmailNotification(subject, payload) {
  const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(RESTAURANT_CONFIG.email)}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      signal: controller.signal,
      body: JSON.stringify({
        _subject: subject,
        _template: 'table',
        _captcha: 'false',
        ...payload
      })
    });
    clearTimeout(timer);
    return response.ok;
  } catch {
    clearTimeout(timer);
    return false;
  }
}

// --- Curated Menu Catalog ---
const MENU_ITEMS = [
  {
    id: 'royal-small-chops',
    name: 'Royal Small Chops Board',
    category: 'chops',
    price: 24.0,
    prepTime: '15–20 min',
    badge: 'Bestseller',
    spicy: true,
    image: 'assets/images/small-chops-platter.jpg',
    description:
      'Artisanal platter of golden honey-glazed puff-puff, hand-folded spiced beef samosas, crisp vegetable spring rolls, charred beef & chicken skewers, and signature roasted red pepper dip.'
  },
  {
    id: 'rosemary-lamb-chops',
    name: 'Rosemary-Crusted Lamb Chops',
    category: 'grill',
    price: 38.0,
    prepTime: '20–25 min',
    badge: "Chef's Signature",
    spicy: false,
    image: 'assets/images/lamb-chops-grill.jpg',
    description:
      'Prime French-trimmed lamb chops seared over live hardwood embers with garlic-herb crust, red wine rosemary jus, charred asparagus, and velvety parsnip purée.'
  },
  {
    id: 'smoky-ember-jollof',
    name: 'Smoky Ember Jollof & Grill',
    category: 'mains',
    price: 26.0,
    prepTime: '15–20 min',
    badge: 'Most Loved',
    spicy: true,
    image: 'assets/images/signature-jollof-grill.jpg',
    description:
      'Slow-smoked saffron & heirloom tomato jollof rice paired with glossy peri-peri flame-grilled chicken, caramelized golden sweet plantains, and fresh herb oil.'
  },
  {
    id: 'suya-skewers-board',
    name: 'Artisanal Beef Suya Skewers',
    category: 'chops',
    price: 22.0,
    prepTime: '15 min',
    badge: 'Smoky & Bold',
    spicy: true,
    image: 'assets/images/suya-skewers-platter.jpg',
    description:
      'Tender sirloin strips dusted in house-roasted peanut yaji spice, flame-charred on bamboo skewers and served with blistered cherry tomatoes, crispy yam chips, and charred red onion.'
  },
  {
    id: 'honey-chili-ribs-wings',
    name: 'Honey-Chili Short Ribs & Wings',
    category: 'grill',
    price: 34.0,
    prepTime: '25 min',
    badge: 'Crowd Favorite',
    spicy: true,
    image: 'assets/images/glazed-ribs-wings.jpg',
    description:
      'Fall-off-the-bone braised beef short ribs and crispy fire-grilled wings lacquered in sticky wildflower honey-pepper glaze, toasted sesame seeds, and fresh scallions.'
  },
  {
    id: 'coastal-seafood-platter',
    name: 'Charred King Prawns & Sea Bream',
    category: 'grill',
    price: 42.0,
    prepTime: '22 min',
    badge: 'Fresh Catch',
    spicy: false,
    image: 'assets/images/seafood-platter.jpg',
    description:
      'Jumbo tiger prawns and spice-crusted Atlantic sea bream fillet seared over charcoal, finished with citrus-herb garlic butter, roasted vine tomatoes, and charred lemon.'
  },
  {
    id: 'grand-chops-feast',
    name: 'The Grand Chops & Grill Feast',
    category: 'mains',
    price: 68.0,
    prepTime: '25–30 min',
    badge: 'Serves 2–3',
    spicy: false,
    image: 'assets/images/hero-feast.jpg',
    description:
      'Our centerpiece luxury sharing spread combining herb-crusted chops, glazed meat skewers, crispy samosas, spring rolls, roasted baby potatoes, and a trio of house sauces.'
  },
  {
    id: 'gold-fondant-cocktail',
    name: '24K Gold Fondant & Smoked Pairing',
    category: 'sweet',
    price: 21.0,
    prepTime: '12 min',
    badge: 'Decadent Finale',
    spicy: false,
    image: 'assets/images/craft-cocktail-dessert.jpg',
    description:
      'Warm Belgian dark chocolate molten lava cake adorned with 24K edible gold leaf and fresh raspberries, served alongside a handcrafted zero-proof or classic smoked orange elixir.'
  }
];

const GALLERY_ITEMS = [
  { src: 'assets/images/hero-feast.jpg', caption: 'The Grand Chops & Grill Evening Spread' },
  { src: 'assets/images/small-chops-platter.jpg', caption: 'Royal Small Chops Board — Samosas, Puff-Puff, Spring Rolls & Skewers' },
  { src: 'assets/images/lamb-chops-grill.jpg', caption: 'Rosemary-Crusted Lamb Chops with Red Wine Jus' },
  { src: 'assets/images/signature-jollof-grill.jpg', caption: 'Smoky Ember Jollof Rice with Flame-Grilled Chicken & Sweet Plantain' },
  { src: 'assets/images/glazed-ribs-wings.jpg', caption: 'Sticky Honey-Chili Short Ribs & Char-Grilled Wings' },
  { src: 'assets/images/seafood-platter.jpg', caption: 'Coastal Charred King Prawns & Atlantic Sea Bream' },
  { src: 'assets/images/suya-skewers-platter.jpg', caption: 'Artisanal Flame-Grilled Yaji Beef Suya Skewers' },
  { src: 'assets/images/craft-cocktail-dessert.jpg', caption: '24K Gold-Leaf Chocolate Fondant & Smoked Cocktail' }
];

// --- Application State ---
const STORAGE_KEY = 'chops_ember_cart_v1';
let state = {
  category: 'all',
  search: '',
  cart: loadCart(),
  fulfillment: 'delivery', // 'delivery' | 'pickup'
  promoApplied: false,
  activeDish: null,
  modalQty: 1,
  lightboxIndex: 0
};

// --- Helper Utilities ---
function formatMoney(amount) {
  return `₦${amount.toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function loadCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
  } catch {
    // Ignore storage quota issues in private mode
  }
}

function showToast(message) {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = 'opacity 0.28s ease, transform 0.28s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// --- Menu Rendering & Filtering ---
function getFilteredMenu() {
  const query = state.search.trim().toLowerCase();
  return MENU_ITEMS.filter((item) => {
    const matchCategory = state.category === 'all' || item.category === state.category;
    const matchSearch =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.badge.toLowerCase().includes(query);
    return matchCategory && matchSearch;
  });
}

function getSimpleCartQty(dishId) {
  return state.cart
    .filter((entry) => entry.dishId === dishId)
    .reduce((sum, entry) => sum + entry.qty, 0);
}

function renderMenu() {
  const grid = document.getElementById('menuGrid');
  const emptyState = document.getElementById('menuEmptyState');
  const items = getFilteredMenu();

  if (items.length === 0) {
    grid.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  grid.innerHTML = items
    .map((dish) => {
      const qtyInCart = getSimpleCartQty(dish.id);
      const actionControl =
        qtyInCart > 0
          ? `<div class="card-qty-control" data-dish-id="${dish.id}">
               <button type="button" class="card-qty-minus" aria-label="Decrease quantity">&minus;</button>
               <span>${qtyInCart} in bag</span>
               <button type="button" class="card-qty-plus" aria-label="Increase quantity">+</button>
             </div>`
          : `<button type="button" class="btn-add-quick" data-quick-add="${dish.id}">
               <span>+ Add to Order</span>
             </button>`;

      return `
        <article class="dish-card" data-dish-card="${dish.id}">
          <div class="dish-media" data-open-modal="${dish.id}">
            <img src="${dish.image}" alt="${dish.name}" loading="lazy" />
            <div class="dish-badges">
              <span class="dish-tag dish-tag-gold">${dish.badge}</span>
              ${dish.spicy ? '<span class="dish-tag dish-tag-dark">Spiced</span>' : ''}
            </div>
            <span class="dish-prep">${dish.prepTime}</span>
          </div>
          <div class="dish-body">
            <div class="dish-header">
              <h3 class="dish-title" data-open-modal="${dish.id}">${dish.name}</h3>
              <span class="dish-price">${formatMoney(dish.price)}</span>
            </div>
            <p class="dish-desc">${dish.description}</p>
            <div class="dish-actions">
              <button type="button" class="btn-customize" data-open-modal="${dish.id}">Customize</button>
              ${actionControl}
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

// --- Cart Operations ---
function addToCart({ dish, qty = 1, size = 'Regular', sizeDelta = 0, spice = 'Signature Medium', addons = [], note = '' }) {
  const addonsTotal = addons.reduce((sum, a) => sum + a.price, 0);
  const unitPrice = dish.price + sizeDelta + addonsTotal;
  const addonKey = addons.map((a) => a.name).sort().join('|');
  const itemKey = `${dish.id}__${size}__${spice}__${addonKey}__${note.trim()}`;

  const existing = state.cart.find((c) => c.key === itemKey);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      key: itemKey,
      dishId: dish.id,
      name: dish.name,
      image: dish.image,
      unitPrice,
      qty,
      size,
      spice,
      addons: addons.map((a) => a.name),
      note: note.trim()
    });
  }

  saveCart();
  updateCartUI();
  renderMenu();

  const badge = document.getElementById('navCartCount');
  badge.classList.remove('bump');
  void badge.offsetWidth;
  badge.classList.add('bump');
  showToast(`Added ${qty}× ${dish.name} to your order`);
}

function updateCartItemQty(key, delta) {
  const idx = state.cart.findIndex((c) => c.key === key);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }
  saveCart();
  updateCartUI();
  renderMenu();
}

function quickDecrementDish(dishId) {
  for (let i = state.cart.length - 1; i >= 0; i--) {
    if (state.cart[i].dishId === dishId) {
      updateCartItemQty(state.cart[i].key, -1);
      return;
    }
  }
}

function calculateTotals() {
  const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const discount = state.promoApplied ? subtotal * 0.1 : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  let deliveryFee = 0;
  if (state.fulfillment === 'delivery' && subtotal > 0) {
    deliveryFee = subtotal >= 60 ? 0 : 5.0;
  }
  const total = afterDiscount + deliveryFee;
  return { subtotal, discount, deliveryFee, total };
}

function updateCartUI() {
  const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const { subtotal, discount, deliveryFee, total } = calculateTotals();

  // Header badge & floating bar
  document.getElementById('navCartCount').textContent = totalItems;
  document.getElementById('drawerItemSummary').textContent =
    totalItems === 1 ? '1 dish selected' : `${totalItems} dishes selected`;

  const floatingBar = document.getElementById('floatingCartBar');
  if (totalItems > 0) {
    floatingBar.classList.remove('hidden');
    document.getElementById('fcbCount').textContent = totalItems === 1 ? '1 item' : `${totalItems} items`;
    document.getElementById('fcbTotal').textContent = formatMoney(total);
  } else {
    floatingBar.classList.add('hidden');
  }

  // Cart drawer items
  const listEl = document.getElementById('cartItemsList');
  const emptyEl = document.getElementById('cartEmptyState');
  const footerEl = document.getElementById('cartFooter');

  if (state.cart.length === 0) {
    listEl.innerHTML = '';
    emptyEl.classList.remove('hidden');
    footerEl.classList.add('hidden');
  } else {
    emptyEl.classList.add('hidden');
    footerEl.classList.remove('hidden');

    listEl.innerHTML = state.cart
      .map((item) => {
        const metaParts = [item.size, item.spice, ...item.addons];
        if (item.note) metaParts.push(`"${item.note}"`);
        return `
          <div class="cart-item-row">
            <img src="${item.image}" alt="${item.name}" class="cart-item-thumb" />
            <div class="cart-item-info">
              <div class="cart-item-top">
                <span class="cart-item-name">${item.name}</span>
                <button type="button" class="cart-item-remove" data-remove-key="${encodeURIComponent(item.key)}" aria-label="Remove item">&times;</button>
              </div>
              <div class="cart-item-meta">${metaParts.join(' &bull; ')}</div>
              <div class="cart-item-bottom">
                <span class="cart-item-price">${formatMoney(item.unitPrice * item.qty)}</span>
                <div class="mini-stepper">
                  <button type="button" data-step-key="${encodeURIComponent(item.key)}" data-step-delta="-1" aria-label="Decrease">&minus;</button>
                  <span>${item.qty}</span>
                  <button type="button" data-step-key="${encodeURIComponent(item.key)}" data-step-delta="1" aria-label="Increase">+</button>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  // Totals breakdown
  document.getElementById('cartSubtotal').textContent = formatMoney(subtotal);
  const discountRow = document.getElementById('promoDiscountRow');
  if (state.promoApplied && discount > 0) {
    discountRow.classList.remove('hidden');
    document.getElementById('cartDiscount').textContent = `-${formatMoney(discount)}`;
  } else {
    discountRow.classList.add('hidden');
  }

  const feeLabel = document.getElementById('deliveryFeeLabel');
  const feeValue = document.getElementById('cartDeliveryFee');
  if (state.fulfillment === 'pickup') {
    feeLabel.textContent = 'Restaurant Pickup';
    feeValue.textContent = 'Free';
  } else if (subtotal >= 60) {
    feeLabel.textContent = 'Express Delivery (Orders ₦60+)';
    feeValue.textContent = 'Complimentary';
  } else {
    feeLabel.textContent = 'Express Delivery';
    feeValue.textContent = formatMoney(deliveryFee);
  }

  document.getElementById('cartGrandTotal').textContent = formatMoney(total);
  document.getElementById('checkoutTotalDisplay').textContent = formatMoney(total);
}

// --- Dish Customization Modal ---
function openDishModal(dishId) {
  const dish = MENU_ITEMS.find((d) => d.id === dishId);
  if (!dish) return;
  state.activeDish = dish;
  state.modalQty = 1;

  document.getElementById('dishModalImg').src = dish.image;
  document.getElementById('dishModalImg').alt = dish.name;
  document.getElementById('dishModalBadge').textContent = dish.badge;
  document.getElementById('dishModalTitle').textContent = dish.name;
  document.getElementById('dishModalPrice').textContent = formatMoney(dish.price);
  document.getElementById('dishModalDesc').textContent = dish.description;
  document.getElementById('modalQtyValue').textContent = '1';
  document.getElementById('dishNoteInput').value = '';

  // Reset option pills & checkboxes
  document.querySelectorAll('#sizeOptions .opt-pill').forEach((btn, i) => btn.classList.toggle('active', i === 0));
  document.querySelectorAll('#spiceOptions .opt-pill').forEach((btn, i) => btn.classList.toggle('active', i === 1));
  document.querySelectorAll('#addonOptions input[type="checkbox"]').forEach((cb) => (cb.checked = false));

  updateModalLivePrice();
  const modal = document.getElementById('dishModal');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeDishModal() {
  const modal = document.getElementById('dishModal');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function getModalSelection() {
  const activeSizeBtn = document.querySelector('#sizeOptions .opt-pill.active');
  const activeSpiceBtn = document.querySelector('#spiceOptions .opt-pill.active');
  const size = activeSizeBtn ? activeSizeBtn.dataset.size : 'Regular';
  const sizeDelta = activeSizeBtn ? parseFloat(activeSizeBtn.dataset.delta || '0') : 0;
  const spice = activeSpiceBtn ? activeSpiceBtn.dataset.spice : 'Signature Medium';
  const addons = Array.from(document.querySelectorAll('#addonOptions input[type="checkbox"]:checked')).map((cb) => ({
    name: cb.value,
    price: parseFloat(cb.dataset.price || '0')
  }));
  const note = document.getElementById('dishNoteInput').value;
  return { size, sizeDelta, spice, addons, note };
}

function updateModalLivePrice() {
  if (!state.activeDish) return;
  const { sizeDelta, addons } = getModalSelection();
  const unit = state.activeDish.price + sizeDelta + addons.reduce((s, a) => s + a.price, 0);
  document.getElementById('modalTotalPrice').textContent = formatMoney(unit * state.modalQty);
}

// --- Slide-Over Cart Drawer ---
function setDrawerView(viewId) {
  document.querySelectorAll('.drawer-view').forEach((v) => v.classList.remove('active'));
  document.getElementById(viewId).classList.add('active');
}

function openCartDrawer() {
  setDrawerView('cartBagView');
  const drawer = document.getElementById('cartDrawer');
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
  const drawer = document.getElementById('cartDrawer');
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function syncFulfillmentUI() {
  document.querySelectorAll('.fulfill-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === state.fulfillment);
  });

  const addrGroup = document.getElementById('deliveryAddressGroup');
  const addrInput = document.getElementById('chkAddress');
  const pickupGroup = document.getElementById('pickupTimeGroup');

  if (state.fulfillment === 'pickup') {
    addrGroup.classList.add('hidden');
    addrInput.required = false;
    pickupGroup.classList.remove('hidden');
  } else {
    addrGroup.classList.remove('hidden');
    addrInput.required = true;
    pickupGroup.classList.add('hidden');
  }
  updateCartUI();
}

// --- Gallery Lightbox ---
function openLightbox(index) {
  state.lightboxIndex = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
  const item = GALLERY_ITEMS[state.lightboxIndex];
  document.getElementById('lightboxImg').src = item.src;
  document.getElementById('lightboxImg').alt = item.caption;
  document.getElementById('lightboxCaption').textContent = item.caption;

  const box = document.getElementById('lightboxModal');
  box.classList.add('open');
  box.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const box = document.getElementById('lightboxModal');
  box.classList.remove('open');
  box.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// --- Live Open / Closed Status ---
function updateOpenStatus() {
  const now = new Date();
  const day = now.getDay(); // 0=Sun, 6=Sat
  const hour = now.getHours() + now.getMinutes() / 60;

  let isOpen = false;
  if (day === 0) {
    isOpen = hour >= 12 && hour < 22.5;
  } else if (day === 5 || day === 6) {
    isOpen = hour >= 11 && hour < 24;
  } else {
    isOpen = hour >= 11 && hour < 22.5;
  }

  const badge = document.getElementById('openStatusBadge');
  const text = document.getElementById('openStatusText');
  if (isOpen) {
    badge.classList.remove('closed');
    text.textContent = 'Open Now • Accepting Orders';
  } else {
    badge.classList.add('closed');
    text.textContent = 'Closed • Opens at 11:00 AM';
  }
}

// --- Contact / Reservation Form Tabs ---
function switchContactTab(tabName) {
  document.querySelectorAll('.form-tab').forEach((btn) => {
    const isActive = btn.dataset.formTab === tabName;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });
  document.getElementById('reservationForm').classList.toggle('active', tabName === 'reservation');
  document.getElementById('contactForm').classList.toggle('active', tabName === 'message');
}

// --- Initialize Everything ---
document.addEventListener('DOMContentLoaded', () => {
  // Set current year & default reservation date
  document.getElementById('currentYear').textContent = new Date().getFullYear();
  const todayISO = new Date().toISOString().split('T')[0];
  const resDateInput = document.getElementById('resDate');
  resDateInput.value = todayISO;
  resDateInput.min = todayISO;

  renderMenu();
  updateCartUI();
  updateOpenStatus();

  // Sticky navbar effect
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 36);
  });

  // Mobile nav toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    mobileMenuBtn.classList.toggle('open', isOpen);
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    mobileNav.setAttribute('aria-hidden', String(!isOpen));
  });

  document.querySelectorAll('.mobile-link, .mobile-nav-footer a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      mobileMenuBtn.classList.remove('open');
    });
  });

  // Promo copy button in top ribbon
  document.getElementById('copyPromoBtn').addEventListener('click', () => {
    navigator.clipboard?.writeText('EMBER10').catch(() => {});
    document.getElementById('promoInput').value = 'EMBER10';
    showToast('Promo code EMBER10 copied! Apply it in your Order Bag.');
  });

  // Category tabs
  document.getElementById('categoryTabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-pill');
    if (!btn) return;
    state.category = btn.dataset.category;
    document.querySelectorAll('.tab-pill').forEach((t) => {
      const active = t === btn;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    renderMenu();
  });

  // Menu search
  document.getElementById('menuSearchInput').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderMenu();
  });

  document.getElementById('resetFiltersBtn').addEventListener('click', () => {
    state.category = 'all';
    state.search = '';
    document.getElementById('menuSearchInput').value = '';
    document.querySelectorAll('.tab-pill').forEach((t, i) => t.classList.toggle('active', i === 0));
    renderMenu();
  });

  // Menu grid event delegation (Quick add, qty +/-, customize modal)
  document.getElementById('menuGrid').addEventListener('click', (e) => {
    const quickBtn = e.target.closest('[data-quick-add]');
    if (quickBtn) {
      const dish = MENU_ITEMS.find((d) => d.id === quickBtn.dataset.quickAdd);
      if (dish) addToCart({ dish });
      return;
    }

    const plusBtn = e.target.closest('.card-qty-plus');
    if (plusBtn) {
      const dishId = plusBtn.closest('.card-qty-control').dataset.dishId;
      const dish = MENU_ITEMS.find((d) => d.id === dishId);
      if (dish) addToCart({ dish });
      return;
    }

    const minusBtn = e.target.closest('.card-qty-minus');
    if (minusBtn) {
      const dishId = minusBtn.closest('.card-qty-control').dataset.dishId;
      quickDecrementDish(dishId);
      return;
    }

    const modalTrigger = e.target.closest('[data-open-modal]');
    if (modalTrigger) {
      openDishModal(modalTrigger.dataset.openModal);
    }
  });

  // Dish customization modal controls
  document.getElementById('closeDishModal').addEventListener('click', closeDishModal);
  document.getElementById('dishModal').addEventListener('click', (e) => {
    if (e.target.id === 'dishModal') closeDishModal();
  });

  document.getElementById('sizeOptions').addEventListener('click', (e) => {
    const btn = e.target.closest('.opt-pill');
    if (!btn) return;
    document.querySelectorAll('#sizeOptions .opt-pill').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    updateModalLivePrice();
  });

  document.getElementById('spiceOptions').addEventListener('click', (e) => {
    const btn = e.target.closest('.opt-pill');
    if (!btn) return;
    document.querySelectorAll('#spiceOptions .opt-pill').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
  });

  document.getElementById('addonOptions').addEventListener('change', updateModalLivePrice);

  document.getElementById('modalQtyMinus').addEventListener('click', () => {
    state.modalQty = Math.max(1, state.modalQty - 1);
    document.getElementById('modalQtyValue').textContent = state.modalQty;
    updateModalLivePrice();
  });

  document.getElementById('modalQtyPlus').addEventListener('click', () => {
    state.modalQty += 1;
    document.getElementById('modalQtyValue').textContent = state.modalQty;
    updateModalLivePrice();
  });

  document.getElementById('modalAddToOrderBtn').addEventListener('click', () => {
    if (!state.activeDish) return;
    const selection = getModalSelection();
    addToCart({
      dish: state.activeDish,
      qty: state.modalQty,
      ...selection
    });
    closeDishModal();
  });

  // Cart drawer triggers & events
  document.getElementById('openCartBtn').addEventListener('click', openCartDrawer);
  document.getElementById('floatingCartBar').addEventListener('click', openCartDrawer);
  document.getElementById('closeCartBtn').addEventListener('click', closeCartDrawer);
  document.getElementById('cartDrawer').addEventListener('click', (e) => {
    if (e.target.id === 'cartDrawer') closeCartDrawer();
  });

  document.getElementById('browseMenuFromCart').addEventListener('click', () => {
    closeCartDrawer();
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
  });

  document.querySelectorAll('.fulfill-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.fulfillment = btn.dataset.mode;
      syncFulfillmentUI();
    });
  });

  document.getElementById('cartItemsList').addEventListener('click', (e) => {
    const removeBtn = e.target.closest('[data-remove-key]');
    if (removeBtn) {
      const key = decodeURIComponent(removeBtn.dataset.removeKey);
      state.cart = state.cart.filter((item) => item.key !== key);
      saveCart();
      updateCartUI();
      renderMenu();
      return;
    }

    const stepBtn = e.target.closest('[data-step-key]');
    if (stepBtn) {
      const key = decodeURIComponent(stepBtn.dataset.stepKey);
      const delta = parseInt(stepBtn.dataset.stepDelta, 10);
      updateCartItemQty(key, delta);
    }
  });

  // Promo code application
  document.getElementById('applyPromoBtn').addEventListener('click', () => {
    const code = document.getElementById('promoInput').value.trim().toUpperCase();
    if (code === 'EMBER10' || code === 'WELCOME10') {
      state.promoApplied = true;
      updateCartUI();
      showToast('10% VIP discount applied to your order!');
    } else {
      showToast('Invalid promo code. Try EMBER10 for 10% off.');
    }
  });

  // Checkout navigation & submission
  document.getElementById('proceedCheckoutBtn').addEventListener('click', () => {
    syncFulfillmentUI();
    setDrawerView('cartCheckoutView');
  });

  document.getElementById('backToBagBtn').addEventListener('click', () => {
    setDrawerView('cartBagView');
  });

  document.getElementById('checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target;
    if (!form.reportValidity()) return;

    const customerName = document.getElementById('chkName').value.trim();
    const customerPhone = document.getElementById('chkPhone').value.trim();
    const deliveryAddress = document.getElementById('chkAddress').value.trim();
    const pickupTime = document.getElementById('chkPickupTime').value;
    const paymentMethod = form.querySelector('input[name="paymentMethod"]:checked')?.value || 'Card / Pay Online';

    const { subtotal, discount, deliveryFee, total } = calculateTotals();
    const orderNum = `CE-${Math.floor(1000 + Math.random() * 9000)}`;
    const fulfillmentSummary =
      state.fulfillment === 'pickup'
        ? `Restaurant Pickup (${pickupTime})`
        : `Express Delivery — ${deliveryAddress}`;

    const itemsLines = state.cart.map((item, idx) => {
      const details = [item.size, item.spice, ...item.addons];
      if (item.note) details.push(`Note: ${item.note}`);
      return `${idx + 1}. ${item.qty}x ${item.name} (${details.join(', ')}) — ${formatMoney(item.unitPrice * item.qty)}`;
    });

    const whatsappText = [
      `🍽️ *NEW FOOD ORDER — ${RESTAURANT_CONFIG.name}*`,
      `*Order ID:* #${orderNum}`,
      `*Customer:* ${customerName}`,
      `*Phone:* ${customerPhone}`,
      `*Fulfillment:* ${fulfillmentSummary}`,
      `*Payment:* ${paymentMethod}`,
      '',
      '*Ordered Items:*',
      ...itemsLines,
      '',
      `*Subtotal:* ${formatMoney(subtotal)}`,
      ...(discount > 0 ? [`*Promo Discount (10%):* -${formatMoney(discount)}`] : []),
      `*Delivery Fee:* ${deliveryFee === 0 ? 'Free' : formatMoney(deliveryFee)}`,
      `*GRAND TOTAL:* ${formatMoney(total)}`
    ].join('\n');

    const whatsappUrl = buildWhatsAppUrl(whatsappText);

    // 1. Instantly show confirmation screen & WhatsApp button (zero waiting!)
    document.getElementById('confirmedOrderId').textContent = `Order #${orderNum}`;
    document.getElementById('confirmedOrderMsg').textContent =
      state.fulfillment === 'pickup'
        ? `Thank you, ${customerName}! Your order will be ready for pickup at our lounge.`
        : `Thank you, ${customerName}! Our chefs are firing up the grill for your express delivery.`;

    document.getElementById('trackerFinalTitle').textContent =
      state.fulfillment === 'pickup' ? 'Ready for Lounge Pickup' : 'Out for Express Delivery';
    document.getElementById('trackerFinalSub').textContent =
      state.fulfillment === 'pickup'
        ? 'Packed warm at the concierge desk'
        : 'Piping hot in luxury thermal packaging';

    const emailStatusNote = document.getElementById('emailStatusNote');
    emailStatusNote.textContent = 'Ready for WhatsApp • Sending email copy in background...';

    const waBtn = document.getElementById('whatsappOrderBtn');
    waBtn.href = whatsappUrl;

    // Clear cart & switch to confirmation immediately
    state.cart = [];
    state.promoApplied = false;
    document.getElementById('promoInput').value = '';
    saveCart();
    updateCartUI();
    renderMenu();
    form.reset();

    setDrawerView('cartSuccessView');
    showToast(`Order #${orderNum} ready! Opening WhatsApp...`);

    // 2. Open WhatsApp immediately during the click gesture so browsers don't block it
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    // 3. Send email notification in the background without blocking the UI
    sendEmailNotification(`New Food Order #${orderNum} — ${customerName}`, {
      Order_ID: `#${orderNum}`,
      Customer_Name: customerName,
      Phone: customerPhone,
      Fulfillment: fulfillmentSummary,
      Payment_Method: paymentMethod,
      Items: itemsLines.join(' | '),
      Subtotal: formatMoney(subtotal),
      Discount: discount > 0 ? `-${formatMoney(discount)}` : 'None',
      Delivery_Fee: deliveryFee === 0 ? 'Free' : formatMoney(deliveryFee),
      Grand_Total: formatMoney(total)
    }).then((emailSent) => {
      emailStatusNote.textContent = emailSent
        ? 'Order emailed to our kitchen & ready on WhatsApp.'
        : 'Tap the button below to confirm your order on WhatsApp.';
    });

    // Subtle animated progression on tracker
    const steps = document.querySelectorAll('#orderTracker .tracker-step');
    steps.forEach((s, i) => s.classList.toggle('active', i === 0));
    setTimeout(() => steps[1]?.classList.add('active'), 1600);
  });

  document.getElementById('startNewOrderBtn').addEventListener('click', () => {
    closeCartDrawer();
  });

  // Gallery lightbox
  document.getElementById('galleryGrid').addEventListener('click', (e) => {
    const figure = e.target.closest('.gallery-item');
    if (!figure) return;
    openLightbox(parseInt(figure.dataset.index, 10));
  });

  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrev').addEventListener('click', () => openLightbox(state.lightboxIndex - 1));
  document.getElementById('lightboxNext').addEventListener('click', () => openLightbox(state.lightboxIndex + 1));
  document.getElementById('lightboxModal').addEventListener('click', (e) => {
    if (e.target.id === 'lightboxModal') closeLightbox();
  });

  // Keyboard shortcuts for modals & lightbox
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDishModal();
      closeCartDrawer();
      closeLightbox();
    }
    const lightboxOpen = document.getElementById('lightboxModal').classList.contains('open');
    if (lightboxOpen && e.key === 'ArrowLeft') openLightbox(state.lightboxIndex - 1);
    if (lightboxOpen && e.key === 'ArrowRight') openLightbox(state.lightboxIndex + 1);
  });

  // Contact / Reservation tabs & deep links
  document.querySelectorAll('.form-tab').forEach((btn) => {
    btn.addEventListener('click', () => switchContactTab(btn.dataset.formTab));
  });

  document.querySelectorAll('[data-switch-tab]').forEach((link) => {
    link.addEventListener('click', () => switchContactTab(link.dataset.switchTab));
  });

  document.getElementById('reservationForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!e.target.reportValidity()) return;

    const name = document.getElementById('resName').value.trim();
    const phone = document.getElementById('resPhone').value.trim();
    const date = document.getElementById('resDate').value;
    const time = document.getElementById('resTime').value;
    const guests = document.getElementById('resGuests').value;
    const notes = document.getElementById('resNotes').value.trim() || 'None';

    const waMsg = [
      `📅 *TABLE RESERVATION — ${RESTAURANT_CONFIG.name}*`,
      `*Name:* ${name}`,
      `*Phone:* ${phone}`,
      `*Date:* ${date}`,
      `*Time:* ${time}`,
      `*Guests:* ${guests}`,
      `*Requests:* ${notes}`
    ].join('\n');

    // Instant WhatsApp & UI feedback while email sends in background
    showToast(`Reservation ready for ${name} (${guests}) on ${date} at ${time}.`);
    window.open(buildWhatsAppUrl(waMsg), '_blank', 'noopener,noreferrer');

    sendEmailNotification(`Table Reservation — ${name} (${date})`, {
      Type: 'Table Reservation',
      Guest_Name: name,
      Phone: phone,
      Date: date,
      Time: time,
      Guests: guests,
      Special_Requests: notes
    });

    e.target.reset();
    resDateInput.value = todayISO;
  });

  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!e.target.reportValidity()) return;

    const name = document.getElementById('msgName').value.trim();
    const email = document.getElementById('msgEmail').value.trim();
    const topic = document.getElementById('msgTopic').value;
    const body = document.getElementById('msgBody').value.trim();

    const waMsg = [
      `✉️ *NEW INQUIRY — ${RESTAURANT_CONFIG.name}*`,
      `*Topic:* ${topic}`,
      `*Name:* ${name}`,
      `*Email:* ${email}`,
      `*Message:* ${body}`
    ].join('\n');

    // Instant WhatsApp & UI feedback while email sends in background
    showToast(`Thank you, ${name}! Opening WhatsApp & sending email...`);
    window.open(buildWhatsAppUrl(waMsg), '_blank', 'noopener,noreferrer');

    sendEmailNotification(`${topic} — ${name}`, {
      Inquiry_Type: topic,
      Sender_Name: name,
      Sender_Email: email,
      Message: body
    });

    e.target.reset();
  });

  document.getElementById('newsletterForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!e.target.reportValidity()) return;
    const subscriberEmail = document.getElementById('newsletterEmail').value.trim();
    await sendEmailNotification('New Newsletter Subscriber — The Ember Society', {
      Subscriber_Email: subscriberEmail
    });
    showToast('Welcome to The Ember Society! Check your inbox for VIP perks.');
    e.target.reset();
  });

  // Scroll reveal via IntersectionObserver
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
});
