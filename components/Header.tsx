
import React from 'react';
import { User } from '../types';

interface HeaderProps {
    user: User | null;
    onLoginClick: () => void;
    onLogout: () => void;
    onProfileClick: () => void;
    onHomeClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onProfileClick, onHomeClick }) => {
    return (
        <header className="flex justify-between items-center p-4 sticky top-0 bg-black/80 backdrop-blur-md z-50 border-b border-white/5">
            <div onClick={onHomeClick} className="flex items-center gap-3 cursor-pointer">
                <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center shadow-lg shadow-yellow-500/20">
                    <span className="text-black font-black text-lg">M</span>
                </div>
                <div>
                    <h1 className="text-lg font-bold leading-none tracking-tight">MGH BOOST</h1>
                    <span className="text-[10px] text-yellow-400 tracking-widest uppercase">HUB</span>
                </div>
            </div>
            <button onClick={onProfileClick} className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors border border-white/10">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
            </button>
        </header>
    );
};

export default Header;
