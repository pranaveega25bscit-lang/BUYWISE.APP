const puppeteer = require('puppeteer-core');
const assert = (cond, msg) => { if (!cond) throw new Error('FAIL: ' + msg); console.log('PASS: ' + msg); };
const BASE = 'http://127.0.0.1:5000';

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--disable-dev-shm-usage']
  });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.setViewport({ width: 1280, height: 900 });

  await page.goto(BASE, { waitUntil: 'networkidle2' });
  const hero = await page.$eval('.hero h1', el => el.textContent);
  assert(hero.includes('Shop Smart'), 'Home hero renders');
  const cards = await page.$$eval('.topic-card', els => els.length);
  assert(cards === 6, 'Home shows featured topic cards');
  await page.click('.faq-q');
  const faqOpen = await page.$('.faq-a');
  assert(!!faqOpen, 'Bilingual FAQ accordion expands');

  await page.select('.lang-select', 'ta');
  await new Promise(r => setTimeout(r, 200));
  const tamilHero = await page.$eval('.hero h1', el => el.textContent);
  assert(tamilHero.includes('அறிவுடன்'), 'Tamil language switch works');
  await page.select('.lang-select', 'en');
  await new Promise(r => setTimeout(r, 200));

  await page.click('a[href="/learn"]');
  await page.waitForSelector('.toolbar input');
  await page.type('.toolbar input', 'fraud');
  await new Promise(r => setTimeout(r, 500));
  const searchCards = await page.$$eval('.topic-card', els => els.length);
  assert(searchCards >= 2 && searchCards < 6, 'Topic search filters results');

  await page.click('a[href="/quizzes"]');
  await page.waitForSelector('.quiz-tile');
  const tiles = await page.$$eval('.quiz-tile', els => els.length);
  assert(tiles === 9, 'Quizzes page lists 9 quizzes');

  await page.click('.quiz-tile a');
  await page.waitForSelector('.option');
  for (let i = 0; i < 3; i++) {
    await page.click('.option:first-child');
    if (i < 2) await page.click('.quiz-nav .btn-primary');
  }
  await page.click('.quiz-nav .btn-primary');
  await page.waitForSelector('.result-score', { timeout: 10000 });
  const score = await page.$eval('.result-score', el => el.textContent);
  assert(score === '100%', 'Guest quiz submit shows score');
  await page.click('.quiz-result .btn-outline');
  const reviewItems = await page.$$eval('.review-item', els => els.length);
  assert(reviewItems === 3, 'Quiz answer review lists all questions');

  const email = 'ui_' + Date.now() + '@buywise.com';
  await page.goto(BASE + '/register', { waitUntil: 'networkidle2' });
  await page.type('input[type="text"]', 'UI Tester');
  await page.type('input[type="email"]', email);
  await page.type('input[type="password"]', 'Password@123');
  await page.click('button[type="submit"]');
  await page.waitForSelector('.stats-grid', { timeout: 10000 });
  assert(page.url().endsWith('/dashboard'), 'Register redirects to Dashboard');

  await page.waitForSelector('.topic-card .icon-btn');
  await page.click('.topic-card .icon-btn');
  await new Promise(r => setTimeout(r, 400));
  await page.goto(BASE + '/dashboard', { waitUntil: 'networkidle2' });
  const hasBm = await page.$eval('.two-col', el => el.textContent.includes('Consumer Rights'));
  assert(hasBm, 'Bookmark appears in Dashboard');
  const hasCert = await page.$$eval('button', els => els.some(e => e.textContent.includes('Download Progress Certificate')));
  assert(hasCert, 'Dashboard offers progress certificate');

  await page.type('textarea', 'UI feedback works');
  await page.evaluate(() => {
    const form = document.querySelector('textarea').closest('form');
    form.querySelector('button[type="submit"]').click();
  });
  await new Promise(r => setTimeout(r, 600));
  const fb = await page.$$eval('.alert-success', els => els.map(e => e.textContent).join(' | '));
  assert(fb.includes('Thank you'), 'Feedback form works');

  await page.evaluate(() => { localStorage.removeItem('buywise_token'); localStorage.removeItem('buywise_user'); });
  await page.goto(BASE + '/login', { waitUntil: 'networkidle2' });
  await page.type('input[type="email"]', 'admin@buywise.com');
  await page.type('input[type="password"]', 'Admin@123');
  await page.click('button[type="submit"]');
  await page.waitForSelector('a[href="/admin"]', { timeout: 10000 });
  await page.click('a[href="/admin"]');
  await page.waitForFunction(() => location.pathname === '/admin' && document.body.textContent.includes('Admin Dashboard'), { timeout: 10000 });
  await page.waitForSelector('.chips .chip:nth-child(2)', { timeout: 10000 });
  assert(page.url().endsWith('/admin'), 'Admin dashboard accessible');
  await page.click('.chips .chip:nth-child(2)');
  await page.waitForSelector('table tbody tr');
  const rows = await page.$$eval('table tbody tr', els => els.length);
  assert(rows >= 2, 'Admin user management table shows users');
  await page.click('.chips .chip:nth-child(4)');
  const contentForm = await page.$('.chips .chip:nth-child(4)');
  assert(!!contentForm, 'Admin content management tab opens');
  await page.goto(BASE + '/complaint', { waitUntil: 'networkidle2' });
  const complaintForm = await page.$$eval('button', els => els.some(e => e.textContent.includes('Generate Complaint')));
  assert(complaintForm, 'Complaint generator renders form');

  await page.setViewport({ width: 390, height: 844 });
  await page.goto(BASE, { waitUntil: 'networkidle2' });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2);
  assert(!overflow, 'Mobile viewport has no horizontal overflow');
  await page.click('.nav-toggle');
  const navOpen = await page.$eval('.nav-links', el => el.classList.contains('open'));
  assert(navOpen, 'Mobile menu toggles');

  const manifest = await page.evaluate(() => fetch('/manifest.webmanifest').then(r => r.json()));
  assert(manifest.short_name === 'BUYWISE', 'PWA manifest valid');

  assert(errors.length === 0, 'No uncaught JS errors (' + errors.join('; ') + ')');
  console.log('ALL UI TESTS PASSED');
  await browser.close();
})().catch(e => { console.error(e.message); process.exit(1); });


