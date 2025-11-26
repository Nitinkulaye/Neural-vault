import React from 'react';
import { Category } from '../types';
import { CATEGORIES } from '../constants';

interface FilterBarProps {
    activeCategory: Category;
    onCategoryChange: (category: Category) => void;
    searchTerm: string;
    onSearchChange: (term: string) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ 
    activeCategory, 
    onCategoryChange, 
    searchTerm, 
    onSearchChange 
}) => {
    return (
        <div className="sticky top-8 z-40 bg-dark-bg/95 backdrop-blur-xl border border-gray-800 rounded-xl p-3 mb-8 shadow-2xl">
            {/* Search */}
            <div className="mb-4 px-1">
                <div className="relative">
                    <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"></i>
                    <input 
                        type="text" 
                        value={searchTerm}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="Search prompts (e.g., 'Stocks', 'Writing', 'Focus')..." 
                        className="w-full bg-black border border-gray-800 rounded-lg py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-neon focus:ring-1 focus:ring-neon transition-all placeholder-gray-600 font-mono"
                    />
                </div>
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                {CATEGORIES.map((cat) => {
                    const isActive = activeCategory === cat.id;
                    const btnStyle = {
                        '--active-color': cat.color,
                        '--active-glow': cat.glowColor,
                    } as React.CSSProperties;
                    
                    return (
                        <button
                            key={cat.id}
                            onClick={() => onCategoryChange(cat.id)}
                            style={btnStyle}
                            className={`
                                category-btn px-4 py-1.5 rounded text-xs font-bold font-mono border transition-all duration-300
                                ${isActive 
                                    ? 'bg-[var(--active-color)] text-black border-[var(--active-color)] shadow-[0_0_15px_var(--active-glow)]' 
                                    : 'border-gray-700 bg-transparent hover:border-[var(--active-color)]'
                                }
                            `}
                            // We handle hover text color dynamically via style prop for non-active state is tricky in pure Tailwind + dynamic colors
                            // so we use inline styles for the text color when not active
                        >
                            <span style={{ color: isActive ? '#000000' : cat.color }}>
                                {cat.icon && <i className={`fa-solid ${cat.icon} mr-1`}></i>}
                                {cat.label}
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default FilterBar;