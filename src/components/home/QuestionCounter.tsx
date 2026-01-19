'use client';

import { Timer } from 'lucide-react';
import { formatEstimatedTime } from '@/lib/utils/quizTime';

interface QuestionCounterProps {
    questionCount: number;
    onDecrease: () => void;
    onIncrease: () => void;
}

export function QuestionCounter({ questionCount, onDecrease, onIncrease }: QuestionCounterProps) {
    return (
        <div>
            <div className="flex items-center gap-2 mb-4">
                <h3 className="text-lg font-bold text-slate-900">How Many Rounds?</h3>
            </div>

            <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                <div className="flex items-center justify-center gap-6 mb-6">
                    <button
                        onClick={onDecrease}
                        aria-label="Decrease question count by 5"
                        className="w-12 h-12 rounded-full bg-white hover:bg-slate-100 border border-slate-300 flex items-center justify-center text-slate-900 font-bold text-xl transition-all hover:scale-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-purple-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                    >
                        −
                    </button>

                    <div className="text-center">
                        <div
                            className="text-5xl bg-clip-text text-slate-900"
                            aria-live="polite"
                            aria-atomic="true"
                        >
                            {questionCount}
                        </div>
                        <div className="text-sm text-slate-600 mt-1">questions</div>
                    </div>

                    <button
                        onClick={onIncrease}
                        aria-label="Increase question count by 5"
                        className="w-12 h-12 rounded-full bg-white hover:bg-slate-100 border border-slate-300 flex items-center justify-center text-slate-900 font-bold text-xl transition-all hover:scale-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-purple-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                    >
                        +
                    </button>
                </div>

                <div className="flex items-center justify-center gap-2 text-slate-600">
                    <Timer className="w-4 h-4" aria-hidden="true" />
                    <span className="text-sm">~{formatEstimatedTime(questionCount)}</span>
                </div>
            </div>
        </div>
    );
}