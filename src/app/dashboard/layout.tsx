import type { Metadata } from 'next'
export const metadata: Metadata = {
    title: 'Dashboard - Karibu Maswali',
    description: 'Personal growth dashboard',
}

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div>
            {children}
        </div>
    )
}