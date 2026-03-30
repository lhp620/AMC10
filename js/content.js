/* ═══════════════════════════════════════════════════════════
   AMC 10 Prep — Content Registry
   Collects all batch data into a unified content API
   ═══════════════════════════════════════════════════════════ */

const ContentRegistry = (() => {
  // All weeks, merged from all batches
  function getAllWeeks() {
    const batches = window.AMC10_BATCHES || [];
    const weeks = [];
    batches.forEach(batch => {
      batch.weeks.forEach(week => {
        weeks.push({ ...week, batch: batch.batchId });
      });
    });
    // Sort by week number
    weeks.sort((a, b) => a.week - b.week);
    return weeks;
  }

  function getWeek(weekId) {
    return getAllWeeks().find(w => w.id === weekId) || null;
  }

  function getWeekByNumber(num) {
    return getAllWeeks().find(w => w.week === num) || null;
  }

  function getTotalProblems() {
    return getAllWeeks().reduce((sum, w) => sum + w.problems.length, 0);
  }

  function getTotalWeeks() {
    return getAllWeeks().length;
  }

  return {
    getAllWeeks,
    getWeek,
    getWeekByNumber,
    getTotalProblems,
    getTotalWeeks
  };
})();
