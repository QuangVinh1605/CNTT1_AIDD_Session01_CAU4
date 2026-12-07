const { tasks } = require('./tasks');
const { renderTitle } = require('./render');
const { weeklyReport } = require('./report');
const now = new Date();
console.log(renderTitle(tasks, now));
console.log(weeklyReport(tasks, now));
