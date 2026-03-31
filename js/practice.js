/* ═══════════════════════════════════════════════════════════
   AMC 10 Prep — Practice Engine
   Manages problem flow, scoring, answer checking, results
   ═══════════════════════════════════════════════════════════ */

const PracticeEngine = (() => {
  let currentWeek = null;
  let currentProblemIndex = 0;
  let answered = {}; // { problemId: 'correct' | 'partial' | 'incorrect' } — finalized only
  let attempts = {}; // { problemId: number } — running attempt count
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
    attempts = { ...(wp.attempts || {}) };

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
      else if (answered[prob.id] === 'partial') dot.classList.add('partial');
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
      answered[p.id] === 'correct' || answered[p.id] === 'partial' || answered[p.id] === 'incorrect'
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
    const attemptCount = attempts[prob.id] || 0;
    const isFinalized = !!prevAnswer;
    const attemptsLeft = 3 - attemptCount;
    const inputClass = prevAnswer === 'correct' ? 'correct' : prevAnswer === 'partial' ? 'partial' : prevAnswer === 'incorrect' ? 'incorrect' : '';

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
          ${!isFinalized && attemptCount > 0 ? `
            <div class="attempt-feedback">
              ❌ Incorrect &nbsp;·&nbsp; ${attemptsLeft} ${attemptsLeft === 1 ? 'try' : 'tries'} remaining
            </div>
          ` : ''}
          <div class="answer-input-group">
            <input type="text" class="answer-input ${inputClass}"
                   id="answerInput"
                   placeholder="Type your answer…"
                   autocomplete="off"
                   ${isFinalized ? 'disabled' : ''}>
            ${!isFinalized ? `
              <button class="btn btn-primary" id="checkBtn" onclick="PracticeEngine.checkAnswer()">
                Check
              </button>
            ` : ''}
          </div>
        </div>

        ${isFinalized ? `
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
            ${!isFinalized ? `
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
    const labelMap = {
      correct:   '✅ Correct! (+1 point)',
      partial:   '✅ Correct! (+0.5 points)',
      incorrect: '❌ Incorrect (0 points)',
    };
    const label = labelMap[result] || '💡 Solution';
    return `
      <div class="solution-content">
        <div class="solution-label">${label}</div>
        <div class="correct-answer-display">Answer: ${prob.answer}</div>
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

    const attemptNum = (attempts[prob.id] || 0) + 1;
    attempts[prob.id] = attemptNum;
    App.saveAttemptCount(currentWeek.id, prob.id, attemptNum);

    if (isCorrect) {
      const result = attemptNum === 1 ? 'correct' : 'partial';
      answered[prob.id] = result;
      App.saveProblemResult(currentWeek.id, prob.id, result);
      App.toast(result === 'correct' ? '🎉 Correct! +1 point' : '✅ Correct! +0.5 points', 'success');
      if (result === 'correct') App.confetti();
    } else if (attemptNum >= 3) {
      answered[prob.id] = 'incorrect';
      App.saveProblemResult(currentWeek.id, prob.id, 'incorrect');
      App.toast('❌ No more tries — see the solution', 'error');
    } else {
      const remaining = 3 - attemptNum;
      App.toast(`❌ Incorrect — ${remaining} ${remaining === 1 ? 'try' : 'tries'} remaining`, 'error');
    }

    renderProblem();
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
    const correctCount  = currentWeek.problems.filter(p => answered[p.id] === 'correct').length;
    const partialCount  = currentWeek.problems.filter(p => answered[p.id] === 'partial').length;
    const incorrectCount = currentWeek.problems.filter(p => answered[p.id] === 'incorrect').length;
    const skipped = total - correctCount - partialCount - incorrectCount;
    const points = correctCount + partialCount * 0.5;
    const pct = Math.round((points / total) * 100);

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
            <div class="results-score-value green">${correctCount}</div>
            <div class="results-score-label">Correct (+1)</div>
          </div>
          <div class="results-score-item">
            <div class="results-score-value gold">${partialCount}</div>
            <div class="results-score-label">Partial (+½)</div>
          </div>
          <div class="results-score-item">
            <div class="results-score-value red">${incorrectCount}</div>
            <div class="results-score-label">Incorrect (0)</div>
          </div>
          ${skipped > 0 ? `
          <div class="results-score-item">
            <div class="results-score-value" style="color:var(--text-muted)">${skipped}</div>
            <div class="results-score-label">Skipped</div>
          </div>
          ` : ''}
        </div>

        <div style="margin-bottom:32px;">
          <div style="font-size:3rem; font-weight:800; color:var(--text-bright);">${points}/${total}</div>
          <div style="font-size:0.88rem; color:var(--text-muted);">Points &nbsp;·&nbsp; ${pct}%</div>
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
