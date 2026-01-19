import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useQuizStore } from '@/lib/stores/quizStore';
import { fetchTriviaQuestions } from '@/lib/api/trivia';
import { Category, DifficultyLevel } from '@/types/trivia';

export function useQuizSetup() {
    const router = useRouter();
    const { setParams, setQuestions } = useQuizStore();
    const [isStarting, setIsStarting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const startQuiz = useCallback(async (
        questionCount: number,
        category: Category,
        difficulty: DifficultyLevel
    ) => {
        setIsStarting(true);
        setError(null);

        try {
            setParams({
                amount: questionCount,
                categoryId: category.id,
                difficulty,
            });

            const fetchedQuestions = await fetchTriviaQuestions({
                amount: questionCount,
                categoryId: category.id,
                difficulty,
            });

            setQuestions(fetchedQuestions);

            const params = new URLSearchParams({
                amount: questionCount.toString(),
                categoryId: category.id.toString(),
                category: category.name,
                difficulty,
            });

            router.push(`/quiz/play?${params.toString()}`);
        } catch (err) {
            console.error('Failed to load questions:', err);
            setError(err instanceof Error ? err.message : 'Failed to load questions');
            setIsStarting(false);
        }
    }, [router, setParams, setQuestions]);

    return {
        isStarting,
        error,
        setError,
        startQuiz,
    };
}