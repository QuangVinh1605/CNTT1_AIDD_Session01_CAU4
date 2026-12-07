const { todayLocal, overdue } = require('./filters');

// Báo cáo tuần cho chị Linh: tổng số việc, đã xong, quá hạn, chưa có hạn và việc gần nhất phải làm.
function weeklyReport(tasks, now) {
  const today = todayLocal(now);
  const done = tasks.filter(t => t.done).length;
  const late = overdue(tasks, now).length;
  const noDue = tasks.filter(t => !t.due).length;
  const next = tasks
    .filter(t => !t.done && Boolean(t.due) && t.due >= today)
    .sort((a, b) => a.due.localeCompare(b.due))[0];
  const nextTitle = next ? next.title : 'không có';
  return `Tổng ${tasks.length} · Xong ${done} · Quá hạn ${late} · Chưa có hạn ${noDue} · Gần nhất: ${nextTitle}`;
}

module.exports = { weeklyReport };
