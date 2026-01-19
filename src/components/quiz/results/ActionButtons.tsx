'use client';

import { RotateCcw, Home, BarChart3, Share2 } from 'lucide-react';
import { CheckCircle } from 'lucide-react';
import { useState } from 'react';

interface ActionButtonsProps {
    score: number;
    hasSavedAttempt: boolean;
    onRetry: () => void;
    onNewQuiz: () => void;
    onViewDashboard: () => void;
    onShare: () => void;
}

export function ActionButtons({
    score,
    hasSavedAttempt,
    onRetry,
    onNewQuiz,
    onViewDashboard,
    onShare,
}: ActionButtonsProps) {
    const [isSharing, setIsSharing] = useState(false);
    const [shareError, setShareError] = useState<string | null>(null);

    const getScoreColor = (score: number) => {
        if (score >= 90) return "from-cyan-600 via-purple-600 to-pink-600";
        if (score >= 80) return "from-blue-600 to-cyan-600";
        if (score >= 70) return "from-emerald-600 to-green-600";
        if (score >= 60) return "from-amber-600 to-orange-600";
        return "from-slate-600 to-slate-700";
    };

    const handleShareClick = async () => {
        setIsSharing(true);
        setShareError(null);

        try {
            await onShare();
        } catch (error) {
            if (error instanceof Error && error.name === 'AbortError') {
                console.log('Share cancelled by user');
            } else {
                setShareError('Failed to share. Try copying manually.');
                console.error('Share error:', error);
            }
        } finally {
            setIsSharing(false);
        }
    };

    const scoreColor = getScoreColor(score);

    return (
        <>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                <button
                    onClick={onRetry}
                    aria-label="Retry same quiz"
                    title="Get new questions in the same category"
                    className="flex items-center justify-center gap-2 py-4 bg-slate-50 hover:bg-slate-100 text-slate-800 rounded-xl font-semibold transition-all border border-slate-300 hover:border-slate-400 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
                >
                    <RotateCcw className="w-5 h-5" />
                    <span className="hidden sm:inline">Retry</span>
                </button>

                <button
                    onClick={onNewQuiz}
                    aria-label="Go back to home"
                    className="flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-purple-50 to-cyan-50 hover:from-purple-100 hover:to-cyan-100 text-purple-800 rounded-xl font-semibold transition-all border border-purple-300 hover:border-purple-400 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
                >
                    <Home className="w-5 h-5" />
                    <span className="hidden sm:inline">Home</span>
                </button>

                <button
                    onClick={onViewDashboard}
                    aria-label="View dashboard"
                    className="flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-emerald-50 to-green-50 hover:from-emerald-100 hover:to-green-100 text-emerald-800 rounded-xl font-semibold transition-all border border-emerald-300 hover:border-emerald-400 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
                >
                    <BarChart3 className="w-5 h-5" />
                    <span className="hidden sm:inline">Dashboard</span>
                </button>

                <button
                    onClick={handleShareClick}
                    disabled={isSharing}
                    aria-label="Share results"
                    className={`flex items-center justify-center gap-2 py-4 bg-gradient-to-r ${scoreColor} hover:opacity-90 text-white rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-70 disabled:cursor-not-allowed`}
                >
                    {isSharing ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                        <Share2 className="w-5 h-5" />
                    )}
                    <span className="hidden sm:inline">
                        {isSharing ? 'Sharing...' : 'Share'}
                    </span>
                </button>
            </div>

            {/* Share Error Message */}
            {shareError && (
                <div className="mb-4 p-3 bg-rose-50 text-rose-700 rounded-xl border border-rose-200 text-sm">
                    {shareError}
                </div>
            )}

            {/* Save Status Indicator */}
            <div className="text-center">
                {hasSavedAttempt ? (
                    <p className="text-sm text-emerald-700 flex items-center justify-center gap-2 bg-emerald-50 py-2 px-4 rounded-xl border border-emerald-200">
                        <CheckCircle className="w-4 h-4" />
                        Results saved to your history
                    </p>
                ) : (
                    <p className="text-sm text-slate-600 bg-slate-50 py-2 px-4 rounded-xl border border-slate-200">
                        Saving your results...
                    </p>
                )}
            </div>
        </>
    );
}