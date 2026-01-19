'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, CheckCircle, XCircle } from 'lucide-react';

interface Question {
    question: string;
    correct_answer: string;
    difficulty: string;
    shuffled_answers: string[];
}

interface ReviewSectionProps {
    questions: Question[];
    userAnswers: string[];
}

export function ReviewSection({ questions, userAnswers }: ReviewSectionProps) {
    const [showReview, setShowReview] = useState(false);

    return (
        <>
            {/* Review Toggle */}
            <button
                onClick={() => setShowReview(!showReview)}
                aria-label={showReview ? "Hide answer review" : "Show answer review"}
                aria-expanded={showReview}
                className="w-full mb-6 py-4 bg-white hover:bg-slate-50 rounded-2xl border border-slate-300 font-semibold transition-all flex items-center justify-center gap-2 shadow-sm hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
            >
                {showReview ? (
                    <>
                        Hide Answer Review
                        <ChevronUp className="w-5 h-5 text-slate-500" />
                    </>
                ) : (
                    <>
                        Show Answer Review
                        <ChevronDown className="w-5 h-5 text-slate-500" />
                    </>
                )}
                <span className="text-slate-500 text-sm font-normal">({questions.length} questions)</span>
            </button>

            {/* Review Section */}
            {showReview && (
                <div className="space-y-4">
                    {questions.map((question, index) => {
                        const userAnswer = userAnswers[index];
                        const isCorrect = userAnswer === question.correct_answer;

                        return (
                            <div
                                key={index}
                                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow"
                            >
                                <div className="flex items-start gap-4 mb-4">
                                    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${isCorrect ? 'bg-emerald-100 text-emerald-600 border border-emerald-200' : 'bg-rose-100 text-rose-600 border border-rose-200'
                                        }`}>
                                        {isCorrect ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                                    </div>

                                    <div className="flex-1">
                                        <div className="flex items-start justify-between mb-3">
                                            <h3 className="font-medium text-slate-900 text-lg">
                                                {index + 1}. {question.question}
                                            </h3>
                                            <span className={`text-xs px-3 py-1 rounded-full ${isCorrect ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 'bg-rose-100 text-rose-700 border border-rose-200'
                                                }`}>
                                                {question.difficulty}
                                            </span>
                                        </div>

                                        <div className="space-y-2">
                                            {question.shuffled_answers.map((answer, i) => {
                                                const isUserAnswer = answer === userAnswer;
                                                const isCorrectAnswer = answer === question.correct_answer;

                                                return (
                                                    <div
                                                        key={i}
                                                        className={`p-4 rounded-xl border ${isCorrectAnswer
                                                            ? 'bg-gradient-to-r from-emerald-50 to-green-50 border-emerald-300 text-emerald-800'
                                                            : isUserAnswer && !isCorrect
                                                                ? 'bg-gradient-to-r from-rose-50 to-pink-50 border-rose-300 text-rose-800'
                                                                : 'bg-slate-50 border-slate-200 text-slate-700'
                                                            }`}
                                                    >
                                                        <div className="flex items-center justify-between">
                                                            <span className="font-medium">{answer}</span>
                                                            <div className="flex gap-2">
                                                                {isCorrectAnswer && (
                                                                    <span className="text-xs px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full border border-emerald-200">
                                                                        Correct
                                                                    </span>
                                                                )}
                                                                {isUserAnswer && !isCorrect && (
                                                                    <span className="text-xs px-3 py-1 bg-rose-100 text-rose-700 rounded-full border border-rose-200">
                                                                        Your answer
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </>
    );
}