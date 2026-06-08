/* ==========================================================
   router.js — SPA Navigation System
   ========================================================== */

window.RWA = window.RWA || {};
var RWA = window.RWA;

// ---------- Page Switch ----------
RWA.switchPage = function (id) {
  // Deactivate all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active', 'exit'));

  // Activate target
  const target = document.getElementById('page-' + id);
  if (!target) return;
  target.classList.add('active');

  // Update current page in state
  RWA.state.currentPage = id;

  // Trigger page-specific renders
  if (id === 'explore') {
    const activeFilter = document.querySelector('.filter-chip.active');
    if (typeof RWA.renderProperties === 'function') {
      RWA.renderProperties(activeFilter?.dataset?.filter || 'all');
    }
  }
  if (id === 'portfolio') {
    if (typeof RWA.renderPortfolio === 'function') RWA.renderPortfolio();
  }
  if (id === 'income') {
    const activeTab = document.querySelector('.sub-tab.active');
    if (typeof RWA.renderIncome === 'function') {
      RWA.renderIncome(activeTab?.dataset?.filter || 'all');
    }
  }
  if (id === 'compliance' && typeof RWA.renderCompliance === 'function') {
    RWA.renderCompliance();
  }
  if (id === 'detail' && RWA.state.selectedProperty && typeof RWA.openDetail === 'function') {
    const idx = RWA.properties.findIndex(p => p.id === RWA.state.selectedProperty.id);
    const detailContent = document.getElementById('detailContent');
    if (idx >= 0 && detailContent && !detailContent.innerHTML.trim()) {
      RWA.openDetail(idx, { skipPush: true });
    }
  }

  // Show/hide tab bar
  const tabbar = document.getElementById('tabbar');
  if (tabbar) {
    tabbar.classList.toggle('hidden', id === 'detail' || id === 'confirm');
  }

  // Update tab bar active state
  document.querySelectorAll('.tab').forEach(t => {
    t.classList.toggle('active', t.dataset.page === id);
  });

  // Back button visibility
  const backBtn = document.getElementById('backBtn');
  if (backBtn) {
    backBtn.classList.toggle('visible', RWA.state.pageStack.length > 1);
  }

  // Update logo sub text
  const logoSub = document.getElementById('logoSub');
  if (logoSub && typeof RWA.t === 'function') {
    logoSub.textContent = RWA.t('logoSub');
  }

  // Scroll to top
  const pagesContainer = document.querySelector('.pages');
  if (pagesContainer) pagesContainer.scrollTop = 0;
};

// ---------- Tab Navigation ----------
RWA.navigateTo = function (el) {
  if (!el || !el.dataset) return;
  const page = el.dataset.page;
  if (page === RWA.state.currentPage) return;

  // Clear stack and navigate
  RWA.state.pageStack = [page];
  RWA.switchPage(page);
};

// ---------- Back Navigation ----------
RWA.goBack = function () {
  if (RWA.state.pageStack.length > 1) {
    RWA.state.pageStack.pop();
    const prev = RWA.state.pageStack[RWA.state.pageStack.length - 1];
    RWA.switchPage(prev);
  }
};

// ---------- Push Page (for detail/confirm) ----------
RWA.pushPage = function (id) {
  RWA.state.pageStack.push(id);
  RWA.switchPage(id);
  const backBtn = document.getElementById('backBtn');
  if (backBtn) backBtn.classList.add('visible');
};

// ---------- Init Event Listeners ----------
RWA.initNavigation = function () {
  // Filter chips on explore page
  const filterBar = document.getElementById('filterBar');
  if (filterBar) {
    filterBar.addEventListener('click', function (e) {
      const chip = e.target.closest('.filter-chip');
      if (!chip) return;
      document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      if (typeof RWA.renderProperties === 'function') {
        RWA.renderProperties(chip.dataset.filter);
      }
    });
  }

  // Income sub-tabs
  const incomeTabs = document.getElementById('incomeTabs');
  if (incomeTabs) {
    incomeTabs.addEventListener('click', function (e) {
      const tab = e.target.closest('.sub-tab');
      if (!tab) return;
      document.querySelectorAll('.sub-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      if (typeof RWA.renderIncome === 'function') {
        RWA.renderIncome(tab.dataset.filter);
      }
    });
  }

  // Tab bar clicks
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', function () {
      RWA.navigateTo(this);
    });
  });
};

window.RWA = RWA;
