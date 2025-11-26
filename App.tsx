import React, { useState, useMemo } from 'react';
import Marquee from './components/Marquee';
import FilterBar from './components/FilterBar';
import PromptCard from './components/PromptCard';
import { PROMPTS } from './constants';
import { Category, Prompt, PromptStats } from './types';

// Utility to generate deterministic random stats based on ID string
const generateStats = (id: string): PromptStats => {
    let hash = 0;
    for (let i = 0; i < id.length; i++) {
        hash = id.charCodeAt(i) + ((hash << 5) - hash);
    }
    const seed = Math.abs(hash);
    
    // Generate realistic looking stats
    const copies = 100 + (seed % 9900); // 100 to 10,000 copies
    const views = copies * (2 + (seed % 5)); // Views are 2-7x copies
    const ratingRaw = 4.2 + ((seed % 80) / 100); // 4.2 to 5.0
    const rating = Math.min(5.0, ratingRaw).toFixed(1);
    const trending = (seed % 10) === 0; // 10% chance of being trending

    return { views, copies, rating, trending };
};

// Enriched prompts with stats
const ENRICHED_PROMPTS: Prompt[] = PROMPTS.map(p => ({
    ...p,
    stats: generateStats(p.id)
}));

// Shuffle function for the "Mix" effect
const shuffleArray = (array: Prompt[]) => {
    const newArr = [...array];
    for (let i = newArr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
    }
    return newArr;
};

// Create a stable shuffled version for the initial "All" view
const SHUFFLED_ALL = shuffleArray(ENRICHED_PROMPTS);

const App: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState<Category>('all');
    const [searchTerm, setSearchTerm] = useState('');

    const displayPrompts = useMemo(() => {
        // 1. Determine base list (All Shuffled vs Category Specific)
        let list = (activeCategory === 'all' && !searchTerm) 
            ? SHUFFLED_ALL 
            : ENRICHED_PROMPTS;

        // 2. Filter by Category (if not all)
        if (activeCategory !== 'all') {
            list = list.filter(p => p.category === activeCategory);
        }

        // 3. Filter by Search Term
        if (searchTerm) {
            const term = searchTerm.toLowerCase();
            list = list.filter(p => 
                p.title.toLowerCase().includes(term) || 
                p.content.toLowerCase().includes(term)
            );
        }

        return list;
    }, [activeCategory, searchTerm]);

    return (
        <div className="min-h-screen flex flex-col relative bg-dark-bg text-gray-300">
            <Marquee />
            
            {/* Background Effects */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                 <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-purple-900/10 rounded-full blur-[120px]"></div>
                 <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] bg-cyan-900/10 rounded-full blur-[100px]"></div>
            </div>

            {/* Header Section */}
            <header className="pt-32 pb-8 px-4 text-center relative z-10">
                <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 font-sans tracking-tight leading-none">
                    NEURAL<span className="text-neon">.VAULT</span>
                </h1>
                <p className="text-gray-400 max-w-2xl mx-auto mb-6 font-mono text-sm md:text-base leading-relaxed">
                    The Operating System for High-Performance Intelligence. <br className="hidden md:block" />
                    Access curated, industrial-grade prompts to unlock the full potential of LLMs.
                </p>
                
                {/* Stats Summary Line */}
                <div className="flex justify-center flex-wrap gap-4 md:gap-8 text-[10px] md:text-xs font-mono text-gray-500 mb-12 uppercase tracking-widest">
                    <span className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                        Status: Online
                    </span>
                    <span className="hidden md:inline">•</span>
                    <span>{ENRICHED_PROMPTS.length}+ Protocols</span>
                    <span className="hidden md:inline">•</span>
                    <span>Updated: {new Date().getFullYear()}</span>
                </div>

                {/* Value Propositions Grid */}
                <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 px-4 text-left">
                    <div className="bg-white/5 backdrop-blur border border-gray-800 p-4 rounded-lg hover:border-neon/50 transition-colors duration-300">
                        <div className="text-neon mb-2 text-xl"><i className="fa-solid fa-layer-group"></i></div>
                        <h3 className="text-white font-bold text-sm mb-1 font-sans">Model Agnostic</h3>
                        <p className="text-gray-500 text-xs font-mono">Optimized for ChatGPT, Claude, DeepSeek, and Gemini. Universal syntax.</p>
                    </div>
                    <div className="bg-white/5 backdrop-blur border border-gray-800 p-4 rounded-lg hover:border-cyan/50 transition-colors duration-300">
                        <div className="text-cyan mb-2 text-xl"><i className="fa-solid fa-shield-halved"></i></div>
                        <h3 className="text-white font-bold text-sm mb-1 font-sans">Vetted Quality</h3>
                        <p className="text-gray-500 text-xs font-mono">Tested for low hallucination rates and maximum actionable output.</p>
                    </div>
                    <div className="bg-white/5 backdrop-blur border border-gray-800 p-4 rounded-lg hover:border-pink/50 transition-colors duration-300">
                        <div className="text-pink mb-2 text-xl"><i className="fa-solid fa-bolt"></i></div>
                        <h3 className="text-white font-bold text-sm mb-1 font-sans">Instant Velocity</h3>
                        <p className="text-gray-500 text-xs font-mono">Copy-paste templates designed to save 10+ hours per week.</p>
                    </div>
                </div>
            </header>

            {/* Main Interface */}
            <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 w-full relative z-10">
                <FilterBar 
                    activeCategory={activeCategory} 
                    onCategoryChange={(cat) => {
                        setActiveCategory(cat);
                        if (searchTerm && cat !== 'all') setSearchTerm('');
                    }}
                    searchTerm={searchTerm}
                    onSearchChange={setSearchTerm}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {displayPrompts.length > 0 ? (
                        displayPrompts.map(prompt => (
                            <PromptCard key={prompt.id} prompt={prompt} />
                        ))
                    ) : (
                        <div className="col-span-full py-24 text-center border border-gray-800 rounded-lg border-dashed bg-black/30">
                            <i className="fa-solid fa-magnifying-glass-chart text-gray-700 text-4xl mb-4"></i>
                            <h3 className="text-gray-400 font-bold mb-2">No Matches Found</h3>
                            <p className="text-gray-600 font-mono text-xs">Try adjusting your search terms or switching categories.</p>
                        </div>
                    )}
                </div>

                <div className="text-center mt-12 mb-8">
                    <button 
                         onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                         className="text-gray-600 hover:text-white transition-colors text-xs font-mono border border-gray-800 rounded px-4 py-2 hover:border-gray-600"
                    >
                        <i className="fa-solid fa-arrow-up mr-2"></i> RETURN TO TOP
                    </button>
                </div>
            </main>

            {/* Footer */}
            <footer className="border-t border-gray-900 bg-black/80 backdrop-blur py-12 relative z-10">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <h2 className="text-xl font-bold text-white mb-4">NEURAL<span className="text-neon">.VAULT</span></h2>
                        <p className="text-gray-500 text-sm font-mono leading-relaxed max-w-xs mb-6">
                            Constructing the digital infrastructure for the next generation of knowledge workers.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="text-gray-600 hover:text-white transition-colors"><i className="fa-brands fa-twitter"></i></a>
                            <a href="#" className="text-gray-600 hover:text-white transition-colors"><i className="fa-brands fa-github"></i></a>
                            <a href="#" className="text-gray-600 hover:text-white transition-colors"><i className="fa-brands fa-discord"></i></a>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-white font-bold text-sm mb-4 font-mono uppercase tracking-wider">Resources</h3>
                        <ul className="space-y-2 text-xs text-gray-500 font-mono">
                            <li><a href="#" className="hover:text-neon transition-colors">Prompt Engineering Guide</a></li>
                            <li><a href="#" className="hover:text-neon transition-colors">API Documentation</a></li>
                            <li><a href="#" className="hover:text-neon transition-colors">Community Forum</a></li>
                            <li><a href="#" className="hover:text-neon transition-colors">Weekly Newsletter</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-white font-bold text-sm mb-4 font-mono uppercase tracking-wider">Legal</h3>
                        <ul className="space-y-2 text-xs text-gray-500 font-mono">
                            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Disclaimer</a></li>
                        </ul>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-700 font-mono">
                    <div>© {new Date().getFullYear()} NEURAL.VAULT SYSTEM. ALL RIGHTS RESERVED.</div>
                    <div className="mt-2 md:mt-0">V2.4.0 // STABLE BUILD</div>
                </div>
            </footer>
        </div>
    );
};

export default App;