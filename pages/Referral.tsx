import React from 'react';
import GlassCard from '../components/ui/GlassCard';
import { getCurrentUser } from '../services/storage';
import { CONFIG } from '../constants';

const Referral: React.FC<{onBack: () => void}> = ({ onBack }) => {
    const user = getCurrentUser();

    const handleCopy = () => {
        if(user) navigator.clipboard.writeText(user.referralCode);
        alert("Code Copied!");
    };

    return (
        <div className="pt-20 px-4 pb-10 min-h-screen">
             <button onClick={onBack} className="mb-6 text-gray-400 hover:text-white">← Back</button>
             
             <GlassCard glow="cyan" className="text-center py-10">
                <h1 className="text-4xl font-black text-white mb-2">EARN COINS</h1>
                <p className="text-gray-400 text-sm mb-8">Share your code and get {CONFIG.COINS_PER_REFERRAL} Coins for every new user!</p>

                <div className="bg-black/50 border border-dashed border-neon-cyan rounded-xl p-6 mb-6 relative group cursor-pointer" onClick={handleCopy}>
                    <p className="text-xs text-gray-500 mb-1">YOUR UNIQUE CODE</p>
                    <p className="text-3xl font-mono font-bold tracking-widest text-neon-cyan">{user?.referralCode || 'LOADING'}</p>
                    <div className="absolute inset-0 bg-neon-cyan/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center font-bold">TAP TO COPY</div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-800/50 p-4 rounded-xl">
                        <span className="block text-2xl font-bold text-white">{user?.coins || 0}</span>
                        <span className="text-xs text-gray-400">Total Coins</span>
                    </div>
                    <div className="bg-gray-800/50 p-4 rounded-xl">
                        <span className="block text-2xl font-bold text-white">{user?.referralCount || 0}</span>
                        <span className="text-xs text-gray-400">Friends Joined</span>
                    </div>
                </div>
             </GlassCard>
        </div>
    );
};

export default Referral;