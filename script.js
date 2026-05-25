/**
 * NEXORA — SCRIPT.JS
 * Premium eCommerce Platform — 2026 Edition
 * Vanilla JavaScript | No Dependencies
 */

// ═════════════════════════════════════════════════════════════════
// ⚙️ CONFIGURATION & DATA
// ═════════════════════════════════════════════════════════════════

const CONFIG = {
  LOADER_DURATION: 1800,
  TOAST_DURATION: 3500,
  CART_STORAGE_KEY: 'nexora_cart',
  THEME_STORAGE_KEY: 'nexora_theme',
  SCROLL_THRESHOLD: 50
}

// Sample product database
const PRODUCTS = [
  {
    id: 1,
    name: 'Premium Wireless Headphones',
    category: 'audio',
    price: 199.99,
    originalPrice: 299.99,
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
    rating: 5,
    reviews: 234,
    badge: 'sale',
    description: 'High-quality sound with active noise cancellation.',
    tags: ['audio', 'wireless', 'noise-cancelling']
  },
  {
    id: 2,
    name: 'Smart Watch Ultra',
    category: 'wearables',
    price: 349.99,
    originalPrice: null,
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
    rating: 5,
    reviews: 512,
    badge: 'new',
    description: 'Latest wearable technology with health tracking.',
    tags: ['wearables', 'health', 'smart']
  },
  {
    id: 3,
    name: 'Pro Camera Lens',
    category: 'photography',
    price: 599.99,
    originalPrice: 799.99,
    image:
      'https://images.unsplash.com/photo-1606933248051-5ce98adc9d2f?w=500&h=500&fit=crop',
    rating: 5,
    reviews: 189,
    badge: 'trending',
    description: 'Professional-grade camera lens for stunning photos.',
    tags: ['photography', 'camera', 'lens']
  },
  {
    id: 4,
    name: 'Smart Home Hub',
    category: 'home',
    price: 129.99,
    originalPrice: null,
    image:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=500&fit=crop',
    rating: 4,
    reviews: 421,
    badge: null,
    description: 'Control all your smart home devices from one hub.',
    tags: ['home', 'smart', 'automation']
  },
  {
    id: 5,
    name: 'Portable Speaker',
    category: 'audio',
    price: 89.99,
    originalPrice: 129.99,
    image:
      'https://images.unsplash.com/photo-1589003077984-894e133dabab?w=500&h=500&fit=crop',
    rating: 5,
    reviews: 678,
    badge: 'sale',
    description: 'Compact speaker with powerful sound quality.',
    tags: ['audio', 'portable', 'wireless']
  },
  {
    id: 6,
    name: 'Fitness Tracker',
    category: 'wearables',
    price: 149.99,
    originalPrice: null,
    image:
      'https://images.unsplash.com/photo-1576243345690-4e4b79b63288?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    rating: 4,
    reviews: 345,
    badge: null,
    description: 'Track your workouts and daily activities.',
    tags: ['wearables', 'fitness', 'health']
  },
  {
    id: 7,
    name: 'LED Ring Light',
    category: 'photography',
    price: 79.99,
    originalPrice: 99.99,
    image:
      'https://plus.unsplash.com/premium_photo-1684611913202-479ff05703da?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    rating: 5,
    reviews: 256,
    badge: 'sale',
    description: 'Perfect lighting for content creation.',
    tags: ['photography', 'lighting', 'content']
  },
  {
    id: 8,
    name: 'Smart Thermostat',
    category: 'home',
    price: 249.99,
    originalPrice: null,
    image:
      'https://images.unsplash.com/photo-1545456537-21b8142e0f42?w=500&h=500&fit=crop',
    rating: 5,
    reviews: 432,
    badge: 'new',
    description: 'Energy-efficient temperature control.',
    tags: ['home', 'smart', 'thermostat']
  },
  {
    id: 9,
    name: 'Wireless Charging Pad',
    category: 'lifestyle',
    price: 49.99,
    originalPrice: 69.99,
    image:
      'https://images.unsplash.com/photo-1617975316514-69cd7e16c2a4?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    rating: 4,
    reviews: 567,
    badge: 'sale',
    description: 'Fast charging for all compatible devices.',
    tags: ['lifestyle', 'charging', 'wireless']
  },
  {
    id: 10,
    name: 'Premium Coffee Maker',
    category: 'lifestyle',
    price: 279.99,
    originalPrice: null,
    image:
      'https://images.unsplash.com/photo-1565452344518-47faca79dc69?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    rating: 5,
    reviews: 298,
    badge: null,
    description: 'Barista-quality coffee at home.',
    tags: ['lifestyle', 'kitchen', 'coffee']
  },
  {
    id: 11,
    name: 'Noise-Cancelling Earbuds',
    category: 'audio',
    price: 159.99,
    originalPrice: 199.99,
    image:
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=500&fit=crop',
    rating: 5,
    reviews: 891,
    badge: 'trending',
    description: 'Crystal clear sound with comfort fit.',
    tags: ['audio', 'earbuds', 'noise-cancelling']
  },
  {
    id: 12,
    name: 'Gaming Keyboard',
    category: 'lifestyle',
    price: 129.99,
    originalPrice: 179.99,
    image:
      'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=1565&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    rating: 4,
    reviews: 445,
    badge: 'sale',
    description: 'Mechanical switches with RGB lighting.',
    tags: ['lifestyle', 'gaming', 'keyboard']
  }
]

const CATEGORIES = [
  { id: 'audio', name: 'Audio', emoji: '🎵', count: 3 },
  { id: 'wearables', name: 'Wearables', emoji: '⌚', count: 2 },
  { id: 'photography', name: 'Photography', emoji: '📷', count: 2 },
  { id: 'home', name: 'Home', emoji: '🏠', count: 2 },
  { id: 'lifestyle', name: 'Lifestyle', emoji: '✨', count: 3 }
]

const TESTIMONIALS = [
  {
    text: 'Best shopping experience ever. Fast delivery and amazing customer support!',
    author: 'Sarah Chen',
    handle: '@sarahchen',
    avatar: '👩‍💼',
    rating: 5
  },
  {
    text: 'Love the AI recommendations. It knows exactly what I need!',
    author: 'Marcus Johnson',
    handle: '@mjohnson',
    avatar: '👨‍💻',
    rating: 5
  },
  {
    text: 'Quality products, fair prices, and easy returns. Highly recommend!',
    author: 'Elena Rodriguez',
    handle: '@erodriguez',
    avatar: '👩‍🎨',
    rating: 5
  },
  {
    text: 'The user interface is so intuitive. Shopping has never been easier.',
    author: 'David Kim',
    handle: '@davidkim',
    avatar: '👨‍🏫',
    rating: 4
  }
]

// ═════════════════════════════════════════════════════════════════
// 🛒 CART MANAGEMENT
// ═════════════════════════════════════════════════════════════════

class Cart {
  constructor () {
    this.items = this.loadFromStorage()
  }

  add (product, quantity = 1) {
    const existingItem = this.items.find(item => item.id === product.id)

    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity
      })
    }

    this.saveToStorage()
    this.updateUI()
    showToast(`${product.name} added to cart!`, 'success')
  }

  remove (productId) {
    this.items = this.items.filter(item => item.id !== productId)
    this.saveToStorage()
    this.updateUI()
  }

  updateQuantity (productId, quantity) {
    const item = this.items.find(item => item.id === productId)
    if (item) {
      item.quantity = Math.max(1, quantity)
      this.saveToStorage()
      this.updateUI()
    }
  }

  getTotal () {
    return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  }

  getCount () {
    return this.items.reduce((sum, item) => sum + item.quantity, 0)
  }

  clear () {
    this.items = []
    this.saveToStorage()
    this.updateUI()
  }

  saveToStorage () {
    localStorage.setItem(CONFIG.CART_STORAGE_KEY, JSON.stringify(this.items))
  }

  loadFromStorage () {
    const stored = localStorage.getItem(CONFIG.CART_STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  }

  updateUI () {
    updateCartCount()
    renderCartSidebar()
  }
}

// ═════════════════════════════════════════════════════════════════
// 🎨 THEME TOGGLE
// ═════════════════════════════════════════════════════════════════

class ThemeManager {
  constructor () {
    this.theme = this.loadTheme()
    this.initTheme()
  }

  initTheme () {
    document.documentElement.setAttribute('data-theme', this.theme)
  }

  toggle () {
    this.theme = this.theme === 'dark' ? 'light' : 'dark'
    this.initTheme()
    this.saveTheme()
  }

  saveTheme () {
    localStorage.setItem(CONFIG.THEME_STORAGE_KEY, this.theme)
  }

  loadTheme () {
    return localStorage.getItem(CONFIG.THEME_STORAGE_KEY) || 'dark'
  }
}

// ═════════════════════════════════════════════════════════════════
// 🔔 TOAST NOTIFICATIONS
// ═════════════════════════════════════════════════════════════════

function showToast (message, type = 'info') {
  const container = document.getElementById('toast-container')
  const toast = document.createElement('div')
  toast.className = `toast ${type}`
  toast.innerHTML = `<span class="toast-icon"></span><span>${message}</span>`

  container.appendChild(toast)

  setTimeout(() => {
    toast.classList.add('out')
    setTimeout(() => toast.remove(), 300)
  }, CONFIG.TOAST_DURATION)
}

// ═════════════════════════════════════════════════════════════════
// 📊 LOADING SCREEN
// ═════════════════════════════════════════════════════════════════

function initLoader () {
  const loader = document.getElementById('loader')
  const fill = document.getElementById('loader-fill')
  const pct = document.getElementById('loader-pct')

  let progress = 0
  const interval = setInterval(() => {
    progress += Math.random() * 30
    progress = Math.min(progress, 95)
    fill.style.width = progress + '%'
    pct.textContent = Math.round(progress) + '%'
  }, 200)

  setTimeout(() => {
    clearInterval(interval)
    progress = 100
    fill.style.width = '100%'
    pct.textContent = '100%'

    setTimeout(() => {
      loader.classList.add('out')
    }, 300)
  }, CONFIG.LOADER_DURATION)
}

// ═════════════════════════════════════════════════════════════════
// 📱 NAVBAR & MOBILE MENU
// ═════════════════════════════════════════════════════════════════

function initNavbar () {
  const navbar = document.getElementById('navbar')
  const hamburger = document.getElementById('hamburger')
  const navLinks = document.getElementById('nav-links')
  const navLink = document.querySelectorAll('.nav-link')

  // Scrolling effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > CONFIG.SCROLL_THRESHOLD) {
      navbar.classList.add('scrolled')
    } else {
      navbar.classList.remove('scrolled')
    }
  })

  // Hamburger menu toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open')
    navLinks.classList.toggle('open')
  })

  // Close menu on link click
  navLink.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open')
      navLinks.classList.remove('open')
    })
  })
}

// ═════════════════════════════════════════════════════════════════
// 🔍 SEARCH FUNCTIONALITY
// ═════════════════════════════════════════════════════════════════

function initSearch () {
  const searchToggle = document.getElementById('search-toggle')
  const searchDrawer = document.getElementById('search-drawer')
  const searchInput = document.getElementById('search-input')
  const searchResults = document.getElementById('search-results')

  // Toggle search drawer
  searchToggle.addEventListener('click', () => {
    searchDrawer.classList.toggle('open')
    if (searchDrawer.classList.contains('open')) {
      searchInput.focus()
    }
  })

  // Close on outside click
  document.addEventListener('click', e => {
    if (
      !e.target.closest('#search-wrap') &&
      searchDrawer.classList.contains('open')
    ) {
      searchDrawer.classList.remove('open')
    }
  })

  // Search products
  searchInput.addEventListener('input', e => {
    const query = e.target.value.toLowerCase().trim()

    if (!query) {
      searchResults.innerHTML = ''
      return
    }

    const matches = PRODUCTS.filter(
      p =>
        p.name.toLowerCase().includes(query) ||
        p.category.includes(query) ||
        p.tags.some(tag => tag.includes(query))
    )

    if (matches.length === 0) {
      searchResults.innerHTML =
        '<div class="search-empty">No products found</div>'
      return
    }

    searchResults.innerHTML = matches
      .slice(0, 5)
      .map(
        p => `
      <div class="search-item" data-product-id="${p.id}">
        <img src="${p.image}" alt="${
          p.name
        }" class="search-item-img" style="width: 40px; height: 40px; border-radius: 8px; object-fit: cover; flex-shrink: 0;">
        <div class="search-item-info">
          <div class="search-item-name">${p.name}</div>
          <div class="search-item-price">$${p.price.toFixed(2)}</div>
        </div>
      </div>
    `
      )
      .join('')

    // Add click handlers to search results
    document.querySelectorAll('.search-item').forEach(item => {
      item.addEventListener('click', () => {
        const productId = parseInt(item.dataset.productId)
        const product = PRODUCTS.find(p => p.id === productId)
        openProductModal(product)
        searchDrawer.classList.remove('open')
        searchInput.value = ''
        searchResults.innerHTML = ''
      })
    })
  })
}

// ═════════════════════════════════════════════════════════════════
// 🛍️ CART SIDEBAR
// ═════════════════════════════════════════════════════════════════

function initCartSidebar () {
  const cartToggle = document.getElementById('cart-toggle')
  const cartClose = document.getElementById('cart-close')
  const cartOverlay = document.getElementById('cart-overlay')
  const cartSidebar = document.getElementById('cart-sidebar')

  // Open cart
  cartToggle.addEventListener('click', () => {
    cartSidebar.classList.add('open')
    cartOverlay.classList.add('open')
    document.body.style.overflow = 'hidden'
  })

  // Close cart
  const closeCart = () => {
    cartSidebar.classList.remove('open')
    cartOverlay.classList.remove('open')
    document.body.style.overflow = ''
  }

  cartClose.addEventListener('click', closeCart)
  cartOverlay.addEventListener('click', closeCart)
}

function updateCartCount () {
  const count = cart.getCount()
  const cartCountEl = document.getElementById('cart-count')
  const cartBtn = document.getElementById('cart-toggle')

  cartCountEl.textContent = count
  if (count > 0) {
    cartCountEl.classList.add('show')
    cartBtn.setAttribute('aria-label', `Open cart (${count} items)`)
  } else {
    cartCountEl.classList.remove('show')
    cartBtn.setAttribute('aria-label', 'Open cart')
  }
}

function renderCartSidebar () {
  const cartBody = document.getElementById('cart-body')
  const cartFooter = document.getElementById('cart-footer')

  if (cart.items.length === 0) {
    cartBody.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <p>Your cart is empty</p>
      </div>
    `
    cartFooter.innerHTML = ''
    return
  }

  cartBody.innerHTML = cart.items
    .map(
      item => `
    <div class="cart-item" data-product-id="${item.id}">
      <img src="${item.image}" alt="${
        item.name
      }" class="cart-item-img" style="width: 60px; height: 60px; border-radius: 10px; object-fit: cover; flex-shrink: 0;">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
        <div class="cart-item-qty">
          <button class="qty-btn qty-decrease" data-product-id="${
            item.id
          }">−</button>
          <span class="qty-val">${item.quantity}</span>
          <button class="qty-btn qty-increase" data-product-id="${
            item.id
          }">+</button>
        </div>
      </div>
      <button class="cart-item-remove" data-product-id="${
        item.id
      }" aria-label="Remove item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M3 6h18M8 6v12a2 2 0 002 2h4a2 2 0 002-2V6m-3 0V4a2 2 0 00-2-2h-2a2 2 0 00-2 2v2" />
        </svg>
      </button>
    </div>
  `
    )
    .join('')

  const total = cart.getTotal()
  cartFooter.innerHTML = `
    <div class="cart-totals">
      <div class="cart-total-row">
        <span>Subtotal</span>
        <span>$${total.toFixed(2)}</span>
      </div>
      <div class="cart-total-row">
        <span>Shipping</span>
        <span>Free</span>
      </div>
      <div class="cart-total-row">
        <span>Tax</span>
        <span>$${(total * 0.1).toFixed(2)}</span>
      </div>
      <div class="cart-total-row final">
        <span>Total</span>
        <span>$${(total * 1.1).toFixed(2)}</span>
      </div>
    </div>
    <button class="checkout-btn" id="checkout-btn">Proceed to Checkout</button>
  `

  // Add event listeners
  document.querySelectorAll('.qty-increase').forEach(btn => {
    btn.addEventListener('click', () => {
      const productId = parseInt(btn.dataset.productId)
      const item = cart.items.find(i => i.id === productId)
      if (item) {
        cart.updateQuantity(productId, item.quantity + 1)
      }
    })
  })

  document.querySelectorAll('.qty-decrease').forEach(btn => {
    btn.addEventListener('click', () => {
      const productId = parseInt(btn.dataset.productId)
      const item = cart.items.find(i => i.id === productId)
      if (item && item.quantity > 1) {
        cart.updateQuantity(productId, item.quantity - 1)
      }
    })
  })

  document.querySelectorAll('.cart-item-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      const productId = parseInt(btn.dataset.productId)
      const cartItem = document.querySelector(
        `.cart-item[data-product-id="${productId}"]`
      )
      cartItem.classList.add('removing')
      setTimeout(() => {
        cart.remove(productId)
      }, 300)
    })
  })

  const checkoutBtn = document.getElementById('checkout-btn')
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      showToast('Processing checkout...', 'info')
      setTimeout(() => {
        showToast('Order confirmed! 🎉', 'success')
        cart.clear()
        document.getElementById('cart-toggle').click()
      }, 2000)
    })
  }
}

// ═════════════════════════════════════════════════════════════════
// 📦 PRODUCT MODAL
// ═════════════════════════════════════════════════════════════════

function openProductModal (product) {
  const modalOverlay = document.getElementById('modal-overlay')
  const modalContent = document.getElementById('modal-content')

  const stars = Array(product.rating).fill('★').join('')
  const badge =
    product.badge === 'sale'
      ? 'Sale'
      : product.badge === 'new'
      ? 'New'
      : product.badge === 'trending'
      ? 'Trending'
      : null

  let badgeHtml = ''
  if (badge === 'Sale') {
    badgeHtml =
      '<span class="modal-badge" style="background: rgba(232, 121, 249, 0.2); color: var(--accent3); border: 0.5px solid rgba(232, 121, 249, 0.3);">−40% Off</span>'
  } else if (badge === 'New') {
    badgeHtml =
      '<span class="modal-badge" style="background: rgba(52, 211, 153, 0.2); color: var(--green); border: 0.5px solid rgba(52, 211, 153, 0.3);">New Drop</span>'
  } else if (badge === 'Trending') {
    badgeHtml =
      '<span class="modal-badge" style="background: rgba(251, 191, 36, 0.2); color: var(--gold); border: 0.5px solid rgba(251, 191, 36, 0.3);">Trending</span>'
  }

  const priceHtml =
    product.originalPrice !== null
      ? `<span class="modal-price">$${product.price.toFixed(2)}</span>
         <span class="modal-price-orig">$${product.originalPrice.toFixed(
           2
         )}</span>`
      : `<span class="modal-price">$${product.price.toFixed(2)}</span>`

  modalContent.innerHTML = `
    <div class="modal-img-side">
      <img src="${product.image}" alt="${
    product.name
  }" style="width: 100%; height: 100%; object-fit: cover;">
    </div>
    <div class="modal-info-side">
      ${badgeHtml}
      <h2 class="modal-title" id="modal-title">${product.name}</h2>
      <div class="modal-price-row">
        ${priceHtml}
      </div>
      <div class="modal-stars">
        <div style="color: var(--gold);">${stars}</div>
        <span class="modal-rating-count">(${product.reviews} reviews)</span>
      </div>
      <p class="modal-desc">${product.description}</p>
      <div class="modal-qty-row">
        <span class="modal-qty-label">Quantity:</span>
        <div class="modal-qty-ctrl">
          <button class="qty-btn" id="modal-qty-decrease">−</button>
          <span class="modal-qty-val" id="modal-qty-val">1</span>
          <button class="qty-btn" id="modal-qty-increase">+</button>
        </div>
      </div>
      <button class="modal-add-btn" id="modal-add-btn">Add to Cart</button>
      <div class="modal-tags">
        ${product.tags
          .map(tag => `<span class="modal-tag">${tag}</span>`)
          .join('')}
      </div>
    </div>
  `

  modalOverlay.classList.add('open')
  document.body.style.overflow = 'hidden'

  let modalQty = 1

  const qtyIncrease = document.getElementById('modal-qty-increase')
  const qtyDecrease = document.getElementById('modal-qty-decrease')
  const qtyVal = document.getElementById('modal-qty-val')
  const addBtn = document.getElementById('modal-add-btn')

  qtyIncrease.addEventListener('click', () => {
    modalQty++
    qtyVal.textContent = modalQty
  })

  qtyDecrease.addEventListener('click', () => {
    if (modalQty > 1) {
      modalQty--
      qtyVal.textContent = modalQty
    }
  })

  addBtn.addEventListener('click', () => {
    addBtn.classList.add('adding')
    cart.add(product, modalQty)
    setTimeout(() => {
      addBtn.classList.remove('adding')
      document.getElementById('modal-close').click()
    }, 500)
  })
}

function initProductModal () {
  const modalOverlay = document.getElementById('modal-overlay')
  const modalClose = document.getElementById('modal-close')

  modalClose.addEventListener('click', () => {
    modalOverlay.classList.remove('open')
    document.body.style.overflow = ''
  })

  modalOverlay.addEventListener('click', e => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove('open')
      document.body.style.overflow = ''
    }
  })
}

// ═════════════════════════════════════════════════════════════════
// 🏷️ CATEGORIES
// ═════════════════════════════════════════════════════════════════

function renderCategories () {
  const catsGrid = document.getElementById('cats-grid')

  catsGrid.innerHTML = CATEGORIES.map(
    cat => `
    <div class="cat-card" data-category="${cat.id}">
      <div class="cat-icon">${cat.emoji}</div>
      <div class="cat-name">${cat.name}</div>
      <div class="cat-count">${cat.count} products</div>
    </div>
  `
  ).join('')

  // Category filter click
  document.querySelectorAll('.cat-card').forEach(card => {
    card.addEventListener('click', () => {
      const category = card.dataset.category
      const filterBtn = document.querySelector(
        `.filter-btn[data-filter="${category}"]`
      )
      if (filterBtn) {
        filterBtn.click()
      }
      // Smooth scroll to products
      document.getElementById('products').scrollIntoView({ behavior: 'smooth' })
    })
  })
}

// ═════════════════════════════════════════════════════════════════
// 📸 PRODUCT GRID & FILTERING
// ═════════════════════════════════════════════════════════════════

let currentFilter = 'all'

function renderProducts (filter = 'all') {
  const productsGrid = document.getElementById('products-grid')
  currentFilter = filter

  // Show skeleton loaders
  productsGrid.innerHTML = Array(6)
    .fill(null)
    .map(
      () => `
    <div class="skeleton">
      <div class="skeleton-img"></div>
      <div class="skeleton-lines">
        <div class="skeleton-line short"></div>
        <div class="skeleton-line shorter"></div>
      </div>
    </div>
  `
    )
    .join('')

  // Simulate loading
  setTimeout(() => {
    const filtered =
      filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter)

    productsGrid.innerHTML = filtered
      .map(
        product => `
      <div class="product-card" data-product-id="${product.id}">
        <div class="product-img-wrap">
          <img src="${product.image}" alt="${
          product.name
        }" class="product-img-emoji" style="width: 100%; height: 100%; object-fit: cover;">
        </div>
        <div class="product-badges">
          ${
            product.badge === 'new'
              ? '<span class="badge badge-new-style">New</span>'
              : product.badge === 'sale'
              ? '<span class="badge badge-sale-style">Sale</span>'
              : product.badge === 'trending'
              ? '<span class="badge badge-trending">Trending</span>'
              : ''
          }
        </div>
        <button class="wishlist-btn" data-product-id="${
          product.id
        }" aria-label="Add to wishlist">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
        <button class="quick-view-btn" data-product-id="${
          product.id
        }">Quick View</button>
        <div class="product-info">
          <div class="product-category">${product.category}</div>
          <div class="product-name">${product.name}</div>
          <div class="product-rating">
            <span class="star" style="color: var(--gold);">★</span>
            <span class="rating-count">(${product.reviews})</span>
          </div>
          <div class="product-bottom">
            <div class="product-price-wrap">
              <span class="product-price">$${product.price.toFixed(2)}</span>
              ${
                product.originalPrice
                  ? `<span class="product-price-orig">$${product.originalPrice.toFixed(
                      2
                    )}</span>`
                  : ''
              }
            </div>
            <button class="add-cart-btn" data-product-id="${
              product.id
            }" aria-label="Add to cart">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    `
      )
      .join('')

    // Add event listeners
    addProductEventListeners()
  }, 500)
}

function addProductEventListeners () {
  // Quick view buttons
  document.querySelectorAll('.quick-view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const productId = parseInt(btn.dataset.productId)
      const product = PRODUCTS.find(p => p.id === productId)
      openProductModal(product)
    })
  })

  // Add to cart buttons
  document.querySelectorAll('.add-cart-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const productId = parseInt(btn.dataset.productId)
      const product = PRODUCTS.find(p => p.id === productId)
      btn.classList.add('adding')
      cart.add(product, 1)
      setTimeout(() => btn.classList.remove('adding'), 400)
    })
  })

  // Wishlist buttons
  document.querySelectorAll('.wishlist-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active')
      if (btn.classList.contains('active')) {
        showToast('Added to wishlist ❤️', 'success')
      } else {
        showToast('Removed from wishlist', 'info')
      }
    })
  })

  // Product card hover - update device screen
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      const productId = parseInt(card.dataset.productId)
      const product = PRODUCTS.find(p => p.id === productId)
      const screenProduct = document.getElementById('screen-product')
      if (screenProduct) {
        screenProduct.innerHTML = `<img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 16px;">`
      }
    })
  })
}

function initFilters () {
  const filterBtns = document.querySelectorAll('.filter-btn')

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'))
      btn.classList.add('active')
      const filter = btn.dataset.filter
      renderProducts(filter)
    })
  })
}

// ═════════════════════════════════════════════════════════════════
// 💬 TESTIMONIALS CAROUSEL
// ═════════════════════════════════════════════════════════════════

function initTestimonials () {
  const testimonialsTrack = document.getElementById('testimonials-track')
  const testimonialDots = document.getElementById('testimonial-dots')

  // Render testimonials
  testimonialsTrack.innerHTML = TESTIMONIALS.map(
    t => `
    <div class="testimonial-card">
      <div class="t-stars">
        ${'★'.repeat(
          t.rating
        )}<span style="color: var(--txt3); margin-left: 4px;">${'☆'.repeat(
      5 - t.rating
    )}</span>
      </div>
      <p class="t-text">"${t.text}"</p>
      <div class="t-author">
        <div class="t-avatar">${t.avatar}</div>
        <div>
          <div class="t-name">${t.author}</div>
          <div class="t-handle">${t.handle}</div>
        </div>
      </div>
    </div>
  `
  ).join('')

  // Render dots
  const dotsHtml = TESTIMONIALS.map(
    (_, i) => `
    <button class="t-dot ${
      i === 0 ? 'active' : ''
    }" data-index="${i}" aria-label="Go to testimonial ${i + 1}"></button>
  `
  ).join('')

  testimonialDots.innerHTML = dotsHtml

  // Carousel navigation
  let currentIndex = 0

  const updateCarousel = index => {
    currentIndex = index
    const offset = -(index * (85 / 3 + 0.5))
    testimonialsTrack.style.transform = `translateX(${offset}%)`

    document.querySelectorAll('.t-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === index)
    })
  }

  document.querySelectorAll('.t-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      updateCarousel(parseInt(dot.dataset.index))
    })
  })

  // Auto-scroll testimonials
  setInterval(() => {
    const nextIndex = (currentIndex + 1) % TESTIMONIALS.length
    updateCarousel(nextIndex)
  }, 6000)
}

// ═════════════════════════════════════════════════════════════════
// 📬 NEWSLETTER
// ═════════════════════════════════════════════════════════════════

function initNewsletter () {
  const form = document.getElementById('newsletter-form')

  form.addEventListener('submit', e => {
    e.preventDefault()
    const email = document.getElementById('nl-email')

    if (!email.value.includes('@')) {
      showToast('Please enter a valid email', 'error')
      return
    }

    showToast('Subscribed! Welcome to our community 🎉', 'success')
    form.reset()
  })
}

// ═════════════════════════════════════════════════════════════════
// ✨ SCROLL REVEAL ANIMATIONS
// ═════════════════════════════════════════════════════════════════

function initScrollReveal () {
  const revealElements = document.querySelectorAll('[data-reveal]')

  const revealOnScroll = () => {
    revealElements.forEach(el => {
      const rect = el.getBoundingClientRect()
      const isVisible = rect.top < window.innerHeight * 0.75

      if (isVisible) {
        el.classList.add('revealed')
      }
    })
  }

  window.addEventListener('scroll', revealOnScroll)
  revealOnScroll() // Initial check
}

// ═════════════════════════════════════════════════════════════════
// 📍 BACK TO TOP BUTTON
// ═════════════════════════════════════════════════════════════════

function initBackToTop () {
  const backTopBtn = document.getElementById('back-top')

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backTopBtn.classList.add('show')
    } else {
      backTopBtn.classList.remove('show')
    }
  })

  backTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  })
}

// ═════════════════════════════════════════════════════════════════
// 🎯 HERO STATS COUNTER
// ═════════════════════════════════════════════════════════════════

function initStatsCounter () {
  const statElements = document.querySelectorAll('[data-count]')

  const animateCounter = el => {
    const target = parseInt(el.dataset.count)
    let current = 0
    const increment = target / 50
    const isPercentage = el.textContent.includes('%')

    const counter = setInterval(() => {
      current += increment
      if (current >= target) {
        current = target
        clearInterval(counter)
      }
      el.textContent = isPercentage
        ? Math.round(current)
        : Math.round(current).toLocaleString()
    }, 30)
  }

  const onScroll = () => {
    statElements.forEach(el => {
      if (!el.classList.contains('counted')) {
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight) {
          el.classList.add('counted')
          animateCounter(el)
        }
      }
    })
  }

  window.addEventListener('scroll', onScroll)
  onScroll()
}

// ═════════════════════════════════════════════════════════════════
// 🎨 THEME TOGGLE HANDLER
// ═════════════════════════════════════════════════════════════════

function initThemeToggle () {
  const themeToggle = document.getElementById('theme-toggle')

  themeToggle.addEventListener('click', () => {
    themeManager.toggle()
  })
}

// ═════════════════════════════════════════════════════════════════
// 🚀 INITIALIZATION
// ═════════════════════════════════════════════════════════════════

// Global instances
const cart = new Cart()
const themeManager = new ThemeManager()

function init () {
  // Initialize all features
  initLoader()
  initNavbar()
  initSearch()
  initCartSidebar()
  initProductModal()
  initFilters()
  renderCategories()
  renderProducts()

  // Set initial hero device screen image
  const screenProduct = document.getElementById('screen-product')
  if (screenProduct && PRODUCTS.length > 0) {
    const firstProduct = PRODUCTS[0]
    screenProduct.innerHTML = `<img src="${firstProduct.image}" alt="${firstProduct.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 16px;">`
  }

  updateCartCount()
  renderCartSidebar()
  initTestimonials()
  initNewsletter()
  initScrollReveal()
  initBackToTop()
  initStatsCounter()
  initThemeToggle()

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href')
      if (href !== '#') {
        e.preventDefault()
        const target = document.querySelector(href)
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' })
        }
      }
    })
  })

  // Prevent layout shift on scroll
  document.addEventListener('wheel', e => {
    if (e.target.closest('.input-wrap input')) {
      e.target.blur()
    }
  })
}

// Start initialization when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init)
} else {
  init()
}
