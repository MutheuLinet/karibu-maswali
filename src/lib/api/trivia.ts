import type { QuizParams, TriviaQuestion } from '@/types/trivia';
import { shuffleArray } from '@/lib/utils/shuffle';

const OPENTDB_API_URL = 'https://opentdb.com/api.php';

function decodeHtmlEntities(text: string): string {
    const textarea = document.createElement('textarea');
    textarea.innerHTML = text;
    return textarea.value;
}

export async function fetchTriviaQuestions(params: QuizParams): Promise<TriviaQuestion[]> {
    const { amount, categoryId, difficulty, type } = params;

    try {
        const url = new URL(OPENTDB_API_URL, window.location.origin);
        url.searchParams.set('amount', amount.toString());
        if (categoryId) url.searchParams.set('category', categoryId.toString());
        if (difficulty) url.searchParams.set('difficulty', difficulty);
        if (type) url.searchParams.set('type', type);

        const response = await fetch(url.toString());

        if (!response.ok) {
            throw new Error(`Failed to fetch questions: ${response.statusText}`);
        }

        const data = await response.json();

        if (data.response_code === 0) {
            const questions: TriviaQuestion[] = data.results.map((q: any) => {
                const decodedQuestion = {
                    category: decodeHtmlEntities(q.category),
                    type: q.type,
                    difficulty: q.difficulty,
                    question: decodeHtmlEntities(q.question),
                    correct_answer: decodeHtmlEntities(q.correct_answer),
                    incorrect_answers: q.incorrect_answers.map((a: string) => decodeHtmlEntities(a)),
                };

                return {
                    ...decodedQuestion,
                    shuffled_answers: shuffleAnswers(decodedQuestion.correct_answer, decodedQuestion.incorrect_answers),
                };
            });

            return questions;
        } else {
            throw new Error('Invalid response from trivia API');
        }
    } catch (error) {
        console.error('Error fetching trivia questions:', error);
        throw error;
    }
}

function shuffleAnswers(correctAnswer: string, incorrectAnswers: string[]): string[] {
    const allAnswers = [correctAnswer, ...incorrectAnswers];
    return shuffleArray(allAnswers);
}