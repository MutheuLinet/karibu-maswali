'use client';

import { useState, useEffect } from 'react';
import { Timer } from 'lucide-react';
import { calculateQuizTime } from '@/lib/utils/quizTime';

interface TimerDisplayProps {
    startTime: number;
    questionCount: number; 
}

export function TimerDisplay({ startTime, questionCount }: TimerDisplayProps) {
    const [timeLeft, setTimeLeft] = useState(() => {
        return calculateQuizTime(questionCount);
    });

    useEffect(() => {
        const timeLimit = calculateQuizTime(questionCount);

        const interval = setInterval(() => {
            const elapsed = Math.floor((Date.now() - startTime) / 1000);
            const remaining = Math.max(0, timeLimit - elapsed);
            setTimeLeft(remaining);
        }, 1000);

        return () => clearInterval(interval);
    }, [startTime, questionCount]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="flex items-center gap-2 text-gray-700">
            <Timer className="w-5 h-5" />
            <span className="font-mono font-bold text-lg">{formatTime(timeLeft)}</span>
        </div>
    );
}