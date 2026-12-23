// This is the only file you need to edit. Every template reads from it.
//
// Dates are 'YYYY-MM'. Leave `end` out for something you still do.
// Delete any project, job or whole list you don't need: templates skip what is missing.
// Tara Iyer and everything below is invented.

window.RESUME = {
  name: 'Tara Iyer',
  role: 'Full-stack developer',
  summary:
    'I build web products from the first screen to the last background job, and I like the unglamorous parts: slow queries, flaky imports, the form everyone gives up on.',
  location: 'Pune, India',
  email: 'tara@example.com',
  links: [
    { label: 'GitHub', url: 'https://example.com/tara-code' },
    { label: 'LinkedIn', url: 'https://example.com/tara-work' },
  ],

  work: [
    {
      company: 'Fernway',
      role: 'Senior developer',
      start: '2024-02',
      summary: 'Run the ordering system for a chain of plant nurseries.',
      points: [
        'Moved stock counts from a nightly import to live updates, so shops stopped selling plants they didn’t have.',
        'Built the tool that reads supplier invoices and flags totals that don’t add up.',
      ],
    },
    {
      company: 'Kettle & Rye',
      role: 'Full-stack developer',
      start: '2021-06',
      end: '2024-01',
      summary: 'Second developer at a bakery subscription start-up.',
      points: [
        'Rebuilt checkout as a single page that works without an account.',
        'Wrote the delivery planner drivers still use every morning.',
      ],
    },
    {
      company: 'Bluepost Studio',
      role: 'Junior developer',
      start: '2019-08',
      end: '2021-05',
      summary: 'Made websites for museums, clinics and one very demanding zoo.',
      points: ['Set up the studio’s first automated tests, after breaking a client’s site on a Friday.'],
    },
  ],

  projects: [
    {
      name: 'Slotted',
      kind: 'Booking app',
      text: 'Appointments for small clinics. When two people reach for the same time, one gets it and the other is offered the next free slot.',
      stack: ['React', 'Node.js', 'PostgreSQL'],
      url: 'https://example.com/slotted',
      art: 'calendar', // used by the pin board: calendar, inbox, scanner or dashboard
    },
    {
      name: 'Mailroom',
      kind: 'AI automation',
      text: 'Reads support email, labels it and drafts a reply. When it isn’t sure, it says so and leaves the message for a person.',
      stack: ['Python', 'Language models', 'Webhooks'],
      url: 'https://example.com/mailroom',
      art: 'inbox',
    },
    {
      name: 'Tallyman',
      kind: 'AI automation',
      text: 'Turns a photo of an invoice into a checked row of figures. Sums are done again in code, so a misread digit gets caught.',
      stack: ['Next.js', 'Vision models'],
      url: 'https://example.com/tallyman',
      art: 'scanner',
    },
  ],

  openSource: [
    { name: 'envcheck', text: 'Finds missing environment settings before your app starts.', url: 'https://example.com/envcheck' },
    { name: 'rehook', text: 'Records webhooks and replays them on your own machine.', url: 'https://example.com/rehook' },
  ],

  skills: [
    { group: 'Front end', items: ['TypeScript', 'React', 'CSS'] },
    { group: 'Back end', items: ['Node.js', 'Python', 'PostgreSQL', 'Redis'] },
    { group: 'Day to day', items: ['Docker', 'Linux', 'Playwright'] },
  ],

  education: [{ school: 'Savitri College of Engineering', course: 'BE, Computer Engineering', start: '2015-08', end: '2019-05' }],
};
