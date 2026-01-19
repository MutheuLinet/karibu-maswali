'use client';

import { Suspense, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useQuizStore } from '@/lib/stores/quizStore';
import { calculateQuizTime } from '@/lib/utils/quizTime';
import QuestionCard from '@/components/quiz/play/QuestionCard';
import {
    QuizHeader,
    QuizNavigation,
    LoadingRedirect,
} from '@/components/quiz/play';

function QuizPlayContent() {
    const searchParams = useSearchParams();
    const router = useRouter();

    const categoryName = searchParams.get('category') || 'General Knowledge';
    const difficulty = searchParams.get('difficulty') || 'medium';

    const {
        questions,
        currentQuestion,
        userAnswers,
        setCurrentQuestion,
        setAnswer,
        completeQuiz,
        startTime,
    } = useQuizStore();

    const handleComplete = useCallback(() => {
        completeQuiz();
        router.push('/quiz/results');
    }, [completeQuiz, router]);

    useEffect(() => {
        if (!startTime || questions.length === 0) return;

        const timeLimit = calculateQuizTime(questions.length) * 1000;
        const elapsed = Date.now() - startTime;
        const timeLeft = Math.max(0, timeLimit - elapsed);

        if (timeLeft <= 0) {
            handleComplete();
            return;
        }

        const timer = setTimeout(() => {
            handleComplete();
        }, timeLeft);

        return () => clearTimeout(timer);
    }, [startTime, questions.length, handleComplete]);

    useEffect(() => {
        if (questions.length === 0) {
            router.push('/');
        }
    }, [questions, router]);

    if (questions.length === 0) {
        return <LoadingRedirect />;
    }

    const currentQ = questions[currentQuestion];

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
            <QuizHeader
                category={categoryName}
                difficulty={difficulty}
                currentQuestion={currentQuestion}
                totalQuestions={questions.length}
                startTime={startTime}
            />

            <div className="max-w-3xl mx-auto px-4 py-8">
                <QuestionCard
                    question={currentQ}
                    questionNumber={currentQuestion + 1}
                    totalQuestions={questions.length}
                    selectedAnswer={userAnswers[currentQuestion]}
                    onSelectAnswer={(answer) => setAnswer(currentQuestion, answer)}
                    onSubmit={handleComplete}
                />

                <QuizNavigation
                    currentQuestion={currentQuestion}
                    totalQuestions={questions.length}
                    hasAnswer={!!userAnswers[currentQuestion]}
                    onPrev={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                    onNext={() => {
                        if (currentQuestion < questions.length - 1) {
                            setCurrentQuestion(currentQuestion + 1);
                        } else {
                            handleComplete();
                        }
                    }}
                    onSubmit={handleComplete}
                />
            </div>
        </div>
    );
}

export default function QuizPlayPage() {
    return (
        <Suspense fallback={<LoadingRedirect />}>
            <QuizPlayContent />
        </Suspense>
    );
}