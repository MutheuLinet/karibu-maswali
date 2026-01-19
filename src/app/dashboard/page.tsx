'use client';

import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useQuizHistoryStore } from '@/lib/stores/quizHistoryStore';
import { TimeFilter, SortConfig } from '@/types/trivia';
import { ChevronUp, ChevronDown } from 'lucide-react';
import {
    formatTime,
    formatDate,
    getScoreColor,
    getDifficultyColor,
} from '@/lib/utils/quizFormatters';
import {
    LoadingState,
    DashboardLayout,
    Header,
    StatsGrid,
    FilterBar,
    QuizTable,
    ConfirmationModal,
    Footer,
} from '@/components/dashboard';
import { NavigationHelper } from '@/lib/utils/navigation';

export default function DashboardPage() {
    const router = useRouter();
    const {
        attempts,
        loading,
        stats,
        loadAttempts,
        deleteAttempt,
        clearAllAttempts,
    } = useQuizHistoryStore();

    const [filter, setFilter] = useState<TimeFilter>('all');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
    const [showClearConfirm, setShowClearConfirm] = useState(false);
    const [sortConfig, setSortConfig] = useState<SortConfig>({
        key: 'date',
        direction: 'desc'
    });

    const requestSort = (key: SortConfig['key']) => {
        let direction: 'asc' | 'desc' = 'desc';
        if (sortConfig.key === key && sortConfig.direction === 'desc') {
            direction = 'asc';
        }
        setSortConfig({ key, direction });
    };

    const getSortIcon = (key: SortConfig['key']) => {
        if (sortConfig.key !== key) {
            return <ChevronUp className="w-4 h-4 opacity-30" />;
        }
        return sortConfig.direction === 'asc'
            ? <ChevronUp className="w-4 h-4" />
            : <ChevronDown className="w-4 h-4" />;
    };

    const sortedAttempts = useMemo(() => {
        const sorted = [...attempts].sort((a, b) => {
            let aValue: any, bValue: any;

            switch (sortConfig.key) {
                case 'date':
                    aValue = a.timestamp;
                    bValue = b.timestamp;
                    break;
                case 'score':
                    aValue = a.score;
                    bValue = b.score;
                    break;
                case 'category':
                    aValue = a.category;
                    bValue = b.category;
                    break;
                case 'difficulty':
                    aValue = a.difficulty;
                    bValue = b.difficulty;
                    break;
                case 'time':
                    aValue = a.timeSpent;
                    bValue = b.timeSpent;
                    break;
                case 'accuracy':
                    aValue = (a.correctAnswers / a.totalQuestions) * 100;
                    bValue = (b.correctAnswers / b.totalQuestions) * 100;
                    break;
                default:
                    return 0;
            }

            if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
            if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
            return 0;
        });

        return sorted;
    }, [attempts, sortConfig]);

    const filteredAttempts = useMemo(() => {
        return sortedAttempts.filter(attempt => {
            const now = Date.now();
            const attemptTime = attempt.timestamp;

            if (filter === 'week' && now - attemptTime > 7 * 24 * 60 * 60 * 1000) return false;
            if (filter === 'month' && now - attemptTime > 30 * 24 * 60 * 60 * 1000) return false;
            if (selectedCategory !== 'all' && attempt.category !== selectedCategory) return false;
            if (selectedDifficulty !== 'all' && attempt.difficulty !== selectedDifficulty) return false;

            return true;
        });
    }, [sortedAttempts, filter, selectedCategory, selectedDifficulty]);

    const categories = useMemo(() =>
        Array.from(new Set(attempts.map(a => a.category))),
        [attempts]
    );

    const difficulties = useMemo(() =>
        Array.from(new Set(attempts.map(a => a.difficulty))),
        [attempts]
    );

    useEffect(() => {
        const handleBackButton = (event: PopStateEvent) => {
            event.preventDefault();

            if (NavigationHelper.shouldHandleBack()) {
                // Go back to where user came from
                const returnPath = NavigationHelper.getReturnPath();
                NavigationHelper.clearSource();
                router.push(returnPath);
            } else {
                // Default: go to home page
                router.replace('/');
            }
        };

        window.history.pushState(null, '', window.location.href);
        window.addEventListener('popstate', handleBackButton);

        loadAttempts();

        return () => {
            window.removeEventListener('popstate', handleBackButton);
        };
    }, [router, loadAttempts]);

    const handleNewQuiz = () => {
        NavigationHelper.clearSource(); 
        router.replace('/');
    };

    const exportData = () => {
        const dataStr = JSON.stringify(attempts, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
        const exportFileDefaultName = `maswali-history-${Date.now()}.json`;

        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
    };

    const handleClearAll = () => {
        clearAllAttempts();
        setShowClearConfirm(false);
    };

    if (loading) {
        return <LoadingState />;
    }

    return (
        <DashboardLayout>
            <Header onNewQuiz={handleNewQuiz} />

            <StatsGrid
                totalQuizzes={stats.totalQuizzes}
                averageScore={stats.averageScore}
                bestScore={stats.bestScore}
                totalTimeSpent={stats.totalTimeSpent}
                formatTime={formatTime}
            />

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <FilterBar
                    filter={filter}
                    setFilter={setFilter}
                    selectedCategory={selectedCategory}
                    setSelectedCategory={setSelectedCategory}
                    selectedDifficulty={selectedDifficulty}
                    setSelectedDifficulty={setSelectedDifficulty}
                    categories={categories}
                    difficulties={difficulties}
                    filteredAttemptsCount={filteredAttempts.length}
                    onExport={exportData}
                    onClear={() => setShowClearConfirm(true)}
                />

                <QuizTable
                    attempts={filteredAttempts}
                    sortConfig={sortConfig}
                    requestSort={requestSort}
                    getSortIcon={getSortIcon}
                    formatDate={formatDate}
                    formatTime={formatTime}
                    getScoreColor={getScoreColor}
                    getDifficultyColor={getDifficultyColor}
                    deleteAttempt={deleteAttempt}
                    onNewQuiz={handleNewQuiz}
                />
            </div>

            <Footer />

            <ConfirmationModal
                isOpen={showClearConfirm}
                onClose={() => setShowClearConfirm(false)}
                onConfirm={handleClearAll}
                title="Clear All History?"
                description="This will permanently delete all your quiz attempts. This action cannot be undone."
            />
        </DashboardLayout>
    );
}