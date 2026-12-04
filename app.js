/* ============================================================
   SOA Exam SRM — App Logic
   ============================================================ */

// State
let currentPage = 'home';
let currentChapter = null;
let graphScale = 1;
let graphPanX = 0;
let graphPanY = 0;
let isDragging = false;
let dragStartX = 0;
let dragStartY = 0;

// ============================================================
// Init
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  updateStats();
  buildChapterNav();
  buildErrataList();
  setupNavigation();
  setupSidebarToggle();
  setupGraph();
  // Initial render from hash
  handleHashChange();
  window.addEventListener('hashchange', handleHashChange);
});

function updateStats() {
  const statChapters = document.getElementById('statChapters');
  const statModules = document.getElementById('statModules');
  const heroChapters = document.getElementById('heroChapters');
  const heroModules = document.getElementById('heroModules');
  if (statChapters) statChapters.textContent = String(CHAPTERS.length);
  if (statModules) statModules.textContent = String(MODULES.length);
  if (heroChapters) heroChapters.textContent = `${CHAPTERS.length} 章`;
  if (heroModules) heroModules.textContent = `${MODULES.length} 大模块`;
}

// ============================================================
// Build sidebar chapter nav
// ============================================================
function buildChapterNav() {
  const list = document.getElementById('chapter-nav-list');
  CHAPTERS.forEach(ch => {
    const item = document.createElement('a');
    item.className = 'chapter-nav-item';
    item.dataset.chapter = ch.id;
    item.href = `#chapter/${ch.id}`;
    item.innerHTML = `<span class="ch-num">${pad2(ch.id)}</span><span>${ch.title}</span>`;
    item.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(`#chapter/${ch.id}`);
    });
    list.appendChild(item);
  });
}

// ============================================================
// Build errata list
// ============================================================
function buildErrataList() {
  const list = document.getElementById('errataList');
  ERRATA.forEach(item => {
    const div = document.createElement('div');
    div.className = 'errata-item';
    div.innerHTML = `
      <div class="errata-header">
        <span class="errata-ch">${item.ch}</span>
        <span class="errata-title">${item.title}</span>
      </div>
      <div class="errata-body">
        <div class="from">
          <span class="label">原表述</span>
          <span class="from-text">${item.from}</span>
        </div>
        <div class="to">
          <span class="label">修正为</span>
          <span class="to-text">${item.to}</span>
        </div>
      </div>
    `;
    list.appendChild(div);
  });
}

// ============================================================
// Navigation
// ============================================================
function setupNavigation() {
  // Top-level nav links
  document.querySelectorAll('.nav-link[data-page]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = link.dataset.page;
      navigateTo(`#${page}`);
    });
  });

  // Module cards on home
  document.querySelectorAll('.module-card').forEach(card => {
    card.addEventListener('click', () => {
      const mod = MODULES.find(m => m.id === card.dataset.module);
      if (mod && mod.chapters.length > 0) {
        navigateTo(`#chapter/${mod.chapters[0]}`);
      }
    });
  });

  // Prev/Next chapter (use array index since chapter IDs may not be contiguous)
  document.getElementById('prevChapter').addEventListener('click', () => {
    const idx = CHAPTERS.findIndex(c => c.id === currentChapter);
    if (idx > 0) {
      navigateTo(`#chapter/${CHAPTERS[idx - 1].id}`);
    }
  });
  document.getElementById('nextChapter').addEventListener('click', () => {
    const idx = CHAPTERS.findIndex(c => c.id === currentChapter);
    if (idx !== -1 && idx < CHAPTERS.length - 1) {
      navigateTo(`#chapter/${CHAPTERS[idx + 1].id}`);
    }
  });
}

function navigateTo(hash) {
  if (window.location.hash === hash) {
    handleHashChange();
  } else {
    window.location.hash = hash;
  }
  // Close sidebar on mobile
  document.getElementById('sidebar').classList.remove('open');
}

function handleHashChange() {
  const hash = window.location.hash || '#home';

  if (hash.startsWith('#chapter/')) {
    const chId = parseInt(hash.split('/')[1], 10);
    showChapter(chId);
  } else if (hash === '#graph') {
    showPage('graph');
  } else if (hash === '#errata') {
    showPage('errata');
  } else {
    showPage('home');
  }
}

function showPage(page) {
  currentPage = page;
  currentChapter = null;

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(`page-${page}`);
  if (target) target.classList.add('active');

  // Update nav active state
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  document.querySelectorAll('.chapter-nav-item').forEach(l => l.classList.remove('active'));
  const link = document.querySelector(`.nav-link[data-page="${page}"]`);
  if (link) link.classList.add('active');

  // Render math on newly visible page
  renderMathInView(target);

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showChapter(chId) {
  const ch = CHAPTERS.find(c => c.id === chId);
  if (!ch) {
    showPage('home');
    return;
  }
  currentPage = 'chapter';
  currentChapter = chId;

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-chapter').classList.add('active');

  // Update nav
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  document.querySelectorAll('.chapter-nav-item').forEach(l => l.classList.remove('active'));
  const chItem = document.querySelector(`.chapter-nav-item[data-chapter="${chId}"]`);
  if (chItem) {
    chItem.classList.add('active');
    chItem.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  // Populate header
  const mod = MODULES.find(m => m.chapters.includes(chId));
  document.getElementById('chapterEyebrow').textContent =
    `Chapter ${pad2(ch.id)} · ${mod ? mod.name : ''}`;
  document.getElementById('chapterTitle').textContent = ch.title;
  document.getElementById('chapterSub').textContent = ch.subtitle;

  // Build content
  const content = document.getElementById('chapterContent');
  const sectionsHtml = ch.sections.map(s => `
    <section>
      <h2>${s.heading}</h2>
      ${s.content}
    </section>
  `).join('');
  const questions = getChapterQuestions(chId);
  content.innerHTML = sectionsHtml + buildChapterQuizHtml(chId, questions);
  setupChapterQuizHandlers(chId, questions);

  // Update prev/next (use array index since chapter IDs may not be contiguous)
  const prevBtn = document.getElementById('prevChapter');
  const nextBtn = document.getElementById('nextChapter');
  const chIdx = CHAPTERS.findIndex(c => c.id === chId);
  const prevCh = chIdx > 0 ? CHAPTERS[chIdx - 1] : null;
  const nextCh = chIdx < CHAPTERS.length - 1 ? CHAPTERS[chIdx + 1] : null;

  if (prevCh) {
    prevBtn.disabled = false;
    document.getElementById('prevChapterName').textContent = `Ch ${prevCh.id}: ${prevCh.title}`;
  } else {
    prevBtn.disabled = true;
    document.getElementById('prevChapterName').textContent = '—';
  }
  if (nextCh) {
    nextBtn.disabled = false;
    document.getElementById('nextChapterName').textContent = `Ch ${nextCh.id}: ${nextCh.title}`;
  } else {
    nextBtn.disabled = true;
    document.getElementById('nextChapterName').textContent = '—';
  }

  // Render math
  renderMathInView(document.getElementById('page-chapter'));

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================================
// KaTeX rendering
// ============================================================
function renderMathInView(rootEl) {
  const target = rootEl || document.body;
  if (typeof renderMathInElement !== 'undefined' && target) {
    renderMathInElement(target, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false,
      strict: false,
      trust: true
    });
  }
}

// ============================================================
// Sidebar toggle (mobile)
// ============================================================
function setupSidebarToggle() {
  const btn = document.getElementById('sidebarToggle');
  const sidebar = document.getElementById('sidebar');
  btn.addEventListener('click', () => {
    sidebar.classList.toggle('open');
  });

  // Close sidebar when clicking outside on mobile
  document.getElementById('main').addEventListener('click', () => {
    if (window.innerWidth <= 900) {
      sidebar.classList.remove('open');
    }
  });
}

// ============================================================
// Knowledge Graph
// ============================================================
function setupGraph() {
  const svg = document.getElementById('graphSvg');
  const container = document.getElementById('graphContainer');

  // Render graph
  drawGraph();

  // Zoom controls
  document.getElementById('zoomIn').addEventListener('click', () => {
    graphScale = Math.min(graphScale * 1.2, 3);
    updateGraphTransform();
  });
  document.getElementById('zoomOut').addEventListener('click', () => {
    graphScale = Math.max(graphScale / 1.2, 0.4);
    updateGraphTransform();
  });
  document.getElementById('zoomReset').addEventListener('click', () => {
    graphScale = 1;
    graphPanX = 0;
    graphPanY = 0;
    updateGraphTransform();
  });

  // Helper to convert client pixel delta to SVG viewBox units
  function clientToSvgScale() {
    const rect = svg.getBoundingClientRect();
    const vb = svg.viewBox.baseVal;
    if (!rect.width || !rect.height || !vb.width || !vb.height) return { sx: 1, sy: 1 };
    return { sx: vb.width / rect.width, sy: vb.height / rect.height };
  }

  // Pan
  let lastClientX = 0;
  let lastClientY = 0;
  svg.addEventListener('mousedown', (e) => {
    if (e.target.closest('.graph-node')) return;
    isDragging = true;
    lastClientX = e.clientX;
    lastClientY = e.clientY;
    svg.style.cursor = 'grabbing';
  });
  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const { sx, sy } = clientToSvgScale();
    graphPanX += (e.clientX - lastClientX) * sx;
    graphPanY += (e.clientY - lastClientY) * sy;
    lastClientX = e.clientX;
    lastClientY = e.clientY;
    updateGraphTransform();
  });
  window.addEventListener('mouseup', () => {
    if (!isDragging) return;
    isDragging = false;
    svg.style.cursor = 'grab';
  });

  // Touch support
  let isTouchDragging = false;
  let touchLastX = 0;
  let touchLastY = 0;
  svg.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1 && !e.target.closest('.graph-node')) {
      isTouchDragging = true;
      touchLastX = e.touches[0].clientX;
      touchLastY = e.touches[0].clientY;
    } else {
      isTouchDragging = false;
    }
  }, { passive: true });
  svg.addEventListener('touchmove', (e) => {
    if (!isTouchDragging || e.touches.length !== 1) return;
    const { sx, sy } = clientToSvgScale();
    graphPanX += (e.touches[0].clientX - touchLastX) * sx;
    graphPanY += (e.touches[0].clientY - touchLastY) * sy;
    touchLastX = e.touches[0].clientX;
    touchLastY = e.touches[0].clientY;
    updateGraphTransform();
  }, { passive: true });
  svg.addEventListener('touchend', () => {
    isTouchDragging = false;
  });

  // Wheel zoom
  svg.addEventListener('wheel', (e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    graphScale = Math.max(0.4, Math.min(3, graphScale * delta));
    updateGraphTransform();
  }, { passive: false });
}

function updateGraphTransform() {
  const svg = document.getElementById('graphSvg');
  const g = svg.querySelector('.graph-root');
  if (g) {
    g.setAttribute('transform', `translate(${graphPanX}, ${graphPanY}) scale(${graphScale})`);
  }
}

function drawGraph() {
  const svg = document.getElementById('graphSvg');
  const NS = 'http://www.w3.org/2000/svg';

  const root = document.createElementNS(NS, 'g');
  root.setAttribute('class', 'graph-root');
  svg.appendChild(root);

  // Layout: 9 modules in 3 rows of 3 (GLM taller to fit 4 chapters without overlap)
  const moduleLayout = [
    { id: 'foundation',   x: 40,  y: 30,  w: 300, h: 215 },
    { id: 'inference',    x: 380, y: 30,  w: 300, h: 215 },
    { id: 'diagnosis',    x: 720, y: 30,  w: 300, h: 215 },
    { id: 'selection',    x: 40,  y: 275, w: 300, h: 215 },
    { id: 'prediction',   x: 380, y: 275, w: 300, h: 215 },
    { id: 'glm',          x: 720, y: 275, w: 300, h: 320 },
    { id: 'trees',        x: 40,  y: 625, w: 300, h: 215 },
    { id: 'unsupervised', x: 380, y: 625, w: 300, h: 215 },
    { id: 'timeseries',   x: 720, y: 625, w: 300, h: 215 },
  ];

  // Draw module groups
  moduleLayout.forEach(ml => {
    const mod = MODULES.find(m => m.id === ml.id);
    if (!mod) return;
    const group = document.createElementNS(NS, 'g');
    group.setAttribute('class', 'module-group');

    // Background rectangle
    const rect = document.createElementNS(NS, 'rect');
    rect.setAttribute('class', 'group-bg');
    rect.setAttribute('x', ml.x);
    rect.setAttribute('y', ml.y);
    rect.setAttribute('width', ml.w);
    rect.setAttribute('height', ml.h);
    rect.setAttribute('rx', 8);
    group.appendChild(rect);

    // Module label
    const label = document.createElementNS(NS, 'text');
    label.setAttribute('x', ml.x + 16);
    label.setAttribute('y', ml.y + 24);
    label.setAttribute('class', 'module-label');
    label.setAttribute('font-family', 'var(--font-sans)');
    label.setAttribute('font-size', '12');
    label.setAttribute('font-weight', '700');
    label.setAttribute('fill', 'var(--c-ink-mute)');
    label.setAttribute('letter-spacing', '1.5');
    label.textContent = mod.name.toUpperCase();
    group.appendChild(label);

    // Chapter nodes inside module
    const chCount = mod.chapters.length;
    const nodeW = 260;
    const nodeH = chCount > 2 ? 54 : 62;
    const gap = chCount > 2 ? 12 : 16;
    const headerH = 44;
    const totalH = chCount * nodeH + (chCount - 1) * gap;
    const startY = ml.y + headerH + (ml.h - headerH - totalH) / 2;
    const startX = ml.x + (ml.w - nodeW) / 2;

    mod.chapters.forEach((chId, idx) => {
      const ch = CHAPTERS.find(c => c.id === chId);
      if (!ch) return;
      const nx = startX;
      const ny = startY + idx * (nodeH + gap);
      const nodeColor = getModuleColor(mod.id);

      const node = createChapterNode(ch, nx, ny, nodeW, nodeH, nodeColor);
      group.appendChild(node);

      // Store position for link drawing
      ch._graphX = nx + nodeW / 2;
      ch._graphY = ny + nodeH / 2;
      ch._nodeW = nodeW;
      ch._nodeH = nodeH;
    });

    root.appendChild(group);
  });

  // Draw connecting lines between chapters (logical flow)
  // We draw lines behind nodes
  const connections = [
    [1, 3],   // Ch1 → Ch3 (基础 → 推断)
    [2, 3],   // Ch2 → Ch3
    [3, 4],   // Ch3 → Ch4
    [3, 5],   // Ch3 → Ch5 (推断 → 诊断)
    [4, 5],   // Ch4 → Ch5
    [5, 6],   // Ch5 → Ch6
    [5, 7],   // Ch5 → Ch7 (诊断 → 选择)
    [6, 7],   // Ch6 → Ch7
    [7, 8],   // Ch7 → Ch8
    [7, 9],   // Ch7 → Ch9 (选择 → 预测)
    [8, 9],   // Ch8 → Ch9
    [9, 10],  // Ch9 → Ch10
    [4, 11],  // Ch4 → Ch11 (推断 → GLM)
    [10, 11], // Ch10 → Ch11
    [11, 12], // Ch11 → Ch12
    [11, 13], // Ch11 → Ch13
    [12, 14], // Ch12 → Ch14
    [13, 14], // Ch13 → Ch14
    [8, 16],  // Ch8 → Ch16 (收缩/降维 → 树方法)
    [6, 16],  // Ch6 → Ch16 (重抽样 → Bagging/RF 集成)
    [10, 16], // Ch10 → Ch16 (结果解读 → 决策树解读)
    [8, 17],  // Ch8 → Ch17 (降维方法 → PCA)
    [17, 18], // Ch17 → Ch18 (PCA → 聚类)
    [19, 20], // Ch19 → Ch20 (时间序列基础 → AR模型)
  ];

  const linksGroup = document.createElementNS(NS, 'g');
  linksGroup.setAttribute('class', 'graph-links');
  // Insert at beginning so links are behind nodes
  root.insertBefore(linksGroup, root.firstChild);

  connections.forEach(([fromId, toId]) => {
    const fromCh = CHAPTERS.find(c => c.id === fromId);
    const toCh = CHAPTERS.find(c => c.id === toId);
    if (!fromCh || !toCh) return;

    const path = document.createElementNS(NS, 'path');
    const sameCol = Math.abs(fromCh._graphX - toCh._graphX) < 10;
    const sameRowBand = Math.abs(fromCh._graphY - toCh._graphY) < 180 && toCh._graphX > fromCh._graphX + 150;
    let d;

    if (sameCol) {
      const dy = toCh._graphY - fromCh._graphY;
      if (dy > 0 && dy < 90) {
        // Adjacent vertical neighbor in same column
        const x1 = fromCh._graphX;
        const y1 = fromCh._graphY + fromCh._nodeH / 2;
        const x2 = toCh._graphX;
        const y2 = toCh._graphY - toCh._nodeH / 2;
        d = `M ${x1} ${y1} L ${x2} ${y2}`;
      } else {
        // Skip connection in same column — route neatly around the side (alternate left/right by parity)
        const dir = fromId % 2 === 1 ? 1 : -1;
        const x1 = fromCh._graphX + dir * (fromCh._nodeW / 2);
        const y1 = fromCh._graphY;
        const x2 = toCh._graphX + dir * (toCh._nodeW / 2);
        const y2 = toCh._graphY;
        const offset = dir * 24;
        d = `M ${x1} ${y1} C ${x1 + offset} ${y1}, ${x2 + offset} ${y2}, ${x2} ${y2}`;
      }
    } else if (sameRowBand) {
      // Horizontal connection between adjacent module columns
      const x1 = fromCh._graphX + fromCh._nodeW / 2;
      const y1 = fromCh._graphY;
      const x2 = toCh._graphX - toCh._nodeW / 2;
      const y2 = toCh._graphY;
      const midX = (x1 + x2) / 2;
      d = `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
    } else {
      // Cross-row connection
      const x1 = fromCh._graphX;
      const y1 = fromCh._graphY + fromCh._nodeH / 2;
      const x2 = toCh._graphX;
      const y2 = toCh._graphY - toCh._nodeH / 2;
      const midY = (y1 + y2) / 2;
      d = `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
    }

    path.setAttribute('d', d);
    path.setAttribute('class', 'graph-link');
    path.setAttribute('marker-end', 'url(#arrowhead)');
    linksGroup.appendChild(path);
  });

  // Arrow marker
  const defs = document.createElementNS(NS, 'defs');
  defs.innerHTML = `
    <marker id="arrowhead" markerWidth="10" markerHeight="7"
      refX="9" refY="3.5" orient="auto">
      <polygon points="0 0, 10 3.5, 0 7" fill="var(--c-line)"/>
    </marker>
  `;
  svg.insertBefore(defs, svg.firstChild);
}

function createChapterNode(ch, x, y, w, h, color) {
  const NS = 'http://www.w3.org/2000/svg';
  const g = document.createElementNS(NS, 'g');
  g.setAttribute('class', 'graph-node');
  g.setAttribute('transform', `translate(${x}, ${y})`);

  // Card background
  const rect = document.createElementNS(NS, 'rect');
  rect.setAttribute('width', w);
  rect.setAttribute('height', h);
  rect.setAttribute('rx', 6);
  rect.setAttribute('fill', 'var(--c-paper)');
  rect.setAttribute('stroke', color);
  rect.setAttribute('stroke-width', '2');
  g.appendChild(rect);

  // Left accent bar
  const accent = document.createElementNS(NS, 'rect');
  accent.setAttribute('width', '4');
  accent.setAttribute('height', h);
  accent.setAttribute('rx', '2');
  accent.setAttribute('fill', color);
  g.appendChild(accent);

  // Chapter number
  const numText = document.createElementNS(NS, 'text');
  numText.setAttribute('x', 16);
  numText.setAttribute('y', Math.round(h * 0.36));
  numText.setAttribute('class', 'node-num');
  numText.setAttribute('font-family', 'var(--font-sans)');
  numText.setAttribute('font-size', '10');
  numText.setAttribute('font-weight', '700');
  numText.setAttribute('fill', color);
  numText.setAttribute('letter-spacing', '1');
  numText.textContent = `CH ${pad2(ch.id)}`;
  g.appendChild(numText);

  // Chapter title
  const title = document.createElementNS(NS, 'text');
  title.setAttribute('x', 16);
  title.setAttribute('y', Math.round(h * 0.68));
  title.setAttribute('class', 'node-title');
  title.setAttribute('font-family', 'var(--font-serif)');
  title.setAttribute('font-size', '14');
  title.setAttribute('font-weight', '700');
  title.setAttribute('fill', 'var(--c-ink)');
  title.textContent = ch.title;
  g.appendChild(title);

  // Click handler
  g.style.cursor = 'pointer';
  g.addEventListener('click', (e) => {
    e.stopPropagation();
    navigateTo(`#chapter/${ch.id}`);
  });

  // Hover cursor
  g.addEventListener('mouseenter', () => {
    g.style.filter = 'drop-shadow(0 3px 8px rgba(0,0,0,0.12))';
  });
  g.addEventListener('mouseleave', () => {
    g.style.filter = '';
  });

  return g;
}

function getModuleColor(moduleId) {
  const map = {
    foundation: '#5a6c7d',
    inference: '#6b7f5e',
    diagnosis: '#9b7b4e',
    selection: '#8b5a5a',
    prediction: '#4e7a7a',
    glm: '#5c6b8a',
    trees: '#7a5a4e',
    unsupervised: '#6b5a8a',
    timeseries: '#5a7a6b'
  };
  return map[moduleId] || '#666';
}

// ============================================================
// Chapter Q&A (Review & Application)
// ============================================================
const QA_STORAGE_KEY = 'srm_qa_mastered_v1';

function getChapterQuestions(chId) {
  if (typeof CHAPTER_QUESTIONS !== 'undefined' && Array.isArray(CHAPTER_QUESTIONS[chId])) {
    return CHAPTER_QUESTIONS[chId];
  }
  const ch = CHAPTERS.find(c => c.id === chId);
  return (ch && Array.isArray(ch.questions)) ? ch.questions : [];
}

function loadMasteredMap() {
  try {
    const raw = localStorage.getItem(QA_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function saveMasteredMap(map) {
  try {
    localStorage.setItem(QA_STORAGE_KEY, JSON.stringify(map));
  } catch (e) {
    // Ignore storage errors in restricted environments
  }
}

function buildChapterQuizHtml(chId, questions) {
  if (!questions || questions.length === 0) return '';
  const masteredMap = loadMasteredMap();
  const masteredCount = questions.filter((_, idx) => Boolean(masteredMap[`${chId}-${idx}`])).length;

  const itemsHtml = questions.map((q, idx) => {
    const key = `${chId}-${idx}`;
    const isMastered = Boolean(masteredMap[key]);
    const diffClass = q.difficulty === '挑战' ? 'diff-high' : 'diff-mid';
    const diffLabel = q.difficulty || '进阶';
    const typeLabel = q.type || '综合理解';
    const hintBtnHtml = q.hint
      ? `<button type="button" class="qa-hint-btn" aria-expanded="false" data-qa-hint="${idx}">思路提示</button>`
      : '';
    const hintPanelHtml = q.hint
      ? `<div class="qa-hint" id="qa-hint-${chId}-${idx}" hidden><strong>提示：</strong>${q.hint}</div>`
      : '';

    return `
      <div class="qa-item${isMastered ? ' is-mastered' : ''}" data-qa-idx="${idx}">
        <div class="qa-item-head">
          <div class="qa-badges">
            <span class="qa-num">Q${pad2(idx + 1)}</span>
            <span class="qa-type">${typeLabel}</span>
            <span class="qa-diff ${diffClass}">${diffLabel}</span>
          </div>
          <button type="button" class="qa-master-btn" data-qa-master="${idx}" aria-pressed="${isMastered}">
            ${isMastered ? '✓ 已掌握' : '标记已掌握'}
          </button>
        </div>
        <div class="qa-question">${q.question}</div>
        <div class="qa-actions">
          <button type="button" class="qa-toggle-btn" aria-expanded="false" data-qa-toggle="${idx}">查看参考解析</button>
          ${hintBtnHtml}
        </div>
        ${hintPanelHtml}
        <div class="qa-answer" id="qa-answer-${chId}-${idx}" hidden>
          <div class="qa-answer-label">参考解析</div>
          ${q.answer}
        </div>
      </div>
    `;
  }).join('');

  return `
    <section class="chapter-qa" id="chapterQa">
      <div class="qa-header">
        <div class="qa-header-text">
          <h2>章节问答题 · 温习与应用</h2>
          <p class="qa-subtitle">共 ${questions.length} 题 · 建议先独立推导与作答，再展开参考解析核对思路</p>
        </div>
        <div class="qa-controls">
          <span class="qa-progress" id="qaProgress">已掌握 ${masteredCount} / ${questions.length}</span>
          <button type="button" class="qa-ctrl-btn" id="qaExpandAll">展开全部</button>
          <button type="button" class="qa-ctrl-btn" id="qaCollapseAll">收起全部</button>
        </div>
      </div>
      <div class="qa-list">
        ${itemsHtml}
      </div>
    </section>
  `;
}

function setupChapterQuizHandlers(chId, questions) {
  const container = document.getElementById('chapterQa');
  if (!container) return;

  const progressEl = document.getElementById('qaProgress');
  const updateProgress = () => {
    const masteredMap = loadMasteredMap();
    const count = questions.filter((_, idx) => Boolean(masteredMap[`${chId}-${idx}`])).length;
    if (progressEl) {
      progressEl.textContent = `已掌握 ${count} / ${questions.length}`;
    }
  };

  container.querySelectorAll('[data-qa-toggle]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = btn.dataset.qaToggle;
      const ans = document.getElementById(`qa-answer-${chId}-${idx}`);
      if (!ans) return;
      const open = ans.hasAttribute('hidden');
      if (open) {
        ans.removeAttribute('hidden');
        btn.setAttribute('aria-expanded', 'true');
        btn.textContent = '收起参考解析';
      } else {
        ans.setAttribute('hidden', '');
        btn.setAttribute('aria-expanded', 'false');
        btn.textContent = '查看参考解析';
      }
    });
  });

  container.querySelectorAll('[data-qa-hint]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = btn.dataset.qaHint;
      const hint = document.getElementById(`qa-hint-${chId}-${idx}`);
      if (!hint) return;
      const open = hint.hasAttribute('hidden');
      if (open) {
        hint.removeAttribute('hidden');
        btn.setAttribute('aria-expanded', 'true');
        btn.textContent = '收起提示';
      } else {
        hint.setAttribute('hidden', '');
        btn.setAttribute('aria-expanded', 'false');
        btn.textContent = '思路提示';
      }
    });
  });

  container.querySelectorAll('[data-qa-master]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = btn.dataset.qaMaster;
      const key = `${chId}-${idx}`;
      const masteredMap = loadMasteredMap();
      const next = !masteredMap[key];
      if (next) {
        masteredMap[key] = true;
      } else {
        delete masteredMap[key];
      }
      saveMasteredMap(masteredMap);

      const card = btn.closest('.qa-item');
      if (card) card.classList.toggle('is-mastered', next);
      btn.setAttribute('aria-pressed', String(next));
      btn.textContent = next ? '✓ 已掌握' : '标记已掌握';
      updateProgress();
    });
  });

  const expandAllBtn = document.getElementById('qaExpandAll');
  const collapseAllBtn = document.getElementById('qaCollapseAll');
  if (expandAllBtn) {
    expandAllBtn.addEventListener('click', () => {
      container.querySelectorAll('[data-qa-toggle]').forEach(btn => {
        const idx = btn.dataset.qaToggle;
        const ans = document.getElementById(`qa-answer-${chId}-${idx}`);
        if (ans) ans.removeAttribute('hidden');
        btn.setAttribute('aria-expanded', 'true');
        btn.textContent = '收起参考解析';
      });
    });
  }
  if (collapseAllBtn) {
    collapseAllBtn.addEventListener('click', () => {
      container.querySelectorAll('[data-qa-toggle]').forEach(btn => {
        const idx = btn.dataset.qaToggle;
        const ans = document.getElementById(`qa-answer-${chId}-${idx}`);
        if (ans) ans.setAttribute('hidden', '');
        btn.setAttribute('aria-expanded', 'false');
        btn.textContent = '查看参考解析';
      });
    });
  }
}

// ============================================================
// Utilities
// ============================================================
function pad2(n) {
  return n < 10 ? '0' + n : '' + n;
}
