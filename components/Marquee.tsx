import React from 'react';

const Marquee: React.FC = () => {
    return (
        <div className="fixed top-0 w-full z-50 bg-[#020202]/90 backdrop-blur-md border-b border-white/10 text-gray-400 font-mono text-[10px] md:text-xs h-9 flex items-center overflow-hidden whitespace-nowrap shadow-2xl">
             {/* Gradient Fade Masks for smooth entry/exit */}
            <div className="absolute left-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-r from-black via-black/80 to-transparent pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-l from-black via-black/80 to-transparent pointer-events-none"></div>

            <div className="inline-block animate-marquee pl-[100%] will-change-transform">
                <span className="flex items-center gap-12">
                    <span className="text-neon font-bold tracking-widest">/// SYSTEM STATUS: OPTIMAL</span>
                    <span className="text-white flex items-center gap-2">
                        <i className="fa-solid fa-brain text-purple-500"></i> NEURAL.VAULT V2.4 ACTIVE
                    </span>
                    <span className="text-gray-300">🚀 400+ ELITE PROTOCOLS LOADED</span>
                    <span className="text-cyan font-bold">⚡ 10X WORKFLOW VELOCITY</span>
                    <span className="text-gray-300">📊 MARKET INTELLIGENCE: <span className="text-green-400">LIVE</span></span>
                    <span className="text-pink font-bold">💎 UNLOCK HIDDEN ALPHA</span>
                    <span className="text-gray-300">🛡️ ZERO-HALLUCINATION VETTING</span>
                    <span className="text-purple-400 font-bold">🔓 ACCESS GRANTED: DEPLOYING ASSETS...</span>
                    <span className="text-neon tracking-widest">/// END TRANSMISSION_</span>
                </span>
            </div>
        </div>
    );
};

export default Marquee;