import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { QuizState, QuizParams, TriviaQuestion } from '@/types/trivia';

interface QuizStore extends QuizState {
    setParams: (params: QuizParams) => void;
    setQuestions: (questions: TriviaQuestion[]) => void;
    setCurrentQuestion: (index: number) => void;
    setAnswer: (questionIndex: number, answer: string) => void;
    startQuiz: () => void;
    completeQuiz: () => void;
    resetQuiz: () => void;
    getScore: () => number;
}

const initialState: QuizState = {
    params: { amount: 10 },
    questions: [],
    currentQuestion: 0,
    userAnswers: [],
    startTime: null,
    isComplete: false,
};

export const useQuizStore = create<QuizStore>()(
    persist(
        (set, get) => ({
            ...initialState,

            setParams: (params) => set({ params }),

            setQuestions: (questions) =>
                set({
                    questions,
                    userAnswers: new Array(questions.length).fill(''),
                    currentQuestion: 0,
                    startTime: Date.now(), 
                    isComplete: false,
                }),

            setCurrentQuestion: (index) => set({ currentQuestion: index }),

            setAnswer: (questionIndex, answer) => {
                const userAnswers = [...get().userAnswers];
                userAnswers[questionIndex] = answer;
                set({ userAnswers });
            },

            startQuiz: () => set({ startTime: Date.now() }),

            completeQuiz: () => set({
                isComplete: true,
            }),

            resetQuiz: () => {
                set({
                    questions: [],
                    currentQuestion: 0,
                    userAnswers: [],
                    startTime: null,
                    isComplete: false,
                });
            },

            getScore: () => {
                const { questions, userAnswers } = get();
                let correct = 0;
                questions.forEach((q, i) => {
                    if (userAnswers[i] === q.correct_answer) {
                        correct++;
                    }
                });
                return Math.round((correct / questions.length) * 100);
            },
        }),
        {
            name: 'quiz-storage',
            partialize: (state) => ({
                params: state.params,
            }),
        }
    )
);