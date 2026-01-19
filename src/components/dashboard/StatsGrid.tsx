import { BarChart3, TrendingUp, Trophy, Clock } from 'lucide-react';

interface StatsGridProps {
    totalQuizzes: number;
    averageScore: number;
    bestScore: number;
    totalTimeSpent: number;
    formatTime: (seconds: number) => string;
}

export function StatsGrid({
    totalQuizzes,
    averageScore,
    bestScore,
    totalTimeSpent,
    formatTime,
}: StatsGridProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-600 mb-1 font-medium uppercase tracking-wide">Total Quizzes</p>
                        <p className="text-3xl font-black text-slate-900">{totalQuizzes}</p>
                    </div>
                    <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg">
                        <BarChart3 className="w-5 h-5 text-white" />
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-600 mb-1 font-medium uppercase tracking-wide">Average Score</p>
                        <p className="text-3xl font-black text-slate-900">{averageScore.toFixed(1)}%</p>
                    </div>
                    <div className="p-3 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg">
                        <TrendingUp className="w-5 h-5 text-white" />
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-600 mb-1 font-medium uppercase tracking-wide">Best Score</p>
                        <p className="text-3xl font-black text-slate-900">{bestScore}%</p>
                    </div>
                    <div className="p-3 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg">
                        <Trophy className="w-5 h-5 text-white" />
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-600 mb-1 font-medium uppercase tracking-wide">Total Time</p>
                        <p className="text-3xl font-black text-slate-900">{formatTime(totalTimeSpent)}</p>
                    </div>
                    <div className="p-3 bg-gradient-to-br from-pink-500 to-rose-600 rounded-lg">
                        <Clock className="w-5 h-5 text-white" />
                    </div>
                </div>
            </div>
        </div>
    );
}