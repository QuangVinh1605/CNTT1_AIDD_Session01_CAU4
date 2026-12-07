// Nam viết tệp này để xem báo cáo ở một thời điểm cố định: node thu_bao_cao.js
const { tasks } = require('./src/tasks');
const { weeklyReport } = require('./src/report');
console.log('Trước:', tasks.map(t => t.id).join(','));
console.log(weeklyReport(tasks, new Date(2026, 11, 7, 9, 0)));
console.log('Sau:', tasks.map(t => t.id).join(','));
