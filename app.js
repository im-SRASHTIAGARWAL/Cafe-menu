const MENU_ITEMS = [
  { id: 1, name: 'French Vanilla Latte', category: 'Coffee', price: 3.50, veg: true, featured: true, desc: 'Smooth espresso folded with steamed milk and Madagascar vanilla.' },
  { id: 2, name: 'Caramel Macchiato', category: 'Coffee', price: 4.00, veg: true, featured: true, desc: 'Layered espresso, velvety foam, and house-made caramel drizzle.' },
  { id: 3, name: 'Pumpkin Spice Brew', category: 'Coffee', price: 3.75, veg: true, featured: false, desc: 'Warm cinnamon, nutmeg, and clove blended into rich dark roast.' },
  { id: 4, name: 'Hazelnut Cappuccino', category: 'Coffee', price: 4.25, veg: true, featured: false, desc: 'Double-shot espresso topped with roasted hazelnut micro-foam.' },
  { id: 5, name: 'Classic Cafe Mocha', category: 'Coffee', price: 4.50, veg: true, featured: false, desc: 'Dark cocoa melted into fresh espresso and topped with cream.' },
  { id: 6, name: 'Spiced Masala Chai', category: 'Tea', price: 3.25, veg: true, featured: false, desc: 'Assam black tea simmered with cardamom, ginger, and milk.' },
  { id: 7, name: 'Matcha Green Latte', category: 'Tea', price: 4.25, veg: true, featured: false, desc: 'Ceremonial-grade matcha whisked smooth with oat or dairy milk.' },
  { id: 8, name: 'Earl Grey Citrus', category: 'Tea', price: 2.95, veg: true, featured: false, desc: 'Fragrant bergamot loose-leaf infusion served piping hot.' },
  { id: 9, name: 'Butter Croissant', category: 'Snacks', price: 3.25, veg: true, featured: false, desc: 'Flaky, golden French-style pastry baked fresh every morning.' },
  { id: 10, name: 'Avocado Toast', category: 'Snacks', price: 5.50, veg: true, featured: false, desc: 'Sourdough topped with smashed avocado, chili flakes, and lemon.' },
  { id: 11, name: 'Herb Garlic Focaccia', category: 'Snacks', price: 4.25, veg: true, featured: false, desc: 'Warm rosemary olive-oil bread with roasted garlic.' },
  { id: 12, name: 'Glazed Donut', category: 'Desserts', price: 2.00, veg: true, featured: false, desc: 'Pillow-soft yeast donut finished with a light vanilla glaze.' },
  { id: 13, name: 'Cherry Pie Slice', category: 'Desserts', price: 3.50, veg: true, featured: false, desc: 'Tart Michigan cherries baked in a flaky lattice crust.' },
  { id: 14, name: 'New York Cheesecake', category: 'Desserts', price: 4.50, veg: true, featured: true, desc: 'Rich, creamy baked cheesecake on a graham cracker crust.' },
  { id: 15, name: 'Cinnamon Roll', category: 'Desserts', price: 3.25, veg: true, featured: false, desc: 'Swirled brown-sugar brioche topped with vanilla icing.' },
];

const CATEGORY_ART = {
  Coffee: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#4a2c1d" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/></svg>`,
  Tea: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#15803d" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
  Snacks: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#a56424" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11h16a1 1 0 0 1 1 1v.5c0 1.5-1.5 3-3.5 3H6.5c-2 0-3.5-1.5-3.5-3V12a1 1 0 0 1 1-1Z"/><path d="M5 11V9a7 7 0 0 1 14 0v2"/><path d="M6 15.5V18a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-2.5"/></svg>`,
  Desserts: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#9f1239" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20"/><path d="M7 8v3"/><path d="M12 8v3"/><path d="M17 8v3"/><path d="M7 4h.01"/><path d="M12 4h.01"/><path d="M17 4h.01"/></svg>`,
};

let activeCategory = 'All';
let searchQuery = '';
let cart = [];

const featuredGrid = document.getElementById('featured-grid');
const menuGrid = document.getElementById('menu-grid');
const menuEmpty = document.getElementById('menu-empty');
const searchInput = document.getElementById('menu-search');
const filterBtns = document.querySelectorAll('.filter-btn');

const cartDrawer = document.getElementById('cart-drawer');
const cartBackdrop = document.getElementById('cart-backdrop');
const cartCountEl = document.getElementById('cart-count');
const cartEmptyEl = document.getElementById('cart-empty');
const cartItemsEl = document.getElementById('cart-items');
const cartSummaryWrap = document.getElementById('cart-summary-wrap');
const subtotalEl = document.getElementById('subtotal-val');
const taxEl = document.getElementById('tax-val');
const totalEl = document.getElementById('total-val');
const checkoutForm = document.getElementById('checkout-form');
const checkoutErr = document.getElementById('checkout-error');
const orderConfirm = document.getElementById('order-confirmation');
const confirmTitle = document.getElementById('confirm-title');
const confirmDetails = document.getElementById('confirm-details');

function createCardHTML(item) {
  return `
    <article class="food-card">
      <div class="food-art">
        ${item.veg ? '<span class="veg-badge">Veg</span>' : ''}
        <span class="cat-badge">${item.category}</span>
        ${CATEGORY_ART[item.category]}
      </div>
      <div class="food-body">
        <div>
          <h3>${item.name}</h3>
          <p>${item.desc}</p>
        </div>
        <div class="food-footer">
          <span class="price">$${item.price.toFixed(2)}</span>
          <button type="button" class="add-btn" data-add="${item.id}">+ Add to Cart</button>
        </div>
      </div>
    </article>
  `;
}

function renderFeatured() {
  const featured = MENU_ITEMS.filter((i) => i.featured);
  featuredGrid.innerHTML = featured.map(createCardHTML).join('');
}

function renderMenu() {
  const q = searchQuery.trim().toLowerCase();
  const filtered = MENU_ITEMS.filter((item) => {
    const matchCat = activeCategory === 'All' || item.category === activeCategory;
    const matchSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  menuGrid.innerHTML = filtered.map(createCardHTML).join('');
  menuEmpty.hidden = filtered.length > 0;
}

function addToCart(id) {
  const item = MENU_ITEMS.find((m) => m.id === id);
  if (!item) return;

  const existing = cart.find((c) => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  orderConfirm.hidden = true;
  renderCart();
}

function updateQty(id, delta) {
  const entry = cart.find((c) => c.id === id);
  if (!entry) return;
  entry.qty += delta;
  if (entry.qty <= 0) {
    cart = cart.filter((c) => c.id !== id);
  }
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter((c) => c.id !== id);
  renderCart();
}

function renderCart() {
  const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);
  cartCountEl.textContent = totalCount;

  if (cart.length === 0) {
    cartEmptyEl.hidden = !orderConfirm.hidden;
    cartItemsEl.innerHTML = '';
    cartSummaryWrap.hidden = true;
    return;
  }

  cartEmptyEl.hidden = true;
  cartSummaryWrap.hidden = false;

  cartItemsEl.innerHTML = cart
    .map(
      (item) => `
      <li class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <div style="font-size:0.8rem; color:var(--text-muted);">$${item.price.toFixed(2)} each</div>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" data-qty="-1" data-id="${item.id}" aria-label="Decrease quantity">-</button>
          <span>${item.qty}</span>
          <button type="button" class="qty-btn" data-qty="1" data-id="${item.id}" aria-label="Increase quantity">+</button>
          <button type="button" class="remove-btn" data-remove="${item.id}" aria-label="Remove item">Remove</button>
        </div>
      </li>
    `
    )
    .join('');

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  taxEl.textContent = `$${tax.toFixed(2)}`;
  totalEl.textContent = `$${total.toFixed(2)}`;
}

function openCart() {
  cartDrawer.classList.add('open');
  cartDrawer.setAttribute('aria-hidden', 'false');
  cartBackdrop.hidden = false;
}

function closeCart() {
  cartDrawer.classList.remove('open');
  cartDrawer.setAttribute('aria-hidden', 'true');
  cartBackdrop.hidden = true;
}

// Event Delegation for Add to Cart
document.addEventListener('click', (e) => {
  const addBtn = e.target.closest('[data-add]');
  if (addBtn) {
    addToCart(Number(addBtn.dataset.add));
    openCart();
    return;
  }

  const qtyBtn = e.target.closest('[data-qty]');
  if (qtyBtn) {
    updateQty(Number(qtyBtn.dataset.id), Number(qtyBtn.dataset.qty));
    return;
  }

  const removeBtn = e.target.closest('[data-remove]');
  if (removeBtn) {
    removeFromCart(Number(removeBtn.dataset.remove));
  }
});

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.category;
    renderMenu();
  });
});

searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderMenu();
});

document.getElementById('reset-filters-btn').addEventListener('click', () => {
  searchQuery = '';
  searchInput.value = '';
  activeCategory = 'All';
  filterBtns.forEach((b) => b.classList.toggle('active', b.dataset.category === 'All'));
  renderMenu();
});

document.getElementById('open-cart-btn').addEventListener('click', openCart);
document.getElementById('close-cart-btn').addEventListener('click', closeCart);
cartBackdrop.addEventListener('click', closeCart);

checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault();
  checkoutErr.textContent = '';

  const name = document.getElementById('cust-name').value.trim();
  const contact = document.getElementById('cust-contact').value.trim();

  if (name.length < 2) {
    checkoutErr.textContent = 'Please enter your full name.';
    return;
  }
  if (contact.length < 5) {
    checkoutErr.textContent = 'Please enter a valid phone number or email.';
    return;
  }

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const total = subtotal * 1.05;
  const orderId = `CC-${Math.floor(1000 + Math.random() * 9000)}`;
  const itemsList = cart.map((i) => `${i.qty}x ${i.name}`).join(', ');

  confirmTitle.textContent = `Thank you, ${name}!`;
  confirmDetails.innerHTML = `
    <div><strong>Order ID:</strong> ${orderId}</div>
    <div><strong>Contact:</strong> ${contact}</div>
    <div><strong>Items:</strong> ${itemsList}</div>
    <div><strong>Total (incl. 5% tax):</strong> $${total.toFixed(2)}</div>
  `;

  cart = [];
  checkoutForm.reset();
  cartSummaryWrap.hidden = true;
  cartItemsEl.innerHTML = '';
  cartEmptyEl.hidden = true;
  cartCountEl.textContent = '0';
  orderConfirm.hidden = false;
});

document.getElementById('new-order-btn').addEventListener('click', () => {
  orderConfirm.hidden = true;
  renderCart();
  closeCart();
});

renderFeatured();
renderMenu();
renderCart();
