// Dynamic SVG Diagram Engine for all 52 textbook problems
window.DiagramEngine = (function () {
  const GRID_DEF = `
    <defs>
      <pattern id="mathGrid" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(99,132,255,0.13)" stroke-width="1"/>
      </pattern>
      <marker id="arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b"/>
      </marker>
    </defs>
    <rect width="380" height="230" fill="url(#mathGrid)" rx="12"/>
  `;

  function wrap(inner) {
    return `<svg viewBox="0 0 380 230" class="diagram-svg" xmlns="http://www.w3.org/2000/svg">${GRID_DEF}${inner}</svg>`;
  }

  function label(x, y, text, color = '#1e293b', size = 13, anchor = 'middle') {
    return `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="700" text-anchor="${anchor}" font-family="system-ui, -apple-system, sans-serif">${text}</text>`;
  }

  function pill(x, y, text, bg = '#2563eb', fg = '#ffffff') {
    const w = Math.max(36, text.length * 8 + 14);
    return `
      <rect x="${x - w / 2}" y="${y - 12}" width="${w}" height="22" rx="6" fill="${bg}" opacity="0.93"/>
      <text x="${x}" y="${y + 3}" fill="${fg}" font-size="12" font-weight="700" text-anchor="middle">${text}</text>
    `;
  }

  function render(diagram, showAux = false) {
    if (!diagram) return '';
    const d = diagram;
    const auxStyle = showAux ? 'stroke="#f59e0b" stroke-width="2.4" stroke-dasharray="6,4"' : 'stroke="transparent"';
    const auxVis = showAux ? '' : 'opacity="0"';

    switch (d.kind) {
      case 'rightTriangle':
        return wrap(`
          <polygon points="85,185 85,55 295,185" fill="rgba(37,99,235,0.12)" stroke="#2563eb" stroke-width="2.8" stroke-linejoin="round"/>
          <polyline points="85,169 101,169 101,185" fill="none" stroke="#2563eb" stroke-width="2"/>
          ${label(60, 125, d.a, '#1e40af', 14)}
          ${label(190, 207, d.b, '#1e40af', 14)}
          ${label(208, 108, d.c, '#dc2626', 15)}
          ${d.extra ? pill(290, 48, d.extra, '#7c3aed') : ''}
        `);

      case 'compassWalk':
        return wrap(`
          <circle cx="80" cy="175" r="7" fill="#2563eb"/>
          ${label(80, 200, '🏠 Տուն', '#1e293b', 12)}
          <line x1="80" y1="175" x2="275" y2="175" stroke="#059669" stroke-width="3" marker-end="url(#arrow)"/>
          <line x1="275" y1="175" x2="275" y2="55" stroke="#059669" stroke-width="3" marker-end="url(#arrow)"/>
          <line x1="80" y1="175" x2="275" y2="55" stroke="#dc2626" stroke-width="2.8" stroke-dasharray="7,4"/>
          <polyline points="259,175 259,159 275,159" fill="none" stroke="#059669" stroke-width="2"/>
          <circle cx="275" cy="55" r="7" fill="#dc2626"/>
          ${label(178, 196, d.east + ' → Արևելք', '#047857', 12)}
          ${label(322, 118, d.north, '#047857', 12)}
          ${label(322, 134, '↑ Հյուսիս', '#047857', 11)}
          ${pill(165, 105, 'd = ' + d.dist, '#dc2626')}
        `);

      case 'crossroads':
        return wrap(`
          <line x1="40" y1="175" x2="340" y2="175" stroke="#cbd5e1" stroke-width="10"/>
          <line x1="95" y1="25" x2="95" y2="215" stroke="#cbd5e1" stroke-width="10"/>
          <line x1="95" y1="175" x2="95" y2="55" stroke="#2563eb" stroke-width="3.2"/>
          <line x1="95" y1="175" x2="295" y2="175" stroke="#059669" stroke-width="3.2"/>
          <line x1="95" y1="55" x2="295" y2="175" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="6,4"/>
          <polyline points="95,159 111,159 111,175" fill="none" stroke="#334155" stroke-width="2"/>
          <text x="84" y="52" font-size="20">${d.label1}</text>
          <text x="296" y="182" font-size="20">${d.label2}</text>
          ${label(50, 115, d.leg1, '#1d4ed8', 11)}
          ${label(195, 200, d.leg2, '#047857', 11)}
          ${pill(210, 102, 'd = ?', '#dc2626')}
        `);

      case 'ladder':
        return wrap(`
          <rect x="60" y="25" width="38" height="165" fill="#94a3b8" stroke="#475569" stroke-width="2"/>
          <rect x="70" y="45" width="16" height="22" fill="#bae6fd"/>
          <rect x="70" y="85" width="16" height="22" fill="#bae6fd"/>
          <rect x="70" y="125" width="16" height="22" fill="#bae6fd"/>
          <line x1="40" y1="190" x2="340" y2="190" stroke="#334155" stroke-width="3"/>
          <line x1="98" y1="45" x2="255" y2="190" stroke="#d97706" stroke-width="5"/>
          <polyline points="98,174 114,174 114,190" fill="none" stroke="#2563eb" stroke-width="2"/>
          ${label(125, 120, d.height, '#1e40af', 13)}
          ${label(205, 105, d.ladder, '#b45309', 14)}
          ${pill(178, 210, 'x = ' + d.dist, '#dc2626')}
        `);

      case 'rectangleDiag':
        return wrap(`
          <rect x="85" y="50" width="210" height="125" fill="rgba(37,99,235,0.1)" stroke="#2563eb" stroke-width="2.8"/>
          <line x1="85" y1="175" x2="295" y2="50" stroke="#dc2626" stroke-width="2.6"/>
          <polyline points="279,175 279,159 295,159" fill="none" stroke="#2563eb" stroke-width="2"/>
          ${label(190, 198, d.w, '#1e40af', 14)}
          ${label(322, 118, d.h, '#dc2626', 14)}
          ${pill(188, 108, d.d, '#dc2626')}
        `);

      case 'rhombus':
        return wrap(`
          <polygon points="190,32 315,115 190,198 65,115" fill="rgba(124,58,237,0.11)" stroke="#7c3aed" stroke-width="2.8"/>
          <line x1="190" y1="32" x2="190" y2="198" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,4"/>
          <line x1="65" y1="115" x2="315" y2="115" stroke="#059669" stroke-width="2" stroke-dasharray="5,4"/>
          <polyline points="190,101 204,101 204,115" fill="none" stroke="#334155" stroke-width="1.8"/>
          ${label(268, 64, d.side, '#dc2626', 14)}
          ${pill(130, 102, 'd₁=' + d.d1, '#2563eb')}
          ${pill(252, 134, 'd₂=' + d.d2, '#059669')}
        `);

      case 'isosceles':
        return wrap(`
          <polygon points="190,35 75,185 305,185" fill="rgba(37,99,235,0.11)" stroke="#2563eb" stroke-width="2.8"/>
          <line x1="190" y1="35" x2="190" y2="185" ${showAux ? 'stroke="#f59e0b" stroke-width="2.6" stroke-dasharray="5,4"' : 'stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4,4"'}/>
          <polyline points="190,171 204,171 204,185" fill="none" stroke="#f59e0b" stroke-width="1.8"/>
          ${label(115, 104, d.leg, '#1e40af', 13)}
          ${label(265, 104, d.leg, '#1e40af', 13)}
          ${label(190, 208, d.base, '#1e40af', 14)}
          ${label(210, 122, 'h=' + d.h, '#d97706', 13)}
        `);

      case 'twoTrees':
        return wrap(`
          <line x1="40" y1="190" x2="340" y2="190" stroke="#334155" stroke-width="3"/>
          <line x1="95" y1="190" x2="95" y2="120" stroke="#15803d" stroke-width="5"/>
          <circle cx="95" cy="112" r="14" fill="#22c55e" opacity="0.7"/>
          <line x1="275" y1="190" x2="275" y2="42" stroke="#15803d" stroke-width="5"/>
          <circle cx="275" cy="36" r="16" fill="#22c55e" opacity="0.7"/>
          <line x1="95" y1="120" x2="275" y2="42" stroke="#dc2626" stroke-width="2.8"/>
          <line x1="95" y1="120" x2="275" y2="120" ${auxStyle}/>
          <g ${auxVis}>
            <polyline points="261,120 261,106 275,106" fill="none" stroke="#f59e0b" stroke-width="2"/>
            ${label(308, 82, '6 մ', '#d97706', 13)}
          </g>
          ${label(65, 158, d.h1, '#15803d', 13)}
          ${label(308, 152, d.h2, '#15803d', 13)}
          ${label(185, 210, d.dist, '#1e293b', 13)}
          ${pill(175, 68, 'd = ?', '#dc2626')}
        `);

      case 'rightTriangleAlt':
        return wrap(`
          <polygon points="75,180 145,55 310,180" fill="rgba(37,99,235,0.11)" stroke="#2563eb" stroke-width="2.8"/>
          <line x1="145" y1="55" x2="145" y2="180" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5,4"/>
          <polyline points="145,166 159,166 159,180" fill="none" stroke="#dc2626" stroke-width="2"/>
          ${label(96, 112, d.a, '#1e40af', 15)}
          ${label(240, 108, d.b, '#1e40af', 15)}
          ${label(166, 130, d.h, '#dc2626', 14)}
          ${label(195, 202, 'c = √(a² + b²)', '#475569', 13)}
        `);

      case 'equilateral':
        return wrap(`
          <polygon points="190,32 95,188 285,188" fill="rgba(16,185,129,0.13)" stroke="#059669" stroke-width="2.8"/>
          <line x1="190" y1="32" x2="190" y2="188" ${auxStyle}/>
          ${label(125, 108, d.side, '#047857', 14)}
          ${label(255, 108, d.side, '#047857', 14)}
          ${label(190, 208, d.side, '#047857', 14)}
          ${pill(190, 132, d.target, '#059669')}
        `);

      case 'acuteTriangle':
        return wrap(`
          <polygon points="150,42 75,185 305,185" fill="rgba(37,99,235,0.11)" stroke="#2563eb" stroke-width="2.8"/>
          <line x1="150" y1="42" x2="150" y2="185" stroke="#d97706" stroke-width="2.4" stroke-dasharray="5,4"/>
          <polyline points="150,171 164,171 164,185" fill="none" stroke="#d97706" stroke-width="2"/>
          ${label(92, 108, d.left, '#1e40af', 13)}
          ${label(250, 106, d.right, '#1e40af', 13)}
          ${pill(150, 122, 'h = ' + d.h, '#d97706')}
          <g ${auxVis}>
            ${label(112, 206, '7 մմ', '#059669', 12)}
            ${label(228, 206, '18 մմ', '#059669', 12)}
          </g>
        `);

      case 'isoscelesLegAlt':
        return wrap(`
          <polygon points="190,32 105,188 275,188" fill="rgba(37,99,235,0.11)" stroke="#2563eb" stroke-width="2.8"/>
          <line x1="105" y1="188" x2="236" y2="117" stroke="#dc2626" stroke-width="2.5"/>
          ${label(190, 24, 'A', '#1e293b', 13)}
          ${label(92, 196, 'B', '#1e293b', 13)}
          ${label(288, 196, 'C', '#1e293b', 13)}
          ${label(252, 115, 'H', '#dc2626', 13)}
          ${label(190, 208, d.base, '#1e40af', 13)}
          ${label(130, 104, d.leg, '#1e40af', 13)}
          ${pill(175, 140, d.alt, '#dc2626')}
          <g ${auxVis}>
            ${label(276, 155, 'HC = 9', '#059669', 12)}
            ${label(238, 72, 'x − 9', '#d97706', 12)}
          </g>
        `);

      case 'trapezoid':
        return wrap(`
          <polygon points="130,55 250,55 310,180 70,180" fill="rgba(5,150,105,0.12)" stroke="#059669" stroke-width="2.8"/>
          <line x1="130" y1="55" x2="130" y2="180" ${auxStyle}/>
          <line x1="250" y1="55" x2="250" y2="180" ${auxStyle}/>
          ${label(190, 44, d.top, '#047857', 13)}
          ${label(190, 202, d.bottom, '#047857', 13)}
          ${label(80, 118, d.leg, '#dc2626', 14)}
          ${label(300, 118, d.leg, '#dc2626', 14)}
          ${d.extra ? pill(190, 120, d.extra, '#059669') : ''}
        `);

      case 'trapezoidDiagPerp':
        return wrap(`
          <polygon points="135,58 245,58 310,180 70,180" fill="rgba(5,150,105,0.12)" stroke="#059669" stroke-width="2.8"/>
          <line x1="70" y1="180" x2="245" y2="58" stroke="#dc2626" stroke-width="2.5"/>
          <line x1="245" y1="58" x2="245" y2="180" ${auxStyle}/>
          ${label(190, 46, 'BC = ' + d.top, '#047857', 13)}
          ${label(86, 112, 'AB=' + d.leg, '#047857', 12)}
          ${label(296, 112, 'CD=' + d.leg, '#047857', 12)}
          ${label(190, 202, 'AD = ' + d.bottom, '#dc2626', 13)}
          ${pill(232, 82, '90°', '#dc2626')}
          <g ${auxVis}>
            ${label(122, 166, '30°', '#d97706', 12)}
            ${label(278, 168, '60°', '#d97706', 12)}
          </g>
        `);

      case 'triangleSides':
        return wrap(`
          <polygon points="85,180 115,48 300,180" fill="rgba(79,70,229,0.11)" stroke="#4f46e5" stroke-width="2.8"/>
          ${label(82, 112, d.a, '#3730a3', 14)}
          ${label(195, 202, d.b, '#3730a3', 14)}
          ${label(228, 104, d.c, '#dc2626', 14)}
          <g ${auxVis}>
            ${pill(190, 140, 'Ստուգիր՝ a² + b² = c²', '#f59e0b')}
          </g>
        `);

      case 'scissors':
        return wrap(`
          <rect x="70" y="55" width="240" height="120" fill="rgba(5,150,105,0.12)" stroke="#059669" stroke-width="2.8"/>
          <line x1="190" y1="55" x2="70" y2="175" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6,4"/>
          <line x1="190" y1="55" x2="310" y2="175" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6,4"/>
          ${label(190, 44, '2a (կեսը՝ a)', '#047857', 13)}
          ${label(48, 118, 'a', '#047857', 14)}
          ${label(190, 148, '✂️ 3 մաս → Քառակուսի', '#dc2626', 13)}
        `);

      case 'squareMidpoints':
        return wrap(`
          <rect x="110" y="35" width="160" height="160" fill="rgba(37,99,235,0.08)" stroke="#2563eb" stroke-width="2.6"/>
          <polygon points="110,35 270,115 190,195" fill="rgba(245,158,11,0.35)" stroke="#d97706" stroke-width="2.6"/>
          <circle cx="270" cy="115" r="4.5" fill="#dc2626"/>
          <circle cx="190" cy="195" r="4.5" fill="#dc2626"/>
          ${label(98, 35, 'A', '#1e293b', 13)}
          ${label(284, 119, 'M', '#dc2626', 13)}
          ${label(190, 214, 'N', '#dc2626', 13)}
          <g ${auxVis}>
            ${label(228, 68, 'S/4', '#475569', 12)}
            ${label(138, 152, 'S/4', '#475569', 12)}
            ${label(246, 174, 'S/8', '#475569', 12)}
          </g>
        `);

      case 'parallelogramCenter':
        return wrap(`
          <polygon points="115,45 320,45 265,180 60,180" fill="rgba(37,99,235,0.1)" stroke="#2563eb" stroke-width="2.6"/>
          <line x1="115" y1="45" x2="265" y2="180" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4,4"/>
          <line x1="320" y1="45" x2="60" y2="180" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4,4"/>
          <circle cx="190" cy="112.5" r="4.5" fill="#dc2626"/>
          <line x1="190" y1="112.5" x2="190" y2="180" stroke="#dc2626" stroke-width="2.6"/>
          <line x1="190" y1="45" x2="190" y2="112.5" ${auxStyle}/>
          ${label(208, 152, d.halfH, '#dc2626', 13)}
          ${label(125, 202, d.seg1, '#1e40af', 13)}
          ${label(232, 202, d.seg2, '#1e40af', 13)}
          <g ${auxVis}>
            ${label(210, 82, '6 սմ', '#d97706', 13)}
          </g>
        `);

      case 'parallelogramBisectAlt':
        return wrap(`
          <polygon points="155,48 320,48 250,180 85,180" fill="rgba(37,99,235,0.1)" stroke="#2563eb" stroke-width="2.6"/>
          <line x1="155" y1="48" x2="250" y2="180" stroke="#7c3aed" stroke-width="2.2"/>
          <line x1="155" y1="48" x2="155" y2="180" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5,4"/>
          <polyline points="155,166 169,166 169,180" fill="none" stroke="#dc2626" stroke-width="1.8"/>
          ${label(72, 188, 'A', '#1e293b', 13)}
          ${label(150, 38, 'B', '#1e293b', 13)}
          ${label(332, 46, 'C', '#1e293b', 13)}
          ${label(262, 188, 'D', '#1e293b', 13)}
          ${label(155, 198, 'H (միջնակետ)', '#dc2626', 11)}
          <g ${auxVis}>
            ${label(106, 112, 'AB=BD=10', '#7c3aed', 11)}
            ${label(172, 125, 'h=6', '#dc2626', 12)}
          </g>
        `);

      case 'fig75':
        return wrap(`
          <polygon points="75,185 135,75 275,75 215,185" fill="rgba(37,99,235,0.13)" stroke="#2563eb" stroke-width="2.5"/>
          <polygon points="135,75 268,38 282,145 150,185" fill="rgba(16,185,129,0.14)" stroke="#059669" stroke-width="2.5"/>
          <polygon points="135,75 275,75 150,185" fill="${showAux ? 'rgba(245,158,11,0.4)' : 'rgba(245,158,11,0.12)'}" stroke="#d97706" stroke-width="2" stroke-dasharray="5,3"/>
          ${label(65, 198, 'A', '#1e293b', 13)}
          ${label(122, 74, 'B', '#1e293b', 13)}
          ${label(288, 76, 'C', '#1e293b', 13)}
          ${label(222, 200, 'D', '#1e293b', 13)}
          ${label(275, 33, 'E', '#047857', 13)}
          ${label(294, 152, 'F', '#047857', 13)}
          ${label(148, 202, 'G', '#d97706', 13)}
          ${pill(188, 112, '△BCG', '#d97706')}
        `);

      case 'parallelogram15':
        return wrap(`
          <polygon points="75,175 130,65 310,65 255,175" fill="rgba(37,99,235,0.1)" stroke="#2563eb" stroke-width="2.6"/>
          <line x1="130" y1="65" x2="255" y2="175" stroke="#dc2626" stroke-width="2.5"/>
          <g ${auxVis}>
            <line x1="130" y1="65" x2="165" y2="175" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="5,3"/>
            <line x1="130" y1="65" x2="130" y2="175" stroke="#059669" stroke-width="2.2" stroke-dasharray="4,3"/>
            ${label(172, 194, 'M (BM=4)', '#d97706', 11)}
            ${label(112, 125, 'h=2', '#059669', 12)}
          </g>
          ${label(64, 185, 'A', '#1e293b', 13)}
          ${label(124, 54, 'B', '#1e293b', 13)}
          ${label(322, 65, 'C', '#1e293b', 13)}
          ${label(268, 185, 'D', '#1e293b', 13)}
          ${label(158, 92, '90°', '#dc2626', 12)}
          ${label(218, 164, '15°', '#dc2626', 12)}
          ${label(165, 208, 'AD = 8 սմ', '#1e40af', 13)}
        `);

      case 'fig76':
        return wrap(`
          <polygon points="110,95 190,42 270,95" fill="rgba(220,38,38,0.2)" stroke="#b91c1c" stroke-width="2.6"/>
          <rect x="110" y="95" width="160" height="100" fill="rgba(220,38,38,0.14)" stroke="#b91c1c" stroke-width="2.6"/>
          <rect x="128" y="132" width="38" height="63" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
          <rect x="174" y="64" width="32" height="28" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
          <rect x="214" y="128" width="38" height="32" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
          ${label(74, 72, '1,5 մ', '#1e293b', 12)}
          ${label(74, 148, '3 մ', '#1e293b', 12)}
          ${label(190, 215, '4 մ', '#1e293b', 13)}
          ${label(325, 118, 'Սալիկ՝', '#475569', 11)}
          ${label(325, 134, '30×50 սմ', '#2563eb', 11)}
          ${label(325, 154, '+10% պաշար', '#d97706', 11)}
        `);

      case 'parallelTriangles':
        return wrap(`
          <line x1="45" y1="55" x2="335" y2="55" stroke="#059669" stroke-width="2" stroke-dasharray="6,4"/>
          <line x1="45" y1="185" x2="335" y2="185" stroke="#059669" stroke-width="2"/>
          <polygon points="115,55 95,185 275,185" fill="rgba(37,99,235,0.15)" stroke="#2563eb" stroke-width="2.5"/>
          <polygon points="245,55 95,185 275,185" fill="rgba(220,38,38,0.13)" stroke="#dc2626" stroke-width="2.5"/>
          <g ${auxVis}>
            <line x1="115" y1="55" x2="115" y2="185" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4,3"/>
            <line x1="245" y1="55" x2="245" y2="185" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4,3"/>
            ${label(103, 124, 'h', '#d97706', 13)}
            ${label(257, 124, 'h', '#d97706', 13)}
          </g>
          ${label(115, 44, 'A', '#2563eb', 13)}
          ${label(245, 44, 'D', '#dc2626', 13)}
          ${label(88, 204, 'B', '#1e293b', 13)}
          ${label(282, 204, 'C', '#1e293b', 13)}
          ${label(318, 44, 'AD ∥ BC', '#047857', 11)}
        `);

      case 'midline':
        return wrap(`
          <polygon points="190,32 75,190 305,190" fill="rgba(37,99,235,0.1)" stroke="#2563eb" stroke-width="2.6"/>
          <polygon points="190,32 132.5,111 247.5,111" fill="rgba(245,158,11,0.32)" stroke="#d97706" stroke-width="2.5"/>
          <g ${auxVis}>
            <line x1="190" y1="190" x2="132.5" y2="111" stroke="#059669" stroke-width="2" stroke-dasharray="4,3"/>
            <line x1="190" y1="190" x2="247.5" y2="111" stroke="#059669" stroke-width="2" stroke-dasharray="4,3"/>
            ${label(190, 92, '1', '#d97706', 13)}
            ${label(135, 168, '2', '#059669', 13)}
            ${label(190, 145, '3', '#059669', 13)}
            ${label(245, 168, '4', '#059669', 13)}
          </g>
          ${label(190, 102, 'միջին գիծ', '#b45309', 11)}
        `);

      case 'flatTriangle':
        return wrap(`
          <polygon points="35,165 190,148 345,165" fill="rgba(220,38,38,0.22)" stroke="#dc2626" stroke-width="2.6"/>
          <line x1="190" y1="148" x2="190" y2="165" stroke="#2563eb" stroke-width="2"/>
          ${label(112, 145, '101 սմ', '#1e293b', 12)}
          ${label(268, 145, '101 սմ', '#1e293b', 12)}
          ${label(190, 188, '201,9999 սմ', '#1e293b', 12)}
          ${pill(190, 82, 'h → շատ փոքր ⇒ S < 1 սմ²', '#dc2626')}
        `);

      case 'viviani':
        return wrap(`
          <polygon points="190,26 85,194 295,194" fill="rgba(16,185,129,0.11)" stroke="#059669" stroke-width="2.6"/>
          <circle cx="176" cy="134" r="5" fill="#dc2626"/>
          <line x1="176" y1="134" x2="176" y2="194" stroke="#dc2626" stroke-width="2.4"/>
          <line x1="176" y1="134" x2="132" y2="118" stroke="#2563eb" stroke-width="2.4"/>
          <line x1="176" y1="134" x2="245" y2="112" stroke="#7c3aed" stroke-width="2.4"/>
          <g ${auxVis}>
            <line x1="176" y1="134" x2="190" y2="26" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4,3"/>
            <line x1="176" y1="134" x2="85" y2="194" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4,3"/>
            <line x1="176" y1="134" x2="295" y2="194" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4,3"/>
          </g>
          ${label(188, 170, 'h₁', '#dc2626', 12)}
          ${label(146, 118, 'h₂', '#2563eb', 12)}
          ${label(218, 116, 'h₃', '#7c3aed', 12)}
          ${label(166, 146, 'P', '#dc2626', 12)}
        `);

      case 'isoscelesBasePoint':
        return wrap(`
          <polygon points="190,32 80,190 300,190" fill="rgba(37,99,235,0.1)" stroke="#2563eb" stroke-width="2.6"/>
          <circle cx="152" cy="190" r="5" fill="#dc2626"/>
          <line x1="152" y1="190" x2="112" y2="144" stroke="#dc2626" stroke-width="2.4"/>
          <line x1="152" y1="190" x2="244" y2="110" stroke="#059669" stroke-width="2.4"/>
          <line x1="152" y1="190" x2="190" y2="32" ${auxStyle}/>
          ${label(190, 22, 'A', '#1e293b', 13)}
          ${label(68, 198, 'B', '#1e293b', 13)}
          ${label(312, 198, 'C', '#1e293b', 13)}
          ${label(152, 210, 'P', '#dc2626', 13)}
          ${label(122, 176, 'h₁', '#dc2626', 12)}
          ${label(212, 152, 'h₂', '#059669', 12)}
        `);

      case 'perpDiagonals':
        return wrap(`
          <polygon points="175,34 310,125 175,198 78,125" fill="rgba(124,58,237,0.12)" stroke="#7c3aed" stroke-width="2.6"/>
          <line x1="175" y1="34" x2="175" y2="198" stroke="#dc2626" stroke-width="2.4"/>
          <line x1="78" y1="125" x2="310" y2="125" stroke="#2563eb" stroke-width="2.4"/>
          <polyline points="175,111 189,111 189,125" fill="none" stroke="#1e293b" stroke-width="2"/>
          ${label(175, 24, 'B', '#1e293b', 13)}
          ${label(322, 129, 'C', '#1e293b', 13)}
          ${label(175, 216, 'D', '#1e293b', 13)}
          ${label(66, 129, 'A', '#1e293b', 13)}
          ${label(164, 141, 'O', '#1e293b', 12)}
        `);

      case 'triangleBMKN':
        return wrap(`
          <polygon points="180,28 70,192 315,192" fill="rgba(37,99,235,0.08)" stroke="#2563eb" stroke-width="2.6"/>
          <line x1="70" y1="192" x2="258" y2="124" stroke="#7c3aed" stroke-width="2.2"/>
          <line x1="315" y1="192" x2="128" y2="106" stroke="#7c3aed" stroke-width="2.2"/>
          <line x1="180" y1="28" x2="205" y2="143" ${auxStyle}/>
          ${label(180, 20, 'B', '#1e293b', 13)}
          ${label(58, 198, 'A', '#1e293b', 13)}
          ${label(327, 198, 'C', '#1e293b', 13)}
          ${label(114, 104, 'M', '#1e293b', 12)}
          ${label(272, 122, 'N', '#1e293b', 12)}
          ${label(208, 158, 'K', '#dc2626', 12)}
          ${label(138, 152, '15', '#dc2626', 13)}
          ${label(195, 180, '20', '#2563eb', 13)}
          ${label(256, 158, '8', '#059669', 13)}
          ${pill(184, 96, showAux ? 'x + y = ?' : '?', '#d97706')}
        `);

      case 'rhombusHeightDiag':
        return wrap(`
          <polygon points="128,45 305,45 252,182 75,182" fill="rgba(124,58,237,0.1)" stroke="#7c3aed" stroke-width="2.6"/>
          <line x1="128" y1="45" x2="128" y2="182" stroke="#dc2626" stroke-width="2.4"/>
          <line x1="128" y1="45" x2="252" y2="182" stroke="#2563eb" stroke-width="2.4"/>
          <polyline points="128,168 142,168 142,182" fill="none" stroke="#dc2626" stroke-width="2"/>
          ${label(108, 122, '12', '#dc2626', 13)}
          ${label(206, 112, '13', '#2563eb', 13)}
          ${label(218, 35, 'a', '#7c3aed', 13)}
          <g ${auxVis}>
            ${label(190, 200, 'HD = 5', '#059669', 12)}
            ${label(100, 200, 'a−5', '#d97706', 12)}
          </g>
        `);

      case 'rhombusMidpoints':
        return wrap(`
          <polygon points="190,30 315,115 190,200 65,115" fill="rgba(124,58,237,0.1)" stroke="#7c3aed" stroke-width="2.6"/>
          <polygon points="65,115 252.5,72.5 252.5,157.5" fill="rgba(245,158,11,0.38)" stroke="#d97706" stroke-width="2.5"/>
          <circle cx="252.5" cy="72.5" r="4.5" fill="#dc2626"/>
          <circle cx="252.5" cy="157.5" r="4.5" fill="#dc2626"/>
          ${label(190, 120, '3/8 S', '#b45309', 13)}
          ${pill(190, 214, 'd₁ = 6, d₂ = 8 ⇒ S = 24', '#7c3aed')}
        `);

      case 'trapezoidShift':
        return wrap(`
          <polygon points="105,55 178,55 268,180 60,180" fill="rgba(37,99,235,0.12)" stroke="#2563eb" stroke-width="2.6"/>
          <line x1="60" y1="180" x2="178" y2="55" stroke="#059669" stroke-width="2.3"/>
          <line x1="105" y1="55" x2="268" y2="180" stroke="#7c3aed" stroke-width="2.3"/>
          <g ${auxVis}>
            <line x1="178" y1="55" x2="340" y2="180" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="6,4"/>
            <line x1="268" y1="180" x2="340" y2="180" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="6,4"/>
            ${label(346, 195, 'E', '#d97706', 13)}
            ${label(275, 108, 'CE=24', '#d97706', 12)}
            ${label(304, 198, '8', '#d97706', 12)}
          </g>
          ${label(142, 44, 'BC = ' + d.bc, '#1e40af', 12)}
          ${label(164, 200, 'AD = ' + d.ad, '#1e40af', 12)}
          ${label(98, 122, '10', '#047857', 12)}
          ${label(208, 122, '24', '#7c3aed', 12)}
        `);

      case 'trapezoidPerpH':
        return wrap(`
          <polygon points="120,58 215,58 275,180 60,180" fill="rgba(16,185,129,0.12)" stroke="#059669" stroke-width="2.6"/>
          <line x1="60" y1="180" x2="215" y2="58" stroke="#dc2626" stroke-width="2.3"/>
          <line x1="120" y1="58" x2="275" y2="180" stroke="#2563eb" stroke-width="2.3"/>
          <line x1="215" y1="58" x2="215" y2="180" stroke="#475569" stroke-width="2" stroke-dasharray="4,3"/>
          <g ${auxVis}>
            <line x1="215" y1="58" x2="355" y2="180" stroke="#f59e0b" stroke-width="2.4" stroke-dasharray="6,4"/>
            <line x1="275" y1="180" x2="355" y2="180" stroke="#f59e0b" stroke-width="2.4" stroke-dasharray="6,4"/>
            ${label(292, 106, '90° ⇒ AE=2h', '#d97706', 12)}
          </g>
          ${label(168, 96, '90°', '#dc2626', 12)}
          ${label(228, 130, 'h', '#334155', 13)}
        `);

      case 'isoscelesBisector':
        return wrap(`
          <polygon points="190,26 115,192 265,192" fill="rgba(37,99,235,0.1)" stroke="#2563eb" stroke-width="2.6"/>
          <line x1="115" y1="192" x2="242" y2="140" stroke="#dc2626" stroke-width="2.4"/>
          <line x1="190" y1="26" x2="190" y2="192" ${auxStyle}/>
          ${label(190, 210, '6 սմ', '#1e40af', 13)}
          ${label(134, 108, 'x', '#1e40af', 13)}
          ${label(232, 82, 'x − 4', '#7c3aed', 12)}
          ${label(270, 170, '4 սմ', '#dc2626', 12)}
          ${label(172, 152, 'կիսորդ', '#dc2626', 11)}
        `);

      case 'fig77':
        return wrap(`
          <polygon points="95,48 315,48 265,182 45,182" fill="#15803d" opacity="0.78" stroke="#14532d" stroke-width="2.6"/>
          <polygon points="205,78 258,78 244,116 191,116" fill="#f8fafc" stroke="#14532d" stroke-width="2.2"/>
          <circle cx="180" cy="115" r="4.5" fill="#fbbf24"/>
          <circle cx="224.5" cy="97" r="4.5" fill="#fbbf24"/>
          ${showAux ? '<line x1="65" y1="162" x2="310" y2="62" stroke="#f59e0b" stroke-width="3"/>' : ''}
          ${label(172, 134, 'O₁', '#fef08a', 12)}
          ${label(224, 102, 'O₂', '#b45309', 11)}
        `);

      case 'fig78':
        return wrap(`
          <line x1="40" y1="192" x2="340" y2="192" stroke="#334155" stroke-width="3"/>
          <polygon points="90,82 65,184 115,184" fill="#15803d"/>
          <rect x="85" y="184" width="10" height="8" fill="#78350f"/>
          <polygon points="285,38 255,184 315,184" fill="#166534"/>
          <rect x="280" y="184" width="10" height="8" fill="#78350f"/>
          <line x1="90" y1="82" x2="207" y2="192" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5,4"/>
          <line x1="285" y1="38" x2="207" y2="192" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5,4"/>
          <circle cx="207" cy="192" r="5.5" fill="#f59e0b"/>
          <text x="82" y="76" font-size="16">🐦</text>
          <text x="277" y="34" font-size="16">🐦</text>
          ${label(52, 136, '4 մ', '#15803d', 13)}
          ${label(330, 118, '6 մ', '#166534', 13)}
          ${label(90, 212, 'A', '#1e293b', 13)}
          ${label(285, 212, 'B', '#1e293b', 13)}
          ${label(150, 212, 'x = ?', '#d97706', 13)}
          ${label(248, 212, '10 − x', '#475569', 12)}
        `);

      case 'prob260':
        return wrap(`
          <polygon points="75,180 165,68 315,180" fill="rgba(37,99,235,0.1)" stroke="#2563eb" stroke-width="2.6"/>
          <line x1="165" y1="68" x2="165" y2="180" stroke="#dc2626" stroke-width="2.4"/>
          <polyline points="165,166 179,166 179,180" fill="none" stroke="#dc2626" stroke-width="1.8"/>
          ${label(64, 188, 'A', '#1e293b', 13)}
          ${label(165, 56, 'B (?)', '#dc2626', 13)}
          ${label(326, 188, 'C', '#1e293b', 13)}
          ${label(165, 200, 'M', '#1e293b', 13)}
          ${label(106, 118, '√2', '#1e40af', 13)}
          ${label(256, 115, '2', '#1e40af', 13)}
          ${label(120, 198, '1', '#047857', 12)}
          ${label(180, 132, '1', '#dc2626', 12)}
          <g ${auxVis}>
            ${label(144, 102, '45°', '#d97706', 12)}
            ${label(190, 104, '60°', '#059669', 12)}
          </g>
        `);

      case 'fig79':
        return wrap(`
          <rect x="65" y="72" width="250" height="128" fill="rgba(14,165,233,0.22)" stroke="#0284c7" stroke-width="2.2"/>
          <line x1="145" y1="30" x2="145" y2="200" stroke="#78350f" stroke-width="4"/>
          <line x1="145" y1="200" x2="265" y2="72" stroke="#15803d" stroke-width="3.2"/>
          <line x1="145" y1="72" x2="265" y2="72" stroke="#dc2626" stroke-width="2.6"/>
          <polyline points="145,86 159,86 159,72" fill="none" stroke="#dc2626" stroke-width="2"/>
          ${label(122, 54, '1 մ', '#78350f', 13)}
          ${label(205, 62, '2 մ', '#dc2626', 13)}
          ${label(124, 140, 'x', '#0369a1', 14)}
          ${label(232, 148, 'x + 1', '#15803d', 13)}
        `);

      case 'bisectorBuild':
        return wrap(`
          <polygon points="150,35 70,188 310,188" fill="rgba(37,99,235,0.1)" stroke="#2563eb" stroke-width="2.6"/>
          <line x1="150" y1="35" x2="178" y2="188" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5,4"/>
          ${label(150, 24, 'B', '#1e293b', 13)}
          ${label(58, 196, 'A', '#1e293b', 13)}
          ${label(322, 196, 'C', '#1e293b', 13)}
          ${label(178, 208, 'D', '#dc2626', 13)}
          ${label(98, 108, 'a', '#1e40af', 13)}
          ${label(245, 108, 'b', '#1e40af', 13)}
        `);

      case 'spiralBuild':
        return wrap(`
          <polygon points="105,185 185,185 185,105" fill="rgba(37,99,235,0.16)" stroke="#2563eb" stroke-width="2.6"/>
          <polygon points="105,185 185,105 128,48" fill="rgba(16,185,129,0.18)" stroke="#059669" stroke-width="2.6"/>
          ${label(145, 204, 'a', '#1e40af', 13)}
          ${label(200, 148, 'a', '#1e40af', 13)}
          ${label(152, 140, '√2·a', '#dc2626', 12)}
          ${label(166, 68, 'a', '#047857', 13)}
          ${label(98, 114, '√3·a', '#7c3aed', 13)}
        `);

      default:
        return '';
    }
  }

  return { render };
})();
