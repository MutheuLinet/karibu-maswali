'use client';

import { Timer } from 'lucide-react';

interface StatsGridProps {
    score: number;
    correct: number;
    total: number;
    timeSpent: number;
}

export function StatsGrid({ score, correct, total, timeSpent }: StatsGridProps) {
    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${String(secs).padStart(2, '0')}`;
    };

    return (
        <div className="grid grid-cols-3 gap-6 mb-10">
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 text-center border border-cyan-200 shadow-sm">
                <div className="text-3xl font-black text-slate-900 mb-2">{score}%</div>
                <div className="text-sm text-slate-600 font-medium">Score</div>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl p-6 text-center border border-emerald-200 shadow-sm">
                <div className="text-3xl font-black text-slate-900 mb-2">{correct}/{total}</div>
                <div className="text-sm text-slate-600 font-medium">Correct</div>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 text-center border border-amber-200 shadow-sm">
                <div className="text-3xl font-black text-slate-900 mb-2">
                    {formatTime(timeSpent)}
                </div>
                <div className="flex items-center justify-center gap-2 text-sm text-slate-600 font-medium">
                    <Timer className="w-4 h-4" />
                    Time
                </div>
            </div>
        </div>
    );
}