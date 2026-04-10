#!/bin/bash
# ═══════════════════════════════════════════════════════════
# Build combined.html — single-file SPA version of AMC 10 Prep
# Usage: bash build.sh
# ═══════════════════════════════════════════════════════════

set -e
OUT="combined.html"

cat > "$OUT" << 'HEAD'
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>AMC 10 Prep — Free Interactive Competition Math Practice for Kids</title>
  <meta name="description" content="Free AMC 10 math prep for middle and high school students. 25 weekly topics, 250 graded practice problems covering Vieta's Formulas, Modular Arithmetic, Geometry, Counting, Number Theory and more. No login required.">
  <meta name="author" content="AMC 10 Prep">
  <meta name="robots" content="index, follow">
  <meta property="og:type" content="website">
  <meta property="og:title" content="AMC 10 Prep — Free Interactive Competition Math Practice">
  <meta property="og:description" content="Master AMC 10 competition math with 25 structured weekly topics and 250 graded practice problems.">
  <meta property="og:site_name" content="AMC 10 Prep">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#0f0f1a">
  <link rel="preconnect" href="https://cdn.jsdelivr.net">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css">
  <script src="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js"></script>
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🧮</text></svg>">
  <style>
HEAD

# Inline CSS
cat css/style.css >> "$OUT"

cat >> "$OUT" << 'BODY'
  </style>
</head>
<body>

  <!-- Header -->
  <header class="site-header">
    <nav class="nav-inner">
      <a href="#home" class="nav-logo">
        <span class="nav-logo-icon">🧮</span>
        AMC 10 Prep
      </a>
      <ul class="nav-links" id="globalNavLinks">
        <li><a href="https://github.com/lhp620/AMC10" target="_blank" rel="noopener">GitHub</a></li>
        <li><a href="https://github.com/lhp620/AMC10/issues" target="_blank" rel="noopener">Report Bug</a></li>
        <li><a href="https://ko-fi.com/lllstudio" target="_blank" rel="noopener" style="color: var(--accent-gold);">☕ Ko-fi</a></li>
      </ul>
      <div class="nav-progress">
        <span id="navProgressText">0/0</span>
        <div class="nav-progress-bar">
          <div class="nav-progress-fill" id="navProgressFill" style="width:0%"></div>
        </div>
        <span>solved</span>
      </div>
    </nav>
  </header>

  <!-- ═══ VIEW: HOME ═══ -->
  <div id="view-home" style="display:none">
    <section class="hero">
      <div class="hero-badge">🏅 Competition Math Training</div>
      <h1>AMC 10 Prep</h1>
      <p>Master competition math one topic at a time. Structured weekly lessons with graded practice — from easy to AMC-hard.</p>
      <a href="https://ko-fi.com/lllstudio" target="_blank" rel="noopener" class="kofi-btn">☕ Support this project on Ko-fi</a>
    </section>
    <div class="container">
      <div class="stats-row" id="statsRow">
        <div class="stat-item"><div class="stat-value" id="statWeeks"><span class="accent">0</span></div><div class="stat-label">Weekly Topics</div></div>
        <div class="stat-item"><div class="stat-value" id="statProblems"><span class="accent">0</span></div><div class="stat-label">Practice Problems</div></div>
        <div class="stat-item"><div class="stat-value" id="statSolved"><span class="accent">0</span></div><div class="stat-label">Problems Solved</div></div>
        <div class="stat-item"><div class="stat-value" id="statAccuracy"><span class="accent">—</span></div><div class="stat-label">Accuracy</div></div>
      </div>
      <div class="section-title">📚 Weekly Topics</div>
      <div class="weeks-grid" id="weeksGrid"></div>
    </div>
  </div>

  <!-- ═══ VIEW: LECTURE ═══ -->
  <div id="view-lecture" style="display:none">
    <div class="container">
      <div class="lecture-layout">
        <aside class="lecture-sidebar" id="lectureSidebar">
          <ul class="sidebar-nav" id="sidebarNav"></ul>
        </aside>
        <main class="lecture-main" id="lectureMain">
          <div class="lecture-header" id="lectureHeader">
            <div class="breadcrumb">
              <a href="#home">Home</a> &nbsp;/&nbsp; <span id="breadcrumbTitle">Lecture</span>
            </div>
            <h1 id="lectureTitle">Loading...</h1>
            <div class="week-tag" id="weekTag"></div>
          </div>
          <div class="pacing-guide" id="pacingGuide">
            <h3>📅 Suggested Pacing (6 hours total)</h3>
            <div class="pacing-timeline">
              <div class="pacing-day"><span class="day-label">Day 1</span><span class="day-desc">Read lecture, solve problems 1–3 (⭐ Easy) — 60 min</span></div>
              <div class="pacing-day"><span class="day-label">Day 2</span><span class="day-desc">Solve problems 4–6 (⭐⭐ Medium) — 60 min</span></div>
              <div class="pacing-day"><span class="day-label">Day 3</span><span class="day-desc">Solve problems 7–8+ (⭐⭐⭐ Hard) — 60 min</span></div>
              <div class="pacing-day"><span class="day-label">Day 4</span><span class="day-desc">Review mistakes, redo missed problems — 60 min</span></div>
              <div class="pacing-day"><span class="day-label">Day 5</span><span class="day-desc">Work through 2–3 real AMC problems — 60 min</span></div>
              <div class="pacing-day"><span class="day-label">Weekend</span><span class="day-desc">Mixed review from this week + previous weeks — 60 min</span></div>
            </div>
          </div>
          <div class="lecture-content" id="lectureContent"><p>Loading lecture...</p></div>
          <div class="practice-cta" id="practiceCta">
            <h3>Ready to Practice? 🚀</h3>
            <p>Test your understanding with <span id="ctaProblemCount">10</span> graded problems.</p>
            <a class="btn btn-primary btn-lg" id="startPracticeBtn" href="#">Start Practice →</a>
          </div>
          <div class="amc-refs" id="amcRefs" style="display:none;">
            <h3>📌 Real AMC Problems for Extra Practice</h3>
            <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:16px;">
              Look these up on <a href="https://artofproblemsolving.com/wiki" target="_blank" rel="noopener" style="color:var(--accent-blue);text-decoration:none;">AoPS Wiki</a> — search "YYYY AMC 10A/B Problem #N"
            </p>
            <table><thead><tr><th>Problem</th><th>Difficulty</th><th>Topic Focus</th></tr></thead><tbody id="amcRefsBody"></tbody></table>
          </div>
        </main>
      </div>
    </div>
  </div>

  <!-- ═══ VIEW: PRACTICE ═══ -->
  <div id="view-practice" style="display:none">
    <div class="practice-container">
      <div style="margin-bottom:8px;">
        <div style="font-size:0.82rem; color:var(--text-muted);">
          <a href="#home" style="color:var(--accent-purple);text-decoration:none;">Home</a>
          &nbsp;/&nbsp;
          <a href="#" id="practiceLectureLink" style="color:var(--accent-purple);text-decoration:none;">Lecture</a>
          &nbsp;/&nbsp; Practice
        </div>
      </div>
      <div style="display:flex; align-items:center; gap:12px; margin-bottom:24px;">
        <h1 style="font-size:1.6rem; font-weight:800; color:var(--text-bright); letter-spacing:-0.02em;" id="practiceWeekTitle">Loading...</h1>
        <span style="font-size:0.78rem; font-weight:600; color:var(--accent-purple); background:var(--accent-purple-glow); padding:4px 12px; border-radius:100px;" id="practiceWeekNum"></span>
      </div>
      <div class="practice-progress">
        <div class="practice-progress-header">
          <span class="practice-progress-label">Progress</span>
          <span class="practice-progress-count" id="practiceProgressCount">0 / 0</span>
        </div>
        <div class="practice-progress-track">
          <div class="practice-progress-fill" id="practiceProgressFill" style="width:0%"></div>
        </div>
        <div class="practice-dots" id="practiceDots"></div>
      </div>
      <div id="practiceArea">
        <div class="empty-state"><div class="spinner" style="margin:0 auto;"></div></div>
      </div>
    </div>
  </div>

  <!-- Footer -->
  <footer class="site-footer">
    <div style="margin-bottom: 12px;">AMC 10 Prep &copy; 2026 — Built for future math champions 🏆</div>
    <div style="font-size: 0.75rem;">
      <a href="https://github.com/lhp620/AMC10" target="_blank" rel="noopener" style="color: var(--text-secondary); text-decoration: none;">GitHub Repository</a>
      <span style="margin: 0 8px; color: var(--text-muted);">|</span>
      <a href="https://github.com/lhp620/AMC10/issues" target="_blank" rel="noopener" style="color: var(--text-secondary); text-decoration: none;">Report a Bug</a>
      <span style="margin: 0 8px; color: var(--text-muted);">|</span>
      <a href="https://ko-fi.com/lllstudio" target="_blank" rel="noopener" style="color: var(--accent-gold); text-decoration: none;">☕ Support on Ko-fi</a>
    </div>
  </footer>

  <svg width="0" height="0" style="position:absolute">
    <defs>
      <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" style="stop-color:#7c6cff"/>
        <stop offset="100%" style="stop-color:#22d3a5"/>
      </linearGradient>
    </defs>
  </svg>

  <!-- ═══ DATA ═══ -->
  <script>
BODY

# Inline all batch data files
cat data/batch1.js data/batch2.js data/batch3.js data/batch4.js data/batch5.js >> "$OUT"

# Close data script, open modules
echo '</script>' >> "$OUT"

# Inline JS modules: ContentRegistry
echo '' >> "$OUT"
echo '<!-- ═══ CONTENT REGISTRY ═══ -->' >> "$OUT"
echo '<script>' >> "$OUT"
cat js/content.js >> "$OUT"
echo '</script>' >> "$OUT"

# Inline JS modules: App (with hash-routing patch applied inline)
echo '' >> "$OUT"
echo '<!-- ═══ APP (Core Logic — hash-routing version) ═══ -->' >> "$OUT"
echo '<script>' >> "$OUT"
# Pipe app.js through sed to patch getParam for hash-based routing
sed 's|const params = new URLSearchParams(window.location.search);|var hash = window.location.hash \|\| ""; var qIdx = hash.indexOf("?"); if (qIdx === -1) return null; var params = new URLSearchParams(hash.substring(qIdx + 1));|' js/app.js >> "$OUT"
echo '</script>' >> "$OUT"

# Inline JS modules: PracticeEngine (patch redirect to use hash)
echo '' >> "$OUT"
echo '<!-- ═══ PRACTICE ENGINE ═══ -->' >> "$OUT"
echo '<script>' >> "$OUT"
sed "s|window.location.href = 'index.html';|window.location.hash = '#home';|g; s|href=\"lecture.html?week=|href=\"#lecture?week=|g; s|href=\"index.html\"|href=\"#home\"|g" js/practice.js >> "$OUT"
echo '</script>' >> "$OUT"

# Router module (written directly — this is the SPA glue)
cat >> "$OUT" << 'ROUTER'

<!-- ═══ ROUTER (SPA Navigation) ═══ -->
<script>
const Router = (() => {
  function parseHash() {
    var hash = window.location.hash || '#home';
    var qIdx = hash.indexOf('?');
    var route = qIdx === -1 ? hash.substring(1) : hash.substring(1, qIdx);
    return route || 'home';
  }

  function showView(name) {
    var views = ['view-home', 'view-lecture', 'view-practice'];
    views.forEach(function(id) {
      var el = document.getElementById(id);
      if (el) el.style.display = (id === 'view-' + name) ? '' : 'none';
    });
  }

  function handleRoute() {
    var route = parseHash();
    if (route === 'lecture') {
      showView('lecture');
      initLecture();
    } else if (route === 'practice') {
      showView('practice');
      initPractice();
    } else {
      showView('home');
      initHome();
    }
    window.scrollTo({ top: 0 });
  }

  // ─── HOME ───
  function refreshStats() {
    var s = App.getOverallStats();
    document.getElementById('statWeeks').innerHTML = '<span class="accent">' + s.totalWeeks + '</span>';
    document.getElementById('statProblems').innerHTML = '<span class="accent">' + s.totalProblems + '</span>';
    document.getElementById('statSolved').innerHTML = '<span class="accent">' + s.totalSolved + '</span>';
    var acc = s.totalSolved > 0 ? Math.round((s.totalCorrect / s.totalSolved) * 100) + '%' : '\u2014';
    document.getElementById('statAccuracy').innerHTML = '<span class="accent">' + acc + '</span>';
    App.updateNavProgress();
  }

  function starGroup(count, level, num) {
    var colorClass = { 1: 'stars-easy', 2: 'stars-medium', 3: 'stars-hard' }[count];
    var label = { 1: 'Easy', 2: 'Medium', 3: 'Hard' }[count];
    var icons = '';
    for (var i = 0; i < count; i++) {
      icons += '<span class="star-icon' + (i > 0 ? ' star-overlap' : '') + '">\u2B50</span>';
    }
    return '<span class="diff-star-group ' + colorClass + '" title="' + num + ' ' + label + '">' + icons + '<span class="star-count">' + num + '</span></span>';
  }

  function updateCard(card, week) {
    var wp = App.getWeekProgress(week.id);
    var totalProbs = week.problems.length;
    var solvedCount = week.problems.filter(function(p) {
      return wp.problems[p.id] === 'correct' || wp.problems[p.id] === 'partial' || wp.problems[p.id] === 'incorrect';
    }).length;
    var score = wp.score || 0;
    var pct = totalProbs > 0 ? Math.round((solvedCount / totalProbs) * 100) : 0;
    var easyCount = week.problems.filter(function(p) { return p.difficulty === 1; }).length;
    var medCount = week.problems.filter(function(p) { return p.difficulty === 2; }).length;
    var hardCount = week.problems.filter(function(p) { return p.difficulty === 3; }).length;

    var h = '<div class="week-card-header">';
    h += '<div class="week-card-icon">' + week.icon + '</div>';
    h += '<span class="week-card-number">Week ' + week.week + '</span>';
    h += '</div>';
    h += '<div class="week-card-title">' + week.title + '</div>';
    h += '<div class="week-card-meta">';
    h += '<span class="week-card-problems">' + totalProbs + ' problems</span>';
    h += '<span class="week-card-difficulty">';
    h += starGroup(1, 'easy', easyCount);
    h += starGroup(2, 'medium', medCount);
    h += starGroup(3, 'hard', hardCount);
    h += '</span></div>';
    h += '<div class="week-card-progress-wrap">';
    h += '<div class="week-card-progress-bar">';
    h += '<div class="week-card-progress-fill' + (pct === 100 ? ' complete' : '') + '" style="width:' + pct + '%"></div>';
    h += '</div>';
    h += '<div class="week-card-progress-text">';
    h += '<span>' + solvedCount + '/' + totalProbs + ' answered</span>';
    if (score > 0) h += '<span class="score">' + score + ' pts</span>';
    h += '</div></div>';
    h += '<div class="week-card-footer">';
    h += '<a href="#lecture?week=' + week.id + '" class="btn btn-primary btn-sm week-card-btn" onclick="event.stopPropagation()">Study \u2192</a>';
    h += '<button class="btn btn-reset btn-sm" onclick="Router.resetWeek(event, \'' + week.id + '\', \'' + week.title.replace(/'/g, "\\'") + '\')" title="Reset progress for this topic">\u21BA Reset</button>';
    h += '</div>';

    card.innerHTML = h;
    card.onclick = function() { window.location.hash = '#lecture?week=' + week.id; };
  }

  function initHome() {
    var weeks = ContentRegistry.getAllWeeks();
    refreshStats();

    var grid = document.getElementById('weeksGrid');
    grid.innerHTML = '';
    weeks.forEach(function(week) {
      var card = document.createElement('div');
      card.className = 'week-card';
      card.id = 'week-card-' + week.id;
      updateCard(card, week);
      grid.appendChild(card);
    });

    App.updateNavProgress();
  }

  function resetWeek(event, weekId, weekTitle) {
    event.preventDefault();
    event.stopPropagation();
    if (!confirm('Reset all progress for "' + weekTitle + '"?\n\nThis will clear your answers and score for this topic.')) return;

    App.resetWeekProgress(weekId);
    App.toast('Progress reset for ' + weekTitle, 'success');

    var week = ContentRegistry.getWeek(weekId);
    var card = document.getElementById('week-card-' + weekId);
    if (card && week) updateCard(card, week);
    refreshStats();
  }

  // ─── LECTURE ───
  function initLecture() {
    var weekId = App.getParam('week');
    if (!weekId) { window.location.hash = '#home'; return; }

    var week = ContentRegistry.getWeek(weekId);
    if (!week) {
      document.getElementById('lectureContent').innerHTML =
        '<div class="empty-state"><div class="icon">\uD83D\uDD0D</div><p>Week not found.</p></div>';
      return;
    }

    App.markLectureRead(weekId);

    document.title = week.title + ' \u2014 AMC 10 Prep | Week ' + week.week;
    document.getElementById('breadcrumbTitle').textContent = week.title;
    document.getElementById('lectureTitle').textContent = week.title;
    document.getElementById('weekTag').innerHTML = week.icon + ' Week ' + week.week + ' \u00B7 Batch ' + (week.batch || 1);

    document.getElementById('lectureContent').innerHTML = week.recap;

    document.getElementById('ctaProblemCount').textContent = week.problems.length;
    document.getElementById('startPracticeBtn').href = '#practice?week=' + week.id;

    // AMC References
    var amcRefsEl = document.getElementById('amcRefs');
    var tbody = document.getElementById('amcRefsBody');
    tbody.innerHTML = '';
    if (week.amcRefs && week.amcRefs.length > 0) {
      amcRefsEl.style.display = '';
      week.amcRefs.forEach(function(ref) {
        var diffClass = ref.difficulty.toLowerCase().replace(/[\s-]+/g, '-');
        var badgeClass = 'medium';
        if (diffClass.indexOf('easy') !== -1) badgeClass = 'easy';
        else if (diffClass.indexOf('hard') !== -1 && diffClass.indexOf('medium') === -1) badgeClass = 'hard';
        else if (diffClass.indexOf('medium-hard') !== -1) badgeClass = 'medium-hard';
        tbody.innerHTML += '<tr><td>' + ref.year + ' ' + ref.contest + ' #' + ref.number + '</td>' +
          '<td><span class="diff-badge ' + badgeClass + '">' + ref.difficulty + '</span></td>' +
          '<td>' + ref.topic + '</td></tr>';
      });
    } else {
      amcRefsEl.style.display = 'none';
    }

    // Sidebar
    var allWeeks = ContentRegistry.getAllWeeks();
    var sidebar = document.getElementById('sidebarNav');
    sidebar.innerHTML = '';
    allWeeks.forEach(function(w) {
      var wp = App.getWeekProgress(w.id);
      var isActive = w.id === weekId;
      var hasProgress = wp.completed;
      sidebar.innerHTML += '<li><a href="#lecture?week=' + w.id + '" class="' + (isActive ? 'active' : '') + '">' +
        '<span class="nav-icon">' + w.icon + '</span>' +
        '<span>Week ' + w.week + '</span>' +
        (hasProgress ? '<span class="nav-check">\u2713</span>' : '') +
        '</a></li>';
    });

    App.renderMath();
    App.updateNavProgress();
  }

  // ─── PRACTICE ───
  function initPractice() {
    var weekId = App.getParam('week');
    if (!weekId) { window.location.hash = '#home'; return; }

    document.getElementById('practiceLectureLink').href = '#lecture?week=' + weekId;
    PracticeEngine.init();
    App.updateNavProgress();
  }

  // ─── START ───
  function start() {
    window.addEventListener('hashchange', handleRoute);
    if (!window.location.hash || window.location.hash === '#') {
      window.location.hash = '#home';
    } else {
      handleRoute();
    }
  }

  return { start: start, resetWeek: resetWeek };
})();

document.addEventListener('DOMContentLoaded', function() {
  App.renderMath();
  Router.start();
});
</script>
</body>
</html>
ROUTER

echo "✅ Built $OUT ($(wc -l < "$OUT") lines)"
