import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { getErrorMessage } from '../services/api';

export default function TopicCard({ topic, isBookmarked, isCompleted, onToggleBookmark, onToggleComplete }) {
  const { t, pick } = useLanguage();
  const { user } = useAuth();
  const [expanded, setExpanded] = useState(false);
  const hasQuiz = true;

  const handleBookmark = async () => {
    if (!user) return;
    await onToggleBookmark(topic.id);
  };

  return (
    <article className="card topic-card">
      <div className="topic-head">
        <span className="topic-icon">{topic.icon || '📘'}</span>
        <div className="topic-head-text">
          <span className="badge">{topic.category}</span>
          <h3>{pick(topic.title)}</h3>
        </div>
      </div>
      <p className="muted">{pick(topic.summary)}</p>
      {expanded && <div className="topic-content">{pick(topic.content).split('\n').map((line, i) => <p key={i}>{line}</p>)}</div>}
      <div className="topic-actions">
        <button className="btn btn-link" onClick={() => setExpanded(!expanded)}>
          {expanded ? '−' : '+'} {t('readMore')}
        </button>
        <Link to={`/quiz/${topic.id}`} className="btn btn-outline btn-sm">{t('startQuiz')}</Link>
        <button className={`icon-btn ${isBookmarked ? 'active' : ''}`} title={t('bookmark')} onClick={handleBookmark}>
          {isBookmarked ? '★' : '☆'}
        </button>
        {user && (
          <button className={`icon-btn ${isCompleted ? 'active' : ''}`} title={t('markComplete')} onClick={() => onToggleComplete(topic.id)}>
            {isCompleted ? '✓' : '○'}
          </button>
        )}
      </div>
    </article>
  );
}
