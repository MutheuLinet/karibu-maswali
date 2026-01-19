'use client';

import { useState } from 'react';
import { Category } from '@/types/trivia';

interface CategoryGridProps {
    categories: readonly Category[];
    selectedCategory: Category;
    onSelectCategory: (category: Category) => void;
}

export function CategoryGrid({ categories, selectedCategory, onSelectCategory }: CategoryGridProps) {
    const [hoveredCategory, setHoveredCategory] = useState<number | null>(null);

    return (
        <div className="mb-10">
            <div className="flex items-center gap-2 mb-6">
                <h3 className="text-lg font-bold text-slate-900">Set Your Battlefield</h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {categories.map((category) => (
                    <button
                        key={category.id}
                        onClick={() => onSelectCategory(category)}
                        onMouseEnter={() => setHoveredCategory(category.id)}
                        onMouseLeave={() => setHoveredCategory(null)}
                        aria-pressed={selectedCategory.id === category.id}
                        aria-label={`Select ${category.name} category: ${category.description}`}
                        className={`group relative p-5 rounded-2xl transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-purple-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white ${selectedCategory.id === category.id
                            ? `bg-gradient-to-br ${category.color} shadow-xl scale-105`
                            : 'bg-slate-50 hover:bg-slate-100 border border-slate-200'
                            }`}
                    >
                        <div className="text-4xl mb-3 transform transition-transform group-hover:scale-110">
                            {category.icon}
                        </div>
                        <div
                            className={`font-bold mb-1 ${selectedCategory.id === category.id ? 'text-white' : 'text-slate-900'
                                }`}
                        >
                            {category.name}
                        </div>
                        <div
                            className={`text-sm ${selectedCategory.id === category.id ? 'text-white/90' : 'text-slate-600'
                                }`}
                        >
                            {category.description}
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
}