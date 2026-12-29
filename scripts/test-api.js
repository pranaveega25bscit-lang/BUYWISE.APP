const BASE = 'http://127.0.0.1:5000/api';
const assert = (cond, msg) => { if (!cond) throw new Error('FAIL: ' + msg); console.log('PASS: ' + msg); };

async function req(path, opts = {}, token) {
  const res = await fetch(BASE + path, {
    ...opts,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}), ...(opts.headers || {}) }
  });
  let data;
  try { data = await res.json(); } catch { data = null; }
  return { status: res.status, data };
}

(async () => {
  const health = await req('/health');
  assert(health.status === 200 && health.data.status === 'ok' && health.data.database, 'health check reports database mode');

  const topics = await req('/topics');
  assert(topics.status === 200 && topics.data.length === 9, 'get 9 topics');

  const search = await req('/topics?q=fraud');
  assert(search.status === 200 && search.data.length >= 2, 'topic search');

  const topic = await req('/topics/consumer-rights-basics');
  assert(topic.status === 200 && topic.data.id === 'consumer-rights-basics', 'get single topic');

  const quizzes = await req('/quizzes');
  assert(quizzes.status === 200 && quizzes.data.length === 9, 'get 9 quizzes');

  const quiz = await req('/quizzes/consumer-rights-basics');
  assert(quiz.status === 200 && quiz.data.questions.length === 3, 'get quiz by topic');

  const badReg = await req('/auth/register', { method: 'POST', body: JSON.stringify({ name: 'A', email: 'bad', password: '123' }) });
  assert(badReg.status === 400, 'register validation rejects bad input');

  const email = 'user_' + Date.now() + '@buywise.com';
  const reg = await req('/auth/register', { method: 'POST', body: JSON.stringify({ name: 'Test User', email, password: 'Password@123' }) });
  assert(reg.status === 201 && reg.data.token, 'register user');
  const token = reg.data.token;

  const dup = await req('/auth/register', { method: 'POST', body: JSON.stringify({ name: 'Test User', email, password: 'Password@123' }) });
  assert(dup.status === 400, 'duplicate email rejected');

  const badLogin = await req('/auth/login', { method: 'POST', body: JSON.stringify({ email, password: 'wrong' }) });
  assert(badLogin.status === 401, 'wrong password rejected');

  const login = await req('/auth/login', { method: 'POST', body: JSON.stringify({ email, password: 'Password@123' }) });
  assert(login.status === 200 && login.data.token, 'login user');

  const me = await req('/auth/me', {}, token);
  assert(me.status === 200 && me.data.user.email === email, 'auth me');

  const noToken = await req('/auth/me');
  assert(noToken.status === 401, 'protected route without token rejected');

  const bm1 = await req('/progress/bookmark', { method: 'POST', body: JSON.stringify({ topicId: 'consumer-rights-basics' }) }, token);
  assert(bm1.status === 200 && bm1.data.bookmarks.includes('consumer-rights-basics'), 'add bookmark');

  const bm2 = await req('/progress/bookmark', { method: 'POST', body: JSON.stringify({ topicId: 'consumer-rights-basics' }) }, token);
  assert(bm2.status === 200 && !bm2.data.bookmarks.includes('consumer-rights-basics'), 'remove bookmark');

  const comp = await req('/progress/complete', { method: 'POST', body: JSON.stringify({ topicId: 'consumer-rights-basics' }) }, token);
  assert(comp.status === 200 && comp.data.progress.some(p => p.topicId === 'consumer-rights-basics' && p.completed), 'mark topic complete');

  const prog = await req('/progress', {}, token);
  assert(prog.status === 200 && prog.data.progress.length === 1, 'get progress');

  const submit = await req('/quizzes/consumer-rights-basics/submit', { method: 'POST', body: JSON.stringify({ answers: [0, 0, 0] }) }, token);
  assert(submit.status === 200 && submit.data.score === 3 && submit.data.percent === 100, 'submit quiz with perfect score');

  const meAfterQuiz = await req('/auth/me', {}, token);
  assert(meAfterQuiz.status === 200 && (meAfterQuiz.data.user.quizHistory || []).length >= 1, 'quiz attempt saved in user history');

  const prof = await req('/auth/profile', { method: 'PUT', body: JSON.stringify({ name: 'Updated User', language: 'ta' }) }, token);
  assert(prof.status === 200 && prof.data.user.language === 'ta', 'update profile');

  const fb = await req('/feedback', { method: 'POST', body: JSON.stringify({ message: 'Great app!' }) }, token);
  assert(fb.status === 201 && fb.data.message === 'Great app!', 'submit feedback');

  const adminLogin = await req('/auth/login', { method: 'POST', body: JSON.stringify({ email: 'admin@buywise.com', password: 'Admin@123' }) });
  assert(adminLogin.status === 200 && adminLogin.data.user.role === 'admin', 'admin login');
  const adminToken = adminLogin.data.token;

  const forbidden = await req('/admin/stats', {}, token);
  assert(forbidden.status === 403, 'admin route forbidden for normal user');

  const stats = await req('/admin/stats', {}, adminToken);
  assert(stats.status === 200 && stats.data.users >= 2 && stats.data.topics === 9, 'admin stats');

  const cats = await req('/admin/analytics/categories', {}, adminToken);
  assert(cats.status === 200 && cats.data.length >= 3, 'admin category analytics');

  const customId = 'api_test_topic_' + Date.now();
  const createdTopic = await req('/admin/topics', { method: 'POST', body: JSON.stringify({ id: customId, category: 'Consumer Rights', icon: '📘', order: 99, title: { en: 'API Test', ta: 'சோதனை' }, summary: { en: 'Test', ta: 'சோதனை' }, content: { en: 'Test body', ta: 'சோதனை' } }) }, adminToken);
  assert(createdTopic.status === 201 && createdTopic.data.id === customId, 'admin creates bilingual topic');
  const deletedTopic = await req(`/admin/topics/${customId}`, { method: 'DELETE' }, adminToken);
  assert(deletedTopic.status === 200, 'admin deletes topic');

  const users = await req('/admin/users', {}, adminToken);
  assert(users.status === 200 && users.data.length >= 2, 'admin users list');

  const target = users.data.find(u => u.email === email);
  const role = await req(`/admin/users/${target._id}/role`, { method: 'PUT', body: JSON.stringify({ role: 'admin' }) }, adminToken);
  assert(role.status === 200 && role.data.role === 'admin', 'admin change role');

  const fbs = await req('/admin/feedbacks', {}, adminToken);
  assert(fbs.status === 200 && fbs.data.length >= 1, 'admin feedbacks');

  const del = await req(`/admin/users/${target._id}`, { method: 'DELETE' }, adminToken);
  assert(del.status === 200, 'admin delete user');

  const html = await fetch('http://127.0.0.1:5000/');
  const htmlText = await html.text();
  assert(html.status === 200 && htmlText.includes('BUYWISE'), 'serves built frontend');

  console.log('ALL API TESTS PASSED');
})().catch(e => { console.error(e.message); process.exit(1); });

