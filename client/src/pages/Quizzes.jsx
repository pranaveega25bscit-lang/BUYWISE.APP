import { Link } from 'react-router-dom';
import { useQuizzes } from '../hooks/useContent';
import { useLanguage } from '../context/LanguageContext';
import { loadCache } from '../services/offlineStore';

export default function Quizzes() {
  const quizzes = useQuizzes();
  const { t, pick } = useLanguage();
  const topics = loadCache('topics') || [];
  const titleById = Object.fromEntries(topics.map(tp => [tp.id, pick(tp.title)]));

  return (
    <div className="container section">
      <div className="section-head"><h1>{t('quizzes')}</h1></div>
      <div className="grid-3">
        {quizzes.map(quiz => (
          <div className="card quiz-tile" key={quiz.topicId}>
            <div className="quiz-tile-icon">🧠</div>
            <span className="badge">{quiz.questions.length} {t('question')}{quiz.questions.length > 1 ? 's' : ''}</span>
            <h3>{pick(quiz.title)}</h3>
            <p className="muted">{titleById[quiz.topicId] || quiz.topicId}</p>
            <Link to={`/quiz/${quiz.topicId}`} className="btn btn-primary">{t('startQuiz')}</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
