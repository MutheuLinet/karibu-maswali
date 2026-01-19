'use client';

import { Brain, Sparkles, BarChart3 } from 'lucide-react';

interface ResultsHeaderProps {
    onViewDashboard: () => void;
}

export function ResultsHeader({ onViewDashboard }: ResultsHeaderProps) {
    return (
        <header className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-3">
                <div className="relative">
                    <Brain className="w-10 h-10 text-purple-600" aria-label="Maswali Logo" />
                    <Sparkles className="w-4 h-4 text-yellow-500 absolute -top-1 -right-1" aria-hidden="true" />
                </div>
                <div>
                    <h1 className="text-2xl font-black text-slate-900 tracking-tight">Karibu Maswali</h1>
                    <p className="text-xs text-purple-600 font-medium">Your daily brain gains</p>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <button
                    onClick={onViewDashboard}
                    aria-label="View quiz dashboard and statistics"
                    className="flex items-center gap-2 px-4 py-2 bg-purple-100 hover:bg-purple-200 text-purple-800 rounded-xl font-medium transition-colors border border-purple-200 hover:border-purple-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2"
                >
                    <BarChart3 className="w-4 h-4" />
                    <span className="hidden sm:inline">Dashboard</span>
                </button>
            </div>
        </header>
    );
}