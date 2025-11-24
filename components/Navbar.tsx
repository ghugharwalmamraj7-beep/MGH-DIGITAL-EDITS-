import React from 'react';
import { CONFIG } from '../constants';
import { getCurrentUser } from '../services/storage';

interface Props {
    onNavigate: (page: string) => void;
    activePage: string;
}

const Navbar: React.FC<Props> = ({ onNavigate, activePage }) => {
    const user = getCurrentUser();

    return (
        <nav className="fixed top-0 left-0 w-full z-50 glass-panel border-b border-white/5 px-4 py-3 rounded-b-2xl">
            <div className="max-w-md mx-auto flex justify-between items-center">
                <div onClick={() => onNavigate('home')} className="flex items-center gap-2 cursor-pointer">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-yellow to-yellow-600 flex items-center justify-center font-black text-black text-xs">
                        MGH
                    </div>
                    <div>
                        <h1 className="text-xs font-bold tracking-widest text-white">CREATOR</h1>
                        <h1 className="text-[10px] text-neon-cyan tracking-[0.2em] leading-none">STUDIO</h1>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    {user && (
                        <div className="flex items-center gap-1 bg-black/40 px-2 py-1 rounded-full border border-white/10">
                            <span className="text-neon-yellow">🪙</span>
                            <span className="text-xs font-bold">{user.coins}</span>
                        </div>
                    )}
                    <button 
                        onClick={() => onNavigate('profile')}
                        className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors ${activePage === 'profile' ? 'bg-neon-cyan/20 border-neon-cyan text-neon-cyan' : 'bg-gray-900 border-white/10 text-gray-400'}`}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                        </svg>
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;