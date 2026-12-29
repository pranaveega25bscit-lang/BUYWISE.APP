import { useState, useEffect } from 'react';
import api, { getErrorMessage } from '../services/api';
import { useLanguage } from '../context/LanguageContext';

export default function AdminContent({ onChanged }) {
  const { pick } = useLanguage();
  const [topics, setTopics] = useState([]);
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');
  const [form, setForm] = useState({ id: '', category: 'Consumer Rights', titleEn: '', summaryEn: '', contentEn: '', titleTa: '', summaryTa: '', contentTa: '', icon: '📘', order: 10 });

  const load = async () => {
    try { const { data } = await api.get('/admin/topics'); setTopics(data); }
    catch (err) { setError(getErrorMessage(err)); }
  };
  useEffect(() => { load(); }, []);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const create = async (e) => {
    e.preventDefault(); setError(''); setMsg('');
    try {
      await api.post('/admin/topics', {
        id: form.id, category: form.category, icon: form.icon, order: Number(form.order),
        title: { en: form.titleEn, ta: form.titleTa || form.titleEn },
        summary: { en: form.summaryEn, ta: form.summaryTa || form.summaryEn },
        content: { en: form.contentEn, ta: form.contentTa || form.contentEn }
      });
      setMsg('Topic created');
      setForm({ id: '', category: 'Consumer Rights', titleEn: '', summaryEn: '', contentEn: '', titleTa: '', summaryTa: '', contentTa: '', icon: '📘', order: 10 });
      await load();
      if (onChanged) onChanged();
    } catch (err) { setError(getErrorMessage(err)); }
  };
  const remove = async (id) => {
    if (!window.confirm(`Delete topic "${id}" and its quiz?`)) return;
    try { await api.delete(`/admin/topics/${id}`); await load(); if (onChanged) onChanged(); }
    catch (err) { setError(getErrorMessage(err)); }
  };

  return (
    <div>
      {error && <div className="alert alert-error">{error}</div>}
      {msg && <div className="alert alert-success">{msg}</div>}
      <div className="card section">
        <h3>Add New Topic (English + Tamil)</h3>
        <form onSubmit={create} className="form">
          <div className="two-col">
            <label>Topic ID (slug)<input value={form.id} onChange={set('id')} placeholder="safe-payments-tips" required /></label>
            <label>Category<input value={form.category} onChange={set('category')} required /></label>
            <label>Icon<input value={form.icon} onChange={set('icon')} /></label>
            <label>Order<input type="number" value={form.order} onChange={set('order')} /></label>
            <label>Title (English)<input value={form.titleEn} onChange={set('titleEn')} required /></label>
            <label>Title (Tamil)<input value={form.titleTa} onChange={set('titleTa')} /></label>
          </div>
          <label>Summary (English)<input value={form.summaryEn} onChange={set('summaryEn')} required /></label>
          <label>Summary (Tamil)<input value={form.summaryTa} onChange={set('summaryTa')} /></label>
          <label>Content (English)<textarea rows="4" value={form.contentEn} onChange={set('contentEn')} required /></label>
          <label>Content (Tamil)<textarea rows="4" value={form.contentTa} onChange={set('contentTa')} /></label>
          <button className="btn btn-primary" type="submit">Create Topic</button>
        </form>
      </div>
      <div className="card table-wrap">
        <table>
          <thead><tr><th>Icon</th><th>Title</th><th>Category</th><th>ID</th><th></th></tr></thead>
          <tbody>
            {topics.map(tp => (
              <tr key={tp.id}>
                <td>{tp.icon}</td>
                <td>{pick(tp.title)}</td>
                <td>{tp.category}</td>
                <td><code>{tp.id}</code></td>
                <td><button className="btn btn-danger btn-sm" onClick={() => remove(tp.id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
