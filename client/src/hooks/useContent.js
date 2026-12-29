import { useState, useEffect } from 'react';
import api from '../services/api';
import { saveCache, loadCache } from '../services/offlineStore';

export function useTopics(query = '', category = '') {
  const [topics, setTopics] = useState(() => loadCache('topics') || []);
  const [loading, setLoading] = useState(true);
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    let active = true;
    const params = {};
    if (query) params.q = query;
    if (category) params.category = category;
    api.get('/topics', { params })
      .then(({ data }) => {
        if (!active) return;
        setTopics(data);
        setOffline(false);
        if (!query && !category) saveCache('topics', data);
      })
      .catch(() => {
        if (!active) return;
        setOffline(true);
        const cached = loadCache('topics') || [];
        const filtered = cached.filter(tp => {
          const matchCat = !category || tp.category === category;
          const matchQ = !query || JSON.stringify(tp.title).toLowerCase().includes(query.toLowerCase())
            || JSON.stringify(tp.summary).toLowerCase().includes(query.toLowerCase())
            || tp.category.toLowerCase().includes(query.toLowerCase());
          return matchCat && matchQ;
        });
        setTopics(filtered);
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [query, category]);

  return { topics, loading, offline };
}

export function useQuizzes() {
  const [quizzes, setQuizzes] = useState(() => loadCache('quizzes') || []);
  useEffect(() => {
    api.get('/quizzes')
      .then(({ data }) => { setQuizzes(data); saveCache('quizzes', data); })
      .catch(() => {});
  }, []);
  return quizzes;
}
