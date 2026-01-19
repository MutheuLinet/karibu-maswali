export function calculateQuizTime(questionCount: number): number {
    const secondsPerQuestion = 30;
    const totalSeconds = questionCount * secondsPerQuestion;

    // minimum 1 minute, maximum 10 minutes
    return Math.min(Math.max(totalSeconds, 60), 600);
}

export function formatEstimatedTime(questionCount: number): string {
    const totalMinutes = Math.ceil(questionCount * 0.5);
    return `${totalMinutes} min total`;
}