'use client'

import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/api/client';
import { useEffect } from 'react';
import { cleanupOldQuizData } from '@/lib/utils/storageCleanup';

export function Providers({ children }: { children: React.ReactNode }) {
    useEffect(() => {
        cleanupOldQuizData();
    }, []);
    return (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    );
}