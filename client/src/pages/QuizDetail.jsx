import { useParams, Link } from 'react-router-dom';
import { useQuizzes, useTopics } from '../hooks/useContent';
import { useLanguage } from '../context/LanguageContext';
import QuizRunner from '../components/QuizRunner';

export default function QuizDetail() {
  const { topicId } = useParams();
  const quizzes = useQuizzes();
  const { topics } = useTopics();
  const { t, pick } = useLanguage();
  const quiz = quizzes.find(q => q.topicId === topicId);
  const topic = topics.find(tp => tp.id === topicId);

  return (
    <div className="container section narrow">
      <Link to="/quizzes" className="btn btn-link">← {t('back')}</Link>
      {quiz ? (
        <>
          <div className="section-head"><h1>{pick(quiz.title)}</h1></div>
          {topic && <p className="muted">{pick(topic.summary)}</p>}
          <QuizRunner quiz={quiz} />
        </>
      ) : <div className="card">{t('quizzes')} — {t('searchPlaceholder')}</div>}
    </div>
  );
}
