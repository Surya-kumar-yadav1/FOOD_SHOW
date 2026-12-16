/* =========================================================
   FoodShow — Interactive Food Delivery Storefront
   ========================================================= */

const MENU_ITEMS = [
  {
    id: "pizza-margherita",
    name: "Truffle Burrata Margherita",
    kitchen: "Forni Wood-Fired",
    category: "pizza",
    price: 18.5,
    rating: 4.9,
    reviews: 412,
    eta: 22,
    veg: true,
    tag: "Chef's Pick",
    image: "assets/images/pizza-margherita.jpg",
    desc: "72-hour fermented Neapolitan crust, crushed San Marzano tomatoes, creamy pugliese burrata, sweet basil, and cold-pressed olive oil.",
    addons: [
      { id: "truffle-oil", label: "Black Truffle Drizzle", price: 3.0 },
      { id: "hot-honey", label: "Calabrian Chili Hot Honey", price: 1.75 },
      { id: "extra-burrata", label: "Extra Creamy Burrata Ball", price: 4.5 }
    ]
  },
  {
    id: "pizza-diavola",
    name: "Smoky Pepperoni & Hot Honey",
    kitchen: "Forni Wood-Fired",
    category: "pizza",
    price: 20.0,
    rating: 4.8,
    reviews: 318,
    eta: 24,
    veg: false,
    tag: "Bestseller",
    image: "assets/images/hero-feast.jpg",
    desc: "Crisp cup-and-char pepperoni, smoked provolone, roasted garlic cloves, blistered sourdough crust, finished with wildflower chili honey.",
    addons: [
      { id: "burrata-center", label: "Whipped Ricotta Dollops", price: 2.5 },
      { id: "jalapeno", label: "Pickled Fresnos & Oregano", price: 1.5 },
      { id: "garlic-dip", label: "Roasted Garlic Parmesan Dip", price: 1.75 }
    ]
  },
  {
    id: "burger-wagyu",
    name: "Double Wagyu Smash Burger",
    kitchen: "Smash & Brioche Co.",
    category: "burgers",
    price: 17.25,
    rating: 4.9,
    reviews: 529,
    eta: 19,
    veg: false,
    tag: "Fastest",
    image: "assets/images/burger-smash.jpg",
    desc: "Two lacy-edged dry-aged Wagyu patties, sharp Vermont cheddar, caramelized shallots, house dill pickles, and smoky comeback sauce on toasted brioche.",
    addons: [
      { id: "truffle-fries", label: "Side of Parmesan Truffle Fries", price: 5.5 },
      { id: "bacon", label: "Applewood Smoked Bacon", price: 3.0 },
      { id: "fried-egg", label: "Crispy Sunny Pasture Egg", price: 2.25 }
    ]
  },
  {
    id: "burger-crispy-shroom",
    name: "Crispy Maitake Brioche Melt",
    kitchen: "Smash & Brioche Co.",
    category: "burgers",
    price: 15.5,
    rating: 4.7,
    reviews: 184,
    eta: 21,
    veg: true,
    tag: "Plant-Forward",
    image: "assets/images/burger-smash.jpg",
    desc: "Buttermilk-battered maitake mushroom steak, aged gruyere, charred scallion aioli, shredded little gem lettuce, and tangy pickles.",
    addons: [
      { id: "sweet-fries", label: "Crispy Sweet Potato Fries", price: 4.75 },
      { id: "avocado", label: "Smashed Hass Avocado", price: 2.5 },
      { id: "extra-cheese", label: "Double Aged Gruyere", price: 2.0 }
    ]
  },
  {
    id: "ramen-tonkotsu",
    name: "18-Hour Tonkotsu Ramen",
    kitchen: "Kuro Broth House",
    category: "ramen",
    price: 19.0,
    rating: 4.9,
    reviews: 604,
    eta: 25,
    veg: false,
    tag: "Steaming Hot",
    image: "assets/images/ramen-tonkotsu.jpg",
    desc: "Silky pork bone broth simmered 18 hours, torched chashu pork belly, jammy soy-marinated ajitama egg, wood-ear mushrooms, and roasted garlic oil.",
    addons: [
      { id: "extra-egg", label: "Extra Jammy Ajitama Egg", price: 2.25 },
      { id: "extra-chashu", label: "Double Torched Chashu", price: 4.5 },
      { id: "nori-pack", label: "Crisp Toasted Nori & Bamboo", price: 1.75 }
    ]
  },
  {
    id: "ramen-miso-veg",
    name: "Roasted Sesame Red Miso Ramen",
    kitchen: "Kuro Broth House",
    category: "ramen",
    price: 16.75,
    rating: 4.8,
    reviews: 230,
    eta: 23,
    veg: true,
    tag: "Umami Rich",
    image: "assets/images/ramen-tonkotsu.jpg",
    desc: "Velvety shiitake-kombu broth infused with toasted white sesame tare, blistered bok choy, sweet charred corn, crispy tofu puffs, and chili threads.",
    addons: [
      { id: "chili-crisp", label: "House Crunchy Chili Crisp", price: 1.5 },
      { id: "extra-noodles", label: "Extra Kaedama Noodle Portion", price: 3.0 },
      { id: "gyoza", label: "3 Crispy Edamame Gyoza", price: 5.0 }
    ]
  },
  {
    id: "bowl-salmon",
    name: "Seared Atlantic Salmon Poke",
    kitchen: "Pacific Harvest Studio",
    category: "bowls",
    price: 18.75,
    rating: 4.9,
    reviews: 347,
    eta: 18,
    veg: false,
    tag: "High Protein",
    image: "assets/images/bowl-salmon.jpg",
    desc: "Wild seared salmon over warm seasoned sushi rice, creamy avocado, shelled edamame, sweet mango, crisp watermelon radish, and yuzu-sesame glaze.",
    addons: [
      { id: "extra-salmon", label: "Extra Seared Salmon", price: 5.5 },
      { id: "crispy-shallots", label: "Crispy Shallots & Furikake", price: 1.25 },
      { id: "miso-cup", label: "Warm Wakame Miso Soup", price: 3.5 }
    ]
  },
  {
    id: "bowl-mediterranean",
    name: "Charred Halloumi & Farro Bowl",
    kitchen: "Pacific Harvest Studio",
    category: "bowls",
    price: 15.25,
    rating: 4.7,
    reviews: 196,
    eta: 17,
    veg: true,
    tag: "Fresh & Crisp",
    image: "assets/images/bowl-salmon.jpg",
    desc: "Golden seared halloumi, heirloom farro, roasted harissa sweet potatoes, cucumber-mint salad, whipped lemon tahini, and toasted pistachio dukkah.",
    addons: [
      { id: "falafel", label: "2 Herb-Crusted Falafel", price: 3.25 },
      { id: "pita", label: "Warm Wood-Fired Pita", price: 2.0 },
      { id: "extra-tahini", label: "Extra Whipped Lemon Tahini", price: 1.25 }
    ]
  },
  {
    id: "dessert-lava",
    name: "70% Valrhona Molten Lava Cake",
    kitchen: "Atelier Cacao",
    category: "desserts",
    price: 10.5,
    rating: 5.0,
    reviews: 289,
    eta: 20,
    veg: true,
    tag: "5.0 ★ Favorite",
    image: "assets/images/dessert-lava.jpg",
    desc: "Warm dark-chocolate sponge with a liquid ganache heart, paired with fresh raspberries and Madagascar vanilla bean gelato packed in a dry-ice sleeve.",
    addons: [
      { id: "extra-gelato", label: "Extra Vanilla Bean Scoop", price: 3.0 },
      { id: "espresso-shot", label: "Salted Caramel Espresso Drizzle", price: 1.5 }
    ]
  },
  {
    id: "dessert-tiramisu-box",
    name: "Artisanal Espresso Tiramisu Jar",
    kitchen: "Atelier Cacao",
    category: "desserts",
    price: 9.75,
    rating: 4.8,
    reviews: 172,
    eta: 16,
    veg: true,
    tag: "Sweet Finish",
    image: "assets/images/dessert-lava.jpg",
    desc: "Whipped mascarpone zabaglione layered over single-origin espresso-soaked savoiardi biscuits and dusted with Dutch-process cocoa.",
    addons: [
      { id: "berries", label: "Fresh Berry Compote", price: 2.0 },
      { id: "hazelnut", label: "Toasted Piedmont Hazelnuts", price: 1.75 }
    ]
  }
];

const PROMO_CODES = {
  SHOW20: { type: "percent", value: 0.2, label: "20% off subtotal" },
  FREESHIP: { type: "freeship", value: 1, label: "Free thermal delivery" }
};

const FREE_DELIVERY_THRESHOLD = 35;
const BASE_DELIVERY_FEE = 3.99;
const TAX_RATE = 0.08;

/* ---------- State ---------- */
const state = {
  category: "all",
  search: "",
  vegOnly: false,
  favoritesOnly: false,
  sort: "featured",
  address: localStorage.getItem("fs_address") || "742 Evergreen Terrace, Apt 4B",
  eta: localStorage.getItem("fs_eta") || "25 min",
  favorites: JSON.parse(localStorage.getItem("fs_favorites") || "[]"),
  cart: JSON.parse(localStorage.getItem("fs_cart") || "[]"),
  promoCode: localStorage.getItem("fs_promo") || "",
  activeOrder: JSON.parse(localStorage.getItem("fs_active_order") || "null"),
  modalDish: null,
  modalQty: 1,
  modalSpice: "Classic",
  modalAddons: []
};

/* ---------- DOM Refs ---------- */
const els = {
  dishGrid: document.getElementById("dishGrid"),
  emptyState: document.getElementById("emptyState"),
  resultsCountText: document.getElementById("resultsCountText"),
  clearFiltersBtn: document.getElementById("clearFiltersBtn"),
  searchInput: document.getElementById("searchInput"),
  vegOnlyToggle: document.getElementById("vegOnlyToggle"),
  sortSelect: document.getElementById("sortSelect"),
  categoryBar: document.getElementById("categoryBar"),
  favoritesFilterBtn: document.getElementById("favoritesFilterBtn"),
  favCount: document.getElementById("favCount"),
  cartCount: document.getElementById("cartCount"),
  openCartBtn: document.getElementById("openCartBtn"),
  closeCartBtn: document.getElementById("closeCartBtn"),
  cartDrawer: document.getElementById("cartDrawer"),
  cartItemsContainer: document.getElementById("cartItemsContainer"),
  cartFooter: document.getElementById("cartFooter"),
  freeDeliveryText: document.getElementById("freeDeliveryText"),
  freeDeliveryFill: document.getElementById("freeDeliveryFill"),
  promoForm: document.getElementById("promoForm"),
  promoInput: document.getElementById("promoInput"),
  promoFeedback: document.getElementById("promoFeedback"),
  summarySubtotal: document.getElementById("summarySubtotal"),
  discountRow: document.getElementById("discountRow"),
  summaryDiscount: document.getElementById("summaryDiscount"),
  summaryDelivery: document.getElementById("summaryDelivery"),
  summaryTax: document.getElementById("summaryTax"),
  summaryTotal: document.getElementById("summaryTotal"),
  checkoutBtn: document.getElementById("checkoutBtn"),
  backdrop: document.getElementById("backdrop"),
  // Dish modal
  dishModal: document.getElementById("dishModal"),
  closeDishModalBtn: document.getElementById("closeDishModalBtn"),
  modalDishImg: document.getElementById("modalDishImg"),
  modalDishKitchen: document.getElementById("modalDishKitchen"),
  dishModalTitle: document.getElementById("dishModalTitle"),
  modalDishMeta: document.getElementById("modalDishMeta"),
  modalDishPrice: document.getElementById("modalDishPrice"),
  modalDishDesc: document.getElementById("modalDishDesc"),
  spiceChoices: document.getElementById("spiceChoices"),
  modalAddons: document.getElementById("modalAddons"),
  dishNotesInput: document.getElementById("dishNotesInput"),
  modalQtyMinus: document.getElementById("modalQtyMinus"),
  modalQtyValue: document.getElementById("modalQtyValue"),
  modalQtyPlus: document.getElementById("modalQtyPlus"),
  modalAddToCartBtn: document.getElementById("modalAddToCartBtn"),
  // Address modal
  addressBtn: document.getElementById("addressBtn"),
  currentAddressText: document.getElementById("currentAddressText"),
  addressModal: document.getElementById("addressModal"),
  closeAddressModalBtn: document.getElementById("closeAddressModalBtn"),
  savedAddressList: document.getElementById("savedAddressList"),
  customAddressForm: document.getElementById("customAddressForm"),
  customAddressInput: document.getElementById("customAddressInput"),
  // Checkout & Tracker
  checkoutModal: document.getElementById("checkoutModal"),
  closeCheckoutModalBtn: document.getElementById("closeCheckoutModalBtn"),
  checkoutForm: document.getElementById("checkoutForm"),
  checkoutAddrPreview: document.getElementById("checkoutAddrPreview"),
  checkoutTotalPreview: document.getElementById("checkoutTotalPreview"),
  trackerModal: document.getElementById("trackerModal"),
  closeTrackerModalBtn: document.getElementById("closeTrackerModalBtn"),
  trackerOrderId: document.getElementById("trackerOrderId"),
  trackerEtaText: document.getElementById("trackerEtaText"),
  trackerSteps: document.getElementById("trackerSteps"),
  advanceTrackerBtn: document.getElementById("advanceTrackerBtn"),
  trackActiveBtn: document.getElementById("trackActiveBtn"),
  toastContainer: document.getElementById("toastContainer")
};

/* ---------- Helpers ---------- */
const formatMoney = (n) => `$${Number(n).toFixed(2)}`;

function persistState() {
  localStorage.setItem("fs_favorites", JSON.stringify(state.favorites));
  localStorage.setItem("fs_cart", JSON.stringify(state.cart));
  localStorage.setItem("fs_promo", state.promoCode);
  localStorage.setItem("fs_address", state.address);
  localStorage.setItem("fs_eta", state.eta);
  if (state.activeOrder) {
    localStorage.setItem("fs_active_order", JSON.stringify(state.activeOrder));
  } else {
    localStorage.removeItem("fs_active_order");
  }
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  els.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 2600);
}

function closeAllOverlays() {
  els.cartDrawer.hidden = true;
  els.dishModal.hidden = true;
  els.addressModal.hidden = true;
  els.checkoutModal.hidden = true;
  els.trackerModal.hidden = true;
  els.backdrop.hidden = true;
  document.body.style.overflow = "";
}

function openOverlay(el) {
  closeAllOverlays();
  el.hidden = false;
  els.backdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function getFilteredMenu() {
  const query = state.search.trim().toLowerCase();
  let items = MENU_ITEMS.filter((item) => {
    if (state.category !== "all" && item.category !== state.category) return false;
    if (state.vegOnly && !item.veg) return false;
    if (state.favoritesOnly && !state.favorites.includes(item.id)) return false;
    if (query) {
      const haystack = `${item.name} ${item.kitchen} ${item.desc} ${item.category}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  if (state.sort === "price-asc") items.sort((a, b) => a.price - b.price);
  else if (state.sort === "price-desc") items.sort((a, b) => b.price - a.price);
  else if (state.sort === "rating") items.sort((a, b) => b.rating - a.rating);
  else if (state.sort === "fastest") items.sort((a, b) => a.eta - b.eta);

  return items;
}

function computeTotals() {
  const subtotal = state.cart.reduce((sum, entry) => sum + entry.unitPrice * entry.qty, 0);
  const promo = PROMO_CODES[state.promoCode] || null;

  let discount = 0;
  if (promo && promo.type === "percent") {
    discount = subtotal * promo.value;
  }

  const afterDiscount = Math.max(0, subtotal - discount);
  let delivery = subtotal === 0 ? 0 : BASE_DELIVERY_FEE;
  if (subtotal >= FREE_DELIVERY_THRESHOLD || (promo && promo.type === "freeship")) {
    delivery = 0;
  }

  const tax = afterDiscount * TAX_RATE;
  const total = afterDiscount + delivery + tax;

  return { subtotal, discount, delivery, tax, total, promo };
}

/* ---------- Rendering ---------- */
function renderMenu() {
  const items = getFilteredMenu();
  const hasFilters =
    state.category !== "all" || state.search.trim() !== "" || state.vegOnly || state.favoritesOnly;

  els.clearFiltersBtn.hidden = !hasFilters;
  els.resultsCountText.textContent = `Showing ${items.length} of ${MENU_ITEMS.length} dishes`;

  if (items.length === 0) {
    els.dishGrid.innerHTML = "";
    els.emptyState.hidden = false;
    return;
  }

  els.emptyState.hidden = true;
  els.dishGrid.innerHTML = items
    .map((dish) => {
      const isFav = state.favorites.includes(dish.id);
      const simpleCartQty = state.cart
        .filter((c) => c.dishId === dish.id)
        .reduce((sum, c) => sum + c.qty, 0);

      return `
        <article class="dish-card" data-id="${dish.id}">
          <div class="dish-media" data-action="open-modal">
            <img src="${dish.image}" alt="${dish.name}" loading="lazy" />
            <div class="dish-badges-top">
              <span class="dish-tag ${dish.veg ? "veg" : ""}">
                ${dish.veg ? "🌿 Veg" : dish.tag}
              </span>
              <button
                type="button"
                class="fav-btn ${isFav ? "active" : ""}"
                data-action="toggle-fav"
                aria-label="${isFav ? "Remove from saved" : "Save dish"}"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>
            </div>
            <span class="eta-pill-card">${dish.eta} min</span>
          </div>
          <div class="dish-body">
            <div class="dish-kitchen-row">
              <span>${dish.kitchen}</span>
              <span class="rating-chip"><span>★</span> ${dish.rating.toFixed(1)} (${dish.reviews})</span>
            </div>
            <h3 class="dish-title" data-action="open-modal">${dish.name}</h3>
            <p class="dish-desc">${dish.desc}</p>
            <div class="dish-footer">
              <span class="dish-price">${formatMoney(dish.price)}</span>
              <div class="dish-card-actions">
                <button type="button" class="customize-link" data-action="open-modal">Customize</button>
                ${
                  simpleCartQty > 0
                    ? `
                      <div class="qty-stepper">
                        <button type="button" data-action="dec-card" aria-label="Decrease quantity">−</button>
                        <span>${simpleCartQty}</span>
                        <button type="button" data-action="inc-card" aria-label="Increase quantity">+</button>
                      </div>
                    `
                    : `<button type="button" class="add-btn" data-action="quick-add">+ Add</button>`
                }
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderHeaderMeta() {
  const totalQty = state.cart.reduce((sum, entry) => sum + entry.qty, 0);
  els.cartCount.textContent = totalQty;
  els.favCount.textContent = state.favorites.length;
  els.currentAddressText.textContent = state.address;
  const etaBadge = els.addressBtn.querySelector(".eta-badge");
  if (etaBadge) etaBadge.textContent = state.eta;
  els.trackActiveBtn.hidden = !state.activeOrder;
}

function renderCart() {
  const { subtotal, discount, delivery, tax, total, promo } = computeTotals();

  // Progress bar for free delivery
  if (subtotal >= FREE_DELIVERY_THRESHOLD || (promo && promo.type === "freeship")) {
    els.freeDeliveryText.innerHTML = `You unlocked <strong>free thermal delivery!</strong>`;
    els.freeDeliveryFill.style.width = "100%";
  } else {
    const remaining = FREE_DELIVERY_THRESHOLD - subtotal;
    const pct = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));
    els.freeDeliveryText.innerHTML = `Add <strong>${formatMoney(remaining)}</strong> more for free delivery`;
    els.freeDeliveryFill.style.width = `${pct}%`;
  }

  if (state.cart.length === 0) {
    els.cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🥡</div>
        <h3>Your bag is empty</h3>
        <p>Add a wood-fired pizza, smashed burger, or ramen bowl to get started.</p>
      </div>
    `;
    els.cartFooter.hidden = true;
    return;
  }

  els.cartFooter.hidden = false;
  els.cartItemsContainer.innerHTML = state.cart
    .map((entry, idx) => {
      const details = [entry.spice];
      if (entry.addons.length) details.push(entry.addons.map((a) => a.label).join(", "));
      if (entry.note) details.push(`"${entry.note}"`);

      return `
        <div class="cart-item" data-index="${idx}">
          <img src="${entry.image}" alt="${entry.name}" />
          <div class="cart-item-info">
            <h4>${entry.name}</h4>
            <div class="cart-item-meta">${details.join(" • ")}</div>
            <div class="cart-item-price">${formatMoney(entry.unitPrice * entry.qty)}</div>
          </div>
          <div class="cart-item-controls">
            <div class="qty-stepper">
              <button type="button" data-cart-action="dec" aria-label="Decrease">−</button>
              <span>${entry.qty}</span>
              <button type="button" data-cart-action="inc" aria-label="Increase">+</button>
            </div>
            <button type="button" class="remove-item-btn" data-cart-action="remove">Remove</button>
          </div>
        </div>
      `;
    })
    .join("");

  els.summarySubtotal.textContent = formatMoney(subtotal);
  els.discountRow.hidden = discount <= 0;
  els.summaryDiscount.textContent = `-${formatMoney(discount)}`;
  els.summaryDelivery.textContent = delivery === 0 ? "FREE" : formatMoney(delivery);
  els.summaryTax.textContent = formatMoney(tax);
  els.summaryTotal.textContent = formatMoney(total);

  if (promo) {
    els.promoInput.value = state.promoCode;
    els.promoFeedback.textContent = `Applied ${state.promoCode}: ${promo.label}`;
    els.promoFeedback.className = "promo-feedback success";
  } else {
    els.promoFeedback.textContent = "";
  }
}

/* ---------- Cart Mutations ---------- */
function addToCart(dish, options = {}) {
  const spice = options.spice || "Classic";
  const addons = options.addons || [];
  const note = (options.note || "").trim();
  const qty = options.qty || 1;
  const addonSum = addons.reduce((s, a) => s + a.price, 0);
  const unitPrice = dish.price + addonSum;
  const signature = `${dish.id}|${spice}|${addons.map((a) => a.id).sort().join(",")}|${note}`;

  const existing = state.cart.find((c) => c.signature === signature);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      signature,
      dishId: dish.id,
      name: dish.name,
      image: dish.image,
      unitPrice,
      qty,
      spice,
      addons,
      note
    });
  }

  persistState();
  renderMenu();
  renderHeaderMeta();
  renderCart();
  showToast(`Added ${dish.name} to your bag`);
}

function adjustDishQuick(dishId, delta) {
  // Finds the last matching cart line for this dish
  const idx = [...state.cart].reverse().findIndex((c) => c.dishId === dishId);
  if (idx === -1) return;
  const realIdx = state.cart.length - 1 - idx;
  state.cart[realIdx].qty += delta;
  if (state.cart[realIdx].qty <= 0) {
    state.cart.splice(realIdx, 1);
  }
  persistState();
  renderMenu();
  renderHeaderMeta();
  renderCart();
}

/* ---------- Dish Modal ---------- */
function openDishModal(dishId) {
  const dish = MENU_ITEMS.find((d) => d.id === dishId);
  if (!dish) return;

  state.modalDish = dish;
  state.modalQty = 1;
  state.modalSpice = "Classic";
  state.modalAddons = [];

  els.modalDishImg.src = dish.image;
  els.modalDishImg.alt = dish.name;
  els.modalDishKitchen.textContent = dish.kitchen;
  els.dishModalTitle.textContent = dish.name;
  els.modalDishMeta.textContent = `★ ${dish.rating.toFixed(1)} (${dish.reviews} reviews) • ${dish.eta} min delivery`;
  els.modalDishPrice.textContent = formatMoney(dish.price);
  els.modalDishDesc.textContent = dish.desc;
  els.dishNotesInput.value = "";
  els.modalQtyValue.textContent = "1";

  els.spiceChoices.querySelectorAll(".choice-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.spice === "Classic");
  });

  els.modalAddons.innerHTML = dish.addons
    .map(
      (addon) => `
        <label class="addon-option">
          <span class="addon-option-left">
            <input type="checkbox" value="${addon.id}" />
            <span>${addon.label}</span>
          </span>
          <span>+${formatMoney(addon.price)}</span>
        </label>
      `
    )
    .join("");

  updateDishModalTotal();
  openOverlay(els.dishModal);
}

function updateDishModalTotal() {
  if (!state.modalDish) return;
  const addonSum = state.modalAddons.reduce((s, a) => s + a.price, 0);
  const total = (state.modalDish.price + addonSum) * state.modalQty;
  els.modalQtyValue.textContent = state.modalQty;
  els.modalAddToCartBtn.textContent = `Add to Order • ${formatMoney(total)}`;
}

/* ---------- Order Tracker ---------- */
function renderTracker() {
  if (!state.activeOrder) return;
  els.trackerOrderId.textContent = `ORDER #${state.activeOrder.id}`;
  const stage = state.activeOrder.stage;
  const etas = ["24 minutes", "18 minutes", "7 minutes", "Delivered!"];
  const titles = [
    "Order Received by Kitchen",
    "Chef Preparing & Plating",
    "Courier Out for Delivery",
    "Delivered Piping Hot"
  ];
  document.getElementById("trackerModalTitle").textContent = titles[stage];
  els.trackerEtaText.textContent = etas[stage];

  els.trackerSteps.querySelectorAll(".tracker-step").forEach((stepEl, i) => {
    stepEl.classList.toggle("done", i < stage);
    stepEl.classList.toggle("active", i === stage);
  });

  els.advanceTrackerBtn.textContent = stage >= 3 ? "Start New Order" : "Simulate Next Stage";
}

/* ---------- Event Listeners ---------- */
els.categoryBar.addEventListener("click", (e) => {
  const pill = e.target.closest(".cat-pill");
  if (!pill) return;
  state.category = pill.dataset.category;
  els.categoryBar.querySelectorAll(".cat-pill").forEach((b) => {
    const active = b === pill;
    b.classList.toggle("active", active);
    b.setAttribute("aria-selected", String(active));
  });
  renderMenu();
});

els.searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderMenu();
});

els.vegOnlyToggle.addEventListener("change", (e) => {
  state.vegOnly = e.target.checked;
  renderMenu();
});

els.sortSelect.addEventListener("change", (e) => {
  state.sort = e.target.value;
  renderMenu();
});

els.favoritesFilterBtn.addEventListener("click", () => {
  state.favoritesOnly = !state.favoritesOnly;
  els.favoritesFilterBtn.setAttribute("aria-pressed", String(state.favoritesOnly));
  renderMenu();
});

function resetAllFilters() {
  state.category = "all";
  state.search = "";
  state.vegOnly = false;
  state.favoritesOnly = false;
  els.searchInput.value = "";
  els.vegOnlyToggle.checked = false;
  els.favoritesFilterBtn.setAttribute("aria-pressed", "false");
  els.categoryBar.querySelectorAll(".cat-pill").forEach((b) => {
    const isAll = b.dataset.category === "all";
    b.classList.toggle("active", isAll);
    b.setAttribute("aria-selected", String(isAll));
  });
  renderMenu();
}

els.clearFiltersBtn.addEventListener("click", resetAllFilters);
document.getElementById("emptyResetBtn").addEventListener("click", resetAllFilters);

// Dish Grid delegation
els.dishGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".dish-card");
  if (!card) return;
  const dishId = card.dataset.id;
  const actionEl = e.target.closest("[data-action]");
  if (!actionEl) return;

  const action = actionEl.dataset.action;
  const dish = MENU_ITEMS.find((d) => d.id === dishId);

  if (action === "toggle-fav") {
    const idx = state.favorites.indexOf(dishId);
    if (idx === -1) {
      state.favorites.push(dishId);
      showToast(`Saved ${dish.name} to favorites`);
    } else {
      state.favorites.splice(idx, 1);
    }
    persistState();
    renderMenu();
    renderHeaderMeta();
  } else if (action === "quick-add") {
    addToCart(dish);
  } else if (action === "inc-card") {
    adjustDishQuick(dishId, 1);
  } else if (action === "dec-card") {
    adjustDishQuick(dishId, -1);
  } else if (action === "open-modal") {
    openDishModal(dishId);
  }
});

// Dish Modal events
els.spiceChoices.addEventListener("click", (e) => {
  const btn = e.target.closest(".choice-pill");
  if (!btn) return;
  state.modalSpice = btn.dataset.spice;
  els.spiceChoices.querySelectorAll(".choice-pill").forEach((b) => b.classList.toggle("active", b === btn));
});

els.modalAddons.addEventListener("change", (e) => {
  if (!state.modalDish || e.target.type !== "checkbox") return;
  const addon = state.modalDish.addons.find((a) => a.id === e.target.value);
  if (!addon) return;
  if (e.target.checked) {
    state.modalAddons.push(addon);
  } else {
    state.modalAddons = state.modalAddons.filter((a) => a.id !== addon.id);
  }
  updateDishModalTotal();
});

els.modalQtyMinus.addEventListener("click", () => {
  if (state.modalQty > 1) {
    state.modalQty -= 1;
    updateDishModalTotal();
  }
});

els.modalQtyPlus.addEventListener("click", () => {
  state.modalQty += 1;
  updateDishModalTotal();
});

els.modalAddToCartBtn.addEventListener("click", () => {
  if (!state.modalDish) return;
  addToCart(state.modalDish, {
    spice: state.modalSpice,
    addons: [...state.modalAddons],
    note: els.dishNotesInput.value,
    qty: state.modalQty
  });
  closeAllOverlays();
});

// Cart Drawer events
els.openCartBtn.addEventListener("click", () => {
  renderCart();
  openOverlay(els.cartDrawer);
});
els.closeCartBtn.addEventListener("click", closeAllOverlays);

els.cartItemsContainer.addEventListener("click", (e) => {
  const row = e.target.closest(".cart-item");
  if (!row) return;
  const idx = Number(row.dataset.index);
  const btn = e.target.closest("[data-cart-action]");
  if (!btn) return;

  const action = btn.dataset.cartAction;
  if (action === "inc") state.cart[idx].qty += 1;
  else if (action === "dec") {
    state.cart[idx].qty -= 1;
    if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  } else if (action === "remove") {
    state.cart.splice(idx, 1);
  }
  persistState();
  renderMenu();
  renderHeaderMeta();
  renderCart();
});

// Promo code
function applyPromoCode(rawCode) {
  const code = rawCode.trim().toUpperCase();
  if (!code) {
    state.promoCode = "";
    persistState();
    renderCart();
    return;
  }
  if (!PROMO_CODES[code]) {
    els.promoFeedback.textContent = "Invalid code. Try SHOW20 or FREESHIP.";
    els.promoFeedback.className = "promo-feedback error";
    return;
  }
  state.promoCode = code;
  persistState();
  renderCart();
  showToast(`Promo ${code} applied!`);
}

els.promoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  applyPromoCode(els.promoInput.value);
});

document.getElementById("copyPromoBtn").addEventListener("click", () => {
  navigator.clipboard?.writeText("SHOW20").catch(() => {});
  applyPromoCode("SHOW20");
  showToast("Copied & applied SHOW20 for 20% off!");
});

document.getElementById("applyPromoQuickBtn").addEventListener("click", () => {
  applyPromoCode("SHOW20");
  renderCart();
  openOverlay(els.cartDrawer);
});

// Chef Surprise Pick
document.getElementById("surpriseMeBtn").addEventListener("click", () => {
  const randomDish = MENU_ITEMS[Math.floor(Math.random() * MENU_ITEMS.length)];
  openDishModal(randomDish.id);
});

// Address Modal
els.addressBtn.addEventListener("click", () => openOverlay(els.addressModal));
els.closeAddressModalBtn.addEventListener("click", closeAllOverlays);

els.savedAddressList.addEventListener("click", (e) => {
  const item = e.target.closest(".saved-addr-item");
  if (!item) return;
  state.address = item.dataset.addr;
  state.eta = item.dataset.eta;
  els.savedAddressList.querySelectorAll(".saved-addr-item").forEach((el) => el.classList.toggle("active", el === item));
  persistState();
  renderHeaderMeta();
  closeAllOverlays();
  showToast(`Delivering to ${state.address}`);
});

els.customAddressForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const val = els.customAddressInput.value.trim();
  if (!val) return;
  state.address = val;
  state.eta = "25 min";
  els.customAddressInput.value = "";
  persistState();
  renderHeaderMeta();
  closeAllOverlays();
  showToast(`Address updated to ${val}`);
});

// Checkout & Order Tracker
els.checkoutBtn.addEventListener("click", () => {
  const { total } = computeTotals();
  els.checkoutAddrPreview.textContent = state.address;
  els.checkoutTotalPreview.textContent = formatMoney(total);
  openOverlay(els.checkoutModal);
});

els.closeCheckoutModalBtn.addEventListener("click", closeAllOverlays);

els.checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const orderId = `FS-${Math.floor(1000 + Math.random() * 9000)}`;
  state.activeOrder = { id: orderId, stage: 0 };
  state.cart = [];
  persistState();
  renderMenu();
  renderHeaderMeta();
  renderCart();
  renderTracker();
  openOverlay(els.trackerModal);
  showToast(`Order #${orderId} sent to the kitchen!`);
});

els.trackActiveBtn.addEventListener("click", () => {
  renderTracker();
  openOverlay(els.trackerModal);
});

els.advanceTrackerBtn.addEventListener("click", () => {
  if (!state.activeOrder) return;
  if (state.activeOrder.stage < 3) {
    state.activeOrder.stage += 1;
    persistState();
    renderTracker();
  } else {
    state.activeOrder = null;
    persistState();
    renderHeaderMeta();
    closeAllOverlays();
    showToast("Thanks for dining with FoodShow!");
  }
});

els.closeDishModalBtn.addEventListener("click", closeAllOverlays);
els.closeTrackerModalBtn.addEventListener("click", closeAllOverlays);
els.backdrop.addEventListener("click", closeAllOverlays);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeAllOverlays();
});

/* ---------- Init ---------- */
renderHeaderMeta();
renderMenu();
renderCart();
