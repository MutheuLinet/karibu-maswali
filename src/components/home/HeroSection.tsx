'use client';

export function HeroSection() {
    return (
        <div className="text-center mb-20">
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-6 leading-tight">
                <span className="block text-slate-900">Think you're</span>
                <span className="block pb-4 bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Smart Enough?
                </span>
            </h2>

            <p className="text-xl sm:text-2xl text-slate-700 max-w-2xl mx-auto mb-8 leading-relaxed">
                Prove it. Pick your poison, set the difficulty, and maybe watch your ego take a reality check.
            </p>
        </div>
    );
}