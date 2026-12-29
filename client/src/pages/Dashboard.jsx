import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api, { getErrorMessage, getApiBase, setApiBase } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useTopics } from '../hooks/useContent';
import { useTopicActions } from '../hooks/useTopicActions';
import TopicCard from '../components/TopicCard';
import { getOfflineQueue, clearOfflineQueue } from '../services/offlineStore';

export default function Dashboard() {
  const { user, setUser } = useAuth();
  const { t, pick } = useLanguage();
  const { topics } = useTopics();
  const { toggleBookmark, toggleComplete } = useTopicActions();
  const [name, setName] = useState(user?.name || '');
  const [language, setLanguage] = useState(user?.language || 'en');
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const [fbMsg, setFbMsg] = useState('');
  const [serverUrl, setServerUrl] = useState(getApiBase());
  const [serverMsg, setServerMsg] = useState('');

  useEffect(() => {
    const queue = getOfflineQueue();
    if (queue.length && navigator.onLine) {
      (async () => {
        for (const item of queue) {
          try {
            if (item.type === 'bookmark') await api.post('/progress/bookmark', { topicId: item.topicId });
            if (item.type === 'complete') await api.post('/progress/complete', { topicId: item.topicId });
            if (item.type === 'quiz') await api.post(`/quizzes/${item.topicId}/submit`, { answers: item.answers });
          } catch {}
        }
        clearOfflineQueue();
      })();
    }
  }, []);

  if (!user) return <div className="container section"><div className="card"><h2>{t('login')}</h2><Link to="/login" className="btn btn-primary">{t('signIn')}</Link></div></div>;

  const progress = user.progress || [];
  const bookmarks = user.bookmarks || [];
  const completedCount = progress.filter(p => p.completed).length;
  const quizAttempts = progress.filter(p => p.total > 0).length;
  const scored = progress.filter(p => p.total > 0);
  const avgScore = scored.length ? Math.round(scored.reduce((s, p) => s + (p.score / p.total) * 100, 0) / scored.length) : 0;
  const pct = topics.length ? Math.round((completedCount / topics.length) * 100) : 0;
  const history = user.quizHistory || [];

  const downloadCertificate = () => {
    const lines = [
      'BUYWISE - Legal Awareness for Online Shopping',
      '=============================================',
      `Certificate of Learning Progress`,
      `Awarded to: ${user.name} (${user.email})`,
      `Date: ${new Date().toLocaleDateString()}`,
      `Topics completed: ${completedCount} / ${topics.length}`,
      `Quizzes attempted: ${history.length}`,
      `Average score: ${avgScore}%`,
      '',
      'Quiz History:',
      ...history.map((h, i) => `${i + 1}. ${h.topicId}: ${h.score}/${h.total} (${h.percent}%) - ${new Date(h.takenAt).toLocaleString()}`),
      '',
      t('legalNotice')
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'BUYWISE-progress-certificate.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const saveProfile = async (e) => {
    e.preventDefault(); setMsg(''); setError('');
    try {
      const { data } = await api.put('/auth/profile', { name, language });
      setUser(data.user);
      setMsg(t('profileUpdated'));
    } catch (err) { setError(getErrorMessage(err)); }
  };

  const sendFeedback = async (e) => {
    e.preventDefault(); setFbMsg('');
    try {
      await api.post('/feedback', { message: feedback });
      setFeedback('');
      setFbMsg(t('thankYou'));
    } catch (err) { setFbMsg(getErrorMessage(err)); }
  };

  return (
    <div className="container section">
      <div className="section-head"><h1>{t('progress')}</h1><span className="badge">{user.role}</span></div>
      <div className="stats-grid">
        <div className="stat-card card"><span className="stat-value">{pct}%</span><span className="stat-label">{t('overallProgress')}</span></div>
        <div className="stat-card card"><span className="stat-value">{completedCount}/{topics.length}</span><span className="stat-label">{t('topicsCompleted')}</span></div>
        <div className="stat-card card"><span className="stat-value">{quizAttempts}</span><span className="stat-label">{t('quizzesTaken')}</span></div>
        <div className="stat-card card"><span className="stat-value">{avgScore}%</span><span className="stat-label">{t('avgScore')}</span></div>
      </div>

      <div className="progress-bar-wrap"><div className="progress-bar" style={{ width: `${pct}%` }} /></div>
      <div className="row gap" style={{ marginBottom: '1.5rem' }}>
        <button className="btn btn-outline btn-sm" onClick={downloadCertificate}>Download Progress Certificate</button>
      </div>

      <div className="two-col">
        <div className="card">
          <h3>{t('bookmarksTitle')}</h3>
          {bookmarks.length === 0 ? <p className="muted">{t('noBookmarks')}</p> : (
            <ul className="list">
              {bookmarks.map(id => {
                const tp = topics.find(x => x.id === id);
                return tp ? <li key={id}><Link to={`/learn`}>{pick(tp.title)}</Link> <button className="btn btn-link" onClick={() => toggleBookmark(id)}>☆</button></li> : null;
              })}
            </ul>
          )}
        </div>
        <div className="card">
          <h3>{t('saveProfile')}</h3>
          {msg && <div className="alert alert-success">{msg}</div>}
          {error && <div className="alert alert-error">{error}</div>}
          <form onSubmit={saveProfile} className="form">
            <label>{t('name')}<input value={name} onChange={e => setName(e.target.value)} required /></label>
            <label>{t('selectLanguage')}
              <select value={language} onChange={e => setLanguage(e.target.value)}>
                <option value="en">{t('english')}</option>
                <option value="ta">{t('tamil')}</option>
              </select>
            </label>
            <button className="btn btn-primary" type="submit">{t('saveProfile')}</button>
          </form>
        </div>
      </div>

      <div className="card section">
        <h3>Server Connection (Android / Wi-Fi)</h3>
        <p className="muted small">Enter the PC LAN address shown by start.bat, e.g. http://10.186.118.210:5000/api</p>
        {serverMsg && <div className="alert alert-success">{serverMsg}</div>}
        <form onSubmit={(e) => { e.preventDefault(); setApiBase(serverUrl); setServerMsg('Server URL saved'); }} className="form">
          <input value={serverUrl} onChange={e => setServerUrl(e.target.value)} placeholder="http://192.168.1.10:5000/api" />
          <div className="row gap">
            <button className="btn btn-primary" type="submit">Save Server URL</button>
            <button className="btn btn-outline" type="button" onClick={() => { setApiBase(''); setServerUrl(getApiBase()); setServerMsg('Using default server'); }}>Reset</button>
          </div>
        </form>
      </div>

      <div className="card section">
        <h3>{t('feedback')}</h3>
        {fbMsg && <div className="alert alert-success">{fbMsg}</div>}
        <form onSubmit={sendFeedback} className="form">
          <textarea rows="3" value={feedback} onChange={e => setFeedback(e.target.value)} placeholder={t('feedbackPlaceholder')} required />
          <button className="btn btn-primary" type="submit">{t('sendFeedback')}</button>
        </form>
      </div>

      {history.length > 0 && (
        <div className="card section">
          <h3>Recent Quiz Attempts</h3>
          <ul className="list">
            {history.slice(-8).reverse().map((h, i) => (
              <li key={i}><span>{h.topicId}</span><span className="badge">{h.percent}%</span></li>
            ))}
          </ul>
        </div>
      )}

      <div className="section-head"><h2>{t('exploreTopics')}</h2></div>
      <div className="grid-3">
        {topics.map(topic => (
          <TopicCard key={topic.id} topic={topic}
            isBookmarked={bookmarks.includes(topic.id)}
            isCompleted={progress.some(p => p.topicId === topic.id && p.completed)}
            onToggleBookmark={async (id) => { try { await toggleBookmark(id); } catch {} }}
            onToggleComplete={async (id) => { try { await toggleComplete(id); } catch {} }} />
        ))}
      </div>
    </div>
  );
}
