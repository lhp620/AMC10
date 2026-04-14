/* ═══════════════════════════════════════════════════════════
   AMC 10 Prep — Core App Logic
   Progress management, cookies, KaTeX rendering, utilities
   ═══════════════════════════════════════════════════════════ */

const App = (() => {
  const STORAGE_KEY = 'amc10_progress';
  const COOKIE_NAME = 'amc10_session';

  // ─── Progress Management ────────────────────────────
  function getProgress() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : {};
    } catch {
      return {};
    }
  }

  function saveProgress(progress) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      // Also set a session cookie
      setCookie(COOKIE_NAME, '1', 365);
      // Notify any external listeners (e.g. Firestore sync in auth.js)
      if (typeof window.onProgressSaved === 'function') {
        window.onProgressSaved(progress);
      }
    } catch (e) {
      console.error('Failed to save progress:', e);
    }
  }

  function getWeekProgress(weekId) {
    const progress = getProgress();
    return progress[weekId] || {
      lectureRead: false,
      problems: {},
      attempts: {},
      completed: false,
      score: 0
    };
  }

  function saveWeekProgress(weekId, weekProgress) {
    const progress = getProgress();
    progress[weekId] = weekProgress;
    saveProgress(progress);
  }

  function markLectureRead(weekId) {
    const wp = getWeekProgress(weekId);
    wp.lectureRead = true;
    saveWeekProgress(weekId, wp);
  }

  function saveProblemResult(weekId, problemId, result) {
    // result: 'correct' (1pt), 'partial' (0.5pt), 'incorrect' (0pt)
    const wp = getWeekProgress(weekId);
    wp.problems[problemId] = result;

    // Recalculate score with partial credit
    const week = ContentRegistry.getWeek(weekId);
    if (week) {
      wp.score = week.problems.reduce((sum, p) => {
        const r = wp.problems[p.id];
        return sum + (r === 'correct' ? 1 : r === 'partial' ? 0.5 : 0);
      }, 0);
      wp.completed = Object.keys(wp.problems).length === week.problems.length;
    }

    saveWeekProgress(weekId, wp);
  }

  function saveAttemptCount(weekId, problemId, count) {
    const wp = getWeekProgress(weekId);
    if (!wp.attempts) wp.attempts = {};
    wp.attempts[problemId] = count;
    saveWeekProgress(weekId, wp);
  }

  function getOverallStats() {
    const progress = getProgress();
    const weeks = ContentRegistry.getAllWeeks();
    let totalSolved = 0;
    let totalCorrect = 0;
    let weeksCompleted = 0;

    weeks.forEach(week => {
      const wp = progress[week.id];
      if (wp) {
        // Only count correct + incorrect as "solved" (not skipped/hint views)
        const solved = week.problems.filter(p =>
          wp.problems[p.id] === 'correct' || wp.problems[p.id] === 'partial' || wp.problems[p.id] === 'incorrect'
        ).length;
        totalSolved += solved;
        totalCorrect += wp.score || 0;
        if (wp.completed) weeksCompleted++;
      }
    });

    return {
      totalWeeks: weeks.length,
      weeksCompleted,
      totalProblems: ContentRegistry.getTotalProblems(),
      totalSolved,
      totalCorrect
    };
  }

  function resetWeekProgress(weekId) {
    const progress = getProgress();
    delete progress[weekId];
    saveProgress(progress);
  }

  // ─── Cookie Helpers ─────────────────────────────────
  function setCookie(name, value, days) {
    const d = new Date();
    d.setTime(d.getTime() + (days * 24 * 60 * 60 * 1000));
    document.cookie = `${name}=${value};expires=${d.toUTCString()};path=/;SameSite=Lax`;
  }

  function getCookie(name) {
    const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
    return match ? match[2] : null;
  }

  // ─── KaTeX Rendering ───────────────────────────────
  function renderMath(container) {
    if (typeof katex === 'undefined') return;

    const mathEls = container ? container.querySelectorAll('.math') : document.querySelectorAll('.math');
    mathEls.forEach(el => {
      if (el.dataset.rendered) return;
      try {
        katex.render(el.textContent, el, {
          throwOnError: false,
          displayMode: false,
          output: 'html'
        });
        el.dataset.rendered = 'true';
      } catch (e) {
        console.warn('KaTeX render error:', e);
      }
    });
  }

  // ─── URL Params ─────────────────────────────────────
  function getParam(name) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name);
  }

  // ─── Toast Notifications ────────────────────────────
  function toast(message, type = 'success') {
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3100);
  }

  // ─── Confetti ───────────────────────────────────────
  function confetti() {
    const colors = ['#7c6cff', '#22d3a5', '#ffd700', '#4da8ff', '#ff4d6a', '#f472b6'];
    for (let i = 0; i < 60; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + 'vw';
      piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDelay = Math.random() * 2 + 's';
      piece.style.animationDuration = (2 + Math.random() * 2) + 's';
      piece.style.width = (6 + Math.random() * 8) + 'px';
      piece.style.height = (6 + Math.random() * 8) + 'px';
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 5000);
    }
  }

  // ─── Difficulty Helpers ─────────────────────────────
  function difficultyStars(level) {
    const labels = { 1: 'Easy', 2: 'Medium', 3: 'Hard' };
    const classes = { 1: 'stars-easy', 2: 'stars-medium', 3: 'stars-hard' };
    const diffClasses = { 1: 'easy', 2: 'medium', 3: 'hard' };
    return {
      stars: '⭐'.repeat(level),
      label: labels[level],
      colorClass: classes[level],
      badgeClass: diffClasses[level]
    };
  }

  // ─── Nav Progress Update ────────────────────────────
  function updateNavProgress() {
    const stats = getOverallStats();
    const pct = stats.totalProblems > 0
      ? Math.round((stats.totalCorrect / stats.totalProblems) * 100)
      : 0;

    const fill = document.getElementById('navProgressFill');
    const text = document.getElementById('navProgressText');
    if (fill) fill.style.width = pct + '%';
    if (text) text.textContent = `${stats.totalCorrect}/${stats.totalProblems}`;
  }

  // ─── Init ───────────────────────────────────────────
  function init() {
    // Set session cookie
    if (!getCookie(COOKIE_NAME)) {
      setCookie(COOKIE_NAME, '1', 365);
    }

    // Render math on page load
    document.addEventListener('DOMContentLoaded', () => {
      renderMath();
      updateNavProgress();
    });
  }

  init();

  return {
    getProgress,
    saveProgress,
    getWeekProgress,
    saveWeekProgress,
    markLectureRead,
    saveProblemResult,
    saveAttemptCount,
    getOverallStats,
    resetWeekProgress,
    renderMath,
    getParam,
    toast,
    confetti,
    difficultyStars,
    updateNavProgress
  };
})();
