// Small helpers every template uses. You shouldn't need to change this file.
{
  const R = window.RESUME || {};
  for (const key of ['links', 'work', 'projects', 'openSource', 'skills', 'education']) R[key] = R[key] || [];
  for (const job of R.work) job.points = job.points || [];
  for (const project of R.projects) project.stack = project.stack || [];

  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  // Makes text from resume.js safe to put inside HTML.
  const esc = (text) =>
    String(text ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  // Only web and mail links get through, so a pasted "javascript:" link can't run.
  const href = (url) => (/^(https?:|mailto:)/i.test(url || '') ? esc(url) : '#');

  const month = (date) => {
    if (!date) return 'now';
    const [year, m] = date.split('-');
    return m ? `${MONTHS[m - 1]} ${year}` : year;
  };
  const dates = (item) => `${month(item.start)} to ${month(item.end)}`;
  const years = (item) => `${item.start.slice(0, 4)} to ${item.end ? item.end.slice(0, 4) : 'now'}`;

  // Length in months, counting the first and last month.
  const months = (item) => {
    const today = new Date();
    const [y1, m1 = 1] = item.start.split('-').map(Number);
    const [y2, m2 = 12] = item.end ? item.end.split('-').map(Number) : [today.getFullYear(), today.getMonth() + 1];
    return Math.max(1, (y2 - y1) * 12 + m2 - m1 + 1);
  };

  // Shrinks big headings when a name has a very long word: 1 is full size.
  const longest = Math.max(1, ...String(R.name).split(/[\s-]+/).map((word) => word.length));
  const fit = (letters) => Math.min(1, letters / longest);

  window.CV = { R, esc, href, dates, years, months, longest, fit, mail: `mailto:${encodeURIComponent(R.email || '').replace('%40', '@')}` };
  document.title = `${R.name}, ${R.role}`;
}
