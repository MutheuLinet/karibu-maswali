'use client';

import { ChevronRight } from 'lucide-react';
import { DifficultyItem, DifficultyLevel } from '@/types/trivia';

interface DifficultySelectorProps {
    difficulties: readonly DifficultyItem[];
    selectedDifficulty: DifficultyLevel;
    onSelectDifficulty: (difficulty: DifficultyLevel) => void;
}

export function DifficultySelector({
    difficulties,
    selectedDifficulty,
    onSelectDifficulty,
}: DifficultySelectorProps) {
    return (
        <div>
            <div className="flex items-center gap-2 mb-4">
                <h3 className="text-lg font-bold text-slate-900">Choose Your Pain</h3>
            </div>

            <div className="space-y-3">
                {difficulties.map((diff) => (
                    <button
                        key={diff.level}
                        onClick={() => onSelectDifficulty(diff.level)}
                        aria-pressed={selectedDifficulty === diff.level}
                        aria-label={`Select ${diff.label} difficulty: ${diff.level}`}
                        className={`w-full p-4 rounded-xl transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-purple-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white ${selectedDifficulty === diff.level
                            ? `bg-gradient-to-r ${diff.color} shadow-lg scale-105`
                            : 'bg-slate-50 hover:bg-slate-100 border border-slate-200'
                            }`}
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <span className="text-2xl" aria-hidden="true">
                                    {diff.emoji}
                                </span>
                                <div className="text-left">
                                    <div
                                        className={`font-bold ${selectedDifficulty === diff.level ? 'text-white' : 'text-slate-900'
                                            }`}
                                    >
                                        {diff.label}
                                    </div>
                                    <div
                                        className={`text-sm ${selectedDifficulty === diff.level ? 'text-white/90' : 'text-slate-600'
                                            }`}
                                    >
                                        {diff.level}
                                    </div>
                                </div>
                            </div>
                            {selectedDifficulty === diff.level && (
                                <ChevronRight className="w-5 h-5 text-white" aria-hidden="true" />
                            )}
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
}