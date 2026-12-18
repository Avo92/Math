// High-DPI Interactive Parabola Coordinate Plane Engine

function formatNum(n) {
  if (Math.abs(n) < 1e-9) return '0';
  const rounded = Math.round(n * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : String(rounded);
}

function formatFormula(a, b, c) {
  const parts = [];
  if (Math.abs(a) > 1e-9) {
    if (a === 1) parts.push('x²');
    else if (a === -1) parts.push('−x²');
    else parts.push(`${formatNum(a).replace('-', '−')}x²`);
  }
  if (Math.abs(b) > 1e-9) {
    const absB = Math.abs(b);
    const bStr = absB === 1 ? 'x' : `${formatNum(absB)}x`;
    if (parts.length === 0) {
      parts.push(b < 0 ? `−${bStr}` : bStr);
    } else {
      parts.push(b < 0 ? ` − ${bStr}` : ` + ${bStr}`);
    }
  }
  if (Math.abs(c) > 1e-9 || parts.length === 0) {
    const absC = Math.abs(c);
    const cStr = formatNum(absC);
    if (parts.length === 0) {
      parts.push(c < 0 ? `−${cStr}` : cStr);
    } else {
      parts.push(c < 0 ? ` − ${cStr}` : ` + ${cStr}`);
    }
  }
  return 'y = ' + parts.join('');
}

function analyzeQuadratic(a, b, c) {
  if (Math.abs(a) < 1e-9) {
    return {
      isLinear: true,
      a: 0, b, c,
      x0: null, y0: null,
      D: null,
      roots: Math.abs(b) > 1e-9 ? [-c / b] : []
    };
  }
  const D = b * b - 4 * a * c;
  const x0 = -b / (2 * a);
  const y0 = a * x0 * x0 + b * x0 + c;
  let roots = [];
  if (D > 1e-7) {
    const sq = Math.sqrt(D);
    const r1 = (-b - sq) / (2 * a);
    const r2 = (-b + sq) / (2 * a);
    roots = [Math.min(r1, r2), Math.max(r1, r2)];
  } else if (Math.abs(D) <= 1e-7) {
    roots = [x0];
  }
  return { isLinear: false, a, b, c, x0, y0, D, roots };
}

class ParabolaGraph {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.xMin = options.xMin ?? -10;
    this.xMax = options.xMax ?? 10;
    this.yMin = options.yMin ?? -10;
    this.yMax = options.yMax ?? 10;
    this.showGrid = options.showGrid ?? true;
    this.showTicks = options.showTicks ?? true;
    this.snapStep = options.snapStep ?? 0.5;

    this.curves = [];      // [{ a, b, c, color, dashed, label, showFeatures, width }]
    this.points = [];      // [{ x, y, color, label, radius }]
    this.hoverPoint = null;
    this.userPoint = null;

    this.onHover = options.onHover || null;
    this.onClickPoint = options.onClickPoint || null;
    this.onDragVertex = options.onDragVertex || null;

    this._dragging = false;
    this._bindEvents();
  }

  setRange(xMin, xMax, yMin, yMax) {
    this.xMin = xMin;
    this.xMax = xMax;
    this.yMin = yMin;
    this.yMax = yMax;
  }

  _resizeIfNeeded() {
    const rect = this.canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(rect.width * dpr);
    const h = Math.round(rect.height * dpr);
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.width = rect.width;
    this.height = rect.height;
  }

  toPxX(x) {
    return ((x - this.xMin) / (this.xMax - this.xMin)) * this.width;
  }

  toPxY(y) {
    return this.height - ((y - this.yMin) / (this.yMax - this.yMin)) * this.height;
  }

  toMathX(px) {
    return this.xMin + (px / this.width) * (this.xMax - this.xMin);
  }

  toMathY(py) {
    return this.yMin + ((this.height - py) / this.height) * (this.yMax - this.yMin);
  }

  snap(val) {
    return Math.round(val / this.snapStep) * this.snapStep;
  }

  _getPointerMath(e) {
    const rect = this.canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    return {
      px, py,
      x: this.toMathX(px),
      y: this.toMathY(py)
    };
  }

  _bindEvents() {
    this.canvas.addEventListener('pointerdown', (e) => {
      const pos = this._getPointerMath(e);
      if (this.onDragVertex && this.curves.length > 0) {
        const primary = this.curves[0];
        const info = analyzeQuadratic(primary.a, primary.b, primary.c);
        if (!info.isLinear) {
          const vx = this.toPxX(info.x0);
          const vy = this.toPxY(info.y0);
          const dist = Math.hypot(pos.px - vx, pos.py - vy);
          if (dist < 22) {
            this._dragging = true;
            this.canvas.setPointerCapture(e.pointerId);
            return;
          }
        }
      }
      if (this.onClickPoint) {
        const sx = this.snap(pos.x);
        const sy = this.snap(pos.y);
        this.userPoint = { x: sx, y: sy };
        this.onClickPoint(sx, sy);
        this.render();
      }
    });

    this.canvas.addEventListener('pointermove', (e) => {
      const pos = this._getPointerMath(e);
      const sx = this.snap(pos.x);
      const sy = this.snap(pos.y);

      if (this._dragging && this.onDragVertex) {
        const clampedX = Math.max(this.xMin + 1, Math.min(this.xMax - 1, sx));
        const clampedY = Math.max(this.yMin + 1, Math.min(this.yMax - 1, sy));
        this.onDragVertex(clampedX, clampedY);
      }

      this.hoverPoint = { x: sx, y: sy };
      if (this.onHover) this.onHover(sx, sy);
      if (this.onClickPoint) this.render();
    });

    const stopDrag = () => { this._dragging = false; };
    this.canvas.addEventListener('pointerup', stopDrag);
    this.canvas.addEventListener('pointercancel', stopDrag);
    this.canvas.addEventListener('pointerleave', () => {
      this._dragging = false;
      this.hoverPoint = null;
      if (this.onClickPoint) this.render();
    });
  }

  render() {
    this._resizeIfNeeded();
    if (!this.width || !this.height) return;
    const ctx = this.ctx;

    // Background
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, this.width, this.height);

    // Choose nice grid step
    const xSpan = this.xMax - this.xMin;
    const ySpan = this.yMax - this.yMin;
    const stepX = xSpan > 24 ? 2 : 1;
    const stepY = ySpan > 24 ? 2 : 1;

    // Grid lines
    if (this.showGrid) {
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
      ctx.lineWidth = 1;
      for (let x = Math.ceil(this.xMin / stepX) * stepX; x <= this.xMax; x += stepX) {
        const px = this.toPxX(x);
        ctx.beginPath();
        ctx.moveTo(px, 0);
        ctx.lineTo(px, this.height);
        ctx.stroke();
      }
      for (let y = Math.ceil(this.yMin / stepY) * stepY; y <= this.yMax; y += stepY) {
        const py = this.toPxY(y);
        ctx.beginPath();
        ctx.moveTo(0, py);
        ctx.lineTo(this.width, py);
        ctx.stroke();
      }
    }

    // Axes
    const ox = this.toPxX(0);
    const oy = this.toPxY(0);
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.58)';
    ctx.lineWidth = 1.8;

    // X axis
    if (oy >= 0 && oy <= this.height) {
      ctx.beginPath();
      ctx.moveTo(0, oy);
      ctx.lineTo(this.width, oy);
      ctx.stroke();
      // Arrow
      ctx.fillStyle = 'rgba(226, 232, 240, 0.75)';
      ctx.beginPath();
      ctx.moveTo(this.width - 2, oy);
      ctx.lineTo(this.width - 10, oy - 4);
      ctx.lineTo(this.width - 10, oy + 4);
      ctx.closePath();
      ctx.fill();
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText('x', this.width - 16, oy - 8);
    }

    // Y axis
    if (ox >= 0 && ox <= this.width) {
      ctx.beginPath();
      ctx.moveTo(ox, 0);
      ctx.lineTo(ox, this.height);
      ctx.stroke();
      // Arrow
      ctx.fillStyle = 'rgba(226, 232, 240, 0.75)';
      ctx.beginPath();
      ctx.moveTo(ox, 2);
      ctx.lineTo(ox - 4, 10);
      ctx.lineTo(ox + 4, 10);
      ctx.closePath();
      ctx.fill();
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText('y', ox + 8, 15);
    }

    // Tick labels
    if (this.showTicks) {
      ctx.fillStyle = 'rgba(148, 163, 184, 0.78)';
      ctx.font = '11px monospace';
      const labelStepX = xSpan > 16 ? 2 : 1;
      const labelStepY = ySpan > 16 ? 2 : 1;

      for (let x = Math.ceil(this.xMin / labelStepX) * labelStepX; x <= this.xMax; x += labelStepX) {
        if (x === 0) continue;
        const px = this.toPxX(x);
        if (px < 12 || px > this.width - 18) continue;
        const yPos = Math.min(Math.max(oy + 14, 14), this.height - 6);
        ctx.fillText(String(x), px - 6, yPos);
      }
      for (let y = Math.ceil(this.yMin / labelStepY) * labelStepY; y <= this.yMax; y += labelStepY) {
        if (y === 0) continue;
        const py = this.toPxY(y);
        if (py < 14 || py > this.height - 10) continue;
        const xPos = Math.min(Math.max(ox + 6, 6), this.width - 26);
        ctx.fillText(String(y), xPos, py + 4);
      }
    }

    // Draw curves
    for (const c of this.curves) {
      this._drawCurve(c);
    }

    // Draw custom points
    for (const p of this.points) {
      this._drawDot(p.x, p.y, p.color || '#facc15', p.radius || 6, p.label || '');
    }

    // Hover preview for click-point mode
    if (this.onClickPoint && this.hoverPoint) {
      this._drawDot(this.hoverPoint.x, this.hoverPoint.y, 'rgba(56, 189, 248, 0.55)', 6, '');
    }

    // User selected point
    if (this.userPoint) {
      this._drawDot(
        this.userPoint.x,
        this.userPoint.y,
        '#38bdf8',
        7,
        `(${formatNum(this.userPoint.x)}, ${formatNum(this.userPoint.y)})`
      );
    }
  }

  _drawCurve(c) {
    const ctx = this.ctx;
    const { a, b, cc } = { a: c.a, b: c.b, cc: c.c };
    const info = analyzeQuadratic(a, b, cc);

    // Axis of symmetry
    if (c.showFeatures && !info.isLinear) {
      const sx = this.toPxX(info.x0);
      ctx.save();
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      ctx.moveTo(sx, 0);
      ctx.lineTo(sx, this.height);
      ctx.stroke();
      ctx.restore();
    }

    // Parabola path
    ctx.save();
    ctx.strokeStyle = c.color || '#38bdf8';
    ctx.lineWidth = c.width || 3;
    if (c.dashed) ctx.setLineDash([8, 6]);
    ctx.beginPath();

    const samples = 260;
    let started = false;
    for (let i = 0; i <= samples; i++) {
      const x = this.xMin + (i / samples) * (this.xMax - this.xMin);
      const y = a * x * x + b * x + cc;
      if (y < this.yMin - 20 || y > this.yMax + 20) {
        started = false;
        continue;
      }
      const px = this.toPxX(x);
      const py = this.toPxY(y);
      if (!started) {
        ctx.moveTo(px, py);
        started = true;
      } else {
        ctx.lineTo(px, py);
      }
    }
    ctx.stroke();
    ctx.restore();

    // Label near curve if provided
    if (c.label) {
      ctx.fillStyle = c.color || '#38bdf8';
      ctx.font = 'bold 12px sans-serif';
      const lx = c.labelPos ? this.toPxX(c.labelPos.x) : 14;
      const ly = c.labelPos ? this.toPxY(c.labelPos.y) : 24;
      ctx.fillText(c.label, lx, ly);
    }

    // Feature dots (y-intercept, roots, vertex)
    if (c.showFeatures) {
      // Oy intercept (0, c)
      this._drawDot(0, cc, '#c084fc', 5.5, c.showLabels ? `(0, ${formatNum(cc)})` : '');
      // Roots
      for (const r of info.roots) {
        this._drawDot(r, 0, '#22c55e', 5.5, c.showLabels ? `(${formatNum(r)}, 0)` : '');
      }
      // Vertex
      if (!info.isLinear) {
        this._drawDot(
          info.x0,
          info.y0,
          '#facc15',
          7.5,
          c.showLabels ? `V(${formatNum(info.x0)}, ${formatNum(info.y0)})` : ''
        );
      }
    }
  }

  _drawDot(x, y, color, radius, label) {
    if (x < this.xMin - 0.5 || x > this.xMax + 0.5 || y < this.yMin - 0.5 || y > this.yMax + 0.5) return;
    const ctx = this.ctx;
    const px = this.toPxX(x);
    const py = this.toPxY(y);

    ctx.save();
    ctx.beginPath();
    ctx.arc(px, py, radius + 3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.75)';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(px, py, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();

    if (label) {
      ctx.font = 'bold 11.5px monospace';
      const tw = ctx.measureText(label).width;
      const lx = Math.min(Math.max(px + 9, 6), this.width - tw - 8);
      const ly = Math.min(Math.max(py - 9, 16), this.height - 8);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.fillRect(lx - 3, ly - 12, tw + 6, 16);
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(label, lx, ly);
    }
    ctx.restore();
  }
}
