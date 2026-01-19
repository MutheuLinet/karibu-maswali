'use client';

import {
    CheckCircle,
    XCircle,
    Clock,
    Trash2,
    BarChart3,
} from 'lucide-react';
import { SortConfig } from '@/types/trivia';
import { QuizAttempt } from '@/lib/db'; 

interface QuizTableProps {
    attempts: QuizAttempt[];
    sortConfig: SortConfig;
    requestSort: (key: SortConfig['key']) => void;
    getSortIcon: (key: SortConfig['key']) => JSX.Element;
    formatDate: (timestamp: number) => string;
    formatTime: (seconds: number) => string;
    getScoreColor: (score: number) => string;
    getDifficultyColor: (difficulty: string) => string;
    deleteAttempt: (id: number) => void; 
    onNewQuiz?: () => void;
}

export function QuizTable({
    attempts,
    sortConfig,
    requestSort,
    getSortIcon,
    formatDate,
    formatTime,
    getScoreColor,
    getDifficultyColor,
    deleteAttempt,
    onNewQuiz,
}: QuizTableProps) {
    if (attempts.length === 0) {
        return (
            <div className="p-12 text-center">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BarChart3 className="w-8 h-8 text-slate-400" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-2">No results found</h4>
                <p className="text-slate-600">Try adjusting your filters or start a new quiz</p>
                {onNewQuiz && (
                    <button
                        onClick={onNewQuiz}
                        className="mt-4 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-all"
                    >
                        Start New Quiz
                    </button>
                )}
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full">
                <thead>
                    <tr className="border-b border-slate-200">
                        <th className="px-6 py-4 text-left">
                            <button
                                onClick={() => requestSort('date')}
                                className="flex items-center gap-2 text-xs font-bold text-slate-600 uppercase tracking-wide hover:text-purple-600 transition-colors"
                            >
                                Date & Time
                                {getSortIcon('date')}
                            </button>
                        </th>
                        <th className="px-6 py-4 text-left">
                            <button
                                onClick={() => requestSort('category')}
                                className="flex items-center gap-2 text-xs font-bold text-slate-600 uppercase tracking-wide hover:text-purple-600 transition-colors"
                            >
                                Category
                                {getSortIcon('category')}
                            </button>
                        </th>
                        <th className="px-6 py-4 text-left">
                            <button
                                onClick={() => requestSort('difficulty')}
                                className="flex items-center gap-2 text-xs font-bold text-slate-600 uppercase tracking-wide hover:text-purple-600 transition-colors"
                            >
                                Difficulty
                                {getSortIcon('difficulty')}
                            </button>
                        </th>
                        <th className="px-6 py-4 text-left">
                            <button
                                onClick={() => requestSort('score')}
                                className="flex items-center gap-2 text-xs font-bold text-slate-600 uppercase tracking-wide hover:text-purple-600 transition-colors"
                            >
                                Score
                                {getSortIcon('score')}
                            </button>
                        </th>
                        <th className="px-6 py-4 text-left">
                            <button
                                onClick={() => requestSort('accuracy')}
                                className="flex items-center gap-2 text-xs font-bold text-slate-600 uppercase tracking-wide hover:text-purple-600 transition-colors"
                            >
                                Accuracy
                                {getSortIcon('accuracy')}
                            </button>
                        </th>
                        <th className="px-6 py-4 text-left">
                            <button
                                onClick={() => requestSort('time')}
                                className="flex items-center gap-2 text-xs font-bold text-slate-600 uppercase tracking-wide hover:text-purple-600 transition-colors"
                            >
                                Time
                                {getSortIcon('time')}
                            </button>
                        </th>
                        <th className="px-6 py-4 text-left">
                            <span className="text-xs font-bold text-slate-600 uppercase tracking-wide">
                                Correct
                            </span>
                        </th>
                        <th className="px-6 py-4 text-left">
                            <span className="text-xs font-bold text-slate-600 uppercase tracking-wide">
                                Actions
                            </span>
                        </th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {attempts.map((attempt) => {
                        const accuracy = (attempt.correctAnswers / attempt.totalQuestions) * 100;
                        return (
                            <tr key={attempt.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="font-medium text-slate-900 text-sm">
                                        {formatDate(attempt.timestamp)}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="font-medium text-slate-900 text-sm">{attempt.category}</div>
                                </td>
                                <td className="px-6 py-4">
                                    <span
                                        className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold border ${getDifficultyColor(
                                            attempt.difficulty
                                        )}`}
                                    >
                                        {attempt.difficulty.charAt(0).toUpperCase() + attempt.difficulty.slice(1)}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div
                                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border ${getScoreColor(
                                            attempt.score
                                        )}`}
                                    >
                                        {attempt.score >= 60 ? (
                                            <CheckCircle className="w-3.5 h-3.5" />
                                        ) : (
                                            <XCircle className="w-3.5 h-3.5" />
                                        )}
                                        <span className="font-bold text-sm">{attempt.score}%</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <div className="w-20 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                                            <div
                                                className={`h-full rounded-full ${accuracy >= 80 ? 'bg-emerald-500' : accuracy >= 60 ? 'bg-amber-500' : 'bg-rose-500'
                                                    }`}
                                                style={{ width: `${Math.min(100, accuracy)}%` }}
                                            />
                                        </div>
                                        <span className="font-semibold text-slate-700 text-sm w-10">
                                            {accuracy.toFixed(0)}%
                                        </span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-1.5 text-slate-600">
                                        <Clock className="w-3.5 h-3.5" />
                                        <span className="font-medium text-sm">{formatTime(attempt.timeSpent)}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="text-slate-900 font-semibold text-sm">
                                        {attempt.correctAnswers}/{attempt.totalQuestions}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <button
                                        onClick={() => attempt.id && deleteAttempt(attempt.id)}
                                        className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}