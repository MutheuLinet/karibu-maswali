import { useQuery } from '@tanstack/react-query';
import type { QuizParams, TriviaQuestion } from '@/types/trivia';
import { fetchTriviaQuestions } from '@/lib/api/trivia';

export const useTriviaQuestions = (params: QuizParams) => {
    return useQuery<TriviaQuestion[], Error>({
        queryKey: ['trivia', params],
        queryFn: () => fetchTriviaQuestions(params),
        staleTime: 5 * 60 * 1000, // 5 minutes
        gcTime: 10 * 60 * 1000, // 10 minutes
        retry: 2,
        refetchOnWindowFocus: false,
    });
};