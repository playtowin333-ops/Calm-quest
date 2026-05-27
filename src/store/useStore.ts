import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Niche = 'Christian' | 'Entrepreneur' | 'Anxiety' | null;
export type Companion = 'Luna' | 'Pebble' | 'Nimbus' | null;

export interface Badge {
  id: string;
  title: string;
  earnedAt: string;
}

interface AppState {
  // User Data
  user: any | null;
  niche: Niche;
  companion: Companion;
  companionName: string;
  level: number;
  xp: number;
  streak: number;
  gems: number;
  isOnboarded: boolean;
  badges: Badge[];
  lastCheckIn: string | null; // ISO Date
  dailyMiniGamesPlayed: number;
  isPremium: boolean;
  
  // Actions
  setUser: (user: any) => void;
  setNiche: (niche: Niche) => void;
  setCompanion: (companion: Companion) => void;
  setCompanionName: (name: string) => void;
  completeOnboarding: () => void;
  addXP: (amount: number) => void;
  addGems: (amount: number) => void;
  spendGems: (amount: number) => boolean;
  incrementStreak: () => void;
  resetProgress: () => void;
  earnBadge: (id: string, title: string) => void;
  performMoodCheckIn: () => void;
  completeMiniGame: () => void;
  completeDailyQuest: () => void;
  setPremium: (isPremium: boolean) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: null,
      niche: null,
      companion: null,
      companionName: '',
      level: 1,
      xp: 0,
      streak: 0,
      gems: 0,
      isOnboarded: false,
      badges: [],
      lastCheckIn: null,
      dailyMiniGamesPlayed: 0,
      isPremium: false,

      setUser: (user) => set({ user }),
      setNiche: (niche) => set({ niche }),
      setCompanion: (companion) => set({ companion }),
      setCompanionName: (companionName) => set({ companionName }),
      completeOnboarding: () => set({ isOnboarded: true }),
      
      addXP: (amount) => set((state) => {
        let multiplier = 1;
        if (state.streak >= 30) multiplier = 1.25;
        else if (state.streak >= 14) multiplier = 1.15;
        else if (state.streak >= 7) multiplier = 1.10;
        else if (state.streak >= 3) multiplier = 1.05;

        const totalXP = state.xp + (amount * multiplier);
        const newLevel = Math.floor(totalXP / 1000) + 1;
        
        // Check for level up gems
        let gemsToAdd = 0;
        if (newLevel > state.level) {
          gemsToAdd = (newLevel - state.level) * 50;
        }

        return { 
          xp: totalXP, 
          level: newLevel,
          gems: state.gems + gemsToAdd
        };
      }),

      addGems: (amount) => set((state) => ({ gems: state.gems + amount })),
      
      spendGems: (amount) => {
        const { gems } = get();
        if (gems >= amount) {
          set({ gems: gems - amount });
          return true;
        }
        return false;
      },

      incrementStreak: () => set((state) => ({ streak: state.streak + 1 })),
      
      resetProgress: () => set({ 
        level: 1, 
        xp: 0, 
        streak: 0, 
        gems: 0,
        niche: null, 
        companion: null, 
        companionName: '', 
        isOnboarded: false,
        badges: [],
        lastCheckIn: null,
        dailyMiniGamesPlayed: 0,
        isPremium: false
      }),

      earnBadge: (id, title) => set((state) => {
        if (state.badges.find(b => b.id === id)) return state;
        return { 
          badges: [...state.badges, { id, title, earnedAt: new Date().toISOString() }] 
        };
      }),

      performMoodCheckIn: () => {
        const { addXP, lastCheckIn, streak } = get();
        const today = new Date().toISOString().split('T')[0];
        
        if (lastCheckIn !== today) {
          addXP(50);
          set({ lastCheckIn: today });
          // Streak logic
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayStr = yesterday.toISOString().split('T')[0];
          
          if (lastCheckIn === yesterdayStr) {
            set({ streak: streak + 1 });
          } else if (lastCheckIn === null) {
            set({ streak: 1 });
          } else {
            // Streak broken
            set({ streak: 1 });
          }
        }
      },

      completeMiniGame: () => {
        const { addXP, dailyMiniGamesPlayed } = get();
        if (dailyMiniGamesPlayed < 3) {
          addXP(100);
          set({ dailyMiniGamesPlayed: dailyMiniGamesPlayed + 1 });
        }
      },

      completeDailyQuest: () => {
        const { addXP, addGems } = get();
        addXP(200);
        addGems(10);
      },

      setPremium: (isPremium) => set({ isPremium }),
    }),
    {
      name: 'calm-quest-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
