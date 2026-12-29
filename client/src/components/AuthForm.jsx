import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { getErrorMessage } from '../services/api';

export default function AuthForm({ mode }) {
  const isRegister = mode === 'register';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isRegister) await register(name, email, password);
      else await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrap container">
      <div className="auth-card card">
        <h1>{isRegister ? t('createAccount') : t('signIn')}</h1>
        <p className="muted">{t('tagline')}</p>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit} className="form">
          {isRegister && (
            <label>{t('name')}
              <input type="text" value={name} onChange={e => setName(e.target.value)} required minLength={2} />
            </label>
          )}
          <label>{t('email')}
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          </label>
          <label>{t('password')}
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength={6} />
          </label>
          <button className="btn btn-primary btn-block" disabled={loading} type="submit">
            {loading ? '...' : isRegister ? t('signUp') : t('signIn')}
          </button>
        </form>
        <p className="auth-switch">
          {isRegister ? t('alreadyAccount') : t('noAccount')}{' '}
          <a href={isRegister ? '/login' : '/register'}>{isRegister ? t('signIn') : t('signUp')}</a>
        </p>
      </div>
    </div>
  );
}
