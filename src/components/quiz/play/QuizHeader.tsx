'use client';

import { ProgressBar } from './ProgressBar';
import { TimerDisplay } from './TimerDisplay';

interface QuizHeaderProps {
    category: string;
    difficulty: string;
    currentQuestion: number;
    totalQuestions: number; 
    startTime: number | null;
}

export function QuizHeader({
    category,
    difficulty,
    currentQuestion,
    totalQuestions, 
    startTime,
}: QuizHeaderProps) {
    const difficultyColors = {
        easy: 'bg-emerald-100 text-emerald-700',
        medium: 'bg-amber-100 text-amber-700',
        hard: 'bg-rose-100 text-rose-700'
    };

    return (
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b shadow-sm">
            <div className="max-w-6xl mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-xl font-bold text-gray-900">{category}</h1>
                        <div className="flex items-center gap-3 mt-1">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${difficultyColors[difficulty as keyof typeof difficultyColors] || difficultyColors.medium}`}>
                                {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                            </span>
                            <span className="text-sm text-gray-500">
                                Question {currentQuestion + 1} of {totalQuestions}
                            </span>
                        </div>
                    </div>
                    {startTime && <TimerDisplay startTime={startTime} questionCount={totalQuestions} />}
                </div>
                <ProgressBar current={currentQuestion + 1} total={totalQuestions} />
            </div>
        </div>
    );
}