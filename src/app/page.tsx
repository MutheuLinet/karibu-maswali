'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Header,
  ErrorAlert,
  HeroSection,
  CategoryGrid,
  DifficultySelector,
  QuestionCounter,
  StartButton,
  BackgroundEffects,
  Footer,
} from '@/components/home';
import { useQuizSetup } from '@/hooks/useQuizSetup';
import { CATEGORIES, DIFFICULTIES, DifficultyLevel } from '@/types/trivia';
import { NavigationHelper } from '@/lib/utils/navigation';

export default function HomePage() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0]);
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel>('medium');
  const [questionCount, setQuestionCount] = useState(10);

  const { isStarting, error, startQuiz } = useQuizSetup();

  const handleViewDashboard = () => {
    NavigationHelper.setSource('home');
    router.push('/dashboard');
  };

  const handleStartQuiz = () => {
    startQuiz(questionCount, selectedCategory, selectedDifficulty);
  };

  const handleDecreaseQuestionCount = () => {
    setQuestionCount(Math.max(5, questionCount - 5));
  };

  const handleIncreaseQuestionCount = () => {
    setQuestionCount(Math.min(20, questionCount + 5));
  };

  return (
    <BackgroundEffects>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-4 py-4">
        <Header onViewDashboard={handleViewDashboard} />

        <ErrorAlert error={error} />

        <HeroSection />

        <div className="max-w-4xl mx-auto">
          <div className="bg-white backdrop-blur-xl rounded-3xl border border-purple-100 p-8 shadow-2xl shadow-purple-100/50">
            <CategoryGrid
              categories={CATEGORIES}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />

            <div className="grid sm:grid-cols-2 gap-6 mb-10">
              <DifficultySelector
                difficulties={DIFFICULTIES}
                selectedDifficulty={selectedDifficulty}
                onSelectDifficulty={setSelectedDifficulty}
              />

              <QuestionCounter
                questionCount={questionCount}
                onDecrease={handleDecreaseQuestionCount}
                onIncrease={handleIncreaseQuestionCount}
              />
            </div>

            <StartButton isStarting={isStarting} onClick={handleStartQuiz} />
          </div>
        </div>

        <Footer />
      </div>
    </BackgroundEffects>
  );
}