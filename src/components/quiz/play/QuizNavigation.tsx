'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

interface QuizNavigationProps {
    currentQuestion: number;
    totalQuestions: number;
    hasAnswer: boolean;
    onPrev: () => void;
    onNext: () => void;
    onSubmit: () => void;
}

export function QuizNavigation({
    currentQuestion,
    totalQuestions,
    hasAnswer,
    onPrev,
    onNext,
    onSubmit,
}: QuizNavigationProps) {
    const isLastQuestion = currentQuestion === totalQuestions - 1;

    const handleNextClick = () => {
        if (isLastQuestion) {
            onSubmit();
        } else {
            onNext();
        }
    };

    return (
        <div className="flex justify-between items-center mt-8">
            <button
                onClick={onPrev}
                disabled={currentQuestion === 0}
                className="flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-300 text-gray-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
            >
                <ChevronLeft className="w-5 h-5" />
                Previous
            </button>

            <button
                onClick={handleNextClick}
                disabled={!hasAnswer}
                className="flex items-center gap-2 px-8 py-3 rounded-xl font-medium bg-gradient-to-r from-blue-600 to-purple-600 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
            >
                {isLastQuestion ? 'Complete Quiz' : 'Next Question'}
                <ChevronRight className="w-5 h-5" />
            </button>
        </div>
    );
}