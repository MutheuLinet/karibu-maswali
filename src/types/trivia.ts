export interface TriviaQuestion {
    category: string;
    type: 'multiple' | 'boolean';
    difficulty: 'easy' | 'medium' | 'hard';
    question: string;
    correct_answer: string;
    incorrect_answers: string[];
    shuffled_answers: string[]; 
}

export interface QuizParams {
    amount: number;
    categoryId?: number;
    difficulty?: string;
    type?: string;
}

export interface QuizResults {
    score: number;
    correct: number;
    total: number;
    category: string;
    difficulty: string;
    questions: TriviaQuestion[];
    answers: string[];
    timeSpent: number;
}

export interface QuizState {
    params: QuizParams;
    questions: TriviaQuestion[];
    currentQuestion: number;
    userAnswers: string[];
    startTime: number | null;
    isComplete: boolean;
}

export interface QuizAttempt {
    id: string;
    timestamp: number;
    category: string;
    difficulty: string;
    score: number;
    correctAnswers: number;
    totalQuestions: number;
    timeSpent: number;
}

export interface QuizStats {
    totalQuizzes: number;
    averageScore: number;
    bestScore: number;
    totalTimeSpent: number;
}

export interface SortConfig {
    key: 'date' | 'score' | 'category' | 'difficulty' | 'time' | 'accuracy';
    direction: 'asc' | 'desc';
}

export type TimeFilter = 'all' | 'week' | 'month';

export type Category = {
    id: number;
    name: string;
    icon: string;
    color: string;
    description: string;
};

export const CATEGORIES = [
    {
        id: 9,
        name: 'General',
        icon: '🌍',
        color: 'from-blue-500 to-cyan-500',
        description: 'A bit of everything'
    },
    {
        id: 18,
        name: 'Computers',
        icon: '💻',
        color: 'from-indigo-500 to-blue-500',
        description: 'Tech & programming'
    },
    {
        id: 23,
        name: 'History',
        icon: '🏛️',
        color: 'from-amber-600 to-orange-500',
        description: 'Through the ages'
    },
    {
        id: 22,
        name: 'Geography',
        icon: '🗺️',
        color: 'from-emerald-500 to-teal-500',
        description: 'Places & spaces'
    },
    {
        id: 21,
        name: 'Sports',
        icon: '⚽',
        color: 'from-red-500 to-rose-500',
        description: 'Athletic prowess'
    },
    {
        id: 12,
        name: 'Music',
        icon: '🎼',
        color: 'from-green-500 to-emerald-500',
        description: 'Natural world'
    },
    {
        id: 28,
        name: 'Vehicles',
        icon: '🚗',
        color: 'from-gray-600 to-gray-800',
        description: 'Cars, planes & more'
    },
    {
        id: 24,
        name: 'Politics',
        icon: '⚖️',
        color: 'from-blue-600 to-indigo-600',
        description: 'Government & policy'
    },
    {
        id: 10,
        name: 'Books',
        icon: '📚',
        color: 'from-amber-500 to-yellow-500',
        description: 'Literature & authors'
    }
];

export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export interface DifficultyItem {
    level: DifficultyLevel;
    label: string;
    emoji: string;
    color: string;
}

export const DIFFICULTIES: readonly DifficultyItem[] = [
    { level: 'easy', label: 'Warm-up', emoji: '', color: 'from-emerald-400 to-green-500' },
    { level: 'medium', label: 'Challenge', emoji: '', color: 'from-amber-400 to-orange-500' },
    { level: 'hard', label: 'Beast Mode', emoji: '', color: 'from-rose-400 to-red-500' }
] as const;
