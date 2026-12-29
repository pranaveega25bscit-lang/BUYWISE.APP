import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function PwaStatus() {
  const { t } = useLanguage();
  const [offline, setOffline] = useState(!navigator.onLine);
  const [deferred, setDeferred] = useState(null);

  useEffect(() => {
    const on = () => setOffline(false);
    const off = () => setOffline(true);
    const onPrompt = (e) => { e.preventDefault(); setDeferred(e); };
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    window.addEventListener('beforeinstallprompt', onPrompt);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
      window.removeEventListener('beforeinstallprompt', onPrompt);
    };
  }, []);

  const install = async () => {
    if (!deferred) return;
    deferred.prompt();
    await deferred.userChoice;
    setDeferred(null);
  };

  return (
    <div className="pwa-bar">
      {offline && <div className="pwa-offline">⚡ {t('offlineReady')} — cached topics & quizzes available</div>}
      {deferred && <button className="btn btn-primary btn-sm" onClick={install}>Install BUYWISE App</button>}
    </div>
  );
}
