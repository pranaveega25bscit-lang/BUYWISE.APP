import { useState } from 'react';
import { Link } from 'react-router-dom';
import api, { getErrorMessage } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { saveOfflineProgress } from '../services/offlineStore';

export default function QuizRunner({ quiz, onFinished }) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [review, setReview] = useState(false);
  const [error, setError] = useState('');
  const { user, refreshUser } = useAuth();
  const { t, pick } = useLanguage();


  const questions = quiz.questions || [];
  const current = questions[index];

  const choose = (optIdx) => {
    const next = [...answers];
    next[index] = optIdx;
    setAnswers(next);
  };

  const handleSubmit = async () => {
    setError('');
    let score = 0;
    questions.forEach((q, i) => { if (answers[i] === q.answerIndex) score++; });
    const total = questions.length;
    try {
      const { data } = await api.post(`/quizzes/${quiz.topicId}/submit`, { answers });
      setResult(data);
      if (user) await refreshUser();
      if (onFinished) onFinished(data);
    } catch (err) {
      if (!navigator.onLine) {
        saveOfflineProgress({ type: 'quiz', topicId: quiz.topicId, answers });
        setResult({ score, total, percent: Math.round((score / total) * 100), offline: true });
      } else {
        setError(getErrorMessage(err));
      }
    }
  };

  if (result) {
    return (
      <div className="card quiz-result">
        <div className="result-score">{result.percent}%</div>
        <h2>{t('result')}</h2>
        <p>{t('score')}: {result.score} / {result.total}</p>
        {result.percent >= 60 ? <p className="success-text">{t('wellDone')}</p> : <p className="muted">{t('tryAgain')}</p>}
        {result.offline && <p className="muted">{t('offlineReady')} — result saved locally</p>}
        <div className="row gap">
          <button className="btn btn-outline" onClick={() => setReview(!review)}>{review ? t('hideReview') : t('reviewAnswers')}</button>
          <button className="btn btn-primary" onClick={() => { setIndex(0); setAnswers([]); setResult(null); setReview(false); }}>{t('restart')}</button>
          <Link to="/quizzes" className="btn btn-outline">{t('quizzes')}</Link>
        </div>
        {review && (
          <div className="review-list section">
            {questions.map((q, i) => (
              <div className="review-item" key={i}>
                <strong>{i + 1}. {pick(q.q)}</strong>
                <p className={answers[i] === q.answerIndex ? 'success-text small' : 'small'}>{t('yourAnswer')}: {answers[i] != null ? pick(q.options[answers[i]]) : '—'}</p>
                <p className="success-text small">{t('correctAnswer')}: {pick(q.options[q.answerIndex])}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (!current) return <div className="card">{t('noAccount')}</div>;

  return (
    <div className="card quiz-card">
      <div className="quiz-meta"><span>{t('question')} {index + 1} {t('of')} {questions.length}</span></div>
      <h2>{pick(current.q)}</h2>
      <div className="options">
        {current.options.map((opt, i) => (
          <button key={i} className={`option ${answers[index] === i ? 'selected' : ''}`} onClick={() => choose(i)}>
            <span className="option-letter">{String.fromCharCode(65 + i)}</span>
            {pick(opt)}
          </button>
        ))}
      </div>
      {error && <div className="alert alert-error">{error}</div>}
      {!user && <p className="muted small">{t('guestQuizNote')} <Link to="/login">{t('login')}</Link></p>}
      <div className="quiz-nav">
        <button className="btn btn-outline" disabled={index === 0} onClick={() => setIndex(index - 1)}>{t('previous')}</button>
        {index < questions.length - 1 ? (
          <button className="btn btn-primary" onClick={() => setIndex(index + 1)}>{t('next')}</button>
        ) : (
          <button className="btn btn-primary" onClick={handleSubmit}>{t('submit')}</button>
        )}
      </div>
    </div>
  );
}
