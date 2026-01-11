const products = [//prods
  {
    id: 1,
    name: "BioFuel X",
    category: "Energy",
    producer: "GreenCore Ltd.",
    status: "Published",
    lastUpdated: "2025-01-05",
    declaredBy: "GreenCore Ltd.",
    declaredDate: "2025-10-25",
    evidenceCount: 3,
    versions: [
      { version: "1.0", date: "2025-10-28", changes: "Complete disclosure with biodegradability testing results", status: "Published" }
    ]
  },
  {
    id: 2,
    name: "AgroPlus Fertilizer",
    category: "Agriculture",
    producer: "AgriNova",
    status: "Submitted",
    lastUpdated: "2024-12-12",
    declaredBy: "AgriNova",
    declaredDate: "2025-10-25",
    evidenceCount: 0,
    versions: [
      { version: "1.0", date: "2025-10-28", changes: "Complete disclosure with biodegradability testing results", status: "Published" }
    ]
    
  },
  {
    id: 3,
    name: "Bamboo Fiber Socks",
    category: "Apparel",
    producer: "Natural Comfort Co.",
    status: "Published",
    lastUpdated: "2025-10-28",
    declaredBy: "Jennifer Park, Product Manager",
    declaredDate: "2025-10-25",
    evidenceCount: 2,
    versions: [
      { version: "1.0", date: "2025-10-28", changes: "Complete disclosure with biodegradability testing results", status: "Published" }
    ]
    },
    {
    id: 4,
    name: "Steel Water Bottle",
    category: "Consumer Goods",
    producer: "DurableLife Products",
    status: "Published",
    lastUpdated: "2025-11-30",
    declaredBy: "Robert Kim, Environmental Manager",
    declaredDate: "2025-11-28",
    evidenceCount: 4,
    versions: [
      { version: "1.2", date: "2025-11-30", changes: "Updated lifecycle analysis with end-of-life recycling data", status: "Published" },
      { version: "1.1", date: "2025-08-15", changes: "Added manufacturing emissions data", status: "Published" },
      { version: "1.0", date: "2025-06-10", changes: "Initial product disclosure", status: "Published" }
    ]
    },
    {
    id: 5,
    name: "Solar Charging Station",
    category: "Electronics",
    producer: "SunPower Tech",
    status: "Draft",
    lastUpdated: "2026-01-08",
    declaredBy: "Amanda Liu, Chief Technology Officer",
    declaredDate: "2026-01-08",
    evidenceCount: 0,
    versions: [
      { version: "0.9", date: "2026-01-08", changes: "Draft pending final energy efficiency certifications", status: "Draft" }
    ]
    },
    {
    id: 6,
    name: "Compostable Phone Case",
    category: "Electronics",
    producer: "BioDegradeTech",
    status: "Published",
    lastUpdated: "2025-12-20",
    declaredBy: "David Anderson, Sustainability Lead",
    declaredDate: "2025-12-18",
    evidenceCount: 6,
    versions: [
      { version: "2.1", date: "2025-12-20", changes: "Added industrial composting certification and timeline data", status: "Published" },
      { version: "2.0", date: "2025-10-05", changes: "Updated material composition with new supplier information", status: "Published" },
      { version: "1.0", date: "2025-07-22", changes: "Initial disclosure submission", status: "Published" }
    ]
    },
    {
    id: 7,
    name: "Hemp Rope 50ft",
    category: "Industrial",
    producer: "NaturalFiber Corp",
    status: "Submitted",
    lastUpdated: "2026-01-10",
    declaredBy: "Emily Watson, Quality Assurance Manager",
    declaredDate: "2026-01-09",
    evidenceCount: 3,
    versions: [
      { version: "1.0", date: "2026-01-10", changes: "Complete disclosure awaiting verification", status: "Submitted" }
    ]
    },
    {
    id: 8,
    name: "Recycled Plastic Lumber",
    category: "Building Materials",
    producer: "SecondLife Materials",
    status: "Published",
    lastUpdated: "2025-09-15",
    declaredBy: "Thomas Greene, Operations Director",
    declaredDate: "2025-09-12",
    evidenceCount: 7,
    versions: [
      { version: "3.0", date: "2025-09-15", changes: "Comprehensive update with structural testing and durability data", status: "Published" },
      { version: "2.0", date: "2025-05-20", changes: "Added post-consumer recycled content verification", status: "Published" },
      { version: "1.0", date: "2025-02-10", changes: "Initial product disclosure", status: "Published" }
    ]
      }
];


let filteredProducts = [...products];
    let isLoading = true;

    function getCategories() {
      return [...new Set(products.map(p => p.category))].sort();
    }

    function populateCategoryFilter() {//pop cat filt (pcf)
      const select = document.getElementById('categoryFilter');
      const categories = getCategories();
      categories.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat;
        option.textContent = cat;
        select.appendChild(option);
      });
    }

    function renderSkeletons() {//rend skeleton
      const list = document.getElementById('productList');
      list.innerHTML = '';
      for (let i = 0; i < 3; i++) {
        const skeleton = document.createElement('div');
        skeleton.className = 'skeleton-card';
        skeleton.innerHTML = `
          <div class="skeleton skeleton-title"></div>
          <div class="skeleton skeleton-text"></div>
          <div class="skeleton skeleton-text-sm"></div>
        `;
        list.appendChild(skeleton);
      }
    }

    function renderProducts() {//rend prods
      const list = document.getElementById('productList');
      
      if (filteredProducts.length === 0) {
        list.innerHTML = `
          <div class="empty-state">
            <div class="empty-state-icon">📋</div>
            <h3 class="empty-state-title">No products found</h3>
            <p class="empty-state-text">Try adjusting your search or filter criteria</p>
          </div>
        `;
        return;
      }

      list.innerHTML = '';
      filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `View details for ${product.name}`);
        
        const statusClass = `status-${product.status.toLowerCase()}`;
        //prod card inner
        card.innerHTML = `
          <div class="product-header">
            <h3 class="product-name">${product.name}</h3>
            <span class="status-badge ${statusClass}">${product.status}</span>
          </div>
          <div class="product-meta">
            <div class="meta-row">
              <div class="meta-item">
                <span class="meta-label">Category:</span>
                <span>${product.category}</span>
              </div>
              <div class="meta-item">
                <span class="meta-label">Producer:</span>
                <span>${product.producer}</span>
              </div>
            </div>
            <div class="meta-row">
              <div class="meta-item">
                <span class="meta-label">Last Updated:</span>
                <span>${formatDate(product.lastUpdated)}</span>
              </div>
            </div>
          </div>
        `;

        card.addEventListener('click', () => openModal(product));
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openModal(product);
          }
        });

        list.appendChild(card);
      });
    }

    function formatDate(dateStr) {//declaration date
      if (!dateStr) return 'Unknown';
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) return 'Unknown';
      const now = new Date();
      const diffTime = Math.abs(now - date);
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 0) return 'Today';
      if (diffDays === 1) return 'Yesterday';
      if (diffDays < 7) return `${diffDays} days ago`;
      if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;

      return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    }

    function openModal(product) {
      const overlay = document.createElement('div');
      overlay.className = 'modal-overlay';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-labelledby', 'modalTitle');
      
      const statusClass = `status-${product.status.toLowerCase()}`;
      //modal inner
      overlay.innerHTML = `
        <div class="modal">
          <div class="modal-header">
            <div class="modal-header-top">
              <div>
                <h2 class="modal-title" id="modalTitle">${product.name}</h2>
              </div>
              <button class="close-button" aria-label="Close dialog">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M18 6L6 18M6 6l12 12"/>
                </svg>
              </button>
            </div>
            <div style="display: flex; gap: 16px; align-items: center;">
              <span class="status-badge ${statusClass}">${product.status}</span>
              <span style="font-size: 14px; color: var(--color-text-secondary);">${product.category}</span>
            </div>
          </div>
          
          <div class="modal-content">
            

            <div class="section">
              <h3 class="section-title">Disclosure Summary</h3>
              <div class="disclosure-grid">
                <div class="disclosure-item">
                  <label>Declared By</label>
                  <value>${product.declaredBy}</value>
                </div>
                <div class="disclosure-item">
                  <label>Declaration Date</label>
                  <value>${formatDate(product.declaredDate)}</value>
                </div>
                <div class="disclosure-item">
                  <label>Producer</label>
                  <value>${product.producer}</value>
                </div>
                <div class="disclosure-item">
                  <label>Evidence Attached</label>
                  <value>${product.evidenceCount > 0 ? `Yes (${product.evidenceCount} documents)` : 'No'}</value>
                </div>
              </div>
            </div>

            <div class="section">
              <h3 class="section-title">Version History</h3>
              <div class="version-list">
                ${product.versions.map(version => `
                  <div class="version-item">
                    <div class="version-header">
                      <span class="version-number">Version ${version.version}</span>
                      <span class="version-date">${formatDate(version.date)}</span>
                    </div>
                    <div style="display: flex; gap: 12px; align-items: center; margin-bottom: 8px;">
                      <span class="status-badge status-${version.status.toLowerCase()}">${version.status}</span>
                    </div>
                    <p class="version-changes">${version.changes}</p>
                  </div>
                `).join('')}
              </div>
            </div>
            <div class="disclaimer">
              <p class="disclaimer-text">
                <strong>Important Notice:</strong> This page presents producer-declared information. Hedamo does not verify the accuracy of this information. All data and evidence has been provided by the producer.
              </p>
            </div>
          </div>
        </div>
      `;

      document.body.appendChild(overlay);
      document.body.style.overflow = 'hidden';

      const closeBtn = overlay.querySelector('.close-button');
      closeBtn.addEventListener('click', () => closeModal(overlay));
      
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal(overlay);
      });

      document.addEventListener('keydown', function escHandler(e) {
        if (e.key === 'Escape') {
          closeModal(overlay);
          document.removeEventListener('keydown', escHandler);
        }
      });

      closeBtn.focus();
    }

    function closeModal(overlay) {
      overlay.style.opacity = '0';
      setTimeout(() => {
        document.body.removeChild(overlay);
        document.body.style.overflow = '';
      }, 180);
    }

    function applyFilters() {//filter applied
      const search = document.getElementById('searchInput').value.toLowerCase();
      const category = document.getElementById('categoryFilter').value;
      const status = document.getElementById('statusFilter').value;
      const sort = document.getElementById('sortBy').value;

      filteredProducts = products.filter(product => {
        const matchesSearch = !search || 
          product.name.toLowerCase().includes(search) ||
          product.producer.toLowerCase().includes(search) ||
          product.category.toLowerCase().includes(search);
        
        const matchesCategory = !category || product.category === category;
        const matchesStatus = !status || product.status === status;

        return matchesSearch && matchesCategory && matchesStatus;
      });
      //filter logic
      switch(sort) {
        case 'date-desc':
          filteredProducts.sort((a, b) => new Date(b.lastUpdated) - new Date(a.lastUpdated));
          break;
        case 'date-asc':
          filteredProducts.sort((a, b) => new Date(a.lastUpdated) - new Date(b.lastUpdated));
          break;
        case 'name-asc':
          filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
          break;
        case 'name-desc':
          filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
          break;
      }

      updateActiveFilters(search, category, status);
      renderProducts();
    }

    function updateActiveFilters(search, category, status) {//filter active
      const container = document.getElementById('activeFilters');
      const hasFilters = search || category || status;
      
      container.style.display = hasFilters ? 'flex' : 'none';
      container.innerHTML = '';

      if (search) {
        addFilterTag(container, 'Search', search, () => {
          document.getElementById('searchInput').value = '';
          applyFilters();
        });
      }

      if (category) {
        addFilterTag(container, 'Category', category, () => {
          document.getElementById('categoryFilter').value = '';
          applyFilters();
        });
      }

      if (status) {
        addFilterTag(container, 'Status', status, () => {
          document.getElementById('statusFilter').value = '';
          applyFilters();
        });
      }
    }

    function addFilterTag(container, label, value, onRemove) {
      const tag = document.createElement('div');
      tag.className = 'filter-tag';
      tag.innerHTML = `
        ${label}: ${value}
        <button aria-label="Remove ${label} filter">×</button>
      `;
      tag.querySelector('button').addEventListener('click', onRemove);
      container.appendChild(tag);
    }

    document.getElementById('searchInput').addEventListener('input', applyFilters);
    document.getElementById('categoryFilter').addEventListener('change', applyFilters);
    document.getElementById('statusFilter').addEventListener('change', applyFilters);
    document.getElementById('sortBy').addEventListener('change', applyFilters);

    populateCategoryFilter();
    renderSkeletons();

    setTimeout(() => {
      isLoading = false;
      applyFilters();
    }, 800);

    /* Footer interactivity: newsletter subscribe + back-to-top */
    // Subscribe form handling
    (function footerInteractivity(){
      const subscribeForm = document.getElementById('subscribeForm');
      const subscribeMsg = document.getElementById('subscribeMsg');
      const subscribeBtn = document.getElementById('subscribeBtn');

      if (subscribeForm) {
        subscribeForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const emailInput = document.getElementById('subscribeEmail');
          const email = (emailInput && emailInput.value || '').trim();
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

          if (!emailRegex.test(email)) {
            if (subscribeMsg) {
              subscribeMsg.textContent = 'Please enter a valid email address.';
              subscribeMsg.classList.remove('success');
              subscribeMsg.classList.add('error');
            }
            emailInput && emailInput.focus();
            return;
          }

          // Simulate async subscribe
          subscribeBtn && (subscribeBtn.disabled = true);
          if (subscribeMsg) {
            subscribeMsg.textContent = 'Subscribing...';
            subscribeMsg.classList.remove('error', 'success');
          }

          setTimeout(() => {
            subscribeBtn && (subscribeBtn.disabled = false);
            if (subscribeMsg) {
              subscribeMsg.textContent = 'Thanks — you are subscribed!';
              subscribeMsg.classList.remove('error');
              subscribeMsg.classList.add('success');
            }
            if (emailInput) emailInput.value = '';
            setTimeout(() => {
              if (subscribeMsg) { subscribeMsg.textContent = ''; subscribeMsg.classList.remove('success'); }
            }, 3500);
          }, 900);
        });
      }

      // Back-to-top button behavior
      const backToTop = document.getElementById('backToTop');
      if (backToTop) {
        const onScroll = () => {
          if (window.scrollY > 300) backToTop.classList.add('visible');
          else backToTop.classList.remove('visible');
        };
        window.addEventListener('scroll', onScroll);
        // initial state
        onScroll();

        backToTop.addEventListener('click', () => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          backToTop.blur();
        });
      }
    })();
