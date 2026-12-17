/* =========================================================
   SnackHub — Modular Vanilla JavaScript
   Handles: Product Catalog, Search & Filter, Cart (LocalStorage),
   Checkout & Order Simulation, Transaction History, & Feedback.
   ========================================================= */

(() => {
  'use strict';

  /* ---------- Constants & Storage Keys ---------- */
  const STORAGE_KEYS = {
    CART: 'snackhub_cart_v1',
    ORDERS: 'snackhub_orders_v1',
    FEEDBACK: 'snackhub_feedback_v1',
  };

  const SHIPPING_FEE = 10000;
  const FREE_SHIPPING_MIN = 50000;

  /* ---------- Product Catalog Data (8+ Items) ---------- */
  const PRODUCTS = [
    {
      id: 'keripik-singkong',
      name: 'Keripik Singkong',
      price: 12000,
      category: 'Gurih & Renyah',
      badge: 'Best Seller',
      weight: '150 gram',
      flavorProfile: 'Gurih Original & Renyah',
      image: 'assets/images/keripik-singkong.jpg',
      shortDesc: 'Irisan singkong pilihan super tipis, digoreng renyah dengan bumbu gurih alami.',
      fullDesc: 'Dibuat dari singkong segar pilihan yang diiris tipis merata dan digoreng menggunakan minyak berkualitas hingga menghasilkan tekstur super renyah tanpa rasa pahit. Cocok jadi teman belajar atau santai sore.',
      featuredOrder: 1,
    },
    {
      id: 'makaroni-pedas',
      name: 'Makaroni Pedas',
      price: 10000,
      category: 'Pedas',
      badge: 'Best Seller',
      weight: '125 gram',
      flavorProfile: 'Pedas Daun Jeruk',
      image: 'assets/images/makaroni-pedas.jpg',
      shortDesc: 'Makaroni goreng renyah berbalut cabai merah pedas dan aroma daun jeruk segar.',
      fullDesc: 'Camilan favorit anak kuliah dan pencinta pedas! Makaroni bantet renyah yang dibumbui cabai asli, bawang gurih, dan irisan daun jeruk wangi yang bikin nagih di setiap gigitan.',
      featuredOrder: 2,
    },
    {
      id: 'stik-keju',
      name: 'Stik Keju',
      price: 11000,
      category: 'Gurih & Renyah',
      badge: 'New Arrival',
      weight: '130 gram',
      flavorProfile: 'Keju Cheddar Gurih',
      image: 'assets/images/stik-keju.jpg',
      shortDesc: 'Stik keju renyah dengan taburan keju cheddar asli yang gurih dan lumer di mulut.',
      fullDesc: 'Stik keju panggang-goreng dengan adonan keju cheddar pilihan. Teksturnya ringan, kriuk, dan tidak bikin enek—pas untuk camilan keluarga maupun teman minum teh.',
      featuredOrder: 5,
    },
    {
      id: 'cookies-cokelat',
      name: 'Cookies Cokelat',
      price: 15000,
      category: 'Manis',
      badge: 'New Arrival',
      weight: '140 gram',
      flavorProfile: 'Manis & Rich Chocolate',
      image: 'assets/images/cookies-cokelat.jpg',
      shortDesc: 'Kukis renyah di luar dengan lelehan choco chips melimpah dari cokelat premium.',
      fullDesc: 'Dipanggang segar dengan mentega berkualitas dan potongan cokelat hitam berlimpah. Aromanya harum, manisnya pas, sangat nikmat disandingkan dengan kopi atau susu dingin.',
      featuredOrder: 6,
    },
    {
      id: 'popcorn-caramel',
      name: 'Popcorn Caramel',
      price: 13000,
      category: 'Manis',
      badge: 'Best Seller',
      weight: '120 gram',
      flavorProfile: 'Karamel Manis Renyah',
      image: 'assets/images/popcorn-caramel.jpg',
      shortDesc: 'Popcorn jagung mekar sempurna terbalut saus karamel keemasan yang manis dan renyah.',
      fullDesc: 'Teman wajib maraton film di rumah! Jagung mushroom mekar bulat sempurna dan dilapisi karamel mentega hangat sehingga setiap butirnya renyah merata.',
      featuredOrder: 7,
    },
    {
      id: 'basreng-pedas',
      name: 'Basreng Pedas',
      price: 14000,
      category: 'Pedas',
      badge: 'Best Seller',
      weight: '150 gram',
      flavorProfile: 'Pedas Nampol & Gurih',
      image: 'assets/images/basreng-pedas.jpg',
      shortDesc: 'Bakso goreng iris tipis krispi dengan chili oil pedas gurih dan daun jeruk.',
      fullDesc: 'Basreng ikan tenggiri pilihan yang diiris tipis dan digoreng hingga garing sempurna, lalu dilumuri minyak cabai racikan khas SnackHub yang pedasnya nendang tanpa bau amis.',
      featuredOrder: 3,
    },
    {
      id: 'kacang-bawang',
      name: 'Kacang Bawang',
      price: 12000,
      category: 'Gurih & Renyah',
      badge: 'New Arrival',
      weight: '160 gram',
      flavorProfile: 'Gurih Bawang Putih',
      image: 'assets/images/kacang-bawang.jpg',
      shortDesc: 'Kacang tanah kupas goreng renyah dengan irisan bawang putih krispi yang harum.',
      fullDesc: 'Kacang tanah pilihan direndam bumbu santan dan bawang putih sebelum digoreng keemasan. Renyah, empuk, wangi bawang putihnya bikin susah berhenti ngemil.',
      featuredOrder: 8,
    },
    {
      id: 'paket-mix-snack',
      name: 'Paket Mix Snack',
      price: 35000,
      category: 'Paket Hemat',
      badge: 'Best Seller',
      weight: '500 gram (4 Varian)',
      flavorProfile: 'Komplit Gurih, Pedas & Manis',
      image: 'assets/images/paket-mix-snack.jpg',
      shortDesc: 'Paket hemat isi 4 varian favorit: Keripik Singkong, Makaroni Pedas, Stik Keju, & Cookies.',
      fullDesc: 'Solusi paling hemat untuk ngemil bareng teman kos, kerja kelompok, atau hadiah! Berisi 4 kemasan mini-reguler varian terlaris SnackHub dalam satu box eksklusif yang rapi.',
      featuredOrder: 4,
    },
  ];

  const DEFAULT_FEEDBACK = [
    {
      id: 'fb-1',
      name: 'Nadia Putri',
      rating: 5,
      comment: 'Basreng Pedas sama Makaroni Pedasnya juara banget! Daun jeruknya wangi dan kemasannya rapi anti mlempem.',
      date: '14 Des 2026',
    },
    {
      id: 'fb-2',
      name: 'Dimas Pratama',
      rating: 5,
      comment: 'Pesan Paket Mix Snack buat nemenin nugas bareng teman kos. Harganya ramah mahasiswa dan pengirimannya cepat!',
      date: '15 Des 2026',
    },
    {
      id: 'fb-3',
      name: 'Salsaabila Azzahra',
      rating: 4,
      comment: 'Cookies Cokelat dan Popcorn Caramelnya manisnya pas, nggak bikin seret. Pasti repeat order lagi di SnackHub.',
      date: '16 Des 2026',
    },
  ];

  /* ---------- Application State ---------- */
  const state = {
    currentView: 'home',
    selectedCategory: 'all',
    searchQuery: '',
    sortBy: 'featured',
    cart: [],
    orders: [],
    feedbacks: [],
    selectedRating: 5,
    activeOrderId: null,
  };

  /* ---------- DOM References ---------- */
  const dom = {};

  function cacheDom() {
    dom.navbar = document.getElementById('navbar');
    dom.navMenu = document.getElementById('navMenu');
    dom.hamburgerBtn = document.getElementById('hamburgerBtn');
    dom.views = document.querySelectorAll('.app-view');
    dom.navLinks = document.querySelectorAll('[data-nav]');

    dom.cartCountBadge = document.getElementById('cartCountBadge');
    dom.historyCountBadge = document.getElementById('historyCountBadge');

    dom.bestSellersGrid = document.getElementById('bestSellersGrid');
    dom.catalogProductsGrid = document.getElementById('catalogProductsGrid');
    dom.catalogResultCount = document.getElementById('catalogResultCount');
    dom.catalogEmptyState = document.getElementById('catalogEmptyState');
    dom.productSearchInput = document.getElementById('productSearchInput');
    dom.clearSearchBtn = document.getElementById('clearSearchBtn');
    dom.productSortSelect = document.getElementById('productSortSelect');
    dom.catalogCategoryPills = document.getElementById('catalogCategoryPills');
    dom.resetCatalogFilterBtn = document.getElementById('resetCatalogFilterBtn');

    dom.cartOverlay = document.getElementById('cartOverlay');
    dom.cartDrawer = document.getElementById('cartDrawer');
    dom.cartTriggerBtn = document.getElementById('cartTriggerBtn');
    dom.closeCartBtn = document.getElementById('closeCartBtn');
    dom.cartDrawerSubtitle = document.getElementById('cartDrawerSubtitle');
    dom.cartShippingText = document.getElementById('cartShippingText');
    dom.cartShippingFill = document.getElementById('cartShippingFill');
    dom.cartItemsContainer = document.getElementById('cartItemsContainer');
    dom.cartEmptyState = document.getElementById('cartEmptyState');
    dom.cartFooter = document.getElementById('cartFooter');
    dom.cartSubtotalDisplay = document.getElementById('cartSubtotalDisplay');
    dom.cartShippingDisplay = document.getElementById('cartShippingDisplay');
    dom.cartTotalDisplay = document.getElementById('cartTotalDisplay');
    dom.proceedCheckoutBtn = document.getElementById('proceedCheckoutBtn');
    dom.clearCartBtn = document.getElementById('clearCartBtn');
    dom.emptyCartShopBtn = document.getElementById('emptyCartShopBtn');

    dom.checkoutEmptyState = document.getElementById('checkoutEmptyState');
    dom.checkoutContent = document.getElementById('checkoutContent');
    dom.checkoutForm = document.getElementById('checkoutForm');
    dom.placeOrderBtn = document.getElementById('placeOrderBtn');
    dom.checkoutSummaryItems = document.getElementById('checkoutSummaryItems');
    dom.checkoutTotalItems = document.getElementById('checkoutTotalItems');
    dom.checkoutSubtotal = document.getElementById('checkoutSubtotal');
    dom.checkoutShipping = document.getElementById('checkoutShipping');
    dom.checkoutShippingNote = document.getElementById('checkoutShippingNote');
    dom.checkoutGrandTotal = document.getElementById('checkoutGrandTotal');

    dom.confirmationContainer = document.getElementById('confirmationContainer');
    dom.historyToolbar = document.getElementById('historyToolbar');
    dom.historySummaryText = document.getElementById('historySummaryText');
    dom.historyList = document.getElementById('historyList');
    dom.historyEmptyState = document.getElementById('historyEmptyState');
    dom.clearHistoryBtn = document.getElementById('clearHistoryBtn');

    dom.testimonialsList = document.getElementById('testimonialsList');
    dom.averageRatingPill = document.getElementById('averageRatingPill');
    dom.feedbackForm = document.getElementById('feedbackForm');
    dom.starRatingInput = document.getElementById('starRatingInput');
    dom.starRatingLabel = document.getElementById('starRatingLabel');

    dom.contactForm = document.getElementById('contactForm');
    dom.productModalBackdrop = document.getElementById('productModalBackdrop');
    dom.productModalBody = document.getElementById('productModalBody');
    dom.closeProductModalBtn = document.getElementById('closeProductModalBtn');
    dom.toastContainer = document.getElementById('toastContainer');
  }

  /* ---------- Utilities ---------- */
  function formatRupiah(amount) {
    return 'Rp' + Number(amount || 0).toLocaleString('id-ID');
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = String(text ?? '');
    return div.innerHTML;
  }

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  function getProductById(id) {
    return PRODUCTS.find((item) => item.id === id) || null;
  }

  function generateOrderId() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `SNK-${y}${m}${d}-${rand}`;
  }

  function formatDateIndo(dateObj = new Date()) {
    return dateObj.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  }

  function formatDateTimeIndo(dateObj = new Date()) {
    return dateObj.toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }) + ' WIB';
  }

  /* ---------- Toast Notifications ---------- */
  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    dom.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 250);
    }, 2800);
  }

  /* ---------- Navigation & View Routing ---------- */
  function navigateTo(viewName, options = {}) {
    const validViews = ['home', 'products', 'about', 'contact', 'checkout', 'confirmation', 'history'];
    const target = validViews.includes(viewName) ? viewName : 'home';

    state.currentView = target;
    dom.views.forEach((section) => {
      section.classList.toggle('active', section.id === `view-${target}`);
    });

    // Update active state on navbar links
    document.querySelectorAll('.nav-menu .nav-link').forEach((link) => {
      link.classList.toggle('active', link.dataset.nav === target);
    });

    // Close mobile menu
    dom.navMenu.classList.remove('open');
    dom.hamburgerBtn.setAttribute('aria-expanded', 'false');

    if (target === 'checkout') {
      renderCheckout();
    } else if (target === 'history') {
      renderHistory();
    } else if (target === 'confirmation') {
      renderConfirmation(state.activeOrderId);
    }

    if (!options.skipHash) {
      try {
        history.replaceState(null, '', `#${target}`);
      } catch {
        // Ignore if file:// restricts replaceState
      }
    }

    if (options.scrollToId) {
      setTimeout(() => {
        const el = document.getElementById(options.scrollToId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  /* ---------- Product Rendering & Filtering ---------- */
  function createProductCardHTML(product) {
    const badgeClass = product.badge === 'Best Seller' ? 'badge-bestseller' : 'badge-new';
    return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="product-media" data-detail-id="${product.id}" title="Lihat detail ${escapeHtml(product.name)}">
          <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy">
          <span class="product-badge ${badgeClass}">${escapeHtml(product.badge)}</span>
        </div>
        <div class="product-body">
          <span class="product-category-tag">${escapeHtml(product.category)}</span>
          <h3 class="product-title" data-detail-id="${product.id}">${escapeHtml(product.name)}</h3>
          <p class="product-desc">${escapeHtml(product.shortDesc)}</p>
          <div class="product-footer">
            <span class="product-price">${formatRupiah(product.price)}</span>
            <button type="button" class="btn btn-primary add-cart-btn" data-add-id="${product.id}">
              + Keranjang
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderBestSellers() {
    const bestSellers = PRODUCTS.filter((p) => p.badge === 'Best Seller').slice(0, 4);
    dom.bestSellersGrid.innerHTML = bestSellers.map(createProductCardHTML).join('');
  }

  function renderCatalog() {
    const query = state.searchQuery.trim().toLowerCase();

    let filtered = PRODUCTS.filter((product) => {
      const matchesCat = state.selectedCategory === 'all' || product.category === state.selectedCategory;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.shortDesc.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });

    if (state.sortBy === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (state.sortBy === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (state.sortBy === 'name-asc') {
      filtered.sort((a, b) => a.name.localeCompare(b.name, 'id'));
    } else {
      filtered.sort((a, b) => a.featuredOrder - b.featuredOrder);
    }

    dom.catalogResultCount.textContent = `Menampilkan ${filtered.length} dari ${PRODUCTS.length} produk`;

    if (filtered.length === 0) {
      dom.catalogProductsGrid.innerHTML = '';
      dom.catalogEmptyState.hidden = false;
    } else {
      dom.catalogEmptyState.hidden = true;
      dom.catalogProductsGrid.innerHTML = filtered.map(createProductCardHTML).join('');
    }

    // Sync pill active state
    dom.catalogCategoryPills.querySelectorAll('.pill-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.category === state.selectedCategory);
    });

    dom.clearSearchBtn.hidden = state.searchQuery.length === 0;
  }

  function openProductModal(productId) {
    const product = getProductById(productId);
    if (!product) return;

    const badgeClass = product.badge === 'Best Seller' ? 'badge-bestseller' : 'badge-new';
    dom.productModalBody.innerHTML = `
      <img src="${product.image}" alt="${escapeHtml(product.name)}">
      <div class="modal-product-info">
        <span class="product-badge ${badgeClass}" style="position:static; display:inline-block;">${escapeHtml(product.badge)}</span>
        <h2 id="modalProductName">${escapeHtml(product.name)}</h2>
        <div class="modal-price">${formatRupiah(product.price)}</div>
        <p class="modal-desc">${escapeHtml(product.fullDesc)}</p>
        <div class="modal-specs">
          <div><strong>Kategori:</strong> ${escapeHtml(product.category)}</div>
          <div><strong>Berat Bersih:</strong> ${escapeHtml(product.weight)}</div>
          <div><strong>Profil Rasa:</strong> ${escapeHtml(product.flavorProfile)}</div>
        </div>
        <button type="button" class="btn btn-primary btn-full" id="modalAddToCartBtn" data-id="${product.id}">
          Tambah ke Keranjang — ${formatRupiah(product.price)}
        </button>
      </div>
    `;

    dom.productModalBackdrop.hidden = false;
    document.getElementById('modalAddToCartBtn').addEventListener('click', () => {
      addToCart(product.id);
      closeProductModal();
    });
  }

  function closeProductModal() {
    dom.productModalBackdrop.hidden = true;
  }

  /* ---------- Cart Logic & LocalStorage ---------- */
  function getCartMetrics() {
    let totalQty = 0;
    let subtotal = 0;
    const detailedItems = [];

    state.cart.forEach((entry) => {
      const product = getProductById(entry.productId);
      if (!product) return;
      const lineTotal = product.price * entry.qty;
      totalQty += entry.qty;
      subtotal += lineTotal;
      detailedItems.push({
        ...product,
        qty: entry.qty,
        lineTotal,
      });
    });

    const shippingFee = subtotal === 0 ? 0 : subtotal >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FEE;
    const grandTotal = subtotal + shippingFee;

    return { detailedItems, totalQty, subtotal, shippingFee, grandTotal };
  }

  function saveCart() {
    writeStorage(STORAGE_KEYS.CART, state.cart);
  }

  function addToCart(productId, qty = 1) {
    const product = getProductById(productId);
    if (!product) return;

    const existing = state.cart.find((item) => item.productId === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ productId, qty });
    }

    saveCart();
    renderCart();

    // Bump navbar badge
    dom.cartCountBadge.classList.remove('bump');
    void dom.cartCountBadge.offsetWidth;
    dom.cartCountBadge.classList.add('bump');

    showToast(`"${product.name}" berhasil ditambahkan ke keranjang!`, 'success');
  }

  function updateCartQty(productId, delta) {
    const idx = state.cart.findIndex((item) => item.productId === productId);
    if (idx === -1) return;

    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      const removed = getProductById(productId);
      state.cart.splice(idx, 1);
      if (removed) showToast(`"${removed.name}" dihapus dari keranjang.`, 'success');
    }

    saveCart();
    renderCart();
    if (state.currentView === 'checkout') renderCheckout();
  }

  function removeFromCart(productId) {
    const product = getProductById(productId);
    state.cart = state.cart.filter((item) => item.productId !== productId);
    saveCart();
    renderCart();
    if (state.currentView === 'checkout') renderCheckout();
    if (product) showToast(`"${product.name}" dihapus dari keranjang.`, 'success');
  }

  function clearCart() {
    if (state.cart.length === 0) return;
    state.cart = [];
    saveCart();
    renderCart();
    if (state.currentView === 'checkout') renderCheckout();
    showToast('Keranjang belanja telah dikosongkan.', 'success');
  }

  function renderCart() {
    const { detailedItems, totalQty, subtotal, shippingFee, grandTotal } = getCartMetrics();

    dom.cartCountBadge.textContent = totalQty;
    dom.cartDrawerSubtitle.textContent = `${totalQty} produk dipilih`;

    // Free shipping progress
    const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_MIN) * 100));
    dom.cartShippingFill.style.width = `${progressPct}%`;
    if (subtotal === 0) {
      dom.cartShippingText.innerHTML = `Belanja minimal <strong>${formatRupiah(FREE_SHIPPING_MIN)}</strong> untuk <strong>Gratis Ongkir</strong>!`;
    } else if (subtotal >= FREE_SHIPPING_MIN) {
      dom.cartShippingText.innerHTML = `Selamat! Kamu mendapatkan <strong>Gratis Ongkir</strong>.`;
    } else {
      const remaining = FREE_SHIPPING_MIN - subtotal;
      dom.cartShippingText.innerHTML = `Tambah <strong>${formatRupiah(remaining)}</strong> lagi untuk <strong>Gratis Ongkir</strong>!`;
    }

    if (detailedItems.length === 0) {
      dom.cartItemsContainer.innerHTML = '';
      dom.cartItemsContainer.hidden = true;
      dom.cartEmptyState.hidden = false;
      dom.cartFooter.hidden = true;
      return;
    }

    dom.cartEmptyState.hidden = true;
    dom.cartItemsContainer.hidden = false;
    dom.cartFooter.hidden = false;

    dom.cartItemsContainer.innerHTML = detailedItems
      .map(
        (item) => `
        <div class="cart-item">
          <img src="${item.image}" alt="${escapeHtml(item.name)}" class="cart-item-img">
          <div class="cart-item-details">
            <div class="cart-item-top">
              <strong>${escapeHtml(item.name)}</strong>
              <button type="button" class="cart-remove-btn" data-cart-remove="${item.id}" aria-label="Hapus ${escapeHtml(item.name)}">Hapus</button>
            </div>
            <span class="cart-item-unit">${formatRupiah(item.price)} / pcs</span>
            <div class="cart-item-bottom">
              <div class="qty-control">
                <button type="button" class="qty-btn" data-cart-dec="${item.id}" aria-label="Kurangi jumlah">−</button>
                <span class="qty-value">${item.qty}</span>
                <button type="button" class="qty-btn" data-cart-inc="${item.id}" aria-label="Tambah jumlah">+</button>
              </div>
              <span class="cart-item-subtotal">${formatRupiah(item.lineTotal)}</span>
            </div>
          </div>
        </div>
      `
      )
      .join('');

    dom.cartSubtotalDisplay.textContent = formatRupiah(subtotal);
    dom.cartShippingDisplay.textContent = shippingFee === 0 ? 'Gratis (Rp0)' : formatRupiah(shippingFee);
    dom.cartTotalDisplay.textContent = formatRupiah(grandTotal);
  }

  function openCartDrawer() {
    dom.cartOverlay.hidden = false;
    requestAnimationFrame(() => {
      dom.cartOverlay.classList.add('open');
      dom.cartDrawer.classList.add('open');
      dom.cartDrawer.setAttribute('aria-hidden', 'false');
    });
  }

  function closeCartDrawer() {
    dom.cartOverlay.classList.remove('open');
    dom.cartDrawer.classList.remove('open');
    dom.cartDrawer.setAttribute('aria-hidden', 'true');
    setTimeout(() => {
      dom.cartOverlay.hidden = true;
    }, 260);
  }

  /* ---------- Checkout & Simulated Transaction ---------- */
  function renderCheckout() {
    const { detailedItems, totalQty, subtotal, shippingFee, grandTotal } = getCartMetrics();

    if (detailedItems.length === 0) {
      dom.checkoutEmptyState.hidden = false;
      dom.checkoutContent.hidden = true;
      return;
    }

    dom.checkoutEmptyState.hidden = true;
    dom.checkoutContent.hidden = false;

    dom.checkoutSummaryItems.innerHTML = detailedItems
      .map(
        (item) => `
        <div class="summary-item">
          <img src="${item.image}" alt="${escapeHtml(item.name)}">
          <div class="summary-item-info">
            <strong>${escapeHtml(item.name)}</strong>
            <small>${item.qty} x ${formatRupiah(item.price)}</small>
          </div>
          <strong>${formatRupiah(item.lineTotal)}</strong>
        </div>
      `
      )
      .join('');

    dom.checkoutTotalItems.textContent = `${totalQty} pcs`;
    dom.checkoutSubtotal.textContent = formatRupiah(subtotal);
    dom.checkoutShipping.textContent = shippingFee === 0 ? 'Gratis (Rp0)' : formatRupiah(shippingFee);
    dom.checkoutShippingNote.textContent =
      shippingFee === 0
        ? 'Gratis ongkir berhasil diterapkan!'
        : `Tambah ${formatRupiah(FREE_SHIPPING_MIN - subtotal)} lagi untuk gratis ongkir.`;
    dom.checkoutGrandTotal.textContent = formatRupiah(grandTotal);
  }

  function clearFormErrors(formEl) {
    formEl.querySelectorAll('.invalid').forEach((el) => el.classList.remove('invalid'));
    formEl.querySelectorAll('.field-error').forEach((el) => {
      el.textContent = '';
    });
  }

  function setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    if (input) input.classList.add('invalid');
    if (errorEl) errorEl.textContent = message;
  }

  function handleCheckoutSubmit(event) {
    event.preventDefault();
    const { detailedItems, totalQty, subtotal, shippingFee, grandTotal } = getCartMetrics();
    if (detailedItems.length === 0) {
      showToast('Keranjang masih kosong!', 'error');
      return;
    }

    clearFormErrors(dom.checkoutForm);

    const nameVal = document.getElementById('customerName').value.trim();
    const phoneVal = document.getElementById('customerPhone').value.trim();
    const addressVal = document.getElementById('customerAddress').value.trim();
    const notesVal = document.getElementById('orderNotes').value.trim();
    const paymentRadio = dom.checkoutForm.querySelector('input[name="paymentMethod"]:checked');
    const paymentMethod = paymentRadio ? paymentRadio.value : '';

    let isValid = true;

    if (nameVal.length < 3) {
      setFieldError('customerName', 'customerNameError', 'Nama lengkap minimal 3 karakter.');
      isValid = false;
    }

    const cleanPhone = phoneVal.replace(/[\s\-()]/g, '');
    if (!/^(\+62|62|0)8[0-9]{7,12}$/.test(cleanPhone)) {
      setFieldError('customerPhone', 'customerPhoneError', 'Masukkan nomor WhatsApp valid (contoh: 081234567890).');
      isValid = false;
    }

    if (addressVal.length < 10) {
      setFieldError('customerAddress', 'customerAddressError', 'Masukkan alamat pengiriman lengkap minimal 10 karakter.');
      isValid = false;
    }

    if (!paymentMethod) {
      document.getElementById('paymentMethodError').textContent = 'Pilih salah satu metode pembayaran.';
      isValid = false;
    }

    if (!isValid) {
      showToast('Mohon periksa kembali data formulir checkout.', 'error');
      return;
    }

    // Loading state simulation
    const btnText = dom.placeOrderBtn.querySelector('.btn-text');
    const btnSpinner = dom.placeOrderBtn.querySelector('.btn-spinner');
    dom.placeOrderBtn.disabled = true;
    btnText.textContent = 'Memproses Pesanan...';
    btnSpinner.hidden = false;

    setTimeout(() => {
      const orderStatus = paymentMethod === 'COD' ? 'Pesanan Berhasil' : 'Menunggu Pembayaran';
      const newOrder = {
        id: generateOrderId(),
        createdAt: formatDateTimeIndo(new Date()),
        customerName: nameVal,
        customerPhone: phoneVal,
        customerAddress: addressVal,
        orderNotes: notesVal || '-',
        paymentMethod,
        items: detailedItems.map((i) => ({
          id: i.id,
          name: i.name,
          price: i.price,
          qty: i.qty,
          lineTotal: i.lineTotal,
          image: i.image,
        })),
        totalItems: totalQty,
        subtotal,
        shippingFee,
        grandTotal,
        status: orderStatus,
      };

      state.orders.unshift(newOrder);
      writeStorage(STORAGE_KEYS.ORDERS, state.orders);
      updateHistoryBadge();

      state.cart = [];
      saveCart();
      renderCart();

      state.activeOrderId = newOrder.id;
      dom.checkoutForm.reset();

      dom.placeOrderBtn.disabled = false;
      btnText.textContent = 'Buat Pesanan';
      btnSpinner.hidden = true;

      showToast(`Pesanan ${newOrder.id} berhasil dibuat!`, 'success');
      navigateTo('confirmation');
    }, 650);
  }

  /* ---------- Order Confirmation & Transaction History ---------- */
  function renderConfirmation(orderId) {
    const order = state.orders.find((o) => o.id === orderId) || state.orders[0];

    if (!order) {
      dom.confirmationContainer.innerHTML = `
        <div class="empty-state">
          <h3>Belum Ada Detail Transaksi</h3>
          <p>Silakan lakukan pemesanan melalui keranjang belanja terlebih dahulu.</p>
          <button type="button" class="btn btn-primary" data-nav="products">Belanja Sekarang</button>
        </div>
      `;
      return;
    }

    const isSuccess = order.status === 'Pesanan Berhasil';
    const statusClass = isSuccess ? 'status-success' : 'status-pending';

    dom.confirmationContainer.innerHTML = `
      <div class="confirmation-hero">
        <div class="confirmation-check" aria-hidden="true">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
        <h1 id="confirmationTitle">${isSuccess ? 'Pesanan Dikonfirmasi!' : 'Pesanan Berhasil Dibuat!'}</h1>
        <p style="color: var(--brown-700); margin-bottom: 14px;">
          Terima kasih <strong>${escapeHtml(order.customerName)}</strong>, rincian simulasi transaksimu tercatat di bawah ini.
        </p>
        <span class="status-badge ${statusClass}">Status: ${escapeHtml(order.status)}</span>
      </div>

      <div class="order-meta-grid">
        <div class="order-meta-item">
          <small>Nomor Transaksi</small>
          <strong>${escapeHtml(order.id)}</strong>
        </div>
        <div class="order-meta-item">
          <small>Tanggal Pemesanan</small>
          <strong>${escapeHtml(order.createdAt)}</strong>
        </div>
        <div class="order-meta-item">
          <small>Metode Pembayaran</small>
          <strong>${escapeHtml(order.paymentMethod)}</strong>
        </div>
        <div class="order-meta-item">
          <small>Nomor WhatsApp</small>
          <strong>${escapeHtml(order.customerPhone)}</strong>
        </div>
        <div class="order-meta-item" style="grid-column: 1 / -1;">
          <small>Alamat Pengiriman</small>
          <strong>${escapeHtml(order.customerAddress)}</strong>
        </div>
        <div class="order-meta-item" style="grid-column: 1 / -1;">
          <small>Catatan Pesanan</small>
          <strong>${escapeHtml(order.orderNotes)}</strong>
        </div>
      </div>

      <div class="confirmation-items">
        <h3>Rincian Produk (${order.totalItems} pcs)</h3>
        <div class="summary-items" style="max-height:none;">
          ${order.items
            .map(
              (item) => `
              <div class="summary-item">
                <img src="${item.image}" alt="${escapeHtml(item.name)}">
                <div class="summary-item-info">
                  <strong>${escapeHtml(item.name)}</strong>
                  <small>${item.qty} x ${formatRupiah(item.price)}</small>
                </div>
                <strong>${formatRupiah(item.lineTotal)}</strong>
              </div>
            `
            )
            .join('')}
        </div>
      </div>

      <div class="summary-totals">
        <div class="summary-row">
          <span>Subtotal Produk</span>
          <strong>${formatRupiah(order.subtotal)}</strong>
        </div>
        <div class="summary-row">
          <span>Ongkos Kirim</span>
          <strong>${order.shippingFee === 0 ? 'Gratis (Rp0)' : formatRupiah(order.shippingFee)}</strong>
        </div>
        <div class="summary-row total">
          <span>Total Pembayaran</span>
          <strong>${formatRupiah(order.grandTotal)}</strong>
        </div>
      </div>

      <div class="confirmation-actions">
        ${
          !isSuccess
            ? `<button type="button" class="btn btn-primary" id="simulatePayBtn" data-order-id="${order.id}">Simulasikan Sudah Bayar</button>`
            : ''
        }
        <button type="button" class="btn ${isSuccess ? 'btn-primary' : 'btn-outline'}" data-nav="home">
          Kembali ke Halaman Utama
        </button>
        <button type="button" class="btn btn-outline" data-nav="history">
          Lihat Riwayat Transaksi
        </button>
      </div>
    `;

    const simBtn = document.getElementById('simulatePayBtn');
    if (simBtn) {
      simBtn.addEventListener('click', () => markOrderAsPaid(order.id));
    }
  }

  function markOrderAsPaid(orderId) {
    const order = state.orders.find((o) => o.id === orderId);
    if (!order) return;
    order.status = 'Pesanan Berhasil';
    writeStorage(STORAGE_KEYS.ORDERS, state.orders);
    showToast(`Pembayaran simulasi ${order.id} berhasil dikonfirmasi!`, 'success');
    if (state.currentView === 'confirmation') renderConfirmation(orderId);
    if (state.currentView === 'history') renderHistory();
  }

  function updateHistoryBadge() {
    dom.historyCountBadge.textContent = state.orders.length;
  }

  function renderHistory() {
    updateHistoryBadge();

    if (state.orders.length === 0) {
      dom.historyToolbar.hidden = true;
      dom.historyList.innerHTML = '';
      dom.historyEmptyState.hidden = false;
      return;
    }

    dom.historyEmptyState.hidden = true;
    dom.historyToolbar.hidden = false;
    dom.historySummaryText.textContent = `${state.orders.length} transaksi tersimpan di LocalStorage`;

    dom.historyList.innerHTML = state.orders
      .map((order) => {
        const isSuccess = order.status === 'Pesanan Berhasil';
        const statusClass = isSuccess ? 'status-success' : 'status-pending';
        const itemSummary = order.items.map((i) => `${i.name} (${i.qty}x)`).join(', ');

        return `
          <article class="history-card">
            <div class="history-card-main">
              <div class="history-card-top">
                <strong>${escapeHtml(order.id)}</strong>
                <span class="status-badge ${statusClass}">${escapeHtml(order.status)}</span>
              </div>
              <p class="history-card-items">${escapeHtml(itemSummary)}</p>
              <span class="history-card-meta">${escapeHtml(order.createdAt)} • ${escapeHtml(order.paymentMethod)} • a.n. ${escapeHtml(order.customerName)}</span>
            </div>
            <div class="history-card-actions">
              <span class="history-total">${formatRupiah(order.grandTotal)}</span>
              ${
                !isSuccess
                  ? `<button type="button" class="btn btn-primary btn-sm" data-pay-order="${order.id}">Bayar (Simulasi)</button>`
                  : ''
              }
              <button type="button" class="btn btn-outline btn-sm" data-view-order="${order.id}">Detail</button>
              <button type="button" class="btn btn-outline btn-sm" data-reorder="${order.id}">Pesan Lagi</button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function reorderItems(orderId) {
    const order = state.orders.find((o) => o.id === orderId);
    if (!order) return;
    order.items.forEach((item) => {
      const existing = state.cart.find((c) => c.productId === item.id);
      if (existing) {
        existing.qty += item.qty;
      } else {
        state.cart.push({ productId: item.id, qty: item.qty });
      }
    });
    saveCart();
    renderCart();
    openCartDrawer();
    showToast('Produk dari riwayat pesanan ditambahkan ke keranjang!', 'success');
  }

  /* ---------- Feedback & Testimonials ---------- */
  const RATING_LABELS = {
    1: '1 / 5 (Kurang Puas)',
    2: '2 / 5 (Cukup)',
    3: '3 / 5 (Lumayan)',
    4: '4 / 5 (Puas)',
    5: '5 / 5 (Sangat Puas)',
  };

  function setStarRating(rating) {
    state.selectedRating = rating;
    dom.starRatingInput.querySelectorAll('.star-btn').forEach((btn) => {
      const btnVal = Number(btn.dataset.rating);
      btn.classList.toggle('active', btnVal <= rating);
    });
    dom.starRatingLabel.textContent = RATING_LABELS[rating] || '5 / 5';
  }

  function renderFeedbacks() {
    const list = state.feedbacks;
    const total = list.length;
    const avg = total > 0 ? (list.reduce((sum, f) => sum + Number(f.rating), 0) / total).toFixed(1) : '5.0';

    dom.averageRatingPill.innerHTML = `
      <span class="star-gold">★</span>
      <strong>${avg}</strong>
      <span>dari <span id="totalReviewCount">${total}</span> ulasan</span>
    `;

    dom.testimonialsList.innerHTML = list
      .map((fb) => {
        const initial = escapeHtml(fb.name.charAt(0).toUpperCase());
        const stars = '★'.repeat(fb.rating) + '☆'.repeat(5 - fb.rating);
        return `
          <article class="testimonial-card">
            <div class="testimonial-top">
              <div class="testimonial-author">
                <span class="avatar-circle" aria-hidden="true">${initial}</span>
                <div>
                  <strong>${escapeHtml(fb.name)}</strong>
                  <small>${escapeHtml(fb.date)}</small>
                </div>
              </div>
              <span class="testimonial-stars" aria-label="${fb.rating} dari 5 bintang">${stars}</span>
            </div>
            <p class="testimonial-text">“${escapeHtml(fb.comment)}”</p>
          </article>
        `;
      })
      .join('');
  }

  function handleFeedbackSubmit(event) {
    event.preventDefault();
    clearFormErrors(dom.feedbackForm);

    const nameVal = document.getElementById('feedbackName').value.trim();
    const commentVal = document.getElementById('feedbackComment').value.trim();

    let valid = true;
    if (nameVal.length < 2) {
      setFieldError('feedbackName', 'feedbackNameError', 'Nama minimal 2 karakter.');
      valid = false;
    }
    if (commentVal.length < 6) {
      setFieldError('feedbackComment', 'feedbackCommentError', 'Komentar minimal 6 karakter.');
      valid = false;
    }
    if (!valid) return;

    const newFeedback = {
      id: `fb-${Date.now()}`,
      name: nameVal,
      rating: state.selectedRating,
      comment: commentVal,
      date: formatDateIndo(new Date()),
    };

    state.feedbacks.unshift(newFeedback);
    writeStorage(STORAGE_KEYS.FEEDBACK, state.feedbacks);
    renderFeedbacks();

    dom.feedbackForm.reset();
    setStarRating(5);
    showToast('Terima kasih! Feedback kamu sudah ditampilkan.', 'success');
  }

  /* ---------- Contact Form ---------- */
  function handleContactSubmit(event) {
    event.preventDefault();
    clearFormErrors(dom.contactForm);

    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const message = document.getElementById('contactMessage').value.trim();

    let valid = true;
    if (name.length < 2) {
      setFieldError('contactName', 'contactNameError', 'Masukkan nama kamu.');
      valid = false;
    }
    if (email.length < 5) {
      setFieldError('contactEmail', 'contactEmailError', 'Masukkan email atau nomor WhatsApp aktif.');
      valid = false;
    }
    if (message.length < 8) {
      setFieldError('contactMessage', 'contactMessageError', 'Pesan minimal 8 karakter.');
      valid = false;
    }
    if (!valid) return;

    dom.contactForm.reset();
    showToast('Pesan berhasil terkirim! Tim SnackHub akan segera merespons (simulasi).', 'success');
  }

  /* ---------- Event Delegation & Listeners ---------- */
  function bindEvents() {
    // Scroll shadow on navbar
    window.addEventListener('scroll', () => {
      dom.navbar.classList.toggle('scrolled', window.scrollY > 12);
    });

    // Global click delegation for navigation, add-to-cart, category jump, and product detail
    document.addEventListener('click', (event) => {
      const navTarget = event.target.closest('[data-nav]');
      if (navTarget) {
        event.preventDefault();
        navigateTo(navTarget.dataset.nav);
        return;
      }

      const catJump = event.target.closest('[data-category-jump]');
      if (catJump) {
        state.selectedCategory = catJump.dataset.categoryJump;
        state.searchQuery = '';
        dom.productSearchInput.value = '';
        renderCatalog();
        navigateTo('products');
        return;
      }

      const addBtn = event.target.closest('[data-add-id]');
      if (addBtn) {
        addToCart(addBtn.dataset.addId);
        return;
      }

      const detailTarget = event.target.closest('[data-detail-id]');
      if (detailTarget) {
        openProductModal(detailTarget.dataset.detailId);
        return;
      }
    });

    // Announcement CTA
    document.querySelector('[data-action="go-products"]')?.addEventListener('click', () => {
      navigateTo('products');
    });

    // Mobile hamburger
    dom.hamburgerBtn.addEventListener('click', () => {
      const isOpen = dom.navMenu.classList.toggle('open');
      dom.hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    });

    // Home special buttons
    document.getElementById('scrollBestSellerBtn')?.addEventListener('click', () => {
      document.getElementById('best-sellers-section')?.scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('promoAddMixBtn')?.addEventListener('click', () => {
      addToCart('paket-mix-snack');
    });

    document.getElementById('promoFilterPaketBtn')?.addEventListener('click', () => {
      state.selectedCategory = 'Paket Hemat';
      renderCatalog();
      navigateTo('products');
    });

    document.getElementById('aboutToTestimonialsBtn')?.addEventListener('click', () => {
      navigateTo('home', { scrollToId: 'testimoni-section' });
    });

    // Catalog search, filter & sort
    dom.productSearchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderCatalog();
    });

    dom.clearSearchBtn.addEventListener('click', () => {
      state.searchQuery = '';
      dom.productSearchInput.value = '';
      renderCatalog();
      dom.productSearchInput.focus();
    });

    dom.productSortSelect.addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderCatalog();
    });

    dom.catalogCategoryPills.addEventListener('click', (e) => {
      const pill = e.target.closest('.pill-btn');
      if (!pill) return;
      state.selectedCategory = pill.dataset.category;
      renderCatalog();
    });

    dom.resetCatalogFilterBtn.addEventListener('click', () => {
      state.selectedCategory = 'all';
      state.searchQuery = '';
      state.sortBy = 'featured';
      dom.productSearchInput.value = '';
      dom.productSortSelect.value = 'featured';
      renderCatalog();
    });

    // Cart Drawer controls
    dom.cartTriggerBtn.addEventListener('click', openCartDrawer);
    dom.closeCartBtn.addEventListener('click', closeCartDrawer);
    dom.cartOverlay.addEventListener('click', closeCartDrawer);
    dom.clearCartBtn.addEventListener('click', clearCart);

    dom.emptyCartShopBtn.addEventListener('click', () => {
      closeCartDrawer();
      navigateTo('products');
    });

    dom.proceedCheckoutBtn.addEventListener('click', () => {
      closeCartDrawer();
      navigateTo('checkout');
    });

    dom.cartItemsContainer.addEventListener('click', (e) => {
      const inc = e.target.closest('[data-cart-inc]');
      if (inc) return updateCartQty(inc.dataset.cartInc, 1);

      const dec = e.target.closest('[data-cart-dec]');
      if (dec) return updateCartQty(dec.dataset.cartDec, -1);

      const rem = e.target.closest('[data-cart-remove]');
      if (rem) return removeFromCart(rem.dataset.cartRemove);
    });

    // Product Detail Modal close
    dom.closeProductModalBtn.addEventListener('click', closeProductModal);
    dom.productModalBackdrop.addEventListener('click', (e) => {
      if (e.target === dom.productModalBackdrop) closeProductModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeCartDrawer();
        closeProductModal();
      }
    });

    // Checkout form
    dom.checkoutForm.addEventListener('submit', handleCheckoutSubmit);

    // History actions
    dom.historyList.addEventListener('click', (e) => {
      const payBtn = e.target.closest('[data-pay-order]');
      if (payBtn) return markOrderAsPaid(payBtn.dataset.payOrder);

      const viewBtn = e.target.closest('[data-view-order]');
      if (viewBtn) {
        state.activeOrderId = viewBtn.dataset.viewOrder;
        navigateTo('confirmation');
        return;
      }

      const reorderBtn = e.target.closest('[data-reorder]');
      if (reorderBtn) return reorderItems(reorderBtn.dataset.reorder);
    });

    dom.clearHistoryBtn.addEventListener('click', () => {
      state.orders = [];
      writeStorage(STORAGE_KEYS.ORDERS, []);
      renderHistory();
      showToast('Semua riwayat transaksi telah dihapus.', 'success');
    });

    // Feedback stars & form
    dom.starRatingInput.addEventListener('click', (e) => {
      const starBtn = e.target.closest('.star-btn');
      if (!starBtn) return;
      setStarRating(Number(starBtn.dataset.rating));
    });

    dom.feedbackForm.addEventListener('submit', handleFeedbackSubmit);
    dom.contactForm.addEventListener('submit', handleContactSubmit);
  }

  /* ---------- Initialization ---------- */
  function init() {
    cacheDom();

    // Hydrate from LocalStorage
    state.cart = readStorage(STORAGE_KEYS.CART, []);
    state.orders = readStorage(STORAGE_KEYS.ORDERS, []);

    const storedFeedback = readStorage(STORAGE_KEYS.FEEDBACK, null);
    if (Array.isArray(storedFeedback) && storedFeedback.length > 0) {
      state.feedbacks = storedFeedback;
    } else {
      state.feedbacks = [...DEFAULT_FEEDBACK];
      writeStorage(STORAGE_KEYS.FEEDBACK, state.feedbacks);
    }

    renderBestSellers();
    renderCatalog();
    renderCart();
    renderFeedbacks();
    updateHistoryBadge();
    setStarRating(5);
    bindEvents();

    // Respect initial URL hash if present
    const initialHash = window.location.hash.replace('#', '').trim();
    if (initialHash) {
      navigateTo(initialHash, { skipHash: true });
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
