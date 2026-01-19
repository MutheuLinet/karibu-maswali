'use client';

import { ArrowRight } from 'lucide-react';

interface StartButtonProps {
    isStarting: boolean;
    onClick: () => void;
}

export function StartButton({ isStarting, onClick }: StartButtonProps) {
    return (
        <button
            onClick={onClick}
            disabled={isStarting}
            aria-label={isStarting ? 'Loading questions, please wait' : 'Start quiz'}
            className="group relative w-full py-5 rounded-2xl font-black text-xl transition-all duration-300 overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-4 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-purple-500"
        >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 transition-transform group-hover:scale-105"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>

            <div className="relative flex items-center justify-center gap-3 text-white">
                {isStarting ? (
                    <>
                        <div
                            className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"
                            aria-hidden="true"
                        ></div>
                        <span role="status" aria-live="polite">
                            Loading Questions...
                        </span>
                    </>
                ) : (
                    <>
                        <span>Let's Go!</span>
                        <ArrowRight
                            className="w-6 h-6 transition-transform group-hover:translate-x-2"
                            aria-hidden="true"
                        />
                    </>
                )}
            </div>
        </button>
    );
}