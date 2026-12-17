// ==================== GEOMETRY UTILITIES & 5 INTERACTIVE LABS ====================

const Geo = {
  dist(p, q) {
    return Math.hypot(p.x - q.x, p.y - q.y);
  },
  mid(p, q) {
    return { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 };
  },
  sub(p, q) {
    return { x: p.x - q.x, y: p.y - q.y };
  },
  add(p, q) {
    return { x: p.x + q.x, y: p.y + q.y };
  },
  scale(v, s) {
    return { x: v.x * s, y: v.y * s };
  },
  dot(u, v) {
    return u.x * v.x + u.y * v.y;
  },
  angleDeg(A, vertex, C) {
    const u = Geo.sub(A, vertex);
    const v = Geo.sub(C, vertex);
    const du = Math.hypot(u.x, u.y);
    const dv = Math.hypot(v.x, v.y);
    if (du < 1e-6 || dv < 1e-6) return 0;
    const cos = Math.max(-1, Math.min(1, Geo.dot(u, v) / (du * dv)));
    return (Math.acos(cos) * 180) / Math.PI;
  },
  // Foot of perpendicular from P to line AB
  footOfPerp(P, A, B) {
    const ab = Geo.sub(B, A);
    const ap = Geo.sub(P, A);
    const lenSq = ab.x * ab.x + ab.y * ab.y;
    if (lenSq < 1e-6) return { ...A, t: 0 };
    const t = Geo.dot(ap, ab) / lenSq;
    return { x: A.x + t * ab.x, y: A.y + t * ab.y, t };
  },
  // Angle bisector intersection on opposite side BC from vertex A
  bisectorPoint(A, B, C) {
    const c = Geo.dist(A, B);
    const b = Geo.dist(A, C);
    if (b + c < 1e-6) return Geo.mid(B, C);
    // Point L divides BC in ratio c : b
    return {
      x: (b * B.x + c * C.x) / (b + c),
      y: (b * B.y + c * C.y) / (b + c)
    };
  },
  // Draw angle arc from ray (V->P1) to (V->P2) via shortest angle
  drawAngleArc(ctx, V, P1, P2, radius, fill, stroke, label) {
    let a1 = Math.atan2(P1.y - V.y, P1.x - V.x);
    let a2 = Math.atan2(P2.y - V.y, P2.x - V.x);
    let diff = a2 - a1;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    while (diff < -Math.PI) diff += 2 * Math.PI;
    const anticlockwise = diff < 0;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(V.x, V.y);
    ctx.arc(V.x, V.y, radius, a1, a1 + diff, anticlockwise);
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(V.x, V.y, radius, a1, a1 + diff, anticlockwise);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.stroke();

    if (label) {
      const midA = a1 + diff / 2;
      const lr = radius + 16;
      ctx.fillStyle = stroke;
      ctx.font = '700 13px "Noto Sans Armenian", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, V.x + Math.cos(midA) * lr, V.y + Math.sin(midA) * lr);
    }
    ctx.restore();
  },
  // Draw right angle marker at H along unit directions u (toward vertex) and v (along line)
  drawRightAngle(ctx, H, P, LineDirPoint, size, color) {
    const u0 = Geo.sub(P, H);
    const v0 = Geo.sub(LineDirPoint, H);
    const du = Math.hypot(u0.x, u0.y);
    const dv = Math.hypot(v0.x, v0.y);
    if (du < 1e-4 || dv < 1e-4) return;
    const u = { x: (u0.x / du) * size, y: (u0.y / du) * size };
    const v = { x: (v0.x / dv) * size, y: (v0.y / dv) * size };
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(H.x + u.x, H.y + u.y);
    ctx.lineTo(H.x + u.x + v.x, H.y + u.y + v.y);
    ctx.lineTo(H.x + v.x, H.y + v.y);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  },
  // Draw tick marks on segment PQ
  drawTicks(ctx, P, Q, count, color) {
    const m = Geo.mid(P, Q);
    const d = Geo.sub(Q, P);
    const len = Math.hypot(d.x, d.y);
    if (len < 10) return;
    const ux = d.x / len, uy = d.y / len;
    const nx = -uy, ny = ux;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.2;
    const spacing = 6;
    const startOffset = -((count - 1) * spacing) / 2;
    for (let i = 0; i < count; i++) {
      const off = startOffset + i * spacing;
      const cx = m.x + ux * off;
      const cy = m.y + uy * off;
      ctx.beginPath();
      ctx.moveTo(cx - nx * 6, cy - ny * 6);
      ctx.lineTo(cx + nx * 6, cy + ny * 6);
      ctx.stroke();
    }
    ctx.restore();
  },
  drawGrid(ctx, w, h) {
    ctx.save();
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#fcfdff';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#eef2f6';
    ctx.lineWidth = 1;
    const step = 30;
    for (let x = step; x < w; x += step) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = step; y < h; y += step) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
    ctx.restore();
  },
  drawPoint(ctx, p, label, color = '#4f46e5', draggable = true, labelOffset = null) {
    ctx.save();
    if (draggable) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 13, 0, Math.PI * 2);
      ctx.fillStyle = color + '22';
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(p.x, p.y, draggable ? 7 : 5, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    if (label) {
      const ox = labelOffset ? labelOffset.x : 14;
      const oy = labelOffset ? labelOffset.y : -12;
      ctx.fillStyle = '#0f172a';
      ctx.font = '800 15px "Noto Sans Armenian", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, p.x + ox, p.y + oy);
    }
    ctx.restore();
  }
};

// ==================== LAB MANAGER ====================
const LabManager = {
  canvas: null,
  ctx: null,
  W: 760,
  H: 480,
  currentLab: 'lines',
  dragging: null,
  animFrame: null,

  // State per lab
  state: {
    lines: {
      A: { x: 290, y: 90 },
      B: { x: 165, y: 385 },
      C: { x: 590, y: 385 },
      showMedian: true,
      showBisector: true,
      showAltitude: true,
      showAllThree: false
    },
    exterior: {
      A: { x: 255, y: 95 },
      B: { x: 115, y: 365 },
      C: { x: 465, y: 365 },
      proofProgress: 0,
      animating: false
    },
    congruence: {
      mode: 'sas', // 'sas' | 'asa' | 'ssa'
      sasA: 155,
      sasB: 185,
      sasAngle: 55,
      asaSide: 195,
      asaA1: 50,
      asaA2: 65,
      overlay: 0,
      overlayAnim: false,
      ssaVariant: 1
    },
    perpendicular: {
      P: { x: 380, y: 110 },
      X: { x: 555, y: 370 },
      lineY: 370,
      showTruePerp: false
    },
    isosceles: {
      mode: 'direct', // 'direct' | 'converse'
      apexY: 95,
      halfBase: 145,
      fold: 0,
      foldAnim: false,
      convB: 55,
      convC: 70
    }
  },

  init() {
    this.canvas = document.getElementById('lab-canvas');
    this.ctx = this.canvas.getContext('2d');
    this.setupHiDPI();
    this.bindPointerEvents();
    this.bindSubtabs();
    this.switchLab('lines');
  },

  setupHiDPI() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = this.W * dpr;
    this.canvas.height = this.H * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  },

  bindSubtabs() {
    document.querySelectorAll('#lab-subtabs .subtab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#lab-subtabs .subtab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.switchLab(btn.dataset.lab);
      });
    });
  },

  getPointerPos(e) {
    const rect = this.canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * this.W,
      y: ((clientY - rect.top) / rect.height) * this.H
    };
  },

  getDraggablePoints() {
    const s = this.state;
    if (this.currentLab === 'lines') {
      return [
        { key: 'A', pt: s.lines.A },
        { key: 'B', pt: s.lines.B },
        { key: 'C', pt: s.lines.C }
      ];
    }
    if (this.currentLab === 'exterior') {
      return [
        { key: 'A', pt: s.exterior.A },
        { key: 'B', pt: s.exterior.B },
        { key: 'C', pt: s.exterior.C }
      ];
    }
    if (this.currentLab === 'perpendicular') {
      return [
        { key: 'P', pt: s.perpendicular.P },
        { key: 'X', pt: s.perpendicular.X }
      ];
    }
    if (this.currentLab === 'isosceles' && s.isosceles.mode === 'direct') {
      const cx = this.W / 2, baseY = 415;
      return [
        { key: 'apex', pt: { x: cx, y: s.isosceles.apexY } },
        { key: 'rightBase', pt: { x: cx + s.isosceles.halfBase, y: baseY } }
      ];
    }
    return [];
  },

  bindPointerEvents() {
    const startDrag = e => {
      const pos = this.getPointerPos(e);
      const pts = this.getDraggablePoints();
      let best = null, bestD = 26;
      for (const item of pts) {
        const d = Geo.dist(pos, item.pt);
        if (d < bestD) { bestD = d; best = item.key; }
      }
      if (best) {
        this.dragging = best;
        e.preventDefault();
      }
    };

    const moveDrag = e => {
      if (!this.dragging) return;
      e.preventDefault();
      const pos = this.getPointerPos(e);
      const clampX = x => Math.max(40, Math.min(this.W - 40, x));
      const clampY = y => Math.max(40, Math.min(this.H - 40, y));

      if (this.currentLab === 'lines') {
        this.state.lines[this.dragging] = { x: clampX(pos.x), y: clampY(pos.y) };
      } else if (this.currentLab === 'exterior') {
        if (this.dragging === 'A') {
          this.state.exterior.A = { x: clampX(pos.x), y: Math.max(45, Math.min(310, pos.y)) };
        } else if (this.dragging === 'B') {
          this.state.exterior.B = { x: Math.max(55, Math.min(this.state.exterior.C.x - 90, pos.x)), y: 365 };
        } else if (this.dragging === 'C') {
          this.state.exterior.C = { x: Math.max(this.state.exterior.B.x + 90, Math.min(540, pos.x)), y: 365 };
        }
      } else if (this.currentLab === 'perpendicular') {
        if (this.dragging === 'P') {
          this.state.perpendicular.P = { x: Math.max(90, Math.min(this.W - 90, pos.x)), y: Math.max(55, Math.min(280, pos.y)) };
        } else if (this.dragging === 'X') {
          let nx = Math.max(60, Math.min(this.W - 60, pos.x));
          // Gentle magnetic snap when very close to 90°
          if (Math.abs(nx - this.state.perpendicular.P.x) < 7) {
            nx = this.state.perpendicular.P.x;
          }
          this.state.perpendicular.X = { x: nx, y: this.state.perpendicular.lineY };
        }
      } else if (this.currentLab === 'isosceles' && this.state.isosceles.mode === 'direct') {
        if (this.dragging === 'apex') {
          this.state.isosceles.apexY = Math.max(55, Math.min(325, pos.y));
        } else if (this.dragging === 'rightBase') {
          this.state.isosceles.halfBase = Math.max(55, Math.min(270, pos.x - this.W / 2));
        }
      }
      this.render();
    };

    const endDrag = () => { this.dragging = null; };

    this.canvas.addEventListener('mousedown', startDrag);
    window.addEventListener('mousemove', moveDrag);
    window.addEventListener('mouseup', endDrag);
    this.canvas.addEventListener('touchstart', startDrag, { passive: false });
    window.addEventListener('touchmove', moveDrag, { passive: false });
    window.addEventListener('touchend', endDrag);
  },

  switchLab(name) {
    this.currentLab = name;
    this.dragging = null;
    this.buildLabUI();
    this.render();
  },

  buildLabUI() {
    const toolbar = document.getElementById('lab-toolbar');
    const controls = document.getElementById('lab-controls-panel');
    const teacher = document.getElementById('lab-teacher-panel');
    const hint = document.getElementById('lab-drag-hint');

    if (this.currentLab === 'lines') {
      hint.textContent = '💡 Քաշի՛ր A, B, C գագաթները։ Փորձի՛ր B անկյունը դարձնել բութ (>90°) և տես՝ ուր է գնում բարձրությունը։';
      toolbar.innerHTML = `
        <span style="font-size:0.84rem;font-weight:700;color:#475569;">Արագ ձևեր.</span>
        <button class="btn btn-outline btn-sm" onclick="LabManager.setLinesPreset('acute')">Սուրանկյուն</button>
        <button class="btn btn-outline btn-sm" onclick="LabManager.setLinesPreset('right')">Ուղղանկյուն</button>
        <button class="btn btn-outline btn-sm" onclick="LabManager.setLinesPreset('obtuse')">Բութանկյուն</button>
        <button class="btn btn-outline btn-sm" onclick="LabManager.setLinesPreset('isosceles')">Հավասարասրուն</button>
        <button class="btn btn-outline btn-sm" onclick="LabManager.setLinesPreset('equilateral')">Հավասարակողմ</button>
      `;
      const st = this.state.lines;
      controls.innerHTML = `
        <h3>Եռանկյան նշանավոր գծերը</h3>
        <label class="check-row">
          <span class="check-left"><span class="color-dot" style="background:#10b981"></span>Միջնագիծ (AM) — կիսում է կողմը</span>
          <input type="checkbox" ${st.showMedian ? 'checked' : ''} onchange="LabManager.state.lines.showMedian=this.checked;LabManager.render()">
        </label>
        <label class="check-row">
          <span class="check-left"><span class="color-dot" style="background:#8b5cf6"></span>Կիսորդ (AL) — կիսում է անկյունը</span>
          <input type="checkbox" ${st.showBisector ? 'checked' : ''} onchange="LabManager.state.lines.showBisector=this.checked;LabManager.render()">
        </label>
        <label class="check-row">
          <span class="check-left"><span class="color-dot" style="background:#f59e0b"></span>Բարձրություն (AH) — 90° կողմին</span>
          <input type="checkbox" ${st.showAltitude ? 'checked' : ''} onchange="LabManager.state.lines.showAltitude=this.checked;LabManager.render()">
        </label>
        <label class="check-row">
          <span class="check-left"><span class="color-dot" style="background:#0f172a"></span>Ցույց տալ բոլոր 3 գագաթներից</span>
          <input type="checkbox" ${st.showAllThree ? 'checked' : ''} onchange="LabManager.state.lines.showAllThree=this.checked;LabManager.render()">
        </label>
      `;
      teacher.innerHTML = `
        <h3>👩‍🏫 Ուսուցչի հարցեր աշակերտին</h3>
        <p>1. Քաշիր A գագաթն այնպես, որ բոլոր 3 գծերը համընկնեն։ Ինչպիսի՞ եռանկյուն ստացվեց։</p>
        <p>2. Սեղմիր «Բութանկյուն». ինչո՞ւ է AH բարձրությունը դուրս գալիս եռանկյունից, իսկ AM միջնագիծը՝ ոչ։</p>
        <p>3. Միացրու «բոլոր 3 գագաթներից» և տես, որ 3 միջնագծերը միշտ հատվում են մեկ կետում։</p>
      `;
    } else if (this.currentLab === 'exterior') {
      hint.textContent = '💡 Քաշի՛ր A, B, C գագաթները, ապա սեղմիր «Տեսողական ապացույց»՝ տեսնելու համար, թե ինչպես են ∠A-ն և ∠B-ն ճշգրիտ լցնում արտաքին անկյունը։';
      toolbar.innerHTML = `
        <button class="btn btn-primary btn-sm" onclick="LabManager.animateExteriorProof()">🎬 Տեսողական ապացույց (տեղափոխել ∠A և ∠B)</button>
        <button class="btn btn-outline btn-sm" onclick="LabManager.state.exterior.proofProgress=0;LabManager.render()">↩️ Վերադարձնել</button>
      `;
      controls.innerHTML = `
        <h3>Արտաքին անկյան թեորեմ</h3>
        <p>Քաշի՛ր սահնակը կամ սեղմի՛ր կոճակը՝ տեղափոխելու համար ∠A և ∠B անկյունները դեպի արտաքին ∠ACD անկյունը։</p>
        <div class="slider-group">
          <div class="slider-header"><span>Ապացույցի քայլ</span><span id="ext-prog-val">0%</span></div>
          <input type="range" id="ext-prog-slider" min="0" max="100" value="${Math.round(this.state.exterior.proofProgress * 100)}"
            oninput="LabManager.state.exterior.proofProgress=this.value/100;LabManager.render()">
        </div>
      `;
      teacher.innerHTML = `
        <h3>👩‍🏫 Ուսուցչի հարցեր աշակերտին</h3>
        <p>1. Փորձիր A-ն շարժել այնպես, որ ներքին ∠ACB-ն դառնա բութ (>90°)։ Ինչպիսի՞ն կդառնա արտաքին անկյունը (սուր)։</p>
        <p>2. Կարո՞ղ է արտաքին անկյունը փոքր լինել ∠A-ից։ Ինչո՞ւ ոչ։</p>
      `;
    } else if (this.currentLab === 'congruence') {
      const m = this.state.congruence.mode;
      hint.textContent = '💡 Փոխի՛ր կողմերն ու անկյունները սահնակներով, ապա սեղմի՛ր «Վերադրել»՝ համոզվելու համար, թե արդյոք եռանկյունները համընկնում են։';
      toolbar.innerHTML = `
        <button class="btn ${m === 'sas' ? 'btn-primary' : 'btn-outline'} btn-sm" onclick="LabManager.setCongruenceMode('sas')">1-ին հայտանիշ (ԿԱԿ)</button>
        <button class="btn ${m === 'asa' ? 'btn-primary' : 'btn-outline'} btn-sm" onclick="LabManager.setCongruenceMode('asa')">2-րդ հայտանիշ (ԱԿԱ)</button>
        <button class="btn ${m === 'ssa' ? 'btn-danger' : 'btn-outline'} btn-sm" onclick="LabManager.setCongruenceMode('ssa')">⚠️ ԿԿԱ թակարդ</button>
      `;
      if (m === 'sas') {
        const c = this.state.congruence;
        controls.innerHTML = `
          <h3>1-ին հայտանիշ (Կողմ-Անկյուն-Կողմ)</h3>
          <div class="slider-group">
            <div class="slider-header"><span>AB = DE կողմը</span><span id="sas-a-val">${(c.sasA / 20).toFixed(1)} սմ</span></div>
            <input type="range" min="90" max="200" value="${c.sasA}" oninput="LabManager.state.congruence.sasA=+this.value;LabManager.state.congruence.overlay=0;LabManager.render()">
          </div>
          <div class="slider-group">
            <div class="slider-header"><span>AC = DF կողմը</span><span id="sas-b-val">${(c.sasB / 20).toFixed(1)} սմ</span></div>
            <input type="range" min="90" max="210" value="${c.sasB}" oninput="LabManager.state.congruence.sasB=+this.value;LabManager.state.congruence.overlay=0;LabManager.render()">
          </div>
          <div class="slider-group">
            <div class="slider-header"><span>Միջև ընկած ∠A = ∠D անկյունը</span><span id="sas-ang-val">${c.sasAngle}°</span></div>
            <input type="range" min="25" max="135" value="${c.sasAngle}" oninput="LabManager.state.congruence.sasAngle=+this.value;LabManager.state.congruence.overlay=0;LabManager.render()">
          </div>
          <div class="chip-row">
            <button class="btn btn-success" style="flex:1" onclick="LabManager.animateOverlay()">✨ Վերադրել (Համընկեցնել)</button>
            <button class="btn btn-outline" onclick="LabManager.state.congruence.overlay=0;LabManager.render()">↩️</button>
          </div>
        `;
      } else if (m === 'asa') {
        const c = this.state.congruence;
        controls.innerHTML = `
          <h3>2-րդ հայտանիշ (Անկյուն-Կողմ-Անկյուն)</h3>
          <div class="slider-group">
            <div class="slider-header"><span>BC = EF կողմը</span><span id="asa-s-val">${(c.asaSide / 20).toFixed(1)} սմ</span></div>
            <input type="range" min="110" max="220" value="${c.asaSide}" oninput="LabManager.state.congruence.asaSide=+this.value;LabManager.state.congruence.overlay=0;LabManager.render()">
          </div>
          <div class="slider-group">
            <div class="slider-header"><span>Առընթեր ∠B = ∠E անկյունը</span><span id="asa-a1-val">${c.asaA1}°</span></div>
            <input type="range" min="25" max="80" value="${c.asaA1}" oninput="LabManager.state.congruence.asaA1=+this.value;LabManager.state.congruence.overlay=0;LabManager.render()">
          </div>
          <div class="slider-group">
            <div class="slider-header"><span>Առընթեր ∠C = ∠F անկյունը</span><span id="asa-a2-val">${c.asaA2}°</span></div>
            <input type="range" min="25" max="80" value="${c.asaA2}" oninput="LabManager.state.congruence.asaA2=+this.value;LabManager.state.congruence.overlay=0;LabManager.render()">
          </div>
          <div class="chip-row">
            <button class="btn btn-success" style="flex:1" onclick="LabManager.animateOverlay()">✨ Վերադրել (Համընկեցնել)</button>
            <button class="btn btn-outline" onclick="LabManager.state.congruence.overlay=0;LabManager.render()">↩️</button>
          </div>
        `;
      } else {
        controls.innerHTML = `
          <h3>⚠️ Ինչո՞ւ ԿԿԱ-ն հայտանիշ չէ</h3>
          <p>Տրված է <strong>AB = 8.5 սմ</strong>, <strong>∠A = 34°</strong> և ∠A-ի դիմացի կողմը՝ <strong>BC = 5.8 սմ</strong>։ Տե՛ս՝ B կենտրոնով շրջանագիծը ճառագայթը հատում է ԵՐԿՈՒ կետում (C₁ և C₂)։</p>
          <div class="chip-row">
            <button class="btn btn-primary" style="flex:1" onclick="LabManager.state.congruence.ssaVariant=1;LabManager.render()">Տարբերակ 1 (△ABC₁)</button>
            <button class="btn btn-danger" style="flex:1" onclick="LabManager.state.congruence.ssaVariant=2;LabManager.render()">Տարբերակ 2 (△ABC₂)</button>
          </div>
        `;
      }
      teacher.innerHTML = `
        <h3>👩‍🏫 Ուսուցչի հարցեր աշակերտին</h3>
        <p>1. 1-ին հայտանիշում ինչու՞ է 3-րդ կողմը ինքնաբերաբար ֆիքսվում (երկու ծայրակետերը միանում են միայն մեկ հատվածով)։</p>
        <p>2. 2-րդ հայտանիշում ինչու՞ է A գագաթը միակը (երկու ուղիղները կարող են հատվել առավելագույնը մեկ կետում)։</p>
        <p>3. Ցույց տվեք «ԿԿԱ թակարդը»՝ բացատրելու համար, թե ինչու է «դրանց կազմած անկյունը» պայմանը պարտադիր։</p>
      `;
    } else if (this.currentLab === 'perpendicular') {
      hint.textContent = '💡 Քաշի՛ր X կետը a ուղղի վրայով և հետևի՛ր անկյանն ու PX հատվածի երկարությանը։ Ո՞ր դիրքում է PX-ն ամենակարճը։';
      toolbar.innerHTML = `
        <button class="btn btn-primary btn-sm" onclick="LabManager.snapPerp()">📐 Դնել ուղիղ 90° վրա</button>
        <button class="btn btn-outline btn-sm" onclick="LabManager.state.perpendicular.showTruePerp=!LabManager.state.perpendicular.showTruePerp;LabManager.render()">👁️ Ցույց տալ/թաքցնել H հիմքը</button>
      `;
      controls.innerHTML = `
        <h3>Ուղղին ուղղահայացի հատկությունը</h3>
        <p>Տեղաշարժի՛ր <strong>P</strong> կետը (ուղղից դուրս) և <strong>X</strong> կետը (a ուղղի վրա)։</p>
        <div class="callout info">
          🎯 Նկատի՛ր՝ երբ ∠PXa = 90°, PX հատվածը դառնում է <strong>ամենակարճ հեռավորությունը</strong>, և այդպիսի դիրքը միայն մեկն է։
        </div>
      `;
      teacher.innerHTML = `
        <h3>👩‍🏫 Ուսուցչի հարցեր աշակերտին</h3>
        <p>1. Առաջարկեք աշակերտին գտնել X-ի դիրքը, որտեղ PX-ը նվազագույնն է։ Ինչքա՞ն է այդ պահին անկյունը։</p>
        <p>2. Կարո՞ղ է արդյոք գտնել երկրորդ կետ, որտեղ կրկին 90° կլինի։</p>
      `;
    } else if (this.currentLab === 'isosceles') {
      const m = this.state.isosceles.mode;
      toolbar.innerHTML = `
        <button class="btn ${m === 'direct' ? 'btn-primary' : 'btn-outline'} btn-sm" onclick="LabManager.setIsoscelesMode('direct')">Ուղիղ թեորեմ (AB = AC → ∠B = ∠C)</button>
        <button class="btn ${m === 'converse' ? 'btn-primary' : 'btn-outline'} btn-sm" onclick="LabManager.setIsoscelesMode('converse')">Հակադարձ թեորեմ (∠B = ∠C → AB = AC)</button>
      `;
      if (m === 'direct') {
        hint.textContent = '💡 Քաշի՛ր A գագաթը վերև-ներքև կամ C-ն աջ-ձախ։ Սեղմի՛ր «Ծալել առանցքով»՝ տեսնելու համար սիմետրիան։';
        controls.innerHTML = `
          <h3>Հավասարասրուն եռանկյան հատկությունները</h3>
          <p>AB և AC սրունքները միշտ հավասար են։ Հետևի՛ր ∠B և ∠C անկյուններին ու AM առանցքին։</p>
          <div class="chip-row" style="margin-bottom:10px">
            <button class="btn btn-primary" style="flex:1" onclick="LabManager.animateFold()">📄 Ծալել առանցքով</button>
            <button class="btn btn-outline" onclick="LabManager.state.isosceles.fold=0;LabManager.render()">↩️</button>
          </div>
          <div class="callout success">
            ⭐ <strong>3-ը 1-ում.</strong> Հիմքին տարված AM գիծը միաժամանակ և՛ միջնագիծ է, և՛ կիսորդ, և՛ բարձրություն։
          </div>
        `;
      } else {
        const iso = this.state.isosceles;
        hint.textContent = '💡 Փոխի՛ր ∠B և ∠C անկյունները սահնակներով։ Դարձրու դրանք հավասար և տես՝ ինչ է կատարվում AB և AC կողմերի հետ։';
        controls.innerHTML = `
          <h3>Հակադարձ թեորեմ (Հայտանիշ)</h3>
          <p>Այստեղ մենք չենք ստիպում կողմերին հավասար լինել՝ մենք միայն անկյուններն ենք տալիս։</p>
          <div class="slider-group">
            <div class="slider-header"><span>∠B անկյունը</span><span id="conv-b-val">${iso.convB}°</span></div>
            <input type="range" min="25" max="80" value="${iso.convB}" oninput="LabManager.state.isosceles.convB=+this.value;LabManager.render()">
          </div>
          <div class="slider-group">
            <div class="slider-header"><span>∠C անկյունը</span><span id="conv-c-val">${iso.convC}°</span></div>
            <input type="range" min="25" max="80" value="${iso.convC}" oninput="LabManager.state.isosceles.convC=+this.value;LabManager.render()">
          </div>
          <button class="btn btn-success" style="width:100%" onclick="LabManager.equalizeConverseAngles()">✨ Հավասարեցնել անկյունները (∠B = ∠C)</button>
        `;
      }
      teacher.innerHTML = `
        <h3>👩‍🏫 Ուսուցչի հարցեր աշակերտին</h3>
        <p>1. Ուղիղ թեորեմում սեղմեք «Ծալել առանցքով». ինչու՞ է ∠B-ն ճշգրիտ ընկնում ∠C-ի վրա։</p>
        <p>2. Հակադարձ թեորեմում հարցրեք՝ ինչո՞վ է տարբերվում ուղիղ թեորեմը հակադարձից («տրված է» և «պահանջվում է ապացուցել» մասերը տեղերով փոխվում են)։</p>
      `;
    }
  },

  // Preset & animation helpers
  setLinesPreset(type) {
    const s = this.state.lines;
    if (type === 'acute') { s.A = { x: 320, y: 85 }; s.B = { x: 165, y: 390 }; s.C = { x: 580, y: 390 }; }
    if (type === 'right') { s.A = { x: 200, y: 100 }; s.B = { x: 200, y: 390 }; s.C = { x: 575, y: 390 }; }
    if (type === 'obtuse') { s.A = { x: 165, y: 105 }; s.B = { x: 315, y: 390 }; s.C = { x: 625, y: 390 }; }
    if (type === 'isosceles') { s.A = { x: 380, y: 80 }; s.B = { x: 200, y: 395 }; s.C = { x: 560, y: 395 }; }
    if (type === 'equilateral') {
      const side = 320;
      const h = (Math.sqrt(3) / 2) * side;
      s.B = { x: 380 - side / 2, y: 405 };
      s.C = { x: 380 + side / 2, y: 405 };
      s.A = { x: 380, y: 405 - h };
    }
    this.render();
  },

  animateExteriorProof() {
    const s = this.state.exterior;
    s.proofProgress = 0;
    const start = performance.now();
    const dur = 1100;
    const step = now => {
      const t = Math.min(1, (now - start) / dur);
      s.proofProgress = 1 - Math.pow(1 - t, 3);
      const slider = document.getElementById('ext-prog-slider');
      if (slider) slider.value = Math.round(s.proofProgress * 100);
      this.render();
      if (t < 1 && this.currentLab === 'exterior') requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  },

  setCongruenceMode(mode) {
    this.state.congruence.mode = mode;
    this.state.congruence.overlay = 0;
    this.buildLabUI();
    this.render();
  },

  animateOverlay() {
    const s = this.state.congruence;
    const target = s.overlay > 0.5 ? 0 : 1;
    const from = s.overlay;
    const start = performance.now();
    const dur = 900;
    const step = now => {
      const t = Math.min(1, (now - start) / dur);
      const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      s.overlay = from + (target - from) * ease;
      this.render();
      if (t < 1 && this.currentLab === 'congruence') requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  },

  snapPerp() {
    this.state.perpendicular.X = { x: this.state.perpendicular.P.x, y: this.state.perpendicular.lineY };
    this.render();
  },

  setIsoscelesMode(mode) {
    this.state.isosceles.mode = mode;
    this.state.isosceles.fold = 0;
    this.buildLabUI();
    this.render();
  },

  animateFold() {
    const s = this.state.isosceles;
    const target = s.fold > 0.5 ? 0 : 1;
    const from = s.fold;
    const start = performance.now();
    const dur = 850;
    const step = now => {
      const t = Math.min(1, (now - start) / dur);
      const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      s.fold = from + (target - from) * ease;
      this.render();
      if (t < 1 && this.currentLab === 'isosceles') requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  },

  equalizeConverseAngles() {
    const iso = this.state.isosceles;
    const avg = Math.round((iso.convB + iso.convC) / 2);
    iso.convB = avg;
    iso.convC = avg;
    this.buildLabUI();
    this.render();
  },

  // ==================== RENDER DISPATCH ====================
  render() {
    Geo.drawGrid(this.ctx, this.W, this.H);
    if (this.currentLab === 'lines') this.renderLinesLab();
    else if (this.currentLab === 'exterior') this.renderExteriorLab();
    else if (this.currentLab === 'congruence') this.renderCongruenceLab();
    else if (this.currentLab === 'perpendicular') this.renderPerpLab();
    else if (this.currentLab === 'isosceles') this.renderIsoscelesLab();
  },

  // ---------- LAB 1: MEDIAN, BISECTOR, ALTITUDE ----------
  renderLinesLab() {
    const ctx = this.ctx;
    const st = this.state.lines;
    const { A, B, C } = st;

    const ab = Geo.dist(A, B), bc = Geo.dist(B, C), ac = Geo.dist(A, C);
    const angA = Geo.angleDeg(B, A, C);
    const angB = Geo.angleDeg(A, B, C);
    const angC = Geo.angleDeg(A, C, B);

    // Classification
    const maxAng = Math.max(angA, angB, angC);
    let angClass = 'Սուրանկյուն';
    if (Math.abs(maxAng - 90) < 1.2) angClass = 'Ուղղանկյուն';
    else if (maxAng > 90) angClass = 'Բութանկյուն';

    let sideClass = 'Անհավասարակողմ';
    const eqABAC = Math.abs(ab - ac) < 5;
    const eqABBC = Math.abs(ab - bc) < 5;
    const eqACBC = Math.abs(ac - bc) < 5;
    if (eqABAC && eqABBC) sideClass = 'Հավասարակողմ';
    else if (eqABAC || eqABBC || eqACBC) sideClass = 'Հավասարասրուն';

    document.getElementById('lab-live-badge').textContent = `🔺 ${angClass} · ${sideClass}`;

    // Triangle fill
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.lineTo(C.x, C.y); ctx.closePath();
    ctx.fillStyle = 'rgba(79, 70, 229, 0.06)';
    ctx.fill();
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.restore();

    // Helper for drawing a vertex's lines
    const drawVertexLines = (V, P, Q, primary) => {
      const alpha = primary ? 1 : 0.45;
      const lw = primary ? 2.8 : 1.7;

      // Altitude
      if (st.showAltitude) {
        const H = Geo.footOfPerp(V, P, Q);
        ctx.save();
        ctx.globalAlpha = alpha;
        // Dashed extension if H is outside segment PQ
        if (H.t < 0 || H.t > 1) {
          const anchor = H.t < 0 ? P : Q;
          ctx.beginPath();
          ctx.setLineDash([6, 5]);
          ctx.moveTo(anchor.x, anchor.y);
          ctx.lineTo(H.x, H.y);
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.setLineDash([]);
        }
        ctx.beginPath();
        ctx.moveTo(V.x, V.y);
        ctx.lineTo(H.x, H.y);
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = lw;
        ctx.stroke();
        const dirPt = Geo.dist(H, P) > Geo.dist(H, Q) ? P : Q;
        Geo.drawRightAngle(ctx, H, V, dirPt, primary ? 14 : 10, '#f59e0b');
        if (primary) Geo.drawPoint(ctx, H, 'H', '#f59e0b', false, { x: 0, y: 18 });
        ctx.restore();
      }

      // Angle Bisector
      if (st.showBisector) {
        const L = Geo.bisectorPoint(V, P, Q);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.moveTo(V.x, V.y);
        ctx.lineTo(L.x, L.y);
        ctx.strokeStyle = '#8b5cf6';
        ctx.lineWidth = lw;
        ctx.stroke();
        if (primary) {
          Geo.drawAngleArc(ctx, V, P, L, 28, 'rgba(139,92,246,0.14)', '#8b5cf6');
          Geo.drawAngleArc(ctx, V, L, Q, 34, 'rgba(139,92,246,0.14)', '#8b5cf6');
          Geo.drawPoint(ctx, L, 'L', '#8b5cf6', false, { x: 0, y: 18 });
        }
        ctx.restore();
      }

      // Median
      if (st.showMedian) {
        const M = Geo.mid(P, Q);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.moveTo(V.x, V.y);
        ctx.lineTo(M.x, M.y);
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = lw;
        ctx.stroke();
        if (primary) {
          Geo.drawTicks(ctx, P, M, 1, '#10b981');
          Geo.drawTicks(ctx, M, Q, 1, '#10b981');
          Geo.drawPoint(ctx, M, 'M', '#10b981', false, { x: 0, y: 18 });
        }
        ctx.restore();
      }
    };

    drawVertexLines(A, B, C, true);
    if (st.showAllThree) {
      drawVertexLines(B, A, C, false);
      drawVertexLines(C, A, B, false);
    }

    // Vertices
    Geo.drawPoint(ctx, A, 'A', '#4f46e5', true, { x: 0, y: -20 });
    Geo.drawPoint(ctx, B, 'B', '#4f46e5', true, { x: -18, y: 14 });
    Geo.drawPoint(ctx, C, 'C', '#4f46e5', true, { x: 18, y: 14 });

    // Measurements sidebar
    const H = Geo.footOfPerp(A, B, C);
    let insight = 'Քաշի՛ր գագաթները և համեմատի՛ր H, L, M կետերի դիրքերը BC կողմի վրա։';
    let calloutClass = 'info';
    if (H.t < -0.01 || H.t > 1.01) {
      insight = '⚠️ Ուշադրություն. քանի որ B կամ C անկյունը բութ է, AH բարձրությունն ընկնում է BC կողմի շարունակության վրա՝ եռանկյունից դուրս։';
      calloutClass = '';
    } else if (eqABAC) {
      insight = '🎉 AB ≈ AC (հավասարասրուն)։ Նկատի՛ր՝ A-ից տարված միջնագիծը, կիսորդն ու բարձրությունը համընկնում են մեկ գծի վրա։';
      calloutClass = 'success';
    } else if (Math.abs(angB - 90) < 1.5 || Math.abs(angC - 90) < 1.5) {
      insight = '📐 Ուղղանկյուն եռանկյուն։ Ուղիղ անկյան գագաթի մոտ բարձրությունը համընկնում է էջի հետ։';
      calloutClass = 'info';
    }

    const scale = 25;
    document.getElementById('lab-measurements-panel').innerHTML = `
      <h3>Չափումներ (ուղիղ եթերում)</h3>
      <div class="measure-list">
        <div class="measure-box">∠A / ∠B / ∠C<strong>${angA.toFixed(0)}° · ${angB.toFixed(0)}° · ${angC.toFixed(0)}°</strong></div>
        <div class="measure-box">Կողմեր (սմ)<strong>AB=${(ab/scale).toFixed(1)}, AC=${(ac/scale).toFixed(1)}</strong></div>
        <div class="measure-box">BM և MC<strong>${(bc/2/scale).toFixed(1)} և ${(bc/2/scale).toFixed(1)} սմ</strong></div>
        <div class="measure-box">∠BAL և ∠CAL<strong>${(angA/2).toFixed(1)}° և ${(angA/2).toFixed(1)}°</strong></div>
      </div>
      <div class="callout ${calloutClass}">${insight}</div>
    `;
  },

  // ---------- LAB 2: EXTERIOR ANGLE ----------
  renderExteriorLab() {
    const ctx = this.ctx;
    const s = this.state.exterior;
    const { A, B, C, proofProgress: t } = s;
    const D = { x: Math.min(this.W - 30, C.x + 165), y: C.y };

    const angA = Geo.angleDeg(B, A, C);
    const angB = Geo.angleDeg(A, B, C);
    const angC = Geo.angleDeg(A, C, B);
    const angExt = 180 - angC;

    document.getElementById('lab-live-badge').textContent = `Արտաքին ∠ACD = ${angExt.toFixed(0)}° = ${angA.toFixed(0)}° + ${angB.toFixed(0)}°`;
    const valEl = document.getElementById('ext-prog-val');
    if (valEl) valEl.textContent = Math.round(t * 100) + '%';

    // Base triangle
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.lineTo(C.x, C.y); ctx.closePath();
    ctx.fillStyle = 'rgba(79, 70, 229, 0.06)';
    ctx.fill();
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2.6;
    ctx.stroke();

    // Extended ray CD
    ctx.beginPath();
    ctx.moveTo(C.x, C.y); ctx.lineTo(D.x, D.y);
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2.8;
    ctx.stroke();
    ctx.restore();

    // Original colored angle wedges
    Geo.drawAngleArc(ctx, A, B, C, 42, 'rgba(79, 70, 229, 0.25)', '#4f46e5', `${angA.toFixed(0)}°`);
    Geo.drawAngleArc(ctx, B, A, C, 42, 'rgba(16, 185, 129, 0.25)', '#059669', `${angB.toFixed(0)}°`);
    Geo.drawAngleArc(ctx, C, A, B, 32, 'rgba(148, 163, 184, 0.2)', '#64748b', `${angC.toFixed(0)}°`);
    Geo.drawAngleArc(ctx, C, D, A, 52, 'rgba(239, 68, 68, 0.14)', '#ef4444', `${angExt.toFixed(0)}°`);

    // Animated proof wedges gliding from A and B into exterior angle at C!
    if (t > 0.01) {
      // Parallel ray CE || BA from C
      const dirBA = Geo.sub(A, B);
      const lenBA = Math.hypot(dirBA.x, dirBA.y);
      const uBA = { x: dirBA.x / lenBA, y: dirBA.y / lenBA };
      const E = { x: C.x + uBA.x * 160, y: C.y + uBA.y * 160 };

      ctx.save();
      ctx.globalAlpha = t;
      ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(C.x, C.y); ctx.lineTo(E.x, E.y);
      ctx.strokeStyle = '#6366f1'; ctx.lineWidth = 2; ctx.stroke();
      ctx.restore();

      // Wedge B translates directly from B to C (matching ∠ECD = ∠B)
      const bPos = { x: B.x + (C.x - B.x) * t, y: B.y + (C.y - B.y) * t };
      const bP1 = { x: bPos.x + (A.x - B.x), y: bPos.y + (A.y - B.y) };
      const bP2 = { x: bPos.x + 120, y: bPos.y };
      Geo.drawAngleArc(ctx, bPos, bP1, bP2, 48, 'rgba(16, 185, 129, 0.42)', '#059669');

      // Wedge A translates & rotates 180° (alternate interior angle ∠ACE = ∠A)
      const aPos = { x: A.x + (C.x - A.x) * t, y: A.y + (C.y - A.y) * t };
      const angRot = Math.PI * t;
      const rot = (dx, dy) => ({
        x: aPos.x + dx * Math.cos(angRot) - dy * Math.sin(angRot),
        y: aPos.y + dx * Math.sin(angRot) + dy * Math.cos(angRot)
      });
      const aP1 = rot(B.x - A.x, B.y - A.y);
      const aP2 = rot(C.x - A.x, C.y - A.y);
      Geo.drawAngleArc(ctx, aPos, aP1, aP2, 48, 'rgba(79, 70, 229, 0.42)', '#4f46e5');
    }

    Geo.drawPoint(ctx, A, 'A', '#4f46e5', true, { x: 0, y: -20 });
    Geo.drawPoint(ctx, B, 'B', '#059669', true, { x: -18, y: 14 });
    Geo.drawPoint(ctx, C, 'C', '#ef4444', true, { x: 0, y: 22 });
    Geo.drawPoint(ctx, D, 'D', '#ef4444', false, { x: 0, y: 22 });

    document.getElementById('lab-measurements-panel').innerHTML = `
      <h3>Անկյունների կապը</h3>
      <div class="measure-list">
        <div class="measure-box">∠A + ∠B<strong>${angA.toFixed(0)}° + ${angB.toFixed(0)}° = ${(angA + angB).toFixed(0)}°</strong></div>
        <div class="measure-box">Արտաքին ∠ACD<strong>${angExt.toFixed(0)}°</strong></div>
        <div class="measure-box">Կից անկյուններ<strong>${angC.toFixed(0)}° + ${angExt.toFixed(0)}° = 180°</strong></div>
        <div class="measure-box">Համեմատություն<strong>${angExt.toFixed(0)}° &gt; ${angA.toFixed(0)}° և ${angB.toFixed(0)}°</strong></div>
      </div>
      <div class="callout success">
        ✅ <strong>∠ACD = ∠A + ∠B</strong> միշտ ճիշտ է, ինչպես էլ քաշես գագաթները։
      </div>
    `;
  },

  // ---------- LAB 3: CONGRUENCE CRITERIA (SAS / ASA / SSA) ----------
  renderCongruenceLab() {
    const ctx = this.ctx;
    const c = this.state.congruence;

    if (c.mode === 'sas') {
      const a = c.sasA, b = c.sasB, rad = (c.sasAngle * Math.PI) / 180;
      const A1 = { x: 110, y: 360 };
      const C1 = { x: A1.x + b, y: A1.y };
      const B1 = { x: A1.x + a * Math.cos(rad), y: A1.y - a * Math.sin(rad) };

      // Second triangle starts shifted right & rotated by 22 deg, interpolates to A1,B1,C1
      const t = c.overlay;
      const rot = (1 - t) * 0.36;
      const dx = (1 - t) * 335;
      const dy = (1 - t) * (-25);
      const transform = p => {
        const rx = p.x - A1.x, ry = p.y - A1.y;
        return {
          x: A1.x + dx + rx * Math.cos(rot) - ry * Math.sin(rot),
          y: A1.y + dy + rx * Math.sin(rot) + ry * Math.cos(rot)
        };
      };
      const A2 = transform(A1), B2 = transform(B1), C2 = transform(C1);

      const drawTri = (A, B, C, fill, stroke, labels) => {
        ctx.save();
        ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.lineTo(C.x, C.y); ctx.closePath();
        ctx.fillStyle = fill; ctx.fill();
        ctx.strokeStyle = stroke; ctx.lineWidth = 2.4; ctx.stroke();
        // Highlight given sides AB, AC
        ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y);
        ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 3.5; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(C.x, C.y);
        ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 3.5; ctx.stroke();
        Geo.drawTicks(ctx, A, B, 1, '#ef4444');
        Geo.drawTicks(ctx, A, C, 2, '#4f46e5');
        Geo.drawAngleArc(ctx, A, B, C, 34, 'rgba(245,158,11,0.28)', '#d97706', `${c.sasAngle}°`);
        Geo.drawPoint(ctx, A, labels[0], stroke, false, { x: -16, y: 14 });
        Geo.drawPoint(ctx, B, labels[1], stroke, false, { x: 0, y: -18 });
        Geo.drawPoint(ctx, C, labels[2], stroke, false, { x: 16, y: 14 });
        ctx.restore();
      };

      drawTri(A1, B1, C1, 'rgba(79,70,229,0.12)', '#334155', ['A', 'B', 'C']);
      drawTri(A2, B2, C2, 'rgba(16,185,129,0.16)', '#059669', ['D', 'E', 'F']);

      document.getElementById('lab-live-badge').textContent =
        t > 0.95 ? '✅ 100% Համընկում · △ABC = △DEF (ԿԱԿ)' : '1-ին հայտանիշ (ԿԱԿ) · Տրված են 2 կողմ և դրանց կազմած անկյունը';

      const sVal = document.getElementById('sas-a-val'); if (sVal) sVal.textContent = (a/20).toFixed(1) + ' սմ';
      const bVal = document.getElementById('sas-b-val'); if (bVal) bVal.textContent = (b/20).toFixed(1) + ' սմ';
      const angVal = document.getElementById('sas-ang-val'); if (angVal) angVal.textContent = c.sasAngle + '°';

      const thirdSide = (Geo.dist(B1, C1) / 20).toFixed(1);
      document.getElementById('lab-measurements-panel').innerHTML = `
        <h3>Արդյունքը (1-ին հայտանիշ)</h3>
        <div class="measure-list">
          <div class="measure-box">AB = DE<strong>${(a/20).toFixed(1)} սմ</strong></div>
          <div class="measure-box">AC = DF<strong>${(b/20).toFixed(1)} սմ</strong></div>
          <div class="measure-box">∠A = ∠D<strong>${c.sasAngle}°</strong></div>
          <div class="measure-box">Ինքնաբերաբար BC = EF<strong>${thirdSide} սմ</strong></div>
        </div>
        <div class="callout success">Քանի որ B և C կետերի դիրքերը միարժեքորեն որոշված են, 3-րդ կողմը միշտ նույնն է։</div>
      `;
    } else if (c.mode === 'asa') {
      const side = c.asaSide;
      const rB = (c.asaA1 * Math.PI) / 180;
      const rC = (c.asaA2 * Math.PI) / 180;
      const rA = Math.PI - rB - rC;
      const lenAB = (side * Math.sin(rC)) / Math.sin(rA);

      const B1 = { x: 95, y: 370 };
      const C1 = { x: B1.x + side, y: B1.y };
      const A1 = { x: B1.x + lenAB * Math.cos(rB), y: B1.y - lenAB * Math.sin(rB) };

      const t = c.overlay;
      const rot = (1 - t) * (-0.28);
      const dx = (1 - t) * 330;
      const dy = (1 - t) * 20;
      const transform = p => {
        const rx = p.x - B1.x, ry = p.y - B1.y;
        return {
          x: B1.x + dx + rx * Math.cos(rot) - ry * Math.sin(rot),
          y: B1.y + dy + rx * Math.sin(rot) + ry * Math.cos(rot)
        };
      };
      const A2 = transform(A1), B2 = transform(B1), C2 = transform(C1);

      const drawTri = (A, B, C, fill, stroke, labels) => {
        ctx.save();
        ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.lineTo(C.x, C.y); ctx.closePath();
        ctx.fillStyle = fill; ctx.fill();
        ctx.strokeStyle = stroke; ctx.lineWidth = 2.4; ctx.stroke();
        // Highlight given side BC
        ctx.beginPath(); ctx.moveTo(B.x, B.y); ctx.lineTo(C.x, C.y);
        ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 3.8; ctx.stroke();
        Geo.drawTicks(ctx, B, C, 1, '#4f46e5');
        Geo.drawAngleArc(ctx, B, A, C, 34, 'rgba(239,68,68,0.22)', '#dc2626', `${c.asaA1}°`);
        Geo.drawAngleArc(ctx, C, A, B, 34, 'rgba(16,185,129,0.22)', '#059669', `${c.asaA2}°`);
        Geo.drawPoint(ctx, A, labels[0], stroke, false, { x: 0, y: -18 });
        Geo.drawPoint(ctx, B, labels[1], stroke, false, { x: -16, y: 14 });
        Geo.drawPoint(ctx, C, labels[2], stroke, false, { x: 16, y: 14 });
        ctx.restore();
      };

      drawTri(A1, B1, C1, 'rgba(79,70,229,0.12)', '#334155', ['A', 'B', 'C']);
      drawTri(A2, B2, C2, 'rgba(245,158,11,0.16)', '#d97706', ['D', 'E', 'F']);

      document.getElementById('lab-live-badge').textContent =
        t > 0.95 ? '✅ 100% Համընկում · △ABC = △DEF (ԱԿԱ)' : '2-րդ հայտանիշ (ԱԿԱ) · Տրված են 1 կողմ և 2 առընթեր անկյուն';

      const sVal = document.getElementById('asa-s-val'); if (sVal) sVal.textContent = (side/20).toFixed(1) + ' սմ';
      const a1Val = document.getElementById('asa-a1-val'); if (a1Val) a1Val.textContent = c.asaA1 + '°';
      const a2Val = document.getElementById('asa-a2-val'); if (a2Val) a2Val.textContent = c.asaA2 + '°';

      document.getElementById('lab-measurements-panel').innerHTML = `
        <h3>Արդյունքը (2-րդ հայտանիշ)</h3>
        <div class="measure-list">
          <div class="measure-box">BC = EF<strong>${(side/20).toFixed(1)} սմ</strong></div>
          <div class="measure-box">∠B = ∠E, ∠C = ∠F<strong>${c.asaA1}° և ${c.asaA2}°</strong></div>
          <div class="measure-box">Հատման կետը (∠A)<strong>${180 - c.asaA1 - c.asaA2}°</strong></div>
          <div class="measure-box">AB = DE<strong>${(lenAB/20).toFixed(1)} սմ</strong></div>
        </div>
        <div class="callout success">Երկու ճառագայթները կարող են հատվել միայն ՄԵԿ կետում, ուստի եռանկյունները լիովին համընկնում են։</div>
      `;
    } else {
      // SSA Trap!
      const A = { x: 110, y: 370 };
      const angRad = (34 * Math.PI) / 180;
      const lenAB = 250;
      const B = { x: A.x + lenAB * Math.cos(angRad), y: A.y - lenAB * Math.sin(angRad) };
      const radiusBC = 165; // > B's height (250*sin34 ≈ 139.8), < lenAB => 2 intersections!
      const h = A.y - B.y;
      const dx = Math.sqrt(radiusBC * radiusBC - h * h);
      const C1 = { x: B.x + dx, y: A.y };
      const C2 = { x: B.x - dx, y: A.y };
      const activeC = c.ssaVariant === 1 ? C1 : C2;

      // Base ray
      ctx.save();
      ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(710, A.y);
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.stroke();
      ctx.setLineDash([]);

      // Circle around B of radius BC
      ctx.beginPath(); ctx.arc(B.x, B.y, radiusBC, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.35)'; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.stroke();
      ctx.setLineDash([]);

      // Draw active triangle
      ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.lineTo(activeC.x, activeC.y); ctx.closePath();
      ctx.fillStyle = c.ssaVariant === 1 ? 'rgba(79,70,229,0.16)' : 'rgba(239,68,68,0.16)';
      ctx.fill();
      ctx.strokeStyle = c.ssaVariant === 1 ? '#4f46e5' : '#dc2626';
      ctx.lineWidth = 2.8; ctx.stroke();

      // Ghost of the other option
      const ghostC = c.ssaVariant === 1 ? C2 : C1;
      ctx.beginPath(); ctx.moveTo(B.x, B.y); ctx.lineTo(ghostC.x, ghostC.y);
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]); ctx.stroke();
      ctx.restore();

      Geo.drawAngleArc(ctx, A, B, C1, 44, 'rgba(16,185,129,0.22)', '#059669', '34°');
      Geo.drawPoint(ctx, A, 'A', '#1e293b', false, { x: -16, y: 12 });
      Geo.drawPoint(ctx, B, 'B', '#1e293b', false, { x: 0, y: -18 });
      Geo.drawPoint(ctx, C1, 'C₁', '#4f46e5', false, { x: 0, y: 22 });
      Geo.drawPoint(ctx, C2, 'C₂', '#dc2626', false, { x: 0, y: 22 });

      document.getElementById('lab-live-badge').textContent = '⚠️ ԿԿԱ թակարդ. նույն 3 տվյալով՝ 2 ՏԱՐԲԵՐ եռանկյուն';
      document.getElementById('lab-measurements-panel').innerHTML = `
        <h3>Ինչո՞ւ ԿԿԱ-ն չի աշխատում</h3>
        <div class="measure-list">
          <div class="measure-box">AB և BC<strong>8.5 սմ և 5.8 սմ</strong></div>
          <div class="measure-box">∠A (ոչ միջև)<strong>34°</strong></div>
          <div class="measure-box">△ABC₁-ի AC₁ կողմը<strong>${(Geo.dist(A, C1)/30).toFixed(1)} սմ</strong></div>
          <div class="measure-box">△ABC₂-ի AC₂ կողմը<strong>${(Geo.dist(A, C2)/30).toFixed(1)} սմ</strong></div>
        </div>
        <div class="callout danger">Երկու եռանկյուններն էլ ունեն AB=8.5, BC=5.8 և ∠A=34°, բայց մեկը սուրանկյուն է, մյուսը՝ բութանկյուն։</div>
      `;
    }
  },

  // ---------- LAB 4: PERPENDICULAR TO A LINE ----------
  renderPerpLab() {
    const ctx = this.ctx;
    const s = this.state.perpendicular;
    const { P, X, lineY } = s;
    const H = { x: P.x, y: lineY };
    const LEnd = { x: 45, y: lineY };
    const REnd = { x: this.W - 45, y: lineY };

    const angle = Geo.angleDeg(P, X, REnd);
    const acuteAngle = Math.min(angle, 180 - angle);
    const isPerp = Math.abs(angle - 90) < 0.8;
    const distPX = Geo.dist(P, X);
    const distPH = Geo.dist(P, H);

    // Line a
    ctx.save();
    ctx.beginPath(); ctx.moveTo(LEnd.x, lineY); ctx.lineTo(REnd.x, lineY);
    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#334155'; ctx.font = 'italic 700 18px serif';
    ctx.fillText('a', REnd.x - 10, lineY - 12);

    // Optional ghost true perpendicular
    if (s.showTruePerp && !isPerp) {
      ctx.beginPath(); ctx.moveTo(P.x, P.y); ctx.lineTo(H.x, H.y);
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.stroke();
      ctx.setLineDash([]);
      Geo.drawRightAngle(ctx, H, P, REnd, 13, '#94a3b8');
      Geo.drawPoint(ctx, H, 'H', '#64748b', false, { x: 0, y: 22 });
    }

    // Segment PX
    ctx.beginPath(); ctx.moveTo(P.x, P.y); ctx.lineTo(X.x, X.y);
    ctx.strokeStyle = isPerp ? '#10b981' : '#4f46e5';
    ctx.lineWidth = isPerp ? 3.5 : 2.8;
    ctx.stroke();
    ctx.restore();

    if (isPerp) {
      Geo.drawRightAngle(ctx, X, P, REnd, 16, '#10b981');
    } else {
      const refPt = X.x >= P.x ? LEnd : REnd;
      Geo.drawAngleArc(ctx, X, P, refPt, 36, 'rgba(79,70,229,0.16)', '#4f46e5', `${acuteAngle.toFixed(1)}°`);
    }

    Geo.drawPoint(ctx, P, 'P', '#4f46e5', true, { x: 0, y: -20 });
    Geo.drawPoint(ctx, X, isPerp ? 'H (90°)' : 'X', isPerp ? '#10b981' : '#ef4444', true, { x: 0, y: 24 });

    document.getElementById('lab-live-badge').textContent = isPerp
      ? '✅ Գտա՛ր ուղղահայացը · PH ⊥ a (90°) — Ամենակարճ հեռավորությունը'
      : `∠PXa = ${acuteAngle.toFixed(1)}° · Քաշիր X-ը՝ 90° ստանալու համար`;

    document.getElementById('lab-measurements-panel').innerHTML = `
      <h3>Չափումներ</h3>
      <div class="measure-list">
        <div class="measure-box">Անկյունը a ուղղի հետ<strong>${acuteAngle.toFixed(1)}°</strong></div>
        <div class="measure-box">PX հատվածի երկարությունը<strong>${(distPX/25).toFixed(2)} սմ</strong></div>
        <div class="measure-box">Ուղղահայացի երկարությունը (PH)<strong>${(distPH/25).toFixed(2)} սմ</strong></div>
        <div class="measure-box">Տարբերությունը<strong>+${((distPX - distPH)/25).toFixed(2)} սմ</strong></div>
      </div>
      <div class="callout ${isPerp ? 'success' : 'info'}">
        ${isPerp
          ? '🎉 Բրավո՛։ Երբ PX ⊥ a, երկարությունը դառնում է ամենափոքրը։ Եվ այդպիսի կետը միայն մեկն է։'
          : 'Տեղաշարժի՛ր X կետը դեպի ' + (X.x > P.x ? 'ձախ' : 'աջ') + '՝ տեսնելու համար, թե ինչպես է PX-ը կարճանում։'}
      </div>
    `;
  },

  // ---------- LAB 5: ISOSCELES & CONVERSE THEOREM ----------
  renderIsoscelesLab() {
    const ctx = this.ctx;
    const iso = this.state.isosceles;
    const cx = this.W / 2;
    const baseY = 415;

    if (iso.mode === 'direct') {
      const A = { x: cx, y: iso.apexY };
      const B = { x: cx - iso.halfBase, y: baseY };
      const C = { x: cx + iso.halfBase, y: baseY };
      const M = { x: cx, y: baseY };

      const leg = Geo.dist(A, B);
      const base = Geo.dist(B, C);
      const angB = Geo.angleDeg(A, B, C);
      const angA = Geo.angleDeg(B, A, C);

      // Right half (stays fixed)
      ctx.save();
      ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(M.x, M.y); ctx.lineTo(C.x, C.y); ctx.closePath();
      ctx.fillStyle = 'rgba(139, 92, 246, 0.14)'; ctx.fill();
      ctx.strokeStyle = '#7c3aed'; ctx.lineWidth = 2.6; ctx.stroke();

      // Left half (folds horizontally across x = cx according to cos(fold * PI))
      const foldFactor = Math.cos(iso.fold * Math.PI);
      const foldedB = { x: cx - iso.halfBase * foldFactor, y: baseY };
      ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(M.x, M.y); ctx.lineTo(foldedB.x, foldedB.y); ctx.closePath();
      ctx.fillStyle = iso.fold > 0.5 ? 'rgba(16, 185, 129, 0.28)' : 'rgba(79, 70, 229, 0.14)';
      ctx.fill();
      ctx.strokeStyle = iso.fold > 0.5 ? '#059669' : '#4f46e5';
      ctx.lineWidth = 2.6; ctx.stroke();

      // Symmetry line AM (Median = Bisector = Altitude)
      ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(M.x, M.y);
      ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 3; ctx.setLineDash([7, 4]); ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      Geo.drawRightAngle(ctx, M, A, C, 15, '#f59e0b');
      if (iso.fold < 0.05) {
        Geo.drawTicks(ctx, A, B, 1, '#4f46e5');
        Geo.drawTicks(ctx, A, C, 1, '#7c3aed');
        Geo.drawTicks(ctx, B, M, 2, '#f59e0b');
        Geo.drawTicks(ctx, M, C, 2, '#f59e0b');
        Geo.drawAngleArc(ctx, B, A, C, 34, 'rgba(16,185,129,0.2)', '#059669', `${angB.toFixed(0)}°`);
        Geo.drawAngleArc(ctx, C, A, B, 34, 'rgba(16,185,129,0.2)', '#059669', `${angB.toFixed(0)}°`);
      }

      Geo.drawPoint(ctx, A, 'A', '#4f46e5', true, { x: 0, y: -20 });
      Geo.drawPoint(ctx, B, 'B', '#64748b', false, { x: -18, y: 14 });
      Geo.drawPoint(ctx, C, 'C', '#7c3aed', true, { x: 18, y: 14 });
      Geo.drawPoint(ctx, M, 'M', '#d97706', false, { x: 0, y: 22 });

      document.getElementById('lab-live-badge').textContent = iso.fold > 0.9
        ? '✅ Ծալված է. △ABM և △ACM-ը լիովին համընկնում են → ∠B = ∠C'
        : `Հավասարասրուն · AB = AC = ${(leg/25).toFixed(1)} սմ · ∠B = ∠C = ${angB.toFixed(0)}°`;

      document.getElementById('lab-measurements-panel').innerHTML = `
        <h3>Ուղիղ թեորեմի տվյալները</h3>
        <div class="measure-list">
          <div class="measure-box">Սրունքներ AB = AC<strong>${(leg/25).toFixed(1)} սմ</strong></div>
          <div class="measure-box">Հիմք BC<strong>${(base/25).toFixed(1)} սմ</strong></div>
          <div class="measure-box">Հիմքի անկյուններ ∠B = ∠C<strong>${angB.toFixed(1)}°</strong></div>
          <div class="measure-box">Գագաթի անկյուն ∠A<strong>${angA.toFixed(1)}°</strong></div>
        </div>
        <div class="callout success">∠BAM = ∠CAM = ${(angA/2).toFixed(1)}°, BM = MC = ${(base/50).toFixed(1)} սմ, ∠AMB = 90°։</div>
      `;
    } else {
      // Converse theorem mode: angles B and C determine A
      const baseLen = 300;
      const B = { x: cx - baseLen / 2, y: baseY };
      const C = { x: cx + baseLen / 2, y: baseY };
      const rB = (iso.convB * Math.PI) / 180;
      const rC = (iso.convC * Math.PI) / 180;
      const rA = Math.PI - rB - rC;
      const lenAB = (baseLen * Math.sin(rC)) / Math.sin(rA);
      const A = { x: B.x + lenAB * Math.cos(rB), y: B.y - lenAB * Math.sin(rB) };
      const lenAC = Geo.dist(A, C);
      const isIso = iso.convB === iso.convC;

      ctx.save();
      ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.lineTo(C.x, C.y); ctx.closePath();
      ctx.fillStyle = isIso ? 'rgba(16, 185, 129, 0.16)' : 'rgba(79, 70, 229, 0.08)';
      ctx.fill();
      ctx.strokeStyle = isIso ? '#059669' : '#334155';
      ctx.lineWidth = isIso ? 3.2 : 2.5;
      ctx.stroke();

      // Side labels
      const mAB = Geo.mid(A, B), mAC = Geo.mid(A, C);
      ctx.fillStyle = isIso ? '#047857' : '#4f46e5';
      ctx.font = '800 14px "Noto Sans Armenian", sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(`AB = ${(lenAB/25).toFixed(1)} սմ`, mAB.x - 16, mAB.y);
      ctx.textAlign = 'left';
      ctx.fillText(`AC = ${(lenAC/25).toFixed(1)} սմ`, mAC.x + 16, mAC.y);
      ctx.restore();

      if (isIso) {
        Geo.drawTicks(ctx, A, B, 1, '#059669');
        Geo.drawTicks(ctx, A, C, 1, '#059669');
      }
      Geo.drawAngleArc(ctx, B, A, C, 38, 'rgba(79,70,229,0.2)', '#4f46e5', `${iso.convB}°`);
      Geo.drawAngleArc(ctx, C, A, B, 38, 'rgba(245,158,11,0.22)', '#d97706', `${iso.convC}°`);
      Geo.drawPoint(ctx, A, 'A', isIso ? '#059669' : '#1e293b', false, { x: 0, y: -18 });
      Geo.drawPoint(ctx, B, 'B', '#4f46e5', false, { x: -16, y: 14 });
      Geo.drawPoint(ctx, C, 'C', '#d97706', false, { x: 16, y: 14 });

      const vb = document.getElementById('conv-b-val'); if (vb) vb.textContent = iso.convB + '°';
      const vc = document.getElementById('conv-c-val'); if (vc) vc.textContent = iso.convC + '°';

      document.getElementById('lab-live-badge').textContent = isIso
        ? '🎉 ՀԱԿԱԴԱՐՁ ԹԵՈՐԵՄ. ∠B = ∠C → AB = AC (Հավասարասրուն է)'
        : `∠B (${iso.convB}°) ≠ ∠C (${iso.convC}°) → AB ≠ AC (Հավասարասրուն չէ)`;

      document.getElementById('lab-measurements-panel').innerHTML = `
        <h3>Հակադարձ թեորեմի ստուգում</h3>
        <div class="measure-list">
          <div class="measure-box">∠B և ∠C<strong>${iso.convB}° և ${iso.convC}°</strong></div>
          <div class="measure-box">∠A<strong>${180 - iso.convB - iso.convC}°</strong></div>
          <div class="measure-box">AB կողմը<strong>${(lenAB/25).toFixed(2)} սմ</strong></div>
          <div class="measure-box">AC կողմը<strong>${(lenAC/25).toFixed(2)} սմ</strong></div>
        </div>
        <div class="callout ${isIso ? 'success' : 'info'}">
          ${isIso
            ? '✅ Հենց ∠B = ∠C, անմիջապես AB = AC։ Եռանկյունը հավասարասրուն է։'
            : 'Շարժի՛ր սահնակներն այնպես, որ ∠B-ն և ∠C-ն հավասարվեն, և հետևի՛ր AB ու AC թվերին։'}
        </div>
      `;
    }
  }
};
