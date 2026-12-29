import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { t, setLang, lang } = useLanguage();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand">
          <span className="brand-mark">BW</span>
          <span className="brand-text">{t('appName')}</span>
        </Link>
        <button className="nav-toggle" aria-label="Menu" aria-expanded="false" onClick={(e) => { const nav = document.querySelector('.nav-links'); nav.classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', nav.classList.contains('open') ? 'true' : 'false'); }}>☰</button>
        <nav className="nav-links">
          <NavLink to="/" end>{t('home')}</NavLink>
          <NavLink to="/learn">{t('learn')}</NavLink>
          <NavLink to="/quizzes">{t('quizzes')}</NavLink>
          <NavLink to="/complaint">{t('complaintTool')}</NavLink>
          {user && <NavLink to="/dashboard">{t('dashboard')}</NavLink>}
          {user && user.role === 'admin' && <NavLink to="/admin">{t('admin')}</NavLink>}
        </nav>
        <div className="nav-actions">
          <select className="lang-select" aria-label={t('selectLanguage')} value={lang} onChange={e => setLang(e.target.value)}>
            <option value="en">English</option>
            <option value="ta">தமிழ்</option>
          </select>
          {user ? (
            <button className="btn btn-ghost btn-sm" onClick={handleLogout}>{t('logout')}</button>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">{t('login')}</Link>
              <Link to="/register" className="btn btn-primary btn-sm">{t('register')}</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
