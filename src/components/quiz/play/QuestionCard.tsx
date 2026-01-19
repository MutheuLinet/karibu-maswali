import { Check } from 'lucide-react';
import type { TriviaQuestion } from '@/types/trivia';

interface QuestionCardProps {
    question: TriviaQuestion;
    questionNumber: number;
    totalQuestions: number;
    selectedAnswer: string | null;
    onSelectAnswer: (answer: string) => void;
    onSubmit: () => void;
}

export default function QuestionCard({
    question,
    questionNumber,
    totalQuestions,
    selectedAnswer,
    onSelectAnswer,
    onSubmit
}: QuestionCardProps) {

    const answersToDisplay = question.shuffled_answers;

    return (
        <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
            <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                    <div className="text-sm font-medium text-gray-500">
                        Question {questionNumber} of {totalQuestions}
                    </div>
                    <div className="text-center">
                        <button
                            onClick={onSubmit}
                            className="text-sm text-rose-600 hover:text-rose-700 font-medium transition-colors"
                        >
                            Submit Early
                        </button>
                    </div>
                </div>

                <h2 className="text-2xl font-medium text-gray-900 leading-relaxed">
                    {question.question}
                </h2>
            </div>

            <div className="space-y-3">
                {answersToDisplay.map((answer, index) => {
                    const isSelected = selectedAnswer === answer;
                    const isBoolean = question.type === 'boolean';
                    const letter = String.fromCharCode(65 + index);

                    return (
                        <button
                            key={`answer-${index}-${answer.substring(0, 10)}`}
                            onClick={() => onSelectAnswer(answer)}
                            className={`w-full p-4 text-left rounded-xl border-2 transition-all ${isSelected
                                    ? 'border-blue-500 bg-blue-50 shadow-sm'
                                    : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                                }`}
                        >
                            <div className="flex items-center">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-4 font-medium ${isSelected
                                        ? 'bg-blue-500 text-white'
                                        : 'bg-gray-100 text-gray-600'
                                    }`}>
                                    {isBoolean ? (answer === 'True' ? 'T' : 'F') : letter}
                                </div>
                                <span className="text-gray-800">{answer}</span>
                                {isSelected && (
                                    <div className="ml-auto">
                                        <Check className="w-5 h-5 text-blue-500" />
                                    </div>
                                )}
                            </div>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}