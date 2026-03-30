/* ═══════════════════════════════════════════════════════════
   AMC 10 Prep — Practice Engine
   Manages problem flow, scoring, answer checking, results
   ═══════════════════════════════════════════════════════════ */

const PracticeEngine = (() => {
  let currentWeek = null;
  let currentProblemIndex = 0;
  let answered = {}; // { problemId: 'correct' | 'incorrect' | 'skipped' }
  let solutionRevealed = false;

  function init() {
    const weekId = App.getParam('week');
    if (!weekId) {
      window.location.href = 'index.html';
      return;
    }

    currentWeek = ContentRegistry.getWeek(weekId);
    if (!currentWeek) {
      document.getElementById('practiceArea').innerHTML =
        '<div class="empty-state"><div class="icon">🔍</div><p>Week not found.</p></div>';
      return;
    }

    // Load existing progress
    const wp = App.getWeekProgress(weekId);
    answered = { ...wp.problems };

    // Set page title
    document.title = `Practice: ${currentWeek.title} — AMC 10 Prep`;
    document.getElementById('practiceWeekTitle').textContent = currentWeek.title;
    document.getElementById('practiceWeekNum').textContent = `Week ${currentWeek.week}`;

    // Find first unanswered problem, or start at 0
    const firstUnanswered = currentWeek.problems.findIndex(p => !answered[p.id]);
    currentProblemIndex = firstUnanswered >= 0 ? firstUnanswered : 0;

    renderDots();
    renderProblem();
    updateProgressBar();
  }

  function renderDots() {
    const container = document.getElementById('practiceDots');
    container.innerHTML = '';

    currentWeek.problems.forEach((prob, idx) => {
      const dot = document.createElement('button');
      dot.className = 'practice-dot';
      dot.textContent = idx + 1;
      dot.title = `Problem ${idx + 1}`;

      if (idx === currentProblemIndex) dot.classList.add('current');
      if (answered[prob.id] === 'correct') dot.classList.add('correct');
      else if (answered[prob.id] === 'incorrect') dot.classList.add('incorrect');
      else if (answered[prob.id] === 'skipped') dot.classList.add('skipped');

      dot.addEventListener('click', () => goToProblem(idx));
      container.appendChild(dot);
    });
  }

  function updateProgressBar() {
    const total = currentWeek.problems.length;
    // Only count problems where user actually submitted an answer (correct or incorrect)
    const attempted = currentWeek.problems.filter(p =>
      answered[p.id] === 'correct' || answered[p.id] === 'incorrect'
    ).length;
    const pct = Math.round((attempted / total) * 100);

    document.getElementById('practiceProgressFill').style.width = pct + '%';
    document.getElementById('practiceProgressCount').textContent = `${attempted} / ${total} answered`;
  }

  function renderProblem() {
    const prob = currentWeek.problems[currentProblemIndex];
    if (!prob) return;

    solutionRevealed = false;

    const diff = App.difficultyStars(prob.difficulty);
    const prevAnswer = answered[prob.id];

    const area = document.getElementById('practiceArea');
    area.innerHTML = `
      <div class="problem-card" id="problemCard">
        <div class="problem-header">
          <span class="problem-number">Problem ${currentProblemIndex + 1} of ${currentWeek.problems.length}</span>
          <div class="problem-difficulty">
            <span class="stars ${diff.colorClass}">${diff.stars}</span>
            <span class="diff-label diff-badge ${diff.badgeClass}">${diff.label}</span>
          </div>
        </div>
        <div class="problem-statement">${prob.statement}</div>

        <div class="answer-section" id="answerSection">
          <div class="answer-input-group">
            <input type="text" class="answer-input ${prevAnswer === 'correct' ? 'correct' : prevAnswer === 'incorrect' ? 'incorrect' : ''}"
                   id="answerInput"
                   placeholder="Type your answer…"
                   autocomplete="off"
                   ${prevAnswer ? 'disabled' : ''}>
            ${!prevAnswer ? `
              <button class="btn btn-primary" id="checkBtn" onclick="PracticeEngine.checkAnswer()">
                Check
              </button>
            ` : ''}
          </div>
        </div>

        ${prevAnswer || false ? `
          <div class="solution-section" id="solutionSection">
            ${renderSolutionHTML(prob, prevAnswer)}
          </div>
        ` : `
          <div class="solution-section" id="solutionSection" style="display:none;"></div>
        `}

        <div class="problem-actions">
          <div class="btn-group">
            ${currentProblemIndex > 0 ? `
              <button class="btn btn-secondary btn-sm" onclick="PracticeEngine.prevProblem()">
                ← Previous
              </button>
            ` : '<div></div>'}
          </div>
          <div class="btn-group">
            ${!prevAnswer ? `
              <button class="btn btn-secondary btn-sm" onclick="PracticeEngine.showSolution()">
                💡 Show Solution
              </button>
            ` : ''}
            ${currentProblemIndex < currentWeek.problems.length - 1 ? `
              <button class="btn btn-primary btn-sm" onclick="PracticeEngine.nextProblem()">
                Next →
              </button>
            ` : `
              <button class="btn btn-success btn-sm" onclick="PracticeEngine.showResults()">
                🏆 See Results
              </button>
            `}
          </div>
        </div>
      </div>
    `;

    // Render math
    App.renderMath(area);

    // Focus input
    const input = document.getElementById('answerInput');
    if (input && !prevAnswer) {
      setTimeout(() => input.focus(), 100);
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') PracticeEngine.checkAnswer();
      });
    }

    renderDots();
    updateProgressBar();
  }

  function renderSolutionHTML(prob, result) {
    return `
      <div class="solution-content">
        <div class="solution-label">
          ${result === 'correct' ? '✅ Correct!' : result === 'incorrect' ? '❌ Incorrect' : '💡 Solution'}
        </div>
        <div class="correct-answer-display">
          Answer: ${prob.answer}
        </div>
        <div class="solution-text">${prob.solution}</div>
      </div>
    `;
  }

  function checkAnswer() {
    const prob = currentWeek.problems[currentProblemIndex];
    const input = document.getElementById('answerInput');
    if (!input) return;

    const userAnswer = input.value.trim();
    if (!userAnswer) {
      App.toast('Please enter an answer', 'error');
      return;
    }

    // Normalize comparison
    const normalize = s => s.toLowerCase().replace(/[\s,\-−–—]+/g, '').replace(/[°'"]/g, '');
    const isCorrect = normalize(userAnswer) === normalize(prob.answer)
      || normalize(userAnswer) === normalize(prob.answer.replace(/[^\d.\-\/√πa-z]/gi, ''));

    const result = isCorrect ? 'correct' : 'incorrect';
    answered[prob.id] = result;
    App.saveProblemResult(currentWeek.id, prob.id, result);

    input.classList.add(result);
    input.disabled = true;

    // Remove check button
    const checkBtn = document.getElementById('checkBtn');
    if (checkBtn) checkBtn.remove();

    // Show solution
    const section = document.getElementById('solutionSection');
    section.style.display = '';
    section.innerHTML = renderSolutionHTML(prob, result);
    App.renderMath(section);

    if (isCorrect) {
      App.toast('🎉 Correct!', 'success');
    } else {
      App.toast('Not quite — review the solution', 'error');
    }

    renderDots();
    updateProgressBar();
    App.updateNavProgress();
  }

  function showSolution() {
    const prob = currentWeek.problems[currentProblemIndex];

    // Do NOT mark as skipped — user may still want to enter an answer after reading.
    // Just reveal the solution visually without recording any progress.
    const section = document.getElementById('solutionSection');
    section.style.display = '';
    section.innerHTML = renderSolutionHTML(prob, answered[prob.id] || 'hint');
    App.renderMath(section);

    solutionRevealed = true;
    // Dots and progress bar are unchanged — problem is still unanswered
  }

  function goToProblem(idx) {
    if (idx < 0 || idx >= currentWeek.problems.length) return;
    currentProblemIndex = idx;
    renderProblem();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function nextProblem() {
    goToProblem(currentProblemIndex + 1);
  }

  function prevProblem() {
    goToProblem(currentProblemIndex - 1);
  }

  function showResults() {
    const total = currentWeek.problems.length;
    const correct = currentWeek.problems.filter(p => answered[p.id] === 'correct').length;
    const incorrect = currentWeek.problems.filter(p => answered[p.id] === 'incorrect').length;
    const skipped = currentWeek.problems.filter(p => answered[p.id] === 'skipped' || !answered[p.id]).length;
    const pct = Math.round((correct / total) * 100);

    let icon = '🎯';
    let msg = 'Keep practicing!';
    if (pct >= 90) { icon = '🏆'; msg = 'Outstanding! You\'ve mastered this topic!'; }
    else if (pct >= 70) { icon = '🌟'; msg = 'Great work! Almost there!'; }
    else if (pct >= 50) { icon = '💪'; msg = 'Good effort! Review the tricky ones.'; }

    const area = document.getElementById('practiceArea');
    area.innerHTML = `
      <div class="results-card">
        <div class="results-icon">${icon}</div>
        <h2 class="results-title">Week ${currentWeek.week} Complete!</h2>
        <p class="results-subtitle">${msg}</p>

        <div class="results-score">
          <div class="results-score-item">
            <div class="results-score-value green">${correct}</div>
            <div class="results-score-label">Correct</div>
          </div>
          <div class="results-score-item">
            <div class="results-score-value red">${incorrect}</div>
            <div class="results-score-label">Incorrect</div>
          </div>
          <div class="results-score-item">
            <div class="results-score-value gold">${skipped}</div>
            <div class="results-score-label">Skipped</div>
          </div>
        </div>

        <div style="margin-bottom:32px;">
          <div style="font-size:3rem; font-weight:800; color:var(--text-bright);">${pct}%</div>
          <div style="font-size:0.88rem; color:var(--text-muted);">Score</div>
        </div>

        <div class="results-actions">
          <button class="btn btn-secondary" onclick="PracticeEngine.retry()">🔄 Retry Week</button>
          <a class="btn btn-primary" href="lecture.html?week=${currentWeek.id}">📖 Review Lecture</a>
          <a class="btn btn-success" href="index.html">🏠 Home</a>
        </div>
      </div>
    `;

    if (pct >= 70) App.confetti();
  }

  function retry() {
    // Reset progress for this week's problems
    App.resetWeekProgress(currentWeek.id);
    answered = {};
    currentProblemIndex = 0;
    renderProblem();
    App.updateNavProgress();
  }

  // Expose public methods
  return {
    init,
    checkAnswer,
    showSolution,
    nextProblem,
    prevProblem,
    goToProblem,
    showResults,
    retry
  };
})();
