import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTopics } from '../hooks/useContent';
import { loadCache } from '../services/offlineStore';
import { useTopicActions } from '../hooks/useTopicActions';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import TopicCard from '../components/TopicCard';

export default function Learn() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') || '');
  const [category, setCategory] = useState(params.get('category') || '');

  useEffect(() => {
    const next = new URLSearchParams();
    if (query.trim()) next.set('q', query.trim());
    if (category) next.set('category', category);
    setParams(next, { replace: true });
  }, [query, category, setParams]);
  const { topics, loading, offline } = useTopics(query, category);
  const { user } = useAuth();
  const { t } = useLanguage();
  const { toggleBookmark, toggleComplete } = useTopicActions();

  const categories = useMemo(() => [...new Set(((loadCache('topics') || topics) || []).map(x => x.category))], [topics]);
  const [error, setError] = useState('');

  const handleBookmark = async (id) => { try { await toggleBookmark(id); } catch (e) { setError(e.message); } };
  const handleComplete = async (id) => { try { await toggleComplete(id); } catch (e) { setError(e.message); } };

  return (
    <div className="container section">
      <div className="section-head"><h1>{t('learn')}</h1>{offline && <span className="badge badge-warn">{t('offlineReady')}</span>}</div>
      <div className="toolbar card">
        <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder={t('searchPlaceholder')} />
        <div className="chips">
          <button className={`chip ${category === '' ? 'active' : ''}`} onClick={() => setCategory('')}>{t('all')}</button>
          {categories.map(c => <button key={c} className={`chip ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>{c}</button>)}
        </div>
      </div>
      {error && <div className="alert alert-error">{error}</div>}
      {loading && <p className="muted">{t('learn')}...</p>}
      {!loading && topics.length === 0 && <p className="muted">{t('searchPlaceholder')}</p>}
      <div className="grid-3">
        {topics.map(topic => (
          <TopicCard key={topic.id} topic={topic}
            isBookmarked={(user?.bookmarks || []).includes(topic.id)}
            isCompleted={(user?.progress || []).some(p => p.topicId === topic.id && p.completed)}
            onToggleBookmark={handleBookmark} onToggleComplete={handleComplete} />
        ))}
      </div>
    </div>
  );
}
