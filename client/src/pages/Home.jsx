import { Link } from 'react-router-dom';
import { useTopics } from '../hooks/useContent';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useTopicActions } from '../hooks/useTopicActions';
import TopicCard from '../components/TopicCard';
import FaqAccordion from '../components/FaqAccordion';

export default function Home() {
  const { topics } = useTopics();
  const { t } = useLanguage();
  const { user } = useAuth();
  const { toggleBookmark, toggleComplete } = useTopicActions();

  const handleBookmark = async (id) => { try { await toggleBookmark(id); } catch {} };
  const handleComplete = async (id) => { try { await toggleComplete(id); } catch {} };

  return (
    <div>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-content">
            <span className="hero-pill">⚖️ {t('tagline')}</span>
            <h1>{t('welcome')}</h1>
            <p>{t('heroSub')}</p>
            <div className="row gap">
              <Link to="/learn" className="btn btn-primary btn-lg">{t('startLearning')}</Link>
              <Link to="/quizzes" className="btn btn-light btn-lg">{t('takeQuiz')}</Link>
            </div>
            {!user && <p className="hero-hint"><Link to="/register">{t('createAccount')}</Link> → {t('progress')}</p>}
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-card art-1">⚖️</div>
            <div className="art-card art-2">🛡️</div>
            <div className="art-card art-3">📦</div>
            <div className="art-card art-4">🏛️</div>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <h2>{t('exploreTopics')}</h2>
          <Link to="/learn" className="btn btn-link">{t('all')} →</Link>
        </div>
        <div className="grid-3">
          {topics.slice(0, 6).map(topic => (
            <TopicCard key={topic.id} topic={topic}
              isBookmarked={(user?.bookmarks || []).includes(topic.id)}
              isCompleted={(user?.progress || []).some(p => p.topicId === topic.id && p.completed)}
              onToggleBookmark={handleBookmark} onToggleComplete={handleComplete} />
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="section-head"><h2>{t('faq')}</h2></div>
        <FaqAccordion />
      </section>

      <section className="container section">
        <div className="helpline-banner card">
          <div>
            <h3>{t('helplines')}</h3>
            <p>{t('nch')} · {t('cyber')}</p>
          </div>
          <Link to="/learn" className="btn btn-primary">{t('learn')}</Link>
        </div>
      </section>
    </div>
  );
}
