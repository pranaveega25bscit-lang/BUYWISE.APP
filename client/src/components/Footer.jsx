import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="brand"><span className="brand-mark">BW</span><span className="brand-text">{t('appName')}</span></div>
          <p className="muted">{t('tagline')}</p>
        </div>
        <div>
          <h4>{t('helplines')}</h4>
          <p>{t('nch')}</p>
          <p>{t('cyber')}</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <p><Link to="/learn">{t('learn')}</Link> · <Link to="/quizzes">{t('quizzes')}</Link></p>
          <p className="offline-badge">✓ {t('offlineReady')}</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <small>© {new Date().getFullYear()} BUYWISE. {t('legalNotice')}</small>
      </div>
    </footer>
  );
}
