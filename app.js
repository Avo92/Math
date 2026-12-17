// ==================== MAIN APPLICATION CONTROLLER ====================

const App = {
  xp: 0,
  streak: 0,
  teacherMode: false,
  toastTimer: null,

  init() {
    this.bindNavigation();
    this.bindTeacherToggle();
    LabManager.init();
    QuestManager.init();
    ConstructManager.init();
    TrapsManager.init();
    renderSummaryCards();
  },

  bindNavigation() {
    document.querySelectorAll('.main-nav .nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        document.querySelectorAll('.main-nav .nav-btn').forEach(b => {
          b.classList.toggle('active', b === btn);
          b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
        });
        document.querySelectorAll('.tab-panel').forEach(panel => {
          panel.classList.toggle('active', panel.id === 'tab-' + target);
        });
        if (target === 'lab') LabManager.render();
        if (target === 'construct') ConstructManager.render();
      });
    });
  },

  bindTeacherToggle() {
    const checkbox = document.getElementById('teacher-mode-toggle');
    checkbox.addEventListener('change', () => {
      this.teacherMode = checkbox.checked;
      document.querySelectorAll('.teacher-card').forEach(el => {
        el.classList.toggle('hidden', !this.teacherMode);
      });
      this.showToast(this.teacherMode ? '👩‍🏫 Ուսուցչի ռեժիմը միացված է' : 'Ուսուցչի ռեժիմն անջատված է');
    });
  },

  addXP(points, bumpStreak = false) {
    this.xp += points;
    if (bumpStreak) this.streak += 1;
    document.getElementById('xp-count').textContent = this.xp;
    document.getElementById('streak-count').textContent = this.streak;
  },

  resetStreak() {
    this.streak = 0;
    document.getElementById('streak-count').textContent = '0';
  },

  showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }
};

window.addEventListener('DOMContentLoaded', () => App.init());
