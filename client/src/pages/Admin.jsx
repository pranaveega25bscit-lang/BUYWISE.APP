import { useState, useEffect } from 'react';
import api, { getErrorMessage } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import AdminContent from '../components/AdminContent';
import { downloadUsersCsv } from '../services/csvExport';

export default function Admin() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [error, setError] = useState('');
  const [tab, setTab] = useState('overview');
  const [categories, setCategories] = useState([]);

  const load = async () => {
    try {
      const [s, u, f, c] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/users'),
        api.get('/admin/feedbacks'),
        api.get('/admin/analytics/categories')
      ]);
      setStats(s.data);
      setUsers(u.data);
      setFeedbacks(f.data);
      setCategories(c.data);
    } catch (err) { setError(getErrorMessage(err)); }
  };

  useEffect(() => { if (user && user.role === 'admin') load(); }, [user]);

  if (!user || user.role !== 'admin') {
    return <div className="container section"><div className="card"><h2>{t('admin')}</h2><p className="muted">403 — {t('admin')}</p></div></div>;
  }

  const changeRole = async (id, role) => {
    try { await api.put(`/admin/users/${id}/role`, { role }); load(); }
    catch (err) { setError(getErrorMessage(err)); }
  };

  const deleteUser = async (id) => {
    if (!window.confirm(t('confirmDelete'))) return;
    try { await api.delete(`/admin/users/${id}`); load(); }
    catch (err) { setError(getErrorMessage(err)); }
  };

  return (
    <div className="container section">
      <div className="section-head"><h1>{t('adminDashboard')}</h1></div>
      {error && <div className="alert alert-error">{error}</div>}
      <div className="chips">
        <button className={`chip ${tab === 'overview' ? 'active' : ''}`} onClick={() => setTab('overview')}>{t('progress')}</button>
        <button className={`chip ${tab === 'users' ? 'active' : ''}`} onClick={() => setTab('users')}>{t('manageUsers')}</button>
        <button className={`chip ${tab === 'feedback' ? 'active' : ''}`} onClick={() => setTab('feedback')}>{t('feedback')}</button>
        <button className={`chip ${tab === 'content' ? 'active' : ''}`} onClick={() => setTab('content')}>{t('content')}</button>
      </div>

      {tab === 'overview' && stats && (
        <>
          <div className="stats-grid">
            <div className="stat-card card"><span className="stat-value">{stats.users}</span><span className="stat-label">{t('totalUsers')}</span></div>
            <div className="stat-card card"><span className="stat-value">{stats.topics}</span><span className="stat-label">{t('totalTopics')}</span></div>
            <div className="stat-card card"><span className="stat-value">{stats.quizzes}</span><span className="stat-label">{t('totalQuizzes')}</span></div>
            <div className="stat-card card"><span className="stat-value">{stats.feedbacks}</span><span className="stat-label">{t('feedbackCount')}</span></div>
          </div>
          <div className="card">
            <h3>{t('categories')}</h3>
            <ul className="list">{categories.map(c => <li key={c.category}><span>{c.category}</span><span className="badge">{c.count}</span></li>)}</ul>
          </div>
          <div className="card section">
            <h3>{t('recentUsers')}</h3>
            <ul className="list">{stats.recentUsers.map(u => <li key={u._id}>{u.name} — {u.email} <span className="badge">{u.role}</span></li>)}</ul>
          </div>
        </>
      )}

      {tab === 'users' && (
        <div className="card table-wrap">
          <div className="section-head"><h3>{t('manageUsers')}</h3><button className="btn btn-outline btn-sm" onClick={() => downloadUsersCsv(users)}>{t('exportCsv')}</button></div>
          <table>
            <thead><tr><th>{t('name')}</th><th>{t('email')}</th><th>{t('role')}</th><th>{t('progress')}</th><th></th></tr></thead>
            <tbody>
              {users.map(u => (
                <tr key={u._id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>
                    <select value={u.role} onChange={e => changeRole(u._id, e.target.value)}>
                      <option value="user">user</option><option value="admin">admin</option>
                    </select>
                  </td>
                  <td>{(u.progress || []).filter(p => p.completed).length}</td>
                  <td><button className="btn btn-danger btn-sm" onClick={() => deleteUser(u._id)}>{t('delete')}</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'content' && <AdminContent />}

      {tab === 'feedback' && (
        <div className="card">
          {feedbacks.length === 0 ? <p className="muted">{t('feedback')}</p> :
            <ul className="list">{feedbacks.map(f => (
              <li key={f._id}><strong>{f.name || f.user?.name || 'User'}</strong>: {f.message} <small className="muted">{new Date(f.createdAt).toLocaleString()}</small></li>
            ))}</ul>}
        </div>
      )}
    </div>
  );
}
