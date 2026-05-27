import { useEffect } from 'react';
import { useStore } from '../store/useStore';

export const useAchievements = () => {
  const { 
    streak, 
    level, 
    badges, 
    earnBadge, 
    dailyMiniGamesPlayed 
  } = useStore();

  useEffect(() => {
    // Check for streak badges
    if (streak >= 7) earnBadge('centered', 'Centered (7-day streak)');
    if (streak >= 30) earnBadge('zen_master', 'Zen Master (30-day streak)');
    if (streak >= 100) earnBadge('unstoppable', 'Unstoppable (100-day streak)');

    // Check for level badges
    if (level >= 10) earnBadge('level_up', 'Level Up (Level 10)');
    if (level >= 50) earnBadge('legendary', 'Legendary (Level 50)');

    // Check for mini-game badges
    if (dailyMiniGamesPlayed >= 3) {
      // This is more complex if we want "30 minutes", but let's say 3 games
      // earnBadge('deep_diver', 'Deep Diver');
    }
  }, [streak, level, dailyMiniGamesPlayed]);

  return { badges };
};
