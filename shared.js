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

// Motion helpers for the showstoppers. Everything follows the scrollbar directly, so nothing can fall behind it.
window.MOTION = {
  still: matchMedia('(prefers-reduced-motion: reduce)').matches,
  clamp: (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  smooth: (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); },

  // Turns scrolling through `el` into a position from 0 to stops - 1. It slows a little at each stop but never
  // stands still, and if you let go between two stops it finishes the move for you.
  follow(el, stops) {
    const f = { at: 0, speed: 0 }; let last = -1, idle = 0, pull = 0;
    f.update = (dt) => {
      const r = el.getBoundingClientRect(), room = r.height - innerHeight, raw = room > 1 ? this.clamp(-r.top / room) * (stops - 1) : 0;
      idle = Math.abs(raw - last) > 1e-4 ? 0 : idle + dt; last = raw;
      const resting = idle > 0.16; pull += ((resting ? 1 : 0) - pull) * (1 - Math.exp(-dt * (resting ? 5 : 11)));
      const eased = raw - Math.sin(raw * Math.PI * 2) * 0.085, goal = eased + (Math.round(raw) - eased) * pull, was = f.at;
      f.at = this.still ? Math.round(raw) : f.at + (goal - f.at) * (1 - Math.exp(-dt * 13)); if (Math.abs(goal - f.at) < 1e-5) f.at = goal;
      f.speed += ((f.at - was) / Math.max(dt, 0.004) - f.speed) * (1 - Math.exp(-dt * 12)); return f.at;
    };
    f.go = (i) => { const r = el.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + ((r.height - innerHeight) * this.clamp(i, 0, stops - 1)) / Math.max(1, stops - 1), behavior: this.still ? 'auto' : 'smooth' }); };
    return f;
  },

  // Words travel with the scene instead of blinking on and off.
  words(items, at, { x = 0, y = 0 } = {}) {
    items.forEach((el, i) => { const d = i - at, o = 1 - this.smooth(0.2, 0.5, Math.abs(d)), on = o > 0.01; if (on || el._on !== false) { el.style.opacity = o; el.style.visibility = on ? 'visible' : 'hidden'; el.style.transform = `translate3d(${d * x}px,${d * y}px,0)`; } el._on = on; });
  },

  // Runs `draw` only while `el` is on screen. If frames run late it calls `lighter` with a smaller share of full quality.
  run(el, draw, lighter) {
    if (this.still) { const once = () => draw(1, 2); once(); addEventListener('scroll', once, { passive: true }); addEventListener('resize', once); return; }
    let on = false, last = 0, late = 0, count = 0, share = 1;
    const loop = (t) => {
      if (!on) return; const ms = t - last || 16; last = t;
      if (ms < 250 && lighter) { count++; late += ms > 21 ? 1 : 0; if (count >= 45) { if (late > 16 && share > 0.45) lighter((share *= 0.8)); count = late = 0; } }
      draw(Math.min(0.04, ms / 1000), t / 1000); requestAnimationFrame(loop);
    };
    new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) { last = performance.now(); count = late = 0; requestAnimationFrame(loop); } }, { rootMargin: '10% 0px' }).observe(el);
  },
};
