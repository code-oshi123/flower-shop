// Demo product data
const products = [
  {
    id: "sunrise-whispers",
    name: "Sunrise Whispers",
    price: 48,
    tag: "Bouquet",
    type: "bouquet",
    image:
      "https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "A soft bouquet of blush roses, creamy ranunculus, and gentle greenery. Wrapped in recycled paper with a silk ribbon.",
  },
  {
    id: "peachy-mornings",
    name: "Peachy Mornings",
    price: 56,
    tag: "Bouquet",
    type: "bouquet",
    image:
      "https://images.pexels.com/photos/931160/pexels-photo-931160.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "Warm peach and pastel pink blooms balanced with airy whites — perfect for birthdays and brunch tables.",
  },
  {
    id: "lavender-drift",
    name: "Lavender Drift",
    price: 44,
    tag: "Dried",
    type: "dried",
    image:
      "https://images.pexels.com/photos/4041391/pexels-photo-4041391.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "A long-lasting dried arrangement with lavender, bunny tails, and soft grasses in muted lilacs and creams.",
  },
  {
    id: "cloudy-afternoon",
    name: "Cloudy Afternoon",
    price: 39,
    tag: "Bouquet",
    type: "bouquet",
    image:
      "https://images.pexels.com/photos/931168/pexels-photo-931168.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "Cool-toned whites and dusty blues that feel like soft clouds and slow playlists.",
  },
  {
    id: "pressed-pastels",
    name: "Pressed Pastels",
    price: 32,
    tag: "Dried",
    type: "dried",
    image:
      "https://images.pexels.com/photos/5723614/pexels-photo-5723614.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "A petite dried arrangement in a glass bottle, with pressed petals and preserved leaves in vintage tones.",
  },
  {
    id: "evening-story",
    name: "Evening Story",
    price: 62,
    tag: "Bouquet",
    type: "bouquet",
    image:
      "https://images.pexels.com/photos/1246413/pexels-photo-1246413.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "Statement bouquet with layered textures, perfect for anniversaries and celebrations that go late into the night.",
  },
];

let cart = [];

const select = (id) => document.getElementById(id);

const productGrid = select("product-grid");
const cartButton = select("cart-button");
const cartButtonMobile = select("cart-button-mobile");
const cartCount = select("cart-count");
const cartCountMobile = select("cart-count-mobile");
const cartPanel = select("cart-panel");
const closeCartPanel = select("close-cart-panel");
const cartItemsContainer = select("cart-items");
const cartSubtotalEl = select("cart-subtotal");
const cartSummaryEl = select("cart-summary");
const toggleCheckoutBtn = select("toggle-checkout");
const checkoutForm = select("checkout-form");
const contactForm = document.getElementById("contact-form");
const toast = select("toast");
const toastMessage = select("toast-message");
const scrollToAboutBtn = select("scroll-to-about");
const mobileMenuToggle = select("mobile-menu-toggle");
const mobileMenu = select("mobile-menu");

// Product modal elements
const productModal = select("product-modal");
const closeProductModal = select("close-product-modal");
const productModalImage = select("product-modal-image");
const productModalName = select("product-modal-name");
const productModalPrice = select("product-modal-price");
const productModalDescription = select("product-modal-description");
const productModalTag = select("product-modal-tag");
const productModalQuantity = select("product-modal-quantity");
const productModalAddToCart = select("product-modal-add-to-cart");
const productModalQtyMinus = select("product-modal-qty-minus");
const productModalQtyPlus = select("product-modal-qty-plus");

let currentModalProduct = null;

function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}

// Render product cards
function renderProducts(filterType = "all") {
  productGrid.innerHTML = "";
  const visibleProducts =
    filterType === "all"
      ? products
      : products.filter((p) => p.type === filterType);

  visibleProducts.forEach((product, index) => {
    const card = document.createElement("article");
    card.className =
      "relative flex flex-col overflow-hidden rounded-2xl bg-white/90 p-3 shadow-soft-card backdrop-blur-sm fade-in-up card-3d";
    card.style.transitionDelay = `${index * 60}ms`;

    card.innerHTML = `
      <button class="group image-zoom relative block overflow-hidden rounded-xl bg-slate-100/80">
        <img
          src="${product.image}"
          alt="${product.name}"
          class="h-44 w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-black/0 to-transparent opacity-0 transition group-hover:opacity-100"></span>
        <span class="pointer-events-none absolute bottom-2 left-2 rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-800">
          View details
        </span>
      </button>
      <div class="mt-3 flex flex-1 flex-col justify-between gap-3">
        <div>
          <p class="inline-flex items-center rounded-full bg-blush-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-blush-600">${product.tag}</p>
          <h3 class="mt-1 font-display text-lg text-slate-900">${product.name}</h3>
          <p class="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
            ${product.description}
          </p>
        </div>
        <div class="flex items-center justify-between gap-3">
          <p class="text-base font-semibold text-blush-600">${formatPrice(
            product.price
          )}</p>
          <button
            class="add-to-cart inline-flex items-center gap-2 rounded-full bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white shadow-md shadow-slate-900/20 hover:bg-slate-800"
            data-product-id="${product.id}"
          >
            <span> Add </span>
            <span class="text-sm">+</span>
          </button>
        </div>
      </div>
    `;

    const imageButton = card.querySelector("button.group");
    imageButton.addEventListener("click", () => openProductModal(product));

    const addToCartButton = card.querySelector(".add-to-cart");
    addToCartButton.addEventListener("click", () => addToCart(product.id, 1));

    productGrid.appendChild(card);
  });

  observeFadeIns();
}

// Intersection observer for fade-in animations
function observeFadeIns() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2,
    }
  );

  document.querySelectorAll(".fade-in-up").forEach((el) => observer.observe(el));
}

// Cart logic
function updateCartBadge() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = count;
  cartCountMobile.textContent = count;
}

function updateCartSummary() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );
  cartSubtotalEl.textContent = formatPrice(subtotal);
  cartSummaryEl.textContent = `${totalItems} ${
    totalItems === 1 ? "item" : "items"
  } · ${formatPrice(subtotal)}`;
  toggleCheckoutBtn.disabled = totalItems === 0;
}

function renderCartItems() {
  cartItemsContainer.innerHTML = "";
  if (cart.length === 0) {
    cartItemsContainer.innerHTML =
      '<p class="text-xs text-slate-500">Your cart is feeling a little empty. Add something soft and floral ✿</p>';
    return;
  }

  cart.forEach((item) => {
    const row = document.createElement("div");
    row.className =
      "flex gap-3 rounded-2xl bg-slate-50/90 p-2.5 shadow-sm shadow-slate-900/5";

    row.innerHTML = `
      <div class="h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl bg-slate-100">
        <img
          src="${item.image}"
          alt="${item.name}"
          class="h-full w-full object-cover"
        />
      </div>
      <div class="flex flex-1 flex-col justify-between">
        <div class="flex items-start justify-between gap-2">
          <div>
            <p class="text-xs font-semibold text-slate-900">${item.name}</p>
            <p class="mt-0.5 text-[11px] text-slate-500">${formatPrice(
              item.price
            )}</p>
          </div>
          <button
            class="remove-item text-xs text-slate-400 hover:text-slate-700"
            aria-label="Remove"
            data-id="${item.id}"
          >
            ✕
          </button>
        </div>
        <div class="mt-2 flex items-center justify-between gap-2">
          <div
            class="inline-flex items-center rounded-full border border-slate-200 bg-white px-2 py-1 text-xs"
          >
            <button
              class="decrease-qty h-6 w-6 rounded-full text-slate-600 hover:bg-slate-50"
              data-id="${item.id}"
            >
              −
            </button>
            <span class="mx-2 w-4 text-center text-xs text-slate-800">${
              item.quantity
            }</span>
            <button
              class="increase-qty h-6 w-6 rounded-full text-slate-600 hover:bg-slate-50"
              data-id="${item.id}"
            >
              +
            </button>
          </div>
          <p class="text-xs font-semibold text-slate-900">
            ${formatPrice(item.price * item.quantity)}
          </p>
        </div>
      </div>
    `;

    row.querySelector(".remove-item").addEventListener("click", () =>
      removeFromCart(item.id)
    );
    row.querySelector(".decrease-qty").addEventListener("click", () =>
      changeCartQty(item.id, -1)
    );
    row.querySelector(".increase-qty").addEventListener("click", () =>
      changeCartQty(item.id, 1)
    );

    cartItemsContainer.appendChild(row);
  });
}

function addToCart(productId, quantity = 1) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }

  updateCartBadge();
  updateCartSummary();
  renderCartItems();
  showToast(`${product.name} added to your cart.`);
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  updateCartBadge();
  updateCartSummary();
  renderCartItems();
}

function changeCartQty(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromCart(productId);
  } else {
    updateCartBadge();
    updateCartSummary();
    renderCartItems();
  }
}

// Toast notifications
let toastTimeout;
function showToast(message) {
  toastMessage.textContent = message;
  toast.classList.remove("opacity-0");
  toast.classList.add("opacity-100");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove("opacity-100");
    toast.classList.add("opacity-0");
  }, 2200);
}

// Product modal logic (Product Details "page")
function openProductModal(product) {
  currentModalProduct = product;
  productModalImage.src = product.image;
  productModalImage.alt = product.name;
  productModalName.textContent = product.name;
  productModalPrice.textContent = formatPrice(product.price);
  productModalDescription.textContent = product.description;
  productModalTag.textContent = product.tag;
  productModalQuantity.value = 1;

  productModal.setAttribute("aria-hidden", "false");
  productModal.classList.remove("hidden");
}

function closeProductModalFn() {
  productModal.setAttribute("aria-hidden", "true");
  productModal.classList.add("hidden");
}

productModalQtyMinus.addEventListener("click", () => {
  const value = Math.max(1, Number(productModalQuantity.value || 1) - 1);
  productModalQuantity.value = value;
});

productModalQtyPlus.addEventListener("click", () => {
  const value = Math.max(1, Number(productModalQuantity.value || 1) + 1);
  productModalQuantity.value = value;
});

productModalAddToCart.addEventListener("click", () => {
  if (!currentModalProduct) return;
  const qty = Math.max(1, Number(productModalQuantity.value || 1));
  addToCart(currentModalProduct.id, qty);
});

closeProductModal.addEventListener("click", closeProductModalFn);
productModal.addEventListener("click", (e) => {
  if (e.target === productModal) closeProductModalFn();
});

// Cart panel toggle
function openCartPanel() {
  cartPanel.classList.remove("hidden");
  cartPanel.style.transform = "translateX(0)";
  cartPanel.setAttribute("aria-hidden", "false");
}

function closeCartPanelFn() {
  cartPanel.style.transform = "translateX(100%)";
  cartPanel.setAttribute("aria-hidden", "true");
  setTimeout(() => {
    if (cartPanel.getAttribute("aria-hidden") === "true") {
      cartPanel.classList.add("hidden");
    }
  }, 250);
}

cartButton.addEventListener("click", openCartPanel);
cartButtonMobile.addEventListener("click", openCartPanel);
closeCartPanel.addEventListener("click", closeCartPanelFn);

// Mobile menu
mobileMenuToggle.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});

// Smooth scroll to About
if (scrollToAboutBtn) {
  scrollToAboutBtn.addEventListener("click", () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  });
}

// Filters
select("filter-all").addEventListener("click", () => renderProducts("all"));
select("filter-bouquet").addEventListener("click", () =>
  renderProducts("bouquet")
);
select("filter-dried").addEventListener("click", () =>
  renderProducts("dried")
);

// Checkout form validation
function setError(id, message) {
  const el = select(id);
  const error = document.querySelector(`[data-error-for="${id}"]`);
  if (!el || !error) return;
  error.textContent = message;
  error.classList.remove("hidden");
  el.classList.add("border-blush-400", "bg-blush-50/60");
}

function clearError(id) {
  const el = select(id);
  const error = document.querySelector(`[data-error-for="${id}"]`);
  if (!el || !error) return;
  error.classList.add("hidden");
  el.classList.remove("border-blush-400", "bg-blush-50/60");
}

function validateCheckoutForm() {
  let isValid = true;

  const name = select("checkout-name").value.trim();
  const email = select("checkout-email").value.trim();
  const address = select("checkout-address").value.trim();
  const date = select("checkout-date").value;
  const time = select("checkout-time").value;
  const card = select("checkout-card").value.replace(/\s+/g, "");
  const expiry = select("checkout-expiry").value.trim();
  const cvc = select("checkout-cvc").value.trim();

  if (!name) {
    setError("checkout-name", "Please enter your name.");
    isValid = false;
  } else {
    clearError("checkout-name");
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    setError("checkout-email", "Enter a valid email address.");
    isValid = false;
  } else {
    clearError("checkout-email");
  }

  if (!address) {
    setError("checkout-address", "Please enter your delivery address.");
    isValid = false;
  } else {
    clearError("checkout-address");
  }

  if (!date) {
    setError("checkout-date", "Choose a future date.");
    isValid = false;
  } else {
    const chosen = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (chosen < today) {
      setError("checkout-date", "Delivery date must be in the future.");
      isValid = false;
    } else {
      clearError("checkout-date");
    }
  }

  if (!time) {
    setError("checkout-time", "Please select a time slot.");
    isValid = false;
  } else {
    clearError("checkout-time");
  }

  if (!/^\d{13,19}$/.test(card)) {
    setError("checkout-card", "Enter a valid card number.");
    isValid = false;
  } else {
    clearError("checkout-card");
  }

  if (!/^\d{2}\/\d{2}$/.test(expiry)) {
    setError("checkout-expiry", "Enter a valid date.");
    isValid = false;
  } else {
    clearError("checkout-expiry");
  }

  if (!/^\d{3,4}$/.test(cvc)) {
    setError("checkout-cvc", "Enter 3–4 digits.");
    isValid = false;
  } else {
    clearError("checkout-cvc");
  }

  return isValid;
}

checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validateCheckoutForm()) {
    showToast("Please fix the highlighted fields.");
    return;
  }

  showToast("Order placed! This is a demo ✿");
  cart = [];
  updateCartBadge();
  updateCartSummary();
  renderCartItems();
  checkoutForm.reset();
});

toggleCheckoutBtn.addEventListener("click", () => {
  const expanded = checkoutForm.style.maxHeight && checkoutForm.style.maxHeight !== "0px";
  if (expanded) {
    checkoutForm.style.maxHeight = "0px";
  } else {
    checkoutForm.style.maxHeight = "550px";
  }
});

// Initial render
renderProducts("all");
updateCartBadge();
updateCartSummary();
renderCartItems();

// Contact form -> Formspree submit
if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn?.textContent;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
    }

    try {
      const formData = new FormData(contactForm);
      const res = await fetch(contactForm.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Formspree request failed");
      }

      contactForm.reset();
      showToast("Message sent! We’ll reply soon ✿");
    } catch {
      showToast("Couldn’t send message. Please try again.");
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText || "Send message";
      }
    }
  });
}

