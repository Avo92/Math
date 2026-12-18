// Main Application Controller for «Պարաբոլի Արկածը · 8-րդ դասարան»

const STORAGE_KEY = 'parabola_quest_8_v1';

const defaultState = () => ({
  xp: 0,
  streak: 0,
  levels: {
    easy: { bestScore: 0, stars: 0, completed: 0 },
    medium: { bestScore: 0, stars: 0, completed: 0 },
    hard: { bestScore: 0, stars: 0, completed: 0 }
  }
});

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return {
      ...defaultState(),
      ...parsed,
      levels: { ...defaultState().levels, ...(parsed.levels || {}) }
    };
  } catch {
    return defaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

// ---------- Navigation & Views ----------
const views = {
  home: document.getElementById('view-home'),
  lab: document.getElementById('view-lab'),
  game: document.getElementById('view-game')
};

function showView(viewName, activeLevel = null) {
  Object.entries(views).forEach(([k, el]) => {
    el.classList.toggle('active', k === viewName);
  });

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    const v = btn.dataset.view;
    const lv = btn.dataset.level;
    const isAct = (v && v === viewName) || (lv && viewName === 'game' && lv === activeLevel);
    btn.classList.toggle('active', Boolean(isAct));
  });

  if (viewName === 'home') {
    updateHomeUI();
    requestAnimationFrame(() => heroGraph.render());
  } else if (viewName === 'lab') {
    requestAnimationFrame(() => updateLab());
  } else if (viewName === 'game') {
    requestAnimationFrame(() => gameGraph.render());
  }
}

function updateStatsBar() {
  document.getElementById('statXp').textContent = state.xp;
  document.getElementById('statStreak').textContent = state.streak;
  const totalStars = state.levels.easy.stars + state.levels.medium.stars + state.levels.hard.stars;
  document.getElementById('statStars').textContent = totalStars;
}

function renderStarsText(n) {
  return '★'.repeat(n) + '☆'.repeat(3 - n);
}

function updateHomeUI() {
  updateStatsBar();
  ['easy', 'medium', 'hard'].forEach((lv) => {
    const total = QUESTIONS[lv].length;
    const info = state.levels[lv];
    document.getElementById(`stars-${lv}`).textContent = renderStarsText(info.stars);
    const pct = Math.round((info.completed / total) * 100);
    document.getElementById(`prog-bar-${lv}`).style.width = `${pct}%`;
    document.getElementById(`prog-text-${lv}`).textContent = `${info.completed} / ${total} լուծված`;
    document.getElementById(`best-${lv}`).textContent =
      info.bestScore > 0 ? `Լավագույն՝ ${info.bestScore}/${total}` : 'Լավագույն՝ —';
  });
}

// ---------- Hero Preview Canvas ----------
const heroCanvas = document.getElementById('heroCanvas');
const heroGraph = new ParabolaGraph(heroCanvas, {
  xMin: -6, xMax: 8, yMin: -6, yMax: 8, showTicks: true
});
heroGraph.curves = [
  { a: 1, b: -2, c: -3, color: '#38bdf8', showFeatures: true, showLabels: true }
];

// ---------- Interactive Lab ----------
const labCanvas = document.getElementById('labCanvas');
const sliderA = document.getElementById('sliderA');
const sliderB = document.getElementById('sliderB');
const sliderC = document.getElementById('sliderC');
const labTargetBanner = document.getElementById('labTargetBanner');

let labTarget = null; // { a, b, c } when target mode is active

const labGraph = new ParabolaGraph(labCanvas, {
  xMin: -10, xMax: 10, yMin: -10, yMax: 10, snapStep: 0.5,
  onHover: (x, y) => {
    document.getElementById('labCoords').textContent = `x: ${formatNum(x)}, y: ${formatNum(y)}`;
  },
  onDragVertex: (vx, vy) => {
    let a = parseFloat(sliderA.value);
    if (Math.abs(a) < 0.01) a = 1;
    // y = a(x - vx)^2 + vy = ax^2 - 2*a*vx*x + (a*vx^2 + vy)
    let b = -2 * a * vx;
    let c = a * vx * vx + vy;
    b = Math.max(-8, Math.min(8, Math.round(b * 2) / 2));
    c = Math.max(-8, Math.min(8, Math.round(c * 2) / 2));
    sliderB.value = b;
    sliderC.value = c;
    updateLab();
  }
});

function updateLab() {
  const a = parseFloat(sliderA.value);
  const b = parseFloat(sliderB.value);
  const c = parseFloat(sliderC.value);

  document.getElementById('valA').textContent = formatNum(a);
  document.getElementById('valB').textContent = formatNum(b);
  document.getElementById('valC').textContent = formatNum(c);
  document.getElementById('labFormula').textContent = formatFormula(a, b, c);

  const info = analyzeQuadratic(a, b, c);

  if (info.isLinear) {
    document.getElementById('mVertex').textContent = 'Չկա (գծային է, a = 0)';
    document.getElementById('mDisc').textContent = '— (y = kx + b)';
    document.getElementById('mRoots').textContent =
      info.roots.length ? `x = ${formatNum(info.roots[0])}` : 'Չկա';
    document.getElementById('mDir').textContent = `(0, ${formatNum(c)}) · ուղիղ գիծ`;
  } else {
    document.getElementById('mVertex').textContent = `(${formatNum(info.x0)}, ${formatNum(info.y0)})`;
    const dSign = info.D > 1e-7 ? 'D > 0' : Math.abs(info.D) <= 1e-7 ? 'D = 0' : 'D < 0';
    document.getElementById('mDisc').textContent = `${formatNum(info.D)} (${dSign})`;
    if (info.roots.length === 2) {
      document.getElementById('mRoots').textContent =
        `x₁ = ${formatNum(info.roots[0])}, x₂ = ${formatNum(info.roots[1])}`;
    } else if (info.roots.length === 1) {
      document.getElementById('mRoots').textContent = `x = ${formatNum(info.roots[0])} (շոշափում)`;
    } else {
      document.getElementById('mRoots').textContent = 'Չի հատում Ox-ը';
    }
    const dir = a > 0 ? '↑ վերև' : '↓ ներքև';
    const widthHint = Math.abs(a) > 1.5 ? 'նեղ' : Math.abs(a) < 0.75 ? 'լայն' : 'միջին';
    document.getElementById('mDir').textContent = `(0, ${formatNum(c)}) · ${dir} (${widthHint})`;
  }

  const curves = [
    { a, b, c, color: '#38bdf8', showFeatures: true, showLabels: true, width: 3 }
  ];

  if (labTarget) {
    curves.push({
      a: labTarget.a, b: labTarget.b, c: labTarget.c,
      color: '#f59e0b', dashed: true, showFeatures: false, width: 2.6
    });
    const matched =
      Math.abs(a - labTarget.a) < 0.01 &&
      Math.abs(b - labTarget.b) < 0.01 &&
      Math.abs(c - labTarget.c) < 0.01;
    labTargetBanner.classList.add('show');
    if (matched) {
      labTargetBanner.classList.add('won');
      labTargetBanner.innerHTML =
        `🎉 <strong>Հրաշալի է։</strong> Դու ճշգրտորեն համընկեցրիր թիրախ պարաբոլը՝ <strong>${formatFormula(a, b, c)}</strong>։ Սեղմիր «🎯 Թիրախի գրավում» նոր թիրախի համար։`;
    } else {
      labTargetBanner.classList.remove('won');
      labTargetBanner.innerHTML =
        `🎯 <strong>Թիրախի գրավում․</strong> Փոխիր a, b, c սահիչները, որպեսզի քո կապույտ պարաբոլը համընկնի ոսկեգույն կետագծով պարաբոլի հետ։`;
    }
  } else {
    labTargetBanner.classList.remove('show', 'won');
  }

  labGraph.curves = curves;
  labGraph.render();
}

[sliderA, sliderB, sliderC].forEach((s) => s.addEventListener('input', updateLab));

document.getElementById('btnLabReset').addEventListener('click', () => {
  labTarget = null;
  sliderA.value = 1;
  sliderB.value = 0;
  sliderC.value = 0;
  updateLab();
});

const LAB_TARGETS = [
  { a: 1, b: -4, c: 3 },
  { a: -1, b: 2, c: 3 },
  { a: 0.5, b: -2, c: -2 },
  { a: -1, b: -4, c: -4 },
  { a: 2, b: -4, c: 0 },
  { a: -0.5, b: 0, c: 4 }
];

document.getElementById('btnLabTarget').addEventListener('click', () => {
  const pick = LAB_TARGETS[Math.floor(Math.random() * LAB_TARGETS.length)];
  labTarget = { ...pick };
  sliderA.value = 1;
  sliderB.value = 0;
  sliderC.value = 0;
  updateLab();
});

document.querySelectorAll('.preset-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    labTarget = null;
    const [a, b, c] = btn.dataset.preset.split(',').map(Number);
    sliderA.value = a;
    sliderB.value = b;
    sliderC.value = c;
    updateLab();
  });
});

// ---------- Game Engine ----------
const gameCanvas = document.getElementById('gameCanvas');
const gameGraph = new ParabolaGraph(gameCanvas, {
  xMin: -8, xMax: 8, yMin: -8, yMax: 8, snapStep: 0.5,
  onHover: (x, y) => {
    document.getElementById('gameCoords').textContent = `x: ${formatNum(x)}, y: ${formatNum(y)}`;
  }
});

let currentLevel = 'easy';
let currentIndex = 0;
let sessionCorrect = 0;
let answeredCurrent = false;
let currentSelection = {};

function startLevel(levelId) {
  currentLevel = levelId;
  currentIndex = 0;
  sessionCorrect = 0;
  document.getElementById('gamePlayArea').style.display = 'block';
  document.getElementById('gameSummaryArea').style.display = 'none';

  document.querySelectorAll('.level-switch-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.switchLevel === levelId);
  });

  showView('game', levelId);
  renderQuestion();
}

function renderQuestion() {
  const list = QUESTIONS[currentLevel];
  const q = list[currentIndex];
  answeredCurrent = false;
  currentSelection = {};

  document.getElementById('gameExerciseBadge').textContent = `${LEVELS_META[currentLevel].short} · ${q.exercise}`;
  document.getElementById('gameProgressText').textContent = `Հարց ${currentIndex + 1} / ${list.length}`;
  document.getElementById('gameProgressBar').style.width = `${((currentIndex + 1) / list.length) * 100}%`;

  document.getElementById('qTitle').textContent = q.title;
  const fEl = document.getElementById('qFormula');
  if (q.formula) {
    fEl.style.display = 'block';
    fEl.textContent = q.formula;
  } else {
    fEl.style.display = 'none';
  }
  document.getElementById('qSub').textContent = q.sub || '';

  // Reset hint & feedback
  const hintBox = document.getElementById('hintBox');
  hintBox.classList.remove('show');
  hintBox.textContent = q.hint;

  const fbBox = document.getElementById('feedbackBox');
  fbBox.classList.remove('show', 'ok', 'err');

  const btnCheck = document.getElementById('btnCheck');
  const btnNext = document.getElementById('btnNext');
  btnNext.style.display = 'none';
  btnNext.textContent = currentIndex === list.length - 1 ? 'Ավարտել մակարդակը 🏆' : 'Հաջորդը →';

  // Canvas setup
  const hasCanvas =
    Boolean(q.curves) ||
    q.type === 'click-point' ||
    q.type === 'slider-build' ||
    Boolean(q.revealCurve);

  const canvasPanel = document.getElementById('gameCanvasPanel');
  const gameGrid = document.getElementById('gameGrid');
  canvasPanel.style.display = hasCanvas ? 'block' : 'none';
  gameGrid.classList.toggle('no-canvas', !hasCanvas);

  gameGraph.onClickPoint = null;
  gameGraph.userPoint = null;
  gameGraph.points = [];

  if (q.range) {
    gameGraph.setRange(q.range[0], q.range[1], q.range[2], q.range[3]);
  } else {
    gameGraph.setRange(-8, 8, -8, 8);
  }

  const hud = document.getElementById('gameCanvasHud');

  if (q.curves) {
    gameGraph.curves = q.curves.map((c) => ({ ...c }));
    hud.textContent = q.type === 'click-point'
      ? 'Սեղմիր ճիշտ կետի վրա գրաֆիկում'
      : 'Ուսումնասիրիր գրաֆիկը';
  } else if (q.type === 'slider-build') {
    const init = q.initial;
    currentSelection = { ...init };
    gameGraph.curves = [
      { a: init.a, b: init.b, c: init.c, color: '#38bdf8', showFeatures: true, showLabels: true, width: 3 },
      { a: q.target.a, b: q.target.b, c: q.target.c, color: '#f59e0b', dashed: true, showFeatures: false, width: 2.6 }
    ];
    hud.textContent = 'Համընկեցրու կապույտ պարաբոլը ոսկեգույն թիրախի հետ';
  } else if (q.revealCurve) {
    gameGraph.curves = [];
    hud.textContent = 'Գրաֆիկը կբացվի պատասխանելուց հետո';
  } else {
    gameGraph.curves = [];
  }

  // Render interactive UI by question type
  const container = document.getElementById('qInteractive');
  container.innerHTML = '';

  if (q.type === 'choice') {
    btnCheck.style.display = 'none';
    const grid = document.createElement('div');
    grid.className = `choices-grid ${q.options.some((o) => o.length > 26) ? 'single-col' : ''}`;
    const letters = ['Ա', 'Բ', 'Գ', 'Դ'];
    q.options.forEach((opt, idx) => {
      const b = document.createElement('button');
      b.className = 'choice-btn';
      b.innerHTML = `<span class="choice-letter">${letters[idx] || idx + 1}</span><span>${opt}</span>`;
      b.addEventListener('click', () => handleChoiceAnswer(idx, b, grid));
      grid.appendChild(b);
    });
    container.appendChild(grid);
  } else if (q.type === 'click-point') {
    btnCheck.style.display = 'inline-flex';
    btnCheck.disabled = true;
    const status = document.createElement('div');
    status.className = 'click-status';
    status.id = 'clickStatus';
    status.textContent = '👆 Սեղմիր կոորդինատային հարթության վրա՝ կետը ընտրելու համար։';
    container.appendChild(status);

    gameGraph.onClickPoint = (x, y) => {
      if (answeredCurrent) return;
      currentSelection = { x, y };
      status.innerHTML = `Ընտրված կետ՝ <strong>(${formatNum(x)}, ${formatNum(y)})</strong>։ Սեղմիր «Ստուգել» կամ փոխիր կետը։`;
      btnCheck.disabled = false;
    };
  } else if (q.type === 'signs-ad' || q.type === 'signs-abc') {
    btnCheck.style.display = 'inline-flex';
    btnCheck.disabled = true;
    const keys = q.type === 'signs-ad' ? ['a', 'D'] : ['a', 'b', 'c'];
    const panel = document.createElement('div');
    panel.className = 'signs-panel';

    keys.forEach((key) => {
      const row = document.createElement('div');
      row.className = 'sign-row';
      const label = key === 'D' ? 'Տարբերիչ D' : `Գործակից ${key}`;
      row.innerHTML = `<span class="sign-label">${label}</span>`;
      const opts = document.createElement('div');
      opts.className = 'sign-options';
      const signs = key === 'a' ? ['>', '<'] : ['>', '=', '<'];
      signs.forEach((s) => {
        const sb = document.createElement('button');
        sb.className = 'sign-btn';
        sb.textContent = `${key} ${s} 0`;
        sb.addEventListener('click', () => {
          if (answeredCurrent) return;
          currentSelection[key] = s;
          opts.querySelectorAll('.sign-btn').forEach((el) => el.classList.remove('selected'));
          sb.classList.add('selected');
          btnCheck.disabled = !keys.every((k) => Boolean(currentSelection[k]));
        });
        opts.appendChild(sb);
      });
      row.appendChild(opts);
      panel.appendChild(row);
    });
    container.appendChild(panel);
  } else if (q.type === 'numeric-pair') {
    btnCheck.style.display = 'inline-flex';
    btnCheck.disabled = false;
    const row = document.createElement('div');
    row.className = 'inputs-row';
    q.labels.forEach((lbl, i) => {
      const wrap = document.createElement('div');
      wrap.className = 'input-field';
      wrap.innerHTML = `
        <label for="numIn${i}">${lbl}</label>
        <input id="numIn${i}" type="text" inputmode="decimal" placeholder="Օր.՝ 2 կամ -3" autocomplete="off" />
      `;
      row.appendChild(wrap);
    });
    container.appendChild(row);
    row.querySelectorAll('input').forEach((inp) => {
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !answeredCurrent) checkCurrentAnswer();
      });
    });
  } else if (q.type === 'numeric-single') {
    btnCheck.style.display = 'inline-flex';
    btnCheck.disabled = false;
    const row = document.createElement('div');
    row.className = 'inputs-row';
    row.innerHTML = `
      <div class="input-field">
        <label for="numSingle">${q.label}</label>
        <input id="numSingle" type="text" inputmode="decimal" placeholder="Մուտքագրիր թիվը" autocomplete="off" />
      </div>
    `;
    container.appendChild(row);
    row.querySelector('input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !answeredCurrent) checkCurrentAnswer();
    });
  } else if (q.type === 'slider-build') {
    btnCheck.style.display = 'inline-flex';
    btnCheck.disabled = false;
    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <div class="lab-formula-banner" id="buildFormula" style="font-size:1.1rem; padding:0.6rem;">${formatFormula(q.initial.a, q.initial.b, q.initial.c)}</div>
      <div class="slider-group">
        <div class="slider-head"><label><strong>a</strong></label><span class="slider-val" id="bValA">${q.initial.a}</span></div>
        <input type="range" id="bSliderA" min="-2" max="2" step="0.5" value="${q.initial.a}" />
      </div>
      <div class="slider-group">
        <div class="slider-head"><label><strong>b</strong></label><span class="slider-val" id="bValB">${q.initial.b}</span></div>
        <input type="range" id="bSliderB" min="-6" max="6" step="1" value="${q.initial.b}" />
      </div>
      <div class="slider-group">
        <div class="slider-head"><label><strong>c</strong></label><span class="slider-val" id="bValC">${q.initial.c}</span></div>
        <input type="range" id="bSliderC" min="-6" max="6" step="1" value="${q.initial.c}" />
      </div>
    `;
    container.appendChild(wrap);
    const updateBuild = () => {
      if (answeredCurrent) return;
      const a = parseFloat(document.getElementById('bSliderA').value);
      const b = parseFloat(document.getElementById('bSliderB').value);
      const c = parseFloat(document.getElementById('bSliderC').value);
      currentSelection = { a, b, c };
      document.getElementById('bValA').textContent = formatNum(a);
      document.getElementById('bValB').textContent = formatNum(b);
      document.getElementById('bValC').textContent = formatNum(c);
      document.getElementById('buildFormula').textContent = formatFormula(a, b, c);
      gameGraph.curves[0].a = a;
      gameGraph.curves[0].b = b;
      gameGraph.curves[0].c = c;
      gameGraph.render();
    };
    ['bSliderA', 'bSliderB', 'bSliderC'].forEach((id) => {
      document.getElementById(id).addEventListener('input', updateBuild);
    });
  }

  requestAnimationFrame(() => gameGraph.render());
}

function handleChoiceAnswer(idx, btnEl, grid) {
  if (answeredCurrent) return;
  const q = QUESTIONS[currentLevel][currentIndex];
  const isOk = idx === q.correctIndex;
  grid.querySelectorAll('.choice-btn').forEach((b, i) => {
    b.disabled = true;
    if (i === q.correctIndex) b.classList.add('correct');
    else if (i === idx && !isOk) b.classList.add('wrong');
  });
  finalizeAnswer(isOk);
}

function parseUserNumber(raw) {
  if (typeof raw !== 'string') return NaN;
  const cleaned = raw.trim().replace(',', '.').replace('−', '-');
  if (!cleaned) return NaN;
  return Number(cleaned);
}

function checkCurrentAnswer() {
  if (answeredCurrent) return;
  const q = QUESTIONS[currentLevel][currentIndex];
  let isOk = false;

  if (q.type === 'click-point') {
    const dist = Math.hypot(
      currentSelection.x - q.targetPoint.x,
      currentSelection.y - q.targetPoint.y
    );
    isOk = dist <= (q.tolerance || 0.65);
    gameGraph.points.push({
      x: q.targetPoint.x,
      y: q.targetPoint.y,
      color: '#22c55e',
      radius: 7.5,
      label: `Ճիշտ՝ (${formatNum(q.targetPoint.x)}, ${formatNum(q.targetPoint.y)})`
    });
  } else if (q.type === 'signs-ad' || q.type === 'signs-abc') {
    isOk = Object.keys(q.answer).every((k) => currentSelection[k] === q.answer[k]);
  } else if (q.type === 'numeric-pair') {
    const v0 = parseUserNumber(document.getElementById('numIn0').value);
    const v1 = parseUserNumber(document.getElementById('numIn1').value);
    if (Number.isNaN(v0) || Number.isNaN(v1)) {
      alert('Խնդրում ենք մուտքագրել երկու թվերը։');
      return;
    }
    if (q.ordered) {
      isOk = Math.abs(v0 - q.answer[0]) < 0.05 && Math.abs(v1 - q.answer[1]) < 0.05;
    } else {
      const direct = Math.abs(v0 - q.answer[0]) < 0.05 && Math.abs(v1 - q.answer[1]) < 0.05;
      const swapped = Math.abs(v0 - q.answer[1]) < 0.05 && Math.abs(v1 - q.answer[0]) < 0.05;
      isOk = direct || swapped;
    }
  } else if (q.type === 'numeric-single') {
    const v = parseUserNumber(document.getElementById('numSingle').value);
    if (Number.isNaN(v)) {
      alert('Խնդրում ենք մուտքագրել թիվ։');
      return;
    }
    isOk = Math.abs(v - q.answer) < 0.05;
  } else if (q.type === 'slider-build') {
    isOk =
      Math.abs(currentSelection.a - q.target.a) < 0.01 &&
      Math.abs(currentSelection.b - q.target.b) < 0.01 &&
      Math.abs(currentSelection.c - q.target.c) < 0.01;
  }

  finalizeAnswer(isOk);
}

function finalizeAnswer(isOk) {
  answeredCurrent = true;
  const q = QUESTIONS[currentLevel][currentIndex];

  if (isOk) {
    sessionCorrect += 1;
    state.streak += 1;
    const bonus = currentLevel === 'hard' ? 25 : currentLevel === 'medium' ? 18 : 12;
    state.xp += bonus;
  } else {
    state.streak = 0;
  }

  saveState();
  updateStatsBar();

  // Reveal curve if configured
  if (q.revealCurve) {
    gameGraph.curves = [{ color: '#38bdf8', ...q.revealCurve }];
    document.getElementById('gameCanvasHud').textContent = 'Ֆունկցիայի գրաֆիկը';
  }
  gameGraph.render();

  const fbBox = document.getElementById('feedbackBox');
  fbBox.classList.add('show', isOk ? 'ok' : 'err');
  document.getElementById('feedbackTitle').textContent = isOk
    ? '✅ Ճիշտ է։ Հրաշալի աշխատանք'
    : '❌ Ոչ մի բան, նայիր բացատրությանը';
  document.getElementById('feedbackBody').textContent = q.explanation;

  document.getElementById('btnCheck').style.display = 'none';
  document.getElementById('btnNext').style.display = 'inline-flex';
}

function showLevelSummary() {
  const list = QUESTIONS[currentLevel];
  const total = list.length;
  const pct = Math.round((sessionCorrect / total) * 100);
  const stars = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0;

  const lvState = state.levels[currentLevel];
  lvState.completed = Math.max(lvState.completed, total);
  lvState.bestScore = Math.max(lvState.bestScore, sessionCorrect);
  lvState.stars = Math.max(lvState.stars, stars);
  saveState();
  updateStatsBar();

  document.getElementById('gamePlayArea').style.display = 'none';
  const sum = document.getElementById('gameSummaryArea');
  sum.style.display = 'block';

  const nextLv = LEVELS_META[currentLevel].next;
  const nextBtnHtml = nextLv
    ? `<button class="btn btn-primary" id="btnNextLevel">Անցնել ${LEVELS_META[nextLv].short} մակարդակ →</button>`
    : `<button class="btn btn-primary" id="btnGoLab">🔬 Բացել Լաբորատորիան</button>`;

  sum.innerHTML = `
    <div class="summary-card">
      <span class="q-badge">${LEVELS_META[currentLevel].name}</span>
      <h2 style="margin-top:0.65rem;">Մակարդակն ավարտվեց</h2>
      <div class="summary-stars">${renderStarsText(stars)}</div>
      <p style="color:var(--muted);">
        ${pct >= 80
          ? 'Հրաշալի արդյունք․ դու արդեն շատ վստահ տիրապետում ես այս փուլին։'
          : 'Լավ փորձ էր․ կարող ես կրկնել մակարդակը կամ փորձարկել Լաբորատորիայում։'}
      </p>
      <div class="summary-stats">
        <div class="summary-stat"><strong>${sessionCorrect}/${total}</strong><span>Ճիշտ պատասխան</span></div>
        <div class="summary-stat"><strong>${pct}%</strong><span>Ճշգրտություն</span></div>
        <div class="summary-stat"><strong>${state.xp}</strong><span>Ընդհանուր XP</span></div>
      </div>
      <div class="summary-actions">
        <button class="btn btn-secondary" id="btnRetryLevel">↺ Կրկնել մակարդակը</button>
        ${nextBtnHtml}
        <button class="btn btn-secondary" id="btnSummaryHome">Գլխավոր էջ</button>
      </div>
    </div>
  `;

  document.getElementById('btnRetryLevel').addEventListener('click', () => startLevel(currentLevel));
  document.getElementById('btnSummaryHome').addEventListener('click', () => showView('home'));
  if (nextLv) {
    document.getElementById('btnNextLevel').addEventListener('click', () => startLevel(nextLv));
  } else {
    document.getElementById('btnGoLab').addEventListener('click', () => showView('lab'));
  }
}

// ---------- Event Listeners ----------
document.getElementById('brandHome').addEventListener('click', () => showView('home'));
document.getElementById('btnOpenLab').addEventListener('click', () => showView('lab'));
document.getElementById('btnBackHome').addEventListener('click', () => showView('home'));

document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (btn.dataset.view) showView(btn.dataset.view);
    else if (btn.dataset.level) startLevel(btn.dataset.level);
  });
});

document.querySelectorAll('[data-start-level]').forEach((btn) => {
  btn.addEventListener('click', () => startLevel(btn.dataset.startLevel));
});

document.querySelectorAll('[data-switch-level]').forEach((btn) => {
  btn.addEventListener('click', () => startLevel(btn.dataset.switchLevel));
});

document.getElementById('btnHint').addEventListener('click', () => {
  document.getElementById('hintBox').classList.toggle('show');
});

document.getElementById('btnCheck').addEventListener('click', checkCurrentAnswer);

document.getElementById('btnNext').addEventListener('click', () => {
  const list = QUESTIONS[currentLevel];
  if (currentIndex + 1 < list.length) {
    currentIndex += 1;
    renderQuestion();
  } else {
    showLevelSummary();
  }
});

document.getElementById('btnResetAll').addEventListener('click', () => {
  if (confirm('Զրոյացնե՞լ բոլոր մակարդակների առաջընթացը և XP-ն։')) {
    state = defaultState();
    saveState();
    updateHomeUI();
  }
});

window.addEventListener('resize', () => {
  heroGraph.render();
  labGraph.render();
  gameGraph.render();
});

// Initial Boot
updateHomeUI();
requestAnimationFrame(() => heroGraph.render());
