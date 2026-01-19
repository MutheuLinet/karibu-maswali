'use client';

export type NavigationSource = 'home' | 'results' | 'quiz' | 'unknown';

export const NavigationHelper = {
    setSource: (source: NavigationSource, destination: string = '') => {
        sessionStorage.setItem('navSource', source);
        if (destination) {
            sessionStorage.setItem('navDestination', destination);
        }
    },

    getSource: (): NavigationSource => {
        return (sessionStorage.getItem('navSource') as NavigationSource) || 'unknown';
    },

    getReturnPath: (): string => {
        const source = NavigationHelper.getSource();

        switch (source) {
            case 'results':
                return '/quiz/results';
            case 'quiz':
                return '/quiz/play';
            case 'home':
            default:
                return '/';
        }
    },

    clearSource: () => {
        sessionStorage.removeItem('navSource');
        sessionStorage.removeItem('navDestination');
    },

    shouldHandleBack: (): boolean => {
        return !!sessionStorage.getItem('navSource');
    }
};