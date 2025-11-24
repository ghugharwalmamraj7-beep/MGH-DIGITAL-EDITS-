import React, { useState } from 'react';
import GlassCard from '../components/ui/GlassCard';
import { getCurrentUser, updateUserCoins, addOrder, logoutUser, sendToFormspree } from '../services/storage';
import { CONFIG, SERVICES } from '../constants';

const Profile: React.FC<{onBack: () => void}> = ({ onBack }) => {
    const user = getCurrentUser();
    const [msg, setMsg] = useState('');

    const handleRedeem = async () => {
        if (!user) return;
        if (user.coins < CONFIG.COINS_FOR_FREE_1K) return alert("Insufficient Coins!");
        
        const confirm = window.confirm(`Redeem ${CONFIG.COINS_FOR_FREE_1K} coins for 1K Followers?`);
        if (confirm) {
            updateUserCoins(-CONFIG.COINS_FOR_FREE_1K);
            await addOrder({
                type: SERVICES.REDEEM,
                amount: 0,
                details: '1K Followers Redemption',
                status: 'Pending'
            }, 'COIN-REDEEM');
            alert("Redemption Successful! Check Orders.");
            window.location.reload();
        }
    };

    const handleSupport = async () => {
        if (!msg) return;
        await sendToFormspree({
            _subject: "Support Request",
            email: user?.email,
            message: msg
        });
        setMsg('');
        alert("Message sent!");
    };

    const handleLogout = () => {
        logoutUser();
        window.location.reload();
    };

    if (!user) return null;

    return (
        <div className="pt-20 px-4 pb-20 min-h-screen space-y-6">
             <div className="flex justify-between items-center">
                <button onClick={onBack} className="text-gray-400 hover:text-white">← Back</button>
                <button onClick={handleLogout} className="text-xs text-red-500 border border-red-500/30 px-3 py-1 rounded-full">Logout</button>
             </div>

             <div className="text-center">
                 <div className="w-20 h-20 bg-gray-800 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl border-2 border-neon-cyan">
                     🧑‍💻
                 </div>
                 <h2 className="text-2xl font-bold">{user.name}</h2>
                 <p className="text-sm text-gray-400">{user.email}</p>
             </div>

            {/* Redeem Card */}
             <GlassCard glow="yellow" className="relative overflow-hidden">
                 <div className="flex justify-between items-center relative z-10">
                     <div>
                         <h3 className="font-bold text-white">Redeem Followers</h3>
                         <p className="text-xs text-gray-400">{CONFIG.COINS_FOR_FREE_1K} Coins = 1K Free</p>
                     </div>
                     <button 
                        onClick={handleRedeem}
                        disabled={user.coins < CONFIG.COINS_FOR_FREE_1K}
                        className={`px-4 py-2 rounded-lg font-bold text-xs ${user.coins >= CONFIG.COINS_FOR_FREE_1K ? 'bg-neon-yellow text-black' : 'bg-gray-800 text-gray-500'}`}
                     >
                         {user.coins >= CONFIG.COINS_FOR_FREE_1K ? 'REDEEM' : 'LOCKED'}
                     </button>
                 </div>
             </GlassCard>

             <GlassCard>
                 <h3 className="font-bold mb-4">Contact Support</h3>
                 <textarea 
                    value={msg}
                    onChange={e => setMsg(e.target.value)}
                    placeholder="Type your issue..." 
                    className="w-full bg-black/50 border border-white/10 rounded-xl p-3 text-sm focus:border-neon-cyan outline-none h-24 mb-3"
                 />
                 <button onClick={handleSupport} className="w-full bg-white/10 text-white py-2 rounded-lg text-sm hover:bg-white/20">Send Message</button>
             </GlassCard>

             <p className="text-center text-[10px] text-gray-600">© MGH DIGITAL COMPANY 2025</p>
        </div>
    );
};

export default Profile;