document.addEventListener('DOMContentLoaded', () => {
  let state = {
    category: 'Усі',
    goal: 'Усі',
    search: '',
    cart: [],
    reviews: [...INITIAL_REVIEWS]
  };

  const productsGrid = document.getElementById('products-grid');
  const catalogEmpty = document.getElementById('catalog-empty');
  const pricelistTbody = document.getElementById('pricelist-tbody');
  const reviewsGrid = document.getElementById('reviews-grid');
  const cartCount = document.getElementById('cart-count');
  const cartItemsContainer = document.getElementById('cart-items-container');
  const cartTotalPrice = document.getElementById('cart-total-price');

  function showToast(msg) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span class="toast-dot"></span><span>${msg}</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  }

  function renderProducts() {
    if (!productsGrid) return;
    const filtered = PRODUCTS.filter(p => {
      const matchCat = state.category === 'Усі' || p.category === state.category;
      const matchGoal = state.goal === 'Усі' || p.goals.includes(state.goal);
      const q = state.search.trim().toLowerCase();
      const matchSearch = !q || p.name.toLowerCase().includes(q) || p.subtitle.toLowerCase().includes(q);
      return matchCat && matchGoal && matchSearch;
    });

    if (filtered.length === 0) {
      productsGrid.innerHTML = '';
      if (catalogEmpty) catalogEmpty.hidden = false;
      return;
    }
    if (catalogEmpty) catalogEmpty.hidden = true;

    productsGrid.innerHTML = filtered.map(p => `
      <article class="product-card" data-id="${p.id}">
        <div class="product-media">
          ${p.badge ? `<span class="badge badge-accent product-badge-pos">${p.badge}</span>` : ''}
          <span class="product-category-tag">${p.category}</span>
          <img src="${p.image}" alt="${p.name}" class="product-img" loading="lazy" />
        </div>
        <div class="product-body">
          <div class="product-goals">
            ${p.goals.map(g => `<span class="goal-tag">${g}</span>`).join('')}
          </div>
          <h3 class="product-title">${p.name}</h3>
          <p class="product-subtitle">${p.subtitle}</p>
          <span class="card-specs-hint">Натисніть для деталей та БЖВ</span>
          <div class="product-footer">
            <span class="product-price">${p.price.toLocaleString('uk-UA')} грн</span>
            <button type="button" class="add-to-cart-btn" data-add-id="${p.id}">У кошик</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  function renderPriceList() {
    if (!pricelistTbody) return;
    const rows = PRODUCTS.map(p => `
      <tr>
        <td class="pricelist-name">${p.shortName}</td>
        <td>${p.weightOrSpec}</td>
        <td>${p.goals.join(', ')}</td>
        <td class="text-right"><strong>${p.price.toLocaleString('uk-UA')} грн</strong></td>
        <td class="text-right">
          <button type="button" class="table-add-btn" data-add-id="${p.id}" aria-label="Додати ${p.shortName}">+</button>
        </td>
      </tr>
    `).join('');

    const bundleRow = `
      <tr class="pricelist-bundle-row">
        <td class="pricelist-name">${FEATURED_BUNDLE.name}</td>
        <td>Whey + Creatine + Шейкер</td>
        <td>Маса, Сила</td>
        <td class="text-right"><strong>${FEATURED_BUNDLE.price.toLocaleString('uk-UA')} грн</strong></td>
        <td class="text-right">
          <button type="button" class="table-add-btn" data-add-bundle="true">+</button>
        </td>
      </tr>
    `;
    pricelistTbody.innerHTML = rows + bundleRow;
  }

  function renderReviews() {
    if (!reviewsGrid) return;
    reviewsGrid.innerHTML = state.reviews.map(r => `
      <article class="review-card">
        <div class="review-top">
          <span class="review-stars">${Number(r.rating).toFixed(1)} ★</span>
          <span class="review-date">${r.date}</span>
        </div>
        <p class="review-text">«${r.text}»</p>
        <div class="review-footer">
          <strong class="review-author">${r.author}</strong>
          <span class="review-meta">${r.city || 'Львів'}</span>
          <span class="review-product-tag">${r.tag}</span>
        </div>
      </article>
    `).join('');
  }

  function addToCart(item) {
    const key = `${item.id}::${item.variant}`;
    const existing = state.cart.find(c => c.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ ...item, key, qty: 1 });
    }
    updateCartUI();
    showToast(`Додано в кошик: ${item.name}`);
  }

  function updateCartUI() {
    const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
    const totalSum = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    if (cartCount) cartCount.textContent = totalQty;
    if (cartTotalPrice) cartTotalPrice.textContent = `${totalSum.toLocaleString('uk-UA')} грн`;

    if (!cartItemsContainer) return;
    if (state.cart.length === 0) {
      cartItemsContainer.innerHTML = `<div class="cart-empty"><p>Ваш кошик поки порожній.</p></div>`;
      return;
    }
    cartItemsContainer.innerHTML = state.cart.map(item => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img" />
        <div class="cart-item-info">
          <div class="cart-item-top">
            <span class="cart-item-title">${item.name}</span>
            <button type="button" class="cart-item-remove" data-remove-key="${item.key}">&times;</button>
          </div>
          <span class="cart-item-variant">${item.variant}</span>
          <div class="cart-item-bottom">
            <div class="qty-control">
              <button type="button" class="qty-btn" data-dec-key="${item.key}">−</button>
              <span class="qty-value">${item.qty}</span>
              <button type="button" class="qty-btn" data-inc-key="${item.key}">+</button>
            </div>
            <span class="cart-item-subtotal">${(item.price * item.qty).toLocaleString('uk-UA')} грн</span>
          </div>
        </div>
      </div>
    `).join('');
  }

  function openProductModal(productId) {
    const p = PRODUCTS.find(x => x.id === productId);
    const modal = document.getElementById('product-modal');
    const body = document.getElementById('modal-body-content');
    if (!p || !modal || !body) return;

    let selectedVariant = p.defaultVariant;
    body.innerHTML = `
      <div class="modal-grid">
        <div class="modal-img-wrap"><img src="${p.image}" alt="${p.name}" /></div>
        <div class="modal-info-col">
          <h3 class="modal-title" id="modal-product-title">${p.name}</h3>
          <div class="modal-price">${p.price.toLocaleString('uk-UA')} грн</div>
          <p class="modal-desc">${p.description}</p>
          <div class="variant-selector">
            <span class="variant-label">${p.variantLabel}:</span>
            <div class="variant-pills">
              ${p.variants.map(v => `<button type="button" class="variant-pill ${v === selectedVariant ? 'active' : ''}" data-variant="${v}">${v}</button>`).join('')}
            </div>
          </div>
          <div class="specs-table-box">
            <div class="specs-table-title">${p.specsTitle}</div>
            <table class="specs-table">
              <tbody>${p.specs.map(s => `<tr><td>${s.label}</td><td>${s.value}</td></tr>`).join('')}</tbody>
            </table>
          </div>
          <div class="modal-buy-row">
            <button type="button" id="modal-add-btn" class="btn btn-primary btn-lg btn-block">Додати в кошик</button>
          </div>
        </div>
      </div>
    `;
    modal.hidden = false;

    body.querySelectorAll('.variant-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        body.querySelectorAll('.variant-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedVariant = btn.dataset.variant;
      });
    });

    document.getElementById('modal-add-btn')?.addEventListener('click', () => {
      addToCart({ id: p.id, name: p.shortName, price: p.price, variant: selectedVariant, image: p.image });
      modal.hidden = true;
    });
  }

  document.body.addEventListener('click', e => {
    const addBtn = e.target.closest('[data-add-id]');
    if (addBtn) {
      e.stopPropagation();
      const p = PRODUCTS.find(x => x.id === addBtn.dataset.addId);
      if (p) addToCart({ id: p.id, name: p.shortName, price: p.price, variant: p.defaultVariant, image: p.image });
      return;
    }
    if (e.target.closest('[data-add-bundle]') || e.target.closest('#add-bundle-btn')) {
      addToCart({
        id: FEATURED_BUNDLE.id,
        name: FEATURED_BUNDLE.name,
        price: FEATURED_BUNDLE.price,
        variant: FEATURED_BUNDLE.defaultVariant,
        image: FEATURED_BUNDLE.image
      });
      return;
    }
    const card = e.target.closest('.product-card');
    if (card) {
      openProductModal(card.dataset.id);
      return;
    }
    const inc = e.target.closest('[data-inc-key]');
    if (inc) {
      const item = state.cart.find(c => c.key === inc.dataset.incKey);
      if (item) { item.qty += 1; updateCartUI(); }
    }
    const dec = e.target.closest('[data-dec-key]');
    if (dec) {
      const idx = state.cart.findIndex(c => c.key === dec.dataset.decKey);
      if (idx > -1) {
        if (state.cart[idx].qty > 1) state.cart[idx].qty -= 1;
        else state.cart.splice(idx, 1);
        updateCartUI();
      }
    }
    const rem = e.target.closest('[data-remove-key]');
    if (rem) {
      state.cart = state.cart.filter(c => c.key !== rem.dataset.removeKey);
      updateCartUI();
    }
  });

  document.querySelectorAll('#category-filters .filter-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#category-filters .filter-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.category = btn.dataset.category;
      renderProducts();
    });
  });

  document.querySelectorAll('#goal-filters .goal-chip, .hero-goal-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const g = btn.dataset.goal;
      state.goal = g;
      document.querySelectorAll('#goal-filters .goal-chip').forEach(b => b.classList.toggle('active', b.dataset.goal === g));
      renderProducts();
      if (btn.classList.contains('hero-goal-btn')) {
        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  document.getElementById('header-search')?.addEventListener('input', e => {
    state.search = e.target.value;
    renderProducts();
  });

  document.getElementById('empty-reset-btn')?.addEventListener('click', () => {
    state.category = 'Усі';
    state.goal = 'Усі';
    state.search = '';
    renderProducts();
  });

  document.getElementById('modal-close-btn')?.addEventListener('click', () => {
    document.getElementById('product-modal').hidden = true;
  });

  const cartDrawer = document.getElementById('cart-drawer');
  const cartBackdrop = document.getElementById('cart-backdrop');
  document.getElementById('cart-toggle-btn')?.addEventListener('click', () => {
    cartDrawer.hidden = false;
    cartBackdrop.hidden = false;
  });
  [document.getElementById('cart-close-btn'), cartBackdrop].forEach(el => {
    el?.addEventListener('click', () => {
      cartDrawer.hidden = true;
      cartBackdrop.hidden = true;
    });
  });

  document.getElementById('checkout-form')?.addEventListener('submit', e => {
    e.preventDefault();
    if (state.cart.length === 0) return showToast('Додайте товари у кошик');
    state.cart = [];
    updateCartUI();
    document.getElementById('checkout-form').hidden = true;
    const conf = document.getElementById('order-confirmation');
    if (conf) {
      conf.hidden = false;
      document.getElementById('order-confirmation-details').textContent = 'Менеджер LIFTLAB зв’яжеться з вами найближчим часом.';
    }
  });

  document.getElementById('continue-shopping-btn')?.addEventListener('click', () => {
    document.getElementById('order-confirmation').hidden = true;
    document.getElementById('checkout-form').hidden = false;
    cartDrawer.hidden = true;
    cartBackdrop.hidden = true;
  });

  document.getElementById('toggle-review-form-btn')?.addEventListener('click', () => {
    const panel = document.getElementById('review-form-panel');
    if (panel) panel.hidden = !panel.hidden;
  });

  document.getElementById('review-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const author = document.getElementById('rev-author').value.trim();
    const text = document.getElementById('rev-text').value.trim();
    if (!author || !text) return;
    state.reviews.unshift({
      id: 'rev-' + Date.now(),
      author,
      city: 'Львів',
      tag: document.getElementById('rev-product').value,
      rating: document.getElementById('rev-rating').value,
      date: '11.12.2026',
      text
    });
    renderReviews();
    e.target.reset();
    document.getElementById('review-form-panel').hidden = true;
    showToast('Дякуємо! Відгук опубліковано.');
  });

  document.getElementById('consultation-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const fb = document.getElementById('consult-feedback');
    if (fb) {
      fb.hidden = false;
      fb.className = 'form-feedback is-success';
      fb.textContent = 'Заявку прийнято! Наш спеціаліст у Львові зв’яжеться з вами протягом 15 хвилин.';
    }
    e.target.reset();
  });

  renderProducts();
  renderPriceList();
  renderReviews();
  updateCartUI();
});
