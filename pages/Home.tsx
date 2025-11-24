import React from 'react';
import GlassCard from '../components/ui/GlassCard';
import { CONFIG } from '../constants';
import { updateUserCoins } from '../services/storage';

interface Props {
    onNavigate: (page: string) => void;
}

const Home: React.FC<Props> = ({ onNavigate }) => {
    
    const handleAdWatch = () => {
        const confirm = window.confirm("Watch a rewarded ad to earn 5 Coins?");
        if (confirm) {
            // Simulate Ad
            setTimeout(() => {
                updateUserCoins(5);
                alert("You earned +5 Coins!");
                window.location.reload(); // Refresh to show coins
            }, 1000);
        }
    };

    return (
        <div className="pb-20 pt-20 px-4 space-y-6">
            
            {/* Offer Banner */}
            <div onClick={() => onNavigate('celebration')} className="relative cursor-pointer group">
                <div className="absolute inset-0 bg-neon-yellow/20 blur-xl rounded-full group-hover:bg-neon-yellow/30 transition-all"></div>
                <GlassCard glow="yellow" className="relative flex items-center justify-between">
                    <div>
                        <div className="bg-neon-yellow text-black text-[10px] font-bold px-2 py-0.5 rounded w-fit mb-1">LIMITED TIME</div>
                        <h2 className="text-xl font-black italic text-white">3rd YEAR <br/> <span className="text-neon-yellow">CELEBRATION</span></h2>
                        <p className="text-xs text-gray-300 mt-1">1K Followers @ ₹{CONFIG.CELEBRATION_OFFER_PRICE}</p>
                    </div>
                    <div className="text-4xl animate-bounce">🎉</div>
                </GlassCard>
            </div>

            {/* Grid Menu */}
            <div className="grid grid-cols-2 gap-4">
                <GlassCard onClick={() => onNavigate('followers')} className="flex flex-col items-center justify-center gap-2 aspect-square hover:bg-white/5 transition-colors">
                    <span className="text-4xl">👥</span>
                    <span className="text-sm font-bold text-center">Buy<br/>Followers</span>
                </GlassCard>
                <GlassCard onClick={() => onNavigate('subscribers')} className="flex flex-col items-center justify-center gap-2 aspect-square hover:bg-white/5 transition-colors">
                    <span className="text-4xl">▶️</span>
                    <span className="text-sm font-bold text-center">Buy<br/>Subscribers</span>
                </GlassCard>
                <GlassCard onClick={() => onNavigate('premium')} className="col-span-2 flex items-center justify-between hover:bg-white/5 transition-colors">
                    <div className="flex flex-col">
                         <span className="text-neon-cyan font-bold">PREMIUM PACK</span>
                         <span className="text-xs text-gray-400">Editing Assets & more</span>
                    </div>
                    <span className="text-2xl">💎</span>
                </GlassCard>
                 <GlassCard onClick={() => onNavigate('referral')} className="flex flex-col items-center justify-center gap-2 aspect-[4/3] hover:bg-white/5 transition-colors">
                    <span className="text-2xl">💸</span>
                    <span className="text-xs font-bold text-center">Refer & Earn</span>
                </GlassCard>
                <GlassCard onClick={() => onNavigate('orders')} className="flex flex-col items-center justify-center gap-2 aspect-[4/3] hover:bg-white/5 transition-colors">
                    <span className="text-2xl">📦</span>
                    <span className="text-xs font-bold text-center">My Orders</span>
                </GlassCard>
            </div>

            {/* Ad Banner */}
            <GlassCard onClick={handleAdWatch} className="text-center py-4 border-dashed border-gray-600 cursor-pointer hover:border-neon-yellow transition-colors">
                <p className="text-xs text-gray-400">✨ Watch Ad to Earn Coins</p>
                <p className="text-neon-yellow font-bold text-lg">+5 Coins</p>
            </GlassCard>

        </div>
    );
};

export default Home;