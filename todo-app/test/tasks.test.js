const test = require('node:test');
const assert = require('node:assert');
const { tasks, markDone } = require('../src/tasks');
test('đánh dấu T2 đã xong, không đổi danh sách gốc', () => {
  const after = markDone(tasks, 'T2');
  assert.strictEqual(after.find(t => t.id === 'T2').done, true);
  assert.strictEqual(tasks.find(t => t.id === 'T2').done, false);
});
