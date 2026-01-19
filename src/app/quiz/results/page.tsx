'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useQuizStore } from '@/lib/stores/quizStore';
import confetti from 'canvas-confetti';
import {
    ResultsLoadingState,
    ResultsHeader,
    ScoreCard,
    StatsGrid,
    ActionButtons,
    ReviewSection,
} from '@/components/quiz/results';
import { NavigationHelper } from '@/lib/utils/navigation';

interface Particle {
    id: number;
    width: string;
    height: string;
    left: string;
    top: string;
    opacity: number;
    animationDuration: string;
    animationDelay: string;
}

export default function QuizResultsPage() {
    const router = useRouter();
    const [isClient, setIsClient] = useState(false);
    const [hasSavedAttempt, setHasSavedAttempt] = useState(false);
    const [particles, setParticles] = useState<Particle[]>([]);

    const {
        questions,
        userAnswers,
        params: storeParams,
        startTime,
        getScore,
        resetQuiz,
    } = useQuizStore();

    const score = getScore();
    const correct = questions.filter((q, i) => userAnswers[i] === q.correct_answer).length;
    const total = questions.length;
    const category = questions[0]?.category || 'General Knowledge';
    const difficulty = storeParams.difficulty || 'medium';
    const timeSpent = startTime ? Math.floor((Date.now() - startTime) / 1000) : 0;

    useEffect(() => {
        setIsClient(true);
    }, []);

    useEffect(() => {
        if (isClient) {
            const generatedParticles = Array.from({ length: 20 }, (_, i) => ({
                id: i,
                width: `${Math.random() * 4 + 1}px`,
                height: `${Math.random() * 4 + 1}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.3 + 0.1,
                animationDuration: `${Math.random() * 10 + 10}s`,
                animationDelay: `${Math.random() * 5}s`,
            }));
            setParticles(generatedParticles);
        }
    }, [isClient]);

    useEffect(() => {
        if (isClient && score >= 70) {
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }
            });
        }
    }, [isClient, score]);

    useEffect(() => {
        if (isClient && questions.length > 0 && !hasSavedAttempt) {
            const saveQuizAttempt = async () => {
                try {
                    const quizHistoryStore = await import('@/lib/stores/quizHistoryStore');
                    await quizHistoryStore.useQuizHistoryStore.getState().saveAttempt({
                        timestamp: Date.now(),
                        category,
                        difficulty,
                        totalQuestions: total,
                        correctAnswers: correct,
                        score,
                        timeSpent,
                        questions: questions.map((q, i) => ({
                            question: q.question,
                            correctAnswer: q.correct_answer,
                            userAnswer: userAnswers[i] || 'Not answered',
                            isCorrect: userAnswers[i] === q.correct_answer,
                            difficulty: q.difficulty,
                        })),
                    });
                    setHasSavedAttempt(true);
                } catch (error) {
                    console.error('Failed to save quiz attempt:', error);
                }
            };
            saveQuizAttempt();
        }
    }, [isClient, questions.length, category, difficulty, total, correct, score, timeSpent, userAnswers, hasSavedAttempt]);

    useEffect(() => {
        if (isClient && questions.length > 0) {
            const handleBackButton = (event: PopStateEvent) => {
                event.preventDefault();
                router.replace('/');
            };

            window.history.pushState(null, '', window.location.href);

            window.addEventListener('popstate', handleBackButton);

            return () => {
                window.removeEventListener('popstate', handleBackButton);
            };
        }
    }, [isClient, questions.length, router]);

    useEffect(() => {
        if (isClient && questions.length === 0) {
            router.replace('/');
        }
    }, [isClient, questions.length, router]);

    if (!isClient || questions.length === 0) {
        return <ResultsLoadingState />;
    }

    const shareResults = async (): Promise<void> => {
        const shareText = `I scored ${score}% on the ${category} quiz! 🎯\nPlay at ${window.location.origin}`;

        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'Quiz Results',
                    text: shareText,
                    url: window.location.origin,
                });
            } catch (error) {
                throw error;
            }
        } else {
            try {
                await navigator.clipboard.writeText(shareText);
                alert('Results copied to clipboard!');
            } catch (error) {
                const textArea = document.createElement('textarea');
                textArea.value = shareText;
                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand('copy');
                document.body.removeChild(textArea);
                alert('Results copied to clipboard!');
            }
        }
    };

    const handleNewQuiz = () => {
        NavigationHelper.clearSource(); 
        resetQuiz();
        router.replace('/');
    };

    const handleRetrySameQuiz = () => {
        const quizParams = new URLSearchParams({
            amount: storeParams.amount.toString(),
            categoryId: storeParams.categoryId?.toString() || '9',
            category,
            difficulty,
        });
        router.replace(`/quiz/play?${quizParams.toString()}`); 
    };

    const handleViewDashboard = () => {
        NavigationHelper.setSource('results');
        router.push('/dashboard');
    };


    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-cyan-50 relative overflow-hidden">
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-20 left-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>
                <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute -bottom-20 left-1/3 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>

                {particles.map((particle) => (
                    <div
                        key={particle.id}
                        className="absolute rounded-full bg-purple-300/30"
                        style={{
                            width: particle.width,
                            height: particle.height,
                            left: particle.left,
                            top: particle.top,
                            opacity: particle.opacity,
                            animation: `float ${particle.animationDuration} ease-in-out infinite`,
                            animationDelay: particle.animationDelay,
                        }}
                    />
                ))}
            </div>

            <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-20px) translateX(10px); }
        }
        
        /* Focus styles for keyboard navigation */
        button:focus-visible {
          outline: 3px solid #8b5cf6;
          outline-offset: 3px;
          border-radius: 0.5rem;
        }
        
        /* Ensure focus ring is visible on all interactive elements */
        *:focus-visible {
          outline: 3px solid #8b5cf6;
          outline-offset: 3px;
        }
      `}</style>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-4 py-4">
                <ResultsHeader onViewDashboard={handleViewDashboard} />

                <div className="max-w-4xl mx-auto">
                    <ScoreCard
                        category={category}
                        difficulty={difficulty}
                        score={score}
                        correct={correct}
                        total={total}
                        timeSpent={timeSpent}
                    />

                    <div className="bg-white backdrop-blur-xl rounded-3xl border border-purple-100 p-8 shadow-2xl shadow-purple-100/50 mb-8">
                        <StatsGrid
                            score={score}
                            correct={correct}
                            total={total}
                            timeSpent={timeSpent}
                        />

                        <ActionButtons
                            score={score}
                            hasSavedAttempt={hasSavedAttempt}
                            onRetry={handleRetrySameQuiz}
                            onNewQuiz={handleNewQuiz}
                            onViewDashboard={handleViewDashboard}
                            onShare={shareResults}
                        />
                    </div>

                    <ReviewSection
                        questions={questions}
                        userAnswers={userAnswers}
                    />

                    <div className="text-center mt-16">
                        <p className="text-slate-600 text-sm bg-white/50 backdrop-blur-sm py-4 px-6 rounded-2xl border border-slate-200">
                            All your quiz results are saved locally in your browser • Powered by OpenTDB
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}