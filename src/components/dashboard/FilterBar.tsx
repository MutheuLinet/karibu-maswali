import { Filter, Calendar, Tag, Zap, Download, Trash2 } from 'lucide-react';
import { TimeFilter } from '@/types/trivia';

interface FilterBarProps {
    filter: TimeFilter;
    setFilter: (filter: TimeFilter) => void;
    selectedCategory: string;
    setSelectedCategory: (category: string) => void;
    selectedDifficulty: string;
    setSelectedDifficulty: (difficulty: string) => void;
    categories: string[];
    difficulties: string[];
    filteredAttemptsCount: number;
    onExport: () => void;
    onClear: () => void;
}

export function FilterBar({
    filter,
    setFilter,
    selectedCategory,
    setSelectedCategory,
    selectedDifficulty,
    setSelectedDifficulty,
    categories,
    difficulties,
    filteredAttemptsCount,
    onExport,
    onClear,
}: FilterBarProps) {
    return (
        <div className="border-b border-slate-200 bg-slate-50/50 p-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3 flex-1">
                    <div className="flex items-center gap-2 text-slate-700">
                        <Filter className="w-4 h-4" />
                        <span className="text-sm font-semibold">Filters:</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-slate-500" />
                        <div className="flex gap-1 bg-white rounded-lg border border-slate-200 p-1">
                            {['all', 'week', 'month'].map((period) => (
                                <button
                                    key={period}
                                    onClick={() => setFilter(period as TimeFilter)}
                                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${filter === period
                                            ? 'bg-purple-600 text-white shadow-sm'
                                            : 'text-slate-600 hover:bg-slate-100'
                                        }`}
                                >
                                    {period.charAt(0).toUpperCase() + period.slice(1)}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4 text-slate-500" />
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="px-3 py-1.5 border border-slate-200 rounded-lg bg-white text-sm font-medium text-slate-700 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        >
                            <option value="all">All Categories</option>
                            {categories.map((cat) => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>

                    <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-slate-500" />
                        <select
                            value={selectedDifficulty}
                            onChange={(e) => setSelectedDifficulty(e.target.value)}
                            className="px-3 py-1.5 border border-slate-200 rounded-lg bg-white text-sm font-medium text-slate-700 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        >
                            <option value="all">All Difficulties</option>
                            {difficulties.map((diff) => (
                                <option key={diff} value={diff}>
                                    {diff.charAt(0).toUpperCase() + diff.slice(1)}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <div className="text-sm text-slate-600 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                        <span className="font-semibold text-slate-900">{filteredAttemptsCount}</span>{' '}
                        {filteredAttemptsCount === 1 ? 'result' : 'results'}
                    </div>

                    <button
                        onClick={onExport}
                        className="flex items-center gap-2 px-3 py-1.5 bg-white hover:bg-slate-50 text-slate-700 rounded-lg font-medium transition-all border border-slate-200 hover:border-slate-300 text-sm"
                    >
                        <Download className="w-4 h-4" />
                        <span className="hidden sm:inline">Export</span>
                    </button>

                    <button
                        onClick={onClear}
                        className="flex items-center gap-2 px-3 py-1.5 bg-white hover:bg-rose-50 text-rose-600 rounded-lg font-medium transition-all border border-slate-200 hover:border-rose-300 text-sm"
                    >
                        <Trash2 className="w-4 h-4" />
                        <span className="hidden sm:inline">Clear</span>
                    </button>
                </div>
            </div>
        </div>
    );
}