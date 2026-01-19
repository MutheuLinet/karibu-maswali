'use client';

import { Trophy } from 'lucide-react';

interface ScoreCardProps {
    category: string;
    difficulty: string;
    score: number;
    correct: number;
    total: number;
    timeSpent: number;
}

export function ScoreCard({ category, difficulty, score, correct, total, timeSpent }: ScoreCardProps) {
    const getScoreData = (score: number) => {
        if (score >= 90) return {
            title: "Exceptional!",
            color: "from-cyan-600 via-purple-600 to-pink-600",
            icon: "🎯",
        };
        if (score >= 80) return {
            title: "Excellent!",
            color: "from-blue-600 to-cyan-600",
            icon: "⭐",
        };
        if (score >= 70) return {
            title: "Well Done!",
            color: "from-emerald-600 to-green-600",
            icon: "🔥",
        };
        if (score >= 60) return {
            title: "Good Try!",
            color: "from-amber-600 to-orange-600",
            icon: "💪",
        };
        return {
            title: "Keep Going!",
            color: "from-slate-600 to-slate-700",
            icon: "📚",
        };
    };

    const scoreData = getScoreData(score);

    return (
        <div className="bg-white backdrop-blur-xl rounded-3xl border border-purple-100 p-8 shadow-2xl shadow-purple-100/50 mb-8">
            <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-50 to-cyan-50 rounded-xl text-sm text-purple-700 mb-8 border border-purple-200">
                    <Trophy className="w-4 h-4 text-amber-500" />
                    {category} • {difficulty} mode
                </div>

                <h1 className="text-4xl md:text-5xl font-black mb-4 pb-2 bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                    {scoreData.title}
                </h1>
                <p className="text-slate-700 text-xl">
                    You got {correct} out of {total} questions correct
                </p>
            </div>
        </div>
    );
}