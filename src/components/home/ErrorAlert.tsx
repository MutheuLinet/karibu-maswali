'use client';

interface ErrorAlertProps {
    error: string | null;
}

export function ErrorAlert({ error }: ErrorAlertProps) {
    if (!error) return null;

    return (
        <div
            role="alert"
            aria-live="assertive"
            className="mb-6 p-4 bg-red-50 backdrop-blur-sm rounded-xl border border-red-200"
        >
            <div className="flex items-center gap-2 text-red-800">
                <div className="text-lg" aria-hidden="true">⚠️</div>
                <div>
                    <p className="font-medium">{error}</p>
                    <p className="text-sm text-red-600 mt-1">Please try again or select different settings</p>
                </div>
            </div>
        </div>
    );
}