import React, { useState } from 'react';
import { Prompt } from '../types';
import { CATEGORIES } from '../constants';

interface PromptCardProps {
    prompt: Prompt;
}

const PromptCard: React.FC<PromptCardProps> = ({ prompt }) => {
    const [copied, setCopied] = useState(false);

    const categoryConfig = CATEGORIES.find(c => c.id === prompt.category);
    
    // Default styling fallback
    const borderColor = categoryConfig?.borderColor || 'border-gray-800';
    const textColor = categoryConfig?.color || '#ffffff';
    const glowColor = categoryConfig?.glowColor || 'rgba(255,255,255,0.1)';

    const cardStyle = {
        '--card-border': textColor,
        '--card-glow': glowColor,
    } as React.CSSProperties;

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(prompt.content);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy text: ', err);
        }
    };

    // Format numbers for display (e.g. 1200 -> 1.2k)
    const formatNumber = (num: number | undefined) => {
        if (!num) return '0';
        return num > 999 ? (num / 1000).toFixed(1) + 'k' : num.toString();
    };

    return (
        <div 
            className="prompt-card bg-dark-card border border-gray-800 p-5 rounded-lg flex flex-col h-full hover:-translate-y-1 hover:shadow-[0_0_20px_var(--card-glow)] hover:border-[color:var(--card-border)] transition-all duration-300 group relative overflow-hidden"
            style={cardStyle}
        >
            {/* Trending Badge Overlay (Conditional) */}
            {prompt.stats?.trending && (
                <div className="absolute -right-8 top-4 rotate-45 bg-neon text-black text-[9px] font-bold px-8 py-1 shadow-lg z-10 font-mono">
                    TRENDING
                </div>
            )}

            {/* Header: Category & Stats */}
            <div className="flex justify-between items-center mb-4">
                <span 
                    className="text-[10px] border px-2 py-0.5 rounded bg-opacity-5 font-mono uppercase tracking-wider"
                    style={{ color: textColor, borderColor: `${textColor}4D`, backgroundColor: `${textColor}0D` }}
                >
                    {prompt.category}
                </span>
                
                {prompt.stats && (
                    <div className="flex items-center gap-3 text-[10px] font-mono text-gray-500">
                        <span className="flex items-center gap-1" title="Total Uses">
                            <i className="fa-solid fa-bolt text-[var(--card-border)] opacity-70"></i>
                            {formatNumber(prompt.stats.copies)}
                        </span>
                        <span className="flex items-center gap-1" title="Rating">
                            <i className="fa-solid fa-star text-yellow-500 opacity-80"></i>
                            {prompt.stats.rating}
                        </span>
                    </div>
                )}
            </div>
            
            {/* Title */}
            <h3 className="text-white font-bold text-base mb-3 font-sans leading-tight group-hover:text-[var(--card-border)] transition-colors">
                {prompt.title}
            </h3>
            
            {/* Prompt Content */}
            <div className="bg-black/50 p-4 rounded-md mb-4 flex-grow border border-gray-800/50 group-hover:border-[var(--card-border)] group-hover:bg-black transition-all relative">
                <div className="absolute top-0 left-0 w-1 h-full bg-[var(--card-border)] rounded-l opacity-30 group-hover:opacity-100 transition-opacity"></div>
                <code className="text-xs text-gray-300 font-mono block leading-relaxed opacity-90">
                    “{prompt.content}”
                </code>
            </div>
            
            {/* Footer Action */}
            <div className="flex justify-between items-center mt-auto pt-2 border-t border-gray-800/50">
                <div className="text-[10px] text-gray-600 font-mono">
                   ID: {prompt.id.toUpperCase()}
                </div>
                <button 
                    onClick={handleCopy} 
                    className={`text-xs font-bold font-mono flex items-center gap-2 transition-all duration-200 px-3 py-1.5 rounded ${copied ? 'bg-[var(--card-border)] text-black' : 'text-[var(--card-border)] hover:bg-[var(--card-border)] hover:text-black hover:shadow-[0_0_10px_var(--card-glow)]'}`}
                >
                    {copied ? (
                        <>
                            <i className="fa-solid fa-check"></i> COPIED
                        </>
                    ) : (
                        <>
                            <i className="fa-regular fa-copy"></i> COPY_CMD
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default PromptCard;