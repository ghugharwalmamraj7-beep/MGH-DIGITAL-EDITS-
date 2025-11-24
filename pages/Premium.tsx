import React, { useState } from 'react';
import GlassCard from '../components/ui/GlassCard';
import { CONFIG, SERVICES } from '../constants';
import { openUPI, addOrder } from '../services/storage';

const Premium: React.FC<{onBack: () => void}> = ({ onBack }) => {
    const [txnId, setTxnId] = useState('');
    const [activeBuy, setActiveBuy] = useState<{name: string, price: number} | null>(null);

    const handleBuy = (name: string, price: number) => {
        setActiveBuy({ name, price });
        openUPI(price, name);
    };

    const handleConfirm = async () => {
        if (!activeBuy || !txnId) return;
        await addOrder({
            type: activeBuy.name,
            amount: activeBuy.price,
            details: 'Digital Product / Subscription',
            status: 'Pending'
        }, txnId);
        alert("Purchase Successful! Check Orders.");
        setTxnId('');
        setActiveBuy(null);
    };

    return (
        <div className="pt-20 px-4 pb-10 min-h-screen">
             <button onClick={onBack} className="mb-6 text-gray-400 hover:text-white">← Back</button>
             
             {activeBuy ? (
                 <GlassCard glow="cyan">
                     <h2 className="text-xl font-bold mb-4">Verify Purchase</h2>
                     <p className="mb-2 text-sm">{activeBuy.name} - ₹{activeBuy.price}</p>
                     <input 
                        value={txnId}
                        onChange={e => setTxnId(e.target.value)}
                        placeholder="Enter Transaction ID"
                        className="w-full bg-black/50 border border-white/10 rounded-xl p-3 text-sm mb-4"
                     />
                     <button onClick={handleConfirm} className="w-full bg-neon-cyan text-black font-bold py-3 rounded-xl">Submit</button>
                     <button onClick={() => setActiveBuy(null)} className="w-full mt-2 text-xs text-gray-400">Cancel</button>
                 </GlassCard>
             ) : (
                <div className="space-y-6">
                    <GlassCard glow="yellow" className="text-center">
                        <h2 className="text-2xl font-black italic text-neon-yellow">PREMIUM PACK</h2>
                        <p className="text-4xl font-bold text-white my-4">₹{CONFIG.PREMIUM_PACK_PRICE}</p>
                        <ul className="text-left text-sm text-gray-300 space-y-2 mb-6 px-4">
                            <li>✨ 500+ PSD Templates</li>
                            <li>✨ 1500+ Premium Fonts</li>
                            <li>✨ Calligraphy Collection</li>
                        </ul>
                        <button onClick={() => handleBuy(SERVICES.PREMIUM, CONFIG.PREMIUM_PACK_PRICE)} className="w-full bg-neon-yellow text-black font-bold py-3 rounded-xl">
                            BUY NOW
                        </button>
                    </GlassCard>

                    <h3 className="text-lg font-bold text-white ml-2">Subscriptions</h3>

                    <GlassCard>
                        <div className="flex justify-between items-center mb-4">
                            <span className="font-bold">Basic Plan</span>
                            <span className="text-xl font-bold">₹{CONFIG.SUBSCRIPTION_PRICE_BASIC}<span className="text-xs font-normal text-gray-400">/mo</span></span>
                        </div>
                        <button onClick={() => handleBuy('Basic Subscription', CONFIG.SUBSCRIPTION_PRICE_BASIC)} className="w-full bg-white/10 text-white font-bold py-2 rounded-lg text-sm hover:bg-white/20">Subscribe</button>
                    </GlassCard>

                    <GlassCard glow="cyan">
                        <div className="absolute top-0 right-0 bg-neon-cyan text-black text-[10px] font-bold px-2 py-1 rounded-bl-lg">BEST VALUE</div>
                        <div className="flex justify-between items-center mb-4">
                            <span className="font-bold">Pro Plan</span>
                            <span className="text-xl font-bold">₹{CONFIG.SUBSCRIPTION_PRICE_PRO}<span className="text-xs font-normal text-gray-400">/3mo</span></span>
                        </div>
                        <button onClick={() => handleBuy(SERVICES.SUBSCRIPTION, CONFIG.SUBSCRIPTION_PRICE_PRO)} className="w-full bg-neon-cyan text-black font-bold py-2 rounded-lg text-sm">Subscribe</button>
                    </GlassCard>
                </div>
             )}
        </div>
    );
};

export default Premium;