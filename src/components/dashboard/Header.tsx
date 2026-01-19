import { Brain, Sparkles, Home } from 'lucide-react';

interface HeaderProps {
    onNewQuiz: () => void;
}

export function Header({ onNewQuiz }: HeaderProps) {
    return (
        <header className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
                <div className="relative">
                    <Brain className="w-10 h-10 text-purple-600" />
                    <Sparkles className="w-4 h-4 text-yellow-500 absolute -top-1 -right-1" />
                </div>
                <div>
                    <h1 className="text-2xl font-black text-slate-900 tracking-tight">Maswali Dashboard</h1>
                    <p className="text-xs text-purple-600 font-medium">Track your learning progress</p>
                </div>
            </div>
            <button
                onClick={onNewQuiz}
                className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-gray-50 text-slate-800 rounded-xl font-medium transition-all border border-slate-200 hover:border-purple-300 shadow-sm"
            >
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline">New Quiz</span>
            </button>
        </header>
    );
}