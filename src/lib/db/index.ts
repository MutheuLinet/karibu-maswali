import Dexie, { type EntityTable } from 'dexie';

export interface QuizAttempt {
    id?: number; // Auto-increment ID
    timestamp: number;
    category: string;
    difficulty: string;
    totalQuestions: number;
    correctAnswers: number;
    score: number;
    timeSpent: number; // is in seconds
    questions: Array<{
        question: string;
        correctAnswer: string;
        userAnswer: string;
        isCorrect: boolean;
        difficulty: string;
    }>;
}

export class QuizDatabase extends Dexie {
    quizAttempts!: EntityTable<QuizAttempt, 'id'>;

    constructor() {
        super('QuizAppDB');

        this.version(1).stores({
            quizAttempts: '++id, timestamp, category, difficulty, score'
        });
    }
}

export const db = new QuizDatabase();