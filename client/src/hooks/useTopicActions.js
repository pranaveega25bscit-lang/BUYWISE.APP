import { useCallback } from 'react';
import api, { getErrorMessage } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { saveOfflineProgress } from '../services/offlineStore';

export function useTopicActions() {
  const { user, refreshUser } = useAuth();

  const toggleBookmark = useCallback(async (topicId) => {
    if (!user) return null;
    try {
      const { data } = await api.post('/progress/bookmark', { topicId });
      await refreshUser();
      return data.bookmarks;
    } catch (err) {
      if (!navigator.onLine) {
        saveOfflineProgress({ type: 'bookmark', topicId });
        const current = user.bookmarks || [];
        return current.includes(topicId) ? current.filter(x => x !== topicId) : [...current, topicId];
      }
      throw new Error(getErrorMessage(err));
    }
  }, [user, refreshUser]);

  const toggleComplete = useCallback(async (topicId) => {
    if (!user) return null;
    try {
      const { data } = await api.post('/progress/complete', { topicId });
      await refreshUser();
      return data.progress;
    } catch (err) {
      if (!navigator.onLine) {
        saveOfflineProgress({ type: 'complete', topicId });
        return user.progress || [];
      }
      throw new Error(getErrorMessage(err));
    }
  }, [user, refreshUser]);

  return { toggleBookmark, toggleComplete };
}
