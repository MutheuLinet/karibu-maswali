export function cleanupOldQuizData() {
    if (typeof window === 'undefined') return;

    try {
        const currentQuiz = sessionStorage.getItem('current-quiz-id');
        sessionStorage.clear();

        if (currentQuiz) {
            sessionStorage.setItem('current-quiz-id', currentQuiz);
        }

        const quizStorage = localStorage.getItem('quiz-storage');
        if (quizStorage) {
            const data = JSON.parse(quizStorage);
            if (data.state?.results?.timestamp) {
                const oneHour = 60 * 60 * 1000;
                if (Date.now() - data.state.results.timestamp > oneHour) {
                    data.state.results = null;
                    localStorage.setItem('quiz-storage', JSON.stringify(data));
                }
            }
        }
    } catch (error) {
        console.error('Error cleaning up quiz data:', error);
    }
}
