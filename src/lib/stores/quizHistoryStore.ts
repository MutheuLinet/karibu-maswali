import { create } from 'zustand';
import { db } from '@/lib/db';
import type { QuizAttempt } from '@/lib/db';

interface QuizHistoryStore {
    attempts: QuizAttempt[];
    loading: boolean;
    stats: {
        totalQuizzes: number;
        averageScore: number;
        bestScore: number;
        totalQuestions: number;
        totalCorrect: number;
        favoriteCategory: string;
        totalTimeSpent: number;
    };

    loadAttempts: () => Promise<void>;
    saveAttempt: (attempt: Omit<QuizAttempt, 'id'>) => Promise<number | undefined>;
    deleteAttempt: (id: number) => Promise<void>;
    clearAllAttempts: () => Promise<void>;

    refreshStats: () => void;
}

export const useQuizHistoryStore = create<QuizHistoryStore>((set, get) => ({
    attempts: [],
    loading: false,
    stats: {
        totalQuizzes: 0,
        averageScore: 0,
        bestScore: 0,
        totalQuestions: 0,
        totalCorrect: 0,
        favoriteCategory: 'None',
        totalTimeSpent: 0,
    },

    loadAttempts: async () => {
        set({ loading: true });
        try {
            const attempts = await db.quizAttempts.orderBy('timestamp').reverse().toArray();
            set({ attempts });
            get().refreshStats();
        } catch (error) {
            console.error('Failed to load quiz attempts:', error);
        } finally {
            set({ loading: false });
        }
    },

    saveAttempt: async (attemptData) => {
        try {
            const id = await db.quizAttempts.add(attemptData as QuizAttempt);
            await get().loadAttempts(); 
            return id; 
        } catch (error) {
            console.error('Failed to save quiz attempt:', error);
            throw error;
        }
    },

    deleteAttempt: async (id) => {
        try {
            await db.quizAttempts.delete(id);
            await get().loadAttempts(); 
        } catch (error) {
            console.error('Failed to delete quiz attempt:', error);
        }
    },

    clearAllAttempts: async () => {
        try {
            await db.quizAttempts.clear();
            set({ attempts: [] });
            get().refreshStats();
        } catch (error) {
            console.error('Failed to clear all attempts:', error);
        }
    },

    refreshStats: () => {
        const { attempts } = get();

        if (attempts.length === 0) {
            set({
                stats: {
                    totalQuizzes: 0,
                    averageScore: 0,
                    bestScore: 0,
                    totalQuestions: 0,
                    totalCorrect: 0,
                    favoriteCategory: 'None',
                    totalTimeSpent: 0,
                }
            });
            return;
        }

        const totalQuizzes = attempts.length;
        const averageScore = attempts.reduce((sum, a) => sum + a.score, 0) / totalQuizzes;
        const bestScore = Math.max(...attempts.map(a => a.score));
        const totalQuestions = attempts.reduce((sum, a) => sum + a.totalQuestions, 0);
        const totalCorrect = attempts.reduce((sum, a) => sum + a.correctAnswers, 0);
        const totalTimeSpent = attempts.reduce((sum, a) => sum + a.timeSpent, 0);

        const categoryCounts = attempts.reduce((acc, attempt) => {
            acc[attempt.category] = (acc[attempt.category] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        const favoriteCategory = Object.entries(categoryCounts)
            .sort(([, a], [, b]) => b - a)[0]?.[0] || 'None';

        set({
            stats: {
                totalQuizzes,
                averageScore,
                bestScore,
                totalQuestions,
                totalCorrect,
                favoriteCategory,
                totalTimeSpent,
            }
        });
    },
}));