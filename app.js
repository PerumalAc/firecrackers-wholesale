// ==========================================
// Embedded Fallback Product Database
// (Guarantees zero-dependency loading even if opened via file://)
// ==========================================
const FALLBACK_PRODUCTS = [
  {
    "id": "ss_1",
    "name": "2 Sound Crackers",
    "category": "Single Sound",
    "originalPrice": 60,
    "discountPrice": 22,
    "description": "Double sound experience, 10 pieces per box"
  },
  {
    "id": "ss_2",
    "name": "3 1/2 Laxmi Crackers",
    "category": "Single Sound",
    "originalPrice": 80,
    "discountPrice": 30,
    "description": "Traditional gold foil single loud sound, 10 pieces"
  },
  {
    "id": "ss_3",
    "name": "4 Laxmi Crackers",
    "category": "Single Sound",
    "originalPrice": 100,
    "discountPrice": 38,
    "description": "Loud sound, high quality paper wrap, 10 pieces"
  },
  {
    "id": "ss_4",
    "name": "5 English Crackers",
    "category": "Single Sound",
    "originalPrice": 120,
    "discountPrice": 45,
    "description": "Vibrant and sharp explosion, 10 pieces"
  },
  {
    "id": "ss_5",
    "name": "Kuruvi Crackers (Sparrow)",
    "category": "Single Sound",
    "originalPrice": 40,
    "discountPrice": 15,
    "description": "Classic sparrow brand micro-crackers, 10 pieces"
  },
  {
    "id": "sp_1",
    "name": "7cm Electric Sparklers",
    "category": "Sparklers",
    "originalPrice": 50,
    "discountPrice": 18,
    "description": "Crisp white sparklers, child safe, 10 sticks"
  },
  {
    "id": "sp_2",
    "name": "7cm Color Sparklers",
    "category": "Sparklers",
    "originalPrice": 60,
    "discountPrice": 22,
    "description": "Multi-color red, green, yellow sparks, 10 sticks"
  },
  {
    "id": "sp_3",
    "name": "10cm Electric Sparklers",
    "category": "Sparklers",
    "originalPrice": 80,
    "discountPrice": 32,
    "description": "Extra bright white sparks, long lasting, 10 sticks"
  },
  {
    "id": "sp_4",
    "name": "10cm Color Sparklers",
    "category": "Sparklers",
    "originalPrice": 100,
    "discountPrice": 38,
    "description": "Long lasting colored sparkles, 10 sticks"
  },
  {
    "id": "sp_5",
    "name": "12cm Green Sparklers",
    "category": "Sparklers",
    "originalPrice": 130,
    "discountPrice": 48,
    "description": "Vibrant emerald green sparks, 10 sticks"
  },
  {
    "id": "sp_6",
    "name": "15cm Red Sparklers",
    "category": "Sparklers",
    "originalPrice": 160,
    "discountPrice": 58,
    "description": "Intense ruby red sparks, 10 sticks"
  },
  {
    "id": "sp_7",
    "name": "30cm Electric Sparklers",
    "category": "Sparklers",
    "originalPrice": 280,
    "discountPrice": 98,
    "description": "Mega sparklers, runs for over 2 minutes, 10 sticks"
  },
  {
    "id": "sp_8",
    "name": "50cm Multi Color Sparklers",
    "category": "Sparklers",
    "originalPrice": 480,
    "discountPrice": 185,
    "description": "Giant sparklers, colors change in sequence, 5 sticks"
  },
  {
    "id": "fp_1",
    "name": "Flower Pots Small",
    "category": "Flower Pots",
    "originalPrice": 100,
    "discountPrice": 35,
    "description": "Compact fountains, gold sparks, 10 pieces"
  },
  {
    "id": "fp_2",
    "name": "Flower Pots Big",
    "category": "Flower Pots",
    "originalPrice": 160,
    "discountPrice": 55,
    "description": "Medium height golden shower, 10 pieces"
  },
  {
    "id": "fp_3",
    "name": "Flower Pots Special",
    "category": "Flower Pots",
    "originalPrice": 220,
    "discountPrice": 78,
    "description": "Silver and gold glitter fountain, 10 pieces"
  },
  {
    "id": "fp_4",
    "name": "Flower Pots Ashok",
    "category": "Flower Pots",
    "originalPrice": 320,
    "discountPrice": 110,
    "description": "Extra height sparkling golden tree, 10 pieces"
  },
  {
    "id": "fp_5",
    "name": "Flower Pots Deluxe",
    "category": "Flower Pots",
    "originalPrice": 450,
    "discountPrice": 165,
    "description": "High-altitude crackling multi-color pots, 10 pieces"
  },
  {
    "id": "fp_6",
    "name": "Color Flower Pots",
    "category": "Flower Pots",
    "originalPrice": 360,
    "discountPrice": 130,
    "description": "Splendid red and green changing fountain, 10 pieces"
  },
  {
    "id": "ch_1",
    "name": "Ground Chakkars Zamin",
    "category": "Chakkars / Ground Wheels",
    "originalPrice": 90,
    "discountPrice": 32,
    "description": "Fast spinning wheels, golden sparks, 10 pieces"
  },
  {
    "id": "ch_2",
    "name": "Ground Chakkars Special",
    "category": "Chakkars / Ground Wheels",
    "originalPrice": 130,
    "discountPrice": 45,
    "description": "Wider radius spinning wheel, 10 pieces"
  },
  {
    "id": "ch_3",
    "name": "Ground Chakkars Deluxe",
    "category": "Chakkars / Ground Wheels",
    "originalPrice": 190,
    "discountPrice": 68,
    "description": "High speed silver sparks, 10 pieces"
  },
  {
    "id": "ch_4",
    "name": "Ground Chakkars Big",
    "category": "Chakkars / Ground Wheels",
    "originalPrice": 250,
    "discountPrice": 88,
    "description": "Heavy weight, spins up to 30 seconds, 10 pieces"
  },
  {
    "id": "ch_5",
    "name": "Ground Chakkars Red & Green",
    "category": "Chakkars / Ground Wheels",
    "originalPrice": 320,
    "discountPrice": 115,
    "description": "Dual color ring effect wheel, 10 pieces"
  },
  {
    "id": "ro_1",
    "name": "Baby Rocket",
    "category": "Rockets",
    "originalPrice": 80,
    "discountPrice": 28,
    "description": "Cute micro rockets, high speed lift off, 10 pieces"
  },
  {
    "id": "ro_2",
    "name": "Lunik Rocket",
    "category": "Rockets",
    "originalPrice": 130,
    "discountPrice": 45,
    "description": "Mid-sized rocket with crackling tails, 10 pieces"
  },
  {
    "id": "ro_3",
    "name": "Sound Rocket",
    "category": "Rockets",
    "originalPrice": 190,
    "discountPrice": 68,
    "description": "High altitude flight with loud report, 10 pieces"
  },
  {
    "id": "ro_4",
    "name": "Whistling Rocket",
    "category": "Rockets",
    "originalPrice": 320,
    "discountPrice": 110,
    "description": "Loud screeching sound during ascent, 10 pieces"
  },
  {
    "id": "ro_5",
    "name": "Deluxe Rocket",
    "category": "Rockets",
    "originalPrice": 420,
    "discountPrice": 150,
    "description": "Heavy payload, spectacular crackling shell burst, 10 pieces"
  },
  {
    "id": "la_1",
    "name": "28 Chorsa Lari",
    "category": "Garlands / Laris",
    "originalPrice": 60,
    "discountPrice": 20,
    "description": "Mini garland, rapid fire, 1 unit"
  },
  {
    "id": "la_2",
    "name": "50 Lari",
    "category": "Garlands / Laris",
    "originalPrice": 100,
    "discountPrice": 35,
    "description": "Standard fast crackling lari, 1 unit"
  },
  {
    "id": "la_3",
    "name": "100 Lari",
    "category": "Garlands / Laris",
    "originalPrice": 200,
    "discountPrice": 70,
    "description": "Classic Diwali sound garland, 1 unit"
  },
  {
    "id": "la_4",
    "name": "1000 Wala Garland",
    "category": "Garlands / Laris",
    "originalPrice": 1100,
    "discountPrice": 380,
    "description": "Continuous crackling for 1.5 minutes, 1 unit"
  },
  {
    "id": "la_5",
    "name": "5000 Wala Garland",
    "category": "Garlands / Laris",
    "originalPrice": 5200,
    "discountPrice": 1850,
    "description": "Giant wholesale garland, runs 5 mins, 1 unit"
  },
  {
    "id": "la_6",
    "name": "10000 Wala Garland",
    "category": "Garlands / Laris",
    "originalPrice": 10000,
    "discountPrice": 3600,
    "description": "Mega grand finale garland, non-stop thunder, 1 unit"
  },
  {
    "id": "ff_1",
    "name": "1.5 Inch Fancy Shells",
    "category": "Fancy Fountains & Shells",
    "originalPrice": 380,
    "discountPrice": 140,
    "description": "Single shot aerial color bouquet, 1 piece"
  },
  {
    "id": "ff_2",
    "name": "2 Inch Fancy Shells",
    "category": "Fancy Fountains & Shells",
    "originalPrice": 550,
    "discountPrice": 195,
    "description": "High altitude broad willow shell, 1 piece"
  },
  {
    "id": "ff_3",
    "name": "12 Shot Rider",
    "category": "Fancy Fountains & Shells",
    "originalPrice": 650,
    "discountPrice": 230,
    "description": "Multi-shot cake, repeating star bursts, 1 unit"
  },
  {
    "id": "ff_4",
    "name": "25 Shot Multi Color",
    "category": "Fancy Fountains & Shells",
    "originalPrice": 1300,
    "discountPrice": 460,
    "description": "25 rapid shots of red, green, silver dahlias, 1 unit"
  },
  {
    "id": "ff_5",
    "name": "50 Shot Premium",
    "category": "Fancy Fountains & Shells",
    "originalPrice": 2600,
    "discountPrice": 920,
    "description": "Premium multi-effect display cake, 1 unit"
  },
  {
    "id": "ff_6",
    "name": "120 Shot Grand Finale",
    "category": "Fancy Fountains & Shells",
    "originalPrice": 6500,
    "discountPrice": 2250,
    "description": "Professional aerial show, 2 minutes non-stop, 1 unit"
  }
];

// ==========================================
// Application State
// ==========================================
let products = [];
let cart = {}; // maps product ID to quantity
let storeConfig = {
  storeName: "Spark & Boom Wholesalers",
  whatsappPhone: "919876543210",
  minOrder: 3000
};

// ==========================================
// DOM Elements Cache
// ==========================================
const DOM = {
  headerStoreName: document.getElementById("header-store-name"),
  noticeMinOrder: document.getElementById("notice-min-order"),
  productContainer: document.getElementById("product-tables-container"),
  categoriesNav: document.getElementById("categories-nav"),
  searchInput: document.getElementById("search-input"),
  clearSearch: document.getElementById("clear-search"),
  
  // Sticky Cart elements
  stickyCart: document.getElementById("sticky-cart"),
  cartTotalQty: document.getElementById("cart-total-qty"),
  cartTotalSavings: document.getElementById("cart-total-savings"),
  cartTotalAmount: document.getElementById("cart-total-amount"),
  minOrderProgressText: document.getElementById("min-order-progress-text"),
  minOrderProgressBar: document.getElementById("min-order-progress-bar"),
  whatsappCheckoutBtn: document.getElementById("whatsapp-checkout-btn"),

  // Modals
  checkoutModal: document.getElementById("checkout-modal"),
  settingsModal: document.getElementById("settings-modal"),
  
  // Buttons & Forms
  themeToggleBtn: document.getElementById("theme-toggle"),
  settingsToggleBtn: document.getElementById("settings-toggle"),
  closeCheckoutBtn: document.getElementById("close-checkout-modal"),
  closeSettingsBtn: document.getElementById("close-settings-modal"),
  checkoutForm: document.getElementById("checkout-form"),
  settingsForm: document.getElementById("settings-form"),
  
  // Checkout Modal fields & info
  summaryItemsList: document.getElementById("summary-items-list"),
  summaryTotalQty: document.getElementById("summary-total-qty"),
  summaryTotalSavings: document.getElementById("summary-total-savings"),
  summaryTotalAmount: document.getElementById("summary-total-amount"),
  
  // Checkout form inputs
  custName: document.getElementById("cust-name"),
  custPhone: document.getElementById("cust-phone"),
  custCity: document.getElementById("cust-city"),
  custAddress: document.getElementById("cust-address"),
  custNotes: document.getElementById("cust-notes"),

  // Settings form inputs
  setStoreName: document.getElementById("set-store-name"),
  setWhatsappPhone: document.getElementById("set-whatsapp-phone"),
  setMinOrder: document.getElementById("set-min-order")
};

// ==========================================
// App Initialization
// ==========================================
document.addEventListener("DOMContentLoaded", async () => {
  initTheme();
  loadStoreSettings();
  loadCustomerDetails();
  await loadProducts();
  setupEventListeners();
  updateCartTotals();
});

// ==========================================
// Theme Logic
// ==========================================
function initTheme() {
  const savedTheme = localStorage.getItem("theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
}

// ==========================================
// Settings & Config Loaders
// ==========================================
function loadStoreSettings() {
  const savedSettings = localStorage.getItem("storeConfig");
  if (savedSettings) {
    try {
      storeConfig = JSON.parse(savedSettings);
    } catch (e) {
      console.error("Error parsing storeConfig from localStorage", e);
    }
  }
  
  // Update views
  DOM.headerStoreName.textContent = storeConfig.storeName;
  DOM.noticeMinOrder.textContent = `₹${Number(storeConfig.minOrder).toLocaleString('en-IN')}`;
  
  // Update inputs in settings form
  DOM.setStoreName.value = storeConfig.storeName;
  DOM.setWhatsappPhone.value = storeConfig.whatsappPhone;
  DOM.setMinOrder.value = storeConfig.minOrder;
}

function loadCustomerDetails() {
  const savedCust = localStorage.getItem("customerDetails");
  if (savedCust) {
    try {
      const cust = JSON.parse(savedCust);
      DOM.custName.value = cust.name || "";
      DOM.custPhone.value = cust.phone || "";
      DOM.custCity.value = cust.city || "";
      DOM.custAddress.value = cust.address || "";
    } catch (e) {
      console.log("Error loading customer settings", e);
    }
  }
}

// ==========================================
// Product Loading & Data Fetching
// ==========================================
async function loadProducts() {
  try {
    // Attempt local fetch of products.json
    const response = await fetch("products.json");
    if (!response.ok) throw new Error("Fetch failed");
    products = await response.json();
  } catch (error) {
    console.warn("Failed to fetch products.json, falling back to embedded dataset.", error);
    products = FALLBACK_PRODUCTS;
  }
  renderProductSheet();
}

// ==========================================
// Render Logic
// ==========================================
function renderProductSheet() {
  // Clear existing items
  DOM.productContainer.innerHTML = "";
  DOM.categoriesNav.innerHTML = "";

  // Group products by category
  const categories = [...new Set(products.map(p => p.category))];

  // Render Horizontal Navigation Chips
  categories.forEach((category, index) => {
    const idSafe = category.toLowerCase().replace(/[^a-z0-9]/g, "-");
    const chip = document.createElement("a");
    chip.className = `nav-chip ${index === 0 ? 'active' : ''}`;
    chip.href = `#cat-${idSafe}`;
    chip.textContent = category;
    
    // Smooth scrolling category jump
    chip.addEventListener("click", (e) => {
      e.preventDefault();
      
      // Update active nav chip
      document.querySelectorAll(".nav-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");

      const element = document.getElementById(`cat-${idSafe}`);
      if (element) {
        const headerOffset = 135;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    });

    DOM.categoriesNav.appendChild(chip);
  });

  // Render Continuous Tables for each Category
  categories.forEach(category => {
    const idSafe = category.toLowerCase().replace(/[^a-z0-9]/g, "-");
    const categoryProducts = products.filter(p => p.category === category);

    const section = document.createElement("section");
    section.className = "category-section";
    section.id = `cat-${idSafe}`;

    section.innerHTML = `
      <div class="category-header">
        <h2>${category}</h2>
        <span class="item-count">${categoryProducts.length} items</span>
      </div>
      <div class="product-table">
        <div class="table-header">
          <div>Product Name</div>
          <div>MRP Price</div>
          <div>Quantity</div>
        </div>
        <div class="table-rows-container" id="rows-${idSafe}"></div>
      </div>
    `;

    DOM.productContainer.appendChild(section);
    const rowsContainer = document.getElementById(`rows-${idSafe}`);

    categoryProducts.forEach(prod => {
      const qty = cart[prod.id] || 0;
      const row = document.createElement("div");
      row.className = `product-row ${qty > 0 ? 'has-qty' : ''}`;
      row.dataset.id = prod.id;
      row.dataset.search = `${prod.name} ${prod.description} ${prod.category}`.toLowerCase();

      row.innerHTML = `
        <div class="col-info">
          <span class="product-name">${prod.name}</span>
          <span class="product-desc">${prod.description}</span>
        </div>
        <div class="col-price">
          <span class="original-price">₹${prod.originalPrice}</span>
          <span class="discount-price">₹${prod.discountPrice}</span>
        </div>
        <div class="col-qty">
          <div class="qty-selector">
            <button type="button" class="qty-btn dec-btn" aria-label="Decrease quantity">−</button>
            <input type="number" class="qty-input" value="${qty}" min="0" max="999" aria-label="Quantity">
            <button type="button" class="qty-btn inc-btn" aria-label="Increase quantity">+</button>
          </div>
        </div>
      `;

      // Event listener wiring for quantity controls
      const input = row.querySelector(".qty-input");
      const decBtn = row.querySelector(".dec-btn");
      const incBtn = row.querySelector(".inc-btn");

      const updateQuantity = (newQty) => {
        newQty = Math.max(0, parseInt(newQty) || 0);
        input.value = newQty;
        
        if (newQty > 0) {
          cart[prod.id] = newQty;
          row.classList.add("has-qty");
        } else {
          delete cart[prod.id];
          row.classList.remove("has-qty");
        }
        updateCartTotals();
      };

      decBtn.addEventListener("click", () => updateQuantity(parseInt(input.value) - 1));
      incBtn.addEventListener("click", () => updateQuantity(parseInt(input.value) + 1));
      
      input.addEventListener("input", (e) => {
        let val = e.target.value.replace(/[^0-9]/g, "");
        updateQuantity(parseInt(val) || 0);
      });

      input.addEventListener("blur", (e) => {
        if (e.target.value === "") updateQuantity(0);
      });

      rowsContainer.appendChild(row);
    });
  });

  // Attach search indexing tracker
  setupIntersectionObserver();
}

// ==========================================
// Intersection Observer for Nav Chips Active State
// ==========================================
function setupIntersectionObserver() {
  const sections = document.querySelectorAll(".category-section");
  const chips = document.querySelectorAll(".nav-chip");

  const observerOptions = {
    root: null,
    rootMargin: "-140px 0px -60% 0px", // triggers when heading is near search bar height
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        chips.forEach(chip => {
          if (chip.getAttribute("href") === `#${id}`) {
            chip.classList.add("active");
            // Scroll chip into view horizontally
            chip.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
          } else {
            chip.classList.remove("active");
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
}

// ==========================================
// Cart Calculations
// ==========================================
function updateCartTotals() {
  let totalQty = 0;
  let totalSavings = 0;
  let totalAmount = 0;

  products.forEach(prod => {
    const qty = cart[prod.id] || 0;
    if (qty > 0) {
      totalQty += qty;
      totalSavings += (prod.originalPrice - prod.discountPrice) * qty;
      totalAmount += prod.discountPrice * qty;
    }
  });

  // Update footer figures
  DOM.cartTotalQty.textContent = totalQty;
  DOM.cartTotalSavings.textContent = `₹${totalSavings.toLocaleString('en-IN')}`;
  DOM.cartTotalAmount.textContent = `₹${totalAmount.toLocaleString('en-IN')}`;

  // Update progress bar indicator
  const minOrder = Number(storeConfig.minOrder);
  if (totalQty === 0) {
    DOM.minOrderProgressText.textContent = `Add items to start your wholesale order`;
    DOM.minOrderProgressBar.style.width = "0%";
    DOM.whatsappCheckoutBtn.disabled = true;
  } else if (totalAmount < minOrder) {
    const difference = minOrder - totalAmount;
    const percentage = Math.min(100, (totalAmount / minOrder) * 100);
    DOM.minOrderProgressText.innerHTML = `Add <strong style="color: var(--color-gold);">₹${difference.toLocaleString('en-IN')}</strong> more to unlock WhatsApp Checkout`;
    DOM.minOrderProgressBar.style.width = `${percentage}%`;
    DOM.whatsappCheckoutBtn.disabled = true;
    DOM.whatsappCheckoutBtn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18" style="margin-right: 6px;"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
      Minimum Order Not Met
    `;
  } else {
    DOM.minOrderProgressText.innerHTML = `<span style="color: var(--color-green); font-weight: 600;">🎉 Wholesale Order Value Unlocked!</span>`;
    DOM.minOrderProgressBar.style.width = "100%";
    DOM.whatsappCheckoutBtn.disabled = false;
    DOM.whatsappCheckoutBtn.innerHTML = `
      <svg class="whatsapp-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.335 4.975L2 22l5.133-1.347A9.919 9.919 0 0 0 12.01 22c5.507 0 9.991-4.479 9.992-9.985a9.989 9.989 0 0 0-9.99-10.015zm5.792 14.172c-.253.712-1.47 1.285-2.016 1.366-.49.073-1.127.132-3.262-.751-2.73-1.13-4.484-3.905-4.621-4.087-.136-.18-1.093-1.453-1.093-2.771 0-1.318.682-1.968.955-2.24.273-.272.592-.34.79-.34.197 0 .396.002.568.01.18.008.423-.069.664.512.246.592.839 2.052.912 2.197.073.146.12.316.023.511-.097.195-.146.316-.29.488-.146.17-.306.381-.439.512-.148.146-.303.306-.13.601.173.295.768 1.267 1.65 2.053.882.787 1.625 1.028 1.954 1.163.33.136.52.115.714-.103.195-.218.839-.976 1.063-1.31.223-.333.447-.278.751-.164.304.115 1.933.911 2.262 1.076.33.164.55.244.63.38.08.136.08.79-.172 1.503z"/></svg>
      Order on WhatsApp
    `;
  }
}

// ==========================================
// Search Filtering Logic
// ==========================================
function filterProducts(query) {
  query = query.trim().toLowerCase();
  
  if (query === "") {
    DOM.clearSearch.style.display = "none";
    document.querySelectorAll(".product-row").forEach(row => row.style.display = "grid");
    document.querySelectorAll(".category-section").forEach(sec => sec.style.display = "block");
    
    const banner = document.getElementById("no-results-banner");
    if (banner) banner.remove();
    return;
  }

  DOM.clearSearch.style.display = "block";
  let totalVisible = 0;

  // Search filter loop
  document.querySelectorAll(".category-section").forEach(section => {
    let visibleRowsInSection = 0;
    const rows = section.querySelectorAll(".product-row");
    
    rows.forEach(row => {
      const text = row.dataset.search;
      if (text.includes(query)) {
        row.style.display = "grid";
        visibleRowsInSection++;
        totalVisible++;
      } else {
        row.style.display = "none";
      }
    });

    if (visibleRowsInSection > 0) {
      section.style.display = "block";
    } else {
      section.style.display = "none";
    }
  });

  // Handle empty state
  const existingBanner = document.getElementById("no-results-banner");
  if (totalVisible === 0) {
    if (!existingBanner) {
      const banner = document.createElement("div");
      banner.id = "no-results-banner";
      banner.className = "no-results-banner";
      banner.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
        <h3>No Firecrackers Found</h3>
        <p>Try searching for categories like "Sparklers", "Laxmi", or keyword descriptions.</p>
      `;
      DOM.productContainer.appendChild(banner);
    }
  } else {
    if (existingBanner) existingBanner.remove();
  }
}

// ==========================================
// Modal Controllers
// ==========================================
function openModal(modal) {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden"; // disable body scrolling while modal is open
}

function closeModal(modal) {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function populateCheckoutSummary() {
  DOM.summaryItemsList.innerHTML = "";
  let totalQty = 0;
  let totalSavings = 0;
  let totalAmount = 0;

  products.forEach(prod => {
    const qty = cart[prod.id] || 0;
    if (qty > 0) {
      totalQty += qty;
      const savings = (prod.originalPrice - prod.discountPrice) * qty;
      const amount = prod.discountPrice * qty;
      totalSavings += savings;
      totalAmount += amount;

      const summaryRow = document.createElement("div");
      summaryRow.className = "summary-item-row";
      summaryRow.innerHTML = `
        <span class="summary-item-name">${prod.name} <strong style="color: var(--color-orange);">x${qty}</strong></span>
        <span class="summary-item-price">₹${amount} <small style="color: var(--text-muted); text-decoration: line-through;">(₹${prod.originalPrice * qty})</small></span>
      `;
      DOM.summaryItemsList.appendChild(summaryRow);
    }
  });

  DOM.summaryTotalQty.textContent = totalQty;
  DOM.summaryTotalSavings.textContent = `₹${totalSavings.toLocaleString('en-IN')}`;
  DOM.summaryTotalAmount.textContent = `₹${totalAmount.toLocaleString('en-IN')}`;
}

// ==========================================
// WhatsApp Order Compiler
// ==========================================
function submitWhatsAppOrder(e) {
  e.preventDefault();

  const name = DOM.custName.value.trim();
  const phone = DOM.custPhone.value.trim();
  const city = DOM.custCity.value.trim();
  const address = DOM.custAddress.value.trim();
  const notes = DOM.custNotes.value.trim();

  // Save details for returning client autofill
  const customerDetails = { name, phone, city, address };
  localStorage.setItem("customerDetails", JSON.stringify(customerDetails));

  // Build the textual WhatsApp template
  let message = `💥 *FIRECRACKERS WHOLESALE ORDER* 💥\n`;
  message += `====================================\n\n`;
  message += `👤 *Customer Details:*\n`;
  message += `• *Name:* ${name}\n`;
  message += `• *Phone:* ${phone}\n`;
  message += `• *City:* ${city}\n`;
  message += `• *Address:* ${address}\n`;
  if (notes) {
    message += `• *Special Note:* ${notes}\n`;
  }
  message += `\n🛒 *Ordered Items List:*\n`;
  message += `------------------------------------\n`;

  let totalQty = 0;
  let totalSavings = 0;
  let totalAmount = 0;
  let index = 1;

  products.forEach(prod => {
    const qty = cart[prod.id] || 0;
    if (qty > 0) {
      const savings = (prod.originalPrice - prod.discountPrice) * qty;
      const amount = prod.discountPrice * qty;
      totalQty += qty;
      totalSavings += savings;
      totalAmount += amount;

      message += `${index}. *${prod.name}*\n`;
      message += `   Qty: ${qty} | Subtotal: ₹${amount} (Saved ₹${savings})\n`;
      index++;
    }
  });

  message += `------------------------------------\n`;
  message += `📦 *Order Totals summary:*\n`;
  message += `• *Total Items Count:* ${totalQty}\n`;
  message += `• *Total Amount Saved:* ₹${totalSavings.toLocaleString('en-IN')}\n`;
  message += `• *GRAND TOTAL PAYABLE:* ₹${totalAmount.toLocaleString('en-IN')}\n\n`;
  message += `Thank you! Please verify, issue invoice, and send banking details for payment.`;

  // Encode text and build WhatsApp trigger link
  const cleanPhone = storeConfig.whatsappPhone.replace(/[^0-9]/g, "");
  const encodedText = encodeURIComponent(message);
  const whatsappUrl = `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodedText}`;

  // Redirect to WhatsApp
  window.open(whatsappUrl, "_blank");
  
  // Close modal
  closeModal(DOM.checkoutModal);
}

// ==========================================
// Settings Submission Handler
// ==========================================
function saveSettings(e) {
  e.preventDefault();

  const newName = DOM.setStoreName.value.trim();
  const newPhone = DOM.setWhatsappPhone.value.trim();
  const newMin = parseInt(DOM.setMinOrder.value) || 0;

  storeConfig = {
    storeName: newName || "Spark & Boom Wholesalers",
    whatsappPhone: newPhone || "919876543210",
    minOrder: newMin
  };

  localStorage.setItem("storeConfig", JSON.stringify(storeConfig));
  loadStoreSettings();
  closeModal(DOM.settingsModal);
  updateCartTotals(); // Recalculate with new minimum orders
}

// ==========================================
// Event Listeners Registration
// ==========================================
function setupEventListeners() {
  // Theme Toggle
  DOM.themeToggleBtn.addEventListener("click", toggleTheme);

  // Settings Toggle
  DOM.settingsToggleBtn.addEventListener("click", () => openModal(DOM.settingsModal));
  DOM.closeSettingsBtn.addEventListener("click", () => closeModal(DOM.settingsModal));

  // Checkout Toggle
  DOM.whatsappCheckoutBtn.addEventListener("click", () => {
    populateCheckoutSummary();
    openModal(DOM.checkoutModal);
  });
  DOM.closeCheckoutBtn.addEventListener("click", () => closeModal(DOM.checkoutModal));

  // Close modals on clicking overlay background
  [DOM.checkoutModal, DOM.settingsModal].forEach(modal => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeModal(modal);
      }
    });
  });

  // Search input listeners
  DOM.searchInput.addEventListener("input", (e) => filterProducts(e.target.value));
  
  DOM.clearSearch.addEventListener("click", () => {
    DOM.searchInput.value = "";
    filterProducts("");
  });

  // Forms submissions
  DOM.checkoutForm.addEventListener("submit", submitWhatsAppOrder);
  DOM.settingsForm.addEventListener("submit", saveSettings);
}
