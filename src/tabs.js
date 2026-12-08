/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string}
 */
function renderTabs(tasks, current) {
  const status = typeof current === 'string'
    ? current.trim().toLowerCase()
    : 'all';

  const selected = ['all', 'active', 'done'].includes(status)
    ? status
    : 'all';

  const total = tasks.length;
  const done = tasks.filter(task => task.done === true).length;
  const active = total - done;

  const tabs = [
    { key: 'all', label: `Tất cả (${total})` },
    { key: 'active', label: `Đang làm (${active})` },
    { key: 'done', label: `Đã xong (${done})` }
  ];

  return tabs
    .map(tab => tab.key === selected
      ? `[${tab.label}]`
      : tab.label)
    .join(' · ');
}

module.exports = { renderTabs };