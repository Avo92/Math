// Main Application Engine for "Պյութագորասի Ակադեմիա" (8th Grade Geometry)
(function () {
  const STORAGE_KEY = 'pythagoras_academy_8th_v1';
  const PROBLEMS = window.ALL_PROBLEMS;
  const WORLDS = window.GAME_WORLDS;

  const state = loadState();
  let currentWorldId = null; // null means 'all'
  let currentProblemIndex = 0;
  let showAux = false;
  let hintsRevealed = 0;
  let activeMode = 'direct'; // 'direct' | 'guided'
  let guidedStepIdx = 0;
  let proofSelected = [];
  let proofShuffled = [];
  let interactiveState = {};

  function defaultState() {
    return {
      xp: 0,
      streak: 0,
      bestStreak: 0,
      solved: {}, // id -> { stars: 1..3 }
      sound: true,
      dark: false
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return { ...defaultState(), ...JSON.parse(raw) };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  // ==================== WEB AUDIO SFX ====================
  let audioCtx = null;
  function playTone(freqs, dur = 0.14) {
    if (!state.sound) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      freqs.forEach((f, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = f;
        gain.gain.setValueAtTime(0.001, audioCtx.currentTime + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.12, audioCtx.currentTime + idx * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + idx * 0.08 + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(audioCtx.currentTime + idx * 0.08);
        osc.stop(audioCtx.currentTime + idx * 0.08 + dur + 0.02);
      });
    } catch {}
  }

  function sfxSuccess() { playTone([523.25, 659.25, 783.99, 1046.5], 0.18); }
  function sfxStep() { playTone([440, 587.33], 0.12); }
  function sfxError() { playTone([220, 185], 0.16); }

  // ==================== CONFETTI ====================
  function fireConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];
    const particles = Array.from({ length: 70 }, () => ({
      x: canvas.width * (0.25 + Math.random() * 0.5),
      y: canvas.height * 0.35,
      vx: (Math.random() - 0.5) * 11,
      vy: -Math.random() * 10 - 3,
      size: 6 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.25,
      life: 75 + Math.random() * 30
    }));

    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of particles) {
        if (p.life <= 0) continue;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.32;
        p.rot += p.vr;
        p.life--;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.min(1, p.life / 25);
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      }
      if (alive) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(tick);
  }

  // ==================== MATH NORMALIZATION ====================
  function normalizeMath(raw, keepUnits = false) {
    let s = String(raw || '')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, '')
      .replace(/,/g, '.')
      .replace(/−|–|—/g, '-')
      .replace(/×/g, '*')
      .replace(/·/g, '*')
      .replace(/sqrt\(/g, '√(')
      .replace(/sqrt(\d+)/g, '√$1')
      .replace(/\^2/g, '²');
    if (!keepUnits) {
      s = s.replace(/սմ²|դմ²|մ²|մմ²|սմ|դմ|մմ|կմ|մ|սալիկ|°/g, '');
    }
    return s;
  }

  function isAnswerMatch(userRaw, acceptedList) {
    const withUnits = normalizeMath(userRaw, true);
    const normUser = normalizeMath(userRaw, false);
    if (!normUser) return false;
    for (const acc of acceptedList) {
      const accWithUnits = normalizeMath(acc, true);
      const accNoUnits = normalizeMath(acc, false);
      // If the accepted answer specifies a converted unit (e.g., 1կմ, 3սմ²), require exact unit match
      if (accWithUnits !== accNoUnits) {
        if (withUnits === accWithUnits) return true;
        continue;
      }
      if (normUser === accNoUnits) return true;
    }
    // Numeric equivalence fallback (e.g., 12.50 === 12.5 or 3/8 === 0.375)
    const uNum = evalSimpleNumber(normUser);
    if (uNum !== null) {
      for (const acc of acceptedList) {
        const accWithUnits = normalizeMath(acc, true);
        const accNoUnits = normalizeMath(acc, false);
        if (accWithUnits !== accNoUnits) continue;
        const aNum = evalSimpleNumber(accNoUnits);
        if (aNum !== null && Math.abs(uNum - aNum) < 1e-4) return true;
      }
    }
    return false;
  }

  function evalSimpleNumber(expr) {
    // Handles plain numbers, a/b fractions, and k√n expressions
    if (/^-?\d+(\.\d+)?$/.test(expr)) return parseFloat(expr);
    const frac = expr.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
    if (frac) return parseFloat(frac[1]) / parseFloat(frac[2]);
    const rad = expr.match(/^(\d+(?:\.\d+)?)?\*?√(\d+(?:\.\d+)?)(?:\/(\d+(?:\.\d+)?))?$/);
    if (rad) {
      const k = rad[1] ? parseFloat(rad[1]) : 1;
      const n = parseFloat(rad[2]);
      const d = rad[3] ? parseFloat(rad[3]) : 1;
      return (k * Math.sqrt(n)) / d;
    }
    return null;
  }

  // ==================== HEADER & STATS ====================
  function computeProgressSummary() {
    const solvedIds = Object.keys(state.solved);
    const solvedCount = solvedIds.length;
    const totalStars = solvedIds.reduce((acc, id) => acc + (state.solved[id].stars || 1), 0);
    const worldsDone = WORLDS.filter(w => {
      const wProbs = PROBLEMS.filter(p => p.world === w.id);
      return wProbs.every(p => state.solved[p.id]);
    }).map(w => w.id);
    return { solvedCount, totalStars, worldsDone, bestStreak: state.bestStreak };
  }

  function updateStatsUI() {
    const { solvedCount, totalStars } = computeProgressSummary();
    document.getElementById('xpVal').textContent = state.xp;
    document.getElementById('streakVal').textContent = state.streak;
    document.getElementById('solvedVal').textContent = solvedCount;
    document.getElementById('totalStarsVal').textContent = totalStars;

    const pct = Math.round((solvedCount / PROBLEMS.length) * 100);
    document.getElementById('heroPercent').textContent = pct + '%';
    const circ = 314.16;
    document.getElementById('heroRing').style.strokeDashoffset = circ * (1 - pct / 100);

    document.getElementById('soundBtn').textContent = state.sound ? '🔊' : '🔇';
    document.getElementById('themeBtn').textContent = state.dark ? '☀️' : '🌙';
    document.body.classList.toggle('dark', !!state.dark);
  }

  // ==================== VIEW ROUTING ====================
  function showView(id) {
    ['homeView', 'worldView', 'problemView'].forEach(v => {
      document.getElementById(v).classList.toggle('hidden', v !== id);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderHome() {
    updateStatsUI();
    const grid = document.getElementById('worldsGrid');
    grid.innerHTML = '';

    WORLDS.forEach(w => {
      const wProbs = PROBLEMS.filter(p => p.world === w.id);
      const doneCount = wProbs.filter(p => state.solved[p.id]).length;
      const pct = Math.round((doneCount / wProbs.length) * 100);

      const card = document.createElement('div');
      card.className = 'world-card';
      card.innerHTML = `
        <div class="world-banner" style="background: ${w.gradient}">
          <div class="world-icon">${w.icon}</div>
          <div>
            <h4>${w.id}. ${w.title}</h4>
            <small>${w.subtitle}</small>
          </div>
        </div>
        <div class="world-body">
          <p class="world-desc">${w.description}</p>
          <div class="progress-bar-track">
            <div class="progress-bar-fill" style="width:${pct}%; background:${w.color}"></div>
          </div>
          <div class="world-footer">
            <span>Լուծված՝ ${doneCount} / ${wProbs.length}</span>
            <span style="color:${w.color}">${pct === 100 ? '✅ Ավարտված' : 'Բացել →'}</span>
          </div>
        </div>
      `;
      card.addEventListener('click', () => openWorld(w.id));
      grid.appendChild(card);
    });

    showView('homeView');
  }

  function openWorld(worldId) {
    currentWorldId = worldId;
    const header = document.getElementById('worldHeaderInfo');
    let list;
    if (worldId === null) {
      header.innerHTML = `<h2>📋 Դասագրքի բոլոր 52 խնդիրները (213–263 + ✂️)</h2><p>Ընտրիր ցանկացած խնդիր՝ լուծելու կամ կրկնելու համար</p>`;
      list = PROBLEMS;
    } else {
      const w = WORLDS.find(x => x.id === worldId);
      header.innerHTML = `<h2>${w.icon} ${w.title}</h2><p>${w.subtitle}</p>`;
      list = PROBLEMS.filter(p => p.world === worldId);
    }

    const grid = document.getElementById('problemsGrid');
    grid.innerHTML = '';
    list.forEach(p => {
      const rec = state.solved[p.id];
      const stars = rec ? '★'.repeat(rec.stars) + '☆'.repeat(3 - rec.stars) : '☆☆☆';
      const typeLabel =
        p.type === 'proof' ? '🧠 Ապացույց' :
        p.type === 'interactive' ? '🛠️ Ինտերակտիվ' :
        p.type === 'choice' ? '☑️ Ընտրություն' : '🔢 Հաշվարկային';

      const card = document.createElement('div');
      card.className = 'prob-card' + (rec ? ' solved' : '');
      card.innerHTML = `
        <div class="prob-card-top">
          <span class="prob-card-num">Խնդիր ${p.num}</span>
          <span style="color:#f59e0b;letter-spacing:1px">${stars}</span>
        </div>
        <div class="prob-card-title">${p.title}</div>
        <div class="prob-card-meta">
          <span>${typeLabel}</span>
          <span>Էջ ${p.page}</span>
        </div>
      `;
      card.addEventListener('click', () => openProblemById(p.id));
      grid.appendChild(card);
    });

    showView('worldView');
  }

  function openProblemById(id) {
    const idx = PROBLEMS.findIndex(p => p.id === String(id));
    if (idx === -1) return;
    currentProblemIndex = idx;
    renderProblem();
    showView('problemView');
  }

  // ==================== PROBLEM SOLVER ====================
  function renderProblem() {
    const p = PROBLEMS[currentProblemIndex];
    showAux = false;
    hintsRevealed = 0;
    guidedStepIdx = 0;
    activeMode = 'direct';
    proofSelected = [];
    interactiveState = {};

    document.getElementById('probPosition').textContent = `${currentProblemIndex + 1} / ${PROBLEMS.length}`;
    document.getElementById('prevProbBtn').disabled = currentProblemIndex === 0;
    document.getElementById('nextProbBtn').disabled = currentProblemIndex === PROBLEMS.length - 1;

    document.getElementById('probNumberBadge').textContent = `№ ${p.num}`;
    document.getElementById('probPageBadge').textContent = `Էջ ${p.page}`;
    document.getElementById('probTypeBadge').textContent =
      p.type === 'proof' ? '🧠 Ապացույց' :
      p.type === 'interactive' ? '🛠️ Ինտերակտիվ կառուցում' :
      p.type === 'choice' ? '☑️ Ընտրություն' : '🔢 Հաշվարկային';

    const rec = state.solved[p.id];
    document.getElementById('probStarsBadge').textContent = rec
      ? '★'.repeat(rec.stars) + '☆'.repeat(3 - rec.stars)
      : '☆☆☆';

    document.getElementById('probTitle').textContent = p.title;
    document.getElementById('probText').textContent = p.text;

    renderDiagram();
    document.getElementById('toggleAuxBtn').textContent = '✨ Ցույց տալ օժանդակ գծերը';
    document.getElementById('hintCounter').textContent = `0/${p.hints.length}`;
    document.getElementById('hintsBox').innerHTML = '';
    document.getElementById('hintsBox').classList.add('hidden');
    document.getElementById('feedbackBox').classList.add('hidden');
    document.getElementById('explanationBox').classList.add('hidden');

    // Mode tabs only when steps exist for input/choice
    const hasGuided = Array.isArray(p.steps) && p.steps.length > 0;
    const modeBar = document.getElementById('modeSwitchBar');
    modeBar.classList.toggle('hidden', !hasGuided);
    document.getElementById('directModeBtn').classList.add('active');
    document.getElementById('guidedModeBtn').classList.remove('active');

    ['directWorkspace', 'guidedWorkspace', 'proofWorkspace', 'interactiveWorkspace'].forEach(id => {
      document.getElementById(id).classList.add('hidden');
    });

    if (p.type === 'proof') {
      renderProofWorkspace(p);
    } else if (p.type === 'interactive') {
      renderInteractiveWorkspace(p);
    } else {
      renderDirectWorkspace(p);
      if (hasGuided) renderGuidedWorkspace(p);
    }
  }

  function renderDiagram() {
    const p = PROBLEMS[currentProblemIndex];
    document.getElementById('diagramBox').innerHTML = window.DiagramEngine.render(p.diagram, showAux);
  }

  function renderDirectWorkspace(p) {
    const box = document.getElementById('directWorkspace');
    box.classList.remove('hidden');

    if (p.type === 'choice') {
      box.innerHTML = `
        <p style="margin-top:0;font-weight:700;color:var(--text-muted)">Ընտրիր ճիշտ պատասխանը․</p>
        <div class="choices-list" id="choicesList"></div>
      `;
      const list = box.querySelector('#choicesList');
      p.choices.forEach((ch, idx) => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        btn.textContent = ch;
        btn.addEventListener('click', () => {
          if (idx === p.correctChoice) {
            btn.classList.add('correct');
            markSolved(p, 'Գերազանց է։ Ճիշտ պատասխան։');
          } else {
            btn.classList.add('wrong');
            state.streak = 0;
            saveState();
            updateStatsUI();
            sfxError();
            showFeedback(false, 'Սխալ է։ Փորձիր ևս մեկ անգամ կամ օգտվիր «Քայլ առ քայլ օգնական»-ից։');
          }
        });
        list.appendChild(btn);
      });
      return;
    }

    // Input type
    const quickChoicesHtml = p.choicesQuick
      ? `<div style="margin-bottom:12px"><small style="color:var(--text-muted);display:block;margin-bottom:6px">Կամ ընտրիր պատրաստի բանաձևը․</small>
          <div class="math-keypad">${p.choicesQuick.map(c => `<button type="button" class="key-btn quick-fill" data-val="${c}">${c}</button>`).join('')}</div></div>`
      : '';

    box.innerHTML = `
      <label for="answerInput" style="display:block;font-weight:700;margin-bottom:8px;color:var(--text-muted)">Գրիր պատասխանը․</label>
      <div class="answer-row">
        <input id="answerInput" class="math-input" type="text" autocomplete="off" placeholder="Օրինակ՝ 10 կամ 4√3 կամ 3/8" />
        ${p.unit ? `<span class="unit-tag">${p.unit}</span>` : ''}
      </div>
      <div class="math-keypad">
        ${['√', '²', '/', ',', '(', ')', 'a', 'b', 'h', '°'].map(k => `<button type="button" class="key-btn sym-btn" data-sym="${k}">${k}</button>`).join('')}
      </div>
      ${quickChoicesHtml}
      <button id="checkAnswerBtn" class="btn btn-primary btn-lg" style="width:100%">✓ Ստուգել պատասխանը</button>
    `;

    const input = box.querySelector('#answerInput');
    box.querySelectorAll('.sym-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        input.value += btn.dataset.sym;
        input.focus();
      });
    });
    box.querySelectorAll('.quick-fill').forEach(btn => {
      btn.addEventListener('click', () => {
        input.value = btn.dataset.val;
        input.focus();
      });
    });

    const submit = () => {
      const val = input.value.trim();
      if (!val) {
        showFeedback(false, 'Խնդրում ենք մուտքագրել պատասխանը։');
        return;
      }
      if (isAnswerMatch(val, p.answers)) {
        markSolved(p, 'Բրավո՛։ Պատասխանը լիովին ճիշտ է։');
      } else {
        state.streak = 0;
        saveState();
        updateStatsUI();
        sfxError();
        // Check tailored mistake feedback
        const normVal = normalizeMath(val);
        let msg = 'Դեռ ճիշտ չէ։ Ստուգիր հաշվարկը կամ միացրու «Քայլ առ քայլ օգնական» ռեժիմը։';
        if (p.mistakes) {
          for (const [wrongKey, tip] of Object.entries(p.mistakes)) {
            if (normVal === normalizeMath(wrongKey)) {
              msg = '💡 ' + tip;
              break;
            }
          }
        }
        showFeedback(false, msg);
      }
    };

    box.querySelector('#checkAnswerBtn').addEventListener('click', submit);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });
  }

  function renderGuidedWorkspace(p) {
    const box = document.getElementById('guidedWorkspace');
    box.innerHTML = '';

    p.steps.forEach((st, idx) => {
      const isDone = idx < guidedStepIdx;
      const isActive = idx === guidedStepIdx;
      if (idx > guidedStepIdx) return;

      const card = document.createElement('div');
      card.className = 'step-card' + (isDone ? ' done' : '');
      if (isDone) {
        card.innerHTML = `
          <div class="step-prompt">✅ ${st.prompt}</div>
          <div style="font-weight:800;color:var(--success)">Պատասխան՝ ${st.answers[0]} ${st.unit || ''}</div>
        `;
      } else if (isActive) {
        card.innerHTML = `
          <div class="step-prompt">${st.prompt}</div>
          <div class="answer-row">
            <input id="stepInput_${idx}" class="math-input" type="text" autocomplete="off" placeholder="Գրիր այս քայլի պատասխանը" />
            ${st.unit ? `<span class="unit-tag">${st.unit}</span>` : ''}
          </div>
          <div class="math-keypad">
            ${['√', '²', '/', ',', '(', ')', 'a', 'b', 'h', '°'].map(k => `<button type="button" class="key-btn step-sym" data-sym="${k}">${k}</button>`).join('')}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button id="stepCheck_${idx}" class="btn btn-primary">Ստուգել քայլը →</button>
            <button id="stepHintBtn_${idx}" class="btn btn-hint">💡 Քայլի հուշում</button>
          </div>
          <div id="stepHintText_${idx}" class="step-hint-inline hidden">💡 ${st.hint}</div>
        `;
      }
      box.appendChild(card);
    });

    if (guidedStepIdx < p.steps.length) {
      const st = p.steps[guidedStepIdx];
      const inp = box.querySelector(`#stepInput_${guidedStepIdx}`);
      box.querySelectorAll('.step-sym').forEach(b => {
        b.addEventListener('click', () => { inp.value += b.dataset.sym; inp.focus(); });
      });
      box.querySelector(`#stepHintBtn_${guidedStepIdx}`).addEventListener('click', () => {
        box.querySelector(`#stepHintText_${guidedStepIdx}`).classList.remove('hidden');
      });

      const verifyStep = () => {
        if (isAnswerMatch(inp.value, st.answers)) {
          guidedStepIdx++;
          if (guidedStepIdx >= p.steps.length) {
            renderGuidedWorkspace(p);
            if (p.type === 'choice') {
              markSolved(p, `Հիանալի է։ Բոլոր քայլերով ստացանք՝ «${p.choices[p.correctChoice]}»։`);
            } else {
              markSolved(p, 'Հիանալի է։ Դու քայլ առ քայլ ինքնուրույն լուծեցիր ամբողջ խնդիրը։');
            }
          } else {
            sfxStep();
            showFeedback(true, 'Ճիշտ է։ Անցնենք հաջորդ քայլին։');
            renderGuidedWorkspace(p);
          }
        } else {
          sfxError();
          showFeedback(false, 'Փորձիր նորից կամ սեղմիր «Քայլի հուշում» կոճակը։');
        }
      };

      box.querySelector(`#stepCheck_${guidedStepIdx}`).addEventListener('click', verifyStep);
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') verifyStep(); });
      setTimeout(() => inp.focus(), 30);
    }
  }

  // ==================== PROOF BUILDER ====================
  function renderProofWorkspace(p) {
    const box = document.getElementById('proofWorkspace');
    box.classList.remove('hidden');

    if (!proofShuffled.length || proofShuffled.probId !== p.id) {
      const indexed = p.proofSteps.map((text, idx) => ({ idx, text }));
      // Deterministic non-trivial shuffle so it's never already in exact order
      const shuffled = [...indexed];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      if (shuffled.every((item, i) => item.idx === i) && shuffled.length > 1) {
        [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
      }
      proofShuffled = shuffled;
      proofShuffled.probId = p.id;
    }

    const draw = () => {
      box.innerHTML = `
        <p style="margin-top:0;font-weight:700">${p.proofPrompt}</p>
        <p class="proof-section-title">Քո հավաքած ապացույցը (${proofSelected.length}/${p.proofSteps.length}) — սեղմիր քայլի վրա՝ հեռացնելու համար․</p>
        <div class="proof-slot-list" id="proofSlots">
          ${proofSelected.length === 0 ? '<div style="color:var(--text-muted);font-size:13px;padding:10px;border:1.5px dashed var(--border);border-radius:10px">Սեղմիր ներքևի քայլերի վրա՝ ճիշտ հերթականությամբ ավելացնելու համար</div>' : ''}
        </div>
        <p class="proof-section-title">Հասանելի տրամաբանական քայլեր․</p>
        <div class="proof-bank" id="proofBank"></div>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <button id="checkProofBtn" class="btn btn-primary" ${proofSelected.length < p.proofSteps.length ? 'disabled style="opacity:0.5"' : ''}>✓ Ստուգել ապացույցը</button>
          <button id="clearProofBtn" class="btn btn-outline">↺ Մաքրել</button>
        </div>
      `;

      const slots = box.querySelector('#proofSlots');
      proofSelected.forEach((stepObj, orderIdx) => {
        const btn = document.createElement('button');
        btn.className = 'proof-chip selected';
        btn.textContent = `${orderIdx + 1}) ${stepObj.text}`;
        btn.addEventListener('click', () => {
          proofSelected.splice(orderIdx, 1);
          draw();
        });
        slots.appendChild(btn);
      });

      const bank = box.querySelector('#proofBank');
      proofShuffled.forEach(stepObj => {
        const isUsed = proofSelected.some(x => x.idx === stepObj.idx);
        const btn = document.createElement('button');
        btn.className = 'proof-chip' + (isUsed ? ' used' : '');
        btn.textContent = stepObj.text;
        btn.addEventListener('click', () => {
          proofSelected.push(stepObj);
          sfxStep();
          draw();
        });
        bank.appendChild(btn);
      });

      box.querySelector('#clearProofBtn').addEventListener('click', () => {
        proofSelected = [];
        draw();
      });

      box.querySelector('#checkProofBtn').addEventListener('click', () => {
        const ok = proofSelected.every((item, i) => item.idx === i);
        if (ok) {
          showAux = true;
          renderDiagram();
          markSolved(p, 'Ապացույցը կառուցված է անթերի տրամաբանությամբ։ ∎');
        } else {
          sfxError();
          const firstWrong = proofSelected.findIndex((item, i) => item.idx !== i);
          showFeedback(false, `Քայլ ${firstWrong + 1}-ը տեղում չէ։ Մտածիր՝ նախ ինչն է պետք կառուցել կամ նկատել, հետո ինչ հետևություն անել։`);
        }
      });
    };

    draw();
  }

  // ==================== INTERACTIVE CONSTRUCTIONS & PUZZLES ====================
  function renderInteractiveWorkspace(p) {
    const box = document.getElementById('interactiveWorkspace');
    box.classList.remove('hidden');

    if (p.interactiveKind === 'scissors') {
      interactiveState = { cutType: null, rearranged: false };
      const drawScissors = () => {
        const { cutType, rearranged } = interactiveState;
        let svgContent = '';
        if (!rearranged) {
          svgContent = `
            <rect x="70" y="50" width="240" height="120" fill="rgba(5,150,105,0.14)" stroke="#059669" stroke-width="2.6"/>
            ${cutType === 'vertical' ? '<line x1="150" y1="50" x2="150" y2="170" stroke="#dc2626" stroke-width="3" stroke-dasharray="6,4"/><line x1="230" y1="50" x2="230" y2="170" stroke="#dc2626" stroke-width="3" stroke-dasharray="6,4"/>' : ''}
            ${cutType === 'diag' ? '<line x1="70" y1="50" x2="310" y2="170" stroke="#dc2626" stroke-width="3" stroke-dasharray="6,4"/><line x1="190" y1="50" x2="190" y2="170" stroke="#dc2626" stroke-width="3" stroke-dasharray="6,4"/>' : ''}
            ${cutType === 'midpoint' ? `
              <polygon points="70,50 190,50 70,170" fill="rgba(37,99,235,0.28)" stroke="#2563eb" stroke-width="2"/>
              <polygon points="190,50 310,50 310,170" fill="rgba(245,158,11,0.32)" stroke="#d97706" stroke-width="2"/>
              <polygon points="190,50 70,170 310,170" fill="rgba(16,185,129,0.32)" stroke="#059669" stroke-width="2"/>
              <line x1="190" y1="50" x2="70" y2="170" stroke="#dc2626" stroke-width="3" stroke-dasharray="6,4"/>
              <line x1="190" y1="50" x2="310" y2="170" stroke="#dc2626" stroke-width="3" stroke-dasharray="6,4"/>
            ` : ''}
          `;
        } else {
          // Animated / assembled √2 x √2 square from the 3 right isosceles triangles!
          svgContent = `
            <g transform="translate(105,30)">
              <polygon points="0,0 170,0 0,170" fill="rgba(16,185,129,0.35)" stroke="#059669" stroke-width="2.5"/>
              <polygon points="170,0 170,170 85,85" fill="rgba(37,99,235,0.32)" stroke="#2563eb" stroke-width="2.5"/>
              <polygon points="0,170 170,170 85,85" fill="rgba(245,158,11,0.35)" stroke="#d97706" stroke-width="2.5"/>
              <text x="85" y="-8" text-anchor="middle" font-size="13" font-weight="700" fill="#047857">√2 · a</text>
              <text x="-24" y="90" text-anchor="middle" font-size="13" font-weight="700" fill="#047857">√2 · a</text>
              <text x="85" y="190" text-anchor="middle" font-size="13" font-weight="800" fill="#059669">✅ Կատարյալ քառակուսի (3 մասից)</text>
            </g>
          `;
        }

        box.innerHTML = `
          <div class="interactive-status">1. Ընտրիր՝ ինչպես կտրել 1×2 ուղղանկյունը 3 մասի, ապա փորձիր հավաքել քառակուսի․</div>
          <div class="interactive-stage">
            <svg viewBox="0 0 380 225" class="diagram-svg">${svgContent}</svg>
          </div>
          <div class="interactive-controls">
            <button class="btn btn-outline" id="cutV">✂️ 2 ուղղահայաց կտրվածք</button>
            <button class="btn btn-outline" id="cutD">✂️ Անկյունագիծ + կես</button>
            <button class="btn btn-outline" id="cutM">✂️ Վերևի միջնակետից դեպի ներքևի անկյուններ</button>
          </div>
          <button id="assembleSquareBtn" class="btn btn-primary" style="width:100%">🧩 Վերադասավորել մասերը՝ ստանալու համար քառակուսի</button>
        `;

        box.querySelector('#cutV').onclick = () => { interactiveState = { cutType: 'vertical', rearranged: false }; drawScissors(); };
        box.querySelector('#cutD').onclick = () => { interactiveState = { cutType: 'diag', rearranged: false }; drawScissors(); };
        box.querySelector('#cutM').onclick = () => { interactiveState = { cutType: 'midpoint', rearranged: false }; sfxStep(); drawScissors(); };
        box.querySelector('#assembleSquareBtn').onclick = () => {
          if (interactiveState.cutType === 'midpoint') {
            interactiveState.rearranged = true;
            drawScissors();
            markSolved(p, 'Փայլո՛ւն է։ 3 ուղղանկյուն եռանկյուններից հավաքվեց √2·a կողմով ճշգրիտ քառակուսի։');
          } else if (!interactiveState.cutType) {
            showFeedback(false, 'Նախ ընտրիր կտրման ձևը վերևի կոճակներից։');
          } else {
            sfxError();
            showFeedback(false, 'Այս կտրվածքով ստացված մասերից √2 կողմով քառակուսի չի ստացվում։ Փորձիր ստանալ √2 երկարությամբ հատվածներ (1×1 քառակուսու անկյունագիծ)։');
          }
        };
      };
      drawScissors();
      return;
    }

    if (p.interactiveKind === 'cutoutParallelogram') {
      interactiveState = { picked: [] };
      const points = [
        { id: 'O1', x: 180, y: 115, label: 'O₁ (մեծի կենտրոն)' },
        { id: 'O2', x: 224.5, y: 97, label: 'O₂ (փոքրի կենտրոն)' },
        { id: 'A', x: 45, y: 182, label: 'A (գագաթ)' },
        { id: 'C', x: 315, y: 48, label: 'C (գագաթ)' }
      ];
      const drawCutout = () => {
        const picked = interactiveState.picked;
        let lineSvg = '';
        if (picked.length === 2) {
          const p1 = points.find(q => q.id === picked[0]);
          const p2 = points.find(q => q.id === picked[1]);
          const dx = p2.x - p1.x, dy = p2.y - p1.y;
          lineSvg = `<line x1="${p1.x - dx * 3}" y1="${p1.y - dy * 3}" x2="${p2.x + dx * 3}" y2="${p2.y + dy * 3}" stroke="#f59e0b" stroke-width="3.2"/>`;
        }
        box.innerHTML = `
          <div class="interactive-status">Սեղմիր գծագրի վրայի այն <strong>2 կետերի</strong> վրա, որոնցով անցնող ուղիղը միշտ կիսում է ստացված պատկերի մակերեսը․</div>
          <div class="interactive-stage">
            <svg viewBox="0 0 380 220" class="diagram-svg">
              <polygon points="95,48 315,48 265,182 45,182" fill="#15803d" opacity="0.78" stroke="#14532d" stroke-width="2.5"/>
              <polygon points="205,78 258,78 244,116 191,116" fill="#ffffff" stroke="#14532d" stroke-width="2.2"/>
              ${lineSvg}
              ${points.map(pt => `
                <g class="pick-pt" data-id="${pt.id}" style="cursor:pointer">
                  <circle cx="${pt.x}" cy="${pt.y}" r="11" fill="${picked.includes(pt.id) ? '#f59e0b' : '#2563eb'}" stroke="#fff" stroke-width="2.5"/>
                  <text x="${pt.x}" y="${pt.y + 4}" text-anchor="middle" fill="#fff" font-size="10" font-weight="800">${pt.id}</text>
                </g>
              `).join('')}
            </svg>
          </div>
          <div class="interactive-controls">
            ${points.map(pt => `<button class="btn ${picked.includes(pt.id) ? 'btn-primary' : 'btn-outline'} pt-btn" data-id="${pt.id}">${pt.label}</button>`).join('')}
          </div>
        `;
        const togglePt = id => {
          if (interactiveState.picked.includes(id)) {
            interactiveState.picked = interactiveState.picked.filter(x => x !== id);
          } else {
            if (interactiveState.picked.length >= 2) interactiveState.picked = [id];
            else interactiveState.picked.push(id);
          }
          drawCutout();
          if (interactiveState.picked.length === 2) {
            const set = new Set(interactiveState.picked);
            if (set.has('O1') && set.has('O2')) {
              showAux = true;
              renderDiagram();
              markSolved(p, 'Ճիշտ է։ O₁ և O₂ կենտրոններով անցնող ուղիղը կիսում է և՛ մեծ զուգահեռագիծը, և՛ կտրվածքը։');
            } else {
              sfxError();
              showFeedback(false, 'Այս ուղիղը չի կիսում երկու զուգահեռագծերն էլ։ Ընտրիր երկու զուգահեռագծերի համաչափության կենտրոնները։');
            }
          }
        };
        box.querySelectorAll('.pick-pt, .pt-btn').forEach(el => {
          el.addEventListener('click', () => togglePt(el.dataset.id));
        });
      };
      drawCutout();
      return;
    }

    if (p.interactiveKind === 'bisectorConstruction') {
      interactiveState = { tool: null };
      const drawBis = () => {
        const t = interactiveState.tool;
        box.innerHTML = `
          <div class="interactive-status">Ընտրիր եռանկյան B գագաթից տարվող ճիշտ հատվածը, որպեսզի AD / DC = AB / BC (այսինքն՝ AC կողմը բաժանվի AB և BC կողմերին համամասնական մասերի)․</div>
          <div class="interactive-stage">
            <svg viewBox="0 0 380 220" class="diagram-svg">
              <polygon points="140,32 60,185 320,185" fill="rgba(37,99,235,0.09)" stroke="#2563eb" stroke-width="2.6"/>
              ${t === 'altitude' ? '<line x1="140" y1="32" x2="140" y2="185" stroke="#dc2626" stroke-width="2.8"/><text x="140" y="206" text-anchor="middle" font-size="12" fill="#dc2626">Բարձրություն (AD/DC ≠ AB/BC)</text>' : ''}
              ${t === 'median' ? '<line x1="140" y1="32" x2="190" y2="185" stroke="#d97706" stroke-width="2.8"/><text x="190" y="206" text-anchor="middle" font-size="12" fill="#d97706">Միջնագիծ (AD = DC, հավասար է, ոչ համամասնական)</text>' : ''}
              ${t === 'bisector' ? '<line x1="140" y1="32" x2="168" y2="185" stroke="#059669" stroke-width="3"/><text x="168" y="206" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">✅ Կիսորդ՝ AD / DC = AB / BC</text>' : ''}
              <text x="140" y="22" text-anchor="middle" font-weight="700" font-size="13">B</text>
              <text x="48" y="192" text-anchor="middle" font-weight="700" font-size="13">A</text>
              <text x="332" y="192" text-anchor="middle" font-weight="700" font-size="13">C</text>
              <text x="86" y="106" font-weight="700" font-size="13" fill="#1e40af">AB = 6</text>
              <text x="242" y="106" font-weight="700" font-size="13" fill="#1e40af">BC = 9</text>
            </svg>
          </div>
          <div class="interactive-controls">
            <button class="btn btn-outline" id="toolAlt">📏 Բարձրություն</button>
            <button class="btn btn-outline" id="toolMed">📍 Միջնագիծ</button>
            <button class="btn btn-outline" id="toolBis">📐 Անկյան կիսորդ</button>
          </div>
        `;
        box.querySelector('#toolAlt').onclick = () => { interactiveState.tool = 'altitude'; sfxError(); drawBis(); showFeedback(false, 'Բարձրությունը չի բաժանում կողմը մյուս երկու կողմերին համամասնական մասերի։'); };
        box.querySelector('#toolMed').onclick = () => { interactiveState.tool = 'median'; sfxError(); drawBis(); showFeedback(false, 'Միջնագիծը կիսում է կողմը հավասար մասերի (1:1), ոչ թե AB:BC հարաբերությամբ։'); };
        box.querySelector('#toolBis').onclick = () => { interactiveState.tool = 'bisector'; drawBis(); markSolved(p, 'Ճիշտ է։ Հանդիպակաց անկյան կիսորդը կողմը բաժանում է մյուս երկու կողմերին համամասնական մասերի։'); };
      };
      drawBis();
      return;
    }

    if (p.interactiveKind === 'pythagorasSpiral') {
      interactiveState = { stage: 0 }; // 0: base a, 1: perp a + sqrt(2)a, 2: perp a + sqrt(3)a
      const drawSpiral = () => {
        const s = interactiveState.stage;
        box.innerHTML = `
          <div class="interactive-status">Կառուցիր Պյութագորասի պարույրը քայլ առ քայլ․ սկզբում տրված է <strong>a</strong> հատվածը։</div>
          <div class="interactive-stage">
            <svg viewBox="0 0 380 225" class="diagram-svg">
              <line x1="115" y1="185" x2="195" y2="185" stroke="#2563eb" stroke-width="4"/>
              <text x="155" y="205" text-anchor="middle" font-weight="800" font-size="14" fill="#1d4ed8">a</text>
              ${s >= 1 ? `
                <polygon points="115,185 195,185 195,105" fill="rgba(37,99,235,0.16)" stroke="#2563eb" stroke-width="2.5"/>
                <line x1="115" y1="185" x2="195" y2="105" stroke="#dc2626" stroke-width="3.5"/>
                <text x="210" y="148" font-weight="800" font-size="14" fill="#1d4ed8">a</text>
                <text x="166" y="148" font-weight="800" font-size="13" fill="#dc2626">√2·a</text>
              ` : ''}
              ${s >= 2 ? `
                <polygon points="115,185 195,105 138,48" fill="rgba(16,185,129,0.22)" stroke="#059669" stroke-width="2.5"/>
                <line x1="115" y1="185" x2="138" y2="48" stroke="#7c3aed" stroke-width="3.8"/>
                <text x="178" y="68" font-weight="800" font-size="14" fill="#047857">a</text>
                <text x="98" y="114" font-weight="800" font-size="14" fill="#7c3aed">√3·a ✅</text>
              ` : ''}
            </svg>
          </div>
          <div class="interactive-controls">
            <button class="btn ${s >= 1 ? 'btn-secondary' : 'btn-primary'}" id="spStep1" ${s >= 1 ? 'disabled' : ''}>1) Տար ուղղահայաց a էջ → ստացիր √2·a</button>
            <button class="btn ${s === 1 ? 'btn-primary' : 'btn-secondary'}" id="spStep2" ${s !== 1 ? 'disabled' : ''}>2) √2·a-ին տար ուղղահայաց a էջ → ստացիր √3·a</button>
          </div>
        `;
        const b1 = box.querySelector('#spStep1');
        const b2 = box.querySelector('#spStep2');
        if (b1) b1.onclick = () => {
          interactiveState.stage = 1;
          sfxStep();
          drawSpiral();
          showFeedback(true, 'ա) Պատրաստ է՝ √(a² + a²) = √2·a։ Հիմա կառուցիր բ) √3·a հատվածը։');
        };
        if (b2) b2.onclick = () => {
          interactiveState.stage = 2;
          drawSpiral();
          markSolved(p, 'Կեցցե՛ս։ Կառուցեցիր և՛ √2·a, և՛ √3·a հատվածները Պյութագորասի թեորեմով։');
        };
      };
      drawSpiral();
    }
  }

  // ==================== COMPLETION & FEEDBACK ====================
  function showFeedback(isOk, text) {
    const fb = document.getElementById('feedbackBox');
    fb.textContent = text;
    fb.className = 'feedback-box ' + (isOk ? 'ok' : 'err');
    fb.classList.remove('hidden');
  }

  function markSolved(p, message) {
    const starsEarned = hintsRevealed === 0 ? 3 : hintsRevealed === 1 ? 2 : 1;
    const prev = state.solved[p.id];
    const isFirstSolve = !prev;

    state.solved[p.id] = { stars: Math.max(prev ? prev.stars : 0, starsEarned) };
    if (isFirstSolve) {
      state.xp += 20 + starsEarned * 10;
    } else {
      state.xp += 5;
    }
    state.streak += 1;
    if (state.streak > state.bestStreak) state.bestStreak = state.streak;

    saveState();
    updateStatsUI();
    sfxSuccess();
    if (isFirstSolve) fireConfetti();

    document.getElementById('probStarsBadge').textContent =
      '★'.repeat(state.solved[p.id].stars) + '☆'.repeat(3 - state.solved[p.id].stars);

    showFeedback(true, `🎉 ${message} (+${isFirstSolve ? 20 + starsEarned * 10 : 5} XP)`);

    const exp = document.getElementById('explanationBox');
    exp.innerHTML = `
      <h4>📝 Լուծման ամփոփում</h4>
      <p style="margin:0 0 12px">${p.explanation}</p>
      ${currentProblemIndex < PROBLEMS.length - 1 ? '<button id="goNextSolvedBtn" class="btn btn-primary">Հաջորդ խնդիրը ▶</button>' : '<strong>🏆 Դու հասար վերջին խնդրին։</strong>'}
    `;
    exp.classList.remove('hidden');
    const nextBtn = exp.querySelector('#goNextSolvedBtn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        currentProblemIndex++;
        renderProblem();
      });
    }
  }

  // ==================== MODALS ====================
  function renderModals() {
    const tGrid = document.getElementById('theoryGrid');
    tGrid.innerHTML = window.THEORY_CARDS.map(c => `
      <div class="theory-card">
        <h4>${c.title}</h4>
        <div class="theory-formula">${c.formula}</div>
        <p>${c.body}</p>
        <div class="theory-tip">💡 ${c.tip}</div>
      </div>
    `).join('');
  }

  function renderBadges() {
    const summary = computeProgressSummary();
    const bGrid = document.getElementById('badgesGrid');
    bGrid.innerHTML = window.GAME_BADGES.map(b => {
      const ok = b.check(summary);
      return `
        <div class="badge-card ${ok ? 'unlocked' : ''}">
          <div class="badge-icon">${b.icon}</div>
          <div class="badge-title">${b.title}</div>
          <div class="badge-desc">${b.desc}</div>
        </div>
      `;
    }).join('');
  }

  // ==================== EVENT LISTENERS ====================
  function bindEvents() {
    document.getElementById('goHomeBtn').addEventListener('click', renderHome);
    document.getElementById('backToHomeBtn').addEventListener('click', renderHome);
    document.getElementById('allProblemsBtn').addEventListener('click', () => openWorld(null));

    document.getElementById('continueBtn').addEventListener('click', () => {
      const nextUnsolved = PROBLEMS.find(p => !state.solved[p.id]) || PROBLEMS[0];
      currentWorldId = nextUnsolved.world;
      openProblemById(nextUnsolved.id);
    });

    document.getElementById('backToWorldBtn').addEventListener('click', () => openWorld(currentWorldId));
    document.getElementById('prevProbBtn').addEventListener('click', () => {
      if (currentProblemIndex > 0) { currentProblemIndex--; renderProblem(); }
    });
    document.getElementById('nextProbBtn').addEventListener('click', () => {
      if (currentProblemIndex < PROBLEMS.length - 1) { currentProblemIndex++; renderProblem(); }
    });

    document.getElementById('toggleAuxBtn').addEventListener('click', () => {
      showAux = !showAux;
      renderDiagram();
      document.getElementById('toggleAuxBtn').textContent = showAux
        ? '🙈 Թաքցնել օժանդակ գծերը'
        : '✨ Ցույց տալ օժանդակ գծերը';
    });

    document.getElementById('hintBtn').addEventListener('click', () => {
      const p = PROBLEMS[currentProblemIndex];
      if (hintsRevealed >= p.hints.length) return;
      hintsRevealed++;
      showAux = true;
      renderDiagram();
      document.getElementById('toggleAuxBtn').textContent = '🙈 Թաքցնել օժանդակ գծերը';
      document.getElementById('hintCounter').textContent = `${hintsRevealed}/${p.hints.length}`;
      const hBox = document.getElementById('hintsBox');
      hBox.classList.remove('hidden');
      const item = document.createElement('div');
      item.className = 'hint-item';
      item.innerHTML = `<strong>Հուշում ${hintsRevealed}:</strong> ${p.hints[hintsRevealed - 1]}`;
      hBox.appendChild(item);
    });

    document.getElementById('directModeBtn').addEventListener('click', () => {
      activeMode = 'direct';
      document.getElementById('directModeBtn').classList.add('active');
      document.getElementById('guidedModeBtn').classList.remove('active');
      document.getElementById('directWorkspace').classList.remove('hidden');
      document.getElementById('guidedWorkspace').classList.add('hidden');
    });

    document.getElementById('guidedModeBtn').addEventListener('click', () => {
      activeMode = 'guided';
      document.getElementById('guidedModeBtn').classList.add('active');
      document.getElementById('directModeBtn').classList.remove('active');
      document.getElementById('directWorkspace').classList.add('hidden');
      document.getElementById('guidedWorkspace').classList.remove('hidden');
      renderGuidedWorkspace(PROBLEMS[currentProblemIndex]);
    });

    const doJump = () => {
      const q = document.getElementById('jumpInput').value.trim();
      if (!q) return;
      const found = PROBLEMS.find(p => p.id === q || String(p.num) === q || (q.includes('մկրատ') && p.id === 'scissors'));
      if (found) {
        currentWorldId = found.world;
        openProblemById(found.id);
        document.getElementById('jumpInput').value = '';
      } else {
        alert('Գրիր խնդրի համարը 213-ից 263 միջակայքում (կամ «մկրատ»):');
      }
    };
    document.getElementById('jumpBtn').addEventListener('click', doJump);
    document.getElementById('jumpInput').addEventListener('keydown', e => { if (e.key === 'Enter') doJump(); });

    document.getElementById('theoryBtn').addEventListener('click', () => {
      document.getElementById('theoryModal').classList.remove('hidden');
    });
    document.getElementById('badgesBtn').addEventListener('click', () => {
      renderBadges();
      document.getElementById('badgesModal').classList.remove('hidden');
    });

    document.querySelectorAll('[data-close]').forEach(el => {
      el.addEventListener('click', () => {
        document.getElementById(el.dataset.close).classList.add('hidden');
      });
    });

    document.getElementById('soundBtn').addEventListener('click', () => {
      state.sound = !state.sound;
      saveState();
      updateStatsUI();
    });

    document.getElementById('themeBtn').addEventListener('click', () => {
      state.dark = !state.dark;
      saveState();
      updateStatsUI();
    });

    document.getElementById('resetProgressBtn').addEventListener('click', () => {
      if (confirm('Վստա՞հ ես, որ ուզում ես զրոյացնել ամբողջ առաջընթացը։')) {
        Object.assign(state, defaultState());
        saveState();
        renderBadges();
        renderHome();
        document.getElementById('badgesModal').classList.add('hidden');
      }
    });
  }

  // INIT
  renderModals();
  bindEvents();
  renderHome();
})();
