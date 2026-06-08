/* ==========================================================
   app.js — Application Bootstrap & Initialization
   ==========================================================
   This is the LAST script loaded. All RWA.* modules
   are available at this point.
   ========================================================== */

(function () {
  'use strict';

  // ---------- Init Application ----------
  function init() {
    // Initial render
    RWA.renderProperties('all');
    RWA.renderPortfolio();
    RWA.renderIncome('all');
    RWA.renderChart();
    RWA.applyLang();

    // Set up navigation events
    RWA.initNavigation();

    // Log tutorial status
    if (!localStorage.getItem('rwa_tutorial_done')) {
      // First visit — auto-show tutorial after a moment
      setTimeout(function () {
        if (typeof RWA.tutorialStart === 'function') {
          RWA.tutorialStart();
        }
      }, 800);
    }
  }

  // ---------- Run on DOM Ready ----------
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Handle amount input Enter key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && document.activeElement?.id === 'investInput') {
      RWA.calcInvestment();
    }
  });

})();
