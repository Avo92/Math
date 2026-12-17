// ==================== QUEST PROBLEMS, CONSTRUCTION CHALLENGES, TRAPS & SUMMARY ====================

const QuestManager = {
  activeTopic: 'all',
  filtered: [],
  currentIndex: 0,
  solvedIds: new Set(),
  answeredCurrent: false,
  showHint: false,

  init() {
    this.renderTopicFilters();
    this.setTopic('all');
  },

  renderTopicFilters() {
    const wrap = document.getElementById('quest-topic-filters');
    wrap.innerHTML = TOPICS.map(t => `
      <button class="filter-pill ${t.id === this.activeTopic ? 'active' : ''}" data-topic="${t.id}">
        ${t.label}
      </button>
    `).join('');
    wrap.querySelectorAll('.filter-pill').forEach(btn => {
      btn.addEventListener('click', () => this.setTopic(btn.dataset.topic));
    });
  },

  setTopic(topicId) {
    this.activeTopic = topicId;
    this.filtered = topicId === 'all' ? PROBLEMS : PROBLEMS.filter(p => p.topic === topicId);
    this.currentIndex = 0;
    this.answeredCurrent = false;
    this.showHint = false;
    document.querySelectorAll('#quest-topic-filters .filter-pill').forEach(b => {
      b.classList.toggle('active', b.dataset.topic === topicId);
    });
    this.render();
  },

  goTo(idx) {
    this.currentIndex = idx;
    this.answeredCurrent = false;
    this.showHint = false;
    this.render();
  },

  render() {
    const total = PROBLEMS.length;
    const solved = this.solvedIds.size;
    document.getElementById('quest-progress-text').textContent = `Լուծված է՝ ${solved} / ${total}`;
    document.getElementById('quest-progress-fill').style.width = `${Math.round((solved / total) * 100)}%`;

    const p = this.filtered[this.currentIndex];
    if (!p) return;

    const dotsHtml = this.filtered.map((item, i) => `
      <button class="q-dot ${i === this.currentIndex ? 'current' : ''} ${this.solvedIds.has(item.id) ? 'solved' : ''}"
        onclick="QuestManager.goTo(${i})" title="${item.topicLabel}">${i + 1}</button>
    `).join('');

    const stage = document.getElementById('quest-stage');
    stage.innerHTML = `
      <div class="quest-dots">${dotsHtml}</div>
      <div class="quest-card-grid">
        <div class="quest-diagram-box">${p.svg}</div>
        <div>
          <div class="quest-meta">
            <span class="badge">${p.topicLabel}</span>
            <span class="badge ${p.difficulty}">${p.diffLabel}</span>
            ${this.solvedIds.has(p.id) ? '<span class="badge easy">✅ Լուծված է</span>' : ''}
          </div>
          <p class="quest-question">${p.question}</p>
          <div class="options-grid" id="quest-options">
            ${p.options.map((opt, idx) => `
              <button class="option-btn" data-idx="${idx}" onclick="QuestManager.choose(${idx})">
                <strong>${['Ա', 'Բ', 'Գ', 'Դ'][idx]}.</strong> ${opt}
              </button>
            `).join('')}
          </div>
          <div id="quest-hint-box" class="callout ${this.showHint ? '' : 'hidden'}" style="margin-bottom:10px">
            💡 <strong>Հուշում.</strong> ${p.hint}
          </div>
          <div id="quest-feedback-box" class="hidden"></div>
          <div class="panel-card teacher-card ${App.teacherMode ? '' : 'hidden'}" style="margin-top:12px;padding:12px">
            <strong style="color:#5b21b6">👩‍🏫 Ուսուցչի նշում.</strong> ${p.teacherNote}
          </div>
          <div class="quest-actions">
            <button class="btn btn-outline btn-sm" onclick="QuestManager.toggleHint()">💡 Հուշում</button>
            <div class="chip-row">
              <button class="btn btn-outline btn-sm" ${this.currentIndex === 0 ? 'disabled' : ''} onclick="QuestManager.goTo(${this.currentIndex - 1})">← Նախորդը</button>
              <button class="btn btn-primary btn-sm" onclick="QuestManager.next()">Հաջորդը →</button>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  toggleHint() {
    this.showHint = !this.showHint;
    const box = document.getElementById('quest-hint-box');
    if (box) box.classList.toggle('hidden', !this.showHint);
  },

  choose(idx) {
    if (this.answeredCurrent) return;
    const p = this.filtered[this.currentIndex];
    const buttons = document.querySelectorAll('#quest-options .option-btn');
    const fb = document.getElementById('quest-feedback-box');

    if (idx === p.correct) {
      this.answeredCurrent = true;
      buttons[idx].classList.add('correct');
      buttons.forEach(b => b.disabled = true);

      const firstTime = !this.solvedIds.has(p.id);
      this.solvedIds.add(p.id);
      if (firstTime) {
        const pts = p.difficulty === 'hard' ? 20 : p.difficulty === 'medium' ? 15 : 10;
        App.addXP(pts, true);
        App.showToast(`🎉 Ճիշտ է։ +${pts} միավոր`);
      } else {
        App.showToast('✅ Ճիշտ պատասխան');
      }

      fb.className = 'callout success';
      fb.innerHTML = `<strong>✅ Բրավո՛, ճիշտ է։</strong><br>${p.explanation}`;

      // Update progress bar immediately
      const solved = this.solvedIds.size;
      document.getElementById('quest-progress-text').textContent = `Լուծված է՝ ${solved} / ${PROBLEMS.length}`;
      document.getElementById('quest-progress-fill').style.width = `${Math.round((solved / PROBLEMS.length) * 100)}%`;
      document.querySelectorAll('.q-dot')[this.currentIndex]?.classList.add('solved');
    } else {
      buttons[idx].classList.add('wrong');
      buttons[idx].disabled = true;
      App.resetStreak();
      fb.className = 'callout danger';
      fb.innerHTML = `<strong>❌ Ոչ մի բան, նորից փորձի՛ր։</strong> Կարող ես սեղմել «💡 Հուշում» կոճակը։`;
    }
  },

  next() {
    if (this.currentIndex < this.filtered.length - 1) {
      this.goTo(this.currentIndex + 1);
    } else {
      this.goTo(0);
    }
  }
};

// ==================== CONSTRUCTION CHALLENGES ("Կառուցի՛ր ճիշտը") ====================
const ConstructManager = {
  canvas: null,
  ctx: null,
  W: 760,
  H: 460,
  currentIdx: 0,
  dragging: false,
  completed: new Set(),

  missions: [
    {
      id: 'c1',
      title: '1. Գտի՛ր միջնագիծը',
      desc: 'Քաշի՛ր M կետը BC կողմի վրայով այնպես, որ AM-ը դառնա △ABC եռանկյան միջնագիծը (BM = MC)։',
      teacher: 'Հարցրեք աշակերտին՝ արդյո՞ք M-ը պետք է գտնվի A-ի ուղիղ ներքևում (ոչ, միայն հավասարասրուն եռանկյունում)։',
      A: { x: 255, y: 75 },
      B: { x: 120, y: 375 },
      C: { x: 640, y: 375 },
      initPt: { x: 240, y: 375 },
      ptLabel: 'M',
      constrain(pos) { return { x: Math.max(130, Math.min(630, pos.x)), y: 375 }; },
      evaluate(pt, m) {
        const bm = Geo.dist(m.B, pt) / 26;
        const mc = Geo.dist(pt, m.C) / 26;
        const ok = Math.abs(bm - mc) < 0.35;
        return {
          passed: ok,
          checks: [
            { label: `BM = ${bm.toFixed(1)} սմ, MC = ${mc.toFixed(1)} սմ (պետք է հավասար լինեն)`, ok }
          ],
          badge: ok ? '✅ Հրաշալի է։ AM-ը միջնագիծ է (BM = MC)' : `BM = ${bm.toFixed(1)} սմ · MC = ${mc.toFixed(1)} սմ`
        };
      },
      draw(ctx, pt, m, res) {
        ctx.beginPath(); ctx.moveTo(m.A.x, m.A.y); ctx.lineTo(m.B.x, m.B.y); ctx.lineTo(m.C.x, m.C.y); ctx.closePath();
        ctx.fillStyle = 'rgba(79,70,229,0.06)'; ctx.fill();
        ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2.6; ctx.stroke();

        ctx.beginPath(); ctx.moveTo(m.A.x, m.A.y); ctx.lineTo(pt.x, pt.y);
        ctx.strokeStyle = res.passed ? '#10b981' : '#4f46e5'; ctx.lineWidth = 3; ctx.stroke();

        if (res.passed) {
          Geo.drawTicks(ctx, m.B, pt, 1, '#10b981');
          Geo.drawTicks(ctx, pt, m.C, 1, '#10b981');
        }
        Geo.drawPoint(ctx, m.A, 'A', '#334155', false, { x: 0, y: -18 });
        Geo.drawPoint(ctx, m.B, 'B', '#334155', false, { x: -16, y: 14 });
        Geo.drawPoint(ctx, m.C, 'C', '#334155', false, { x: 16, y: 14 });
        Geo.drawPoint(ctx, pt, 'M', res.passed ? '#10b981' : '#ef4444', true, { x: 0, y: 24 });
      }
    },
    {
      id: 'c2',
      title: '2. Կառուցի՛ր ուղղահայաց',
      desc: 'Քաշի՛ր H կետը a ուղղի վրայով այնպես, որ PH-ը լինի ուղղահայաց a ուղղին (∠PHa = 90°)։',
      teacher: 'Ուշադրություն դարձրեք, որ a ուղիղը թեքված է՝ սա ստուգում է, թե աշակերտը հասկանում է 90°-ը ոչ միայն հորիզոնական ուղղի համար։',
      P: { x: 330, y: 110 },
      L1: { x: 80, y: 390 },
      L2: { x: 680, y: 270 },
      initPt: { x: 560, y: 294 },
      ptLabel: 'H',
      constrain(pos, m) {
        const f = Geo.footOfPerp(pos, m.L1, m.L2);
        const t = Math.max(0.08, Math.min(0.92, f.t));
        return { x: m.L1.x + t * (m.L2.x - m.L1.x), y: m.L1.y + t * (m.L2.y - m.L1.y) };
      },
      evaluate(pt, m) {
        const ang = Geo.angleDeg(m.P, pt, m.L2);
        const ok = Math.abs(ang - 90) < 1.8;
        return {
          passed: ok,
          checks: [
            { label: `∠PHa = ${ang.toFixed(1)}° (պետք է լինի 90° ± 1.8°)` , ok }
          ],
          badge: ok ? '✅ PH ⊥ a (90°) — Առաջադրանքը կատարված է' : `Ներկա անկյունը՝ ${ang.toFixed(1)}°`
        };
      },
      draw(ctx, pt, m, res) {
        ctx.beginPath(); ctx.moveTo(m.L1.x, m.L1.y); ctx.lineTo(m.L2.x, m.L2.y);
        ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 3; ctx.stroke();
        ctx.fillStyle = '#334155'; ctx.font = 'italic 700 18px serif'; ctx.fillText('a', m.L2.x + 8, m.L2.y);

        ctx.beginPath(); ctx.moveTo(m.P.x, m.P.y); ctx.lineTo(pt.x, pt.y);
        ctx.strokeStyle = res.passed ? '#10b981' : '#f59e0b'; ctx.lineWidth = 3; ctx.stroke();

        if (res.passed) {
          Geo.drawRightAngle(ctx, pt, m.P, m.L2, 16, '#10b981');
        } else {
          Geo.drawAngleArc(ctx, pt, m.P, m.L2, 34, 'rgba(245,158,11,0.18)', '#d97706', `${Geo.angleDeg(m.P, pt, m.L2).toFixed(0)}°`);
        }
        Geo.drawPoint(ctx, m.P, 'P', '#4f46e5', false, { x: 0, y: -18 });
        Geo.drawPoint(ctx, pt, 'H', res.passed ? '#10b981' : '#ef4444', true, { x: 8, y: 24 });
      }
    },
    {
      id: 'c3',
      title: '3. Բութանկյուն + Հավասարասրուն',
      desc: 'Քաշի՛ր A գագաթն այնպես, որ △ABC եռանկյունը միաժամանակ լինի և՛ ՀԱՎԱՍԱՐԱՍՐՈՒՆ (AB = AC), և՛ ԲՈՒԹԱՆԿՅՈՒՆ (∠A > 105°)։',
      teacher: 'Աշակերտը պետք է A-ն տեղադրի BC-ի միջնուղղահայացի վրա և բավականաչափ ցածր։',
      B: { x: 140, y: 375 },
      C: { x: 620, y: 375 },
      initPt: { x: 240, y: 110 },
      ptLabel: 'A',
      constrain(pos) { return { x: Math.max(80, Math.min(680, pos.x)), y: Math.max(60, Math.min(340, pos.y)) }; },
      evaluate(pt, m) {
        const ab = Geo.dist(pt, m.B) / 25;
        const ac = Geo.dist(pt, m.C) / 25;
        const angA = Geo.angleDeg(m.B, pt, m.C);
        const okIso = Math.abs(ab - ac) < 0.45;
        const okObt = angA > 105;
        return {
          passed: okIso && okObt,
          checks: [
            { label: `Հավասարասրուն՝ AB = ${ab.toFixed(1)}, AC = ${ac.toFixed(1)} սմ`, ok: okIso },
            { label: `Բութանկյուն՝ ∠A = ${angA.toFixed(0)}° (պետք է > 105°)` , ok: okObt }
          ],
          badge: (okIso && okObt) ? '✅ Բութանկյուն հավասարասրուն եռանկյուն է' : `∠A = ${angA.toFixed(0)}° · AB = ${ab.toFixed(1)}, AC = ${ac.toFixed(1)}`
        };
      },
      draw(ctx, pt, m, res) {
        ctx.beginPath(); ctx.moveTo(pt.x, pt.y); ctx.lineTo(m.B.x, m.B.y); ctx.lineTo(m.C.x, m.C.y); ctx.closePath();
        ctx.fillStyle = res.passed ? 'rgba(16,185,129,0.16)' : 'rgba(79,70,229,0.08)'; ctx.fill();
        ctx.strokeStyle = res.passed ? '#059669' : '#334155'; ctx.lineWidth = 2.6; ctx.stroke();

        Geo.drawAngleArc(ctx, pt, m.B, m.C, 36, 'rgba(245,158,11,0.2)', '#d97706', `${Geo.angleDeg(m.B, pt, m.C).toFixed(0)}°`);
        if (res.checks[0].ok) {
          Geo.drawTicks(ctx, pt, m.B, 1, '#10b981');
          Geo.drawTicks(ctx, pt, m.C, 1, '#10b981');
        }
        Geo.drawPoint(ctx, m.B, 'B', '#334155', false, { x: -16, y: 14 });
        Geo.drawPoint(ctx, m.C, 'C', '#334155', false, { x: 16, y: 14 });
        Geo.drawPoint(ctx, pt, 'A', res.passed ? '#10b981' : '#ef4444', true, { x: 0, y: -20 });
      }
    },
    {
      id: 'c4',
      title: '4. Արտաքին անկյունը = 120°',
      desc: 'Քաշի՛ր A գագաթն այնպես, որ C գագաթի արտաքին ∠ACD անկյունը դառնա 120°։',
      teacher: 'Հուշում. երբ արտաքին անկյունը 120° է, ներքին ∠ACB-ն 60° է, իսկ ∠A + ∠B = 120°։',
      B: { x: 110, y: 365 },
      C: { x: 470, y: 365 },
      D: { x: 675, y: 365 },
      initPt: { x: 250, y: 130 },
      ptLabel: 'A',
      constrain(pos) { return { x: Math.max(80, Math.min(640, pos.x)), y: Math.max(60, Math.min(315, pos.y)) }; },
      evaluate(pt, m) {
        const angC = Geo.angleDeg(pt, m.C, m.B);
        const ext = 180 - angC;
        const ok = Math.abs(ext - 120) < 2;
        return {
          passed: ok,
          checks: [
            { label: `Արտաքին ∠ACD = ${ext.toFixed(1)}° (թիրախը՝ 120° ± 2°)` , ok }
          ],
          badge: ok ? '✅ Ճշգրիտ 120° արտաքին անկյուն' : `Արտաքին ∠ACD = ${ext.toFixed(1)}°`
        };
      },
      draw(ctx, pt, m, res) {
        ctx.beginPath(); ctx.moveTo(pt.x, pt.y); ctx.lineTo(m.B.x, m.B.y); ctx.lineTo(m.C.x, m.C.y); ctx.closePath();
        ctx.fillStyle = 'rgba(79,70,229,0.07)'; ctx.fill();
        ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2.6; ctx.stroke();

        ctx.beginPath(); ctx.moveTo(m.C.x, m.C.y); ctx.lineTo(m.D.x, m.D.y);
        ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 2.8; ctx.stroke();

        const ext = 180 - Geo.angleDeg(pt, m.C, m.B);
        Geo.drawAngleArc(ctx, m.C, m.D, pt, 48, res.passed ? 'rgba(16,185,129,0.25)' : 'rgba(239,68,68,0.2)', res.passed ? '#059669' : '#dc2626', `${ext.toFixed(0)}°`);
        Geo.drawPoint(ctx, m.B, 'B', '#334155', false, { x: -16, y: 14 });
        Geo.drawPoint(ctx, m.C, 'C', '#334155', false, { x: 0, y: 22 });
        Geo.drawPoint(ctx, m.D, 'D', '#ef4444', false, { x: 0, y: 22 });
        Geo.drawPoint(ctx, pt, 'A', res.passed ? '#10b981' : '#4f46e5', true, { x: 0, y: -20 });
      }
    },
    {
      id: 'c5',
      title: '5. Կառուցի՛ր կիսորդ',
      desc: 'Քաշի՛ր L կետը BC կողմի վրայով այնպես, որ AL-ը կիսի ∠BAC անկյունը (∠BAL = ∠CAL)։',
      teacher: 'Ուշադրություն դարձրեք՝ L-ը BC-ի միջնակետը ՉԷ, քանի որ AB ≠ AC։',
      A: { x: 215, y: 75 },
      B: { x: 120, y: 375 },
      C: { x: 645, y: 375 },
      initPt: { x: 470, y: 375 },
      ptLabel: 'L',
      constrain(pos) { return { x: Math.max(135, Math.min(630, pos.x)), y: 375 }; },
      evaluate(pt, m) {
        const a1 = Geo.angleDeg(m.B, m.A, pt);
        const a2 = Geo.angleDeg(pt, m.A, m.C);
        const ok = Math.abs(a1 - a2) < 1.5;
        return {
          passed: ok,
          checks: [
            { label: `∠BAL = ${a1.toFixed(1)}°, ∠CAL = ${a2.toFixed(1)}° (պետք է հավասար լինեն)`, ok }
          ],
          badge: ok ? '✅ AL-ը ∠A անկյան կիսորդն է' : `∠BAL = ${a1.toFixed(1)}° · ∠CAL = ${a2.toFixed(1)}°`
        };
      },
      draw(ctx, pt, m, res) {
        ctx.beginPath(); ctx.moveTo(m.A.x, m.A.y); ctx.lineTo(m.B.x, m.B.y); ctx.lineTo(m.C.x, m.C.y); ctx.closePath();
        ctx.fillStyle = 'rgba(139,92,246,0.06)'; ctx.fill();
        ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2.6; ctx.stroke();

        ctx.beginPath(); ctx.moveTo(m.A.x, m.A.y); ctx.lineTo(pt.x, pt.y);
        ctx.strokeStyle = res.passed ? '#10b981' : '#8b5cf6'; ctx.lineWidth = 3; ctx.stroke();

        const a1 = Geo.angleDeg(m.B, m.A, pt);
        const a2 = Geo.angleDeg(pt, m.A, m.C);
        Geo.drawAngleArc(ctx, m.A, m.B, pt, 42, 'rgba(79,70,229,0.18)', '#4f46e5', `${a1.toFixed(0)}°`);
        Geo.drawAngleArc(ctx, m.A, pt, m.C, 50, 'rgba(139,92,246,0.18)', '#7c3aed', `${a2.toFixed(0)}°`);

        Geo.drawPoint(ctx, m.A, 'A', '#334155', false, { x: 0, y: -18 });
        Geo.drawPoint(ctx, m.B, 'B', '#334155', false, { x: -16, y: 14 });
        Geo.drawPoint(ctx, m.C, 'C', '#334155', false, { x: 16, y: 14 });
        Geo.drawPoint(ctx, pt, 'L', res.passed ? '#10b981' : '#ef4444', true, { x: 0, y: 24 });
      }
    }
  ],

  pt: { x: 0, y: 0 },

  init() {
    this.canvas = document.getElementById('construct-canvas');
    this.ctx = this.canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = this.W * dpr;
    this.canvas.height = this.H * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    this.bindEvents();
    this.loadMission(0);
  },

  bindEvents() {
    const getPos = e => {
      const rect = this.canvas.getBoundingClientRect();
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      const cy = e.touches ? e.touches[0].clientY : e.clientY;
      return { x: ((cx - rect.left) / rect.width) * this.W, y: ((cy - rect.top) / rect.height) * this.H };
    };
    const down = e => {
      const pos = getPos(e);
      if (Geo.dist(pos, this.pt) < 30) {
        this.dragging = true;
        e.preventDefault();
      }
    };
    const move = e => {
      if (!this.dragging) return;
      e.preventDefault();
      const m = this.missions[this.currentIdx];
      this.pt = m.constrain(getPos(e), m);
      this.render();
    };
    const up = () => { this.dragging = false; };

    this.canvas.addEventListener('mousedown', down);
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
    this.canvas.addEventListener('touchstart', down, { passive: false });
    window.addEventListener('touchmove', move, { passive: false });
    window.addEventListener('touchend', up);
  },

  loadMission(idx) {
    this.currentIdx = idx;
    const m = this.missions[idx];
    this.pt = { ...m.initPt };
    this.renderSelector();
    this.render();
  },

  renderSelector() {
    const wrap = document.getElementById('construct-selector');
    wrap.innerHTML = this.missions.map((m, i) => `
      <button class="btn btn-sm ${i === this.currentIdx ? 'btn-primary' : this.completed.has(m.id) ? 'btn-success' : 'btn-outline'}"
        onclick="ConstructManager.loadMission(${i})">
        ${this.completed.has(m.id) ? '✅ ' : ''}${i + 1}
      </button>
    `).join('');
  },

  render() {
    const m = this.missions[this.currentIdx];
    const res = m.evaluate(this.pt, m);

    if (res.passed && !this.completed.has(m.id)) {
      this.completed.add(m.id);
      App.addXP(25, true);
      App.showToast(`🏆 Առաջադրանքը կատարված է։ +25 միավոր`);
      this.renderSelector();
    }

    Geo.drawGrid(this.ctx, this.W, this.H);
    m.draw(this.ctx, this.pt, m, res);

    document.getElementById('construct-status-badge').textContent = res.badge;
    document.getElementById('construct-mission-panel').innerHTML = `
      <h3>${m.title}</h3>
      <p>${m.desc}</p>
      ${res.passed ? `<button class="btn btn-success" style="width:100%" onclick="ConstructManager.loadMission(${(this.currentIdx + 1) % this.missions.length})">Հաջորդ առաջադրանքը →</button>` : ''}
    `;
    document.getElementById('construct-checks-panel').innerHTML = `
      <h3>Պայմանների ստուգում</h3>
      ${res.checks.map(c => `
        <div class="check-item ${c.ok ? 'pass' : ''}">
          <span>${c.ok ? '✅' : '⏳'}</span>
          <span>${c.label}</span>
        </div>
      `).join('')}
    `;
    const tPanel = document.getElementById('construct-teacher-panel');
    tPanel.innerHTML = `<h3>👩‍🏫 Ուսուցչի հուշում</h3><p>${m.teacher}</p>`;
    tPanel.classList.toggle('hidden', !App.teacherMode);
  }
};

// ==================== LOGIC TRAPS MANAGER ====================
const TrapsManager = {
  answered: {},

  init() {
    this.render();
  },

  render() {
    const container = document.getElementById('traps-container');
    container.innerHTML = LOGIC_TRAPS.map(t => {
      const state = this.answered[t.id];
      return `
        <article class="trap-card">
          <div><span class="badge">${t.topic}</span></div>
          <div class="robot-bubble">${t.claim}</div>
          <div class="trap-actions">
            <button class="btn ${state?.choice === 'right' ? (t.isRobotRight ? 'btn-success' : 'btn-danger') : 'btn-outline'}"
              ${state ? 'disabled' : ''} onclick="TrapsManager.answer('${t.id}', true)">
              ✅ Ռոբոտը ճիշտ է
            </button>
            <button class="btn ${state?.choice === 'trap' ? (!t.isRobotRight ? 'btn-success' : 'btn-danger') : 'btn-outline'}"
              ${state ? 'disabled' : ''} onclick="TrapsManager.answer('${t.id}', false)">
              🚨 Սա թակարդ է
            </button>
          </div>
          ${state ? `
            <div class="callout ${state.correct ? 'success' : 'danger'}">
              <strong>${state.correct ? '🎯 Ճիշտ բռնեցիր։' : '💡 Ուշադիր եղիր։'}</strong> ${t.explanation}
            </div>
          ` : ''}
        </article>
      `;
    }).join('');
  },

  answer(id, userSaysRight) {
    if (this.answered[id]) return;
    const trap = LOGIC_TRAPS.find(t => t.id === id);
    const correct = userSaysRight === trap.isRobotRight;
    this.answered[id] = { choice: userSaysRight ? 'right' : 'trap', correct };
    if (correct) {
      App.addXP(15, true);
      App.showToast('🕵️ Ճիշտ վերլուծություն։ +15 միավոր');
    } else {
      App.resetStreak();
      App.showToast('Կարդա՛ բացատրությունը ներքևում');
    }
    this.render();
  }
};

// ==================== SUMMARY CHEAT SHEET RENDERER ====================
function renderSummaryCards() {
  const grid = document.getElementById('summary-grid');
  grid.innerHTML = SUMMARY_CARDS.map(card => `
    <article class="summary-card">
      <h3>${card.title}</h3>
      <div class="summary-svg">${card.svg}</div>
      <div>${card.html}</div>
    </article>
  `).join('');
}
