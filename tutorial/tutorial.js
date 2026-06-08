/* ==========================================================
   tutorial.js — Interactive Dual-Level Tutorial
   Beginner (5 steps) + Advanced (7 steps)
   ========================================================== */

window.RWA = window.RWA || {};
var RWA = window.RWA;

// ---------- Beginner Steps ----------
RWA.tutorialBeginnerSteps = [
  {
    target: '#page-explore .section-title',
    position: 'bottom',
    keyTitle: 'step1Title',
    keyDesc: 'step1Desc',
  },
  {
    target: '#propertyGrid .property-card',
    position: 'bottom',
    keyTitle: 'step2Title',
    keyDesc: 'step2Desc',
  },
  {
    target: '#investInput',
    position: 'bottom',
    keyTitle: 'step3Title',
    keyDesc: 'step3Desc',
    action: function () { RWA.openDetail(2); }
  },
  {
    target: '#page-portfolio .section-title',
    position: 'top',
    keyTitle: 'step4Title',
    keyDesc: 'step4Desc',
    action: function () {
      RWA.clearStack('portfolio');
      RWA.switchPage('portfolio');
    }
  },
  {
    target: '#page-income .income-total',
    position: 'top',
    keyTitle: 'step5Title',
    keyDesc: 'step5Desc',
    action: function () {
      RWA.clearStack('income');
      RWA.switchPage('income');
    }
  }
];

// ---------- Advanced Steps ----------
RWA.tutorialAdvancedSteps = [
  {
    target: '#page-detail .card',
    position: 'bottom',
    keyTitle: 'adv1Title',
    keyDesc: 'adv1Desc',
    action: function () { RWA.openDetail(0); }
  },
  {
    target: '#page-compliance .section-title',
    position: 'bottom',
    keyTitle: 'adv2Title',
    keyDesc: 'adv2Desc',
    action: function () {
      RWA.clearStack('compliance');
      RWA.switchPage('compliance');
    }
  },
  {
    target: '#page-detail .detail-highlight',
    position: 'bottom',
    keyTitle: 'adv3Title',
    keyDesc: 'adv3Desc',
    action: function () { RWA.openDetail(1); }
  },
  {
    target: '#page-compliance .compliance-row',
    position: 'bottom',
    keyTitle: 'adv4Title',
    keyDesc: 'adv4Desc',
    action: function () {
      RWA.clearStack('compliance');
      RWA.switchPage('compliance');
    }
  },
  {
    target: '#page-compliance .risk-grid',
    position: 'bottom',
    keyTitle: 'adv5Title',
    keyDesc: 'adv5Desc',
    action: function () {
      RWA.clearStack('compliance');
      RWA.switchPage('compliance');
    }
  },
  {
    target: '.tab[data-page="compliance"]',
    position: 'top',
    keyTitle: 'adv6Title',
    keyDesc: 'adv6Desc',
  },
  {
    target: '.logo',
    position: 'bottom',
    keyTitle: 'adv7Title',
    keyDesc: 'adv7Desc',
  }
];

// ---------- Tutorial State ----------
RWA.tutorialState = {
  active: false,
  currentStep: 0,
  level: 'beginner', // 'beginner' | 'advanced'
  originalPage: 'explore',
};

// ---------- Show Level Selector ----------
RWA.tutorialShowSelector = function () {
  // Remove existing selector
  const old = document.getElementById('tutorialLevelSelector');
  if (old) old.remove();

  const selector = document.createElement('div');
  selector.id = 'tutorialLevelSelector';
  selector.className = 'tutorial-level-selector show';

  selector.innerHTML = `
    <div class="tutorial-level-box">
      <h3>${RWA.t('tutorialSelect')}</h3>
      <div class="tutorial-level-card" onclick="RWA.tutorialStartLevel('beginner')">
        <div class="level-title">${RWA.t('tutorialBeginner')}</div>
        <div class="level-desc">${RWA.t('tutorialBeginnerDesc')}</div>
      </div>
      <div class="tutorial-level-card" onclick="RWA.tutorialStartLevel('advanced')">
        <div class="level-title">${RWA.t('tutorialAdvanced')}</div>
        <div class="level-desc">${RWA.t('tutorialAdvancedDesc')}</div>
      </div>
      <button class="btn-secondary" style="margin-top:4px;" onclick="RWA.tutorialCloseSelector()">${RWA.t('stepDone')}</button>
    </div>
  `;

  document.body.appendChild(selector);
};

RWA.tutorialCloseSelector = function () {
  const sel = document.getElementById('tutorialLevelSelector');
  if (sel) sel.classList.remove('show');
};

// ---------- Start Tutorial at Level ----------
RWA.tutorialStartLevel = function (level) {
  RWA.tutorialState.active = true;
  RWA.tutorialState.currentStep = 0;
  RWA.tutorialState.level = level;
  RWA.tutorialState.originalPage = RWA.state.currentPage;
  RWA.tutorialState.steps = level === 'advanced'
    ? RWA.tutorialAdvancedSteps
    : RWA.tutorialBeginnerSteps;

  // Close selector
  RWA.tutorialCloseSelector();

  // Create overlay
  const existing = document.getElementById('tutorialOverlay');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.id = 'tutorialOverlay';
  overlay.className = 'tutorial-overlay';

  overlay.innerHTML = `
    <div class="tutorial-backdrop" id="tutorialBackdrop"></div>
    <div class="tutorial-highlight" id="tutorialHighlight"></div>
    <div class="tutorial-tooltip bottom" id="tutorialTooltip">
      <div class="tutorial-step-indicator" id="tutorialDots"></div>
      <div class="tutorial-title" id="tutorialTitle"></div>
      <div class="tutorial-desc" id="tutorialDesc"></div>
      <div class="tutorial-btns">
        <button class="tutorial-btn-skip" id="tutorialSkipBtn" onclick="RWA.tutorialEnd()">${RWA.t('stepDone')}</button>
        <button class="tutorial-btn-back" id="tutorialBackBtn" onclick="RWA.tutorialPrev()" style="display:none;">${RWA.t('stepBack')}</button>
        <button class="tutorial-btn-next" id="tutorialNextBtn" onclick="RWA.tutorialNext()">${RWA.t('stepNext')}</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  overlay.classList.add('active');

  document.getElementById('tutorialBackdrop').addEventListener('click', function () {
    RWA.tutorialEnd();
  });

  RWA.tutorialShowStep(0);
};

// ---------- Main Tutorial Start (called from UI) ----------
RWA.tutorialStart = function () {
  RWA.tutorialShowSelector();
};

// ---------- Show Current Step ----------
RWA.tutorialShowStep = function (index) {
  const steps = RWA.tutorialState.steps;
  if (!steps || index >= steps.length) {
    RWA.tutorialEnd();
    return;
  }

  RWA.tutorialState.currentStep = index;
  const step = steps[index];

  if (step.action && typeof step.action === 'function') {
    step.action();
    setTimeout(function () { RWA.tutorialPositionHighlight(index); }, 400);
  } else {
    RWA.tutorialPositionHighlight(index);
  }

  const titleEl = document.getElementById('tutorialTitle');
  const descEl = document.getElementById('tutorialDesc');
  const nextBtn = document.getElementById('tutorialNextBtn');
  const backBtn = document.getElementById('tutorialBackBtn');
  const skipBtn = document.getElementById('tutorialSkipBtn');

  if (titleEl) titleEl.textContent = RWA.t(step.keyTitle);
  if (descEl) descEl.textContent = RWA.t(step.keyDesc);

  // Last step
  if (index === steps.length - 1) {
    if (nextBtn) nextBtn.textContent = RWA.t('stepDone');
    if (skipBtn) skipBtn.style.display = 'none';
  } else {
    if (nextBtn) nextBtn.textContent = RWA.t('stepNext');
    if (skipBtn) skipBtn.style.display = '';
  }

  // Back button visibility
  if (backBtn) {
    backBtn.style.display = index === 0 ? 'none' : '';
  }

  // Update dots
  const dotsContainer = document.getElementById('tutorialDots');
  if (dotsContainer) {
    dotsContainer.innerHTML = steps.map((_, i) =>
      `<span class="tutorial-dot ${i === index ? 'active' : ''}"></span>`
    ).join('');
  }

  RWA.tutorialPositionTooltip(index);
};

// ---------- Navigation ----------
RWA.tutorialNext = function () {
  RWA.tutorialShowStep(RWA.tutorialState.currentStep + 1);
};

RWA.tutorialPrev = function () {
  if (RWA.tutorialState.currentStep > 0) {
    RWA.tutorialShowStep(RWA.tutorialState.currentStep - 1);
  }
};

// ---------- Position Highlight Ring ----------
RWA.tutorialPositionHighlight = function (index) {
  const steps = RWA.tutorialState.steps;
  if (!steps) return;
  const step = steps[index];
  const target = document.querySelector(step.target);
  const highlight = document.getElementById('tutorialHighlight');

  if (!target || !highlight) return;

  const rect = target.getBoundingClientRect();
  const padding = 8;

  highlight.style.left = (rect.left - padding) + 'px';
  highlight.style.top = (rect.top - padding) + 'px';
  highlight.style.width = (rect.width + padding * 2) + 'px';
  highlight.style.height = (rect.height + padding * 2) + 'px';
  highlight.style.display = 'block';

  target.scrollIntoView({ behavior: 'smooth', block: 'center' });
};

// ---------- Position Tooltip ----------
RWA.tutorialPositionTooltip = function (index) {
  const steps = RWA.tutorialState.steps;
  if (!steps) return;
  const step = steps[index];
  const target = document.querySelector(step.target);
  const tooltip = document.getElementById('tutorialTooltip');

  if (!target || !tooltip) return;

  const rect = target.getBoundingClientRect();
  const tooltipWidth = Math.min(340, window.innerWidth - 40);

  tooltip.classList.remove('bottom', 'top');

  if (step.position === 'top') {
    tooltip.classList.add('top');
    tooltip.style.top = Math.max(60, rect.top - 220) + 'px';
    tooltip.style.bottom = 'auto';
  } else {
    tooltip.classList.add('bottom');
    tooltip.style.top = (rect.bottom + 16) + 'px';
    tooltip.style.bottom = 'auto';
  }

  const leftPos = Math.max(20, Math.min(
    rect.left + rect.width / 2 - tooltipWidth / 2,
    window.innerWidth - tooltipWidth - 20
  ));

  tooltip.style.left = leftPos + 'px';
  tooltip.style.width = tooltipWidth + 'px';
  tooltip.style.maxWidth = tooltipWidth + 'px';
};

// ---------- End Tutorial ----------
RWA.tutorialEnd = function () {
  RWA.tutorialState.active = false;

  const overlay = document.getElementById('tutorialOverlay');
  if (overlay) overlay.classList.remove('active');

  localStorage.setItem('rwa_tutorial_done', 'true');

  setTimeout(function () {
    RWA.clearStack(RWA.tutorialState.originalPage);
    RWA.switchPage(RWA.tutorialState.originalPage);
  }, 100);
};

// ---------- Handle Resize ----------
window.addEventListener('resize', function () {
  if (RWA.tutorialState.active) {
    RWA.tutorialPositionHighlight(RWA.tutorialState.currentStep);
    RWA.tutorialPositionTooltip(RWA.tutorialState.currentStep);
  }
});

window.RWA = RWA;
