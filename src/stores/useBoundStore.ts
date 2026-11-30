import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type EloName =
  | 'Ferro'
  | 'Bronze'
  | 'Prata'
  | 'Ouro'
  | 'Platina'
  | 'Esmeralda'
  | 'Diamante'
  | 'Mestre'
  | 'Grão-Mestre'
  | 'Desafiante';

export type KoalaMood = 'idle' | 'thinking' | 'happy' | 'sad';

export interface EloTier {
  name: EloName;
  minXp: number;
  color: string;
}

export const ELO_TIERS: EloTier[] = [
  { name: 'Ferro', minXp: 0, color: '#78909C' },
  { name: 'Bronze', minXp: 200, color: '#D87A32' },
  { name: 'Prata', minXp: 450, color: '#94A3B8' },
  { name: 'Ouro', minXp: 800, color: '#FFC800' },
  { name: 'Platina', minXp: 1200, color: '#2DD4BF' },
  { name: 'Esmeralda', minXp: 1700, color: '#10D998' },
  { name: 'Diamante', minXp: 2400, color: '#1CB0F6' },
  { name: 'Mestre', minXp: 3300, color: '#CE82FF' },
  { name: 'Grão-Mestre', minXp: 4500, color: '#FF4B4B' },
  { name: 'Desafiante', minXp: 6000, color: '#FF9600' },
];

export function getEloFromXp(xp: number): EloName {
  const tier = [...ELO_TIERS].reverse().find((t) => xp >= t.minXp);
  return tier ? tier.name : 'Ferro';
}

export const MAX_LEAVES = 5;

const safeStorage = {
  getItem: (name: string): string | null => {
    try {
      return localStorage.getItem(name);
    } catch {
      return null;
    }
  },
  setItem: (name: string, value: string): void => {
    try {
      localStorage.setItem(name, value);
    } catch {
      // ignore storage errors
    }
  },
  removeItem: (name: string): void => {
    try {
      localStorage.removeItem(name);
    } catch {
      // ignore
    }
  },
};

export interface BoundStoreState {
  xp: number;
  streak: number;
  leaves: number;
  currentElo: EloName;
  dailyXpGoal: number;
  dailyXpEarned: number;
  activeTrackId: string;
  completedLessonIds: string[];
  koalaMood: KoalaMood;
  soundEnabled: boolean;

  // Actions
  addXp: (amount: number) => void;
  loseLeaf: () => void;
  recoverLeaf: (amount?: number) => void;
  refillLeaves: () => void;
  completeLesson: (lessonId: string, xpReward: number) => void;
  unlockLessonsSilently: (lessonIds: string[]) => void;
  syncInitialCalibration: (startingXp: number) => void;
  setActiveTrack: (trackId: string) => void;
  setKoalaMood: (mood: KoalaMood) => void;
  toggleSound: () => void;
  setDailyXpGoal: (goal: number) => void;
  resetProgress: () => void;
}

export const useBoundStore = create<BoundStoreState>()(
  persist(
    (set) => ({
      xp: 0,
      streak: 1,
      leaves: MAX_LEAVES,
      currentElo: 'Ferro',
      dailyXpGoal: 50,
      dailyXpEarned: 0,
      activeTrackId: 'mod-1',
      completedLessonIds: [],
      koalaMood: 'idle',
      soundEnabled: true,

      addXp: (amount) =>
        set((state) => {
          const nextXp = Math.max(0, state.xp + amount);
          return {
            xp: nextXp,
            dailyXpEarned: Math.max(0, state.dailyXpEarned + amount),
            currentElo: getEloFromXp(nextXp),
          };
        }),

      loseLeaf: () =>
        set((state) => ({
          leaves: Math.max(0, state.leaves - 1),
          koalaMood: 'sad',
        })),

      recoverLeaf: (amount = 1) =>
        set((state) => ({
          leaves: Math.min(MAX_LEAVES, state.leaves + amount),
          koalaMood: 'happy',
        })),

      refillLeaves: () =>
        set({
          leaves: MAX_LEAVES,
          koalaMood: 'happy',
        }),

      completeLesson: (lessonId, xpReward) =>
        set((state) => {
          const isFirstTime = !state.completedLessonIds.includes(lessonId);
          const earned = isFirstTime ? xpReward : Math.round(xpReward * 0.4);
          const nextXp = state.xp + earned;
          return {
            completedLessonIds: isFirstTime
              ? [...state.completedLessonIds, lessonId]
              : state.completedLessonIds,
            xp: nextXp,
            dailyXpEarned: state.dailyXpEarned + earned,
            currentElo: getEloFromXp(nextXp),
            streak: isFirstTime ? state.streak + 1 : state.streak,
            koalaMood: 'happy',
          };
        }),

      unlockLessonsSilently: (lessonIds) =>
        set((state) => {
          const merged = new Set([...state.completedLessonIds, ...lessonIds]);
          return {
            completedLessonIds: Array.from(merged),
          };
        }),

      syncInitialCalibration: (startingXp) =>
        set({
          xp: startingXp,
          streak: 1,
          leaves: MAX_LEAVES,
          currentElo: getEloFromXp(startingXp),
          dailyXpEarned: 0,
          completedLessonIds: [],
          koalaMood: 'happy',
        }),

      setActiveTrack: (trackId) => set({ activeTrackId: trackId }),

      setKoalaMood: (mood) => set({ koalaMood: mood }),

      toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),

      setDailyXpGoal: (goal) => set({ dailyXpGoal: Math.max(10, goal) }),

      resetProgress: () =>
        set({
          xp: 0,
          streak: 1,
          leaves: MAX_LEAVES,
          currentElo: 'Ferro',
          dailyXpGoal: 50,
          dailyXpEarned: 0,
          activeTrackId: 'mod-1',
          completedLessonIds: [],
          koalaMood: 'idle',
        }),
    }),
    {
      name: 'evoala-bound-storage',
      storage: createJSONStorage(() => safeStorage),
    }
  )
);
